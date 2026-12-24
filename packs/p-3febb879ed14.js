 
;try{ 


(function () {
  'use strict';
  var W = window, B = W.__afkBracelet, K = W.__afkNpcKit;
  if (!B || !K || typeof DB === 'undefined' || !B.TYPES || !B.statsOf) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = K.esc, DN = ['', '壹', '貳', '參'], MULT = [1, 1.2, 1.4, 1.6];
  var idOf = function (type, lv) { return 'afk_brace_' + type + '_' + lv; };
  var COST = [null, { scale: 20, thread: 5, yin: 5 }, { scale: 40, thread: 10, yin: 10 }, { scale: 80, thread: 20, yin: 15 }];
  var THREAD = 'afk_rd_thread', YIN = B.YIN, WEAVE_DIM = idOf('weave', 4), WEAVE_THREAD = 30;
  var scaleId = function () { for (var k in DB.items) if (DB.items[k] && DB.items[k].n === '侵蝕龍鱗') return k; return null; };
  var EXTRA = { pet: '寵物與召喚物對世界王的傷害 +10%', resist: '在次元裂縫裡，異常狀態持續時間 −15%', element: '地圖侵蝕時，屬性抗性最低保留多 50', weight: '負重上限再 +1,000', panel: '在次元裂縫裡，最大 HP 至少保留 60%', pet: '', combo: '抵抗、元素、負重、力量手環的次元效果各拿一半' };
  var txt = function (o) {
    var t = [];
    if (o.abnormalResist) t.push('異常狀態抵抗 +' + o.abnormalResist + '%');
    if (o.resFire && o.resNone && o.resNone !== o.resFire) { t.push('火水風地屬性抗性各 +' + o.resFire); t.push('無屬性抗性 +' + o.resNone); } else if (o.resFire) t.push('火水風地無屬性抗性各 +' + o.resFire);
    if (o.weightCap) t.push('負重上限 +' + o.weightCap.toLocaleString());
    if (o.mhp) t.push('最大 HP +' + o.mhp.toLocaleString()); if (o.mmp) t.push('最大 MP +' + o.mmp.toLocaleString()); if (o.dr) t.push('傷害減免 +' + o.dr);
    if (o.petDmg) t.push('寵物與召喚物傷害 +' + o.petDmg + '、命中 +' + o.petHit);
    return t.join('、');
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
      put(idOf(t[0], 3 + k), { n: t[1] + '・次元' + DN[k], type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: t[2], img: base.img, afkBrace: { type: t[0], lv: 3 + k, dim: k },
        d: '裝在手環欄位（轉生後才開放；最多兩個，同一種只能裝一個）。次元' + DN[k] + '：' + txt(st) + '。' + (k === 3 && EXTRA[t[0]] ? '次元效果：' + EXTRA[t[0]] + '。' : k < 3 && EXTRA[t[0]] ? '升到次元參另有次元效果。' : '') + '席琳神殿的手環工匠 赫菲可以升階（最高次元參）。' }, st);
    }
  });
  var wBase = DB.items[B.WEAVE_ID];
  if (wBase && B.weaveStats) {
    var wst = scaled(B.weaveStats(), 1.6); wst.weightCap = (wst.weightCap || 0) + 1000;
    put(WEAVE_DIM, { n: '次元手環', type: 'acc', slot: 'bracelet', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, c: wBase.c, img: wBase.img, afkBrace: { type: 'weavedim', lv: 4, dim: 3, weaveDim: true },    
      d: '把六種次元手環的力量再織一次。裝在手環欄位，可以和其他任一種手環一起裝（包括織羽手環）。效果：' + txt(wst) + '。次元效果：在次元裂縫裡異常狀態持續時間 −15%、最大 HP 至少保留 60%、取回力量 10%；地圖侵蝕時屬性抗性最低保留多 50；對世界王傷害 +5%，寵物與召喚物對世界王的傷害再 +10%。每個角色只能擁有一個。' }, wst);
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
    D.FLOOR.push(['元素之手環・次元參', 50, function (p) { return part(p, 'element') >= 1; }]);
    D.FLOOR.push(['共鳴之手環・次元參', 25, function (p) { return part(p, 'element') > 0 && part(p, 'element') < 1; }]);
    D.REDUCE.push(['次元手環', 0.5, function (p) { return weaveDimOn(p); }]);
    D.RECOVER.push(['次元手環', function (p) { return weaveDimOn(p) ? 10 : 0; }]);
  })(0);

  
  var have = function (id) { return id ? K.have(id) : 0; };
  var list = function () { var p = P(), out = []; if (!p) return out; (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id], a = d && d.afkBrace; if (a && !it.lock && a.type !== 'weave' && a.lv >= 3 && a.lv < 6) out.push(it); }); return out; };
  var upWhy = function (it) {
    var a = DB.items[it.id].afkBrace, c = COST[a.lv - 2], sc = scaleId();
    if (!sc) return '找不到侵蝕龍鱗';
    if (have(sc) < c.scale) return '侵蝕龍鱗不夠（需要 ' + c.scale + '）';
    if (have(THREAD) < c.thread) return '天空的縫線不夠（需要 ' + c.thread + '）';
    if (have(YIN) < c.yin) return '胤魂石不夠（需要 ' + c.yin + '）';
    return '';
  };
  var upgrade = function (uid) {
    var p = P(), it = list().filter(function (x) { return x.uid === uid; })[0]; if (!it) return '找不到這個手環（要放在背包裡、沒上鎖）';
    var w = upWhy(it); if (w) return w;
    var a = DB.items[it.id].afkBrace, c = COST[a.lv - 2], next = idOf(a.type, a.lv + 1); if (!DB.items[next]) return '這個手環不能再升了';
    K.take(scaleId(), c.scale); K.take(THREAD, c.thread); K.take(YIN, c.yin);
    if ((Number(it.cnt) || 1) > 1) it.cnt = Number(it.cnt) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    try { gainItem(next, 1, true, true); } catch (e) {}
    try { logSys('<span class="font-bold text-cyan-300">' + esc(DB.items[it.id].n) + ' 升成了 ' + esc(DB.items[next].n) + '。</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var ownWeaveDim = function () { var p = P(); if (!p) return false; return (p.inv || []).some(function (i) { return i && i.id === WEAVE_DIM; }) || (p.eq && Object.keys(p.eq).some(function (k) { return p.eq[k] && p.eq[k].id === WEAVE_DIM; })); };
  var weaveWhy = function () {
    if (ownWeaveDim()) return '你已經有次元手環了';
    var miss = B.TYPES.filter(function (t) { return have(idOf(t[0], 6)) < 1; }).map(function (t) { return t[1] + '・次元參'; });
    if (miss.length) return '還缺：' + miss.join('、') + '（要放在背包裡、沒上鎖）';
    if (have(THREAD) < WEAVE_THREAD) return '天空的縫線不夠（需要 ' + WEAVE_THREAD + '）';
    return '';
  };
  var weave = function () {
    var w = weaveWhy(); if (w) return w;
    B.TYPES.forEach(function (t) { K.take(idOf(t[0], 6), 1); }); K.take(THREAD, WEAVE_THREAD);
    try { gainItem(WEAVE_DIM, 1, true, true); } catch (e) {}
    try { logSys('<span class="font-bold text-cyan-300">六種次元手環織成了次元手環。</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var paint = function (host) {
    if (!host) return; var old = host.querySelector('#afk-bracedim'); if (old) old.remove();
    var p = P(); if (!p || p.classicMode) return;
    var box = document.createElement('div'); box.id = 'afk-bracedim'; box.style.cssText = 'border:1px solid #155e75;border-radius:8px;padding:8px 10px;margin-top:10px;color:#e2e8f0;font-size:13.5px;line-height:1.55';
    var sc = scaleId(), l = list(), ww = weaveWhy();
    box.innerHTML = '<b style="color:#67e8f9">手環・次元階</b>　侵蝕龍鱗 ' + have(sc).toLocaleString() + '　天空的縫線 ' + have(THREAD).toLocaleString() + '　胤魂石 ' + have(YIN).toLocaleString()
      + '<div style="color:#94a3b8;font-size:12.5px">3 階的手環可以再升三個次元階，數值是 3 階的 1.2／1.4／1.6 倍；次元參另有次元效果。每階要侵蝕龍鱗 20／40／80、天空的縫線 5／10／20、胤魂石 5／10／15。</div>'
      + (l.length ? l.map(function (it) { var a = DB.items[it.id].afkBrace, w = upWhy(it); return '<div style="display:flex;align-items:center;gap:8px;margin-top:6px">' + K.itemIco(it.id, true) + '<span style="flex:1">' + esc(DB.items[it.id].n) + (w ? '<br><span style="color:#fca5a5;font-size:12.5px">' + esc(w) + '</span>' : '') + '</span><button type="button" class="btn" data-bdup="' + esc(it.uid) + '"' + (w ? ' disabled style="opacity:.5"' : '') + '>升次元' + DN[a.lv - 2] + '</button></div>'; }).join('') : '<div style="color:#94a3b8;font-size:12.5px;margin-top:4px">背包裡沒有可以升次元階的手環（要 3 階以上、沒上鎖）。</div>')
      + '<div style="display:flex;align-items:center;gap:8px;margin-top:8px;border-top:1px solid #1e293b;padding-top:8px">' + K.itemIco(WEAVE_DIM, true) + '<span style="flex:1">次元手環<br><span style="color:#94a3b8;font-size:12.5px">六種手環的次元參各一個＋天空的縫線 ' + WEAVE_THREAD + '。' + (ww ? '<span style="color:#fca5a5">' + esc(ww) + '</span>' : '') + '</span></span><button type="button" class="btn" data-bdweave="1"' + (ww ? ' disabled style="opacity:.5"' : '') + '>合成</button></div>';
    box.onclick = function (e) {
      var t = e.target.closest && e.target.closest('[data-bdup],[data-bdweave]'); if (!t || t.disabled) return;
      var w = t.hasAttribute('data-bdweave') ? weave() : upgrade(t.getAttribute('data-bdup'));
      if (w) try { logSys('<span class="text-rose-300">' + esc(w) + '。</span>'); } catch (er) {}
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
  try { console.log('[AFK-bracedim] 已登記：手環・次元階、次元手環'); } catch (e) {}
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
  var TXT = ['', '次元裂縫裡裁決之光的門檻從 10% 降到 5%；地圖侵蝕扣血每秒少 0.1%', '席琳套裝的件數需求再 −1（跟之魂、魂之符文合計最多 −3）', '對世界王傷害 +5%'];
  var refined = function (p) { try { var SD = W.__afkSherineDream; return !!(SD && SD.soulRefined && p && !p.classicMode && SD.soulRefined(p)); } catch (e) { return false; } };
  var raw = function (p) { return Math.max(0, Math.min(3, Math.floor(Number(p && p.afkSoulStage) || 0))); };
  var stage = function (p) { return refined(p) ? raw(p) : 0; };   
  
  (function hookRift(n) {
    var D = W.__afkDimRift, HK = W.__afkDimHooks;
    if (!D || !D.REDUCE || !HK || !HK.execPct) { if ((n || 0) < 60) setTimeout(function () { hookRift((n || 0) + 1); }, 500); return; }
    if (D.__soulStage) return; D.__soulStage = 1;
    D.REDUCE.push(['之魂・溯源 1 階', 0.1, function (p) { return stage(p) >= 1; }]);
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
    var p = P(); if (!p) return '沒有角色';
    if (p.classicMode) return '經典模式沒有之魂';
    var s = raw(p); if (s >= 3) return '已經到 3 階';
    if (!(Number(p.rebirth) >= 2)) return '要二轉以上';
    if (!refined(p)) return '要先裝著粹煉過的之魂';
    var c = COST[s + 1];
    if (K.have(SHARD) < c[0]) return '之魂碎片不夠（需要 ' + c[0] + '）';
    if (K.have(WATER) < c[1]) return '席琳的水之記憶不夠（需要 ' + c[1] + '）';
    if (K.have(SAND) < c[2]) return '凝結的時之沙不夠（需要 ' + c[2] + '）';
    return '';
  };
  var up = function () {
    var p = P(), w = why(); if (w) return w;
    var s = raw(p), c = COST[s + 1];
    K.take(SHARD, c[0]); K.take(WATER, c[1]); K.take(SAND, c[2]);
    p.afkSoulStage = s + 1;
    try { logSys('<span class="font-bold text-sky-300">之魂溯源到了 ' + (s + 1) + ' 階：' + TXT[s + 1] + '。</span>'); calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return '';
  };
  var paint = function (host) {
    if (!host) return; var old = host.querySelector('#afk-soulstage'); if (old) old.remove();
    var p = P(); if (!p || p.classicMode) return;
    var box = document.createElement('div'); box.id = 'afk-soulstage'; box.style.cssText = 'border:1px solid #0369a1;border-radius:8px;padding:8px 10px;margin-top:10px;color:#e2e8f0;font-size:13.5px;line-height:1.55';
    var s = raw(p), w = why(), c = COST[Math.min(3, s + 1)];
    box.innerHTML = '<b style="color:#7dd3fc">之魂・溯源</b>　目前 ' + s + '／3 階' + (s && !refined(p) ? '<span style="color:#fca5a5">（沒有裝著粹煉之魂，效果暫停）</span>' : '')
      + '<div style="color:#94a3b8;font-size:12.5px">' + [1, 2, 3].map(function (i) { return '<span style="color:' + (s >= i ? '#86efac' : '#94a3b8') + '">' + i + ' 階：' + TXT[i] + '</span>'; }).join('<br>') + '</div>'
      + (s >= 3 ? '' : '<div style="margin-top:6px">升 ' + (s + 1) + ' 階：之魂碎片 ' + K.have(SHARD) + '／' + c[0] + '、席琳的水之記憶 ' + K.have(WATER) + '／' + c[1] + '、凝結的時之沙 ' + K.have(SAND) + '／' + c[2]
        + '　<button type="button" class="btn" data-soulup="1"' + (w ? ' disabled style="opacity:.5"' : '') + '>溯源</button>' + (w ? '<br><span style="color:#fca5a5;font-size:12.5px">' + esc(w) + '</span>' : '') + '</div>');
    box.onclick = function (e) { var t = e.target.closest && e.target.closest('[data-soulup]'); if (!t || t.disabled) return; var r = up(); if (r) try { logSys('<span class="text-rose-300">' + esc(r) + '。</span>'); } catch (er) {} paint(host); };
    host.appendChild(box);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); try { if (npcId === NPC) setTimeout(function () { paint(document.getElementById('interaction-content')); }, 0); } catch (e) {} return r; };
    Object.keys(oNpc).forEach(function (k) { if (!(k in W.interactNPC)) W.interactNPC[k] = oNpc[k]; });
  }
  W.__afkSoulStage = { stage: stage, raw: raw, why: why, up: up, paint: paint, worldBoss: function (p) { return stage(p) >= 3 ? 0.05 : 0; }, COST: COST };
  try { console.log('[AFK-soulstage] 已登記：之魂・溯源'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-soulstage.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var TAGS = {
    boss: { n: '頭目' }, god: { n: '神族' }, human: { n: '人形' }, undead: { n: '不死' }, wolf: { n: '狼人' },
    dragon: { n: '龍族' }, demon: { n: '惡魔' }, beast: { n: '動物' }, insect: { n: '昆蟲' }, plant: { n: '植物' },
    element: { n: '元素' }, construct: { n: '無生物' }, large: { n: '大型' }, small: { n: '小型' }
  };
  var RACE = {
    god: ['神族'],
    human: ['人類', '人形', '亞人', '黑騎士', '強盜', '法師', '玩家', '妖魔', '食人妖精', '侏儒', '哥布林', '黑暗妖精', '黑暗精靈', '精靈', '歐吉', '拉斯塔巴德', '長老', '長者',
      '蜥蜴人', '邪惡蜥蜴', '歐姆', '思克巴', '蛇女', '人魚', '牛人', '鼠人', '巨人', '亞力安', '喀瑪', '提卡爾', '底比斯', '黑暗棲林者', '梅杜莎', '哈維', '潘', '安普', '多羅'],
    undead: ['不死', '殭屍', '吸血鬼', '巫妖', '死神', '幻影', '鬼火', '靈魂', '墳墓守護者'],
    wolf: ['狼人'],
    dragon: ['龍', '飛龍', '龍龜'],
    demon: ['惡魔', '魔族', '地獄犬', '異界生物', '眼魔', '妖怪', '裂縫'],
    beast: ['動物', '野獸', '魔狼', '格利芬', '奇美拉', '螃蟹', '鯊魚', '寄居蟹', '鮟鱇', '獨角獸', '不死鳥', '雪怪', '海星', '水生物', '卡司特', '阿西塔基奧', '變形怪'],
    insect: ['昆蟲', '蜘蛛', '毒蠍', '螞蟻', '蜈蚣'],
    plant: ['植物', '蘑菇', '爆彈花', '安特'],
    element: ['元素', '四色', '地靈'],
    construct: ['高崙', '星之守衛', '寶箱', '魔法生物', '史萊姆']
  };
  var BY = {}; Object.keys(RACE).forEach(function (k) { RACE[k].forEach(function (r) { (BY[r] = BY[r] || []).push(k); }); });
  var GOD_NAME = /女神|殷海薩|瑪普勒|帕格里奧|沙哈|葛蘭肯|伊娃|終焉的席琳|席琳伴身|席琳幻影|死亡女神/;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;
  var of = function (m) {
    if (!m || typeof m !== 'object') return [];
    if (cache && cache.has(m)) return cache.get(m);
    var out = [], add = function (k) { if (out.indexOf(k) < 0) out.push(k); };
    var race = String(m.race || ''), n = String(m.n || '');
    if (m.boss) add('boss');
    (BY[race] || []).forEach(add);
    if (m.un) add('undead');
    if (m.isWolf || /狼人/.test(n)) add('wolf');
    if (m._afkDragonStage) add('dragon');
    if (race === '神族' || (m.boss && GOD_NAME.test(n))) add('god');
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
    { key: 'petra', name: '佩特拉', stat: 'dr', vals: [1, 2, 3, 4, 5], maps: ['petra_baobab', 'petra_oasis', 'petra_canyon', 'petra_dry', 'petra_bandit', 'petra_nemesis', 'petra_ruins', 'petra_sandhell'] }
  ];
  var NAMES = {
    snow_sanctum: '古龍的聖地', snow_lava: '凝固的熔岩地帶', snow_collapse: '崩塌的雪壁', afk_hardin_time: '哈汀的時空', afk_solo_ice: '冰之女王的宮殿（單人）',
    cd_kent_1: '肯特地監1樓', cd_kent_2: '肯特地監2樓', cd_kent_3: '肯特地監3樓', cd_kent_4: '肯特地監4樓', cd_orc: '妖魔城堡地監（污濁之地）', cd_windwood: '風木城堡地監',
    afk_giltas_altar: '吉爾塔斯的祭壇', afk_flame_depth: '炎之深淵', afk_solo_soul: '屍魂塔（單人）', afk_ghostship: '幽靈船', afk_traitor_whisper: '謀叛者的低語',
    afk_solo_central: '中央寺院（單人）', afk_solo_firedragon: '火龍巢穴（單人）',
    afk_solo_belief1: '信念之塔1樓', afk_solo_belief2: '信念之塔2樓', afk_solo_belief3: '信念之塔3樓', afk_solo_belief4: '信念之塔4樓',
    afk_solo_ruin1: '破滅的奇岩地監1樓', afk_solo_ruin2: '破滅的奇岩地監2樓', afk_solo_ruin3: '破滅的奇岩地監3樓', afk_solo_ruin4: '破滅的奇岩地監4樓',
    petra_baobab: '猴麵包樹森林', petra_oasis: '佩特拉綠洲', petra_canyon: '砂之沙漠峽谷', petra_dry: '乾枯的沙漠地帶', petra_bandit: '盜賊團營地',
    petra_nemesis: '古代兵器涅默西斯駐紮地', petra_ruins: '廢墟都市入口', petra_sandhell: '沙地獄', time_room: '時光屋'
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
          DB.items[cardId(nm, ct.t)] = { n: nm + ' 的' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: nm, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
            d: '怪物卡片。使用以在卡片收集冊中登錄「' + nm + '」（' + ct.sfx + '效果）。' };
        });
      }
      (CARD_MOB_REGIONS[nm] = CARD_MOB_REGIONS[nm] || []); if (CARD_MOB_REGIONS[nm].indexOf(rk) < 0) CARD_MOB_REGIONS[nm].push(rk);
      (CARD_MOB_MAPS[nm] = CARD_MOB_MAPS[nm] || []); if (CARD_MOB_MAPS[nm].indexOf(mk) < 0) CARD_MOB_MAPS[nm].push(mk);
    };
    pool.forEach(function (mid) {
      var mob = DB.mobs[mid]; if (!mob || !mob.n || mob.race === '血盟' || mob.race === '建築') return;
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
  try { console.log('[AFK-cardregions] 已啟用：怪物卡冊補上新地區與副本'); } catch (e) {}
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
  var enemy = function (m) { return !!(m && m.curHp != null && !m._isAlly && !m._allyName && m.race !== '建築' && m.race !== '血盟' && !m._dummy && !m.afkRaid); };   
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
    return { t: '臨終詛咒 ×' + RCV.layers.toLocaleString(), c: act ? 'text-rose-400' : 'text-slate-400',
      ti: '這一趟打倒的 70 等以上小怪會留下臨終詛咒（回村清除）。每 1000 層，小怪倒下的反噬 ×1.1，最多 ×5' + (mu > 1 ? '（目前 ×' + (Math.round(mu * 10) / 10) + '）' : '') + '。' + (act ? '現在每秒扣全隊最大 HP ' + (Math.round(ps * 1000) / 10) + '%，還剩 ' + Math.ceil((last - t) / 10) + ' 秒。' : '目前沒有在扣血。') };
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
  var ZRX = /造成\s*((?:<[^>]*>)*)\s*0\s*((?:<\/[^>]*>)*)\s*點(魔法)?傷害/;
  if (typeof W.logCombat === 'function' && !W.logCombat.__afkZero) {
    var oLC = W.logCombat;
    var fLC = function (msg) {
      try {
        if (ZW.why && typeof msg === 'string' && Date.now() - ZW.at <= 30 && ZRX.test(msg)) {
          var a = Array.prototype.slice.call(arguments);
          a[0] = msg.replace(ZRX, function (all) { return all + '<span style="color:#93c5fd">（被擋下：' + ZW.why.replace(/[<>&]/g, '') + '）</span>'; });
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
        if (m.boss) { m._rrShield = m._rrShieldMax = Math.floor(N(m.hp) * c.barrier); m._rrBar = 1; log('<span class="font-bold" style="color:#93c5fd">【魔法屏障】</span>' + (m.n || '王') + ' 張開了屏障（' + Math.round(c.barrier * 100) + '% 最大 HP）。'); }
        else { if (lv === null) lv = mapLv(); if (lv >= 70) m._rrShield = m._rrShieldMax = Math.floor(N(m.hp) * c.mobShield); }
      } else if (m.boss && m._rrBar === 1 && t - m._rrBorn >= 600) {
        m._rrBar = 2; m._rrShield = m._rrShieldMax = shieldOf(m) + Math.floor(N(m.hp) * c.barrier);
        log('<span class="font-bold" style="color:#93c5fd">【魔法屏障】</span>' + (m.n || '王') + ' 再次張開屏障。');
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
          v = Math.floor(hpPart + Math.max(0, toS - a / mul)); if (!(v > 0)) zeroMark('護盾吸收 ' + Math.floor(a).toLocaleString());
          if (target._rrShield <= 0) { if (target.boss) log('<span style="color:#93c5fd">' + (target.n || '王') + ' 的屏障破了。</span>'); }
          else if (tk() >= (target._rrAbsLog || 0)) { target._rrAbsLog = tk() + 50; log('<span style="color:#93c5fd">【' + (target.boss ? '魔法屏障' : '護盾') + '】' + (target.n || '怪物') + ' 的護盾吸收了傷害（還剩 ' + Math.ceil(target._rrShield).toLocaleString() + '）。</span>'); }   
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
            log('<span class="font-bold" style="color:#fca5a5">【臨終的反噬】</span>' + (m.n || '王') + ' 倒下時反噬全隊：最大 HP −' + Math.round(pct * 100) + '%' + (fast ? '（30 秒內擊倒）' : '') + '。');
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
  var bluntRelic = function (w) { if (!w || !w.d.relic) return false; try { return (getWeaponTags(w.id) || []).some(function (t) { return /鈍器/.test(t); }); } catch (e) { return false; } };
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

  
  var fmtK = function (n) { n = Math.ceil(n); return n >= 1e8 ? (Math.round(n / 1e7) / 10) + '億' : n >= 1e4 ? (Math.round(n / 1e3) / 10) + '萬' : n.toLocaleString(); };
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
      var bk = SV.brk(m), t = '🛡 ' + fmtK(s) + (bk > 0 ? ' 碎盾+' + Math.round(bk * 100) + '%' : '') + (SV.pen(m) ? ' 穿透' : ''), tx = box.querySelector('.afk-rr-sht');
      if (tx.textContent !== t) { tx.textContent = t; box.title = '護盾還剩 ' + Math.ceil(s).toLocaleString() + '／' + Math.ceil(mx).toLocaleString() + '（打掉護盾前，傷害都被它吸收）'; }
    }
  };
  if (typeof W._renderMobsImpl === 'function') {
    var oRM = W._renderMobsImpl;
    W._renderMobsImpl = function () { var r = oRM.apply(this, arguments); try { paintShields(); } catch (e) {} return r; };
    try { (0, eval)('_renderMobsImpl = window._renderMobsImpl'); } catch (e) {}
  }
  setInterval(function () { try { if (mode()) paintShields(); } catch (e) {} }, 500);   
  W.__afkRiftRules = { CFG: CFG, mode: mode, mapLv: mapLv, RCV: RCV };
  try { console.log('[AFK-riftrules] 已啟用：次元裂縫／夢域鏡的王屏障、死亡反噬、王減傷、70 等以上小怪'); } catch (e) {}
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
    var p = P(); if (!p || !clanIsLeaderRole(p)) { alert('只有盟主可以讓位。'); return; }
    var sel = document.getElementById('afk-clan-heir'); var id = sel ? sel.value : '';
    var r = heirs(p).filter(function (x) { return x.id === id; })[0];
    if (!r) { alert('請選擇要接任的王族角色。'); return; }
    if (!confirm('把盟主讓給「' + (r.player.name || '王族') + '」？\n讓位後你仍是血盟成員。')) return;
    var mode = clanModeKey(p), me = clanRoleId(p);
    var res = _clanWithLock(function (st) {
      var info = st.modes[mode]; if (!info) return { commit: false, error: '你尚未加入血盟。' };
      if (info.leaderId !== me) return { commit: false, error: '你已經不是盟主了。' };
      info.leaderId = r.id;
      if (!st.members[r.id]) st.members[r.id] = { mode: mode, contribution: 0, buffOn: false, buffAt: 0 };
      return {};
    });
    if (!res.ok) { alert(res.error || '讓位失敗。'); return; }
    if (typeof logSys === 'function') logSys('<span class="text-amber-300 font-bold">盟主已讓給「' + esc(r.player.name || '王族') + '」。</span>');
    after();
  };
  W.afkClanDisband = function () {
    var p = P(); if (!p || !clanIsLeaderRole(p)) { alert('只有盟主可以解散血盟。'); return; }
    var info = clanGetModeInfo(p); if (!info) return;
    if (!confirm('確定要解散血盟「' + info.name + '」？\n血盟名字、陣營、城堡、所有成員的貢獻與血盟增益都會清除（血盟等級保留）。')) return;
    var typed = prompt('再確認一次：請輸入血盟名字「' + info.name + '」才會解散。');
    if (typed == null) return;
    if (String(typed).trim() !== info.name) { alert('名字不符，沒有解散。'); return; }
    var mode = clanModeKey(p), me = clanRoleId(p);
    var res = _clanWithLock(function (st) {
      var cur = st.modes[mode]; if (!cur) return { commit: false, error: '血盟已不存在。' };
      if (cur.leaderId !== me) return { commit: false, error: '你已經不是盟主了。' };
      st.modes[mode] = null;
      Object.keys(st.members).forEach(function (id) { if (st.members[id] && st.members[id].mode === mode) delete st.members[id]; });
      return {};
    });
    if (!res.ok) { alert(res.error || '解散失敗。'); return; }
    p.bloodPledge = null; p.clanName = null;
    if (typeof logSys === 'function') logSys('<span class="text-red-300 font-bold">血盟「' + esc(info.name) + '」已解散。</span>');
    after();
  };
  var paint = function () {
    var p = P(), div = document.getElementById('tab-clan'); if (!p || !div) return;
    try {
      var walker = document.createTreeWalker(div, NodeFilter.SHOW_TEXT), n;
      while ((n = walker.nextNode())) if (n.nodeValue.indexOf('・血盟不會解散') >= 0) n.nodeValue = n.nodeValue.replace('・血盟不會解散', '');
    } catch (e) {}
    if (div.querySelector('.afk-clan-admin') || !clanGetModeInfo(p) || !clanIsLeaderRole(p)) return;
    var hs = heirs(p);
    var box = document.createElement('div');
    box.className = 'afk-clan-admin border-t border-slate-700 pt-3';
    box.innerHTML = '<div class="text-slate-100 font-bold mb-2">盟主管理</div>'
      + '<div class="flex gap-2 mb-2">'
      + (hs.length ? '<select id="afk-clan-heir" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded">' + hs.map(function (r) { return '<option value="' + esc(r.id) + '">' + esc(r.player.name || '王族') + '（Lv' + (r.player.lv || 1) + '）</option>'; }).join('') + '</select>'
        + '<button class="btn px-3 py-2 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="afkClanTransfer()">讓位</button>'
        : '<div class="flex-1 text-slate-400 text-sm py-2">同模式下沒有其他王族角色可以接任。</div>')
      + '</div>'
      + '<button class="btn w-full py-2 font-bold bg-red-950 border-red-700 text-red-200" onclick="afkClanDisband()">解散血盟</button>'
      + '<div class="text-xs text-slate-400 mt-2">讓位免費。解散會清除血盟名字、陣營、城堡、成員貢獻與增益；血盟等級保留，之後可以重新創盟。</div>';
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
  if (T && T.register) T.register({ id: 'dmglabel', name: '增傷種類標示', group: '介面', desc: '物品說明裡提升傷害的字樣前面標上〔近戰〕〔遠程〕〔魔法〕〔屬性〕〔通用〕' });
  if (T && !T.enabled('dmglabel')) return;

  var RX = /(近\/遠\/魔法爆擊傷害|近距離爆擊傷害|近距離傷害|近戰傷害|遠距離爆擊傷害|遠距離傷害|遠程傷害|攻擊魔法造成的傷害|魔法爆擊傷害|魔法傷害|法術傷害|額外魔法點數|[火水風地]屬性(?:魔法)?傷害|屬性傷害|額外傷害|最終傷害|所有傷害|對頭目(?:造成的)?傷害|造成的傷害|爆擊傷害)(?!減免|抗性|吸收)/g;
  var NO = /受到|減免|承受|反彈|吸收|抵銷|免疫|敵人|怪物|對你|不受|不吃|不算|無視/;
  var KIND = function (w) {
    if (/^近\/遠/.test(w)) return 'all';
    if (/^近/.test(w)) return 'melee';
    if (/^遠/.test(w)) return 'ranged';
    if (/^[火水風地]屬性|^屬性/.test(w)) return 'ele';
    if (/魔法|法術/.test(w)) return 'magic';
    return 'all';
  };
  var NAME = { melee: '近戰', ranged: '遠程', magic: '魔法', ele: '屬性', all: '通用' };
  var tagText = function (s, html) {
    return s.replace(RX, function (w, _g, off, str) {
      var pre = str.slice(Math.max(0, off - 8), off);
      if (/〕\s*$/.test(pre) || NO.test(pre)) return w;
      if (/^\s*(?:[−\-－]|歸零|減半|魔法|影響|的傷害)/.test(str.slice(off + w.length, off + w.length + 4))) return w;   
      var k = KIND(w);
      return (html ? '<span class="afk-dl afk-dl-' + k + '">〔' + NAME[k] + '〕</span>' : '〔' + NAME[k] + '〕') + w;
    });
  };
  
  var tagHtml = function (h) {
    if (!h || typeof h !== 'string' || h.indexOf('傷害') < 0 && h.indexOf('魔法點數') < 0) return h;
    return h.replace(/(<[^>]*>)|([^<]+)/g, function (all, tag, txt, off, str) {
      if (tag) return tag;
      if (/〕<\/span>$/.test(str.slice(Math.max(0, off - 8), off))) return txt.charAt(0) + tagText(txt.slice(1), true);   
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
  if (T && T.register) T.register({ id: 'explog', name: '經驗日誌分頁', group: '介面', desc: '戰鬥日誌、系統日誌旁邊多一個「經驗日誌」分頁：每次打倒怪物顯示得到多少經驗、離下次升級還差多少' });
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
    b.id = 'logtab-btn-exp'; b.type = 'button'; b.className = 'logtab-btn'; b.textContent = '經驗日誌';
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
        var name = esc(m.n || '怪物'), atCap = lv1 >= cap(p), need = req(lv1) - ex1, pg1 = par(p);
        var pgain = 0;
        if (pg0 && pg1) { if (pg1.lv === pg0.lv) pgain = pg1.xp - pg0.xp; else { pgain = Math.max(0, pg0.cost - pg0.xp) + pg1.xp; for (var q = pg0.lv + 1; q < pg1.lv; q++) pgain += pcost(p, q + 1); } }
        if (!(gain > 0) && !(pgain > 0)) {
          
          if (!atCap) return r;
          var ref = 0;
          try { ref = Math.floor(N(m.exp) * (1 + (typeof partyExpBonusPct === 'function' ? N(partyExpBonusPct()) : 0) / 100) * (1 + (typeof dollFieldVal === 'function' ? N(dollFieldVal('expBonus')) : 0) / 100)); } catch (e) {}
          if (!(ref > 0)) return r;
          add('擊殺 <span class="text-amber-100">' + name + '</span>　經驗參考值 <b class="text-amber-200">' + fmt(ref) + '</b>' + '<br><span class="text-slate-400">已滿等（Lv.' + lv1 + '）' + (pg1 && pg1.max ? '，巔峰也已滿' : '') + '</span>');
          return r;
        }
        
        var line = '擊殺 <span class="text-amber-100">' + name + '</span>';
        if (gain > 0) line += '　獲得經驗 <b class="text-amber-200">' + fmt(gain) + '</b>';
        if (pgain > 0) line += '　' + (gain > 0 ? '巔峰經驗' : '獲得巔峰經驗') + ' <b class="text-fuchsia-200">' + fmt(pgain) + '</b>';
        if (gain > 0 && !atCap) line += '<br><span class="text-sky-300">下次升級所需 ' + fmt(need) + '！</span>';
        else if (pgain > 0) line += pg1.max ? '<br><span class="text-slate-400">巔峰已滿</span>' : '<br><span class="text-fuchsia-300">下次巔峰升級（P' + (pg1.lv + 1) + '）所需 ' + fmt(pg1.cost - pg1.xp) + '！</span>';
        add(line);
        if (lv1 > lv0) add('<span class="text-yellow-300 font-bold">升級了！目前 Lv.' + lv1 + '。</span>');
        if (pg0 && pg1 && pg1.lv > pg0.lv) add('<span class="text-fuchsia-300 font-bold">巔峰升級了！目前 P' + pg1.lv + '。</span>');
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
  var LEGACY = {"魔法騎士": ["火焰武器", "烈炎武器", "★極道落雷", "★火風暴"], "守護騎士": ["聖結界", "靈魂昇華", "鋼鐵防護", "護甲身軀"], "聖騎士": ["全部治癒術", "治癒能量風暴", "聖潔之光", "生命的祝福", "生命之泉"], "血咒騎士": ["★吸血鬼之吻", "魔力奪取"], "王庭近衛": ["聖結界", "大地屏障", "強力加速術"], "風誓劍衛": ["風之疾走", "體能激發", "★龍捲風"], "秘典劍使": ["魔法相消術", "魔法封印", "★雷霆風暴"], "蝕毒影衛": ["附加劇毒", "暗影閃避", "雙重破壞", "★暗影衝擊"], "血怒狂戰士": ["狂暴術", "燃燒鬥志", "雙重破壞"], "龍語連刃": ["雙重破壞", "★會心一擊", "強力加速術"], "鏡心騎士": ["鏡反射", "魔法屏障", "鏡像", "泰坦：魔法", "泰坦：岩石", "疼痛的歡愉"], "征服君主": ["狂暴術", "強力加速術", "亡命之徒", "★烈炎術"], "守誓君主": ["聖結界", "靈魂昇華", "大地屏障", "護甲身軀"], "光輝君主": ["全部治癒術", "治癒能量風暴", "聖潔之光", "生命的祝福", "生命之泉"], "噬血暴君": ["★吸血鬼之吻", "魔力奪取"], "王盾統帥": ["聖結界", "鋼鐵防護", "堅固防護", "反擊屏障"], "森庭領主": ["風之神射", "精準射擊", "生命之泉", "★三重矢", "★精靈之暈"], "王庭咒師": ["魔法相消術", "魔法封印", "★火風暴", "★雷霆風暴"], "夜冠君主": ["附加劇毒", "暗隱術", "雙重破壞", "燃燒鬥志", "★暗影衝擊"], "戰旗暴君": ["狂暴術", "尖刺盔甲", "體魄強健術", "泰坦：岩石"], "龍誓王": ["強力加速術", "屬性防禦", "龍之護鎧", "★流星雨"], "鏡廷之主": ["鏡反射", "鏡像", "魔法屏障", "〔幻覺三件組〕"], "風矢遊俠": ["強力加速術", "迴避提升", "精準目標", "★龍捲風"], "四季詠者": ["★流星雨", "★寒冰尖刺", "★雷霆風暴", "★震裂術"], "靈契使": ["召喚術", "造屍術", "體力回復術", "魔法屏障"], "血月詠者": ["★吸血鬼之吻", "魔力奪取"], "森林盾衛": ["聖結界", "堅固防護", "反擊屏障", "護甲身軀"], "王庭遊俠": ["狂暴術", "強力加速術", "全部治癒術", "精準目標"], "星弦術師": ["★火風暴", "★冰雪暴", "★雷霆風暴", "★究極光裂術"], "暗林獵手": ["附加劇毒", "暗隱術", "暗影閃避", "迴避提升", "★暗影衝擊"], "荒野戰弓": ["狂暴術", "燃燒鬥志", "體魄強健術", "泰坦：子彈"], "龍鱗射手": ["弱化術", "雙重破壞", "★破壞盔甲", "★奪命之雷"], "鏡羽幻射": ["鏡反射", "鏡像", "專注", "魔法屏障"], "奧術賢者": ["能量激發", "烈焰之魂", "屬性之火", "★污濁之水"], "星輝導師": ["生命的祝福", "生命之泉", "大地的祝福", "世界樹的呼喚"], "亡靈召喚師": ["召喚強力屬性精靈", "附加劇毒", "★驚悚死神", "〔幻覺三件組〕"], "血咒術士": ["★吸血鬼之吻", "魔力奪取"], "符甲賢者": ["鋼鐵防護", "堅固防護", "反擊屏障", "護甲身軀", "泰坦：魔法"], "星冠導師": ["屬性防禦", "大地的祝福", "精準目標"], "元素共鳴者": ["召喚強力屬性精靈", "烈炎武器", "屬性之火", "★污濁之水"], "暗蝕咒師": ["附加劇毒", "暗隱術", "暗影閃避", "迴避提升", "★暗影衝擊"], "血焰術士": ["燃燒鬥志", "烈焰之魂", "力量提升"], "龍語法師": ["屬性防禦", "能量激發", "★岩漿之箭", "★奪命之雷"], "幻夢編織者": ["暗隱術", "影之防護", "鏡反射", "鏡像", "〔幻覺三件組〕"], "影刃刺客": ["強力加速術", "狂暴術", "體能激發"], "毒影行者": ["弱化術", "★疾病術", "★毒咒", "★木乃伊的詛咒"], "夜幕守望": ["隱身術", "聖結界", "鏡反射"], "血影祭刃": ["★吸血鬼之吻", "魔力奪取"], "暗誓衛": ["聖結界", "鋼鐵防護", "反擊屏障", "護甲身軀"], "夜幕密使": ["全部治癒術", "魔法屏障", "強力加速術"], "月影獵刃": ["精準射擊", "風之疾走", "強力加速術", "★三重矢", "★精靈之暈"], "秘毒術士": ["魔法相消術", "★疾病術", "★冰錐", "★毒咒"], "血爪狂徒": ["狂暴術", "體力回復術", "尖刺盔甲", "狂暴"], "蝕龍獵手": ["弱化術", "強力加速術", "血之渴望", "★岩牢"], "影鏡殺手": ["鏡反射", "鏡像", "★心靈破壞", "★沉睡之霧"], "泰坦鬥士": ["狂暴術", "體魄強健術", "增幅防禦", "★衝擊之暈"], "不屈戰衛": ["聖結界", "靈魂昇華", "鋼鐵防護", "體力回復術"], "戰吼統領": ["強力加速術", "狂暴術", "祝福魔法武器", "勇猛意志"], "血怒戰神": ["★吸血鬼之吻", "魔力奪取"], "鐵壁破陣者": ["聖結界", "堅固防護", "反擊屏障", "大地屏障"], "戰旗統領": ["強力加速術", "魔法屏障", "全部治癒術", "閃亮之盾"], "獸靈鬥士": ["召喚術", "召喚屬性精靈", "風之疾走"], "符文戰狂": ["火焰武器", "祝福魔法武器", "★烈炎術", "★冰矛圍籬"], "影爪狂徒": ["暗影閃避", "迴避提升", "附加劇毒", "雙重破壞", "★暗影衝擊"], "龍血破軍": ["雙重破壞", "狂暴術", "血之渴望", "★破壞盔甲"], "幻甲巨人": ["鏡反射", "魔法相消術", "魔法屏障", "疼痛的歡愉", "〔幻覺三件組〕"], "鎖鏈獵龍者": ["雙重破壞", "精準射擊", "燃燒鬥志", "★破壞盔甲"], "龍鱗守護者": ["聖結界", "靈魂昇華", "鋼鐵防護", "護甲身軀"], "龍語祭司": ["全部治癒術", "治癒能量風暴", "屬性防禦", "生命的祝福"], "血鱗咒騎": ["★吸血鬼之吻", "魔力奪取"], "龍盾守望": ["聖結界", "堅固防護", "大地屏障", "反擊屏障"], "龍庭旗手": ["強力加速術", "狂暴術", "祝福魔法武器", "勇猛意志"], "翡翠龍使": ["召喚強力屬性精靈", "屬性防禦", "生命之泉", "大地的祝福"], "古語龍巫": ["魔法封印", "★流星雨", "★雷霆風暴", "★冰雪暴"], "暗鱗獵殺者": ["附加劇毒", "暗隱術", "暗影閃避", "迴避提升", "★暗影衝擊"], "龍血狂戰": ["狂暴術", "燃燒鬥志", "體力回復術", "狂暴"], "夢鱗行者": ["鏡反射", "鏡像", "魔法屏障", "〔幻覺三件組〕"], "幻刃術士": ["強力加速術", "狂暴術", "雙重破壞", "★極道落雷"], "鏡域織者": ["聖結界", "絕對屏障", "魔法封印", "鏡反射"], "夢靈塑師": ["召喚術", "召喚強力屬性精靈", "生命之泉"], "血鏡咒師": ["★吸血鬼之吻", "魔力奪取"], "鏡盾騎士": ["聖結界", "靈魂昇華", "堅固防護", "護甲身軀"], "幻廷指揮者": ["強力加速術", "狂暴術", "全部治癒術", "勇猛意志"], "森夢使": ["召喚強力屬性精靈", "生命的祝福", "風之神射", "★三重矢", "★精靈之暈"], "秘夢賢者": ["★火風暴", "★冰雪暴", "★雷霆風暴", "★震裂術"], "夜夢刺客": ["附加劇毒", "暗隱術", "雙重破壞", "★會心一擊", "★暗影衝擊"], "血鏡鬥士": ["狂暴術", "燃燒鬥志", "體力回復術", "護甲身軀"], "龍夢塑形師": ["屬性防禦", "強力加速術", "★流星雨", "★岩漿之箭"]};
  var AWAKEN = {"berserker:iron": ["增幅防禦", "尖刺盔甲", "★衝擊之暈"], "berserker:banner": ["勇猛意志", "閃亮之盾", "精準目標"], "berserker:dragon": ["血之渴望", "龍之護鎧", "★岩漿之箭"], "thunder:wind": ["風之疾走", "風之神射", "暴風神射"], "thunder:sage": ["強力加速術", "魔法屏障", "★極道落雷", "★雷霆風暴"], "thunder:phantom": ["鏡像", "專注", "〔幻覺三件組〕"], "paladin:oath": ["勇猛意志", "閃亮之盾", "王者加護"], "paladin:spirit": ["火焰武器", "烈炎武器", "屬性防禦", "大地屏障"], "paladin:radiant": ["聖結界", "靈魂昇華", "全部治癒術", "★究極光裂術"], "darkknight:steel": ["反擊屏障", "堅固防護", "★衝擊之暈"], "darkknight:curse": ["弱化術", "★吸血鬼之吻", "★疾病術"], "darkknight:drake": ["血之渴望", "★奪命之雷", "★驚悚死神"], "runeblade:rune": ["祝福魔法武器", "★火風暴", "★冰雪暴"], "runeblade:shadow": ["暗影閃避", "迴避提升", "★暗影衝擊"], "runeblade:mirror": ["鏡像", "疼痛的歡愉", "〔幻覺三件組〕"]};
  var TRIO = ['幻覺：歐吉', '幻覺：巫妖', '幻覺：鑽石高崙'];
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
      var n = String(s).replace('★', '').trim();
      (n === '〔幻覺三件組〕' ? TRIO : [n]).forEach(function (x) { if (m[x] && out.indexOf(m[x]) < 0) out.push(m[x]); });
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
  var isBlood = function (p) { var r = p && p.classPath && p.classPath.route, t = r && tree(r); return !!(t && t.category === '血咒派'); };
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
          if (isBlood(actor) && (sid === 'sk_vampire' || (skill && skill.n === '吸血鬼之吻'))) { amount = amount * 2; vamp = true; }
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
        var nameEle = /火|焰|熔|灼|炎|爆/.test(d.n) ? 'fire' : /水|雪|冰|海|凜/.test(d.n) ? 'water' : /風|鷹|雷/.test(d.n) ? 'wind' : /地|岩|石|蟻|土/.test(d.n) ? 'earth' : null;
        if (tags.some(function (x) { return /鈍器/.test(x); })) k = 'ph';
        else if (/破甲|AC\s*[+＋]|防禦.{0,4}降|盔甲破壞|破壞盔甲|物理.{0,4}易傷|脆弱|碎甲/.test(t)) k = 'ph';
        else if (/魔防\s*[−\-－]|魔防.{0,4}降|魔法.{0,4}易傷|魔法.{0,4}弱點|削弱魔|封印/.test(t)) k = 'mg';
        else if (d.type === 'wpn' && de) k = 'el:' + de;
        else if (/抗性\s*[−\-－]|抗性.{0,4}降|屬性.{0,4}易傷|弱點|灼熱|凍結|冰凍|雷擊|侵蝕/.test(t)) k = (de || nameEle) ? 'el:' + (de || nameEle) : 'mg';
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
          var b = document.createElement('button'); b.type = 'button'; b.textContent = '傳承'; if (leg) b.className = 'active';
          b.setAttribute('onclick', "classicSkillChooseMode('legacy')"); bar.appendChild(b);
        }
        if (!leg) return r;
        win.setAttribute('data-skill-mode', 'legacy');
        var hd = win.querySelector('.classic-skill-heading'); if (hd) hd.textContent = '傳承法術';
        var strip = win.querySelector('.classic-skill-tier-strip'); if (strip) strip.style.visibility = 'hidden';
        var cells = ids.map(function (id) {
          var sk = DB.skills[id], learned = (p.skills || []).indexOf(id) >= 0, need = W.skillReqLv(sk, id);
          var usable = learned && need != null && N(p.lv) >= need;
          var dim = learned ? (usable ? '' : ' classic-skill-unavailable') : ' classic-skill-unlearned';
          var status = !learned ? ('未學習・Lv' + (need == null ? '?' : need)) : (usable ? '已學習' : '需要 Lv' + need);
          var img = '<img src="' + (typeof getIconUrl === 'function' ? getIconUrl(sk, true) : '') + '" onerror="this.style.display=\'none\';" alt="' + esc(sk.n) + '">'
            + '<span class="classic-skill-name">' + esc(sk.n) + '</span><span class="classic-skill-status">' + status + '</span>';
          var tip = ' data-tip-skill="' + id + '" title="' + esc(sk.n) + (learned ? '' : '（到 Lv' + need + ' 就能用）') + '"';
          if (usable && sk.type === 'manual') return '<button class="classic-skill-cell tip-host' + dim + '"' + tip + ' onclick="manualCast(\'' + id + '\')">' + img + '</button>';
          return '<div class="classic-skill-cell tip-host' + dim + '"' + tip + '>' + img + (!learned ? '<span class="classic-skill-lock">◆</span>' : '') + '</div>';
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
    try { if (typeof logSys === 'function') logSys('<span class="text-cyan-300">流派的傳承法術：學會了 ' + add.join('、') + '。</span>'); } catch (e) {}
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
  if (T && T.register) T.register({ id: 'statsrc', name: '屬性來源明細', group: '介面', desc: '能力分頁點六大屬性的數字，列出點數從哪裡來' });
  if (T && !T.enabled('statsrc')) return;
  var K6 = ['str', 'dex', 'con', 'int', 'wis', 'cha'], NM = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力' };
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
      if (k === 'str' && dd.swordStr && s !== 'wpn' && p.eq.wpn) { try { var tg = getWeaponTags(p.eq.wpn.id); if (tg.indexOf('單手劍') >= 0 || tg.indexOf('雙手劍') >= 0) v += N(dd.swordStr); } catch (e) {} }
      if (v) { eq += v; eqList.push((dd.n || it.id) + ' ' + (v > 0 ? '+' : '') + v); }
    });
    var bf = 0, bfList = [];
    Object.keys(p.buffs || {}).forEach(function (s) { var sk = DB.skills && DB.skills[s]; if (N(p.buffs[s]) > 0 && sk && sk.d && N(sk.d[k])) { bf += N(sk.d[k]); bfList.push((sk.n || s) + ' +' + N(sk.d[k])); } });
    var tot = typeof W.__afkStatTotal === 'function' ? N(W.__afkStatTotal(k)) : N(p.d && p.d[k]);
    var src = p._afkStatSrc, pre = src ? src.pre[k] : null, post = src ? src.post[k] : null;
    out.push(['創角基礎', b, '']);
    out.push(['配點', a, '升級點數（Lv50 起每級 1 點、星辰藥水）分配的點數']);
    out.push(['萬能藥', pn, '']);
    out.push(['裝備本身', eq, eqList.join('、')]);
    out.push(['魔法、增益', bf, bfList.join('、')]);
    if (pre != null) {
      out.push(['套裝、收集、願望、遺物詞綴', pre - b - a - pn - eq - bf, '套裝效果、魔法娃娃全收集、巨靈的願望、百變的透明內衣、百變化身等']);
      out.push(['其他系統加成', post - pre, '至高的支配全能力、天賦、巔峰、城堡、標籤卡換算等']);
      if (tot !== post) out.push(['之後才加的', tot - post, '四大軍王、白鳥套裝的魅力、席琳夢域的魅力等']);
    } else out.push(['其他', tot - b - a - pn - eq - bf, '']);
    return { rows: out, total: tot };
  };
  var html = function (k) {
    var p = (typeof player !== 'undefined' && player && player.cls) ? player : null; if (!p || !p.d || !NM[k]) return '';
    var r = rows(p, k);
    var h = '<div class="afk-ss"><b class="afk-ss-t">點數從哪裡來</b><table>';
    r.rows.forEach(function (x) {
      if (!x[1] && x[0] !== '創角基礎' && x[0] !== '配點') return;
      h += '<tr><td>' + esc(x[0]) + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</td><td class="' + (x[1] < 0 ? 'neg' : '') + '">' + (x[1] > 0 ? '+' : '') + x[1] + '</td></tr>';
    });
    h += '<tr class="sum"><td>合計</td><td>' + r.total + '</td></tr></table>';
    if (N(p.bonus) > 0) h += '<p class="afk-ss-n">還有 ' + N(p.bonus) + ' 點升級點數沒分配。</p>';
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
