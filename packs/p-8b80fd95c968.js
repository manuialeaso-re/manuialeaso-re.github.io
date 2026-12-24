 
;try{ 


(function () {
  'use strict';
  if (typeof DB === 'undefined' || typeof window.recomputeStats !== 'function' || typeof window.getItemFullName !== 'function') { console.warn('[AFK-affix-plus] \u7f3a\u5c11\u6838\u5fc3\u51fd\u5f0f\uff0c\u7565\u904e'); return; }
  var W = window, T = W.AFK_TOGGLES;
  
  if (T && T.register) T.register({ id: 'affixplus', name: '\u795d\u798f\uff0f\u9060\u53e4\u4e09\u968e\u8207\u9f8d\u7d0b\u5e2b', desc: '\u795d\u798f\u8207\u9060\u53e4\u7cfb\u5404\u5206\u4e09\u968e\uff08\u6253\u5230\u6642 5% \u7b2c\u4e8c\u968e\u30011% \u7b2c\u4e09\u968e\uff09\u3001\u795d\u798f\uff0f\u9060\u53e4\u53ea\u80fd\u6253\u602a\u7522\u751f\uff1b\u71c3\u67f3\u6751\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u8ce6\u4e88\u4e0d\u5c48\u8005\u610f\u5fd7\u3001\u9f8d\u7684\u5370\u8a18\uff0f\u50b7\u75d5\u3001\u795e\u6a39\u8005\u7684\u8b9a\u79ae\u3001\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u8207\u795d\u798f\u8ce6\u4e88\u5377\u8ef8', group: '\u904a\u6232\u73a9\u6cd5' });
  var ON = !T || T.enabled('affixplus');
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var cnt = function (it) { return it && it.cnt == null ? 1 : Math.max(0, Math.floor(Number(it && it.cnt) || 0)); };

  
  var BLESS = { 2: { n: '\u6607\u83ef\u7684\u795d\u798f', c: '#fbbf24' }, 3: { n: '\u81f3\u9ad8\u7684\u795d\u798f', c: '#fde047' } };
  
  var ANC_T = { 1: { p: '' }, 2: { p: '\u89ba\u9192\u7684', st: 'font-weight:700;' }, 3: { p: '\u5275\u4e16\u7684', st: 'font-weight:800;text-shadow:0 0 6px currentColor,0 0 10px currentColor;' } };
  var ANC_ST = {
    wpn: { ancient: [['\u984d\u5916\u50b7\u5bb3', 2], ['\u9b54\u6cd5\u50b7\u5bb3', 1]], eternal: [['\u984d\u5916\u50b7\u5bb3', 4]], immortal: [['\u984d\u5916\u547d\u4e2d', 4]], primordial: [['\u9b54\u6cd5\u50b7\u5bb3', 2]] },
    arm: { ancient: [['\u50b7\u5bb3\u6e1b\u514d', 2]], eternal: [['\u9632\u79a6(AC)', -2]], immortal: [['\u8ff4\u907f(ER)', 2]], primordial: [['\u9b54\u9632(MR)', 4]] },
    acc: { ancient: [['\u50b7\u5bb3\u6e1b\u514d', 1], ['\u9b54\u9632(MR)', 1]], eternal: [['\u984d\u5916\u50b7\u5bb3', 1], ['\u9632\u79a6(AC)', -1]], immortal: [['\u984d\u5916\u50b7\u5bb3', 1], ['\u984d\u5916\u547d\u4e2d', 1]], primordial: [['\u9b54\u9632(MR)', 2], ['\u984d\u5916\u9b54\u6cd5\u9ede\u6578', 2]] }
  };
  var ancTxt = function (slot, v, L) { return ((ANC_ST[slot] || {})[v] || []).map(function (x) { var n = x[1] * L; return x[0] + (n < 0 ? '' : '+') + n; }).join('\uff0c'); };
  var ancCls = function (a) { try { return typeof ancColorClass === 'function' ? ancColorClass(a) : 'c-ancient'; } catch (e) { return 'c-ancient'; } };
  var WILL = {
    royal: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u738b\u65cf)', s: '\u4e0d\u5c48\u30fb\u738b\u65cf', d: 'AC \u22123\u3001\u9b54\u9632 +5\u3001\u984d\u5916\u547d\u4e2d +2\u3001HP \u81ea\u7136\u6062\u5fa9 +5', lore: '\u300c\u738b\u51a0\u53ef\u4ee5\u88ab\u596a\u8d70\uff0c\u738b\u8005\u7684\u80cc\u5f71\u4e0d\u6703\u3002\u300d\u2014\u2014\u88ab\u53cd\u738b\u80af\u6069\u596a\u53bb\u738b\u5ea7\u3001\u4ecd\u8209\u8d77\u65d7\u5e5f\u7684\u4e9e\u4e01\u738b\u5b50', st: { ac: -3, mr: 5, extraHit: 2, hpR: 5 } },
    knight: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u9a0e\u58eb)', s: '\u4e0d\u5c48\u30fb\u9a0e\u58eb', d: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3\u3001AC \u22122\u3001\u50b7\u5bb3\u6e1b\u514d +2', lore: '\u300c\u65b7\u4e86\u7684\u528d\u9084\u80fd\u63e1\uff0c\u65b7\u4e86\u7684\u8a93\u8a00\u5c31\u4ec0\u9ebc\u90fd\u4e0d\u5269\u3002\u300d\u2014\u2014\u80af\u7279\u57ce\u6700\u5f8c\u4e00\u540d\u5b88\u57ce\u9a0e\u58eb', st: { meleeDmg: 3, ac: -2, dr: 2 } },
    elf: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u5996\u7cbe)', s: '\u4e0d\u5c48\u30fb\u5996\u7cbe', d: '\u9060\u8ddd\u96e2\u50b7\u5bb3 +3\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +3\u3001MP \u81ea\u7136\u6062\u5fa9 +3', lore: '\u300c\u53ea\u8981\u4e16\u754c\u6a39\u9084\u6709\u4e00\u7247\u8449\u5b50\uff0c\u5996\u7cbe\u7684\u5f13\u5f26\u5c31\u4e0d\u6703\u9b06\u3002\u300d\u2014\u2014\u5996\u7cbe\u68ee\u6797\u7684\u5b88\u671b\u8005', st: { rangedDmg: 3, rangedHit: 3, mpR: 3 } },
    mage: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u6cd5\u5e2b)', s: '\u4e0d\u5c48\u30fb\u6cd5\u5e2b', d: '\u9b54\u6cd5\u50b7\u5bb3 +3\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +3\u3001MP \u81ea\u7136\u6062\u5fa9 +5', lore: '\u300c\u5492\u6587\u6703\u88ab\u6253\u65b7\uff0c\u610f\u5fd7\u4e0d\u6703\u3002\u300d\u2014\u2014\u8c61\u7259\u5854\u6700\u5f8c\u4e00\u4f4d\u6c92\u6709\u9003\u8d70\u7684\u9b54\u6cd5\u5e2b', st: { magicDmg: 3, extraMp: 3, mpR: 5 } },
    dark: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u9ed1\u6697\u5996\u7cbe)', s: '\u4e0d\u5c48\u30fb\u9ed1\u5996', d: '\u8fd1\u8ddd\u96e2\u7206\u64ca +2%\u3001\u984d\u5916\u50b7\u5bb3 +2\u3001\u8ff4\u907f +2', lore: '\u300c\u88ab\u653e\u9010\u5230\u9ed1\u6697\u88e1\u7684\u4eba\uff0c\u6700\u61c2\u5f97\u600e\u9ebc\u5728\u9ed1\u6697\u88e1\u6d3b\u4e0b\u53bb\u3002\u300d\u2014\u2014\u6c89\u9ed8\u6d1e\u7a74\u7684\u6697\u6bba\u8005', st: { meleeCrit: 2, extraDmg: 2, er: 2 } },
    dragon: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u9f8d\u9a0e\u58eb)', s: '\u4e0d\u5c48\u30fb\u9f8d\u9a0e', d: '\u984d\u5916\u50b7\u5bb3 +2\u3001\u50b7\u5bb3\u6e1b\u514d +2\u3001\u706b\uff0f\u6c34\uff0f\u98a8\uff0f\u5730\u5c6c\u6027\u6297\u6027\u5404 +5', lore: '\u300c\u6211\u5011\u7684\u8840\u88e1\u6d41\u8457\u9f8d\u3002\u9f8d\u4e0d\u6703\u8dea\u3002\u300d\u2014\u2014\u8c9d\u5e0c\u6469\u65af\u7684\u9f8d\u9a0e\u58eb', st: { extraDmg: 2, dr: 2, resFire: 5, resWater: 5, resWind: 5, resEarth: 5 } },
    illusion: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u5e7b\u8853\u58eb)', s: '\u4e0d\u5c48\u30fb\u5e7b\u8853', d: '\u9b54\u6cd5\u50b7\u5bb3 +2\u3001\u9b54\u6cd5\u547d\u4e2d +3\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +2', lore: '\u300c\u5e7b\u8c61\u6703\u788e\uff0c\u770b\u7a7f\u5e7b\u8c61\u7684\u773c\u775b\u4e0d\u6703\u3002\u300d\u2014\u2014\u5e0c\u57f9\u5229\u4e9e\u7684\u5e7b\u8853\u5e2b', st: { magicDmg: 2, magicHit: 3, extraMp: 2 } },
    warrior: { n: '\u4e0d\u5c48\u8005\u610f\u5fd7(\u6230\u58eb)', s: '\u4e0d\u5c48\u30fb\u6230\u58eb', d: '\u984d\u5916\u50b7\u5bb3 +3\u3001\u984d\u5916\u547d\u4e2d +3\u3001\u50b7\u5bb3\u6e1b\u514d +3', lore: '\u300c\u5012\u4e0b\u7684\u6b21\u6578\uff0c\u53ea\u8981\u6bd4\u7ad9\u8d77\u4f86\u7684\u6b21\u6578\u5c11\u4e00\u6b21\u5c31\u5920\u4e86\u3002\u300d\u2014\u2014\u5728\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6c99\u7058\u4e0a\u9192\u4f86\u7121\u6578\u6b21\u7684\u6230\u58eb', st: { extraDmg: 3, extraHit: 3, dr: 3 } }
  };
  var DRAGON = {
    earth: { n: '\u5730\u9f8d', dn: '\u5b89\u5854\u745e\u65af', re: /\u5b89\u5854\u745e\u65af/, c: '#fcd34d', key: 'antharas' },
    water: { n: '\u6c34\u9f8d', dn: '\u6cd5\u5229\u6602', re: /\u6cd5\u5229\u6602/, c: '#7dd3fc', key: 'fafurion' },
    fire: { n: '\u706b\u9f8d', dn: '\u5df4\u62c9\u5361\u65af', re: /\u5df4\u62c9\u5361\u65af/, c: '#fb923c', key: 'valakas' },
    wind: { n: '\u98a8\u9f8d', dn: '\u6797\u5fb7\u62dc\u723e', re: /\u6797\u5fb7\u62dc\u723e/, c: '#86efac', key: 'lindvior' }
  };
  var ELES = ['earth', 'water', 'fire', 'wind'];
  var RES = { resFire: '\u706b', resWater: '\u6c34', resWind: '\u98a8', resEarth: '\u5730', resNone: '\u7121' };
  var RES_KEYS = Object.keys(RES);
  var SHARD = 'afk_dmark_shard', STONE = 'afk_dmark_stone', DRES = 'afk_dres_shard';
  var PARTS = ['heart', 'claw', 'eye', 'fang', 'flesh', 'bone', 'blood', 'scale'];
  var partIds = function (e) { return PARTS.map(function (x) { return 'mat_' + DRAGON[e].key + '_' + x; }); };
  var COST = { stone: 20, mark: 1, scar: 1, star: 20, starMax: 3, starPct: 5, tree: 5, dres: 100, will: 1, asc: 5, supreme: 10, supremeShard: 5, hidden: 100 };
  W.__afkAffixPlus = { on: ON, BLESS: BLESS, ANC_T: ANC_T, WILL: WILL, DRAGON: DRAGON, COST: COST, ancTxt: ancTxt };

  
  var ITEMS = {
    afk_dmark_stone: { n: '\u9f8d\u7684\u5370\u8a18\u77f3', c: 'text-amber-200', img: 'assets/icons/items/\u53d7\u5c01\u5370 \u5730\u9f8d\u4e4b\u9b54\u773c.png', d: '\u4e8c\u5341\u500b\u9f8d\u5370\u788e\u7247\u58d3\u6210\u7684\u77f3\u982d\uff0c\u88e1\u9762\u56db\u689d\u9f8d\u7684\u6c23\u606f\u9084\u5728\u4e92\u76f8\u6495\u54ac\u3002\u5728\u71c3\u67f3\u6751\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u90a3\u88e1\u70ba\u6b66\u5668\u523b\u4e0a\u300c\u9f8d\u7684\u5370\u8a18\u300d\u6216\u70ba\u76fe\u724c\uff0f\u76d4\u7532\u7559\u4e0b\u300c\u9f8d\u7684\u50b7\u75d5\u300d\uff0c\u6bcf\u6b21 1 \u9846\u3001\u9f8d\u662f\u96a8\u6a5f\u7684\uff0c\u53ef\u4ee5\u4e00\u76f4\u6d17\u5230\u60f3\u8981\u7684\u90a3\u689d\u3002' },
    afk_dmark_shard: { n: '\u9f8d\u5370\u788e\u7247', c: 'text-yellow-300', img: 'assets/icons/items/\u9f8d\u4e4b\u947d\u77f3.png', d: '\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u6e4a\u6210\u4e00\u5957\uff0c\u5728\u71c3\u67f3\u6751\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u90a3\u88e1\u63db\u6210 1 \u500b\u788e\u7247\u300220 \u500b\u58d3\u6210 1 \u9846\u9f8d\u7684\u5370\u8a18\u77f3\uff1b\u4e5f\u662f\u81f3\u9ad8\u7684\u795d\u798f\u7684\u6750\u6599\u3002' },
    afk_dres_shard: { n: '\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u610f\u5fd7\u50b3\u627f\u788e\u7247', c: 'text-violet-300', img: 'assets/icons/items/\u9ed1\u6697\u5996\u7cbe\u7684\u9748\u9b42\u6c34\u6676.png', d: '\u66fe\u7d93\u5c0d\u6297\u95c7\u9f8d\u54c8\u723e\u5df4\u65af\u3001\u6700\u5f8c\u5728\u5922\u4e2d\u6b7b\u53bb\u7684\u4eba\u5011\u7559\u4e0b\u7684\u610f\u5fd7\u3002\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u6389\u843d\uff08\u4e00\u822c\u602a 0.1%\u3001\u982d\u76ee\u5fc5\u6389 1 \u500b\uff09\u3002100 \u500b\u53ef\u5728\u71c3\u67f3\u6751\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u90a3\u88e1\u70ba\u9632\u5177\u8ce6\u4e88\u300c\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u300d\uff08\u7121\u5c6c\u6027\u6297\u6027 +10\uff09\u3002' }
  };
  
  
  var BSCR = { wpn: { src: 'scroll_weapon_b', n: '\u6b66\u5668', img: 'assets/icons/items/\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8.png' }, arm: { src: 'scroll_armor_b', n: '\u9632\u5177', img: 'assets/icons/items/\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8.png' } };
  var BCOST = { 1: 100, 2: 500, 3: 800 }, BTIER = { 1: '\u4e00\u968e', 2: '\u4e8c\u968e', 3: '\u4e09\u968e' }, BNAME = { 1: '\u795d\u798f\u7684', 2: '\u6607\u83ef\u7684\u795d\u798f', 3: '\u81f3\u9ad8\u7684\u795d\u798f' };
  var bsId = function (k, lv) { return 'afk_bless_' + k + '_' + lv; };
  ['wpn', 'arm'].forEach(function (k) {
    [1, 2, 3].forEach(function (lv) {
      ITEMS[bsId(k, lv)] = { n: BSCR[k].n + '\u795d\u798f\u8ce6\u4e88\u5377\u8ef8\uff08' + BTIER[lv] + '\uff09', c: lv === 3 ? 'text-yellow-200' : lv === 2 ? 'text-amber-300' : 'text-yellow-400', img: BSCR[k].img,
        d: '\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\u628a ' + BCOST[lv] + ' \u5f35\u300c\u795d\u798f\u7684 \u5c0d' + (k === 'wpn' ? '\u6b66\u5668' : '\u76d4\u7532') + '\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u91cd\u65b0\u6284\u5beb\u6210\u7684\u5377\u8ef8\u3002\u4ea4\u7d66\u5979\uff0c\u53ef\u4ee5\u8b93\u4e00\u4ef6' + BSCR[k].n + '\u5e36\u4e0a\u300c' + BNAME[lv] + '\u300d\uff08\u795d\u798f\u6548\u679c ×' + lv + '\uff09\uff1b\u53ea\u80fd\u5f80\u4e0a\u5347\u3002' };
    });
  });
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', p: 0, c: x.c, img: x.img, noUse: true, gachaWeight: 0, d: x.d };
    try { if (typeof miscCatKey === 'function' && typeof MISC_CAT_ITEMS !== 'undefined') { var k = miscCatKey(id, DB.items[id]); if (k && MISC_CAT_ITEMS[k] && !MISC_ITEM_CAT[id]) { MISC_CAT_ITEMS[k].push(id); MISC_ITEM_CAT[id] = k; if (typeof OBTAINABLE_MISC !== 'undefined') OBTAINABLE_MISC[id] = true; } } } catch (e) {}
  });

  
  var isAccSlot = function (d) { return d && (d.type === 'acc' || d.slot === 'ring' || d.slot === 'amulet' || d.slot === 'belt' || d.slot === 'ear'); };
  var isEquip = function (d) { return !!d && !d.gmOnly && ((d.type === 'wpn' && !d.isArrow) || ((d.type === 'arm' || d.type === 'acc') && d.slot !== 'petwpn' && d.slot !== 'petarm' && d.slot !== 'doll')); };
  var KIND = {
    weapon: function (d) { return isEquip(d) && d.type === 'wpn'; },
    scar: function (d) { return isEquip(d) && (d.slot === 'shield' || d.slot === 'armor'); },
    armor: function (d) { return isEquip(d) && d.type === 'arm'; },
    any: function (d) { return isEquip(d); },
    blessed: function (d, it) { return isEquip(d) && it && it.bless && it.bless !== 'cursed'; }
  };
  var dragonOf = function (mob) { if (!mob || !mob.n) return null; for (var i = 0; i < ELES.length; i++) if (DRAGON[ELES[i]].re.test(mob.n)) return ELES[i]; return null; };
  var eqList = function (a) { var e = a && a.eq || {}, out = []; for (var k in e) if (e[k] && e[k].id) out.push([k, e[k]]); return out; };
  var stars = function (n) { return Math.max(0, Math.min(COST.starMax, Math.floor(Number(n) || 0))); };
  var markItem = function (a) {   
    var e = a && a.eq || {};
    if (e.wpn && e.wpn.dmark) return e.wpn;
    if (e.offwpn && e.offwpn.dmark) return e.offwpn;
    return null;
  };
  var markOf = function (a) { var it = markItem(a); return it ? it.dmark : null; };
  var scarItems = function (a) { return eqList(a).filter(function (x) { var d = DB.items[x[1].id]; return d && (d.slot === 'shield' || d.slot === 'armor'); }).map(function (x) { return x[1]; }); };
  var hasScar = function (a, ele) { return scarItems(a).some(function (it) { return it.dscar && (it.dscar === true || !ele || it.dscar === ele); }); };
  var scarStar = function (a, ele) { var b = -1; scarItems(a).forEach(function (it) { if (it.dscar && (it.dscar === true || it.dscar === ele)) b = Math.max(b, stars(it.dscarStar)); }); return b; };
  var scarHidden = function (a) { return scarItems(a).some(function (it) { return it.dscarHidden; }); };
  var markHidden = function (a) { var e = a && a.eq || {}; return !!((e.wpn && e.wpn.dmarkHidden) || (e.offwpn && e.offwpn.dmarkHidden)); };
  var sealed = function (p) { return !!(p && p.afkFinal2 && p.afkFinal2.result === 'lose' && !p.afkFinal2.pending); };
  var willOk = function (p) { return !!p && !sealed(p) && ((p.rebirth > 0) || (p.lv || 1) >= 80); };

  
  var extraSig = function (it) {
    var s = '';
    if (it.blessLv > 1) s += '|BL' + it.blessLv;
    if (it.ancLv > 1) s += '|AL' + it.ancLv;
    if (it.will) s += '|W' + it.will;
    if (it.dmark) s += '|M' + it.dmark;
    if (it.dscar) s += '|S' + it.dscar;
    if (it.dmarkStar || it.dscarStar) s += '|*' + stars(it.dmarkStar) + stars(it.dscarStar);
    if (it.dmarkN || it.dscarN) s += '|N' + (it.dmarkN || 0) + '.' + (it.dscarN || 0) + (it.dmarkHidden ? 'h' : '') + (it.dscarHidden ? 'H' : '');
    if (it.tree && it.tree.length) s += '|T' + it.tree.join('+');
    if (it.dres) s += '|R';
    return s;
  };
  if (typeof W.itemSig === 'function') { var oSig = W.itemSig; W.itemSig = function (it) { return oSig.apply(this, arguments) + (it ? extraSig(it) : ''); }; }

  
  
  
  var pledgeDepth = 0;
  var killLoot = function () { if (pledgeDepth > 0) return true; try { return typeof _lootMobInfo !== 'undefined' && !!_lootMobInfo; } catch (e) { return false; } };
  if (ON) W.__afkKillLoot = killLoot;
  if (ON && typeof W.pledgeBonusDrop === 'function') {
    var oPB = W.pledgeBonusDrop;
    W.pledgeBonusDrop = function () { pledgeDepth++; try { return oPB.apply(this, arguments); } finally { pledgeDepth--; } };
  }
  if (ON && typeof W.rollAffixesNew === 'function') {
    var oRoll = W.rollAffixesNew;
    W.rollAffixesNew = function () {
      var r = oRoll.apply(this, arguments);   
      try { if (r && r.bless === true && !killLoot()) r.bless = false; } catch (e) {}
      return r;
    };
  }
  
  if (ON && typeof W.antHeirloomOpen === 'function') {
    var oHeir = W.antHeirloomOpen;
    W.antHeirloomOpen = function () {
      var p = P(), before = {}, self = this, args = arguments, oLog = W.logSys;
      if (p) p.inv.forEach(function (i) { if (i) before[i.uid] = i.bless; });
      W.logSys = function (h) { if (String(h).indexOf('\u5bf6\u7269\u53d7\u5230\u795d\u798f') >= 0) return; return oLog.apply(this, arguments); };
      try { return oHeir.apply(self, args); }
      finally { W.logSys = oLog; try { if (p) p.inv.forEach(function (i) { if (i && i.bless === true && before[i.uid] !== true) i.bless = false; }); } catch (e) {} }
    };
  }
  
  var mergeSame = function (it) {
    try {
      var inv = player.inv, s = itemSig(it); if (it.gw) return it;
      for (var j = 0; j < inv.length; j++) {
        var x = inv[j]; if (!x || x === it || x.gw || itemSig(x) !== s) continue;
        x.cnt = cnt(x) + cnt(it); if (it.lock) { x.lock = true; x.junk = false; }
        var k = inv.indexOf(it); if (k >= 0) inv.splice(k, 1);
        return x;
      }
    } catch (e) {}
    return it;
  };
  W.__afkMergeSameStack = mergeSame;
  var rollTier = function () { var x = Math.random(); return x < 0.01 ? 3 : x < 0.06 ? 2 : 0; };
  var ancKey = function (a) { return a === true ? 'ancient' : a; };
  var ancBase = function (a) { return ({ eternal: '\u6c38\u6046', immortal: '\u4e0d\u673d', primordial: '\u592a\u521d' })[ancKey(a)] || '\u9060\u53e4'; };
  var ancTierName = function (a, L) { return (ANC_T[L] ? ANC_T[L].p : '') + ancBase(a); };
  if (ON && typeof W.gainItem === 'function') {
    var oGain = W.gainItem;
    W.gainItem = function () {
      var info = oGain.apply(this, arguments);
      try {
        if (info && (info.bless === true || info.anc) && killLoot() && player && player.inv) {
          var bl = info.bless === true ? rollTier() : 0, al = info.anc ? rollTier() : 0;
          if (bl > 1 || al > 1) {
            var it = null;
            for (var i = player.inv.length - 1; i >= 0; i--) {
              var x = player.inv[i];
              if (x && x.id === info.id && (x.bless === true) === (info.bless === true) && x.anc === info.anc && !(x.blessLv > 1) && !(x.ancLv > 1) && (Number(x.en) || 0) === (Number(info.en) || 0)) { it = x; break; }
            }
            if (it) {
              if (cnt(it) > 1) { it.cnt = cnt(it) - 1; it = Object.assign({}, it, { uid: uid(), cnt: 1 }); player.inv.push(it); }
              var d = DB.items[it.id], nm = d ? d.n : '';
              if (bl > 1) { it.blessLv = bl; info.blessLv = bl; sys('<span class="c-sherine font-bold">\u2726\u2726 ' + esc(nm) + ' \u5e36\u8457\u300c' + BLESS[bl].n + '\u300d\uff01\uff08\u795d\u798f\u6548\u679c ×' + bl + '\uff09\u2726\u2726</span>'); }
              if (al > 1) { it.ancLv = al; info.ancLv = al; sys('<span class="c-sherine font-bold">\u2726\u2726 ' + esc(nm) + ' \u5e36\u8457\u300c' + ancTierName(it.anc, al) + '\u300d\uff01\uff08\u9060\u53e4\u6548\u679c ×' + al + '\uff09\u2726\u2726</span>'); }
              try { if (!it.lock) { var jd = DB.items[it.id]; it.junk = !!(player.junkPrefs && player.junkPrefs[itemSig(it)]) && !(jd && jd.noJunk); } } catch (e) {}   
              mergeSame(it);   
            }
          }
        }
      } catch (e) {}
      return info;
    };
  }

  
  var blessSlot = function (k, d) { return (k === 'wpn' || k === 'offwpn' || d.type === 'wpn') ? 'wpn' : (isAccSlot(d) ? 'acc' : 'arm'); };
  var applyItem = function (dd, k, it) {
    var d = DB.items[it.id]; if (!d) return;
    if (it.bless === true && it.blessLv > 1 && typeof applyBlessStats === 'function') for (var i = 1; i < Math.min(3, it.blessLv); i++) applyBlessStats(dd, true, blessSlot(k, d));
    if (it.anc && it.ancLv > 1 && typeof applyAncStats === 'function') for (var j = 1; j < Math.min(3, it.ancLv); j++) applyAncStats(dd, it.anc, blessSlot(k, d));
    if (it.will && WILL[it.will] && d.type === 'wpn') { var st = WILL[it.will].st; for (var s in st) dd[s] = (Number(dd[s]) || 0) + st[s]; }
    if (it.tree && it.tree.length) it.tree.forEach(function (r) { if (RES[r]) dd[r] = (Number(dd[r]) || 0) + 10; });
    if (it.dres && d.type === 'arm') dd.resNone = (Number(dd.resNone) || 0) + 10;
  };
  var oRe = W.recomputeStats;
  W.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try { var p = typeof player !== 'undefined' ? player : null; if (ON && p && p.d && p.eq) eqList(p).forEach(function (x) { applyItem(p.d, x[0], x[1]); }); } catch (e) { console.warn('[AFK-affix-plus] recompute', e); }
    return r;
  };

  
  var markHooked = false;   
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (markHooked || !C || typeof C.damage !== 'function' || C.damage.__afkMark) return; markHooked = true;
    var oD = C.damage;
    C.damage = function (actor, target, amount) {
      var v = oD.apply(this, arguments);
      try {
        if (v > 0 && actor && target) {
          var mi = markItem(actor); if (mi && dragonOf(target) === mi.dmark) v = Math.floor(v * (1.5 + COST.starPct / 100 * stars(mi.dmarkStar)));
          if (target.boss && markHidden(actor) && C.inDungeon && C.inDungeon()) v = Math.floor(v * 1.5);
        }
      } catch (e) {}
      return v;
    };
    C.damage.__afkMark = true;
  };
  if (ON) { hookDamage(); W.addEventListener('load', hookDamage); }

  
  
  var takenMods = W.__afkTakenMods = W.__afkTakenMods || [];
  if (ON) takenMods.push(function (ent, mob) { var e = dragonOf(mob); if (!e) return 1; var st = scarStar(ent, e); return (st >= 0 ? 0.5 - COST.starPct / 100 * st : 1) * (scarHidden(ent) ? 0.5 : 1); });
  var depth = 0, pendingKill = false;
  var oKill = W.killPlayer;
  if (typeof oKill === 'function') W.killPlayer = function () { if (depth > 0) { pendingKill = true; return; } return oKill.apply(this, arguments); };
  var multFor = function (ent, mob, kind) { var m = 1; takenMods.forEach(function (f) { try { var v = Number(f(ent, mob, kind)); if (v >= 0 && isFinite(v)) m *= v; } catch (e) {} }); return m; };
  
  W.__afkTaken = function (ent, dmg, mob, kind) {
    if (!(dmg > 0)) return dmg;
    if (mob && W.TwistedSpace?.gdHere?.()) { try { W.TwistedSpace.onHit(ent, mob, kind); } catch (e) {} }   
    var m = multFor(ent, mob, kind), v;
    if (typeof W.__afkArtsTaken === 'function') v = W.__afkArtsTaken(ent, dmg, mob, kind, m);   
    else v = dmg * Math.max(0.25, m);
    return Math.max(0, Math.floor(v));
  };
  var wrapTaken = function (name, kind) {
    if (W.__afkTakenPatched) return;   
    var o = W[name]; if (typeof o !== 'function') return;
    W[name] = function (mob) {
      var p = P();
      if (!p || depth > 0) return o.apply(this, arguments);
      var party = [p].concat(p.allies || []).filter(Boolean);
      var any = party.some(function (e) { return multFor(e, mob, kind) !== 1; });
      if (!any) return o.apply(this, arguments);
      var snap = party.map(function (e) { return [e, e === p ? p.hp : e.curHp, !!e._downed]; }), r;
      depth++; pendingKill = false;
      try { r = o.apply(this, arguments); }
      finally {
        depth--;
        try {
          snap.forEach(function (row) {
            var e = row[0], before = row[1] || 0, now = e === p ? p.hp : e.curHp, lost = before - (now || 0);
            if (!(lost > 0)) return;
            var back = Math.floor(lost * (1 - multFor(e, mob, kind)));   
            if (!back) return;
            if (e === p) { p.hp += back; if (p.hp <= 0) pendingKill = true; }
            else { e.curHp += back; if (e.curHp > 0 && e._downed && !row[2]) { e._downed = false; e._reviveCd = 0; } else if (e.curHp <= 0) { e.curHp = 0; if (!e._downed) { e._downed = true; e._reviveCd = 150; } } }
          });
        } catch (e) {}
        if (pendingKill) { pendingKill = false; if (p.hp <= 0 && !p.dead) { try { W.killPlayer(); } catch (e) {} } }
      }
      return r;
    };
  };
  [['enemyPhysicalAttack', 'phys'], ['enemyAttackAlly', 'phys'], ['applyMobMagic', 'magic'], ['applyMobMagicToAlly', 'magic']].forEach(function (x) { wrapTaken(x[0], x[1]); });

  
  if (ON && typeof W.killMob === 'function') {
    var oKillMob = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var r = oKillMob.apply(this, arguments);
      try {
        if (m && m._dead && !m._afkAxPaid && P()) {
          m._afkAxPaid = true;
          var dream = !!(m._dream || (player.sherineDream && player.sherineMad));
          if (dream && !(typeof state !== 'undefined' && state._afkFinal) && !(m.race === '\u5efa\u7bc9' && m.noAutoTeleport) && !m._dreamStar) {   
            var k = m.boss ? 1 : (Math.random() < 0.001 ? 1 : 0);
            if (k) { gainItem(DRES, k, true); if (m.boss) sys('<span class="text-violet-300">' + esc(m.n) + ' \u8eab\u4e0a\u98c4\u51fa 1 \u500b\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u610f\u5fd7\u50b3\u627f\u788e\u7247\u3002</span>'); }
          }
        }
      } catch (e) { console.warn('[AFK-affix-plus] drop', e); }
      return r;
    };
  }

  
  var tags = function (it) {
    var t = [];
    if (it.will && WILL[it.will]) t.push('<span style="color:#fca5a5;">\u3014' + WILL[it.will].s + '\u3015</span>');
    var sv = function (n) { n = stars(n); return n ? '\u2605'.repeat(n) : ''; };
    if (it.dmark && DRAGON[it.dmark]) t.push('<span style="color:' + DRAGON[it.dmark].c + ';">\u3014' + DRAGON[it.dmark].n + '\u5370\u8a18' + sv(it.dmarkStar) + '\u3015</span>');
    if (it.dscar) t.push('<span style="color:' + (DRAGON[it.dscar] ? DRAGON[it.dscar].c : '#e2e8f0') + ';">\u3014' + (DRAGON[it.dscar] ? DRAGON[it.dscar].n : '\u9f8d') + '\u50b7\u75d5' + sv(it.dscarStar) + '\u3015</span>');
    if (it.tree && it.tree.length) t.push('<span style="color:#86efac;">\u3014\u795e\u6a39\u30fb' + it.tree.map(function (k) { return RES[k]; }).join('') + '\u3015</span>');
    if (it.dres) t.push('<span style="color:#c4b5fd;">\u3014\u95c7\u9f8d\u62b5\u6297\u3015</span>');
    return t.join('');
  };
  var oName = W.getItemFullName;
  W.getItemFullName = function (item) {
    var h = oName.apply(this, arguments);
    try {
      if (!item || !ON) return h;
      if (item.bless === true && BLESS[item.blessLv]) h = h.replace('\u795d\u798f\u7684 </span>', BLESS[item.blessLv].n + ' </span>').replace('class="c-blessed">' + BLESS[item.blessLv].n, 'class="c-blessed" style="color:' + BLESS[item.blessLv].c + ';text-shadow:0 0 6px #b45309;">' + BLESS[item.blessLv].n);
      if (item.anc && item.ancLv > 1 && ANC_T[item.ancLv]) { var ac = ancCls(item.anc), an = ancBase(item.anc); h = h.replace('<span class="' + ac + '">' + an + ' </span>', '<span class="' + ac + '" style="' + ANC_T[item.ancLv].st + '">' + ancTierName(item.anc, item.ancLv) + ' </span>'); }
      var t = tags(item); if (t) h += ' ' + t;
    } catch (e) {}
    return h;
  };
  if (ON && typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (item) {
      var h = oDesc.apply(this, arguments);
      try {
        var d = item && DB.items[item.id]; if (!d) return h;
        if (item.bless === true && BLESS[item.blessLv]) {
          var L = item.blessLv, acc = isAccSlot(d);
          var bt = d.type === 'wpn' ? '\u984d\u5916\u50b7\u5bb3+' + L + '\uff0c\u984d\u5916\u9b54\u6cd5\u9ede\u6578+' + (2 * L) + '\uff0c\u984d\u5916\u547d\u4e2d+' + L : (acc ? '\u9632\u79a6(AC)-' + L + '\uff0c\u9b54\u9632(MR)+' + L : '\u9632\u79a6(AC)-' + L + '\uff0c\u50b7\u5bb3\u6e1b\u514d+' + L);
          h = h.replace(/<span class="text-yellow-400">\u795d\u798f\u7684\uff1a[^<]*<\/span>/, '<span style="color:' + BLESS[L].c + ';font-weight:bold;">' + BLESS[L].n + '\uff08\u795d\u798f\u6548\u679c ×' + L + '\uff09\uff1a' + bt + '</span>');
        }
        if (item.anc && item.ancLv > 1 && ANC_T[item.ancLv]) {
          var AL = item.ancLv, ak = d.type === 'wpn' ? 'wpn' : (isAccSlot(d) ? 'acc' : 'arm'), acl = ancCls(item.anc), anm = ancBase(item.anc);
          var at0 = '<span class="' + acl + '">' + anm + '\uff1a', i0 = h.indexOf(at0);
          if (i0 >= 0) { var i1 = h.indexOf('</span>', i0); if (i1 > i0) h = h.slice(0, i0) + '<span class="' + acl + '" style="' + ANC_T[AL].st + '">' + ancTierName(item.anc, AL) + '\uff08\u9060\u53e4\u6548\u679c ×' + AL + '\uff09\uff1a' + ancTxt(ak, ancKey(item.anc), AL) + '</span>' + h.slice(i1 + 7); }
        }
        var add = [];
        if (item.will && WILL[item.will]) add.push('<span style="color:#fca5a5;font-weight:bold;">' + WILL[item.will].n + '\uff1a' + WILL[item.will].d + '</span><br><span class="afk-lore">' + WILL[item.will].lore + '</span>');
        if (item.dmark && DRAGON[item.dmark]) add.push('<span style="color:' + DRAGON[item.dmark].c + ';font-weight:bold;">\u9f8d\u7684\u5370\u8a18\uff08' + DRAGON[item.dmark].n + (stars(item.dmarkStar) ? '\u30fb' + stars(item.dmarkStar) + ' \u661f' : '') + '\uff09\uff1a\u5c0d' + DRAGON[item.dmark].dn + '\uff08\u542b\u5404\u968e\u578b\u614b\uff09\u50b7\u5bb3 +' + (50 + COST.starPct * stars(item.dmarkStar)) + '%\uff08\u5de6\u53f3\u624b\u53ea\u6709\u4e00\u628a\u751f\u6548\uff0c\u4e3b\u624b\u512a\u5148\uff09</span>');
        if (item.dscar) add.push('<span style="color:#e2e8f0;font-weight:bold;">\u9f8d\u7684\u50b7\u75d5\uff08' + (DRAGON[item.dscar] ? DRAGON[item.dscar].n : '\u56db\u9f8d') + (stars(item.dscarStar) ? '\u30fb' + stars(item.dscarStar) + ' \u661f' : '') + '\uff09\uff1a\u53d7\u5230' + (DRAGON[item.dscar] ? DRAGON[item.dscar].dn + '\uff08\u542b\u5404\u968e\u578b\u614b\uff09' : '\u56db\u9f8d') + '\u7684\u50b7\u5bb3 \u2212' + (50 + COST.starPct * stars(item.dscarStar)) + '%</span>');
        if (item.dmarkHidden) add.push('<span style="color:#f472b6;font-weight:bold;">\u9f8d\u5370\u7684\u57f7\u5ff5\uff1a\u526f\u672c\u982d\u76ee\u50b7\u5bb3 +50%</span>');
        if (item.dscarHidden) add.push('<span style="color:#f472b6;font-weight:bold;">\u9f8d\u75d5\u7684\u57f7\u5ff5\uff1a\u53d7\u5230\u56db\u9f8d\u7684\u50b7\u5bb3\u518d \u221250%</span>');
        if (item.tree && item.tree.length) add.push('<span style="color:#86efac;font-weight:bold;">\u795e\u6a39\u8005\u7684\u8b9a\u79ae\uff1a' + item.tree.map(function (k) { return RES[k] + '\u5c6c\u6027\u6297\u6027 +10'; }).join('\u3001') + '</span>');
        if (item.dres) add.push('<span style="color:#c4b5fd;font-weight:bold;">\u95c7\u9f8d\u7684\u62b5\u6297\u8005\uff1a\u7121\u5c6c\u6027\u6297\u6027 +10</span>');
        if (add.length) h += '<br>' + add.join('<br>');
      } catch (e) {}
      return h;
    };
  }

  
  var have = function (id) { var p = P(); return p ? p.inv.reduce(function (n, it) { return n + (it && it.id === id && !it.lock ? cnt(it) : 0); }, 0) : 0; };
  var takeId = function (id, n) {
    var p = P(); if (have(id) < n) return false;
    p.inv.forEach(function (it) { if (n > 0 && it && it.id === id && !it.lock) { var q = Math.min(n, cnt(it)); it.cnt = cnt(it) - q; n -= q; } });
    p.inv = p.inv.filter(function (it) { return cnt(it) > 0; });
    try { if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex(); } catch (e) {}
    return true;
  };
  var diaCards = function () {
    var p = P(), A = W.AFK_CARD_ASCENSION; if (!p) return [];
    return p.inv.filter(function (it) { var d = it && DB.items[it.id]; return d && d.eff === 'card' && d.cardTier === 5 && !it.lock && cnt(it) > 0 && (!A || !A.diamondOwned || A.diamondOwned(d.cardMob, p)); });
  };
  var diaHave = function () { return diaCards().reduce(function (n, it) { return n + cnt(it); }, 0); };
  var takeDia = function (n) {
    var pool = diaCards(); if (pool.reduce(function (v, it) { return v + cnt(it); }, 0) < n) return false;
    pool.forEach(function (it) { var q = Math.min(n, cnt(it)); if (q) { it.cnt = cnt(it) - q; n -= q; } });
    var p = P(); p.inv = p.inv.filter(function (it) { return cnt(it) > 0; });
    try { if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex(); } catch (e) {}
    return true;
  };
  var fates = function () { var p = P(); return p ? p.inv.filter(function (it) { return it && /^afk_fate_/.test(it.id) && !it.lock && cnt(it) > 0; }) : []; };
  
  var FATE_IDS = ['royal', 'knight', 'elf', 'mage', 'dark', 'dragon', 'illusion', 'warrior'].map(function (c) { return 'afk_fate_' + c; });
  var MW = function () { var m = W.__afkMatWh; return m && m.on && m.on() ? m : null; };
  var fateWh = function () { var m = MW(); return m ? FATE_IDS.reduce(function (n, id) { return n + (m.wh(id) || 0); }, 0) : 0; };
  var fateTotal = function () { return fates().reduce(function (n, it) { return n + cnt(it); }, 0) + fateWh(); };
  var fatePull = function () { var m = MW(); if (!m) return false; for (var i = 0; i < FATE_IDS.length; i++) if ((m.wh(FATE_IDS[i]) || 0) > 0 && m.pull(FATE_IDS[i], 1, 0)) { m.flush(); return true; } return false; };

  
  var SLOT_N = { wpn: '\u4e3b\u624b', offwpn: '\u526f\u624b', shield: '\u76fe\u724c', armor: '\u76d4\u7532', helm: '\u982d\u76d4', cloak: '\u6597\u7bf7', tshirt: 'T\u6064', gloves: '\u624b\u5957', boots: '\u9577\u9774', shin: '\u811b\u7532', amulet: '\u9805\u934a', belt: '\u8170\u5e36', ring1: '\u6212\u63071', ring2: '\u6212\u63072', ring3: '\u6212\u63073', ring4: '\u6212\u63074', ear1: '\u8033\u74b01', ear2: '\u8033\u74b02' };
  var candidates = function (kind) {
    var p = P(), out = [], f = KIND[kind]; if (!p || !f) return out;
    eqList(p).forEach(function (x) { var d = DB.items[x[1].id]; if (f(d, x[1])) out.push({ ref: 'eq:' + x[0], it: x[1], d: d, where: '\u88dd\u5099\u4e2d' + (SLOT_N[x[0]] ? '\u30fb' + SLOT_N[x[0]] : '') }); });
    p.inv.forEach(function (it) { var d = it && DB.items[it.id]; if (f(d, it) && !it.lock) out.push({ ref: 'inv:' + it.uid, it: it, d: d, where: '\u80cc\u5305' }); });
    return out;
  };
  var lastRef = '', lastMsg = '';
  var resolveRef = function (ref) {
    var p = P(); if (!p || !ref) return null;
    if (ref.indexOf('eq:') === 0) { var k = ref.slice(3); lastRef = ref; return p.eq[k] ? { it: p.eq[k], slot: k } : null; }
    var u = ref.slice(4), it = p.inv.find(function (x) { return x && x.uid === u; });
    if (!it) return null;
    if (cnt(it) > 1) { it.cnt = cnt(it) - 1; var one = Object.assign({}, it, { uid: uid(), cnt: 1 }); p.inv.push(one); it = one; }
    lastRef = 'inv:' + it.uid;
    return { it: it, slot: null };
  };
  
  var refKind = function (ref, kind) {
    var p = P(); if (!p || !ref || !KIND[kind]) return false;
    var it = ref.indexOf('eq:') === 0 ? p.eq[ref.slice(3)] : p.inv.find(function (z) { return z && z.uid === String(ref).slice(4); });
    var d = it && DB.items[it.id]; return !!(d && KIND[kind](d, it) && (ref.indexOf('eq:') === 0 || !it.lock));
  };
  var plain = function (it) { var d = DB.items[it.id]; return ((it.en > 0) ? '+' + it.en + ' ' : '') + (d ? d.n : it.id); };
  var done = function (msg) { lastMsg = msg; sys(msg); try { calcStats(); } catch (e) {} try { if (typeof renderTabs === 'function') renderTabs(true); saveGame(); updateUI(); } catch (e) {} };
  
  var AXH = { resolveRef: function (r) { return resolveRef(r); }, done: function (m) { return done(m); }, icoTag: function (u, t, sm) { return icoTag(u, t, sm); }, reqTxt: function (h, n, w) { return reqTxt(h, n, w); }, esc: function (v) { return esc(v); } };

  
  var ACT = {
    exchange: function (all) {
      var sets = ELES.map(function (e) { return { e: e, n: Math.min.apply(Math, partIds(e).map(have)) }; });
      var total = sets.reduce(function (n, x) { return n + x.n; }, 0);
      if (total < 1) return '\u9700\u8981\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u5404 1 \u500b\u3002';
      var got = 0;
      sets.forEach(function (x) { var k = all ? x.n : Math.min(x.n, 1 - got); if (k > 0) { partIds(x.e).forEach(function (id) { takeId(id, k); }); got += k; } });
      gainItem(SHARD, got, true);
      done('<span class="text-yellow-300 font-bold">\u516b\u6a23\u9f8d\u7684\u907a\u9ab8\u5728\u827e\u683c\u5c3c\u7d72\u624b\u4e2d\u5316\u6210 ' + got + ' \u500b\u9f8d\u5370\u788e\u7247\u3002</span>'); return null;
    },
    stone: function (all) {
      var n = Math.floor(have(SHARD) / COST.stone); if (!all) n = Math.min(n, 1);
      if (n < 1) return '\u9700\u8981 ' + COST.stone + ' \u500b\u9f8d\u5370\u788e\u7247\u3002';
      takeId(SHARD, n * COST.stone); gainItem(STONE, n, true);
      done('<span class="text-amber-200 font-bold">' + (n * COST.stone) + ' \u500b\u9f8d\u5370\u788e\u7247\u58d3\u6210\u4e86 ' + n + ' \u9846\u9f8d\u7684\u5370\u8a18\u77f3\u3002</span>'); return null;
    },
    mark: function (ref) {
      if (have(STONE) < COST.mark) return '\u9700\u8981 1 \u9846\u9f8d\u7684\u5370\u8a18\u77f3\u3002';
      var DC = window.__afkDiaCost, dm = DC && DC.check(DC.COST.dmark); if (dm) return '\u8ce6\u4e88\u8981' + DC.txt(DC.COST.dmark) + '\uff1a' + dm + '\u3002';   
      var p = P(), probe = ref && ref.indexOf('eq:') === 0 ? ref.slice(3) : null;
      if (probe === 'wpn' && p.eq.offwpn && p.eq.offwpn.dmark) return '\u526f\u624b\u6b66\u5668\u5df2\u7d93\u6709\u9f8d\u7684\u5370\u8a18\uff1b\u5de6\u53f3\u624b\u53ea\u80fd\u6709\u4e00\u628a\u3002';
      if (probe === 'offwpn' && p.eq.wpn && p.eq.wpn.dmark) return '\u4e3b\u624b\u6b66\u5668\u5df2\u7d93\u6709\u9f8d\u7684\u5370\u8a18\uff1b\u5de6\u53f3\u624b\u53ea\u80fd\u6709\u4e00\u628a\u3002';
      if (!refKind(ref, 'weapon')) return '\u53ea\u80fd\u8ce6\u4e88\u6b66\u5668\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u6b66\u5668\u3002';
      takeId(STONE, COST.mark); if (DC) DC.pay(DC.COST.dmark);
      var ele = ELES[Math.floor(Math.random() * ELES.length)];
      x.it.dmark = ele; x.it.dmarkN = (Number(x.it.dmarkN) || 0) + 1;
      var msg = '<span class="font-bold" style="color:' + DRAGON[ele].c + ';">\u300c' + esc(plain(x.it)) + '\u300d\u523b\u4e0a\u4e86' + DRAGON[ele].n + '\u7684\u5370\u8a18\uff1a\u5c0d' + DRAGON[ele].dn + '\u50b7\u5bb3 +50%\u3002</span>';
      if (x.it.dmarkN > COST.hidden && !x.it.dmarkHidden) { x.it.dmarkHidden = true; msg += '<span class="font-bold" style="color:#f472b6;">\u5370\u8a18\u88ab\u523b\u4e86\u592a\u591a\u6b21\uff0c\u56db\u689d\u9f8d\u7684\u57f7\u5ff5\u6ef2\u9032\u4e86\u5200\u8eab\u2014\u2014\u526f\u672c\u982d\u76ee\u50b7\u5bb3 +50%\u3002</span>'; }
      done(msg); return null;
    },
    scar: function (ref) {
      if (have(STONE) < COST.scar) return '\u9700\u8981 1 \u9846\u9f8d\u7684\u5370\u8a18\u77f3\u3002';
      var DC = window.__afkDiaCost, dm = DC && DC.check(DC.COST.dmark); if (dm) return '\u8ce6\u4e88\u8981' + DC.txt(DC.COST.dmark) + '\uff1a' + dm + '\u3002';   
      if (!refKind(ref, 'scar')) return '\u53ea\u80fd\u8ce6\u4e88\u76fe\u724c\u3001\u76d4\u7532\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      takeId(STONE, COST.scar); if (DC) DC.pay(DC.COST.dmark);
      var ele = ELES[Math.floor(Math.random() * ELES.length)];
      x.it.dscar = ele; x.it.dscarN = (Number(x.it.dscarN) || 0) + 1;
      var msg = '<span class="font-bold" style="color:' + DRAGON[ele].c + ';">\u300c' + esc(plain(x.it)) + '\u300d\u7559\u4e0b\u4e86' + DRAGON[ele].n + '\u7684\u50b7\u75d5\uff1a\u53d7\u5230' + DRAGON[ele].dn + '\u7684\u50b7\u5bb3 \u221250%\u3002</span>';
      if (x.it.dscarN > COST.hidden && !x.it.dscarHidden) { x.it.dscarHidden = true; msg += '<span class="font-bold" style="color:#f472b6;">\u50b7\u75d5\u758a\u4e86\u592a\u591a\u5c64\uff0c\u9019\u4ef6\u9632\u5177\u8a18\u4f4f\u4e86\u56db\u689d\u9f8d\u7684\u722a\u75d5\u2014\u2014\u53d7\u5230\u56db\u9f8d\u7684\u50b7\u5bb3\u518d \u221250%\u3002</span>'; }
      done(msg); return null;
    },
    star: function (ref, kind) {
      var p = P(), x0 = ref && ref.indexOf('eq:') === 0 ? p.eq[ref.slice(3)] : p.inv.find(function (z) { return z && z.uid === String(ref || '').slice(4); });
      var key = kind === 'scar' ? 'dscar' : 'dmark', sk = key + 'Star', nm = kind === 'scar' ? '\u9f8d\u7684\u50b7\u75d5' : '\u9f8d\u7684\u5370\u8a18';
      if (!x0 || !x0[key]) return '\u9019\u4ef6\u88dd\u5099\u9084\u6c92\u6709' + nm + '\u3002';
      if (stars(x0[sk]) >= COST.starMax) return nm + '\u5df2\u7d93\u662f ' + COST.starMax + ' \u661f\u3002';
      if (have(STONE) < COST.star) return '\u5347\u661f\u9700\u8981 ' + COST.star + ' \u9846\u9f8d\u7684\u5370\u8a18\u77f3\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      takeId(STONE, COST.star); x.it[sk] = stars(x.it[sk]) + 1;
      done('<span class="font-bold text-amber-200">\u300c' + esc(plain(x.it)) + '\u300d\u7684' + nm + '\u5347\u5230 ' + x.it[sk] + ' \u661f\uff08\u6548\u679c ' + (kind === 'scar' ? '\u2212' : '+') + (50 + COST.starPct * x.it[sk]) + '%\uff09\u3002</span>'); return null;
    },
    tree: function (ref) {
      if (diaHave() < COST.tree) return '\u9700\u8981 ' + COST.tree + ' \u5f35\u602a\u7269\u947d\u77f3\u5361\uff08\u5df2\u767b\u9304\u947d\u77f3\u5361\u7684\u602a\u7269\u5361\u3001\u672a\u4e0a\u9396\uff09\u3002';
      if (!refKind(ref, 'any')) return '\u9019\u4ef6\u4e0d\u80fd\u8ce6\u4e88\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      takeDia(COST.tree);
      var pool = RES_KEYS.slice(), a = pool.splice(Math.floor(Math.random() * pool.length), 1)[0], b = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      x.it.tree = [a, b];
      done('<span class="font-bold" style="color:#86efac;">\u795e\u6a39\u7684\u8449\u5b50\u843d\u5728\u300c' + esc(plain(x.it)) + '\u300d\u4e0a\uff1a' + RES[a] + '\u3001' + RES[b] + '\u5c6c\u6027\u6297\u6027\u5404 +10\u3002</span>'); return null;
    },
    dres: function (ref) {
      if (have(DRES) < COST.dres) return '\u9700\u8981 ' + COST.dres + ' \u500b\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u610f\u5fd7\u50b3\u627f\u788e\u7247\u3002';
      if (!refKind(ref, 'armor')) return '\u53ea\u80fd\u8ce6\u4e88\u9632\u5177\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u9632\u5177\u3002';
      if (x.it.dres) return '\u9019\u4ef6\u5df2\u7d93\u6709\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u4e86\u3002';
      takeId(DRES, COST.dres); x.it.dres = true;
      done('<span class="font-bold" style="color:#c4b5fd;">\u4e00\u767e\u500b\u62b5\u6297\u8005\u7684\u610f\u5fd7\u6c89\u9032\u300c' + esc(plain(x.it)) + '\u300d\uff1a\u7121\u5c6c\u6027\u6297\u6027 +10\u3002</span>'); return null;
    },
    will: function (ref, kind) {
      var p = P();
      if (!Object.prototype.hasOwnProperty.call(WILL, kind)) return '\u8acb\u9078\u64c7\u610f\u5fd7\u3002';   
      if (!refKind(ref, 'weapon')) return '\u53ea\u80fd\u8ce6\u4e88\u6b66\u5668\u3002';
      if (!willOk(p)) return sealed(p) ? '\u5c01\u5370\u8f2a\u8ff4\u5149\u74b0\u5c01\u4f4f\u4e86\u4f60\u7684\u610f\u5fd7\uff0c\u7121\u6cd5\u8ce6\u4e88\u3002' : '\u9700\u8981\u5df2\u7d93\u8f49\u751f\uff0c\u6216\u80fd\u9032\u5165\u5e2d\u7433\u5922\u57df\u93e1\uff08Lv80\uff09\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u6b66\u5668\u3002';
      var f = fates(); if (!f.length && fatePull()) f = fates(); if (!f.length) return '\u9700\u8981 1 \u9846\u4e0d\u5c48\u7684\u547d\u904b\uff08\u4efb\u4f55\u8077\u696d\u90fd\u53ef\u4ee5\uff1b\u80cc\u5305\u6216\u5009\u5eab\uff09\u3002';
      var it = f[0]; it.cnt = cnt(it) - 1; p.inv = p.inv.filter(function (z) { return cnt(z) > 0; });
      x.it.will = kind;
      done('<span class="font-bold" style="color:#fca5a5;">\u4e0d\u5c48\u7684\u547d\u904b\u788e\u88c2\uff0c\u300c' + esc(plain(x.it)) + '\u300d\u627f\u63a5\u4e86' + WILL[kind].n + '\uff1a' + WILL[kind].d + '\u3002</span>'); return null;
    },
    blessEx: function (k, lv) {
      var c = BSCR[k], need = BCOST[lv]; if (!c || !need) return '\u8acb\u9078\u64c7\u5377\u8ef8\u3002';
      if (have(c.src) < need) return '\u9700\u8981 ' + need + ' \u5f35\u300c' + DB.items[c.src].n + '\u300d\uff08\u672a\u4e0a\u9396\u3001\u653e\u5728\u80cc\u5305\uff09\u3002';
      takeId(c.src, need); gainItem(bsId(k, lv), 1, true, true);
      done('<span class="font-bold" style="color:#fde68a;">' + need + ' \u5f35\u795d\u798f\u7684\u5377\u8ef8\u5728\u827e\u683c\u5c3c\u7d72\u7b46\u4e0b\u5408\u6210\u4e00\u5f35\u300c' + DB.items[bsId(k, lv)].n + '\u300d\u3002</span>'); return null;
    },
    bless: function (ref, lv) {
      var p = P(), x0 = ref && ref.indexOf('eq:') === 0 ? p.eq[ref.slice(3)] : p.inv.find(function (z) { return z && z.uid === String(ref || '').slice(4); });
      var d = x0 && DB.items[x0.id]; if (!d) return '\u5148\u9078\u4e00\u4ef6\u88dd\u5099\u3002';
      var k = d.type === 'wpn' ? 'wpn' : (d.type === 'arm' && !isAccSlot(d) ? 'arm' : null);
      if (!k || !KIND.any(d)) return '\u98fe\u54c1\u4e0d\u80fd\u7528\u5377\u8ef8\u8ce6\u4e88\u795d\u798f\uff08\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff09\u3002';
      if (x0.bless === 'cursed') return '\u8a5b\u5492\u7684\u88dd\u5099\u8981\u5148\u5230\u8c61\u7259\u5854\u627e\u78a7\u6069\u89e3\u9664\u8a5b\u5492\u3002';
      var cur = x0.bless === true ? (x0.blessLv > 1 ? x0.blessLv : 1) : 0;
      if (lv <= cur) return '\u9019\u4ef6\u5df2\u7d93\u662f\u300c' + BNAME[cur] + '\u300d\uff0c\u53ea\u80fd\u7528\u66f4\u9ad8\u968e\u7684\u5377\u8ef8\u3002';
      if (have(bsId(k, lv)) < 1) return '\u9700\u8981 1 \u5f35\u300c' + DB.items[bsId(k, lv)].n + '\u300d\u3002';
      var x = resolveRef(ref); if (!x) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002';
      takeId(bsId(k, lv), 1);
      x.it.bless = true; if (lv > 1) x.it.blessLv = lv; else delete x.it.blessLv;
      done('<span class="font-bold" style="color:' + (BLESS[lv] ? BLESS[lv].c : '#facc15') + ';">\u795d\u798f\u7684\u5149\u843d\u5728\u300c' + esc(plain(x.it)) + '\u300d\u4e0a\u2014\u2014' + BNAME[lv] + '\uff08\u795d\u798f\u6548\u679c ×' + lv + '\uff09\u3002</span>'); return null;
    }
  };
  W.__afkAffixPlus.act = ACT;
  W.__afkAffixPlus.blessScroll = { id: bsId, cost: BCOST, src: BSCR };
  W.__afkAffixPlus.markOf = markOf; W.__afkAffixPlus.hasScar = hasScar; W.__afkAffixPlus.partIds = partIds; W.__afkAffixPlus.dragonOf = dragonOf; W.__afkAffixPlus.willOk = willOk;

  
  
  var NPC_ID = 'npc_dragon_engraver', NPC_N = '\u827e\u683c\u5c3c\u7d72';
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (ON && town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; })) {
      town.npcs.push({ id: NPC_ID, n: NPC_N, title: '\u9f8d\u7d0b\u8ce6\u4e88', type: 'dragonaffix', d: '\u5149\u9f8d\u5967\u62c9\u5947\u91cc\u4e9e\u7684\u9f8d\u4eba\u65cf\u5f8c\u88d4\uff0c\u9f8d\u7d0b\u5e2b\u3002\u5979\u80fd\u628a\u9f8d\u7684\u529b\u91cf\u3001\u795e\u6a39\u7684\u795d\u798f\u8207\u4e0d\u5c48\u8005\u7684\u610f\u5fd7\u523b\u9032\u88dd\u5099\u88e1\u3002' });
      if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '920';
    }
  } catch (e) {}
  var ICON = { shard: DB.items[SHARD] && DB.items[SHARD].img, stone: DB.items[STONE] && DB.items[STONE].img, dres: DB.items[DRES] && DB.items[DRES].img, dia: 'assets/icons/items/\u947d\u77f3\u5361.png', tree: 'assets/icons/items/\u7cbe\u9748\u6c34\u6676(\u4e16\u754c\u6a39\u7684\u547c\u559a).png', fate: 'assets/icons/items/\u4e0d\u5c48\u7684\u547d\u904b.png' };
  var css = function () {
    if (W.__afkNpcKit) return W.__afkNpcKit.css();
    if (document.getElementById('afk-ax-css')) return;
    var s = document.createElement('style'); s.id = 'afk-ax-css';
    s.textContent = '.afk-ax{color:#e2e8f0;font-size:14px;line-height:1.6}'
      + '.afk-ax .ax-lore{color:#94a3b8;font-size:13px;font-style:italic;margin:0 0 8px}'
      + '.afk-ax .ax-h{color:#fde68a;font-weight:700;font-size:15px;margin:12px 0 6px}'
      + '.afk-ax .ax-ico{width:48px;height:48px;flex:0 0 48px;background:#0f172a;border:1px solid #475569;border-radius:6px;display:flex;align-items:center;justify-content:center}'
      + '.afk-ax .ax-ico img{width:40px;height:40px;object-fit:contain;pointer-events:none}'
      + '.afk-ax .ax-ico.sm{width:32px;height:32px;flex:0 0 32px}.afk-ax .ax-ico.sm img{width:26px;height:26px}'
      + '.afk-ax .ax-mats{display:flex;flex-wrap:wrap;gap:8px}'
      + '.afk-ax .ax-mat{display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #334155;border-radius:6px;padding:4px 8px 4px 4px;font-size:13px}'
      + '.afk-ax .ax-mat b{color:#fde68a}'
      + '.afk-ax .ax-filter{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}'
      + '.afk-ax .ax-filter button{padding:4px 12px;border-radius:6px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:13px}'
      + '#interaction-content .afk-ax .ax-filter button.on{background:#854d0e;border-color:#f59e0b;color:#fef3c7}'
      + '.afk-ax .ax-list{max-height:240px;overflow-y:auto;border:1px solid #334155;border-radius:8px;background:rgba(15,23,42,.6)}'
      + '.afk-ax .ax-eq{display:flex;align-items:center;gap:10px;padding:6px 8px;border-bottom:1px solid #1e293b;cursor:pointer}'
      + '.afk-ax .ax-eq:hover{background:#334155}.afk-ax .ax-eq.on{background:#422006;box-shadow:inset 3px 0 0 #f59e0b}'
      + '.afk-ax .ax-eq .ax-where{font-size:12px;color:#94a3b8}'
      + '.afk-ax .ax-sel{display:flex;gap:12px;align-items:flex-start;border:1px solid #a16207;border-radius:8px;padding:10px 12px;background:rgba(66,32,6,.35)}'
      + '.afk-ax .ax-sel ul{margin:4px 0 0;padding-left:18px;font-size:13px}.afk-ax .ax-sel li{margin:1px 0}'
      + '.afk-ax .ax-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 12px;background:#1e293b;border:1px solid #334155;border-radius:8px;padding:10px 12px;margin-bottom:8px}'
      + '.afk-ax .ax-row:hover{background:#273449}.afk-ax .ax-row.off{opacity:.75}'
      + '.afk-ax .ax-main{display:flex;gap:12px;align-items:flex-start;min-width:0;flex:1 1 280px}'
      + '.afk-ax .ax-name{font-weight:700;font-size:16px;line-height:1.3}'
      + '.afk-ax .ax-desc{color:#cbd5e1;font-size:13px}.afk-ax .ax-note{color:#94a3b8;font-size:12px}'
      + '.afk-ax .ax-req{font-size:13px;font-weight:700}.afk-ax .ok{color:#4ade80}.afk-ax .no{color:#f87171}'
      + '.afk-ax .ax-act{display:flex;gap:6px;flex-wrap:wrap;align-items:center}'
      + '.afk-ax .ax-act button{padding:7px 14px;border-radius:6px;background:#a16207;color:#fff;border:1px solid #f59e0b;font-weight:700;font-size:13px;white-space:nowrap}'
      + '.afk-ax .ax-act button[disabled]{opacity:.4;cursor:not-allowed}'
      + '.afk-ax .ax-act select{background:#0f172a;color:#e2e8f0;border:1px solid #475569;border-radius:6px;padding:6px;font-size:13px}'
      + '.afk-ax .ax-err{color:#fca5a5;font-size:13px;min-height:1.2em;margin:4px 0}'
      + '.afk-ax .ax-msg{color:#86efac;font-size:13px;min-height:1.2em;margin:4px 0}';
    document.head.appendChild(s);
  };
  var iconUrl = function (d) { try { return typeof getIconUrl === 'function' ? getIconUrl(d) : (d && d.img) || ''; } catch (e) { return (d && d.img) || ''; } };
  var icoTag = function (url, tip, sm) { return '<div class="ax-ico' + (sm ? ' sm' : '') + (tip ? ' tip-host' : '') + '"' + (tip || '') + '><img src="' + esc(url || '') + '" alt="" onerror="this.style.visibility=\'hidden\'"></div>'; };
  var itemIco = function (id, sm) { var d = DB.items[id]; return icoTag(iconUrl(d), ' data-tip-id="' + esc(id) + '"', sm); };
  var eqIco = function (x) { return icoTag(iconUrl(x.d), ' data-tip-uid="' + esc(x.it.uid) + '" data-tip-src="' + (x.ref.indexOf('eq:') === 0 ? 'eq' : 'inv') + '"'); };
  var fullName = function (it) { try { return '<span class="' + esc(typeof getItemColor === 'function' ? getItemColor(it) : '') + ' font-bold">' + getItemFullName(it) + '</span>'; } catch (e) { return esc(plain(it)); } };
  var feeTxt = function () { var DC = window.__afkDiaCost; if (!DC) return ''; var d = DC.COST.dmark, h = DC.have(), ok = h.dia >= d && h.gold >= DC.goldOf(d); return '<span class="ax-req"><span class="' + (ok ? 'ok' : 'no') + '">\ud83d\udc8e ' + d.toLocaleString() + '\uff0b\u91d1\u5e63 ' + DC.goldOf(d).toLocaleString() + '</span></span>'; };
  var feeOk = function () { var DC = window.__afkDiaCost; return !DC || !DC.check(DC.COST.dmark); };
  var reqTxt = function (have, need, label) { return '<span class="ax-req"><span class="' + (have >= need ? 'ok' : 'no') + '">' + have.toLocaleString() + '</span>/' + need.toLocaleString() + ' ' + label + '</span>'; };
  var SLOT_KIND = { all: '\u5168\u90e8', weapon: '\u6b66\u5668', armor: '\u9632\u5177', acc: '\u98fe\u54c1' };
  var ui = { filter: 'all', sel: '', err: '', msg: '', q: '', more: 0 };
  var PAGE = 60;
  var listAll = function () {
    var c = candidates('any');
    if (ui.filter === 'weapon') c = c.filter(function (x) { return x.d.type === 'wpn'; });
    else if (ui.filter === 'armor') c = c.filter(function (x) { return x.d.type === 'arm'; });
    else if (ui.filter === 'acc') c = c.filter(function (x) { return isAccSlot(x.d); });
    var q = String(ui.q || '').trim();
    if (q) c = c.filter(function (x) { var t = ''; try { t = getItemFullName(x.it).replace(/<[^>]+>/g, ''); } catch (e) { t = plain(x.it); } return t.indexOf(q) >= 0; });
    return c;
  };
  var selOf = function () {
    var p = P(); if (!p || !ui.sel) return null;
    var c = candidates('any');
    for (var i = 0; i < c.length; i++) if (c[i].ref === ui.sel) return c[i];
    return null;
  };
  
  var affixLines = function (it, d) {
    var L = [], k = d.type === 'wpn' ? 'wpn' : (isAccSlot(d) ? 'acc' : 'arm');
    if (it.bless === true) { var bl = it.blessLv > 1 ? it.blessLv : 1; L.push('<span style="color:' + (BLESS[bl] ? BLESS[bl].c : '#facc15') + ';">' + (BLESS[bl] ? BLESS[bl].n : '\u795d\u798f\u7684') + '\uff08×' + bl + '\uff09</span>'); }
    else if (it.bless === 'cursed') L.push('<span class="c-cursed">\u8a5b\u5492\u7684</span>');
    if (it.anc) { var al = it.ancLv > 1 ? it.ancLv : 1; L.push('<span class="' + ancCls(it.anc) + '">' + ancTierName(it.anc, al) + '\uff08×' + al + '\uff09\uff1a' + ancTxt(k, ancKey(it.anc), al) + '</span>'); }
    if (it.will && WILL[it.will]) L.push('<span style="color:#fca5a5;">' + WILL[it.will].n + '\uff1a' + WILL[it.will].d + '</span>');
    if (it.dmark && DRAGON[it.dmark]) L.push('<span style="color:' + DRAGON[it.dmark].c + ';">\u9f8d\u7684\u5370\u8a18\uff08' + DRAGON[it.dmark].n + (stars(it.dmarkStar) ? '\u30fb' + stars(it.dmarkStar) + ' \u661f' : '') + '\uff09\uff1a\u5c0d' + DRAGON[it.dmark].dn + '\u50b7\u5bb3 +' + (50 + COST.starPct * stars(it.dmarkStar)) + '%</span>');
    if (it.dscar) L.push('<span style="color:' + (DRAGON[it.dscar] ? DRAGON[it.dscar].c : '#e2e8f0') + ';">\u9f8d\u7684\u50b7\u75d5\uff08' + (DRAGON[it.dscar] ? DRAGON[it.dscar].n : '\u56db\u9f8d') + (stars(it.dscarStar) ? '\u30fb' + stars(it.dscarStar) + ' \u661f' : '') + '\uff09\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + (50 + COST.starPct * stars(it.dscarStar)) + '%</span>');
    if (it.tree && it.tree.length) L.push('<span style="color:#86efac;">\u795e\u6a39\u8005\u7684\u8b9a\u79ae\uff1a' + it.tree.map(function (r) { return RES[r] + '\u6297 +10'; }).join('\u3001') + '</span>');
    if (it.dres) L.push('<span style="color:#c4b5fd;">\u95c7\u9f8d\u7684\u62b5\u6297\u8005\uff1a\u7121\u5c6c\u6027\u6297\u6027 +10</span>');
    (W.__afkAxLines || []).forEach(function (f) { try { var r = f(it, d); if (r) L.push(r); } catch (e) {} });
    return L;
  };
  
  var services = function (p, x) {
    var sh = have(SHARD), st = have(STONE), dc = diaHave(), dr = have(DRES), fc = fateTotal();
    var d = x && x.d, it = x && x.it;
    var isW = !!(d && KIND.weapon(d)), isScar = !!(d && KIND.scar(d)), isArm = !!(d && KIND.armor(d)), any = !!(d && KIND.any(d));
    var noSel = '\u5148\u5728\u4e0a\u9762\u9078\u4e00\u4ef6\u88dd\u5099';
    var setN = ELES.map(function (e) { return { e: e, n: Math.min.apply(Math, partIds(e).map(have)) }; });
    var sets = setN.reduce(function (n, z) { return n + z.n; }, 0);
    var otherMark = function () { if (!x || x.ref.indexOf('eq:') !== 0) return ''; var k = x.ref.slice(3); if (k === 'wpn' && p.eq.offwpn && p.eq.offwpn.dmark) return '\u526f\u624b\u5df2\u7d93\u6709\u9f8d\u7684\u5370\u8a18\uff08\u5de6\u53f3\u624b\u53ea\u80fd\u6709\u4e00\u628a\uff09'; if (k === 'offwpn' && p.eq.wpn && p.eq.wpn.dmark) return '\u4e3b\u624b\u5df2\u7d93\u6709\u9f8d\u7684\u5370\u8a18\uff08\u5de6\u53f3\u624b\u53ea\u80fd\u6709\u4e00\u628a\uff09'; return ''; };
    return [
      { key: 'exchange', ico: icoTag(ICON.shard, ' data-tip-id="' + SHARD + '"'), name: '\u9f8d\u5370\u788e\u7247', color: '#fde047',
        desc: '\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u5404 1 \u500b\u6e4a\u6210\u4e00\u5957\uff0c\u63db 1 \u500b\u9f8d\u5370\u788e\u7247\uff08\u56db\u5927\u9f8d\u526f\u672c\u6389\u843d\uff09\u3002',
        note: '\u53ef\u6e4a\u6210\u7684\u6574\u5957\uff1a' + setN.map(function (z) { return '<span style="color:' + DRAGON[z.e].c + ';">' + DRAGON[z.e].dn + ' ' + z.n + '</span>'; }).join('\u3001'),
        req: reqTxt(sets, 1, '\u5957\u9f8d\u7684\u6750\u6599'), btns: [['exchange', '\u63db 1 \u500b', sets >= 1], ['exchangeAll', '\u5168\u90e8\u63db', sets >= 1]] },
      { key: 'stone', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '\u9f8d\u7684\u5370\u8a18\u77f3', color: '#fde68a',
        desc: COST.stone + ' \u500b\u9f8d\u5370\u788e\u7247\u58d3\u6210 1 \u9846\u3002\u523b\u5370\u8a18\u3001\u7559\u50b7\u75d5\u3001\u5347\u661f\u90fd\u7528\u5b83\u3002',
        req: reqTxt(sh, COST.stone, '\u9f8d\u5370\u788e\u7247'), btns: [['stone', '\u58d3 1 \u9846', sh >= COST.stone], ['stoneAll', '\u5168\u90e8\u58d3', sh >= COST.stone]] },
      { key: 'mark', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '\u9f8d\u7684\u5370\u8a18\uff08\u6b66\u5668\uff09', color: '#fbbf24',
        desc: '\u96a8\u6a5f\u56db\u9f8d\u4e4b\u4e00\uff1a\u5c0d\u5730\u9f8d\u5b89\u5854\u745e\u65af\uff0f\u6c34\u9f8d\u6cd5\u5229\u6602\uff0f\u706b\u9f8d\u5df4\u62c9\u5361\u65af\uff0f\u98a8\u9f8d\u6797\u5fb7\u62dc\u723e\uff08\u542b\u5404\u968e\u578b\u614b\uff09\u50b7\u5bb3 +50%\u3002\u53ef\u4ee5\u4e00\u76f4\u6d17\u5230\u60f3\u8981\u7684\u9f8d\uff1b\u5de6\u53f3\u624b\u53ea\u80fd\u6709\u4e00\u628a\u751f\u6548\u3002',
        req: reqTxt(st, COST.mark, '\u9f8d\u7684\u5370\u8a18\u77f3') + feeTxt(), why: !x ? noSel : !isW ? '\u53ea\u80fd\u523b\u5728\u6b66\u5668\u4e0a' : otherMark(), btns: [['mark', it && it.dmark ? '\u91cd\u6d17\u5370\u8a18' : '\u523b\u4e0a\u5370\u8a18', st >= COST.mark && feeOk()]] },
      { key: 'markStar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '\u5370\u8a18\u5347\u661f', color: '#fbbf24',
        desc: COST.star + ' \u9846\u5370\u8a18\u77f3\u5347 1 \u661f\uff0c\u6700\u9ad8 ' + COST.starMax + ' \u661f\uff0c\u6bcf\u661f\u518d +' + COST.starPct + '%\uff08+55\uff0f60\uff0f65%\uff09\uff1b\u6d17\u9f8d\u4e0d\u5f71\u97ff\u661f\u6578\u3002',
        req: reqTxt(st, COST.star, '\u9f8d\u7684\u5370\u8a18\u77f3'), why: !x ? noSel : !(it && it.dmark) ? '\u9019\u4ef6\u9084\u6c92\u6709\u9f8d\u7684\u5370\u8a18' : stars(it.dmarkStar) >= COST.starMax ? '\u5df2\u7d93 ' + COST.starMax + ' \u661f' : '', btns: [['markStar', '\u5347 1 \u661f', st >= COST.star]] },
      { key: 'scar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '\u9f8d\u7684\u50b7\u75d5\uff08\u76fe\u724c\u3001\u76d4\u7532\uff09', color: '#e2e8f0',
        desc: '\u96a8\u6a5f\u56db\u9f8d\u4e4b\u4e00\uff1a\u53d7\u5230\u8a72\u9f8d\uff08\u542b\u5404\u968e\u578b\u614b\uff09\u7684\u50b7\u5bb3 \u221250%\uff0c\u73a9\u5bb6\u3001\u50ad\u5175\u90fd\u6709\u6548\u3002\u53ef\u4ee5\u4e00\u76f4\u6d17\u3002',
        req: reqTxt(st, COST.scar, '\u9f8d\u7684\u5370\u8a18\u77f3') + feeTxt(), why: !x ? noSel : !isScar ? '\u53ea\u80fd\u7559\u5728\u76fe\u724c\u6216\u76d4\u7532\u4e0a' : '', btns: [['scar', it && it.dscar ? '\u91cd\u6d17\u50b7\u75d5' : '\u7559\u4e0b\u50b7\u75d5', st >= COST.scar && feeOk()]] },
      { key: 'scarStar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '\u50b7\u75d5\u5347\u661f', color: '#e2e8f0',
        desc: COST.star + ' \u9846\u5370\u8a18\u77f3\u5347 1 \u661f\uff0c\u6700\u9ad8 ' + COST.starMax + ' \u661f\uff0c\u6bcf\u661f\u518d \u2212' + COST.starPct + '%\uff08\u221255\uff0f60\uff0f65%\uff09\uff1b\u6d17\u9f8d\u4e0d\u5f71\u97ff\u661f\u6578\u3002',
        req: reqTxt(st, COST.star, '\u9f8d\u7684\u5370\u8a18\u77f3'), why: !x ? noSel : !(it && it.dscar) ? '\u9019\u4ef6\u9084\u6c92\u6709\u9f8d\u7684\u50b7\u75d5' : stars(it.dscarStar) >= COST.starMax ? '\u5df2\u7d93 ' + COST.starMax + ' \u661f' : '', btns: [['scarStar', '\u5347 1 \u661f', st >= COST.star]] },
      { key: 'tree', ico: icoTag(ICON.tree), name: '\u795e\u6a39\u8005\u7684\u8b9a\u79ae\uff08\u5168\u8eab\uff09', color: '#86efac',
        desc: '\u4e94\u7a2e\u6297\u6027\uff08\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u3001\u7121\uff09\u96a8\u6a5f\u5169\u7a2e\u5404 +10\uff1b\u518d\u6b21\u8ce6\u4e88\u6703\u91cd\u6d17\u3002',
        req: reqTxt(dc, COST.tree, '\u602a\u7269\u947d\u77f3\u5361'), note: '\u5df2\u767b\u9304\u947d\u77f3\u5361\u3001\u672a\u4e0a\u9396\u7684\u602a\u7269\u5361\u90fd\u80fd\u7528\u3002', why: !x ? noSel : !any ? '\u9019\u4ef6\u4e0d\u80fd\u8ce6\u4e88' : '', btns: [['tree', it && it.tree ? '\u91cd\u6d17\u8b9a\u79ae' : '\u8ce6\u4e88\u8b9a\u79ae', dc >= COST.tree]] },
      { key: 'dres', ico: icoTag(ICON.dres, ' data-tip-id="' + DRES + '"'), name: '\u95c7\u9f8d\u7684\u62b5\u6297\u8005\uff08\u9632\u5177\uff09', color: '#c4b5fd',
        desc: '\u7121\u5c6c\u6027\u6297\u6027 +10\u3002\u788e\u7247\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u6389\u843d\uff1a\u4e00\u822c\u602a 0.1%\u3001\u982d\u76ee\u5fc5\u6389 1 \u500b\u3002',
        req: reqTxt(dr, COST.dres, '\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u610f\u5fd7\u50b3\u627f\u788e\u7247'), why: !x ? noSel : !isArm ? '\u53ea\u80fd\u8ce6\u4e88\u9632\u5177\uff08\u4e0d\u542b\u98fe\u54c1\uff09' : it.dres ? '\u9019\u4ef6\u5df2\u7d93\u6709\u4e86' : '', btns: [['dres', '\u50b3\u627f\u610f\u5fd7', dr >= COST.dres]] },
      { key: 'blessExW', ico: icoTag(BSCR.wpn.img, ' data-tip-id="' + BSCR.wpn.src + '"'), name: '\u6b66\u5668\u795d\u798f\u8ce6\u4e88\u5377\u8ef8', color: '#fde047',
        desc: '\u7528\u300c\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u514c\u63db\uff1a\u4e00\u968e ' + BCOST[1] + ' \u5f35\u3001\u4e8c\u968e ' + BCOST[2] + ' \u5f35\u3001\u4e09\u968e ' + BCOST[3] + ' \u5f35\u3002',
        note: '\u6301\u6709\uff1a' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + have(bsId('wpn', l)); }).join('\u3001'),
        req: reqTxt(have(BSCR.wpn.src), BCOST[1], '\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8'), btns: [1, 2, 3].map(function (l) { return ['blessEx:wpn:' + l, '\u63db' + BTIER[l], have(BSCR.wpn.src) >= BCOST[l]]; }) },
      { key: 'blessExA', ico: icoTag(BSCR.arm.img, ' data-tip-id="' + BSCR.arm.src + '"'), name: '\u9632\u5177\u795d\u798f\u8ce6\u4e88\u5377\u8ef8', color: '#fde047',
        desc: '\u7528\u300c\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8\u300d\u514c\u63db\uff1a\u4e00\u968e ' + BCOST[1] + ' \u5f35\u3001\u4e8c\u968e ' + BCOST[2] + ' \u5f35\u3001\u4e09\u968e ' + BCOST[3] + ' \u5f35\u3002',
        note: '\u6301\u6709\uff1a' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + have(bsId('arm', l)); }).join('\u3001'),
        req: reqTxt(have(BSCR.arm.src), BCOST[1], '\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8'), btns: [1, 2, 3].map(function (l) { return ['blessEx:arm:' + l, '\u63db' + BTIER[l], have(BSCR.arm.src) >= BCOST[l]]; }) },
      (function () {
        var bk = d ? (d.type === 'wpn' ? 'wpn' : (d.type === 'arm' && !isAccSlot(d) ? 'arm' : null)) : null;
        var cur = it && it.bless === true ? (it.blessLv > 1 ? it.blessLv : 1) : 0;
        var hv = function (l) { return bk ? have(bsId(bk, l)) : 0; };
        return { key: 'blessApply', ico: icoTag(BSCR[bk || 'wpn'].img), name: '\u8ce6\u4e88\u795d\u798f\uff08\u6b66\u5668\u3001\u9632\u5177\uff09', color: '#facc15',
          desc: '\u7528\u795d\u798f\u8ce6\u4e88\u5377\u8ef8\u8b93\u9078\u4e2d\u7684\u88dd\u5099\u5e36\u4e0a\u795d\u798f\uff1a\u4e00\u968e\uff1d\u795d\u798f\u7684\uff08×1\uff09\u3001\u4e8c\u968e\uff1d\u6607\u83ef\u7684\u795d\u798f\uff08×2\uff09\u3001\u4e09\u968e\uff1d\u81f3\u9ad8\u7684\u795d\u798f\uff08×3\uff09\u3002\u53ea\u80fd\u5f80\u4e0a\u5347\uff1b\u6b66\u5668\u7528\u6b66\u5668\u5377\u8ef8\u3001\u9632\u5177\u7528\u9632\u5177\u5377\u8ef8\u3002',
          note: bk ? '\u4f60\u6709' + BSCR[bk].n + '\u5377\u8ef8\uff1a' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + hv(l); }).join('\u3001') : '',
          req: bk ? reqTxt(hv(1) + hv(2) + hv(3), 1, BSCR[bk].n + '\u795d\u798f\u8ce6\u4e88\u5377\u8ef8') : '<span class="ax-req">\u9700\u8981\u795d\u798f\u8ce6\u4e88\u5377\u8ef8</span>',
          why: !x ? noSel : !bk ? '\u98fe\u54c1\u4e0d\u80fd\u7528\u5377\u8ef8\u8ce6\u4e88\u795d\u798f\uff08\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff09' : it.bless === 'cursed' ? '\u8a5b\u5492\u7684\u88dd\u5099\u8981\u5148\u5230\u8c61\u7259\u5854\u627e\u78a7\u6069\u89e3\u9664\u8a5b\u5492' : cur >= 3 ? '\u5df2\u7d93\u662f\u81f3\u9ad8\u7684\u795d\u798f' : '',
          btns: [1, 2, 3].map(function (l) { return ['bless:' + l, '\u7528' + BTIER[l], hv(l) >= 1 && l > cur]; }) };
      })(),
      { key: 'will', ico: icoTag(ICON.fate), name: '\u4e0d\u5c48\u8005\u610f\u5fd7\uff08\u6b66\u5668\uff09', color: '#fca5a5',
        desc: '\u516b\u8077\u696d\u516b\u7a2e\uff0c\u53ef\u9078\u4efb\u4e00\u7a2e\uff1b\u518d\u6b21\u8ce6\u4e88\u6703\u63db\u6389\u820a\u7684\u3002\u9650\u4e00\u8f49\u4ee5\u4e0a\u3001\u6216\u80fd\u9032\u5165\u5e2d\u7433\u5922\u57df\u93e1\uff08Lv80\uff09\u7684\u89d2\u8272\u3002',
        note: Object.keys(WILL).map(function (k) { return '<span style="color:#fca5a5;">' + WILL[k].s + '</span>\uff1a' + WILL[k].d; }).join('<br>'),
        req: reqTxt(fc, COST.will, '\u4e0d\u5c48\u7684\u547d\u904b\uff08\u4efb\u4f55\u8077\u696d\uff09'), why: !willOk(p) ? (sealed(p) ? '\u5c01\u5370\u8f2a\u8ff4\u5149\u74b0\u5c01\u4f4f\u4e86\u4f60\u7684\u610f\u5fd7' : '\u9700\u8981\u5df2\u7d93\u8f49\u751f\uff0c\u6216\u80fd\u9032\u5165\u5e2d\u7433\u5922\u57df\u93e1\uff08Lv80\uff09') : !x ? noSel : !isW ? '\u53ea\u80fd\u8ce6\u4e88\u6b66\u5668' : '',
        pick: '<select id="afk-ax-will-kind" aria-label="\u9078\u64c7\u610f\u5fd7">' + Object.keys(WILL).map(function (k) { return '<option value="' + k + '"' + (k === (it && it.will) || (!(it && it.will) && k === p.cls) ? ' selected' : '') + '>' + WILL[k].s + '</option>'; }).join('') + '</select>',
        btns: [['will', '\u8ce6\u4e88\u610f\u5fd7', fc >= COST.will]] }
    ].concat((W.__afkAxExtra || []).map(function (f) { try { return f(p, x, AXH); } catch (e) { return null; } }).filter(Boolean));
  };
  var NEED_ITEM = { mark: 1, markStar: 1, scar: 1, scarStar: 1, tree: 1, dres: 1, will: 1, blessApply: 1 };
  var renderPanel = function (box) {
    var p = P(); if (!box || !p) return;
    var x = selOf(); if (!x) ui.sel = '';
    var mats = [[SHARD, have(SHARD)], [STONE, have(STONE)], [DRES, have(DRES)]];
    var h = '<p class="ax-lore">\u300c\u9f8d\u7559\u4e0b\u7684\u6bcf\u4e00\u9053\u75d5\u8de1\u90fd\u9084\u8a18\u5f97\u7260\u5011\u7684\u529b\u91cf\u3002\u628a\u88dd\u5099\u4ea4\u7d66\u6211\uff0c\u6211\u66ff\u4f60\u628a\u5b83\u523b\u9032\u53bb\u3002\u300d\u2014\u2014\u9f8d\u7d0b\u5e2b ' + NPC_N + '</p>'
      + '<div class="ax-mats">'
      + mats.map(function (m) { return '<div class="ax-mat">' + itemIco(m[0], true) + '<span>' + esc(DB.items[m[0]].n) + ' <b>' + m[1].toLocaleString() + '</b></span></div>'; }).join('')
      + '<div class="ax-mat">' + icoTag(ICON.dia, '', true) + '<span>\u602a\u7269\u947d\u77f3\u5361 <b>' + diaHave().toLocaleString() + '</b></span></div>'
      + '<div class="ax-mat">' + icoTag(ICON.fate, '', true) + '<span>\u4e0d\u5c48\u7684\u547d\u904b <b>' + fateTotal().toLocaleString() + '</b></span></div>'
      + '</div>'
      + '<div class="ax-h">\u2460 \u9078\u64c7\u88dd\u5099</div>'
      + '<div class="ax-filter">' + Object.keys(SLOT_KIND).map(function (k) { return '<button type="button" data-axf="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + SLOT_KIND[k] + '</button>'; }).join('')
      + '<input id="afk-ax-q" type="search" placeholder="\u641c\u5c0b\u88dd\u5099\u540d\u7a31" aria-label="\u641c\u5c0b\u88dd\u5099\u540d\u7a31" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    var all = listAll(), lim = PAGE * (1 + ui.more), list = all.slice(0, lim);
    h += '<div class="ax-list">' + (list.length ? list.map(function (c) {
      var tags = affixLines(c.it, c.d).length;
      return '<div class="ax-eq' + (c.ref === ui.sel ? ' on' : '') + '" data-axsel="' + esc(c.ref) + '">' + eqIco(c)
        + '<div style="min-width:0"><div>' + fullName(c.it) + '</div><div class="ax-where">' + esc(c.where) + (tags ? '\u3000\u30fb\u5df2\u6709 ' + tags + ' \u7a2e\u8a5e\u7db4' : '') + '</div></div></div>';
    }).join('') + (all.length > lim ? '<div class="ax-eq ax-where" data-axmore="1" style="justify-content:center;color:#fde68a">\u9084\u6709 ' + (all.length - lim).toLocaleString() + ' \u4ef6\uff0c\u9ede\u9019\u88e1\u591a\u986f\u793a ' + PAGE + ' \u4ef6\uff0c\u6216\u7528\u641c\u5c0b\u7e2e\u5c0f\u7bc4\u570d</div>' : '') : '<div class="ax-eq ax-where">\u6c92\u6709\u7b26\u5408\u7684\u88dd\u5099\uff08\u4e0a\u9396\u7684\u7269\u54c1\u4e0d\u6703\u5217\u51fa\uff09\u3002</div>') + '</div>';
    if (x) {
      var L = affixLines(x.it, x.d);
      h += '<div class="ax-h">\u5df2\u9078\u64c7</div><div class="ax-sel">' + eqIco(x) + '<div style="min-width:0"><div>' + fullName(x.it) + '</div><div class="ax-where">' + esc(x.where) + '</div>'
        + (L.length ? '<ul>' + L.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '<div class="ax-note">\u76ee\u524d\u6c92\u6709\u8a5e\u7db4\u3002</div>') + '</div></div>';
    }
    h += '<div class="ax-err" id="afk-ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + ui.msg + '</div>';
    h += '<div class="ax-h">\u2461 \u8ce6\u4e88\u8207\u5347\u7d1a</div>';
    services(p, x).forEach(function (s) {
      var blocked = !!s.why;
      h += '<div class="ax-row' + (blocked && NEED_ITEM[s.key] ? ' off' : '') + '"><div class="ax-main">' + s.ico
        + '<div style="min-width:0"><div class="ax-name" style="color:' + s.color + ';">' + s.name + '</div>'
        + '<div class="ax-desc">' + s.desc + '</div>'
        + (s.note ? '<div class="ax-note">' + s.note + '</div>' : '')
        + '<div>' + s.req + (s.why ? '\u3000<span class="no" style="font-size:12px">' + esc(s.why) + '</span>' : '') + '</div></div></div>'
        + '<div class="ax-act">' + (s.pick || '') + s.btns.map(function (b) { return '<button type="button" data-ax="' + b[0] + '"' + (b[2] && !blocked ? '' : ' disabled') + '>' + b[1] + '</button>'; }).join('') + '</div></div>';
    });
    h += '<div class="ax-note">\u8ce6\u4e88\u6210\u529f\u7387\u90fd\u662f 100%\u3002\u6b66\u5668\u3001\u9632\u5177\u7684\u795d\u798f\u53ef\u4ee5\u7528\u795d\u798f\u8ce6\u4e88\u5377\u8ef8\u5728\u9019\u88e1\u8ce6\u4e88\uff1b\u98fe\u54c1\u7684\u795d\u798f\u53ea\u80fd\u6253\u602a\u53d6\u5f97\u3002\u9060\u53e4\u7cfb\u7684\u4e09\u500b\u968e\u6bb5\uff08\u539f\u540d\uff0f' + ANC_T[2].p + '\uff0f' + ANC_T[3].p + '\uff09\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff08\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\u840a\u5229\u7684\u8f14\u4f50\u5b98\u63db\u5230\u7684\u88dd\u5099\u4e5f\u5fc5\u5e36\u9060\u53e4\u7cfb\uff09\uff0c\u4e0d\u80fd\u5728\u9019\u88e1\u5347\u7d1a\u3002</div>';
    var top = box.scrollTop, lst = box.querySelector('.ax-list'), lt = lst ? lst.scrollTop : 0;
    box.innerHTML = h;
    box.scrollTop = top; var nl = box.querySelector('.ax-list'); if (nl) nl.scrollTop = lt;
  };
  var bindPanel = function (host) {
    host.addEventListener('click', function (ev) {
      var f = ev.target.closest('[data-axf]'); if (f) { ui.filter = f.dataset.axf; ui.err = ''; ui.more = 0; renderPanel(host); return; }
      if (ev.target.closest('[data-axmore]')) { ui.more++; renderPanel(host); return; }
      var s = ev.target.closest('[data-axsel]'); if (s) { ui.sel = s.dataset.axsel; ui.err = ''; ui.msg = ''; renderPanel(host); return; }
      var b = ev.target.closest('button[data-ax]'); if (!b || b.disabled) return;
      var a = b.dataset.ax, err = null, v = function (id) { var el = host.querySelector('#' + id); return el ? el.value : ''; };
      var before = ui.sel; lastRef = ''; lastMsg = '';
      if (a === 'exchange' || a === 'exchangeAll') err = ACT.exchange(a === 'exchangeAll');
      else if (a === 'stone' || a === 'stoneAll') err = ACT.stone(a === 'stoneAll');
      else if (a === 'mark') err = ACT.mark(before);
      else if (a === 'markStar') err = ACT.star(before, 'mark');
      else if (a === 'scar') err = ACT.scar(before);
      else if (a === 'scarStar') err = ACT.star(before, 'scar');
      else if (a === 'tree') err = ACT.tree(before);
      else if (a === 'dres') err = ACT.dres(before);
      else if (a === 'will') err = ACT.will(before, v('afk-ax-will-kind'));
      else if (a.indexOf('blessEx:') === 0) { var bp = a.split(':'); err = ACT.blessEx(bp[1], Number(bp[2])); }
      else if (a.indexOf('bless:') === 0) err = ACT.bless(before, Number(a.split(':')[1]));
      else if (a.indexOf('ext:') === 0) { var ep = a.split(':'), fn = (W.__afkAxAct || {})[ep[1]]; err = fn ? fn(before, ep.slice(2).join(':'), AXH, v) : '\u627e\u4e0d\u5230\u9019\u500b\u9805\u76ee\u3002'; }
      ui.err = err || ''; ui.msg = err ? '' : (lastMsg || '');
      
      if (!err && lastRef) ui.sel = lastRef;
      renderPanel(host);
    });
  };
  var qTimer = 0;
  var bindSearch = function (host) {
    host.addEventListener('input', function (ev) {
      if (!ev.target || ev.target.id !== 'afk-ax-q') return;
      ui.q = ev.target.value; ui.more = 0; clearTimeout(qTimer);
      qTimer = setTimeout(function () { renderPanel(host); var q = host.querySelector('#afk-ax-q'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) {} } }, 250);
    });
  };
  var embed = function (div) {
    if (!div) return; css();
    var host = document.createElement('div'); host.className = 'afk-ax'; host.id = 'afk-ax-embed';
    div.innerHTML = ''; div.appendChild(host);
    ui.err = ''; ui.msg = '';
    renderPanel(host); bindPanel(host); bindSearch(host);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      if (npcId === NPC_ID && typeof W.openTownFloatWindow === 'function') {
        try { W.openTownFloatWindow(NPC_N, '\u9f8d\u7d0b\u8ce6\u4e88', function (div) { embed(div); }); return; } catch (e) { console.warn('[AFK-affix-plus] npc', e); }
      }
      var r = oNpc.apply(this, arguments);
      if (npcId === NPC_ID) { try { embed(document.getElementById('interaction-content')); } catch (e) { console.warn('[AFK-affix-plus] npc', e); } }
      return r;
    };
  }
  W.__afkAffixPlus.render = renderPanel;
  W.__afkAffixPlus.ancTierName = ancTierName;
  W.__afkAffixPlus.ui = ui;
  W.__afkAffixPlus.NPC_ID = NPC_ID;
  console.log('[AFK-affix-plus] \u5df2\u555f\u7528\uff1a\u795d\u798f\uff0f\u9060\u53e4\u4e09\u968e\uff08\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff09\u3001\u9f8d\u7d0b\u5e2b\u827e\u683c\u5c3c\u7d72\uff1a\u4e0d\u5c48\u8005\u610f\u5fd7\u3001\u9f8d\u7684\u5370\u8a18\uff0f\u50b7\u75d5\u3001\u795e\u6a39\u8005\u7684\u8b9a\u79ae\u3001\u95c7\u9f8d\u7684\u62b5\u6297\u8005');
})();



(function () {
  'use strict';
  var W = window;
  var fix = function () {
    if (typeof W._petGearPack !== 'function' || W._petGearPack.__afkFull) return;
    var f = function (it) {
      var o = {};
      Object.keys(it || {}).forEach(function (k) { if (k === 'cnt') return; var v = it[k]; if (v === undefined || v === null || v === false) return; o[k] = v; });
      o.id = it.id; o.uid = it.uid; o.en = it.en || 0;
      return o;
    };
    f.__afkFull = true; W._petGearPack = f;
    try { (0, eval)('_petGearPack = window._petGearPack'); } catch (e) {}
  };
  fix(); W.addEventListener('load', fix);
})();

}catch(e){try{console.error("[pack] afk-affix-plus.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var MATS = ['afk_dream_crystal', 'afk_hell_essence', 'afk_contempt_earth', 'afk_contempt_water', 'afk_contempt_wind', 'afk_contempt_fire',
    'afk_dark_stardust', 'afk_abyss_key', 'afk_dream_dust', 'afk_asc_stone_wpn', 'afk_asc_stone_arm', 'afk_asc_stone_acc',
    'afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust']
    .filter(function (id) { return !!DB.items[id]; });
  var PER = 100, DIA = 500, CRYSTAL = 'sherine_crystal', CRY = 1000, NORMAL_RATE = 0.01, BOSS_N = 5;
  var sid = function (mat) { return 'afk_lost_' + mat.replace(/^afk_/, ''); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  MATS.forEach(function (m) {
    var d = DB.items[m], id = sid(m); if (DB.items[id]) return;
    var img = ''; try { img = getIconUrl(d); } catch (e) {}
    DB.items[id] = { n: '\u5931\u53bb\u5149\u8f1d\u7684' + d.n + '\u788e\u7247', type: 'etc', p: 0, c: 'text-slate-400', img: img, noUse: true, gachaWeight: 0,
      d: '\u5149\u8f1d\u65e9\u5df2\u892a\u53bb\u7684' + d.n + '\u6b98\u7247\uff0c\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u6df1\u8655\u627e\u5f97\u5230\u3002\u6536\u96c6 ' + PER + ' \u500b\uff0c\u5e36\u8457\u9f8d\u4e4b\u947d\u77f3 ' + DIA + ' \u8207\u5e2d\u7433\u7d50\u6676 ' + CRY.toLocaleString() + ' \u9846\uff0c\u8acb\u71c3\u67f3\u6751\u7684\u54c8\u746a\u5927\u5e2b\u91cd\u65b0\u7194\u9444\u6210 1 \u500b' + d.n + '\u3002' };
  });

  var cnt = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + (i && i.id === id && !i.lock ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0) : 0; };
  function take(id, k) {
    var p = P();
    for (var i = p.inv.length - 1; i >= 0 && k > 0; i--) {
      var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c = Math.max(1, Math.floor(Number(it.cnt) || 1)), u = Math.min(c, k);
      k -= u; if (c - u <= 0) p.inv.splice(i, 1); else it.cnt = c - u;
    }
    return k <= 0;
  }
  var diamonds = function () { try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } };
  var adjustDia = function (v) { try { var r = W.pandoraAdjustSharedDiamonds(v) || {}; return !!r.ok; } catch (e) { return false; } };
  var saveOk = function () { try { return typeof saveGame === 'function' && saveGame() === true; } catch (e) { return false; } };

  
  function exchange(mat, times) {
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (MATS.indexOf(mat) < 0) return { ok: false, msg: '\u9019\u7a2e\u6750\u6599\u4e0d\u80fd\u514c\u63db\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    var id = sid(mat), nm = DB.items[mat].n;
    times = Math.max(1, Math.floor(Number(times) || 1));
    times = Math.min(times, Math.floor(cnt(id) / PER), Math.floor(diamonds() / DIA), Math.floor(cnt(CRYSTAL) / CRY));
    if (times < 1) {
      var miss = [];
      if (cnt(id) < PER) miss.push(DB.items[id].n + ' ' + cnt(id) + '/' + PER);
      if (diamonds() < DIA) miss.push('\u9f8d\u4e4b\u947d\u77f3 ' + DIA);
      if (cnt(CRYSTAL) < CRY) miss.push('\u5e2d\u7433\u7d50\u6676 ' + cnt(CRYSTAL) + '/' + CRY);
      return { ok: false, msg: '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.join('\u3001') };
    }
    var snap = p.inv.slice(), cs = p.inv.map(function (x) { return x && x.cnt; });
    var undo = function () { p.inv = snap; snap.forEach(function (x, j) { if (x) x.cnt = cs[j]; }); };
    if (!adjustDia(-DIA * times)) return { ok: false, msg: '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\u3002' };
    if (!take(id, PER * times) || !take(CRYSTAL, CRY * times)) { undo(); adjustDia(DIA * times); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    gainItem(mat, times, true, true);
    if (!saveOk()) { undo(); adjustDia(DIA * times); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    var msg = '\u54c8\u746a\u5927\u5e2b\u628a ' + (PER * times) + ' \u500b\u5931\u53bb\u5149\u8f1d\u7684\u788e\u7247\u91cd\u65b0\u7194\u9444\uff0c\u5f97\u5230 ' + nm + ' × ' + times + '\u3002';
    sys('<span class="text-amber-200">' + esc(msg) + '</span>');
    return { ok: true, msg: msg, times: times };
  }

  
  function rollOne() { return sid(MATS[Math.floor(Math.random() * MATS.length)]); }
  if (typeof W.killMob === 'function' && MATS.length) {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !m._afkLostPaid && P()) {
          m._afkLostPaid = true;
          var dream = !!(m._dream || (player.sherineDream && player.sherineMad));
          if (dream && !(typeof state !== 'undefined' && state._afkFinal) && !(m.race === '\u5efa\u7bc9' && m.noAutoTeleport) && !m._dreamStar) {   
            var k = m.boss ? BOSS_N : (Math.random() < NORMAL_RATE ? 1 : 0), got = {};
            for (var i = 0; i < k; i++) { var id = rollOne(); got[id] = (got[id] || 0) + 1; }
            Object.keys(got).forEach(function (id) { gainItem(id, got[id], true); });
            if (m.boss && k) sys('<span class="text-slate-300">' + esc(m.n) + ' \u7684\u6b98\u9ab8\u88e1\u6563\u843d\u8457 ' + k + ' \u7247\u5931\u53bb\u5149\u8f1d\u7684\u788e\u7247\u3002</span>');
          }
        }
      } catch (e) { console.warn('[AFK-lostshard] drop', e); }
      return r;
    };
  }

  
  function panel() {
    var dia = diamonds(), cry = cnt(CRYSTAL), payOk = dia >= DIA && cry >= CRY;
    var ready = MATS.filter(function (m) { return cnt(sid(m)) >= PER; }).length, open = isOpen();
    var h = '<section id="afk-lost-panel" class="afk-lost' + (open ? '' : ' closed') + '">'
      + '<h3><span>\u5931\u53bb\u5149\u8f1d\u7684\u788e\u7247\u30fb\u91cd\u65b0\u7194\u9444</span>' + (ready ? '<em class="afk-lost-ready">\u53ef\u7194\u9444 ' + ready + ' \u7a2e</em>' : '') + '<button type="button" class="afk-lost-toggle" data-lost-toggle="1" aria-expanded="' + (open ? 'true' : 'false') + '">' + (open ? '\u6536\u8d77 \u25b4' : '\u5c55\u958b \u25be') + '</button></h3>'
      + '<div class="afk-lost-body">'
      + '<p class="afk-lost-rule">\u6bcf\u6b21\u7194\u9444\uff1a\u788e\u7247 <b>' + PER + '</b> \u500b\uff0b\u9f8d\u4e4b\u947d\u77f3 <b>' + DIA + '</b>\uff0b\u5e2d\u7433\u7d50\u6676 <b>' + CRY.toLocaleString() + '</b> \u9846 \u2192 \u8a72\u6750\u6599 1 \u500b\u3002\u788e\u7247\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u6389\u843d\uff08\u4e00\u822c\u602a\u7269 1%\u3001\u982d\u76ee\u5fc5\u6389 ' + BOSS_N + ' \u500b\uff09\u3002</p>'
      + '<div class="afk-lost-bal"><span>\u9f8d\u4e4b\u947d\u77f3 <b' + (dia >= DIA ? '' : ' class="afk-lost-low"') + '>' + dia.toLocaleString() + '</b></span><span>\u5e2d\u7433\u7d50\u6676 <b' + (cry >= CRY ? '' : ' class="afk-lost-low"') + '>' + cry.toLocaleString() + '</b></span></div>'
      + '<div class="afk-lost-grid">';
    MATS.forEach(function (m) {
      var n = cnt(sid(m)), can = n >= PER && payOk, pct = Math.min(100, Math.round(n / PER * 100)), times = Math.floor(n / PER);
      var all = Math.min(times, Math.floor(dia / DIA), Math.floor(cry / CRY));   
      h += '<div class="afk-lost-card' + (n >= PER ? ' ready' : '') + '">'
        + '<div class="afk-lost-nm">' + esc(DB.items[m].n) + '</div>'
        + '<div class="afk-lost-bar"><i style="width:' + pct + '%"></i></div>'
        + '<div class="afk-lost-cnt">\u788e\u7247 <b>' + n.toLocaleString() + '</b> / ' + PER + (times ? '<em>\u53ef\u7194\u9444 ' + times.toLocaleString() + ' \u6b21</em>' : '') + '</div>'
        + '<div class="afk-lost-btns"><button type="button" class="btn" data-lost="' + m + '" data-n="1"' + (can ? '' : ' disabled') + '>\u7194\u9444 1</button>'
        + '<button type="button" class="btn" data-lost="' + m + '" data-n="' + Math.max(2, all) + '"' + (all >= 2 ? '' : ' disabled') + '>\u5168\u90e8\u7194\u9444' + (all >= 2 ? ' ×' + all.toLocaleString() : '') + '</button></div></div>';
    });
    return h + '</div></div></section>';
  }
  
  var OPEN_KEY = 'afk_lost_open';
  var isOpen = function () { try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (e) { return false; } };
  function draw() {
    var host = document.getElementById('interaction-content'); if (!host) return;
    var old = document.getElementById('afk-lost-panel'); var wrap = document.createElement('div'); wrap.innerHTML = panel();
    if (old) old.replaceWith(wrap.firstChild); else host.insertBefore(wrap.firstChild, host.firstChild);   
    var pn = document.getElementById('afk-lost-panel');
    pn.onclick = function (e) {
      if (e.target.closest('[data-lost-toggle]')) { try { localStorage.setItem(OPEN_KEY, isOpen() ? '0' : '1'); } catch (er) {} draw(); return; }
      var b = e.target.closest('[data-lost]'); if (!b || b.disabled) return;
      var mat = b.getAttribute('data-lost'), n = Number(b.getAttribute('data-n')) || 1;
      var go = function () { var r = exchange(mat, n); if (!r.ok) sys('<span class="text-red-400">' + esc(r.msg) + '</span>'); draw(); };
      if (n > 1 && W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u5168\u90e8\u7194\u9444', message: '\u7194\u9444 ' + DB.items[mat].n + ' × ' + n + '\n\u6d88\u8017\uff1a\u788e\u7247 ' + (PER * n).toLocaleString() + '\u3001\u9f8d\u4e4b\u947d\u77f3 ' + (DIA * n).toLocaleString() + '\u3001\u5e2d\u7433\u7d50\u6676 ' + (CRY * n).toLocaleString() + '\u3002', okText: '\u7194\u9444', cancelText: '\u53d6\u6d88', onOk: go });
      else go();
    };
  }
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); if (npcId === 'npc_hama') { try { draw(); } catch (e) { console.warn('[AFK-lostshard] ui', e); } } return r; };
  }
  W.AFK_LOSTSHARD = { mats: MATS, shardId: sid, exchange: exchange, per: PER, dia: DIA, crystal: CRY, normalRate: NORMAL_RATE, bossN: BOSS_N, draw: draw };
  console.log('[AFK-lostshard] \u5df2\u555f\u7528\uff1a\u5931\u53bb\u5149\u8f1d\u7684\u788e\u7247 ' + MATS.length + ' \u7a2e\uff08\u5e2d\u7433\u5922\u57df\u93e1\u6389\u843d\uff0c\u54c8\u746a\u5927\u5e2b\u7194\u9444\uff09');
})();

}catch(e){try{console.error("[pack] afk-lostshard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.towns || !DB.items) return;
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  
  var VILLAGE = { antharas: 'town_silent', valakas: 'town_witon', fafurion: 'town_heine', lindvior: 'town_aden' };
  var GUARD = {
    valakas: { id: 'npc_dragon_valakas', town: 'town_witon', n: '\u6df1\u6df5\u5b88\u671b\u8005 \u4f0a\u683c\u5c3c', pos: [56, 66], d: '\u5b88\u5728\u706b\u5c71\u53e3\u908a\u7de3\u7684\u5b88\u671b\u8005\u4f0a\u683c\u5c3c\uff0c\u8eab\u4e0a\u7684\u93a7\u7532\u88ab\u7194\u5ca9\u70e4\u5f97\u901a\u7d05\u3002\u7531\u6b64\u9032\u5165\u300c\u6df1\u6df5\u7684\u5df4\u62c9\u5361\u65af\u5de2\u7a74\u300d\uff08\u6bcf\u500b\u89d2\u8272\u6bcf\u65e5\u901a\u95dc 1 \u6b21\uff09\u3002' },
    fafurion: { id: 'npc_dragon_fafurion', town: 'town_heine', n: '\u7834\u6ec5\u5b88\u671b\u8005 \u746a\u7433', pos: [40, 60], d: '\u6d77\u97f3\u6e2f\u53e3\u7684\u5b88\u671b\u8005\u746a\u7433\uff0c\u591c\u591c\u807d\u8457\u6d77\u5e95\u50b3\u4f86\u7684\u9f8d\u541f\u3002\u7531\u6b64\u9032\u5165\u300c\u7834\u6ec5\u7684\u6cd5\u5229\u6602\u5de2\u7a74\u300d\uff08\u6bcf\u500b\u89d2\u8272\u6bcf\u65e5\u901a\u95dc 1 \u6b21\uff09\u3002' },
    lindvior: { id: 'npc_dragon_lindvior', town: 'town_aden', n: '\u707d\u5384\u5b88\u671b\u8005 \u5e0c\u723e\u8299', pos: [54, 58], d: '\u5f9e\u98a8\u4e4b\u8c37\u4f86\u5230\u738b\u90fd\u7684\u5b88\u671b\u8005\u5e0c\u723e\u8299\uff0c\u8863\u89d2\u7e3d\u88ab\u770b\u4e0d\u898b\u7684\u98a8\u62c9\u626f\u8457\u3002\u7531\u6b64\u9032\u5165\u300c\u707d\u5384\u7684\u6797\u5fb7\u62dc\u723e\u5de2\u7a74\u300d\uff08\u6bcf\u500b\u89d2\u8272\u6bcf\u65e5\u901a\u95dc 1 \u6b21\uff09\u3002' }
  };
  var moveNpc = function (id, from, to, pos, d) {
    var a = DB.towns[from], b = DB.towns[to]; if (!a || !b) return;
    var i = (a.npcs || []).findIndex(function (x) { return x.id === id; }); if (i < 0) return;
    var npc = a.npcs.splice(i, 1)[0]; if (d) npc.d = d;
    b.npcs = b.npcs || []; if (!b.npcs.some(function (x) { return x.id === id; })) b.npcs.push(npc);
    if (pos && typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[to] = TOWN_NPC_POS_OVERRIDE[to] || {})[id] = pos;
  };
  moveNpc('npc_doruga_bell', 'town_witon', 'town_silent', [47, 68], '\u591a\u9b6f\u5609\u5bb6\u65cf\u7684\u5b88\u671b\u8005\uff0c\u4e16\u4ee3\u770b\u5b88\u8457\u88ab\u4fb5\u8755\u7684\u5730\u9f8d\u5de2\u7a74\u3002\u53ef\u7531\u6b64\u9032\u5165\u300c\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74\u300d\uff08\u6bcf\u500b\u89d2\u8272\u6bcf\u65e5\u901a\u95dc 1 \u6b21\uff09\uff1b\u52a9\u6230\u8005\u8a2d\u5b9a\u56db\u5ea7\u9f8d\u4e4b\u5de2\u7a74\u5171\u7528\u3002');
  moveNpc('npc_riley_aide', 'town_witon', 'town_silent', [80, 84]);
  Object.keys(GUARD).forEach(function (k) {
    var g = GUARD[k], t = DB.towns[g.town]; if (!t) return;
    t.npcs = t.npcs || [];
    if (!t.npcs.some(function (x) { return x.id === g.id; })) t.npcs.push({ id: g.id, n: g.n, title: '\u526f\u672c', type: 'dungeon', d: g.d });
    if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[g.town] = TOWN_NPC_POS_OVERRIDE[g.town] || {})[g.id] = g.pos;
    try { if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[g.id]) NPC_SPR_FIXED[g.id] = NPC_SPR_FIXED.npc_doruga_bell || '7618'; } catch (e) {}
  });

  
  var npcKey = null;
  if (typeof W.renderDorugaBell === 'function') {
    var oBell = W.renderDorugaBell;
    W.renderDorugaBell = function (div) {
      var r = oBell.apply(this, arguments);
      try {
        var key = npcKey || 'antharas', box = div.querySelector('.text-sm.space-y-3') || div;
        var cb = box.querySelectorAll('button[onclick^="afkCorruptEnter"]'), cBox = cb.length ? cb[0].parentElement : null, mine = null;
        cb.forEach(function (b) { if ((b.getAttribute('onclick') || '').indexOf("'" + key + "'") >= 0) mine = b; });
        if (key !== 'antharas') {
          var ant = box.querySelector('button[onclick^="antharasEnter"]');
          if (ant && mine) ant.replaceWith(mine);
          var intro = box.firstElementChild;
          var C = { valakas: ['\u6df1\u6df5', '\u5df4\u62c9\u5361\u65af', '\u706b'], fafurion: ['\u7834\u6ec5', '\u6cd5\u5229\u6602', '\u6c34'], lindvior: ['\u707d\u5384', '\u6797\u5fb7\u62dc\u723e', '\u98a8'] }[key];
          if (intro && C) intro.innerHTML = C[0] + '\u7684' + C[1] + '\u5de2\u7a74\uff08' + C[2] + '\u5c6c\u6027\uff09\u5c31\u5728\u9019\u7247\u571f\u5730\u7684\u6df1\u8655\u3002\u6bcf\u500b\u89d2\u8272\u6bcf\u5929\u53ef\u64d4\u4efb\u4e3b\u6230\u6216\u50ad\u5175\u901a\u95dc\u4e00\u6b21\uff1b\u6210\u529f\u6642\u4e3b\u6230\u8207\u6240\u6709\u51fa\u6230\u50ad\u5175\u90fd\u6703\u6d88\u8017\u6b21\u6578\uff08\u6bcf\u5929 00:00\uff08\u53f0\u7063\u6642\u9593\uff09\u91cd\u7f6e\uff09\u3002\u5340\u5167\u7121\u6cd5\u9078\u64c7\u5730\u5716\u8207\u50b3\u9001\uff0c\u64ca\u6557\u5404\u5340\u982d\u76ee\u5c07\u81ea\u52d5\u6df1\u5165\u3002';
        }
        if (cBox && cBox !== box) cBox.remove();
      } catch (e) { console.warn('[AFK-dragon-npcs] ui', e); }
      return r;
    };
  }
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      var key = Object.keys(GUARD).filter(function (k) { return GUARD[k].id === npcId; })[0];
      if (key) {
        var div = document.getElementById('interaction-content');
        if (div && typeof W.renderDorugaBell === 'function') { npcKey = key; try { div.innerHTML = ''; W.renderDorugaBell(div); } finally { npcKey = null; } }
      }
      return r;
    };
  }
  
  var retTown = null;
  if (typeof W.setMapSelectors === 'function') {
    var oSel = W.setMapSelectors;
    W.setMapSelectors = function (k) { if (k === 'town_witon' && retTown) { arguments[0] = retTown; } return oSel.apply(this, arguments); };
  }
  
  var TOWN_N = { town_silent: '\u6c89\u9ed8\u6d1e\u7a74', town_witon: '\u5a01\u9813\u6751', town_heine: '\u6d77\u97f3', town_aden: '\u4e9e\u4e01' };
  if (typeof W.logSys === 'function') {
    var oLogSys = W.logSys;
    W.logSys = function (h) { if (retTown && retTown !== 'town_witon' && typeof h === 'string' && h.indexOf('\u5a01\u9813\u6751') >= 0) arguments[0] = h.replace(/\u5a01\u9813\u6751/g, TOWN_N[retTown] || '\u6751\u838a'); return oLogSys.apply(this, arguments); };
  }
  var dragonNow = function () { var s = S(); return s._afkDragon || (s.antharas ? 'antharas' : null); };
  ['antharasOnBossKill', 'killMob'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () {
      var k = dragonNow(), keep = retTown; retTown = k ? VILLAGE[k] : null;
      try { return o.apply(this, arguments); } finally { retTown = keep; }
    };
  });

  
  var ANT = { power: 'arm_antharas_power', charm: 'arm_antharas_charm', spring: 'arm_antharas_spring', majesty: 'arm_antharas_majesty' };
  var PIECE_N = { power: '\u529b\u91cf', charm: '\u9b45\u60d1', spring: '\u6cc9\u6e90', majesty: '\u9738\u6c23' };
  var FAF_HPMP = { power: [50, 0], charm: [0, 50], spring: [20, 30], majesty: [30, 20] };
  var VAL_ID = { power: 'ttmi_9657', charm: 'ttmi_9658', spring: 'ttmi_9659', majesty: 'ttmi_9660' };
  var VAL_STAT = { power: ['str', 'con'], charm: ['int', 'wis'], spring: ['dex', 'str'], majesty: ['str', 'cha'] };
  var STAT_N = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
  var tmpl = function (piece) { var a = DB.items[ANT[piece]]; return a ? JSON.parse(JSON.stringify(a)) : null; };
  var statTxt = function (d) { return ['str', 'dex', 'con', 'int', 'wis', 'cha'].filter(function (k) { return d[k]; }).map(function (k) { return STAT_N[k] + ' +' + d[k]; }).join('\uff1b'); };
  var regenTxt = function (d) { return 'HP \u81ea\u7136\u6062\u5fa9\u91cf +' + (d.hpR || 0) + (d.mpR ? '\uff1bMP \u81ea\u7136\u6062\u5fa9\u91cf +' + d.mpR : ''); };
  var DR_TXT = '\u50b7\u5bb3\u6e1b\u514d +3\uff08\u5f37\u5316 +7 \u8d77\u6bcf +1 \u518d\u589e\u52a0 1\uff0c\u6700\u9ad8 +6\uff09';
  Object.keys(ANT).forEach(function (piece) {
    var a = tmpl(piece); if (!a) return;
    var base = function () { var d = tmpl(piece); delete d.resEarth; delete d.immPoison; d.legend = true; d.gachaWeight = 0; return d; };
    
    var f = base(), hm = FAF_HPMP[piece]; f.n = '\u6cd5\u5229\u6602\u7684' + PIECE_N[piece]; f.resWater = 50; if (hm[0]) f.mhp = hm[0]; if (hm[1]) f.mmp = hm[1]; f.afkDragonGuard = 'fafurion';
    try { f.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    f.d = '\u4ee5\u6cd5\u5229\u6602\u7684\u6c34\u4e4b\u529b\u935b\u6210\u7684' + (piece === 'charm' ? '\u9577\u888d' : '\u76d4\u7532') + '\uff0c\u6f6e\u8072\u5728\u7532\u7247\u9593\u4f4e\u8ff4\u3002\u6c34\u5c6c\u6027\u6297\u6027 +50\uff1b' + (hm[0] ? 'HP \u4e0a\u9650 +' + hm[0] + '\uff1b' : '') + (hm[1] ? 'MP \u4e0a\u9650 +' + hm[1] + '\uff1b' : '') + regenTxt(f) + '\uff1b' + statTxt(f) + '\uff1b' + DR_TXT + '\u3002\u53d7\u5230\u653b\u64ca\u6642 5% \u65bd\u5c55\u300c\u6cd5\u5229\u6602\u7684\u6cbb\u7652\u5b88\u8b77\u300d\uff1a\u6062\u5fa9 3% \u6700\u5927 HP\uff0b30\uff08\u5f37\u5316 +7\uff5e+9 \u6bcf +1 \u518d +1%\uff09\u3002';
    DB.items['arm_fafurion_' + piece] = f;
    
    var l = base(); l.n = '\u6797\u5fb7\u62dc\u723e\u7684' + PIECE_N[piece]; l.resWind = 50; l.afkDragonGuard = 'lindvior';
    try { l.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    l.d = '\u4ee5\u6797\u5fb7\u62dc\u723e\u7684\u98a8\u4e4b\u529b\u935b\u6210\u7684' + (piece === 'charm' ? '\u9577\u888d' : '\u76d4\u7532') + '\uff0c\u7a7f\u4e0a\u5f8c\u9023\u547c\u5438\u90fd\u8f15\u76c8\u8d77\u4f86\u3002\u98a8\u5c6c\u6027\u6297\u6027 +50\uff1b' + regenTxt(l) + '\uff1b' + statTxt(l) + '\uff1b' + DR_TXT + '\u3002\u53d7\u5230\u653b\u64ca\u6642 5% \u65bd\u5c55\u300c\u6797\u5fb7\u62dc\u723e\u7684\u9b54\u529b\u5b88\u8b77\u300d\uff1a\u6062\u5fa9 3% \u6700\u5927 MP\uff0b20\uff08\u5f37\u5316 +7\uff5e+9 \u6bcf +1 \u518d +1%\uff09\u3002';
    DB.items['arm_lindvior_' + piece] = l;
    
    var vid = DB.items[VAL_ID[piece]] ? VAL_ID[piece] : 'arm_valakas_' + piece, old = DB.items[vid] || {};
    var v = base(); ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { delete v[k]; }); VAL_STAT[piece].forEach(function (k) { v[k] = (v[k] || 0) + 1; });
    v.n = '\u5df4\u62c9\u5361\u65af\u7684' + PIECE_N[piece]; v.resFire = 50; v.immBurn = true;
    ['ttmiSourceId', 'ttmiWeight', 'ttmiMinLevel', 'img', 'c'].forEach(function (k) { if (old[k] != null) v[k] = old[k]; });
    if (!v.img) try { v.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    v.d = '\u4ee5\u5df4\u62c9\u5361\u65af\u7684\u70c8\u7130\u935b\u6210\u7684' + (piece === 'charm' ? '\u9577\u888d' : '\u76d4\u7532') + '\uff0c\u9918\u6eab\u4e45\u4e45\u4e0d\u6563\u3002\u706b\u5c6c\u6027\u6297\u6027 +50\uff1b\u514d\u75ab\u707c\u71d2\uff1b' + regenTxt(v) + '\uff1b' + statTxt(v) + '\uff1b' + DR_TXT + '\u3002';
    DB.items[vid] = v; VAL_ID[piece] = vid;
  });
  
  var guardOf = function (ent) { var e = ent && ent.eq && ent.eq.armor, d = e && DB.items[e.id]; return d && d.afkDragonGuard ? { kind: d.afkDragonGuard, en: Number(e.en) || 0, n: d.n } : null; };
  var GUARD_RATE = 0.05;
  var guardProc = function (ent) {
    var g = guardOf(ent); if (!g || Math.random() >= GUARD_RATE) return;
    var isP = typeof player !== 'undefined' && ent === player, bonus = Math.max(0, Math.min(3, g.en - 6)) / 100;
    if (g.kind === 'fafurion') {
      var mh = isP ? player.mhp : ent.mhp, v = Math.floor(mh * (0.03 + bonus)) + 30;
      if (isP) player.hp = Math.min(player.mhp, player.hp + v); else if (!ent._downed) ent.curHp = Math.min(ent.mhp, (ent.curHp || 0) + v);
      try { if (!S().ff && isP) logCombat('<span class="font-bold" style="color:#38bdf8;">\u3010\u6cd5\u5229\u6602\u7684\u6cbb\u7652\u5b88\u8b77\u3011</span>\u6f6e\u6c34\u822c\u7684\u6cbb\u7652\u4e4b\u529b\u6e67\u4e0a\uff0c\u6062\u5fa9 ' + v + ' HP\u3002', 'heal'); } catch (e) {}
    } else if (g.kind === 'lindvior') {
      var mm = isP ? player.mmp : ent.mmp, w = Math.floor(mm * (0.03 + bonus)) + 20;
      if (isP) player.mp = Math.min(player.mmp, player.mp + w); else ent.mp = Math.min(ent.mmp, (ent.mp || 0) + w);
      try { if (!S().ff && isP) logCombat('<span class="font-bold" style="color:#4ade80;">\u3010\u6797\u5fb7\u62dc\u723e\u7684\u9b54\u529b\u5b88\u8b77\u3011</span>\u75be\u98a8\u6372\u8d77\u9b54\u529b\uff0c\u6062\u5fa9 ' + w + ' MP\u3002', 'heal'); } catch (e) {}
    }
  };
  if (typeof W.__afkTaken === 'function') {
    var oTaken = W.__afkTaken;
    W.__afkTaken = function (ent, dmg) { var v = oTaken.apply(this, arguments); try { if (v > 0) guardProc(ent); } catch (e) {} return v; };
  }

  
  
  
  var EYES = {
    water: { dragon: 'fafurion', n: '\u6c34\u9f8d\u4e4b\u9b54\u773c', kind: 'freeze', kindN: '\u51b0\u51cd', c: '#38bdf8', bonus: { mr: 10, magicHit: 5, extraMp: 3 }, bonusTxt: '\u9b54\u9632 +10\u3001\u9b54\u6cd5\u547d\u4e2d +5\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578 +3', lore: '\u5c01\u5370\u8457\u6c34\u9f8d\u9b54\u529b\u7684\u9b54\u773c\uff0c\u6df1\u8655\u50cf\u6709\u6d77\u6f6e\u5728\u7ffb\u6e67\u3002' },
    fire: { dragon: 'valakas', n: '\u706b\u9f8d\u4e4b\u9b54\u773c', kind: 'burn', kindN: '\u707c\u71d2', c: '#f97316', bonus: { extraDmg: 5, dr: 3 }, bonusTxt: '\u984d\u5916\u50b7\u5bb3 +5\u3001\u50b7\u5bb3\u6e1b\u514d +3', lore: '\u5c01\u5370\u8457\u706b\u9f8d\u9b54\u529b\u7684\u9b54\u773c\uff0c\u6478\u4e0a\u53bb\u9084\u662f\u71d9\u7684\u3002' },
    wind: { dragon: 'lindvior', n: '\u98a8\u9f8d\u4e4b\u9b54\u773c', kind: 'stun', kindN: '\u6688\u7729', c: '#4ade80', bonus: { er: 10, extraHit: 5 }, bonusTxt: '\u9060\u8ddd\u96e2\u8ff4\u907f +10\u3001\u984d\u5916\u547d\u4e2d +5', lore: '\u5c01\u5370\u8457\u98a8\u9f8d\u9b54\u529b\u7684\u9b54\u773c\uff0c\u88e1\u982d\u7684\u98a8\u5f9e\u672a\u505c\u904e\u3002' }
  };
  var eyeImg = (function () { try { return getIconUrl(DB.items.acc_earth_dragon_eye); } catch (e) { return ''; } })();
  var sealImg = (function () { try { return getIconUrl(DB.items.item_sealed_earth_eye); } catch (e) { return ''; } })();
  Object.keys(EYES).forEach(function (k) {
    var E = EYES[k], sid = 'item_sealed_' + k + '_eye', aid = 'acc_' + k + '_dragon_eye';
    if (!DB.items[sid]) DB.items[sid] = { n: '\u53d7\u5c01\u5370 ' + E.n, type: 'etc', p: 1000, c: 'text-purple-300', noUse: true, gachaWeight: 0, img: sealImg, d: E.lore + '\u5e36\u53bb\u5a01\u9813\u6751\u627e\u300c\u7c73\u7c73\u300d\uff0c\u652f\u4ed8 100 \u842c\u91d1\u5e63\u4fbf\u80fd\u89e3\u958b\u5c01\u5370\u3002' };
    if (!DB.items[aid]) DB.items[aid] = { n: E.n, type: 'acc', slot: 'eye', relic: false, noEnhance: true, req: 'all', safe: 0, p: 100000, gachaWeight: 0, img: eyeImg, afkDragonEye: k,
      d: '\u89e3\u958b\u5c01\u5370\u7684' + E.n + '\uff0c\u88dd\u5099\u65bc\u9b54\u773c\u6b04\u3002\u88dd\u5099\u8005\u9677\u5165' + E.kindN + '\u6642\u89f8\u767c\uff1a\u7acb\u5373\u89e3\u9664' + E.kindN + '\uff0c\u63a5\u4e0b\u4f86 10 \u5206\u9418\u5167\u514d\u75ab' + E.kindN + '\uff0c\u4e26\u4e14' + E.bonusTxt + '\u3002\u6bcf 1 \u5c0f\u6642\u6700\u591a\u89f8\u767c 1 \u6b21\u3002' };
    E.sealed = sid; E.item = aid;
  });
  
  try {
    if (typeof MOB_DROPS !== 'undefined') Object.keys(EYES).forEach(function (k) {
      var E = EYES[k], fid = Object.keys(DB.mobs).filter(function (id) { return id.indexOf(E.dragon) >= 0 && /d7$/.test(id); })[0], fn = fid && DB.mobs[fid].n;
      if (fn && MOB_DROPS[fn] && !MOB_DROPS[fn].some(function (x) { return x[0] === E.sealed; })) MOB_DROPS[fn].push([E.sealed, 8]);
    });
  } catch (e) {}
  var eyeOf = function () { try { var e = player && player.eq && player.eq.eye, d = e && DB.items[e.id]; return d && d.afkDragonEye ? EYES[d.afkDragonEye] : null; } catch (e) { return null; } };
  var eyeState = function () { var p = (typeof player !== 'undefined') ? player : null; if (!p) return null; if (!p._afkEye || typeof p._afkEye !== 'object') p._afkEye = {}; return p._afkEye; };
  var tnow = function () { return Number(S().ticks) || 0; };
  var eyeActive = function (k) { var st = eyeState(); return !!(st && st[k] && st[k].until > tnow() && st[k].until - tnow() <= 6000); };
  var eyeTick = function () {
    var E = eyeOf(), p = player; if (!p || !p.statuses) return;
    Object.keys(EYES).forEach(function (k) {
      var X = EYES[k], cur = p.statuses[X.kind] || 0; if (!(cur > 0)) return;
      if (eyeActive(k)) { p.statuses[X.kind] = 0; return; }   
      if (E !== X) return;
      var st = eyeState(); st[k] = st[k] || {};
      if ((st[k].cd || 0) > tnow() && st[k].cd - tnow() <= 36000) return;
      p.statuses[X.kind] = 0; if (X.kind === 'burn') { p.statuses.burnDmg = 0; }
      st[k].until = tnow() + 6000; st[k].cd = tnow() + 36000;
      try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
      try { if (!S().ff) logCombat('<span class="font-bold" style="color:' + X.c + ';text-shadow:0 0 6px ' + X.c + ';">\u3010' + X.n + '\u3011</span>\u9b54\u773c\u775c\u958b\uff0c' + X.kindN + '\u77ac\u9593\u5d29\u89e3\uff0110 \u5206\u9418\u5167\u514d\u75ab' + X.kindN + '\uff0c' + X.bonusTxt + '\u3002', 'player-special'); } catch (e) {}
    });
  };
  if (typeof W.tick === 'function') { var oTickE = W.tick; W.tick = function () { var r = oTickE.apply(this, arguments); try { eyeTick(); } catch (e) {} return r; }; }
  if (typeof W.recomputeStats === 'function') {
    var oReE = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oReE.apply(this, arguments);
      try { var p = player; if (p && p.d) Object.keys(EYES).forEach(function (k) { if (eyeActive(k)) { var b = EYES[k].bonus; Object.keys(b).forEach(function (f) { p.d[f] = (Number(p.d[f]) || 0) + b[f]; }); } }); } catch (e) {}
      return r;
    };
  }

  
  
  var isFinalStage = function (m) { if (!m) return false; if (m._afkDragonStage === 7) return true; var dream = false; try { dream = !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) {} return m._afkDragonStage === 3 && !dream && !m.transformTo; };
  var finalDragonUp = function () { try { return (mapState.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0 && isFinalStage(m); }); } catch (e) { return false; } };
  if (typeof W.doMobTransform === 'function') {
    var oTransF = W.doMobTransform;
    W.doMobTransform = function (idx) {
      var r = oTransF.apply(this, arguments);
      try {
        var m = mapState.mobs[idx];
        if (m && isFinalStage(m) && !m._afkFinalClear) {
          m._afkFinalClear = true; var n = 0;
          mapState.mobs.forEach(function (x, i) { if (i !== idx && x && !x._dead) { mapState.mobs[i] = null; n++; } });
          try { if (!S().ff) { logCombat('<span class="font-bold" style="color:#f472b6;">' + m.n + ' \u7684\u5486\u54ee\u9707\u788e\u4e86\u6574\u5ea7\u5de2\u7a74\u2014\u2014' + (n ? '\u5176\u9918\u7684\u9b54\u7269\u5168\u6578\u9000\u6563\uff0c' : '') + '\u53ea\u5269\u7260\u8207\u4f60\u5011\u5c0d\u5cd9\u3002</span>', 'enemy'); renderMobs(); } } catch (e) {}
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof W.spawnMob === 'function') {
    var oSpawnF = W.spawnMob;
    W.spawnMob = function (idx) { if (finalDragonUp()) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; } return oSpawnF.apply(this, arguments); };
  }

  
  var DRAGON_ORDER = [['antharas', '\u5b89\u5854\u745e\u65af\uff08\u5730\uff09', 'earth', ANT], ['fafurion', '\u6cd5\u5229\u6602\uff08\u6c34\uff09', 'water', null], ['valakas', '\u5df4\u62c9\u5361\u65af\uff08\u706b\uff09', 'fire', null], ['lindvior', '\u6797\u5fb7\u62dc\u723e\uff08\u98a8\uff09', 'wind', null]];
  
  
  
  
  var EYE4 = {
    earth: { n: '\u5730\u9f8d\u4e4b\u9b54\u773c', base: 'acc_earth_dragon_eye', kind: 'stone', kindN: '\u77f3\u5316', res: 'resEarth', bonus: { extraDmg: 5, extraHit: 5, er: 5 }, bonusTxt: '\u984d\u5916\u50b7\u5bb3 +5\u3001\u984d\u5916\u547d\u4e2d +5\u3001\u8ff4\u907f +5' },
    water: { n: '\u6c34\u9f8d\u4e4b\u9b54\u773c', base: 'acc_water_dragon_eye', kind: 'freeze', kindN: '\u51b0\u51cd', res: 'resWater', bonus: EYES.water.bonus, bonusTxt: EYES.water.bonusTxt },
    fire: { n: '\u706b\u9f8d\u4e4b\u9b54\u773c', base: 'acc_fire_dragon_eye', kind: 'burn', kindN: '\u707c\u71d2', res: 'resFire', bonus: EYES.fire.bonus, bonusTxt: EYES.fire.bonusTxt },
    wind: { n: '\u98a8\u9f8d\u4e4b\u9b54\u773c', base: 'acc_wind_dragon_eye', kind: 'stun', kindN: '\u6688\u7729', res: 'resWind', bonus: EYES.wind.bonus, bonusTxt: EYES.wind.bonusTxt }
  };
  var EYE_TIER = { 2: { p: '\u5922\u57df', perm: 1, trig: 2, cd: 18000, resist: 30 }, 3: { p: '\u6b21\u5143', perm: 2, trig: 3, cd: 9000, resist: 30, rift: 0.5, floor: 100 } };
  var FOUR = { id: 'afk_eye_four', n: '\u56db\u9f8d\u4e4b\u77b3', mult: 1.2, rift: 1, floor: 100 };
  var tierId = function (k, lv) { return EYE4[k].base + (lv === 2 ? '_dream' : '_dim'); };
  Object.keys(EYE4).forEach(function (k) {
    var E = EYE4[k], bd = DB.items[E.base]; if (!bd) return;
    [2, 3].forEach(function (lv) {
      var T = EYE_TIER[lv], id = tierId(k, lv); if (DB.items[id]) return;
      var it = Object.assign({}, bd, { n: T.p + ' ' + E.n, c: lv === 2 ? 'text-fuchsia-300' : 'text-cyan-300', afkDragonEye: (k === 'earth' || lv === 3) ? undefined : k, eyeLv: lv, eyeKey: k, p: 0, noSell: true });
      if (k === 'earth' && lv === 2) it.eyePetrify = true;   
      it.d = '\u5347\u7d1a\u904e\u7684' + E.n + '\uff0c\u88dd\u5099\u65bc\u9b54\u773c\u6b04\u3002\u5e38\u99d0\uff1a' + E.bonusTxt.replace(/\+(\d+)/g, function (m0, v) { return '+' + (Number(v) * T.perm); }) + '\u3002'
        + (lv === 2 ? '\u53d7\u5230' + E.kindN + '\u7684\u62b5\u6297 +30%\uff1b\u9677\u5165' + E.kindN + '\u6642\u89f8\u767c\uff1a\u7acb\u5373\u89e3\u9664\uff0c10 \u5206\u9418\u5167\u514d\u75ab\u4e26\u518d\u5f97\u5230\u4e00\u500d\u7684\u589e\u76ca\uff08\u5171 ×2\uff09\uff0c\u6bcf 30 \u5206\u9418\u6700\u591a\u89f8\u767c 1 \u6b21\u3002'
          : '\u53d7\u5230' + E.kindN + '\u7684\u62b5\u6297 +30%\uff1b\u602a\u7269\u60f3\u8b93\u4f60' + E.kindN + '\u6642\u64cb\u4e0b\u4e00\u6b21\uff0c\u540c\u6642 10 \u5206\u9418\u5167\u589e\u76ca ×3\uff08\u6bcf 15 \u5206\u9418\u4e00\u6b21\uff09\u3002\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u5730\u5716\u4fb5\u8755\u7684\u6263\u8840\u6bcf\u79d2\u5c11 0.5%\uff0c' + { earth: '\u5730', water: '\u6c34', fire: '\u706b', wind: '\u98a8' }[k] + '\u5c6c\u6027\u6297\u6027\u88ab\u4fb5\u8755\u6642\u6700\u4f4e\u4fdd\u7559\u591a 100\u3002');
      DB.items[id] = it;
    });
  });
  if (!DB.items[FOUR.id] && DB.items.acc_earth_dragon_eye) DB.items[FOUR.id] = Object.assign({}, DB.items.acc_earth_dragon_eye, { n: FOUR.n, c: 'text-amber-300', eyePetrify: undefined, eyeFour: true, eyeLv: 3, p: 0, noSell: true, noTrade: true,
    d: '\u56db\u7a2e\u6b21\u5143\u9b54\u773c\u5408\u800c\u70ba\u4e00\u7684\u9f8d\u77b3\uff0c\u88dd\u5099\u65bc\u9b54\u773c\u6b04\u3002\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\u3002\u77f3\u5316\u3001\u51b0\u51cd\u3001\u707c\u71d2\u3001\u6688\u7729\u5404\u64cb\u4e0b\u4e00\u6b21\uff08\u5404\u81ea\u6bcf 15 \u5206\u9418\u4e00\u6b21\uff09\uff1b\u5e38\u99d0\u56db\u7a2e\u9b54\u773c\u7684\u589e\u76ca\u52a0\u7e3d ×1.2\u3002\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u5730\u5716\u4fb5\u8755\u7684\u6263\u8840\u6bcf\u79d2\u5c11 1%\uff0c\u56db\u5c6c\u6027\u6297\u6027\u88ab\u4fb5\u8755\u6642\u6700\u4f4e\u4fdd\u7559\u5404\u591a 100\u3002' });
  
  var EYE_MAP = { earth: { th: 'guard', set: 'belief' }, water: { th: 'holy', set: 'tide' }, fire: { th: 'smash', set: 'ember' }, wind: { th: 'range', set: 'rift' } };
  var EYE_EN = {
    one: [null, '\u4fb5\u8755\u6263\u8840\u6bcf\u79d2 \u22120.5% \u2192 \u22120.75%', '\u5c0d\u61c9\u5c6c\u6027\u6297\u6027\u6700\u4f4e\u4fdd\u7559 +100 \u2192 +200', '\u5c0d\u61c9\u6d41\u6d3e\u6a19\u7c64\u7684\u6b21\u5143\u907a\u7269\u4e3b\u984c\u5171\u9cf4 +0.1', '\u5c0d\u61c9\u5957\u88dd\u7684 6 \u4ef6\u6548\u679c +10%', '\u5e38\u99d0\u589e\u76ca ×2 \u2192 ×3\uff1b\u64cb\u4e0b\u4e00\u6b21\u7684\u51b7\u537b 15 \u2192 10 \u5206\u9418'],
    four: [null, '\u4fb5\u8755\u6263\u8840\u6bcf\u79d2 \u22121% \u2192 \u22121.5%', '\u56db\u5c6c\u6027\u6297\u6027\u6700\u4f4e\u4fdd\u7559\u5404 +100 \u2192 +200', '\u6240\u6709\u4e3b\u984c\u5171\u9cf4 +0.1', '\u6240\u6709\u5957\u88dd\u7684 6 \u4ef6\u30019 \u4ef6\u6548\u679c\u5404 +10%', '\u56db\u7a2e\u5e38\u99d0\u589e\u76ca\u52a0\u7e3d ×1.2 \u2192 ×1.5'],
    costOne: [null, [30, 5000, 0, 0], [30, 5000, 0, 0], [60, 10000, 50, 0], [60, 10000, 50, 0], [200, 0, 0, 500]],
    costFour: [null, [100, 20000, 0, 0], [100, 20000, 0, 0], [200, 50000, 150, 0], [200, 50000, 150, 0], [300, 0, 0, 1000]]
  };
  var eyeInRift = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var eyeEnOf = function (p) { try { var e = p && p.eq && p.eq.eye, d = e && DB.items[e.id]; if (!d || d.eyeLv !== 3) return 0; return Math.max(0, Math.min(5, Number(e.eyeEn) || 0)); } catch (e2) { return 0; } };
  var eyeAt = function (p, n) { return eyeEnOf(p) >= n; };
  W.__afkEyeDim = {
    EN: EYE_EN, MAP: EYE_MAP, en: eyeEnOf,
    reso: function (p, th) { if (!eyeInRift() || !eyeAt(p, 3)) return 0; var d = eyeEq(p); if (!d) return 0; if (d.eyeFour) return 0.1; var m = EYE_MAP[d.eyeKey]; return m && m.th === th ? 0.1 : 0; },
    six: function (p, k) { if (!eyeInRift() || !eyeAt(p, 4)) return 1; var d = eyeEq(p); if (!d) return 1; if (d.eyeFour) return 1.1; var m = EYE_MAP[d.eyeKey]; return m && m.set === k ? 1.1 : 1; },
    nine: function (p) { if (!eyeInRift() || !eyeAt(p, 4)) return 1; var d = eyeEq(p); return d && d.eyeFour ? 1.1 : 1; }
  };
  var eyeEq = function (p) { try { var e = p && p.eq && p.eq.eye, d = e && DB.items[e.id]; return d && d.eyeLv ? d : null; } catch (e) { return null; } };
  var eyeCovers = function (d, kind) { if (!d) return null; if (d.eyeFour) return 3; var E = EYE4[d.eyeKey]; return E && E.kind === kind ? d.eyeLv : null; };
  var trigActive = function (k) { if (k === 'earth') { try { return (player._eyePetrifyUntil || 0) > tnow(); } catch (e) { return false; } } return eyeActive(k); };
  
  if (typeof W.recomputeStats === 'function') {
    var oReT = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oReT.apply(this, arguments);
      try {
        var p = player, d = eyeEq(p); if (!p || !p.d || !d) return r;
        var add = function (b, m) { Object.keys(b).forEach(function (f) { p.d[f] = (Number(p.d[f]) || 0) + b[f] * m; }); };
        var en5 = eyeAt(p, 5) && eyeInRift();
        if (d.eyeFour) Object.keys(EYE4).forEach(function (k) { add(EYE4[k].bonus, en5 ? 1.5 : FOUR.mult); });
        else { var T = EYE_TIER[d.eyeLv], E = EYE4[d.eyeKey]; if (T && E) { var perm = (en5 && d.eyeLv === 3) ? 3 : T.perm; add(E.bonus, perm); var on3 = d.eyeLv === 3 ? (p._afkEyeBuff && p._afkEyeBuff.k === d.eyeKey && p._afkEyeBuff.until > tnow()) : trigActive(d.eyeKey); if (on3) add(E.bonus, Math.max(0, T.trig - perm)); } }
      } catch (e) {}
      return r;
    };
  }
  
  var cdFix = function () {
    var p = (typeof player !== 'undefined') ? player : null, d = eyeEq(p); if (!d || d.eyeFour) return;
    var T = EYE_TIER[d.eyeLv]; if (!T) return;
    if (d.eyeKey === 'earth') { var u = p._eyePetrifyUntil || 0; if (u && p._afkEyeAdj !== u) { p._afkEyeAdj = u; p._eyePetrifyCdUntil = u - 6000 + T.cd; } return; }
    var st = p._afkEye && p._afkEye[d.eyeKey]; if (st && st.until && st._adj !== st.until) { st._adj = st.until; st.cd = st.until - 6000 + T.cd; }
  };
  if (typeof W.tick === 'function') { var oTickT = W.tick; W.tick = function () { var r = oTickT.apply(this, arguments); try { cdFix(); } catch (e) {} return r; }; }
  
  
  
  var BLOCK_CD = 9000, blockAt = function (p) { if (!p._afkEyeBlk || typeof p._afkEyeBlk !== 'object') p._afkEyeBlk = {}; return p._afkEyeBlk; };
  W.__afkEyeBlock = function (kind) {
    try {
      var p = player, d = eyeEq(p), lv = eyeCovers(d, kind); if (lv !== 3) return false;
      var b = blockAt(p), t = tnow(); if ((b[kind] || 0) > t && b[kind] - t <= BLOCK_CD) return false;
      b[kind] = t + ((!d.eyeFour && eyeAt(p, 5) && eyeInRift()) ? 6000 : BLOCK_CD);
      if (!d.eyeFour) { p._afkEyeBuff = { k: d.eyeKey, until: t + 6000 }; try { calcStats(); } catch (e) {} }
      var E = d.eyeFour ? null : EYE4[d.eyeKey];
      try { if (!S().ff) logCombat('<span class="font-bold" style="color:#67e8f9;">\u3010' + (d.eyeFour ? '\u56db\u9f8d\u4e4b\u77b3' : d.n) + '\u3011</span>\u9b54\u773c\u64cb\u4e0b\u4e86\u9019\u4e00\u6b21' + (E ? E.kindN + '\uff0110 \u5206\u9418\u5167\u589e\u76ca ×3' : '') + '\uff0815 \u5206\u9418\u5f8c\u624d\u80fd\u518d\u64cb\uff09\u3002', 'player-special'); } catch (e) {}
      return true;
    } catch (e) { return false; }
  };
  if (typeof W.playerStatusResisted === 'function') {
    var oPSR = W.playerStatusResisted;
    W.playerStatusResisted = function (kind) {
      try { if (W.__afkEyeBlock(kind)) return true; var lv = eyeCovers(eyeEq(player), kind); if (lv >= 2 && Math.random() * 100 < EYE_TIER[2].resist) return true; } catch (e) {}
      return oPSR.apply(this, arguments);
    };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }
  
  W.__afkEroFloorEle = function (p, k) { var d = eyeEq(p); if (!d) return 0; var fl = eyeAt(p, 2) ? 200 : null; if (d.eyeFour) return fl || FOUR.floor; var T = EYE_TIER[d.eyeLv], E = EYE4[d.eyeKey]; return T && T.floor && E && E.res === k ? (fl || T.floor) : 0; };
  var riftHook = function () {
    var DR = W.__afkDimRift; if (!DR || !DR.REDUCE || DR.REDUCE.__afkEye) return;
    DR.REDUCE.__afkEye = true;
    DR.REDUCE.push(['\u6b21\u5143\u9b54\u773c', function (p) { return eyeAt(p, 1) ? 0.75 : 0.5; }, function (p) { var d = eyeEq(p); return !!(d && !d.eyeFour && d.eyeLv === 3); }]);
    DR.REDUCE.push(['\u56db\u9f8d\u4e4b\u77b3', function (p) { return eyeAt(p, 1) ? 1.5 : 1; }, function (p) { var d = eyeEq(p); return !!(d && d.eyeFour); }]);
  };
  W.addEventListener('load', riftHook); setTimeout(riftHook, 3000);
  
  var fourOwned = function () {
    try {
      var p = player, n = 0; (p.inv || []).forEach(function (it) { if (it && it.id === FOUR.id) n++; }); if (p.eq && p.eq.eye && p.eq.eye.id === FOUR.id) n++;
      var wh = typeof loadWarehouse === 'function' ? loadWarehouse() : null; if (wh && Array.isArray(wh.items)) wh.items.forEach(function (it) { if (it && it.id === FOUR.id) n++; });
      return n;
    } catch (e) { return 0; }
  };
  if (typeof W.doCraft === 'function') {
    var oDoCraft = W.doCraft;   
    W.doCraft = function (npcId, idx) {
      try { var rc = CRAFT_RECIPES[npcId] && CRAFT_RECIPES[npcId][idx]; if (rc && rc.result === FOUR.id && fourOwned() > 0) { if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u56db\u9f8d\u4e4b\u77b3\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u64c1\u6709\u4e00\u500b\u3002</span>'); return; } } catch (e) {}
      return oDoCraft.apply(this, arguments);
    };
    try { (0, eval)('doCraft = window.doCraft'); } catch (e) {}
  }
  var SECTIONS = [];
  if (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES.npc_mimi) {
    var old = CRAFT_RECIPES.npc_mimi, keep = old.filter(function (r) { return r.result === 'acc_earth_dragon_eye' || /^arm_ancient_dragonscale_/.test(r.result); });
    var eye = keep.filter(function (r) { return r.result === 'acc_earth_dragon_eye'; }), scales = keep.filter(function (r) { return r.result !== 'acc_earth_dragon_eye'; });
    var list = [];
    SECTIONS.push([list.length, '\u9b54\u773c\u89e3\u5c01']); list.push.apply(list, eye);
    Object.keys(EYES).forEach(function (k) { var E = EYES[k]; list.push({ result: E.item, req: [{ id: E.sealed, cnt: 1 }, { id: 'gold', cnt: 1000000 }] }); });
    SECTIONS.push([list.length, '\u9b54\u773c\u5347\u7d1a\uff1a\u5922\u57df \u2192 \u6b21\u5143 \u2192 \u56db\u9f8d\u4e4b\u77b3']);
    Object.keys(EYE4).forEach(function (k) {
      if (!DB.items[tierId(k, 2)]) return;
      list.push({ result: tierId(k, 2), req: [{ id: EYE4[k].base, cnt: 1 }, { id: 'afk_dream_crystal', cnt: 200 }, { id: 'afk_hell_essence', cnt: 20 }, { id: 'afk_contempt_' + k, cnt: 1 }, { id: 'gold', cnt: 100000000 }] });
    });
    Object.keys(EYE4).forEach(function (k) {
      if (!DB.items[tierId(k, 3)]) return;
      list.push({ result: tierId(k, 3), req: [{ id: tierId(k, 2), cnt: 1 }, { id: 'afk_guard_dimcrystal', cnt: 3000 }, { id: 'afk_guard_rift_glim', cnt: 500 }, { id: 'afk_guard_oath_' + k, cnt: 3 }, { id: 'afk_blood_dia', cnt: 500 }] });
    });
    if (DB.items[FOUR.id]) list.push({ result: FOUR.id, req: Object.keys(EYE4).map(function (k) { return { id: tierId(k, 3), cnt: 1 }; }) });
    SECTIONS.push([list.length, '\u53e4\u4ee3\u9f8d\u9c57\u76d4\u7532\uff08\u56db\u9f8d\u76d4\u7532\u7684\u5e95\u6750\uff09']); list.push.apply(list, scales);
    DRAGON_ORDER.forEach(function (x) {
      var key = x[0];
      SECTIONS.push([list.length, x[1] + '\u7684\u76d4\u7532']);
      Object.keys(PIECE_N).forEach(function (piece) {
        var id = key === 'antharas' ? ANT[piece] : key === 'valakas' ? VAL_ID[piece] : 'arm_' + key + '_' + piece;
        if (!DB.items[id]) return;
        list.push({ result: id, req: [{ id: 'arm_ancient_dragonscale_' + x[2], cnt: 1 }, { id: 'mat_' + key + '_heart', cnt: 2 }, { id: 'mat_' + key + '_scale', cnt: 5 }, { id: 'mat_' + key + '_bone', cnt: 5 }, { id: 'mat_' + key + '_blood', cnt: 5 }, { id: 'gold', cnt: 10000000 }] });
      });
    });
    CRAFT_RECIPES.npc_mimi = list;
    try { if (typeof RECIPE_BY_RESULT !== 'undefined') RECIPE_BY_RESULT = null; } catch (e) {}
    var mimi = (DB.towns.town_witon.npcs || []).find(function (x) { return x.id === 'npc_mimi'; });
    if (mimi) mimi.d = '\u7cbe\u901a\u9f8d\u9c57\u935b\u9020\u7684\u5de5\u5320\u7c73\u7c73\u3002\u80fd\u89e3\u958b\u56db\u5927\u9f8d\u9b54\u773c\uff08\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\uff09\u7684\u5c01\u5370\u3001\u91cd\u9444\u56db\u7a2e\u53e4\u4ee3\u9f8d\u9c57\u76d4\u7532\uff0c\u518d\u4ee5\u56db\u5927\u9f8d\u7684\u5fc3\u3001\u9c57\u3001\u9aa8\u3001\u8840\u935b\u51fa\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\u7684\u76d4\u7532\uff08\u5404 4 \u4ef6\uff09\u3002';
  }
  if (typeof W.renderUniversalCraft === 'function') {
    var oCraft = W.renderUniversalCraft;
    W.renderUniversalCraft = function (div, npcId) {
      var r = oCraft.apply(this, arguments);
      if (npcId === 'npc_mimi') try {
        var rows = div.querySelectorAll('.list-item');
        SECTIONS.slice().reverse().forEach(function (s) { var row = rows[s[0]]; if (!row) return; var h = document.createElement('div'); h.className = 'afk-mimi-sec'; h.style.cssText = 'font-weight:800;color:#fcd34d;margin:12px 0 6px;border-bottom:1px solid #78350f;padding-bottom:3px'; h.textContent = s[1]; row.before(h); });
        var tip = document.createElement('div'); tip.className = 'afk-mimi-sec'; tip.style.cssText = 'font-size:12px;color:#a8a29e;margin-bottom:6px';
        tip.textContent = '\u56db\u9f8d\u76d4\u7532\u7d71\u4e00\u914d\u65b9\uff1a\u8a72\u5c6c\u6027\u7684\u53e4\u4ee3\u9f8d\u9c57\u76d4\u7532\uff0b\u8a72\u9f8d\u4e4b\u5fc3 2\u3001\u4e4b\u9c57 5\u3001\u4e4b\u9aa8 5\u3001\u4e4b\u8840 5\uff0b\u91d1\u5e63 1,000 \u842c\u3002\u56db\u9f8d\u7d20\u6750\u5728\u5404\u9f8d\u7684\u5de2\u7a74\u526f\u672c\u6389\u843d\u3002';
        if (rows[0]) rows[0].parentElement.insertBefore(tip, rows[0].parentElement.firstChild);
      } catch (e) {}
      return r;
    };
  }

  W.AFK_DRAGON_NPCS = { eyes: EYES, eyeActive: eyeActive, eyeTick: eyeTick, village: VILLAGE, guards: GUARD, valakasIds: VAL_ID, sections: SECTIONS, guardRate: GUARD_RATE, guardProc: guardProc };
  console.log('[AFK-dragon-npcs] \u5df2\u555f\u7528\uff1a\u56db\u9f8d\u5165\u53e3\u5206\u6751\uff08\u6c89\u9ed8\u6d1e\u7a74\uff0f\u5a01\u9813\u6751\uff0f\u6d77\u97f3\uff0f\u4e9e\u4e01\uff09\u3001\u7c73\u7c73\u56db\u9f8d\u76d4\u7532');
})();

}catch(e){try{console.error("[pack] afk-dragon-npcs.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'traitor', name: '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e', desc: '\u4e9e\u4e01\u7684\u526f\u672c\uff08\u51a5\u7687\u4e39\u7279\u65af\u3001\u53cd\u738b\u80af\u6069\u3001\u9b54\u5973\u8cfd\u5c3c\u65af\uff09\uff1a\u5b8c\u6210 80 \u7d1a\u7684\u4e9e\u4e01\u7684\u9670\u5f71\u6216\u8077\u696d\u5c08\u5c6c\u5287\u60c5\u3001\u6216\u6301\u6709\u4e9e\u4e01\u57ce\uff0b\u7d71\u4e00\u4e03\u57ce\u5f8c\uff0c\u627e\u4f0a\u83c8\u9032\u5165\uff1b\u5404\u6a21\u5f0f\u90fd\u958b\u653e\uff0c\u4e00\u822c\uff0f\u5e2d\u7433\uff0f\u760b\u72c2\u5e2d\u7433\u6a21\u5f0f\u4f9d\u5e8f\u5f31\u5316', group: '\u904a\u6232\u73a9\u6cd5' });
  if (__T && !__T.enabled('traitor')) { console.log('[AFK] \u5916\u639b\u958b\u95dc\u300c\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u300d\u5df2\u95dc\u9589'); return; }
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.maps || typeof MAP_REGIONS === 'undefined') return;
  var MAP = 'afk_traitor_whisper', NAME = '\u8b00\u53db\u8005\u7684\u4f4e\u8a9e';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  
  var sd = DB.mobs.sanct_dantes;
  var dantes = sd ? clone(sd) : { s: 'S', beh: '\u4e3b\u52d5', race: '\u4e0d\u6b7b', un: true, boss: true, hard: true, e: 'none', atkSpd: 0.3, dmg: [2, 40] };
  Object.assign(dantes, { n: '\u51a5\u7687\u4e39\u7279\u65af', lv: 95, hp: 110000, ac: -100, mr: 150, hit: 120, db: 30, atkSpd: 0.3, exp: 9000, goldMin: 50000, goldMax: 150000,
    rageHpPct: 0.3, rageHitMult: 1.15, rageDmgMult: 1.15, afkTraitor: true });
  dantes.mag = { skn: '\u51a5\u7687\u4e4b\u543b', cd: 80, chance: 0.25, dmg: [5, 100], db: 80, ele: 'none', alwaysHit: true, vampFull: true };
  dantes.mag2 = { skn: '\u51a5\u754c\u9707\u88c2', cd: 160, dmg: [5, 100], db: 300, ele: 'none', alwaysHit: true };
  dantes.mag3 = { skn: '\u6b7b\u4ea1\u9a0e\u58eb\u7684\u5a01\u58d3', cd: 150, dmg: [3, 80], db: 150, ele: 'none', alwaysHit: true, sec: { type: 'stun', pbase: 200 } };
  delete dantes.mag4; delete dantes.mag5;

  var ken = { n: '\u53cd\u738b\u80af\u6069(\u8b00\u53db)', lv: 96, s: 'S', beh: '\u4e3b\u52d5', race: '\u4eba\u5f62', boss: true, hard: true, e: 'none', hp: 300000, ac: -110, mr: 150, exp: 20000, goldMin: 100000, goldMax: 200000,
    atkSpd: 0.8, dmg: [5, 60], db: 120, hit: 145, regenHp: 1500, regenEvery: 50, seeInsight: true, rageHpPct: 0.3, rageHitMult: 1.2, rageDmgMult: 1.2, afkTraitor: true,
    mag: { skn: '\u53db\u738b\u528d\u6c23', cd: 50, chance: 0.5, dmg: [8, 60], db: 250, ele: 'none', alwaysHit: true, sec: { type: 'stun', pbase: 120 } },
    mag2: { skn: '\u8b00\u53db\u8005\u7684\u865f\u4ee4', cd: 140, dmg: [6, 60], db: 300, ele: 'none', alwaysHit: true },
    mag3: { skn: '\u738b\u6b0a\u5d29\u6bc0', type: 'armor_break', cd: 160, dur: 10, pct: 50 },
    mag4: { skn: '\u4e0d\u5c48\u7684\u738b\u6c23', type: 'self_buff', buffKind: 'guard', cd: 200, drBase: 15, dr50: 15, drStep: 3 } };
  var senis = { n: '\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)', lv: 96, s: 'S', beh: '\u4e3b\u52d5', race: '\u4eba\u5f62', boss: true, hard: true, e: 'none', hp: 260000, ac: -100, mr: 200, exp: 20000, goldMin: 100000, goldMax: 200000,
    atkSpd: 1.0, dmg: [4, 45], db: 80, hit: 140, rageHpPct: 0.3, rageHitMult: 1.2, rageDmgMult: 1.2, afkTraitor: true,
    mag: { skn: '\u9b54\u5973\u7684\u9ed1\u6697\u96f7\u64ca', cd: 40, chance: 0.6, dmg: [8, 70], db: 200, ele: 'wind', alwaysHit: true },
    mag2: { skn: '\u58ae\u843d\u6d41\u661f', cd: 120, dmg: [8, 60], db: 350, ele: 'fire', alwaysHit: true },
    mag3: { skn: '\u6c89\u9ed8\u8a5b\u5492', type: 'silence', cd: 150, pbase: 200 },
    mag4: { skn: '\u51b0\u7344\u98b6\u98a8', cd: 180, dmg: [6, 60], db: 250, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 150 } },
    mag5: { skn: '\u9b54\u5973\u7684\u518d\u751f', type: 'self_heal', cd: 300, healDice: [8000, 12000] } };
  var MAIN = { afk_traitor_dantes: dantes, afk_traitor_ken: ken, afk_traitor_senis: senis };
  Object.keys(MAIN).forEach(function (id) { if (!DB.mobs[id]) DB.mobs[id] = MAIN[id]; });
  try { if (typeof MOB_PARTY_AOE_SKILLS !== 'undefined' && MOB_PARTY_AOE_SKILLS.add) ['\u51a5\u754c\u9707\u88c2', '\u6b7b\u4ea1\u9a0e\u58eb\u7684\u5a01\u58d3', '\u8b00\u53db\u8005\u7684\u865f\u4ee4', '\u58ae\u843d\u6d41\u661f', '\u51b0\u7344\u98b6\u98a8'].forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}

  
  try {
    var ALIAS = { '\u51a5\u7687\u4e39\u7279\u65af': '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af', '\u53cd\u738b\u80af\u6069(\u8b00\u53db)': '\u53cd\u738b\u80af\u6069', '\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)': '\u9b54\u5973\u8cfd\u5c3c\u65af' };
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
    var names = get('MOB_ANIM_NAMES');
    Object.keys(ALIAS).forEach(function (n) {
      var src = ALIAS[n], target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[src]) || src;
      if (!names || !names.has(src)) return;
      MOB_ANIM_ALIAS[n] = target;
      SETS.forEach(function (s) { if (s && s.has && s.has(src)) s.add(n); });
      OBJS.forEach(function (o) { if (o && o[src] != null && o[n] == null) o[n] = o[src]; });
    });
    var icon = { '\u51a5\u7687\u4e39\u7279\u65af': 'assets/icons/monsters/\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af.png', '\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)': 'assets/icons/monsters/\u9b54\u5973\u8cfd\u5c3c\u65af.png' };
    Object.keys(MAIN).forEach(function (id) { var m = DB.mobs[id]; if (m && !m.img && icon[m.n]) m.img = icon[m.n]; });
  } catch (e) { console.warn('[AFK-traitor] \u52d5\u756b', e); }

  
  var FOLLOW = ['de_king_slayer', 'de_king_baranka', 'de_king_laia', 'de_king_heruby',
    'de_elder_kina', 'de_elder_adiel', 'de_elder_batas', 'de_elder_balos', 'de_elder_taimas', 'de_elder_andis', 'de_elder_ramas', 'de_elder_balud'].filter(function (id) { return !!DB.mobs[id]; });
  var pool = FOLLOW.concat(Object.keys(MAIN));
  DB.maps[MAP] = pool;
  var KINGS = FOLLOW.filter(function (id) { return /^de_king_/.test(id); }), ELDERS = FOLLOW.filter(function (id) { return /^de_elder_/.test(id); });
  var LAYERS = [
    { n: '\u7b2c\u4e00\u5c64\u30fb\u9577\u8001\u5011\u7684\u5bc6\u8b70', ids: ELDERS, conc: 2, msg: '\u516b\u4f4d\u9577\u8001\u5728\u71ed\u5149\u4e0b\u4f4e\u8072\u4ea4\u8ac7\uff0c\u5bdf\u89ba\u5230\u4f60\u7684\u77ac\u9593\u540c\u6642\u8f49\u904e\u982d\u4f86\u3002' },
    { n: '\u7b2c\u4e8c\u5c64\u30fb\u56db\u5927\u8ecd\u738b\u7684\u8a93\u7d04', ids: KINGS, conc: 2, msg: '\u56db\u5927\u8ecd\u738b\u62d4\u51fa\u5175\u5203\uff0c\u8a93\u8a00\u70ba\u51a5\u7687\u5b88\u4f4f\u9019\u6247\u9580\u3002' },
    { n: '\u7b2c\u4e09\u5c64\u30fb\u8b00\u53db\u8005\u7684\u738b\u5ea7', ids: ['afk_traitor_dantes', 'afk_traitor_ken', 'afk_traitor_senis'], conc: 3, msg: '\u53cd\u738b\u80af\u6069\u5f9e\u738b\u5ea7\u4e0a\u7ad9\u8d77\uff0c\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u4f4e\u8a9e\u8207\u51a5\u7687\u4e39\u7279\u65af\u7684\u7b11\u8072\u5728\u5bc6\u5ba4\u88e1\u8ff4\u76ea\u3002' }
  ];
  try { window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  var entry = { v: MAP, t: NAME, c: '#c084fc', afkTraitor: true };
  try { if (MAP_CATEGORIES && MAP_CATEGORIES.dungeon && !MAP_CATEGORIES.dungeon.some(function (m) { return m.v === MAP; })) MAP_CATEGORIES.dungeon.push(entry); } catch (e) {}
  var reg = MAP_REGIONS.filter(function (r) { return r.key === 'aden'; })[0];
  if (reg && !reg.maps.some(function (m) { return m.v === MAP; })) reg.maps.push({ v: MAP, t: NAME });
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u4e9e\u4e01\u57ce\u5730\u5e95\u7684\u5bc6\u5ba4\u88e1\uff0c\u53cd\u738b\u80af\u6069\u3001\u9b54\u5973\u8cfd\u5c3c\u65af\u8207\u51a5\u7687\u4e39\u7279\u65af\u6b63\u4f4e\u8072\u8b00\u5283\u596a\u56de\u738b\u5ea7\u3002'; } catch (e) {}

  var ownsAden = function () {
    try { var cw = W.__afkCastleWar; if (cw && typeof cw.held === 'function') return cw.held().indexOf('aden') >= 0; } catch (e) {}
    try { return typeof clanGetCastleCity === 'function' && clanGetCastleCity(P()) === 'aden'; } catch (e) {}
    return false;
  };
  var heldN = function () { try { var cw = W.__afkCastleWar; return (cw && typeof cw.held === 'function') ? cw.held().length : 0; } catch (e) { return 0; } };
  var dreamOn = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad); };
  
  
  var questOk = function () { var p = P(); if (!p || typeof trialQStateFor !== 'function') return false; return trialQStateFor(p, 'aden80_' + QC(p)) === 2 || trialQStateFor(p, 'saga80_' + QC(p)) === 2; };
  var castleOk = function () { return ownsAden() && heldN() >= 7; };
  var unlocked = function () { var p = P(); return !!p && !p.classicMode && (questOk() || castleOk()); };
  
  var modeKey = function () { var p = P(); if (!p) return 'normal'; return (p.sherineMad && p.sherineDream) ? 'dream' : p.sherineMad ? 'mad' : p.sherineWorld ? 'sherine' : 'normal'; };
  
  var WEAK = { normal: { hp: 0.25, dmg: 0.4, n: '\u4e00\u822c' }, sherine: { hp: 0.3, dmg: 0.5, n: '\u5e2d\u7433\u7684\u4e16\u754c' }, mad: { hp: 0.5, dmg: 0.6, n: '\u760b\u72c2\u5e2d\u7433' }, dream: { hp: 1, dmg: 1, n: '\u5e2d\u7433\u5922\u57df\u93e1' } };
  var MODE_HP = { normal: 1, sherine: 3, mad: 5, dream: 50 };   
  var weaken = function (m) {
    var w = WEAK[modeKey()]; if (!m || !w || (w.hp >= 1 && w.dmg >= 1)) return;
    m.hp = Math.max(1, Math.round((m.hp || 1) * w.hp)); m.curHp = m.hp;
    var sc = function (o) { if (o && typeof o.db === 'number') o.db = Math.round(o.db * w.dmg); if (o && Array.isArray(o.dmg) && o.dmg.length === 2) o.dmg = [o.dmg[0], Math.max(1, Math.round(o.dmg[1] * w.dmg))]; };
    sc(m); Object.keys(m).forEach(function (f) { if (/^mag\d*$/.test(f) && m[f] && typeof m[f] === 'object') { m[f] = JSON.parse(JSON.stringify(m[f])); sc(m[f]); } });
    if (m.regenHp) m.regenHp = Math.round(m.regenHp * w.hp);
  };
  
  var entering = false;
  var listed = function () { return entering || (typeof mapState !== 'undefined' && mapState.current === MAP); };
  if (typeof W.regionMapList === 'function') {
    var oList = W.regionMapList;
    W.regionMapList = function () { var r = oList.apply(this, arguments); return (Array.isArray(r) && !listed()) ? r.filter(function (m) { return m && m.v !== MAP; }) : r; };
  }
  if (typeof W.mapOptDisabled === 'function') {
    var oDis = W.mapOptDisabled;
    W.mapOptDisabled = function (m) { if (m && m.v === MAP && !listed()) return true; return oDis.apply(this, arguments); };
  }
  
  var NPC_ID = 'npc_traitor_ira', NPC_ID2 = 'npc_traitor_ira_town', CASTLE_TOWN = 'town_aden_castle';
  try {
    var ct = DB.towns && DB.towns[CASTLE_TOWN];
    if (ct) {
      ct.npcs = ct.npcs || [];
      if (!ct.npcs.some(function (n) { return n.id === NPC_ID; })) ct.npcs.push({ id: NPC_ID, n: '\u4f0a\u83c8', title: '\u544a\u5bc6\u8005', type: 'craft', d: '\u7e3d\u662f\u8eb2\u5728\u57ce\u5821\u5eca\u67f1\u9670\u5f71\u88e1\u7684\u5973\u5b50\u3002\u5979\u81ea\u7a31\u66fe\u662f\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u4f8d\u5973\uff0c\u77e5\u9053\u901a\u5f80\u4e9e\u4e01\u57ce\u5730\u5e95\u5bc6\u5ba4\u7684\u8def\u3002\u5979\u8aaa\u81ea\u5df1\u662f\u70ba\u4e86\u4e9e\u4e01\u624d\u80cc\u53db\u4e3b\u4eba\u3002' });
      if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '914';   
      if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[CASTLE_TOWN] = TOWN_NPC_POS_OVERRIDE[CASTLE_TOWN] || {})[NPC_ID] = [72, 58];
    }
    
    var at = DB.towns && DB.towns.town_aden;
    if (at && !(at.npcs || []).some(function (n) { return n.id === NPC_ID2; })) {
      at.npcs = at.npcs || [];
      at.npcs.push({ id: NPC_ID2, n: '\u4f0a\u83c8', title: '\u544a\u5bc6\u8005', type: 'craft', d: '\u7e3d\u662f\u8eb2\u5728\u5eca\u67f1\u9670\u5f71\u88e1\u7684\u5973\u5b50\u3002\u5979\u81ea\u7a31\u66fe\u662f\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u4f8d\u5973\uff0c\u77e5\u9053\u4e9e\u4e01\u5730\u5e95\u5bc6\u5ba4\u7684\u5165\u53e3\u3002' });
      if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID2]) NPC_SPR_FIXED[NPC_ID2] = '914';
      if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE.town_aden = TOWN_NPC_POS_OVERRIDE.town_aden || {})[NPC_ID2] = [52, 40];
    }
  } catch (e) { console.warn('[AFK-traitor] npc', e); }
  var clearDest = function () {   
    try { if (ownsAden() && DB.towns && DB.towns[CASTLE_TOWN]) return CASTLE_TOWN; } catch (e) {}
    return 'town_aden';
  };
  var enterDungeon = function () {
    if (!unlocked()) return false;
    entering = true;
    try { setMapSelectors(MAP); changeMap(true); } finally { entering = false; }
    try { var c = document.getElementById('town-interaction-container'); if (c) { c.classList.add('hidden'); c.classList.remove('flex'); } } catch (e) {}
    return true;
  };
  var renderIra = function (div) {
    var a = ownsAden(), n = heldN(), q = questOk(), ok = unlocked(), w = WEAK[modeKey()];
    var row = function (t, done) { return '<div>' + (done ? '<span class="text-emerald-300">\u2714</span>' : '<span class="text-slate-500">\u2718</span>') + ' ' + t + '</div>'; };
    div.innerHTML = '<div class="text-sm space-y-2">'
      + '<div class="text-slate-300">\u300c\u5653\u2026\u2026\u5c0f\u8072\u9ede\u3002\u53cd\u738b\u80af\u6069\u9084\u6d3b\u8457\uff0c\u4ed6\u548c\u8cfd\u5c3c\u65af\u5927\u4eba\u3001\u51a5\u7687\u4e39\u7279\u65af\u5c31\u8eb2\u5728\u9019\u5ea7\u57ce\u7684\u5730\u5e95\u4e0b\u3002'
      + (ok ? '\u4f60\u67e5\u5230\u7684\u5df2\u7d93\u5920\u591a\u4e86\uff0c\u6211\u5e36\u4f60\u53bb\u5bc6\u5ba4\u7684\u5165\u53e3\u3002\u300d' : '\u7b49\u4f60\u67e5\u6e05\u695a\u4e9e\u4e01\u7684\u9670\u5f71\uff0c\u6211\u518d\u628a\u5bc6\u5ba4\u7684\u8def\u544a\u8a34\u4f60\u3002\u300d') + '</div>'
      + '<div class="text-xs text-slate-400">\u9032\u5165\u689d\u4ef6\uff08\u7b26\u5408\u5176\u4e2d\u4e00\u9805\uff09</div>'
      + row('\u5b8c\u6210 80 \u7d1a\u7684\u300c\u4e9e\u4e01\u7684\u9670\u5f71\u300d\u6216\u672c\u8077\u696d 80 \u7d1a\u5c08\u5c6c\u5287\u60c5', q)
      + row('\u6301\u6709\u4e9e\u4e01\u57ce\uff0b\u7d71\u4e00\u4e03\u5ea7\u57ce\u5821\uff08\u76ee\u524d ' + n + '\uff0f7' + (a ? '\u3001\u6301\u6709\u4e9e\u4e01\u57ce' : '') + '\uff09', a && n >= 7)
      + '<div class="text-xs text-slate-400">\u76ee\u524d\u6a21\u5f0f\uff1a' + w.n + (w.hp < 1 ? '\uff08\u6575\u4eba HP ×' + w.hp + '\u3001\u50b7\u5bb3 ×' + w.dmg + '\uff1b\u5e2d\u7433\u5922\u57df\u93e1\u662f\u5b8c\u6574\u7248\uff09' : '\uff08\u5b8c\u6574\u7248\uff09') + '</div>'
      + '<div class="text-xs text-slate-400">\u4e09\u5c64\uff1a\u516b\u4f4d\u9577\u8001 \u2192 \u56db\u5927\u8ecd\u738b \u2192 \u51a5\u7687\u4e39\u7279\u65af\uff0b\u53cd\u738b\u80af\u6069(\u8b00\u53db)\uff0b\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)\u3002\u4e2d\u9014\u96e2\u958b\u8981\u91cd\u4f86\uff0c\u7981\u6b62\u96e2\u7dda\u639b\u6a5f\u3002</div>'
      + '<button type="button" class="btn w-full mt-2" data-ira-enter="1"' + (ok ? '' : ' disabled') + '>\u6f5b\u5165\u300c' + NAME + '\u300d</button></div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-ira-enter]'); if (!b || b.disabled) return;
      if (!enterDungeon()) sysMsg('<span class="text-amber-300">\u4f0a\u83c8\u6416\u4e86\u6416\u982d\uff1a\u300c\u689d\u4ef6\u9084\u4e0d\u5920\u3002\u300d</span>');
    };
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { var div = document.getElementById('interaction-content'); if (div && (npcId === NPC_ID || npcId === NPC_ID2)) renderIra(div); } catch (e) { console.warn('[AFK-traitor] ui', e); }
      return r;
    };
  }
  
  if (typeof W.tick === 'function') {
    var oTick = W.tick, last = 0;
    W.tick = function () {
      try { watchMap(); } catch (e) {}
      var r = oTick.apply(this, arguments);
      try {
        var t = Number(S().ticks) || 0;
        if (t % 10 === 0 && typeof mapState !== 'undefined' && mapState.current === MAP) audit();
        if (t - last >= 50 && typeof mapState !== 'undefined' && mapState.current === MAP && P()) {
          last = t;
          if (!unlocked()) { setMapSelectors('town_aden'); changeMap(true); if (typeof logSys === 'function') logSys('<span class="text-amber-300">' + (ownsAden() ? '\u5929\u4e0b\u4e0d\u518d\u6b78\u4e00\uff0c' : '\u4e9e\u4e01\u57ce\u6613\u4e3b\uff0c') + '\u5bc6\u5ba4\u7684\u9580\u5728\u4f60\u8eab\u5f8c\u95dc\u4e0a\u4e86\u3002\u4f60\u56de\u5230\u4e86\u4e9e\u4e01\u3002</span>'); }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var run = null;   
  var sysMsg = function (h) { try { if (typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var startLayer = function (i) {
    var L = LAYERS[i]; run = { layer: i, queue: L.ids.slice(), killed: 0, need: L.ids.length, live: [] };
    sysMsg('<span class="font-bold" style="color:#c084fc">\u3010\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u3011' + L.n + '</span>\u3000' + L.msg + '\uff08' + L.ids.length + ' \u540d\uff0c\u5168\u90e8\u64ca\u5012\u624d\u80fd\u6df1\u5165\uff09');
  };
  var resetRun = function () { run = null; };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (typeof mapState === 'undefined' || mapState.current !== MAP) return oSpawn.apply(this, arguments);
      if (!run) startLayer(0);
      if (run.done) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }
      var alive = (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }).length;
      if (!run.queue.length || alive >= LAYERS[run.layer].conc) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }
      var id = run.queue.shift(), b = DB.mobs[id]; if (!b) return;
      
      mapState.mobs[idx] = Object.assign({}, b, { curHp: b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus(), _afkTrLayer: run.layer + 1, _afkTrId: id, noCharm: true });
      try { if (typeof applySherineBuff === 'function') applySherineBuff(idx); } catch (e) {}
      try { weaken(mapState.mobs[idx]); } catch (e) {}
      try { if (mapState.mobs[idx].hard && typeof initHardSkin === 'function') initHardSkin(mapState.mobs[idx]); } catch (e) {}
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(mapState.mobs[idx]); } catch (e) {}
      if (mapState.mobs[idx]) { mapState.mobs[idx]._afkTrLayer = run.layer + 1; mapState.mobs[idx]._afkTrId = id; mapState.mobs[idx].noCharm = true; run.live.push(mapState.mobs[idx]); }   
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
  }
  var lastMap = null;
  var watchMap = function () { var cur = (typeof mapState !== 'undefined') ? mapState.current : null; if (cur !== lastMap) { if (cur === MAP || lastMap === MAP) resetRun(); lastMap = cur; } };

  
  var doneAt = -1;
  var countKill = function (m) {
    if (!m || !m._afkTrLayer || m._afkTrCounted || !run || run.done || mapState.current !== MAP) return;
    if (m._afkTrLayer !== run.layer + 1) return;   
    m._afkTrCounted = true; run.killed++;
    if (run.killed < run.need) return;
    if (run.layer + 1 < LAYERS.length) { var nx = run.layer + 1; sysMsg('<span class="text-emerald-300">' + LAYERS[run.layer].n.split('\u30fb')[0] + '\u8085\u6e05\u5b8c\u7562\uff0c\u4f60\u63a8\u958b\u901a\u5f80\u66f4\u6df1\u8655\u7684\u9580\u3002</span>'); startLayer(nx); return; }
    run = { done: true, layer: LAYERS.length - 1, queue: [], killed: 0, need: 0, live: [] };
    doneAt = Number(S().ticks) || 0;
    var backTo = clearDest();   
    sysMsg('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u8b00\u53db\u8005\u5168\u6578\u4f0f\u8a85\uff01\u4e9e\u4e01\u7684\u738b\u5ea7\u4fdd\u4f4f\u4e86\u3002</span>\u4f60\u5e36\u8457\u6230\u679c\u56de\u5230' + (backTo === CASTLE_TOWN ? '\u4e9e\u4e01\u57ce\u5821' : '\u4e9e\u4e01') + '\u3002');
    setTimeout(leaveCleared, 1500);
  };
  var leaveCleared = function () {
    try { if (run && run.done && mapState.current === MAP) { doneAt = -1; setMapSelectors(clearDest()); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {}
  };
  
  
  
  var audit = function () {
    if (!run || mapState.current !== MAP) return;
    var t = Number(S().ticks) || 0;
    if (run.done) { if (doneAt >= 0 && t - doneAt >= 50) leaveCleared(); return; }
    if (!run.live || !run.live.length) return;
    var ms = mapState.mobs || [];
    run.live = run.live.map(function (m) {   
      if (ms.indexOf(m) >= 0 || m.uid == null) return m;
      for (var i = 0; i < ms.length; i++) if (ms[i] && ms[i] !== m && ms[i].uid === m.uid) { if (!ms[i]._afkTrLayer) { ms[i]._afkTrLayer = m._afkTrLayer; ms[i]._afkTrId = m._afkTrId; } return ms[i]; }
      return m;
    }).filter(function (m) {
      if (m._afkTrCounted) return false;
      if (ms.indexOf(m) >= 0) return true;
      if (m._afkTrLayer !== run.layer + 1) return false;
      if (m._dead || !(m.curHp > 0)) { m._dead = true; countKill(m); }
      else if (m._afkTrId) { run.queue.unshift(m._afkTrId); m._afkTrCounted = true; try { console.warn('[AFK-traitor] ' + m.n + ' \u6c92\u5012\u4e0b\u5c31\u96e2\u958b\u4e86\u5834\u4e0a\uff0c\u91cd\u65b0\u6392\u5165\u9019\u4e00\u5c64'); } catch (e) {} }
      return false;
    });
  };
  W.__afkTraitorAudit = audit;

  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m.afkTraitor && !m._afkTrPaid && P()) {
          m._afkTrPaid = true;
          var CR = { dream: [20, 40], mad: [10, 20], sherine: [5, 10], normal: [2, 5] }[modeKey()] || [2, 5];   
          var c = CR[0] + Math.floor(Math.random() * (CR[1] - CR[0] + 1)); gainItem('sherine_crystal', c, true);
          var extra = '';
          if (modeKey() === 'dream' && DB.items.afk_asc_shard && Math.random() < 0.3) { var k = 1 + Math.floor(Math.random() * 3); gainItem('afk_asc_shard', k, true); extra = '\u3001\u6607\u83ef\u652f\u914d\u788e\u7247 × ' + k; }
          if (typeof logSys === 'function') logSys('<span class="text-fuchsia-300">' + m.n + ' \u5012\u4e0b\u4e86\uff0c\u7559\u4e0b\u5e2d\u7433\u7d50\u6676 × ' + c + extra + '\u3002</span>');
        }
      } catch (e) { console.warn('[AFK-traitor] drop', e); }
      try { if (m && m._dead) countKill(m); } catch (e) { console.warn('[AFK-traitor] layer', e); }
      return r;
    };
  }

  W.AFK_TRAITOR = { weak: WEAK, modeHp: MODE_HP, modeKey: modeKey, map: MAP, name: NAME, ownsAden: ownsAden, clearDest: clearDest, castleTown: CASTLE_TOWN, unlocked: unlocked, npc: NPC_ID, enter: enterDungeon, renderIra: renderIra, main: Object.keys(MAIN), followers: FOLLOW, pool: pool, layers: LAYERS, run: function () { return run; }, startLayer: startLayer };
  console.log('[AFK-traitor] \u5df2\u555f\u7528\uff1a\u4e9e\u4e01\u57ce\u526f\u672c\u300c\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u300d\uff08\u6301\u6709\u4e9e\u4e01\u57ce\uff0b\u7d71\u4e00\u4e03\u57ce\uff0c\u7d93\u7531\u4e9e\u4e01\u57ce\u7684\u4f0a\u83c8\u9032\u5165\uff09');
})();

}catch(e){try{console.error("[pack] afk-traitor.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'hiddenbonus', name: '\u96b1\u85cf\u898f\u5247', group: '\u96b1\u85cf\u898f\u5247',
    desc: '\u968a\u4f0d\u7684\u7d44\u6210\u3001\u8077\u696d\u8207\u6027\u5225\u3001\u5e36\u9032\u526f\u672c\u7684\u90e8\u968a\u2026\u2026\u90fd\u53ef\u80fd\u5de6\u53f3\u6230\u5c40\uff08\u5167\u5bb9\u4e0d\u516c\u958b\uff09\u3002' });
  if (T && !T.enabled('hiddenbonus')) return;
  var KNIGHT_LOAD = 0.05, KNIGHT_CD = 100;
  var TRAITOR_MAP = 'afk_traitor_whisper', TRIO = ['royal', 'knight', 'mage'], FOES = { '\u53cd\u738b\u80af\u6069': 1, '\u8cfd\u5c3c\u65af(\u9996\u9818)': 1 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var male = function (a) { var v = String(a && a.avatar || ''); return v === '\u738b\u5b50' || v.charAt(0) === '\u7537'; };
  var trio = function () {
    var p = P(); if (!p) return false;
    var party = [p].concat(GiranPartyView.combatAllies(p)).filter(Boolean);
    if (party.length !== 3 || !party.every(male)) return false;
    var cls = party.map(function (a) { return a.cls; }).sort();
    return cls.join(',') === TRIO.slice().sort().join(',');
  };
  
  var TRAITOR_FOE = /\u53cd\u738b|\u9b54\u5973|\u51a5\u7687|\u8cfd\u5c3c\u65af/;   
  var traitorFoe = function (m) { return !!(m && TRAITOR_FOE.test(String(m.n || ''))); };
  var trioK = function (m) { var R = W.__afkRaHid; return R ? R.trio() : null; };
  var inTraitor = function () { return typeof mapState !== 'undefined' && mapState && mapState.current === TRAITOR_MAP; };
  var isMember = function (a) { var p = P(); return !!(p && a && (a === p || GiranPartyView.combatAllies(p).indexOf(a) >= 0)); };
  var kingFoe = function (actor, target) {
    if (!actor || !target || !FOES[target.n] || !male(actor) || TRIO.indexOf(actor.cls) < 0) return false;
    var m = typeof mapState !== 'undefined' && mapState ? String(mapState.current || '') : '';
    return m.indexOf('pride') === 0 || !!(typeof state !== 'undefined' && state && state.prideClimb);
  };
  var hooked = false;   
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function' || C.damage.__afkHidden) return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      try {   
        var kd = opt && opt.kind;
        if (amount > 0 && actor && actor.cls === 'knight' && isMember(actor) && (kd === 'melee' || kd === 'ranged')) {
          var t = (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0;
          if (!W.__afkTestNoKnightLoad && t >= (Number(actor._afkLoadAt) || 0)) {
            var rk = W.__afkRaKnight ? W.__afkRaKnight(actor) : null;   
            var cap = Number(actor.d && actor.d.weightCapacity) || 0, add = Math.floor(cap * (rk ? rk.k : KNIGHT_LOAD));
            if (add > 0) { actor._afkLoadAt = t + (rk ? rk.cd : KNIGHT_CD); arguments[2] = amount + add; }
          }
        }
      } catch (e) {}
      var v = o.apply(this, arguments);
      try {
        if (v > 0 && isMember(actor)) {
          if ((inTraitor() || traitorFoe(target)) && trio()) { var tk3 = trioK(); v = Math.floor(v * (tk3 ? tk3.dealt : 1.5)); }
          if (kingFoe(actor, target)) v = Math.floor(v * (W.__afkRaHid ? W.__afkRaHid.king() : 1.1));
        }
        if (v > 0 && wrath(target) && !(isMember(actor) && W.__afkRaHid && W.__afkRaHid.wrathOff())) v = Math.floor(v * 0.5);   
      } catch (e) {}
      return v;
    };
    C.damage.__afkHidden = true;
  };
  hook(); W.addEventListener('load', hook);
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { if (!(mob && isMember(ent) && (inTraitor() || traitorFoe(mob)) && trio())) return 1; var tk3 = trioK(); return tk3 ? tk3.taken : 0.5; });
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return wrath(mob) ? 1.5 : 1; });   

  
  W.__afkGuardShaken = function (g) { return !!(g && g.city === 'aden_elite' && inTraitor() && !(W.__afkRaHid && W.__afkRaHid.shakenOff())); };
  
  var WRATH = { '\u53cd\u738b\u80af\u6069(\u8b00\u53db)': 1, '\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)': 1 }, WRATH_T = 50;
  var tk = function () { return (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0; };
  function wrath(m) { return !!(m && m._afkWrathUntil && tk() <= m._afkWrathUntil); }
  var shakeLog = false;
  var step = function () {
    if (!inTraitor()) { shakeLog = false; return; }
    var p = P(); if (!p) return;
    if (!shakeLog && (p.guardsV2 || []).some(function (g) { return g && g.city === 'aden_elite'; })) {
      shakeLog = true;
      try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#94a3b8">\u3010\u64bc\u52d5\u3011</span>\u4e9e\u4e01\u7981\u885b\u8ecd\u671b\u8457\u8b00\u53db\u8005\u7684\u65d7\u5e5f\uff0c\u9072\u9072\u6c92\u6709\u8209\u8d77\u6b66\u5668\u2026\u2026', 'magic'); } catch (e) {}
    }
    (mapState.mobs || []).forEach(function (m) {
      if (!m || m._dead || !WRATH[m.n] || m._afkWrathDone || !(m.curHp > 0) || m.curHp > (m.hp || 0) * 0.5) return;
      m._afkWrathDone = true; m._afkWrathUntil = tk() + WRATH_T;
      try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#f97316">\u3010\u4e0d\u52d5\u6012\u5a01\u3011</span>' + m.n + ' \u7684\u6012\u6c23\u5316\u6210\u4e86\u93a7\u7532\u2014\u20145 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +50%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff01', 'enemy'); } catch (e) {}
    });
  };
  
  var TRIG = { n: 16, perCls: 2, k: 0.30, bossK: 0.10 }, CLS8 = ['royal', 'knight', 'elf', 'mage', 'dark', 'dragon', 'illusion', 'warrior'];
  var DG_PLUGIN = { afk_traitor_whisper: 1, afk_hardin_time: 1, afk_giltas_altar: 1, afk_flame_depth: 1, afk_halpas_nest: 1, afk_final_sea: 1 };
  var trigT = -1, trigOk = false;
  var artOf = function (a) { var A = W.__afkArts && W.__afkArts.ARTS, id = a && a.rebirth > 0 && a.rebirthArt; return (id && A && A[id] && A[id].cls === a.cls) ? id : null; };
  var trigger = function () {
    var t = tk(); if (t === trigT) return trigOk;
    trigT = t; trigOk = false;
    var p = P(); if (!p) return false;
    var party = [p].concat(GiranPartyView.combatAllies(p)).filter(Boolean);
    if (party.length !== TRIG.n) return false;
    var cnt = {}, arts = {};
    for (var i = 0; i < party.length; i++) {
      var a = party[i], c = a.cls, art = artOf(a);
      if (CLS8.indexOf(c) < 0 || !art || arts[art]) return false;
      cnt[c] = (cnt[c] || 0) + 1; arts[art] = 1;
    }
    trigOk = CLS8.every(function (c) { return cnt[c] === TRIG.perCls; });
    return trigOk;
  };
  var dreamWorld = function () { var p = P(); return !!(p && !p.classicMode && p.sherineDream && p.sherineMad); };
  var normalArea = function () {
    var key = (typeof mapState !== 'undefined' && mapState && mapState.current) || '';
    if (!key || /^town_/.test(key)) return false;
    if (dreamWorld()) return true;
    try { if (W.__afkDimRiftOn && W.__afkDimRiftOn()) return true; } catch (e) {}   
    if (DG_PLUGIN[key]) return false;
    try { var C = W.AFK_CARD_COMBAT; if (C && C.inDungeon && C.inDungeon()) return false; } catch (e) {}
    try { if (state.riftRun || state.dreamStar || state.prideClimb) return false; } catch (e) {}
    return true;
  };
  var trigK = function (foe, taken) { if (T && !T.enabled('hiddenbonus')) return 0; if (!(trigger() && normalArea())) return 0; var rt = W.__afkRaHid && W.__afkRaHid.trig(); if (foe && foe.boss) return rt ? rt.boss : TRIG.bossK; return rt ? (taken ? rt.taken : rt.dealt) : TRIG.k; };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { var k = isMember(ent) ? trigK(mob, 1) : 0; return k ? 1 - k : 1; });
  var hookTrig = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.damage.__afkTrig) return;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && isMember(actor) && !(opt && opt.kind === 'dot')) { var k = trigK(target); if (k) v = Math.floor(v * (1 + k)); } } catch (e) {}
      return v;
    };
    C.damage.__afkTrig = true;
  };
  hookTrig();
  var trigLog = null;
  var trigStep = function () {
    var key = (typeof mapState !== 'undefined' && mapState && mapState.current) || '', on2 = trigger() && normalArea();
    if (on2 && trigLog !== key) {
      trigLog = key;
      try { if (typeof logCombat === 'function' && !state.ff) logCombat('<span class="font-bold" style="color:#e879f9">\u3010\u89f8\u767c\u8005\u3011</span>\u5341\u516d\u9580\u6280\u85dd\u5728\u968a\u4f0d\u88e1\u5171\u9cf4\uff0c\u5149\u74b0\u5c55\u958b\u3002', 'magic'); } catch (e) {}
    } else if (!on2) trigLog = null;
  };

  
  var mightyWarrior = function () { var p = P(); return !!(p && p.cls === 'warrior' && p.rebirth > 0 && !p.classicMode); };
  
  var rebornOneHand = function () { var p = P(); return !!(p && p.rebirth > 0 && !p.classicMode && (!T || T.enabled('hiddenbonus'))); };
  if (typeof W.effTwoHanded === 'function') {
    var oTwo = W.effTwoHanded;
    W.effTwoHanded = function (d, id) { if (rebornOneHand() && d && d.type === 'wpn' && !d.isArrow) return false; return oTwo.apply(this, arguments); };
    try { effTwoHanded = W.effTwoHanded; } catch (e) {}
  }
  if (typeof W.warriorEquipOk === 'function') {
    var oWar = W.warriorEquipOk;
    W.warriorEquipOk = function (d, id) {
      if (oWar.apply(this, arguments)) return true;
      return !!(mightyWarrior() && d && d.type === 'arm' && d.slot === 'shield' && !d.reqAvatar);
    };
    try { warriorEquipOk = W.warriorEquipOk; } catch (e) {}
  }

  
  var isDagger = function (id) { try { return !!id && getWeaponTags(id).indexOf('\u5315\u9996') >= 0; } catch (e) { return false; } };
  var darkDual = function (a) { return !!(a && a.cls === 'dark' && a.rebirth > 0 && !a.classicMode && (!T || T.enabled('hiddenbonus'))); };
  var wrapG = function (name, mk) { if (typeof W[name] !== 'function') return; var o = W[name]; W[name] = mk(o); try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  wrapG('warriorDualWieldWpnOk', function (o) { return function (id) { var p = P(); if (p && p.cls === 'dark') return darkDual(p) && isDagger(id) && !(DB.items[id] && DB.items[id].relicMandatoryTwoHand); return o.apply(this, arguments); }; });
  wrapG('dualWieldOffhandOk', function (o) { return function () { var p = P(); if (p && p.cls === 'dark') return !!(darkDual(p) && p.eq && p.eq.wpn && isDagger(p.eq.wpn.id)); return o.apply(this, arguments); }; });
  wrapG('allyWarriorDualWieldWpnOk', function (o) { return function (a, id) { if (a && a.cls === 'dark') return darkDual(a) && isDagger(id) && !(DB.items[id] && DB.items[id].relicMandatoryTwoHand); return o.apply(this, arguments); }; });
  wrapG('allyDualWieldOffhandOk', function (o) { return function (a) { if (a && a.cls === 'dark') return !!(darkDual(a) && a.eq && a.eq.wpn && isDagger(a.eq.wpn.id)); return o.apply(this, arguments); }; });
  
  ['dualWieldOffhandAttack', 'allyDualWieldOffhandAttack'].forEach(function (fn, i) {
    wrapG(fn, function (o) { return function () {
      var a = i ? arguments[0] : P(); if (!(a && a.cls === 'dark') || typeof W.logCombat !== 'function') return o.apply(this, arguments);
      var oL = W.logCombat, sw = function (msg) { if (typeof msg === 'string') arguments[0] = msg.replace(/\u8fc5\u731b\u96d9\u65a7/g, '\u6697\u5f71\u96d9\u5203'); return oL.apply(this, arguments); };
      W.logCombat = sw; try { (0, eval)('logCombat = window.logCombat'); } catch (e) {}
      try { return o.apply(this, arguments); } finally { if (W.logCombat === sw) { W.logCombat = oL; try { (0, eval)('logCombat = window.logCombat'); } catch (e) {} } }
    }; });
  });

  
  var hOn = function (a) { var p = P(); return !!(a && !a.classicMode && !(p && p.classicMode) && (!T || T.enabled('hiddenbonus'))); };
  var EV = function (x) { try { return (0, eval)(x); } catch (e) { return undefined; } };
  var SPLASH = 0.9, AOE_CD_HIDDEN = 30;   
  var isAoeSk = function (sk) { var b = W.__afkBalance1101; return b && b.isAoe ? b.isAoe(sk) : !!(sk && sk.type === 'atk' && sk.dmgType === 'magic' && sk.target === 'all'); };
  var freeCast = function (a, ally) {
    if (ally) return !!(a._echoing || EV('typeof _allyRoyalFreeCast !== "undefined" && _allyRoyalFreeCast'));
    return !!(EV('typeof _echoFree !== "undefined" && _echoFree') || EV('typeof _royalFreeCast !== "undefined" && _royalFreeCast'));
  };
  var runeCrit = function (a) { var R = W.__afkRuneFx; try { return !!(R && R.N(a, '\u96f7') > 0 && R.N(a, '\u88c2') > 0); } catch (e) { return false; } };
  var ILLU_UP = 1.3, illuSet = null;   
  var illuSk = function (sk) { if (!illuSet) { illuSet = new Set(); Object.keys(DB.skills).forEach(function (k) { var x = DB.skills[k]; if (/^sk_illu_/.test(k) && x && x.type === 'atk' && (x.dmgDice || x.multiDmg)) illuSet.add(x); }); } return illuSet.has(sk); };
  W.__afkSpellRoll = function (a, t, sk, targets, ally) {
    if (!hOn(a) || !t || !sk) return null;
    var r = { mult: 1, noCrit: false };
    if (isAoeSk(sk) && targets && targets.length > 1) {
      var main = null; try { main = getTarget(); } catch (e) {}
      if (!main || targets.indexOf(main) < 0) main = targets[0];
      if (t !== main) r.mult = W.__afkRaHid ? W.__afkRaHid.splash() : SPLASH;
    }
    
    
    if (sk && (sk._afkSuId === 'sk_meteor' || sk.n === '\u6d41\u661f\u96e8')) {
      var nowM = Date.now(); if (!t._afkMeteorAt || nowM - t._afkMeteorAt > 15000) t._afkMeteorN = 0;
      t._afkMeteorAt = nowM; t._afkMeteorN = (t._afkMeteorN || 0) + 1;
      if (t._afkMeteorN >= 4) { r.mult *= W.__afkRaHid ? W.__afkRaHid.meteor() : 1.5; r.chain = true; t._afkMeteorN = 0; }
    }
    
    if (runeCrit(a)) { r.critAdd = 100; t._afkFireMarkUntil = Date.now() + 5000; }
    if (sk && sk.ele === 'fire' && (t._afkFireMarkUntil || 0) > Date.now()) r.mult *= 1.5;
    if (illuSk(sk)) { r.mult *= ILLU_UP + (W.__afkRaHid ? W.__afkRaHid.illu() : 0); var ix = typeof pfOf === 'function' ? pfOf(a) : null; if (ix && ix.illu) r.mult *= ix.illu; }   
    
    
    if (a.cls === 'mage' && (a.rebirth || 0) > 0) {
      var pk = ally ? ('a:' + (a._allyName || a.name || '?')) : 'P', pm = t._afkPain || (t._afkPain = {}), pn = pm[pk] = (pm[pk] || 0) + 1;
      var pMax = painMax(), pain = Math.min(pMax, 1 + painStep() * (pn - 1)); r.mult *= pain; r.pain = pain;
      if (pain >= pMax && !t._afkMagicRift) { t._afkMagicRift = riftN(); t.mr = Math.max(0, (Number(t.mr) || 0) - t._afkMagicRift); try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#c084fc">\u3010\u9b54\u88c2\u3011</span>' + (t.n || '') + ' \u7684\u9b54\u529b\u8b77\u58c1\u88c2\u958b\u4e86\u3002', 'magic'); } catch (e) {} }
    }
    if (t._afkMagicRift && sk && ELE4[sk.ele]) r.mult *= 1 + (t._afkMagicRift > 1 ? t._afkMagicRift : RIFT_ELE) / 1000;
    return r;
  };
  var PAIN_STEP = 0.1, PAIN_MAX = 2, RIFT_MR = 100, RIFT_ELE = 100,
    painStep = function () { return W.__afkRaHid ? W.__afkRaHid.painStep() : PAIN_STEP; }, painMax = function () { return W.__afkRaHid ? W.__afkRaHid.painMax() : PAIN_MAX; },
    riftN = function () { return W.__afkRaHid ? W.__afkRaHid.rift() : RIFT_MR; }, ELE4 = { fire: 1, water: 1, wind: 1, earth: 1 };
  
  W.__afkHiddenAoeCd = function (sk, a) { return (hOn(a || P()) && isAoeSk(sk)) ? AOE_CD_HIDDEN : 0; };

  
  
  var RESO_CHAIN = 5, resoN = function () { return W.__afkRaHid ? W.__afkRaHid.reso() : RESO_CHAIN; };
  var resoMage = function (a, isAlly) { if (!a || a.cls !== 'mage' || a.classicMode || !hOn(a)) return false; var w = a.eq && a.eq.wpn; if (!w || typeof isResonanceWeapon !== 'function' || !isResonanceWeapon(w.id)) return false; return typeof _afkM === 'function' ? !!_afkM(a, 'm_strike') : a.mastery === 'm_strike'; };   
  var pickT = function (t) { if (t && t.curHp > 0 && !t._dead) return t; var al = ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (m) { return m && m.curHp > 0 && !m._dead; }); return al.length ? al[Math.floor(Math.random() * al.length)] : null; };
  wrapG('wandLightArrowProc', function (o) { return function (target) {
    var p = P(); if (!resoMage(p)) return o.apply(this, arguments);
    var d = p.d || {};
    for (var round = 0; round <= resoN(); round++) {
      var fired = false, t;
      if (Math.random() < (d.int || 0) / 60 && (t = pickT(target))) { procLightArrow(t); fired = true; }
      if (Math.random() < (d.str || 0) / 60 && (t = pickT(target))) { procMagicStrike(t); fired = true; }
      if (!fired || p.dead) break;
    }
  }; });
  var strikeMark = 0;
  wrapG('_allyMagicStrikeHit', function (o) { return function () { strikeMark++; return o.apply(this, arguments); }; });
  wrapG('allyWeaponProcs', function (o) { return function (ally, target) {
    if (!resoMage(ally, true)) return o.apply(this, arguments);
    var m0 = strikeMark, r = o.apply(this, arguments), d = ally.d || {}, t, wi = ally.eq.wpn, w = DB.items[wi.id];
    try {
      var fired = strikeMark > m0;   
      if (Math.random() < (d.int || 0) / 60 && (t = pickT(target))) { allyProcLightArrow(ally, t); fired = true; }   
      for (var round = 1; fired && round <= resoN(); round++) {
        fired = false;
        if (Math.random() < (d.int || 0) / 60 && (t = pickT(target))) { allyProcLightArrow(ally, t); fired = true; }
        if (Math.random() < (d.str || 0) / 60 && (t = pickT(target))) { _allyMagicStrikeHit(ally, t, wi, w); fired = true; }
      }
    } catch (e) {}
    return r;
  }; });

  
  var ATHENA = 'ttmi_5413', ATH_DEALT = 1.15, ATH_TAKEN = 0.7, athTaken = function () { return W.__afkRaHid ? W.__afkRaHid.athTaken() : ATH_TAKEN; };
  var athDealt = function () { return W.__afkRaHid ? W.__afkRaHid.athena() : ATH_DEALT; };
  var carryAthena = function () {
    var p = P(); if (!p) return false;
    if ((p.inv || []).some(function (i) { return i && i.id === ATHENA; })) return true;
    var eq = p.eq || {}; for (var k in eq) { var e = eq[k]; if (e && e.id === ATHENA) return true; }
    return false;
  };
  
  var athNoCol = function () { try { if (typeof EQUIP_CAT_ITEMS !== 'undefined') Object.keys(EQUIP_CAT_ITEMS).forEach(function (k) { var L = EQUIP_CAT_ITEMS[k]; if (Array.isArray(L)) for (var i = L.length - 1; i >= 0; i--) if (L[i] === ATHENA) L.splice(i, 1); }); } catch (e) {} };
  athNoCol(); W.addEventListener('load', function () { setTimeout(athNoCol, 300); });
  var noviceFight = function () { var s = (typeof state !== 'undefined' && state) || {}; return !!(s._afkFinal && s._afkFinalNovice && (s._afkFinalMode || 'first') === 'first'); };
  
  var sunWb = function () { var p = P(), r = p && p.afkWb && p.afkWb.run; return !!(r && !r.done && Number(r.wd) === 0 && ((typeof mapState !== 'undefined' && mapState.mobs) || []).some(function (m) { return m && m.afkWorldBoss && !m._dead; })); };
  var wbMob = function (m) { return !!(m && (m.afkWorldBoss || m.afkWbMinion) && sunWb()); };
  var athOn = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('hiddenbonus')) && (noviceFight() || sunWb()) && carryAthena()); };
  var goddess = function (m) { return !!(m && (m._afkFinal || (m.afkWorldBoss && sunWb()))); };
  var godSide = function (m) { return !!(m && (m._afkFinal || m._afkApostle || wbMob(m))); };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return (godSide(mob) && isMember(ent) && athOn()) ? athTaken() : 1; });
  
  var prevIn = W.__afkIncomingMod;
  W.__afkIncomingMod = function (t, dmg) {
    var v = typeof prevIn === 'function' ? prevIn.apply(this, arguments) : dmg;
    try { if (isMember(t) && athOn()) v = v * athTaken(); } catch (e) {}
    return v;
  };
  var athHooked = { card: false, comp: false, rt: false };
  var athHook = function () {
    var C = W.AFK_CARD_COMBAT;
    if (!athHooked.card && C && typeof C.damage === 'function' && !C.damage.__afkAthena) {
      athHooked.card = true; var oD = C.damage;
      C.damage = function (actor, target) { var v = oD.apply(this, arguments); try { if (v > 0 && goddess(target) && athOn()) v = Math.floor(v * athDealt()); } catch (e) {} return v; };
      C.damage.__afkAthena = true;
    }
    var R = W.AFK_RELIC_RUNTIME;
    if (!athHooked.rt && R && typeof R.companionDamage === 'function' && !R.companionDamage.__afkAthena) {
      athHooked.rt = true; var oCD = R.companionDamage;
      R.companionDamage = function (owner, ent, target) { var v = oCD.apply(this, arguments); try { if (v > 0 && goddess(target) && athOn()) v = Math.floor(v * athDealt()); } catch (e) {} return v; };
      R.companionDamage.__afkAthena = true;
    }
    var M = W.AFK_RELIC_COMPANIONS;   
    if (!athHooked.comp && M && typeof M.incoming === 'function' && !M.incoming.__afkAthena) {
      athHooked.comp = true; var oIn = M.incoming;
      M.incoming = function (e, amount, enemy) { var v = oIn.apply(this, arguments); try { if (v > 0 && godSide(enemy) && athOn()) v = Math.max(1, Math.floor(v * athTaken())); } catch (x) {} return v; };
      M.incoming.__afkAthena = true;
    }
  };
  athHook(); W.addEventListener('load', athHook);
  
  ['enemyAttackGuard', 'applyMobMagicToGuard'].forEach(function (fn) {
    wrapG(fn, function (o) { return function (mob) {
      var g = arguments[arguments.length - 1];
      if (!godSide(mob) || !g || !athOn()) return o.apply(this, arguments);
      var before = Number(g.hp) || 0, r = o.apply(this, arguments);
      try { var lost = before - (Number(g.hp) || 0); if (lost > 0 && !g._downed && g.hp > 0) g.hp += Math.floor(lost * (1 - athTaken())); } catch (e) {}
      return r;
    }; });
  });

  
  var rapidDepth = 0;
  W.__afkRapidPhantom = function () { return rapidDepth > 0 && (!T || T.enabled('hiddenbonus')) ? (W.__afkRaHid ? W.__afkRaHid.phantom() : 0.5) : 1; };
  ['rapidfireProc', 'allyRapidfire'].forEach(function (fn) { wrapG(fn, function (o) { return function () { rapidDepth++; try { return o.apply(this, arguments); } finally { rapidDepth--; } }; }); });

  
  var EIN_CD = 50, einAt = -1e9;
  var einOn = function (p) { return !!(p && p.rebirth > 0 && ((p.rebirthArt === 'e_einhasad' && p.cls === 'elf') || (p.rebirthArt === 'm_shilen' && p.cls === 'mage')) && !p.classicMode && (!T || T.enabled('hiddenbonus'))); };   
  var einFollow = function () {
    var p = P(); if (!einOn(p) || tk() - einAt < (W.__afkRaHid ? W.__afkRaHid.einCd() : EIN_CD)) return 0;
    var n = 0;
    try { if (typeof petsOutList === 'function') petsOutList().forEach(function (pt) { if (!pt || pt._downed) return; var d = petDerive(pt), t = _petPickTarget(pt); if (d && t) { petAttackOnce(pt, d, t); n++; } }); } catch (e) {}
    try { if (typeof summonV2List === 'function') summonV2List().forEach(function (s) { if (!s || s._downed || !(s.hp > 0)) return; var t = typeof _petPickTarget === 'function' ? _petPickTarget(s) : getTarget(); if (!t) return; if (s.skId === 'sk_elf_summon' || s.skId === 'sk_elf_summon2') spiritAttackOnce(s, t); else summonV2AttackOnce(s, _sumDeriveAny(s), t); n++; }); } catch (e) {}
    if (n) einAt = tk();
    return n;
  };
  wrapG('playerAttack', function (o) { return function () { var r = o.apply(this, arguments); try { einFollow(); } catch (e) {} return r; }; });

  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { step(); } catch (e) {} try { trigStep(); } catch (e) {} } return r; };
  }

  
  
  var PF = {
    knight:   { forms: ['\u6b7b\u4ea1\u9a0e\u58eb', '\u70c8\u7130\u7684\u6b7b\u4ea1\u9a0e\u58eb', '\u9a0e\u58eb\u8303\u5fb7', '\u9280\u5149\u9a0e\u58eb', '\u9ec3\u91d1\u9a0e\u58eb', '\u767d\u91d1\u9a0e\u58eb'], cloth: ['\u91d1\u725b\u5ea7\u8056\u8863', '\u5de8\u87f9\u5ea7\u8056\u8863'], f: { taken: 0.90, atk: 1.10 }, c: { taken: 0.85, atk: 1.15 } },
    royal:    { forms: ['\u53cd\u738b\u80af\u6069'], cloth: ['\u7345\u5b50\u5ea7\u8056\u8863'], f: { merc: 1.10, foe: 1.10 }, c: { merc: 1.15, foe: 1.15 } },
    elf:      { forms: ['\u590f\u7d0d', '\u771f\u590f\u7d0d', '\u9280\u5149\u5de1\u5b88', '\u9ec3\u91d1\u5de1\u5b88', '\u767d\u91d1\u5de1\u5b88'], cloth: ['\u5c04\u624b\u5ea7\u8056\u8863'], f: { bow: 1.15 }, c: { bow: 1.25 } },
    mage:     { forms: ['\u9ed1\u9577\u8005', '\u5df4\u98a8\u7279', '\u9280\u5149\u6cd5\u5e2b', '\u9ec3\u91d1\u6cd5\u5e2b', '\u767d\u91d1\u6cd5\u5e2b'], cloth: ['\u6c34\u74f6\u5ea7\u8056\u8863', '\u8655\u5973\u5ea7\u8056\u8863'], f: { spell: 1.10, mp: 0.80 }, c: { spell: 1.15, mp: 0.70 } },
    dark:     { forms: ['\u9ed1\u6697\u7cbe\u9748', '\u9ed1\u6697\u5996\u7cbe\u523a\u5ba2', '\u9ed1\u6697\u5de1\u5b88'], cloth: ['\u5929\u880d\u5ea7\u8056\u8863'], f: { crit: 1.30 }, c: { crit: 1.50 } },
    warrior:  { forms: ['\u5de8\u4eba', '\u7368\u773c\u5de8\u4eba', '\u91cd\u88dd\u6b50\u59c6'], cloth: ['\u6469\u7faf\u5ea7\u8056\u8863'], f: { two: 1.15, hp: 1.10 }, c: { two: 1.25, hp: 1.15 } },
    dragon:   { forms: ['\u708e\u9b54', '\u683c\u5229\u82ac'], cloth: ['\u767d\u7f8a\u5ea7\u8056\u8863'], f: { dragon: 1.15 }, c: { dragon: 1.25 } },
    illusion: { forms: ['\u8cfd\u5c3c\u65af', '\u827e\u8389\u7d72', '\u8389\u7d72\u5b89'], cloth: ['\u96d9\u5b50\u5ea7\u8056\u8863', '\u96d9\u9b5a\u5ea7\u8056\u8863'], f: { illu: 1.15, taken: 0.95 }, c: { illu: 1.25, taken: 0.90 } }
  };
  var LIBRA = { name: '\u5929\u79e4\u5ea7\u8056\u8863', dealt: 1.05, taken: 0.95 };
  var polyName = function (a) { try { var f = a && (a._setPoly || ((a.buffs && a.buffs.poly > 0) ? a.poly : null)); return f && f.n ? String(f.n) : ''; } catch (e) { return ''; } };
  var pfOf = function (a) {
    if (!a || !a.cls || a.classicMode || !hOn(a)) return null;
    var n = polyName(a); if (!n) return null;
    if (n === LIBRA.name) return { libra: 1 };
    var row = PF[a.cls]; if (!row) return null;
    if (row.cloth.indexOf(n) >= 0) return row.c;
    for (var i = 0; i < row.forms.length; i++) { var fm = row.forms[i]; if (n === fm || (fm === '\u590f\u7d0d' && n.indexOf('\u590f\u7d0d') >= 0)) return row.f; }
    return null;
  };
  var party = function () { var p = P(); return p ? [p].concat(GiranPartyView.combatAllies(p)).filter(Boolean) : []; };
  var libraParty = function () { return party().some(function (a) { var x = pfOf(a); return x && x.libra; }); };
  var twoHandMain = function (a) { try { var e = a && a.eq && a.eq.wpn, d = e && DB.items[e.id]; return !!(d && typeof isTwoHandedWpn === 'function' && isTwoHandedWpn(d)); } catch (e2) { return false; } };
  var offDepth = 0;
  ['dualWieldOffhandAttack', 'allyDualWieldOffhandAttack'].forEach(function (fn) { wrapG(fn, function (o) { return function () { offDepth++; try { return o.apply(this, arguments); } finally { offDepth--; } }; }); });
  var pfHooked = false;
  var hookPf = function () {
    var C = W.AFK_CARD_COMBAT; if (pfHooked || !C || typeof C.damage !== 'function' || C.damage.__afkPf) return; pfHooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try {
        if (!(v > 0) || !isMember(actor) || (opt && opt.kind === 'dot')) return v;
        var m = 1, x = pfOf(actor), pk = opt && opt.packet, kd = opt && opt.kind, p = P(), RH = W.__afkRaHid;
        if (x) {
          if (pk && x.atk) m *= x.atk;
          if (pk && x.bow && kd === 'ranged') m *= x.bow;
          if (pk && x.two && twoHandMain(actor)) m *= x.two;
          if (pk && x.crit && pk.crit) m *= x.crit;
          if (x.spell && (kd === 'magic' || kd === 'mag')) m *= x.spell;
          if (x.dragon && actor.cls === 'dragon' && (kd === 'magic' || kd === 'mag')) m *= x.dragon;
        }
        var px = actor !== p ? pfOf(p) : null; if (px && px.merc) m *= px.merc;   
        if (traitorFoe(target)) { var rx = p && p.cls === 'royal' ? pfOf(p) : null; if (rx && rx.foe) m *= rx.foe; }
        if (libraParty()) m *= LIBRA.dealt;
        if (RH) {
          if (offDepth > 0 && actor.cls === 'dark') m *= RH.offhand();
          if (pk && actor.rebirth > 0 && twoHandMain(actor)) m *= RH.oneHand();
        }
        if (m !== 1) v = Math.floor(v * m);
      } catch (e) {}
      return v;
    };
    C.damage.__afkPf = true;
  };
  hookPf(); W.addEventListener('load', hookPf);
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    if (!mob || !isMember(ent)) return 1;
    var k = 1, x = pfOf(ent); if (x && x.taken) k *= x.taken;
    if (libraParty()) k *= LIBRA.taken;
    return k;
  });
  
  var pfApi = function () {
    var Rt = W.AFK_RELIC_RUNTIME, api = Rt && Rt.api; if (!api || typeof api.damage !== 'function' || api.__afkPf) return;
    var o = api.damage;
    api.damage = function (target, amount, opt) {
      try { var a = opt && opt.actor; if (a && amount > 0 && opt.origin === 'class' && isMember(a)) { var x = pfOf(a); if (x && x.dragon) { var s = W.LineageClassCore && W.LineageClassCore.skills && W.LineageClassCore.skills.get(String(opt.source || '')); if (s && s.type === '\u9f8d\u9b54\u6cd5') arguments[1] = amount * x.dragon; } } } catch (e) {}
      return o.apply(this, arguments);
    };
    api.__afkPf = true;
  };
  pfApi(); W.addEventListener('load', pfApi);
  
  if (typeof W.recomputeStats === 'function') {
    var oRe2 = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe2.apply(this, arguments);
      try {
        var p = P(), x = pfOf(p);
        if (p && x && x.hp) { p.mhp = Math.floor(p.mhp * x.hp); if (p.hp > p.mhp) p.hp = p.mhp; }
        if (p && p.d && typeof p.d.getMpCost === 'function' && !p.d.getMpCost.__afkPf) { var og = p.d.getMpCost; var g = function () { var v = og.apply(this, arguments); try { var y = pfOf(P()); if (y && y.mp) v = Math.max(0, Math.floor(v * y.mp)); } catch (e3) {} return v; }; g.__afkPf = true; p.d.getMpCost = g; }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  W.__afkHidden = { pfOf: pfOf, PF: PF, mightyWarrior: mightyWarrior, rebornOneHand: rebornOneHand, dreamWorld: dreamWorld, trigger: trigger, normalArea: normalArea, trigK: trigK, TRIG: TRIG, trio: trio, male: male, kingFoe: kingFoe, darkDual: darkDual, carryAthena: carryAthena, illuSk: illuSk, ILLU_UP: ILLU_UP, einFollow: einFollow, EIN_CD: EIN_CD, athOn: athOn, ATHENA: ATHENA, ATH_DEALT: ATH_DEALT, ATH_TAKEN: ATH_TAKEN, SPLASH: SPLASH, AOE_CD_HIDDEN: AOE_CD_HIDDEN, runeCrit: runeCrit, KNIGHT_LOAD: KNIGHT_LOAD, KNIGHT_CD: KNIGHT_CD, wrath: wrath, step: step, WRATH: WRATH };
})();

}catch(e){try{console.error("[pack] afk-hidden.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dropcap', name: '\u6389\u843d\u7a2e\u985e\u4e0b\u4fee 30%', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6bcf\u6b21\u64ca\u6bba\u5f9e\u602a\u7269\u6389\u843d\u8868\u64f2\u4e2d\u7684\u7269\u54c1\u7a2e\u985e\u4e0b\u4fee 30%\uff08\u64f2\u4e2d 10 \u7a2e\u53ea\u7d66 7 \u7a2e\u30013 \u7a2e\u7d66 2 \u7a2e\uff09\uff0c\u5e2d\u7433\u5922\u57df\u93e1\u4e0b\u4fee 40%\uff1b\u6389\u843d\u8868\u4e0a\u672c\u4f86\u5c31 100% \u7684\u5fc5\u6389\u7269\u54c1\u4e0d\u7b97' });
  if (T && !T.enabled('dropcap')) return;
  var RATE = 0.7, DREAM_RATE = 0.6;
  var dream = function () { try { if (W.__afkDreamHell && W.__afkDreamHell.on) return !!W.__afkDreamHell.on(); return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  W.__afkDropCap = function (bag, mob) {
    var must = [], rest = [];
    var dr = dream();
    bag.forEach(function (x) { var d = DB.items[x[0]]; ((x.length > 2 ? x[2] : x[1] * 100) >= 100 || (dr && d && d.relic) ? must : rest).push(x[0]); });   
    for (var i = rest.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = rest[i]; rest[i] = rest[j]; rest[j] = t; }
    var keep = rest.length ? Math.max(1, Math.round(rest.length * (dream() ? DREAM_RATE : RATE))) : 0;
    must.concat(rest.slice(0, keep)).forEach(function (id) { gainItem(id, 1); });
  };
  W.__afkDropCapInfo = { rate: RATE, dreamRate: DREAM_RATE };
})();

}catch(e){try{console.error("[pack] afk-dropcap.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'giltas', name: '\u7570\u754c\u796d\u58c7\uff08\u5409\u723e\u5854\u65af\u526f\u672c\uff09', desc: '\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\uff1a\u9577\u8001\u6703\u8b70\u5ef3\u7684\u6b21\u5143\u88c2\u9699\uff0c\u7528\u6b21\u5143\u6642\u7a7a\u9470\u5319\u9032\u5165\u7570\u754c\u796d\u58c7\u6311\u6230\u5409\u723e\u5854\u65af', group: '\u904a\u6232\u73a9\u6cd5' });
  if (__T && !__T.enabled('giltas')) { console.log('[AFK] \u5916\u639b\u958b\u95dc\u300c\u7570\u754c\u796d\u58c7\u300d\u5df2\u95dc\u9589'); return; }
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.items || !DB.maps) return;
  var MAP = 'afk_giltas_altar', NAME = '\u7570\u754c\u796d\u58c7', TOWN = 'town_elder_council', NPC_ID = 'npc_afk_gt_rift';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var sys = function (h) { try { if (typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var clog = function (h, c) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, c || 'enemy'); } catch (e) {} };
  var dreamOn = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad); };
  var dayKey = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var cntOf = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + (i && i.id === id && !i.lock ? Math.max(1, Number(i.cnt) || 1) : 0); }, 0) : 0; };
  var take = function (id, n) {
    var p = P(); if (!p || cntOf(id) < n) return false;
    for (var i = p.inv.length - 1; i >= 0 && n > 0; i--) { var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue; var c = Math.max(1, Number(it.cnt) || 1), q = Math.min(c, n); n -= q; if (c - q > 0) it.cnt = c - q; else p.inv.splice(i, 1); }
    try { if (typeof resetCatchupGainItemIndex === 'function') resetCatchupGainItemIndex(); } catch (e) {}
    return true;
  };

  
  var ITEMS = {
    afk_gt_frag_up: { n: '\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0a)', c: 'text-cyan-300', img: 'assets/icons/items/\u6642\u7a7a\u88c2\u75d5\u788e\u7247.png', d: '\u5f9e\u4e0a\u534a\u8eab\u7684\u5409\u723e\u5854\u65af\u8eab\u4e0a\u525d\u843d\u7684\u9470\u5319\u4e0a\u534a\u622a\u3002\u548c\u788e\u7247(\u4e0b)\u4e00\u8d77\u5e36\u5230\u9577\u8001\u6703\u8b70\u5ef3\u7684\u300c\u6b21\u5143\u88c2\u9699\u300d\uff0c\u5c31\u80fd\u7d44\u6210\u6b21\u5143\u6642\u7a7a\u9470\u5319\u3002' },
    afk_gt_frag_down: { n: '\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0b)', c: 'text-cyan-300', img: 'assets/icons/items/\u6642\u7a7a\u88c2\u75d5\u788e\u7247.png', d: '\u51a5\u7687\u4e39\u7279\u65af\u5728\u8b00\u53db\u7684\u5bc6\u5ba4\u88e1\u85cf\u8457\u7684\u9470\u5319\u4e0b\u534a\u622a\u3002\u548c\u788e\u7247(\u4e0a)\u4e00\u8d77\u5e36\u5230\u9577\u8001\u6703\u8b70\u5ef3\u7684\u300c\u6b21\u5143\u88c2\u9699\u300d\uff0c\u5c31\u80fd\u7d44\u6210\u6b21\u5143\u6642\u7a7a\u9470\u5319\u3002' },
    afk_gt_key: { n: '\u6b21\u5143\u6642\u7a7a\u9470\u5319', c: 'text-fuchsia-300', img: 'assets/icons/items/\u53e4\u4ee3\u9470\u5319.png', d: '\u5169\u622a\u788e\u7247\u5408\u800c\u70ba\u4e00\u7684\u9470\u5319\uff0c\u80fd\u6253\u958b\u901a\u5f80\u7570\u754c\u796d\u58c7\u7684\u9580\u3002\u5728\u9577\u8001\u6703\u8b70\u5ef3\u7684\u300c\u6b21\u5143\u88c2\u9699\u300d\u4f7f\u7528\u3002' },
    afk_gt_orb: { n: '\u4fe1\u4ef0\u7684\u5bf6\u73e0', c: 'text-yellow-200', img: 'assets/icons/items/\u795e\u79d8\u6c34\u6676\u7403.png', d: '\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb\u51a5\u7687\u4e39\u7279\u65af\u81f3\u6b7b\u7dca\u63e1\u7684\u5bf6\u73e0\uff0c\u88e1\u9762\u5c01\u8457\u4e00\u7e37\u4e0d\u6ec5\u7684\u4fe1\u4ef0\u3002\u5e36\u5728\u8eab\u4e0a\uff0c\u771f\u2027\u5409\u723e\u5854\u65af\u7684\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u5c31\u50b7\u4e0d\u4e86\u4f60\u548c\u4f60\u7684\u968a\u4f0d\u3002' }
  };
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', c: x.c, img: x.img, d: x.d, p: 0, gachaWeight: 0, noUse: true, weight: 0 };
    try { if (typeof MISC_BOOK_EXCLUDED !== 'undefined') MISC_BOOK_EXCLUDED[id] = true; } catch (e) {}
  });

  
  var sg = DB.mobs.sanct_giltas || { n: '\u5409\u723e\u5854\u65af', lv: 99, s: 'L', beh: '\u4e3b\u52d5', race: '\u7570\u754c\u751f\u7269', boss: true, hard: true, e: 'none', hp: 440000, ac: -99, mr: 300, atkSpd: 2, dmg: [5, 158], db: 403, hit: 132 };
  var half = clone(sg);
  Object.assign(half, { n: '\u534a\u8eab\u5409\u723e\u5854\u65af', lv: 99, hp: 300000, exp: 9000, goldMin: 50000, goldMax: 150000, afkGt: 2 });
  delete half.mag2; delete half.mag3; delete half.mag4;
  var trueG = clone(sg);
  Object.assign(trueG, { n: '\u771f\u2027\u5409\u723e\u5854\u65af', lv: 100, hp: 632000, ac: -110, mr: 300, dmg: [5, 170], db: 440, hit: 140, exp: 30000, goldMin: 200000, goldMax: 500000, afkGt: 3 });
  delete trueG.mag2; delete trueG.mag3; delete trueG.mag4;
  DB.mobs.afk_gt_half = half; DB.mobs.afk_gt_true = trueG;
  var FOLLOW = ['thebes_horus', 'thebes_anubis', 'tikal_boss_m', 'tikal_boss_f'].filter(function (id) { return !!DB.mobs[id]; });
  DB.maps[MAP] = FOLLOW.concat(['afk_gt_half', 'afk_gt_true']);
  var LAYERS = [
    { n: '\u7b2c\u4e00\u5c64\u30fb\u7570\u754c\u7684\u5b88\u9580\u8005', ids: FOLLOW, conc: 2, msg: '\u6642\u7a7a\u7684\u88c2\u7e2b\u88e1\u8d70\u51fa\u56db\u9053\u8eab\u5f71\u2014\u2014\u5e95\u6bd4\u65af\u8207\u63d0\u5361\u723e\u7684\u5b88\u8b77\u8005\u64cb\u5728\u796d\u58c7\u524d\u3002' },
    { n: '\u7b2c\u4e8c\u5c64\u30fb\u534a\u8eab\u5409\u723e\u5854\u65af', ids: ['afk_gt_half'], conc: 1, msg: '\u796d\u58c7\u4e0a\u6d6e\u73fe\u5409\u723e\u5854\u65af\u7684\u4e0a\u534a\u8eab\uff0c\u7260\u7684\u773c\u775b\u5728\u88c2\u7e2b\u7684\u53e6\u4e00\u982d\u76ef\u8457\u4f60\u3002' },
    { n: '\u7b2c\u4e09\u5c64\u30fb\u771f\u2027\u5409\u723e\u5854\u65af', ids: ['afk_gt_true'], conc: 1, msg: '\u88c2\u7e2b\u5fb9\u5e95\u6495\u958b\u3002\u596a\u56de\u5168\u90e8\u529b\u91cf\u7684\u5409\u723e\u5854\u65af\uff0c\u4ee5\u5b8c\u6574\u7684\u8eab\u8ec0\u8e0f\u4e0a\u4e86\u796d\u58c7\u3002' }
  ];
  
  try {
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
    var names = get('MOB_ANIM_NAMES');
    ['\u534a\u8eab\u5409\u723e\u5854\u65af', '\u771f\u2027\u5409\u723e\u5854\u65af'].forEach(function (n) {
      var src = '\u5409\u723e\u5854\u65af', target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[src]) || src;
      if (!names || !names.has(src)) return;
      if (typeof MOB_ANIM_ALIAS !== 'undefined') MOB_ANIM_ALIAS[n] = target;
      SETS.forEach(function (s) { if (s && s.has && s.has(src)) s.add(n); });
      OBJS.forEach(function (o) { if (o && o[src] != null && o[n] == null) o[n] = o[src]; });
    });
    [half, trueG].forEach(function (m) { if (!m.img) m.img = sg.img || 'assets/icons/monsters/\u5409\u723e\u5854\u65af.png'; });
  } catch (e) { console.warn('[AFK-giltas] \u52d5\u756b', e); }
  
  var SPELL = {
    red: { skn: '\u706b\u7d05\u6d41\u661f\u96e8', dmg: [10, 160], db: 600, ele: 'fire', alwaysHit: true },
    green: { skn: '\u7da0\u8272\u6bd2\u6c23', dmg: [10, 140], db: 500, ele: 'wind', alwaysHit: true, sec: { type: 'poison', pbase: 400, d: 400, tick: 2, dur: 10 } },
    gold: { skn: '\u91d1\u8272\u6c99\u5875\u66b4', dmg: [10, 160], db: 600, ele: 'earth', alwaysHit: true }
  };
  try { if (typeof MOB_PARTY_AOE_SKILLS !== 'undefined' && MOB_PARTY_AOE_SKILLS.add) Object.keys(SPELL).forEach(function (k) { MOB_PARTY_AOE_SKILLS.add(SPELL[k].skn); }); } catch (e) {}
  var COLOR = { black: { n: '\u9ed1', kind: null, css: '#a3a3a3' }, red: { n: '\u7d05', kind: 'melee', css: '#f87171' }, green: { n: '\u7da0', kind: 'ranged', css: '#4ade80' }, gold: { n: '\u91d1', kind: 'magic', css: '#facc15' } };
  var BAR_EVERY = 100, BAR_DUR = 50, DEATH_EVERY = 450, DEATH_DELAY = 40;   

  
  try { window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/\u6642\u7a7a\u88c2\u75d5\u6230\u5834.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '\u6642\u7a7a\u88c2\u7e2b\u76e1\u982d\u7684\u796d\u58c7\uff0c\u5409\u723e\u5854\u65af\u5728\u6b64\u596a\u56de\u5168\u90e8\u7684\u529b\u91cf\u3002'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = NAME; } catch (e) {}

  var clearedToday = function () { var p = P(); return !!(p && p._afkGtDay === dayKey()); };
  var hasOrb = function () { return cntOf('afk_gt_orb') > 0; };
  var run = null;
  var enter = function () {
    var p = P(); if (!p) return false;
    if (!dreamOn()) { sys('<span class="text-amber-300">\u88c2\u9699\u53e6\u4e00\u982d\u4e00\u7247\u6b7b\u5bc2\u2014\u2014\u7570\u754c\u796d\u58c7\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u958b\u555f\u3002</span>'); return false; }
    if (clearedToday()) { sys('<span class="text-amber-300">\u4eca\u5929\u5df2\u7d93\u6253\u5012\u904e\u771f\u2027\u5409\u723e\u5854\u65af\u4e86\uff0c\u88c2\u9699\u8981\u5230\u660e\u5929\uff08\u6bcf\u5929 00:00\uff08\u53f0\u7063\u6642\u9593\uff09\uff09\u624d\u6703\u518d\u6b21\u5f35\u958b\u3002</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    if (!take('afk_gt_key', 1)) { sys('<span class="text-red-400">\u6c92\u6709\u6b21\u5143\u6642\u7a7a\u9470\u5319\u3002</span>'); return false; }
    sys('<span class="text-fuchsia-300 font-bold">\u4f60\u628a\u6b21\u5143\u6642\u7a7a\u9470\u5319\u63d2\u9032\u88c2\u9699\uff0c\u9580\u7684\u53e6\u4e00\u982d\u662f' + NAME + '\u3002</span>');
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    try { if (typeof closeWarehouseWindow === 'function') closeWarehouseWindow(); } catch (e) {}
    try { if (typeof saveSiegeBossHp === 'function') saveSiegeBossHp(); } catch (e) {}
    mapState.current = MAP; p.lastBattleMap = MAP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    S()._kbRespawnAt = null; S()._kbVictory = false;
    run = null; lastMap = MAP;
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    try { if (typeof auditReset === 'function') auditReset(); } catch (e) {}
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden');
      document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden');
      document.getElementById('town-view').classList.remove('flex');
      mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return true;
  };
  var combine = function () {
    if (cntOf('afk_gt_frag_up') < 1 || cntOf('afk_gt_frag_down') < 1) { sys('<span class="text-red-400">\u9700\u8981\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0a)\u8207(\u4e0b)\u5404 1 \u500b\u3002</span>'); return false; }
    take('afk_gt_frag_up', 1); take('afk_gt_frag_down', 1);
    gainItem('afk_gt_key', 1, true);
    sys('<span class="text-fuchsia-300">\u5169\u622a\u788e\u7247\u5728\u88c2\u9699\u7684\u5149\u88e1\u63a5\u5408\u2014\u2014\u4f60\u5f97\u5230\u4e86\u6b21\u5143\u6642\u7a7a\u9470\u5319\u3002</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return true;
  };

  
  try {
    var town = DB.towns && DB.towns[TOWN];
    if (town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; }))
      town.npcs.push({ id: NPC_ID, n: '\u6b21\u5143\u88c2\u9699', title: '\u7570\u754c\u796d\u58c7', type: 'craft', d: '\u9577\u8001\u6703\u8b70\u5ef3\u89d2\u843d\u88c2\u958b\u7684\u4e00\u9053\u6642\u7a7a\u7e2b\u9699\uff0c\u53e6\u4e00\u982d\u96b1\u7d04\u50b3\u4f86\u5409\u723e\u5854\u65af\u7684\u4f4e\u543c\u3002\u6e4a\u9f4a\u6b21\u5143\u6642\u7a7a\u9470\u5319\uff0c\u5c31\u80fd\u7a7f\u904e\u5b83\u524d\u5f80\u7570\u754c\u796d\u58c7\u3002\u300c\u88c2\u75d5\u7684\u53e6\u4e00\u982d\uff0c\u6709\u4eba\u5728\u5f80\u9019\u908a\u770b\u3002\u300d' });
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '6690';
  } catch (e) {}
  var render = function (div) {
    var up = cntOf('afk_gt_frag_up'), dn = cntOf('afk_gt_frag_down'), key = cntOf('afk_gt_key'), orb = hasOrb(), done = clearedToday();
    var row = function (t, ok) { return '<div>' + (ok ? '<span class="text-emerald-300">\u2714</span>' : '<span class="text-slate-500">\u2718</span>') + ' ' + t + '</div>'; };
    div.innerHTML = '<div class="text-sm space-y-2">'
      + '<div class="text-slate-300">\u88c2\u7e2b\u7684\u53e6\u4e00\u982d\uff0c\u5409\u723e\u5854\u65af\u6b63\u4e00\u9ede\u4e00\u9ede\u596a\u56de\u5931\u53bb\u7684\u8eab\u8ec0\u3002\u8981\u963b\u6b62\u7260\uff0c\u5c31\u5f97\u7528\u5169\u622a\u9470\u5319\u6253\u958b\u9019\u9053\u9580\u3002</div>'
      + row('\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0a) ×' + up + '\uff08\u53d7\u8a5b\u5492\u7684\u9ed1\u6697\u5996\u7cbe\u8056\u5730\u30fb\u5409\u723e\u5854\u65af\uff09', up > 0)
      + row('\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0b) ×' + dn + '\uff08\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\u30fb\u51a5\u7687\u4e39\u7279\u65af\uff09', dn > 0)
      + row('\u6b21\u5143\u6642\u7a7a\u9470\u5319 ×' + key, key > 0)
      + row('\u4fe1\u4ef0\u7684\u5bf6\u73e0\uff08\u5d29\u58de\u7684\u9577\u8001\u6703\u8b70\u5ef3\u30fb\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb \u51a5\u7687\u4e39\u7279\u65af\uff09\uff1a' + (orb ? '\u6301\u6709\uff0c\u5168\u968a\u514d\u75ab\u81f4\u6b7b\u5713\u5f62\u7d50\u754c' : '\u6c92\u6709\u2014\u2014\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u6703\u8b93\u5168\u968a\u9663\u4ea1'), orb)
      + row('\u8eab\u5728\u5e2d\u7433\u5922\u57df\u93e1\uff08\u7570\u754c\u796d\u58c7\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u958b\u555f\uff09', dreamOn())
      + row('\u4eca\u65e5' + (done ? '\u5df2\u901a\u95dc\uff08\u660e\u5929\u518d\u4f86\uff09' : '\u5c1a\u672a\u901a\u95dc'), !done)
      + '<div class="text-xs text-slate-400">\u4e09\u5c64\uff1a\u7570\u754c\u7684\u5b88\u9580\u8005 \u2192 \u534a\u8eab\u5409\u723e\u5854\u65af \u2192 \u771f\u2027\u5409\u723e\u5854\u65af\u3002\u53cd\u64ca\u5c4f\u969c\u6bcf 10 \u79d2\u5f35\u958b 5 \u79d2\uff1a\u7d05\uff1d\u5f48\u8fd1\u8ddd\u96e2\u3001\u7da0\uff1d\u5f48\u9060\u8ddd\u96e2\u3001\u91d1\uff1d\u5f48\u9b54\u6cd5\u3001\u9ed1\uff1d\u4e0d\u5f48\uff0c\u7d50\u675f\u5f8c\u653e\u5c0d\u61c9\u7684\u5168\u9ad4\u9b54\u6cd5\u3002\u4e2d\u9014\u96e2\u958b\u8981\u91cd\u4f86\uff0c\u9470\u5319\u4e0d\u9000\u3002</div>'
      + '<button type="button" class="btn w-full" data-gt="combine"' + (up > 0 && dn > 0 ? '' : ' disabled') + '>\u7d44\u6210\u6b21\u5143\u6642\u7a7a\u9470\u5319</button>'
      + '<button type="button" class="btn w-full mt-1" data-gt="enter"' + (key > 0 && !done && dreamOn() ? '' : ' disabled') + '>\u9032\u5165' + NAME + '\uff08\u6d88\u8017 1 \u628a\u9470\u5319\uff09</button></div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-gt]'); if (!b || b.disabled) return;
      if (b.getAttribute('data-gt') === 'combine') { combine(); render(div); } else enter();
    };
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { var div = document.getElementById('interaction-content'); if (div && npcId === NPC_ID) render(div); } catch (e) { console.warn('[AFK-giltas] ui', e); }
      return r;
    };
  }

  
  var lastMap = null;
  var startLayer = function (i) {
    var L = LAYERS[i]; run = { layer: i, queue: L.ids.slice(), killed: 0, need: L.ids.length };
    sys('<span class="font-bold" style="color:#c084fc">\u3010' + NAME + '\u3011' + L.n + '</span>\u3000' + L.msg);
  };
  var watchMap = function () { var cur = (typeof mapState !== 'undefined') ? mapState.current : null; if (cur !== lastMap) { if (cur === MAP || lastMap === MAP) run = null; lastMap = cur; } };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      if (typeof mapState === 'undefined' || mapState.current !== MAP) return oSpawn.apply(this, arguments);
      if (!run) startLayer(0);
      if (run.layer >= 1 && idx !== 1) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }   
      if (run.done || !run.queue.length) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }
      var alive = (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }).length;
      if (alive >= LAYERS[run.layer].conc) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; }
      var id = run.queue.shift(), b = DB.mobs[id]; if (!b) return;
      mapState.mobs[idx] = Object.assign({}, b, { curHp: b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus(), _afkGtLayer: run.layer + 1 });
      var m = mapState.mobs[idx];
      try { if (typeof applySherineBuff === 'function') applySherineBuff(idx); } catch (e) {}
      if (m.afkGt && dreamOn()) { m.hp = Math.max(1, Math.round(m.hp * 0.6)); m.curHp = m.hp; }   
      if (m.afkGt === 2) m._afkGtColor = ['red', 'green', 'gold'][Math.floor(Math.random() * 3)];
      try { if (m.hard && typeof initHardSkin === 'function') initHardSkin(m); } catch (e) {}
      try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(m); } catch (e) {}
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
  }

  
  var partyAlive = function () { var p = P(); return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; })); };
  var deathCircle = function (m) {
    if (hasOrb()) { clog('<span class="font-bold" style="color:#fde68a">\u3010\u4fe1\u4ef0\u7684\u5bf6\u73e0\u3011</span>\u5bf6\u73e0\u7dbb\u653e\u51fa\u6eab\u6696\u7684\u5149\uff0c\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u5728\u5149\u88e1\u788e\u6210\u7070\u71fc\u3002', 'player'); return; }
    clog('<span class="font-bold" style="color:#ef4444;text-shadow:0 0 8px #7f1d1d">\u3010\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u3011</span>' + m.n + ' \u7684\u7d50\u754c\u6536\u650f\u2014\u2014\u6c92\u6709\u4fe1\u4ef0\u5e87\u8b77\u7684\u4eba\u5168\u6578\u5012\u4e0b\u3002');
    var p = P();
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) { a.curHp = 0; a._downed = true; a._reviveCd = 150; } });
    if (!p.dead) { p.hp = 0; try { if (typeof killPlayer === 'function') killPlayer(); } catch (e) {} }
  };
  var gtTick = function () {
    if (typeof mapState === 'undefined' || mapState.current !== MAP || !P() || P().dead) return;
    if (!dreamOn()) { sys('<span class="text-amber-300">\u96e2\u958b\u4e86\u5e2d\u7433\u5922\u57df\u93e1\uff0c\u7570\u754c\u796d\u58c7\u7684\u88c2\u7e2b\u5728\u4f60\u8eab\u5f8c\u95d4\u4e0a\u3002</span>'); setMapSelectors(TOWN); changeMap(true); return; }
    var t = tk();
    (mapState.mobs || []).forEach(function (m) {
      if (!m || m._dead || !(m.curHp > 0) || !m.afkGt) return;
      if (m._gtBorn == null) { m._gtBorn = t; m._gtBarAt = t; m._gtDeathAt = t; }
      if (window.__afkHalted && window.__afkHalted(m)) { m._gtBarAt++; m._gtDeathAt++; if (m._gtDeathPend) m._gtDeathPend++; return; }   
      var bar = m._gtBar;
      if (bar && t >= bar.end) {
        m._gtBar = null; if (m._reflectWall && m._reflectWall.afkGt) m._reflectWall = null;
        if (SPELL[bar.color] && typeof castMobMagic === 'function') { try { castMobMagic(m, SPELL[bar.color]); } catch (e) {} }
      }
      if (!m._gtBar && t - m._gtBarAt >= BAR_EVERY) {
        m._gtBarAt = t;
        var c = m.afkGt === 2 ? m._afkGtColor : ['black', 'red', 'green', 'gold'][Math.floor(Math.random() * 4)], C = COLOR[c];
        m._gtBar = { color: c, end: t + BAR_DUR };
        if (C.kind) m._reflectWall = { kind: C.kind, until: t + BAR_DUR, afkGt: true };
        clog('<span class="font-bold" style="color:' + C.css + '">\u3010' + C.n + '\u8272\u53cd\u64ca\u5c4f\u969c\u3011</span>' + m.n + (C.kind ? ' \u5f35\u958b\u5c4f\u969c\uff085 \u79d2\uff09\uff1a' + { melee: '\u8fd1\u8ddd\u96e2', ranged: '\u9060\u8ddd\u96e2', magic: '\u9b54\u6cd5' }[C.kind] + '\u653b\u64ca\u6703\u88ab\u53cd\u5f48\uff0c\u7d50\u675f\u6642\u65bd\u653e' + SPELL[c].skn + '\u3002' : ' \u5f35\u958b\u9ed1\u8272\u5c4f\u969c\uff085 \u79d2\uff09\uff1a\u4e0d\u53cd\u5f48\uff0c\u653e\u5fc3\u653b\u64ca\u3002'));
      }
      if (m.afkGt === 3) {
        if (m._gtDeathPend && t >= m._gtDeathPend) { m._gtDeathPend = 0; deathCircle(m); }
        else if (!m._gtDeathPend && t - m._gtDeathAt >= DEATH_EVERY) {
          m._gtDeathAt = t; m._gtDeathPend = t + DEATH_DELAY;
          clog('<span class="font-bold" style="color:#ef4444">\u3010\u81f4\u6b7b\u5713\u5f62\u7d50\u754c\u3011</span>' + m.n + ' \u8173\u4e0b\u5c55\u958b\u8840\u7d05\u7684\u5713\u9663\u2014\u20144 \u79d2\u5f8c\uff0c\u5713\u9663\u88e1\u7684\u4e00\u5207\u90fd\u6703\u6b7b\u53bb\u3002' + (hasOrb() ? '\uff08\u4fe1\u4ef0\u7684\u5bf6\u73e0\u5fae\u5fae\u767c\u71d9\uff09' : ''));
        }
      }
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      try { watchMap(); } catch (e) {}
      var t0 = tk(), r = oTick.apply(this, arguments);
      if (tk() !== t0) { try { gtTick(); } catch (e) { console.warn('[AFK-giltas] tick', e); } }
      return r;
    };
  }
  
  if (typeof W.reflectWallOnDamage === 'function') {
    var oRefl = W.reflectWallOnDamage;
    W.reflectWallOnDamage = function (mob) {
      if (!mob || !mob._reflectWall || !mob._reflectWall.afkGt || typeof W.logCombat !== 'function') return oRefl.apply(this, arguments);
      var oLog = W.logCombat;
      W.logCombat = function (h) { if (typeof h === 'string') arguments[0] = h.replace('\u3010\u8840\u58c1\u7a7a\u9593\u3011', '\u3010\u53cd\u64ca\u5c4f\u969c\u3011'); return oLog.apply(this, arguments); };
      try { return oRefl.apply(this, arguments); } finally { W.logCombat = oLog; }
    };
  }

  
  var REWARD_RATE = { sword: 0.01, card: 0.01 };   
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, cur = mapState && mapState.current;
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !m._afkGtPaid && P()) {
          if (m.n === '\u5409\u723e\u5854\u65af' && cur === 'cursed_dark_elf_sanctuary') { m._afkGtPaid = true; gainItem('afk_gt_frag_up', 1, true); sys('<span class="text-cyan-300">\u5409\u723e\u5854\u65af\u6d88\u6563\u6642\u6389\u4e0b\u4e86\u534a\u622a\u9470\u5319\u2014\u2014\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0a)\u3002</span>'); }
          else if (m.n === '\u51a5\u7687\u4e39\u7279\u65af' && m.afkTraitor) { m._afkGtPaid = true; gainItem('afk_gt_frag_down', 1, true); sys('<span class="text-cyan-300">\u51a5\u7687\u4e39\u7279\u65af\u7684\u61f7\u88e1\u6efe\u51fa\u534a\u622a\u9470\u5319\u2014\u2014\u6b21\u5143\u6642\u7a7a\u9470\u5319\u788e\u7247(\u4e0b)\u3002</span>'); }
          else if (cur === 'collapsed_elder_council_hall' && /\u51a5\u7687\u4e39\u7279\u65af/.test(m.n || '') && !m.afkTraitor && !hasOrb()) { m._afkGtPaid = true; gainItem('afk_gt_orb', 1, true); sys('<span class="text-yellow-200 font-bold">\u771f\u2027\u6b7b\u4ea1\u9a0e\u58eb\u51a5\u7687\u4e39\u7279\u65af\u9b06\u958b\u4e86\u624b\uff0c\u4e00\u9846\u767c\u8457\u5fae\u5149\u7684\u5bf6\u73e0\u6efe\u5230\u4f60\u8173\u908a\u2014\u2014\u4fe1\u4ef0\u7684\u5bf6\u73e0\u3002</span>'); }
        }
      } catch (e) { console.warn('[AFK-giltas] drop', e); }
      try {
        if (m && m._dead && m._afkGtLayer && !m._afkGtCounted && run && !run.done && cur === MAP) {
          m._afkGtCounted = true; run.killed++;
          if (run.killed >= run.need) {
            if (run.layer + 1 < LAYERS.length) { sys('<span class="text-emerald-300">' + LAYERS[run.layer].n.split('\u30fb')[0] + '\u8085\u6e05\u5b8c\u7562\uff0c\u88c2\u7e2b\u53c8\u6495\u958b\u4e86\u4e00\u4e9b\u3002</span>'); startLayer(run.layer + 1); }
            else { run = { done: true, layer: LAYERS.length - 1, queue: [], killed: 0, need: 0 }; victory(); }
          }
        }
      } catch (e) { console.warn('[AFK-giltas] layer', e); }
      return r;
    };
  }
  var victory = function () {
    var p = P(); p._afkGtDay = dayKey();
    var got = [];
    var c = 50 + Math.floor(Math.random() * 51); if (DB.items.sherine_crystal) { gainItem('sherine_crystal', c, true); got.push('\u5e2d\u7433\u7d50\u6676 ×' + c); }
    if (DB.items.afk_asc_shard) { var k = 2 + Math.floor(Math.random() * 4); gainItem('afk_asc_shard', k, true); got.push('\u6607\u83ef\u652f\u914d\u788e\u7247 ×' + k); }
    if (Math.random() < REWARD_RATE.sword) { var sid = rollSword(); if (sid) { gainItem(sid, 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items[sid].n + '</span>'); } }
    
    if (DB.items.ttmi_5413 && Math.random() < 0.001) { gainItem('ttmi_5413', 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items.ttmi_5413.n + '</span>'); }
    var card = cardRow && cardRow.itemId;
    if (card && DB.items[card] && Math.random() < REWARD_RATE.card) { gainItem(card, 1, true); got.push('<span class="text-cyan-200 font-bold">' + DB.items[card].n + '</span>'); }
    sys('<span class="text-yellow-300 font-bold">\ud83c\udfc6 \u771f\u2027\u5409\u723e\u5854\u65af\u5012\u5728\u796d\u58c7\u4e0a\uff0c\u6642\u7a7a\u7684\u88c2\u7e2b\u7de9\u7de9\u95d4\u8d77\u3002\u88c2\u7e2b\u95d4\u8d77\u524d\uff0c\u4f60\u807d\u898b\u5922\u7684\u6df1\u8655\u50b3\u4f86\u56db\u8072\u9f8d\u541f\u2014\u2014\u88ab\u559a\u9192\u7684\u56db\u9f8d\uff0c\u6b63\u66ff\u5979\u5011\u7684\u6bcd\u89aa\u5b88\u8457\u6700\u5f8c\u4e00\u9053\u9580\u3002</span>\u4f60\u5f97\u5230\u4e86\uff1a' + got.join('\u3001') + '\u3002\u4eca\u5929\u7684\u7570\u754c\u796d\u58c7\u5df2\u901a\u95dc\u3002');
    setTimeout(function () { try { if (mapState.current === MAP) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
  };

  
  
  
  
  
  var SWORD = 'wpn_gt_sword';
  var NOT_FX = new Set(['n', 'type', 'slot', 'relic', 'noEnhance', 'dmgS', 'dmgL', 'hit', 'dmgBonus', 'req', 'p', 'gachaWeight', 'd', 'c', 'img',
    'isBow', 'ranged', 'rapidfire', 'rapidMax', 'isWand', 'qigu', 'chainsword', 'oneHand', 'w2h', 'isArrow', 'noConsume', 'eff', 'comboRate', 'ele',
    'extraMp', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'mr', 'mdmg', 'mpR', 'hpR', 'mhp', 'mmp', 'dr', 'magicHit', 'relicRole', 'h', 'classicOk',
    'maxLv', 'noBleed', 'tag', 'bowHit', 'bowDmg', 'extraDmg', 'relicBase', 'relicPlus', 'relicFx', 'relicBleedBonus', 'safe', 'maxEn',
    'ac', 'er', 'resFire', 'resWater', 'resWind', 'resEarth', 'weight', 'fireNullifyTicks', 'armguard', 'cls',
    'relicCatalogId', 'relicStage', 'relicRuntime', 'relicLore', 'relicAsc', 'relicEvo', 'relicFxRes', 'noAscUp', 'gmOnly', 'heavyMult', 'legend', 'spd']);
  var BASE = { n: '\u771f\u2027\u5409\u723e\u5854\u65af\u4e4b\u528d', type: 'wpn', w2h: true, dmgS: 60, dmgL: 66, hit: 15, dmgBonus: 15, spd: 1, req: 'royal,knight,mage,elf,dark,illusion,dragon,warrior', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true,
    eff: 'cleave', heavyMult: 2, ignHardSkin: true, afkGtSword: true, c: 'text-yellow-300', img: 'assets/icons/weapons/\u5409\u723e\u5854\u65af\u4e4b\u528d.png',
    d: '\u771f\u2027\u5409\u723e\u5854\u65af\u596a\u56de\u5168\u8eab\u6642\u63e1\u5728\u624b\u4e2d\u7684\u528d\u2014\u2014\u4e16\u4e0a\u53ea\u6709\u9019\u4e00\u628a\uff08\u552f\u4e00\uff0c\u6607\u83ef\u652f\u914d\u7b49\u7d1a\uff0c\u7121\u6cd5\u5f37\u5316\uff09\u3002\u6301\u6709\u8005\u9020\u6210\u7684\u50b7\u5bb3 \u221250%\u3002\u6bcf\u6b21\u653b\u64ca 65% \u65bd\u653e\u4e00\u7a2e\u5168\u9ad4\u9b54\u6cd5\uff1a\u706b\u7d05\u6d41\u661f\u96e8\uff08\u5403\u8fd1\u8ddd\u96e2\u50b7\u5bb3\uff09\u3001\u91d1\u8272\u6c99\u5875\u66b4\uff08\u5403\u9b54\u6cd5\u50b7\u5bb3\uff09\u3001\u7da0\u8272\u6bd2\u9727\uff08\u5403\u9060\u8ddd\u96e2\u50b7\u5bb3\uff09\uff1b\u91cd\u64ca\u7387 80%\u3001\u91cd\u64ca\u50b7\u5bb3 ×2\uff1b\u547d\u4e2d\u6642\u6688\u7729 3 \u79d2\u3001\u5207\u5272\u5fc5\u5b9a\u89f8\u767c\uff0c\u4e26\u758a\u52a0\u6d41\u8840\u3001\u707c\u71b1\u3001\u4e2d\u6bd2\u5404\u4e00\u5c64\uff08\u6700\u591a 5 \u5c64\uff09\u3002' };
  if (!DB.items[SWORD]) DB.items[SWORD] = clone(BASE);
  var TAGS = ['\u96d9\u624b\u528d'];
  try { if (typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS[SWORD]) WEAPON_TAGS[SWORD] = TAGS; } catch (e) {}
  var donorPool = null;
  var donors = function () {
    if (donorPool) return donorPool;
    donorPool = Object.keys(DB.items).filter(function (id) { var d = DB.items[id]; return d && d.relic && !d.wbRelic && d.type === 'wpn' && !d.gmOnly && id.indexOf('~') < 0 && /^(relic_|wpn_)[a-z0-9_]+$/.test(id); });
    return donorPool;
  };
  var ID_RE = /wpn_gt_sword(?:~(?:relic_|wpn_)[a-z0-9_]+){5}/g;
  var buildSword = function (fx) {
    var d = clone(BASE), names = [], res = 0;
    fx.forEach(function (id) {
      var src = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.originalBase && window.AFK_RELIC_RUNTIME.originalBase(id)) || DB.items[id];
      if (!src) return; var copied = 0;
      Object.keys(src).forEach(function (f) { if (!NOT_FX.has(f) && !(f in d)) { d[f] = clone(src[f]); copied++; } });
      if (!copied) res += 3;
      names.push(src.n + (copied ? '' : '\uff08\u7121\u65b0\u7279\u6548\u2192\u56db\u6297 +3\uff09'));
    });
    if (res) ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (f) { d[f] = (Number(d[f]) || 0) + res; });
    d.afkGtFx = fx.slice();
    d.d = BASE.d + ' \u3014\u907a\u7269\u8a5e\u689d\uff1a' + names.join('\u3001') + '\u3015';
    return d;
  };
  var ensureSword = function (id) {
    if (DB.items[id]) return true;
    var parts = String(id).split('~'); if (parts[0] !== SWORD || parts.length !== 6) return false;
    var fx = parts.slice(1); if (!fx.every(function (x) { return !!DB.items[x]; })) return false;
    Object.defineProperty(DB.items, id, { value: buildSword(fx), writable: true, configurable: true, enumerable: false });
    try { if (typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS[id]) Object.defineProperty(WEAPON_TAGS, id, { value: TAGS, writable: true, configurable: true, enumerable: false }); } catch (e) {}
    return true;
  };
  var rollSword = function () {
    var pool = donors().slice(), fx = [];
    while (fx.length < 5 && pool.length) fx.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    if (fx.length < 5) return null;
    var id = SWORD + '~' + fx.join('~'); ensureSword(id); return DB.items[id] ? id : null;
  };
  var isSword = function (id) { return !!id && String(id).indexOf(SWORD) === 0 && !!(DB.items[id] && DB.items[id].afkGtSword); };
  
  var scanText = function (s) { if (!s || String(s).indexOf(SWORD + '~') < 0) return; var m = String(s).match(ID_RE); if (m) m.forEach(ensureSword); };
  var scanKey = function (key) {
    try { scanText(localStorage.getItem(key)); } catch (e) {}
    try { if (typeof _lsGet === 'function') scanText(_lsGet(key)); } catch (e) {}
    try { var raw = (typeof _lzGet === 'function') ? _lzGet(key) : null; if (raw) { var u = _saveUnwrap(raw); scanText(u && u.ok !== false && u.payload ? u.payload : raw); } } catch (e) {}
  };
  var scanAll = function () { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/lineage|wh|warehouse/i.test(k)) scanKey(k); } } catch (e) {} };
  var ensureItems = function (items) { (items || []).forEach(function (it) { if (it && it.id && String(it.id).indexOf(SWORD + '~') === 0) ensureSword(it.id); }); };
  var ensureActor = function (a) { if (!a) return; [a].concat(a.allies || []).forEach(function (p) { if (!p) return; ensureItems(p.inv); ensureItems(Object.keys(p.eq || {}).map(function (k) { return p.eq[k]; })); }); };
  scanAll();
  ['loadGame', 'toggleAlly'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () { try { scanAll(); if (typeof currentSlot !== 'undefined') scanKey('lineage_idle_save_' + currentSlot); ensureActor(P()); } catch (e) {} return o.apply(this, arguments); };
  });
  if (typeof W.loadWarehouse === 'function') { var oWh = W.loadWarehouse; W.loadWarehouse = function () { var w = oWh.apply(this, arguments); try { ensureItems(w && w.items); } catch (e) {} return w; }; }
  if (typeof W.purgeOrphanItems === 'function') { var oPurge = W.purgeOrphanItems; W.purgeOrphanItems = function (wh) { try { ensureActor(P()); ensureItems(wh && wh.items); } catch (e) {} return oPurge.apply(this, arguments); }; }

  
  if (typeof W.getPhysicalDmg === 'function') {
    var oPD = W.getPhysicalDmg;
    W.getPhysicalDmg = function (dice, target, wpn, arrow, forceHeavy, forceHit, forceLand, forceCrit, wpnInst, forceGraze, probe) {
      var a = Array.prototype.slice.call(arguments);
      if (wpn && wpn.afkGtSword && !forceHeavy && !forceHit && !forceLand && !forceGraze && !probe && Math.random() < 0.8) { while (a.length < 5) a.push(undefined); a[4] = true; }
      return oPD.apply(this, a);
    };
  }
  if (typeof W.allyStrikeRoll === 'function') {
    var oAS = W.allyStrikeRoll;
    W.allyStrikeRoll = function (ally, t, opts) {
      var a = Array.prototype.slice.call(arguments);
      try { var w = ally && ally.eq && ally.eq.wpn && DB.items[ally.eq.wpn.id]; if (w && w.afkGtSword) { var o2 = opts || {}; if (!o2.forceHeavy && !o2.forceHit && !o2.noHeavy && Math.random() < 0.8) { while (a.length < 3) a.push(undefined); a[2] = Object.assign({}, o2, { forceHeavy: true }); } } } catch (e) {}
      return oAS.apply(this, a);
    };
  }
  
  var C = function () { return W.AFK_CARD_COMBAT; };
  var hurt = function (actor, m, v) { v = Math.max(1, Math.floor(v)); var c = C(); if (c) v = c.damage(actor, m, v, { kind: 'true' }); m.curHp -= v; return v; };
  var reap = function () {
    var ms = mapState; if (!ms || typeof killMob !== 'function') return;
    ms.mobs.filter(function (m) { return m && m.curHp <= 0 && !m._dead; }).map(function (m) { return m.uid; }).forEach(function (u) {
      var i = ms.mobs.findIndex(function (m) { return m && m.uid === u && m.curHp <= 0 && !m._dead; }); if (i !== -1) { try { killMob(i); } catch (e) {} }
    });
  };
  var resist = function (m, actor) { return typeof W.__afkDebuffResist !== 'function' || W.__afkDebuffResist(m, actor); };
  var stacks = function (t, lost, actor) {
    var src = actor === P() ? 'player' : (typeof _dpsAllySrc === 'function' ? _dpsAllySrc(actor) : 'player');
    try { if (typeof applyBleed === 'function') applyBleed(t, lost, 5, false, src); } catch (e) {}
    if (!t.st && typeof newMobStatus === 'function') t.st = newMobStatus();
    var unit = Math.max(1, Math.floor(lost * 0.05));
    if (t.st && resist(t, actor)) {   
      t.st.poisonStacks = Math.min(5, (t.st.poison > 0 ? (t.st.poisonStacks || 0) : 0) + 1); t.st.poisonCap = 5;
      t.st.poisonUnit = Math.max(t.st.poisonUnit || 0, unit);
      t.st.poisonDmg = t.st.poisonUnit * t.st.poisonStacks;
      t.st.poison = Math.max(t.st.poison || 0, 100); t.st.poisonTick = Math.min(t.st.poisonTick || 30, 10); t.st.poisonSrc = src;
    }
    if (resist(t, actor)) {   
      var b = t._burnDot && t._burnDot.left > 0 ? t._burnDot : null, n = Math.min(5, ((b && b.afkGtN) || 0) + 1), u = Math.max(((b && b.afkGtU) || 0), unit);
      t._burnDot = { left: 60, dmg: u * n, tick: 10, afkGtN: n, afkGtU: u };
    }
  };
  var SPELLS = [
    { n: '\u706b\u7d05\u6d41\u661f\u96e8', css: '#f87171', stat: 'meleeDmg', mr: false },
    { n: '\u91d1\u8272\u6c99\u5875\u66b4', css: '#facc15', stat: 'magicDmg', mr: true },
    { n: '\u7da0\u8272\u6bd2\u9727', css: '#4ade80', stat: 'rangedDmg', mr: false, poison: true }
  ];
  var esc0 = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var castSpell = function (actor) {
    var GX = W.__afkGxRelic, fix = GX ? GX.spellOf(actor) : null, mul = GX ? GX.spellMul(actor) : 1;   
    var sp = SPELLS[fix != null ? fix : Math.floor(Math.random() * SPELLS.length)], d = actor.d || {}, tot = 0, n = 0;
    (mapState.mobs || []).slice().forEach(function (m) {
      if (!m || m._dead || !(m.curHp > 0)) return;
      var v = (typeof roll === 'function' ? roll(4, 50) : 100) + Math.max(0, Number(d[sp.stat]) || 0) * 3;
      if (sp.mr) v *= (typeof mrMult === 'function' ? mrMult(m.mr || 0) : 1); else v = Math.max(1, v - (m.dr || 0));
      v *= mul;
      tot += hurt(actor, m, v); n++;
      if (sp.poison && m.curHp > 0) stacks(m, v, actor);
    });
    if (n) clog('<span class="font-bold" style="color:' + sp.css + '">\u3010' + sp.n + '\u3011</span>' + (actor === P() ? '\u4f60' : (actor._allyName || '\u50ad\u5175')) + '\u7684' + esc0(((DB.items[actor.eq.wpn.id] || {}).n) || '\u771f\u2027\u5409\u723e\u5854\u65af\u4e4b\u528d') + '\u8ff8\u767c\u7570\u754c\u4e4b\u529b\uff0c' + n + ' \u500b\u6575\u4eba\u5171\u53d7\u5230 ' + Math.floor(tot).toLocaleString() + ' \u9ede\u50b7\u5bb3\u3002', 'player');
  };
  var after = function (actor, t, hp0) {
    var w = actor && actor.eq && actor.eq.wpn && DB.items[actor.eq.wpn.id]; if (!w || !w.afkGtSword) return;
    var lost = t ? hp0 - Math.max(0, t.curHp) : 0;
    if (t && lost > 0 && !t._dead && t.curHp > 0) {
      var sv = player; if (actor !== P()) player = actor;
      try { if (typeof applyMobStatus === 'function') applyMobStatus(t, { kind: 'stun', dur: 3 }, '\u771f\u2027\u5409\u723e\u5854\u65af\u4e4b\u528d'); } catch (e) {}
      finally { player = sv; }
      stacks(t, lost, actor);
    }
    if (actor === P()) { if (!(actor.statuses.cleave > 0)) { actor.statuses.cleave = 20; try { calcStats(); } catch (e) {} } else actor.statuses.cleave = Math.max(actor.statuses.cleave, 20); }
    else actor._cleaveTicks = Math.max(actor._cleaveTicks || 0, 20);
    if (Math.random() < (W.__afkGxRelic ? W.__afkGxRelic.cast(actor) : 0.65)) castSpell(actor);   
  };
  var wrapAtk = function (name, actorOf) {
    var o = W[name]; if (typeof o !== 'function') return;
    W[name] = function () {
      var actor = actorOf.apply(null, arguments), w = actor && actor.eq && actor.eq.wpn && DB.items[actor.eq.wpn.id];
      if (!w || !w.afkGtSword) return o.apply(this, arguments);
      var t = typeof getTarget === 'function' ? getTarget() : null, hp0 = t ? t.curHp : 0;
      var r = o.apply(this, arguments);
      try { after(actor, t, hp0); reap(); } catch (e) { console.warn('[AFK-giltas] sword', e); }
      return r;
    };
  };
  wrapAtk('playerAttack', function () { return P(); });
  wrapAtk('allyAttackOnce', function (a) { return a; });
  
  var GT_MULT = 0.5, gtHooked = false;
  var holdsSword = function (a) { var e = a && a.eq && a.eq.wpn, w = e && DB.items[e.id]; return !!(w && w.afkGtSword); };
  var hookGt = function () {
    var c = C(); if (gtHooked || !c || typeof c.damage !== 'function') return; gtHooked = true;
    var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && !(opt && (opt.kind === 'dot' || opt.reflection || opt.redirected)) && holdsSword(actor)) v = Math.max(1, Math.floor(v * (W.__afkGxRelic ? W.__afkGxRelic.pen(actor) : GT_MULT))); } catch (e) {}   
      return v;
    };
  };
  hookGt(); W.addEventListener('load', hookGt);

  
  
  var cardRow = null, CARD_ID = 'spacetime_giltas';
  try {
    var A = W.AFK_CARD_ASCENSION, F = W.AFK_CARD_FORMS;
    if (A && A.registerCatalog && F) {
      var base = (F.catalog.spacetime || []).filter(function (r) { return r.id === 'spacetime_knight'; })[0] || (F.catalog.spacetime || [])[0];
      var form = base ? clone(base.form) : { lv: 80, wlk: 16, cast: 7, stun: 2 };
      delete form.classMorph; form.n = '\u6642\u7a7a\u30fb\u652f\u914d\u8005\u5409\u723e\u5854\u65af'; form.c = 'afk-card-spacetime'; form.cardMonster = '\u5409\u723e\u5854\u65af'; form.cardVisualBase = '\u5409\u723e\u5854\u65af';
      var lore = '\u596a\u56de\u5168\u8eab\u7684\u7570\u754c\u9738\u4e3b\u3002\u5361\u88e1\u5c01\u8457\u7684\u4e0d\u53ea\u662f\u7260\u7684\u5f62\u8c8c\uff0c\u9084\u6709\u7260\u63e1\u528d\u6642\u7684\u90a3\u4efd\u652f\u914d\u3002';
      var sp = '\u7570\u754c\u9738\u4e3b\uff08\u5fc5\u9808\u88dd\u5099\u771f\u2027\u5409\u723e\u5854\u65af\u4e4b\u528d\uff09\uff1a\u516d\u9805\u80fd\u529b\u5404 +75\u3001\u4e94\u5c6c\u6027\u6297\u6027\u5404 +300\u3001\u6700\u7d42\u6e1b\u50b7 +300';
      A.registerCatalog({ spacetime: [{ id: CARD_ID, n: '\u6642\u7a7a\u30fb\u652f\u914d\u8005\u5409\u723e\u5854\u65af', form: form, prototype: '\u5409\u723e\u5854\u65af', role: '\u7570\u754c\u9738\u4e3b', lore: lore, unique: true, bonus: {}, special: sp,
        desc: lore + ' ' + (F.description ? F.description('spacetime') : '') + ' \u552f\u4e00\u5361\uff1a\u53ea\u5728\u7570\u754c\u796d\u58c7\u6389\u843d\uff0c\u4e0d\u6703\u5f9e\u6642\u7a7a\u5408\u6210\u6216\u788e\u7247\u6307\u5b9a\u53d6\u5f97\u3002\u7279\u6b8a\u80fd\u529b\u300c' + sp + '\u300d\u3002' }] });
      cardRow = (A.catalog.spacetime || []).filter(function (r) { return r.id === CARD_ID; })[0] || null;
    }
  } catch (e) { console.warn('[AFK-giltas] card', e); }
  var dominion = function (p) {
    try {
      var f = p && p.poly; if (!f || f.cardAscensionId !== CARD_ID || !(p.buffs && p.buffs.poly > 0)) return false;
      var c = C(); if (c && c.active && !c.active(p)) return false;
      var w = p.eq && p.eq.wpn; return !!(w && isSword(w.id));
    } catch (e) { return false; }
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = player; if (!p || !p.d || !dominion(p)) return r;
        ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + 300; });
        p.d.finalDR = (Number(p.d.finalDR) || 0) + 300;
      } catch (e) {}
      return r;
    };
  }
  
  var oldAttr = W.__afkAttrBoost;
  W.__afkAttrBoost = function (actor, d) { try { if (d && dominion(actor)) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + 75; }); } catch (e) {} if (oldAttr) return oldAttr.apply(this, arguments); };
  var hookFinal = function () {
    var c = C(); if (!c || typeof c.finalDR !== 'function' || c._afkGtFinal) return;
    var o = c.finalDR; c._afkGtFinal = true;
    c.finalDR = function (actor) { var v = o.apply(this, arguments); return (Number(v) || 0) + (dominion(actor) ? 300 : 0); };
  };
  hookFinal(); W.addEventListener('load', hookFinal);

  W.AFK_GILTAS = { map: MAP, name: NAME, npc: NPC_ID, layers: LAYERS, enter: enter, combine: combine, run: function () { return run; }, startLayer: startLayer,
    rollSword: rollSword, ensureSword: ensureSword, isSword: isSword, cardId: CARD_ID, card: function () { return cardRow; }, dominion: dominion, rates: REWARD_RATE,
    timing: { barEvery: BAR_EVERY, barDur: BAR_DUR, deathEvery: DEATH_EVERY, deathDelay: DEATH_DELAY }, items: Object.keys(ITEMS), render: render };
  console.log('[AFK-giltas] \u5df2\u555f\u7528\uff1a\u5409\u723e\u5854\u65af\u526f\u672c\u300c\u7570\u754c\u796d\u58c7\u300d\uff08\u9577\u8001\u6703\u8b70\u5ef3\u30fb\u6b21\u5143\u88c2\u9699\uff09');
})();

}catch(e){try{console.error("[pack] afk-giltas.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.towns || !DB.towns.town_aden || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-aden-quests] \u7f3a\u5c11\u4efb\u52d9\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var CLASSES = ['knight', 'mage', 'elf', 'dark', 'illusion', 'warrior', 'dragon', 'royal'];

  
  var QI = {
    afk_aq_letter: { n: '\u51cd\u7d50\u7684\u5bc6\u51fd', img: 'assets/icons/items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png', d: '\u88ab\u51b0\u5c01\u5728\u7981\u885b\u5175\u93a7\u7532\u593e\u5c64\u88e1\u7684\u5bc6\u51fd\uff0c\u5c01\u881f\u4e0a\u58d3\u8457\u53cd\u738b\u80af\u6069\u7684\u7d0b\u7ae0\u3002' },
    afk_aq_shard: { n: '\u88ab\u6c61\u67d3\u7684\u5143\u7d20\u788e\u7247', img: 'assets/icons/items/\u539f\u77f3\u788e\u7247.png', d: '\u5143\u7d20\u5b88\u8b77\u8005\u9ad4\u5167\u88ab\u9ed1\u9b54\u6cd5\u67d3\u9ed1\u7684\u788e\u7247\uff0c\u6563\u767c\u8457\u8207\u9b54\u5973\u8cfd\u5c3c\u65af\u76f8\u540c\u7684\u6c23\u606f\u3002' },
    afk_aq_mask: { n: '\u5996\u602a\u7684\u76df\u7d04\u9762\u5177', img: 'assets/icons/armors/\u5f71\u5b50\u9762\u5177.png', d: '\u65e5\u51fa\u4e4b\u570b\u5996\u602a\u5011\u6234\u8457\u7684\u9762\u5177\uff0c\u5167\u5074\u523b\u8457\u8207\u4e9e\u4e01\u53db\u9ee8\u7de0\u7d50\u7684\u76df\u7d04\u3002' },
    afk_aq_core: { n: '\u8b8a\u7570\u7684\u9b54\u65cf\u6838\u5fc3', img: 'assets/icons/items/\u708e\u9b54\u4e4b\u5fc3.png', d: '\u9b54\u65cf\u5be6\u9a57\u5ba4\u57f9\u990a\u7684\u8b8a\u7570\u6838\u5fc3\uff0c\u9019\u662f\u9b54\u5973\u8cfd\u5c3c\u65af\u62ff\u4f86\u8ddf\u9b54\u65cf\u4ea4\u63db\u7684\u8ca8\u7269\u3002' },
    afk_aq_contract: { n: '\u5730\u7344\u7684\u5951\u7d04\u66f8\u6b98\u9801', img: 'assets/icons/items/\u5996\u9b54\u641c\u7d22\u6587\u4ef6.png', d: '\u51a5\u7687\u4e39\u7279\u65af\u8207\u5730\u7344\u7c3d\u4e0b\u7684\u5951\u7d04\u66f8\u6b98\u9801\uff0c\u5b57\u8de1\u7528\u9ed1\u8272\u7684\u8840\u5beb\u6210\u3002' },
    afk_aq_order: { n: '\u98a8\u9f8d\u7684\u5bc6\u4ee4', img: 'assets/icons/items/\u53e4\u8001\u7684\u4ea4\u6613\u6587\u4ef6.png', d: '\u98a8\u9f8d\u68f2\u606f\u5730\u7684\u9b54\u7269\u96a8\u8eab\u5e36\u8457\u7684\u5bc6\u4ee4\uff0c\u84cb\u8457\u98a8\u9f8d\u6797\u5fb7\u62dc\u723e\u7684\u722a\u5370\u2014\u2014\u53db\u9ee8\u9023\u9f8d\u90fd\u501f\u4f86\u4e86\u3002' }
  };
  Object.keys(QI).forEach(function (id) { var x = QI[id]; if (!DB.items[id]) DB.items[id] = { n: x.n, type: 'etc', p: 0, c: 'text-sky-300', img: x.img, noUse: true, gachaWeight: 0, questItem: true, d: x.d + '\uff08\u4e9e\u4e01\u7684\u9670\u5f71\u4efb\u52d9\u9053\u5177\uff09' }; });

  
  var ZOMG_TXT = '\u5b89\u5b9a\u503c +9\u3001\u6700\u9ad8 +9\uff1b\u53ea\u80fd\u5728\u4e9e\u4e01\u7684\u4f50\u59c6\u683c\u7528\u795d\u798f\u7684\u5f37\u5316\u5377\u8ef8\u5f37\u5316\u3002';
  var SET_TXT = '\u3010\u4e9e\u4e01\u8fd1\u885b\u3011\u4e94\u4ef6\u5957\uff1a\u6700\u5927 HP +100\u3001\u984d\u5916\u50b7\u5bb3 +1\u3001\u984d\u5916\u547d\u4e2d +1\u3001\u9b54\u9632 +5\uff1b\u516d\u4ef6\u5957\uff08\u542b\u738b\u5ba4\u52f3\u7ae0\uff09\uff1a\u6700\u5927 HP \u518d +100\u3001\u4e94\u5c6c\u6027\u6297\u6027 +10\u3001\u984d\u5916\u50b7\u5bb3\uff0f\u547d\u4e2d\u518d +1\u3002';
  var base = function (o) { return Object.assign({ type: 'arm', safe: 9, maxEn: 9, req: 'all', p: 50000, gachaWeight: 0, afkZomg: true, afkAdenSet: true, c: 'text-amber-200' }, o); };
  var ARMS = {
    arm_aden_helm: base({ n: '\u4e9e\u4e01\u8fd1\u885b\u982d\u76d4', slot: 'helm', ac: 4, mr: 6, hpR: 3, img: 'assets/icons/armors/\u92fc\u9435\u982d\u76d4.png', d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u5236\u5f0f\u982d\u76d4\u3002AC 4\u3001\u9b54\u9632 +6\u3001HP \u81ea\u7136\u6062\u5fa9 +3\u3002' }),
    arm_aden_gloves: base({ n: '\u4e9e\u4e01\u8fd1\u885b\u624b\u5957', slot: 'gloves', ac: 3, extraHit: 2, img: 'assets/icons/armors/\u92fc\u9435\u624b\u5957.png', d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u92fc\u9435\u624b\u5957\u3002AC 3\u3001\u984d\u5916\u547d\u4e2d +2\u3002' }),
    arm_aden_boots: base({ n: '\u4e9e\u4e01\u8fd1\u885b\u9577\u9774', slot: 'boots', ac: 3, er: 2, img: 'assets/icons/armors/\u92fc\u9435\u9577\u9774.png', d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u9577\u9774\u3002AC 3\u3001\u9060\u8ddd\u96e2\u8ff4\u907f +2\u3002' }),
    arm_aden_cloak: base({ n: '\u4e9e\u4e01\u8fd1\u885b\u6597\u7bf7', slot: 'cloak', ac: 3, mr: 6, img: 'assets/icons/armors/\u9f8d\u9a0e\u58eb\u6597\u7bf7.png', d: '\u7e61\u8457\u4e9e\u4e01\u738b\u5ba4\u5fbd\u7ae0\u7684\u6597\u7bf7\u3002AC 3\u3001\u9b54\u9632 +6\u3002' }),
    arm_aden_armor: base({ n: '\u4e9e\u4e01\u8fd1\u885b\u76d4\u7532', slot: 'armor', ac: 10, dr: 2, hpR: 4, img: 'assets/icons/armors/\u92fc\u9435\u91d1\u5c6c\u76d4\u7532.png', d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u5168\u8eab\u93a7\u3002AC 10\u3001\u50b7\u5bb3\u6e1b\u514d +2\u3001HP \u81ea\u7136\u6062\u5fa9 +4\u3002' })
  };
  ARMS.acc_aden_medal = Object.assign({ type: 'acc', slot: 'amulet', safe: 9, maxEn: 9, req: 'all', p: 120000, gachaWeight: 0, afkZomg: true, afkAdenSet: true, c: 'text-amber-200', ac: 2, mr: 5, mhp: 50, img: 'assets/icons/accessories/\u5b88\u8b77\u9805\u934a.png', n: '\u4e9e\u4e01\u738b\u5ba4\u52f3\u7ae0', d: '\u4e9e\u4e01\u738b\u5ba4\u9812\u7d66\u8fd1\u885b\u968a\u9577\u7684\u52f3\u7ae0\uff0c\u80cc\u9762\u523b\u8457\u300c\u5b88\u8b77\u738b\u5ea7\u8005\u300d\u3002AC 2\u3001\u9b54\u9632 +5\u3001\u6700\u5927 HP +50\u3002' });
  var SET_IDS = Object.keys(ARMS);
  Object.keys(ARMS).forEach(function (id) { var d = ARMS[id]; d.d += ZOMG_TXT + SET_TXT; if (!DB.items[id]) DB.items[id] = d; });
  
  var WPN = {
    wpn_aden_sword: { src: 'wpn_longsword', n: '\u4e9e\u4e01\u8fd1\u885b\u9577\u528d', req: 'knight,royal,dragon', dmgS: 14, dmgL: 16, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/\u62c9\u65af\u5854\u5df4\u5fb7\u9577\u528d.png', txt: '\u5c0f\uff0f\u5927\u50b7 14\uff0f16\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +3' },
    wpn_aden_axe: { src: 'wpn_battleaxe', n: '\u4e9e\u4e01\u8fd1\u885b\u6230\u65a7', req: 'warrior', dmgS: 22, dmgL: 22, hit: 2, dmgBonus: 3, img: 'assets/icons/weapons/\u6230\u65a7.png', txt: '\u5c0f\uff0f\u5927\u50b7 22\uff0f22\u3001\u547d\u4e2d +2\u3001\u984d\u5916\u50b7\u5bb3 +3' },
    wpn_aden_bow: { src: 'wpn_elfbow', n: '\u4e9e\u4e01\u8fd1\u885b\u9577\u5f13', req: 'elf', dmgS: 4, dmgL: 4, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/\u62c9\u65af\u5854\u5df4\u5fb7\u5f13.png', txt: '\u5c0f\uff0f\u5927\u50b7 4\uff0f4\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +3' },
    wpn_aden_wand: { src: 'wpn_crystalwand', n: '\u4e9e\u4e01\u8fd1\u885b\u9b54\u6756', req: 'mage,illusion', dmgS: 3, dmgL: 3, hit: 0, mdmg: 3, magicHit: 2, mpR: 5, img: 'assets/icons/weapons/\u5149\u675f\u5f37\u5316\u9b54\u6756.png', txt: '\u9b54\u6cd5\u50b7\u5bb3 +3\u3001\u9b54\u6cd5\u547d\u4e2d +2\u3001MP \u81ea\u7136\u6062\u5fa9 +5' },
    wpn_aden_dual: { src: 'wpn_dual_silver', n: '\u4e9e\u4e01\u8fd1\u885b\u96d9\u5200', req: 'dark', dmgS: 15, dmgL: 12, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/\u5e7d\u6697\u96d9\u5200.png', txt: '\u5c0f\uff0f\u5927\u50b7 15\uff0f12\u3001\u547d\u4e2d +3\u3001\u984d\u5916\u50b7\u5bb3 +3' }
  };
  var CLS_WPN = { knight: 'wpn_aden_sword', royal: 'wpn_aden_sword', dragon: 'wpn_aden_sword', warrior: 'wpn_aden_axe', elf: 'wpn_aden_bow', mage: 'wpn_aden_wand', illusion: 'wpn_aden_wand', dark: 'wpn_aden_dual' };
  Object.keys(WPN).forEach(function (id) {
    var w = WPN[id], s = DB.items[w.src]; if (DB.items[id] || !s) return;
    var d = JSON.parse(JSON.stringify(s));
    ['legend', 'relic', 'procSkill', 'procRate', 'p', 'd', 'mpR', 'mdmg', 'int', 'str', 'dex', 'con', 'wis', 'cha'].forEach(function (k) { delete d[k]; });
    Object.assign(d, { n: w.n, req: w.req, dmgS: w.dmgS, dmgL: w.dmgL, hit: w.hit, safe: 9, maxEn: 9, p: 80000, gachaWeight: 0, afkZomg: true, img: w.img, c: 'text-amber-200',
      d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u5236\u5f0f\u6b66\u5668\u3002' + w.txt + '\u3002' + ZOMG_TXT });
    if (w.dmgBonus) d.dmgBonus = w.dmgBonus; if (w.mdmg) d.mdmg = w.mdmg; if (w.magicHit) d.magicHit = w.magicHit; if (w.mpR) d.mpR = w.mpR;
    DB.items[id] = d;
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
  });

  
  var QUESTS = [
    { lv: 55, key: 'aden55', title: '\u51b0\u5c01\u7684\u5bc6\u51fd', item: 'afk_aq_letter', need: 5, map: '\u51b0\u4e4b\u5973\u738b\u7684\u5bae\u6bbf', mobs: ['\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u5f13)', '\u51b0\u4e4b\u5973\u738b\u7981\u885b\u5175(\u77db)'], reward: ['arm_aden_helm'], scrolls: [['scroll_armor_b', 2]],
      story: '\u81ea\u5f9e\u53cd\u738b\u80af\u6069\u88ab\u9010\u51fa\u4e9e\u4e01\uff0c\u57ce\u88e1\u5c31\u4e0d\u65b7\u6709\u4eba\u6536\u5230\u4e0d\u7f72\u540d\u7684\u51b0\u5c01\u5bc6\u51fd\u3002\u8ffd\u67e5\u4e0b\u4f86\uff0c\u9001\u4fe1\u7684\u662f\u51b0\u4e4b\u5973\u738b\u5bae\u6bbf\u7684\u7981\u885b\u5175\u2014\u2014\u53db\u9ee8\u628a\u4fe1\u85cf\u5728\u4ed6\u5011\u7684\u93a7\u7532\u593e\u5c64\u88e1\u3002\u53bb\u628a\u90a3\u4e9b\u5bc6\u51fd\u5e36\u56de\u4f86\u3002' },
    { lv: 60, key: 'aden60', title: '\u5143\u7d20\u7684\u80cc\u53db', item: 'afk_aq_shard', need: 6, map: '\u617e\u671b\u6d1e\u7a74\uff08\u6c34\uff0f\u706b\uff0f\u98a8\u4e4b\u9818\u57df\uff09', mobs: ['\u6c34\u4e4b\u5b88\u8b77\u8005', '\u706b\u4e4b\u5b88\u8b77\u8005', '\u98a8\u4e4b\u5b88\u8b77\u8005'], reward: ['arm_aden_gloves'], scrolls: [['scroll_armor_b', 2]],
      story: '\u5bc6\u51fd\u88e1\u63d0\u5230\u300c\u5143\u7d20\u5df2\u7d93\u807d\u547d\u65bc\u9b54\u5973\u300d\u3002\u617e\u671b\u6d1e\u7a74\u7684\u5b88\u8b77\u8005\u5411\u4f86\u4e2d\u7acb\uff0c\u73fe\u5728\u537b\u958b\u59cb\u653b\u64ca\u8def\u904e\u7684\u5192\u96aa\u8005\u3002\u53d6\u56de\u7260\u5011\u9ad4\u5167\u88ab\u67d3\u9ed1\u7684\u5143\u7d20\u788e\u7247\uff0c\u6211\u8981\u78ba\u8a8d\u90a3\u662f\u4e0d\u662f\u8cfd\u5c3c\u65af\u7684\u9ed1\u9b54\u6cd5\u3002' },
    { lv: 65, key: 'aden65', title: '\u65e5\u51fa\u4e4b\u570b\u7684\u76df\u7d04', item: 'afk_aq_mask', need: 5, map: '\u65e5\u51fa\u4e4b\u570b\u57ce\u588e', mobs: ['\u55da\u91dc', '\u938c\u9f2c', '\u8f46\u8f64\u9996', '\u5510\u5098\u5c0f\u50e7'], reward: ['arm_aden_boots'], scrolls: [['scroll_armor_b', 2]],
      story: '\u788e\u7247\u4e0a\u7684\u9ed1\u9b54\u6cd5\u78ba\u5be6\u662f\u8cfd\u5c3c\u65af\u7684\u624b\u7b46\u3002\u66f4\u7cdf\u7684\u662f\uff0c\u5979\u9084\u6d3e\u4f7f\u8005\u6e21\u6d77\u53bb\u4e86\u65e5\u51fa\u4e4b\u570b\uff0c\u5411\u90a3\u88e1\u7684\u5996\u602a\u501f\u5175\u3002\u5996\u602a\u5011\u6234\u8457\u7684\u9762\u5177\uff0c\u5c31\u662f\u76df\u7d04\u7684\u4fe1\u7269\u2014\u2014\u628a\u9762\u5177\u5e36\u56de\u4f86\u3002' },
    { lv: 70, key: 'aden70', title: '\u9b54\u65cf\u5be6\u9a57\u5ba4\u7684\u4ea4\u6613', item: 'afk_aq_core', need: 5, map: '\u9b54\u65cf\u5be6\u9a57\u5ba42\u6a13', mobs: ['\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)', '\u5be6\u9a57\u8b8a\u7570\u602a(\u6c34\u6676\u60e1\u9b54)', '\u5be6\u9a57\u8b8a\u7570\u602a(\u8766\u87f9\u7570\u9b54)'], reward: ['arm_aden_cloak'], scrolls: [['scroll_weapon_b', 3]], clsWeapon: true,
      story: '\u65e5\u51fa\u4e4b\u570b\u7684\u76df\u7d04\u53ea\u662f\u958b\u59cb\u3002\u53db\u9ee8\u7684\u8ecd\u8cc7\u4f86\u81ea\u9b54\u65cf\u2014\u2014\u8cfd\u5c3c\u65af\u7528\u9b54\u65cf\u5be6\u9a57\u5ba4\u57f9\u990a\u7684\u8b8a\u7570\u6838\u5fc3\u63db\u53d6\u9ec3\u91d1\u8207\u50ad\u5175\u3002\u6bc0\u6389\u90a3\u4e9b\u5be6\u9a57\u8b8a\u7570\u602a\uff0c\u628a\u6838\u5fc3\u5e36\u56de\u4f86\u7576\u8b49\u64da\u3002\u9019\u628a\u8fd1\u885b\u6b66\u5668\uff0c\u4f60\u62ff\u53bb\u7528\u5427\u3002' },
    { lv: 75, key: 'aden75', title: '\u5730\u7344\u7684\u5951\u7d04', item: 'afk_aq_contract', need: 5, map: '\u652f\u914d\u8005\u50b2\u6162\u4e4b\u58545\u6a13', mobs: ['\u5730\u7344\u7684\u9b54\u6cd5\u5e2b', '\u5730\u7344\u7684\u92fc\u9435\u9ad8\u5d19'], reward: ['arm_aden_armor'], scrolls: [['scroll_armor_b', 3], ['scroll_weapon_b', 2]],
      story: '\u4e0b\u4e00\u689d\u7dda\u7d22\u6307\u5411\u51a5\u7687\u4e39\u7279\u65af\uff1a\u4ed6\u5728\u652f\u914d\u8005\u50b2\u6162\u4e4b\u5854\u8207\u5730\u7344\u7de0\u7d04\uff0c\u8981\u7528\u6b7b\u8005\u7684\u8ecd\u968a\u66ff\u80af\u6069\u6253\u958b\u738b\u5ea7\u3002\u71d2\u6389\u90a3\u4e9b\u5951\u7d04\u66f8\uff0c\u5e36\u56de\u6b98\u9801\u3002' },
    { lv: 80, key: 'aden80', title: '\u98a8\u9f8d\u7684\u5bc6\u4f7f', item: 'afk_aq_order', need: 6, map: '\u98a8\u9f8d\u68f2\u606f\u5730', mobs: ['\u4f69\u5229\u514b', '\u83f2\u723e\u83f2\u723e', '\u746a\u4f9d\u5974'], reward: ['acc_aden_medal'], scrolls: [['scroll_armor_b', 3], ['scroll_weapon_b', 3]],
      story: '\u5951\u7d04\u66f8\u71d2\u6389\u4e86\uff0c\u4f46\u80af\u6069\u6c92\u6709\u505c\u624b\u3002\u707d\u5384\u5b88\u671b\u8005\u5e0c\u723e\u8299\u5e36\u4f86\u6d88\u606f\uff1a\u98a8\u9f8d\u68f2\u606f\u5730\u7684\u9b54\u7269\u958b\u59cb\u66ff\u53db\u9ee8\u9001\u4fe1\u2014\u2014\u4ed6\u5011\u8981\u5411\u98a8\u9f8d\u6797\u5fb7\u62dc\u723e\u501f\u98a8\u66b4\u7684\u529b\u91cf\uff0c\u5f9e\u5929\u4e0a\u653b\u9032\u4e9e\u4e01\u3002\u53bb\u628a\u90a3\u4e9b\u5bc6\u4ee4\u6436\u56de\u4f86\u3002\u9019\u679a\u738b\u5ba4\u52f3\u7ae0\u662f\u738b\u5ea7\u5c0d\u4f60\u7684\u627f\u8afe\uff1a\u7b49\u4f60\u67e5\u5b8c\u9019\u689d\u7dda\uff0c\u4e9e\u4e01\u7684\u544a\u5bc6\u8005\u4f0a\u83c8\u6703\u544a\u8a34\u4f60\u53db\u9ee8\u6700\u5f8c\u85cf\u8eab\u7684\u5730\u65b9\uff08\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff09\u3002' }
  ];
  QUESTS.forEach(function (q) {
    CLASSES.forEach(function (cls) {
      var k = q.key + '_' + cls; if (TRIAL_Q[k]) return;
      var rw = q.reward.slice(); if (q.clsWeapon && CLS_WPN[cls]) rw.push(CLS_WPN[cls]);
      TRIAL_Q[k] = { cls: cls, lv: q.lv, npc: '\u8fd1\u885b\u968a\u9577 \u96f7\u6b50', reqs: [[q.item, q.need]], rewards: rw, afkAden: q.key };
      try { (TRIAL_ITEM_Q[q.item] = TRIAL_ITEM_Q[q.item] || []).push(k); } catch (e) {}
    });
    try { if (typeof MOB_DROPS !== 'undefined') q.mobs.forEach(function (mn) { MOB_DROPS[mn] = MOB_DROPS[mn] || []; if (!MOB_DROPS[mn].some(function (x) { return x[0] === q.item; })) MOB_DROPS[mn].push([q.item, 1]); }); } catch (e) {}
    try { if (typeof WH_NO_STORE !== 'undefined' && WH_NO_STORE.indexOf(q.item) < 0) WH_NO_STORE.push(q.item); } catch (e) {}
    try { if (typeof TRIAL_ITEM_CLASS !== 'undefined') TRIAL_ITEM_CLASS[q.item] = CLASSES.slice(); } catch (e) {}   
  });
  var keyOf = function (q, p) { return q.key + '_' + (QC(p || P() || {}) || ''); };
  var prevDone = function (i, p) { return i === 0 || trialQStateFor(p || P(), keyOf(QUESTS[i - 1], p)) === 2; };
  
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var i = QUESTS.findIndex(function (q) { return String(key || '').indexOf(q.key + '_') === 0; }); return i > 0 && !prevDone(i, p) ? '\u8fd1\u885b\u968a\u9577 \u96f7\u6b50\uff1a\u5148\u628a\u300c' + QUESTS[i - 1].title + '\u300d\u7684\u4e8b\u8fa6\u5b8c\u518d\u8aaa\u3002' : ''; });
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var i = QUESTS.findIndex(function (q) { return String(key || '').indexOf(q.key + '_') === 0; });
      if (i > 0 && !prevDone(i)) { sys('<span class="text-amber-300">\u8fd1\u885b\u968a\u9577 \u96f7\u6b50\uff1a\u5148\u628a\u300c' + QUESTS[i - 1].title + '\u300d\u7684\u4e8b\u8fa6\u5b8c\u518d\u8aaa\u3002</span>'); return; }
      return oAcc.apply(this, arguments);
    };
  }

  
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var q = QUESTS.filter(function (x) { return String(key || '').indexOf(x.key + '_') === 0; })[0], before = q ? trialQState(key) : 0;
      var r = oDone.apply(this, arguments);
      try { if (q && before === 1 && trialQState(key) === 2) { q.scrolls.forEach(function (x) { gainItem(x[0], x[1], true, true); }); sys('<span class="text-amber-200">\u8fd1\u885b\u968a\u9577 \u96f7\u6b50\u53e6\u5916\u4ea4\u7d66\u4f60\uff1a' + q.scrolls.map(function (x) { return DB.items[x[0]].n + ' ×' + x[1]; }).join('\u3001') + '\u3002</span>'); saveGame(); } } catch (e) {}
      return r;
    };
  }
  
  var aden = DB.towns.town_aden; aden.npcs = aden.npcs || [];
  var NPCS = [
    { id: 'npc_aden_leo', n: '\u8fd1\u885b\u968a\u9577 \u96f7\u6b50', title: '\u4efb\u52d9', type: 'quest', pos: [26, 52], d: '\u4e9e\u4e01\u738b\u5ba4\u8fd1\u885b\u7684\u968a\u9577\u96f7\u6b50\uff0c\u6b63\u6697\u4e2d\u8ffd\u67e5\u53cd\u738b\u80af\u6069\u5fa9\u8f9f\u7684\u9670\u8b00\u300255\uff5e80 \u7d1a\u7684\u5192\u96aa\u8005\u53ef\u4ee5\u5411\u4ed6\u63a5\u53d6\u300c\u4e9e\u4e01\u7684\u9670\u5f71\u300d\u4efb\u52d9\u3002' },
    { id: 'npc_zomg', n: '\u4f50\u59c6\u683c', title: '\u5f37\u5316', type: 'craft', pos: [58, 70], spr: '1768', d: '\u4e9e\u4e01\u738b\u5ba4\u7684\u8001\u9435\u5320\u4f50\u59c6\u683c\uff0c\u8fd1\u885b\u7684\u88dd\u5099\u90fd\u51fa\u81ea\u4ed6\u7684\u624b\u3002\u53ea\u6709\u4ed6\u80fd\u7528\u795d\u798f\u7684\u5f37\u5316\u5377\u8ef8\u66ff\u4e9e\u4e01\u8fd1\u885b\u88dd\u5099\u5f37\u5316\uff08\u6700\u9ad8 +9\uff0c\u4e0d\u6703\u5931\u6557\uff09\u3002' }
  ];
  NPCS.forEach(function (x) {
    if (!aden.npcs.some(function (n) { return n.id === x.id; })) aden.npcs.push({ id: x.id, n: x.n, title: x.title, type: x.type, d: x.d });
    try { if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE.town_aden = TOWN_NPC_POS_OVERRIDE.town_aden || {})[x.id] = x.pos; } catch (e) {}
    try { if (x.spr && typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[x.id]) NPC_SPR_FIXED[x.id] = x.spr; } catch (e) {}
  });

  
  function renderLeoNew(div, p, U) {
    U.ensureCss();
    var rr = 'afkRenderLeo', n = QUESTS.length, have = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
    var done = QUESTS.filter(function (q) { return trialQStateFor(p, keyOf(q, p)) === 2; }).length;
    var h = '<div class="alq" style="margin-top:0"><div class="alq-head"><span class="alq-title">\ud83d\udcdc \u5287\u60c5\u300c\u4e9e\u4e01\u7684\u9670\u5f71\u300d</span><span class="alq-sum">\u5df2\u5b8c\u6210 ' + done + '\uff0f' + n + ' \u7ae0</span></div>'
      + '<div class="alq-intro">\u300c\u53cd\u738b\u80af\u6069\u9084\u6c92\u6b7b\u5fc3\u3002\u4ed6\u548c\u9b54\u5973\u8cfd\u5c3c\u65af\u3001\u51a5\u7687\u4e39\u7279\u65af\u52fe\u7d50\uff0c\u60f3\u596a\u56de\u4e9e\u4e01\u7684\u738b\u5ea7\u3002\u6211\u9700\u8981\u80fd\u6253\u7684\u4eba\u66ff\u6211\u8ffd\u67e5\u7dda\u7d22\u3002\u300d</div>';
    QUESTS.forEach(function (q, i) {
      var k = keyOf(q, p), st = trialQStateFor(p, k), c = TRIAL_Q[k] || { reqs: [], rewards: [] }, reqs = c.reqs || [];
      var ok = reqs.every(function (r) { return have(r[0]) >= r[1]; });
      var s = st === 2 ? 'done' : !prevDone(i, p) ? 'lock' : (p.lv || 1) < q.lv ? 'lv' : st === 0 ? 'new' : ok ? 'ready' : 'active';
      var ext = (s === 'done' || s === 'ready' || s === 'active') ? U.extOf(k, rr) : { blocks: '', anc: {} };
      var reqH = reqs.map(function (r) { var d = DB.items[r[0]] || {}, hv = have(r[0]); return U.chip(r[0], d.n || r[0], 'text-sky-300', '<span class="' + (hv >= r[1] ? 'ok' : 'no') + '">' + Math.min(hv, r[1]) + '</span>/' + r[1]); }).join('');
      var rwH = (c.rewards || []).map(function (id) { var d = DB.items[id] || {}; return U.chip(id, d.n || id, U.colorOf(id), '', '', ext.anc[d.n] || ''); }).join('');
      var firstH = q.scrolls.map(function (x) { return U.chip(x[0], (DB.items[x[0]] || {}).n || x[0], U.colorOf(x[0]), '×' + x[1]); }).join('');
      var body = '<div class="alq-story">' + esc(q.story) + '</div><div class="alq-meta">\u5730\u9ede\uff1a<b>' + esc(q.map) + '</b>\uff08' + q.mobs.map(esc).join('\u3001') + '\uff09</div>'
        + U.row('\u9700\u6c42\uff1a', reqH) + U.row('\u734e\u52f5\uff1a', rwH) + U.row('\u9996\u6b21\u53e6\u9001\uff1a', firstH);
      h += '<div class="alq-ch s-' + s + '"><div class="alq-chh"><span class="alq-no">\u4e9e\u4e01\u7684\u9670\u5f71 ' + (i + 1) + '\uff0f' + n + '</span><span class="alq-cht">' + esc(q.title) + '</span><span class="alq-lv">Lv' + q.lv + '</span><span class="alq-badge s-' + (s === 'new' ? 'new' : s) + '">' + U.STN[s] + '</span></div>';
      if (s === 'done') h += '<details class="alq-more"><summary>\u56de\u9867\u9019\u4e00\u7ae0</summary>' + body + '</details>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      else {
        h += body + '<div class="alq-act">';
        if (s === 'lock') h += '<span class="alq-note">\u5b8c\u6210\u300c' + esc(QUESTS[i - 1].title) + '\u300d\u5f8c\u624d\u80fd\u63a5\u53d6\u3002</span>';
        else if (s === 'lv') h += '<span class="alq-warn">\u9700\u8981\u7b49\u7d1a ' + q.lv + ' \u4ee5\u4e0a\u624d\u80fd\u63a5\u53d6\u6b64\u4efb\u52d9\u3002</span>';
        else if (s === 'new') h += '<button class="btn bg-amber-800 hover:bg-amber-700 py-2 px-4 font-bold" onclick="trialQAccept(\'' + k + '\',\'' + rr + '\')">\u63a5\u53d6\u4efb\u52d9</button><span class="alq-note">\u63a5\u53d6\u5f8c\u64ca\u6bba\u6307\u5b9a\u602a\u7269 100% \u6389\u843d\u30fb\u7121\u6cd5\u5b58\u5165\u5009\u5eab</span>';
        else if (s === 'ready') h += '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-2 px-4 font-bold" onclick="trialQComplete(\'' + k + '\',\'' + rr + '\')">\u4ea4\u4ed8\u4efb\u52d9\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09</button>';
        else h += '<span class="alq-warn">\u5c1a\u672a\u5099\u9f4a\u3002</span><span class="alq-note">\u64ca\u6bba\u6307\u5b9a\u602a\u7269\u5fc5\u5b9a\u6389\u843d\uff0c\u96c6\u6eff\u70ba\u6b62\u3002</span>';
        h += '</div>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      }
      h += '</div>';
    });
    if (done === n) h += '<div class="alq-outro">\u300c\u8b1d\u8b1d\u4f60\u3002\u4e9e\u4e01\u6709\u500b\u53eb\u4f0a\u83c8\u7684\u544a\u5bc6\u8005\uff0c\u5979\u77e5\u9053\u80af\u6069\u85cf\u8eab\u7684\u5bc6\u5ba4\uff08\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff09\u5165\u53e3\u2014\u2014\u53bb\u627e\u5979\u5427\u3002\u300d</div>';
    div.innerHTML = h + '</div>';
  }
  function renderLeo(div) {
    var p = P(); if (!p || !div) return;
    var U = W.__afkLore && W.__afkLore.questUI;
    if (U) { try { renderLeoNew(div, p, U); return; } catch (e) { console.warn('[AFK-aden-quests] ui', e); } }
    var h = '<div class="text-sm space-y-2"><div class="text-slate-300">\u300c\u53cd\u738b\u80af\u6069\u9084\u6c92\u6b7b\u5fc3\u3002\u4ed6\u548c\u9b54\u5973\u8cfd\u5c3c\u65af\u3001\u51a5\u7687\u4e39\u7279\u65af\u52fe\u7d50\uff0c\u60f3\u596a\u56de\u4e9e\u4e01\u7684\u738b\u5ea7\u3002\u6211\u9700\u8981\u80fd\u6253\u7684\u4eba\u66ff\u6211\u8ffd\u67e5\u7dda\u7d22\u3002\u300d</div>';
    QUESTS.forEach(function (q, i) {
      var k = keyOf(q, p), st = trialQStateFor(p, k);
      h += '<div class="p-2 rounded border border-slate-700 bg-slate-900/40"><div class="font-bold text-amber-300">\u4e9e\u4e01\u7684\u9670\u5f71 ' + (i + 1) + '\uff0f' + QUESTS.length + '\u30fb' + esc(q.title) + '\uff08Lv' + q.lv + '\uff09</div>';
      h += '<div class="text-xs text-slate-400 my-1">' + esc(q.story) + '</div><div class="text-xs text-slate-400 mb-1">\u9996\u6b21\u5b8c\u6210\u53e6\u9001\uff1a' + q.scrolls.map(function (x) { return (DB.items[x[0]] || {}).n + ' ×' + x[1]; }).join('\u3001') + '</div><div class="text-xs text-slate-400 mb-1">\u5730\u9ede\uff1a' + esc(q.map) + '\uff08' + q.mobs.map(esc).join('\u3001') + '\uff09</div>';
      if (st !== 2 && !prevDone(i, p)) h += '<div class="text-xs text-slate-500">\u5b8c\u6210\u300c' + esc(QUESTS[i - 1].title) + '\u300d\u5f8c\u624d\u80fd\u63a5\u53d6\u3002</div></div>';
      else h += (typeof trialQHTML === 'function' ? trialQHTML(k, 'afkRenderLeo').replace(/\u2694\ufe0f \d+ \u7d1a\u8a66\u7149/, '\u4efb\u52d9\u9032\u5ea6').replace(/\u63a5\u53d6\u8a66\u7149\u4efb\u52d9/g, '\u63a5\u53d6\u4efb\u52d9').replace(/\u5b8c\u6210\u8a66\u7149\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09/g, '\u4ea4\u4ed8\u4efb\u52d9\uff08\u7372\u5f97\u5168\u90e8\u734e\u52f5\uff09').replace(/\u8a66\u7149/g, '\u4efb\u52d9') : '') + '</div>';
    });
    if (QUESTS.every(function (q) { return trialQStateFor(p, keyOf(q, p)) === 2; })) h += '<div class="text-xs text-fuchsia-300">\u300c\u8b1d\u8b1d\u4f60\u3002\u4e9e\u4e01\u6709\u500b\u53eb\u4f0a\u83c8\u7684\u544a\u5bc6\u8005\uff0c\u5979\u77e5\u9053\u80af\u6069\u85cf\u8eab\u7684\u5bc6\u5ba4\uff08\u8b00\u53db\u8005\u7684\u4f4e\u8a9e\uff09\u5165\u53e3\u2014\u2014\u53bb\u627e\u5979\u5427\u3002\u300d</div>';
    div.innerHTML = h + '</div>';
  }
  W.afkRenderLeo = renderLeo;

  
  var scrollFor = function (d) { return d && d.type === 'wpn' ? 'scroll_weapon_b' : 'scroll_armor_b'; };
  var MAXEN = 9;
  var listGear = function () {
    var p = P(), out = []; if (!p) return out;
    Object.keys(p.eq || {}).forEach(function (s) { var it = p.eq[s], d = it && DB.items[it.id]; if (d && d.afkZomg) out.push({ it: it, d: d, eq: true }); });
    (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id]; if (d && d.afkZomg) out.push({ it: it, d: d, eq: false }); });
    return out;
  };
  var cntOf = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s, i) { return s + (i && i.id === id && !i.lock ? Math.max(1, Number(i.cnt) || 1) : 0); }, 0) : 0; };
  function zomgEnhance(uid) {
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    var g = listGear().filter(function (x) { return x.it.uid === uid; })[0]; if (!g) return { ok: false, msg: '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099\u3002' };
    var en = Number(g.it.en) || 0; if (en >= MAXEN) return { ok: false, msg: '\u5df2\u7d93\u662f +' + MAXEN + '\uff08\u6700\u9ad8\uff09\u3002' };
    var sid = scrollFor(g.d); if (cntOf(sid) < 1) return { ok: false, msg: '\u6c92\u6709' + (DB.items[sid] || {}).n + '\u3002' };
    questConsumeId(sid, 1);
    var add = 1;   
    g.it.en = Math.min(MAXEN, en + Math.max(1, add));
    try { if (g.eq && typeof calcStats === 'function') calcStats(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = '\u4f50\u59c6\u683c\u7528\u795d\u798f\u7684\u5377\u8ef8\u6572\u4e86\u5e7e\u4e0b\uff1a' + g.d.n + ' +' + en + ' \u2192 +' + g.it.en + '\u3002';
    sys('<span class="text-amber-200">' + esc(msg) + '</span>');
    return { ok: true, msg: msg, en: g.it.en };
  }
  function renderZomg(div) {
    var p = P(); if (!p || !div) return;
    var gs = listGear();
    var h = '<div class="text-sm space-y-2"><div class="text-slate-300">\u300c\u8fd1\u885b\u7684\u88dd\u5099\u662f\u6211\u6253\u7684\uff0c\u5225\u62ff\u5916\u9762\u90a3\u4e9b\u4f86\u8def\u4e0d\u660e\u7684\u5377\u8ef8\u4e82\u6572\u3002\u62ff\u795d\u798f\u7684\u5377\u8ef8\u4f86\uff0c\u6211\u4fdd\u8b49\u4e0d\u6703\u58de\u3002\u300d</div>'
      + '<div class="text-xs text-slate-400">\u4e9e\u4e01\u8fd1\u885b\u88dd\u5099\u5b89\u5b9a\u503c +9\u3001\u6700\u9ad8 +9\uff1b\u6bcf\u6b21\u6d88\u8017 1 \u5f35\u795d\u798f\u7684\u5f37\u5316\u5377\u8ef8\uff08\u6b66\u5668\u7528\u795d\u798f\u6b66\u6372\u3001\u9632\u5177\u7528\u795d\u798f\u9632\u6372\uff09\uff0c\u6bcf\u6b21\u56fa\u5b9a +1\u3001\u4e0d\u6703\u5931\u6557\u3002\u6301\u6709\uff1a\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8 <b>' + cntOf('scroll_weapon_b') + '</b>\uff5c\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8 <b>' + cntOf('scroll_armor_b') + '</b></div>';
    if (!gs.length) h += '<div class="text-xs text-slate-500">\u4f60\u8eab\u4e0a\u6c92\u6709\u4e9e\u4e01\u8fd1\u885b\u88dd\u5099\uff08\u5411\u8fd1\u885b\u968a\u9577 \u96f7\u6b50\u63a5\u300c\u4e9e\u4e01\u7684\u9670\u5f71\u300d\u4efb\u52d9\u53d6\u5f97\uff09\u3002</div>';
    gs.forEach(function (g) {
      var en = Number(g.it.en) || 0, sid = scrollFor(g.d), can = en < MAXEN && cntOf(sid) > 0;
      h += '<div class="flex items-center gap-2 p-2 rounded border border-slate-700 bg-slate-900/40"><span class="flex-1"><b class="text-amber-200">+' + en + ' ' + esc(g.d.n) + '</b>' + (g.eq ? ' <small class="text-emerald-300">\uff08\u88dd\u5099\u4e2d\uff09</small>' : '') + '</span>'
        + '<button class="btn py-1 px-3 font-bold" data-zomg="' + esc(g.it.uid) + '"' + (can ? '' : ' disabled') + '>' + (en >= MAXEN ? '\u5df2\u9054 +9' : (g.d.type === 'wpn' ? '\u7528\u795d\u798f\u6b66\u6372\u5f37\u5316' : '\u7528\u795d\u798f\u9632\u6372\u5f37\u5316')) + '</button></div>';
    });
    div.innerHTML = h + '</div>';
    div.onclick = function (e) { var b = e.target.closest('[data-zomg]'); if (!b || b.disabled) return; var r = zomgEnhance(b.getAttribute('data-zomg')); if (!r.ok) sys('<span class="text-red-400">' + esc(r.msg) + '</span>'); renderZomg(div); };
  }
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try {
        var div = document.getElementById('interaction-content');
        if (div && npcId === 'npc_aden_leo') { div.onclick = null; renderLeo(div); }
        else if (div && npcId === 'npc_zomg') renderZomg(div);
      } catch (e) { console.warn('[AFK-aden-quests] ui', e); }
      return r;
    };
  }
  
  var isZ = function (uid) { try { var p = P(); var it = (p.inv || []).find(function (i) { return i.uid === uid; }) || Object.values(p.eq || {}).find(function (e) { return e && e.uid === uid; }); var d = it && DB.items[it.id]; return !!(d && d.afkZomg); } catch (e) { return false; } };
  var deny = function () { sys('<span class="text-amber-300">\u4e9e\u4e01\u8fd1\u885b\u88dd\u5099\u53ea\u80fd\u5728\u4e9e\u4e01\u7684\u300c\u4f50\u59c6\u683c\u300d\u7528\u795d\u798f\u7684\u5f37\u5316\u5377\u8ef8\u5f37\u5316\u3002</span>'); };
  ['showEnhanceOptions', 'doEnhance'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (uid) { if (isZ(uid)) { deny(); return false; } return o.apply(this, arguments); };
  });
  if (typeof W._qeCanSelect === 'function') { var oQe = W._qeCanSelect; W._qeCanSelect = function (d) { if (d && d.afkZomg) return false; return oQe.apply(this, arguments); }; }

  
  var setCount = function (p) { var n = 0; Object.keys((p && p.eq) || {}).forEach(function (s) { var it = p.eq[s]; if (it && SET_IDS.indexOf(it.id) >= 0) n++; }); return n; };
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { var n = setCount(p); if (n >= 5) p.mhp = (p.mhp || 0) + 100; if (n >= 6) p.mhp = (p.mhp || 0) + 100; });
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () { var r = oRe.apply(this, arguments); try { var p = P(); if (p && p.d && setCount(p) >= 5) { p.d.extraDmg = (p.d.extraDmg || 0) + 1; p.d.extraHit = (p.d.extraHit || 0) + 1; p.d.mr = (p.d.mr || 0) + 5; if (setCount(p) >= 6) { p.d.extraDmg += 1; p.d.extraHit += 1; ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { p.d[k] = (p.d[k] || 0) + 10; }); } } } catch (e) {} return r; };
  }

  W.AFK_ADEN_QUESTS = { quests: QUESTS, keyOf: keyOf, setIds: SET_IDS, weapons: Object.keys(WPN), clsWeapon: CLS_WPN, enhance: zomgEnhance, renderLeo: renderLeo, renderZomg: renderZomg, setCount: setCount, maxEn: MAXEN };
  console.log('[AFK-aden-quests] \u5df2\u555f\u7528\uff1a\u4e9e\u4e01\u7684\u9670\u5f71 55\uff5e80 \u7d1a\u4efb\u52d9\u3001\u4f50\u59c6\u683c\u795d\u798f\u5f37\u5316');
})();

}catch(e){try{console.error("[pack] afk-aden-quests.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
