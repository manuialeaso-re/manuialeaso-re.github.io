

(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, K = W.__afkNpcKit, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'dimrelic', name: '\u6b21\u5143\u907a\u7269', group: '\u904a\u6232\u5167\u5bb9', desc: '180 \u4ef6\u6b21\u5143\u907a\u7269\uff08+3 \u5957\u88dd\u3001+5 \u907a\u7269\u7d55\u6280\uff09\u8207\u56db\u9f8d\u5c08\u5c6c\u7684\u6b21\u5143\u6642\u7a7a\u6b66\u5668' });
  if (T && !T.enabled('dimrelic')) return;
  if (typeof DB === 'undefined' || !DB.items || !K) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = K.esc, sys = function (h) { try { logSys(h); } catch (e) {} }, clog = function (h) { try { if (L && L.clog) L.clog(h); else logSys(h); } catch (e) {} };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var cnt = function (id) { return typeof questCountId === 'function' ? questCountId(id) : 0; };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var IMG = 'assets/icons/items/', CRYSTAL = 'afk_dim_crystal', DUST = 'afk_alien_dust', STARDUST = 'afk_star_dust', BLOOD = 'afk_blood_dia', MIRROR = 'afk_rd_mirror', FRAG = 'afk_rd_dfrag', SCALE = 'afk_rd_scale';
  
  var XCRY = 'afk_dim_xcrystal', TMIR = 'afk_time_mirror', MERGE = 'afk_merge_dust', LSTONE = 'afk_dimlib_stone';
  var COST = { craft: 500, en: [200, 300, 400, 500, 1000], mir: [0, 0, 1, 0, 5], rate: [100, 80, 60, 40, 100], synth: { star: 1000, blood: 100 }, merge: { split: 1000, blood: 5000 }, lstone: 100, reroll: 1 };

  
  var CH = [
    ['\u6b21\u5143\u88c2\u9699', 'rift', '\u300c\u73fe\u5728\uff0c\u5979\u5728\u770b\u4f60\u3002\u300d'], ['\u7e2b\u53e3', 'rift', '\u300c\u2026\u2026\u9084\u5dee\u4e00\u91dd\u3002\u300d'], ['\u7121\u76e1\u7684\u5b88\u9580\u8005', 'rift', '\u300c\u518d\u5f80\u4e0b\uff0c\u5c31\u6c92\u6709\u9580\u4e86\u3002\u300d'], ['\u8c61\u7259\u5854\u7684\u55ac', 'rift', '\u300c\u9019\u6247\u9580\u53ea\u80fd\u5f9e\u5916\u9762\u958b\u3002\u300d'],
    ['\u661f\u8755\u8005 \u827e\u65af\u5d14\u4e9e', 'crit', '\u300c\u661f\u661f\u9023\u6210\u7dda\u7684\u6642\u5019\uff0c\u5c31\u6709\u4eba\u8981\u5206\u958b\u3002\u300d'], ['\u589c\u661f', 'crit', '\u300c\u6211\u5011\u66fe\u7d93\u4e5f\u662f\u5149\u3002\u300d'], ['\u641c\u5c0b\u4e4b\u5149', 'crit', '\u300c\u627e\u5230\u4f60\u4e86\u3002\u300d'], ['\u76e3\u8996\u4e4b\u773c', 'crit', '\u300c\u770b\u898b\u4e86\uff0c\u5c31\u8981\u88c1\u6c7a\u3002\u300d'],
    ['\u6c34\u4e4b\u7cbe\u9748 \u8cfd\u5c3c\u65af', 'heal', '\u300c\u6c34\u6703\u8a18\u5f97\u3002\u300d'], ['\u6c34\u9f8d \u6cd5\u5229\u6602', 'heal', '\u300c\u6bcd\u89aa\u2026\u2026\u88ab\u5149\u5207\u958b\u4e86\u3002\u300d'], ['\u6700\u65e9\u7684\u90a3\u4e00\u9ede\u5149', 'heal', '\u300c\u6211\u539f\u672c\u53ea\u662f\u60f3\u7167\u4eae\u4e00\u9ede\u9ede\u5730\u65b9\u3002\u300d'], ['\u516b\u6b72\u7684\u963f\u65af\u6cf0', 'heal', '\u300c\u9019\u9846\u77f3\u982d\u662f\u85cd\u8272\u7684\u3002\u300d'],
    ['\u6bb7\u6d77\u85a9', 'true', '\u300c\u6211\u9700\u8981\u3002\u300d'], ['\u53cd\u738b \u80af\u6069', 'true', '\u300c\u6211\u7b54\u61c9\u904e\u8981\u4f5c\u8b49\u3002\u300d'], ['\u51a5\u7687\u4e39\u7279\u65af', 'true', '\u300c\u4fe1\u4ef0\u662f\u6700\u5f8c\u4e00\u7e37\u5149\u3002\u300d'], ['\u7b2c\u4e8c\u4e16\u7684\u4f60', 'true', '\u300c\u4f60\u53c8\u56de\u4f86\u4e86\u3002\u300d'],
    ['\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1', 'boss', '\u300c\u865f\u89d2\u5439\u4e86\u5e7e\u5343\u5e74\uff0c\u6211\u4e5f\u7d2f\u4e86\u3002\u300d'], ['\u5929\u68af\u5b88\u885b', 'boss', '\u300c\u5929\u68af\u53ea\u5f80\u4e0a\u3002\u300d'], ['\u5730\u9f8d \u5b89\u5854\u745e\u65af', 'boss', '\u300c\u5927\u5730\u4e0d\u6703\u5fd8\u8a18\u3002\u300d'], ['\u706b\u9f8d \u5df4\u62c9\u5361\u65af', 'boss', '\u300c\u706b\u6703\u8aaa\u771f\u8a71\u3002\u300d'],
    ['\u6642\u4e4b\u86c0\u87f2', 'stack', '\u300c\u5494\u5693\u3001\u5494\u5693\u3001\u5494\u5693\u3002\u300d'], ['\u7b2c\u4e00\u4e16\u7684\u4f60', 'stack', '\u300c\u2026\u2026\u5225\u56de\u982d\u770b\u5929\u4e0a\u7684\u5149\u3002\u300d'], ['\u9577\u8001\u6703\u8b70', 'stack', '\u300c\u6211\u5011\u6295\u7968\u6c7a\u5b9a\u4e86\u4f60\u7684\u6b7b\u3002\u300d'], ['\u547c\u558a\u8005', 'stack', '\u300c\u518d\u5927\u8072\u4e00\u9ede\u3002\u300d'],
    ['\u6620\u7167\u8005 \u7c73\u83c8', 'mirror', '\u300c\u93e1\u5b50\u88e1\u7684\u4f60\u6bd4\u8f03\u8aa0\u5be6\u3002\u300d'], ['\u4f60\u7684\u5012\u5f71', 'mirror', '\u300c\u6211\u624d\u662f\u5148\u7ad9\u5728\u9019\u88e1\u7684\u90a3\u500b\u3002\u300d'], ['\u5b88\u9580\u5f71', 'mirror', '\u300c\u7a97\u5916\u662f\u51ac\u81f3\u7684\u591c\u3002\u300d'], ['\u98a8\u9f8d \u6797\u5fb7\u62dc\u723e', 'mirror', '\u300c\u98a8\u5f9e\u4e0d\u505c\u7559\u3002\u300d'],
    ['\u7194\u5ca9\u6316\u6398\u8005 \u535a\u683c', 'fire', '\u300c\u518d\u6df1\u4e00\u9ede\uff0c\u5c31\u662f\u5fc3\u81df\u3002\u300d'], ['\u71c3\u71fc\u7684\u7926\u5de5', 'fire', '\u300c\u947d\u6a5f\u4e0d\u80fd\u505c\u3002\u300d'], ['\u56db\u5927\u8ecd\u738b', 'fire', '\u300c\u738b\u51a0\u662f\u71d2\u7d05\u7684\u9435\u3002\u300d'], ['\u9ed1\u6697\u5927\u6cd5\u5e2b \u54c8\u6c40', 'fire', '\u300c\u4f60\u8eab\u4e0a\u7684\u6642\u9593\u662f\u5012\u8457\u6d41\u7684\u3002\u300d'],
    ['\u6df1\u6df5\u7684\u5927\u738b\u70cf\u8cca', 'ink', '\u300c\uff08\u58a8\u5728\u6c34\u88e1\u6563\u958b\u4e86\uff09\u300d'], ['\u65b7\u6389\u7684\u89f8\u624b', 'ink', '\u300c\uff08\u9084\u5728\u52d5\uff09\u300d'], ['\u4ea1\u9748\u8239\u9577', 'ink', '\u300c\u9019\u8258\u8239\u4e0d\u9760\u5cb8\u3002\u300d'], ['\u88c2\u75d5\u7684\u7aba\u8996\u8005', 'ink', '\u300c\u6211\u5f9e\u7e2b\u88e1\u770b\u4e86\u4f60\u5f88\u4e45\u3002\u300d'],
    ['\u505c\u64fa\u4e4b\u4e3b \u514b\u7f85\u8afe\u65af\u5854', 'speed', '\u300c\u6642\u9593\u662f\u6211\u505c\u4e0b\u4f86\u7684\u3002\u300d'], ['\u93fd\u8755\u7684\u9418\u5320', 'speed', '\u300c\u9019\u5ea7\u9418\u6162\u4e86\u4e00\u5343\u5e74\u3002\u300d'], ['\u9418\u64fa\u5b88\u885b', 'speed', '\u300c\u5de6\u3001\u53f3\u3001\u5de6\u3001\u53f3\u3002\u300d'], ['\u4f0a\u5a03\u7684\u9396\u93c8', 'speed', '\u300c\u9019\u4e0d\u662f\u6211\u7684\u6c34\u3002\u300d']
  ];
  
  
  var TH_N = { cmd: '\u6307\u63ee', guard: '\u5b88\u8b77', holy: '\u8056\u5149', range: '\u9060\u5c04', spell: '\u6cd5\u8853', venom: '\u6bd2\u5f71', smash: '\u91cd\u64ca', weak: '\u5f31\u9ede', phantom: '\u5e7b\u8c61', blood: '\u8840\u5492', pet: '\u540c\u4f34', rift: '\u88c2\u9699' };
  var THEMES = ['cmd', 'guard', 'holy', 'range', 'spell', 'venom', 'smash', 'weak', 'phantom', 'blood', 'pet', 'rift'];
  var TH = {
    cmd: [[['\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +4%', ['mercOut', 0.04]], ['\u4f60\u6253\u7684\u76ee\u6a19\u88ab\u300c\u96c6\u706b\u300d5 \u79d2\uff1a\u5168\u968a\u5c0d\u7260\u7684\u50b7\u5bb3 +10%', ['focusMark', 5, 0.10]]],
      [['\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u22124%', ['mercTaken', 0.04]], ['\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%', ['partyTaken', 0.06]]],
      [['\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +2%', ['partyOut', 0.02]], ['\u6bcf 30 \u79d2\uff0c\u5168\u968a 8 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +15%', ['rally', 30, 8, 0.15]]]],
    guard: [[['\u50b7\u5bb3\u6e1b\u514d +6', ['stat', 'dr', 6]], ['\u88ab\u653b\u64ca\u6642 8% \u6a5f\u7387\u53cd\u64ca\uff0c\u9020\u6210\u8a72\u6b21\u50b7\u5bb3\u7684 150%', ['counter', 0.08, 1.5]]],
      [['\u53d7\u5230\u7684\u50b7\u5bb3 \u22122%', ['taken', 0.02, '']], ['\u55ae\u6b21\u53d7\u5230\u8d85\u904e\u6700\u5927 HP 20% \u7684\u50b7\u5bb3\u6642\uff0c\u8a72\u6b21 \u221230%\uff0820 \u79d2\u51b7\u537b\uff09', ['bigHit', 0.2, 0.3, 20]]],
      [['\u6700\u5927 HP +3%', ['stat', 'mhpPct', 3]], ['HP \u4f4e\u65bc 30% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%', ['taken', 0.15, 'low30']]]],
    holy: [[['\u5438\u8840 2%', ['leech', 0.02]], ['\u5168\u968a\uff08\u542b\u50ad\u5175\uff09\u6bcf 10 \u79d2\u56de\u5fa9 2% HP', ['regenParty', 0.02, 10]]],
      [['\u53d7\u5230\u7684\u6cbb\u7642 +5%', ['healIn', 0.05]], ['\u6bcf 10 \u79d2\u56de\u5fa9 3% HP', ['regen', 0.03, 10]]],
      [['\u6253\u5012\u602a\u7269\u56de\u5fa9 2% HP', ['killHeal', 0.02]], ['\u5168\u968a\u53d7\u5230\u7684\u6cbb\u7642 +10%', ['partyHealIn', 0.10]]]],
    range: [[['\u9060\u8ddd\u96e2\u50b7\u5bb3 +5%', ['out', 0.05, 'ranged']], ['\u547d\u4e2d\u6642 5% \u6a5f\u7387\u518d\u5c04\u4e00\u6b21\uff0c\u518d\u5c04\u51fa\u7684\u90a3\u4e00\u767c 50% \u6a5f\u7387\u518d\u5c04\u4e00\u6b21', ['copy', 0.05], ['copyChain', 0.5]]],
      [['\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u22124%', ['mDR', 0.04]], ['\u8ff4\u907f +5\u3001\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3\u518d \u22126%', ['stat', 'er', 5], ['mDR', 0.06]]],
      [['\u547d\u4e2d +4', ['stat', 'hit', 4]], ['\u7206\u64ca\u50b7\u5bb3 +20%', ['stat', 'critDmg', 20]]]],
    spell: [[['\u9b54\u6cd5\u50b7\u5bb3 +5%', ['out', 0.05, 'magic']], ['\u65bd\u6cd5\u9593\u9694 \u22128%\u3001\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3 +20%', ['cast', 0.08], ['stat', 'magicCritDmg', 20]]],
      [['\u9b54\u9632 +10', ['stat', 'mr', 10]], ['\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22128%', ['magTaken', 0.08]]],
      [['\u6bcf 30 \u79d2\u56de\u5fa9 5% MP', ['mp', 0.05, 30]], ['\u6bcf 30 \u79d2\u518d\u56de\u5fa9 10% MP\u3001\u65bd\u6cd5\u9593\u9694 \u22123%', ['mp', 0.10, 30], ['cast', 0.03]]]],
    venom: [[['\u547d\u4e2d\u6642 5% \u6a5f\u7387\u4e2d\u6bd2\uff08\u6bcf\u79d2\u8a72\u6b21\u50b7\u5bb3 20%\uff0c5 \u79d2\uff09', ['poison', 0.05, 0.2, 5]], ['\u4e2d\u6bd2\u6700\u591a\u758a 3 \u5c64', ['poisonStack', 3]]],
      [['\u8ff4\u907f +3', ['stat', 'er', 3]], ['\u53d7\u5230\u653b\u64ca\u6642 8% \u6a5f\u7387\u5b8c\u5168\u8ff4\u907f', ['dodge', 0.08]]],
      [['\u5c0d\u6709\u6e1b\u76ca\u7684\u76ee\u6a19\u50b7\u5bb3 +4%', ['out', 0.04, 'debuff']], ['\u5c0d\u6709\u6e1b\u76ca\u7684\u76ee\u6a19\u50b7\u5bb3 +10%', ['out', 0.10, 'debuff']]]],
    smash: [[['\u7206\u64ca\u50b7\u5bb3 +10%', ['stat', 'critDmg', 10]], ['\u6bcf\u7b2c 5 \u6b21\u653b\u64ca\u50b7\u5bb3 ×2.5', ['everyN', 5, 2.5]]],
      [['HP \u4f4e\u65bc 30% \u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%', ['taken', 0.06, 'low30']], ['HP \u4f4e\u65bc 30% \u6642\u9020\u6210\u7684\u50b7\u5bb3 +20%', ['out', 0.20, 'selfLow30']]],
      [['\u9020\u6210\u7684\u50b7\u5bb3 +2%', ['out', 0.02, '']], ['\u5c0d HP \u4f4e\u65bc 30% \u7684\u76ee\u6a19\u50b7\u5bb3 +15%', ['out', 0.15, 'low30']]]],
    weak: [[['\u5c0d\u982d\u76ee\u50b7\u5bb3 +4%', ['out', 0.04, 'boss']], ['\u982d\u76ee HP \u4f4e\u65bc 50% \u6642\u5c0d\u5b83\u50b7\u5bb3 +15%', ['out', 0.15, 'bossLow']]],
      [['\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22123%', ['taken', 0.03, 'boss']], ['\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22128%\u3001\u9b54\u9632 +15', ['taken', 0.08, 'boss'], ['stat', 'mr', 15]]],
      [['\u540c\u4e00\u96bb\u76ee\u6a19\u6bcf\u6253 10 \u4e0b\u50b7\u5bb3 +1%\uff08\u6700\u591a +10%\uff09', ['same', 0.10]], ['\u540c\u4e00\u76ee\u6a19\u7684\u52a0\u6210\u4e0a\u9650 +10%', ['same', 0.10]]]],
    phantom: [[['\u547d\u4e2d\u6642 3% \u6a5f\u7387\u8907\u88fd\u8a72\u6b21\u50b7\u5bb3\u4e00\u6b21', ['copy', 0.03]], ['\u8907\u88fd\u51fa\u7684\u90a3\u4e00\u64ca 50% \u6a5f\u7387\u518d\u8907\u88fd\u4e00\u6b21', ['copyChain', 0.5]]],
      [['\u53d7\u5230\u7684\u50b7\u5bb3\u53cd\u5f48 3%\uff08\u771f\u5be6\u50b7\u5bb3\uff09', ['reflect', 0.03]], ['\u53d7\u5230\u7684\u50b7\u5bb3\u53cd\u5f48 8%\uff1b\u300c\u731c\u5fcc\u300d\u53d7\u5230\u653b\u64ca\u6642 2% \u6a5f\u7387\uff0c\u653b\u64ca\u8005 2 \u79d2\u5167\u7121\u6cd5\u653b\u64ca\uff08\u982d\u76ee 0.5 \u79d2\uff09', ['reflect', 0.08], ['doubt', 0.02]]],
      [['\u6688\u7729\u3001\u51cd\u7d50\u7684\u6642\u9593 \u221215%', ['cc', 0.15]], ['\u6bcf 30 \u79d2\u8b93\u5168\u9ad4\u6575\u4eba\u6688\u7729 1.5 \u79d2\uff08\u982d\u76ee 0.3 \u79d2\uff09', ['massStun', 30, 1.5, 0.3]]]],
    blood: [[['\u5438\u8840 3%', ['leech', 0.03]], ['HP \u4f4e\u65bc 50% \u6642\u9020\u6210\u7684\u50b7\u5bb3 +12%', ['out', 0.12, 'selfLow50']]],
      [['\u6700\u5927 HP +4%', ['stat', 'mhpPct', 4]], ['\u53d7\u5230\u7684\u50b7\u5bb3\u6709 5% \u5b58\u8d77\u4f86\uff0c\u52a0\u5728\u4f60\u4e0b\u4e00\u6b21\u653b\u64ca\u4e0a', ['bank', 0.05]]],
      [['\u6bcf 10 \u79d2\u56de\u5fa9 1.5% HP', ['regen', 0.015, 10]], ['HP \u6bcf\u5c11 10%\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +2%\uff08\u6700\u591a +18%\uff09', ['rage', 0.02, 0.18]]]],
    pet: [[['\u5bf5\u7269\u3001\u53ec\u559a\u7269\u7684\u50b7\u5bb3 +8%', ['petOut', 0.08]], ['\u5bf5\u7269\u3001\u53ec\u559a\u7269\u7684\u50b7\u5bb3\u518d +12%', ['petOut', 0.12]]],
      [['\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%', ['petTaken', 0.08]], ['\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221212%', ['petTaken', 0.12]]],
      [['\u5bf5\u7269\u547d\u4e2d +10%', ['petHit', 0.10]], ['\u5bf5\u7269\u3001\u53ec\u559a\u7269\u6bcf\u6b21\u653b\u64ca\u56de\u5fa9\u4f60 0.2% HP', ['petLeech', 0.002]]]],
    rift: [[['\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +5%', ['out', 0.05, 'rift']], ['\u547d\u4e2d\u6642 4% \u6a5f\u7387\u300c\u88c2\u9699\u65ac\u300d\uff1a\u5c0d\u5168\u9ad4\u6575\u4eba\u9020\u6210\u8a72\u6b21\u50b7\u5bb3 80%', ['aoe', 0.04, 0.8]]],
      [['\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 0.1%', ['erode', 0.1]], ['\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u518d\u5c11 0.2%\u3001\u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +20', ['erode', 0.2], ['floor', 20]]],
      [['\u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +10', ['floor', 10]], ['\u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +30\u3001\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +5%', ['floor', 30], ['out', 0.05, 'rift']]]]
  };
  
  var WT_TH = {
    '\u5315\u9996': ['venom', 'smash', 'phantom', 'cmd', 'blood', 'rift'], '\u55ae\u624b\u528d': ['guard', 'holy', 'cmd', 'spell', 'blood', 'weak'], '\u96d9\u624b\u528d': ['smash', 'guard', 'blood', 'weak', 'cmd', 'rift'],
    '\u6b66\u58eb\u5200': ['smash', 'venom', 'weak', 'blood', 'phantom', 'rift'], '\u55ae\u624b\u920d\u5668': ['holy', 'guard', 'spell', 'cmd', 'pet', 'rift'], '\u96d9\u624b\u920d\u5668': ['smash', 'guard', 'holy', 'weak', 'blood', 'rift'],
    '\u77db': ['weak', 'smash', 'guard', 'cmd', 'blood', 'rift'], '\u5f13': ['range', 'range', 'pet', 'holy', 'venom', 'cmd'], '\u9b54\u6756': ['spell', 'spell', 'holy', 'pet', 'phantom', 'blood'],
    '\u5947\u53e4\u7378': ['phantom', 'phantom', 'spell', 'pet', 'holy', 'blood'], '\u5341\u5b57\u5f13': ['range', 'venom', 'weak', 'pet', 'cmd'], '\u92fc\u722a': ['venom', 'smash', 'blood', 'phantom', 'weak'],
    '\u96d9\u5200': ['venom', 'smash', 'phantom', 'blood', 'weak'], '\u9396\u93c8\u528d': ['weak', 'weak', 'blood', 'guard', 'spell']
  };
  
  var FLAV = { royal: 'cmd', knight: 'guard', elf: 'range', mage: 'spell', dark: 'venom', warrior: 'smash', dragon: 'weak', illusion: 'phantom', berserker: 'smash', thunder: 'spell', paladin: 'guard', darkknight: 'venom', runeblade: 'weak' };
  var ROLE = { '\u9b54\u6cd5\u9a0e\u58eb': 'spell', '\u8056\u9a0e\u58eb': 'holy', '\u5b88\u8a93\u541b\u4e3b': 'guard', '\u5149\u8f1d\u541b\u4e3b': 'holy', '\u56db\u5b63\u8a60\u8005': 'holy', '\u9748\u5951\u4f7f': 'pet', '\u661f\u8f1d\u5c0e\u5e2b': 'holy', '\u4ea1\u9748\u53ec\u559a\u5e2b': 'pet',
    '\u5f71\u5203\u523a\u5ba2': 'smash', '\u591c\u5e55\u5b88\u671b': 'guard', '\u4e0d\u5c48\u6230\u885b': 'guard', '\u6230\u543c\u7d71\u9818': 'cmd', '\u9f8d\u9c57\u5b88\u8b77\u8005': 'guard', '\u9f8d\u8a9e\u796d\u53f8': 'holy', '\u5e7b\u5203\u8853\u58eb': 'spell', '\u5922\u9748\u5851\u5e2b': 'pet',
    '\u7378\u9748\u9b25\u58eb': 'pet', '\u5143\u7d20\u5171\u9cf4\u8005': 'pet', '\u68ee\u5922\u4f7f': 'pet', '\u7fe1\u7fe0\u9f8d\u4f7f': 'pet' };
  var AWK_ROLE = { titan: 'guard', valk: 'smash', judge: 'phantom', guard: 'holy', avenger: 'guard', demon: 'blood', life: 'holy' };
  var AWK_DONOR = { iron: 'knight', banner: 'royal', dragon: 'dragon', wind: 'elf', sage: 'mage', phantom: 'illusion', oath: 'royal', spirit: 'elf', radiant: 'mage', steel: 'knight', curse: 'mage', drake: 'dragon', rune: 'mage', shadow: 'dark', mirror: 'illusion' };
  var tagsOf = function (p) {
    var out = {}; if (!p) return out;
    var add = function (k) { if (k && TH[k]) out[k] = 1; };
    try {
      var tr = p.awkTransfer, ev = p.awkEvo;
      if (tr && Number(tr.stage) > 0 && AWK_DONOR[tr.route]) { add(FLAV[p.cls]); add(FLAV[AWK_DONOR[tr.route]]); return out; }
      if (ev && Number(ev.stage) > 0 && FLAV[p.cls]) { add(FLAV[p.cls]); add(AWK_ROLE[ev.route]); return out; }
      var cp = p.classPath, C = W.LineageClassCatalog, t = cp && cp.route && C && (C.trees || []).filter(function (x) { return x.id === cp.route; })[0];
      if (t && Number(cp.stage) > 0) {
        add(FLAV[t.base]);
        if (ROLE[t.name]) add(ROLE[t.name]);
        else if (t.category === '\u8840\u5492\u6d3e') add('blood');
        else if (t.partnerKey) add(FLAV[t.partnerKey]);
      }
    } catch (e) {}
    return out;
  };
  var tagNames = function (p) { return Object.keys(tagsOf(p)).map(function (k) { return TH_N[k]; }); };
  var RESO = 1.5;
  
  var scaleFx = function (e, kk) {
    var x = e.slice(), k = kk || RESO, cap = function (i, m) { x[i] = Math.min(m == null ? 1 : m, Number(x[i]) * k); };
    switch (x[0]) {
      case 'stat': x[2] = Number(x[2]) * k; break;
      case 'everyN': case 'cdHit': x[2] = 1 + (Number(x[2]) - 1) * k; break;
      case 'bigHit': cap(2, 0.9); break;
      case 'tide': cap(2, 0.9); break;
      case 'pg': x[2] = Number(x[2]) * k; break;
      case 'massStun': x[2] = Number(x[2]) * k; x[3] = Number(x[3]) * k; break;
      case 'rally': x[3] = Number(x[3]) * k; break;
      case 'focusMark': x[2] = Number(x[2]) * k; break;
      case 'counter': cap(1); break;
      case 'thorn': cap(1); break;
      case 'poisonStack': case 'burnStack': x[1] = Math.round(Number(x[1]) * k); break;
      case 'copyChain': cap(1); break;
      case 'taken': case 'dodge': case 'cc': case 'copy': case 'aoe': case 'doubt': case 'envy': case 'stun': case 'poison': case 'burn': case 'ink': cap(1, x[0] === 'taken' ? 0.9 : 1); break;
      default: x[1] = Number(x[1]) * k;
    }
    return x;
  };
  
  var WT = [['\u5315\u9996', 6, '\u7259', ['\u5c0d HP \u4f4e\u65bc 30% \u7684\u76ee\u6a19\u50b7\u5bb3 +10%', ['out', 0.10, 'low30']]], ['\u55ae\u624b\u528d', 6, '\u528d', ['\u50b7\u5bb3\u6e1b\u514d +8', ['stat', 'dr', 8]]], ['\u96d9\u624b\u528d', 6, '\u5927\u528d', ['\u9020\u6210\u7684\u50b7\u5bb3 +4%', ['out', 0.04, '']]],
    ['\u6b66\u58eb\u5200', 6, '\u5203', ['\u7206\u64ca\u50b7\u5bb3 +12%', ['stat', 'critDmg', 12]]], ['\u55ae\u624b\u920d\u5668', 6, '\u9318', ['\u547d\u4e2d\u6642 3% \u6a5f\u7387\u6688\u7729\u76ee\u6a19 1 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09\u3001\u660f\u8ff7\u547d\u4e2d +3', ['stun', 0.03, 1], ['stunHit', 3]]], ['\u96d9\u624b\u920d\u5668', 6, '\u5de8\u9318', ['\u5c0d\u982d\u76ee\u50b7\u5bb3 +5%', ['out', 0.05, 'boss']]],
    ['\u77db', 6, '\u9577\u77db', ['\u4e00\u822c\u653b\u64ca\u6ce2\u53ca\u53e6\u4e00\u500b\u76ee\u6a19 30%', ['splash', 0.3]]], ['\u5f13', 6, '\u5f13', ['\u9060\u8ddd\u96e2\u50b7\u5bb3 +6%', ['out', 0.06, 'ranged']]], ['\u9b54\u6756', 6, '\u6756', ['\u9b54\u6cd5\u50b7\u5bb3 +6%\u3001\u65bd\u6cd5\u9593\u9694 \u22125%', ['out', 0.06, 'magic'], ['cast', 0.05]]],
    ['\u5947\u53e4\u7378', 6, '\u9748', ['\u9b54\u6cd5\u7206\u64ca\u50b7\u5bb3 +15%\u3001\u65bd\u6cd5\u9593\u9694 \u22125%', ['stat', 'magicCritDmg', 15], ['cast', 0.05]]], ['\u5341\u5b57\u5f13', 5, '\u5f29', ['\u547d\u4e2d\u6642 5% \u6a5f\u7387\u518d\u5c04\u4e00\u6b21', ['copy', 0.05]]], ['\u92fc\u722a', 5, '\u722a', ['\u5438\u8840 2%', ['leech', 0.02]]],
    ['\u96d9\u5200', 5, '\u96d9\u5203', ['\u547d\u4e2d\u6642 5% \u6a5f\u7387\u8ffd\u52a0\u4e00\u64ca', ['copy', 0.05]]], ['\u9396\u93c8\u528d', 5, '\u9396\u93c8\u528d', ['\u5c0d\u6709\u6e1b\u76ca\u7684\u76ee\u6a19\u50b7\u5bb3 +6%', ['out', 0.06, 'debuff']]]];
  var AS = [['\u982d\u76d4', 'helm', '\u9762\u5177', ['\u9b54\u9632 +10', ['stat', 'mr', 10]]], ['\u76d4\u7532', 'armor', '\u7532\u6bbc', ['\u6700\u5927 HP +4%', ['stat', 'mhpPct', 4]]], ['\u5167\u8863', 'tshirt', '\u5167\u896f', ['\u4e94\u5c6c\u6027\u6297\u6027 +20', ['stat', 'res5', 20]]], ['\u6597\u7bf7', 'cloak', '\u7fbd\u7ffc', ['\u8ff4\u907f +2\u3001\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 \u22125%', ['stat', 'er', 2], ['rDR', 0.05]]],
    ['\u624b\u5957', 'gloves', '\u624b', ['\u547d\u4e2d +4', ['stat', 'hit', 4]]], ['\u9577\u9774', 'boots', '\u8db3', ['\u6688\u7729\u3001\u51cd\u7d50\u7684\u6642\u9593 \u221210%', ['cc', 0.1]]], ['\u811b\u7532', 'shin', '\u811b\u9aa8', ['\u50b7\u5bb3\u6e1b\u514d +6\u3001\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u22125%', ['stat', 'dr', 6], ['mDR', 0.05]]], ['\u76fe\u724c', 'shield', '\u9c57\u76fe', ['\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%\uff1b\u300c\u4fe1\u5ff5\u300d\u53d7\u5230\u653b\u64ca\u6642 2% \u6a5f\u7387\uff0c3 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%', ['taken', 0.03, ''], ['faith', 0.02, 0.3]]]];
  var CS = [['\u6212\u6307', 'ring', 6, '\u6307\u74b0', ['\u9020\u6210\u7684\u50b7\u5bb3 +2%', ['out', 0.02, '']]], ['\u9805\u934a', 'amulet', 5, '\u6838\u5fc3', ['\u6700\u5927 HP +3%', ['stat', 'mhpPct', 3]]], ['\u8033\u74b0', 'ear', 4, '\u8033\u8a9e', ['\u9b54\u9632 +8\uff1b\u300c\u5ac9\u5992\u300d\u547d\u4e2d\u6642 3% \u6a5f\u7387\uff0c\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%', ['stat', 'mr', 8], ['envy', 0.03, 0.10]]], ['\u8170\u5e36', 'belt', 5, '\u675f\u5e36', ['\u53d7\u5230\u7684\u50b7\u5bb3 \u22122%', ['taken', 0.02, '']]]];
  var CATALOG_SLOT = { '\u5315\u9996': '\u5315\u9996', '\u55ae\u624b\u528d': '\u55ae\u624b\u528d', '\u96d9\u624b\u528d': '\u96d9\u624b\u528d', '\u6b66\u58eb\u5200': '\u6b66\u58eb\u5200', '\u55ae\u624b\u920d\u5668': '\u55ae\u624b\u920d\u5668', '\u96d9\u624b\u920d\u5668': '\u96d9\u624b\u920d\u5668', '\u77db': '\u77db', '\u5f13': '\u5f13', '\u9b54\u6756': '\u9b54\u6756', '\u5947\u53e4\u7378': '\u5947\u53e4\u7378', '\u5341\u5b57\u5f13': '\u5341\u5b57\u5f13', '\u92fc\u722a': '\u92fc\u722a', '\u96d9\u5200': '\u96d9\u5200', '\u9396\u93c8\u528d': '\u9396\u93c8\u528d', '\u982d\u76d4': '\u982d\u76d4', '\u76d4\u7532': '\u76d4\u7532', '\u5167\u8863': '\u5167\u8863', '\u6597\u7bf7': '\u6597\u7bf7', '\u624b\u5957': '\u624b\u5957', '\u9577\u9774': '\u9577\u9774', '\u811b\u7532': '\u811b\u7532', '\u76fe\u724c': '\u76fe\u724c|\u81c2\u7532', '\u6212\u6307': '\u6212\u6307', '\u9805\u934a': '\u9805\u934a', '\u8033\u74b0': '\u8033\u74b0', '\u8170\u5e36': '\u8170\u5e36' };

  
  var SETS = [
    { k: 'rift', n: '\u88c2\u9699\u884c\u8005', piece: ['\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +2%', ['out', 0.02, 'rift']], core: { n: '\u88c2\u9699\u6b65', cd: 30, d: '\u6bcf 30 \u79d2\u4fb5\u8755\u7684 AC\u3001\u9b54\u9632\u3001\u6297\u6027\u6263\u6e1b \u2212150' }, six: ['\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 0.3%', ['erode', 0.3]], nine: ['\u53d6\u56de\u529b\u91cf +5%', ['recover', 5]] },
    { k: 'eclipse', n: '\u661f\u8755', piece: ['\u7206\u64ca\u50b7\u5bb3 +4%', ['stat', 'critDmg', 4]], core: { n: '\u661f\u8755', cd: 30, d: '\u6bcf 30 \u79d2\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a ×2' }, six: ['\u7206\u64ca\u7387 +2%\u3001\u7206\u64ca\u50b7\u5bb3 +20%', ['stat', 'crit', 2], ['stat', 'critDmg', 20]], nine: ['\u7206\u64ca\u6253\u982d\u76ee\u6642\u518d +15%', ['out', 0.15, 'bossCrit']] },
    { k: 'tide', n: '\u6f6e\u6c50\u8a18\u61b6', piece: ['\u53d7\u5230\u7684\u6cbb\u7642 +2%', ['healIn', 0.02]], core: { n: '\u6f6e\u6c50', cd: 20, d: '\u6bcf 20 \u79d2\u56de\u5fa9 6% HP' }, six: ['\u6bcf 5 \u79d2\u56de\u5fa9 2% HP', ['regen', 0.02, 5]], nine: ['\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%', ['partyTaken', 0.08]] },
    { k: 'seam', n: '\u7e2b\u5929', piece: ['\u547d\u4e2d\u6642\u8ffd\u52a0 20 \u771f\u5be6\u50b7\u5bb3', ['flat', 20]], core: { n: '\u7e2b\u5408', cd: 25, d: '\u6bcf 25 \u79d2\u5c0d\u76ee\u6a19\u9020\u6210\u7b49\u65bc\u4f60\u6700\u5927 HP 100% \u7684\u771f\u5be6\u50b7\u5bb3' }, six: ['\u6bcf\u7b2c 4 \u6b21\u653b\u64ca\u50b7\u5bb3 ×2', ['everyN', 4, 2]], nine: ['\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%', ['taken', 0.08, '']] },
    { k: 'fallen', n: '\u589c\u5149', piece: ['\u5c0d\u982d\u76ee\u50b7\u5bb3 +2%', ['out', 0.02, 'boss']], core: { n: '\u589c\u5149', cd: 30, d: '\u6bcf 30 \u79d2\u5149\u8755 \u22122 \u5c64' }, six: ['\u5c0d\u982d\u76ee\u50b7\u5bb3 +10%', ['out', 0.10, 'boss']], nine: ['\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u221210%', ['taken', 0.10, 'boss']] },
    { k: 'endless', n: '\u7121\u76e1', piece: ['\u6230\u9b25\u4e2d\u6bcf\u5206\u9418\u9020\u6210\u7684\u50b7\u5bb3 +0.5%\uff08\u6700\u591a +5%\uff09', ['timeOut', 0.05]], core: { n: '\u7121\u76e1', cd: 60, d: '\u6bcf 60 \u79d2 15 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +20%' }, six: ['\u6230\u9b25\u8d85\u904e 2 \u5206\u9418\u5f8c\u9020\u6210\u7684\u50b7\u5bb3 +8%', ['long', 0.08]], nine: ['\u5012\u4e0b\u6642\u4ee5 30% HP \u7ad9\u8d77\uff08\u6bcf 10 \u5206\u9418\u4e00\u6b21\uff09', ['revive', 0.3, 600]] },
    { k: 'mirror', n: '\u5012\u5f71', piece: ['\u8ff4\u907f +1', ['stat', 'er', 1]], core: { n: '\u93e1\u8fd4', cd: 20, d: '\u6bcf 20 \u79d2 3 \u79d2\u5167\u53cd\u5f48 50% \u53d7\u5230\u7684\u50b7\u5bb3' }, six: ['\u547d\u4e2d\u6642 5% \u6a5f\u7387\u8907\u88fd\u8a72\u6b21\u50b7\u5bb3\u4e00\u6b21', ['copy', 0.05]], nine: ['\u53d7\u5230\u50b7\u5bb3\u6642 10% \u6a5f\u7387\u5b8c\u5168\u8ff4\u907f', ['dodge', 0.10]] },
    { k: 'ember', n: '\u71c3\u71fc', piece: ['\u706b\u5c6c\u6027\u6297\u6027 +10', ['stat', 'resFire', 10]], core: { n: '\u71ce\u539f', cd: 15, d: '\u6bcf 15 \u79d2\u9ede\u71c3\u5168\u9ad4\u6575\u4eba 5 \u79d2\uff08\u6bcf\u79d2\u4f60\u6700\u8fd1\u4e00\u64ca 30%\uff09' }, six: ['\u5c0d\u71c3\u71d2\u4e2d\u7684\u76ee\u6a19\u50b7\u5bb3 +10%', ['out', 0.10, 'burn']], nine: ['\u71c3\u71d2\u50b7\u5bb3 ×2', ['burnX', 2]] },
    { k: 'ink', n: '\u6df1\u6df5\u58a8', piece: ['\u547d\u4e2d +2', ['stat', 'hit', 2]], core: { n: '\u58a8\u6f6e', cd: 20, d: '\u6bcf 20 \u79d2\u8b93\u5168\u9ad4\u6575\u4eba\u4e2d\u58a8\u6c41 5 \u79d2\uff08\u9020\u6210\u7684\u50b7\u5bb3 \u221230%\uff09' }, six: ['\u5c0d\u6709\u6e1b\u76ca\u7684\u76ee\u6a19\u50b7\u5bb3 +10%', ['out', 0.10, 'debuff']], nine: ['\u58a8\u6c41\u6539\u70ba\u9020\u6210\u7684\u50b7\u5bb3 \u221250%', ['inkX', 0.2]] },
    { k: 'pendulum', n: '\u9418\u64fa', piece: ['\u6688\u7729\u3001\u51cd\u7d50\u7684\u6642\u9593 \u22125%', ['cc', 0.05]], core: { n: '\u505c\u64fa', cd: 30, d: '\u6bcf 30 \u79d2\u8b93\u5168\u9ad4\u6575\u4eba\u6688\u7729 2 \u79d2\uff08\u982d\u76ee 0.5 \u79d2\uff09' }, six: ['\u6bcf 20 \u79d2\u4e0b\u4e00\u64ca\u50b7\u5bb3 ×3', ['cdHit', 20, 3]], nine: ['\u4e0d\u6703\u88ab\u6688\u7729\u3001\u51cd\u7d50\uff08\u542b\u6642\u9593\u505c\u6b62\uff09', ['cc', 1]] }
  ];
  SETS.push({ k: 'belief', n: '\u4fe1\u5ff5\u4e4b\u5854', piece: ['\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u50b7\u5bb3\u5404 \u22121%', ['rDR', 0.01], ['mDR', 0.01]], core: { n: '\u4fe1\u5ff5\u4e4b\u76fe', cd: 30, d: '\u6bcf 30 \u79d2\uff0c6 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%' },
    six: ['\u300c\u5ac9\u5992\u300d\u547d\u4e2d\u6642 4% \u6a5f\u7387\uff0c\u76ee\u6a19 5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +15%\uff1b\u300c\u731c\u5fcc\u300d\u53d7\u5230\u653b\u64ca\u6642 3% \u6a5f\u7387\uff0c\u653b\u64ca\u8005 2 \u79d2\u5167\u7121\u6cd5\u653b\u64ca', ['envy', 0.04, 0.15], ['doubt', 0.03]],
    nine: ['\u53d7\u5230\u7684\u50b7\u5bb3\u8d85\u904e\u6700\u5927 HP 15% \u6642\uff0c\u63a5\u4e0b\u4f86 3 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\uff0810 \u79d2\u51b7\u537b\uff09', ['faithBig', 0.15, 0.3, 3, 10]] });   
  
  var PG_N = { cBase: ['\u8077\u696d\u5e95\u6548\u679c +', '%'], cCore: ['\u6d41\u6d3e\u6838\u5fc3\u6548\u679c +', '%'], cSkill: ['\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3 +', '%'], cChain: ['\u9023\u6253 2 \u4e0b\u7684\u6a5f\u7387 +', ' \u767e\u5206\u9ede'], cCombo: ['\u96d9\u6838\u5171\u632f\u51b7\u537b \u2212', ' \u79d2'], cBlood: ['\u8840\u8108\u6548\u679c +', '%'], cVein: ['\u547d\u8108\u30fb\u661f\u8108\u6548\u679c +', '%'], cVeinTeam: ['\u547d\u8108\u6548\u679c\uff08\u8d70\u547d\u8108\u6642\uff09+', '%'], cVeinSolo: ['\u661f\u8108\u6548\u679c\uff08\u8d70\u661f\u8108\u6642\uff09+', '%'] };
  var pgTxt = function (k, v) { return PG_N[k][0] + v + PG_N[k][1]; };
  var SET_PG = { rift: [['cBase', 5], ['cCore', 8]], eclipse: [['cChain', 2], ['cVeinSolo', 10]], tide: [['cBlood', 10], ['cVeinTeam', 10]], seam: [['cSkill', 6], ['cCore', 10]],
    fallen: [['cSkill', 8], ['cVeinSolo', 10]], endless: [['cBase', 6], ['cBlood', 10]], mirror: [['cChain', 2], ['cCore', 8]], ember: [['cCore', 6], ['cBlood', 8]],
    ink: [['cCore', 8], ['cVeinTeam', 8]], pendulum: [['cCombo', 2], ['cSkill', 8]], belief: [['cBlood', 8], ['cVeinTeam', 10]] };
  SETS.forEach(function (st) { var g = SET_PG[st.k]; if (!g) return; st.six = st.six.slice(); st.nine = st.nine.slice(); st.six[0] += '\uff1b' + pgTxt(g[0][0], g[0][1]); st.six.push(['pg', g[0][0], g[0][1]]); st.nine[0] += '\uff1b' + pgTxt(g[1][0], g[1][1]); st.nine.push(['pg', g[1][0], g[1][1]]); });
  var PIECE_PG = ['pg', 'cSkill', 1];   
  
  var seamPg = function (n) { var l = []; if (n > 0) l.push(['pg', 'cSkill', 2 * n]); if (n >= 3) l.push(['pg', 'cCore', 10]); if (n >= 5) { l.push(['pg', 'cBlood', 15]); l.push(['pg', 'cVein', 15]); } return l; };
  var SETK = {}; SETS.forEach(function (s) { SETK[s.k] = s; });
  
  var ULT = {
    w: [{ k: 'collapse', n: '\u6b21\u5143\u5d29\u843d', cd: 60, off: true, d: '\u6bcf 60 \u79d2\uff0c\u4e0b\u4e00\u64ca ×12\uff0c\u540c\u6642\u5c0d\u5176\u4ed6\u6575\u4eba\u9020\u6210\u90a3\u4e00\u64ca\u7684 50%' },
      { k: 'ladder', n: '\u65b7\u7fbd\u5929\u68af', cd: 45, off: true, d: '\u6bcf 45 \u79d2\uff0c\u63a5\u4e0b\u4f86 5 \u64ca\u5404 ×3' },
      { k: 'stop', n: '\u6642\u505c', cd: 90, off: true, d: '\u6bcf 90 \u79d2\u8b93\u5168\u9ad4\u6575\u4eba\u6688\u7729 3 \u79d2\uff08\u982d\u76ee 1 \u79d2\uff09\uff0c8 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +50%' },
      { k: 'tentacle', n: '\u6df1\u6df5\u89f8\u8155', cd: 40, off: true, d: '\u6bcf 40 \u79d2\u653e\u51fa 8 \u9053\u771f\u5be6\u50b7\u5bb3\uff0c\u6bcf\u9053\uff1d\u4f60\u6700\u8fd1\u4e00\u64ca\uff0c\u96a8\u6a5f\u6253\u5728\u6575\u4eba\u8eab\u4e0a' },
      { k: 'meteor', n: '\u661f\u589c', cd: 75, off: true, d: '\u6bcf 75 \u79d2\u5c0d\u5168\u9ad4\u6575\u4eba\u9020\u6210\u4f60\u6700\u5927 HP ×3 \u7684\u771f\u5be6\u50b7\u5bb3\uff08\u982d\u76ee ×1\uff09' },
      { k: 'drill', n: '\u7194\u5ca9\u947d\u982d', cd: 50, off: true, d: '\u6bcf 50 \u79d2\u8b93\u76ee\u6a19\u71c3\u71d2 10 \u79d2\uff0c\u6bcf\u79d2\uff1d\u4f60\u6700\u8fd1\u4e00\u64ca' },
      { k: 'envyblade', n: '\u5ac9\u5992\u4e4b\u5203', cd: 45, off: true, d: '\u6bcf 45 \u79d2\uff0c\u5168\u9ad4\u6575\u4eba 8 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +25%' }],
    a: [{ k: 'mirrorwall', n: '\u93e1\u9762', cd: 60, d: '\u6bcf 60 \u79d2\uff08\u6709\u6575\u4eba\u6642\uff094 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212100%' },
      { k: 'song', n: '\u6f6e\u6c50\u4e4b\u6b4c', cd: 45, d: '\u6bcf 45 \u79d2\uff08HP \u4f4e\u65bc 70% \u6642\uff09\u5168\u968a\u56de\u5fa9 40% HP' },
      { k: 'stitch', n: '\u7e2b\u5408', cd: 120, d: 'HP \u4f4e\u65bc 30% \u6642\u81ea\u52d5\u56de\u5230 70%\uff08120 \u79d2\u51b7\u537b\uff09' },
      { k: 'nolight', n: '\u7121\u5149', cd: 60, d: '\u6bcf 60 \u79d2\uff08\u6709\u5149\u8755\u6642\uff09\u6e05\u9664\u5149\u8755\uff0c6 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%' },
      { k: 'death', n: '\u501f\u4f86\u7684\u6b7b\u4ea1', cd: 300, d: '\u53d7\u5230\u81f4\u547d\u50b7\u5bb3\u6642\u7559\u4e0b 1 HP\u30013 \u79d2\u7121\u6575\uff08300 \u79d2\u51b7\u537b\uff09' },
      { k: 'scale', n: '\u9f8d\u9c57', cd: 50, d: '\u6bcf 50 \u79d2\uff08\u6709\u6575\u4eba\u6642\uff098 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\u3001\u53cd\u5f48 20%' },
      { k: 'faithwall', n: '\u4e0d\u5c48\u4fe1\u5ff5', cd: 40, d: '\u6bcf 40 \u79d2\uff08\u6709\u6575\u4eba\u6642\uff096 \u79d2\u5167\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u50b7\u5bb3 \u221260%' }],
    c: [{ k: 'agent', n: '\u4ee3\u7406\u4e4b\u4eba', cd: 120, off: true, d: '\u6bcf 120 \u79d2\uff0c15 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +40%' },
      { k: 'horn', n: '\u865f\u89d2', cd: 60, off: true, d: '\u6bcf 60 \u79d2\uff0c10 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +30%' },
      { k: 'stars', n: '\u7fa4\u661f', cd: 90, off: true, d: '\u6bcf 90 \u79d2\uff0c12 \u79d2\u5167\u7206\u64ca\u7684\u50b7\u5bb3\u518d ×1.5' },
      { k: 'sand', n: '\u6642\u4e4b\u6c99', cd: 120, d: '\u6bcf 120 \u79d2\uff08\u4fb5\u8755\u8d85\u904e 100 \u6642\uff09\u6e05\u9664\u4fb5\u8755\u7684 AC\u3001\u9b54\u9632\u3001\u6297\u6027\u6263\u6e1b' },
      { k: 'quickcast', n: '\u75be\u8a60', cd: 60, off: true, d: '\u6bcf 60 \u79d2\uff0c10 \u79d2\u5167\u65bd\u6cd5\u9593\u9694 \u221230%\u3001\u660f\u8ff7\u547d\u4e2d +10' }]
  };
  var ULTK = {}; ['w', 'a', 'c'].forEach(function (c) { ULT[c].forEach(function (u) { u.c = c; ULTK[u.k] = u; }); });

  
  var CAT = {}; try { (W.AFK_RELIC_CATALOG || []).forEach(function (c) { (CAT[c.slot] = CAT[c.slot] || []).push(c); }); } catch (e) {}
  var nameToId = {}; Object.keys(DB.items).forEach(function (id) { var d = DB.items[id]; if (d && d.relic && d.n) nameToId[d.n] = nameToId[d.n] || id; });
  var templateOf = function (slotName) { var rx = new RegExp('^(' + CATALOG_SLOT[slotName] + ')$'), id = null; Object.keys(CAT).some(function (k) { if (!rx.test(k)) return false; return CAT[k].some(function (c) { var i = nameToId[c.name]; if (i && !DB.items[i].armguard) { id = i; return true; } return false; }); }); return id; };
  var reqUnion = function (slotName) { var rx = new RegExp('^(' + CATALOG_SLOT[slotName] + ')$'), set = {}, all = false; Object.keys(CAT).forEach(function (k) { if (!rx.test(k)) return; CAT[k].forEach(function (c) { var i = nameToId[c.name], q = i && DB.items[i].req; if (!q) return; if (q === 'all') all = true; else q.split(',').forEach(function (x) { set[x.trim()] = 1; }); }); }); return all ? 'all' : Object.keys(set).join(','); };
  var KEEP = ['type', 'slot', 'isBow', 'ranged', 'w2h', 'chainsword', 'qigu', 'isWand', 'req'];
  var LIST = [], BY = {};
  var mkItem = function (cat, slotName, idx, ch, part, p2, thk) {
    var id = 'dimr_' + LIST.length, tpl = templateOf(slotName), base = tpl ? DB.items[tpl] : null, d = {};
    if (base) KEEP.forEach(function (k) { if (base[k] != null) d[k] = base[k]; });
    d.type = cat === 'w' ? 'wpn' : cat === 'a' ? 'arm' : 'acc';
    if (cat === 'w') { d.dmgS = 5; d.dmgL = 5; d.hit = 0; d.dmgBonus = 0; } else d.ac = cat === 'a' ? 5 : 2;
    if (cat !== 'w') d.req = 'all'; else d.req = reqUnion(slotName) || d.req || 'all';
    thk = TH[thk] ? thk : 'rift'; var th = TH[thk][cat === 'w' ? 0 : cat === 'a' ? 1 : 2];
    d.n = ch[0] + '\u7684' + part; d.p = 0; d.gachaWeight = 0; d.noEnhance = true; d.noSell = true; d.dimRelic = true; d.c = 'text-cyan-300'; d.weight = 0;
    d.img = (base && base.img) || IMG + '\u539f\u77f3\u788e\u7247.png';
    var row = { id: id, cat: cat, slotName: slotName, ch: ch, th: thk, fx: [th[0], p2, null, th[1], null], tpl: tpl };
    d.d = '\u3010\u6b21\u5143\u907a\u7269\u30fb' + TH_N[thk] + '\u3011' + ch[2] + '\u3000' + ch[0] + '\u7559\u5728\u88c2\u7e2b\u88e1\u7684' + part + '\u3002\n+1\uff1a' + th[0][0] + '\n+2\uff1a' + p2[0] + '\n+3\uff1a\u96a8\u6a5f\u5957\u88dd\n+4\uff1a' + th[1][0] + '\n+5\uff1a\u96a8\u6a5f\u907a\u7269\u7d55\u6280';
    DB.items[id] = d; LIST.push(row); BY[id] = row;
    try { if (tpl && typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[tpl]) WEAPON_TAGS[id] = WEAPON_TAGS[tpl].slice(); } catch (e) {}
    return row;
  };
  var ci = 0, nextCh = function (used) { for (var i = 0; i < CH.length; i++) { var c = CH[(ci + i) % CH.length]; if (!used[c[0]]) { ci = (ci + i + 1) % CH.length; used[c[0]] = 1; return c; } } return CH[(ci++) % CH.length]; };
  
  var rot = function (n) { return THEMES.slice(n % 12).concat(THEMES.slice(0, n % 12)); };
  var USED = {}, PERM = {};
  WT.forEach(function (w) { var used = USED[w[0]] = {}, l = WT_TH[w[0]] || []; for (var i = 0; i < w[1]; i++) mkItem('w', w[0], i, nextCh(used), w[2], w[3], l[i] || 'rift'); });
  AS.forEach(function (a, si) { var used = USED[a[0]] = {}, pm = PERM[a[0]] = rot(si * 5); for (var i = 0; i < 10; i++) mkItem('a', a[0], i, nextCh(used), a[2], a[3], pm[i]); });
  CS.forEach(function (c, si) { var used = USED[c[0]] = {}, pm = PERM[c[0]] = rot(si * 3 + 2); for (var i = 0; i < c[2]; i++) mkItem('c', c[0], i, nextCh(used), c[3], c[4], pm[i]); });
  AS.forEach(function (a) { var pm = PERM[a[0]]; for (var i = 10; i < 12; i++) mkItem('a', a[0], i, nextCh(USED[a[0]]), a[2], a[3], pm[i]); });
  CS.forEach(function (c) { var pm = PERM[c[0]]; for (var i = c[2]; i < 12; i++) mkItem('c', c[0], i, nextCh(USED[c[0]]), c[3], c[4], pm[i]); });

  
  var DRG = ['\u7834', '\u65ac', '\u89e3', '\u5e8f'], DRG_FX = [
    '\u5c0d\u56db\u5927\u9f8d\u9020\u6210\u7684\u50b7\u5bb3 +50%\uff1b\u7121\u8996\u9f8d\u4e4b\u8b77\u7532',
    '\u5c0d\u56db\u5927\u9f8d\u9020\u6210\u7684\u50b7\u5bb3 +100%\uff1b\u7121\u8996\u9f8d\u4e4b\u8b77\u7532\uff1b\u56db\u9f8d\u623f\u9593\u50b7\u5bb3 \u221230%',
    '\u5c0d\u56db\u5927\u9f8d\u9020\u6210\u7684\u50b7\u5bb3 +150%\uff1b\u7121\u8996\u9f8d\u4e4b\u8b77\u7532\uff1b\u56db\u9f8d\u623f\u9593\u50b7\u5bb3 \u221250%\uff1b\u9f8d\u6012\u4e0d\u6703\u758a\u52a0',
    '\u5c0d\u56db\u5927\u9f8d\u9020\u6210\u7684\u50b7\u5bb3 +250%\uff1b\u7121\u8996\u9f8d\u4e4b\u8b77\u7532\uff1b\u56db\u9f8d\u623f\u9593\u50b7\u5bb3 \u221275%\uff1b\u9f8d\u6012\u4e0d\u6703\u758a\u52a0\uff1b\u6bcf 30 \u79d2\u5c0d\u9f8d\u9020\u6210\u6700\u5927 HP 1% \u7684\u771f\u5be6\u50b7\u5bb3'];
  var DRG_EVO = [null, { mirror: 10, frag: 30 }, { mirror: 15, frag: 60 }, { mirror: 20, frag: 100 }];
  var addMat = function (id, n, c, d) { if (!DB.items[id]) DB.items[id] = { n: n, type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: c, img: IMG + '\u539f\u77f3\u788e\u7247.png', d: d }; };
  addMat(XCRY, '\u7570\u5316\u6b21\u5143\u7d50\u6676', 'text-cyan-200', '\u88ab\u88c2\u7e2b\u626d\u904e\u7684\u6b21\u5143\u7d50\u6676\u3002\u6b21\u5143\u907a\u7269\u88fd\u4f5c\uff08500\uff09\u3001\u89ba\u9192\u795e\u8a71\u6280\u80fd\u66f8\u8981\u7528\u3002\u6b21\u5143\u88c2\u7e2b\u526f\u672c\u7684\u982d\u76ee 1% \u6389\u843d\uff08\u968a\u4f0d\u4eba\u6578\u52a0\u6210\uff0c\u6700\u591a ×8\uff09\u3002');
  addMat(MERGE, '\u805a\u5408\u7684\u8511\u8996\u5875\u57c3', 'text-violet-300', '\u4e00\u5343\u4efd\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3\u88ab\u58d3\u56de\u4e00\u8d77\u3002\u5e7b\u8056\u7d0b\u8981\u7528\u3002\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3 1,000\uff0b\u8840\u9f8d\u947d 5,000 \u5408\u6210\u3002');
  addMat(LSTONE, '\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3', 'text-yellow-200', '\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u5728\u88c2\u7e2b\u88e1\u7194\u6210\u7684\u4e00\u9846\u3002\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u5f37\u5316\u8981\u7528\u3002\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3 100 \u9846\uff08\u4e09\u7a2e\u90fd\u7b97\uff09\u63db 1 \u9846\u3002');
  var dragonTpl = templateOf('\u55ae\u624b\u528d');
  DRG.forEach(function (x, i) {
    var id = 'dimr_dragon_' + i, b = dragonTpl ? DB.items[dragonTpl] : {}, d = { type: 'wpn', dmgS: 5, dmgL: 5, hit: 0, dmgBonus: 0, req: 'all', n: '\u6b21\u5143\u6642\u7a7a\u30fb' + x, p: 0, gachaWeight: 0, noEnhance: true, noSell: true, dimRelic: true, dimDragon: i, c: 'text-fuchsia-300', weight: 0, img: b.img || IMG + '\u539f\u77f3\u788e\u7247.png' };
    d.d = '\u3010\u6b21\u5143\u907a\u7269\u30fb\u56db\u9f8d\u5c08\u5c6c\u3011\u300c\u9f8d\u7684\u540c\u610f\uff0c\u662f\u7528\u6642\u9593\u63db\u7684\u3002\u300d\u53ea\u5728\u56db\u9f8d\u526f\u672c\u88e1\u6709\u6548\u679c\uff1a' + DRG_FX[i] + '\u3002' + (i < 3 ? '\n\u7528\u5012\u5f71\u4e4b\u93e1 ×' + DRG_EVO[i + 1].mirror + '\uff0b\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247 ×' + DRG_EVO[i + 1].frag + ' \u9032\u5316\u6210\u300c\u6b21\u5143\u6642\u7a7a\u30fb' + DRG[i + 1] + '\u300d\uff08\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff09\u3002' : '');
    DB.items[id] = d;
    try { if (dragonTpl && typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[dragonTpl]) WEAPON_TAGS[id] = WEAPON_TAGS[dragonTpl].slice(); } catch (e) {}
  });
  if (!DB.items[FRAG]) DB.items[FRAG] = { n: '\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247', type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: 'text-fuchsia-300', img: IMG + '\u539f\u77f3\u788e\u7247.png', d: '\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u7684\u9f8d\u7559\u4e0b\u7684\u6642\u7a7a\u788e\u7247\u3002\u7528\u4f86\u628a\u300c\u6b21\u5143\u6642\u7a7a\u300d\u6b66\u5668\u9032\u5316\u3002\uff08\u6b21\u5143\u88c2\u7e2b\u9650\u5b9a\uff09' };

  
  var PHANTOM = { merge: 100, blood: 1000 };   
  var PH = {
    A: ['Ascend', '\u9060\u8ddd\u96e2\u50b7\u5bb3 +6%', ['out', 0.06, 'ranged']], B: ['Bloom', '\u6bcf 10 \u79d2\u56de\u5fa9 2% HP', ['regen', 0.02, 10]], C: ['Crown', '\u5c0d\u982d\u76ee\u50b7\u5bb3 +5%', ['out', 0.05, 'boss']],
    D: ['Doom', '\u5c0d HP \u4f4e\u65bc 30% \u7684\u76ee\u6a19\u50b7\u5bb3 +10%', ['out', 0.10, 'low30']], E: ['Eclipse', '\u7206\u64ca\u50b7\u5bb3 +10%', ['stat', 'critDmg', 10]], F: ['Flame', '\u547d\u4e2d\u6642 5% \u6a5f\u7387\u9ede\u71c3\uff08\u6bcf\u79d2\u8a72\u6b21 20%\uff0c5 \u79d2\uff09', ['burn', 0.05, 0.2, 5]],
    G: ['Gate', '\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 0.1%', ['erode', 0.1]], H: ['Halo', '\u53d7\u5230\u7684\u6cbb\u7642 +8%', ['healIn', 0.08]], I: ['Ink', '\u547d\u4e2d\u6642 4% \u6a5f\u7387\u58a8\u6c41\uff08\u76ee\u6a19\u50b7\u5bb3 \u221230%\u30015 \u79d2\uff09', ['ink', 0.04, 5]],
    J: ['Jade', '\u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +15', ['floor', 15]], K: ['Keep', '\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%', ['taken', 0.03, '']], L: ['Lumen', '\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +5%', ['out', 0.05, 'rift']],
    M: ['Mirage', '\u547d\u4e2d\u6642 3% \u6a5f\u7387\u8907\u88fd\u8a72\u6b21\u50b7\u5bb3', ['copy', 0.03]], N: ['Night', '\u8ff4\u907f +3', ['stat', 'er', 3]], O: ['Oath', '\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22123%', ['partyTaken', 0.03]],
    P: ['Pierce', '\u547d\u4e2d\u6642\u8ffd\u52a0 40 \u771f\u5be6\u50b7\u5bb3', ['flat', 40]], Q: ['Quake', '\u547d\u4e2d\u6642 4% \u6a5f\u7387\u5c0d\u5176\u4ed6\u6575\u4eba\u9020\u6210\u8a72\u6b21 50%', ['aoe', 0.04, 0.5]], R: ['Rift', '\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +6%', ['out', 0.06, 'rift']],
    S: ['Star', '\u7206\u64ca\u7387 +1%', ['stat', 'crit', 1]], T: ['Tide', '\u5438\u8840 1.5%', ['leech', 0.015]], U: ['Umbra', '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u22124%', ['taken', 0.04, 'boss']],
    V: ['Vow', '\u6253\u5012\u602a\u7269\u56de\u5fa9 2% HP', ['killHeal', 0.02]], W: ['Wing', '\u6bcf\u7b2c 6 \u6b21\u653b\u64ca\u50b7\u5bb3 ×2', ['everyN', 6, 2]], X: ['Xeno', '\u6bcf\u6b21\u653b\u64ca\u8ffd\u52a0\u76ee\u6a19\u6700\u5927 HP 0.2% \u771f\u5be6\u50b7\u5bb3\uff08\u982d\u76ee 0.02%\uff09', ['pctTrue', 0.002, 0.0002]],
    Y: ['Yield', '\u6bcf 30 \u79d2\u56de\u5fa9 8% MP', ['mp', 0.08, 30]], Z: ['Zenith', '\u6bcf 20 \u79d2\u4e0b\u4e00\u64ca\u50b7\u5bb3 ×2', ['cdHit', 20, 2]]
  };
  var sigilOf = function (p) { var e = p && p.eq && p.eq.sigil, m = e && /^afk_sigil_([A-Z])$/.exec(e.id); return m ? { it: e, L: m[1] } : null; };
  function phantomUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), sg = sigilOf(p); if (!sg) { sys('<span class="text-amber-300">\u8981\u5148\u88dd\u5099\u8056\u7d0b\u3002</span>'); return; } if (sg.it.phantom) return;
    if (!(W.__afkDimRiftOn && W.__afkDimRiftOn())) { sys('<span class="text-amber-300">\u8981\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u624d\u80fd\u5347\u6210\u5e7b\u8056\u7d0b\u3002</span>'); return; }
    if (cnt(MERGE) < PHANTOM.merge || cnt(BLOOD) < PHANTOM.blood) { sys('<span class="text-amber-300">\u8981\u805a\u5408\u7684\u8511\u8996\u5875\u57c3 ' + PHANTOM.merge + '\uff0b\u8840\u9f8d\u947d ' + PHANTOM.blood + '\u3002</span>'); return; }
    take(MERGE, PHANTOM.merge); take(BLOOD, PHANTOM.blood); sg.it.phantom = 1;
    sys('<span class="font-bold" style="color:#c4b5fd">\u2726 \u8056\u7d0b\u300c' + sg.L + '\u300d\u6210\u4e86\u5e7b\u8056\u7d0b\uff1a\u591a\u4e86\u300c' + PH[sg.L][0] + '\u300d\u2014\u2014' + esc(PH[sg.L][1]) + '\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }

  
  
  var rowOf = function (it) { return it ? (BY[it.dimV] || BY[it.id] || null) : null; };
  var equipped = function (p) { var e = p && p.eq; if (!e) return []; return Object.keys(e).map(function (k) { return e[k]; }).filter(function (it) { return it && rowOf(it); }); };
  var lv = function (it) { return Math.max(0, Math.min(5, Number(it.dimEn) || 0)); };
  var FX = null;
  var build = function (p) {
    var f = { out: [], taken: [], stat: {}, list: [], setN: {}, set9: {}, ults: [], cores: [], reso: 0 }, add = function (e) { f.list.push(e); }, tg = tagsOf(p);
    equipped(p).forEach(function (it) {
      var r = rowOf(it), n = lv(it), rs = !!(tg[r.th] && n >= 1);
      if (rs) f.reso++;
      [0, 1, 3].forEach(function (i) { if (n >= i + 1) r.fx[i].slice(1).forEach(function (e) { add(rs ? scaleFx(e, (hornRift(6, p) ? 1.6 : RESO) + eyeReso(p, r.th)) : e); }); });
      var pm = W.__afkRaSetPiece ? Number(W.__afkRaSetPiece()) || 1 : 1;   
      if (n >= 3) add(pm > 1 ? scaleFx(PIECE_PG, pm) : PIECE_PG);
      if (n >= 3 && it.dimSet && SETK[it.dimSet]) { var s = SETK[it.dimSet]; s.piece.slice(1).forEach(function (e) { add(pm > 1 ? scaleFx(e, pm) : e); }); f.setN[s.k] = (f.setN[s.k] || 0) + 1; if (n >= 5) f.set9[s.k] = (f.set9[s.k] || 0) + 1; }
      if (n >= 5 && it.dimUlt && ULTK[it.dimUlt]) f.ults.push(ULTK[it.dimUlt]);
    });
    var sg0 = sigilOf(p); if (sg0 && sg0.it.phantom && PH[sg0.L]) add(PH[sg0.L][2]);
    var cut = W.__afkRaSetCut ? Number(W.__afkRaSetCut()) || 0 : 0;   
    f.cut = cut;
    var h8 = hornRift(8, p) ? 1.2 : 1, h9 = hornRift(9, p) ? 1.2 : 1;   
    Object.keys(f.setN).forEach(function (k) { var s = SETK[k], c = f.setN[k]; if (c >= 3) f.cores.push(s.core); var k6 = h8 * eyeSix(p, k), k9 = h9 * eyeNine(p); if (c >= 6 - cut) s.six.slice(1).forEach(function (e) { add(k6 > 1 ? scaleFx(e, k6) : e); }); if ((f.set9[k] || 0) >= 9 - cut) s.nine.slice(1).forEach(function (e) { add(k9 > 1 ? scaleFx(e, k9) : e); }); });
    try { var w0 = p && p.eq && p.eq.wpn; if (w0 && w0.dimLib) seamPg(Math.max(0, Math.min(5, Number(w0.dimLibEn) || 0))).forEach(function (e) { add(h9 > 1 ? scaleFx(e, 1.1) : e); }); } catch (e) {}
    var seenU = {}; f.ults = f.ults.filter(function (u) { if (seenU[u.k]) return false; seenU[u.k] = 1; return true; });
    var seenC = {}; f.cores = f.cores.filter(function (c) { if (seenC[c.n]) return false; seenC[c.n] = 1; return true; });
    f.sum = function (k) { return f.list.filter(function (e) { return e[0] === k; }); };
    f.v = function (k) { return f.sum(k).reduce(function (s, e) { return s + (Number(e[1]) || 0); }, 0); };
    return f;
  };
  var fx = function () { return FX || (FX = build(P())); };
  (W.__afkPgExtraFns = W.__afkPgExtraFns || []).push(function (k) { var p = P(); if (!p) return 0; return fx().list.reduce(function (s0, e) { return e[0] === 'pg' && e[1] === k ? s0 + (Number(e[2]) || 0) : s0; }, 0); });
  var NEWK = { envy: 1, stunHit: 1, cast: 1, faith: 1, rDR: 1, mDR: 1, doubt: 1 };
  var regNew = function () { if (regNew.done || !W.__afkNewFx) return; regNew.done = true; W.__afkNewFx.add(function (ent) { if (ent !== P()) return []; var l = fx().list.filter(function (e) { return NEWK[e[0]]; }); if (buffOn('quickcast')) l = l.concat([['cast', 0.30], ['stunHit', 10]]); return l; }); };
  regNew(); W.addEventListener('load', regNew);
  var dirty = function () { FX = null; };

  
  var STATK = { critDmg: ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'], crit: ['meleeCrit', 'rangedCrit', 'magicCrit'], hit: ['meleeHit', 'rangedHit', 'magicHit'], res5: ['resNone', 'resFire', 'resWater', 'resWind', 'resEarth'] };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); FX = build(p); if (!p || !p.d) return r; try { libUnseal(p.eq && p.eq.wpn); } catch (e) {} if (!p._allyName) { syncFlags(); syncSoul(); }
        FX.sum('stat').forEach(function (e) { if (e[1] === 'mhpPct') return; (STATK[e[1]] || [e[1]]).forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + e[2]; }); });
        if (eDR) eDR[1] = Math.min(2, FX.v('erode')); if (eFL) eFL[1] = FX.v('floor');
      } catch (e) { console.warn('[AFK-dimrelic] stats', e); }
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { if (p !== P()) return; var pct = fx().sum('stat').filter(function (e) { return e[1] === 'mhpPct'; }).reduce(function (s, e) { return s + e[2]; }, 0); if (pct) p.mhp = Math.round(p.mhp * (1 + pct / 100)); });
  var DRm = W.__afkDimRift, eDR = null, eFL = null;
  if (DRm) {
    eDR = ['\u6b21\u5143\u907a\u7269', 0, function (p) { return p === P(); }]; DRm.REDUCE.push(eDR);
    eFL = ['\u6b21\u5143\u907a\u7269', 0, function (p) { return p === P(); }]; DRm.FLOOR.push(eFL);
    DRm.RECOVER.push(['\u6b21\u5143\u907a\u7269\u5957\u88dd\u6548\u679c \u88c2\u9699\u884c\u8005\uff089 \u4ef6\uff09',   
      function (p) { return p === P() ? fx().v('recover') : 0; }]);
  }

  
  var B = { bank: 0, rallyP: 0, hits: 0, lastHit: 0, tgt: null, same: 0, combatAt: 0, lastFight: 0, buffs: {}, cd: {}, next: [], tideUntil: 0, hurtCd: 0, bigCd: 0, reviveCd: 0 };
  var now = function () { return tk(); };
  var inRift = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };
  var hasDebuff = function (m) { var t = now(); return !!(m && ((m._afkEnvy && m._afkEnvy.u > Date.now()) || (m._dimInk || 0) > t || (m._dimBurn && m._dimBurn.until > t) || (m._dimPoison && m._dimPoison.until > t) || (m.st && ((m.st.stun || 0) > 0 || (m.st.freeze || 0) > 0)))); };
  var burning = function (m) { return !!(m && m._dimBurn && m._dimBurn.until > now()); };
  var condOk = function (c, m, opt, crit) {
    switch (c) {
      case '': return true; case 'rift': return inRift(); case 'boss': return !!(m && m.boss);
      case 'bossLow': return !!(m && m.boss && m.curHp < m.hp * 0.5); case 'low30': return !!(m && m.curHp < m.hp * 0.3);
      case 'burn': return burning(m); case 'debuff': return hasDebuff(m); case 'ranged': return opt && opt.kind === 'ranged'; case 'magic': return opt && opt.kind === 'magic';
      case 'bossCrit': return !!(m && m.boss && crit);
      case 'selfLow30': case 'selfLow50': var pp = P(); return !!(pp && pp.hp < pp.mhp * (c === 'selfLow30' ? 0.3 : 0.5));
    } return false;
  };
  var hurtMob = function (m, v) {
    if (!m || m._dead || !(v > 0)) return; m.curHp -= Math.floor(v);
    if (m.curHp <= 0) { var i = mobs().indexOf(m); if (i >= 0) { m.curHp = 0; try { killMob(i); } catch (e) {} } }
  };
  var liveMobs = function () { return mobs().filter(function (m) { return m && !m._dead && m.curHp > 0 && !m.isAlly; }); };
  var buffOn = function (k) { return (B.buffs[k] || 0) > now(); };
  var dragonTier = function (p) { p = p || P(); var w = p && p.eq && p.eq.wpn, d = w && DB.items[w.id]; return d && d.dimDragon != null ? d.dimDragon : -1; };
  var inDragon = function () { try { var R = W.__afkRiftDg && W.__afkRiftDg.run(); if (R && R.id === 'dragons') return true; } catch (e) {} var s = S(); return !!s.antharas; };
  var isDragon = function (m) { return !!(m && /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u6797\u5fb7\u62dc\u723e|\u5df4\u62c9\u5361\u65af/.test(m.n || '')); };
  W.__afkDimRelic = {
    LIST: LIST, BY: BY, SETS: SETS, ULT: ULT, fx: fx, rowOf: function (it) { return rowOf(it); },
    dragonTier: function () { return inDragon() ? dragonTier() : -1; },
    roomCut: function () { var t = inDragon() ? dragonTier() : -1; return t >= 3 ? 0.75 : t === 2 ? 0.5 : t === 1 ? 0.3 : 0; },
    ignoreArmor: function () { return inDragon() && dragonTier() >= 0; },
    noFury: function () { return inDragon() && dragonTier() >= 2; }
  };

  
  var hooked = false;
  var hookDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return hooked;
    var o = C.damage; hooked = true;
    C.damage = function (actor, target, amount, opt) {
      var p = P();
      try {
        if (p && actor === p && target && amount > 0 && !(opt && opt._dimNested)) {
          var f = fx(), crit = !!(opt && opt.packet && opt.packet.crit), normal = !!(opt && opt.packet), t = now(), mul = 1;
          B.lastFight = t; if (!B.combatAt) B.combatAt = t;
          f.sum('out').forEach(function (e) { if (condOk(e[2], target, opt, crit)) mul += e[1]; });
          
          if (B.tgt !== target) { B.tgt = target; B.same = Math.floor(B.same * (f.v('sameKeep') ? 0.5 : 0)); }
          B.same++; var sameCap = f.v('same'); if (sameCap) mul += Math.min(sameCap, Math.floor(B.same / 10) * 0.01);
          var mins = (t - B.combatAt) / 600, tOut = f.v('timeOut'); if (tOut) mul += Math.min(tOut, Math.floor(mins) * 0.01);
          if (f.v('long') && mins >= 2) mul += f.v('long');
          if (buffOn('agent')) mul += 0.4; if (buffOn('horn')) mul += 0.3; if (buffOn('stop')) mul += 0.5; if (buffOn('endless')) mul += 0.2;
          if (crit && buffOn('stars')) mul *= 1.5;
          
          mul += f.v('partyOut');
          if (target._dimFocus && target._dimFocus.until > t) mul += target._dimFocus.p;
          if (buffOn('rally')) mul += B.rallyP || 0;
          var rg = f.sum('rage'); if (rg.length && p.mhp > 0) { var miss = Math.floor(Math.max(0, 1 - p.hp / p.mhp) * 10); rg.forEach(function (e) { mul += Math.min(e[2], miss * e[1]); }); }
          
          var dt = dragonTier(p); if (dt >= 0 && inDragon() && isDragon(target)) mul += [0.5, 1, 1.5, 2.5][dt];
          if (normal) {
            B.hits++;
            if (f.sum('everyN').length) f.sum('everyN').forEach(function (e) { if (B.hits % e[1] === 0) mul *= e[2]; });
            f.sum('cdHit').forEach(function (e, i) { var key = 'cdh' + i; if (t >= (B.cd[key] || 0)) { B.cd[key] = t + e[1] * 10; mul *= e[2]; if (i === 0 && f.sum('cdStun').length && !target.boss) stunMob(target, f.sum('cdStun')[0][1] || 1); } });
            if (B.critNext) { mul *= B.critNext; B.critNext = 0; }
            if (B.next.length) mul *= B.next.shift();
            if (crit) f.sum('critNext').forEach(function (e) { if (Math.random() < e[1]) B.critNext = e[2]; });
          }
          amount = amount * mul;
          f.sum('flat').forEach(function (e) { amount += e[1]; });
          if (normal && B.bank > 0) { amount += B.bank; B.bank = 0; }
          f.sum('pctTrue').forEach(function (e) { amount += (target.hp || 0) * (target.boss ? e[2] : e[1]); });
          B.lastHit = amount;
          
          var after = amount;
          setTimeout(function () { try { onHit(p, target, after, opt, f); } catch (e) {} }, 0);
        }
      } catch (e) { console.warn('[AFK-dimrelic] out', e); }
      try { if (p && actor !== p && amount > 0 && buffOn('horn') && (p.allies || []).indexOf(actor) >= 0) amount *= 1.3; } catch (e) {}
      try {   
        if (p && actor !== p && amount > 0 && target && (p.allies || []).indexOf(actor) >= 0) {
          var fa = fx(), ka = 1 + fa.v('mercOut') + fa.v('partyOut') + (buffOn('rally') ? (B.rallyP || 0) : 0);
          if (target._dimFocus && target._dimFocus.until > now()) ka += target._dimFocus.p;
          amount *= ka;
        }
      } catch (e) {}
      return o.call(this, actor, target, amount, opt);
    };
    return true;
  };
  var stunMob = function (m, sec) { try { var st = m.st || (m.st = {}); st.stun = Math.max(st.stun || 0, sec * 10); } catch (e) {} };
  function onHit(p, m, v, opt, f) {
    var t = now(), others = liveMobs().filter(function (x) { return x !== m; });
    if (B.collapse && opt && opt.packet) { B.collapse = 0; others.forEach(function (x) { hurtMob(x, v * 0.5); }); }
    f.sum('leech').forEach(function (e) { p.hp = Math.min(p.mhp, p.hp + Math.floor(v * e[1])); if (f.sum('tide').length) B.tideUntil = t + f.sum('tide')[0][1] * 10; });
    f.sum('aoe').forEach(function (e) { if (Math.random() < e[1]) { others.forEach(function (x) { hurtMob(x, v * e[2]); }); } });
    var chain = f.v('copyChain');
    f.sum('copy').forEach(function (e) { if (Math.random() < e[1]) { hurtMob(m, v); if (chain && Math.random() < chain) hurtMob(m, v); } });
    f.sum('stun').forEach(function (e) { if (!m.boss && Math.random() < e[1]) stunMob(m, e[2]); });
    f.sum('splash').forEach(function (e) { if (opt && opt.packet && others.length) hurtMob(others[0], v * e[1]); });
    var bx = f.v('burnX') || 1, stackMax = 1 + f.v('burnStack') - (f.sum('burnStack').length ? f.sum('burnStack').length : 0);
    f.sum('burn').forEach(function (e) { if (Math.random() < e[1]) { var b = m._dimBurn && m._dimBurn.until > t ? m._dimBurn : (m._dimBurn = { n: 0, per: 0, until: 0 }); b.n = Math.min(Math.max(1, stackMax), b.n + 1); b.per = Math.max(b.per, v * e[2] * bx); b.until = t + e[3] * 10; } });
    var pmax = 1 + f.v('poisonStack') - (f.sum('poisonStack').length ? f.sum('poisonStack').length : 0);
    f.sum('poison').forEach(function (e) { if (Math.random() < e[1]) { var q = m._dimPoison && m._dimPoison.until > t ? m._dimPoison : (m._dimPoison = { n: 0, per: 0, until: 0 }); q.n = Math.min(Math.max(1, pmax), q.n + 1); q.per = Math.max(q.per, v * e[2]); q.until = t + e[3] * 10; } });
    f.sum('focusMark').forEach(function (e) { var fm = m._dimFocus; if (!fm || fm.until <= t || fm.p < e[2]) m._dimFocus = { until: t + e[1] * 10, p: e[2] }; else fm.until = t + e[1] * 10; });
    var inkX = f.v('inkX');
    f.sum('ink').forEach(function (e) { if (Math.random() < e[1]) { m._dimInk = t + e[2] * 10; m._dimInkK = 0.3 + inkX; } });
  }
  if (!hookDamage()) { try { document.addEventListener('DOMContentLoaded', hookDamage); } catch (e) {} }

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    var p = P(); if (!p) return 1;
    if (ent !== p) { if ((p.allies || []).indexOf(ent) >= 0) { var ka = 1 - fx().v('partyTaken') - fx().v('mercTaken'); return Math.max(0, ka); } return 1; }
    var f = fx(), k = 1, t = now();
    f.sum('taken').forEach(function (e) { if (e[2] === '' || (e[2] === 'boss' && mob && mob.boss) || (e[2] === 'low30' && p.hp < p.mhp * 0.3)) k -= e[1]; });
    var tt = f.v('timeTaken'); if (tt && B.combatAt) k -= Math.min(tt, Math.floor((t - B.combatAt) / 300) * 0.01);
    if (B.tideUntil > t) k -= f.sum('tide').length ? f.sum('tide')[0][2] : 0;
    if (mob && (mob._dimInk || 0) > t) k -= (mob._dimInkK || 0.3) + f.v('inkTaken');
    if (f.v('partyTaken')) k -= f.v('partyTaken');
    if (buffOn('mirrorwall')) k = 0; if (buffOn('nolight')) k *= 0.5; if (buffOn('scale')) k *= 0.6; if (buffOn('invuln')) k = 0;
    if (buffOn('beliefShield')) k *= 0.6; if (buffOn('faithwall')) k *= 0.4; if (B.faithBig > t) k *= 1 - B.faithBigP;
    if (f.v('dodge') && Math.random() < f.v('dodge')) k = 0;
    return Math.max(0, k);
  });
  var R = W.AFK_RELIC_RUNTIME;
  if (R && typeof R.incoming === 'function') {
    var oInc = R.incoming;
    R.incoming = function (target, damage, attacker, opts) {
      var out = oInc.apply(this, arguments);
      try {
        var p = P(); if (p && target === p && typeof out === 'number' && out > 0) {
          var f = fx(), t = now();
          var fb = f.sum('faithBig')[0]; if (fb && out > p.mhp * fb[1] && t >= (B.faithBigCd || 0)) { B.faithBig = t + fb[3] * 10; B.faithBigP = fb[2]; B.faithBigCd = t + fb[4] * 10; }
          if (opts && opts.kind === 'magic' && f.v('magTaken')) out *= Math.max(0, 1 - Math.min(0.9, f.v('magTaken')));
          if (f.v('bank')) B.bank = Math.min(p.mhp * 2, (B.bank || 0) + out * f.v('bank'));
          f.sum('counter').forEach(function (e) { if (attacker && attacker !== p && attacker.curHp > 0 && !attacker.isAlly && mobs().indexOf(attacker) >= 0 && Math.random() < e[1]) hurtMob(attacker, out * e[2]); });
          if (f.sum('bigHit').length && out > p.mhp * 0.2 && t >= B.bigCd) { var bh = f.sum('bigHit')[0]; out *= 1 - bh[2]; B.bigCd = t + bh[3] * 10; }
          var refl = f.v('reflect') + (buffOn('scale') ? 0.2 : 0) + (buffOn('mirrorback') ? 0.5 : 0);
          if (attacker && attacker !== p && refl > 0 && attacker.curHp > 0 && !attacker.isAlly && mobs().indexOf(attacker) >= 0) hurtMob(attacker, out * refl);
          f.sum('thorn').forEach(function (e) { if (attacker && mobs().indexOf(attacker) >= 0 && Math.random() < e[1]) attacker._dimThorn = { until: t + e[4] * 10, pct: attacker.boss ? e[3] : e[2] }; });
          if (p.hp < p.mhp * 0.3 && t >= B.hurtCd) f.sum('hurtHeal').forEach(function (e) { if (Math.random() < e[1]) { p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * e[2])); B.hurtCd = t + e[3] * 10; } });
          if (out >= p.hp) {
            if (hasUlt('death') && ready('death')) { use('death'); out = Math.max(0, p.hp - 1); B.buffs.invuln = t + 30; clog(tag('\u501f\u4f86\u7684\u6b7b\u4ea1') + '\u6b7b\u4ea1\u88ab\u63a8\u9072\u4e86\u3002'); }
            else if (f.sum('revive').length && t >= B.reviveCd) { var rv = f.sum('revive')[0]; B.reviveCd = t + rv[2] * 10; out = Math.max(0, p.hp - 1); setTimeout(function () { try { p.hp = Math.max(p.hp, Math.floor(p.mhp * rv[1])); } catch (e) {} }, 0); clog(tag('\u7121\u76e1') + '\u4f60\u53c8\u7ad9\u4e86\u8d77\u4f86\u3002'); }
          }
        }
      } catch (e) {}
      return out;
    };
  }
  if (typeof W.foulWaterHealMult === 'function') {
    var oFoul = W.foulWaterHealMult;
    W.foulWaterHealMult = function (target) { var m = oFoul.apply(this, arguments); try { var p0 = P(); if (target === p0 && fx().v('healIn')) m *= 1 + fx().v('healIn'); if (p0 && fx().v('partyHealIn') && (target === p0 || (p0.allies || []).indexOf(target) >= 0)) m *= 1 + fx().v('partyHealIn'); } catch (e) {} return m; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  
  var wrapG = function (name, fn) { var o = W[name]; if (typeof o !== 'function' || o.__afkDimPet) return; var g = function () { return fn(o, this, arguments); }; g.__afkDimPet = true; W[name] = g; try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  var petV = function (k) { try { return P() ? fx().v(k) : 0; } catch (e) { return 0; } };
  var petHook = function () {
    wrapG('petMasteryDmgMult', function (o, self, a) { return o.apply(self, a) * (1 + petV('petOut')); });
    wrapG('petMasteryTakenMult', function (o, self, a) { return o.apply(self, a) * Math.max(0.1, 1 - petV('petTaken')); });
    wrapG('petMasteryHitMult', function (o, self, a) { return o.apply(self, a) * (1 + petV('petHit')); });
    wrapG('summonDamageMult', function (o, self, a) { var r = o.apply(self, a); return a[1] === P() ? r * (1 + petV('petOut')) : r; });
    var leech = function () { var p = P(), v = petV('petLeech'); if (p && v > 0 && !p.dead) p.hp = Math.min(p.mhp, p.hp + Math.max(1, Math.floor(p.mhp * v))); };
    wrapG('petAttackOnce', function (o, self, a) { var r = o.apply(self, a); try { leech(); } catch (e) {} return r; });
    wrapG('summonAttack', function (o, self, a) { var r = o.apply(self, a); try { if (a[1] === P()) leech(); } catch (e) {} return r; });
  };
  petHook(); W.addEventListener('load', petHook);
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mobs()[idx], was = !!(m && m._dead), r = oKill.apply(this, arguments);
      try { var p = P(); if (p && m && !was && m._dead && !p.dead) { var kh = fx().v('killHeal'); if (kh) p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * kh)); dropDragon(m); var dr0 = drec(); if (dr0 && dr0.libEn && dr0.ero) { dr0.resBack = Math.min(dr0.ero, (dr0.resBack || 0) + 5 * dr0.libEn); } } } catch (e) {}
      return r;
    };
  }

  
  var tag = function (s) { return '<span class="font-bold" style="color:#67e8f9">\u3010' + s + '\u3011</span>'; };
  var hasUlt = function (k) { return fx().ults.some(function (u) { return u.k === k; }); };
  var ready = function (k) { return now() >= (B.cd['u' + k] || 0); };
  var use = function (k, cd) { var u = ULTK[k]; B.cd['u' + k] = now() + (cd || (u && u.cd) || 60) * 10; };
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && a.curHp > 0; })); };
  var heal = function (x, pct) { if (x === P()) x.hp = Math.min(x.mhp, x.hp + Math.floor(x.mhp * pct)); else x.curHp = Math.min(x.mhp, (x.curHp || 0) + Math.floor(x.mhp * pct)); };
  var tgt = function () { try { var t = typeof getTarget === 'function' ? getTarget() : null; if (t && !t._dead && t.curHp > 0) return t; } catch (e) {} return liveMobs()[0]; };
  var drec = function () { try { return DRm && DRm.rec(P()); } catch (e) { return null; } };
  function castUlt(u) {
    var p = P(), t = now(), ms = liveMobs(), tg = tgt(), last = Math.max(1, B.lastHit || (p.d && p.d.meleeDmg) || 50);
    switch (u.k) {
      case 'collapse': if (!tg) return false; B.next.push(12); B.collapse = 1; break;
      case 'ladder': if (!tg) return false; B.next.push(3, 3, 3, 3, 3); break;
      case 'stop': if (!ms.length) return false; ms.forEach(function (m) { stunMob(m, m.boss ? 1 : 3); }); B.buffs.stop = t + 80; break;
      case 'tentacle': if (!ms.length) return false; for (var i = 0; i < 8; i++) hurtMob(ms[Math.floor(Math.random() * ms.length)], last); break;
      case 'meteor': if (!ms.length) return false; ms.forEach(function (m) { hurtMob(m, p.mhp * (m.boss ? 1 : 3)); }); break;
      case 'drill': if (!tg) return false; tg._dimBurn = { n: 1, per: last, until: t + 100 }; break;
      case 'mirrorwall': if (!ms.length) return false; B.buffs.mirrorwall = t + 40; break;
      case 'song': if (p.hp >= p.mhp * 0.7) return false; party().forEach(function (x) { heal(x, 0.4); }); break;
      case 'stitch': if (p.hp >= p.mhp * 0.3) return false; p.hp = Math.max(p.hp, Math.floor(p.mhp * 0.7)); break;
      case 'nolight': var r = drec(); if (!r || !(r.light > 0)) return false; r.light = 0; B.buffs.nolight = t + 60; try { calcStats(); } catch (e) {} break;
      case 'death': return false;
      case 'scale': if (!ms.length) return false; B.buffs.scale = t + 80; break;
      case 'envyblade': if (!ms.length) return false; ms.forEach(function (m) { var e0 = m._afkEnvy && m._afkEnvy.u > Date.now() ? m._afkEnvy.p : 0; m._afkEnvy = { u: Date.now() + 8000, p: Math.max(e0, 0.25) }; }); break;
      case 'faithwall': if (!ms.length) return false; B.buffs.faithwall = t + 60; break;
      case 'quickcast': if (!ms.length) return false; B.buffs.quickcast = t + 100; break;
      case 'agent': if (!ms.length) return false; B.buffs.agent = t + 150; break;
      case 'horn': if (!ms.length) return false; B.buffs.horn = t + 100; break;
      case 'stars': if (!ms.length) return false; B.buffs.stars = t + 120; break;
      case 'sand': var r2 = drec(); if (!r2 || !(r2.ero > 100)) return false; r2.ero = 0; try { calcStats(); } catch (e) {} break;
      default: return false;
    }
    use(u.k); clog(tag(u.n) + esc(u.d));
    return true;
  }
  function castCore(c) {
    var p = P(), t = now(), ms = liveMobs(), tg = tgt(), last = Math.max(1, B.lastHit || 50), key = 'c' + c.n;
    if (t < (B.cd[key] || 0)) return;
    var ok = true;
    switch (c.n) {
      case '\u88c2\u9699\u6b65': var r = drec(); if (r && r.ero > 0) { r.ero = Math.max(0, r.ero - 150);   try { calcStats(); } catch (e) {} } else ok = false; break;
      case '\u661f\u8755': if (tg) B.next.push(2); else ok = false; break;
      case '\u6f6e\u6c50': if (p.hp < p.mhp) heal(p, 0.06); else ok = false; break;
      case '\u7e2b\u5408': if (tg) hurtMob(tg, p.mhp); else ok = false; break;
      case '\u589c\u5149': var r3 = drec(); if (r3 && r3.light > 0) { r3.light = Math.max(0, r3.light - 2); try { calcStats(); } catch (e) {} } else ok = false; break;
      case '\u7121\u76e1': if (ms.length) B.buffs.endless = t + 150; else ok = false; break;
      case '\u93e1\u8fd4': if (ms.length) B.buffs.mirrorback = t + 30; else ok = false; break;
      case '\u71ce\u539f': if (ms.length) ms.forEach(function (m) { m._dimBurn = { n: 1, per: last * 0.3, until: t + 50 }; }); else ok = false; break;
      case '\u58a8\u6f6e': if (ms.length) ms.forEach(function (m) { m._dimInk = t + 50; m._dimInkK = 0.3 + fx().v('inkX'); }); else ok = false; break;
      case '\u4fe1\u5ff5\u4e4b\u76fe': if (ms.length) B.buffs.beliefShield = t + 60; else ok = false; break;
      case '\u505c\u64fa': if (ms.length) ms.forEach(function (m) { stunMob(m, m.boss ? 0.5 : 2); }); else ok = false; break;
    }
    if (ok) B.cd[key] = t + c.cd * 10;
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = tk(), r = oTick.apply(this, arguments);
      try {
        var p = P(), t = tk(); if (!p || t === t0) return r;
        if (p.dead || (typeof mapState !== 'undefined' && /^town/.test(mapState.current || ''))) { B.combatAt = 0; B.same = 0; B.tgt = null; }
        
        var cc = Math.min(1, fx().v('cc')); if (cc && p.statuses) ['stun', 'freeze'].forEach(function (k) { if (p.statuses[k] > 0) { if (cc >= 1) p.statuses[k] = 0; else if (Math.random() < cc) p.statuses[k] = Math.max(0, p.statuses[k] - 1); } });
        if (t % 10 !== 0) return r;
        var f = fx(), sec = Math.floor(t / 10);
        if (p.dead) return r;
        if (!B.combatAt && liveMobs().length) B.combatAt = t;
        f.sum('regen').forEach(function (e) { if (sec % e[2] === 0) heal(p, e[1]); });
        f.sum('regenParty').forEach(function (e) { if (sec % e[2] === 0) party().forEach(function (x) { heal(x, e[1]); }); });
        f.sum('mp').forEach(function (e) { if (sec % e[2] === 0) p.mp = Math.min(p.mmp || 0, (p.mp || 0) + Math.floor((p.mmp || 0) * e[1])); });
        
        if (liveMobs().length) {
          f.sum('rally').forEach(function (e, i) { var key = 'rally' + i; if (t >= (B.cd[key] || 0)) { B.cd[key] = t + e[1] * 10; B.buffs.rally = t + e[2] * 10; B.rallyP = e[3]; } });
          f.sum('massStun').forEach(function (e, i) { var key = 'mst' + i; if (t >= (B.cd[key] || 0)) { B.cd[key] = t + e[1] * 10; liveMobs().forEach(function (m) { stunMob(m, m.boss ? e[3] : e[2]); }); } });
        }
        
        liveMobs().forEach(function (m) {
          if (m._dimBurn && m._dimBurn.until > t) hurtMob(m, m._dimBurn.per * (m._dimBurn.n || 1));
          if (m._dimPoison && m._dimPoison.until > t) hurtMob(m, m._dimPoison.per * (m._dimPoison.n || 1));
          if (m._dimThorn && m._dimThorn.until > t) hurtMob(m, (m.hp || 0) * m._dimThorn.pct);
        });
        
        if (dragonTier(p) >= 3 && inDragon() && sec % 30 === 0) liveMobs().filter(isDragon).forEach(function (m) { hurtMob(m, m.hp * 0.01); });
        if (!liveMobs().length && !f.ults.some(function (u) { return !u.off; })) return r;
        f.cores.forEach(castCore);
        f.ults.forEach(function (u) { if (ready(u.k)) castUlt(u); });
      } catch (e) { console.warn('[AFK-dimrelic] tick', e); }
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  function dropDragon(m) {
    try {
      var R2 = W.__afkRiftDg && W.__afkRiftDg.run(); if (!R2 || R2.id !== 'dragons' || !m._rdBoss) return;
      var n = 3 + Math.floor(Math.random() * 3); gainItem(FRAG, n, true, true);
      var got = '\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247 ×' + n;
      if (Math.random() < 0.1) { gainItem('dimr_dragon_0', 1, true, true); got += '\u3001<b>' + esc(DB.items.dimr_dragon_0.n) + '</b>'; }
      sys('<span class="text-fuchsia-300">' + esc(m.n) + ' \u7559\u4e0b\u4e86 ' + got + '\u3002</span>');
    } catch (e) {}
  }

  
  var LIB = { en: [100, 150, 200, 250, 500], rate: [100, 80, 60, 40, 100] };
  var WTYPES = WT.map(function (w) { return w[0]; });
  var wpnOf = function (p) { var w = p && p.eq && p.eq.wpn; return w && DB.items[w.id] ? w : null; };
  var isSup = function (it) { var d = it && DB.items[it.id]; return !!(d && d.type === 'wpn' && d.relicEvo != null); };
  var libMats = function () {
    var used = {}, out = {};
    
    
    
    var REL_WT = {
      '\u55ae\u624b\u528d': 'relic_goblin_blade relic_gladiator_scimitar relic_orc_cleaver relic_hobgoblin_grinder relic_orc_butcher relic_pirate_scimitar relic_boss_odi relic_boss_crypt18 relic_fill_m12 relic_fill_m69 relic_fill_b01 relic_echo_sanct_cursed_knight relic_echo_iv_deathsword relic_echo_iv_hatin relic_echo_de_elder_andis relic_echo_sanct_giltas relic_true_dk_flameblade relic_nemesis_runesword',
      '\u9b54\u6756': 'relic_zombie_shin relic_beholder_gaze relic_boss_melo relic_boss_orcelder relic_boss_pan relic_boss_naga relic_boss_bast relic_boss_desire relic_fill_m14 relic_fill_m31 relic_fill_m42 relic_fill_m47 relic_fill_m70 relic_fill_b09 relic_fill_b19 relic_fill_b34 relic_fill_b40 relic_fill_b48 relic_fill_b74 relic_echo_flame_baless relic_echo_iv_blackelder relic_echo_iv_baless relic_echo_iv_baphomet relic_echo_de_elder_balos relic_echo_de_elder_balud',
      '\u5315\u9996': 'relic_doberman_fang relic_orc_nail relic_boss_kajie relic_boss_sadtio relic_boss_rat relic_fill_m18 relic_fill_m29 relic_fill_m64 relic_fill_b37 relic_fill_b61 relic_echo_demon_assassin relic_echo_pride_phantom_boss relic_echo_ice_demon relic_echo_chaos_boss',
      '\u5f13': 'relic_giantant_antenna relic_boss_red relic_boss_griffin relic_fill_m13 relic_fill_b33 relic_fill_b69 relic_fill_b76 relic_echo_phoenix',
      '\u96d9\u624b\u528d': 'relic_venom_fang relic_parrot_beak relic_elmore_greatsword relic_boss_skelwar relic_fill_m25 relic_fill_m43 relic_fill_b17 relic_fill_b22 relic_fill_b42 relic_fill_b66 relic_fill_b75 relic_echo_giant_ancient relic_echo_nm_034 relic_echo_de_elder_taimas',
      '\u5947\u53e4\u7378': 'relic_croc_soul relic_dream_mushroom_soul relic_dream_flamesoul relic_mini_darkelf relic_echo_ant_kama_king relic_echo_valakas',
      '\u5341\u5b57\u5f13': 'relic_whirlwind_xbow relic_modded_crossbow relic_echo_ant_queen',
      '\u77db': 'relic_bk_lance relic_boss_saka relic_boss_reaper relic_boss_necro relic_fill_m04 relic_fill_m24 relic_fill_m55 relic_fill_b07 relic_fill_b36 relic_fill_b56 relic_fill_b78 relic_echo_skel_spear',
      '\u9396\u93c8\u528d': 'relic_boss_dela relic_boss_tamer relic_boss_warden relic_fill_b57 relic_echo_pride_marcus_vampire',
      '\u96d9\u5200': 'relic_boss_scar relic_fill_m19 relic_fill_b15 relic_fill_b71 relic_echo_sanct_cursed_fighter relic_echo_de_elder_captain relic_echo_de_king_slayer relic_echo_iv_demonshadow relic_echo_pride_reaper_boss relic_echo_de_elder_batas',
      '\u92fc\u722a': 'relic_boss_wag relic_boss_ghoulking relic_fill_m16 relic_fill_m59 relic_fill_b18 relic_fill_b59 relic_echo_sanct_scavenger relic_echo_chaos_priest_beast relic_echo_flame_demon relic_echo_de_king_baranka relic_echo_pride_panther_boss relic_echo_de_elder_ramas relic_echo_ant_antharas_mad',
      '\u55ae\u624b\u528d/\u6b66\u58eb\u5200': 'relic_boss_ronin relic_fill_m20 relic_fill_b77 relic_echo_pride_vander_mob relic_echo_pride_vander_boss',
      '\u96d9\u624b\u920d\u5668': 'relic_boss_dwarfgen relic_boss_dudama relic_boss_aruba relic_fill_m48 relic_fill_m71 relic_fill_b04 relic_fill_b30 relic_fill_b73 relic_echo_flame_avatar relic_echo_iv_imp',
      '\u55ae\u624b\u920d\u5668': 'relic_echo_death_boss'
    }, REL_WT_BY = {};
    Object.keys(REL_WT).forEach(function (k) { REL_WT[k].split(' ').forEach(function (id) { REL_WT_BY[id] = k.split('/'); }); });
    relWtBy = REL_WT_BY;
    
    
    var libBase = function (x) { var d = x && DB.items[x.id]; if (!d || d.type !== 'wpn' || !d.relic || d.relicEvo != null || d.gmOnly || d.dimRelic || d.dimDragon != null || x.dimV || x.dimLib) return null; return d.relicBase || String(x.id).split('~')[0]; };
    var libRank = function (x) { var d = DB.items[x.id] || {}; return (d.relicAsc != null ? 100 + (Number(d.relicAsc) || 0) : 0) + (Number(d.relicPlus) || 0); };
    var libSlots = function (x) {
      var bid = libBase(x); if (!bid || !DB.items[bid]) return [];
      var cs = catalogSlot(bid); if (cs) return [cs];
      if (REL_WT_BY[bid]) return REL_WT_BY[bid];
      var out = [], fam = null, tg = [];
      try { fam = typeof atkSpdFamily === 'function' ? atkSpdFamily(bid) : null; } catch (e) {}
      try { tg = typeof getWeaponTags === 'function' ? getWeaponTags(bid) : []; } catch (e) {}
      if (fam === '\u55ae\u624b\u77db' || fam === '\u96d9\u624b\u77db') fam = '\u77db';
      if (fam && WTYPES.indexOf(fam) >= 0) out.push(fam);
      if (tg.indexOf('\u6b66\u58eb\u5200') >= 0 && out.indexOf('\u6b66\u58eb\u5200') < 0) out.push('\u6b66\u58eb\u5200');
      return out;
    };
    var qiguRank = function (x) { var bid = libBase(x), d = bid && DB.items[bid]; if (!d || !d.qigu) return 0; return (catalogSlot(bid) === '\u5947\u53e4\u7378' ? 1 : /^relic_echo_/.test(bid) ? 3 : 2) * 1000 + libRank(x); };
    WTYPES.forEach(function (t) {
      var c = inv().filter(function (x) { return x && !x.lock && !used[x.uid] && (libSlots(x).indexOf(t) >= 0 || (t === '\u5947\u53e4\u7378' && qiguRank(x) > 0)); });
      if (t === '\u5947\u53e4\u7378') c.sort(function (a, b) { return qiguRank(a) - qiguRank(b); });
      else c.sort(function (a, b) { return libRank(a) - libRank(b); });
      out[t] = c[0] || null; if (out[t]) used[out[t].uid] = 1;
    });
    return out;
  };
  function liberate() {
    var p = P(), w = wpnOf(p); if (!w || !isSup(w)) { sys('<span class="text-amber-300">\u8981\u5148\u88dd\u5099\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\u7684\u6b66\u5668\u3002</span>'); return; }
    if (w.dimLib) { sys('<span class="text-amber-300">\u5df2\u7d93\u662f\u6b21\u5143\u652f\u914d\u4e86\u3002</span>'); return; }
    var m = libMats(), miss = WTYPES.filter(function (t) { return !m[t]; }); if (miss.length) { sys('<span class="text-amber-300">\u9084\u7f3a\u9019\u4e9b\u7a2e\u985e\u7684\u907a\u7269\u6b66\u5668\uff08\u80cc\u5305\u88e1\u3001\u6c92\u4e0a\u9396\uff09\uff1a' + esc(miss.join('\u3001')) + '\u3002</span>'); return; }
    WTYPES.forEach(function (t) { var x = m[t], i = p.inv.indexOf(x); if (i >= 0) { if ((x.cnt || 1) > 1) x.cnt--; else p.inv.splice(i, 1); } });
    w.dimLib = 1; w.dimLibEn = 0; try { libUnseal(w); } catch (e) {}
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 ' + esc(DB.items[w.id].n) + ' \u6399\u958b\u4e86\u5c01\u5370\u2014\u2014\u5b83\u6210\u4e86\u300c\u6b21\u5143\u652f\u914d\u300d\u3002</span>'); syncFlags(); try { calcStats(); saveGame(); } catch (e) {}
  }
  function libEnhance() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), w = wpnOf(p); if (!w || !w.dimLib) return; var n = w.dimLibEn || 0; if (n >= 5) return;
    var need = LIB.en[n]; if (cnt(DUST) < need) { sys('<span class="text-amber-300">\u7570\u5316\u661f\u5875\u4e0d\u5920\uff08\u8981 ' + need + '\uff09\u3002</span>'); return; }
    if (Math.random() * 100 >= LIB.rate[n]) { sys('<span class="text-amber-300">\u5f37\u5316\u5931\u6557\u4e86\u3002\uff08\u4e0d\u964d\u7d1a\u3001\u6750\u6599\u6c92\u6709\u88ab\u6263\uff09</span>'); return; }
    take(DUST, need); w.dimLibEn = n + 1;
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 \u6b21\u5143\u652f\u914d\u3002\u7e2b\u5929' + '\u2605'.repeat(w.dimLibEn) + '</span>'); syncFlags(); try { calcStats(); saveGame(); } catch (e) {}
  }
  
  var HORN = { stone: 100, blood: 5000, max: 10, block: [30, 40, 45, 50],
    cost: [null, [100, 5000, 0, 0], [100, 5000, 0, 0], [100, 5000, 0, 0], [200, 10000, 50, 0], [200, 10000, 50, 0], [200, 10000, 50, 0], [300, 20000, 100, 0], [300, 20000, 100, 0], [300, 20000, 100, 0], [500, 50000, 0, 1000]],
    txt: [null, '\u8056\u5341\u5b57\u4e4b\u76fe\u64cb\u4fb5\u8755 40%', '\u8056\u5341\u5b57\u4e4b\u76fe\u64cb\u4fb5\u8755 45%', '\u8056\u5341\u5b57\u4e4b\u76fe\u64cb\u4fb5\u8755 50%', '\u9762\u677f\u518d\u53d6\u56de 5%\uff08\u53d6\u56de\u4e0a\u9650 +5%\uff09', '\u5149\u8755\u6bcf\u5c64\u6548\u679c \u221220%\u3001\u4fb5\u8755\u6263\u8840 \u221220%',
      '\u6b21\u5143\u907a\u7269\u7684\u4e3b\u984c\u5171\u9cf4 ×1.5 \u2192 ×1.6', '\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3 +10%\u3001\u6d41\u6d3e\u5149\u74b0\u6548\u679c +10%', '\u6b21\u5143\u907a\u7269\u5957\u88dd\u7684 6 \u4ef6\u6548\u679c +20%', '\u5957\u88dd\u7684 9 \u4ef6\u6548\u679c +20%\u3001\u7e2b\u5929\u7684\u6d41\u6d3e\u80fd\u529b +10%',
      '\u865f\u89d2\u4e4b\u97f3\uff1a\u6bcf 60 \u79d2\u5168\u968a 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +20%\uff1b\u5927\u7d55\u51b7\u537b \u221210%'] };
  var hornOf = function (p) { try { p = p || P(); if (!p || p.classicMode || !(p.eq && p.eq.horn)) return 0; var r = DRm && DRm.rec(p); return Math.max(0, Math.min(HORN.max, Number(r && r.hornLv) || 0)); } catch (e) { return 0; } };
  var hornRift = function (n, p) { return hornOf(p) >= n && inRift(); };
  
  var eyeReso = function (p, th) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.reso(p, th)) || 0 : 0; } catch (e) { return 0; } };
  var eyeSix = function (p, k) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.six(p, k)) || 1 : 1; } catch (e) { return 1; } };
  var eyeNine = function (p) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.nine(p)) || 1 : 1; } catch (e) { return 1; } };
  var eyeItem = function (p) { var e = p && p.eq && p.eq.eye, d = e && DB.items[e.id]; return d && d.eyeLv === 3 ? e : null; };
  var eyeCost = function (it, n) { var ED = W.__afkEyeDim, d = DB.items[it.id]; return ED ? (d.eyeFour ? ED.EN.costFour : ED.EN.costOne)[n] : null; };
  var eyeNeed = function (c) { return ['\u7570\u5316\u6b21\u5143\u7d50\u6676 ×' + c[0]].concat(c[1] ? ['\u8840\u9f8d\u947d ' + c[1].toLocaleString()] : []).concat(c[2] ? ['\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3 ×' + c[2]] : []).concat(c[3] ? ['\u7570\u754c\u9f8d\u947d ' + c[3].toLocaleString()] : []).join('\uff0b'); };
  var eyeOk = function (c) { var xd = 0; try { xd = Number(W.__afkWbMonth.xdia.get()) || 0; } catch (e) {} return !!c && cnt(XCRY) >= c[0] && cnt(BLOOD) >= c[1] && cnt(LSTONE) >= c[2] && xd >= c[3]; };
  function eyeUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    var p = P(), it = eyeItem(p); if (!it) { sys('<span class="text-amber-300">\u8981\u5148\u5728\u9b54\u773c\u6b04\u88dd\u4e0a\u6b21\u5143\u9b54\u773c\u6216\u56db\u9f8d\u4e4b\u77b3\u3002</span>'); return; }
    var n = Math.max(0, Number(it.eyeEn) || 0); if (n >= 5) return;
    var c = eyeCost(it, n + 1); if (!eyeOk(c)) { sys('<span class="text-amber-300">\u8981 ' + eyeNeed(c) + '\u3002</span>'); return; }
    take(XCRY, c[0]); if (c[1]) take(BLOOD, c[1]); if (c[2]) take(LSTONE, c[2]); if (c[3]) W.__afkWbMonth.xdia.adjust(-c[3]);
    it.eyeEn = n + 1; var d = DB.items[it.id], L = d.eyeFour ? W.__afkEyeDim.EN.four : W.__afkEyeDim.EN.one;
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 ' + esc(d.n) + ' \u6b21\u5143\u5f37\u5316 +' + it.eyeEn + '\uff08\u6b21\u5143\u88c2\u7e2b\u88e1\uff09\uff1a' + esc(L[it.eyeEn]) + '\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  W.__afkHorn = { lv: hornOf, at: hornRift, HORN: HORN };
  
  try { var HKd = W.__afkDimHooks = W.__afkDimHooks || { outAdd: [], lightCut: [], execPct: [], lightMaxCut: [], eroMult: [] }; (HKd.lightCut = HKd.lightCut || []).push(function (p) { return hornOf(p) >= 5 ? 0.2 : 0; }); } catch (e) {}
  (W.__afkErodeCuts = W.__afkErodeCuts || []).push(function (p) { return hornOf(p) >= 5 ? 0.2 : 0; });
  
  (W.__afkPgExtraFns = W.__afkPgExtraFns || []).push(function (k) { return k === 'cSkill' && hornRift(7) ? 10 : 0; });
  W.__afkHornAura = function () { return hornRift(7) ? 1.1 : 1; };
  
  var HV = { at: 0, until: 0 };
  var hornTick = function () {
    try {
      var t = (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0; if (t % 10 !== 0 || !hornRift(10)) return;
      var live = ((typeof mapState !== 'undefined' && mapState.mobs) || []).some(function (m) { return m && !m._dead && m.curHp > 0 && !m.isAlly; }); if (!live || t < HV.at) return;
      HV.at = t + 600; HV.until = t + 100;
      try { if (typeof logCombat === 'function' && !state.ff) logCombat('<span class="font-bold" style="color:#fde047">\u3010\u865f\u89d2\u4e4b\u97f3\u3011</span>\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u97ff\u8d77\uff0c\u5168\u968a 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +20%\u3002', 'magic'); } catch (e) {}
    } catch (e) {}
  };
  if (typeof W.tick === 'function') { var oTickH = W.tick; W.tick = function () { var t0 = (typeof state !== 'undefined' && state) ? state.ticks : 0, r = oTickH.apply(this, arguments); try { if (state.ticks !== t0) hornTick(); } catch (e) {} return r; }; try { (0, eval)('tick = window.tick'); } catch (e) {} }
  var hornHooked = false;
  var hornHook = function () {
    var C = W.AFK_CARD_COMBAT; if (hornHooked || !C || typeof C.damage !== 'function') return; hornHooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var v = o.apply(this, arguments);
      try { if (v > 0 && HV.until > (Number(state.ticks) || 0) && hornRift(10)) { var p = P(); if (actor === p || (p && (p.allies || []).indexOf(actor) >= 0)) v = Math.floor(v * 1.2); } } catch (e) {}
      return v;
    };
  };
  hornHook(); W.addEventListener('load', hornHook);
  
  var hornCdr = function () {
    var o = W.__afkCdrMult; if (o && o.__afkHorn) return;
    var f = function (p, s) { var m = typeof o === 'function' ? o.apply(this, arguments) : 1; try { if (s && s.type === '\u5927\u7d55' && p === P() && hornRift(10)) m *= 0.9; } catch (e) {} return m; };
    f.__afkHorn = 1; W.__afkCdrMult = f;
  };
  W.addEventListener('load', function () { setTimeout(hornCdr, 0); });
  var STONES = ['afk_asc_stone_wpn', 'afk_asc_stone_arm', 'afk_asc_stone_acc'];
  var stoneCnt = function () { return STONES.reduce(function (s, id) { return s + cnt(id); }, 0); };
  var takeStones = function (n) { STONES.forEach(function (id) { var c = Math.min(n, cnt(id)); if (c > 0) { take(id, c); n -= c; } }); };
  var hornNeed = function (n) { var c = HORN.cost[n]; if (!c) return ''; return ['\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3 ×' + c[0], '\u8840\u9f8d\u947d ' + c[1].toLocaleString()].concat(c[2] ? ['\u7570\u5316\u6b21\u5143\u7d50\u6676 ×' + c[2]] : []).concat(c[3] ? ['\u7570\u754c\u9f8d\u947d ' + c[3].toLocaleString()] : []).join('\uff0b'); };
  var hornXd = function () { try { var X = W.__afkWbMonth; return X && X.xdia ? Number(X.xdia.get()) || 0 : 0; } catch (e) { return 0; } };
  var hornOk = function (n) { var c = HORN.cost[n]; return !!c && cnt(LSTONE) >= c[0] && cnt(BLOOD) >= c[1] && cnt(XCRY) >= c[2] && hornXd() >= c[3]; };
  var hornReq = function (n) { var c = HORN.cost[n], K = W.__afkNpcKit; if (!c || !K) return ''; var l = [K.reqTxt(cnt(LSTONE), c[0], '\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3'), K.reqTxt(cnt(BLOOD), c[1], '\u8840\u9f8d\u947d')]; if (c[2]) l.push(K.reqTxt(cnt(XCRY), c[2], '\u7570\u5316\u6b21\u5143\u7d50\u6676')); if (c[3]) l.push(K.reqTxt(hornXd(), c[3], '\u7570\u754c\u9f8d\u947d')); return l.join('\u3000'); };
  function hornUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), r = drec(); if (!p || !r) return; if (cnt('afk_anakin_horn') < 1 && !(p.eq && p.eq.horn)) { sys('<span class="text-amber-300">\u4f60\u9084\u6c92\u6709\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u3002</span>'); return; }
    var lvh = r.hornLv || 0; if (lvh >= HORN.max) return;
    var c = HORN.cost[lvh + 1], X = W.__afkWbMonth, xd = 0; try { xd = X && X.xdia ? Number(X.xdia.get()) || 0 : 0; } catch (e) {}
    if (cnt(LSTONE) < c[0] || cnt(BLOOD) < c[1] || cnt(XCRY) < c[2] || xd < c[3]) { sys('<span class="text-amber-300">\u8981 ' + hornNeed(lvh + 1) + '\u3002</span>'); return; }
    take(LSTONE, c[0]); take(BLOOD, c[1]); if (c[2]) take(XCRY, c[2]); if (c[3]) X.xdia.adjust(-c[3]); r.hornLv = lvh + 1;
    sys('<span class="font-bold" style="color:#fde047">\u2726 \u963f\u7d0d\u91d1\u7684\u865f\u89d2 ' + r.hornLv + ' \u7d1a\uff08\u6b21\u5143\u88c2\u7e2b\u88e1\uff09\uff1a' + HORN.txt[r.hornLv] + '\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  function pickStone(k) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;  if (cnt('afk_rd_pick') < 1 || STONES.indexOf(k) < 0) return; take('afk_rd_pick', 1); gainItem(k, 1, true, true); sys('<span style="color:#67e8f9">\u63db\u5230\u4e86 ' + esc(DB.items[k].n) + '\u3002</span>'); }
  
  var libUnseal = function (w) { if (w && w.dimLib && W.__afkAcSealedItem && W.__afkAcStampFree && W.__afkAcSealedItem(w)) W.__afkAcStampFree(w); };
  function syncFlags() { var p = P(), r = drec(); if (!p || !r) return; var w = wpnOf(p); r.dimWpn = !!(w && w.dimLib); r.athena = r.dimWpn; r.dimWpn5 = !!(w && w.dimLib && (w.dimLibEn || 0) >= 5); r.supWpn = !!(w && isSup(w) && !w.dimLib); r.libEn = w && w.dimLib ? (w.dimLibEn || 0) : 0; }

  
  var SAND = 'afk_rd_sand', WATER = 'afk_rd_water';
  var REF = { remain: { water: 0, sand: 0, crystal: 100 }, soul: { sand: 30, water: 30 } };
  var SD = function () { return W.__afkSherineDream; };
  var remainsList = function () { var p = P(), sd = SD(); if (!p || !sd) return []; var out = []; Object.keys(p.eq || {}).forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (d && d.remains && e.id !== sd.SOUL && sd.isDream(e)) out.push({ it: e, eq: true }); }); (p.inv || []).forEach(function (e) { var d = e && DB.items[e.id]; if (d && d.remains && e.id !== sd.SOUL && sd.isDream(e) && !e.lock) out.push({ it: e, eq: false }); }); return out; };
  async function riftRefine(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    if(W.LineageSherineForge){try{return await W.LineageSherineForge.refine(uid);}catch(e){alert(e.message);return false;}}
    var x = remainsList().filter(function (r) { return r.it.uid === uid; })[0], c = REF.remain; if (!x || x.it.riftRef) return;
    if (cnt(WATER) < c.water || cnt(SAND) < c.sand || cnt(CRYSTAL) < c.crystal) { sys('<span class="text-amber-300">\u8981\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6 ' + c.water + '\u3001\u51dd\u7d50\u7684\u6642\u4e4b\u6c99 ' + c.sand + '\u3001\u6b21\u5143\u7d50\u6676 ' + c.crystal + '\u3002</span>'); return; }
    take(WATER, c.water); take(SAND, c.sand); take(CRYSTAL, c.crystal); x.it.riftRef = 1;
    sys('<span class="font-bold" style="color:#f87171">\u2726 ' + esc(DB.items[x.it.id].n) + ' \u5728\u88c2\u7e2b\u88e1\u88ab\u91cd\u65b0\u6dec\u934a\u4e86\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  var soulItem = function () { var p = P(), sd = SD(); var e = p && sd && p.eq && p.eq[sd.SOUL]; return e && sd.soulRefined && sd.soulRefined(p) ? e : null; };
  function soulMem() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var e = soulItem(), c = REF.soul; if (!e) { sys('<span class="text-amber-300">\u8981\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42\u3002</span>'); return; } if (e.soulMem) return;
    if (cnt(SAND) < c.sand || cnt(WATER) < c.water) { sys('<span class="text-amber-300">\u8981\u51dd\u7d50\u7684\u6642\u4e4b\u6c99 ' + c.sand + '\u3001\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6 ' + c.water + '\u3002</span>'); return; }
    take(SAND, c.sand); take(WATER, c.water); e.soulMem = 1;
    sys('<span class="font-bold" style="color:#f87171">\u2726 \u4e4b\u9b42\u60f3\u8d77\u4f86\u4e86\u3002</span>'); syncSoul(); try { calcStats(); saveGame(); } catch (e2) {}
  }
  function syncSoul() { var r = drec(); if (!r) return; var e = soulItem(); r.soulMem = !!(e && e.soulMem); }

  
  (function () {
    var HID = 'afk_anakin_horn', d = DB.items[HID]; if (!d) return;
    d.type = 'acc'; d.slot = 'horn'; d.req = 'all'; d.ac = 0; d.noEnhance = true; d.noSell = true; d.noTrade = true; d.safe = 0;
    d.d = '\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7b2c\u4e00\u6b21\u88ab\u64ca\u5012\u7b2c\u4e94\u5f62\u614b\u6642\u7559\u4e0b\u7684\u865f\u89d2\u3002\u88dd\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u300c\u8056\u7d0b\u4e0b\u9762\u3001\u4e4b\u9c57\u4e0a\u9762\u300d\u90a3\u4e00\u683c\u3002\u5728\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u5f37\u5316\uff08\u6700\u591a 3 \u7d1a\uff09\uff1a\u6b21\u5143\u88c2\u7e2b\u88e1\u8056\u5341\u5b57\u4e4b\u76fe\u64cb\u4e0b\u7684\u4fb5\u8755 30% \u2192 40\uff0f45\uff0f50%\u3002';
    try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[d.n] == null) ITEM_WEIGHTS[d.n] = 0; } catch (e) {}
    var owns = function (p) { return !!(p && ((p.eq && p.eq.horn) || (p.inv || []).some(function (x) { return x && x.id === HID; }))); };
    var paint = function (host) {
      var p = P(); if (!p || p.classicMode || !host || host.querySelector('.afk-horn-slot')) return;
      var page2 = Array.prototype.some.call(host.children, function (c) { return /left:\s*80\.1%/.test(c.style.cssText) && /top:\s*15\.81%/.test(c.style.cssText); });
      if (!page2 || !owns(p)) return;
      var item = p.eq.horn, data = item && DB.items[item.id], b = document.createElement('button');
      b.type = 'button'; b.className = 'equipment-visual-slot afk-horn-slot ' + (item ? 'is-filled' : 'is-empty');
      b.style.cssText = 'left:50%;top:42.77%;width:19.67%;height:8.82%;';
      if (item && data) {
        var img = document.createElement('img'); img.src = typeof getIconUrl === 'function' ? getIconUrl(data) : data.img; img.alt = data.n; img.draggable = false; b.appendChild(img);
        var e = document.createElement('span'); e.className = 'equipment-slot-equipped'; e.textContent = 'E'; e.setAttribute('aria-hidden', 'true'); b.appendChild(e);
        var lv0 = (drec() || {}).hornLv || 0; if (lv0) { var bg = document.createElement('span'); bg.className = 'equipment-slot-enhance'; bg.textContent = '+' + lv0; b.appendChild(bg); }
        b.classList.add('tip-host'); b.setAttribute('data-tip-uid', item.uid); b.setAttribute('data-tip-src', 'eq');
        b.onclick = function () { try { openModal(item, true, 'horn'); } catch (er) {} };
      } else { var lb = document.createElement('span'); lb.className = 'equipment-slot-lbl'; lb.textContent = '\u865f\u89d2'; b.appendChild(lb); b.title = '\u963f\u7d0d\u91d1\u7684\u865f\u89d2'; }
      host.appendChild(b);
    };
    var watch = function () {
      var host = document.getElementById('equipment-window-slots'); if (!host || host.__afkHorn) return !!host;
      host.__afkHorn = true; new MutationObserver(function () { paint(host); }).observe(host, { childList: true }); paint(host); return true;
    };
    if (!watch()) { var iv = setInterval(function () { if (watch()) clearInterval(iv); }, 1000); }
  })();

  
  var inv = function () { var p = P(); return (p && p.inv) || []; };
  var findUid = function (uid) { var p = P(); if (!p) return null; var a = inv().filter(function (x) { return x && x.uid === uid; })[0]; if (a) return a; var e = p.eq || {}; return Object.keys(e).map(function (k) { return e[k]; }).filter(function (x) { return x && x.uid === uid; })[0] || null; };
  var catalogSlot = function (id) { var d = DB.items[id]; if (!d || !d.relic || d.relicPlus != null || d.relicAsc != null) return null; var c = (W.AFK_RELIC_CATALOG || []).filter(function (x) { return x.name === d.n; })[0]; return c ? c.slot : null; };
  var mySlot = function (row) { return row.slotName === '\u76fe\u724c' ? /^(\u76fe\u724c|\u81c2\u7532)$/ : new RegExp('^' + row.slotName + '$'); };
  
  
  var relWtBy = null;
  var ARM_SLOT = { helm: '\u982d\u76d4', armor: '\u76d4\u7532', tshirt: '\u5167\u8863', cloak: '\u6597\u7bf7', gloves: '\u624b\u5957', boots: '\u9577\u9774', shin: '\u811b\u7532', amulet: '\u9805\u934a', ring: '\u6212\u6307', ear: '\u8033\u74b0', belt: '\u8170\u5e36' };
  var srcSlot = function (it) {
    var d = it && DB.items[it.id]; if (!d) return null;
    var bid = d.relicBase || String(it.id).split('~')[0], cs = catalogSlot(bid); if (cs) return cs;
    var bd = DB.items[bid] || d;
    if (bd.type === 'arm' || bd.type === 'acc') { if (bd.slot === 'shield') return bd.armguard || /\u81c2\u7532/.test(bd.n || '') ? '\u81c2\u7532' : '\u76fe\u724c'; return ARM_SLOT[bd.slot] || null; }
    if (bd.type !== 'wpn') return null;
    try { if (!relWtBy) libMats(); } catch (e) {}
    if (relWtBy && relWtBy[bid]) return relWtBy[bid][0];
    var fam = null, tg = [];
    try { fam = typeof atkSpdFamily === 'function' ? atkSpdFamily(bid) : null; } catch (e) {}
    try { tg = typeof getWeaponTags === 'function' ? getWeaponTags(bid) : []; } catch (e) {}
    if (fam === '\u55ae\u624b\u77db' || fam === '\u96d9\u624b\u77db') fam = '\u77db';
    if (fam && WTYPES.indexOf(fam) >= 0) return fam;
    if (tg.indexOf('\u6b66\u58eb\u5200') >= 0) return '\u6b66\u58eb\u5200';
    return null;
  };
  var srcOk = function (it) { var d = it && DB.items[it.id]; if (!d || it.lock || it.dimV || BY[it.id] || d.relicEvo == null || !srcSlot(it)) return false; return d.type !== 'wpn' || !!it.dimLib; };
  var mats = function (uid) { var p = P(), all = inv().concat(p && p.eq ? Object.keys(p.eq).map(function (k) { return p.eq[k]; }) : []); var a = all.filter(srcOk); return uid ? a.filter(function (x) { return x.uid === uid; })[0] : a; };
  var supWpnNotLib = function () { var p = P(), all = inv().concat(p && p.eq ? Object.keys(p.eq).map(function (k) { return p.eq[k]; }) : []); return all.filter(function (x) { var d = x && DB.items[x.id]; return d && d.type === 'wpn' && d.relicEvo != null && !x.dimLib && !x.dimV; }); };
  var newInst = function (id) { var p = P(), before = inv().length; gainItem(id, 1, true, true); var it = inv()[inv().length - 1]; if (!it || it.id !== id) it = inv().filter(function (x) { return x && x.id === id && !x.dimEn && !x._dimNew; }).pop(); return it; };
  function craft(srcUid, dimId) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var src = mats(srcUid), row = BY[dimId]; if (!src || !row) return;
    var sl = srcSlot(src); if (!mySlot(row).test(sl)) { sys('<span class="text-amber-300">\u90e8\u4f4d\u4e0d\u540c\uff0c\u4e0d\u80fd\u7528\u9019\u500b\u4e3b\u984c\u3002</span>'); return; }
    if (cnt(XCRY) < COST.craft) { sys('<span class="text-amber-300">\u7570\u5316\u6b21\u5143\u7d50\u6676\u4e0d\u5920\uff08\u8981 ' + COST.craft + '\uff09\u3002</span>'); return; }
    take(XCRY, COST.craft);
    
    if ((src.cnt || 1) > 1) { var p0 = P(), cp = JSON.parse(JSON.stringify(src)); src.cnt--; cp.cnt = 1; cp.uid = 'dv' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); p0.inv.push(cp); src = cp; }
    src.dimV = dimId; src.dimEn = 0; delete src.dimSet; delete src.dimUlt;
    try { if (W.__afkAcStampFree) W.__afkAcStampFree(src); } catch (e) {}   
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 ' + esc(DB.items[src.id].n) + ' \u88ab\u88c2\u7e2b\u7684\u5149\u7167\u904e\u2014\u2014\u300c\u81f3\u9ad8\u7684\u652f\u914d\u300d\u6210\u4e86\u300c\u6b21\u5143\u300d\uff08' + esc(row.ch[0]) + '\uff09\u3002</span>');
    try { calcStats(); saveGame(); } catch (e) {}
  }
  var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  function enhance(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid); if (!it || !rowOf(it)) return; var n = lv(it); if (n >= 5) return;
    var need = COST.en[n], nm = COST.mir[n] || 0; if (cnt(DUST) < need) { sys('<span class="text-amber-300">\u7570\u5316\u661f\u5875\u4e0d\u5920\uff08\u8981 ' + need + '\uff09\u3002</span>'); return; }
    if (nm && cnt(TMIR) < nm) { sys('<span class="text-amber-300">\u5f37\u5316\u5230 +' + (n + 1) + ' \u9084\u8981\u6642\u5149\u4e4b\u93e1 ' + nm + ' \u500b\u3002</span>'); return; }
    if (Math.random() * 100 >= COST.rate[n]) { sys('<span class="text-amber-300">\u5f37\u5316\u5931\u6557\u4e86\u3002\uff08\u4e0d\u964d\u7d1a\u3001\u6750\u6599\u6c92\u6709\u88ab\u6263\uff09</span>'); return; }
    take(DUST, need); if (nm) take(TMIR, nm); it.dimEn = n + 1; try { if (W.__afkAcStampFree) W.__afkAcStampFree(it); else if (W.__afkAcStamp) W.__afkAcStamp(it); } catch (e) {}
    var msg = '\u300c' + esc(DB.items[it.id].n) + '\u300d\u5f37\u5316\u5230 +' + it.dimEn + '\u3002';
    if (it.dimEn === 3 && !it.dimSet) { it.dimSet = pick(SETS).k; msg += '\u5957\u88dd\uff1a<b>' + esc(SETK[it.dimSet].n) + '</b>\u3002'; }
    if (it.dimEn === 5 && !it.dimUlt) { it.dimUlt = pick(ULT[rowOf(it).cat]).k; msg += '\u907a\u7269\u7d55\u6280\uff1a<b>' + esc(ULTK[it.dimUlt].n) + '</b>\u3002'; }
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 ' + msg + '</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  function reroll(uid, what) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid); if (!it || !rowOf(it)) return;
    if (cnt(TMIR) < COST.reroll) { sys('<span class="text-amber-300">\u6642\u5149\u4e4b\u93e1\u4e0d\u5920\u3002</span>'); return; }
    if (what === 'set' && lv(it) >= 3) { take(TMIR, COST.reroll); var o = it.dimSet; it.dimSet = pick(SETS.filter(function (s) { return s.k !== o; })).k; sys('<span style="color:#67e8f9">\u5957\u88dd\u91cd\u62bd\uff1a<b>' + esc(SETK[it.dimSet].n) + '</b>\u3002</span>'); }
    else if (false && what === 'ult' && lv(it) >= 5) { take(TMIR, 1); var o2 = it.dimUlt; it.dimUlt = pick(ULT[rowOf(it).cat].filter(function (u) { return u.k !== o2; })).k; sys('<span style="color:#67e8f9">\u907a\u7269\u7d55\u6280\u91cd\u62bd\uff1a<b>' + esc(ULTK[it.dimUlt].n) + '</b>\u3002</span>'); }
    try { calcStats(); saveGame(); } catch (e) {}
  }
  
  function swapTheme(uid, rowId) {
    var it = findUid(uid), cur = it && rowOf(it), row = BY[rowId]; if (!cur || !row || it.dimSwap) return;
    if (row.cat !== cur.cat || !mySlot(row).test(cur.slotName)) { sys('<span class="text-amber-300">\u90e8\u4f4d\u4e0d\u540c\uff0c\u4e0d\u80fd\u63db\u6210\u9019\u500b\u4e3b\u984c\u3002</span>'); return; }
    if (it.dimV) it.dimV = rowId; else it.id = rowId;
    it.dimSwap = 1; VIEW.swap = '';
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 \u6b21\u5143\u907a\u7269\u63db\u6210\u300c' + esc(TH_N[row.th]) + '\u300d\u4e3b\u984c\uff08' + esc(row.ch[0]) + '\uff09\u3002</span>');
    try { calcStats(); saveGame(); } catch (e) {}
  }
  function synth(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    n = Math.max(1, n | 0); var s = COST.synth;
    var can = Math.min(n, Math.floor(cnt(STARDUST) / s.star), Math.floor(cnt(BLOOD) / s.blood)); if (can < 1) { sys('<span class="text-amber-300">\u8981\u7834\u788e\u661f\u5149\u5875\u57c3 ' + s.star + '\uff0b\u8840\u9f8d\u947d ' + s.blood + '\u3002</span>'); return; }
    take(STARDUST, s.star * can); take(BLOOD, s.blood * can); gainItem(DUST, can, true, true);
    sys('<span style="color:#67e8f9">\u5408\u6210\u4e86\u7570\u5316\u661f\u5875 ×' + can + '\u3002</span>');
  }
  function mergeSynth(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    n = Math.max(1, n | 0); var c = COST.merge, can = Math.min(n, Math.floor(cnt('afk_split_dust') / c.split), Math.floor(cnt(BLOOD) / c.blood));
    if (can < 1) { sys('<span class="text-amber-300">\u8981\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3 ' + c.split + '\uff0b\u8840\u9f8d\u947d ' + c.blood + '\u3002</span>'); return; }
    take('afk_split_dust', c.split * can); take(BLOOD, c.blood * can); gainItem(MERGE, can, true, true); sys('<span style="color:#c4b5fd">\u5408\u6210\u4e86\u805a\u5408\u7684\u8511\u8996\u5875\u57c3 ×' + can + '\u3002</span>');
  }
  function lstoneSwap(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    n = Math.max(1, n | 0); var can = Math.min(n, Math.floor(stoneCnt() / COST.lstone));
    if (can < 1) { sys('<span class="text-amber-300">\u8981\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3 ' + COST.lstone + ' \u9846\uff08\u4e09\u7a2e\u90fd\u7b97\uff09\u3002</span>'); return; }
    takeStones(COST.lstone * can); gainItem(LSTONE, can, true, true); sys('<span style="color:#fde047">\u63db\u5230\u4e86\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3 ×' + can + '\u3002</span>');
  }
  function evolveDragon(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid), d = it && DB.items[it.id]; if (!d || d.dimDragon == null || d.dimDragon >= 3) return;
    var need = DRG_EVO[d.dimDragon + 1]; if (cnt(MIRROR) < need.mirror || cnt(FRAG) < need.frag) { sys('<span class="text-amber-300">\u8981\u5012\u5f71\u4e4b\u93e1 ×' + need.mirror + '\uff0b\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247 ×' + need.frag + '\u3002</span>'); return; }
    take(MIRROR, need.mirror); take(FRAG, need.frag); it.id = 'dimr_dragon_' + (d.dimDragon + 1); try { if (W.__afkAcStampFree) W.__afkAcStampFree(it); else if (W.__afkAcStamp) W.__afkAcStamp(it); } catch (e) {}
    sys('<span class="font-bold" style="color:#f0abfc">\u2726 \u6b21\u5143\u6642\u7a7a\u9032\u5316\u6210\u300c' + esc(DB.items[it.id].n) + '\u300d\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  var thLabel = function (row, p) { var on = !!tagsOf(p || P())[row.th]; return '<span style="color:' + (on ? '#fde047' : '#67e8f9') + '">\u3010' + esc(TH_N[row.th] || '') + '\u3011</span>' + (on ? '<span style="color:#fde047;font-size:12px">\u5171\u9cf4 ×' + RESO + '</span>' : ''); };
  var tagLine = function () { var n = tagNames(P()); return '<div class="ax-note" style="margin-bottom:8px">\u4f60\u7684\u6d41\u6d3e\u6a19\u7c64\uff1a' + (n.length ? '<b style="color:#fde047">' + esc(n.join('\u3001')) + '</b>\uff08\u4e3b\u984c\u76f8\u540c\u7684\u6b21\u5143\u907a\u7269 +1\u3001+2\u3001+4 \u6548\u679c ×' + RESO + '\uff09' : '\u9084\u6c92\u6709\uff08\u9078\u4e86\u6d41\u6d3e\u4e4b\u5f8c\uff0c\u4e3b\u984c\u5c0d\u4e0a\u7684\u6b21\u5143\u907a\u7269 +1\u3001+2\u3001+4 \u6548\u679c ×' + RESO + '\uff09') + '</div>'; };
  var fxText = function (row, it) {
    var n = it ? lv(it) : 0, lines = [];
    [['+1', row.fx[0]], ['+2', row.fx[1]], ['+3', null], ['+4', row.fx[3]], ['+5', null]].forEach(function (x, i) {
      var on = n >= i + 1, txt;
      if (i === 2) txt = it && it.dimSet ? '\u5957\u88dd\u300c' + SETK[it.dimSet].n + '\u300d\uff1a' + SETK[it.dimSet].piece[0] : '\u96a8\u6a5f\u5957\u88dd';
      else if (i === 4) txt = it && it.dimUlt ? '\u907a\u7269\u7d55\u6280\u300c' + ULTK[it.dimUlt].n + '\u300d\uff1a' + ULTK[it.dimUlt].d : '\u96a8\u6a5f\u907a\u7269\u7d55\u6280';
      else txt = x[1][0];
      lines.push('<span style="color:' + (on ? '#a5f3fc' : '#64748b') + '">' + x[0] + '\u3000' + esc(txt) + '</span>');
    });
    return lines.join('<br>');
  };
  var VIEW = { tab: 'mine', slot: '' };
  
  var TABS = [
    ['\u6b21\u5143\u907a\u7269', [['mine', '\u6211\u7684\u6b21\u5143\u907a\u7269'], ['craft', '\u88fd\u4f5c'], ['sets', '\u5957\u88dd\u8207\u907a\u7269\u7d55\u6280'], ['synth', '\u6750\u6599\u5408\u6210'], ['affix', '\u8a5e\u7db4\u63d0\u5347']]],
    ['\u88c2\u7e2b\u88dd\u5099', [['lib', '\u6b21\u5143\u652f\u914d'], ['ref', '\u88c2\u7e2b\u6dec\u934a'], ['phantom', '\u5e7b\u8056\u7d0b'], ['horn', '\u963f\u7d0d\u91d1\u7684\u865f\u89d2'], ['eye', '\u9b54\u773c'], ['dragon', '\u6b21\u5143\u6642\u7a7a'], ['sherine', '\u5e2d\u7433\u5171\u9cf4']]]
  ];
  var TAB_INFO = {
    affix: ['\u89e3\u653e\u3001\u63d0\u5347\u6b21\u5143\u907a\u7269\u7684\u7b2c\u4e8c\u8a5e\u7db4\u8207\u7b2c\u4e09\u8a5e\u7db4\u3002', '\u89e3\u653e\uff1a\u7b2c\u4e8c\u8a5e\u7db4\u8981\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef 100\u3001\u7b2c\u4e09\u8a5e\u7db4\u8981\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef 100\u3002\u4e4b\u5f8c\u4e00\u6b65\u6b65\u63d0\u5347\u5230 +5\u3001+10\u3001\u6607\u83ef\u652f\u914d\u3001\u6607\u83ef\u652f\u914d +5\uff0c\u8a5e\u7db4\u7e7c\u627f\u7684\u7279\u6548\u6539\u7528\u539f\u907a\u7269\u5728\u90a3\u500b\u968e\u6bb5\u7684\u7248\u672c\u3002', ['afk_affix_shard_ess', 'afk_affix_hope_ess', 'afk_affix_shard', 'afk_affix_hope', BLOOD, XCRY, MERGE]],
    mine: ['\u5f37\u5316\u3001\u91cd\u62bd\u4f60\u8eab\u4e0a\u8207\u80cc\u5305\u88e1\u7684\u6b21\u5143\u907a\u7269\u3002', '\u5f37\u5316\u7528\u7570\u5316\u661f\u5875\uff0c\u5931\u6557\u4e0d\u964d\u7d1a\u3001\u4e0d\u6263\u6750\u6599\uff1b\u5f37\u5316\u5230 +3 \u53e6\u5916\u8981\u6642\u5149\u4e4b\u93e1 1 \u500b\u3001+5 \u8981 5 \u500b\u3002+3 \u96a8\u6a5f\u5f97\u5230\u4e00\u7a2e\u5957\u88dd\uff0c+5 \u96a8\u6a5f\u5f97\u5230\u4e00\u62db\u907a\u7269\u7d55\u6280\uff1b+3 \u7684\u5957\u88dd\u4e0d\u559c\u6b61\u53ef\u4ee5\u7528\u6642\u5149\u4e4b\u93e1 1 \u500b\u91cd\u62bd\uff08\u907a\u7269\u7d55\u6280\u4e0d\u80fd\u91cd\u62bd\uff09\u3002', [DUST, TMIR]],
    craft: ['\u628a\u4e00\u4ef6\u300c\u81f3\u9ad8\u7684\u652f\u914d\u300d\u907a\u7269\u505a\u6210\u6b21\u5143\u907a\u7269\uff1a\u540c\u4e00\u4ef6\u907a\u7269\uff0c\u5f37\u5316\u3001\u6607\u83ef\u3001\u8a5e\u7db4\u3001\u5c6c\u6027\u3001\u7b26\u6587\u5b54\u3001\u7e2b\u5929\u2605\u5168\u90e8\u4fdd\u7559\uff0c\u300c\u81f3\u9ad8\u7684\u652f\u914d\u300d\u63db\u6210\u300c\u6b21\u5143\u300d\u3002', '\u2460 \u9078\u4e00\u4ef6\u81f3\u9ad8\u7684\u652f\u914d\u907a\u7269\uff08\u6b66\u5668\u8981\u5148\u5728\u300c\u6b21\u5143\u652f\u914d\u300d\u5206\u9801\u89e3\u653e\uff09\u3000\u2461 \u9078\u4e00\u500b\u4e3b\u984c\uff08\u6c7a\u5b9a +1\u3001+2\u3001+4 \u7684\u7279\u6548\u8207\u53f0\u8a5e\uff09\u3002\u6bcf\u4ef6\u7570\u5316\u6b21\u5143\u7d50\u6676 ' + COST.craft + '\u3002\u820a\u7248\uff08\u5927\u5c0f\u50b7 5\uff0f5\uff09\u7684\u6b21\u5143\u907a\u7269\u4fdd\u7559\uff0c\u4f46\u4e0d\u80fd\u518d\u505a\u65b0\u7684\u3002', [XCRY]],
    sets: ['\u6b21\u5143\u907a\u7269 +3 \u8207 +5 \u6703\u62bd\u5230\u7684\u6548\u679c\u4e00\u89bd\u3002', '\u5957\u88dd\u770b\u540c\u4e00\u5957\u7684\u4ef6\u6578\u751f\u6548\uff1b\u907a\u7269\u7d55\u6280\u6bcf\u500b\u90e8\u4f4d\u985e\u5225\u5404\u6709\u4e00\u7d44\u53ef\u4ee5\u62bd\u3002', []],
    synth: ['\u5408\u6210\u88c2\u7e2b\u7528\u7684\u6750\u6599\uff1a\u7570\u5316\u661f\u5875\u3001\u805a\u5408\u7684\u8511\u8996\u5875\u57c3\u3001\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3\u3002', '', [STARDUST, 'afk_split_dust', BLOOD, DUST, MERGE, LSTONE]],
    lib: ['\u628a\u88dd\u5099\u4e2d\u7684\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\u6b66\u5668\u89e3\u653e\u6210\u6b21\u5143\u652f\u914d\uff0c\u518d\u7528\u7e2b\u5929\u2605\u5f37\u5316\u3002', '', [DUST]],
    ref: ['\u8b93\u4e4b\u9b42\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u66f4\u597d\u7528\u3002\u5922\u57df\u907a\u9ab8\u7684\u88c2\u7e2b\u6dec\u934a\u5728\u300c\u5e2d\u7433\u5171\u9cf4\u300d\u5206\u9801\u3002', '', [SAND, WATER, CRYSTAL]],
    phantom: ['\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u628a\u88dd\u5099\u4e2d\u7684\u8056\u7d0b\u5347\u6210\u5e7b\u8056\u7d0b\u3002', '', [MERGE, BLOOD]],
    horn: ['\u5f37\u5316\u963f\u7d0d\u91d1\u7684\u865f\u89d2\uff0c\u63db\u81ea\u9078\u7684\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u3002', '', ['afk_anakin_horn', LSTONE, 'afk_rd_pick', BLOOD]],
    eye: ['\u6b21\u5143\u9b54\u773c\u3001\u56db\u9f8d\u4e4b\u77b3\u7684\u6b21\u5143\u5f37\u5316 +1\uff5e+5\uff08\u6548\u679c\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff09\u3002', '', [XCRY, LSTONE, BLOOD]],
    dragon: ['\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u6389\u843d\u7684\u6b21\u5143\u6642\u7a7a\uff0c\u5728\u9019\u88e1\u9032\u5316\u3002', '', [MIRROR, FRAG]],
    sherine: ['\u5e2d\u7433\u5171\u9cf4\uff1a\u7a7f\u5169\u5957\u4ee5\u4e0a\u5e2d\u7433\u5957\u88dd\u7684\u984d\u5916\u6548\u679c\uff1b\u907a\u9ab8\u7684\u88c2\u7e2b\u6dec\u934a\u3002\u65b0\u7cfb\u907a\u9ab8\u5728\u4f0a\u5967\u90a3\u88e1\u62bd\u3002', '\u5171\u9cf4\u898f\u5247\u53ef\u4ee5\u5c55\u958b\u4e0b\u9762\u7684\u8aaa\u660e\u3002', [CRYSTAL]]
  };
  var tabName = function (k) { var n = ''; TABS.forEach(function (g) { g[1].forEach(function (t) { if (t[0] === k) n = t[1]; }); }); return n; };
  var reqBtn = function (have, need, label) { return K.reqTxt(have, need, label); };
  var paint = function (div) {
    var box = div.querySelector('#afk-dimr'); if (!box) return; var p = P(); if (!p) return;
    var info = TAB_INFO[VIEW.tab] || TAB_INFO.mine;
    var h = '<p class="ax-lore">\u300c\u88c2\u7e2b\u88e1\u7684\u6771\u897f\u90fd\u8a18\u5f97\u81ea\u5df1\u662f\u8ab0\u3002\u300d\u935b\u9020\u5e2b\u7684\u7210\u5b50\u88e1\u6c92\u6709\u706b\uff0c\u53ea\u6709\u4e00\u9053\u4e00\u76f4\u5728\u547c\u5438\u7684\u7e2b\u3002</p>';
    h += TABS.map(function (g) { return '<div class="ax-filter" style="align-items:center"><span class="ax-where" style="min-width:4.5em">' + g[0] + '</span>' + g[1].map(function (t) { return '<button type="button" data-dr="tab:' + t[0] + '"' + (VIEW.tab === t[0] ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>'; }).join('');
    h += '<div class="ax-h">' + esc(tabName(VIEW.tab)) + '</div><div class="ax-desc" style="margin-bottom:4px">' + esc(info[0]) + '</div>' + (info[1] ? '<div class="ax-note" style="margin-bottom:8px">' + esc(info[1]) + '</div>' : '');
    var ml = info[2].filter(function (id) { return DB.items[id]; });
    if (ml.length) h += '<div style="margin-bottom:10px">' + K.matBar(ml) + '</div>';
    if (VIEW.tab === 'sherine') { K.repaint(box,h);if(W.LineageSherineForge)W.LineageSherineForge.mount(box);return; }
    if (VIEW.tab === 'affix') { h += W.__afkAffixUp ? W.__afkAffixUp.html() : '<div class="ax-desc">\u8a5e\u7db4\u63d0\u5347\u76ee\u524d\u95dc\u9589\u3002</div>'; K.repaint(box, h); return; }
    if (VIEW.tab === 'mine' || VIEW.tab === 'craft') h += tagLine();
    if (VIEW.tab === 'mine') {
      var eqd = equipped(p), mine = eqd.concat(inv().filter(function (x) { return x && rowOf(x); }));
      if (!mine.length) h += '<div class="ax-row off"><div class="ax-main"><div class="ax-desc">\u4f60\u9084\u6c92\u6709\u6b21\u5143\u907a\u7269\u3002\u5230\u300c\u88fd\u4f5c\u300d\u5206\u9801\uff0c\u7528\u4e00\u4ef6 +0 \u907a\u7269\uff0b\u7570\u5316\u6b21\u5143\u7d50\u6676 ' + COST.craft + ' \u505a\u7b2c\u4e00\u4ef6\u3002</div></div><div class="ax-act"><button type="button" data-dr="tab:craft">\u53bb\u88fd\u4f5c</button></div></div>';
      mine.forEach(function (it) {
        var row = rowOf(it), n = lv(it), on = eqd.indexOf(it) >= 0, btns = [], req = '';
        if (n < 5) { var nm0 = COST.mir[n] || 0; btns.push(['en:' + it.uid, '\u5f37\u5316 +' + (n + 1) + '\uff08' + COST.rate[n] + '%\uff09', cnt(DUST) >= COST.en[n] && cnt(TMIR) >= nm0]); req = reqBtn(cnt(DUST), COST.en[n], '\u7570\u5316\u661f\u5875') + (nm0 ? '\u3000' + reqBtn(cnt(TMIR), nm0, '\u6642\u5149\u4e4b\u93e1') : ''); }
        if (n >= 3) btns.push(['rs:' + it.uid, '\u91cd\u62bd\u5957\u88dd', cnt(TMIR) >= COST.reroll]);
        if (!it.dimSwap) btns.push(['sw:' + it.uid, VIEW.swap === it.uid ? '\u6536\u8d77\u4e3b\u984c' : '\u63db\u4e3b\u984c\uff08\u514d\u8cbb\u4e00\u6b21\uff09', true]);
        h += K.rowHtml({ key: it.uid, ico: K.invIco(it, on ? 'eq' : 'inv'), name: esc(DB.items[it.id].n) + '\u3000<span style="color:#fde68a">+' + n + '</span>' + (on ? '\u3000<span style="color:#86efac;font-size:13px">\u88dd\u5099\u4e2d</span>' : '') + '\u3000' + thLabel(row), color: '#67e8f9', desc: esc(row.slotName) + '\u30fb' + esc(row.ch[0]) + esc(row.ch[2]), note: fxText(row, it), req: req, btns: btns }, 'data-dr');
        if (VIEW.swap === it.uid && !it.dimSwap) {
          h += '<div class="ax-note" style="margin:0 0 6px 12px">\u63db\u6210\u540c\u90e8\u4f4d\u7684\u53e6\u4e00\u500b\u4e3b\u984c\uff1a\u5f37\u5316\u7b49\u7d1a\u3001\u5957\u88dd\u3001\u907a\u7269\u7d55\u6280\u90fd\u4fdd\u7559\uff0c\u6bcf\u4ef6\u53ea\u80fd\u63db\u4e00\u6b21\u3002</div>';
          LIST.filter(function (r) { return r.id !== row.id && r.cat === row.cat && mySlot(r).test(row.slotName); }).forEach(function (r) { h += K.rowHtml({ key: 'sx' + r.id, name: thLabel(r) + '\u3000' + esc(r.ch[0]), color: '#67e8f9', desc: esc(r.ch[2]), note: fxText(r, null), btns: [['sx:' + it.uid + ':' + r.id, '\u63db\u6210\u9019\u500b', true]] }, 'data-dr'); });
        }
      });
      var f = fx(), sets = Object.keys(f.setN);
      if (sets.length || f.ults.length) h += '<div class="ax-h">\u73fe\u5728\u751f\u6548</div><div class="ax-sel" style="display:block">' + (sets.length ? '<ul>' + sets.map(function (k) { var s = SETK[k], c = f.setN[k], c9 = f.set9[k] || 0; return '<li><b style="color:#67e8f9">' + esc(s.n) + '</b> ' + c + ' \u4ef6' + (c >= 3 ? '\u30fb\u6838\u5fc3\u300c' + esc(s.core.n) + '\u300d' : '') + (c >= 6 ? '\u30fb\u516d\u4ef6' : '') + (c9 >= 9 ? '\u30fb\u4e5d\u4ef6' : '') + '</li>'; }).join('') + '</ul>' : '') + (f.ults.length ? '<div class="ax-desc" style="margin-top:4px">\u907a\u7269\u7d55\u6280\uff1a' + f.ults.map(function (u) { return esc(u.n); }).join('\u3001') + '</div>' : '') + '</div>';
    } else if (VIEW.tab === 'craft') {
      var ms = mats();
      h += '<div class="ax-h" style="margin-top:4px">\u2460 \u9078\u4e00\u4ef6\u81f3\u9ad8\u7684\u652f\u914d\u907a\u7269</div><div class="ax-list">';
      if (!ms.length) h += '<div class="ax-eq ax-where">\u80cc\u5305\u548c\u8eab\u4e0a\u6c92\u6709\u53ef\u4ee5\u7528\u7684\u81f3\u9ad8\u7684\u652f\u914d\u907a\u7269\uff08\u4e0a\u9396\u7684\u4e0d\u7b97\uff09\u3002</div>';
      var nl = supWpnNotLib(); if (nl.length) h += '<div class="ax-eq ax-where">' + nl.length + ' \u628a\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u7684\u6b66\u5668\u9084\u6c92\u89e3\u653e\uff0c\u5148\u5230\u300c\u6b21\u5143\u652f\u914d\u300d\u5206\u9801\u3002</div>';
      ms.slice(0, 80).forEach(function (x) { var onEq = P() && P().eq && Object.keys(P().eq).some(function (k) { return P().eq[k] === x; }); h += '<div class="ax-eq' + (VIEW.src === x.uid ? ' on' : '') + '" data-dr="src:' + esc(x.uid) + '">' + K.invIco(x, onEq ? 'eq' : 'inv', true) + '<div style="min-width:0"><div>' + K.fullName(x) + '</div><div class="ax-where">' + esc(srcSlot(x)) + (onEq ? '\u30fb\u88dd\u5099\u4e2d' : '') + '</div></div></div>'; });
      if (ms.length > 80) h += '<div class="ax-eq ax-where">\u9084\u6709 ' + (ms.length - 80) + ' \u4ef6\u6c92\u5217\u51fa\uff08\u5148\u7528\u6389\u6216\u4e0a\u9396\u4e0d\u7528\u7684\uff09\u3002</div>';
      h += '</div>';
      var s0 = VIEW.src && mats(VIEW.src);
      if (s0) {
        var sl0 = srcSlot(s0);
        h += '<div class="ax-h">\u5df2\u9078\u64c7</div><div class="ax-sel">' + K.invIco(s0, 'inv') + '<div style="min-width:0"><div>' + K.fullName(s0) + '</div><div class="ax-where">' + esc(sl0) + '\u30fb\u505a\u5b8c\u9084\u662f\u9019\u4e00\u4ef6\uff0c\u300c\u81f3\u9ad8\u7684\u652f\u914d\u300d\u63db\u6210\u300c\u6b21\u5143\u300d</div></div></div>';
        h += '<div class="ax-h">\u2461 \u9078\u4e00\u500b\u4e3b\u984c</div>';
        LIST.filter(function (r) { return mySlot(r).test(sl0); }).forEach(function (r) { h += K.rowHtml({ key: r.id, ico: K.itemIco(r.id), name: thLabel(r) + '\u3000' + esc(r.ch[0]), color: '#67e8f9', desc: esc(r.slotName) + '\u30fb' + esc(r.ch[2]), note: fxText(r, null), req: reqBtn(cnt(XCRY), COST.craft, '\u7570\u5316\u6b21\u5143\u7d50\u6676'), btns: [['mk:' + s0.uid + ':' + r.id, '\u88fd\u4f5c', cnt(XCRY) >= COST.craft]] }, 'data-dr'); });
      }
    } else if (VIEW.tab === 'sets') {
      h += '<div class="ax-h" style="margin-top:4px">\u5957\u88dd\uff08+3 \u96a8\u6a5f\u4e00\u7a2e\uff09</div>';
      h += '<div class="ax-note" style="margin-bottom:6px">\u6bcf\u4ef6 +3 \u4ee5\u4e0a\u7684\u6b21\u5143\u907a\u7269\u53e6\u5916\uff1a\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3 +1%\u3002</div>';
      SETS.forEach(function (st) { h += K.rowHtml({ key: st.k, name: esc(st.n), color: '#67e8f9', desc: '\u6bcf\u4ef6\uff1a' + esc(st.piece[0]), note: '3 \u4ef6\u30fb\u6838\u5fc3\u300c' + esc(st.core.n) + '\u300d\uff1a' + esc(st.core.d) + '<br>6 \u4ef6\uff1a' + esc(st.six[0]) + '<br>9 \u4ef6\uff08\u90fd +5\uff09\uff1a' + esc(st.nine[0]), btns: [] }, 'data-dr'); });
      [['w', '\u6b66\u5668'], ['a', '\u9632\u5177'], ['c', '\u98fe\u54c1']].forEach(function (c) { h += '<div class="ax-h">\u907a\u7269\u7d55\u6280\u30fb' + c[1] + '\uff08+5 \u96a8\u6a5f\u4e00\u62db\uff09</div>' + ULT[c[0]].map(function (u) { return K.rowHtml({ key: u.k, name: esc(u.n), color: '#f0abfc', desc: esc(u.d), btns: [] }, 'data-dr'); }).join(''); });
    } else if (VIEW.tab === 'lib') {
      var w = wpnOf(p), mt = libMats();
      h += '<ul class="ax-note dr-ul"><li><b>\u89e3\u653e\u6750\u6599</b>\uff1a14 \u7a2e\u6b66\u5668\u907a\u7269\u5404 1 \u4ef6\uff08\u7b26\u5408\u8a72\u6b66\u5668\u7a2e\u985e\u5c31\u53ef\u4ee5\uff0c\u5f37\u5316\u904e\u3001\u6607\u83ef\u904e\u7684\u4e5f\u7b97\uff0c\u6703\u5148\u7528\u5f37\u5316\u503c\u6700\u4f4e\u7684\uff1b\u80cc\u5305\u88e1\u6c92\u4e0a\u9396\u7684\u624d\u7b97\uff0c\u4e0d\u60f3\u88ab\u7528\u6389\u8acb\u4e0a\u9396\uff09\uff1b\u4e0d\u7528\u9f8d\u947d\u3001\u91d1\u5e63\uff0c100% \u6210\u529f\uff1b\u4fdd\u7559\u5f37\u5316\u503c\u3001\u661f\u6578\u3001\u96c5\u5178\u5a1c\u7684\u795d\u798f\u3002</li><li><b>\u6b21\u5143\u88c2\u7e2b\u88e1</b>\uff1a\u6b21\u5143\u652f\u914d\u6b66\u5668\u6548\u679c\u5b8c\u6574\u3001\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +30%\uff0c\u4e26\u5f97\u5230\u96c5\u5178\u5a1c\u7684\u795d\u798f\uff08\u62b5\u92b7\u88c2\u7e2b\u50b7\u5bb3\u61f2\u7f70 15%\uff09\uff1b\u6c92\u89e3\u653e\u7684\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u6b66\u5668\u6548\u679c\u6253\u6298\uff08\u9020\u6210\u7684\u50b7\u5bb3 \u221210%\uff09\u3002</li><li><b>\u7e2b\u5929\u2605</b>\uff1a\u7570\u5316\u661f\u5875 ' + LIB.en.join('\uff0f') + '\uff0c\u6210\u529f\u7387 ' + LIB.rate.join('\uff0f') + '%\uff08\u5931\u6557\u4e0d\u964d\u7d1a\u3001\u4e0d\u6263\u6750\u6599\uff09\uff1b\u6bcf\u4e00\u9846\u661f\u6253\u5012\u602a\u7269\u6062\u5fa9 5 \u9ede\u4e94\u5c6c\u6027\u6297\u6027\uff0c\u26055 \u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +100\u3002</li></ul>';
      if (!w) h += K.rowHtml({ key: 'lib', name: '\u6c92\u6709\u88dd\u5099\u6b66\u5668', color: '#94a3b8', desc: '\u5148\u88dd\u4e0a\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\u6b66\u5668\u518d\u4f86\u3002', off: true, btns: [] }, 'data-dr');
      else if (!isSup(w)) h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), desc: '\u88dd\u5099\u4e2d\u7684\u9019\u628a\u4e0d\u662f\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\uff0c\u4e0d\u80fd\u89e3\u653e\u3002', off: true, btns: [] }, 'data-dr');
      else if (!w.dimLib) {
        h += '<div class="ax-h">\u89e3\u653e\u6750\u6599\uff0814 \u7a2e\u6b66\u5668\u907a\u7269\uff09</div><div class="ax-socks" style="margin-bottom:10px">' + WTYPES.map(function (t) { return '<span class="ax-sock ' + (mt[t] ? 'filled' : '') + '"' + (mt[t] ? ' title="\u6703\u7528\u6389\uff1a' + esc((DB.items[mt[t].id] || {}).n || '') + '"' : '') + '>' + (mt[t] ? '\u2713 ' : '\u2717 ') + esc(t) + '</span>'; }).join('') + '</div>';
        var nOk = WTYPES.filter(function (t) { return mt[t]; }).length;
        h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), color: '#fde047', desc: '\u81f3\u9ad8\u652f\u914d\u30fb\u5c01 \u2192 \u6b21\u5143\u652f\u914d', req: K.reqTxt(nOk, WTYPES.length, '\u7a2e\u6b66\u5668\u907a\u7269'), btns: [['lib:', '\u89e3\u653e', nOk === WTYPES.length]] }, 'data-dr');
      } else {
        var ln = w.dimLibEn || 0;
        h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), color: '#67e8f9', desc: '\u6b21\u5143\u652f\u914d\u3000\u7e2b\u5929 ' + ('\u2605'.repeat(ln) || '\uff08\u7121\u661f\uff09') + ('\u2606'.repeat(5 - ln)), req: ln < 5 ? K.reqTxt(cnt(DUST), LIB.en[ln], '\u7570\u5316\u661f\u5875') : '', note: ln < 5 ? '\u4e0b\u4e00\u9846\u661f\u6210\u529f\u7387 ' + LIB.rate[ln] + '%' : '\u5df2\u7d93\u662f \u26055', btns: ln < 5 ? [['len:', '\u7e2b\u5929 \u2605' + (ln + 1), cnt(DUST) >= LIB.en[ln]]] : [] }, 'data-dr');
      }
    } else if (VIEW.tab === 'ref') {
      var c1 = REF.remain, c2 = REF.soul, se = soulItem();
      h += '<div class="ax-h" style="margin-top:4px">\u4e4b\u9b42\u61b6\u8d77</div>' + K.rowHtml({ key: 'soul', ico: se ? K.invIco(se, 'eq') : '', name: se ? esc(DB.items[se.id].n) + (se.soulMem ? '\u3000<span style="color:#86efac;font-size:13px">\u5df2\u61b6\u8d77</span>' : '') : '\u8981\u88dd\u8457\u7cb9\u7149\u904e\u7684\u4e4b\u9b42', color: '#f87171', desc: '\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u88c1\u6c7a\u4e4b\u5149\u7684\u9580\u6abb \u22125%\uff08HP \u4f4e\u65bc 45% \u624d\u6703\u88ab\u6253\u5230\u5269 1\uff09\u3001\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 0.5%\uff1b\u8ddf\u592a\u967d\u795e\u51f1\u5e03\u5229\u4e00\u8d77\u6709\u6642\uff0c\u53d6\u56de\u529b\u91cf +5%\u3002', req: se && !se.soulMem ? K.reqTxt(cnt(SAND), c2.sand, '\u6642\u4e4b\u6c99') + '\u3000' + K.reqTxt(cnt(WATER), c2.water, '\u6c34\u4e4b\u8a18\u61b6') : '', off: !se, btns: se && !se.soulMem ? [['soul:', '\u61b6\u8d77', cnt(SAND) >= c2.sand && cnt(WATER) >= c2.water]] : [] }, 'data-dr');
      
      h += '<div class="ax-h">\u5e2d\u7433\u907a\u9ab8</div>' + K.rowHtml({ key: 'gosh', name: '\u907a\u9ab8\u7684\u88c2\u7e2b\u6dec\u934a', color: '#f0abfc', desc: '\u5922\u57df\u907a\u9ab8\u7684\u88c2\u7e2b\u6dec\u934a\u5728\u300c\u5e2d\u7433\u5171\u9cf4\u300d\u5206\u9801\uff1b\u65b0\u7cfb\u907a\u9ab8\u5728\u5e2d\u7433\u795e\u6bbf\u7684\u4f0a\u5967\u90a3\u88e1\u62bd\u3002', btns: [['tab:sherine', '\u524d\u5f80', true]] }, 'data-dr');
    } else if (VIEW.tab === 'phantom') {
      var sg = sigilOf(p);
      h += K.rowHtml({ key: 'ph', ico: sg ? K.invIco(sg.it, 'eq') : '', name: sg ? '\u8056\u7d0b\u300c' + sg.L + '\u300d' + (sg.it.phantom ? '\u3000<span style="color:#86efac;font-size:13px">\u5df2\u662f\u5e7b\u8056\u7d0b</span>' : '') : '\u6c92\u6709\u88dd\u5099\u8056\u7d0b', color: '#c4b5fd', desc: sg ? '\u5347\u6210\u5e7b\u8056\u7d0b\u300c' + PH[sg.L][0] + '\u300d\uff1a' + esc(PH[sg.L][1]) : '\u5148\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u88dd\u4e0a\u8056\u7d0b\u3002', note: '\u539f\u672c\u7684\u7279\u6548\u4fdd\u7559\uff0c\u518d\u591a\u4e00\u689d\u65b0\u6548\u679c\uff1b\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u751f\u6548\u3002', req: sg && !sg.it.phantom ? K.reqTxt(cnt(MERGE), PHANTOM.merge, '\u805a\u5408\u7684\u8511\u8996\u5875\u57c3') + '\u3000' + K.reqTxt(cnt(BLOOD), PHANTOM.blood, '\u8840\u9f8d\u947d') : '', off: !sg, btns: sg && !sg.it.phantom ? [['ph:', '\u5347\u6210\u5e7b\u8056\u7d0b', cnt(MERGE) >= PHANTOM.merge && cnt(BLOOD) >= PHANTOM.blood]] : [] }, 'data-dr');
      h += '<div class="ax-h">\u5404\u8056\u7d0b\u7684\u5e7b\u8056\u7d0b\u6548\u679c</div><div class="dr-grid">' + Object.keys(PH).map(function (L) { return '<div class="dr-cell' + (sg && sg.L === L ? ' on' : '') + '"><b>' + L + '</b><span><i>' + esc(PH[L][0]) + '</i>' + esc(PH[L][1]) + '</span></div>'; }).join('') + '</div>';
    } else if (VIEW.tab === 'eye') {
      var ei = eyeItem(p), ED = W.__afkEyeDim;
      if (!ei || !ED) h += '<ul class="ax-note dr-ul"><li>\u5728\u9b54\u773c\u6b04\u88dd\u4e0a\u6b21\u5143\u9b54\u773c\u6216\u56db\u9f8d\u4e4b\u77b3\u624d\u80fd\u5f37\u5316\u3002</li><li>\u6548\u679c\u90fd\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u3002</li></ul>';
      else {
        var ed = DB.items[ei.id], en = Math.max(0, Number(ei.eyeEn) || 0), EL = ed.eyeFour ? ED.EN.four : ED.EN.one, ec = en < 5 ? eyeCost(ei, en + 1) : null;
        h += '<ul class="ax-note dr-ul"><li>\u6548\u679c\u90fd\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u3002\u5f37\u5316\u8a18\u5728\u9019\u9846\u9b54\u773c\u4e0a\uff1b\u5408\u6210\u56db\u9f8d\u4e4b\u77b3\u5f8c\u8981\u53e6\u5916\u5f9e +0 \u5f37\u5316\u3002</li>' + EL.map(function (t, i) { return i ? '<li style="color:' + (en >= i ? '#67e8f9' : '#94a3b8') + '">+' + i + '\uff1a' + esc(t) + '</li>' : ''; }).join('') + (ed.eyeFour ? '' : '<li>\u5c0d\u61c9\uff1a\u5730\uff1d\u5b88\u8b77\uff0f\u4fe1\u5ff5\u4e4b\u5854\u3001\u6c34\uff1d\u8056\u5149\uff0f\u6f6e\u6c50\u8a18\u61b6\u3001\u706b\uff1d\u91cd\u64ca\uff0f\u71c3\u71fc\u3001\u98a8\uff1d\u9060\u5c04\uff0f\u88c2\u9699\u884c\u8005\u3002</li>') + '</ul>';
        h += K.rowHtml({ key: 'eye', ico: K.itemIco(ei.id), name: esc(ed.n) + '\u3000+' + en + '\uff0f+5', color: '#67e8f9', desc: '\u88dd\u5099\u4e2d', req: ec ? eyeNeed(ec) : '', btns: ec ? [['eye:', '\u5f37\u5316', eyeOk(ec)]] : [] }, 'data-dr');
      }
    } else if (VIEW.tab === 'horn') {
      var hr = drec(), hl = (hr && hr.hornLv) || 0, hornHave = cnt('afk_anakin_horn') > 0 || !!(p.eq && p.eq.horn);
      h += '<ul class="ax-note dr-ul"><li>\u88dd\u5728\u88dd\u5099\u8996\u7a97\u7b2c\u4e8c\u9801\u300c\u8056\u7d0b\u4e0b\u9762\u3001\u4e4b\u9c57\u4e0a\u9762\u300d\u90a3\u4e00\u683c\u624d\u751f\u6548\u3002</li><li>\u6548\u679c\u90fd\u53ea\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff1b\u8056\u5341\u5b57\u4e4b\u76fe\u5e73\u5e38\u64cb\u4fb5\u8755 30%\u3002</li>' + HORN.txt.map(function (t, i) { return i ? '<li style="color:' + (hl >= i ? '#fde047' : '#94a3b8') + '">' + i + ' \u7d1a\uff1a' + esc(t) + '</li>' : ''; }).join('') + '<li>\u9084\u6c92\u6709\u7684\u8a71\uff1a\u58ae\u5149\u5929\u4f7f \u963f\u7d0d\u91d1\u7b2c 5 \u5f62\u614b\u7b2c\u4e00\u6b21\u6253\u5012\u6642\u7d66\u3002</li></ul>';
      h += K.rowHtml({ key: 'horn', ico: K.itemIco('afk_anakin_horn'), name: '\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u3000' + hl + '\uff0f' + HORN.max + ' \u7d1a', color: '#fde047', desc: (p.eq && p.eq.horn) ? '\u88dd\u5099\u4e2d' : cnt('afk_anakin_horn') ? '\u5728\u80cc\u5305\u88e1\uff08\u8981\u88dd\u4e0a\u624d\u751f\u6548\uff09' : '\u9084\u6c92\u6709', req: hl < HORN.max ? hornReq(hl + 1) : '', off: !hornHave, btns: hl < HORN.max ? [['horn:', '\u5f37\u5316', hornHave && hornOk(hl + 1)]] : [] }, 'data-dr');
      h += '<div class="ax-h">\u81ea\u9078\u81f3\u9ad8\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3</div>';
      h += K.rowHtml({ key: 'pick', ico: K.itemIco('afk_rd_pick'), name: '\u63db\u6210\u4e00\u9846\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3', color: '#67e8f9', desc: '\u6301\u6709 ' + cnt('afk_rd_pick') + ' \u9846\uff0c\u9078\u8981\u63db\u6210\u54ea\u4e00\u7a2e\u3002', btns: STONES.map(function (id) { return ['pk:' + id, ((DB.items[id] || {}).n || id).replace(/^.*\u5f37\u5316\u77f3/, '\u5f37\u5316\u77f3'), cnt('afk_rd_pick') > 0, (DB.items[id] || {}).n]; }) }, 'data-dr');
    } else if (VIEW.tab === 'dragon') {
      h += '<div class="ax-note" style="margin-bottom:8px">\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u7684\u9f8d\u6703\u6389\u300c' + esc(DB.items.dimr_dragon_0.n) + '\u300d\uff0810%\uff09\u8207\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247\u3002\u53ea\u5728\u56db\u9f8d\u526f\u672c\u88e1\u6709\u6548\u679c\u3002</div>';
      var mineD = inv().concat(equipped(p)).filter(function (x) { return x && DB.items[x.id] && DB.items[x.id].dimDragon != null; });
      h += '<div class="ax-h">\u6211\u7684\u56db\u9f8d\u76df\u7d04</div>';
      if (!mineD.length) h += K.rowHtml({ key: 'nd', name: '\u9084\u6c92\u6709', color: '#94a3b8', desc: '\u53bb\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u6253\u9f8d\u3002', off: true, btns: [] }, 'data-dr');
      mineD.forEach(function (it) {
        var d = DB.items[it.id], nx = d.dimDragon < 3 ? DRG_EVO[d.dimDragon + 1] : null;
        h += K.rowHtml({ key: it.uid, ico: K.invIco(it, equipped(p).indexOf(it) >= 0 ? 'eq' : 'inv'), name: esc(d.n), color: '#f0abfc', desc: esc(DRG_FX[d.dimDragon]), req: nx ? K.reqTxt(cnt(MIRROR), nx.mirror, '\u5012\u5f71\u4e4b\u93e1') + '\u3000' + K.reqTxt(cnt(FRAG), nx.frag, '\u6642\u7a7a\u788e\u7247') : '', note: nx ? '\u9032\u5316\u6210\u300c' + esc(DB.items['dimr_dragon_' + (d.dimDragon + 1)].n) + '\u300d' : '\u5df2\u7d93\u662f\u6700\u9ad8\u968e', btns: nx ? [['dv:' + it.uid, '\u9032\u5316', cnt(MIRROR) >= nx.mirror && cnt(FRAG) >= nx.frag]] : [] }, 'data-dr');
      });
      h += '<div class="ax-h">\u56db\u968e\u4e00\u89bd</div>';
      DRG.forEach(function (x, i) { h += K.rowHtml({ key: 'dg' + i, ico: K.itemIco('dimr_dragon_' + i, true), name: esc(DB.items['dimr_dragon_' + i].n), color: '#f0abfc', desc: esc(DRG_FX[i]), note: i ? '\u9032\u5316\u6750\u6599\uff1a\u5012\u5f71\u4e4b\u93e1 ×' + DRG_EVO[i].mirror + '\u3001\u56db\u9f8d\u7684\u6642\u7a7a\u788e\u7247 ×' + DRG_EVO[i].frag : '\u56db\u9f8d\u526f\u672c\u30fb\u88c2\u7e2b\u7684\u9f8d 10% \u6389\u843d', btns: [] }, 'data-dr'); });
    } else {
      var sy = COST.synth;
      h += K.rowHtml({ key: 'syn', ico: K.itemIco(DUST), name: '\u7570\u5316\u661f\u5875', color: '#67e8f9', desc: '\u7834\u788e\u661f\u5149\u5875\u57c3 ' + sy.star + '\uff0b\u8840\u9f8d\u947d ' + sy.blood + ' \u2192 \u7570\u5316\u661f\u5875 1', req: reqBtn(cnt(STARDUST), sy.star, '\u7834\u788e\u661f\u5149\u5875\u57c3') + '\u3000' + reqBtn(cnt(BLOOD), sy.blood, '\u8840\u9f8d\u947d'), btns: [['sy:1', '\u5408\u6210 1', cnt(STARDUST) >= sy.star && cnt(BLOOD) >= sy.blood], ['sy:10', '\u5408\u6210 10', cnt(STARDUST) >= sy.star * 10 && cnt(BLOOD) >= sy.blood * 10]] }, 'data-dr');
      var mg = COST.merge;
      h += K.rowHtml({ key: 'mg', ico: K.itemIco(MERGE), name: '\u805a\u5408\u7684\u8511\u8996\u5875\u57c3', color: '#c4b5fd', desc: '\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3 ' + mg.split.toLocaleString() + '\uff0b\u8840\u9f8d\u947d ' + mg.blood.toLocaleString() + ' \u2192 \u805a\u5408\u7684\u8511\u8996\u5875\u57c3 1\uff08\u5e7b\u8056\u7d0b\u8981\u7528\uff09', req: reqBtn(cnt('afk_split_dust'), mg.split, '\u5206\u88c2\u7684\u8511\u8996\u5875\u57c3') + '\u3000' + reqBtn(cnt(BLOOD), mg.blood, '\u8840\u9f8d\u947d'), btns: [['mg:1', '\u5408\u6210 1', cnt('afk_split_dust') >= mg.split && cnt(BLOOD) >= mg.blood], ['mg:10', '\u5408\u6210 10', cnt('afk_split_dust') >= mg.split * 10 && cnt(BLOOD) >= mg.blood * 10]] }, 'data-dr');
      h += K.rowHtml({ key: 'ls', ico: K.itemIco(LSTONE), name: '\u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3', color: '#fde047', desc: '\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3 ' + COST.lstone + ' \u9846\uff08\u6b66\u5668\uff0f\u9632\u5177\uff0f\u98fe\u54c1\u90fd\u7b97\uff09\u2192 \u6b21\u5143\u652f\u914d\u5f37\u5316\u77f3 1\uff08\u963f\u7d0d\u91d1\u7684\u865f\u89d2\u5f37\u5316\u8981\u7528\uff09', req: reqBtn(stoneCnt(), COST.lstone, '\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3'), btns: [['ls:1', '\u63db 1', stoneCnt() >= COST.lstone], ['ls:10', '\u63db 10', stoneCnt() >= COST.lstone * 10]] }, 'data-dr');
    }
    K.repaint(box, h);
  };
  var render = function (div) {
    if (!div) return; K.css();
    if (!document.getElementById('afk-dimr-css')) { var st = document.createElement('style'); st.id = 'afk-dimr-css'; st.textContent = '#afk-dimr .ax-filter button{cursor:pointer}#afk-dimr .ax-filter button.on{background:#854d0e!important;border-color:#f59e0b!important;color:#fef3c7!important;font-weight:700}#afk-dimr .ax-filter button:not(.on):hover{background:#334155}#afk-dimr .dr-ul{margin:0 0 10px;padding-left:18px}#afk-dimr .dr-ul li{margin:3px 0}#afk-dimr .dr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}#afk-dimr .dr-cell{display:flex;gap:8px;align-items:flex-start;background:#1e293b;border:1px solid #334155;border-radius:6px;padding:6px 8px;font-size:12.5px;color:#cbd5e1}#afk-dimr .dr-cell.on{border-color:#a78bfa;background:#2e1065}#afk-dimr .dr-cell b{flex:0 0 1.4em;height:1.4em;border-radius:4px;background:#4c1d95;color:#ede9fe;text-align:center;line-height:1.4em}#afk-dimr .dr-cell i{font-style:normal;color:#c4b5fd;font-weight:700;margin-right:4px}'; document.head.appendChild(st); }
    div.innerHTML = '';
    var box = document.createElement('div'); box.className = 'afk-ax'; box.id = 'afk-dimr'; div.appendChild(box); paint(div);
    if (!div.__afkDimrBound) { div.__afkDimrBound = true; div.addEventListener('click', async function (ev) {
      var b = ev.target.closest('[data-dr]'); if (!b || b.disabled || !div.querySelector('#afk-dimr')) return; var k = (b.getAttribute('data-dr') || '').split(':');
      if (k[0] === 'af') { if (W.__afkAffixUp) W.__afkAffixUp.act(k.slice(1)); paint(div); return; }
      if (k[0] === 'tab') VIEW.tab = k[1]; else if (k[0] === 'src') VIEW.src = k[1]; else if (k[0] === 'mk') craft(k[1], k[2]); else if (k[0] === 'sw') VIEW.swap = VIEW.swap === k[1] ? '' : k[1]; else if (k[0] === 'sx') swapTheme(k[1], k[2]); else if (k[0] === 'en') enhance(k[1]);
      else if (k[0] === 'rs') reroll(k[1], 'set'); else if (k[0] === 'dv') evolveDragon(k[1]); else if (k[0] === 'sy') synth(+k[1]); else if (k[0] === 'mg') mergeSynth(+k[1]); else if (k[0] === 'ls') lstoneSwap(+k[1]); else if (k[0] === 'lib') liberate(); else if (k[0] === 'len') libEnhance(); else if (k[0] === 'horn') hornUp(); else if (k[0] === 'eye') eyeUp(); else if (k[0] === 'pk') pickStone(k[1]); else if (k[0] === 'rr') await riftRefine(k[1]); else if (k[0] === 'soul') soulMem(); else if (k[0] === 'ph') phantomUp();
      paint(div);
    }); }
  };
  
  if (typeof W.killMob === 'function') {
    var oKillX = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r = oKillX.apply(this, arguments);
      try {
        var p = P(), rift = !!(W.__afkDimRiftOn && W.__afkDimRiftOn());
        if (p && m && !was && m._dead && !m._train && (m._rd || (m._solo && rift)) && (m.boss || m._rdBoss || m._nzBoss)) {
          var pt = Math.min(8, 1 + ((p.allies || []).filter(function (a) { return a && !a._downed; }).length));
          if (Math.random() < 0.01 * pt) { gainItem(XCRY, 1, true, true); sys('<span class="font-bold" style="color:#a5f3fc">\ud83c\udf00 ' + esc(m.n) + ' \u7559\u4e0b\u4e86\u7570\u5316\u6b21\u5143\u7d50\u6676\u3002</span>'); }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  
  
  var seamTxt = function (item) {
    if (!item || !item.dimLib) return '';
    var n = item.dimLibEn || 0;
    return '<div style="margin-top:6px;color:#fde047;font-weight:bold">\u6b21\u5143\u652f\u914d\u3000\u7e2b\u5929' + ('\u2605'.repeat(n) || '\uff08\u7121\u661f\uff09') + '\u2606'.repeat(5 - n) + '</div>'
      + '<span style="color:#a5f3fc">\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u5c0d\u88c2\u7e2b\u6575\u4eba\u50b7\u5bb3 +30%\u3001\u96c5\u5178\u5a1c\u7684\u795d\u798f\uff08\u62b5\u92b7\u88c2\u7e2b\u50b7\u5bb3\u61f2\u7f70 15%\uff09</span>'
      + (n ? '<br><span style="color:#a5f3fc">\u7e2b\u5929\u2605' + n + '\uff1a\u6253\u5012\u602a\u7269\u6642\u53d6\u56de\u88ab\u4fb5\u8755\u7684\u6297\u6027 ' + (5 * n) + ' \u9ede</span>' : '')
      + '<br><span style="color:' + (n >= 5 ? '#a5f3fc' : '#64748b') + '">\u7e2b\u5929\u26055\uff1a\u4fb5\u8755\u6700\u4f4e\u4fdd\u7559 +100</span>'
      + '<br><span style="color:' + (n >= 1 ? '#a5f3fc' : '#64748b') + '">\u6bcf\u9846\u2605\uff08\u88c2\u7e2b\u5167\u5916\uff09\uff1a\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3 +2%' + (n ? '\uff08\u76ee\u524d +' + (2 * n) + '%\uff09' : '') + '</span>'
      + '<br><span style="color:' + (n >= 3 ? '#a5f3fc' : '#64748b') + '">\u7e2b\u5929\u26053\uff1a\u6d41\u6d3e\u6838\u5fc3\u6548\u679c +10%</span>'
      + '<br><span style="color:' + (n >= 5 ? '#a5f3fc' : '#64748b') + '">\u7e2b\u5929\u26055\uff1a\u8840\u8108\u6548\u679c +15%\u3001\u547d\u8108\u30fb\u661f\u8108\u6548\u679c +15%</span>';
  };
  var descHook = function () {
    var oD = W.buildItemDescHTML; if (typeof oD === 'function' && !oD.__afkDimD) {
      var f = function (item) {
        var row = rowOf(item), d = item && DB.items[item.id];
        if (descHook.busy || !d) return oD.apply(this, arguments);
        if (!row) { var r1; descHook.busy = true; try { r1 = oD.apply(this, arguments); } finally { descHook.busy = false; } return r1 + seamTxt(item); }
        var full = String(d.d || ''), head = item.dimV ? full : full.split('\n')[0], r;
        d.d = head; descHook.busy = true; try { r = oD.apply(this, arguments); } finally { d.d = full; descHook.busy = false; }
        if (item.dimV) r = String(r).replace(/\u3014\u81f3\u9ad8\u7684\u652f\u914d\u3015/g, '\u3014\u6b21\u5143\u3015');
        if (item.dimV) r += '<div style="margin-top:6px;color:#67e8f9">\u4e3b\u984c ' + thLabel(row) + '\u300c' + esc(row.ch[0]) + '\u300d' + esc(row.ch[2]) + '</div>';
        var n = lv(item), h = '<div style="margin:6px 0 2px;color:#67e8f9;font-weight:bold">\u6b21\u5143\u907a\u7269\u3000+' + n + '\uff0f+5</div>' + fxText(row, item);
        if (item.dimSet && SETK[item.dimSet]) {
          var st = SETK[item.dimSet], f0 = fx(), cN = (f0.setN || {})[st.k] || 0, c9 = (f0.set9 || {})[st.k] || 0, on3 = n >= 3;
          h += '<div style="margin-top:6px;color:#67e8f9">\u5957\u88dd\u300c' + esc(st.n) + '\u300d' + (on3 ? '\uff08\u8eab\u4e0a ' + cN + ' \u4ef6\uff09' : '\uff08+3 \u624d\u751f\u6548\uff09') + '</div>'
            + '<span style="color:' + (cN >= 3 ? '#a5f3fc' : '#64748b') + '">3 \u4ef6\u30fb\u6838\u5fc3\u300c' + esc(st.core.n) + '\u300d\uff1a' + esc(st.core.d) + '</span><br>'
            + '<span style="color:' + (cN >= 6 - (f0.cut || 0) ? '#a5f3fc' : '#64748b') + '">' + (6 - (f0.cut || 0)) + ' \u4ef6\uff1a' + esc(st.six[0]) + '</span><br>'
            + '<span style="color:' + (c9 >= 9 - (f0.cut || 0) ? '#a5f3fc' : '#64748b') + '">' + (9 - (f0.cut || 0)) + ' \u4ef6\uff08\u90fd +5\uff09\uff1a' + esc(st.nine[0]) + '</span>';
        }
        h += '<div style="margin-top:6px;color:#94a3b8;font-size:12px">\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u5f37\u5316\uff1a\u7570\u5316\u661f\u5875\uff0c+3 \u53e6\u8981\u6642\u5149\u4e4b\u93e1 1\u3001+5 \u8981 5\uff1b+3 \u7684\u5957\u88dd\u53ef\u4ee5\u7528\u6642\u5149\u4e4b\u93e1\u91cd\u62bd\u3002</div>';
        return r + h + seamTxt(item);
      };
      f.__afkDimD = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
    }
    var oN = W.getItemFullName; if (typeof oN === 'function' && !oN.__afkDimN) {
      var g = function (item) { var r = oN.apply(this, arguments); try {
        if (item && item.dimV) r = String(r).replace(/\u81f3\u9ad8\u7684\u652f\u914d(\u3010[^\u3011]*\u3011)?/, '<span style="color:#67e8f9">\u6b21\u5143</span>');
        else if (item && item.dimLib) r = String(r).replace(/\u81f3\u9ad8\u7684\u652f\u914d/, '<span style="color:#67e8f9">\u6b21\u5143\u652f\u914d</span>');
        if (item && rowOf(item)) { var n = lv(item); if (n > 0 && String(r).indexOf('+' + n + '<') < 0) r = r + ' <span style="color:#fde68a">+' + n + '</span>'; }
        if (item && item.dimLib && (item.dimLibEn || 0) > 0) r = r + ' <span style="color:#fde047">\u7e2b\u5929' + '\u2605'.repeat(item.dimLibEn) + '</span>';
      } catch (e) {} return r; };
      g.__afkDimN = true; W.getItemFullName = g; try { (0, eval)('getItemFullName = window.getItemFullName'); } catch (e) {}
    }
  };
  descHook(); W.addEventListener('load', function () { setTimeout(descHook, 0); setTimeout(descHook, 3000); });
  K.addNpc('town_sherine', { id: 'npc_afk_dimsmith', n: '\u6b21\u5143\u7684\u935b\u9020\u5e2b', title: '\u6b21\u5143\u907a\u7269', type: 'quest', classicHide: true, d: '\u628a\u907a\u7269\u4e1f\u9032\u88c2\u7e2b\u88e1\u91cd\u65b0\u935b\u9020\u7684\u935b\u9020\u5e2b\u3002\u6b21\u5143\u907a\u7269\u7684\u88fd\u4f5c\u3001\u5f37\u5316\u3001\u91cd\u62bd\u90fd\u5728\u9019\u88e1\u3002' });
  K.hookNpc('npc_afk_dimsmith', '\u6b21\u5143\u7684\u935b\u9020\u5e2b', '\u6b21\u5143\u907a\u7269', render);

  W.__afkDimRelic.libMats = libMats;  W.__afkDimRelic.srcSlot = srcSlot; W.__afkDimRelic.mats = mats; W.__afkDimRelic.craft = craft; W.__afkDimRelic.enhance = enhance; W.__afkDimRelic.reroll = reroll; W.__afkDimRelic.synth = synth; W.__afkDimRelic.evolveDragon = evolveDragon; W.__afkDimRelic.B = B; W.__afkDimRelic.build = build; W.__afkDimRelic.COST = COST; W.__afkDimRelic.liberate = liberate; W.__afkDimRelic.libEnhance = libEnhance; W.__afkDimRelic.hornUp = hornUp; W.__afkDimRelic.libMats = libMats;
  try { console.log('[AFK-dimrelic] \u5df2\u8f09\u5165\uff1a\u6b21\u5143\u907a\u7269 ' + LIST.length + ' \u4ef6'); } catch (e) {}
})();
