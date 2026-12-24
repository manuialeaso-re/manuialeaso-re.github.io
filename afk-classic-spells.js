

(function () {
  'use strict';
  
  try { if (!window.__afkCoreSrc) window.__afkCoreSrc = { recomputeStats: typeof recomputeStats === 'function' ? String(recomputeStats) : '' }; } catch (e) {}
  var W = window;
  if (typeof DB === 'undefined' || !DB.skills || !DB.items) return;
  if (W.__afkClassicSpells) return; W.__afkClassicSpells = true;
  var N = function (v) { return Number(v) || 0; };
  var T = function () { return (typeof state !== 'undefined' && state) ? N(state.ticks) : 0; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var log = function (h, k) { try { logCombat(h, k || 'magic'); } catch (e) {} };
  var col = function (m) { try { return getMobColor(m.lv); } catch (e) { return ''; } };
  var allies = function () { try { return GiranPartyView.combatAllies().filter(function (a) { return a; }); } catch (e) { var p = P(); return (p && p.allies) || []; } };
  var knows = function (e, sid) { return !!(e && e.skills && e.skills.indexOf(sid) >= 0); };

  
  var SK = {
    
    sk_cls_masstele:   { n: '\u96c6\u9ad4\u50b3\u9001\u8853', type: 'manual', tier: 9, reqM: 36, mp: 50, mEff: 'teleport', desc: '\u5168\u968a\u7acb\u523b\u8f49\u5f80\u4e0b\u4e00\u7fa4\u602a\uff0c\u51b7\u537b 30 \u79d2\u3002' },
    sk_cls_potfrost:   { n: '\u85e5\u6c34\u971c\u5316\u8853', type: 'atk', tier: 9, reqM: 36, mp: 45, dmgType: 'magic', ele: 'water', target: 'all', status: { kind: 'afkPotFrost', force: true, dur: 20 }, noRecastStatus: 'afkPotFrost', desc: '\u7bc4\u570d\u5167\u6575\u4eba\u5fc5\u5b9a\u547d\u4e2d\uff1a\u524d 5 \u79d2 HP \u5b8c\u5168\u4e0d\u80fd\u6062\u5fa9\uff0c\u4e4b\u5f8c 15 \u79d2 HP \u6062\u5fa9\u6e1b\u534a\uff1b\u671f\u9593 AC +150\uff08\u8ddf\u6c61\u6fc1\u4e4b\u6c34\u4e00\u6a23\uff09\uff0c\u53ef\u4ee5\u548c\u6c61\u6fc1\u4e4b\u6c34\u758a\u52a0\u3002' },
    sk_cls_greatreveal:{ n: '\u5f37\u529b\u7121\u6240\u9041\u5f62\u8853', type: 'buff', tier: 9, reqM: 36, mp: 40, dur: 640, noRefresh: true, desc: '\u5718\u968a\u5149\u74b0\uff1a\u5168\u968a\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u547d\u4e2d +8\uff0c\u6253\u96b1\u8eab\u7684\u602a\u5fc5\u4e2d\uff0c\u6301\u7e8c 640 \u79d2\u3002' },
    sk_cls_ultrarez:   { n: '\u7d42\u6975\u8fd4\u751f\u8853', type: 'passive', tier: 10, reqM: 40, desc: '\u88ab\u52d5\uff1a\u4f60\u5012\u4e0b\u6642\u76f4\u63a5\u6eff\u8840\u6eff\u9b54\u5fa9\u6d3b\uff1b\u968a\u54e1\u5012\u4e0b\u6642\u4e5f\u6703\u88ab\u4f60\u76f4\u63a5\u4ee5\u6eff\u8840\u6eff\u9b54\u6551\u8d77\u3002\u51b7\u537b 600 \u79d2\uff08\u4f60\u548c\u968a\u54e1\u5171\u7528\uff09\u3002' },
    sk_cls_massslow:   { n: '\u96c6\u9ad4\u7de9\u901f\u8853', type: 'atk', tier: 10, reqM: 40, mp: 60, dmgType: 'magic', target: 'all', status: { kind: 'slow', pbase: 150, dur: 30 }, noRecastStatus: 'slow', desc: '\u7bc4\u570d\u5167\u5168\u90e8\u6575\u4eba\u7de9\u901f 30 \u79d2\uff0c\u982d\u76ee 15 \u79d2\uff1b\u6b21\u5143\uff08\u7ad9\u7acb\uff09\u6a21\u5f0f\u4e0b\u6240\u6709\u6575\u4eba\u7684\u653b\u64ca\u901f\u5ea6\u518d\u6e1b\u7de9 200%\uff08\u653b\u64ca\u9593\u9694\u8b8a 3 \u500d\uff09\u3002' },
    sk_cls_polymorph:  { n: '\u8b8a\u5f62\u8853', type: 'atk', tier: 9, reqM: 36, mp: 40, dmgType: 'magic', status: { kind: 'afkFrog', pbase: 120, dur: 5 }, noRecastStatus: 'afkFrog', desc: '\u628a\u4e00\u540d\u6575\u4eba\u8b8a\u6210\u9752\u86d9 5 \u79d2\uff0c\u671f\u9593\u4e0d\u80fd\u653b\u64ca\u3001\u4e0d\u80fd\u65bd\u6cd5\uff1b\u5c0d\u982d\u76ee\u6539\u6210 AC +50\u3001\u9b54\u9632 \u221250\uff0c\u6301\u7e8c 30 \u79d2\u3002' },
    sk_cls_createwpn:  { n: '\u5275\u9020\u9b54\u6cd5\u6b66\u5668', type: 'buff', tier: 10, reqM: 40, mp: 50, dur: 1800, d: { extraDmg: 3, extraHit: 3 }, desc: '\u4e3b\u624b\u6b66\u5668 30 \u5206\u9418\u5167\u50b7\u5bb3 +3\u3001\u547d\u4e2d +3\uff1b\u6bcf\u6b21\u7269\u7406\u653b\u64ca\u547d\u4e2d\u518d\u8ffd\u52a0\u4e00\u6bb5\u7b49\u65bc\u8a72\u6b21\u50b7\u5bb3 150% \u7684\u7121\u5c6c\u6027\u50b7\u5bb3\u3002' },
    
    sk_cls_eledown:    { n: '\u5f31\u5316\u5c6c\u6027', type: 'atk', tier: 4, reqE: 40, mp: 30, dmgType: 'magic', status: { kind: 'afkEleDown', pbase: 150, dur: 30 }, noRecastStatus: 'afkEleDown', desc: '\u76ee\u6a19\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\u56db\u5c6c\u6027\u6297\u6027 \u221220\uff0c\u6301\u7e8c 30 \u79d2\u3002' },
    sk_cls_firebreath: { n: '\u70c8\u708e\u6c23\u606f', type: 'buff', tier: 4, reqE: 40, mp: 40, dur: 1200, reqEle: 'fire', d: { meleeDmg: 3, meleeHit: 3 }, desc: '\u5718\u968a\u5149\u74b0\uff1a\u4f60\u6216\u4efb\u4e00\u968a\u54e1\u7dad\u6301\uff0c\u5168\u968a\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +3\u3001\u8fd1\u8ddd\u96e2\u547d\u4e2d +3\u3002' },
    sk_cls_windshackle:{ n: '\u98a8\u4e4b\u67b7\u9396', type: 'atk', tier: 5, reqE: 50, mp: 30, dmgType: 'magic', ele: 'wind', reqEle: 'wind', status: { kind: 'afkShackle', pbase: 150, dur: 16 }, noRecastStatus: 'afkShackle', desc: '\u76ee\u6a19\u653b\u64ca\u901f\u5ea6 \u221225%\uff0c\u6301\u7e8c 16 \u79d2\u3002' },
    sk_cls_lifecall:   { n: '\u751f\u547d\u547c\u559a', type: 'manual', tier: 5, reqE: 50, mp: 60, reqEle: 'water', mEff: 'afkLifeCall', desc: '\u5fa9\u6d3b\u4e00\u540d\u5012\u4e0b\u7684\u50ad\u5175\u4e26\u88dc\u6eff HP\uff0c\u51b7\u537b 60 \u79d2\u3002\u5b78\u6703\u5f8c\u6709\u50ad\u5175\u5012\u4e0b\u6642\u6703\u81ea\u52d5\u65bd\u653e\u3002' },
    
    sk_cls_inspire:    { n: '\u6fc0\u52f5\u58eb\u6c23', type: 'buff', label: '\u589e\u76ca', cat: 'royal', reqRoy: 55, mp: 30, dur: 640, noRefresh: true, desc: '\u5718\u968a\u5149\u74b0\uff1a\u5168\u968a\u653b\u64ca\u901f\u5ea6 +10%\uff0c\u6301\u7e8c 640 \u79d2\u3002' },
    sk_cls_impact:     { n: '\u885d\u64ca\u58eb\u6c23', type: 'buff', label: '\u589e\u76ca', cat: 'royal', reqRoy: 60, mp: 30, dur: 640, noRefresh: true, desc: '\u5718\u968a\u5149\u74b0\uff1a\u5168\u968a\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u7206\u64ca\u7387 +5%\uff0c\u6301\u7e8c 640 \u79d2\u3002' },
    sk_cls_cover:      { n: '\u63f4\u8b77\u76df\u53cb', type: 'manual', label: '\u8f14\u52a9', cat: 'royal', reqRoy: 45, mp: 30, mEff: 'afkCover', desc: '\u50ad\u5175\u5168\u90e8\u56de\u5230\u4f60\u8eab\u908a\uff0c\u5404\u56de\u5fa9 20% HP\uff0c\u51b7\u537b 60 \u79d2\u3002\u5b78\u6703\u5f8c\u6709\u50ad\u5175 HP \u4f4e\u65bc\u4e00\u534a\u6642\u6703\u81ea\u52d5\u65bd\u653e\u3002' },
    
    sk_cls_darkblind:  { n: '\u6697\u9ed1\u76f2\u5492', type: 'atk', tier: 2, reqD: 30, mp: 25, dmgType: 'magic', target: 'all', status: { kind: 'afkDarkBlind', pbase: 120, dur: 5 }, noRecastStatus: 'afkDarkBlind', desc: '\u7bc4\u570d\u5167\u6575\u4eba\u5931\u660e 5 \u79d2\uff0c\u671f\u9593\u4e0d\u80fd\u653b\u64ca\u3001\u4e0d\u80fd\u65bd\u6cd5\uff0c\u982d\u76ee\u7121\u6548\u3002' },
    
    sk_cls_illucrit:   { n: '\u66b4\u64ca', type: 'buff', tier: 1, reqI: 10, mp: 10, dur: 15, noRefresh: true, desc: '15 \u79d2\u5167\u7684\u4e0b\u4e00\u4e0b\u7269\u7406\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca\uff1b\u7528\u6389\u6216\u6642\u9593\u5230\u4e4b\u5f8c\u624d\u80fd\u518d\u65bd\u653e\u3002' },
    sk_cls_wpnbreak:   { n: '\u6b66\u5668\u7834\u58de\u8005', type: 'atk', tier: 3, reqI: 30, mp: 30, dmgType: 'magic', status: { kind: 'afkWpnBreak', pbase: 150, dur: 20 }, noRecastStatus: 'afkWpnBreak', desc: '\u76ee\u6a19\u7684\u7269\u7406\u653b\u64ca\u529b \u221215%\uff0c\u6301\u7e8c 20 \u79d2\u3002' },
    
    sk_cls_shockskin:  { n: '\u885d\u64ca\u4e4b\u819a', type: 'passive', tier: 2, reqDk: 30, desc: '\u88ab\u52d5\uff1a\u88ab\u8fd1\u8ddd\u96e2\u653b\u64ca\u6253\u5230\u6642\uff0c10% \u6a5f\u7387\u8b93\u5c0d\u65b9\u6688\u7729 2 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09\u3002' },
    sk_cls_icebreath:  { n: '\u5bd2\u51b0\u5674\u5410', type: 'atk', tier: 3, reqDk: 45, mp: 0, hpCost: 25, dmgType: 'magic', ele: 'water', target: 'all', multiDmg: [[7, 9]], status: { kind: 'freeze', force: true, pct: 15, dur: 3 }, desc: '\u5c0d\u5168\u90e8\u6575\u4eba\u9020\u6210\u6c34\u5c6c\u6027\u50b7\u5bb3\uff0c15% \u6a5f\u7387\u51b0\u51cd 3 \u79d2\uff08\u982d\u76ee\u4e0d\u6703\u88ab\u51b0\u51cd\uff09\u3002' }
  };
  
  var SI = 'assets/state-icons/', SKI = 'assets/icons/skills/';
  var ICON = {
    
    sk_cls_masstele: SKI + '\u96c6\u9ad4\u50b3\u9001\u8853.png', sk_cls_darkblind: SKI + '\u6697\u9ed1\u76f2\u5492.png', sk_cls_potfrost: SKI + '\u85e5\u6c34\u971c\u5316\u8853.png',
    sk_cls_greatreveal: SKI + '\u5f37\u529b\u7121\u6240\u9041\u5f62\u8853.png', sk_cls_ultrarez: SKI + '\u7d42\u6975\u8fd4\u751f\u8853.png', sk_cls_massslow: SKI + '\u96c6\u9ad4\u7de9\u901f\u8853.png',
    sk_cls_polymorph: SKI + '\u8b8a\u5f62\u8853.png', sk_cls_createwpn: SKI + '\u5275\u9020\u9b54\u6cd5\u6b66\u5668.png', sk_cls_eledown: SKI + '\u5f31\u5316\u5c6c\u6027.png',
    sk_cls_windshackle: SKI + '\u98a8\u4e4b\u67b7\u9396.png', sk_cls_lifecall: SKI + '\u751f\u547d\u547c\u559a.png', sk_cls_cover: SKI + '\u63f4\u8b77\u76df\u53cb.png',
    
    sk_cls_firebreath: SKI + '\u70c8\u708e\u6c23\u606f.png', sk_cls_inspire: SKI + '\u6fc0\u52f5\u58eb\u6c23.png', sk_cls_impact: SKI + '\u885d\u64ca\u58eb\u6c23.png',
    sk_cls_wpnbreak: SKI + '\u6b66\u5668\u7834\u58de\u8005.png', sk_cls_shockskin: SKI + '\u885d\u64ca\u4e4b\u819a.png',
    sk_cls_illucrit: SKI + '\u66b4\u64ca.png', sk_cls_icebreath: SKI + '\u5bd2\u51b0\u5674\u5410.png'
  };
  Object.keys(ICON).forEach(function (id) { if (SK[id]) SK[id].img = ICON[id]; });
  Object.keys(SK).forEach(function (id) { if (!DB.skills[id]) DB.skills[id] = SK[id]; });
  
  try { if (DB.skills.sk_soul_up) { DB.skills.sk_soul_up.dur = 1200; DB.skills.sk_soul_up.effTxt = 'HP\u3001MP \u4e0a\u9650 +50%'; DB.skills.sk_soul_up.img = SKI + '\u9748\u9b42\u6607\u83ef_\u539f\u7248.png'; } } catch (e) {}

  
  var BK = {
    bk_cls_masstele:    ['\u9b54\u6cd5\u66f8(\u96c6\u9ad4\u50b3\u9001\u8853)', 120000, 'sk_cls_masstele'],
    bk_cls_potfrost:    ['\u9b54\u6cd5\u66f8(\u85e5\u6c34\u971c\u5316\u8853)', 120000, 'sk_cls_potfrost'],
    bk_cls_greatreveal: ['\u9b54\u6cd5\u66f8(\u5f37\u529b\u7121\u6240\u9041\u5f62\u8853)', 120000, 'sk_cls_greatreveal'],
    bk_cls_ultrarez:    ['\u9b54\u6cd5\u66f8(\u7d42\u6975\u8fd4\u751f\u8853)', 250000, 'sk_cls_ultrarez'],
    bk_cls_massslow:    ['\u9b54\u6cd5\u66f8(\u96c6\u9ad4\u7de9\u901f\u8853)', 250000, 'sk_cls_massslow'],
    bk_cls_polymorph:   ['\u9b54\u6cd5\u66f8(\u8b8a\u5f62\u8853)', 120000, 'sk_cls_polymorph'],
    bk_cls_createwpn:   ['\u9b54\u6cd5\u66f8(\u5275\u9020\u9b54\u6cd5\u6b66\u5668)', 250000, 'sk_cls_createwpn'],
    bk_cls_eledown:     ['\u7cbe\u9748\u6c34\u6676(\u5f31\u5316\u5c6c\u6027)', 30000, 'sk_cls_eledown'],
    bk_cls_firebreath:  ['\u7cbe\u9748\u6c34\u6676(\u70c8\u708e\u6c23\u606f)', 30000, 'sk_cls_firebreath'],
    bk_cls_windshackle: ['\u7cbe\u9748\u6c34\u6676(\u98a8\u4e4b\u67b7\u9396)', 60000, 'sk_cls_windshackle'],
    bk_cls_lifecall:    ['\u7cbe\u9748\u6c34\u6676(\u751f\u547d\u547c\u559a)', 60000, 'sk_cls_lifecall'],
    bk_cls_inspire:     ['\u9b54\u6cd5\u66f8(\u6fc0\u52f5\u58eb\u6c23)', 12400, 'sk_cls_inspire'],
    bk_cls_impact:      ['\u9b54\u6cd5\u66f8(\u885d\u64ca\u58eb\u6c23)', 12400, 'sk_cls_impact'],
    bk_cls_cover:       ['\u9b54\u6cd5\u66f8(\u63f4\u8b77\u76df\u53cb)', 12400, 'sk_cls_cover'],
    bk_cls_darkblind:   ['\u9ed1\u6697\u7cbe\u9748\u6c34\u6676(\u6697\u9ed1\u76f2\u5492)', 2500, 'sk_cls_darkblind'],
    bk_cls_illucrit:    ['\u8a18\u61b6\u6c34\u6676(\u66b4\u64ca)', 1800, 'sk_cls_illucrit'],
    bk_cls_wpnbreak:    ['\u8a18\u61b6\u6c34\u6676(\u6b66\u5668\u7834\u58de\u8005)', 10800, 'sk_cls_wpnbreak'],
    bk_cls_shockskin:   ['\u9f8d\u9a0e\u58eb\u66f8\u677f(\u885d\u64ca\u4e4b\u819a)', 10800, 'sk_cls_shockskin'],
    bk_cls_icebreath:   ['\u9f8d\u9a0e\u58eb\u66f8\u677f(\u5bd2\u51b0\u5674\u5410)', 43200, 'sk_cls_icebreath']
  };
  var II = 'assets/icons/items/';
  var OWN_BOOK = ['\u9b54\u6cd5\u66f8(\u96c6\u9ad4\u50b3\u9001\u8853)', '\u9b54\u6cd5\u66f8(\u85e5\u6c34\u971c\u5316\u8853)', '\u9b54\u6cd5\u66f8(\u5f37\u529b\u7121\u6240\u9041\u5f62\u8853)', '\u9b54\u6cd5\u66f8(\u7d42\u6975\u8fd4\u751f\u8853)', '\u9b54\u6cd5\u66f8(\u96c6\u9ad4\u7de9\u901f\u8853)', '\u9b54\u6cd5\u66f8(\u8b8a\u5f62\u8853)',
    '\u9b54\u6cd5\u66f8(\u5275\u9020\u9b54\u6cd5\u6b66\u5668)', '\u9b54\u6cd5\u66f8(\u63f4\u8b77\u76df\u53cb)', '\u7cbe\u9748\u6c34\u6676(\u5f31\u5316\u5c6c\u6027)', '\u7cbe\u9748\u6c34\u6676(\u98a8\u4e4b\u67b7\u9396)', '\u7cbe\u9748\u6c34\u6676(\u751f\u547d\u547c\u559a)',
    '\u7cbe\u9748\u6c34\u6676(\u70c8\u708e\u6c23\u606f)', '\u9b54\u6cd5\u66f8(\u6fc0\u52f5\u58eb\u6c23)', '\u9b54\u6cd5\u66f8(\u885d\u64ca\u58eb\u6c23)', '\u8a18\u61b6\u6c34\u6676(\u66b4\u64ca)', '\u8a18\u61b6\u6c34\u6676(\u6b66\u5668\u7834\u58de\u8005)', '\u9f8d\u9a0e\u58eb\u66f8\u677f(\u885d\u64ca\u4e4b\u819a)', '\u9f8d\u9a0e\u58eb\u66f8\u677f(\u5bd2\u51b0\u5674\u5410)'];
  var BOOK_IMG = function (n) {   
    if (OWN_BOOK.indexOf(n) >= 0) return II + n + '.png';
    if (/^\u9b54\u6cd5\u66f8/.test(n)) return II + '\u9b54\u6cd5\u66f8(\u96c6\u9ad4\u50b3\u9001\u8853).png';
    if (/^\u7cbe\u9748\u6c34\u6676/.test(n)) return II + '\u7cbe\u9748\u6c34\u6676(\u70c8\u708e\u6b66\u5668).png';
    if (/^\u9ed1\u6697\u7cbe\u9748\u6c34\u6676/.test(n)) return II + '\u9ed1\u6697\u7cbe\u9748\u6c34\u6676(\u71c3\u71d2\u9b25\u5fd7).png';
    if (/^\u8a18\u61b6\u6c34\u6676/.test(n)) return II + '\u8a18\u61b6\u6c34\u6676(\u5fc3\u9748\u7834\u58de).png';
    if (/^\u9f8d\u9a0e\u58eb\u66f8\u677f/.test(n)) return II + '\u9f8d\u9a0e\u58eb\u66f8\u677f(\u5ca9\u6f3f\u5674\u5410).png';
    return '';
  };
  Object.keys(BK).forEach(function (id) {
    if (DB.items[id]) return;
    var b = BK[id], sk = DB.skills[b[2]];
    DB.items[id] = { type: 'skillbk', n: b[0], p: b[1], sk: b[2], gachaWeight: 0, d: '\u5c01\u5b58\u8457\u539f\u7248\u9b54\u6cd5\u300c' + sk.n + '\u300d\u7684\u5967\u7955\uff0c\u53ea\u6709\u982d\u76ee\u8eab\u4e0a\u624d\u627e\u5f97\u5230\u3002', img: BOOK_IMG(b[0]) };
  });

  
  var HI = 0.5, LO = 1;
  var DROPS = {
    bk_cls_masstele:    [['\u5927\u9b54\u6cd5\u5e2b \u6b50\u6797', HI], ['\u5927\u9b54\u6cd5\u5e2b \u54c8\u6c40', HI]],
    bk_cls_potfrost:    [['\u5361\u58eb\u67cf', HI], ['\u9808\u66fc', HI], ['\u6b7b\u4ea1\u9a0e\u58eb', HI], ['\u5409\u723e\u5854\u65af', HI]],
    bk_cls_greatreveal: [['\u5922\u9b58', HI], ['\u8b8a\u5f62\u602a\u9996\u9818', HI]],
    bk_cls_ultrarez:    [['\u9ed1\u9577\u8005', HI], ['\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001', HI], ['\u9577\u8001\u6703\u8b70', HI]],
    bk_cls_massslow:    [['\u9577\u8001\uff0e\u5df4\u6d1b\u65af', HI], ['\u51b0\u4e4b\u5973\u738b', HI]],
    bk_cls_polymorph:   [['\u8b8a\u5f62\u602a\u9996\u9818', HI]],
    bk_cls_createwpn:   [['\u9ed1\u6697\u5927\u6cd5\u5e2b \u54c8\u6c40', HI]],
    bk_cls_eledown:     [['\u5fb7\u96f7\u514b', LO], ['\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b', LO], ['\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b', LO], ['\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b', LO], ['\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b', LO]],
    bk_cls_firebreath:  [['\u4f0a\u5f17\u5229\u7279', LO], ['\u706b\u9f8d\u7684\u96f7\u6b50', LO]],
    bk_cls_windshackle: [['\u5409\u723e\u5854\u65af', LO], ['\u9577\u8001\uff0e\u5df4\u9678\u5fb7', LO], ['\u707d\u5384\u7684\u98a8\u7cbe\u9748\u738b', LO]],
    bk_cls_lifecall:    [['\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b', LO], ['\u7834\u6ec5\u7684\u6c34\u7cbe\u9748\u738b', LO]],
    bk_cls_inspire:     [['\u98db\u9f8d', HI], ['\u9f8d\u4e4b\u8c37\u7684\u53e4\u8001\u98db\u9f8d', HI]],
    bk_cls_impact:      [['\u4e0d\u6b7b\u9ce5', HI], ['\u51b0\u4e4b\u5973\u738b', HI]],
    bk_cls_cover:       [['\u53cd\u738b\u80af\u6069', HI], ['\u66b4\u8d70\u7684\u53e4\u4ee3\u9ad8\u5d19', HI]],
    bk_cls_darkblind:   [['\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b', LO]],
    bk_cls_illucrit:    [['\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54', LO]],
    bk_cls_wpnbreak:    [['\u6b6a\u66f2\u7684\u5409\u5b89\u5c3c', LO]],
    bk_cls_shockskin:   [['\u9ed1\u9c57\u7684\u5e7c\u9f8d', LO], ['\u65b7\u528d\u7684\u9f8d\u9a0e\u58eb', LO]],
    bk_cls_icebreath:   [['\u7834\u6ec5\u7684\u6cd5\u5229\u6602', LO], ['\u6cd5\u5229\u6602', LO]]
  };
  if (typeof MOB_DROPS !== 'undefined') Object.keys(DROPS).forEach(function (bk) {
    DROPS[bk].forEach(function (r) {
      var list = MOB_DROPS[r[0]] || (MOB_DROPS[r[0]] = []);
      if (!list.some(function (e) { return e && e[0] === bk; })) list.push([bk, r[1]]);
    });
  });
  W.__afkClassicSpellDrops = DROPS;
  
  
  
  var finalName = function (n) {
    var id = null; Object.keys(DB.mobs).some(function (k) { var m = DB.mobs[k]; if (m && m.n === n && m.boss) { id = k; return true; } return false; });
    var seen = {}, last = n;
    while (id && DB.mobs[id] && DB.mobs[id].transformTo && !seen[id]) { seen[id] = 1; id = DB.mobs[id].transformTo; if (DB.mobs[id] && DB.mobs[id].n) last = DB.mobs[id].n; }
    return last;
  };
  var sweepDrops = function () {
    try {
      if (typeof MOB_DROPS === 'undefined' || !DB || !DB.mobs) return;
      var own = {};
      Object.keys(DROPS).forEach(function (bk) { DROPS[bk].forEach(function (r) { own[finalName(r[0]) + '|' + bk] = r[1]; }); });
      Object.keys(MOB_DROPS).forEach(function (n) {
        var a = MOB_DROPS[n]; if (!Array.isArray(a)) return;
        for (var i = a.length - 1; i >= 0; i--) {
          var id = a[i] && a[i][0];
          if (typeof id === 'string' && id.indexOf('bk_cls_') === 0 && !own[n + '|' + id]) a.splice(i, 1);
        }
      });
      Object.keys(own).forEach(function (k) {
        var j = k.lastIndexOf('|'), n = k.slice(0, j), bk = k.slice(j + 1);
        var list = MOB_DROPS[n] || (MOB_DROPS[n] = []);
        if (!list.some(function (e) { return e && e[0] === bk; })) list.push([bk, own[k]]);
      });
    } catch (e) {}
  };
  document.addEventListener('DOMContentLoaded', sweepDrops);   
  W.addEventListener('load', function () { sweepDrops(); setTimeout(sweepDrops, 5000); setTimeout(sweepDrops, 30000); });

  
  var AURAS = ['sk_cls_greatreveal', 'sk_cls_firebreath', 'sk_cls_inspire', 'sk_cls_impact'];
  try { AURAS.forEach(function (s) { if (TEAM_AURA_SKILLS.indexOf(s) < 0) TEAM_AURA_SKILLS.push(s); }); } catch (e) {}
  
  var leader = null;
  var auraOn = function (sid, who) {
    if (who && who.buffs && N(who.buffs[sid]) > 0) return true;
    if (leader && leader !== who && leader.buffs && N(leader.buffs[sid]) > 0 && !leader.dead) return true;
    try { return _teamAuraHas(sid, who); } catch (e) { return false; }
  };
  
  function auraStats(actor) {
    var d = actor && actor.d; if (!d || actor.classicMode) return;
    if (auraOn('sk_cls_greatreveal', actor)) { d.meleeHit = N(d.meleeHit) + 8; d.rangedHit = N(d.rangedHit) + 8; }
    
    if (!(actor.buffs && N(actor.buffs.sk_cls_firebreath) > 0) && auraOn('sk_cls_firebreath', actor)) { d.meleeDmg = N(d.meleeDmg) + 3; d.meleeHit = N(d.meleeHit) + 3; }
    if (auraOn('sk_cls_inspire', actor)) { d.atkSpdPct = N(d.atkSpdPct) + 10; if (d.aspd > 0) d.aspd = d.aspd / 1.1; if (d.aspdOff > 0) d.aspdOff = d.aspdOff / 1.1; }
    if (auraOn('sk_cls_impact', actor)) { d.meleeCrit = N(d.meleeCrit) + 5; d.rangedCrit = N(d.rangedCrit) + 5; d.magicCrit = N(d.magicCrit) + 5; }
  }
  var oRe = W.recomputeStats;
  if (typeof oRe === 'function') {
    W.recomputeStats = function () { try { if (typeof _recomputingAlly === 'undefined' || !_recomputingAlly) leader = P(); } catch (e) {} var r = oRe.apply(this, arguments); try { auraStats(P()); } catch (e) {} return r; };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  var auraSig = '';
  function auraTick() {
    var sig = AURAS.map(function (s) { var p = P(); return auraOn(s, p) ? '1' : '0'; }).join('');
    if (sig === auraSig) return;
    auraSig = sig;
    try { calcStats(); } catch (e) {}
    allies().forEach(function (a) { try { if (!a._downed && typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} });
  }

  
  var KINDS = { afkFrog: '\u8b8a\u6210\u9752\u86d9', afkDarkBlind: '\u6697\u9ed1\u5931\u660e', afkPotFrost: '\u85e5\u6c34\u971c\u5316', afkEleDown: '\u5c6c\u6027\u5f31\u5316', afkShackle: '\u98a8\u4e4b\u67b7\u9396', afkWpnBreak: '\u6b66\u5668\u7834\u58de', afkMassSlow: '\u96c6\u9ad4\u7de9\u901f' };
  try { Object.keys(KINDS).forEach(function (k) { STATUS_NAME[k] = KINDS[k]; }); } catch (e) {}
  try { ['afkDarkBlind'].forEach(function (k) { if (BOSS_IMMUNE.indexOf(k) < 0) BOSS_IMMUNE.push(k); }); var bi = BOSS_IMMUNE.indexOf('afkFrog'); if (bi >= 0) BOSS_IMMUNE.splice(bi, 1); } catch (e) {}
  var freeMode = function () { try { var G = W.GiranCombat; return !!(G && G.inWorld() && G.field && G.field.ready()); } catch (e) { return false; } };
  var POLY = { ac: 50, mr: 50, dur: 300 }, PF_AC = 150;
  var ensureKinds = function (s) { if (s) Object.keys(KINDS).forEach(function (k) { if (!(k in s)) s[k] = 0; }); return s; };
  var oNew = W.newMobStatus;
  if (typeof oNew === 'function') { W.newMobStatus = function () { return ensureKinds(oNew.apply(this, arguments)); }; try { (0, eval)('newMobStatus = window.newMobStatus'); } catch (e) {} }
  var oApply = W.applyMobStatus;
  if (typeof oApply === 'function') {
    W.applyMobStatus = function (m, st, skillName) {
      if (m && m.boss && st && st.kind === 'afkDarkBlind') { try { log('<span class="' + col(m) + '">' + m.n + '</span> \u662f\u982d\u76ee\uff0c' + (skillName || '\u9019\u500b\u6cd5\u8853') + '\u6c92\u6709\u6548\u679c\u3002', 'miss'); } catch (e) {} return; }
      
      if (m && m.boss && st && st.kind === 'afkFrog') {
        if (!(m._afkPolyUntil > T())) { m.ac = N(m.ac) + POLY.ac; m.mr = N(m.mr) - POLY.mr; }
        m._afkPolyUntil = T() + POLY.dur;
        log('<span class="' + col(m) + '">' + m.n + '</span> \u88ab\u8b8a\u5f62\u8853\u626d\u66f2\u4e86\u5f62\u9ad4\uff1aAC +' + POLY.ac + '\u3001\u9b54\u9632 \u2212' + POLY.mr + '\uff0c\u6301\u7e8c 30 \u79d2\u3002');
        return;
      }
      if (m && st && KINDS[st.kind]) { if (!m.st) m.st = (typeof newMobStatus === 'function') ? newMobStatus() : {}; ensureKinds(m.st); }
      var r = oApply.apply(this, arguments);
      try {
        
        if (m && m.boss && st && st.kind === 'slow' && skillName === '\u96c6\u9ad4\u7de9\u901f\u8853' && m.st && m.st.slow > 150) m.st.slow = 150;
        
        if (m && st && st.kind === 'slow' && skillName === '\u96c6\u9ad4\u7de9\u901f\u8853' && m.st && m.st.slow > 0 && !freeMode()) { ensureKinds(m.st); m.st.afkMassSlow = Math.max(N(m.st.afkMassSlow), m.st.slow); }
        if (m && m.st && st && st.kind === 'afkPotFrost' && m.st.afkPotFrost > 0) {
          if (!m._afkPfSaved) { m._afkPfSaved = { nbr: !!m._noBossRegen, rh: m.regenHp || 0 }; } m._noBossRegen = true; m.regenHp = 0;
          m._afkPfStop = T() + 50;   
          if (!m._afkPfAc) { m.ac = N(m.ac) + PF_AC; m._afkPfAc = true; }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('applyMobStatus = window.applyMobStatus'); } catch (e) {}
  }
  var oDis = W.mobActDisabled;
  if (typeof oDis === 'function') {
    W.mobActDisabled = function (m) { if (m && m.st && (N(m.st.afkFrog) > 0 || N(m.st.afkDarkBlind) > 0)) return true; return oDis.apply(this, arguments); };
    try { (0, eval)('mobActDisabled = window.mobActDisabled'); } catch (e) {}
  }
  var oMst = W.processMobStatusTick;
  if (typeof oMst === 'function') {
    W.processMobStatusTick = function (m) {
      try {
        var s = m && m.st;
        if (s) {
          Object.keys(KINDS).forEach(function (k) { if (s[k] > 0) s[k]--; });
          if (m._afkPfSaved && (!(s.afkPotFrost > 0) || T() >= N(m._afkPfStop))) { m._noBossRegen = m._afkPfSaved.nbr; m.regenHp = m._afkPfSaved.rh; delete m._afkPfSaved; }
          if (m._afkPfAc && !(s.afkPotFrost > 0)) { m.ac = N(m.ac) - PF_AC; m._afkPfAc = false; }
          if (m._afkPolyUntil && T() >= m._afkPolyUntil) { m.ac = N(m.ac) - POLY.ac; m.mr = N(m.mr) + POLY.mr; m._afkPolyUntil = 0; }
          
          var keep = 1;
          if (s.afkMassSlow > 0) keep /= 3;
          if (s.afkShackle > 0) keep *= 0.75;
          if (keep < 1 && m._atkCd !== undefined && Math.random() < 1 - keep) m._atkCd++;
        }
      } catch (e) {}
      return oMst.apply(this, arguments);
    };
    try { (0, eval)('processMobStatusTick = window.processMobStatusTick'); } catch (e) {}
  }
  
  var oAttr = W.magicAttrDefense;
  if (typeof oAttr === 'function') {
    W.magicAttrDefense = function (target, ele) {
      if (target && target.st && N(target.st.afkEleDown) > 0 && ['fire', 'water', 'wind', 'earth'].indexOf(ele) >= 0) {
        var d = target.d || target, key = ele === 'fire' ? 'resFire' : ele === 'water' ? 'resWater' : ele === 'wind' ? 'resWind' : 'resEarth';
        var raw = N(d[key]) - 20, eff = (typeof effResistPct === 'function') ? effResistPct(raw) : raw;
        return Math.max(0, Math.min(1, eff / 100));
      }
      return oAttr.apply(this, arguments);
    };
    try { (0, eval)('magicAttrDefense = window.magicAttrDefense'); } catch (e) {}
  }

  
  
  var takenMods = W.__afkTakenMods = W.__afkTakenMods || [];
  takenMods.push(function (ent, mob, kind) {
    try {
      if (kind === 'magic' || !mob) return 1;
      if (!mob.boss && mob.curHp > 0 && knows(ent, 'sk_cls_shockskin') && !/\u5f13|\u5c04\u624b|\u5f29|\u6295\u64f2|\u72d9\u64ca|\u69cd\u624b/.test(mob.n || '') && Math.random() < 0.10) {
        if (!mob.st) mob.st = newMobStatus();
        mob.st.stun = Math.max(N(mob.st.stun), 20);
        log('<span class="text-sky-300">\u3010\u885d\u64ca\u4e4b\u819a\u3011</span><span class="' + col(mob) + '">' + mob.n + '</span> \u88ab\u53cd\u9707\u5f97\u6688\u7729\u4e86 2 \u79d2\u3002');
      }
      if (mob.st && N(mob.st.afkWpnBreak) > 0) return 0.85;
    } catch (e) {}
    return 1;
  });

  
  var critReady = function (e) { return e && e.buffs && N(e.buffs.sk_cls_illucrit) > 0 && e._afkCritArmed; };
  var critDone = { g: false, s: false };
  
  var magicWpn = function (e, r) {
    try { if (e && e.buffs && N(e.buffs.sk_cls_createwpn) > 0 && r && r.hit !== false && N(r.dmg) > 0) { var add = Math.floor(N(r.dmg) * 1.5); r.dmg = N(r.dmg) + add; r.afkMagicWpn = add; } } catch (x) {}
  };
  var hookCrit = function () {
    var g = W.getPhysicalDmg;
    if (typeof g === 'function' && !critDone.g) { critDone.g = true;
      var f = function () {
        var p = P(), a = Array.prototype.slice.call(arguments), use = critReady(p) && !(p && p._allyName);
        if (use) a[7] = true;
        var r = g.apply(this, a);
        if (use && r && r.hit !== false) p._afkCritArmed = false;
        if (p && !p._allyName) magicWpn(p, r);
        return r;
      };
      f.__afkCls = true; W.getPhysicalDmg = f; try { (0, eval)('getPhysicalDmg = window.getPhysicalDmg'); } catch (e) {}
    }
    var s = W.allyStrikeRoll;
    if (typeof s === 'function' && !critDone.s) { critDone.s = true;
      var f2 = function (ally, t, opts) {
        var use = critReady(ally);
        if (use) { opts = Object.assign({}, opts || {}, { forceCrit: true }); }
        var r = s.call(this, ally, t, opts);
        if (use && r && r.hit) ally._afkCritArmed = false;
        magicWpn(ally, r);
        return r;
      };
      f2.__afkCls = true; W.allyStrikeRoll = f2; try { (0, eval)('allyStrikeRoll = window.allyStrikeRoll'); } catch (e) {}
    }
  };
  hookCrit(); W.addEventListener('load', hookCrit);
  function critTick(e) {
    if (!e || !e.buffs) return;
    var on = N(e.buffs.sk_cls_illucrit) > 0;
    if (on && !e._afkCritSeen) { e._afkCritSeen = true; e._afkCritArmed = true; }
    if (!on) { e._afkCritSeen = false; e._afkCritArmed = false; }
  }

  
  var CD = { sk_cls_masstele: 300, sk_cls_lifecall: 600, sk_cls_cover: 600 };
  function mpCost(sk) { var p = P(); try { return p.d.getMpCost(sk.mp, sk.tier); } catch (e) { return N(sk.mp); } }
  function canUse(sid, quiet) {
    var p = P(), sk = DB.skills[sid]; if (!p || !sk || p.dead || !knows(p, sid)) return false;
    if (p.statuses && (p.statuses.silence > 0 || p.statuses.magicseal > 0 || p.statuses.stun > 0 || p.statuses.freeze > 0 || p.statuses.stone > 0 || p.statuses.sleep > 0 || p.statuses.paralyze > 0)) { if (!quiet) try { logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u65bd\u6cd5\u3002'); } catch (e) {} return false; }
    var need; try { need = skillReqLv(sk, sid); } catch (e) { need = undefined; }
    if (need === undefined || p.lv < need) { if (!quiet) try { logSys('\u7b49\u7d1a\u4e0d\u8db3\uff0c\u7121\u6cd5\u4f7f\u7528\u6b64\u6280\u80fd\u3002'); } catch (e) {} return false; }
    if (sk.reqEle && p.elfEle !== sk.reqEle) { if (!quiet) try { logSys('\u5c6c\u6027\u4e0d\u7b26\uff0c\u7121\u6cd5\u4f7f\u7528\u6b64\u6280\u80fd\u3002'); } catch (e) {} return false; }
    if (N(p.manualCd && p.manualCd[sid]) > 0) { if (!quiet) try { logSys('\u6280\u80fd\u51b7\u537b\u4e2d\u3002'); } catch (e) {} return false; }
    if (N(p.mp) < mpCost(sk)) { if (!quiet) try { logSys('MP \u4e0d\u8db3\u3002'); } catch (e) {} return false; }
    return true;
  }
  function pay(sid) { var p = P(), sk = DB.skills[sid]; p.mp -= mpCost(sk); if (!p.manualCd) p.manualCd = {}; p.manualCd[sid] = CD[sid]; try { calcStats(); updateUI(); } catch (e) {} }
  function lifeCall(quiet) {
    if (!canUse('sk_cls_lifecall', quiet)) return false;
    var a = allies().filter(function (x) { return x._downed; })[0];
    if (!a) { if (!quiet) try { logSys('\u6c92\u6709\u5012\u4e0b\u7684\u50ad\u5175\u3002'); } catch (e) {} return false; }
    pay('sk_cls_lifecall');
    try { _reviveAllyDone(a, '\u751f\u547d\u547c\u559a'); } catch (e) { a._downed = false; }
    a.curHp = a.mhp || a.curHp;
    log('<span class="text-emerald-300 font-bold">\u751f\u547d\u547c\u559a\uff01</span>' + (a._allyName || '\u50ad\u5175') + ' \u88ab\u751f\u547d\u4e4b\u529b\u559a\u56de\uff0cHP \u5168\u6eff\u3002', 'heal');
    return true;
  }
  function cover(quiet) {
    if (!canUse('sk_cls_cover', quiet)) return false;
    var list = allies().filter(function (x) { return !x._downed && N(x.curHp) > 0; });
    if (!list.length) { if (!quiet) try { logSys('\u6c92\u6709\u53ef\u63f4\u8b77\u7684\u50ad\u5175\u3002'); } catch (e) {} return false; }
    pay('sk_cls_cover');
    list.forEach(function (a) { a.curHp = Math.min(N(a.mhp), N(a.curHp) + Math.floor(N(a.mhp) * 0.2)); });
    log('<span class="text-amber-300 font-bold">\u63f4\u8b77\u76df\u53cb\uff01</span>\u50ad\u5175\u5168\u90e8\u56de\u5230\u4f60\u8eab\u908a\uff0c\u5404\u56de\u5fa9 20% HP\u3002', 'heal');
    return true;
  }
  var oManual = W.manualCast;
  if (typeof oManual === 'function') {
    W.manualCast = function (skId) {
      if (skId === 'sk_cls_lifecall') { lifeCall(false); return; }
      if (skId === 'sk_cls_cover') { cover(false); return; }
      var r = oManual.apply(this, arguments);
      try { var p = P(); if (skId === 'sk_cls_masstele' && p && p.manualCd && N(p.manualCd[skId]) > 0) p.manualCd[skId] = CD.sk_cls_masstele; } catch (e) {}
      return r;
    };
    try { (0, eval)('manualCast = window.manualCast'); } catch (e) {}
  }

  
  var REZ_CD = 6000;
  var rezReady = function () { var p = P(); return p && knows(p, 'sk_cls_ultrarez') && N(p._afkUltraRezAt) <= T(); };
  var oKill = W.killPlayer;
  if (typeof oKill === 'function') {
    W.killPlayer = function () {
      var p = P();
      try {
        var duel = (typeof pvpArenaDeathExempt === 'function') && pvpArenaDeathExempt();
        if (p && !p.dead && !duel && rezReady()) {
          p._afkUltraRezAt = T() + REZ_CD;
          p.hp = p.mhp; p.mp = p.mmp;
          log('<span class="text-yellow-300 font-bold">\u7d42\u6975\u8fd4\u751f\u8853 \u767c\u52d5\uff01\u4f60\u5012\u4e0b\u7684\u77ac\u9593\u4ee5\u6eff\u8840\u6eff\u9b54\u91cd\u65b0\u7ad9\u8d77\u3002</span>', 'heal');
          try { if (typeof playSelfFx === 'function') playSelfFx('\u8fd4\u751f\u8853'); } catch (e) {}
          try { updateUI(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oKill.apply(this, arguments);
    };
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  }
  function rezAllies() {
    var p = P(); if (!p || p.dead || !rezReady()) return;
    var a = allies().filter(function (x) { return x._downed; })[0]; if (!a) return;
    p._afkUltraRezAt = T() + REZ_CD;
    try { _reviveAllyDone(a, '\u7d42\u6975\u8fd4\u751f\u8853'); } catch (e) { a._downed = false; }
    a.curHp = a.mhp || a.curHp; a.mp = a.mmp || a.mp;
    log('<span class="text-yellow-300 font-bold">\u7d42\u6975\u8fd4\u751f\u8853 \u767c\u52d5\uff01</span>' + (a._allyName || '\u50ad\u5175') + ' \u4ee5\u6eff\u8840\u6eff\u9b54\u91cd\u65b0\u7ad9\u8d77\u3002', 'heal');
  }

  
  var tickDone = false;
  var hookTick = function () {
    var o = W.tick; if (typeof o !== 'function' || tickDone) return; tickDone = true;
    var f = function () {
      
      var half = null;
      try { var ms = (typeof mapState !== 'undefined' && mapState.mobs) || []; for (var i = 0; i < ms.length; i++) { var mm = ms[i]; if (mm && !mm._dead && mm.st && mm.st.afkPotFrost > 0 && !mm._afkPfSaved) (half || (half = [])).push([mm, N(mm.curHp)]); } } catch (e) {}
      var r = o.apply(this, arguments);
      try { if (half) half.forEach(function (x) { var mm = x[0], d = N(mm.curHp) - x[1]; if (d > 0 && !mm._dead && mm.curHp < mm.hp) mm.curHp = x[1] + Math.ceil(d / 2); }); } catch (e) {}
      try {
        var p = P(); if (!p || p.dead) return r;
        critTick(p); allies().forEach(critTick);
        if (T() % 10 === 0) {
          auraTick();
          
          if (N(p.buffs && p.buffs.sk_cls_greatreveal) > 0 && N(p.buffs.sk_reveal) < N(p.buffs.sk_cls_greatreveal)) p.buffs.sk_reveal = p.buffs.sk_cls_greatreveal;
          rezAllies();
          if (allies().some(function (x) { return x._downed; })) lifeCall(true);
          if (allies().some(function (x) { return !x._downed && N(x.curHp) > 0 && N(x.curHp) < N(x.mhp) * 0.5; })) cover(true);
        }
      } catch (e) {}
      return r;
    };
    f.__afkCls = true; W.tick = f; try { (0, eval)('tick = window.tick'); } catch (e) {}
  };
  hookTick(); W.addEventListener('load', hookTick);
})();
