 
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'chatplus', name: '\u983b\u9053\u8207\u5bc6\u8a9e\u64f4\u5145', group: '\u904a\u6232\u4ecb\u9762', seal: true, desc: '\u4e16\u754c\u983b\u9053\u591a\u4eba\u5435\u67b6\u3001\u7d04\u6230\u3001\u76df\u6230\u5287\u60c5\uff1b\u5bc6\u8a9e\u6703\u770b\u4f60\u8b1b\u4ec0\u9ebc\u4f86\u56de\uff08\u7d04\u6230\u3001\u7b11\u8a71\u3001\u501f\u9322\u3001\u544a\u767d\u2026\uff09\uff1b\u53f0\u8a5e\u8fd1\u671f\u4e0d\u91cd\u8907' });
  if (T && !T.enabled('chatplus')) return;
  if (typeof window._wcPick !== 'function' || typeof window.logWorld !== 'function') {
    try { console.warn('[AFK-chatplus] \u7f3a\u5c11\u4e16\u754c\u983b\u9053\u6838\u5fc3\u51fd\u5f0f\uff0c\u672a\u555f\u7528'); } catch (e) {}
    return;
  }

  var rnd = function (n) { return Math.floor(Math.random() * n); };
  var pickRaw = function (a) { return a && a.length ? a[rnd(a.length)] : ''; };
  var has = function (name) { try { return (0, eval)('typeof ' + name) !== 'undefined'; } catch (e) { return false; } };
  var get = function (name) { try { return (0, eval)(name); } catch (e) { return null; } };
  var push = function (name, arr) {
    if (!has(name)) return;
    var a = get(name); if (!Array.isArray(a)) return;
    arr.forEach(function (x) { if (a.indexOf(x) < 0) a.push(x); });
  };
  var pushIn = function (obj, key, arr) {
    if (!obj || !Array.isArray(obj[key])) return;
    arr.forEach(function (x) { if (obj[key].indexOf(x) < 0) obj[key].push(x); });
  };

  
  var memo = typeof WeakMap === 'function' ? new WeakMap() : null;
  var fresh = function (list) {
    if (!list || !list.length) return '';
    if (!memo || list.length < 3) return pickRaw(list);
    var seen = memo.get(list); if (!seen) { seen = []; memo.set(list, seen); }
    var keep = Math.min(400, list.length - 1);   
    var pool = []; for (var i = 0; i < list.length; i++) if (seen.indexOf(i) < 0) pool.push(i);
    var k = pool.length ? pool[rnd(pool.length)] : rnd(list.length);
    seen.push(k); while (seen.length > keep) seen.shift();
    return list[k];
  };
  var oPick = window._wcPick;
  window._wcPick = function (list) {
    try { if (Array.isArray(list) && list.length && typeof list[0] === 'string') return fresh(list); } catch (e) {}
    return oPick.apply(this, arguments);
  };
  try { (0, eval)('_wcPick = window._wcPick'); } catch (e) {}

  
  push('WC_MOCK_LINES', [
    '\u9019\u554f\u984c\u9023\u8aaa\u8a71\u4e4b\u5cf6\u7684\u53f2\u840a\u59c6\u90fd\u6703\u7b54\u3002', '\u6211\u770b\u4f60\u4e0d\u662f\u5728\u554f\u554f\u984c\uff0c\u662f\u5728\u627e\u4eba\u966a\u4f60\u804a\u5929\u3002', '\u554f\u5c31\u662f\u885d\uff0c\u885d\u5c31\u662f\u7206\uff0c\u7206\u5c31\u662f\u4eba\u751f\u3002',
    '\u4f60\u9019\u554f\u984c\u554f\u5f97\u597d\uff0c\u597d\u5230\u6211\u4e0d\u60f3\u56de\u7b54\u3002', '\u5148\u53bb\u5c0f\u767e\u79d1\u7ffb\u4e00\u4e0b\uff0c\u88e1\u9762\u5beb\u5f97\u6bd4\u6211\u6e05\u695a\u3002', '\u9019\u984c\u6211\u56de\u7b54\u4e86\uff0c\u4f60\u6703\u4e0d\u6703\u53c8\u554f\u4e0b\u4e00\u984c\uff1f',
    '\u983b\u9053\u4e0d\u662f Google\uff0c\u4f46\u6211\u5011\u6bd4 Google \u9084\u6703\u5634\u3002', '+1\uff0c\u6211\u4e5f\u60f3\u77e5\u9053\uff0c\u7136\u5f8c\u6211\u4e5f\u4e0d\u6703\u3002', '\u4f60\u554f\u7684\u9019\u500b\uff0c\u8001\u73a9\u5bb6\u807d\u5230\u90fd\u6703\u7b11\u3002',
    '\u310f\u310f\uff0c\u65b0\u624b\u543c\u3002', '\u9019\u554f\u984c\u6211\u4e0a\u6b21\u770b\u5230\u662f\u5341\u5e74\u524d\u3002', '\u4f60\u81ea\u5df1\u6309\u4e00\u4e0b\u6703\u600e\u6a23\uff1f\u6703\u7206\u55ce\uff1f\u4e0d\u6703\uff0c\u6240\u4ee5\u53bb\u6309\u3002',
    '\u554f\u984c\u5f88\u597d\uff0c\u4e0b\u4e00\u984c\u3002', '\u56de\u7b54\u6211\uff01\u4f60\u81ea\u5df1\u6709\u6c92\u6709\u5148\u67e5\u904e\uff1f', '\u5c0a\u561f\u5047\u561f\uff1f\u9019\u4e5f\u8981\u554f\uff1f', '\u9019\u984c\u6211\u5148\u8cea\u7591\uff0c\u7b49\u7b49\u7406\u89e3\uff0c\u6700\u5f8c\u6210\u70ba\u4e0d\u56de\u7b54\u7684\u4eba\u3002',
    '\u983b\u9053\u88e1\u6700\u6015\u5169\u7a2e\u4eba\uff1a\u4e00\u7a2e\u554f\u554f\u984c\uff0c\u4e00\u7a2e\u56de\u7b54\u932f\u8aa4\u7684\u554f\u984c\u3002', '\u4f60\u5148\u53bb\u7df4\u5230 50 \u7b49\uff0c\u5f88\u591a\u554f\u984c\u81ea\u5df1\u5c31\u6d88\u5931\u4e86\u3002', '\u6211\u5f88\u60f3\u5e6b\u4f60\uff0c\u4f46\u6211\u66f4\u60f3\u770b\u4f60\u81ea\u5df1\u649e\u7246\u3002',
    '\u9019\u7a2e\u554f\u984c\u4e1f\u983b\u9053\uff0c\u53ea\u6703\u5f15\u4f86\u6211\u9019\u7a2e\u4eba\u3002', '\u597d\u554f\u984c\uff0c\u6211\u4e5f\u8e72\u4e00\u500b\u7b54\u6848\u3002', '\u4f60\u9019\u6a23\u554f\uff0c\u5927\u5bb6\u53ea\u6703\u56de\u4f60 XD\u3002', '\u4f60\u554f\u5f97\u592a\u8a8d\u771f\u4e86\uff0c\u9019\u88e1\u662f\u5634\u7832\u983b\u9053\u3002',
    '\u6211\u6709\u7b54\u6848\uff0c\u4f46\u8981\u6536\u8cbb\uff0c\u4e00\u53e5\u4e00\u74f6\u7d05\u6c34\u3002', '\u9019\u500b\u8981\u9760\u609f\u6027\uff0c\u4f60\u5148\u53bb\u8aaa\u8a71\u4e4b\u5cf6\u6253\u5750\u3002', '\u7b11\u6b7b\uff0c\u9019\u984c\u6211\u65b0\u624b\u7b2c\u4e00\u5929\u5c31\u8e29\u904e\u3002',
    '\u5982\u679c\u6211\u56de\u7b54\u4f60\uff0c\u4f60\u53ef\u4ee5\u4fdd\u8b49\u4e0d\u518d\u554f\u55ce\uff1f', '\u983b\u9053\u7684\u898f\u77e9\u662f\uff1a\u5148\u5634\u518d\u7b54\uff0c\u6240\u4ee5\u4f60\u5148\u88ab\u6211\u5634\u4e00\u4e0b\u3002', '\u6211\u5efa\u8b70\u624b\u81c2\u52a0\u5f37\uff0c\u7136\u5f8c\u81ea\u5df1\u9ede\u958b\u770b\u3002'
  ]);
  push('WC_CASUAL_REPLY_SEEDS', [
    '\u9019\u8a71\u984c\u6709\u610f\u601d\uff0c\u639b\u6a5f\u7684\u6642\u5019\u6700\u9069\u5408\u804a\u9019\u500b\u3002', '\u6b38\u4f60\u9019\u6a23\u8b1b\u6211\u4e5f\u6709\u611f\uff0c\u5f88\u6709\u89f8\u3002', '\u6211\u61c2\uff0c\u6211\u4e0a\u6b21\u4e5f\u662f\u9019\u6a23\u60f3\u3002',
    '\u983b\u9053\u96e3\u5f97\u6709\u4eba\u804a\u6b63\u5e38\u8a71\u984c\uff0c\u6211\u652f\u6301\u3002', '\u597d\u554a\uff0c\u53cd\u6b63\u602a\u90fd\u662f\u81ea\u52d5\u6253\u7684\uff0c\u6211\u5011\u804a\u3002', '\u4f60\u9019\u53e5\u6211\u6703\u622a\u5716\uff0c\u7b49\u7b49\u8cbc\u76df\u983b\u3002',
    '\u54c8\u54c8\u54c8\u9019\u500b\u597d\uff0c\u6211\u5148\u7b11\u70ba\u656c\u3002', '\u8aaa\u5f97\u597d\uff0c\u4f46\u6211\u9084\u662f\u60f3\u5148\u8b1b\u4e00\u4e0b\u6211\u525b\u885d\u7206\u7684\u4e8b\u3002', '\u6211\u89ba\u5f97\u53ef\u4ee5\uff0c\u4f46\u6211\u5abd\u53ef\u80fd\u4e0d\u540c\u610f\u3002',
    '\u9019\u7a2e\u4e8b\u60c5\u8981\u908a\u5403\u96de\u6392\u908a\u804a\u3002', '\u4f60\u8b1b\u5f97\u597d\u50cf\u6211\u5011\u4e0d\u662f\u5728\u73a9\u904a\u6232\u4e00\u6a23\uff0c\u5f88\u6709\u54f2\u7406\u3002', '\u4f86\u90fd\u4f86\u4e86\uff0c\u5c31\u804a\u4e00\u4e0b\u5427\u3002',
    '\u6211\u5148\u8e72\uff0c\u770b\u9084\u6709\u8ab0\u8981\u63a5\u8a71\u3002', '\u4f60\u9019\u53e5\u5f88\u8106\uff0c\u6709 Threads \u7684\u5473\u9053\u3002', '\u9019\u500b\u8a71\u984c\u6211\u7d66\u3105\u7d1a\u5206\u3002'
  ]);
  push('WC_MASS_TAUNT_REPLIES', [
    '\u5728\u5ea7\u5404\u4f4d\uff1f\u4f60\u5750\u54ea\u4e00\u6392\u7684\uff1f\u6211\u53bb\u627e\u4f60\u3002', '\u4f60\u9019\u53e5\u8a71\u6210\u529f\u8b93\u6574\u500b\u983b\u9053\u5718\u7d50\u8d77\u4f86\u4e86\uff0c\u606d\u559c\u3002', '\u5168\u983b\u55c6\u5b8c\u8a18\u5f97\u5831\u5ea7\u6a19\uff0c\u4e0d\u7136\u5927\u5bb6\u627e\u4e0d\u5230\u4f60\u5f88\u8f9b\u82e6\u3002',
    '\u56de\u7b54\u6211\uff01\u4f60\u525b\u525b\u8aaa\u8ab0\u662f\u5783\u573e\uff1f', '\u4f60\u4eca\u5929\u662f\u60f3\u7576\u983b\u9053\u516c\u6575\uff0c\u9084\u662f\u60f3\u7576\u983b\u9053\u50b3\u8aaa\uff1f', '\u6211\u622a\u5716\u4e86\uff0c\u5df2\u7d93\u767c\u5230\u76df\u983b\u8ddf\u8106\u4e0a\u4e86\u3002',
    '\u4f86\u90fd\u4f86\u4e86\uff0c\u90a3\u5c31\u4e00\u8d77\u6253\u4e00\u5834\u5427\u3002', '\u597d\u5594\uff0c\u4f60\u4eca\u5929\u7684\u60c5\u7dd2\u50f9\u503c\u7531\u6211\u5011\u5168\u983b\u9053\u63d0\u4f9b\u3002', '\u525b\u597d\u6211\u5011\u76df\u4eca\u665a\u6c92\u4e8b\u505a\uff0c\u8b1d\u8b1d\u4f60\u63d0\u4f9b\u6d3b\u52d5\u3002',
    '\u4f60\u9019\u6a23\u55c6\uff0c\u6211\u5011\u9023\u5bb5\u591c\u90fd\u4e0d\u5403\u4e86\uff0c\u5148\u627e\u4f60\u3002', '\u6211\u5148\u8cea\u7591\u4f60\u7684\u52c7\u6c23\uff0c\u7b49\u7b49\u7406\u89e3\u4f60\u7684\u611a\u8822\uff0c\u6700\u5f8c\u6210\u70ba\u4f60\u7684\u5893\u7891\u3002', '\u5168\u983b\u9053\u90fd\u662f\u4f60\u7684\u4ec7\u4eba\uff0c\u9019\u4e5f\u7b97\u4e00\u7a2e\u4eba\u7de3\u3002',
    '\u9019\u6ce2\u5f88\u786c\uff0c\u4f46\u4f60\u7684\u8840\u91cf\u61c9\u8a72\u4e0d\u786c\u3002', '\u5634\u9019\u9ebc\u5927\uff0c\u56de\u5377\u61c9\u8a72\u4e5f\u5e36\u5f88\u591a\u5427\u3002', '\u7b11\u6b7b\uff0c\u53c8\u4e00\u500b\u60f3\u7d05\u7684\u3002'
  ]);
  push('WC_TAUNT_OUT', ['\u4f60\u9019\u56de\u7b54\u6211\u7d66\u96f6\u5206\uff0c\u9084\u8981\u5012\u6263\u3002', '\u8b1b\u9019\u9ebc\u591a\uff0c\u91cd\u9ede\u5728\u54ea\uff1f', '\u4f60\u662f\u4e0d\u662f\u525b\u5b78\u6703\u6253\u5b57\uff1f', '\u5148\u7df4\u7b49\uff0c\u518d\u7df4\u5634\u3002', '\u4f60\u9019\u56de\u7b54\u6bd4\u6211\u7684\u6389\u5bf6\u7387\u9084\u4f4e\u3002']);
  push('WC_THANK_OUT', ['\u5927\u5927\u597d\u4eba\u4e00\u751f\u5e73\u5b89\u3002', '\u611f\u6069\u8b9a\u5606\uff0c\u9019\u6ce2\u6211\u5b78\u5230\u4e86\u3002', '\u3105\u7d1a\u5206\uff0c\u8b1d\u8b1d\u4f60\u3002', '\u53d7\u6559\u4e86\uff0c\u7b49\u7b49\u8acb\u4f60\u559d\u7d05\u6c34\u3002', '\u4f60\u662f\u983b\u9053\u4e4b\u5149\u3002']);
  try {
    if (has('WC_TAUNT_BACK')) {
      var TB = get('WC_TAUNT_BACK');
      pushIn(TB, 'helpful', ['\u6211\u597d\u5fc3\u56de\u7b54\uff0c\u4f60\u5634\u6211\uff1f\u597d\uff0c\u4ee5\u5f8c\u4f60\u7684\u554f\u984c\u6211\u90fd\u7576\u6c92\u770b\u5230\u3002', '\u884c\uff0c\u4e0b\u6b21\u4f60\u554f\u8def\u6211\u5c31\u6307\u9f8d\u4e4b\u8c37\u3002', '\u4f60\u9019\u6a23\u8b1b\u8a71\uff0c\u4ee5\u5f8c\u983b\u9053\u6c92\u4eba\u7406\u4f60\u3002']);
      pushIn(TB, 'veteran', ['\u6211\u5728\u9019\u904a\u6232\u8eba\u904e\u7684\u6b21\u6578\u6bd4\u4f60\u7684\u7b49\u7d1a\u9084\u591a\uff0c\u4f60\u5634\u6211\uff1f', '\u5c0f\u670b\u53cb\uff0c\u6211\u73a9\u5929\u5802\u7684\u6642\u5019\u4f60\u9084\u5728\u559d\u5976\u3002', '\u597d\uff0c\u57ce\u5916\u898b\uff0c\u6211\u6559\u4f60\u4ec0\u9ebc\u53eb\u505a\u8001\u73a9\u5bb6\u3002']);
      pushIn(TB, 'sarcastic', ['\u7834\u9632\u4e86\uff1f\u9019\u9ebc\u5feb\uff1f', '\u4f60\u751f\u6c23\u7684\u6a23\u5b50\u597d\u53ef\u611b\uff0c\u50cf\u4e00\u96bb\u525b\u51fa\u6751\u7684\u53f2\u840a\u59c6\u3002', '\u56de\u7b54\u6211\uff01\u8ab0\u6559\u4f60\u9019\u6a23\u55c6\u4eba\u7684\uff1f']);
      pushIn(TB, 'newbie', ['\u6211\u2026\u6211\u53ea\u662f\u60f3\u5e6b\u5fd9\u561b\u2026', '\u4f60\u597d\u5147\uff0c\u6211\u8981\u53bb\u8ddf\u76df\u4e3b\u8aaa\u3002', '\u55da\u55da\u6211\u518d\u4e5f\u4e0d\u56de\u7b54\u554f\u984c\u4e86\u3002']);
      pushIn(TB, 'trader', ['\u5634\u7832\u4e0d\u80fd\u7576\u9322\u82b1\uff0c\u6211\u53ea\u6536\u5929\u5e63\u3002', '\u4f60\u9019\u614b\u5ea6\uff0c\u4ee5\u5f8c\u6211\u8ce3\u4f60\u7684\u6771\u897f\u52a0\u50f9\u4e09\u6210\u3002', '\u983b\u9053\u4e0d\u662f\u4f60\u5bb6\uff0c\u55c6\u5b8c\u8a18\u5f97\u4ed8\u5834\u5730\u8cbb\u3002']);
    }
    if (has('WC_THANK_BACK')) {
      var THB = get('WC_THANK_BACK');
      pushIn(THB, 'helpful', ['\u4e0d\u5ba2\u6c23\uff0c\u6709\u554f\u984c\u518d\u5bc6\u6211\u3002', '\u80fd\u5e6b\u4e0a\u5fd9\u5c31\u597d\uff0c\u52a0\u6cb9\uff01', '\u4e0d\u7528\u8b1d\uff0c\u5927\u5bb6\u90fd\u662f\u5f9e\u65b0\u624b\u904e\u4f86\u7684\u3002']);
      pushIn(THB, 'veteran', ['\u597d\u597d\u7df4\uff0c\u4ee5\u5f8c\u63db\u4f60\u6559\u65b0\u4eba\u3002', '\u8a18\u5f97\u5929\u5802\u7684\u898f\u77e9\uff1a\u5b78\u5230\u4e86\u5c31\u8981\u50b3\u4e0b\u53bb\u3002', '\u55ef\uff0c\u5225\u8f9c\u8ca0\u6211\u7684\u6559\u5c0e\u3002']);
      pushIn(THB, 'sarcastic', ['\u54c7\uff0c\u7adf\u7136\u6709\u4eba\u6703\u8aaa\u8b1d\u8b1d\uff0c\u983b\u9053\u8981\u8b8a\u5929\u4e86\u3002', '\u6536\u5230\uff0c\u9019\u4efd\u611f\u8b1d\u6211\u6703\u6536\u85cf\u8d77\u4f86\u3002', '\u597d\u5566\u597d\u5566\uff0c\u4e0d\u7528\u9019\u9ebc\u5ba2\u6c23\uff0c\u6211\u6703\u4e0d\u597d\u610f\u601d\u7684\uff08\u4e26\u6c92\u6709\uff09\u3002']);
      pushIn(THB, 'newbie', ['\u6b38\u563f\u563f\uff0c\u88ab\u8b1d\u8b1d\u4e86\u597d\u958b\u5fc3\u3002', '\u6211\u7b2c\u4e00\u6b21\u88ab\u8b1d\u8036\uff0c\u6211\u8981\u622a\u5716\u3002', '\u4e0d\u5ba2\u6c23\uff01\u6211\u5011\u4e00\u8d77\u52a0\u6cb9\uff01']);
      pushIn(THB, 'trader', ['\u8b1d\u8b1d\u4e0d\u80fd\u7576\u9322\uff0c\u4f46\u6211\u6536\u4e0b\u4e86\u3002', '\u4e0b\u6b21\u4f86\u8cb7\u6771\u897f\uff0c\u5831\u6211\u540d\u5b57\u6253\u4e5d\u4e5d\u6298\u3002', '\u597d\u8aaa\u597d\u8aaa\uff0c\u4ea4\u500b\u670b\u53cb\u3002']);
    }
  } catch (e) {}
  push('TROLL_ENCOUNTER_PLAYER_TAUNTS', ['\u56de\u7b54\u6211\uff01\u525b\u525b\u983b\u9053\u55c6\u7684\u662f\u4e0d\u662f\u4f60', '\u4f86\u90fd\u4f86\u4e86\uff0c\u6253\u4e00\u5834\u518d\u8d70', '\u4f60\u7684\u5634\u6bd4\u4f60\u7684\u76d4\u7532\u9084\u786c', '\u5225\u88dd\u6b7b\uff0c\u6211\u770b\u5230\u4f60\u5728\u52d5', '\u525b\u525b\u4e0d\u662f\u8aaa\u6751\u53e3\u898b\uff1f\u6211\u5230\u4e86', '\u4f60\u90a3\u5957\u5634\u7832\u5728\u91ce\u5916\u4e0d\u80fd\u7528\u5566', '\u6211\u4e0d\u662f\u8def\u904e\uff0c\u6211\u662f\u5c08\u7a0b']);
  push('TROLL_ENCOUNTER_NPC_TAUNTS', ['\u4f86\u90fd\u4f86\u4e86\uff0c\u8eba\u4e00\u4e0b\u518d\u8d70', '\u5efa\u8b70\u624b\u81c2\u52a0\u5f37\uff0c\u4f60\u780d\u5f97\u597d\u75db\uff08\u5047\u7684\uff09', '\u4f60\u525b\u525b\u662f\u4e0d\u662f\u7834\u9632\u4e86', '\u5c0a\u561f\u5047\u561f\uff1f\u4f60\u4e5f\u6562\u4f86', '\u6211\u5728\u9019\u8e72\u4f60\u5f88\u4e45\u4e86', '\u5634\u7832\u5148\u8f38\u4e00\u534a\uff0cPK \u518d\u8f38\u4e00\u534a', '\u9019\u53eb\u505a\u91ce\u5916\u76f4\u64ad\uff0c\u4f60\u662f\u4eca\u5929\u7684\u4e3b\u89d2', '\u6211\u5148\u8cea\u7591\u4f60\uff0c\u518d\u7406\u89e3\u4f60\uff0c\u6700\u5f8c\u9001\u4f60\u56de\u6751']);
  push('PVP_KILL_WHISPER_LINES', [
    '\u525b\u525b\u662f\u6211\u5728\u5403\u6ce1\u9eb5\uff0c\u4f60\u7b49\u6211\u5403\u5b8c\u3002', '\u4f60\u8d0f\u7684\u90a3\u4e00\u5834\uff0c\u6211\u5148\u622a\u5716\u5b58\u8b49\uff0c\u4ee5\u5f8c\u6703\u7528\u5230\u3002', '\u6211\u7684\u88dc\u5e2b\u53bb\u4e0a\u5ec1\u6240\u4e86\uff0c\u4e0d\u7136\u4f60\u65e9\u5c31\u8eba\u4e86\u3002',
    '\u90a3\u4e00\u5834\u4e0d\u7b97\uff0c\u6211\u624b\u6a5f\u525b\u597d\u8df3\u901a\u77e5\u3002', '\u4f60\u6bba\u6211\u4e00\u6b21\uff0c\u6211\u8a18\u4f60\u4e00\u8f29\u5b50\uff0c\u6211\u5f88\u5c08\u60c5\u7684\u3002', '\u606d\u559c\u4f60\uff0c\u6210\u529f\u5f15\u8d77\u6211\u7684\u6ce8\u610f\u4e86\u3002',
    '\u525b\u525b\u90a3\u4e00\u4e0b\u5f88\u786c\u63a7\uff0c\u4f46\u4f60\u4e0b\u6b21\u6c92\u9019\u9ebc\u597d\u904b\u3002', '\u6211\u5df2\u7d93\u628a\u4f60\u7684\u540d\u5b57\u5beb\u5728\u6211\u7684\u5c0f\u672c\u672c\u4e0a\u4e86\u3002', '\u5225\u5f97\u610f\uff0c\u6211\u7684\u76df\u53cb\u5df2\u7d93\u5728\u8def\u4e0a\u4e86\u3002',
    '\u8f38\u4e00\u5834\u800c\u5df2\uff0c\u4eba\u751f\u9084\u5f88\u9577\uff0c\u4f46\u4f60\u7684\u547d\u4e0d\u4e00\u5b9a\u3002', '\u6211\u56de\u6751\u559d\u4e86\u4e09\u74f6\u7d05\u6c34\u51b7\u975c\uff0c\u73fe\u5728\u8981\u53bb\u627e\u4f60\u4e86\u3002', '\u56de\u7b54\u6211\uff01\u4f60\u525b\u525b\u662f\u4e0d\u662f\u5077\u8972\uff1f',
    '\u4f60\u6700\u597d\u4eca\u5929\u4e0d\u8981\u5728 {map} \u51fa\u73fe\u3002', '\u6211\u5fa9\u6d3b\u7684\u7b2c\u4e00\u4ef6\u4e8b\u5c31\u662f\u67e5\u4f60\u7684\u76df\u3002', '\u4f60\u4ee5\u70ba\u4f60\u8d0f\u4e86\uff1f\u6211\u53ea\u662f\u5728\u6e2c\u8a66\u4f60\u7684\u5be6\u529b\u3002'
  ].map(function (s) { return s.replace(' {map} ', '\u7df4\u529f\u9ede'); }));
  push('PVP_KILL_WHISPER_PLAYER_REPLIES', [
    '\u5bc6\u8a9e\u6253\u9019\u9ebc\u9577\uff0cPK \u7684\u6642\u5019\u600e\u9ebc\u6309\u9019\u9ebc\u6162\uff1f', '\u4f60\u7684\u85c9\u53e3\u6bd4\u4f60\u7684\u88dd\u5099\u9084\u591a\u3002', '\u525b\u525b\u90a3\u5834\u6211\u6709\u9304\u5f71\uff0c\u8981\u4e0d\u8981\u5bc4\u7d66\u4f60\u56de\u5473\uff1f',
    '\u4f60\u7db2\u8def\u5ef6\u9072\uff0c\u6211\u7db2\u8def\u5f88\u597d\uff0c\u9019\u5c31\u662f\u5dee\u8ddd\u3002', '\u8eba\u8457\u7684\u6642\u5019\u4e5f\u8a18\u5f97\u770b\u4e00\u4e0b\u5929\u7a7a\uff0c\u5f88\u6f02\u4eae\u7684\u3002', '\u8981\u5831\u4ec7\u5148\u6392\u968a\uff0c\u4f60\u524d\u9762\u9084\u6709\u5341\u500b\u3002',
    '\u4f86\u90fd\u4f86\u4e86\uff0c\u518d\u9001\u4e00\u6b21\u5427\u3002', '\u4f60\u5148\u7834\u9632\u5b8c\u518d\u4f86\uff0c\u6211\u7b49\u4f60\u3002', '\u6211\u4e0d\u662f\u6545\u610f\u7684\uff0c\u662f\u4f60\u525b\u597d\u7ad9\u5728\u6211\u5200\u4e0b\u3002', '\u5efa\u8b70\u624b\u81c2\u52a0\u5f37\uff0c\u4e0b\u6b21\u6bd4\u8f03\u6709\u6a5f\u6703\u3002'
  ]);
  push('PVP_KILL_WHISPER_REVENGE_REPLIES', ['\u597d\uff0c\u9019\u53e5\u6211\u622a\u5716\u4e86\uff0c\u7b49\u7b49\u6253\u5b8c\u4e00\u8d77\u9084\u4f60\u3002', '\u56de\u7b54\u6211\uff01\u4f60\u5728\u54ea\u500b\u5716\uff1f', '\u4f60\u7b49\u8457\uff0c\u6211\u73fe\u5728\u5c31\u53bb\u62ff\u795d\u798f\u7684\u6b66\u5668\u3002', '\u7b11\u5427\uff0c\u7b49\u7b49\u4f60\u5c31\u7b11\u4e0d\u51fa\u4f86\u4e86\u3002', '\u4e0d\u7528\u5831\u5ea7\u6a19\uff0c\u6211\u958b\u5168\u5716\u627e\u4f60\u3002']);
  push('PVP_KILL_WHISPER_DISMISS_REPLIES', ['\u597d\u5566\u597d\u5566\uff0c\u4f60\u8d0f\u4f60\u8d0f\uff0c\u6211\u53bb\u5403\u5bb5\u591c\u3002', '\u8ddf\u4f60\u5435\u592a\u7d2f\uff0c\u6211\u53bb\u7df4\u7b49\u3002', '\u7b97\u4e86\uff0c\u6211\u7684\u60c5\u7dd2\u50f9\u503c\u4e0d\u7d66\u4f60\u3002', '\u4f60\u7e7c\u7e8c\u5634\uff0c\u6211\u5148\u4e0b\u7dda\u4e86\uff0c\u665a\u5b89\u3002', '\u6211\u5fcd\uff0c\u6211\u662f i \u4eba\u3002']);
  push('PVP_REVENGE_TAUNT_LINES', ['\u525b\u525b\u6bba\u6211\u5f88\u723d\uff1f\u73fe\u5728\u63db\u6211\u723d\u4e86\u3002', '\u6211\u56de\u4f86\u4e86\uff0c\u5e36\u8457\u6eff\u6eff\u7684\u7d05\u6c34\u8ddf\u6028\u5ff5\u3002', '\u4f86\u90fd\u4f86\u4e86\uff0c\u6211\u5011\u628a\u5e33\u7b97\u6e05\u695a\u3002', '\u56de\u7b54\u6211\uff01\u525b\u525b\u90a3\u4e00\u5200\u662f\u8ab0\u6559\u4f60\u7684\uff1f', '\u4f60\u7684\u540d\u5b57\u6211\u5df2\u7d93\u80cc\u719f\u4e86\uff0c\u73fe\u5728\u4f86\u9a57\u6536\u3002', '\u4f60\u4ee5\u70ba\u6211\u8eba\u4e86\u5c31\u7d50\u675f\uff1f\u6211\u7684\u5fa9\u6d3b\u9ede\u96e2\u4f60\u5f88\u8fd1\u3002']);
  push('NPC_CLAN_MERCY_LINES', ['\u6211\u5011\u76df\u7684\u4eba\u90fd\u5728\u554f\uff1a\u9084\u8981\u6253\u55ce\uff1f\u6211\u5011\u60f3\u7761\u89ba\u4e86\u3002', '\u9019\u5834\u6230\u722d\u8b93\u6211\u5011\u5b78\u5230\u4e00\u4ef6\u4e8b\uff1a\u4e0d\u8981\u96a8\u4fbf\u5ba3\u6230\u3002', '\u76df\u88e1\u7684\u4eba\u5df2\u7d93\u958b\u59cb\u5728\u983b\u9053\u9053\u6b49\u4e86\uff0c\u7d66\u6211\u5011\u4e00\u500b\u53f0\u968e\u4e0b\u5427\u3002', '\u6211\u5011\u8a8d\u8f38\uff0c\u4f46\u8acb\u4e0d\u8981\u622a\u5716\u8cbc\u51fa\u53bb\u3002', '\u4f86\u90fd\u4f86\u4e86\uff0c\u6253\u4e5f\u6253\u4e86\uff0c\u5c31\u9019\u6a23\u7d50\u675f\u597d\u55ce\uff1f', '\u518d\u6253\u4e0b\u53bb\u6211\u5011\u76df\u53ea\u5269\u6211\u4e00\u500b\u4eba\uff0c\u8acb\u653e\u904e\u6211\u5011\u3002']);
  push('NPC_CLAN_TAUNT_LINES', ['\u6c42\u548c\uff1f\u6211\u9084\u6c92\u6253\u5920\u5462\u3002', '\u4f60\u5011\u76df\u7684\u6c42\u548c\u6587\u6bd4\u4f60\u5011\u7684\u653b\u57ce\u9084\u6709\u8aa0\u610f\u3002', '\u60f3\u505c\u6230\uff1f\u5148\u5728\u983b\u9053\u558a\u4e09\u8072\u300c\u6211\u5011\u932f\u4e86\u300d\u3002', '\u56de\u7b54\u6211\uff01\u7576\u521d\u662f\u8ab0\u5148\u5ba3\u6230\u7684\uff1f', '\u4f60\u5011\u7834\u9632\u7684\u901f\u5ea6\u6bd4\u6211\u60f3\u50cf\u4e2d\u9084\u5feb\u3002', '\u548c\u5e73\uff1f\u6211\u5011\u76df\u7684\u5b57\u5178\u88e1\u6c92\u6709\u9019\u5169\u500b\u5b57\uff0c\u53ea\u6709\u300c\u518d\u4f86\u300d\u3002']);

  
  try {
    if (has('WC_PRIVATE_OPENERS')) {
      var OP = get('WC_PRIVATE_OPENERS');
      pushIn(OP, 'helpful', ['\u55e8\uff0c\u6709\u4ec0\u9ebc\u9700\u8981\u5e6b\u5fd9\u7684\u55ce\uff1f', '\u5b89\u5b89\uff5e\u6211\u5728\u639b\u6a5f\uff0c\u53ef\u4ee5\u804a\u3002', '\u6709\u4e8b\u55ce\uff1f\u6211\u525b\u597d\u6709\u7a7a\u3002', '\u5bc6\u6211\uff1f\u8aaa\u5427\uff0c\u6211\u76e1\u91cf\u5e6b\u3002', '\u4f86\u4e86\u4f86\u4e86\uff0c\u4ec0\u9ebc\u4e8b\uff1f']);
      pushIn(OP, 'veteran', ['\u5e74\u8f15\u4eba\uff0c\u627e\u6211\u4ec0\u9ebc\u4e8b\uff1f', '\u6211\u5728\u6751\u53e3\u66ec\u592a\u967d\uff0c\u6709\u8a71\u76f4\u8aaa\u3002', '\u4ee5\u524d\u5bc6\u6211\u7684\u4eba\u90fd\u662f\u8981\u6211\u5e36\u7df4\uff0c\u4f60\u4e5f\u662f\u55ce\uff1f', '\u55ef\uff0c\u8aaa\u5427\uff0c\u8001\u4eba\u5bb6\u8033\u6735\u9084\u884c\u3002', '\u9019\u5e74\u982d\u9084\u6709\u4eba\u6703\u5bc6\u8a9e\uff0c\u96e3\u5f97\u3002']);
      pushIn(OP, 'sarcastic', ['\u5594\uff1f\u5bc6\u6211\uff1f\u6211\u662f\u4e0d\u662f\u8981\u4e2d\u734e\u4e86\uff1f', '\u4f60\u662f\u4e0d\u662f\u5728\u983b\u9053\u5435\u8f38\u4e86\uff0c\u4f86\u79c1\u4e0b\u627e\u6211\uff1f', '\u8aaa\u5427\uff0c\u6211\u7d66\u4f60\u4e09\u5341\u79d2\u3002', '\u5148\u8aaa\u597d\uff0c\u6211\u5f88\u5fd9\uff0c\u5fd9\u8457\u639b\u6a5f\u3002', '\u5bc6\u6211\u8981\u6536\u8cbb\u7684\uff0c\u4e0d\u904e\u4eca\u5929\u6253\u6298\u3002']);
      pushIn(OP, 'newbie', ['\u54c7\uff0c\u6709\u4eba\u5bc6\u6211\uff01', '\u4f60\u597d\u4f60\u597d\uff01\u8acb\u554f\u6709\u4ec0\u9ebc\u4e8b\u55ce\uff1f', '\u6b38\uff0c\u6211\u525b\u525b\u5728\u6253\u53f2\u840a\u59c6\uff0c\u4f60\u627e\u6211\u55ce\uff1f', '\u5b89\u5b89\uff01\u6211\u662f\u65b0\u4f86\u7684\uff0c\u8acb\u591a\u6307\u6559\uff01', '\u662f\u8981\u5e36\u6211\u7df4\u529f\u55ce\uff1f\uff01']);
      pushIn(OP, 'trader', ['\u8001\u95c6\u597d\uff0c\u8981\u770b\u8ca8\u55ce\uff1f', '\u5bc6\u6211\u5c31\u662f\u7de3\u5206\uff0c\u6709\u4ec0\u9ebc\u8981\u8cb7\u7684\uff1f', '\u4eca\u5929\u7279\u50f9\uff0c\u4f60\u8981\u4ec0\u9ebc\uff1f', '\u5148\u8aaa\u597d\uff0c\u4e0d\u6bba\u50f9\u3002', '\u751f\u610f\u4e0a\u9580\u4e86\uff0c\u8acb\u8aaa\u3002']);
    }
    if (has('WC_PRIVATE_REPLIES')) {
      var PR = get('WC_PRIVATE_REPLIES');
      var addP = function (p, m, arr) { if (PR[p]) pushIn(PR[p], m, arr); };
      addP('helpful', 'friendly', ['\u4f60\u4eba\u771f\u597d\uff0c\u6709\u7a7a\u4e00\u8d77\u6253\u738b\u3002', '\u8ddf\u4f60\u804a\u5929\u5f88\u8212\u670d\uff0c\u6709\u4e8b\u96a8\u6642\u5bc6\u6211\u3002', '\u6211\u5011\u52a0\u500b\u597d\u53cb\u5427\uff0c\u4ee5\u5f8c\u4e92\u76f8\u5e6b\u5fd9\u3002', '\u8b1d\u5566\uff0c\u4eca\u5929\u5fc3\u60c5\u8b8a\u597d\u4e86\u3002', '\u597d\u5594\uff0c\u4e0b\u6b21\u7d44\u968a\u53eb\u6211\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u5f88\u958b\u5fc3\uff0c\u5929\u5802\u9700\u8981\u4f60\u9019\u7a2e\u4eba\u3002']);
      addP('helpful', 'hostile', ['\u6211\u662f\u597d\u5fc3\uff0c\u4f60\u9019\u6a23\u8b1b\u6211\u5f88\u96e3\u904e\u3002', '\u597d\uff0c\u90a3\u6211\u4e0d\u5e6b\u4f60\u4e86\uff0c\u4f60\u81ea\u5df1\u52a0\u6cb9\u3002', '\u8b1b\u8a71\u53ef\u4ee5\u4e0d\u7528\u9019\u9ebc\u885d\u5427\uff1f', '\u6211\u5148\u4e0d\u8ddf\u4f60\u8a08\u8f03\uff0c\u4f60\u51b7\u975c\u4e00\u4e0b\u3002', '\u4f60\u4eca\u5929\u662f\u4e0d\u662f\u885d\u7206\u4e86\u5fc3\u60c5\u4e0d\u597d\uff1f', '\u7b97\u4e86\uff0c\u6211\u4e0d\u60f3\u8ddf\u4f60\u5435\u3002']);
      addP('helpful', 'neutral', ['\u55ef\u55ef\uff0c\u7136\u5f8c\u5462\uff1f', '\u6211\u5728\u807d\uff0c\u4f60\u8aaa\u3002', '\u9019\u500b\u6211\u4e0d\u592a\u78ba\u5b9a\uff0c\u4f60\u53ef\u4ee5\u518d\u554f\u554f\u5225\u4eba\u3002', '\u6709\u4ec0\u9ebc\u60f3\u554f\u7684\u76f4\u63a5\u554f\u5c31\u597d\u3002', '\u6211\u5728\u639b\u6a5f\uff0c\u53ef\u4ee5\u6162\u6162\u804a\u3002', '\u597d\u5594\uff0c\u6709\u9700\u8981\u518d\u53eb\u6211\u3002']);
      addP('veteran', 'friendly', ['\u4e0d\u932f\uff0c\u73fe\u5728\u6703\u597d\u597d\u8b1b\u8a71\u7684\u5e74\u8f15\u4eba\u4e0d\u591a\u4e86\u3002', '\u4ee5\u524d\u5929\u5802\u7684\u4eba\u90fd\u50cf\u4f60\u9019\u6a23\uff0c\u61c2\u79ae\u8c8c\u3002', '\u6709\u7a7a\u4f86\u6211\u5011\u76df\u5750\u5750\u3002', '\u597d\uff0c\u6211\u8a18\u4f4f\u4f60\u4e86\uff0c\u662f\u597d\u7684\u90a3\u7a2e\u8a18\u4f4f\u3002', '\u4f60\u9019\u5b69\u5b50\u4e0d\u932f\uff0c\u4ee5\u5f8c\u6211\u5e36\u4f60\u3002', '\u55ef\uff0c\u5929\u5802\u7684\u6c5f\u6e56\u5c31\u662f\u9760\u9019\u4efd\u7fa9\u6c23\u3002']);
      addP('veteran', 'hostile', ['\u6211\u5728\u6751\u53e3\u8eba\u7684\u6642\u5019\u4f60\u9084\u6c92\u51fa\u751f\u3002', '\u9019\u7a2e\u5634\u7832\u6211\u5341\u5e74\u524d\u5c31\u807d\u81a9\u4e86\u3002', '\u5e74\u8f15\u4eba\uff0c\u5634\u7832\u4e0d\u80fd\u7576\u98ef\u5403\u3002', '\u4f60\u77e5\u9053\u6211\u4ee5\u524d\u662f\u600e\u9ebc\u8655\u7406\u9019\u7a2e\u4eba\u7684\u55ce\uff1f\u6751\u53e3\u898b\u3002', '\u597d\uff0c\u4f60\u6709\u7a2e\uff0c\u6211\u5011\u76df\u6703\u8a18\u5f97\u4f60\u3002', '\u5148\u53bb\u7df4\u5230\u6211\u7684\u7b49\u7d1a\u518d\u8aaa\u8a71\u3002']);
      addP('veteran', 'neutral', ['\u55ef\uff0c\u9019\u7a2e\u4e8b\u4ee5\u524d\u4e5f\u767c\u751f\u904e\u3002', '\u5929\u5802\u5c31\u662f\u9019\u6a23\uff0c\u4e45\u4e86\u4f60\u5c31\u61c2\u3002', '\u5225\u6025\uff0c\u6162\u6162\u4f86\u3002', '\u6211\u4ee5\u524d\u4e5f\u554f\u904e\u4e00\u6a23\u7684\u554f\u984c\u3002', '\u6709\u4e9b\u4e8b\u8981\u81ea\u5df1\u7d93\u6b77\u624d\u77e5\u9053\u3002', '\u5148\u639b\u6a5f\uff0c\u5176\u4ed6\u7684\u4ee5\u5f8c\u518d\u8aaa\u3002']);
      addP('sarcastic', 'friendly', ['\u4f60\u4eca\u5929\u600e\u9ebc\u9019\u9ebc\u4e56\uff1f\u5403\u932f\u85e5\u4e86\uff1f', '\u597d\u5566\uff0c\u770b\u5728\u4f60\u9019\u9ebc\u6709\u79ae\u8c8c\u7684\u4efd\u4e0a\uff0c\u6211\u4e0d\u9178\u4f60\u3002', '\u55ef\u54fc\uff0c\u7b97\u4f60\u8b58\u76f8\u3002', '\u4f60\u9019\u6a23\u8b1b\uff0c\u6211\u53cd\u800c\u4e0d\u77e5\u9053\u8981\u600e\u9ebc\u56de\u4e86\u3002', '\u6b38\uff0c\u4f60\u4eba\u9084\u4e0d\u932f\u561b\uff0c\u6211\u6536\u56de\u525b\u525b\u7684\u767d\u773c\u3002', '\u96e3\u5f97\u9047\u5230\u4e0d\u7121\u804a\u7684\u4eba\u3002']);
      addP('sarcastic', 'hostile', ['\u5c31\u9019\uff1f\u6211\u9084\u4ee5\u70ba\u4f60\u6703\u66f4\u5147\u4e00\u9ede\u3002', '\u4f60\u5634\u7832\u7684\u7a0b\u5ea6\u8ddf\u4f60\u7684\u88dd\u5099\u4e00\u6a23\uff0c\u90fd\u5f88\u666e\u901a\u3002', '\u7e7c\u7e8c\u554a\uff0c\u6211\u6b63\u5728\u5e6b\u4f60\u9304\u5f71\u3002', '\u4f60\u662f\u4e0d\u662f\u5728\u983b\u9053\u5435\u8f38\u4e86\uff0c\u4f86\u627e\u6211\u767c\u6d29\uff1f', '\u56de\u7b54\u6211\uff01\u4f60\u525b\u525b\u90a3\u53e5\u662f\u8a8d\u771f\u7684\u55ce\uff1f', '\u7b11\u6b7b\uff0c\u4f60\u7834\u9632\u4e86\u3002']);
      addP('sarcastic', 'neutral', ['\u5594\uff0c\u6240\u4ee5\u5462\uff1f', '\u9019\u53e5\u8a71\u7684\u91cd\u9ede\u662f\uff1f', '\u6211\u770b\u5b8c\u4e86\uff0c\u7136\u5f8c\u6c92\u6709\u7136\u5f8c\u3002', '\u4f60\u53ef\u4ee5\u8b1b\u5f97\u66f4\u6709\u8da3\u4e00\u9ede\u55ce\uff1f', '\u55ef\uff0c\u6211\u5047\u88dd\u6709\u807d\u61c2\u3002', '\u4f60\u662f\u5728\u8ddf\u6211\u804a\u5929\uff0c\u9084\u662f\u5728\u8ddf\u7a7a\u6c23\u804a\u5929\uff1f']);
      addP('newbie', 'friendly', ['\u54c7\u8b1d\u8b1d\u4f60\uff01\u6211\u5011\u53ef\u4ee5\u7576\u670b\u53cb\u55ce\uff1f', '\u4f60\u4eba\u597d\u597d\u5594\uff0c\u6211\u8981\u628a\u4f60\u52a0\u9032\u597d\u53cb\u540d\u55ae\uff01', '\u563f\u563f\uff0c\u8ddf\u4f60\u804a\u5929\u597d\u958b\u5fc3\u3002', '\u4f60\u662f\u6211\u5728\u5929\u5802\u9047\u5230\u7684\u7b2c\u4e00\u500b\u597d\u4eba\uff01', '\u597d\u5440\u597d\u5440\uff0c\u4ee5\u5f8c\u4e00\u8d77\u73a9\uff01', '\u6211\u6703\u8a18\u4f4f\u4f60\u7684\uff01']);
      addP('newbie', 'hostile', ['\u4f60\u70ba\u4ec0\u9ebc\u8981\u9019\u6a23\u8b1b\u5566\u2026\u2026', '\u6211\u505a\u932f\u4ec0\u9ebc\u4e86\u55ce\uff1f', '\u4f60\u9019\u6a23\u6211\u6703\u54ed\u5594\u2026\u2026', '\u6211\u8981\u53bb\u8ddf\u76df\u4e3b\u544a\u72c0\uff01', '\u6211\u53ea\u662f\u65b0\u624b\uff0c\u4e0d\u8981\u6b3a\u8ca0\u6211\u5566\u3002', '\u55da\u55da\uff0c\u5929\u5802\u597d\u53ef\u6015\u3002']);
      addP('newbie', 'neutral', ['\u55ef\u2026\u6211\u807d\u4e0d\u592a\u61c2\uff0c\u53ef\u4ee5\u518d\u8aaa\u4e00\u6b21\u55ce\uff1f', '\u771f\u7684\u55ce\uff1f\u6211\u7b2c\u4e00\u6b21\u77e5\u9053\uff01', '\u54c7\uff0c\u597d\u53b2\u5bb3\u5594\u3002', '\u6b38\uff0c\u9019\u662f\u4ec0\u9ebc\u610f\u601d\uff1f', '\u6211\u9084\u5728\u5b78\uff0c\u4e0d\u597d\u610f\u601d\u3002', '\u597d\u5594\uff0c\u6211\u8a18\u8d77\u4f86\u4e86\uff01']);
      addP('trader', 'friendly', ['\u597d\u5ba2\u4eba\uff0c\u4e0b\u6b21\u7d66\u4f60\u7279\u50f9\u3002', '\u8ddf\u4f60\u505a\u751f\u610f\u5f88\u6109\u5feb\u3002', '\u4f60\u9019\u7a2e\u5ba2\u4eba\u6211\u6700\u559c\u6b61\uff0c\u6709\u79ae\u8c8c\u53c8\u723d\u5feb\u3002', '\u4ea4\u500b\u670b\u53cb\uff0c\u4ee5\u5f8c\u6709\u597d\u8ca8\u5148\u901a\u77e5\u4f60\u3002', '\u597d\u8aaa\u597d\u8aaa\uff0c\u5927\u5bb6\u4e00\u8d77\u767c\u8ca1\u3002', '\u4e0b\u6b21\u4f86\uff0c\u6211\u8acb\u4f60\u559d\u7d05\u6c34\u3002']);
      addP('trader', 'hostile', ['\u55c6\u6211\uff1f\u90a3\u50f9\u683c\u8981\u6f32\u4e86\u3002', '\u4e0d\u8cb7\u5c31\u7b97\u4e86\uff0c\u6211\u9084\u6709\u5225\u7684\u5ba2\u4eba\u3002', '\u4f60\u9019\u7a2e\u5967\u5ba2\u6211\u898b\u591a\u4e86\u3002', '\u6211\u7684\u6771\u897f\u4e0d\u8ce3\u7d66\u6c92\u79ae\u8c8c\u7684\u4eba\u3002', '\u5e02\u5834\u5f88\u5927\uff0c\u4f60\u53bb\u5225\u5bb6\u5427\u3002', '\u5634\u7832\u53ef\u4ee5\uff0c\u4f46\u4e0d\u80fd\u62b5\u50f9\u3002']);
      addP('trader', 'neutral', ['\u8981\u8cb7\u4ec0\u9ebc\uff1f\u5148\u8aaa\u3002', '\u50f9\u683c\u53ef\u4ee5\u8ac7\uff0c\u4f46\u8981\u770b\u6578\u91cf\u3002', '\u6211\u9019\u88e1\u4ec0\u9ebc\u90fd\u6709\uff0c\u5c31\u662f\u6c92\u6709\u4fbf\u5b9c\u8ca8\u3002', '\u5148\u770b\u8ca8\u518d\u8aaa\u3002', '\u9019\u500b\u561b\uff0c\u8981\u770b\u884c\u60c5\u3002', '\u6709\u9700\u8981\u518d\u5bc6\u6211\u3002']);
    }
  } catch (e) {}
  push('WC_PRIVATE_CHASE_REPLIES', [
    '\u4f60\u7e7c\u7e8c\u6253\u5b57\uff0c\u6211\u5728\u4f60\u5bb6\u9580\u53e3\u4e86\u3002', '\u5bc6\u8a9e\u6253\u9019\u9ebc\u591a\uff0c\u7b49\u7b49\u56de\u6751\u7684\u6642\u5019\u8a18\u5f97\u4e5f\u6253\u4e00\u53e5\u907a\u8a00\u3002', '\u6211\u5df2\u7d93\u628a\u4f60\u7684\u540d\u5b57\u5beb\u5728\u6211\u7684\u8ffd\u6bba\u540d\u55ae\u7b2c\u4e00\u884c\u3002',
    '\u4f60\u77e5\u9053\u55ce\uff0c\u6211\u6700\u559c\u6b61\u7684\u4e8b\u60c5\u5c31\u662f\u770b\u5634\u786c\u7684\u4eba\u8eba\u5728\u5730\u4e0a\u3002', '\u56de\u7b54\u6211\uff01\u4f60\u73fe\u5728\u5728\u54ea\u5f35\u5730\u5716\uff1f', '\u4f86\u90fd\u4f86\u4e86\uff0c\u5c31\u8b93\u6211\u9001\u4f60\u4e00\u7a0b\u5427\u3002',
    '\u4f60\u7684\u5634\u7832\u5f88\u786c\uff0c\u5e0c\u671b\u4f60\u7684\u76d4\u7532\u4e5f\u4e00\u6a23\u786c\u3002', '\u6211\u4e0d\u6025\uff0c\u6211\u6703\u4e00\u76f4\u7b49\uff0c\u7b49\u5230\u4f60\u51fa\u6751\u7684\u90a3\u4e00\u523b\u3002'
  ]);

  
  var INTENTS = [
    { id: 'greet', kw: ['\u5b89\u5b89', '\u4f60\u597d', '\u54c8\u56c9', '\u55e8', 'hi', 'hello', '\u65e9\u5b89', '\u5348\u5b89', '\u5728\u55ce', '\u310b\u5728\u3107', '\u5728\u4e0d\u5728'],
      lines: ['\u5b89\u5b89\uff5e\u4eca\u5929\u6253\u5f97\u5982\u4f55\uff1f', '\u55e8\uff01\u6211\u5728\u639b\u6a5f\uff0c\u4f60\u5462\uff1f', '\u54c8\u56c9\uff0c\u4eca\u5929\u7684\u738b\u51fa\u4e86\u55ce\uff1f', '\u5728\u554a\uff0c\u600e\u9ebc\u4e86\uff1f', '\u65e9\u5b89\uff5e\u4eca\u5929\u4e5f\u8981\u885d\u7b49\uff01', '\u4f60\u597d\u4f60\u597d\uff0c\u96e3\u5f97\u6709\u4eba\u8ddf\u6211\u6253\u62db\u547c\u3002', '\u5b89\u5b89\uff0c\u4f60\u4eca\u5929\u770b\u8d77\u4f86\u5fc3\u60c5\u4e0d\u932f\u5594\u3002', '\u55e8\uff0c\u6700\u8fd1\u5728\u54ea\u88e1\u7df4\u529f\uff1f', '\u310b\u310f\uff5e\u597d\u4e45\u6c92\u7528\u6ce8\u97f3\u6587\u6253\u62db\u547c\u4e86\u3002', '\u5728\u5728\u5728\uff0c\u6709\u4ec0\u9ebc\u4e8b\uff1f'] },
    { id: 'night', kw: ['\u665a\u5b89', '\u7761\u4e86', '\u5148\u4e0b', '\u4e0b\u7dda', '88', '\u63b0\u63b0', 'bye', '\u53bb\u7761', '\u8981\u7761'],
      lines: ['\u665a\u5b89\uff5e\u89d2\u8272\u8a18\u5f97\u653e\u5b89\u5168\u7684\u5730\u65b9\u639b\u3002', '88\uff5e\u660e\u5929\u898b\uff01', '\u53bb\u7761\u5427\uff0c\u738b\u6211\u5e6b\u4f60\u770b\u8457\uff08\u4e0d\u4fdd\u8b49\uff09\u3002', '\u665a\u5b89\uff0c\u5922\u88e1\u4e0d\u8981\u885d\u88dd\u3002', '\u63b0\u63b0\uff5e\u8a18\u5f97\u95dc\u71c8\uff0c\u4e0d\u7136\u4f60\u5abd\u6703\u767c\u73fe\u3002', '\u597d\u597d\u7761\uff0c\u660e\u5929\u518d\u4e00\u8d77\u6253\u3002', '\u665a\u5b89\uff0c\u4f60\u7684\u89d2\u8272\u6703\u66ff\u4f60\u7e7c\u7e8c\u52aa\u529b\u7684\u3002', '\u5148\u4e0b\u5566\uff1f\u597d\u5594\uff0c\u660e\u5929\u898b\u3002', '\u7761\u98fd\u624d\u6709\u529b\u6c23\u55c6\u4eba\uff0c\u665a\u5b89\u3002', '\u53bb\u7761\u5427\uff0c\u5922\u5230\u795d\u798f\u5377\u8a18\u5f97\u5206\u6211\u4e00\u5f35\u3002'] },
    { id: 'pk', kw: ['\u55ae\u6311', '\u7d04\u6230', 'pk', '\u51fa\u4f86', '\u5835\u4f60', '\u6751\u53e3', '\u6562\u4e0d\u6562', '\u4f86\u6253', '\u6253\u4e00\u5834', '\u6c7a\u9b25', '\u5e79\u67b6', '\u6253\u67b6', '\u51fa\u6751'],
      lines: ['\u55ae\u6311\uff1f\u53ef\u4ee5\u554a\uff0c\u5831\u5ea7\u6a19\u3002', '\u7d04\u6230\uff1f\u6211\u5148\u8aaa\u597d\uff0c\u4e0d\u51c6\u5e36\u88dc\u5e2b\u3002', '\u4f60\u78ba\u5b9a\u8981\u8ddf\u6211\u6253\uff1f\u6211\u525b\u885d\u5b8c\u88dd\u5594\u3002', '\u4f86\u554a\uff0c\u6751\u53e3\u898b\uff0c\u8ab0\u4e0d\u4f86\u8ab0\u5b6c\u3002', '\u53ef\u4ee5\uff0c\u4f46\u6211\u8981\u5148\u5403\u5b8c\u6ce1\u9eb5\u3002', '\u6253\u5c31\u6253\uff0c\u8ab0\u6015\u8ab0\uff0c\u6211\u7d05\u6c34\u8cb7\u6eff\u4e86\u3002', '\u597d\u554a\uff0c\u4e0d\u904e\u8f38\u7684\u4eba\u8981\u5728\u983b\u9053\u558a\u300c\u6211\u662f\u5ae9\u300d\u3002', '\u4f60\u5148\u53bb\u7df4\u5341\u7b49\uff0c\u518d\u4f86\u627e\u6211\u55ae\u6311\u3002', '\u7d04\u6230\u53ef\u4ee5\uff0c\u4f46\u8981\u7d04\u6211\u4e0d\u4e0a\u73ed\u7684\u6642\u9593\u3002', '\u6211\u63a5\u53d7\u6311\u6230\uff0c\u4f60\u6e96\u5099\u597d\u56de\u5377\u4e86\u55ce\uff1f', '\u51fa\u4f86\u5c31\u51fa\u4f86\uff0c\u4f60\u4e0d\u8981\u5230\u6642\u5019\u8aaa\u7db2\u8def\u5ef6\u9072\u3002', '\u60f3\u6253\u67b6\uff1f\u5148\u554f\u904e\u6211\u7684\u76df\u4e3b\u3002'],
      hostile: ['\u4f60\u5634\u9019\u9ebc\u5927\uff0c\u51fa\u4f86\u554a\uff0c\u6211\u5728\u6751\u53e3\u7b49\u4f60\u3002', '\u4f86\uff0c\u6211\u8b93\u4f60\u5148\u780d\u4e09\u5200\uff0c\u770b\u4f60\u780d\u4e0d\u780d\u5f97\u5230\u3002', '\u55ae\u6311\uff1f\u6211\u6015\u4f60\u54ed\u8457\u56de\u53bb\u627e\u4f60\u5011\u76df\u4e3b\u3002', '\u597d\u554a\uff0c\u6253\u5b8c\u4e0d\u8981\u5728\u983b\u9053\u54ed\u3002'],
      friendly: ['\u7d04\u6230\u7576\u7136\u597d\uff0c\u6253\u5b8c\u4e00\u8d77\u53bb\u5403\u5bb5\u591c\u3002', '\u55ae\u6311\u53ef\u4ee5\uff0c\u4f46\u6211\u5011\u9ede\u5230\u70ba\u6b62\uff0c\u6253\u5b8c\u7576\u670b\u53cb\u3002', '\u597d\u554a\uff0c\u4f86\u5834\u53cb\u8abc\u8cfd\uff0c\u8f38\u7684\u8acb\u96de\u6392\u3002'] },
    { id: 'war', kw: ['\u76df\u6230', '\u5ba3\u6230', '\u653b\u57ce', '\u5b88\u57ce', '\u4f60\u5011\u76df', '\u6211\u5011\u76df', '\u8840\u76df', '\u76df\u4e3b', '\u6575\u76df', '\u57ce\u9580'],
      lines: ['\u76df\u6230\u7684\u8a71\uff0c\u6211\u5011\u76df\u4e3b\u8aaa\u96a8\u6642\u5949\u966a\u3002', '\u653b\u57ce\uff1f\u4eca\u665a\u516b\u9ede\u57ce\u9580\u53e3\u898b\u3002', '\u5ba3\u6230\u66f8\u6536\u5230\u4e86\uff0c\u6211\u5011\u6703\u6e96\u5099\u597d\u7684\u3002', '\u6211\u5011\u76df\u7684\u4eba\u4e0d\u591a\uff0c\u4f46\u5634\u7832\u5f88\u5f37\u3002', '\u76df\u6230\u6700\u6015\u7684\u4e0d\u662f\u5c0d\u9762\uff0c\u662f\u81ea\u5df1\u4eba\u7761\u904e\u982d\u3002', '\u8aaa\u5230\u653b\u57ce\uff0c\u6211\u5011\u76df\u4e0a\u6b21\u5b88\u4e86\u4e09\u5206\u9418\u5c31\u6563\u4e86\u3002', '\u4f60\u5011\u76df\u8981\u6253\u6211\u5011\uff1f\u5148\u6392\u968a\uff0c\u524d\u9762\u9084\u6709\u4e09\u500b\u76df\u3002', '\u6211\u5011\u76df\u4e3b\u8aaa\uff1a\u6253\u4e0d\u8d0f\u5c31\u8ac7\uff0c\u8ac7\u4e0d\u6210\u5c31\u8dd1\u3002', '\u8981\u5ba3\u6230\u53ef\u4ee5\uff0c\u8a18\u5f97\u5148\u8b93\u4f60\u5011\u76df\u4e3b\u4e0a\u7dda\u3002', '\u57ce\u9580\u5f88\u786c\uff0c\u4f46\u6211\u5011\u76df\u4e3b\u7684\u5634\u66f4\u786c\u3002', '\u6211\u5011\u76df\u7684\u6230\u8853\u53ea\u6709\u4e00\u62db\uff1a\u885d\uff0c\u7136\u5f8c\u8eba\u3002', '\u8840\u76df\u7684\u4e8b\u60c5\u6211\u4e0d\u7ba1\uff0c\u6211\u53ea\u8ca0\u8cac\u88dc\u8840\u8ddf\u88dc\u5634\u3002'] },
    { id: 'joke', kw: ['\u7b11\u8a71', '\u8b1b\u500b', '\u597d\u7b11', '\u51b7\u7b11\u8a71', '\u5730\u7344', '\u812b\u53e3\u79c0', '\u6bb5\u5b50', '\u9017\u6211', '\u641e\u7b11', '\u8aaa\u9ede\u6709\u8da3'],
      lines: ['\u70ba\u4ec0\u9ebc\u9ab7\u9acf\u4e0d\u6253\u67b6\uff1f\u56e0\u70ba\u4ed6\u5011\u6c92\u6709\u81bd\u3002', '\u9a0e\u58eb\u70ba\u4ec0\u9ebc\u4e0d\u559c\u6b61\u4e0b\u96e8\uff1f\u56e0\u70ba\u76d4\u7532\u6703\u751f\u93fd\uff0c\u4ed6\u7684\u4eba\u751f\u4e5f\u6703\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6211\u5011\u76df\u7684\u88dc\u5e2b\u88dc\u7684\u4e0d\u662f\u8840\uff0c\u662f\u907a\u8a00\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u5225\u4eba\u7684\u6b66\u5668\u662f\u50b3\u5bb6\u5bf6\uff0c\u6211\u7684\u6b66\u5668\u662f\u50b3\u5bb6\u7206\u3002', '\u70ba\u4ec0\u9ebc\u6cd5\u5e2b\u90fd\u5f88\u7aae\uff1f\u56e0\u70ba\u9b54\u529b\u90fd\u62ff\u53bb\u82b1\u9322\u4e86\u3002', '\u812b\u53e3\u79c0\uff1aPK \u8f38\u7684\u4eba\u90fd\u8aaa\u7db2\u8def\u5ef6\u9072\uff0c\u4f46\u5f9e\u4f86\u6c92\u6709\u4eba\u8d0f\u4e86\u8aaa\u662f\u56e0\u70ba\u7db2\u8def\u5ef6\u9072\u3002', '\u51b7\u7b11\u8a71\uff1a\u9f8d\u6700\u559c\u6b61\u4ec0\u9ebc\u904b\u52d5\uff1f\u300c\u9f8d\u300d\u821f\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u9019\u5f35\u5730\u5716\u5f88\u5b89\u5168\uff0c\u4e0a\u4e00\u500b\u8aaa\u9019\u53e5\u8a71\u7684\u4eba\u9084\u5728\u5730\u4e0a\u8eba\u8457\u3002', '\u70ba\u4ec0\u9ebc\u53f2\u840a\u59c6\u7e3d\u662f\u5f88\u958b\u5fc3\uff1f\u56e0\u70ba\u5b83\u6c92\u6709\u9aa8\u982d\uff0c\u4e5f\u6c92\u6709\u7169\u60f1\u3002', '\u812b\u53e3\u79c0\uff1a\u6211\u5011\u76df\u6709\u500b\u4eba\u8aaa\u4ed6\u5f9e\u4f86\u6c92\u885d\u7206\u904e\uff0c\u5f8c\u4f86\u767c\u73fe\u4ed6\u5f9e\u4f86\u6c92\u885d\u904e\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6709\u4eba\u554f\u6211\u5893\u7891\u8981\u5beb\u4ec0\u9ebc\uff0c\u6211\u8aaa\u5beb\u300c\u56de\u5377\u6309\u592a\u6162\u300d\u3002', '\u51b7\u7b11\u8a71\uff1a\u7d05\u6c34\u70ba\u4ec0\u9ebc\u9019\u9ebc\u8cb4\uff1f\u56e0\u70ba\u5b83\u300c\u7d05\u300d\u4e86\u3002', '\u812b\u53e3\u79c0\uff1a\u5929\u5802\u6559\u6703\u6211\u4e00\u500b\u9053\u7406\uff0c\u4f60\u52aa\u529b\u7df4\u4e00\u6574\u5e74\uff0c\u4e0d\u5982\u4eba\u5bb6\u4e00\u5f35\u795d\u798f\u5377\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6211\u6b7b\u4e86\u4e00\u767e\u6b21\u4ee5\u5f8c\uff0c\u5fa9\u6d3b\u9ede\u5df2\u7d93\u5e6b\u6211\u7559\u5c08\u5c6c\u4f4d\u5b50\u4e86\u3002', '\u51b7\u7b11\u8a71\uff1a\u5996\u7cbe\u559c\u6b61\u5403\u4ec0\u9ebc\uff1f\u300c\u7cbe\u300d\u7dfb\u6599\u7406\u3002', '\u812b\u53e3\u79c0\uff1a\u6211\u8aaa\u8981\u6212\u904a\u6232\uff0c\u6211\u5abd\u8aaa\u597d\uff0c\u7136\u5f8c\u554f\u6211\u9019\u500b\u6708\u96fb\u8cbb\u8ab0\u4ed8\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6211\u5728\u50b2\u6162\u4e4b\u5854\u6bcf\u4e00\u5c64\u90fd\u6b7b\u904e\uff0c\u73fe\u5728\u602a\u770b\u5230\u6211\u90fd\u6703\u9ede\u982d\u6253\u62db\u547c\u3002', '\u51b7\u7b11\u8a71\uff1a\u54e5\u5e03\u6797\u70ba\u4ec0\u9ebc\u90fd\u5f88\u7aae\uff1f\u56e0\u70ba\u4ed6\u5011\u53ea\u6703\u300c\u5e03\u300d\u6797\u5e03\u6797\u9583\u3002'] },
    { id: 'meme', kw: ['\u8ff7\u56e0', '\u6897', '\u5c0a\u561f', '\u7834\u9632', '\u4f86\u90fd\u4f86\u4e86', '\u56de\u7b54\u6211', '\u786c\u63a7', '666', '67', '\u5f9e\u5f9e\u5bb9\u5bb9', '\u79e6\u59cb\u7687', '\u624b\u81c2\u52a0\u5f37', '\u5f88\u6709\u89f8', 'i\u4eba', 'e\u4eba', '\u73ed\u5473', '\u725b\u99ac', '\u82ad\u6bd4q', '\u50bb\u773c', '\u662f\u5728\u54c8\u56c9'],
      lines: ['\u4f86\u90fd\u4f86\u4e86\uff0c\u90a3\u5c31\u885d\u5427\u3002', '\u56de\u7b54\u6211\uff01Look in my eyes\uff01\u4f60\u70ba\u4ec0\u9ebc\u8981\u8b1b\u9019\u500b\u6897\uff1f', '\u5c0a\u561f\u5047\u561f\uff1f\u4f60\u4e5f\u6703\u9019\u500b\uff1f', '\u5f9e\u5f9e\u5bb9\u5bb9\uff0c\u6e38\u5203\u6709\u9918\u2026\u2026\u7136\u5f8c\u885d\u7206\u4e86\u3002', '\u5efa\u8b70\u624b\u81c2\u52a0\u5f37\uff0c\u4f60\u6253\u5b57\u6709\u9ede\u7121\u529b\u3002', '\u9019\u500b\u6897\u5f88\u6709\u89f8\uff0c\u3105\u7d1a\u5206\u7d66\u4f60\u3002', '\u7b11\u6b7b\uff0c\u6211\u88ab\u9019\u500b\u6897\u786c\u63a7\u4e00\u6574\u5929\u3002', '\u4f60\u662f i \u4eba\u9084\u662f e \u4eba\uff1f\u6211\u662f\u5728\u983b\u9053 e\u3001\u88ab\u55c6\u5c31 i \u7684\u90a3\u7a2e\u3002', '\u4fe1\u6211\u662f\u79e6\u59cb\u7687\uff0c\u6211\u771f\u7684\u6709\u4e00\u628a +15 \u7684\u6b66\u5668\uff08\u653e\u5728\u5922\u88e1\uff09\u3002', '\u725b\u99ac\u7684\u4eba\u751f\uff1a\u4e0a\u73ed\u3001\u4e0b\u73ed\u3001\u639b\u6a5f\u3001\u7761\u89ba\u3002', '\u7834\u9632\u4e86\uff0c\u4f60\u600e\u9ebc\u77e5\u9053\u6211\u4eca\u5929\u885d\u7206\uff1f', '\u6211\u5148\u8cea\u7591\uff0c\u518d\u7406\u89e3\uff0c\u6700\u5f8c\u6210\u70ba\u8ff7\u56e0\u672c\u8eab\u3002', '\u516d\u4e03\uff01\u6211\u4e5f\u4e0d\u77e5\u9053\u4ec0\u9ebc\u610f\u601d\uff0c\u4f46\u8aaa\u5c31\u5c0d\u4e86\u3002', '\u662f\u5728\u54c8\u56c9\uff1f\u9019\u500b\u6897\u6211\u5341\u5e74\u524d\u5c31\u7528\u904e\u4e86\u3002', '\u50bb\u773c\u8c93\u54aa\uff0c\u4f60\u9023\u9019\u500b\u90fd\u77e5\u9053\u3002'] },
    { id: 'money', kw: ['\u501f\u9322', '\u501f\u6211', '\u7d66\u6211\u9322', '\u8d0a\u52a9', '\u65bd\u6368', '\u4e5e\u8a0e', '\u7d66\u9ede', '\u597d\u7aae', '\u6c92\u9322', '\u5929\u5e63', '\u91d1\u5e63\u7d66\u6211', '\u53ef\u4ee5\u7d66\u6211', '\u9001\u6211'],
      lines: ['\u501f\u9322\uff1f\u6211\u9023\u7d05\u6c34\u90fd\u8cb7\u4e0d\u8d77\u4e86\u3002', '\u6211\u4e5f\u5f88\u7aae\uff0c\u6211\u5011\u53ef\u4ee5\u4e00\u8d77\u7aae\u3002', '\u501f\u4f60\u53ef\u4ee5\uff0c\u5229\u606f\u4e00\u5929\u4e00\u5f35\u795d\u798f\u5377\u3002', '\u4f60\u770b\u6211\u50cf\u6709\u9322\u7684\u6a23\u5b50\u55ce\uff1f\u6211\u7684\u5009\u5eab\u53ea\u6709\u56de\u61b6\u3002', '\u60f3\u8981\u9322\uff1f\u53bb\u6253\u602a\u554a\uff0c\u602a\u8eab\u4e0a\u5f88\u591a\u3002', '\u6211\u4e0a\u4e00\u6b21\u501f\u9322\u7d66\u5225\u4eba\uff0c\u4ed6\u5230\u73fe\u5728\u9084\u6c92\u4e0a\u7dda\u3002', '\u9322\u4e0d\u662f\u554f\u984c\uff0c\u554f\u984c\u662f\u6211\u6c92\u6709\u9322\u3002', '\u4f60\u8981\u9322\u6211\u8981\u547d\uff0c\u6211\u5011\u5404\u53d6\u6240\u9700\u3002', '\u6211\u7684\u9322\u90fd\u62ff\u53bb\u885d\u88dd\u4e86\uff0c\u73fe\u5728\u53ea\u5269\u788e\u7247\u3002', '\u5929\u5802\u7b2c\u4e00\u5b88\u5247\uff1a\u4e0d\u501f\u9322\uff0c\u7b2c\u4e8c\u5b88\u5247\uff1a\u4e0d\u501f\u9322\u7d66\u8aaa\u8981\u9084\u7684\u4eba\u3002', '\u6211\u53ef\u4ee5\u7d66\u4f60\u4e00\u500b\u5efa\u8b70\uff0c\u6bd4\u9322\u9084\u73cd\u8cb4\uff1a\u4e0d\u8981\u885d\u88dd\u3002', '\u4e5e\u8a0e\u8981\u6709\u8aa0\u610f\uff0c\u5148\u5728\u6751\u53e3\u8dea\u4e00\u5c0f\u6642\u3002'],
      friendly: ['\u597d\u5566\uff0c\u770b\u4f60\u9019\u9ebc\u53ef\u6190\uff0c\u4e0b\u6b21\u6253\u5230\u4e0d\u8981\u7684\u5206\u4f60\u3002', '\u9322\u6211\u6c92\u6709\uff0c\u4f46\u6211\u53ef\u4ee5\u5e36\u4f60\u53bb\u6253\u5bf6\u3002'],
      hostile: ['\u501f\u9322\u9084\u9019\u9ebc\u5147\uff1f\u4f60\u5148\u5b78\u6703\u600e\u9ebc\u6c42\u4eba\u3002', '\u4f60\u9019\u614b\u5ea6\uff0c\u501f\u4f60\u4e00\u584a\u9322\u90fd\u5acc\u591a\u3002'] },
    { id: 'love', kw: ['\u559c\u6b61\u4f60', '\u611b\u4f60', '\u4ea4\u5f80', '\u544a\u767d', '\u5ac1\u7d66', '\u5a36\u6211', '\u5973\u670b\u53cb', '\u7537\u670b\u53cb', '\u55ae\u8eab', '\u7d04\u6703', '\u7d50\u5a5a', '\u5728\u4e00\u8d77', '\u53ef\u611b', '\u5e25'],
      lines: ['\u6b38\uff1f\u4f60\u5728\u8ddf\u6211\u544a\u767d\u55ce\uff1f\u6211\u5148\u622a\u5716\u3002', '\u4ea4\u5f80\u7684\u8a71\uff0c\u8058\u91d1\u662f\u4e00\u5f35\u795d\u798f\u5377\u3002', '\u6211\u662f\u55ae\u8eab\uff0c\u4f46\u6211\u7684\u89d2\u8272\u5df2\u7d93\u8ddf\u6b66\u5668\u7d50\u5a5a\u4e86\u3002', '\u4f60\u559c\u6b61\u6211\uff1f\u6211\u9023\u81ea\u5df1\u90fd\u4e0d\u559c\u6b61\u6211\u81ea\u5df1\u3002', '\u5728\u4e00\u8d77\u53ef\u4ee5\uff0c\u4f46\u653b\u57ce\u7684\u6642\u5019\u4f60\u8981\u5e6b\u6211\u88dc\u8840\u3002', '\u6211\u5148\u8cea\u7591\u4f60\u7684\u52d5\u6a5f\uff0c\u518d\u7406\u89e3\u4f60\u7684\u5fc3\u610f\uff0c\u6700\u5f8c\u6210\u70ba\u4f60\u7684\u76df\u53cb\uff08\u53ea\u662f\u76df\u53cb\uff09\u3002', '\u7d50\u5a5a\uff1f\u6211\u5011\u5148\u5f9e\u7d44\u968a\u958b\u59cb\u597d\u55ce\uff1f', '\u4f60\u9019\u6a23\u8b1b\u6211\u6703\u5bb3\u7f9e\uff0c\u6211\u7684\u89d2\u8272\u81c9\u90fd\u7d05\u4e86\u3002', '\u7d04\u6703\u7684\u8a71\uff0c\u8aaa\u8a71\u4e4b\u5cf6\u6d77\u908a\u770b\u5915\u967d\u5982\u4f55\uff1f', '\u5c0a\u561f\u5047\u561f\uff1f\u4f60\u662f\u4e0d\u662f\u5c0d\u6bcf\u500b\u4eba\u90fd\u9019\u6a23\u8b1b\uff1f', '\u6211\u5011\u5148\u7576\u670b\u53cb\uff0c\u7b49\u4f60\u7684\u7b49\u7d1a\u8ffd\u4e0a\u6211\u518d\u8aaa\u3002', '\u4f60\u662f\u4e0d\u662f\u88ab\u8ab0\u76dc\u5e33\u865f\u4e86\uff1f'],
      hostile: ['\u5148\u628a\u5634\u6d17\u4e7e\u6de8\u518d\u4f86\u544a\u767d\u3002', '\u525b\u525b\u55c6\u6211\u73fe\u5728\u8aaa\u559c\u6b61\u6211\uff1f\u4f60\u9019\u662f\u60c5\u7dd2\u52d2\u7d22\u3002'] },
    { id: 'enhance', kw: ['\u885d\u88dd', '\u885d\u7206', '\u7206\u4e86', '\u795d\u798f\u5377', '\u795d\u5377', '\u767d\u5377', '\u885d+', '\u885d +', '\u7cbe\u7149', '\u5f37\u5316', '\u885d\u5230'],
      lines: ['\u885d\u88dd\u9019\u7a2e\u4e8b\uff0c\u885d\u4e86\u624d\u77e5\u9053\uff0c\u7206\u4e86\u624d\u5f8c\u6094\u3002', '\u6211\u4e0a\u6b21\u885d\u7206\uff0c\u5230\u73fe\u5728\u9084\u6c92\u8d70\u51fa\u4f86\u3002', '\u795d\u798f\u5377\u8981\u7559\u8457\uff0c\u7b49\u4f60\u5fc3\u60c5\u597d\u7684\u6642\u5019\u518d\u7528\u3002', '\u885d\u88dd\u53e3\u8a23\uff1a\u5403\u98fd\u3001\u6d17\u624b\u3001\u6df1\u547c\u5438\uff0c\u7136\u5f8c\u4e0d\u8981\u885d\u3002', '\u885d\u7206\u4e86\u6c92\u95dc\u4fc2\uff0c\u81f3\u5c11\u4f60\u52c7\u6562\u904e\u3002', '\u6211\u5efa\u8b70\u4f60\u5148\u62dc\u4e00\u4e0b\u518d\u885d\uff0c\u96d6\u7136\u62dc\u4e86\u4e5f\u6703\u7206\u3002', '\u4f86\u90fd\u4f86\u4e86\uff0c\u885d\u90fd\u885d\u4e86\uff0c\u7206\u90fd\u7206\u4e86\uff0c\u4e0b\u4e00\u628a\u5427\u3002', '\u4f60\u8981\u885d\uff1f\u6211\u5148\u5e6b\u4f60\u6e96\u5099\u885b\u751f\u7d19\u3002', '\u885d\u88dd\u9760\u4fe1\u4ef0\uff0c\u4fe1\u4ef0\u5d29\u6f70\u5c31\u662f\u885d\u7206\u3002', '+9 \u4ee5\u4e0a\u5c31\u662f\u8ced\u547d\uff0c\u4f60\u78ba\u5b9a\uff1f', '\u6211\u807d\u5230\u300c\u53ee\u300d\u7684\u8072\u97f3\u5c31\u6703\u767c\u6296\uff0c\u885d\u88dd\u5275\u50b7\u75c7\u5019\u7fa4\u3002', '\u606d\u559c\uff08\u4e0d\u77e5\u9053\u4f60\u6210\u529f\u9084\u662f\u5931\u6557\uff0c\u5148\u606d\u559c\u518d\u8aaa\uff09\u3002'] },
    { id: 'sad', kw: ['\u597d\u7d2f', '\u96e3\u904e', '\u5fc3\u60c5\u4e0d\u597d', '\u597d\u7169', '\u60f3\u54ed', '\u5931\u6200', '\u52a0\u73ed', '\u4e0a\u73ed\u597d\u7d2f', '\u58d3\u529b', '\u4e0d\u958b\u5fc3', '\u5d29\u6f70', '\u597d\u60f3\u6b7b', '\u6cae\u55aa', '\u7121\u804a', '\u88ab\u7f75', '\u8001\u95c6', '\u4e3b\u7ba1', '\u8003\u8a66', '\u8003\u721b', '\u88ab\u7576', '\u5206\u624b', '\u5435\u67b6\u4e86'],
      lines: ['\u8f9b\u82e6\u4e86\uff0c\u4f86\u639b\u6a5f\u653e\u7a7a\u4e00\u4e0b\u5427\u3002', '\u5fc3\u60c5\u4e0d\u597d\u5c31\u4f86\u6253\u602a\uff0c\u602a\u4e0d\u6703\u9802\u5634\u3002', '\u6211\u61c2\uff0c\u4e0a\u73ed\u771f\u7684\u597d\u7d2f\uff0c\u6211\u5011\u90fd\u662f\u725b\u99ac\u3002', '\u62b1\u62b1\uff0c\u81f3\u5c11\u4f60\u7684\u89d2\u8272\u9084\u5728\u52aa\u529b\u3002', '\u96e3\u904e\u7684\u6642\u5019\u5c31\u53bb\u8aaa\u8a71\u4e4b\u5cf6\u770b\u6d77\uff0c\u90a3\u88e1\u5f88\u5b89\u975c\u3002', '\u4eba\u751f\u8ddf\u885d\u88dd\u4e00\u6a23\uff0c\u6703\u6709\u5931\u6557\uff0c\u4f46\u7e3d\u6703\u6210\u529f\u4e00\u6b21\u3002', '\u4f60\u4e0d\u662f\u4e00\u500b\u4eba\uff0c\u6211\u5011\u90fd\u5728\u983b\u9053\u966a\u4f60\u5634\u3002', '\u52a0\u6cb9\uff0c\u4eca\u5929\u8f9b\u82e6\u4e86\uff0c\u660e\u5929\u6703\u66f4\u597d\uff08\u5927\u6982\uff09\u3002', '\u7d2f\u4e86\u5c31\u4f11\u606f\uff0c\u5929\u5802\u4e0d\u6703\u8dd1\u6389\u3002', '\u60f3\u54ed\u5c31\u54ed\u5427\uff0c\u54ed\u5b8c\u518d\u4e00\u8d77\u53bb\u6253\u738b\u3002', '\u4f86\uff0c\u6211\u8acb\u4f60\u559d\u4e00\u74f6\u7d05\u6c34\uff0c\u88dc\u8840\u4e5f\u88dc\u5fc3\u3002', '\u5225\u60f3\u592a\u591a\uff0c\u6709\u6642\u5019\u653e\u7a7a\u4e5f\u662f\u4e00\u7a2e\u639b\u6a5f\u3002'] },
    { id: 'weather', kw: ['\u597d\u71b1', '\u5929\u6c23', '\u597d\u51b7', '\u4e0b\u96e8', '\u98b1\u98a8', '\u51b7\u6c23', '\u5bd2\u6d41', '\u71b1\u6b7b', '\u51b7\u6b7b', '\u51fa\u592a\u967d'],
      lines: ['\u9019\u7a2e\u5929\u6c23\u6700\u9069\u5408\u8eb2\u5728\u5bb6\u639b\u6a5f\u3002', '\u5929\u6c23\u4e0d\u597d\u5c31\u5f85\u5728\u5b89\u5168\u5340\uff0c\u73fe\u5be6\u8ddf\u904a\u6232\u90fd\u4e00\u6a23\u3002', '\u5929\u6c23\u600e\u6a23\u90fd\u597d\uff0c\u738b\u6709\u51fa\u5c31\u597d\u3002'],
      hot: ['\u71b1\u5230\u6211\u7684\u89d2\u8272\u90fd\u60f3\u53bb\u51b0\u4e4b\u5973\u738b\u90a3\u908a\u907f\u6691\u3002', '\u51b7\u6c23\u958b\u8457\u3001\u7d05\u6c34\u51b0\u8457\uff0c\u9019\u5c31\u662f\u5929\u5802\u3002', '\u9019\u5929\u6c23\u51fa\u9580\u6703\u88ab\u592a\u967d\u79d2\u6bba\uff0c\u9084\u662f\u5728\u5bb6\u6253\u738b\u5427\u3002', '\u71b1\u5230\u96fb\u8166\u90fd\u5728\u558a\u6551\u547d\uff0c\u6211\u7684\u98a8\u6247\u6bd4\u6211\u9084\u52aa\u529b\u3002', '\u597d\u71b1\uff0c\u6211\u73fe\u5728\u559d\u7684\u662f\u51b0\u7d05\u6c34\u3002', '\u9019\u7a2e\u5929\u6c23\u9023\u53f2\u840a\u59c6\u90fd\u8981\u878d\u5316\u4e86\u3002', '\u71b1\u5230\u6211\u60f3\u628a\u76d4\u7532\u812b\u4e86\uff0c\u53ef\u662f\u812b\u4e86\u6703\u88ab\u602a\u6253\u6b7b\u3002', '\u6211\u5bb6\u51b7\u6c23\u58de\u4e86\uff0c\u73fe\u5728\u5728\u7db2\u5496\u5439\u514d\u8cbb\u7684\u3002', '\u71b1\u6210\u9019\u6a23\uff0c\u706b\u9f8d\u7a9f\u61c9\u8a72\u6bd4\u5916\u9762\u6dbc\u3002', '\u73cd\u5976\u53bb\u51b0\u6539\u6210\u591a\u51b0\uff0c\u4eca\u5929\u7279\u4f8b\u3002', '\u592a\u71b1\u4e86\uff0c\u6211\u7684\u89d2\u8272\u5728\u8aaa\u8a71\u4e4b\u5cf6\u6d77\u908a\u6ce1\u6c34\u3002'],
      cold: ['\u51b7\u5230\u6211\u6253\u5b57\u624b\u90fd\u5728\u6296\uff0c\u885d\u88dd\u66f4\u4e0d\u6562\u6309\u4e86\u3002', '\u9019\u7a2e\u5929\u6c23\u7aa9\u5728\u68c9\u88ab\u88e1\u639b\u6a5f\u6700\u5e78\u798f\u3002', '\u51b7\u5230\u6211\u60f3\u53bb\u706b\u9f8d\u7a9f\u53d6\u6696\u3002', '\u5929\u51b7\u7684\u6642\u5019\u6ce1\u9eb5\u7279\u5225\u9999\u3002', '\u51b7\u5230\u624b\u6307\u4e0d\u807d\u4f7f\u559a\uff0c\u6309\u56de\u5377\u90fd\u6309\u932f\u3002', '\u9019\u7a2e\u5929\u6c23\u6700\u9069\u5408\u908a\u5403\u8591\u6bcd\u9d28\u908a\u6253\u738b\u3002', '\u6211\u7a7f\u4e86\u4e09\u4ef6\u5916\u5957\u5728\u6253\u602a\uff0c\u6bd4\u89d2\u8272\u9084\u591a\u4ef6\u3002', '\u51b7\u5230\u9023\u51b0\u4e4b\u5973\u738b\u90fd\u60f3\u8981\u4e00\u4ef6\u5916\u5957\u3002', '\u5929\u51b7\u5c31\u662f\u8981\u7aa9\u8457\uff0c\u6253\u738b\u7684\u4e8b\u4ea4\u7d66\u50ad\u5175\u3002', '\u51b7\u6210\u9019\u6a23\uff0c\u7db2\u5496\u8001\u95c6\u7684\u71b1\u53ef\u53ef\u6703\u8ce3\u5230\u7f3a\u8ca8\u3002'],
      rain: ['\u4e0b\u96e8\u5929\u8ddf\u639b\u6a5f\u662f\u7d55\u914d\u3002', '\u98b1\u98a8\u5929\u4e0d\u7528\u51fa\u9580\uff0c\u525b\u597d\u885d\u7b49\u3002', '\u96e8\u8072\u914d\u6253\u602a\u7684\u8072\u97f3\uff0c\u5f88\u7642\u7652\u3002', '\u4e0b\u96e8\u4e86\uff0c\u8a18\u5f97\u6536\u8863\u670d\u518d\u56de\u4f86\u6253\u738b\u3002', '\u96e8\u4e0b\u9019\u9ebc\u5927\uff0c\u4eca\u5929\u7684\u7d04\u6230\u61c9\u8a72\u6703\u5ef6\u671f\u5427\u3002', '\u4e0b\u96e8\u5929\u7db2\u5496\u4eba\u7279\u5225\u591a\uff0c\u5927\u5bb6\u90fd\u8eb2\u9032\u4f86\u4e86\u3002', '\u98b1\u98a8\u5047\u5c31\u662f\u5929\u5802\u7684\u5047\u65e5\u6d3b\u52d5\u3002', '\u96e8\u5929\u6389\u5bf6\u7387\u6703\u4e0d\u6703\u6bd4\u8f03\u9ad8\uff1f\u6211\u5148\u53bb\u8a66\u8a66\u3002', '\u5916\u9762\u4e0b\u5927\u96e8\uff0c\u904a\u6232\u88e1\u4e5f\u5728\u4e0b\uff0c\u96d9\u91cd\u6182\u9b31\u3002', '\u96e8\u5929\u9069\u5408\u5728\u6751\u53e3\u64fa\u6524\uff0c\u5927\u5bb6\u90fd\u5728\u5bb6\u3002'],
      sub: function (t) { return /\u71b1|\u592a\u967d|\u51b7\u6c23/.test(t) ? 'hot' : (/\u51b7|\u5bd2/.test(t) ? 'cold' : (/\u96e8|\u98b1\u98a8/.test(t) ? 'rain' : '')); } },
    { id: 'who', kw: ['\u4f60\u662f\u8ab0', '\u4f60\u5e7e\u6b72', '\u771f\u4eba', '\u6a5f\u5668\u4eba', 'ai', '\u4f60\u662f\u4eba', 'npc', '\u96fb\u8166', '\u4f60\u5728\u54ea', '\u5e7e\u7b49', '\u4ec0\u9ebc\u8077\u696d'],
      lines: ['\u6211\u662f\u8ab0\uff1f\u6211\u662f\u4e00\u500b\u5728\u5929\u5802\u639b\u6a5f\u7684\u666e\u901a\u4eba\u3002', '\u6211\u5e7e\u6b72\uff1f\u5728\u5929\u5802\u7684\u5e74\u8cc7\u6bd4\u73fe\u5be6\u7684\u5e74\u7d00\u9084\u5927\u3002', '\u4f60\u554f\u6211\u662f\u4e0d\u662f\u771f\u4eba\uff1f\u6211\u4e5f\u5e38\u5e38\u61f7\u7591\u3002', '\u6211\u662f AI\uff1f\u90a3\u6211\u7684\u885d\u88dd\u904b\u6c23\u61c9\u8a72\u8981\u597d\u4e00\u9ede\u624d\u5c0d\u3002', '\u6211\u662f\u4f60\u5728\u983b\u9053\u770b\u5230\u7684\u90a3\u500b\u8def\u4eba\u3002', '\u6211\u662f\u4e00\u500b\u88ab\u885d\u88dd\u50b7\u900f\u5fc3\u7684\u73a9\u5bb6\u3002', '\u6211\u7684\u8077\u696d\u662f\u639b\u6a5f\uff0c\u526f\u696d\u662f\u5634\u7832\u3002', '\u6211\u662f\u8ab0\u4e0d\u91cd\u8981\uff0c\u91cd\u8981\u7684\u662f\u4f60\u525b\u525b\u5bc6\u6211\u3002', '\u771f\u4eba\u5566\uff0c\u53ea\u662f\u6211\u6253\u5b57\u5f88\u50cf\u6a5f\u5668\u4eba\u3002'] },
    { id: 'recruit', kw: ['\u52a0\u76df', '\u6536\u4eba', '\u62db\u4eba', '\u5165\u76df', '\u9000\u76df', '\u6211\u53ef\u4ee5\u52a0', '\u627e\u76df', '\u8840\u76df\u6536', '\u6536\u4e0d\u6536'],
      lines: ['\u6211\u5011\u76df\u6536\u4eba\uff0c\u689d\u4ef6\u662f\u6703\u5634\u7832\u3001\u6703\u8eba\u3001\u6703\u5e36\u7d05\u6c34\u3002', '\u60f3\u52a0\u76df\uff1f\u5148\u53bb\u983b\u9053\u558a\u4e09\u8072\u300c\u6211\u6700\u5f37\u300d\u3002', '\u6211\u5011\u76df\u5f88\u6eab\u6696\uff0c\u653b\u57ce\u8f38\u4e86\u5927\u5bb6\u4e00\u8d77\u54ed\u3002', '\u52a0\u76df\u53ef\u4ee5\uff0c\u4f46\u6211\u5011\u76df\u4e3b\u5f88\u4e2d\u4e8c\uff0c\u4f60\u8981\u5fcd\u3002', '\u627e\u76df\u7684\u8a71\uff0c\u8981\u5148\u78ba\u5b9a\u76df\u4e3b\u6bcf\u5929\u6709\u4e0a\u7dda\u3002', '\u6211\u5011\u76df\u7684\u798f\u5229\u662f\uff1a\u4e00\u8d77\u8eba\uff0c\u4e00\u8d77\u5634\uff0c\u4e00\u8d77\u5403\u5bb5\u591c\u3002', '\u5165\u76df\u8003\u8a66\u53ea\u6709\u4e00\u984c\uff1a\u4f60\u6703\u4e0d\u6703\u5e36\u7d05\u6c34\uff1f', '\u6211\u5011\u4e0d\u6536\u6703 KS \u7684\u4eba\uff0c\u4f60\u6703\u55ce\uff1f'] },
    { id: 'food', kw: ['\u5403\u4ec0\u9ebc', '\u597d\u9913', '\u9913\u4e86', '\u5bb5\u591c', '\u96de\u6392', '\u6ce1\u9eb5', '\u73cd\u5976', '\u665a\u9910', '\u5348\u9910', '\u65e9\u9910', '\u5403\u98ef'],
      lines: ['\u6211\u5728\u5403\u6ce1\u9eb5\uff0c\u52a0\u86cb\u7684\u90a3\u7a2e\uff0c\u5962\u4f88\u3002', '\u5bb5\u591c\u7576\u7136\u662f\u96de\u6392\uff0c\u4e0d\u5207\u4e0d\u8fa3\u3002', '\u73cd\u5976\u534a\u7cd6\u5c11\u51b0\uff0c\u9019\u662f\u5929\u5802\u4eba\u7684\u6a19\u914d\u3002', '\u6211\u5403\u7684\u662f\u7db2\u5496\u725b\u8089\u9eb5\uff0c\u53ea\u6709\u4e00\u7247\u8089\u7684\u90a3\u7a2e\u3002', '\u9913\u4e86\u5c31\u5403\uff0c\u639b\u6a5f\u4e0d\u6703\u8dd1\u3002', '\u6211\u665a\u9910\u5403\u7684\u662f\u7d05\u6c34\uff0c\u88dc\u8840\u517c\u88dc\u9910\u3002', '\u4f60\u5728\u5403\u4ec0\u9ebc\uff1f\u8aaa\u51fa\u4f86\u8b93\u6211\u4e5f\u9913\u4e00\u4e0b\u3002', '\u6ce1\u9eb5\u914d\u5929\u5802\uff0c\u4eba\u751f\u7684\u6700\u9ad8\u4eab\u53d7\u3002', '\u5403\u98ef\u7687\u5e1d\u5927\uff0c\u6253\u738b\u7b49\u7b49\u518d\u8aaa\u3002'] },
    { id: 'old', kw: ['\u4ee5\u524d', '\u61f7\u5ff5', '\u8001\u73a9\u5bb6', '\u6953\u4e4b\u8c37', 'ro', '\u5929\u5802\u4e00', '\u5c0f\u6642\u5019', '\u7db2\u5496', '\u7576\u5e74', '\u56de\u61b6', '\u6ce8\u97f3\u6587'],
      lines: ['\u4ee5\u524d\u5728\u7db2\u5496\u5305\u591c\u6253\u653b\u57ce\uff0c\u73fe\u5728\u60f3\u8d77\u4f86\u9084\u662f\u5f88\u71b1\u8840\u3002', '\u61f7\u5ff5\u4ee5\u524d\u558a\u300c+1\u300d\u7684\u65e5\u5b50\u3002', '\u6953\u4e4b\u8c37\uff1f\u6211\u5728\u81ea\u7531\u5e02\u5834\u64fa\u6524\u64fa\u5230\u7761\u8457\u904e\u3002', '\u4ee5\u524d\u73a9 RO \u7cbe\u7149\uff0c\u53ee\u4e00\u8072\u6b66\u5668\u5c31\u6c92\u4e86\uff0c\u8ddf\u5929\u5802\u4e00\u6a23\u3002', '\u4ee5\u524d\u7684\u5bc6\u8a9e\u90fd\u662f\u6ce8\u97f3\u6587\uff1a\u300c\u310b\u5728\u3107\uff1f\u300d', '\u7576\u5e74\u7684\u76df\u4e3b\u73fe\u5728\u90fd\u7576\u7238\u7238\u4e86\u3002', '\u4ee5\u524d\u6c92\u6709\u653b\u7565\uff0c\u554f\u8def\u9084\u6703\u88ab\u9a19\u53bb\u9f8d\u4e4b\u8c37\u3002', '\u90a3\u6642\u5019\u4e00\u8d77\u6253\u904e\u738b\u7684\uff0c\u5c31\u662f\u5144\u5f1f\u3002', '\u4ee5\u524d\u9ede\u5361\u8981\u53bb\u4fbf\u5229\u5546\u5e97\u8cb7\uff0c\u5e97\u54e1\u90fd\u7528\u540c\u60c5\u7684\u773c\u5149\u770b\u6211\u3002', '\u8001\u73a9\u5bb6\u7684\u7279\u8272\uff1a\u8aaa\u4ee5\u524d\u6bd4\u8f03\u597d\uff0c\u4f46\u9084\u5728\u73a9\u3002'] },
    { id: 'praise', kw: ['\u597d\u5f37', '\u53b2\u5bb3', '\u5927\u5927', '\u5927\u795e', '\u795e\u4eba', '\u4f69\u670d', '\u597d\u68d2', '666', '\u592a\u5f37'],
      lines: ['\u54ea\u6709\uff0c\u6211\u53ea\u662f\u6bd4\u8f03\u6703\u8eba\u3002', '\u8b1d\u5566\uff0c\u4e0d\u904e\u6211\u525b\u525b\u624d\u885d\u7206\u4e00\u628a\u3002', '\u5927\u5927\u4e0d\u6562\u7576\uff0c\u53eb\u6211\u5c0f\u5c0f\u5c31\u597d\u3002', '\u4f60\u9019\u6a23\u8a87\u6211\uff0c\u6211\u6703\u9a55\u50b2\u7684\u3002', '\u5f37\u7684\u4e0d\u662f\u6211\uff0c\u662f\u6211\u7684\u7d05\u6c34\u3002', '\u4f69\u670d\u4ec0\u9ebc\uff0c\u6211\u53ea\u662f\u639b\u6a5f\u639b\u5f97\u6bd4\u8f03\u4e45\u3002', '\u8b1d\u8b1d\u8a87\u734e\uff0c\u8acb\u5728\u983b\u9053\u591a\u8aaa\u5e7e\u6b21\u3002', '\u563f\u563f\uff0c\u88ab\u4f60\u767c\u73fe\u4e86\u3002'] },
    
    { id: 'thanks', kw: ['\u8b1d\u8b1d', '\u611f\u8b1d', '\u591a\u8b1d', '3q', '\u611f\u6069', '\u8b1d\u5566', '\u8b1d\u4e86', 'thx', 'thanks'],
      lines: ['\u4e0d\u5ba2\u6c23\uff0c\u4e0b\u6b21\u63db\u4f60\u8acb\u6211\u559d\u7d05\u6c34\u3002', '\u5c0f\u4e8b\u5566\uff0c\u5929\u5802\u4eba\u4e92\u76f8\u5e6b\u5fd9\u3002', '\u8b1d\u4ec0\u9ebc\uff0c\u6211\u4e5f\u6c92\u505a\u4ec0\u9ebc\u3002', '\u4e0d\u7528\u8b1d\uff0c\u8a18\u5f97\u5728\u983b\u9053\u5e6b\u6211\u8aaa\u597d\u8a71\u3002', '\u597d\u8aaa\u597d\u8aaa\uff0c\u4ee5\u5f8c {map} \u898b\u3002', '\u61c9\u8a72\u7684\uff0c\u6211\u4ee5\u524d\u4e5f\u662f\u88ab\u5927\u5927\u5e36\u4e0a\u4f86\u7684\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u6703\u4e0d\u597d\u610f\u601d\u3002', '\u6536\u5230\u4f60\u7684\u611f\u8b1d\uff0c\u597d\u611f\u5ea6 +1\u3002', '\u8b1d\u6211\u4e0d\u5982\u9001\u6211\u4e00\u5f35\u795d\u798f\u5377\uff08\u958b\u73a9\u7b11\u7684\uff09\u3002', '\u54c8\uff0c\u4e0b\u6b21\u63db\u6211\u9700\u8981\u5e6b\u5fd9\u4f60\u8981\u4f86\u5594\u3002', '\u4e0d\u6703\u5566\uff0c\u8209\u624b\u4e4b\u52de\u3002', '\u611f\u8b1d\u6536\u4e0b\u4e86\uff0c\u6211\u8981\u62ff\u53bb\u885d\u88dd\u3002'] },
    { id: 'sorry', kw: ['\u5c0d\u4e0d\u8d77', '\u62b1\u6b49', '\u4e0d\u597d\u610f\u601d', 'sorry', '\u6211\u932f\u4e86', '\u539f\u8ad2\u6211', '\u5931\u79ae'],
      lines: ['\u6c92\u4e8b\u5566\uff0c\u8ab0\u6c92\u624b\u6ed1\u904e\u3002', '\u597d\u5566\u539f\u8ad2\u4f60\uff0c\u4e0b\u6b21\u5225\u518d KS \u6211\u5c31\u597d\u3002', '\u6c92\u95dc\u4fc2\uff0c\u6211\u5fc3\u80f8\u8ddf {map} \u4e00\u6a23\u5bec\u3002', '\u9053\u6b49\u6536\u5230\uff0c\u9019\u4ef6\u4e8b\u5c31\u8b93\u5b83\u904e\u53bb\u5427\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u53cd\u800c\u4e0d\u597d\u610f\u601d\u4e86\u3002', '\u5c0f\u4e8b\uff0c\u6211\u65e9\u5c31\u5fd8\u4e86\u3002', '\u539f\u8ad2\u4f60\u53ef\u4ee5\uff0c\u8acb\u6211\u4e00\u74f6\u7d05\u6c34\u3002', '\u4e0d\u7528\u9053\u6b49\u5566\uff0c\u6211\u4e5f\u5e38\u5e38\u9019\u6a23\u3002', '\u597d\uff0c\u6211\u5011\u91cd\u65b0\u958b\u59cb\uff0c\u5b89\u5b89\u3002', '\u6c92\u4e8b\uff0c\u5929\u5802\u4eba\u4e0d\u8a18\u4ec7\uff08\u5927\u90e8\u5206\u6642\u5019\uff09\u3002', '\u4f60\u7684\u8aa0\u610f\u6211\u611f\u53d7\u5230\u4e86\u3002', '\u5225\u653e\u5fc3\u4e0a\uff0c\u6211\u525b\u525b\u4e5f\u662f\u8b1b\u592a\u5feb\u3002'],
      hostile: ['\u73fe\u5728\u624d\u8aaa\u5c0d\u4e0d\u8d77\uff1f', '\u9053\u6b49\u6709\u7528\u7684\u8a71\u8981\u5b88\u885b\u5e79\u561b\u3002', '\u8aaa\u5c0d\u4e0d\u8d77\u5c31\u6c92\u4e8b\u4e86\uff1f\u6211\u8003\u616e\u4e00\u4e0b\u3002'] },
    { id: 'sleep', kw: ['\u597d\u774f', '\u60f3\u7761', '\u7761\u4e0d\u8457', '\u5931\u7720', '\u71ac\u591c', '\u597d\u60f3\u7761', '\u774f\u4e86', '\u7206\u809d', '\u901a\u5bb5', '\u6c92\u7761'],
      lines: ['\u774f\u4e86\u5c31\u53bb\u7761\uff0c{map} \u7684\u602a\u660e\u5929\u9084\u5728\u3002', '\u6211\u4e5f\u7761\u4e0d\u8457\uff0c\u6240\u4ee5\u5728\u9019\u88e1\u639b\u6a5f\u3002', '\u71ac\u591c\u639b\u6a5f\u662f\u5929\u5802\u4eba\u7684\u5bbf\u547d\u3002', '\u4f60\u5e7e\u9ede\u8981\u8d77\u5e8a\uff1f\u9084\u6562\u5728\u9019\u88e1\u804a\u3002', '\u7761\u4e0d\u8457\u5c31\u6578 {mob}\uff0c\u6578\u5230\u4e00\u767e\u5c31\u7761\u8457\u4e86\u3002', '\u6211\u6628\u5929\u4e5f\u901a\u5bb5\uff0c\u73fe\u5728\u773c\u775b\u90fd\u662f\u7d05\u6c34\u7684\u984f\u8272\u3002', '\u53bb\u7761\u5566\uff0c\u89d2\u8272\u6211\u5e6b\u4f60\u770b\u8457\uff08\u770b\u8457\u5b83\u88ab\u6253\uff09\u3002', '\u5931\u7720\u7684\u8a71\u6211\u63a8\u85a6\u6253 {boss}\uff0c\u6253\u5b8c\u5c31\u7d2f\u4e86\u3002', '\u9ed1\u773c\u5708\u662f\u5929\u5802\u4eba\u7684\u52f3\u7ae0\u3002', '\u60f3\u7761\u5c31\u7761\uff0c\u4e0d\u8981\u786c\u6490\uff0c\u809d\u5f88\u8cb4\u7684\u3002', '\u6211\u90fd\u662f\u639b\u8457\u7761\u8457\uff0c\u9192\u4f86\u5df2\u7d93\u5728\u6751\u838a\u4e86\u3002', '\u665a\u5b89\u7684\u8a71\u6211\u5148\u5e6b\u4f60\u8aaa\u4e86\uff1a\u665a\u5b89\u3002'] },
    { id: 'study', kw: ['\u4f5c\u696d', '\u8b80\u66f8', '\u5b78\u6821', '\u5831\u544a', '\u671f\u672b', '\u671f\u4e2d', '\u4e0a\u8ab2', '\u8001\u5e2b', '\u88dc\u7fd2', '\u5beb\u529f\u8ab2', '\u5927\u5b78', '\u9ad8\u4e2d'],
      lines: ['\u8b80\u66f8\u52a0\u6cb9\uff0c\u7b49\u4f60\u5beb\u5b8c\u518d\u4e00\u8d77\u6253\u738b\u3002', '\u4f5c\u696d\u5beb\u5b8c\u4e86\u55ce\uff1f\u6c92\u5beb\u5b8c\u5c31\u5225\u5728\u9019\u88e1\u804a\u3002', '\u6211\u4ee5\u524d\u4e5f\u662f\u908a\u4e0a\u8ab2\u908a\u60f3\u8457 {map}\u3002', '\u5831\u544a\u8ddf {boss} \u4e00\u6a23\uff0c\u62d6\u8d8a\u4e45\u8d8a\u96e3\u6253\u3002', '\u671f\u672b\u52a0\u6cb9\uff01\u8003\u5b8c\u4f86 {town} \u6176\u795d\u3002', '\u8001\u5e2b\u8aaa\u7684\u8a71\u8ddf NPC \u4e00\u6a23\uff0c\u8981\u807d\u5b8c\u624d\u6709\u4efb\u52d9\u3002', '\u5148\u8b80\u66f8\uff0c{mob} \u4e0d\u6703\u8dd1\u6389\u7684\u3002', '\u5b78\u751f\u5c31\u662f\u597d\uff0c\u81f3\u5c11\u9084\u6709\u6691\u5047\u53ef\u4ee5\u5305\u591c\u3002', '\u4f60\u8b80\u66f8\u6211\u639b\u6a5f\uff0c\u6211\u5011\u90fd\u5728\u52aa\u529b\u3002', '\u4e0a\u8ab2\u5077\u73a9\u6703\u88ab\u6c92\u6536\u624b\u6a5f\u5594\uff0c\u5c0f\u5fc3\u9ede\u3002', '\u6211\u89ba\u5f97\u8b80\u66f8\u6bd4\u885d\u88dd\u7a69\u5b9a\uff0c\u81f3\u5c11\u4e0d\u6703\u7206\u3002', '\u52a0\u6cb9\uff0c\u5b78\u6b77\u4e5f\u662f\u4e00\u7a2e\u88dd\u5099\uff0c\u800c\u4e14\u4e0d\u6703\u7206\u3002'] },
    { id: 'pet', kw: ['\u8c93', '\u72d7', '\u5bf5\u7269', '\u6bdb\u5b69', '\u55b5', '\u6c6a', '\u990a\u4e86', '\u5009\u9f20', '\u5154\u5b50', '\u6211\u5bb6\u7684\u8c93', '\u6211\u5bb6\u7684\u72d7', '\u6211\u5bb6\u8c93', '\u6211\u5bb6\u72d7', '\u990a\u8c93', '\u990a\u72d7', '\u8c93\u54aa', '\u72d7\u72d7'],
      sub: function (t) { return /\u72d7|\u6c6a/.test(t) ? 'dog' : /\u8c93|\u55b5/.test(t) ? 'cat' : ''; },
      cat: ['\u6211\u5bb6\u8c93\u525b\u525b\u8e29\u5230\u9375\u76e4\uff0c\u5dee\u9ede\u628a\u6211\u7684 {wpn} \u4e1f\u6389\u3002', '\u6211\u5bb6\u8c93\u90fd\u7761\u5728\u87a2\u5e55\u524d\u9762\uff0c\u64cb\u4f4f {boss} \u7684\u8840\u689d\u3002', '\u8c93\u5728\u9375\u76e4\u4e0a\u8d70\u904e\u53bb\uff0c\u6211\u7684\u983b\u9053\u5c31\u591a\u4e86\u4e00\u4e32\u4e82\u78bc\u3002', '\u8c93\u4e3b\u5b50\u4eca\u5929\u5fc3\u60c5\u597d\u55ce\uff1f\u6211\u5bb6\u7684\u6bcf\u5929\u90fd\u5728\u5acc\u68c4\u6211\u3002', '\u8c93\u54aa\u6700\u61c2\u639b\u6a5f\uff0c\u4e00\u5929\u7761\u4e8c\u5341\u5c0f\u6642\u3002', '\u62cd\u7167\u7d66\u6211\u770b\uff01\u6211\u597d\u60f3\u770b\u8c93\u3002', '\u6211\u5bb6\u8c93\u6703\u76ef\u8457\u87a2\u5e55\u88e1\u7684 {mob} \u770b\uff0c\u597d\u50cf\u60f3\u5e6b\u6211\u6253\u3002', '\u8c93\u6d3e\u63e1\u624b\uff0c\u6211\u5011\u662f\u540c\u4e00\u570b\u7684\u3002', '\u8c93\u6bd4\u968a\u53cb\u53ef\u9760\uff0c\u81f3\u5c11\u4e0d\u6703 KS\u3002', '\u6478\u6478\u4f60\u5bb6\u8c93\uff0c\u5e6b\u6211\u8ddf\u7260\u8aaa\u55e8\u3002'],
      dog: ['\u6211\u5bb6\u72d7\u807d\u5230\u5347\u7d1a\u97f3\u6548\u6703\u53eb\uff0c\u597d\u50cf\u5728\u5e6b\u6211\u6176\u795d\u3002', '\u72d7\u72d7\u5435\u662f\u56e0\u70ba\u60f3\u51fa\u9580\uff0c\u4f60\u53bb\u905b\u4e00\u4e0b\uff0c\u89d2\u8272\u6211\u5e6b\u4f60\u9867\u3002', '\u6211\u5bb6\u7684\u72d7\u6bcf\u5929\u90fd\u5728\u6211\u6253\u738b\u7684\u6642\u5019\u8981\u51fa\u9580\u3002', '\u72d7\u6bd4\u968a\u53cb\u53ef\u9760\uff0c\u53eb\u7260\u4f86\u7260\u5c31\u4f86\u3002', '\u72d7\u72d7\u6703\u5435\u5c31\u662f\u60f3\u4f60\u966a\u7260\uff0c\u639b\u6a5f\u4e00\u4e0b\u53bb\u966a\u7260\u5427\u3002', '\u62cd\u7167\u7d66\u6211\u770b\uff01\u6211\u597d\u60f3\u770b\u72d7\u72d7\u3002', '\u72d7\u6d3e\u63e1\u624b\uff01\u6211\u5bb6\u90a3\u96bb\u6703\u5e6b\u6211\u53fc\u56de\u5377\uff08\u5047\u7684\uff09\u3002', '\u6211\u5bb6\u72d7\u770b\u5230 {mob} \u51fa\u73fe\u5728\u87a2\u5e55\u4e0a\u6703\u4e00\u76f4\u53eb\u3002', '\u6478\u6478\u4f60\u5bb6\u72d7\uff0c\u5e6b\u6211\u8ddf\u7260\u8aaa\u55e8\u3002', '\u72d7\u72d7\u5435\u7684\u6642\u5019\u6211\u90fd\u7d66\u7260\u4e00\u584a\u96f6\u98df\uff0c\u8ddf\u88dc\u7d05\u6c34\u4e00\u6a23\u3002'],
      lines: ['\u6211\u5bb6\u8c93\u525b\u525b\u8e29\u5230\u9375\u76e4\uff0c\u5dee\u9ede\u628a\u6211\u7684 {wpn} \u4e1f\u6389\u3002', '\u4f60\u4e5f\u6709\u990a\u55ce\uff1f\u6211\u5bb6\u7684\u72d7\u6bcf\u5929\u90fd\u5728\u6211\u6253\u738b\u7684\u6642\u5019\u8981\u51fa\u9580\u3002', '\u8c93\u6d3e\u9084\u662f\u72d7\u6d3e\uff1f\u6211\u662f {mob} \u6d3e\uff08\u958b\u73a9\u7b11\u7684\uff09\u3002', '\u6bdb\u5b69\u6bd4\u968a\u53cb\u53ef\u9760\uff0c\u81f3\u5c11\u4e0d\u6703 KS\u3002', '\u6211\u5bb6\u8c93\u90fd\u7761\u5728\u87a2\u5e55\u524d\u9762\uff0c\u64cb\u4f4f {boss} \u7684\u8840\u689d\u3002', '\u990a\u5bf5\u7269\u8ddf\u7df4\u89d2\u8272\u4e00\u6a23\uff0c\u8981\u6bcf\u5929\u7167\u9867\u3002', '\u62cd\u7167\u7d66\u6211\u770b\uff01\u6211\u597d\u60f3\u770b\u3002', '\u6211\u7684\u5bf5\u7269\u662f\u904a\u6232\u88e1\u7684\u90a3\u96bb\uff0c\u7260\u5f88\u4e56\uff0c\u53ea\u662f\u4e00\u76f4\u88ab\u6253\u6b7b\u3002', '\u6709\u6bdb\u5b69\u966a\u8457\u639b\u6a5f\uff0c\u4eba\u751f\u5c31\u5713\u6eff\u4e86\u3002', '\u6211\u5bb6\u72d7\u807d\u5230\u5347\u7d1a\u97f3\u6548\u6703\u53eb\uff0c\u597d\u50cf\u5728\u5e6b\u6211\u6176\u795d\u3002', '\u8c93\u5728\u9375\u76e4\u4e0a\u8d70\u904e\u53bb\uff0c\u6211\u7684\u983b\u9053\u5c31\u591a\u4e86\u4e00\u4e32\u4e82\u78bc\u3002', '\u6478\u6478\u4f60\u5bb6\u6bdb\u5b69\uff0c\u5e6b\u6211\u8ddf\u7260\u8aaa\u55e8\u3002'] },
    { id: 'music', kw: ['\u97f3\u6a02', '\u807d\u6b4c', '\u4ec0\u9ebc\u6b4c', '\u807d\u4ec0\u9ebc', '\u597d\u807d', '\u6b4c\u624b', '\u6f14\u5531\u6703', '\u5531\u6b4c', '\u6b4c\u55ae', '\u9019\u9996\u6b4c', 'bgm', '\u914d\u6a02', 'kpop', '\u5468\u6770\u502b', '\u4e94\u6708\u5929', 'ktv'],
      lines: ['\u6211\u639b\u6a5f\u90fd\u807d\u5929\u5802\u7684\u80cc\u666f\u97f3\u6a02\uff0c\u807d\u5230\u7761\u8457\u3002', '\u63a8\u85a6\u4f60\u4e00\u9996\uff1a{town} \u7684\u6751\u838a\u97f3\u6a02\uff0c\u807d\u4e86\u6703\u60f3\u5bb6\u3002', '\u6211\u5728 KTV \u90fd\u9ede\u8001\u6b4c\uff0c\u8ddf\u8001\u73a9\u5bb6\u4e00\u6a23\u5ff5\u820a\u3002', '\u807d\u6b4c\u6253\u602a\u6548\u7387\u6703\u8b8a\u9ad8\uff0c\u9019\u662f\u79d1\u5b78\u3002', '\u6700\u8fd1\u5728\u807d\u4ec0\u9ebc\uff1f\u6211\u60f3\u63db\u63db\u6b4c\u55ae\u3002', '\u6211\u5531\u6b4c\u5f88\u96e3\u807d\uff0c\u8ddf\u6211\u885d\u88dd\u7684\u904b\u6c23\u4e00\u6a23\u3002', '\u6253 {boss} \u7684\u6642\u5019\u8981\u653e\u71c3\u4e00\u9ede\u7684\u6b4c\u3002', '\u4f60\u559c\u6b61\u807d\u4ec0\u9ebc\uff1f\u6211\u4ec0\u9ebc\u90fd\u807d\uff0c\u9664\u4e86\u88ab {mob} \u6253\u7684\u6158\u53eb\u8072\u3002', '\u983b\u9053\u88e1\u5e38\u5e38\u6709\u4eba\u5728\u5531\u6b4c\uff0c\u4f60\u6709\u807d\u904e\u55ce\uff1f', '\u97f3\u6a02\u958b\u5927\u8072\uff0c{map} \u7684\u602a\u90fd\u6703\u88ab\u5687\u8dd1\uff08\u624d\u602a\uff09\u3002', '\u6211\u89ba\u5f97\u5929\u5802\u7684\u97f3\u6a02\u662f\u7ae5\u5e74\u7684\u5473\u9053\u3002', '\u4e0b\u6b21\u4e00\u8d77\u53bb KTV\uff0c\u5531\u300c{boss} \u4f60\u4f55\u6642\u624d\u6389\u5bf6\u300d\u3002'] },
    { id: 'sick', kw: ['\u611f\u5192', '\u751f\u75c5', '\u982d\u75db', '\u767c\u71d2', '\u4e0d\u8212\u670d', '\u54b3\u55fd', '\u809a\u5b50\u75db', '\u770b\u91ab\u751f', '\u6d41\u9f3b\u6c34', '\u5589\u56a8\u75db'],
      lines: ['\u751f\u75c5\u5c31\u5225\u639b\u4e86\uff0c\u5feb\u53bb\u4f11\u606f\u3002', '\u591a\u559d\u6c34\uff0c\u4e0d\u662f\u7d05\u6c34\uff0c\u662f\u771f\u7684\u6c34\u3002', '\u4fdd\u91cd\u8eab\u9ad4\uff0c\u89d2\u8272\u518d\u5f37\u8eab\u9ad4\u4e0d\u884c\u4e5f\u6c92\u7528\u3002', '\u4f60\u8981\u4e0d\u8981\u5148\u53bb\u770b\u91ab\u751f\uff1f{map} \u6211\u5e6b\u4f60\u9867\u3002', '\u611f\u5192\u4e86\u9084\u4e0a\u7dda\uff0c\u4f60\u662f\u771f\u611b\u3002', '\u5feb\u53bb\u7761\uff0c\u7b49\u4f60\u597d\u4e86\u518d\u4e00\u8d77\u6253 {boss}\u3002', '\u6211\u4e5f\u5e38\u5e38\u982d\u75db\uff0c\u90fd\u662f\u88ab\u76df\u4e3b\u5435\u7684\u3002', '\u8a18\u5f97\u5403\u85e5\uff0c\u4e0d\u8981\u53ea\u559d\u7d05\u6c34\u3002', '\u65e9\u65e5\u5eb7\u5fa9\uff0c\u56de\u4f86\u6211\u8acb\u4f60\u5403 {food}\u3002', '\u8eab\u9ad4\u4e0d\u8212\u670d\u7684\u8a71\uff0c\u4eca\u5929\u5c31\u639b\u6a5f\u5c31\u597d\uff0c\u4e0d\u8981\u6253\u738b\u3002', '\u7167\u9867\u597d\u81ea\u5df1\uff0c\u4f3a\u670d\u5668\u4e0d\u6703\u8dd1\u6389\u7684\u3002', '\u5e6b\u4f60\u5728\u983b\u9053\u96c6\u6c23\uff0c\u795d\u4f60\u65e9\u9ede\u597d\u8d77\u4f86\u3002'] },
    { id: 'holiday', kw: ['\u751f\u65e5', '\u904e\u5e74', '\u8056\u8a95', '\u8de8\u5e74', '\u653e\u5047', '\u9031\u672b', '\u9023\u5047', '\u60c5\u4eba\u7bc0', '\u4e2d\u79cb', '\u7d05\u5305', '\u65b0\u5e74'],
      sub: function (t) { return /\u751f\u65e5/.test(t) ? 'bday' : /\u904e\u5e74|\u7d05\u5305|\u65b0\u5e74|\u6625\u7bc0/.test(t) ? 'ny' : /\u8056\u8a95|\u8de8\u5e74/.test(t) ? 'xmas' : /\u60c5\u4eba\u7bc0/.test(t) ? 'val' : /\u4e2d\u79cb|\u70e4\u8089/.test(t) ? 'moon' : ''; },
      bday: ['\u751f\u65e5\u5feb\u6a02\uff01\u8981\u4e0d\u8981\u6211\u5728\u983b\u9053\u5e6b\u4f60\u5531\u6b4c\uff1f', '\u58fd\u661f\uff01\u4eca\u5929\u7684 {boss} \u8b93\u4f60\u5148\u6253\u3002', '\u751f\u65e5\u5feb\u6a02\uff0c\u9858\u4f60\u885d\u88dd\u90fd\u6210\u529f\u3002', '\u751f\u65e5\u5feb\u6a02\uff01\u6211\u9001\u4f60\u4e00\u74f6\u7d05\u6c34\u7576\u79ae\u7269\u3002', '\u58fd\u661f\u6700\u5927\uff0c\u4eca\u5929\u7d44\u968a\u4f60\u7576\u968a\u9577\u3002', '\u751f\u65e5\u8981\u5403\u86cb\u7cd5\uff0c\u4e0d\u662f\u5403 {mob} \u7684\u7d93\u9a57\u3002', '\u751f\u65e5\u5feb\u6a02\uff01\u4eca\u5929\u8a31\u7684\u9858\u662f\u6389 {wpn} \u55ce\uff1f', '\u795d\u4f60\u751f\u65e5\u5feb\u6a02\uff0c\u7b49\u7d1a\u8ddf\u5e74\u7d00\u4e00\u8d77\u6f32\u3002', '\u751f\u65e5\u9084\u4e0a\u7dda\uff0c\u4f60\u662f\u771f\u7684\u611b\u9019\u88e1\u3002', '\u6211\u5728 {town} \u5e6b\u4f60\u653e\u7159\u706b\uff08\u60f3\u50cf\u7684\uff09\u3002'],
      ny: ['\u65b0\u5e74\u5feb\u6a02\uff01\u7d05\u5305\u90fd\u62ff\u53bb\u8cb7\u795d\u798f\u5377\u4e86\u55ce\uff1f', '\u904e\u5e74\u5c31\u662f\u8981\u5305\u591c\u6253\u738b\uff0c\u89aa\u621a\u554f\u6210\u7e3e\u5c31\u8aaa\u5728\u5347\u7d1a\u3002', '\u65b0\u5e74\u65b0\u5e0c\u671b\uff1a\u885d\u88dd\u4e0d\u7206\u3002', '\u904e\u5e74\u56de\u5bb6\u6709\u88ab\u554f\u4ec0\u9ebc\u6642\u5019\u7d50\u5a5a\u55ce\uff1f\u6211\u90fd\u8aaa\u7b49\u6211\u885d\u4e0a +10\u3002', '\u606d\u559c\u767c\u8ca1\uff0c\u7d05\u6c34\u62ff\u4f86\u3002', '\u904e\u5e74\u7684\u983b\u9053\u597d\u71b1\u9b27\uff0c\u5927\u5bb6\u90fd\u653e\u5047\u4e86\u3002', '\u65b0\u7684\u4e00\u5e74\uff0c{boss} \u4e5f\u8981\u5c0d\u6211\u597d\u4e00\u9ede\u3002', '\u7d05\u5305\u6211\u90fd\u5b58\u8d77\u4f86\uff0c\u7b49\u8457\u885d {wpn}\u3002'],
      xmas: ['\u8056\u8a95\u5feb\u6a02\uff01\u4eca\u5929 {boss} \u6703\u4e0d\u6703\u6234\u8056\u8a95\u5e3d\uff1f', '\u8de8\u5e74\u8981\u5728 {town} \u4e00\u8d77\u5012\u6578\u55ce\uff1f', '\u8056\u8a95\u7bc0\u6211\u5728 {map} \u8ddf {mob} \u4ea4\u63db\u79ae\u7269\u3002', '\u8de8\u5e74\u591c\u9084\u5728\u7dda\u4e0a\u7684\uff0c\u90fd\u662f\u771f\u611b\u3002', '\u8056\u8a95\u8001\u4eba\u4eca\u5e74\u6703\u9001\u6211\u795d\u798f\u5377\u55ce\uff1f', '\u5012\u6578\u7684\u6642\u5019\u6211\u8981\u5728 {town} \u653e\u7159\u706b\uff08\u60f3\u50cf\u7684\uff09\u3002', '\u65b0\u5e74\u7b2c\u4e00\u96bb\u602a\u8981\u6253\u8ab0\uff1f\u6211\u9078 {mob}\u3002', '\u8056\u8a95\u5feb\u6a02\uff0c\u8a18\u5f97\u5403\u9ede\u597d\u7684\u3002'],
      val: ['\u60c5\u4eba\u7bc0\uff1f\u6211\u7684\u60c5\u4eba\u662f\u6211\u7684 {wpn}\u3002', '\u60c5\u4eba\u7bc0\u5feb\u6a02\uff0c\u55ae\u8eab\u7684\u6211\u5011\u4e00\u8d77\u53bb\u6253 {boss}\u3002', '\u4eca\u5929\u983b\u9053\u597d\u5b89\u975c\uff0c\u5927\u5bb6\u90fd\u53bb\u7d04\u6703\u4e86\u55ce\uff1f', '\u60c5\u4eba\u7bc0\u79ae\u7269\uff1a\u4e00\u74f6\u7d05\u6c34\uff0c\u611b\u4f60\u7684\u3002', '\u60c5\u4eba\u7bc0\u6211\u5728 {map} \u966a {mob}\uff0c\u5b83\u5f88\u5c08\u4e00\uff0c\u4e00\u76f4\u6253\u6211\u3002', '\u6709\u5c0d\u8c61\u7684\u53bb\u7d04\u6703\uff0c\u6c92\u5c0d\u8c61\u7684\u4f86\u7d44\u968a\u3002', '\u60c5\u4eba\u7bc0\u7684\u795d\u798f\uff1a\u885d\u88dd\u6210\u529f\u3001\u812b\u55ae\u6210\u529f\uff0c\u4e8c\u9078\u4e00\u3002'],
      moon: ['\u4e2d\u79cb\u5feb\u6a02\uff01\u70e4\u8089\u4e86\u55ce\uff1f', '\u4e2d\u79cb\u7bc0\u6211\u5728 {map} \u8cde\u6708\uff0c\u9806\u4fbf\u6253 {mob}\u3002', '\u6708\u9905\u5403\u4e86\u6c92\uff1f\u6211\u5403\u4e86\u4e09\u500b\uff0c\u73fe\u5728\u8dd1\u4e0d\u52d5\u3002', '\u70e4\u8089\u914d\u639b\u6a5f\uff0c\u4eba\u751f\u6700\u9ad8\u4eab\u53d7\u3002', '\u4e2d\u79cb\u7bc0\u7684\u6708\u4eae\u8ddf {town} \u7684\u71c8\u4e00\u6a23\u4eae\u3002', '\u4e2d\u79cb\u5feb\u6a02\uff0c\u8a18\u5f97\u966a\u5bb6\u4eba\u3002'],
      lines: ['\u653e\u5047\u5c31\u662f\u8981\u5305\u591c\uff0c{map} \u7b49\u4f60\u3002', '\u9023\u5047\u6211\u90fd\u5728\u7dda\u4e0a\uff0c\u4f60\u5462\uff1f', '\u9031\u672b\u5c31\u662f\u639b\u6a5f\u7684\u597d\u65e5\u5b50\u3002', '\u653e\u5047\u8981\u597d\u597d\u4f11\u606f\uff0c\u4e0d\u8981\u4e00\u76f4\u809d\u3002', '\u5047\u65e5\u7684\u983b\u9053\u7279\u5225\u71b1\u9b27\uff0c\u5927\u5bb6\u90fd\u51fa\u4f86\u4e86\u3002', '\u653e\u5047\u8981\u505a\u4ec0\u9ebc\uff1f\u6211\u8981\u53bb {map} \u7df4\u529f\u3002', '\u7d42\u65bc\u653e\u5047\u4e86\uff01\u4eca\u5929\u8981\u628a {boss} \u6253\u4e0b\u4f86\u3002', '\u5047\u65e5\u4e0d\u7528\u65e9\u8d77\uff0c\u53ef\u4ee5\u6253\u5230\u5929\u4eae\u3002', '\u653e\u5047\u7684\u6642\u5019\u6642\u9593\u904e\u5f97\u7279\u5225\u5feb\uff0c\u7728\u773c\u5c31\u5929\u4eae\u4e86\u3002', '\u9031\u672b\u8981\u4e0d\u8981\u4e00\u8d77\u7d44\u968a\uff1f', '\u7bc0\u65e5\u6d3b\u52d5\u6709\u53c3\u52a0\u55ce\uff1f\u807d\u8aaa\u734e\u52f5\u4e0d\u932f\u3002', '\u653e\u5047\u8a18\u5f97\u966a\u5bb6\u4eba\uff0c\u518d\u4e0a\u4f86\u6253\u738b\u3002'] },
    { id: 'team', kw: ['\u7d44\u968a', '\u5e36\u6211', '\u4e00\u8d77\u6253', '\u7f3a\u4eba', '\u5e36\u7df4', '\u5e36\u4e00\u4e0b', '\u4e00\u8d77\u7df4', '\u7d44\u4e0d\u7d44', '\u63ea\u5718', '\u7d44\u4e00\u968a'],
      lines: ['\u597d\u554a\uff0c\u6211\u5728 {map}\uff0c\u4f60\u904e\u4f86\u6211\u5011\u4e00\u8d77\u6253\u3002', '\u7d44\u968a\u53ef\u4ee5\uff0c\u4f46\u7d05\u6c34\u81ea\u5df1\u5e36\u3002', '\u4f60\u8981\u6253\u54ea\u88e1\uff1f{map} \u6211\u6bd4\u8f03\u719f\u3002', '\u5e36\u4f60\u53ef\u4ee5\uff0c\u8ddf\u7dca\u4e0d\u8981\u4e82\u8dd1\u3002', '\u6211\u7f3a\u4e00\u500b {cls}\uff0c\u4f60\u525b\u597d\u53ef\u4ee5\u3002', '\u7d44\uff01\u7b49\u6211\u628a\u9019\u96bb {mob} \u6253\u5b8c\u3002', '\u6211\u7b49\u7d1a\u8ddf\u4f60\u5dee\u4e0d\u591a\uff0c\u6211\u5011\u4e92\u76f8\u5e36\u3002', '\u5148\u8aaa\u597d\uff0c\u6389\u7684\u6771\u897f\u64f2\u9ab0\u5b50\u3002', '\u4e00\u8d77\u7df4\u6bd4\u8f03\u5feb\uff0c\u7d93\u9a57\u6703\u52a0\u6210\u3002', '\u597d\uff0c\u6211\u958b\u968a\u4f0d\uff0c\u4f60\u7b49\u7b49\u6536\u9080\u8acb\u3002', '\u63ea\u5718\u6253 {boss} \u55ce\uff1f\u6211\u7b97\u4e00\u500b\u3002', '\u5e36\u7df4\u8cbb\u4e00\u4efd {food}\uff0c\u958b\u73a9\u7b11\u7684\uff0c\u8d70\u5427\u3002'] },
    { id: 'othergame', kw: ['\u624b\u904a', '\u539f\u795e', 'lol', '\u50b3\u8aaa', '\u82f1\u96c4\u806f\u76df', '\u5225\u7684\u904a\u6232', '\u5176\u4ed6\u904a\u6232', 'steam', 'switch', '\u5bf6\u53ef\u5922', '\u65b0\u904a\u6232'],
      lines: ['\u5225\u7684\u904a\u6232\u6211\u4e5f\u6709\u73a9\uff0c\u4f46\u6700\u5f8c\u90fd\u56de\u5230\u9019\u88e1\u3002', '\u624b\u904a\u592a\u591a\u8ab2\u91d1\u4e86\uff0c\u6211\u9084\u662f\u6bd4\u8f03\u559c\u6b61\u9019\u7a2e\u3002', '\u73a9\u904e\u5f88\u591a\u904a\u6232\uff0c\u9084\u662f\u5929\u5802\u6700\u6709\u56de\u61b6\u3002', '\u4f60\u4e5f\u73a9\u90a3\u500b\u55ce\uff1f\u6211\u73a9\u4e86\u4e00\u9031\u5c31\u9000\u4e86\u3002', '\u65b0\u904a\u6232\u90fd\u5f88\u6f02\u4eae\uff0c\u4f46\u6c92\u6709\u9019\u88e1\u7684\u670b\u53cb\u3002', '\u6211\u624b\u6a5f\u88e1\u6709\u5341\u500b\u904a\u6232\uff0c\u53ea\u6709\u9019\u500b\u6bcf\u5929\u958b\u3002', '\u5225\u7684\u904a\u6232\u62bd\u5361\uff0c\u9019\u88e1\u885d\u88dd\uff0c\u90fd\u5f88\u50b7\u3002', '\u4f60\u5728\u5225\u7684\u904a\u6232\u4e5f\u9019\u9ebc\u809d\u55ce\uff1f', '\u6bcf\u500b\u904a\u6232\u90fd\u8aaa\u8981\u53d6\u4ee3\u5929\u5802\uff0c\u7d50\u679c\u90fd\u6c92\u6709\u3002', '\u6211\u73a9\u4ec0\u9ebc\u904a\u6232\u90fd\u9078\u8fd1\u6230\u8077\u696d\uff0c\u8ddf\u9019\u88e1\u4e00\u6a23\u3002', '\u5176\u4ed6\u904a\u6232\u7684\u983b\u9053\u90fd\u597d\u5b89\u975c\uff0c\u9019\u88e1\u6bd4\u8f03\u71b1\u9b27\u3002', '\u5077\u5077\u8aaa\uff0c\u6211\u5728\u5225\u7684\u904a\u6232\u4e5f\u53d6\u4e00\u6a23\u7684\u540d\u5b57\u3002'] },
    
    { id: 'boss', kw: ['\u6253\u738b', '\u738b\u51fa', '\u4e16\u754c\u738b', 'boss', '\u982d\u76ee', '\u738b\u5728\u54ea', '\u6436\u738b', '\u738b\u91cd\u751f'],
      lines: ['\u6253\u738b\u8981\u63ea\u5718\uff0c\u4f60\u8981\u4f86\u55ce\uff1f\u6211\u5728 {gmap}\u3002', '{boss} \u6211\u6253\u904e\u4e00\u6b21\uff0c\u88ab\u79d2\uff0c\u73fe\u5728\u770b\u5230\u5b83\u90fd\u7e5e\u8def\u3002', '\u738b\u51fa\u4e86\u8a18\u5f97\u53eb\u6211\uff0c\u6211\u7d05\u6c34\u5e36\u597d\u4e86\u3002', '\u6436\u738b\u7684\u6642\u5019\u6700\u6015 {clan} \u7684\u4eba\u7a81\u7136\u51fa\u73fe\u3002', '\u4f60\u6253\u904e {boss} \u55ce\uff1f\u6211\u89ba\u5f97\u5b83\u6bd4\u6211\u8001\u95c6\u9084\u96e3\u641e\u3002', '\u6253\u738b\u7684\u8a23\u7ac5\uff1a\u591a\u5e36\u7d05\u6c34\uff0c\u5c11\u8aaa\u8a71\u3002', '\u738b\u6389\u7684\u6771\u897f\u8981\u64f2\u9ab0\u5b50\uff0c\u4e0d\u8981\u5435\u3002', '{boss} \u662f\u6211\u7684\u5fc3\u9b54\uff0c\u6bcf\u6b21\u90fd\u8f38\u3002', '\u6253\u738b\u524d\u6211\u90fd\u6703\u5148\u62dc\u4e00\u4e0b\uff0c\u96d6\u7136\u6c92\u7528\u3002', '\u6211\u5728 {gmap} \u7b49\u738b\u7b49\u4e86\u4e00\u5c0f\u6642\uff0c\u7d50\u679c\u88ab\u5225\u4eba\u6253\u8d70\u4e86\u3002', '\u738b\u51fa\u7684\u6642\u5019\u983b\u9053\u6700\u71b1\u9b27\uff0c\u5927\u5bb6\u90fd\u5728\u558a\u5ea7\u6a19\u3002', '\u4e16\u754c\u738b\u6253\u4e00\u6b21\u8981\u597d\u591a\u4eba\uff0c\u4f60\u8981\u4e0d\u8981\u4e00\u8d77\uff1f', '\u6253\u738b\u4e0d\u662f\u9760\u88dd\u5099\uff0c\u662f\u9760\u904b\u6c23\u8ddf\u968a\u53cb\u3002', '\u4e0b\u6b21\u6253 {boss} \u7b97\u6211\u4e00\u500b\uff0c\u6211\u8ca0\u8cac\u558a\u52a0\u6cb9\u3002'] },
    { id: 'levelup', kw: ['\u5347\u7d1a', '\u7df4\u7b49', '\u7d93\u9a57', '\u5361\u7b49', '\u5347\u7b49', '\u7b49\u7d1a', '\u885d\u7b49', '\u5e7e\u7b49\u4e86', '\u597d\u96e3\u5347'],
      lines: ['\u5347\u7d1a\u606d\u559c\uff01\u8981\u4e0d\u8981\u5728\u983b\u9053\u653e\u500b\u97ad\u70ae\uff1f', '\u5361\u7b49\u7684\u6642\u5019\u5c31\u53bb {gmap}\uff0c\u90a3\u88e1\u7d93\u9a57\u6bd4\u8f03\u597d\u3002', '\u7df4\u7b49\u8981\u6709\u8010\u5fc3\uff0c\u6211\u4e5f\u5361\u4e86\u597d\u4e45\u3002', '\u4f60\u73fe\u5728 {lv} \u7b49\uff1f\u52a0\u6cb9\uff0c\u5f8c\u9762\u6703\u8d8a\u4f86\u8d8a\u6162\u3002', '\u7d93\u9a57\u689d\u52d5\u5f97\u597d\u6162\uff0c\u8ddf\u6211\u7684\u85aa\u6c34\u4e00\u6a23\u3002', '\u5347\u7d1a\u7684\u97f3\u6548\u662f\u6211\u807d\u904e\u6700\u597d\u807d\u7684\u8072\u97f3\u3002', '\u6211\u6628\u5929\u5347\u4e86\u4e00\u7b49\uff0c\u958b\u5fc3\u4e86\u4e00\u6574\u5929\u3002', '\u7df4\u7b49\u7684\u6642\u5019\u807d\u97f3\u6a02\uff0c\u6642\u9593\u904e\u5f97\u6bd4\u8f03\u5feb\u3002', '\u5361\u7b49\u4e0d\u8981\u6025\uff0c\u5148\u628a\u88dd\u5099\u5f04\u597d\u3002', '\u5347\u5230 {nlv} \u7b49\u6211\u82b1\u4e86\u4e09\u500b\u6708\uff0c\u4f60\u4e00\u5b9a\u66f4\u5feb\u3002', '\u7df4\u7b49\u6700\u6015\u6b7b\u6389\u6389\u7d93\u9a57\uff0c\u4f60\u8981\u5c0f\u5fc3\u3002', '\u4e00\u8d77\u7df4\u5427\uff0c\u7d44\u968a\u7d93\u9a57\u6bd4\u8f03\u591a\u3002', '\u5347\u7d1a\u5c31\u50cf\u5b58\u9322\uff0c\u4e00\u958b\u59cb\u5f88\u5feb\uff0c\u5f8c\u4f86\u5f88\u6162\u3002', '\u4f60\u7684\u7b49\u7d1a\u8ddf\u6211\u5dee\u4e0d\u591a\uff0c\u6211\u5011\u662f\u540c\u671f\u751f\u3002'] },
    { id: 'death', kw: ['\u6b7b\u4e86', '\u88ab\u6bba', '\u8eba\u4e86', '\u639b\u4e86', '\u9663\u4ea1', '\u53c8\u6b7b', '\u88ab\u6253\u6b7b', '\u56de\u6751\u4e86', '\u5674\u7d93\u9a57'],
      lines: ['\u53c8\u6b7b\u4e86\uff1f\u8981\u4e0d\u8981\u6211\u53bb\u5e6b\u4f60\uff1f', '\u6b7b\u6389\u4e0d\u8981\u7dca\uff0c\u56de\u6751\u559d\u676f\u7d05\u6c34\u518d\u51fa\u767c\u3002', '\u6211\u4eca\u5929\u4e5f\u6b7b\u4e86 {n} \u6b21\uff0c\u6211\u5011\u662f\u540c\u75c5\u76f8\u6190\u3002', '\u662f\u88ab {mob} \u6253\u6b7b\u7684\u55ce\uff1f\u5b83\u6700\u8fd1\u5f88\u5147\u3002', '\u8eba\u4e0b\u7684\u6642\u5019\u8a18\u5f97\u770b\u770b\u5929\u7a7a\uff0c{gmap} \u7684\u5929\u7a7a\u5f88\u7f8e\u3002', '\u6b7b\u4e86\u6703\u6389\u7d93\u9a57\uff0c\u597d\u5fc3\u75db\u3002', '\u88ab\u6bba\u4e86\u5c31\u53bb\u5831\u4ec7\uff0c\u6211\u966a\u4f60\u3002', '\u6b7b\u4ea1\u662f\u5929\u5802\u4eba\u7684\u65e5\u5e38\uff0c\u7fd2\u6163\u5c31\u597d\u3002', '\u4f60\u6b7b\u7684\u6642\u5019\u6709\u6c92\u6709\u558a\u6551\u547d\uff1f\u6211\u6c92\u807d\u5230\u3002', '\u6211\u4e0a\u6b21\u6b7b\u5728 {gmap}\uff0c\u5230\u73fe\u5728\u90fd\u4e0d\u6562\u56de\u53bb\u3002', '\u8eba\u4e86\u5c31\u4f11\u606f\u4e00\u4e0b\uff0c\u559d\u53e3\u6c34\u3002', '\u6b7b\u6389\u7684\u7d93\u9a57\u6703\u56de\u4f86\u7684\uff0c\u5c31\u50cf\u6211\u7684\u85aa\u6c34\uff08\u4e0d\u6703\uff09\u3002', '\u8981\u4e0d\u8981\u6211\u5728\u983b\u9053\u5e6b\u4f60\u54c0\u60bc\u4e00\u4e0b\uff1f', '\u4e0b\u6b21\u8a18\u5f97\u591a\u5e36\u7d05\u6c34\uff0c\u4e0d\u8981\u7701\u3002'], hostile: ['\u6b7b\u4e86\u6d3b\u8a72\uff0c\u8ab0\u53eb\u4f60\u5634\u90a3\u9ebc\u5927\u3002', '\u8eba\u597d\uff0c\u5225\u8d77\u4f86\u4e86\u3002'] },
    { id: 'lucky', kw: ['\u6389\u5bf6', '\u51fa\u8ca8', '\u6b50\u6d32', '\u975e\u6d32', '\u904b\u6c23', '\u7206\u4e86\u4e00\u628a', '\u6253\u5230\u4e86', '\u51fa\u4e86', '\u597d\u904b', '\u8870'],
      lines: ['\u51fa\u8ca8\u4e86\uff1f\u606d\u559c\u606d\u559c\uff01\u622a\u5716\u4e86\u55ce\uff1f', '\u4f60\u662f\u6b50\u6d32\u4eba\u5427\uff1f\u5206\u6211\u4e00\u9ede\u904b\u6c23\u3002', '\u6211\u662f\u975e\u6d32\u4eba\uff0c\u6253 {boss} \u53ea\u6389\u7d05\u6c34\u3002', '\u904b\u6c23\u9019\u7a2e\u6771\u897f\uff0c\u4f86\u7684\u6642\u5019\u64cb\u4e0d\u4f4f\u3002', '\u606d\u559c\uff01\u8981\u8acb\u5ba2\u5594\uff0c{food} \u4e00\u4efd\u3002', '\u6211\u6628\u5929\u4e5f\u51fa\u4e86\u4e00\u628a\uff0c\u53ea\u662f\u662f +0 \u7684\u3002', '\u597d\u904b\u7684\u6642\u5019\u8a18\u5f97\u53bb\u885d\u88dd\uff0c\u9806\u52e2\u800c\u70ba\uff08\u7136\u5f8c\u7206\uff09\u3002', '\u4f60\u9019\u904b\u6c23\u53ef\u4ee5\u53bb\u8cb7\u5f69\u5238\u4e86\u3002', '\u8870\u7684\u6642\u5019\u5c31\u4f11\u606f\uff0c\u4e0d\u8981\u786c\u6253\u3002', '\u6211\u7684\u904b\u6c23\u90fd\u7528\u5728\u62bd\u5230\u597d\u4f4d\u5b50\u64fa\u6524\u4e86\u3002', '\u6389\u5bf6\u7684\u90a3\u4e00\u523b\uff0c\u6574\u500b {gmap} \u90fd\u5728\u767c\u5149\u3002', '\u5206\u6211\u4e00\u9ede\u6b50\u6c23\uff0c\u6211\u8981\u53bb\u885d {wpn}\u3002', '\u6211\u89ba\u5f97\u904b\u6c23\u8ddf\u62dc\u62dc\u6709\u95dc\uff0c\u4f60\u4eca\u5929\u62dc\u4e86\u55ce\uff1f', '\u606d\u559c\u51fa\u8ca8\uff0c\u6211\u5728\u65c1\u908a\u6cbe\u6cbe\u559c\u6c23\u3002'] },
    { id: 'bored', kw: ['\u597d\u7121\u804a', '\u6c92\u4e8b\u505a', '\u597d\u9592', '\u7121\u804a\u6b7b', '\u767c\u5446', '\u597d\u7a7a', '\u6c92\u4e8b\u5e79'],
      lines: ['\u7121\u804a\u7684\u8a71\u4f86 {gmap}\uff0c\u6211\u5728\u6253 {mob}\u3002', '\u6211\u4e5f\u597d\u9592\uff0c\u6211\u5011\u4f86\u804a\u5929\u5427\u3002', '\u7121\u804a\u5c31\u53bb\u6574\u7406\u5009\u5eab\uff0c\u4fdd\u8b49\u6574\u7406\u5230\u5929\u4eae\u3002', '\u767c\u5446\u4e5f\u662f\u4e00\u7a2e\u639b\u6a5f\u3002', '\u8981\u4e0d\u8981\u4e00\u8d77\u53bb {town} \u770b\u4eba\u64fa\u6524\uff1f', '\u7121\u804a\u7684\u6642\u5019\u6211\u90fd\u5728\u983b\u9053\u770b\u5927\u5bb6\u5435\u67b6\u3002', '\u4f86\u73a9\u8166\u7b4b\u6025\u8f49\u5f4e\uff1a\u4ec0\u9ebc\u6771\u897f\u8d8a\u6253\u8d8a\u591a\uff1f{mob}\u3002', '\u6c92\u4e8b\u505a\u5c31\u53bb\u7df4\u500b\u5206\u8eab\u5427\u3002', '\u7121\u804a\u662f\u56e0\u70ba\u4f60\u9084\u6c92\u885d\u88dd\uff0c\u885d\u4e86\u5c31\u4e0d\u7121\u804a\u4e86\uff08\u6703\u5f88\u75db\uff09\u3002', '\u6211\u7121\u804a\u7684\u6642\u5019\u6703\u5728 {town} \u7e5e\u5708\u5708\u3002', '\u4e00\u8d77\u53bb\u6253 {boss} \u5427\uff0c\u4fdd\u8b49\u4e0d\u7121\u804a\u3002', '\u7121\u804a\u7684\u6642\u5019\u6700\u9069\u5408\u8b1b\u7b11\u8a71\uff0c\u8981\u807d\u55ce\uff1f', '\u9592\u9592\u6c92\u4e8b\uff0c\u6211\u5011\u4f86\u6bd4\u8ab0\u6253\u7684 {mob} \u591a\u3002', '\u7121\u804a\u5230\u9019\u7a2e\u7a0b\u5ea6\uff0c\u4f60\u61c9\u8a72\u53bb\u7761\u89ba\u4e86\u3002'] },
    { id: 'angry', kw: ['\u6c23\u6b7b', '\u751f\u6c23', '\u706b\u5927', '\u4e0d\u723d', '\u5f88\u7169', '\u53ef\u60e1', '\u597d\u6c23', '\u9760\u5317', '\u8d85\u6c23'],
      lines: ['\u600e\u9ebc\u4e86\uff1f\u8ab0\u60f9\u4f60\u4e86\uff1f', '\u5148\u6df1\u547c\u5438\uff0c\u559d\u4e00\u74f6\u7d05\u6c34\u51b7\u975c\u4e00\u4e0b\u3002', '\u662f {clan} \u7684\u4eba\u55ce\uff1f\u6211\u5e6b\u4f60\u55c6\u56de\u53bb\u3002', '\u751f\u6c23\u7684\u6642\u5019\u53bb\u6253 {mob}\uff0c\u6253\u5b8c\u5c31\u8212\u670d\u4e86\u3002', '\u706b\u5927\u4e0d\u8981\u885d\u88dd\uff0c\u6703\u7206\u7684\u3002', '\u6211\u61c2\uff0c\u6211\u4eca\u5929\u4e5f\u88ab\u6c23\u5230\u3002', '\u4e0d\u723d\u5c31\u8aaa\u51fa\u4f86\uff0c\u6211\u807d\u3002', '\u6c23\u5230\u7761\u4e0d\u8457\u7684\u8a71\uff0c\u4f86 {gmap} \u966a\u6211\u7df4\u529f\u3002', '\u53ef\u60e1\uff0c\u8ab0\u9019\u9ebc\u904e\u5206\uff1f\u5831\u5ea7\u6a19\u3002', '\u5225\u6c23\u4e86\uff0c\u6c23\u58de\u8eab\u9ad4\u4e0d\u503c\u5f97\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u90fd\u66ff\u4f60\u751f\u6c23\u4e86\u3002', '\u8981\u4e0d\u8981\u5728\u983b\u9053\u7f75\u4e00\u4e0b\uff1f\u6211\u5e6b\u4f60\u6309\u8b9a\u3002', '\u5148\u4e0d\u8981\u505a\u6c7a\u5b9a\uff0c\u6c23\u982d\u4e0a\u505a\u7684\u6c7a\u5b9a\u90fd\u6703\u5f8c\u6094\u3002', '\u6211\u8acb\u4f60\u5403 {food}\uff0c\u6d88\u6d88\u6c23\u3002'] },
    { id: 'happy', kw: ['\u597d\u958b\u5fc3', '\u592a\u723d', '\u8036', '\u958b\u5fc3', '\u8d85\u723d', '\u597d\u68d2\u68d2', '\u8b9a\u5566', '\u9ad8\u8208', '\u597d\u5e78\u798f'],
      lines: ['\u4ec0\u9ebc\u4e8b\u9019\u9ebc\u958b\u5fc3\uff1f\u5206\u4eab\u4e00\u4e0b\uff01', '\u770b\u4f60\u958b\u5fc3\u6211\u4e5f\u958b\u5fc3\u3002', '\u8036\uff01\u606d\u559c\uff01\u4eca\u5929\u662f\u4f60\u7684\u597d\u65e5\u5b50\u3002', '\u958b\u5fc3\u7684\u6642\u5019\u8981\u8a18\u5f97\u622a\u5716\u7559\u5ff5\u3002', '\u592a\u597d\u4e86\uff0c\u8981\u4e0d\u8981\u5728\u983b\u9053\u653e\u500b\u97ad\u70ae\uff1f', '\u4f60\u958b\u5fc3\u7684\u6a23\u5b50\u597d\u50cf\u525b\u51fa\u8ca8\u7684\u4eba\u3002', '\u597d\u4e8b\u8981\u5206\u4eab\uff0c\u5feb\u8aaa\u5feb\u8aaa\u3002', '\u6211\u4e5f\u60f3\u8981\u9019\u7a2e\u958b\u5fc3\uff0c\u5206\u6211\u4e00\u9ede\u3002', '\u4eca\u5929\u904b\u6c23\u9019\u9ebc\u597d\uff0c\u8981\u4e0d\u8981\u53bb\u885d\u88dd\uff1f\uff08\u4e0d\u8981\uff09', '\u958b\u5fc3\u5c31\u597d\uff0c\u4eba\u751f\u5c31\u662f\u8981\u9019\u6a23\u3002', '\u4f60\u7684\u958b\u5fc3\u611f\u67d3\u5230\u6211\u4e86\u3002', '\u606d\u559c\u606d\u559c\uff0c\u665a\u4e0a\u8acb\u5403 {food}\u3002', '\u8036\uff5e\u4e00\u8d77\u958b\u5fc3\uff01', '\u9019\u7a2e\u597d\u65e5\u5b50\u8981\u8a18\u4e0b\u4f86\u3002'] },
    { id: 'sport', kw: ['\u904b\u52d5', '\u5065\u8eab', '\u8dd1\u6b65', '\u91cd\u8a13', '\u6e38\u6cf3', '\u6253\u7403', '\u7c43\u7403', '\u745c\u73c8', '\u722c\u5c71'],
      lines: ['\u4f60\u6709\u5728\u904b\u52d5\u5594\uff1f\u597d\u53b2\u5bb3\uff0c\u6211\u53ea\u6709\u624b\u6307\u5728\u904b\u52d5\u3002', '\u5065\u8eab\u5b8c\u518d\u4e0a\u4f86\u6253 {boss}\uff0c\u6230\u529b\u52a0\u500d\u3002', '\u6211\u4e5f\u60f3\u904b\u52d5\uff0c\u4f46 {gmap} \u7684\u602a\u4e0d\u7b49\u4eba\u3002', '\u8dd1\u6b65\u7684\u6642\u5019\u53ef\u4ee5\u807d\u5929\u5802\u97f3\u6a02\uff0c\u5f88\u6709\u52d5\u529b\u3002', '\u904b\u52d5\u5b8c\u8a18\u5f97\u88dc\u6c34\uff0c\u771f\u7684\u6c34\uff0c\u4e0d\u662f\u7d05\u6c34\u3002', '\u6211\u4e0a\u6b21\u904b\u52d5\u662f\u8d70\u53bb {town} \u64fa\u6524\u3002', '\u6709\u904b\u52d5\u7684\u4eba\u6253 PK \u6bd4\u8f03\u6709\u8010\u529b\uff08\u6211\u731c\u7684\uff09\u3002', '\u4f60\u7df4\u8eab\u9ad4\uff0c\u6211\u7df4\u89d2\u8272\uff0c\u6211\u5011\u90fd\u5728\u7df4\u3002', '\u5065\u8eab\u623f\u8ddf {gmap} \u4e00\u6a23\uff0c\u90fd\u662f\u7df4\u7b49\u7684\u5730\u65b9\u3002', '\u904b\u52d5\u5b8c\u7684\u723d\u611f\u8ddf\u51fa\u8ca8\u4e00\u6a23\u3002', '\u6211\u722c\u5c71\u722c\u5230\u4e00\u534a\uff0c\u624b\u6a5f\u9084\u5728\u639b\u6a5f\u3002', '\u4e0b\u6b21\u904b\u52d5\u5e36\u6211\u4e00\u500b\uff0c\u6211\u9700\u8981\u3002', '\u6253\u7403\u7684\u6642\u5019\u4e5f\u6703\u558a\u300c\u885d\u300d\u55ce\uff1f', '\u4fdd\u6301\u904b\u52d5\uff0c\u624d\u80fd\u4e00\u76f4\u71ac\u591c\u6253\u738b\uff08\u4e0d\u5c0d\uff09\u3002'] },
    { id: 'drink', kw: ['\u5496\u5561', '\u559d\u9152', '\u624b\u6416', '\u5976\u8336', '\u5564\u9152', '\u98f2\u6599', '\u559d\u8336', '\u53ef\u6a02'],
      lines: ['\u6211\u5728\u559d\u5496\u5561\uff0c\u71ac\u591c\u6253\u738b\u5fc5\u5099\u3002', '\u624b\u6416\u98f2\u6599\u662f\u5929\u5802\u4eba\u7684\u71c3\u6599\u3002', '\u559d\u9152\u4e0d\u6253\u738b\uff0c\u6253\u738b\u4e0d\u559d\u9152\u3002', '\u6211\u559d\u7684\u662f\u7d05\u6c34\u53e3\u5473\u7684\u98f2\u6599\uff08\u5176\u5be6\u662f\u897f\u74dc\u6c41\uff09\u3002', '\u5976\u8336\u534a\u7cd6\u5c11\u51b0\uff0c\u9019\u662f\u6a19\u6e96\u914d\u5099\u3002', '\u5564\u9152\u914d\u639b\u6a5f\uff0c\u4eba\u751f\u4eab\u53d7\u3002', '\u4f60\u559d\u4ec0\u9ebc\uff1f\u6211\u8981\u8ddf\u4e00\u676f\u3002', '\u5496\u5561\u559d\u592a\u591a\u6703\u7761\u4e0d\u8457\uff0c\u7136\u5f8c\u5c31\u7e7c\u7e8c\u6253\u602a\u3002', '\u53ef\u6a02\u914d {food}\uff0c\u7d55\u914d\u3002', '\u98f2\u6599\u559d\u5b8c\u4e86\uff0c\u6211\u7684\u7d05\u6c34\u4e5f\u559d\u5b8c\u4e86\u3002', '\u8336\u6bd4\u8f03\u5065\u5eb7\uff0c\u4f46\u6253\u738b\u9084\u662f\u8981\u5496\u5561\u3002', '\u4e0b\u6b21\u4e00\u8d77\u5718\u8cfc\u98f2\u6599\u5427\u3002', '\u6211\u559d\u4e86\u4e09\u676f\u5496\u5561\uff0c\u73fe\u5728\u53ef\u4ee5\u6253 {boss} \u4e00\u6574\u665a\u3002', '\u559d\u9189\u4e86\u4e0d\u8981\u885d\u88dd\uff0c\u6211\u6709\u8840\u6dda\u6559\u8a13\u3002'] },
    { id: 'travel', kw: ['\u51fa\u570b', '\u65c5\u884c', '\u65c5\u904a', '\u65e5\u672c', '\u97d3\u570b', '\u53bb\u73a9', '\u5ea6\u5047', '\u6a5f\u7968', '\u51fa\u904a'],
      lines: ['\u51fa\u570b\u73a9\u55ce\uff1f\u597d\u7fa8\u6155\uff0c\u8a18\u5f97\u5e36\u4f34\u624b\u79ae\uff08\u904a\u6232\u88e1\u7684\uff09\u3002', '\u65c5\u884c\u7684\u6642\u5019\u9084\u8981\u639b\u6a5f\u55ce\uff1f\u90a3\u662f\u771f\u611b\u3002', '\u6211\u6700\u9060\u53ea\u53bb\u904e {gmap}\u3002', '\u51fa\u570b\u7684\u6642\u5019\u624b\u6a5f\u6f2b\u904a\u5f88\u8cb4\uff0c\u639b\u6a5f\u8981\u5c0f\u5fc3\u3002', '\u5ea6\u5047\u5c31\u597d\u597d\u4f11\u606f\uff0c{boss} \u6703\u7b49\u4f60\u3002', '\u8981\u53bb\u54ea\u88e1\u73a9\uff1f\u6211\u5e6b\u4f60\u5728\u983b\u9053\u795d\u4e00\u8def\u9806\u98a8\u3002', '\u65c5\u904a\u56de\u4f86\u8a18\u5f97\u4e0a\u7dda\u5206\u4eab\u7167\u7247\u3002', '\u6211\u60f3\u53bb\u65c5\u884c\uff0c\u4f46\u6211\u7684\u9322\u90fd\u62ff\u53bb\u885d\u88dd\u4e86\u3002', '\u51fa\u570b\u7684\u6642\u5019\u5728\u98ef\u5e97\u4e5f\u80fd\u6253 {mob} \u55ce\uff1f', '\u65c5\u884c\u7684\u610f\u7fa9\u662f\uff1a\u56de\u4f86\u4e4b\u5f8c\u66f4\u60f3\u5ff5 {town}\u3002', '\u6a5f\u7968\u5f88\u8cb4\uff0c\u6211\u9084\u662f\u5728 {gmap} \u65c5\u884c\u5c31\u597d\u3002', '\u73a9\u5f97\u958b\u5fc3\uff0c\u56de\u4f86\u4e00\u8d77\u6253\u738b\u3002', '\u6211\u4e0a\u6b21\u51fa\u570b\uff0c\u56de\u4f86\u767c\u73fe\u76df\u88ab\u89e3\u6563\u4e86\u3002', '\u65c5\u904a\u8ddf\u7df4\u529f\u4e00\u6a23\uff0c\u8981\u5148\u505a\u653b\u7565\u3002'] },
    { id: 'payday', kw: ['\u767c\u85aa', '\u9818\u85aa\u6c34', '\u85aa\u6c34', '\u9818\u9322', '\u5e74\u7d42', '\u734e\u91d1', '\u6708\u5e95', '\u767c\u9322'],
      lines: ['\u767c\u85aa\u6c34\u4e86\uff1f\u8acb\u5ba2\u8acb\u5ba2\uff01', '\u9818\u5230\u85aa\u6c34\u7b2c\u4e00\u4ef6\u4e8b\uff1a\u8cb7\u795d\u798f\u5377\uff08\u7136\u5f8c\u885d\u7206\uff09\u3002', '\u6708\u5e95\u7684\u6211\u53ea\u80fd\u559d\u767d\u958b\u6c34\u6253 {mob}\u3002', '\u5e74\u7d42\u734e\u91d1\u8981\u62ff\u4f86\u885d\u88dd\u55ce\uff1f\u4e09\u601d\u554a\u3002', '\u85aa\u6c34\u5165\u5e33\u7684\u90a3\u4e00\u523b\uff0c\u8ddf\u51fa\u8ca8\u4e00\u6a23\u958b\u5fc3\u3002', '\u767c\u9322\u4e86\u8a18\u5f97\u5148\u7e73\u5e33\u55ae\uff0c\u518d\u885d\u88dd\u3002', '\u6211\u7684\u85aa\u6c34\u8ddf {boss} \u6389\u5bf6\u7387\u4e00\u6a23\u4f4e\u3002', '\u9818\u4e86\u85aa\u6c34\uff0c\u4eca\u665a\u7684 {food} \u52a0\u5927\u3002', '\u734e\u91d1\u5230\u624b\uff0c\u8981\u4e0d\u8981\u53bb {town} \u5927\u8cb7\u4e00\u6ce2\uff1f', '\u6708\u5e95\u5230\u4e86\uff0c\u6211\u5728 {gmap} \u64bf\u7d05\u6c34\u5ea6\u65e5\u3002', '\u85aa\u6c34\u662f\u7528\u4f86\u885d\u88dd\u7684\uff0c\u9019\u662f\u5929\u5802\u4eba\u7684\u4fe1\u4ef0\uff08\u4e0d\u63a8\u85a6\uff09\u3002', '\u767c\u85aa\u65e5\u7684\u983b\u9053\u7279\u5225\u591a\u4eba\u5728\u558a\u6536\u8cfc\u3002', '\u606d\u559c\u9818\u9322\uff0c\u8a18\u5f97\u5b58\u4e00\u9ede\u3002', '\u6211\u7684\u9322\u5305\u8ddf\u6211\u7684\u5009\u5eab\u4e00\u6a23\uff0c\u770b\u8d77\u4f86\u6eff\uff0c\u5176\u5be6\u90fd\u662f\u5783\u573e\u3002'] },
    { id: 'afk', kw: ['\u639b\u6a5f', '\u81ea\u52d5', 'afk', '\u96e2\u958b\u4e00\u4e0b', '\u53bb\u6d17\u6fa1', '\u4e0a\u5ec1\u6240', '\u7b49\u7b49\u56de\u4f86', '\u66ab\u96e2'],
      lines: ['\u53bb\u5427\uff0c\u6211\u5e6b\u4f60\u770b\u8457\u89d2\u8272\uff08\u770b\u5b83\u88ab\u6253\uff09\u3002', '\u639b\u6a5f\u8a18\u5f97\u591a\u5e36\u7d05\u6c34\uff0c\u4e0d\u7136\u56de\u4f86\u5728\u6751\u838a\u3002', '\u6d17\u6fa1\u8981\u5feb\uff0c{boss} \u4e0d\u7b49\u4eba\u3002', '\u66ab\u96e2\u524d\u8a18\u5f97\u56de {town}\uff0c\u5b89\u5168\u7b2c\u4e00\u3002', '\u6211\u4e5f\u5728\u639b\u6a5f\uff0c\u6211\u5011\u90fd\u662f\u639b\u6a5f\u4eba\u3002', '\u56de\u4f86\u8a18\u5f97\u8ddf\u6211\u8aaa\uff0c\u6211\u9084\u5728\u3002', '\u639b\u6a5f\u4e00\u665a\u4e0a\uff0c\u9192\u4f86\u5347\u4e86 {n} \u7b49\uff0c\u592a\u723d\u4e86\u3002', '\u81ea\u52d5\u6253\u602a\u662f\u73fe\u4ee3\u4eba\u7684\u798f\u97f3\u3002', '\u597d\uff0c\u6211\u5728 {gmap} \u7b49\u4f60\u56de\u4f86\u3002', '\u53bb\u5427\uff0c\u56de\u4f86\u544a\u8a34\u6211\u4f60\u932f\u904e\u4e86\u4ec0\u9ebc\u3002', '\u639b\u6a5f\u7684\u6642\u5019\u6700\u6015\u88ab\u7d05\u4eba\u780d\u3002', '\u6162\u6162\u4f86\uff0c\u6211\u4e0d\u6025\u3002', '\u4f60\u639b\u6a5f\u7684\u5730\u9ede\u5b89\u5168\u55ce\uff1f{gmap} \u665a\u4e0a\u6709\u7d05\u4eba\u3002', '\u53bb\u5427\u53bb\u5427\uff0c\u56de\u4f86\u4e00\u8d77\u6253\u738b\u3002'] },
    { id: 'gossip', kw: ['\u516b\u5366', '\u807d\u8aaa', '\u807d\u8aaa\u76df', '\u807d\u8aaa\u4ed6', '\u807d\u8aaa\u4f60', '\u807d\u8aaa\u6709', '\u807d\u8aaa\u90a3', '\u771f\u7684\u5047\u7684', '\u6709\u4eba\u8aaa', '\u50b3\u8a00', '\u5167\u5e55', '\u7206\u6599', '\u5077\u5077\u8ddf\u4f60\u8aaa'],
      lines: ['\u771f\u7684\u5047\u7684\uff1f\u8aaa\u4f86\u807d\u807d\u3002', '\u6211\u4e5f\u807d\u8aaa\u4e86\uff0c{clan} \u7684\u76df\u4e3b\u8ddf\u526f\u76df\u4e3b\u5728\u51b7\u6230\u3002', '\u516b\u5366\u6642\u9593\uff01\u6211\u6700\u611b\u4e86\u3002', '\u807d\u8aaa {boss} \u6539\u7248\u5f8c\u6389\u5bf6\u7387\u8b8a\u9ad8\u4e86\uff0c\u4e0d\u77e5\u9053\u771f\u7684\u5047\u7684\u3002', '\u50b3\u8a00\u807d\u807d\u5c31\u597d\uff0c\u4e0d\u8981\u5168\u4fe1\u3002', '\u6709\u4eba\u8aaa {gmap} \u665a\u4e0a\u6703\u51fa\u73fe\u96b1\u85cf\u738b\uff0c\u6211\u4e0d\u4fe1\u3002', '\u6211\u5077\u5077\u8ddf\u4f60\u8aaa\uff0c\u6211\u5176\u5be6\u4e5f\u4e0d\u77e5\u9053\u3002', '\u9019\u500b\u516b\u5366\u6211\u65e9\u5c31\u77e5\u9053\u4e86\uff0c\u4f60\u592a\u6162\u4e86\u3002', '\u983b\u9053\u7684\u516b\u5366\u6bd4\u5287\u9084\u597d\u770b\u3002', '\u7206\u6599\u8981\u6709\u8b49\u64da\uff0c\u622a\u5716\u5462\uff1f', '\u807d\u8aaa\u6709\u4eba\u5728 {town} \u64fa\u6524\u64fa\u5230\u7d50\u5a5a\u4e86\u3002', '\u9019\u7a2e\u4e8b\u4e0d\u8981\u5728\u983b\u9053\u8b1b\uff0c\u5bc6\u6211\u5c31\u597d\u3002', '\u516b\u5366\u7684\u4f86\u6e90\u90fd\u662f\u76df\u4e3b\uff0c\u4ed6\u6700\u611b\u8b1b\u3002', '\u4f60\u5f9e\u54ea\u807d\u4f86\u7684\uff1f\u6211\u4e5f\u60f3\u77e5\u9053\u3002'] },
    { id: 'secret', kw: ['\u79d8\u5bc6', '\u4e0d\u8981\u8aaa\u51fa\u53bb', '\u53ea\u544a\u8a34\u4f60', '\u4fdd\u5bc6', '\u5077\u5077', '\u5225\u8aaa', '\u79c1\u4e0b'],
      lines: ['\u597d\uff0c\u6211\u4fdd\u8b49\u4e0d\u8aaa\u51fa\u53bb\uff08\u5728\u983b\u9053\u8aaa\uff09\u3002', '\u79d8\u5bc6\u6211\u5b88\u5f97\u4f4f\uff0c\u8ddf\u6211\u7684\u5009\u5eab\u4e00\u6a23\u3002', '\u4f60\u7684\u79d8\u5bc6\u5728\u6211\u9019\u88e1\u5f88\u5b89\u5168\u3002', '\u8aaa\u5427\uff0c\u6211\u807d\uff0c\u6211\u5634\u5f88\u7dca\u3002', '\u6211\u4e5f\u6709\u4e00\u500b\u79d8\u5bc6\uff1a\u6211\u5176\u5be6\u5f88\u6015 {mob}\u3002', '\u9019\u500b\u79d8\u5bc6\u6211\u6703\u5e36\u9032 {gmap} \u7684\u58b3\u5893\u3002', '\u53ea\u544a\u8a34\u6211\uff1f\u6211\u597d\u611f\u52d5\u3002', '\u653e\u5fc3\uff0c\u6211\u4e0d\u6703\u8aaa\uff0c\u6211\u9023\u670b\u53cb\u90fd\u6c92\u5e7e\u500b\u3002', '\u79d8\u5bc6\u4ea4\u63db\uff1a\u6211\u544a\u8a34\u4f60\u6211\u885d\u7206\u4e86\u5e7e\u6b21\u3002', '\u597d\uff0c\u6211\u5011\u4e4b\u9593\u7684\u79d8\u5bc6\u3002', '\u6211\u767c\u8a93\u4e0d\u8aaa\uff0c\u7528 {wpn} \u767c\u8a93\u3002', '\u4f60\u8aaa\uff0c\u6211\u807d\uff0c\u807d\u5b8c\u5c31\u5fd8\u3002', '\u9019\u7a2e\u4e8b\u6211\u61c2\uff0c\u4fdd\u5bc6\u5230\u5e95\u3002', '\u6211\u7684\u79d8\u5bc6\u662f\uff1a\u6211\u5176\u5be6\u4e0d\u592a\u6703\u73a9\u9019\u500b\u8077\u696d\u3002'] },
    { id: 'insult', kw: ['\u7b28\u86cb', '\u767d\u7661', '\u5ee2\u7269', '\u5f88\u83dc', '\u4f60\u597d\u83dc', '\u5783\u573e', '\u667a\u969c', '\u721b', '\u4f60\u5f88\u5f31'],
      lines: ['\u6211\u83dc\u4f46\u6211\u5feb\u6a02\u3002', '\u8b1d\u8b1d\u6307\u6559\uff0c\u6211\u6703\u7e7c\u7e8c\u83dc\u4e0b\u53bb\u3002', '\u7b28\u86cb\u4e5f\u6709\u7b28\u86cb\u7684\u751f\u5b58\u4e4b\u9053\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u6703\u54ed\u5594\u3002', '\u83dc\u662f\u4e8b\u5be6\uff0c\u4f46\u6211\u5728\u52aa\u529b\u3002', '\u597d\u5566\uff0c\u6211\u627f\u8a8d\uff0c\u6211\u525b\u525b\u64cd\u4f5c\u6709\u9ede\u721b\u3002', '\u7f75\u6211\u53ef\u4ee5\uff0c\u8acb\u6211\u5403 {food} \u5c31\u539f\u8ad2\u4f60\u3002', '\u6211\u5728 {gmap} \u88ab {mob} \u6253\u7684\u6642\u5019\uff0c\u4e5f\u662f\u9019\u6a23\u7f75\u81ea\u5df1\u3002', '\u8aaa\u6211\u83dc\uff1f\u90a3\u4f60\u5e36\u6211\u554a\u3002', '\u6bcf\u500b\u5927\u5927\u90fd\u662f\u5f9e\u83dc\u9ce5\u958b\u59cb\u7684\u3002', '\u88ab\u4f60\u9019\u9ebc\u4e00\u8aaa\uff0c\u6211\u66f4\u60f3\u8b8a\u5f37\u4e86\u3002', '\u4f60\u662f\u5728\u6fc0\u52f5\u6211\u5c0d\u5427\uff1f\u6211\u6536\u5230\u4e86\u3002', '\u5f31\u662f\u66ab\u6642\u7684\uff0c\u5634\u7832\u662f\u6c38\u4e45\u7684\u3002', '\u597d\uff0c\u6211\u8a18\u4f4f\u4e86\uff0c\u4e0b\u6b21 PK \u898b\u3002'],
      hostile: ['\u4f60\u518d\u8aaa\u4e00\u6b21\uff1f\u51fa\u4f86\u55ae\u6311\u3002', '\u5634\u5df4\u9019\u9ebc\u81ed\uff0c{gmap} \u898b\u3002', '\u6709\u7a2e\u5831\u5ea7\u6a19\uff0c\u6211\u73fe\u5728\u904e\u53bb\u3002', '\u8aaa\u5225\u4eba\u5ee2\u4e4b\u524d\u5148\u770b\u770b\u81ea\u5df1\u7684\u88dd\u5099\u3002'],
      friendly: ['\u54c8\u54c8\uff0c\u4f60\u7f75\u4eba\u90fd\u597d\u53ef\u611b\u3002', '\u597d\u5566\u597d\u5566\uff0c\u6211\u662f\u7b28\u86cb\uff0c\u4f60\u958b\u5fc3\u5c31\u597d\u3002'] },
    { id: 'trade', kw: ['\u591a\u5c11\u9322', '\u50f9\u9322', '\u6536\u8cfc', '\u4fbf\u5b9c', '\u8ce3\u6211', '\u8981\u8ce3', '\u8981\u8cb7', '\u51fa\u50f9', '\u63db\u55ce', '\u4ea4\u6613'],
      lines: ['\u50f9\u9322\u597d\u8ac7\uff0c\u770b\u4f60\u591a\u60f3\u8981\u3002', '\u4ea4\u6613\u524d\u5148\u770b\u6e05\u695a\u6578\u5b57\uff0c\u4e00\u500b\u96f6\u7684\u5dee\u5225\u5f88\u5927\u3002', '\u4f60\u8981\u8cb7\u4ec0\u9ebc\uff1f\u5148\u8aaa\u6578\u91cf\u3002', '\u4fbf\u5b9c\u6c92\u597d\u8ca8\uff0c\u597d\u8ca8\u4e0d\u4fbf\u5b9c\uff0c\u6211\u7684\u8ca8\u53c8\u8cb4\u53c8\u666e\u901a\u3002', '\u6211\u53ea\u6536\u5929\u5e63\uff0c\u4e0d\u6536\u5634\u7832\u3002', '\u63db\u53ef\u4ee5\uff0c\u4f46\u6211\u8981\u5148\u770b\u4f60\u7684\u6771\u897f\u3002', '\u4ea4\u6613\u8996\u7a97\u8981\u770b\u6e05\u695a\uff0c\u4e0d\u8981\u88ab\u6539\u5b57\u9a19\u4e86\u3002', '\u73fe\u5728\u884c\u60c5\u4e0d\u597d\uff0c\u6211\u5148\u89c0\u671b\u3002'] }
  ];
  var norm = function (s) { return String(s || '').toLowerCase().replace(/\s+/g, ''); };
  var matchIntent = function (msg) {
    var t = norm(msg); if (!t) return null;
    var best = null, bestHit = 0;
    INTENTS.forEach(function (it) {
      var hit = 0;
      it.kw.forEach(function (k) {
        k = norm(k);
        if (/^[a-z0-9]+$/.test(k)) { if (new RegExp('(^|[^a-z0-9])' + k + '($|[^a-z0-9])').test(t)) hit += k.length + 1; }
        else if (t.indexOf(k) >= 0) hit += k.length;
      });
      if (hit > bestHit) { bestHit = hit; best = it; }
    });
    return best;
  };
  var TAIL = {
    helpful: ['', '', '', '\u6709\u4e8b\u518d\u5bc6\u6211\u3002', '\u52a0\u6cb9\u3002'],
    veteran: ['', '', '', '\u5929\u5802\u5c31\u662f\u9019\u6a23\u3002', '\u5e74\u8f15\u4eba\uff0c\u6162\u6162\u4f86\u3002'],
    sarcastic: ['', '', '', '\u61c2\uff1f', '\u4e0d\u5ba2\u6c23\u3002'],
    newbie: ['', '', '', '\u563f\u563f\u3002', '\u5c0d\u5427\uff1f'],
    trader: ['', '', '', '\u6709\u751f\u610f\u518d\u627e\u6211\u3002', '\u8a18\u5f97\u4f86\u5149\u9867\u3002']
  };
  
  var GAME_FALL = { gmap: ['\u5996\u9b54\u68ee\u6797', '\u53e4\u9b6f\u4e01\u5730\u76e3', '\u50b2\u6162\u4e4b\u5854'], mob: ['\u54e5\u5e03\u6797', '\u5996\u9b54', '\u9ab7\u9acf', '\u72fc\u4eba', '\u98df\u5c4d\u9b3c'], boss: ['\u5df4\u98a8\u7279', '\u6b7b\u4ea1\u9a0e\u58eb', '\u51b0\u4e4b\u5973\u738b', '\u4f0a\u4f5b\u5229\u7279'], wpn: ['\u96d9\u624b\u528d', '\u6b66\u58eb\u5200', '\u9577\u5f13'], town: ['\u5947\u5ca9', '\u53e4\u9b6f\u4e01\u6751\u838a', '\u9280\u9a0e\u58eb\u6751\u838a', '\u8aaa\u8a71\u4e4b\u5cf6'], food: ['\u96de\u6392', '\u6ce1\u9eb5', '\u73cd\u5976', '\u9e7d\u9165\u96de', '\u6ef7\u5473', '\u725b\u8089\u9eb5'] };
  var gamePool = null;
  var getGamePool = function () {
    if (gamePool) return gamePool;
    var o = { mob: [], boss: [], wpn: [], town: [], gmap: [], food: GAME_FALL.food };
    try { var seen = {}; Object.keys(DB.mobs || {}).forEach(function (k) { var m = DB.mobs[k]; if (!m || !m.n || seen[m.n] || m.trollPlayer || m.race === '\u5efa\u7bc9' || /\u6e2c\u8a66|\u6728\u4eba|\u4eba\u5076|\u7a3b\u8349/.test(m.n)) return; seen[m.n] = 1; (m.boss ? o.boss : o.mob).push(m.n); }); } catch (e) {}
    try { Object.keys(DB.items || {}).forEach(function (k) { var d = DB.items[k]; if (d && d.n && d.type === 'wpn' && !/\u6e2c\u8a66|GM/.test(d.n)) o.wpn.push(d.n); }); } catch (e) {}
    try { MAP_REGIONS.forEach(function (r) { (r.maps || []).forEach(function (m) { if (m && m.t) (/^town_/.test(m.v) ? o.town : o.gmap).push(m.t); }); }); } catch (e) {}
    ['mob', 'boss', 'wpn', 'town', 'gmap'].forEach(function (k) { if (o[k].length < 3) o[k] = GAME_FALL[k]; });
    return (gamePool = o);
  };
  var fillGame = function (s) {
    if (!/\{(mob|boss|wpn|town|food|gmap)\}/.test(s)) return s;
    var g = getGamePool();
    return s.replace(/\{(mob|boss|wpn|town|food|gmap)\}/g, function (_, k) { var l = g[k]; return l[Math.floor(Math.random() * l.length)]; });
  };
  var intentLine = function (it, npc, mood, noTail, text) {
    var pool = it.lines;
    try { var sb = it.sub && text ? it.sub(norm(text)) : ''; if (sb && it[sb]) pool = it[sb]; } catch (e) {}
    if (mood === 'hostile' && it.hostile && Math.random() < 0.6) pool = it.hostile;
    else if (mood === 'friendly' && it.friendly && Math.random() < 0.6) pool = it.friendly;
    var raw = fresh(pool);
    if (me().town || !me().map) raw = raw.replace(/\{map\}/g, '{gmap}');   
    var line = fillGame(fill(raw, npc));
    var tail = noTail ? '' : fresh(TAIL[(npc && npc.persona) || 'helpful'] || TAIL.helpful);
    if (tail && !/[\u3002\uff01\uff1f!?\uff09]$/.test(line)) line += '\u3002';
    return line + tail;
  };
  var SOCIAL = { boss: 1, levelup: 1, death: 1, lucky: 1, bored: 1, angry: 1, happy: 1, sport: 1, drink: 1, travel: 1, payday: 1, afk: 1, gossip: 1, secret: 1, insult: 1, thanks: 1, sorry: 1, sleep: 1, study: 1, pet: 1, music: 1, sick: 1, holiday: 1, team: 1, othergame: 1, greet: 1, night: 1, pk: 1, war: 1, joke: 1, meme: 1, money: 1, love: 1, sad: 1, who: 1, food: 1, old: 1, praise: 1, enhance: 1 };
  var isGameQuestion = function (msg) {
    try { if (/(\u6b66\u5668|\u88dd\u5099)/.test(msg) && /(\u6700\u5f37|\u6700\u597d|\u63a8\u85a6|\u597d\u7528)/.test(msg)) return true; } catch (e) {}
    try { var tp = (typeof _wcMatchTopic === 'function') ? _wcMatchTopic(msg) : null; if (tp && typeof tp.gen === 'function' && (tp.gen(msg) || []).length) return true; } catch (e) {}
    return false;
  };

  
  var mapNameOf = function (key) {
    try { var out = ''; MAP_REGIONS.forEach(function (r) { (r.maps || []).forEach(function (m) { if (m.v === key) out = m.t; }); }); return out; } catch (e) { return ''; }
  };
  var me = function () {
    var o = { name: '\u4f60', lv: 1, cls: '\u4f60\u7684\u8077\u696d', map: '', town: false };
    try { o.name = player.name || '\u4f60'; o.lv = player.lv || 1; o.cls = (typeof _wcClsName === 'function') ? _wcClsName(player.cls) : (player.cls || o.cls); } catch (e) {}
    try { var k = mapState.current; o.town = /^town_/.test(String(k)); o.map = mapNameOf(k) || ''; } catch (e) {}
    return o;
  };
  var npcLv = function (npc) { var m = me(); return Math.max(1, Math.min(99, m.lv + (Number(npc && npc.levelOffset) || 0))); };
  
  var quote = function (msg) {
    var q = String(msg || '').replace(/\s+/g, ' ').trim().replace(/[\u3002\uff01\uff1f!?.,\uff0c~\uff5e\u2026\u3001]+$/g, '');
    if (!q) return '';
    var parts = q.split(/[\uff0c,\u3002\uff01!\uff1f?\uff1b;]/).filter(function (s) { return s.trim(); });
    if (parts.length > 1) q = parts[parts.length - 1].trim() || q;
    if (q.length > 12) q = q.slice(0, 10) + '\u2026';
    return q;
  };
  var isQuestion = function (msg) { return /[?\uff1f]|\u55ce|\u5462$|\u4ec0\u9ebc|\u600e\u9ebc|\u70ba\u4ec0\u9ebc|\u70ba\u4f55|\u662f\u4e0d\u662f|\u6709\u6c92\u6709|\u8981\u4e0d\u8981|\u6703\u4e0d\u6703|\u80fd\u4e0d\u80fd|\u54ea/.test(String(msg || '')); };
  var YES = /^(\u597d|\u597d\u554a|\u597d\u5594|\u597d\u5440|\u597d\u7684|\u53ef\u4ee5|\u8981|\u5c0d|\u5c0d\u554a|\u662f|\u662f\u554a|\u55ef|\u55ef\u55ef|\u6069|ok|okay|\u7576\u7136|\u8d70|\u4f86|\u4f86\u554a|\u6c92\u554f\u984c|\u884c|\u597d\u54c7|\u597d\u8036|\u8b9a|\u885d|\+1|\u60f3|\u6709|\u807d\u904e|\u597d\u7b11)[\u554a\u5594\u5440\u8036\u7684\u5427\u5566\u4e86\uff5e~!\uff01\u3002.]*$/i;
  var NO = /^(\u4e0d|\u4e0d\u8981|\u6c92\u6709|\u6c92|\u7b97\u4e86|\u514d\u4e86|\u4e0d\u7528|no|\u624d\u4e0d|\u4e0d\u60f3|\u4e0d\u884c|\u4e0b\u6b21|\u9084\u597d|\u4e0d\u597d\u7b11|\u6c92\u807d\u904e)[\u554a\u5594\u5440\u8036\u7684\u5427\u5566\u4e86\uff5e~!\uff01\u3002.]*$/i;
  
  var FOLLOW = {
    greet: { q: ['\u4eca\u5929\u6253\u5f97\u600e\u6a23\uff1f', '\u4f60\u5728\u54ea\u88e1\u7df4\u529f\uff1f', '\u4eca\u5929\u6709\u51fa\u597d\u6771\u897f\u55ce\uff1f'], yes: ['\u4e0d\u932f\u5594\uff0c\u7e7c\u7e8c\u4fdd\u6301\uff01', '\u8b9a\uff0c\u4eca\u5929\u904b\u6c23\u7ad9\u5728\u4f60\u9019\u908a\u3002'], no: ['\u6c92\u95dc\u4fc2\uff0c\u639b\u6a5f\u5c31\u662f\u9019\u6a23\uff0c\u660e\u5929\u518d\u4f86\u3002', '\u6211\u4e5f\u662f\uff0c\u4eca\u5929\u7684\u738b\u90fd\u5728\u8eb2\u6211\u3002'] },
    pk: { q: ['\u4f60\u78ba\u5b9a\uff1f\u8981\u6211\u5831\u5ea7\u6a19\u55ce\uff1f', '\u8981\u4e0d\u8981\u7d04\u500b\u6642\u9593\uff1f', '\u4f60\u7d05\u6c34\u5e36\u5920\u4e86\u55ce\uff1f'], yes: ['\u597d\uff0c{map}\u898b\uff0c\u8ab0\u4e0d\u4f86\u8ab0\u5b6c\u3002', '\u884c\uff0c\u6211\u73fe\u5728\u5c31\u904e\u53bb\uff0c\u5225\u8dd1\u3002', '\u6709\u7a2e\uff0c\u6211\u6b23\u8cde\u4f60\uff0c\u7b49\u7b49\u898b\u3002'], no: ['\u90a3\u5c31\u662f\u5b6c\u4e86\uff0c\u6211\u622a\u5716\u3002', '\u4e0d\u6562\u5c31\u8aaa\u4e0d\u6562\u561b\uff0c\u6c92\u4eba\u7b11\u4f60\uff08\u6211\u6703\u7b11\uff09\u3002', '\u597d\u5566\uff0c\u4e0b\u6b21\u518d\u8aaa\uff0c\u6211\u4e5f\u61f6\u5f97\u52d5\u3002'] },
    war: { q: ['\u4f60\u5011\u76df\u4eca\u665a\u6709\u8981\u6253\u55ce\uff1f', '\u4f60\u5011\u76df\u4e3b\u662f\u8ab0\uff1f\u53eb\u4ed6\u51fa\u4f86\u8ac7\u3002', '\u8981\u4e0d\u8981\u4f86\u6211\u5011\u9019\u908a\u5e6b\u5fd9\uff1f'], yes: ['\u597d\uff0c\u6211\u56de\u53bb\u8ddf\u76df\u4e3b\u8aaa\uff0c\u4eca\u665a\u898b\u771f\u7ae0\u3002', '\u6709\u4f60\u9019\u53e5\u8a71\u5c31\u5920\u4e86\uff0c\u57ce\u9580\u53e3\u898b\u3002'], no: ['\u90a3\u5c31\u5148\u548c\u5e73\u4e00\u9663\u5b50\uff0c\u7b49\u4f60\u5011\u6e96\u5099\u597d\u3002', '\u55ef\uff0c\u4e0d\u6253\u4e5f\u597d\uff0c\u5927\u5bb6\u90fd\u8981\u7df4\u529f\u3002'] },
    joke: { q: ['\u597d\u7b11\u55ce\uff1f', '\u8981\u4e0d\u8981\u518d\u807d\u4e00\u500b\uff1f', '\u9019\u500b\u4f60\u807d\u904e\u55ce\uff1f'], yes: ['\u90a3\u6211\u518d\u4f86\u4e00\u500b\uff1a', '\u597d\uff0c\u89c0\u773e\u5f88\u6367\u5834\uff0c\u518d\u4e00\u500b\uff1a'], no: ['\u597d\u5427\uff0c\u6211\u7684\u5e7d\u9ed8\u611f\u53ef\u80fd\u8981\u518d\u885d\u4e00\u4e0b\u3002', '\u6c92\u95dc\u4fc2\uff0c\u51b7\u7b11\u8a71\u672c\u4f86\u5c31\u662f\u7d66\u81ea\u5df1\u7b11\u7684\u3002'] },
    money: { q: ['\u4f60\u7f3a\u591a\u5c11\uff1f', '\u4f60\u6700\u8fd1\u90fd\u5728\u5e79\u561b\u628a\u9322\u82b1\u5149\uff1f'], yes: ['\u2026\u2026\u6211\u770b\u4e00\u4e0b\u5009\u5eab\uff0c\u597d\u50cf\u771f\u7684\u6c92\u6709\u3002', '\u90a3\u4f60\u5148\u53bb\u6253\u602a\uff0c\u9322\u662f\u6253\u51fa\u4f86\u7684\u3002'], no: ['\u90a3\u5c31\u597d\uff0c\u81ea\u5df1\u7684\u9322\u81ea\u5df1\u8cfa\u6700\u5b89\u5fc3\u3002', '\u4e0d\u7f3a\u5c31\u597d\uff0c\u5687\u6211\u4e00\u8df3\u3002'] },
    love: { q: ['\u4f60\u662f\u8a8d\u771f\u7684\u55ce\uff1f', '\u90a3\u4f60\u8981\u5148\u8ddf\u6211\u7d44\u968a\u55ce\uff1f', '\u4f60\u5c0d\u6bcf\u500b\u4eba\u90fd\u9019\u6a23\u8b1b\u5427\uff1f'], yes: ['\u2026\u2026\u597d\u5566\uff0c\u90a3\u6211\u5011\u5148\u5f9e\u4e00\u8d77\u6253\u738b\u958b\u59cb\u3002', '\u4f60\u9019\u6a23\u6211\u6703\u5bb3\u7f9e\u6b38\uff0c\u7b49\u7b49\u7d44\u968a\u3002'], no: ['\u6211\u5c31\u77e5\u9053\uff0c\u4f60\u5728\u73a9\u6211\u3002', '\u597d\u96aa\uff0c\u6211\u5dee\u9ede\u7576\u771f\u4e86\u3002'] },
    enhance: { q: ['\u4f60\u73fe\u5728\u885d\u5230\u5e7e\u4e86\uff1f', '\u8981\u4e0d\u8981\u6211\u5e6b\u4f60\u96c6\u6c23\uff1f', '\u885d\u4e4b\u524d\u6709\u62dc\u62dc\u55ce\uff1f'], yes: ['\u96c6\u6c23\uff01\u795d\u4f60\u4e00\u6b21\u5c31\u4e0a\uff01', '\u597d\uff0c\u6211\u966a\u4f60\u4e00\u8d77\u7dca\u5f35\u3002'], no: ['\u4e0d\u885d\u4e5f\u597d\uff0c\u4fdd\u4f4f\u73fe\u5728\u7684\u6700\u5be6\u5728\u3002', '\u90a3\u4f60\u6bd4\u6211\u7406\u667a\u591a\u4e86\u3002'] },
    sad: { q: ['\u8981\u4e0d\u8981\u8aaa\u8aaa\u767c\u751f\u4ec0\u9ebc\u4e8b\uff1f', '\u8981\u4e0d\u8981\u4e00\u8d77\u53bb\u6253\u500b\u738b\u8f49\u63db\u5fc3\u60c5\uff1f', '\u4eca\u5929\u662f\u4e0d\u662f\u5f88\u7d2f\uff1f'], yes: ['\u6211\u5728\u807d\uff0c\u6162\u6162\u8aaa\u3002', '\u8d70\uff0c\u6211\u5e36\u4f60\u53bb\u6253\uff0c\u6253\u5b8c\u5fc3\u60c5\u6703\u597d\u4e00\u9ede\u3002', '\u8f9b\u82e6\u4e86\uff0c\u7b49\u7b49\u65e9\u9ede\u4f11\u606f\u3002'], no: ['\u597d\uff0c\u4e0d\u60f3\u8aaa\u4e5f\u6c92\u95dc\u4fc2\uff0c\u6211\u5728\u9019\u88e1\u3002', '\u90a3\u5c31\u5b89\u975c\u639b\u6a5f\uff0c\u6211\u966a\u4f60\u3002'] },
    who: { q: ['\u4f60\u5462\uff1f\u4f60\u662f\u8ab0\uff1f', '\u4f60\u73a9\u591a\u4e45\u4e86\uff1f'], yes: ['\u54c8\u54c8\u597d\uff0c\u4ee5\u5f8c\u591a\u591a\u6307\u6559\u3002'], no: ['\u795e\u79d8\uff0c\u6211\u559c\u6b61\u3002'] },
    recruit: { q: ['\u4f60\u8981\u52a0\u55ce\uff1f', '\u4f60\u5e73\u5e38\u5e7e\u9ede\u4e0a\u7dda\uff1f'], yes: ['\u597d\uff0c\u6211\u8ddf\u76df\u4e3b\u8aaa\u4e00\u8072\uff0c\u7b49\u7b49\u9080\u4f60\u3002', '\u6b61\u8fce\uff01\u8a18\u5f97\u5e36\u7d05\u6c34\u5831\u5230\u3002'], no: ['\u597d\u5427\uff0c\u60f3\u52a0\u96a8\u6642\u5bc6\u6211\u3002', '\u6c92\u95dc\u4fc2\uff0c\u6563\u4eba\u4e5f\u5f88\u81ea\u7531\u3002'] },
    food: { q: ['\u4f60\u5403\u4e86\u6c92\uff1f', '\u8981\u4e0d\u8981\u4e00\u8d77\u53eb\u5916\u9001\uff1f'], yes: ['\u597d\uff0c\u96de\u6392\u4e0d\u5207\u4e0d\u8fa3\uff0c\u4f60\u8acb\u3002', '\u90a3\u6211\u5148\u53bb\u5012\u98f2\u6599\uff0c\u7b49\u7b49\u56de\u4f86\u3002'], no: ['\u5feb\u53bb\u5403\uff0c\u639b\u6a5f\u4e0d\u6703\u8dd1\u3002', '\u4e0d\u5403\u6703\u6c92\u529b\u6c23\u6253\u738b\u5594\u3002'] },
    old: { q: ['\u4f60\u4ee5\u524d\u4e5f\u73a9\u904e\u55ce\uff1f', '\u4f60\u662f\u54ea\u4e00\u5e74\u958b\u59cb\u73a9\u7684\uff1f'], yes: ['\u90a3\u6211\u5011\u90fd\u662f\u8001\u4eba\u4e86\uff0c\u63e1\u624b\u3002', '\u96e3\u602a\u4f60\u8b1b\u8a71\u6709\u4e00\u7a2e\u8001\u73a9\u5bb6\u7684\u5473\u9053\u3002'], no: ['\u90a3\u4f60\u932f\u904e\u4e86\u4e00\u500b\u5f88\u71b1\u8840\u7684\u5e74\u4ee3\u3002', '\u6c92\u95dc\u4fc2\uff0c\u73fe\u5728\u4e00\u8d77\u5275\u9020\u56de\u61b6\u3002'] },
    praise: { q: ['\u4f60\u4e5f\u5f88\u5f37\u5427\uff1f', '\u4f60\u662f\u4e0d\u662f\u5728\u5077\u5b78\u6211\uff1f'], yes: ['\u6211\u5c31\u77e5\u9053\uff0c\u5f37\u8005\u90fd\u4f4e\u8abf\u3002'], no: ['\u592a\u8b19\u865b\u4e86\uff0c\u4e0b\u6b21\u4e00\u8d77\u6253\u738b\u770b\u770b\u3002'] },
    trade: { q: ['\u4f60\u8981\u591a\u5c11\u500b\uff1f', '\u4f60\u51fa\u591a\u5c11\uff1f'], yes: ['\u597d\uff0c\u7b49\u7b49\u958b\u4ea4\u6613\u8996\u7a97\uff0c\u6578\u5b57\u770b\u6e05\u695a\u3002'], no: ['\u90a3\u5c31\u5148\u4e0d\u6025\uff0c\u884c\u60c5\u518d\u770b\u770b\u3002'] },
    night: { q: ['\u660e\u5929\u5e7e\u9ede\u4e0a\uff1f'], yes: ['\u597d\uff0c\u660e\u5929\u898b\uff01'], no: ['\u597d\u5594\uff0c\u597d\u597d\u4f11\u606f\u3002'] },
    weather: { q: ['\u4f60\u90a3\u908a\u4e5f\u9019\u6a23\u55ce\uff1f', '\u4f60\u6709\u958b\u51b7\u6c23\u55ce\uff1f'], yes: ['\u540c\u75c5\u76f8\u6190\uff0c\u4e00\u8d77\u639b\u6a5f\u6490\u904e\u53bb\u3002'], no: ['\u7fa8\u6155\uff0c\u4f60\u90a3\u908a\u5929\u6c23\u6bd4\u8f03\u597d\u3002'] },
    meme: { q: ['\u4f60\u4e5f\u88ab\u9019\u500b\u6897\u6d17\u8166\u4e86\u55ce\uff1f', '\u9084\u6709\u4ec0\u9ebc\u65b0\u6897\uff1f\u6559\u6211\u3002'], yes: ['\u6211\u5011\u90fd\u662f\u7db2\u8def\u7684\u53d7\u5bb3\u8005\u3002', '\u90a3\u6211\u5011\u662f\u8ff7\u56e0\u5144\u5f1f\u4e86\u3002'], no: ['\u90a3\u4f60\u7684\u62b5\u6297\u529b\u6bd4\u6211\u5f37\u3002', '\u597d\u5427\uff0c\u53ef\u80fd\u662f\u6211\u592a\u611b\u6ed1\u8106\u4e86\u3002'] },
    thanks: { q: ['\u4eca\u5929\u6709\u6536\u7a6b\u55ce\uff1f'], yes: ['\u8b9a\uff0c\u90a3\u5c31\u503c\u5f97\u4e86\u3002'], no: ['\u6c92\u95dc\u4fc2\uff0c\u660e\u5929\u518d\u4f86\u3002'] },
    sleep: { q: ['\u4f60\u660e\u5929\u8981\u65e9\u8d77\u55ce\uff1f', '\u8981\u4e0d\u8981\u5148\u53bb\u7761\uff1f'], yes: ['\u90a3\u5feb\u53bb\u7761\uff0c\u4e0d\u8981\u518d\u804a\u4e86\uff01', '\u597d\uff0c\u665a\u5b89\uff0c\u660e\u5929\u898b\u3002'], no: ['\u90a3\u5c31\u518d\u639b\u4e00\u4e0b\uff0c\u4e0d\u8981\u592a\u665a\u3002', '\u597d\u5427\uff0c\u591c\u8c93\u5b50\u3002'] },
    study: { q: ['\u4f5c\u696d\u5beb\u5b8c\u4e86\u55ce\uff1f', '\u4f60\u8b80\u4ec0\u9ebc\u79d1\u7cfb\uff1f'], yes: ['\u8b9a\uff0c\u90a3\u53ef\u4ee5\u5b89\u5fc3\u73a9\u4e86\u3002', '\u597d\u53b2\u5bb3\uff0c\u6211\u4ee5\u524d\u6700\u6015\u90a3\u500b\u3002'], no: ['\u90a3\u4f60\u9084\u5728\u9019\u88e1\uff01\u5feb\u53bb\u5beb\uff01', '\u597d\u5427\uff0c\u908a\u73a9\u908a\u5beb\u4e5f\u662f\u4e00\u7a2e\u6280\u80fd\u3002'] },
    pet: { q: ['\u4f60\u990a\u7684\u662f\u8c93\u9084\u662f\u72d7\uff1f', '\u7260\u53eb\u4ec0\u9ebc\u540d\u5b57\uff1f'], yes: ['\u597d\u53ef\u611b\uff0c\u4e0b\u6b21\u62cd\u7d66\u6211\u770b\u3002'], no: ['\u90a3\u4f60\u8003\u616e\u990a\u4e00\u96bb\u55ce\uff1f'] },
    music: { q: ['\u4f60\u6700\u8fd1\u90fd\u807d\u4ec0\u9ebc\uff1f', '\u8981\u4e0d\u8981\u63a8\u85a6\u6211\u4e00\u9996\uff1f'], yes: ['\u597d\uff0c\u6211\u53bb\u807d\u807d\u770b\u3002'], no: ['\u597d\u5427\uff0c\u90a3\u6211\u7e7c\u7e8c\u807d\u6751\u838a\u97f3\u6a02\u3002'] },
    sick: { q: ['\u6709\u53bb\u770b\u91ab\u751f\u55ce\uff1f', '\u8981\u4e0d\u8981\u5148\u53bb\u4f11\u606f\uff1f'], yes: ['\u90a3\u5c31\u597d\uff0c\u591a\u4f11\u606f\u3002', '\u5feb\u53bb\uff0c\u89d2\u8272\u6211\u5e6b\u4f60\u9867\u3002'], no: ['\u9084\u662f\u53bb\u770b\u4e00\u4e0b\u6bd4\u8f03\u597d\u3002', '\u5225\u786c\u6490\u5594\u3002'] },
    holiday: { q: ['\u4f60\u6709\u4ec0\u9ebc\u8a08\u756b\u55ce\uff1f', '\u8981\u4e0d\u8981\u4e00\u8d77\u4e0a\u7dda\u904e\u7bc0\uff1f'], yes: ['\u597d\u554a\uff0c\u5230\u6642\u5019 {town} \u898b\u3002'], no: ['\u4e5f\u597d\uff0c\u597d\u597d\u966a\u5bb6\u4eba\u3002'] },
    team: { q: ['\u4f60\u73fe\u5728\u5e7e\u7b49\uff1f', '\u4f60\u5728\u54ea\u5f35\u5716\uff1f'], yes: ['\u597d\uff0c\u7b49\u7b49\u958b\u968a\u4f0d\u3002'], no: ['\u6c92\u95dc\u4fc2\uff0c\u6211\u904e\u53bb\u627e\u4f60\u3002'] },
    othergame: { q: ['\u4f60\u6700\u8fd1\u9084\u5728\u73a9\u4ec0\u9ebc\uff1f', '\u4f60\u89ba\u5f97\u54ea\u500b\u6bd4\u8f03\u597d\u73a9\uff1f'], yes: ['\u6211\u4e5f\u662f\uff0c\u6700\u5f8c\u9084\u662f\u56de\u4f86\u9019\u88e1\u3002'], no: ['\u90a3\u4e0b\u6b21\u63a8\u85a6\u6211\u4e00\u500b\u3002'] },
    boss: { q: ['\u4f60\u8981\u4e00\u8d77\u6253\u55ce\uff1f', '\u4f60\u6253\u904e\u5e7e\u6b21\u738b\u4e86\uff1f'], yes: ['\u597d\uff0c\u7b49\u7b49\u958b\u968a\u4f0d\u3002', '\u53b2\u5bb3\uff0c\u4e0b\u6b21\u5e36\u6211\u3002'], no: ['\u6c92\u95dc\u4fc2\uff0c\u4e0b\u6b21\u518d\u7d04\u3002'] },
    levelup: { q: ['\u4f60\u73fe\u5728\u5728\u54ea\u7df4\uff1f', '\u5361\u7b49\u591a\u4e45\u4e86\uff1f'], yes: ['\u52a0\u6cb9\uff0c\u5feb\u4e86\u3002'], no: ['\u90a3\u5c31\u6162\u6162\u4f86\u3002'] },
    death: { q: ['\u8981\u4e0d\u8981\u6211\u53bb\u5e6b\u4f60\uff1f', '\u662f\u88ab\u8ab0\u6bba\u7684\uff1f'], yes: ['\u597d\uff0c\u5831\u5ea7\u6a19\uff0c\u6211\u904e\u53bb\u3002'], no: ['\u597d\u5427\uff0c\u5c0f\u5fc3\u4e00\u9ede\u3002'] },
    lucky: { q: ['\u622a\u5716\u4e86\u55ce\uff1f', '\u8981\u62ff\u53bb\u8ce3\u55ce\uff1f'], yes: ['\u8b9a\uff0c\u7d66\u6211\u770b\uff01'], no: ['\u7559\u8457\u4e5f\u597d\uff0c\u7d00\u5ff5\u3002'] },
    bored: { q: ['\u8981\u4e0d\u8981\u4e00\u8d77\u53bb\u6253\u602a\uff1f', '\u8981\u807d\u7b11\u8a71\u55ce\uff1f'], yes: ['\u8d70\uff01', '\u597d\uff0c\u6211\u60f3\u4e00\u500b\u3002'], no: ['\u90a3\u5c31\u7e7c\u7e8c\u767c\u5446\u5427\u3002'] },
    angry: { q: ['\u8981\u4e0d\u8981\u8aaa\u8aaa\u770b\uff1f', '\u8981\u6211\u5e6b\u4f60\u55c6\u56de\u53bb\u55ce\uff1f'], yes: ['\u6211\u5728\u807d\u3002', '\u597d\uff0c\u5831\u540d\u5b57\u3002'], no: ['\u597d\uff0c\u90a3\u5148\u51b7\u975c\u4e00\u4e0b\u3002'] },
    happy: { q: ['\u767c\u751f\u4ec0\u9ebc\u597d\u4e8b\uff1f'], yes: ['\u5feb\u8aaa\u5feb\u8aaa\uff01'], no: ['\u597d\u5427\uff0c\u4f60\u958b\u5fc3\u5c31\u597d\u3002'] },
    sport: { q: ['\u4f60\u90fd\u505a\u4ec0\u9ebc\u904b\u52d5\uff1f'], yes: ['\u597d\u5065\u5eb7\uff0c\u6211\u8981\u5b78\u3002'], no: ['\u90a3\u6211\u5011\u4e00\u8d77\u7576\u6c99\u767c\u65cf\u3002'] },
    drink: { q: ['\u4f60\u559d\u4ec0\u9ebc\uff1f'], yes: ['\u6211\u4e5f\u8981\u4e00\u676f\u3002'], no: ['\u90a3\u559d\u6c34\u5427\uff0c\u6700\u5065\u5eb7\u3002'] },
    travel: { q: ['\u8981\u53bb\u54ea\u88e1\uff1f', '\u53bb\u5e7e\u5929\uff1f'], yes: ['\u597d\u7fa8\u6155\uff0c\u73a9\u5f97\u958b\u5fc3\uff01'], no: ['\u597d\u5427\uff0c\u4fdd\u5bc6\u4e5f\u884c\u3002'] },
    payday: { q: ['\u8981\u8cb7\u4ec0\u9ebc\uff1f'], yes: ['\u4e0d\u8981\u62ff\u53bb\u885d\u88dd\u5594\uff01'], no: ['\u5b58\u8d77\u4f86\u4e5f\u597d\u3002'] },
    afk: { q: ['\u8981\u53bb\u591a\u4e45\uff1f'], yes: ['\u597d\uff0c\u6211\u7b49\u4f60\u3002'], no: ['\u6162\u6162\u4f86\u3002'] },
    gossip: { q: ['\u4f60\u5f9e\u54ea\u807d\u4f86\u7684\uff1f', '\u9084\u6709\u5225\u7684\u516b\u5366\u55ce\uff1f'], yes: ['\u5feb\u8aaa\uff01'], no: ['\u597d\u5427\uff0c\u4e0b\u6b21\u518d\u5206\u4eab\u3002'] },
    secret: { q: ['\u9084\u6709\u5225\u7684\u79d8\u5bc6\u55ce\uff1f'], yes: ['\u6211\u6d17\u8033\u606d\u807d\u3002'], no: ['\u597d\uff0c\u6211\u4e0d\u554f\u4e86\u3002'] },
    insult: { q: ['\u4f60\u662f\u4e0d\u662f\u5f88\u5f37\uff1f', '\u8981\u4e0d\u8981\u55ae\u6311\u770b\u770b\uff1f'], yes: ['\u597d\uff0c{gmap} \u898b\u3002'], no: ['\u90a3\u5c31\u5225\u55c6\u4e86\uff0c\u4e00\u8d77\u6253\u602a\u5427\u3002'] },
    open: { q: ['\u4f60\u600e\u9ebc\u6703\u7a81\u7136\u60f3\u8b1b\u9019\u500b\uff1f', '\u7136\u5f8c\u5462\uff1f', '\u4f60\u89ba\u5f97\u5462\uff1f', '\u9019\u662f\u771f\u7684\u55ce\uff1f'], yes: ['\u539f\u4f86\u5982\u6b64\uff0c\u6211\u61c2\u4e86\u3002', '\u55ef\u55ef\uff0c\u6211\u4e5f\u9019\u6a23\u89ba\u5f97\u3002'], no: ['\u597d\u5427\uff0c\u90a3\u5c31\u7576\u6211\u6c92\u554f\u3002', '\u5594\uff5e\u9019\u6a23\u554a\u3002'] }
  };
  var REACT = {
    neutral: ['\u300c{q}\u300d\uff1f', '\u4f60\u8aaa\u300c{q}\u300d\u5594\uff0c', '\u7b49\u7b49\uff0c\u300c{q}\u300d\uff1f', '\u770b\u5230\u4f60\u8aaa\u300c{q}\u300d\uff0c', '\u300c{q}\u300d\u554a\u2026\u2026'],
    friendly: ['\u54c8\u54c8\uff0c\u300c{q}\u300d\uff0c', '{q}\uff5e\u597d\u5566\uff0c', '\u6b38\u4f60\u8aaa\u300c{q}\u300d\u6211\u597d\u958b\u5fc3\uff0c'],
    hostile: ['\u300c{q}\u300d\uff1f\u4f60\u518d\u8aaa\u4e00\u6b21\u3002', '\u4f60\u8aaa\u300c{q}\u300d\uff1f', '\u597d\u5594\uff0c\u300c{q}\u300d\u662f\u5427\uff0c'],
    hostileSoft: ['\u300c{q}\u300d\u2026\u2026', '\u4f60\u8aaa\u300c{q}\u300d\u2026\u2026', '\u6b38\u2026\u2026\u300c{q}\u300d\uff1f']
  };
  var reactPool = function (mood, persona) { if (mood === 'hostile' && (persona === 'newbie' || persona === 'helpful')) return REACT.hostileSoft; return REACT[mood] || REACT.neutral; };
  var CONTEXT = {
    pk: ['\u4f60\u624d {lv} \u7b49\u8036\uff0c', '\u4f60\u4e00\u500b{cls}\u4e5f\u6562\u7d04\uff1f', '\u6211 {nlv} \u7b49\uff0c\u4f60 {lv} \u7b49\uff0c\u4f60\u78ba\u5b9a\uff1f'],
    enhance: ['\u4f60\u90a3\u500b{cls}\u7684\u6b66\u5668\u9084\u597d\u55ce\uff1f', '{lv} \u7b49\u5c31\u5728\u885d\u4e86\uff1f'],
    sad: ['{name}\uff0c', '{name}\uff0c\u62b1\u4e00\u500b\uff0c'],
    greet: ['{name}\uff5e', '\u55e8 {name}\uff0c'],
    where: ['\u4f60\u73fe\u5728\u5728{map}\u5427\uff1f', '{map}\u4eca\u5929\u4eba\u591a\u55ce\uff1f'],
    recruit: ['{lv} \u7b49\u7684{cls}\u6211\u5011\u5f88\u7f3a\uff0c'],
    night: ['{name}\uff0c']
  };
  var OPEN = {
    q: ['\u9019\u554f\u984c\u597d\u96e3\uff0c\u6211\u60f3\u4e00\u4e0b\u2026\u2026\u6211\u89ba\u5f97\u8981\u770b\u60c5\u6cc1\u3002', '\u4f60\u554f\u6211\u6211\u4e5f\u4e0d\u77e5\u9053\u8036\uff0c\u4f60\u89ba\u5f97\u5462\uff1f', '\u8aaa\u771f\u7684\u6211\u6c92\u60f3\u904e\u9019\u500b\u554f\u984c\u3002', '\u55ef\u2026\u2026\u6211\u7684\u7b54\u6848\u662f\uff1a\u770b\u5fc3\u60c5\u3002', '\u9019\u7a2e\u4e8b\u60c5\u554f\u5929\u5802\u4eba\u5c31\u5c0d\u4e86\uff0c\u6211\u5011\u4ec0\u9ebc\u90fd\u4e0d\u61c2\u4f46\u4ec0\u9ebc\u90fd\u6562\u8b1b\u3002', '\u554f\u5f97\u597d\uff0c\u6211\u4e5f\u60f3\u77e5\u9053\u3002', '\u6211\u89ba\u5f97\u662f\uff0c\u4f46\u6211\u4e0d\u78ba\u5b9a\uff0c\u4f60\u4e0d\u8981\u5168\u4fe1\u3002', '\u6211\u731c\u4e0d\u662f\uff0c\u4e0d\u904e\u6211\u7684\u76f4\u89ba\u901a\u5e38\u5f88\u4e0d\u6e96\u3002'],
    s: ['\u539f\u4f86\u5982\u6b64\uff0c\u6211\u7b2c\u4e00\u6b21\u807d\u4f60\u8aaa\u9019\u500b\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u597d\u50cf\u6709\u9ede\u61c2\u4e86\u3002', '\u6709\u9053\u7406\uff0c\u639b\u6a5f\u7684\u6642\u5019\u90fd\u5728\u60f3\u9019\u4e9b\u55ce\uff1f', '\u55ef\uff0c\u6211\u6709\u5728\u807d\u3002', '\u4f60\u4eca\u5929\u8a71\u597d\u591a\uff0c\u6211\u559c\u6b61\u3002', '\u9019\u500b\u6211\u5012\u662f\u6c92\u60f3\u904e\u3002', '\u807d\u8d77\u4f86\u4f60\u4eca\u5929\u904e\u5f97\u5f88\u7cbe\u5f69\u3002', '\u771f\u7684\u5047\u7684\uff0c\u8aaa\u8a73\u7d30\u4e00\u9ede\u3002', '\u54c8\u54c8\uff0c\u4f60\u5f88\u6709\u8da3\u6b38\u3002', '\u597d\uff0c\u6211\u8a18\u4e0b\u4f86\u4e86\u3002']
  };
  
  var MORE_LINES = {
    greet: ['\u55e8\u55e8\uff0c\u4eca\u5929\u4e5f\u4f86\u5831\u5230\u5566\u3002', '\u5b89\u5b89\uff0c\u4f60\u4eca\u5929\u4e0a\u7dda\u5f97\u6bd4\u8f03\u65e9\u5594\u3002', '\u54c8\u56c9\uff0c\u525b\u597d\u6211\u4e5f\u7121\u804a\uff0c\u804a\u804a\u5427\u3002', '\u55e8\uff0c\u597d\u4e45\u4e0d\u898b\uff0c\u6700\u8fd1\u5728\u5fd9\u4ec0\u9ebc\uff1f', '\u4f60\u597d\u5440\uff0c\u4eca\u5929\u6253\u5f97\u9806\u55ce\uff1f', '\u55e8\uff0c\u6211\u525b\u5f9e {gmap} \u56de\u4f86\u3002', '\u5b89\u5b89\uff0c\u8981\u4e0d\u8981\u4e00\u8d77\u53bb\u6253\u602a\uff1f', '\u54c8\u56c9\uff5e\u770b\u5230\u4f60\u4e0a\u7dda\u5c31\u958b\u5fc3\u3002'],
    night: ['\u665a\u5b89\uff0c\u5922\u88e1\u4e0d\u8981\u5922\u5230 {boss}\u3002', '\u53bb\u7761\u5427\uff0c\u660e\u5929\u518d\u4e00\u8d77\u6253\u3002', '\u597d\u597d\u4f11\u606f\uff0c\u89d2\u8272\u6211\u5e6b\u4f60\u770b\u8457\uff08\u770b\u5b83\u88ab\u6253\uff09\u3002', '\u665a\u5b89\uff0c\u660e\u5929\u898b\uff0c\u8a18\u5f97\u4e0a\u7dda\u3002', '\u7761\u98fd\u624d\u6709\u529b\u6c23\u885d\u88dd\uff08\u7136\u5f8c\u7206\uff09\u3002', '\u63b0\u63b0\uff0c\u8def\u4e0a\u5c0f\u5fc3\u2026\u2026\u5594\u4f60\u662f\u8981\u53bb\u7761\u89ba\u3002', '\u665a\u5b89\uff5e\u4eca\u5929\u8f9b\u82e6\u4e86\u3002', '\u597d\uff0c\u4e0b\u7dda\u524d\u8a18\u5f97\u56de\u6751\uff0c\u5b89\u5168\u7b2c\u4e00\u3002'],
    pk: ['\u55ae\u6311\u53ef\u4ee5\uff0c\u8f38\u7684\u8acb {food}\u3002', '\u8981\u6253\u5c31\u4f86\uff0c\u6211\u5728 {gmap} \u7b49\u4f60\u3002', '\u4f60\u78ba\u5b9a\u8981\u8ddf\u6211\u6253\uff1f\u6211\u5f88\u6703\u8dd1\u3002', 'PK \u524d\u5148\u8aaa\u597d\uff0c\u4e0d\u51c6\u559d\u7d05\u6c34\u3002', '\u4f86\u554a\uff0c\u8ab0\u6015\u8ab0\u3002', '\u6211\u525b\u88ab\u6bba\u904e\uff0c\u73fe\u5728\u5fc3\u60c5\u4e0d\u597d\uff0c\u4f60\u5c0f\u5fc3\u9ede\u3002', '\u7d04\u6230\uff1f\u597d\uff0c{time} \u898b\u3002', '\u6253\u67b6\u53ef\u4ee5\uff0c\u4f46\u4e0d\u8981\u5728 {town} \u9580\u53e3\uff0c\u5b88\u885b\u6703\u7ba1\u3002'],
    war: ['\u4eca\u665a\u653b\u57ce\u55ce\uff1f\u6211\u7d05\u6c34\u6e96\u5099\u597d\u4e86\u3002', '\u6211\u5011\u76df\u6700\u8fd1\u8ddf {clan} \u5f88\u4e0d\u5c0d\u76e4\u3002', '\u76df\u6230\u6700\u7d2f\u7684\u662f\u76df\u4e3b\uff0c\u8981\u4e00\u76f4\u558a\u3002', '\u653b\u57ce\u8f38\u4e86\u4e5f\u6c92\u95dc\u4fc2\uff0c\u91cd\u9ede\u662f\u4e00\u8d77\u55c6\u3002', '\u4f60\u5011\u76df\u6709\u5e7e\u500b\u4eba\uff1f\u6211\u5011\u76df\u5feb\u6e4a\u4e0d\u5230\u4e00\u968a\u4e86\u3002', '\u76df\u4e3b\u4eca\u5929\u5fc3\u60c5\u4e0d\u597d\uff0c\u5927\u5bb6\u90fd\u5f88\u5b89\u975c\u3002', '\u5b88\u57ce\u7684\u6642\u5019\u6700\u7121\u804a\uff0c\u4f60\u6709\u5b88\u904e\u55ce\uff1f', '\u4e0b\u6b21\u653b\u57ce\u4e00\u8d77\u4f86\u5427\uff0c\u4eba\u591a\u6bd4\u8f03\u597d\u73a9\u3002'],
    joke: ['\u51b7\u7b11\u8a71\uff1a\u70ba\u4ec0\u9ebc {mob} \u4e0d\u73a9\u624b\u6a5f\uff1f\u56e0\u70ba\u5b83\u6015\u88ab\u300c\u6253\u300d\u64fe\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6211\u7684 {wpn} \u5f88\u9577\u58fd\uff0c\u56e0\u70ba\u6211\u4e0d\u6562\u885d\u5b83\u3002', '\u812b\u53e3\u79c0\uff1a\u6211\u8aaa\u6211\u8981\u65e9\u7761\uff0c\u7136\u5f8c {boss} \u51fa\u4e86\u3002', '\u51b7\u7b11\u8a71\uff1a\u7d05\u6c34\u8ddf\u85cd\u6c34\u7d50\u5a5a\u4e86\uff0c\u751f\u4e86\u7d2b\u6c34\u3002', '\u51b7\u7b11\u8a71\uff1a\u70ba\u4ec0\u9ebc\u76df\u4e3b\u90fd\u5f88\u7d2f\uff1f\u56e0\u70ba\u4ed6\u5011\u8981\u300c\u76df\u300d\u8457\u982d\u82e6\u5e79\u3002', '\u5730\u7344\u7b11\u8a71\uff1a\u6211\u5728 {gmap} \u88ab\u6bba\u7684\u6b21\u6578\uff0c\u6bd4\u6211\u5728\u73fe\u5be6\u4e2d\u88ab\u62d2\u7d55\u7684\u6b21\u6578\u9084\u591a\u2026\u2026\u5176\u5be6\u5dee\u4e0d\u591a\u3002', '\u51b7\u7b11\u8a71\uff1a\u4ec0\u9ebc\u602a\u6700\u6703\u7406\u8ca1\uff1f\u300c\u9322\u300d\u5e03\u6797\u3002', '\u812b\u53e3\u79c0\uff1a\u6211\u73a9\u904a\u6232\u6700\u5927\u7684\u6210\u5c31\uff0c\u662f\u8b93\u6211\u5abd\u77e5\u9053 {boss} \u662f\u4ec0\u9ebc\u3002'],
    meme: ['\u9019\u500b\u6897\u6211\u7b11\u4e86\u4e09\u5929\u3002', '\u6211\u5df2\u7d93\u88ab\u6d17\u8166\u4e86\uff0c\u6551\u6211\u3002', '\u4f60\u4e5f\u592a\u8ddf\u6d41\u884c\u4e86\u5427\uff0c\u6211\u9084\u5728\u7528\u4e0a\u500b\u6708\u7684\u6897\u3002', '\u9019\u500b\u8ff7\u56e0\u597d\u6709\u6897\uff0c\u6211\u8981\u8f49\u767c\u5230\u76df\u983b\u9053\u3002', '\u7b11\u6b7b\uff0c\u4f60\u662f\u4e0d\u662f\u6574\u5929\u5728\u6ed1\u6897\u5716\uff1f', '\u9019\u500b\u6897\u7684\u542b\u91d1\u91cf\u9084\u5728\u4e0a\u5347\u3002', '\u6211\u771f\u7684\u6703\u8b1d\uff0c\u4f60\u600e\u9ebc\u9019\u9ebc\u6703\u3002', '\u6211\u5ba3\u5e03\u4f60\u662f\u4eca\u5929\u7684\u6897\u738b\u3002'],
    money: ['\u6211\u4e5f\u5f88\u7aae\uff0c\u6211\u5011\u662f\u8ca7\u7aae\u5144\u5f1f\u3002', '\u9322\u7684\u4e8b\u60c5\u4e0d\u8981\u554f\u6211\uff0c\u6211\u9023\u7d05\u6c34\u90fd\u8cb7\u4e0d\u8d77\u3002', '\u60f3\u8cfa\u9322\u5c31\u53bb {gmap} \u6253 {mob}\uff0c\u5b83\u6389\u7684\u6771\u897f\u9084\u4e0d\u932f\u3002', '\u501f\u9322\u50b7\u611f\u60c5\uff0c\u501f\u7d05\u6c34\u53ef\u4ee5\u3002', '\u6211\u7684\u9322\u90fd\u5728\u5009\u5eab\uff0c\u63db\u6210\u4e86\u4e00\u5806\u7528\u4e0d\u5230\u7684 {wpn}\u3002', '\u8981\u4e0d\u8981\u4e00\u8d77\u53bb\u64fa\u6524\uff1f\u6211\u6559\u4f60\u3002', '\u9322\u662f\u6253\u51fa\u4f86\u7684\uff0c\u4e0d\u662f\u501f\u51fa\u4f86\u7684\u3002', '\u4f60\u7f3a\u9322\u7684\u8a71\uff0c\u6211\u53ef\u4ee5\u4ecb\u7d39\u4f60\u53bb\u6536\u8cfc NPC \u90a3\u908a\u8ce3\u6771\u897f\u3002'],
    love: ['\u4f60\u9019\u6a23\u8b1b\u6211\u6703\u7576\u771f\u5594\u3002', '\u6211\u5011\u5148\u5f9e\u4e00\u8d77\u6253\u738b\u958b\u59cb\u597d\u4e86\u3002', '\u4f60\u5c0d\u6bcf\u500b\u4eba\u90fd\u9019\u6a23\u8aaa\u5427\uff1f', '\u6211\u5fc3\u88e1\u53ea\u6709\u6211\u7684 {wpn}\u3002', '\u6200\u611b\u53ef\u4ee5\uff0c\u4f46\u4e0d\u80fd\u5f71\u97ff\u7df4\u7b49\u3002', '\u9019\u7a2e\u8a71\u4f60\u8981\u5728 {town} \u7576\u9762\u8aaa\u624d\u6709\u8aa0\u610f\u3002', '\u2026\u2026\u6211\u8981\u60f3\u4e00\u4e0b\uff0c\u5148\u53bb\u6253\u500b\u602a\u51b7\u975c\u3002', '\u5982\u679c\u4f60\u80fd\u5e6b\u6211\u885d\u4e0a +7\uff0c\u6211\u5c31\u8003\u616e\u3002'],
    enhance: ['\u885d\u88dd\u7684\u6642\u5019\u4e0d\u8981\u770b\uff0c\u9589\u773c\u6309\u4e0b\u53bb\u3002', '\u6211\u6628\u5929\u885d\u7206\u4e86\u4e00\u628a {wpn}\uff0c\u73fe\u5728\u9084\u5728\u5fc3\u75db\u3002', '+7 \u4ee5\u4e0a\u6211\u5c31\u4e0d\u6562\u885d\u4e86\u3002', '\u885d\u88dd\u524d\u5148\u5b58\u6a94\u2026\u2026\u5594\u9019\u904a\u6232\u4e0d\u80fd\u5b58\u6a94\u3002', '\u4f60\u7684\u624b\u6c23\u600e\u9ebc\u6a23\uff1f\u5206\u6211\u4e00\u9ede\u3002', '\u885d\u6210\u529f\u8a18\u5f97\u622a\u5716\uff0c\u885d\u5931\u6557\u8a18\u5f97\u4e0d\u8981\u54ed\u3002', '\u6211\u885d\u88dd\u7684\u6210\u529f\u7387\u5927\u6982\u8ddf\u6253 {boss} \u6389\u5bf6\u4e00\u6a23\u4f4e\u3002', '\u8981\u885d\u5c31\u8d81\u4eca\u5929\uff0c\u807d\u8aaa\u4eca\u5929\u904b\u6c23\u597d\uff08\u6211\u4e82\u8aaa\u7684\uff09\u3002'],
    sad: ['\u62b1\u62b1\uff0c\u4e0d\u958b\u5fc3\u7684\u6642\u5019\u6211\u966a\u4f60\u3002', '\u4eba\u751f\u7e3d\u6709\u4e0d\u9806\u7684\u6642\u5019\uff0c\u8ddf\u885d\u88dd\u4e00\u6a23\u3002', '\u8981\u4e0d\u8981\u4e00\u8d77\u53bb\u6253 {mob} \u767c\u6d29\u4e00\u4e0b\uff1f', '\u6c92\u4e8b\u7684\uff0c\u660e\u5929\u6703\u66f4\u597d\u3002', '\u4f60\u5f88\u52aa\u529b\u4e86\uff0c\u4f11\u606f\u4e00\u4e0b\u6c92\u95dc\u4fc2\u3002', '\u6211\u5728\u9019\u88e1\uff0c\u60f3\u8aaa\u4ec0\u9ebc\u90fd\u53ef\u4ee5\u3002', '\u4e0d\u958b\u5fc3\u5c31\u5403\u9ede\u597d\u5403\u7684\uff0c{food} \u600e\u9ebc\u6a23\uff1f', '\u904a\u6232\u88e1\u6211\u5011\u90fd\u5728\uff0c\u4f60\u4e0d\u662f\u4e00\u500b\u4eba\u3002'],
    who: ['\u6211\u662f\u4e00\u500b\u5728 {gmap} \u639b\u6a5f\u7684\u666e\u901a\u73a9\u5bb6\u3002', '\u6211\u73a9\u9019\u904a\u6232\u5f88\u4e45\u4e86\uff0c\u4e45\u5230\u5fd8\u8a18\u7b2c\u4e00\u5929\u662f\u4ec0\u9ebc\u6642\u5019\u3002', '\u6211\u662f\u8ab0\u4e0d\u91cd\u8981\uff0c\u91cd\u8981\u7684\u662f\u6211\u5011\u90fd\u5728\u9019\u88e1\u3002', '\u6211\u662f {nlv} \u7b49\u7684\u73a9\u5bb6\uff0c\u8ddf\u4f60\u5dee\u4e0d\u591a\u3002', '\u4f60\u53ef\u4ee5\u53eb\u6211\u5927\u5927\uff0c\u96d6\u7136\u6211\u4e0d\u662f\u3002', '\u6211\u53ea\u662f\u4e00\u500b\u6bcf\u5929\u6253 {mob} \u7684\u4eba\u3002', '\u6211\u662f\u771f\u4eba\u5566\uff0c\u53ea\u662f\u6253\u5b57\u6bd4\u8f03\u5feb\u3002', '\u6211\u4f4f\u5728 {town} \u9644\u8fd1\uff0c\u5e38\u5e38\u5728\u90a3\u88e1\u64fa\u6524\u3002'],
    recruit: ['\u6211\u5011\u76df\u5f88\u6b61\u6a02\uff0c\u5c31\u662f\u6709\u9ede\u5f31\u3002', '\u60f3\u52a0\u76df\u7684\u8a71\uff0c\u76df\u4e3b\u6bcf\u5929 {time} \u4e0a\u7dda\u3002', '\u5165\u76df\u6c92\u4ec0\u9ebc\u689d\u4ef6\uff0c\u6703\u8aaa\u8a71\u5c31\u597d\u3002', '\u6211\u5011\u76df\u6709\u5728\u6253\u653b\u57ce\uff0c\u4f60\u6709\u8208\u8da3\u55ce\uff1f', '\u6211\u5011\u76df\u7f3a\u4e00\u500b {cls}\uff0c\u4f60\u525b\u597d\u5408\u9069\u3002', '\u52a0\u76df\u53ef\u4ee5\uff0c\u4f46\u6bcf\u9031\u8981\u53c3\u52a0\u4e00\u6b21\u6d3b\u52d5\u3002', '\u6211\u5011\u76df\u7684\u798f\u5229\u662f\uff1a\u76df\u4e3b\u6703\u8b1b\u51b7\u7b11\u8a71\u3002', '\u4f60\u8981\u4e0d\u8981\u5148\u4f86\u6211\u5011\u76df\u983b\u9053\u770b\u770b\uff1f'],
    food: ['\u6211\u525b\u5403\u5b8c {food}\uff0c\u597d\u98fd\u3002', '\u8981\u4e0d\u8981\u4e00\u8d77\u53eb\u5916\u9001\uff1f', '\u5403\u98ef\u7687\u5e1d\u5927\uff0c\u5148\u53bb\u5403\u518d\u56de\u4f86\u6253\u602a\u3002', '\u6211\u6700\u611b\u7684\u5bb5\u591c\u662f {food}\uff0c\u4f60\u5462\uff1f', '\u5403\u98fd\u624d\u6709\u529b\u6c23\u6253\u738b\u3002', '\u6211\u4eca\u5929\u5403\u4e86\u4e09\u9910\u90fd\u662f\u6ce1\u9eb5\uff0c\u597d\u5065\u5eb7\uff08\u4e0d\uff09\u3002', '\u8aaa\u5230\u5403\u7684\u6211\u5c31\u9913\u4e86\u3002', '\u4e0b\u6b21\u5728 {town} \u958b\u500b\u7f8e\u98df\u6524\u597d\u4e86\u3002'],
    old: ['\u4ee5\u524d\u7684\u983b\u9053\u6bd4\u73fe\u5728\u5435\u591a\u4e86\u3002', '\u6211\u9084\u8a18\u5f97\u4ee5\u524d\u5728\u7db2\u5496\u5305\u591c\u6253\u653b\u57ce\u3002', '\u4ee5\u524d\u6c92\u6709\u81ea\u52d5\u6253\u602a\uff0c\u8981\u4e00\u76f4\u6309\u3002', '\u4ee5\u524d\u7684\u76df\u4e3b\u90fd\u5f88\u6709\u5a01\u56b4\u3002', '\u4f60\u4e5f\u662f\u8001\u73a9\u5bb6\u55ce\uff1f\u6211\u5011\u63e1\u500b\u624b\u3002', '\u4ee5\u524d\u7684 {boss} \u8981\u597d\u591a\u4eba\u624d\u6253\u5f97\u904e\u3002', '\u4ee5\u524d\u5728 {town} \u64fa\u6524\uff0c\u4e00\u64fa\u5c31\u662f\u4e00\u6574\u665a\u3002', '\u90a3\u6642\u5019\u7684\u6211\u5011\uff0c\u6709\u7528\u4e0d\u5b8c\u7684\u6642\u9593\u3002'],
    praise: ['\u54c8\u54c8\uff0c\u88ab\u4f60\u8a87\u5f97\u6211\u90fd\u4e0d\u597d\u610f\u601d\u4e86\u3002', '\u6211\u9084\u5dee\u5f97\u9060\u5462\u3002', '\u4f60\u4e5f\u5f88\u5f37\u554a\uff0c\u5225\u8b19\u865b\u3002', '\u5f37\u7684\u662f\u6211\u7684\u7d05\u6c34\u5b58\u91cf\u3002', '\u8b1d\u8b1d\uff0c\u4f46\u6211\u525b\u525b\u624d\u88ab {mob} \u6253\u6b7b\u3002', '\u4f60\u9019\u6a23\u8b1b\u6211\u8981\u9a55\u50b2\u4e86\u3002', '\u6211\u53ea\u662f\u904b\u6c23\u6bd4\u8f03\u597d\u3002', '\u4e00\u8d77\u8b8a\u5f37\u5427\uff01'],
    trade: ['\u50f9\u9322\u597d\u8ac7\uff0c\u4f60\u5148\u958b\u500b\u50f9\u3002', '\u4ea4\u6613\u7684\u6642\u5019\u6578\u5b57\u8981\u770b\u6e05\u695a\u3002', '\u6211\u9019\u908a\u6771\u897f\u4e0d\u591a\uff0c\u4f46\u90fd\u662f\u597d\u8ca8\u3002', '\u8981\u8cb7\u5c31\u5feb\uff0c\u665a\u4e86\u5c31\u6c92\u4e86\u3002', '\u53ef\u4ee5\u7b97\u4f60\u4fbf\u5b9c\u4e00\u9ede\uff0c\u719f\u5ba2\u50f9\u3002', '\u6211\u4e0d\u6536 {clan} \u7684\u4eba\u7684\u9322\uff08\u958b\u73a9\u7b11\uff09\u3002', '\u4ea4\u6613\u5730\u9ede\u5728 {town}\uff0c\u4f60\u65b9\u4fbf\u55ce\uff1f', '\u5148\u8aaa\u597d\uff0c\u4e0d\u9000\u8ca8\u5594\u3002'],
    weather: ['\u4eca\u5929\u5929\u6c23\u602a\u602a\u7684\uff0c\u8ddf\u6211\u885d\u88dd\u7684\u904b\u6c23\u4e00\u6a23\u3002', '\u9019\u7a2e\u5929\u6c23\u6700\u9069\u5408\u5728\u5bb6\u639b\u6a5f\u3002', '\u5929\u6c23\u4e0d\u597d\uff0c\u5fc3\u60c5\u4e5f\u8981\u597d\u3002', '\u5916\u9762\u5929\u6c23\u600e\u9ebc\u6a23\u90fd\u6c92\u95dc\u4fc2\uff0c\u904a\u6232\u88e1\u6c38\u9060\u662f\u597d\u5929\u6c23\u3002', '\u9019\u5929\u6c23\u8b93\u6211\u60f3\u8d77 {gmap} \u7684\u611f\u89ba\u3002', '\u6ce8\u610f\u8eab\u9ad4\uff0c\u5929\u6c23\u8b8a\u5316\u5f88\u5927\u3002', '\u5929\u6c23\u597d\u7684\u6642\u5019\u5c31\u8a72\u51fa\u53bb\u8d70\u8d70\uff08\u6211\u4e0d\u6703\uff09\u3002', '\u4eca\u5929\u7684\u5929\u6c23\u8ddf\u6211\u7684\u5fc3\u60c5\u4e00\u6a23\uff0c\u9670\u6674\u4e0d\u5b9a\u3002']
  };
  INTENTS.forEach(function (it) { var a = MORE_LINES[it.id]; if (!a) return; if (it.id === 'weather') { it.lines = it.lines.concat(a); return; } it.lines = it.lines.concat(a); });
  OPEN.s = OPEN.s.concat(['\u55ef\u55ef\uff0c\u7136\u5f8c\u5462\uff1f', '\u4f60\u9019\u6a23\u8aaa\u6211\u597d\u50cf\u61c2\u4e86\u4e00\u9ede\u3002', '\u9019\u500b\u60f3\u6cd5\u5f88\u7279\u5225\u3002', '\u6211\u7b2c\u4e00\u6b21\u807d\u4eba\u9019\u6a23\u8b1b\u3002', '\u539f\u4f86\u4f60\u662f\u9019\u6a23\u60f3\u7684\u3002', '\u597d\uff0c\u6211\u8a18\u4f4f\u4e86\uff0c\u4e0b\u6b21\u518d\u804a\u3002', '\u54c8\u54c8\uff0c\u4f60\u5f88\u6703\u8b1b\u8a71\u8036\u3002', '\u9019\u500b\u6211\u8981\u60f3\u4e00\u4e0b\u3002', '\u4f60\u8aaa\u7684\u5c0d\uff0c\u6211\u6c92\u60f3\u5230\u3002', '\u55ef\uff0c\u6709\u9053\u7406\u3002', '\u4f60\u4eca\u5929\u597d\u50cf\u5f88\u6709\u8a71\u804a\u3002', '\u807d\u4f60\u9019\u6a23\u8aaa\uff0c\u6211\u4e5f\u60f3\u8a66\u8a66\u770b\u3002', '\u9019\u4ef6\u4e8b\u4f60\u8ddf\u5225\u4eba\u8aaa\u904e\u55ce\uff1f', '\u4f60\u5f88\u6703\u89c0\u5bdf\u8036\u3002', '\u6211\u5728\u807d\uff0c\u7e7c\u7e8c\u8aaa\u3002']);
  OPEN.q = OPEN.q.concat(['\u9019\u500b\u554f\u984c\u554f\u5f97\u597d\uff0c\u6211\u4e5f\u60f3\u77e5\u9053\u3002', '\u4f60\u554f\u5012\u6211\u4e86\u3002', '\u6211\u4e0d\u78ba\u5b9a\u8036\uff0c\u4f60\u53ef\u4ee5\u554f\u554f\u983b\u9053\u7684\u5927\u5927\u3002', '\u53ef\u80fd\u662f\u5427\uff0c\u4f46\u6211\u4e0d\u6562\u4fdd\u8b49\u3002', '\u6211\u89ba\u5f97\u8981\u770b\u60c5\u6cc1\u3002', '\u9019\u7a2e\u4e8b\u6211\u4e5f\u641e\u4e0d\u61c2\u3002', '\u55ef\u2026\u2026\u597d\u554f\u984c\uff0c\u4e0b\u4e00\u984c\uff08\u9003\uff09\u3002', '\u6211\u731c\u662f\uff0c\u4f46\u6211\u731c\u932f\u7684\u6a5f\u7387\u5f88\u9ad8\u3002', '\u4f60\u89ba\u5f97\u7b54\u6848\u662f\u4ec0\u9ebc\uff1f', '\u6211\u9700\u8981\u4e00\u9ede\u6642\u9593\u60f3\u3002']);
  var ACK_YES = ['\u597d\u5594\u3002', '\u55ef\u55ef\u3002', '\u597d\u554a\uff0c\u90a3\u5c31\u9019\u6a23\u3002', 'OK\uff5e', '\u884c\u3002', '\u6536\u5230\u3002', '\u597d\uff0c\u4f60\u8aaa\u4e86\u7b97\u3002'];
  var ACK_NO = ['\u597d\u5427\u3002', '\u5594\uff0c\u90a3\u7b97\u4e86\u3002', '\u55ef\uff0c\u4e0d\u52c9\u5f37\u3002', '\u597d\u5594\uff0c\u90a3\u4e0b\u6b21\u3002', '\u4e86\u89e3\u3002'];
  var REPEAT = ['\u4f60\u5f9e\u525b\u525b\u4e00\u76f4\u5728\u8b1b{t}\u8036\uff0c\u5f88\u5728\u610f\u5594\uff1f', '\u53c8\u662f{t}\uff0c\u4f60\u4eca\u5929\u662f{t}\u4e3b\u984c\u65e5\u55ce\uff1f', '\u597d\u5566\u597d\u5566\uff0c\u6211\u77e5\u9053\u4f60\u5f88\u60f3\u804a{t}\u3002'];
  
  var LAUGH_RE = /^(\u597d\u7b11|\u597d\u597d\u7b11|\u8d85\u597d\u7b11|\u7b11\u6b7b|\u7b11\u4e86|\u54c8{2,}|\u5475{2,}|\u310f{2,}|xd+|lol|w{2,}|\u7b11\u5230|\u592a\u597d\u7b11|\u6709\u6897|\u597d\u51b7|\u5f88\u51b7|\u8d85\u51b7|\u51b7\u6b7b)[\u554a\u5594\u8036\u6b38\u4e86\uff01!\uff5e~\u3002]*$/i;
  var LAUGH = ['\u54c8\u54c8\uff0c\u4f60\u7b11\u6211\u5c31\u503c\u5f97\u4e86\u3002', '\u6709\u7b11\u5c31\u597d\uff0c\u6211\u6e96\u5099\u4e86\u4e00\u6574\u665a\u3002', '\u8036\uff0c\u89c0\u773e\u6709\u53cd\u61c9\uff01', '\u4f60\u7b11\u9ede\u4e5f\u592a\u4f4e\u4e86\u5427\uff0c\u6211\u559c\u6b61\u3002', '\u5c0d\u5427\uff0c\u6211\u81ea\u5df1\u8b1b\u5b8c\u4e5f\u7b11\u4e86\u3002', '\u597d\uff0c\u4eca\u5929\u7684\u696d\u7e3e\u9054\u6210\u4e86\u3002', '\u8a18\u5f97\u5e6b\u6211\u5728\u983b\u9053\u5ba3\u50b3\u4e00\u4e0b\u3002', '\u6211\u5c31\u8aaa\u9019\u500b\u5f88\u8b9a\u3002'];
  var COLD = ['\u51b7\u5230\u4e86\u9f41\uff0c\u6211\u5148\u7a7f\u4ef6\u5916\u5957\u3002', '\u597d\u5566\uff0c\u9019\u500b\u6211\u627f\u8a8d\u6709\u9ede\u51b7\u3002', '\u51b7\u7b11\u8a71\u5c31\u662f\u8981\u51b7\uff0c\u9019\u53eb\u5c08\u696d\u3002', '\u4f60\u7684\u53cd\u61c9\u6bd4\u7b11\u8a71\u9084\u51b7\u3002', '\u2026\u2026\u6211\u81ea\u5df1\u4e5f\u89ba\u5f97\u6709\u9ede\u51b7\u3002'];
  var lastNpcWasJoke = function (npc) {
    var h = historyOf(npc), jk = INTENTS.filter(function (x) { return x.id === 'joke'; })[0];
    for (var i = h.length - 1; i >= 0; i--) {
      if (!h[i] || h[i].role === 'player') continue;
      var t = String(h[i].text || '');
      if (/\u7b11\u8a71|\u812b\u53e3\u79c0|\u8ae7\u97f3|\u6897|\u70ba\u4ec0\u9ebc.*\u56e0\u70ba/.test(t)) return true;
      if (jk && jk.lines.some(function (l) { return t.indexOf(l) >= 0; })) return true;
      return false;
    }
    return false;
  };
  var INFO_AGAIN = ['\u6211\u525b\u525b\u8b1b\u904e\u4e86\u5566\uff0c\u518d\u8b1b\u4e00\u6b21\uff1a', '\u540c\u6a23\u7684\u554f\u984c\u5594\uff1f\u91cd\u9ede\u662f\uff1a', '\u4f60\u662f\u4e0d\u662f\u6c92\u770b\u5230\uff0c\u6211\u518d\u8aaa\u4e00\u6b21\uff1a', '\u6b38\u4f60\u554f\u7b2c\u4e8c\u6b21\u4e86\uff0c\u7c21\u55ae\u8aaa\uff1a', '\u597d\uff0c\u6211\u8010\u5fc3\u518d\u8b1b\u4e00\u904d\uff1a', '\u8907\u7fd2\u4e00\u4e0b\uff1a'];
  var INFO_TEASE = ['\u4f60\u5df2\u7d93\u554f\u6211 {n} \u6b21\u4e86\uff0c\u662f\u5728\u6e2c\u8a66\u6211\u55ce\uff1f\u7b54\u6848\u6c92\u8b8a\u5566\u3002', '\u7b2c {n} \u6b21\u4e86\uff01\u4f60\u662f\u4e0d\u662f\u5728\u8003\u6211\u8a18\u6027\uff1f', '\u540c\u4e00\u984c\u554f {n} \u6b21\uff0c\u6211\u958b\u59cb\u61f7\u7591\u4f60\u662f NPC\u3002', '\u554f {n} \u6b21\u7b54\u6848\u4e5f\u4e0d\u6703\u8b8a\uff0c\u53bb\u8a66\u8a66\u770b\u5566\u3002', '\u597d\u5566\u597d\u5566\uff0c\u7b2c {n} \u6b21\uff0c\u6211\u6295\u964d\uff0c\u4f60\u81ea\u5df1\u53bb\u770b\u6700\u6e96\u3002'];
  var TNAME = { boss: '\u6253\u738b', levelup: '\u7df4\u7b49', death: '\u6b7b\u6389', lucky: '\u904b\u6c23', bored: '\u7121\u804a', angry: '\u751f\u6c23', happy: '\u958b\u5fc3', sport: '\u904b\u52d5', drink: '\u559d\u7684', travel: '\u51fa\u53bb\u73a9', payday: '\u85aa\u6c34', gossip: '\u516b\u5366', insult: '\u7f75\u4eba', sleep: '\u7761\u89ba', study: '\u8b80\u66f8', pet: '\u5bf5\u7269', music: '\u97f3\u6a02', sick: '\u8eab\u9ad4', holiday: '\u653e\u5047', team: '\u7d44\u968a', othergame: '\u5225\u7684\u904a\u6232', pk: '\u55ae\u6311', war: '\u76df\u6230', joke: '\u7b11\u8a71', money: '\u9322', love: '\u611f\u60c5', enhance: '\u885d\u88dd', sad: '\u5fc3\u60c5', recruit: '\u8840\u76df', food: '\u5403\u7684', old: '\u4ee5\u524d', meme: '\u8ff7\u56e0', trade: '\u4ea4\u6613', praise: '\u5f37\u4e0d\u5f37' };
  var FOLLOW_BY_TEXT = {};
  Object.keys(FOLLOW).forEach(function (k) { FOLLOW[k].q.forEach(function (q) { FOLLOW_BY_TEXT[q] = k; }); });
  var fill = function (s, npc) {
    var m = me();
    var map = m.map || '\u7df4\u529f\u9ede';
    return String(s).replace(/\{name\}/g, m.name).replace(/\{lv\}/g, String(m.lv)).replace(/\{cls\}/g, m.cls)
      .replace(/\{nlv\}/g, String(npcLv(npc))).replace(/\{map\}/g, map).replace(/\{n\}/g, function () { return ['\u4e09', '\u4e94', '\u4e03', '\u5341', '\u4e8c\u5341'][Math.floor(Math.random() * 5)]; })
      .replace(/\{time\}/g, function () { return ['\u516b\u9ede', '\u4e5d\u9ede', '\u5341\u9ede', '\u665a\u4e0a\u5341\u4e00\u9ede', '\u4e0b\u73ed\u5f8c'][Math.floor(Math.random() * 5)]; })
      .replace(/\{clan\}/g, function () { var c = (typeof CLAN_FALLBACK !== 'undefined' && CLAN_FALLBACK) || ['\u6575\u76df']; return c[Math.floor(Math.random() * c.length)]; })
      .replace(/\{(mob|boss|wpn|town|food|gmap)\}/g, function (all) { return fillGame(all); });
  };
  var endPunct = function (s) { return /[\u3002\uff01\uff1f!?\uff09\uff5e\u2026\u300d\uff0c,]$/.test(s) ? s : s + '\u3002'; };
  var historyOf = function (npc) { return Array.isArray(npc && npc.privateMessages) ? npc.privateMessages : []; };
  var lastNpcAsk = function (npc) {
    var h = historyOf(npc);
    for (var i = h.length - 1; i >= 0; i--) {
      if (!h[i]) continue;
      if (h[i].role === 'player') continue;
      if (h[i].role !== 'npc') return null;
      var t = String(h[i].text || '');
      for (var q in FOLLOW_BY_TEXT) if (t.slice(-q.length) === q) return FOLLOW_BY_TEXT[q];
      return null;
    }
    return null;
  };
  var recentIntents = function (npc) {
    var out = []; historyOf(npc).forEach(function (e) { if (e && e.role === 'player') { var it = matchIntent(e.text); out.push(it ? it.id : ''); } });
    return out;
  };
  var earlierQuote = function (npc, cur) {
    var h = historyOf(npc).filter(function (e) { return e && e.role === 'player' && String(e.text || '').trim() !== String(cur || '').trim() && String(e.text || '').length >= 4; });
    return h.length >= 2 ? quote(h[h.length - 2].text) : '';
  };

  var smartReply = function (npc, message, mood) {
    var persona = (npc && npc.persona) || 'helpful';
    var m = npc.privateEmotionOutcome === 'bond' ? 'friendly' : (mood || 'neutral');
    var text = String(message || '').trim();
    var q = quote(text);
    var it = matchIntent(text);
    var parts = [];

    
    if (LAUGH_RE.test(text) && lastNpcWasJoke(npc)) {
      var cold = /\u51b7/.test(text);
      var lr = fresh(cold ? COLD : LAUGH);
      if (Math.random() < 0.5) lr += '\u8981\u4e0d\u8981\u518d\u807d\u4e00\u500b\uff1f';
      return lr;
    }
    var asked = lastNpcAsk(npc);
    var yn = text.length <= 8 && !it && (YES.test(text) || NO.test(text));
    if (yn && !asked) return fresh(YES.test(text) && !NO.test(text) ? ACK_YES : ACK_NO);
    if (asked && yn) {
      var f = FOLLOW[asked], yes = YES.test(text) && !NO.test(text);
      var r = fill(fresh(yes ? f.yes : f.no), npc);
      if (asked === 'joke' && yes) { var jk = INTENTS.filter(function (x) { return x.id === 'joke'; })[0]; r += fresh(jk.lines); }
      return endPunct(r);
    }

    
    var hist = recentIntents(npc);
    if (it && hist.length >= 3 && hist.slice(-3).every(function (x) { return x === it.id; }) && TNAME[it.id] && Math.random() < 0.7) {
      parts.push(fresh(REPEAT).replace(/\{t\}/g, TNAME[it.id]));
    } else if (q && Math.random() < (it ? 0.15 : 0.35)) {
      parts.push(fresh(reactPool(m, persona)).replace(/\{q\}/g, q));
    }

    
    var core;
    if (it) {
      var ctx = CONTEXT[it.id];
      if (ctx && Math.random() < 0.3) parts.push(fill(fresh(ctx), npc));
      core = intentLine(it, npc, m, false, text);
    } else if (m === 'hostile' || m === 'friendly') {
      return null;   
    } else {
      if (!parts.length && Math.random() < 0.2) { var eq = earlierQuote(npc, text); if (eq) parts.push('\u4f60\u525b\u525b\u8aaa\u300c' + eq + '\u300d\uff0c\u73fe\u5728\u53c8\u8aaa\u9019\u500b\uff0c'); }
      if (me().map && !me().town && Math.random() < 0.12) parts.push(fill(fresh(CONTEXT.where), npc));
      core = fresh(isQuestion(text) ? OPEN.q : OPEN.s);
    }
    parts.push(endPunct(core));

    
    var fkey = it ? it.id : 'open';
    var fu = FOLLOW[fkey];
    if (fu && Math.random() < (it ? 0.4 : 0.5) && !/[?\uff1f]$/.test(core)) { var fq = fresh(fu.q); if (parts.join('').indexOf(fq) < 0) parts.push(fq); }
    var out = parts.join('');
    if (persona === 'newbie' && Math.random() < 0.25) out = out.replace(/\u3002$/, '\uff01');
    if (persona === 'sarcastic' && Math.random() < 0.2) out = out.replace(/\u3002$/, '\u3002\uff08\u767d\u773c\uff09');
    return out.length > 110 ? out.slice(0, 108) + '\u2026' : out;
  };

  
  if (typeof window._wcPrivateFallback === 'function') {
    var oFb = window._wcPrivateFallback;
    window._wcPrivateFallback = function (npc, message, mood) {
      try {
        if (npc && npc.privateEmotionOutcome !== 'chase') {
          var topic = (typeof _wcPrivateContinuationTopic === 'function') ? _wcPrivateContinuationTopic(npc, message) : message;
          var socialIt = matchIntent(topic);
          var asksInfo = /\u600e\u9ebc|\u5982\u4f55|\u54ea\u88e1|\u5728\u54ea|\u4ec0\u9ebc|\u898f\u5247|\u6389\u843d|\u6a5f\u7387|\u591a\u5c11|\u689d\u4ef6|\u65b9\u6cd5|\u6559\u6211|\u653b\u7565|\u8981\u53bb\u54ea|\u9700\u8981/.test(topic);
          if (!isGameQuestion(topic) || (socialIt && !asksInfo && SOCIAL[socialIt.id])) {
            
            var said = npc.__cpSaid || (npc.__cpSaid = {});
            historyOf(npc).forEach(function (e) { if (e && e.role === 'npc') said[String(e.text || '').trim()] = 1; });
            var r = null;
            for (var t = 0; t < 10; t++) { r = smartReply(npc, message, mood); if (!r || !said[r]) break; }
            if (r && said[r]) r = smartReply(npc, '', 'neutral') || r;   
            if (r) { said[r] = 1; return r; }
            var base = oFb.apply(this, arguments);
            for (var t2 = 0; t2 < 10 && said[base]; t2++) base = oFb.apply(this, arguments);
            said[base] = 1;
            var qq = quote(message);
            if (qq && Math.random() < 0.35) base = fresh(reactPool(mood, npc.persona)).replace(/\{q\}/g, qq) + base;
            return base;
          }
        }
        
        if (npc) {
          var said2 = npc.__cpSaid || (npc.__cpSaid = {});
          historyOf(npc).forEach(function (e) { if (e && e.role === 'npc') said2[String(e.text || '').trim()] = 1; });
          var ans = oFb.apply(this, arguments);
          for (var t3 = 0; t3 < 6 && said2[ans]; t3++) ans = oFb.apply(this, arguments);
          if (said2[ans]) {
            var rk = String(message || '').trim();
            var cnt = npc.__cpAskCnt || (npc.__cpAskCnt = {});
            cnt[rk] = (cnt[rk] || 1) + 1;
            if (cnt[rk] <= 3) ans = fresh(INFO_AGAIN) + ans;
            else ans = fresh(INFO_TEASE).replace(/\{n\}/g, String(cnt[rk]));
            if (said2[ans]) ans = '\u9019\u662f\u4f60\u7b2c ' + cnt[rk] + ' \u6b21\u554f\u4e86\uff0c\u6211\u7684\u7b54\u6848\u9084\u662f\u4e00\u6a23\uff0c\u53bb\u8a66\u8a66\u770b\u5c31\u77e5\u9053\u3002';
          }
          said2[ans] = 1;
          return ans;
        }
      } catch (e) {}
      return oFb.apply(this, arguments);
    };
    try { (0, eval)('_wcPrivateFallback = window._wcPrivateFallback'); } catch (e) {}
  }

  
  var aiOn = function () {
    try { var L = window.idleLineageNpcLanguage; return !!(L && typeof L.getStatus === 'function' && L.getStatus().enabled); } catch (e) { return false; }
  };
  if (typeof window.worldChannelPrivateSend === 'function' && has('_wcPrivatePendingIds')) {
    var oSend = window.worldChannelPrivateSend;
    window.worldChannelPrivateSend = function (raw) {
      var id = null, npc = null, before = 0;
      try { id = get('_wcPrivateActiveId'); npc = _wcNpcs[id]; before = historyOf(npc).length; } catch (e) {}
      var pend = get('_wcPrivatePendingIds');
      if (!npc || aiOn() || (pend && pend[id])) return oSend.apply(this, arguments);
      var r = oSend.apply(this, arguments);
      try {
        var h = historyOf(npc), last = h[h.length - 1];
        if (h.length > before && last && last.role === 'npc') {
          h.pop(); pend[id] = true;
          if (get('_wcPrivateActiveId') === id) _wcPrivateRender();
          var wait = Math.min(3200, 700 + String(last.text || '').length * 45 + rnd(600));
          setTimeout(function () {
            try {
              h.push(last); delete pend[id];
              if (typeof socialRememberNpc === 'function') socialRememberNpc(npc);
              if (get('_wcPrivateActiveId') === id) _wcPrivateRender();
            } catch (e) { try { delete pend[id]; } catch (_) {} }
          }, wait);
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('worldChannelPrivateSend = window.worldChannelPrivateSend'); } catch (e) {}
  }

  
  if (typeof window._wcLogOptionalNpcLine === 'function') {
    var oLog = window._wcLogOptionalNpcLine;
    window._wcLogOptionalNpcLine = function (id, npc, kind, question, fallback, className) {
      try {
        if (question && !aiOn()) {
          var it = matchIntent(question), mm = me(), qq = quote(question), at = '@' + mm.name + ' ';
          if (kind === 'casual') {
            if (it) fallback = intentLine(it, npc, 'neutral', true, question);
            else fallback = (qq && Math.random() < 0.5 ? fresh(REACT.neutral).replace(/\{q\}/g, qq) : '') + endPunct(fresh(isQuestion(question) ? OPEN.q : OPEN.s));
            if (Math.random() < 0.6) fallback = at + fallback;
          } else if (kind === 'mock' && Math.random() < 0.6) {
            fallback = at + (it ? intentLine(it, npc, 'hostile', true, question) : (qq ? fresh(REACT.hostile).replace(/\{q\}/g, qq) : '') + fallback);
          } else if (kind === 'chat' && Math.random() < 0.4) {
            fallback = it ? at + intentLine(it, npc, 'neutral', true, question) : (qq ? at + fresh(REACT.neutral).replace(/\{q\}/g, qq) + endPunct(fresh(OPEN.s)) : fallback);
          }
        }
      } catch (e) {}
      return oLog.call(this, id, npc, kind, question, fallback, className);
    };
    try { (0, eval)('_wcLogOptionalNpcLine = window._wcLogOptionalNpcLine'); } catch (e) {}
  }
  
  
  var SCENES = [
    
    [[0, '\u525b\u525b\u5728 {map} \u662f\u8ab0 KS \u6211\u7684 {mob}\uff1f'], [1, '@{A} \u602a\u53c8\u6c92\u5beb\u4f60\u7684\u540d\u5b57'], [0, '@{B} \u6211\u6253\u5230\u5269\u4e00\u7d72\u8840\u6b38\uff01'], [1, '\u90a3\u4e00\u7d72\u8840\u5c31\u662f\u6211\u7684'], [2, '\u53c8\u5728\u5435\u4e86\uff0c{map} \u662f\u4f60\u5011\u5bb6\u958b\u7684\u5594'], [0, '@{C} \u4f60\u4e0d\u61c2\u5566\uff0c\u90a3\u96bb\u53ef\u80fd\u6389 {item}'], [2, '\u5b83\u6389\u7684\u662f\u4f60\u7684\u4eba\u54c1']],
    [[0, '@{B} \u4f60\u525b\u525b\u5728\u983b\u9053\u8aaa\u8ab0\u5ae9\uff1f'], [1, '@{A} \u8aaa\u7684\u5c31\u662f\u4f60\uff0c\u600e\u6a23'], [0, '\u6709\u7a2e\u5831\u5ea7\u6a19'], [1, '{map} \u5165\u53e3\uff0c\u7a7f\u5f97\u6700\u5e25\u7684\u90a3\u500b'], [2, '\u6700\u5e25\u7684\u90a3\u500b\u662f\u6211\uff0c\u4f60\u5011\u4e0d\u8981\u4f86'], [0, '\u2026\u2026\u6211\u5148\u56de\u53bb\u88dc\u7d05\u6c34']],
    [[0, '\u525b\u525b\u6709\u4eba\u5728 {map} \u628a\u6211\u62c9\u7684\u602a\u5168\u90e8\u5f15\u8d70'], [1, '@{A} \u90a3\u53eb\u5206\u64d4'], [0, '\u5206\u64d4\u5230\u6211\u8eba\u5730\u4e0a\uff1f'], [1, '\u4f60\u8eba\u5730\u4e0a\u6211\u4e5f\u5f88\u96e3\u904e\u554a'], [2, '\u7b11\u6b7b\uff0c\u983b\u9053\u53c8\u591a\u4e00\u500b\u82e6\u4e3b'], [3, '+1\uff0c\u6211\u4e0a\u79ae\u62dc\u4e5f\u88ab\u5206\u64d4\u904e']],
    [[0, '\u983b\u9053\u6700\u5435\u7684\u662f\u8ab0\uff1f'], [1, '@{A} \u4f60\u554a'], [0, '@{B} \u6211\u624d\u8b1b\u4e00\u53e5'], [2, '\u9019\u4e00\u53e5\u5c31\u5f88\u5435'], [0, '\u2026\u2026\u90a3\u6211\u6253\u5b57\u5c0f\u8072\u4e00\u9ede'], [3, '\u6253\u5b57\u8981\u600e\u9ebc\u5c0f\u8072 XD']],
    [[0, '@{B} \u4f60\u662f\u4e0d\u662f\u958b\u5916\u639b\uff1f\u6253\u602a\u600e\u9ebc\u9019\u9ebc\u5feb'], [1, '@{A} \u9019\u53eb\u88dd\u5099\uff0c\u4e0d\u53eb\u5916\u639b'], [0, '\u4f60\u7684\u88dd\u5099\u662f\u4e0d\u662f\u8ab2\u91d1\u7684'], [1, '\u8ab2\u91d1\u4e5f\u662f\u6211\u8f9b\u82e6\u4e0a\u73ed\u8cfa\u7684'], [2, '\u725b\u99ac\u8ab2\u91d1\uff0c\u5929\u7d93\u5730\u7fa9'], [0, '\u597d\uff0c\u6211\u53bb\u4e0a\u73ed\u4e86']],
    [[0, '\u6709\u4eba\u5728 {map} \u4e00\u76f4\u8ddf\u8457\u6211\u662f\u600e\u6a23'], [1, '@{A} \u6211\u5728\u8ddf {mob}\uff0c\u4f60\u525b\u597d\u5728\u65c1\u908a'], [0, '\u4f60\u5df2\u7d93\u8ddf\u6211\u4e09\u5f35\u5730\u5716\u4e86'], [1, '\u90a3 {mob} \u4e5f\u8ddf\u4f60\u4e09\u5f35\u5730\u5716\u4e86'], [2, '\u539f\u4f86\u662f {mob} \u7684\u7c89\u7d72\u5718']],
    [[0, '\u56de\u7b54\u6211\uff01@{B} \u525b\u525b\u662f\u4e0d\u662f\u4f60\u6436\u6211\u7684\u5bf6\uff1f'], [1, '@{A} Look in my eyes\uff0c\u6211\u6c92\u6709'], [0, '\u90a3 {item} \u600e\u9ebc\u5728\u4f60\u5305\u5305\uff1f'], [1, '\u5b83\u81ea\u5df1\u8df3\u9032\u4f86\u7684'], [2, '{item} \u6709\u81ea\u5df1\u7684\u60f3\u6cd5\uff0c\u5c0a\u91cd\u5b83'], [0, '\u2026\u2026\u6211\u8981\u53bb\u627e GM']],
    
    [[0, '@{B} \u4eca\u665a\u4e5d\u9ede {map}\uff0c\u55ae\u6311\uff0c\u6562\u4e0d\u6562'], [1, '@{A} \u6562\uff0c\u4f46\u4e5d\u9ede\u6211\u8981\u770b\u5287'], [0, '\u90a3\u5341\u9ede'], [1, '\u5341\u9ede\u6211\u8981\u6d17\u6fa1'], [0, '\u5341\u4e00\u9ede\uff01'], [1, '\u5341\u4e00\u9ede\u6211\u7761\u4e86'], [2, '\u4f60\u5011\u9019\u662f\u7d04\u6230\u9084\u662f\u7d04\u6703'], [3, '\u622a\u5716\u4e86\uff0c\u660e\u5929\u8cbc\u76df\u983b']],
    [[0, '{map} \u5165\u53e3\uff0c\u6709\u7a2e\u7684\u4f86'], [1, '@{A} \u6211\u5230\u4e86\uff0c\u4f60\u5462\uff1f'], [0, '\u6211\u5728\u8def\u4e0a'], [1, '\u4f60\u5df2\u7d93\u5728\u8def\u4e0a\u4e8c\u5341\u5206\u9418\u4e86'], [0, '\u6211\u7684\u99ac\u8ff7\u8def\u4e86'], [2, '\u662f\u4f60\u7684\u52c7\u6c23\u8ff7\u8def\u4e86\u5427'], [3, 'XDDD \u983b\u9053\u4eca\u665a\u6700\u597d\u7b11']],
    [[0, '\u525b\u525b\u55ae\u6311\u8f38\u4e86\uff0c\u662f\u7db2\u8def\u5ef6\u9072'], [1, '@{A} \u6bcf\u6b21\u90fd\u7db2\u8def\u5ef6\u9072'], [0, '\u771f\u7684\uff01\u6211\u5bb6\u7db2\u8def\u662f\u7528\u98db\u9d3f\u50b3\u7684'], [2, '\u90a3\u4f60\u7684\u9d3f\u5b50\u4e5f\u592a\u6703\u6311\u6642\u9593'], [1, '\u518d\u4f86\u4e00\u5834\uff0c\u9019\u6b21\u4f60\u5148\u958b'], [0, '\u2026\u2026\u6211\u9d3f\u5b50\u53bb\u5403\u98ef\u4e86']],
    [[0, '@{B} \u4f60\u525b\u525b\u5077\u8972\u6211'], [1, '@{A} \u90a3\u53eb\u6230\u8853\u6027\u7a81\u7136\u51fa\u73fe'], [0, '\u4f60\u5f9e\u6211\u80cc\u5f8c\u780d\uff01'], [1, '\u4f60\u7684\u80cc\u5f8c\u53c8\u6c92\u5beb\u7981\u6b62\u9032\u5165'], [2, '\u5929\u5802 PK \u7b2c\u4e00\u8ab2\uff1a\u80cc\u5f8c\u4e5f\u8981\u9577\u773c\u775b'], [0, '\u6211\u53bb\u8cb7\u56de\u5377\u4e86\uff0c\u4e0d\u804a']],
    [[0, '\u6709\u6c92\u6709\u4eba\u8981\u7d04 {map} \u7684\u53cb\u8abc\u8cfd\uff1f'], [1, '@{A} \u6211\uff01\u8f38\u7684\u8acb\u96de\u6392'], [2, '\u6211\u4e5f\u8981\uff0c\u8f38\u7684\u8acb\u73cd\u5976'], [0, '\u9019\u54ea\u662f\u53cb\u8abc\u8cfd\uff0c\u9019\u662f\u98f2\u6599\u8cfd'], [3, '\u6253\u5b8c\u8a18\u5f97\u622a\u5716\uff0c\u6211\u8ca0\u8cac\u767c\u8106'], [1, '\u4f86\u90fd\u4f86\u4e86\uff0c\u6253\u4e00\u5834\u5427']],
    [[0, '@{B} \u6562\u4e0d\u6562\u4e0d\u559d\u6c34\u55ae\u6311\uff1f'], [1, '@{A} \u6562\uff0c\u4f60\u4e5f\u4e0d\u51c6\u559d'], [0, '\u597d\uff0c\u4e09\u4e8c\u4e00\u958b\u59cb'], [1, '\u2026\u2026\u4f60\u525b\u525b\u559d\u4e86\u4e00\u74f6'], [0, '\u90a3\u662f\u6211\u7684\u773c\u6dda'], [2, '\u773c\u6dda\u9084\u6709\u88dc\u8840\u6548\u679c\uff0c\u65b0\u767c\u73fe']],
    
    [[0, '{\u76dfB} \u7684\u807d\u597d\uff0c\u4eca\u665a\u516b\u9ede\u57ce\u9580\u53e3\u898b'], [1, '{\u76dfA} \u5634\u5f88\u5927\u561b\uff0c\u5e36\u5920\u4eba\u518d\u8aaa'], [0, '\u6211\u5011\u76df\u4eba\u96d6\u5c11\uff0c\u4f46\u6bcf\u500b\u90fd\u80fd\u5634'], [1, '\u5634\u80fd\u653b\u57ce\u7684\u8a71\u4f60\u5011\u65e9\u5c31\u62ff\u57ce\u4e86'], [2, '\u5169\u908a\u90fd\u5148\u5225\u5435\uff0c\u6211\u5728\u57ce\u9580\u53e3\u8ce3\u7d05\u6c34'], [3, '\u7b11\u6b7b\uff0c\u6230\u722d\u6700\u5927\u8d0f\u5bb6\u662f\u5546\u4eba']],
    [[0, '\u525b\u525b {\u76dfB} \u5ba3\u6230\u4e86\uff0c\u5beb\u4e86\u4e09\u767e\u5b57'], [1, '@{A} \u4f60\u5011\u56de\u4ec0\u9ebc\uff1f'], [0, '\u6211\u5011\u76df\u4e3b\u56de\u4e86\u4e00\u500b\u5b57\uff1a\u4f86'], [2, '\u597d\u5e25\uff0c\u7136\u5f8c\u5462\uff1f'], [0, '\u7136\u5f8c\u4ed6\u5c31\u4e0b\u7dda\u4e86'], [3, '\u76df\u4e3b\u4e0b\u7dda\uff0c\u5168\u76df\u7834\u9632']],
    [[0, '{\u76dfA} \u7684\u76df\u4e3b\u662f\u4e0d\u662f\u4e0d\u6562\u4e0a\u7dda\uff1f'], [1, '@{A} \u4ed6\u5728\u4e0a\u73ed\uff0c\u4e0d\u50cf\u4f60\u5011\u6574\u5929\u639b\u6a5f'], [0, '\u4e0a\u73ed\u7684\u76df\u4e3b\uff0c\u96e3\u602a\u4f60\u5011\u76df\u90fd\u5728\u8eba'], [1, '\u8eba\u4e5f\u662f\u6230\u8853\uff0c\u53eb\u300c\u4ee5\u9038\u5f85\u52de\u300d'], [2, '\u4f60\u5011\u5169\u500b\u5435\u67b6\uff0c\u6211\u5011\u76df\u9ed8\u9ed8\u628a\u57ce\u62ff\u8d70\u4e86'], [3, '\u6f01\u7fc1\u5f97\u5229 XD']],
    [[0, '\u4eca\u5929\u653b\u57ce\u8ab0\u6c92\u5230\uff0c\u76df\u4e3b\u8aaa\u8981\u9ede\u540d'], [1, '@{A} \u6211\u5230\u4e86\uff0c\u4f46\u6211\u7d05\u6c34\u5fd8\u8a18\u5e36'], [2, '\u6211\u4e5f\u5230\u4e86\uff0c\u4f46\u6211\u5728\u57ce\u9580\u53e3\u8ff7\u8def'], [3, '\u6211\u5230\u4e86\uff0c\u4f46\u6211\u662f\u5230\u6211\u5011\u76df\u7684\u5c0d\u9762'], [0, '\u2026\u2026@{D} \u4f60\u662f\u9593\u8adc\u5427'], [3, '\u6211\u662f\u96d9\u9762\u9593\u8adc\uff0c\u6bd4\u8f03\u9ad8\u7d1a']],
    [[0, '{\u76dfB} \u7684\u4eba\u5728 {map} \u5835\u6211\u5011\u76df\u7684\u4eba'], [1, '@{A} \u53eb\u4eba\uff0c\u73fe\u5728'], [2, '\u6211\u5728\u8def\u4e0a\uff01'], [3, '\u6211\u5728\u5403\u98ef\uff0c\u5403\u5b8c\u5c31\u5230'], [0, '\u7b49\u4f60\u5011\u5230\u6211\u5df2\u7d93\u8eba\u4e09\u6b21\u4e86'], [1, '\u8eba\u4e09\u6b21\uff0c\u5831\u4ec7\u4e09\u6b21\uff0c\u5212\u7b97']],
    [[0, '\u6211\u5011\u76df\u4eca\u665a\u8981\u62ff\u4e0b\u57ce\uff0c{\u76dfB} \u4f60\u5011\u6e96\u5099\u597d\u4e86\u55ce\uff1f'], [1, '\u6e96\u5099\u597d\u4e86\uff0c\u6e96\u5099\u597d\u770b\u4f60\u5011\u8eba'], [0, '\u4e0a\u6b21\u6211\u5011\u53ea\u8f38\u4e00\u9ede\u9ede'], [1, '\u4e0a\u6b21\u4f60\u5011\u5168\u76df\u53ea\u5269\u76df\u4e3b\u7ad9\u8457'], [2, '\u76df\u4e3b\u7ad9\u8457\u662f\u56e0\u70ba\u4ed6\u6839\u672c\u6c92\u885d'], [0, '@{C} \u4f60\u54ea\u908a\u7684\uff1f'], [2, '\u6211\u662f\u770b\u6232\u7684\u90a3\u908a']],
    [[0, '{\u76dfA} \u8ddf {\u76dfB} \u53c8\u6253\u8d77\u4f86\u4e86'], [1, '@{A} \u9019\u5169\u76df\u6bcf\u9031\u90fd\u6253\uff0c\u50cf\u5728\u8ffd\u5287'], [2, '\u9019\u9031\u7684\u5287\u60c5\u662f\u8ab0\u5148\u53eb\u5abd\u5abd'], [3, '\u6211\u62bc {\u76dfB}\uff0c\u4ed6\u5011\u76df\u4e3b\u4e0a\u6b21\u6253\u5230\u4e00\u534a\u8aaa\u8981\u5403\u98ef'], [0, '\u6211\u62bc\u57ce\u9580\uff0c\u57ce\u9580\u6700\u6158']],
    [[0, '\u6c42\u548c\u6587\u5beb\u597d\u4e86\uff0c\u8ab0\u5e6b\u6211\u770b\u4e00\u4e0b'], [1, '@{A} \u7b2c\u4e00\u53e5\u5beb\u300c\u6211\u5011\u932f\u4e86\u300d\u5c31\u597d'], [0, '\u9019\u6a23\u592a\u6c92\u9762\u5b50\u4e86\u5427'], [2, '\u9762\u5b50\u8ddf\u57ce\uff0c\u4f60\u9078\u4e00\u500b'], [0, '\u2026\u2026\u6211\u9078\u57ce'], [3, '\u90a3\u4f60\u7e7c\u7e8c\u6253\uff0c\u6211\u5011\u5148\u53bb\u5403\u5bb5\u591c']],
    
    [[0, '\u6211\u8981\u885d +10 \u4e86\uff0c\u5927\u5bb6\u5e6b\u6211\u96c6\u6c23'], [1, '@{A} \u96c6\u6c23\uff01'], [2, '\u96c6\u6c23\uff0c\u7206\u4e86\u788e\u7247\u7d66\u6211'], [3, '\u5148\u622a\u5716\uff0c\u7206\u4e86\u624d\u6709\u7d00\u5ff5'], [0, '\u2026\u2026\uff08\u6c89\u9ed8\uff09'], [1, '@{A} \u600e\u9ebc\u4e0d\u8aaa\u8a71\u4e86'], [0, '\u6211\u53bb\u627e\u65b0\u6b66\u5668\u4e86']],
    [[0, '\u6536 {item}\uff0c\u50f9\u9322\u597d\u8ac7'], [1, '@{A} \u6211\u6709\uff0c\u4f60\u51fa\u591a\u5c11\uff1f'], [0, '\u4e00\u842c'], [1, '\u4e00\u842c\uff1f\u4f60\u662f\u5728\u6536\u9084\u662f\u5728\u64bf'], [0, '\u90a3\u4e00\u842c\u96f6\u4e00'], [2, '\u96f6\u4e00\uff0c\u597d\u6709\u8aa0\u610f\u5594'], [1, '\u6210\u4ea4\uff08\u624d\u602a\uff09']],
    [[0, '\u5927\u5bb6\u5c0f\u5fc3\uff0c\u6709\u4eba\u7528\u5047\u7684\u795d\u798f\u5377\u8a50\u9a19'], [1, '@{A} \u600e\u9ebc\u5206\u8fa8\uff1f'], [0, '\u300c\u795d\u8914\u300d\u7684\u8914\u662f\u8863\u5b57\u65c1\u7684'], [2, '\u6211\u525b\u525b\u8cb7\u7684\u90a3\u5f35\u2026\u2026'], [3, '@{C} \u606d\u559c\u4f60\uff0c\u4f60\u8cb7\u5230\u7684\u662f\u795d\u8914\u5377'], [2, '\u6211\u8981\u53bb\u627e GM \u4e86']],
    [[0, '@{B} \u4f60\u525b\u525b\u8ce3\u6211\u7684 {item} \u662f\u58de\u7684'], [1, '@{A} \u5929\u5802\u7684\u6771\u897f\u54ea\u6709\u58de\u7684'], [0, '\u5f37\u5316\u503c\u8ddf\u4f60\u8aaa\u7684\u4e0d\u4e00\u6a23'], [1, '\u90a3\u662f\u4f60\u885d\u7206\u4e86\u5427'], [0, '\u6211\u9084\u6c92\u885d\uff01'], [2, '\u9084\u6c92\u885d\u5c31\u7206\uff0c\u9019\u662f\u9810\u8a00\u5bb6']],
    [[0, '{map} \u639b\u4e86\u4e00\u665a\u7d42\u65bc\u51fa {item}'], [1, '@{A} \u606d\u559c\uff01\u8acb\u5403\u96de\u6392'], [2, '\u6b50\u7687\u964d\u81e8\uff0c\u6478\u6478'], [3, '\u622a\u5716\u4e86\u55ce\uff1f\u6c92\u622a\u5716\u4e0d\u7b97'], [0, '\u622a\u4e86\u5341\u5f35\uff0c\u73fe\u5728\u4e0d\u6562\u7528'], [1, '\u90a3\u5c31\u653e\u5009\u5eab\u4f9b\u8d77\u4f86\u5427']],
    [[0, '\u6709\u4eba\u6253\u904e {mob} \u55ce\uff1f\u6703\u4e0d\u6703\u6389 {item}'], [1, '@{A} \u6703\uff0c\u4f46\u6211\u6253\u4e86\u4e00\u500b\u79ae\u62dc\u624d\u51fa\u4e00\u500b'], [2, '\u6211\u6253\u5169\u5c0f\u6642\u5c31\u51fa\u4e86 XD'], [1, '@{C} \u4f60\u9589\u5634'], [3, '\u9019\u5c31\u662f\u5929\u5802\u7684\u516c\u5e73\uff1a\u4e00\u9ede\u90fd\u4e0d\u516c\u5e73']],
    
    [[0, '\u6709\u6c92\u6709\u5927\u5927\u53ef\u4ee5\u5e36\u6211\u7df4\u529f\uff1f'], [1, '@{A} \u6211\u5e36\u4f60\uff0c\u8ddf\u6211\u4f86'], [0, '\u8b1d\u8b1d\u5927\u5927\uff01\u8981\u53bb\u54ea\u88e1\uff1f'], [1, '\u9f8d\u4e4b\u8c37'], [2, '@{A} \u5feb\u8dd1\uff0c\u90a3\u662f\u50b3\u8aaa\u4e2d\u7684\u300c\u65b0\u624b\u9001\u884c\u5718\u300d'], [0, '\u2026\u2026\u6211\u9084\u662f\u81ea\u5df1\u7df4\u5427']],
    [[0, '@{B} \u53ef\u4ee5\u501f\u6211\u4e00\u9ede\u5929\u5e63\u55ce'], [1, '@{A} \u4f60\u4e0a\u6b21\u501f\u7684\u9084\u6c92\u9084'], [0, '\u90a3\u662f\u4e0a\u4e0a\u6b21'], [1, '\u4e0a\u6b21\u4e5f\u6c92\u9084'], [2, '\u9019\u5c31\u662f\u5929\u5802\u7684\u50b5\u52d9\u5faa\u74b0'], [0, '\u6211\u6703\u9084\u7684\uff01\u7b49\u6211\u885d\u88dd\u6210\u529f'], [3, '\u90a3\u5c31\u662f\u6c38\u9060\u4e0d\u6703\u9084\u4e86']],
    [[0, '@{B} \u6211\u559c\u6b61\u4f60\u5f88\u4e45\u4e86'], [1, '@{A} \u6b38\uff1f\u5728\u983b\u9053\u544a\u767d\uff1f'], [2, '\u622a\u5716\u622a\u5716'], [3, '\u5728\u4e00\u8d77\uff01\u5728\u4e00\u8d77\uff01'], [1, '\u2026\u2026\u6211\u5011\u5148\u7d44\u968a\u770b\u770b'], [0, '\u597d\uff01'], [2, '\u5929\u5802\u53c8\u4e00\u5c0d\uff0c\u5f9e\u7d44\u968a\u958b\u59cb']],
    [[0, '\u525b\u525b\u5728 {map} \u88ab {mob} \u570d\u6bc6\uff0c\u597d\u75db'], [1, '@{A} \u90a3\u908a\u8981\u958b\u7bc4\u570d\u6280\u5566'], [0, '\u6211\u662f\u5996\u7cbe\uff0c\u6c92\u6709\u7bc4\u570d\u6280'], [2, '\u90a3\u4f60\u5c31\u662f {mob} \u7684\u7bc4\u570d\u6280\u76ee\u6a19'], [3, '\u606d\u559c\u6210\u70ba\u4eca\u5929\u7684\u5730\u7344\u7b11\u8a71\u4e3b\u89d2']],
    [[0, '{lv} \u7b49\u8a72\u53bb\u54ea\u7df4\uff1f'], [1, '@{A} {map} \u5427\uff0c{mob} \u7d93\u9a57\u4e0d\u932f'], [2, '+1\uff0c\u9806\u4fbf\u64bf {item}'], [3, '\u8a18\u5f97\u5e36\u7d05\u6c34\uff0c\u4e0d\u7136\u4f60\u6703\u8b8a\u6210 {mob} \u7684\u7d93\u9a57'], [0, '\u597d\u5594\uff0c\u8b1d\u8b1d\u5404\u4f4d\u5927\u5927'], [1, '\u4e0d\u5ba2\u6c23\uff0c\u8eba\u4e86\u4e0d\u8981\u602a\u6211\u5011']],
    
    [[0, '\u4f86\u90fd\u4f86\u4e86\uff0c{map} \u90fd\u5230\u9580\u53e3\u4e86'], [1, '@{A} \u90a3\u5c31\u9032\u53bb\u5427'], [0, '\u53ef\u662f\u88e1\u9762\u7684 {mob} \u597d\u5147'], [1, '\u4f86\u90fd\u4f86\u4e86'], [0, '\u2026\u2026\u6211\u8eba\u4e86'], [2, '\u4f86\u90fd\u4f86\u4e86\uff0c\u8eba\u90fd\u8eba\u4e86']],
    [[0, '\u6211\u4eca\u5929\u88ab {mob} \u786c\u63a7\u4e86\u4e00\u6574\u665a'], [1, '@{A} \u6211\u88ab\u9019\u500b\u983b\u9053\u786c\u63a7\u4e86\u4e00\u6574\u665a'], [2, '\u6211\u88ab\u6211\u8001\u95c6\u786c\u63a7\u4e86\u4e00\u6574\u5929'], [3, '\u53ea\u6709\u6211\u88ab\u5e8a\u786c\u63a7\u55ce'], [0, '\u4f60\u5011\u90fd\u597d\u6158\uff0c\u6211\u597d\u958b\u5fc3']],
    [[0, '\u8b1b\u500b\u5730\u7344\u7b11\u8a71'], [1, '@{A} \u4f60\u7684\u88dd\u5099'], [0, '\u2026\u2026\u6211\u4e0d\u8a72\u554f\u7684'], [2, '\u518d\u8b1b\u4e00\u500b'], [1, '\u4f60\u7684\u5b58\u6b3e'], [3, '\u5225\u8b1b\u4e86\uff0c\u4ed6\u5df2\u7d93\u5728\u54ed\u4e86'], [1, '\u6700\u5f8c\u4e00\u500b\uff1a\u4f60\u525b\u525b\u885d\u7684\u90a3\u628a']],
    [[0, '\u6211\u767c\u73fe\u4e00\u500b\u5929\u5802\u771f\u7406'], [1, '@{A} \u8aaa\u4f86\u807d\u807d'], [0, 'PK \u8f38\u7684\u4eba\u90fd\u8aaa\u7db2\u8def\u5ef6\u9072'], [2, '\u7136\u5f8c\u5462\uff1f'], [0, '\u5f9e\u4f86\u6c92\u6709\u4eba\u8d0f\u4e86\u8aaa\u662f\u56e0\u70ba\u7db2\u8def\u5ef6\u9072'], [3, '\u9019\u53e5\u53ef\u4ee5\u53bb\u8b1b\u812b\u53e3\u79c0\u4e86']],
    [[0, '\u4f60\u5011\u662f i \u4eba\u9084\u662f e \u4eba\uff1f'], [1, '@{A} \u983b\u9053 e \u4eba\uff0c\u88ab\u55c6 i \u4eba'], [2, '\u6211\u662f\u7d44\u968a e \u4eba\uff0c\u6253\u738b i \u4eba'], [3, '\u6211\u662f P \u4eba\uff0c\u653b\u57ce\u5f9e\u4f86\u4e0d\u6e96\u6642'], [0, '\u6211\u662f J \u4eba\uff0c\u6211\u5df2\u7d93\u6392\u597d\u4eca\u665a\u7684\u6b7b\u4ea1\u6642\u9593\u4e86']],
    [[0, '\u5c0a\u561f\u5047\u561f\uff0c{mob} \u771f\u7684\u6703\u6389 {item}\uff1f'], [1, '@{A} \u5c0a\u561f'], [2, '\u5047\u561f\uff0c\u6211\u6253\u4e86\u4e09\u5929\u6c92\u770b\u904e'], [3, '\u6211\u770b\u904e\uff0c\u5728\u5922\u88e1'], [0, '\u4f60\u5011\u5230\u5e95\u8ab0\u8aaa\u7684\u662f\u771f\u7684'], [1, '\u4f60\u81ea\u5df1\u6253\u6253\u770b\u554a']],
    
    [[0, '\u310b\u5011\u3109\u5728\u3107\uff1f'], [1, '@{A} \u5728\u311a\uff0c\u310e\u3127\u3124\u4ec0\u3107\uff1f'], [2, '\u597d\u4e45\u6c92\u770b\u5230\u6ce8\u97f3\u6587\u4e86'], [3, '\u8001\u4eba\u9650\u5b9a\u7684\u8a9e\u8a00'], [0, '\u6211\u89ba\u5f97\u6211\u9084\u5f88\u5e74\u8f15'], [1, '\u4f60\u6703\u6253\u6ce8\u97f3\u6587\u5c31\u5df2\u7d93\u4e0d\u5e74\u8f15\u4e86']],
    [[0, '\u6709\u4eba\u4ee5\u524d\u73a9\u904e\u6953\u4e4b\u8c37\u55ce\uff1f'], [1, '@{A} \u6709\uff01\u6211\u5728\u81ea\u7531\u5e02\u5834\u64fa\u6524\u64fa\u5230\u7761\u8457'], [2, '\u6211\u73a9 RO\uff0c\u5728\u666e\u9686\u5fb7\u62c9\u5750\u5730\u4e0a\u56de\u8840'], [3, '\u6211\u53ea\u73a9\u5929\u5802\uff0c\u4e00\u8def\u5f9e\u7db2\u5496\u6253\u5230\u73fe\u5728'], [0, '\u539f\u4f86\u5927\u5bb6\u90fd\u662f\u8001\u4eba'], [1, '\u8001\u4eba\u5728\u983b\u9053\u958b\u540c\u5b78\u6703']],
    [[0, '\u4ee5\u524d\u653b\u57ce\u90fd\u8981\u5728\u7db2\u5496\u5305\u4e00\u6574\u6392'], [1, '@{A} \u5c0d\uff01\u9084\u8981\u7a7f\u76df\u670d'], [2, '\u6253\u8f38\u4e86\u4e00\u8d77\u7f75\uff0c\u6253\u8d0f\u4e86\u4e00\u8d77\u53eb\u96de\u6392'], [3, '\u7db2\u5496\u8001\u95c6\u6bd4\u6211\u5011\u9084\u7dca\u5f35'], [0, '\u73fe\u5728\u60f3\u60f3\uff0c\u90a3\u6392\u4eba\u6bd4\u90a3\u5ea7\u57ce\u91cd\u8981']],
    [[0, '\u4ee5\u524d\u5728\u983b\u9053\u558a +1 \u7684\u4eba\u9084\u5728\u55ce\uff1f'], [1, '+1\uff08\u8209\u624b\uff09'], [2, '+1\uff08\u8001\u4eba\u5831\u5230\uff09'], [3, '+1\uff0c\u8170\u75db\u4f46\u624b\u6307\u9084\u5728'], [0, '\u2026\u2026\u597d\uff0c\u611f\u52d5'], [1, '\u6211\u5011\u90fd\u8001\u4e86\uff0c\u4f46\u624b\u6307\u9084\u8a18\u5f97']],
    
    [[0, '\u3010\u76f4\u64ad\u4e2d\u3011\u6211\u73fe\u5728\u8981\u55ae\u6311 {mob}\uff0c\u5927\u5bb6\u5e6b\u6211\u96c6\u6c23'], [1, '@{A} \u96c6\u6c23\uff01'], [2, '\u76f4\u64ad\u500b {mob} \u4e5f\u8981\u96c6\u6c23\u5594'], [0, '\u2026\u2026\u5b83\u597d\u50cf\u6bd4\u6211\u60f3\u50cf\u7684\u5f37'], [3, '\u76f4\u64ad\u4e3b\u9663\u4ea1\uff0c\u4e0b\u64ad'], [0, '\u9084\u6c92\uff01\u6211\u56de\u6751\u88dc\u500b\u7d05\u6c34\u5c31\u56de\u4f86']],
    [[0, '\u807d\u8aaa {\u76dfA} \u7684\u76df\u4e3b\u8ddf {\u76dfB} \u7684\u526f\u76df\u4e3b\u5728\u4ea4\u5f80'], [1, '@{A} \u771f\u7684\u5047\u7684\uff1f\u90a3\u4eca\u665a\u653b\u57ce\u600e\u9ebc\u6253'], [2, '\u6253\u5047\u7684\u5427\uff0c\u5927\u5bb6\u5728 {map} \u62cd\u5a5a\u7d17'], [3, '\u9019\u662f\u6230\u7565\u806f\u59fb'], [0, '\u6211\u53ea\u662f\u807d\u8aaa\u7684\uff0c\u4e0d\u8981\u8aaa\u662f\u6211\u8b1b\u7684'], [1, '\u4f60\u5df2\u7d93\u5728\u983b\u9053\u8b1b\u4e86']],
    [[0, '\u5404\u4f4d\uff0c\u6211\u8ddf @{B} \u8981\u5728 {map} \u7d50\u5a5a\u4e86'], [1, '\u5c0d\uff0c\u5927\u5bb6\u8a18\u5f97\u4f86'], [2, '\u7d05\u5305\u8981\u5305\u7d05\u6c34\u55ce'], [3, '\u6211\u53ef\u4ee5\u7576\u4f34\u90ce\u55ce\uff1f\u6211\u6709 +0 \u7684\u79ae\u670d'], [0, '\u6b61\u8fce\uff0c\u5e36 {item} \u4f86\u7684\u53ef\u4ee5\u5750\u524d\u6392'], [2, '\u90a3\u6211\u5750\u6700\u5f8c\u4e00\u6392']],
    [[0, '\u525b\u525b\u6709\u4eba\u7528 1 \u584a\u9322\u8cb7\u8d70\u6211\u7684 {item}'], [1, '@{A} \u4f60\u662f\u4e0d\u662f\u5c11\u6253\u4e00\u500b\u96f6'], [0, '\u5c11\u6253\u4e09\u500b'], [2, '\u9019\u4e0d\u662f\u4ea4\u6613\uff0c\u9019\u662f\u505a\u6148\u5584'], [3, '\u90a3\u500b\u8cb7\u5bb6\u662f\u8ab0\uff1f\u6211\u4e5f\u60f3\u8ddf\u4ed6\u4ea4\u6613'], [0, '\u2026\u2026\u6211\u5148\u53bb\u51b7\u975c\u4e00\u4e0b']],
    [[0, '\u8acb\u554f {map} \u600e\u9ebc\u8d70\uff1f'], [1, '@{A} \u51fa\u6751\u5f80\u53f3\uff0c\u770b\u5230 {mob} \u5f80\u5de6'], [2, '\u4f60\u4e0d\u8981\u4e82\u6559\uff0c\u90a3\u662f\u5f80 {mob} \u7684\u5634\u5df4\u8d70'], [1, '\u9019\u6a23\u6bd4\u8f03\u5feb\u5347\u7d1a\u554a'], [3, '\u65b0\u624b\u4e0d\u8981\u76f8\u4fe1\u983b\u9053\uff0c\u76f8\u4fe1\u5730\u5716'], [0, '\u6211\u5df2\u7d93\u5230 {mob} \u7684\u5634\u5df4\u4e86']],
    [[0, '\u6211\u8981\u5ba3\u5e03\u4e00\u4ef6\u4e8b'], [1, '@{A} \u4f60\u8981\u9000\u5751\u4e86\u55ce\uff1f'], [0, '\u4e0d\u662f'], [2, '\u4f60\u8981\u7d50\u5a5a\u4e86\uff1f'], [0, '\u4e0d\u662f\uff0c\u6211\u885d\u4e0a +7 \u4e86'], [3, '\u606d\u559c\uff01'], [1, '\u2026\u2026\u9019\u6bd4\u7d50\u5a5a\u9084\u96e3']],
    [[0, '\u6709\u4eba\u770b\u5230 @{B} \u55ce\uff1f\u4e09\u5929\u6c92\u4e0a\u7dda\u4e86'], [1, '\u4ed6\u8aaa\u4ed6\u8981\u5c08\u5fc3\u8003\u8a66'], [2, '\u8003\u8a66\uff1f\u4ed6\u4e0d\u662f\u4e09\u5341\u6b72\u4e86'], [1, '\u8003\u99d5\u7167'], [3, '\u9019\u500b\u6bd4\u6253 {mob} \u9084\u96e3'], [0, '\u795d\u4ed6\u9806\u5229\uff0c\u56de\u4f86\u8acb\u5927\u5bb6\u5403\u96de\u6392']],
    [[0, '{\u76dfA} \u8981\u9078\u65b0\u76df\u4e3b\u4e86\uff0c\u6709\u4eba\u8981\u53c3\u9078\u55ce\uff1f'], [1, '\u6211\uff01\u6211\u7684\u653f\u898b\u662f\u6bcf\u5929\u767c\u7d05\u6c34'], [2, '\u6211\u7684\u653f\u898b\u662f\u653b\u57ce\u4e0d\u7528\u53bb'], [3, '\u6211\u6295 @{C}'], [1, '\u70ba\u4ec0\u9ebc\uff1f'], [3, '\u56e0\u70ba\u6211\u4e5f\u4e0d\u60f3\u53bb']],
    [[0, '\u525b\u525b\u6211\u628a @{B} \u7684\u540d\u5b57\u6539\u6210\u300c{mob}\u300d\u653e\u5728\u597d\u53cb\u6e05\u55ae'], [1, '@{A} \u96e3\u602a\u4f60\u6bcf\u6b21\u770b\u5230\u6211\u90fd\u8981\u6253\u6211'], [2, '\u7b11\u6b7b'], [0, '\u9019\u53eb\u60c5\u611f\u6295\u5c04'], [1, '\u90a3\u6211\u4e5f\u628a\u4f60\u6539\u6210\u300c\u56de\u5377\u300d'], [0, '\u2026\u2026\u9019\u662f\u5728\u8aaa\u6211\u5f88\u6703\u8dd1\u55ce']],
    [[0, '\u6709\u4eba\u5728 {map} \u64bf\u5230\u4e00\u500b {item} \u55ce\uff1f\u6211\u525b\u525b\u6389\u4e86'], [1, '@{A} \u6709\uff0c\u6211\u6b63\u5728\u7a7f'], [0, '\u9084\u6211'], [1, '\u958b\u73a9\u7b11\u7684\uff0c\u6211\u5728 {map} \u7b49\u4f60'], [2, '\u983b\u9053\u96e3\u5f97\u6709\u597d\u4eba'], [3, '\u4ed6\u7b49\u7b49\u6703\u8aaa\u8981\u6536\u4fdd\u7ba1\u8cbb']],
    [[0, '\u4eca\u5929\u662f\u6211\u73a9\u9019\u500b\u904a\u6232\u7684\u7b2c\u4e00\u5343\u5929'], [1, '@{A} \u606d\u559c\uff01\u6709\u4ec0\u9ebc\u611f\u60f3\uff1f'], [0, '\u611f\u60f3\u662f\u6211\u7684 {item} \u9084\u662f +0'], [2, '\u4e00\u5343\u5929\u9084\u662f +0\uff0c\u9019\u662f\u4e00\u7a2e\u5805\u6301'], [3, '\u9019\u53eb\u4e0d\u5fd8\u521d\u5fc3'], [0, '\u8b1d\u8b1d\u5927\u5bb6\uff0c\u6211\u5148\u53bb\u54ed\u4e00\u4e0b']],
    [[0, '\u6709\u6c92\u6709\u4eba\u6703\u4fee\u96fb\u8166\uff1f\u6211\u7684 {mob} \u4e00\u76f4\u5361\u5728\u7246\u88e1'], [1, '@{A} \u90a3\u4e0d\u662f\u96fb\u8166\u554f\u984c\uff0c\u662f {mob} \u60f3\u9003\u8d70'], [2, '\u4f60\u8981\u4e0d\u8981\u653e\u5b83\u4e00\u99ac'], [0, '\u5b83\u5361\u8457\u6211\u4e5f\u5361\u8457\uff0c\u6211\u5011\u4e00\u8d77\u5361'], [3, '\u9019\u662f\u5929\u5802\u7248\u7684\u7f85\u5bc6\u6b50\u8207\u8331\u9e97\u8449']],
    [[0, '{lv} \u7b49\u7684\u6642\u5019\u6211\u4ee5\u70ba\u6211\u5929\u4e0b\u7121\u6575'], [1, '@{A} \u7136\u5f8c\u5462'], [0, '\u7136\u5f8c\u6211\u53bb\u4e86 {map}'], [2, '\u61c2\u4e86\uff0c\u7136\u5f8c\u5c31\u56de\u6751\u4e86'], [0, '\u56de\u4e86\u4e09\u6b21'], [3, '{map} \u6559\u6703\u6211\u5011\u8b19\u865b']],
    [[0, '\u6709\u4eba\u8981\u807d\u6211\u5531\u6b4c\u55ce\uff1f'], [1, '@{A} \u4e0d\u8981'], [2, '\u8981\uff01'], [0, '\u266a{mob}\uff5e\u4f60\u70ba\u4ec0\u9ebc\u9019\u9ebc\u5147\uff5e\u266a'], [3, '\u6211\u6536\u56de\u525b\u525b\u7684\u300c\u8981\u300d'], [0, '\u9084\u6709\u7b2c\u4e8c\u6bb5'], [1, '\u6c42\u6c42\u4f60\u4e0d\u8981']],
    [[0, '\u5404\u4f4d\uff0c\u6211\u525b\u525b\u88ab {mob} \u6253\u5230\u65b7\u7dda'], [1, '@{A} {mob} \u6703\u6253\u65b7\u7dda\uff1f'], [0, '\u5b83\u6253\u6211\u7684\u6642\u5019\u6211\u7684\u7db2\u8def\u525b\u597d\u65b7\u4e86'], [2, '{mob} \u6709\u7db2\u8def\u653b\u64ca\u6280\u80fd'], [3, '\u65b0\u7248\u672c\u7684\u602a\u90fd\u9019\u9ebc\u5f37\u55ce'], [0, '\u4f60\u5011\u4e0d\u8981\u518d\u4e82\u50b3\u4e86']],
    [[0, '{\u76dfA} \u7684\u4eba\u4eca\u665a\u8981\u53bb {map} \u591c\u904a'], [1, '@{A} \u591c\u904a\uff1f\u90a3\u88e1\u90fd\u662f {mob}'], [0, '\u5c0d\uff0c\u6240\u4ee5\u53eb\u591c\u904a'], [2, '\u90a3\u53eb\u9001\u547d'], [3, '\u6211\u5831\u540d\uff0c\u5e36 {item} \u53bb'], [1, '\u90a3\u6211\u5728 {map} \u9580\u53e3\u5e6b\u4f60\u5011\u6536\u5c4d']],
    [[0, '\u6211\u767c\u73fe\u983b\u9053\u88e1\u6709\u4e00\u500b AI'], [1, '@{A} \u8ab0\uff1f'], [0, '\u5c31\u662f\u90a3\u500b\u56de\u7b54\u90fd\u5f88\u5feb\u7684'], [2, '\u90a3\u662f\u6211\uff0c\u6211\u53ea\u662f\u5f88\u9592'], [3, '\u6211\u624d\u662f AI\uff0c\u6211\u53eb\u4f60\u5011\u65e9\u9ede\u7761'], [0, '\u2026\u2026\u597d\u5427\uff0c\u5927\u5bb6\u90fd\u5f88\u50cf AI']],
    [[0, '\u6709\u4eba\u8981\u5718\u8cfc\u96de\u6392\u55ce\uff1f'], [1, '@{A} \u4f60\u5728\u5929\u5802\u88e1\u8ce3\u96de\u6392\uff1f'], [0, '\u73fe\u5be6\u7684\uff0c\u6211\u5728\u7db2\u5496'], [2, '+1 \u4e0d\u5207\u4e0d\u8fa3'], [3, '+1 \u8981\u8fa3'], [1, '\u2026\u2026\u90a3\u6211\u4e5f +1'], [0, '\u597d\uff0c\u4e00\u5171\u56db\u4efd\uff0c\u8ab0\u4ed8\u9322']],
    [[0, '\u5404\u4f4d\uff0c{map} \u7684 {mob} \u5b78\u6703\u4e86\u65b0\u6280\u80fd'], [1, '@{A} \u4ec0\u9ebc\u6280\u80fd\uff1f'], [0, '\u5b83\u6703\u7b49\u4f60\u559d\u7d05\u6c34\u7684\u6642\u5019\u624d\u6253\u4f60'], [2, '\u9019\u4e0d\u662f\u65b0\u6280\u80fd\uff0c\u9019\u662f\u4e00\u76f4\u90fd\u9019\u6a23'], [3, '\u90a3\u53eb\u7b49\u4f60\u88dc\u5b8c\u518d\u6536\u5272'], [0, '\u597d\u9670\u96aa']],
    [[0, '\u6211\u6c7a\u5b9a\u4ee5\u5f8c\u53ea\u73a9\u8f14\u52a9'], [1, '@{A} \u70ba\u4ec0\u9ebc\uff1f'], [0, '\u56e0\u70ba\u6211\u7576\u8f38\u51fa\u90fd\u6c92\u4eba\u88dc\u6211'], [2, '\u90a3\u4f60\u7576\u8f14\u52a9\u8ab0\u88dc\u4f60'], [0, '\u2026\u2026\u6211\u6c92\u60f3\u5230\u9019\u500b'], [3, '\u6b61\u8fce\u52a0\u5165\u88dc\u5e2b\u53d7\u5bb3\u8005\u5354\u6703']],
  ];
  
  var ME_SCENES = [
    [[0, '@{ME} \u4f60\u662f\u4e0d\u662f {myLv} \u7b49\u90a3\u500b{myCls}\uff1f\u6211\u525b\u525b\u597d\u50cf\u5728 {myMap} \u770b\u5230\u4f60'], [1, '@{A} \u6709\uff0c\u6211\u4e5f\u770b\u5230\uff0c\u6253\u602a\u5f88\u8a8d\u771f']],
    [[0, '@{ME} \u4f60\u639b\u6a5f\u90fd\u4e0d\u7528\u7761\u89ba\u7684\u55ce'], [1, '\u4eba\u5bb6\u662f{myCls}\uff0c\u4e0d\u9700\u8981\u7761\u7720'], [0, '@{B} \u539f\u4f86{myCls}\u662f\u9019\u6a23\u7df4\u7684']],
    [[0, '\u983b\u9053\u88e1\u8ab0\u6700\u809d\uff1f\u6211\u6295 @{ME}'], [1, '+1\uff0c{myLv} \u7b49\u9084\u5728 {myMap} \u6490\u8457'], [2, '\u809d\u5e1d\uff0c\u656c\u4f60\u4e00\u74f6\u7d05\u6c34']],
    [[0, '@{ME} \u4f60\u5011{myCls}\u7f3a\u4e0d\u7f3a\u968a\u53cb\uff1f'], [1, '@{A} \u4f60\u5148\u554f\u4ed6\u8981\u4e0d\u8981\u4f60\u5566 XD']],
    [[0, '\u525b\u525b {myMap} \u6709\u500b{myCls}\u597d\u731b\uff0c\u597d\u50cf\u53eb {ME}'], [1, '@{A} \u6211\u77e5\u9053\u4ed6\uff0c\u6bcf\u5929\u90fd\u5728'], [2, '\u4f4e\u8abf\u7684\u5f37\u8005\uff0c\u4e0d\u5728\u983b\u9053\u5634']],
    [[0, '@{ME} \u4f60\u4e0a\u6b21\u662f\u4e0d\u662f\u5728\u983b\u9053\u554f\u554f\u984c\uff1f\u6211\u5f8c\u4f86\u624d\u770b\u5230'], [1, '\u983b\u9053\u592a\u5feb\u4e86\uff0c\u554f\u984c\u90fd\u88ab\u6d17\u6389 XD']],
    [[0, '@{ME} \u665a\u4e0a\u8981\u4e0d\u8981\u4e00\u8d77\u6253\u738b'], [1, '@{A} \u4f60\u5148\u554f\u4ed6\u5e7e\u9ede\u6709\u7a7a'], [0, '\u4ed6\u662f{myCls}\uff0c\u61c9\u8a72\u96a8\u6642\u6709\u7a7a\u5427']],
    [[0, '\u6709\u4eba\u8ddf @{ME} \u540c\u76df\u55ce\uff1f\u60f3\u6316\u89d2'], [1, '@{A} \u6316\u89d2\u8981\u5148\u6e96\u5099\u7d05\u6c34\u7576\u898b\u9762\u79ae'], [2, '@{ME} \u4e0d\u8981\u88ab\u9a19\uff0c\u90a3\u76df\u90fd\u5728\u8eba']]
  ];
  var meUsed = {};
  var postMeScene = function () {
    var R = window.__afkWcRoster; if (!R || typeof R.list !== 'function') return false;
    var roster = R.list(); if (roster.length < 6) return false;
    var m = me(); if (!m.name || m.name === '\u4f60') return false;
    var now = Date.now(), idx = []; for (var i = 0; i < ME_SCENES.length; i++) if (!(meUsed[i] > now - SCENE_GAP)) idx.push(i);
    if (!idx.length) return false;
    var mk = idx[rnd(idx.length)]; meUsed[mk] = now;
    var scene = ME_SCENES[mk], names = [];
    while (names.length < 3) { var n = roster[rnd(roster.length)]; if (names.indexOf(n) < 0 && n !== m.name) names.push(n); }
    var mm = m.map || '\u6751\u838a';
    var delay = 0;
    scene.forEach(function (tn) {
      var who = names[tn[0]];
      var text = tn[1].replace(/\{A\}/g, names[0]).replace(/\{B\}/g, names[1]).replace(/\{ME\}/g, m.name)
        .replace(/\{myLv\}/g, String(m.lv)).replace(/\{myCls\}/g, m.cls).replace(/\{myMap\}/g, mm);
      setTimeout(function () { if (canTalk()) say(who, text); }, delay);
      delay += 1200 + rnd(1400);
    });
    return scene.length;
  };
  var CLAN_FALLBACK = ['\u591c\u884c\u72fc\u76df', '\u8aaa\u5cf6\u5b88\u8b77\u8005', '\u7d05\u6c34\u4e0d\u5920\u76df', '\u8eba\u5e73\u806f\u76df', '\u885d\u7206\u53d7\u5bb3\u8005\u5354\u6703', '\u5947\u5ca9\u591c\u5e02\u76df', '\u53e4\u9b6f\u4e01\u6751\u53e3\u5e6b', '\u9f8d\u8c37\u9001\u884c\u5718', '\u56de\u5377\u7b2c\u4e00\u76df', '\u5929\u5802\u725b\u99ac\u6703'];
  var sceneUsed = {}, SCENE_GAP = 4 * 3600 * 1000;
  var forced = null;
  if (typeof window._wcMakeName === 'function') {
    var oMake = window._wcMakeName;
    window._wcMakeName = function () {
      if (forced) { var f = forced; forced = null; return f; }
      return oMake.apply(this, arguments);
    };
    try { (0, eval)('_wcMakeName = window._wcMakeName'); } catch (e) {}
  }
  var canTalk = function () {
    try {
      if (document.hidden || localStorage.getItem('afk_world_mute') === '1') return false;
      var g = document.getElementById('game-screen'); if (!g || g.classList.contains('hidden')) return false;
      if (typeof player === 'undefined' || !player || !player.cls) return false;
      return !(typeof state !== 'undefined' && state && state.ff);
    } catch (e) { return false; }
  };
  var spawnAs = function (name) {
    forced = name; var id = null; try { id = _wcSpawnNpc(); } catch (e) {} forced = null;
    
    try { if (id && _wcNpcs[id] && _wcNpcs[id].name !== name) { _wcNpcs[id].name = name; _wcNpcs[id].clanLeader = false; } } catch (e) {}
    return id;
  };
  var say = function (name, text) {
    var id = spawnAs(name); if (!id) return;
    logWorld('<span class="wc-answer wc-idle-chat">' + _wcNameHtml(id) + '\uff1a' + _wcEsc(text) + '</span>');
  };
  var postScene = function () {
    var R = window.__afkWcRoster; if (!R || typeof R.list !== 'function') return false;
    var roster = R.list(); if (roster.length < 6) return false;
    var now = Date.now();
    var idx = []; for (var i = 0; i < SCENES.length; i++) if (!(sceneUsed[i] > now - SCENE_GAP)) idx.push(i);
    if (!idx.length) return false;
    var k = idx[rnd(idx.length)]; sceneUsed[k] = now;
    var scene = SCENES[k], names = [];
    while (names.length < 4) { var n = roster[rnd(roster.length)]; if (names.indexOf(n) < 0) names.push(n); }
    var f = { map: '\u5996\u9b54\u68ee\u6797', mob: '\u5996\u9b54', item: '\u597d\u6771\u897f', lv: 30 };
    try { if (typeof R.facts === 'function') f = R.facts() || f; } catch (e) {}
    var clanOf = function (n) { try { var id = spawnAs(n); var c = id && _wcNpcs[id] && _wcNpcs[id].clanName; return c || ''; } catch (e) { return ''; } };
    var needClan = scene.some(function (t) { return /\{\u76df[AB]\}/.test(t[1]); });
    var cA = '', cB = '';
    if (needClan) {
      cA = clanOf(names[0]); cB = clanOf(names[1]);
      if (!cA) cA = pickRaw(CLAN_FALLBACK);
      if (!cB || cB === cA) { var g = 0; do { cB = pickRaw(CLAN_FALLBACK); } while (cB === cA && g++ < 10); }
    }
    var fill = function (t) {
      return t.replace(/\{A\}/g, names[0]).replace(/\{B\}/g, names[1]).replace(/\{C\}/g, names[2]).replace(/\{D\}/g, names[3])
        .replace(/\{\u76dfA\}/g, cA).replace(/\{\u76dfB\}/g, cB)
        .replace(/\{map\}/g, f.map).replace(/\{mob\}/g, f.mob).replace(/\{item\}/g, f.item).replace(/\{lv\}/g, String(f.lv));
    };
    var delay = 0;
    scene.forEach(function (tn) {
      var who = names[tn[0]], text = fill(tn[1]);
      setTimeout(function () { if (canTalk()) say(who, text); }, delay);
      delay += 1100 + rnd(1400);
    });
    return scene.length;
  };
  var hookThread = function () {
    var o = window.__afkWcThread;
    if (typeof o !== 'function' || o.__afkChatplus) return typeof o === 'function';
    
    
    var w = function () {
      try { if (canTalk()) { var r = Math.random(); var n; if (r < 0.1 && (n = postMeScene())) return n; if (r < 0.65 && (n = postScene())) return n; } } catch (e) {}
      return false;
    };
    w.__afkChatplus = true; window.__afkWcThread = w;
    return true;
  };
  if (!hookThread()) setTimeout(hookThread, 3000);

  var count = function () {
    var n = 0; INTENTS.forEach(function (it) { n += it.lines.length + (it.hostile || []).length + (it.friendly || []).length; });
    return { \u591a\u4eba\u5287\u60c5: SCENES.length, \u5287\u60c5\u53f0\u8a5e: SCENES.reduce(function (s, x) { return s + x.length; }, 0), \u5bc6\u8a9e\u8a71\u984c: INTENTS.length, \u8a71\u984c\u53f0\u8a5e: n };
  };
  window.__afkChatplus = { scenes: SCENES, intents: INTENTS, matchIntent: matchIntent, postScene: postScene, count: count, fresh: fresh };
  try { var c = count(); console.log('[AFK-chatplus] \u5df2\u555f\u7528\uff1a\u591a\u4eba\u5287\u60c5 ' + c.\u591a\u4eba\u5287\u60c5 + ' \u6bb5\u3001\u5bc6\u8a9e\u8a71\u984c ' + c.\u5bc6\u8a9e\u8a71\u984c + ' \u985e'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-chatplus.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('offline')) return;   
  
  
  
  
  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'offlinechase', name: '\u639b\u6a5f\u671f\u9593\u906d\u9047\u73a9\u5bb6\u5c0d\u6230', group: '\u904a\u6232\u73a9\u6cd5', parent: 'offline', def: false,
    desc: '\u96e2\u7dda\u639b\u6a5f\u4e5f\u6703\u88ab\u8a18\u6068\u4f60\u7684\u73a9\u5bb6\u8ffd\u6bba\u3001\u88ab\u6372\u5165\u8840\u76df\u7fa4\u6230\uff1b\u7d50\u7b97\u6642\u9593\u6703\u660e\u986f\u8b8a\u9577'
  });
  
  function chaseOn() { return !!(window.AFK_TOGGLES && AFK_TOGGLES.enabled('offlinechase')); }
  
  
  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'offlinenodeath', name: '\u96e2\u7dda\u639b\u6a5f\u4e0d\u6703\u6b7b\u4ea1', group: '\u904a\u6232\u73a9\u6cd5', parent: 'offline', def: true,
    desc: '\u96e2\u7dda\u7d50\u7b97\u8207\u5206\u9801\u5728\u80cc\u666f\u88dc\u8dd1\u671f\u9593\uff0cHP \u6b78\u96f6\u6642\u4e0d\u6703\u5012\u4e0b\uff0c\u76f4\u63a5\u56de\u6eff HP \u7e7c\u7e8c\u639b\uff1b\u95dc\u6389\uff1d\u7167\u539f\u672c\u649e\u6b7b\u5373\u505c'
  });
  var _noDeathN = 0;
  var _fastStepOn = false;   
  function noDeathOn() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('offlinenodeath'); }
  function offlineNow() {
    if (catchingUp) return true;
    try { if (typeof _ffAcc !== 'undefined' && _ffAcc && typeof document !== 'undefined' && document.hidden) return true; } catch (e) {}
    return false;
  }
  window.__afkOfflineNow = offlineNow;   
  function installNoDeath() {
    if (typeof window.killPlayer !== 'function' || window.killPlayer.__afkNoDeath) return;
    var _kp = window.killPlayer;
    window.killPlayer = function () {
      
      
      if (_fastStepOn && typeof player !== 'undefined' && player && !player.dead) { player.hp = 1; return; }
      if (noDeathOn() && offlineNow() && typeof player !== 'undefined' && player && !player.dead) {
        player.hp = player.mhp || 1; _noDeathN++;
        return;
      }
      return _kp.apply(this, arguments);
    };
    window.killPlayer.__afkNoDeath = true;
    if (typeof window.tick === 'function' && !window.tick.__afkNoDeath) {
      var _t = window.tick;
      window.tick = function () {
        var r = _t.apply(this, arguments);
        if (_noDeathN && !offlineNow()) { var n = _noDeathN; _noDeathN = 0; try { logSys('<span class="text-emerald-300">\u96e2\u7dda\u639b\u6a5f\u671f\u9593\u5012\u4e0b ' + n + ' \u6b21\uff0c\u6bcf\u6b21\u90fd\u7576\u5834\u56de\u6eff HP \u7e7c\u7e8c\u639b\u3002</span>'); } catch (e) {} }
        return r;
      };
      window.tick.__afkNoDeath = true;
    }
  }
  if (document.readyState === 'complete') setTimeout(installNoDeath, 0); else window.addEventListener('load', function () { setTimeout(installNoDeath, 0); });

  
  
  
  var CAP_HOURS        = 24;
  var CAP_MS           = CAP_HOURS * 3600 * 1000;
  var HEARTBEAT_MS     = 5 * 1000;              
  var BIG_BAG_HINT     = 800;                   
  var CKPT_MS          = 5 * 1000;              
  
  
  
  
  
  
  
  
  var CKPT_MAX_MS      = 30 * 1000;             
  
  function lzBacklog() {
    try { var raw = window._lzWorkerRaw; return raw ? Object.keys(raw).length : 0; } catch (e) { return 0; }
  }
  var OVERLAY_MIN_TICK = 3000;                  
  
  
  
  var SLICE_MIN_MS     = 28;                    
  var SLICE_MAX_MS     = 250;                   
  var SLICE_SHORT_TICK = 3000;                  
  var SLICE_LONG_TICK  = 36000;                 
  
  
  
  function sliceFor(totalTicks) {
    if (totalTicks <= SLICE_SHORT_TICK) return SLICE_MIN_MS;
    if (totalTicks >= SLICE_LONG_TICK) return SLICE_MAX_MS;
    var f = (totalTicks - SLICE_SHORT_TICK) / (SLICE_LONG_TICK - SLICE_SHORT_TICK);
    return Math.round(SLICE_MIN_MS + f * (SLICE_MAX_MS - SLICE_MIN_MS));
  }
  
  function fmtCatchupTime(ticks) {
    var s = Math.round(ticks * TICK_MS / 1000);
    if (s < 60) return s + ' \u79d2';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' \u5206' + (s % 60 ? ' ' + (s % 60) + ' \u79d2' : '');
    var h = Math.floor(m / 60);
    return h + ' \u5c0f\u6642' + (m % 60 ? ' ' + (m % 60) + ' \u5206' : '');
  }
  var TS_PREFIX        = 'afk_ts_';

  
  if (typeof window.saveGame !== 'function' ||
      typeof window.loadGame !== 'function' ||
      typeof window.tick !== 'function' ||
      typeof window.settleDeadMobs !== 'function' ||
      typeof window.startGameTimers !== 'function') {
    console.warn('[AFK] \u7f3a\u5c11\u6838\u5fc3\u51fd\u5f0f\u639b\u9ede(saveGame/loadGame/tick/...),\u96e2\u7dda\u529f\u80fd\u505c\u7528\u3002');
    return;
  }
  try { void state; void player; void currentSlot; void TICK_MS; }
  catch (e) {
    console.warn('[AFK] \u7f3a\u5c11\u6838\u5fc3\u5168\u57df(state/player/currentSlot/TICK_MS),\u96e2\u7dda\u529f\u80fd\u505c\u7528\u3002');
    return;
  }

  
  function validSlot() { var n = +currentSlot; return Number.isInteger(n) && n >= 1; }  
  function tsKey()      { return TS_PREFIX + currentSlot; }
  function mapKey()     { return 'afk_map_' + currentSlot; }
  function prideKey()   { return 'afk_pride_' + currentSlot; }
  function oblKey()     { return 'afk_obl_' + currentSlot; }
  function readTs()     { try { return +localStorage.getItem(tsKey()) || 0; } catch (e) { return 0; } }
  function readMap()    { try { var m = localStorage.getItem(mapKey()) || ''; return m === 'twisted_spacetime' ? 'town_sherine' : m;   } catch (e) { return ''; } }
  
  
  function readPride()  { try { var s = localStorage.getItem(prideKey()); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  
  
  function readObl()    { try { var s = localStorage.getItem(oblKey()); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  
  
  
  
  
  
  
  
  var LAG_HOLD_MS = 3000;
  function coreLagMs() {
    try { var d = (typeof _tickDebt !== 'undefined') ? Number(_tickDebt) : 0; return d > 0 && isFinite(d) ? d : 0; } catch (e) { return 0; }
  }
  
  
  
  
  
  function stamp(force) {
    if (catchingUp) return;
    var lag = coreLagMs();
    if (lag >= LAG_HOLD_MS && force !== true) { stampMapOnly(); return; }
    stampCore(Date.now() - lag);
  }
  function stampMapOnly() {
    try {
      if (!validSlot()) return;
      var gs = document.getElementById('game-screen');
      if (!gs || gs.classList.contains('hidden')) return;
      if (typeof mapState !== 'undefined' && mapState && mapState.current) localStorage.setItem(mapKey(), mapState.current);
    } catch (e) {}
  }
  window.__afkOfflineLagMs = coreLagMs;
  function stampCore(ts) {
    try {
      if (!validSlot()) return;
      
      
      
      var gs = document.getElementById('game-screen');
      if (!gs || gs.classList.contains('hidden')) return;
      localStorage.setItem(tsKey(), ts);
      if (typeof mapState !== 'undefined' && mapState && mapState.current) localStorage.setItem(mapKey(), mapState.current);
      
      if (typeof state !== 'undefined' && state && state.prideClimb) {
        localStorage.setItem(prideKey(), JSON.stringify({ climb: true, ranked: !!state.prideRanked, floor: state.prideFloor || 2, startMs: state.prideStartMs || 0 }));
      } else {
        localStorage.removeItem(prideKey());
      }
      
      if (typeof state !== 'undefined' && state && state.oblivion) {
        localStorage.setItem(oblKey(), JSON.stringify({ phase: state.oblivion }));
      } else {
        localStorage.removeItem(oblKey());
      }
    } catch (e) {}
  }
  function raf() {
    return new Promise(function (resolve) {
      var done = false;
      var fin = function () { if (!done) { done = true; resolve(); } };
      try { requestAnimationFrame(fin); } catch (e) {   }
      setTimeout(fin, 50); 
    });
  }

  
  
  
  
  
  
  
  
  var _ticker = null, _tickerBad = false;
  function ticker() {
    if (_ticker || _tickerBad) return _ticker;
    try {
      var src = 'onmessage=function(e){setTimeout(function(){postMessage(1)},(e.data&&e.data.gap)||0)}';
      _ticker = new Worker(URL.createObjectURL(new Blob([src], { type: 'application/javascript' })));
    } catch (e) { _tickerBad = true; _ticker = null; }
    return _ticker;
  }
  function killTicker() { try { if (_ticker) _ticker.terminate(); } catch (e) {} _ticker = null; }
  function workerGap(gap) {
    return new Promise(function (resolve) {
      var w = ticker(), done = false;
      var fin = function () { if (done) return; done = true; resolve(); };
      if (!w) { setTimeout(fin, gap); return; }   
      var on = function () { try { w.removeEventListener('message', on); } catch (e) {} fin(); };
      w.addEventListener('message', on);
      setTimeout(fin, gap + 2000);                 
      try { w.postMessage({ gap: gap }); } catch (e) { fin(); }
    });
  }
  
  
  var _ckptNow = null;
  function ckptOnLeave() { var f = _ckptNow; if (typeof f === 'function') f(); }
  try {
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') ckptOnLeave(); });
    window.addEventListener('pagehide', ckptOnLeave);
  } catch (e) {}

  
  function pace(sliceMs) {
    var hidden = (typeof document !== 'undefined' && document.visibilityState === 'hidden');
    if (!hidden) return raf();
    var gap = Math.max(16, Math.round((sliceMs || 60) * 0.6));   
    return workerGap(gap);
  }

  
  var overlayEl = null, overlayBar = null, overlayTxt = null, overlayFill = null;
  
  var HOLD_MS = 1500;           
  var HOLD_SLICE_MS = 30;       
  var _holdStart = 0, _abortCatchup = false;
  function showOverlay(totalTicks) {
    if (overlayEl) return;
    _abortCatchup = false; _holdStart = 0;
    overlayEl = document.createElement('div');
    overlayEl.setAttribute('style', [
      'position:fixed', 'inset:0', 'z-index:99999',
      'background:rgba(2,6,23,0.92)', 'display:flex', 'flex-direction:column',
      'align-items:center', 'justify-content:center', 'gap:16px',
      'font-family:system-ui,sans-serif', 'color:#e2e8f0'
    ].join(';'));
    var title = document.createElement('div');
    title.textContent = '\u96e2\u7dda\u639b\u6a5f\u7d50\u7b97\u4e2d\u2026';
    title.setAttribute('style', 'font-size:20px;font-weight:bold;color:#fcd34d');
    var barWrap = document.createElement('div');
    barWrap.setAttribute('style', 'width:min(70vw,420px);height:14px;background:#1e293b;border-radius:8px;overflow:hidden;border:1px solid #334155');
    overlayBar = document.createElement('div');
    overlayBar.setAttribute('style', 'height:100%;width:0%;background:linear-gradient(90deg,#22c55e,#86efac)');   
    barWrap.appendChild(overlayBar);
    overlayTxt = document.createElement('div');
    overlayTxt.setAttribute('style', 'font-size:13px;color:#94a3b8');
    overlayTxt.textContent = '0%';
    overlayEl.appendChild(title);
    overlayEl.appendChild(barWrap);
    overlayEl.appendChild(overlayTxt);

    
    
    try {
      var _invN = (player && Array.isArray(player.inv)) ? player.inv.length : 0;
      if (_invN >= BIG_BAG_HINT) {
        var hint = document.createElement('div');
        hint.setAttribute('style', 'font-size:12.5px;color:#fbbf24;max-width:min(80vw,460px);text-align:center;line-height:1.6;margin-top:2px;');
        hint.textContent = '\u80cc\u5305 ' + _invN.toLocaleString() + ' \u4ef6\uff0c\u4ef6\u6578\u8d8a\u591a\u7d50\u7b97\u8d8a\u4e45\uff1b\u8ce3\u6389\u6216\u5b58\u9032\u5009\u5eab\u53ef\u4ee5\u52a0\u5feb\u3002';
        overlayEl.appendChild(hint);
      }
    } catch (e) {}

    
    
    
    var holdLabel = document.createElement('div');
    holdLabel.setAttribute('style', 'font-size:12px;color:#fca5a5;height:15px;opacity:0;transition:opacity .15s;margin-top:6px;');
    holdLabel.textContent = '\u653e\u68c4\u4e2d\u2026';
    var holdTrack = document.createElement('div');
    holdTrack.setAttribute('style', 'width:min(60vw,260px);height:6px;background:#3f1d1d;border-radius:4px;overflow:hidden;opacity:0;transition:opacity .15s;');
    overlayFill = document.createElement('div');
    overlayFill.setAttribute('style', 'height:100%;width:100%;background:#ef4444;transform-origin:left;transform:scaleX(0);');
    holdTrack.appendChild(overlayFill);
    var abandonBtn = document.createElement('button');
    abandonBtn.setAttribute('style', 'margin-top:4px;padding:10px 22px;font-size:14px;font-weight:bold;color:#fecaca;background:#7f1d1d;border:1px solid #b91c1c;border-radius:10px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none;');
    abandonBtn.textContent = '\u9577\u6309\u653e\u68c4\u5269\u9918\u6536\u76ca';
    overlayEl.appendChild(holdLabel);
    overlayEl.appendChild(holdTrack);
    overlayEl.appendChild(abandonBtn);

    function startHold(e) {
      if (e) e.preventDefault();
      if (_holdStart) return;
      _holdStart = performance.now();
      holdLabel.style.opacity = '1'; holdTrack.style.opacity = '1';
      overlayFill.style.transition = 'none'; overlayFill.style.transform = 'scaleX(0)';
      void overlayFill.offsetWidth;   
      overlayFill.style.transition = 'transform ' + HOLD_MS + 'ms linear';
      overlayFill.style.transform = 'scaleX(1)';
    }
    function cancelHold() {
      if (!_holdStart) return;
      _holdStart = 0;
      holdLabel.style.opacity = '0'; holdTrack.style.opacity = '0';
      overlayFill.style.transition = 'transform .12s ease-out'; overlayFill.style.transform = 'scaleX(0)';
    }
    abandonBtn.addEventListener('pointerdown', startHold);
    abandonBtn.addEventListener('pointerup', cancelHold);
    abandonBtn.addEventListener('pointerleave', cancelHold);
    abandonBtn.addEventListener('pointercancel', cancelHold);

    document.body.appendChild(overlayEl);
  }
  function updateOverlay(frac, done, total, realTotal) {
    if (!overlayBar) return;
    var pct = Math.min(100, Math.round(frac * 100));
    overlayBar.style.width = pct + '%';
    
    overlayTxt.textContent = (realTotal > total)
      ? pct + '%\u3000\u96e2\u7dda ' + fmtCatchupTime(realTotal) + '\uff1a\u5148\u6a21\u64ec ' + fmtCatchupTime(total) + '\uff0c\u5176\u9918\u7167\u6bd4\u4f8b\u5165\u5e33\uff08\u5df2\u6a21\u64ec ' + fmtCatchupTime(done) + '\uff09'
      : pct + '%\u3000\u5df2\u7d50\u7b97 ' + fmtCatchupTime(done) + ' / \u5171 ' + fmtCatchupTime(total);
  }
  function removeOverlay() {
    if (overlayEl && overlayEl.parentNode) overlayEl.parentNode.removeChild(overlayEl);
    overlayEl = overlayBar = overlayTxt = overlayFill = null;
    _holdStart = 0;   
  }

  
  function snapshot() {
    var inv = {};
    try { (player.inv || []).forEach(function (i) { if (i && i.id) inv[i.id] = (inv[i.id] || 0) + (i.cnt || 1); }); } catch (e) {}
    return { gold: player.gold || 0, exp: player.exp || 0, lv: player.lv || 0, inv: inv };
  }
  function fmt(n) { try { return (n || 0).toLocaleString(); } catch (e) { return '' + n; } }
  
  
  
  function itemColorClass(id) {
    try { if (typeof getItemColor === 'function' && typeof DB !== 'undefined' && DB.items && DB.items[id]) return getItemColor({ id: id, en: 0 }) || ''; } catch (e) {}
    return '';
  }
  function itemHTML(it) {
    var cls = itemColorClass(it.id);
    return cls ? ('<span class="' + cls + ' font-bold">' + it.n + '×' + it.d + '</span>') : (it.n + '×' + it.d);
  }
  
  
  function itemsHTML(items) {
    return '<span class="sys-item-gain">' + items.map(itemHTML).join('\u3001') + '</span>';
  }
  
  function countKingKeys() {
    try { return (player.inv || []).reduce(function (s, i) { return s + ((i && i.id === 'item_king_key') ? (i.cnt || 1) : 0); }, 0); }
    catch (e) { return 0; }
  }

  
  var HIST_PREFIX = 'afk_hist_';
  var HIST_MAX    = 5;                          
  function histKey() { return HIST_PREFIX + currentSlot; }
  
  
  var FAST_WHY_TEXT = {
    scaled:         '\u5feb\u901f\u7d50\u7b97\uff1a\u5148\u5be6\u969b\u6253\u4e00\u5c0f\u6bb5\u6642\u9593\uff0c\u5176\u9918\u6642\u9593\u7167\u9019\u6bb5\u7684\u6536\u76ca\u63a8\u7b97\uff1b\u907a\u7269\u7b49\u7a00\u6709\u6389\u843d\u4f9d\u9019\u5f35\u5730\u5716\u5e73\u5e38\u7684\u6389\u843d\u7387\u53e6\u5916\u64f2\u9ab0',
    'scaled-cache': '\u5feb\u901f\u7d50\u7b97\uff1a12 \u5c0f\u6642\u5167\u5728\u540c\u4e00\u5f35\u5730\u5716\u3001\u540c\u4e00\u8eab\u88dd\u5099\u91cf\u904e\u6536\u76ca\uff0c\u9019\u6b21\u53ea\u5be6\u969b\u6253 1 \u5206\u9418\u78ba\u8a8d\uff0c\u5176\u9918\u6642\u9593\u7167\u4e0a\u6b21\u91cf\u5230\u7684\u6536\u76ca\u63a8\u7b97',
    cache:          '\u5feb\u8f49\uff1a\u6cbf\u7528\u4e0a\u6b21\u91cf\u5230\u7684\u7d71\u8a08\uff0c\u9023\u53d6\u6a23\u90fd\u514d\u4e86',
    sampled:        '\u5feb\u8f49\uff1a\u53d6\u6a23\u901a\u904e\u5f8c\u555f\u7528',
    sampling:       '\u5b8c\u6574\u6a21\u64ec\uff1a\u53d6\u6a23\u9084\u6c92\u901a\u904e\u5c31\u7d50\u7b97\u5b8c\u4e86',
    'few-kills':    '\u5b8c\u6574\u6a21\u64ec\uff1a\u53d6\u6a23\u671f\u9593\u6bba\u4e0d\u5230 8 \u96bb\uff0c\u6a23\u672c\u4e0d\u53ef\u4fe1',
    'hp-low':       '\u5b8c\u6574\u6a21\u64ec\uff1a\u53d6\u6a23\u671f\u9593\u8840\u91cf\u6389\u592a\u4f4e\uff0c\u70ba\u4e86\u4fdd\u4f4f\u300c\u649e\u6b7b\u5373\u505c\u300d\u4e0d\u5feb\u8f49',
    climb:          '\u5b8c\u6574\u6a21\u64ec\uff1a\u6500\u767b\u4e0d\u9069\u7528\u5feb\u8f49',
    king:           '\u5b8c\u6574\u6a21\u64ec\uff1a\u8ecd\u738b\u4e4b\u5ba4\u4e0d\u9069\u7528\u5feb\u8f49',
    'obl-travel':   '\u5b8c\u6574\u6a21\u64ec\uff1a\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d\u4e0d\u9069\u7528\u5feb\u8f49',
    short:          '\u5b8c\u6574\u6a21\u64ec\uff1a\u96e2\u7dda\u592a\u77ed\uff0c\u672c\u4f86\u5c31\u4e0d\u9700\u8981\u5feb\u8f49',
    'short-remain': '\u5b8c\u6574\u6a21\u64ec\uff1a\u53d6\u6a23\u5f8c\u5269\u9918\u6642\u9593\u592a\u77ed\uff0c\u4e0d\u503c\u5f97\u5207',
    levelup:        '\u91cd\u65b0\u53d6\u6a23\uff1a\u96e2\u7dda\u671f\u9593\u5347\u7d1a\uff0c\u6230\u529b\u8b8a\u4e86\u8981\u91cd\u91cf\u6bba\u901f',
    dry:            '\u91cd\u65b0\u53d6\u6a23\uff1a\u6d88\u8017\u54c1\u7528\u5b8c\u53c8\u88dc\u4e0d\u5230\u8ca8\uff0c\u6230\u5c40\u8cea\u8b8a',
    'king-left':    '\u5feb\u8f49\u6536\u5c3e\uff1a\u9470\u5319\u7528\u5b8c\u88ab\u50b3\u56de\u6751\u838a',
    'hunt-orders':  '\u4f9d\u968a\u9577\u72e9\u7375\u8a2d\u5b9a\u9010\u62cd\u7d50\u7b97',
    'hunt-home':    '\u968a\u9577\u555f\u52d5\u4fdd\u8b77\uff0c\u5168\u968a\u5df2\u56de\u6751',
    error:          '\u5b8c\u6574\u6a21\u64ec\uff1a\u5feb\u8f49\u9014\u4e2d\u767c\u751f\u7570\u5e38\uff0c\u5b89\u5168\u8d77\u898b\u9000\u56de',
    debug:          '\u5b8c\u6574\u6a21\u64ec\uff1a\u9664\u932f\u5f37\u5236'
  };
  function fastWhyText(code) { return FAST_WHY_TEXT[code] || ''; }
  
  function invDeltaList(before, after) {
    var ids = {}, out = [];
    for (var k in before.inv) ids[k] = 1;
    for (var k2 in after.inv) ids[k2] = 1;
    for (var id in ids) {
      var d = (after.inv[id] || 0) - (before.inv[id] || 0);
      if (d > 0) {
        var dd = (typeof DB !== 'undefined' && DB.items && DB.items[id]) ? DB.items[id] : null;
        out.push({ id: id, n: dd ? dd.n : id, cnt: d, c: itemColorClass(id) });
      }
    }
    out.sort(function (a, b) { return b.cnt - a.cnt; });
    return out;
  }
  
  
  
  function recordHistory(rec) {
    try {
      if (!validSlot()) return;
      var arr = [];
      try { var raw = localStorage.getItem(histKey()); if (raw) arr = JSON.parse(raw) || []; } catch (e) { arr = []; }
      if (!Array.isArray(arr)) arr = [];
      var hit = -1;
      for (var j = 0; j < arr.length; j++) { if (arr[j] && arr[j].closeTs === rec.closeTs) { hit = j; break; } }
      if (hit >= 0) arr[hit] = rec; else arr.unshift(rec);
      if (arr.length > HIST_MAX) arr = arr.slice(0, HIST_MAX);
      while (arr.length > 1 && JSON.stringify(arr).length > 30000) arr.pop();   
      localStorage.setItem(histKey(), JSON.stringify(arr));
    } catch (e) { console.warn('[AFK] recordHistory error:', e); }
  }
  
  
  
  function mapName(id) { try { return (window.AFK_EXTRA && AFK_EXTRA.mapName) ? AFK_EXTRA.mapName(id) : (id || '?'); } catch (e) { return id || '?'; } }
  
  function skipNote(msg) {
    try { if (typeof logSys === 'function') logSys('<span class="text-slate-400">\ud83c\udf19 ' + msg + '</span>'); } catch (e) {}
  }
  
  
  function expTotal(lv, exp) {
    var t = exp || 0;
    if (typeof getExpReq === 'function') {
      for (var i = 1; i < (lv || 1); i++) { var r = getExpReq(i); if (!isFinite(r)) break; t += r; }
    }
    return t;
  }
  
  function climbSegDelta(floor, b, a) {
    var exp = expTotal(a.lv, a.exp) - expTotal(b.lv, b.exp); if (exp < 0) exp = 0;
    var items = [], ids = {};
    for (var k in b.inv) ids[k] = 1; for (var k2 in a.inv) ids[k2] = 1;
    for (var id in ids) { var d = (a.inv[id] || 0) - (b.inv[id] || 0); if (d > 0) items.push({ id: id, n: (typeof DB !== 'undefined' && DB.items && DB.items[id]) ? DB.items[id].n : id, d: d }); }
    items.sort(function (x, y) { return y.d - x.d; });
    return { floor: floor, exp: exp, gold: (a.gold || 0) - (b.gold || 0), lv: (a.lv || 0) - (b.lv || 0), items: items };
  }
  
  function summarizeClimb(segs, doneTicks, died, totalTicks) {
    var mins = Math.round(doneTicks * TICK_MS / 60000);
    var timeStr = mins < 60 ? (mins + ' \u5206\u9418') : (Math.floor(mins / 60) + ' \u5c0f\u6642' + (mins % 60 ? ' ' + (mins % 60) + ' \u5206\u9418' : ''));
    var reached = segs.length ? segs[segs.length - 1].floor : (segs[0] ? segs[0].floor : 0);
    var fromFloor = segs.length ? segs[0].floor : 0;
    var head = `<span class="text-sky-300 font-bold">\ud83c\udf19 \u96e2\u7dda\u6500\u767b\u50b2\u6162\u4e4b\u5854 ${timeStr}</span>\uff08${fromFloor} \u6a13 \u2192 ${reached} \u6a13\uff09\uff1a`;
    try { logSys(head); } catch (e) { console.log('[AFK]', head.replace(/<[^>]+>/g, '')); }
    var shown = 0;
    segs.forEach(function (s) {
      var parts = [];
      if (s.gold > 0) parts.push(`<span class="text-yellow-400 font-bold">${fmt(s.gold)} \u91d1\u5e63</span>`);
      if (s.lv   > 0) parts.push(`<span class="text-green-400 font-bold">\u5347 ${s.lv} \u7d1a</span>`);
      if (s.exp  > 0) parts.push(`<span class="text-purple-400 font-bold">${fmt(s.exp)} \u7d93\u9a57</span>`);
      if (s.items.length) parts.push(itemsHTML(s.items));
      if (!parts.length) return;   
      shown++;
      var ln = `<span class="text-rose-200">\u50b2\u6162\u4e4b\u5854 ${s.floor} \u6a13</span>\uff1a` + parts.join('\u3001') + '\u3002';
      try { logSys(ln); } catch (e) { console.log('[AFK]', ln.replace(/<[^>]+>/g, '')); }
    });
    if (!shown) { try { logSys('\uff08\u672c\u6b21\u6500\u767b\u7121\u660e\u986f\u6536\u76ca\uff09'); } catch (e) {} }
    var _cExp = 0, _cGold = 0;
    segs.forEach(function (s) { _cExp += s.exp || 0; _cGold += s.gold || 0; });
    try { effLines(_cExp, _cGold, doneTicks, totalTicks, died); } catch (e) {}
    if (died) { try { logSys('<span class="text-red-500 font-bold">\u96e2\u7dda\u6500\u767b\u4e2d\u9663\u4ea1\uff0c\u5df2\u7d50\u7b97\u81f3\u6b7b\u4ea1\u524d\u4e26\u9001\u56de\u6751\u838a\u3002</span>'); } catch (e) {} }
  }
  
  
  
  
  
  
  function effLines(dExp, dGold, doneTicks, totalTicks, died) {
    var doneMin = doneTicks * TICK_MS / 60000;
    var wholeTicks = (died && totalTicks > doneTicks) ? totalTicks : doneTicks;
    var wholeMin = wholeTicks * TICK_MS / 60000;
    if (!(doneMin > 0) || !(dExp > 0 || dGold > 0)) return null;   
    var per10 = function (v, m) { return Math.floor(v / m * 10); };
    var out = { exp10: per10(dExp, wholeMin), gold10: per10(dGold, wholeMin), wholeMin: wholeMin };
    var note = (wholeTicks > doneTicks) ? `\uff08\u6574\u6bb5\u96e2\u7dda ${hhmm(wholeTicks)} \u5e73\u5747\uff09` : '';
    var ln = `<span class="text-amber-300">\ud83d\udcca \u6bcf 10 \u5206\u9418\uff1a\u7d93\u9a57 ${fmt(out.exp10)}\u3001\u91d1\u5e63 ${fmt(out.gold10)}${note}</span>`;
    try { logSys(ln); } catch (e) { console.log('[AFK]', ln.replace(/<[^>]+>/g, '')); }
    if (died) {
      out.preExp10 = per10(dExp, doneMin); out.preGold10 = per10(dGold, doneMin); out.preMin = doneMin;
      var ln2 = `<span class="text-rose-300">\ud83d\udc80 \u6b7b\u4ea1\u524d\u6548\u7387\uff1a\u6bcf 10 \u5206\u9418 \u7d93\u9a57 ${fmt(out.preExp10)}\u3001\u91d1\u5e63 ${fmt(out.preGold10)}\uff08\u5be6\u969b\u639b\u4e86 ${hhmm(doneTicks)} \u5f8c\u5012\u4e0b\uff09</span>`;
      try { logSys(ln2); } catch (e) { console.log('[AFK]', ln2.replace(/<[^>]+>/g, '')); }
    }
    return out;
  }
  
  function hhmm(ticks) {
    var m = Math.max(1, Math.round(ticks * TICK_MS / 60000));
    var h = Math.floor(m / 60); m = m % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }
  function summarize(before, after, doneTicks, died, huntMap, kingInfo, totalTicks) {
    var mins = Math.round(doneTicks * TICK_MS / 60000);
    var dGold = (after.gold || 0) - (before.gold || 0);
    var dExp  = expTotal(after.lv, after.exp) - expTotal(before.lv, before.exp);
    if (dExp < 0) dExp = 0;   
    var dLv   = (after.lv   || 0) - (before.lv   || 0);
    var items = [];
    var ids = {};
    for (var k in before.inv) ids[k] = 1;
    for (var k2 in after.inv) ids[k2] = 1;
    for (var id in ids) {
      var delta = (after.inv[id] || 0) - (before.inv[id] || 0);
      if (delta > 0) {
        var nm = (typeof DB !== 'undefined' && DB.items && DB.items[id]) ? DB.items[id].n : id;
        items.push({ id: id, n: nm, d: delta });
      }
    }
    items.sort(function (a, b) { return b.d - a.d; });
    var itemStr = items.length ? itemsHTML(items) : '';

    window.__afk.last = { mins: mins, gold: dGold, exp: dExp, lv: dLv, died: !!died, ticks: doneTicks, items: items.length };

    var timeStr = mins < 60 ? (mins + ' \u5206\u9418')
                : (Math.floor(mins / 60) + ' \u5c0f\u6642' + (mins % 60 ? ' ' + (mins % 60) + ' \u5206\u9418' : ''));   
    var line = `<span class="text-sky-300 font-bold">\ud83c\udf19 \u96e2\u7dda\u639b\u6a5f ${timeStr}</span>\uff08\u5728 <b>${mapName(huntMap)}</b>\uff09\uff0c\u7372\u5f97\uff1a`;
    var parts = [];
    if (dGold > 0) parts.push(`<span class="text-yellow-400 font-bold">${fmt(dGold)} \u91d1\u5e63</span>`);
    if (dLv   > 0) parts.push(`<span class="text-green-400 font-bold">\u5347 ${dLv} \u7d1a</span>`);
    if (dExp  > 0) parts.push(`<span class="text-purple-400 font-bold">${fmt(dExp)} \u7d93\u9a57</span>`);
    if (itemStr)   parts.push(itemStr);
    line += parts.length ? parts.join('\u3001') : '\uff08\u7121\u660e\u986f\u6536\u76ca\uff09';
    line += '\u3002';
    try { logSys(line); } catch (e) { console.log('[AFK]', line.replace(/<[^>]+>/g, '')); }
    
    
    var _krLabel = (typeof kingRoomLabel === 'function') ? kingRoomLabel(huntMap) : '\u8ecd\u738b\u4e4b\u5ba4';
    var _krKey = (typeof kingRoomKeyName === 'function') ? kingRoomKeyName(huntMap) : '\u8ecd\u738b\u7684\u9470\u5319';
    if (kingInfo && kingInfo.kills > 0) {
      var kl = `<span class="text-amber-300">\u2694 ${_krLabel}\uff1a\u672c\u6b21\u64ca\u6557\u982d\u76ee <b>${kingInfo.kills}</b> \u8f2a`
        + (kingInfo.keysUsed > 0 ? `\uff0c\u6d88\u8017 <b>${kingInfo.keysUsed}</b> \u628a${_krKey}` : ``) + `\u3002</span>`;
      try { logSys(kl); } catch (e) { console.log('[AFK]', kl.replace(/<[^>]+>/g, '')); }
    }
    if (kingInfo && kingInfo.depleted) {
      try { logSys(`<span class="text-amber-300 font-bold">\ud83d\udd11 ${_krKey}\u5df2\u7528\u5b8c\uff0c\u5df2\u81ea\u52d5\u50b3\u56de\u6751\u838a\u3002</span>`); }
      catch (e) { console.log('[AFK] ' + _krKey + '\u5df2\u7528\u5b8c\uff0c\u5df2\u81ea\u52d5\u50b3\u56de\u6751\u838a\u3002'); }
    }
    
    
    
    
    
    if (_gbBlocked > 0) {
      var gb = '<span class="text-slate-400">\ud83c\udff4 \u96e2\u7dda\u671f\u9593\u7565\u904e\u4e86\u8840\u76df\u5718\u6230\uff08\u8a2d\u5b9a \u2192\u300c\u639b\u6a5f\u671f\u9593\u906d\u9047\u73a9\u5bb6\u5c0d\u6230\u300d\u53ef\u958b\u555f\uff0c\u4f46\u7d50\u7b97\u6642\u9593\u6703\u660e\u986f\u8b8a\u9577\uff09\u3002</span>';
      try { logSys(gb); } catch (e) { console.log('[AFK] \u96e2\u7dda\u671f\u9593\u7565\u904e\u4e86\u8840\u76df\u5718\u6230\u3002'); }
    }
    window.__afk.last.eff = effLines(dExp, dGold, doneTicks, totalTicks, died);
    if (died) {
      try { logSys('<span class="text-red-500 font-bold">\u96e2\u7dda\u671f\u9593\u89d2\u8272\u9663\u4ea1\uff0c\u9032\u5ea6\u5df2\u7d50\u7b97\u81f3\u6b7b\u4ea1\u524d\u3002</span>'); }
      catch (e) { console.log('[AFK] \u96e2\u7dda\u671f\u9593\u9663\u4ea1\uff0c\u7d50\u7b97\u81f3\u6b7b\u4ea1\u524d\u3002'); }
    }
  }

  
  function gotoMap(mapKey) {
    try {
      if (typeof setMapSelectors === 'function') setMapSelectors(mapKey);
      var sel = document.getElementById('map-select');
      if (sel) {
        
        
        
        if (!Array.prototype.some.call(sel.options, function (o) { return o.value === mapKey; })) {
          var o = document.createElement('option'); o.value = mapKey;
          o.textContent = (typeof mapName === 'function' ? mapName(mapKey) : mapKey);
          sel.appendChild(o);
        }
        sel.value = mapKey;
      }
      if (typeof changeMap === 'function') changeMap(true);
    } catch (e) { console.warn('[AFK] gotoMap(' + mapKey + ') \u5931\u6557:', e); }
  }
  function homeTown() {
    
    try {
      if (typeof getLastTown === 'function') return getLastTown();
      return (typeof getHomeTown === 'function') ? getHomeTown() : 'town_silver_knight';
    }
    catch (e) { return 'town_silver_knight'; }
  }

  
  var catchingUp = false;
  var _gbBlocked = 0;      
  var _gbPossible = false; 
  var _settleSeq = 0;   
  var killTally = null;   
  var gainTally = null;   
  var _forceNoFast = false;   
  
  
  
  var _saveSquelch = false;
  
  
  
  
  
  
  function perfSegInstall() {
    var seg = { kill: 0, spawn: 0, clan: 0, save: 0, lsGet: 0, lsSet: 0, lsGetKB: 0 }, undo = [];
    function wrap(name, key) {
      var f = window[name];
      if (typeof f !== 'function') return;
      window[name] = function () { var t = performance.now(); try { return f.apply(this, arguments); } finally { seg[key] += performance.now() - t; } };
      undo.push(function () { window[name] = f; });
    }
    wrap('killMob', 'kill'); wrap('spawnMob', 'spawn'); wrap('_clanReadState', 'clan'); wrap('saveGame', 'save');
    try {
      var proto = Object.getPrototypeOf(localStorage) || Storage.prototype;
      var g = proto.getItem, s = proto.setItem;
      proto.getItem = function (k) { var v = g.call(this, k); seg.lsGet++; seg.lsGetKB += (v ? v.length : 0) / 1024; return v; };
      proto.setItem = function (k, v) { seg.lsSet++; return s.call(this, k, v); };
      undo.push(function () { proto.getItem = g; proto.setItem = s; });
    } catch (e) {}
    seg.done = function () { undo.forEach(function (f) { try { f(); } catch (e) {} }); undo = []; };
    return seg;
  }
  
  
  
  
  
  
  
  
  
  var SCALE_RARE_MULT = 0.7;
  var DRATE_PREFIX = 'afk_drate_', DRATE_MAX_K = 300000, DRATE_SAMPLE_OK = 30;
  var _scaling = false, _gainDepth = 0;
  var _drate = null, _drateSlot = null, _drateDirty = false, _killDepth = 0;
  function drateKey() { var m = (typeof mapState !== 'undefined' && mapState && mapState.current) || ''; var r = false; try { r = !!(window.__afkDimRiftOn && window.__afkDimRiftOn()); } catch (e) {} return m + (r ? '#r' : ''); }
  function drateLoad() {
    if (_drate && _drateSlot === currentSlot) return _drate;
    drateSave(); _drateSlot = currentSlot; _drate = {};
    try { var t = localStorage.getItem(DRATE_PREFIX + currentSlot); if (t) _drate = JSON.parse(t) || {}; } catch (e) { _drate = {}; }
    return _drate;
  }
  function drateSave() { if (!_drateDirty || !_drate || _drateSlot == null) return; _drateDirty = false; try { for (var short5 = function (k, v) { return (typeof v === "number" && v % 1) ? +v.toPrecision(5) : v; }, ks = Object.keys(_drate).sort(function (a, b) { return (_drate[a].at || 0) - (_drate[b].at || 0) || (_drate[a].k || 0) - (_drate[b].k || 0); }); ks.length > 1 && JSON.stringify(_drate, short5).length > 30000;) delete _drate[ks.shift()]; localStorage.setItem(DRATE_PREFIX + _drateSlot, JSON.stringify(_drate, function (k, v) { return (typeof v === 'number' && v % 1) ? +v.toPrecision(5) : v; })); } catch (e) {} }   
  function drateBucket() {
    if (!validSlot()) return null;
    var d = drateLoad(), k = drateKey(); if (!k || k.indexOf('town_') === 0) return null;
    var b = d[k]; if (!b) b = d[k] = { k: 0, i: {} }; b.at = Math.floor(Date.now() / 1000);
    if (b.k >= DRATE_MAX_K) { b.k = Math.floor(b.k / 2); for (var id in b.i) { b.i[id] = b.i[id] / 2; if (b.i[id] < 0.01) delete b.i[id]; } if (b.e) { delete b.e; delete b.ke; } if (b.ke2) { b.ke2 = Math.floor(b.ke2 / 2); for (var ie in b.e2) b.e2[ie] = b.e2[ie] / 2; } if (b.kp) b.kp = Math.floor(b.kp / 2); if (b.tt) { b.tt = Math.floor(b.tt / 2); b.tk = Math.floor((b.tk || 0) / 2); } }
    return b;
  }
  
  
  
  
  
  
  
  var _relPend = null, _relSample = null;
  
  
  
  window.__afkDropOddsAfter = function (id, p) {
    try { if (_scaling || !id || !(p > 0)) return; var b = drateBucket(); if (!b) return; if (!b.e2) b.e2 = {}; var q = Math.min(1, p); b.e2[id] = (b.e2[id] || 0) + q; if (_relSample) _relSample[id] = (_relSample[id] || 0) + q; _drateDirty = true; } catch (e) {}
  };
  window.__afkDropOdds = window.__afkRelicOdds = function (id, p, rate) { if (_relPend && id && p > 0) _relPend.push([id, Math.min(1, p), Number(rate) >= 100]); };
  function relDropCapWrap() {
    var f = window.__afkDropCap; if (typeof f !== 'function' || f.__afkRel) return;
    var g = function (bag, mob) {
      try {
        if (_relPend && _relPend.length) {
          var info = window.__afkDropCapInfo || {}, dr = false;
          try { dr = !!(window.__afkDreamHell && window.__afkDreamHell.on ? window.__afkDreamHell.on() : (player && player.sherineDream && player.sherineMad)); } catch (e) {}
          var rate = dr ? (info.dreamRate || 0.6) : (info.rate || 0.7), rest = 0, inBag = {};
          (bag || []).forEach(function (x) { var d = DB.items[x[0]]; if ((x.length > 2 ? x[2] : x[1] * 100) >= 100 || (dr && d && d.relic)) return; rest++; inBag[x[0]] = (inBag[x[0]] || 0) + 1; });
          
          _relPend.forEach(function (o) {
            if (o[2] || !DB.items[o[0]]) return; var d = DB.items[o[0]]; if (dr && d.relic) return;
            var k = Math.max(0, rest - (inBag[o[0]] ? 1 : 0)) + 1; o[1] *= Math.min(1, Math.max(1, Math.round(k * rate)) / k);
          });
        }
      } catch (e) {}
      return f.apply(this, arguments);
    };
    g.__afkRel = true; window.__afkDropCap = g;
  }
  
  
  window.__afkDropOddsAdd = function (id, p) {
    if (_scaling || !id || !(p > 0)) return;
    var b = drateBucket(); if (!b) return; if (!b.e2) b.e2 = {};
    b.e2[id] = (b.e2[id] || 0) + p; if (_relSample) _relSample[id] = (_relSample[id] || 0) + p; _drateDirty = true;
  };
  function relKillDone(pend) {
    var b = drateBucket(); if (!b) return;
    b.kp = (b.kp || 0) + 1;
    if (b.e) { delete b.e; delete b.ke; }   
    b.ke2 = (b.ke2 || 0) + 1; if (!b.e2) b.e2 = {};
    for (var i = 0; i < pend.length; i++) { var o = pend[i]; b.e2[o[0]] = (b.e2[o[0]] || 0) + o[1]; if (_relSample) _relSample[o[0]] = (_relSample[o[0]] || 0) + o[1]; }
    _drateDirty = true;
  }
  
  
  
  
  function scaleGive(id, n) {
    var d = DB.items[id];
    if (d && ((typeof isRelic === 'function' && isRelic(d)) || d.relic || (d.type === 'wpn' && !d.isArrow) || d.type === 'arm' || d.type === 'acc')) {
      var prev = null, set = false;
      try { prev = _lootMobInfo; _lootMobInfo = { n: '\u639b\u6a5f', lv: player.lv || 1, boss: false }; set = true; } catch (e) {}
      try {
        var m = Math.min(n, 5000); for (var i = 0; i < m; i++) { try { gainItem(id, 1, true); } catch (e) {} }
        if (n > m) { try { gainItem(id, n - m, true); } catch (e) {} }
      } finally { if (set) { try { _lootMobInfo = prev; } catch (e) {} } }
      return;
    }
    try { gainItem(id, n, true); } catch (e) {}
  }
  function drateKill() {
    var b = drateBucket(); if (!b) return; b.k++; _drateDirty = true;
    
    try { var t = (typeof state !== 'undefined' && state) ? (state.ticks || 0) : 0, dt = t - (b.lt || 0); if (b.lt && dt > 0 && dt <= 600) { b.tt = (b.tt || 0) + dt; b.tk = (b.tk || 0) + 1; } b.lt = t; } catch (e) {}
  }
  function drateGain(id, cnt) { if (id === 'afk_blood_dia' || !(cnt > 0)) return; var b = drateBucket(); if (b) { b.i[id] = (b.i[id] || 0) + cnt; _drateDirty = true; } }
  function poisson(l) { if (l <= 0) return 0; if (l > 30) return scaleRound(l); var L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
  setInterval(drateSave, 60000);
  window.addEventListener('pagehide', drateSave);
  
  
  var SCALE_PHONE = (function () { try { return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') || ((navigator.maxTouchPoints || 0) > 1 && window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (e) { return false; } })();
  var SCALE_REAL_MIN = Number(window.__afkScaleRealMin) > 0 ? Number(window.__afkScaleRealMin) : 10;   
  var SCALE_REAL_TICKS = Math.round(SCALE_REAL_MIN * 60 * 1000 / TICK_MS);
  function scaleExpTot(lv, exp) { var t = exp || 0; for (var i = 1; i < (lv || 1); i++) { var r = getExpReq(i); if (!isFinite(r)) break; t += r; } return t; }
  function scaleAllies() { try { return (window.GiranPartyView && GiranPartyView.combatAllies && GiranPartyView.combatAllies()) || []; } catch (e) { return []; } }
  function scaleBegin() {
    var sc = { pet: 0, growth: 0, allies: [], undo: [] };
    
    try { var ST0 = window.__afkScarabTally; sc.scar0 = ST0 ? { own: ST0.own, merc: ST0.merc } : null; } catch (e) {}
    
    try { sc.vil0 = window.__afkVillageBatch ? window.__afkVillageBatch.snap() : null; } catch (e) {}
    try { sc.al0 = Number(player.alignmentValue) || 0; } catch (e) {}
    scaleAllies().forEach(function (a) { if (a) sc.allies.push({ a: a, t: scaleExpTot(a.lv, a.exp) }); });
    if (typeof window.petsGainExp === 'function') {
      var pg = window.petsGainExp; window.petsGainExp = function (n) { if (n > 0) sc.pet += n; return pg.apply(this, arguments); };
      sc.undo.push(function () { window.petsGainExp = pg; });
    }
    if (window.LineageGrowth && typeof LineageGrowth.gainXP === 'function') {
      var LG = window.LineageGrowth, gx = LG.gainXP; LG.gainXP = function (n) { if (n > 0) sc.growth += n; return gx.apply(this, arguments); };
      sc.undo.push(function () { LG.gainXP = gx; });
    }
    return sc;
  }
  
  
  function scaleSellReady() {
    try {
      if (!player || player.autoSellOn === false || typeof applyAutoSellRules !== 'function') return;
      applyAutoSellRules();
      (player.inv || []).forEach(function (i) { if (i && i.junk) i.junkSince = 1; });
    } catch (e) {}
  }
  function scaleStop(sc) { if (!sc) return; sc.undo.forEach(function (f) { try { f(); } catch (e) {} }); sc.undo = []; }
  function scaleRound(x) { var f = Math.floor(x); return f + (Math.random() < x - f ? 1 : 0); }
  
  
  
  var SCALE_QUICK_TICKS = Math.round(60 * 1000 / TICK_MS), SCALE_CACHE_MS = 12 * 3600 * 1000;
  
  var scaleCacheMs = function () { var d = Number(window.__afkScaleCacheDays); return d > 0 ? d * 86400000 : SCALE_CACHE_MS; };
  var scaleKillStop = function () { var n = Number(window.__afkScaleKillStop); return n > 0 ? n : 0; };
  function scaleSig(map) {
    try {
      var eq = []; for (var k in player.eq) { var e = player.eq[k]; if (e && e.id) eq.push(k + ':' + e.id + ':' + (e.en || 0)); } eq.sort();
      var rift = 0; try { rift = (window.__afkDimRiftOn && window.__afkDimRiftOn()) ? 1 : 0; } catch (e2) {}
      return ['s1', map || (typeof mapState !== 'undefined' && mapState && mapState.current) || '', player.lv, player.rebirth || 0, player.sherineWorld ? 1 : 0, player.sherineMad ? 1 : 0, player.sherineDream ? 1 : 0, rift,
        player.classicMode ? 1 : 0, player.traditionalMode ? 1 : 0, scaleAllies().length, eq.join(',')].join('|');
    } catch (e) { return ''; }
  }
  function scaleCacheGet(map) {
    try {
      var c = player._scaleStats;
      if (!c || c.v !== 5 || !c.rates || !(c.rates.K > 0) || c.sig !== scaleSig(map) || !(Date.now() - (c.at || 0) < scaleCacheMs()) || Date.now() < (c.at || 0)) return null;
      return c;
    } catch (e) { return null; }
  }
  
  function scaleRates(sc, before, done) {
    var now = snapshot(), K = 0, rt = { gold: 0, exp: 0, al: {}, pet: 0, growth: 0, inv: {}, K: 0 };
    if (!(done > 0)) return rt;
    if (killTally) for (var kk in killTally) K += killTally[kk] || 0;
    rt.K = K / done;
    rt.gold = Math.max(0, (now.gold || 0) - (before.gold || 0)) / done;
    rt.goldNet = ((now.gold || 0) - (before.gold || 0)) / done;
    rt.exp = Math.max(0, scaleExpTot(now.lv, now.exp) - scaleExpTot(before.lv, before.exp)) / done;
    sc.allies.forEach(function (x) { var a2 = x.a; if (!a2 || a2._slot == null) return; var d = scaleExpTot(a2.lv, a2.exp) - x.t; if (d > 0) rt.al[String(a2._slot)] = d / done; });
    rt.pet = Math.max(0, sc.pet) / done; rt.growth = Math.max(0, sc.growth) / done;
    try { var ST1 = window.__afkScarabTally; if (ST1 && sc.scar0) { rt.scOwn = Math.max(0, ST1.own - sc.scar0.own) / done; rt.scMerc = Math.max(0, ST1.merc - sc.scar0.merc) / done; } } catch (e) {}
    var ids = {}, k; for (k in before.inv) ids[k] = 1; for (k in now.inv) ids[k] = 1;
    for (var id in ids) { if (id === 'afk_blood_dia') continue; var d2 = (now.inv[id] || 0) - (before.inv[id] || 0); if (d2) rt.inv[id] = d2 / done; }
    rt.rel = {}; if (_relSample) for (var rk in _relSample) if (_relSample[rk] > 0) rt.rel[rk] = _relSample[rk] / done;   
    return rt;
  }
  
  function scaleApplyRates(sc, rt, R, doneNow, sampleTicks) {
    if (!(R > 0) || !rt) return;
    var hb = null; try { hb = drateLoad()[drateKey()] || null; } catch (e) {}
    var ST = sampleTicks > 0 ? sampleTicks : SCALE_REAL_TICKS;   
    var Kest = rt.K * R, Ks = rt.K * ST;   
    sc.rare = {};
    if (rt.gold > 0) player.gold = (player.gold || 0) + Math.floor(rt.gold * R);
    if (rt.exp > 0) { player.exp = (player.exp || 0) + Math.floor(rt.exp * R); try { checkLvUp(); } catch (e) {} }
    scaleAllies().forEach(function (a) {
      if (!a || a._slot == null) return; var per = rt.al[String(a._slot)]; if (!(per > 0)) return;
      var add = Math.floor(per * R); if (!(add > 0)) return;
      a.exp = (a.exp || 0) + add;
      a._expGained = (a._expGained || 0) + add;   
      var cap = typeof window.__afkLvCap === 'function' ? window.__afkLvCap(a) : 100, up = 0;
      while ((a.lv || 1) < cap && a.exp >= getExpReq(a.lv)) { a.exp -= getExpReq(a.lv); a.lv++; if (a.lv >= 50) a.bonus = (a.bonus || 0) + 1; up++; }
      if ((a.lv || 1) >= cap) a.exp = 0;
      if (up > 0) { try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(a); } catch (e) {} }
    });
    try { if (rt.pet > 0 && typeof petsGainExp === 'function') petsGainExp(Math.floor(rt.pet * R)); } catch (e) {}
    try { if (rt.growth > 0 && window.LineageGrowth) LineageGrowth.gainXP(Math.floor(rt.growth * R)); } catch (e) {}
    try { if ((rt.scOwn > 0 || rt.scMerc > 0) && window.__afkScarab && __afkScarab.batch) sc.scarab = __afkScarab.batch(scaleRound((rt.scOwn || 0) * R), scaleRound((rt.scMerc || 0) * R)); } catch (e) {}
    
    var relE = null, relHasCard = false;
    if (hb && hb.ke2 > Ks && Ks > 0 && hb.e2) { relE = {}; for (k in hb.e2) relE[k] = hb.e2[k] / hb.ke2 * rt.K; }
    else if (rt.rel) relE = rt.rel;
    sc.relSrc = relE ? (relE === rt.rel ? 'sample' : 'history') : 'none';
    
    var pcE = {}, pcHas = false;
    if (hb && hb.kp > Ks && Ks > 0 && hb.e2) { for (k in hb.e2) if (k.indexOf('pcard|') === 0) pcE[k] = hb.e2[k] / hb.kp * rt.K; }
    else if (rt.rel) { for (k in rt.rel) if (k.indexOf('pcard|') === 0) pcE[k] = rt.rel[k]; }
    for (k in pcE) {
      if (!(pcE[k] > 0)) continue; pcHas = true;
      try { if (typeof window.__afkPolyCatchup === 'function') sc.pcards = (sc.pcards || 0) + (window.__afkPolyCatchup(k.slice(6), pcE[k] * R) || 0); } catch (e) {}
    }
    if (relE) for (k in relE) if (k.indexOf('card|') === 0) { relHasCard = true; break; }
    if (relE) for (k in relE) {
      if (!(relE[k] > 0) || k.indexOf('pcard|') === 0) continue;
      if (k.charAt(0) !== '*' && k.indexOf('card|') !== 0 && !(DB.items[k] && DB.items[k].relic)) continue;   
      var nr = poisson(relE[k] * R); if (!(nr > 0)) continue;
      if (k.indexOf('card|') === 0) {   
        var cp = k.split('|'), ct = Number(cp[1]), cn = String(cp.slice(2).join('|')).split(',');
        for (var ci = 0; ci < nr && ci < 5000; ci++) { try { if (typeof acquireCard === 'function') acquireCard(cn[Math.floor(Math.random() * cn.length)], ct, 1); } catch (e) {} }
        sc.cards = (sc.cards || 0) + nr; continue;
      }
      if (k === '*pan') {
        var PAN = ['panacea_str', 'panacea_dex', 'panacea_con', 'panacea_int', 'panacea_wis', 'panacea_cha'];
        for (var pi = 0; pi < nr; pi++) { var pid = PAN[Math.floor(Math.random() * PAN.length)]; if (DB.items[pid]) { sc.rare[pid] = (sc.rare[pid] || 0) + 1; scaleGive(pid, 1); } }
        continue;
      }
      if (k === '*any') {   
        var pool = []; try { pool = (typeof allRelicIds === 'function' && allRelicIds()) || []; } catch (e) {}
        for (var ai = 0; ai < nr && pool.length; ai++) { var aid = pool[Math.floor(Math.random() * pool.length)]; sc.rare[aid] = (sc.rare[aid] || 0) + 1; scaleGive(aid, 1); }
        continue;
      }
      if (!DB.items[k]) continue;
      sc.rare[k] = (sc.rare[k] || 0) + nr; scaleGive(k, nr);
    }
    
    var ids = {}, k, useHb = !!(hb && hb.k > Ks && Ks > 0);
    for (k in rt.inv) ids[k] = 1;
    if (useHb) for (k in hb.i) ids[k] = 1;   
    if (relE) for (k in relE) if (DB.items[k]) ids[k] = 1;   
    for (var id in ids) {
      if (id === 'afk_blood_dia') continue;   
      if (!DB.items[id]) continue;
      if (relE && DB.items[id].relic) continue;   
      if (relHasCard && DB.items[id].cardMob) continue;
      if (pcHas && DB.items[id].eff === 'afk_pcard') continue;   
      var per2 = rt.inv[id] || 0, n;
      if (per2 * ST < DRATE_SAMPLE_OK && relE && relE[id] > 0) {
        
        n = poisson(relE[id] * R); if (n > 0) { sc.rare[id] = n; scaleGive(id, n); }
        continue;
      }
      if (per2 * ST < DRATE_SAMPLE_OK && useHb && hb.i[id] > 0) {
        
        var _rf = (typeof isRelic === 'function' && isRelic(DB.items[id])) ? 1 : SCALE_RARE_MULT;
        n = poisson(hb.i[id] / hb.k * Kest * _rf); if (n > 0) { sc.rare[id] = n; scaleGive(id, n); }
        continue;
      }
      if (!per2) continue;
      n = scaleRound(Math.abs(per2) * R); if (n <= 0) continue;
      if (per2 > 0) scaleGive(id, n);
      else {
        for (var i = player.inv.length - 1; i >= 0 && n > 0; i--) {
          var it = player.inv[i]; if (!it || it.id !== id || !(it.cnt > 0)) continue;
          var t = Math.min(n, it.cnt); it.cnt -= t; n -= t; if (it.cnt <= 0) player.inv.splice(i, 1);
        }
      }
    }
    
    if (doneNow > 0) {
      try { if (typeof window.__afkAcPlayAdd === 'function') sc.playAdd = window.__afkAcPlayAdd(R * TICK_MS); } catch (e) {}
      try {
        var VB = window.__afkVillageBatch, v1 = VB && VB.snap();
        if (v1 && sc.vil0 && v1.k === sc.vil0.k && v1.t > sc.vil0.t) sc.vilAdd = VB.add(v1.k, scaleRound((v1.t - sc.vil0.t) / doneNow * R * (sc.kf || 1)));
      } catch (e) {}
      try {
        var ad = (Number(player.alignmentValue) || 0) - (sc.al0 || 0);
        if (ad > 0) { var nv = (Number(player.alignmentValue) || 0) + scaleRound(ad / doneNow * R * (sc.kf || 1)); player.alignmentValue = typeof pvpClampAlignment === 'function' ? pvpClampAlignment(nv) : nv; }
      } catch (e) {}
    }
    
    if (killTally && doneNow > 0) { var kr = 1 + R / doneNow; if (rt.K > 0) { var Kn = 0; for (var kn0 in killTally) Kn += killTally[kn0] || 0; if (Kn > 0) kr = (Kn + Kest) / Kn; } for (var kn in killTally) killTally[kn] = Math.round(killTally[kn] * kr); }
  }
  function scaleRatesMul(rt, m) {
    var o = { gold: rt.gold * m, exp: rt.exp * m, al: {}, pet: rt.pet * m, growth: rt.growth * m, inv: {}, K: rt.K * m, scOwn: (rt.scOwn || 0) * m, scMerc: (rt.scMerc || 0) * m }, k;
    for (k in rt.al) o.al[k] = rt.al[k] * m; for (k in rt.inv) o.inv[k] = rt.inv[k] * m;
    if (rt.rel) { o.rel = {}; for (k in rt.rel) o.rel[k] = rt.rel[k] * m; }
    return o;
  }
  
  function scaleFinish(sc, before, done, full, cache, map, killStopped) {
    var mine = scaleRates(sc, before, done), use = mine, how = 'scaled', st = done;
    if (cache) {
      
      var ratio = mine.K / cache.rates.K;
      if (ratio >= 0.5) { use = cache.rates; how = 'scaled-cache'; st = cache.n || SCALE_REAL_TICKS; }
      else { use = scaleRatesMul(cache.rates, Math.max(0, ratio)); try { delete player._scaleStats; } catch (e) {} }   
    }
    var R = full - done;
    
    if (use.K > 0) {
      try {
        var hb2 = drateLoad()[drateKey()];
        if (hb2 && hb2.tt >= 36000 && hb2.tk > 0) { var kf = Math.max(0.5, Math.min(1.5, (hb2.tk / hb2.tt) / use.K)); sc.kf = kf; if (Math.abs(kf - 1) > 0.02) use = scaleRatesMul(use, kf); }
      } catch (e) {}
    }
    scaleApplyRates(sc, use, R, done, st);
    if (!cache && (done >= SCALE_REAL_TICKS || killStopped)) { try { player._scaleStats = { v: 5, sig: scaleSig(map), at: Date.now(), rates: mine, n: done }; } catch (e) {} }
    return how;
  }

  async function runCatchup(totalTicks, withOverlay, huntMap, prePride, preObl, timing) {
    if (catchingUp) return;
    catchingUp = true;
    killTally = {};   
    _relSample = {};  
    gainTally = {};   
    window.__afkKillTally = killTally;   
    window.__afkGainTally = gainTally;
    var _perfSeg = perfSegInstall();     
    var prevFf0, prevInTick0;   
    var _perfT0 = performance.now(), _realSimTicks = 0, _fastEvents = 0;   
    var _ckptMs = 0, _ckptN = 0;   
    
    
    
    var _hiddenMs = 0, _hiddenAt = 0;      
    var _paceMs = 0;                       
    var _sliceMax = 0, _sliceN = 0;        
    var _sliceHist = [0, 0, 0, 0, 0, 0, 0];   
    var _simSliceMs = 0, _fastSliceMs = 0; 
    var _invMax = 0;                       
    _settleSeq++;                          
    var _seqThis = _settleSeq;
    
    var _petsOut = -1;
    try { if (typeof petsOutList === 'function') _petsOut = petsOutList().length; } catch (e) {}
    function _visHandler() {
      if (document.visibilityState === 'hidden') _hiddenAt = performance.now();
      else if (_hiddenAt) { _hiddenMs += performance.now() - _hiddenAt; _hiddenAt = 0; }
    }
    try { document.addEventListener('visibilitychange', _visHandler); if (document.visibilityState === 'hidden') _hiddenAt = performance.now(); } catch (e) {}
    function _sliceDone(ms, hadFastEvent) {
      _sliceN++;
      if (ms > _sliceMax) _sliceMax = ms;
      var b = ms < 32 ? 0 : ms < 64 ? 1 : ms < 128 ? 2 : ms < 256 ? 3 : ms < 512 ? 4 : ms < 1024 ? 5 : 6;
      _sliceHist[b]++;
      if (hadFastEvent) _fastSliceMs += ms; else _simSliceMs += ms;
      try { var n = (player.inv || []).length; if (n > _invMax) _invMax = n; } catch (e) {}
    }
    
    
    
    var _giDefer = null;
    if (typeof window.gainItem === 'function') {
      _giDefer = window.gainItem;
      window.gainItem = function (id, cnt, silent, forceNormal, affixOld) {
        return _giDefer.call(this, id, cnt, silent, forceNormal, affixOld, true);
      };
    }
    try {   

    
    
    
    
    
    var offStart = (timing && timing.closeTs) || (Date.now() - totalTicks * TICK_MS);
    
    
    var _extendTo = Date.now() + totalTicks * TICK_MS + 3600000;   
    var _wallHolds = [];   
    if (player.tracking && player.tracking.until && player.tracking.until > offStart) _wallHolds.push({ obj: player.tracking, orig: player.tracking.until });
    if (chaseOn() && Array.isArray(player.trollPlayers)) {   
      player.trollPlayers.forEach(function (t) {
        if (t && t.until && !t.noExpire && !t.pvpRevenge && t.until > offStart) _wallHolds.push({ obj: t, orig: t.until });
      });
    }
    function wallHoldsApply() { _wallHolds.forEach(function (h) { h.obj.until = _extendTo; }); }
    function wallHoldsRestore() { _wallHolds.forEach(function (h) { h.obj.until = h.orig; }); }
    wallHoldsApply();

    var sliceMs = sliceFor(totalTicks);   
    var isClimb = !!(prePride && prePride.climb && !prePride.ranked && typeof enterPrideFloor === 'function');   
    var isObl = !isClimb && !!(preObl && preObl.phase && typeof enterOblivionMap === 'function');   
    
    var isKing = !isClimb && !isObl && (typeof KING_ROOMS !== 'undefined') && !!KING_ROOMS[huntMap];
    var kingKeysBefore = isKing ? countKingKeys() : 0;
    var kingLeftRoom = false;   

    
    try { if (typeof _gameLoopId !== 'undefined' && _gameLoopId !== null) { clearInterval(_gameLoopId); _gameLoopId = null; } } catch (e) {}

    prevFf0 = state.ff; prevInTick0 = state.inTick;
    state.ff = true; state.inTick = true;        
    if (isClimb) {
      
      state.prideClimb = true;
      state.prideRanked = !!prePride.ranked;
      state.prideFloor = prePride.floor || 2;
      if (prePride.startMs) state.prideStartMs = prePride.startMs;
      enterPrideFloor(state.prideFloor);
    } else if (isObl) {
      
      
      state.oblivion = preObl.phase;
      state._oblivionAdvance = false;
      enterOblivionMap(huntMap);
    } else {
      gotoMap(huntMap);
      
      
      if (typeof SANCT_RESPAWN_COST !== 'undefined' && SANCT_RESPAWN_COST[huntMap]) mapState._sanctBossSpawned = false;
    }

    
    
    
    
    
    
    
    _gbBlocked = 0;
    _gbPossible = false;
    if (!chaseOn()) {
      try {
        var _w = (typeof npcClanGetWorld === 'function') ? npcClanGetWorld(player) : null;
        _gbPossible = !!(_w && Array.isArray(_w.clans) && _w.clans.some(function (c) { return c && c.war && c.hatred > 80; }));
      } catch (e) {}
    }

    var before = snapshot();
    var _scaleFull = totalTicks, _scale = null, _scaleCache = null, _scaleReal = SCALE_REAL_TICKS, _scaleKillStop = scaleKillStop(), _scaleKilled = false;
    if (withOverlay) showOverlay(totalTicks);

    
    var climbSegs = isClimb ? [] : null;
    var segStart = isClimb ? before : null;
    var segFloor = isClimb ? (state.prideFloor || 2) : 0;

    
    
    
    
    
    
    
    
    
    
    
    
    
    
    var FAST_SAMPLE_TICKS = 3000;     
    var FAST_RESAMPLE_TICKS = 1200;   
    var FAST_MIN_KILLS = 8;           
    var FAST_GOOD_KILLS = 60;         
    var FAST_MIN_HP_PCT = 70;         
    var HP_FLOOR_ZERO_TICKS = 12000;  
    var FAST_MIN_REMAIN = 6000;       
    
    
    
    
    
    
    
    
    var useHuntOrders=!!(window.GiranRoam?.manual() || window.GiranHunt?.exactSettlement()),orderTown=null;
    var fastEligible = !isClimb && !isKing && (!isObl || (preObl && preObl.phase === 'island'))
      && totalTicks >= (FAST_SAMPLE_TICKS + FAST_MIN_REMAIN) && !_forceNoFast && !useHuntOrders;
    var fastMode = false, fastOff = false;   
    
    
    
    
    var fastWhy = fastEligible ? 'sampling'
      : useHuntOrders ? 'hunt-orders'
      : _forceNoFast ? 'debug'
      : isClimb ? 'climb'
      : isKing ? 'king'
      : (isObl && !(preObl && preObl.phase === 'island')) ? 'obl-travel'
      : 'short';
    _forceNoFast = false;   
    
    
    
    
    var oblWaitIsland = (fastWhy === 'obl-travel');
    var _dryHit = false;        
    var hpFloorFixed = false;   
    
    
    function hpFloorNow() {
      if (hpFloorFixed) return FAST_MIN_HP_PCT / 100;
      return Math.max(0, (FAST_MIN_HP_PCT / 100) * (1 - done / HP_FLOOR_ZERO_TICKS));
    }
    
    
    
    var fastBossUid = null, fastBossName = '', fastBossStart = 0, fastBossMinHp = 1, fastBossKills0 = 0, fastBossOwnKills0 = 0;
    var BOSS_REVERIFY_P = 0.05;   
    var bossStats = {};   
    
    
    
    
    var svcPerEvent = 0, batchPerEvent = 1, busyTicks = 0, deathEvents = 0, _prevKillSum = 0;
    var consumePerTick = null, consumeAcc = null, buffSecAcc = 0;
    var sampleFrom = 0, sampleKills0 = 0, sampleBusy0 = 0, sampleEvents0 = 0, sampleCnt0 = null, sampleGain0 = null, sampleMinHp = 1;
    var sampleEnd = fastEligible ? FAST_SAMPLE_TICKS : Infinity, sampleGrew = false;
    var lastLv = player.lv;
    var _junkEvery = (typeof JUNK_AUTOSELL_TICKS !== 'undefined') ? JUNK_AUTOSELL_TICKS : 100;

    
    
    
    
    
    var OFFSTATS_MAX_AGE_MS = 72 * 3600 * 1000;
    function offStatsSig() {
      var eq = [];
      try { for (var k in player.eq) { var e = player.eq[k]; if (e && e.id) eq.push(k + ':' + e.id + ':' + (e.en || 0)); } } catch (e) {}
      eq.sort();
      return ['v3', mapState.current, player.lv, player.sherineWorld ? 1 : 0, player.sherineMad ? 1 : 0,
        player.classicMode ? 1 : 0, player.traditionalMode ? 1 : 0, eq.join(',')].join('|');   
    }
    function saveOffStats() {   
      try {
        if (!(svcPerEvent > 0)) return;
        if (hpFloorFixed) return;   
        player._offStats = { v: 1, sig: offStatsSig(), svcE: svcPerEvent, batch: batchPerEvent, consume: consumePerTick || {}, boss: bossStats, savedAt: Date.now() };
      } catch (e) {}
    }
    

    function invCntMap() {   
      var m = {};
      try {
        (player.inv || []).forEach(function (i) { if (i && i.id) m[i.id] = (m[i.id] || 0) + (i.cnt || 1); });
        for (var k in player.eq) { var e = player.eq[k]; if (e && e.id && e.cnt) m[e.id] = (m[e.id] || 0) + e.cnt; }
      } catch (e) {}
      return m;
    }
    function tallySum(t) { var s = 0; for (var k in t) s += t[k]; return s; }
    function beginSample(from) {
      sampleFrom = from; sampleKills0 = tallySum(killTally); sampleBusy0 = busyTicks; sampleEvents0 = deathEvents; sampleCnt0 = invCntMap();
      _prevKillSum = sampleKills0;
      sampleGain0 = {}; for (var k in gainTally) sampleGain0[k] = gainTally[k];
      sampleMinHp = 1;
    }
    function evalSample() {   
      var kills = tallySum(killTally) - sampleKills0;
      
      
      
      if (sampleMinHp < hpFloorNow()) { fastWhy = 'hp-low'; sampleGrew = false; beginSample(done); sampleEnd = done + FAST_SAMPLE_TICKS; return; }   
      if (kills < FAST_GOOD_KILLS && !sampleGrew) { sampleGrew = true; sampleEnd = done + FAST_SAMPLE_TICKS * 2; return; }   
      if (kills < FAST_MIN_KILLS) {
        fastOff = true; fastWhy = 'few-kills'; console.info('[AFK] \u5feb\u901f\u7d50\u7b97\u4e0d\u555f\u7528:\u53d6\u6a23\u64ca\u6bba\u6578\u592a\u5c11(' + kills + '),\u6a23\u672c\u4e0d\u53ef\u4fe1,\u5168\u7a0b\u771f\u6a21\u64ec\u3002'); return;
      }
      var winTicks = Math.max(1, done - sampleFrom);
      
      
      var evs = Math.max(1, deathEvents - sampleEvents0);
      svcPerEvent = Math.max(1, (busyTicks - sampleBusy0) / evs);
      batchPerEvent = Math.max(1, kills / evs);
      var cnt1 = invCntMap(), ids = {}, k;
      for (k in sampleCnt0) ids[k] = 1;
      for (k in cnt1) ids[k] = 1;
      consumePerTick = {}; consumeAcc = {};
      for (k in ids) {
        var d = DB.items[k]; if (!d) continue;
        
        if (!(d.type === 'pot' || d.type === 'scroll' || d.isArrow)) continue;
        var used = (sampleCnt0[k] || 0) + ((gainTally[k] || 0) - (sampleGain0[k] || 0)) - (cnt1[k] || 0);
        if (used > 0) consumePerTick[k] = used / winTicks;   
      }
      fastMode = true; fastWhy = 'sampled';
      saveOffStats();   
      console.info('[AFK] \u26a1 \u5feb\u901f\u7d50\u7b97\u555f\u52d5(\u4e8b\u4ef6\u9a45\u52d5):\u6bcf\u4e8b\u4ef6 ' + svcPerEvent.toFixed(1) + ' \u62cd\u3001\u540c\u6642\u6b7b ' + batchPerEvent.toFixed(2) + ' \u96bb,\u6bcf\u62cd\u6d88\u8017 ' + JSON.stringify(consumePerTick));
    }
    
    
    
    
    
    var _maintainedBuffs = null;
    function maintainedBuffSet() {
      var s = {};
      try {
        [['set-haste', 'haste'], ['set-brave', 'brave'], ['set-blue', 'blue'], ['set-cautious', 'cautious'],
         ['set-elfcookie', 'elfcookie'], ['set-poly', 'poly'], ['set-magicbarrier', 'sk_magic_shield']].forEach(function (c) {
          var el = document.getElementById(c[0]); if (el && el.checked) s[c[1]] = 1;
        });
        (player.skills || []).forEach(function (sid) {
          var chk = document.getElementById('auto-sk-' + sid); if (chk && chk.checked) s[sid] = 1;
        });
      } catch (e) {}
      return s;
    }
    function fastRefill(id) {   
      try {
        var on = function (cid) { var el = document.getElementById(cid); return !!(el && el.checked); };
        var potSel = document.getElementById('set-pot');
        if (potSel && potSel.value === id && on('set-auto-buy-pot')) {   
          var unit = shopPrice(DB.items[id].p);
          if (player.gold >= 100 * unit) { player.gold -= 100 * unit; gainItem(id, 100, true, true); return true; }
          return false;
        }
        
        
        var useChk = { potion_haste: 'set-haste', potion_brave: 'set-brave', potion_blue: 'set-blue', new_item_140: 'set-cautious', new_item_139: 'set-elfcookie', scroll_poly: 'set-poly', scroll_magicbarrier: 'set-magicbarrier', scroll_teleport: 'set-teleport' }[id];
        if (useChk && on(useChk)) {   
          var p = shopPrice(DB.items[id].p);
          if (player.gold >= p) { player.gold -= p; gainItem(id, 1, true, true); return true; }
          return false;
        }
        if (typeof window.__afkAutobuyCheck === 'function') {   
          window.__afkAutobuyCheck();
          for (var i = 0; i < player.inv.length; i++) if (player.inv[i] && player.inv[i].id === id) return true;
        }
      } catch (e) {}
      return false;
    }
    function fastConsumeOne(id) {   
      try {
        var d = DB.items[id] || {};
        if (d.isArrow) return (typeof consumeArrow === 'function') ? consumeArrow() !== null : false;
        var idx = -1, i;
        for (i = 0; i < player.inv.length; i++) if (player.inv[i] && player.inv[i].id === id) { idx = i; break; }
        if (idx < 0) {
          if (!fastRefill(id)) return false;
          for (i = 0; i < player.inv.length; i++) if (player.inv[i] && player.inv[i].id === id) { idx = i; break; }
          if (idx < 0) return false;
        }
        var it = player.inv[idx];
        if ((it.cnt || 1) > 1) it.cnt = (it.cnt || 1) - 1; else player.inv.splice(idx, 1);
        return true;
      } catch (e) { return false; }
    }
    function fastAdvance(adv) {   
      done += adv; if (done > totalTicks) done = totalTicks;
      state.ticks += Math.round(adv);   
      
      
      
      
      buffSecAcc += adv / 10;
      var _secs = Math.floor(buffSecAcc);
      if (_secs > 0 && player && player.buffs) {
        buffSecAcc -= _secs;
        if (_maintainedBuffs == null) _maintainedBuffs = maintainedBuffSet();   
        var _ended = false;
        for (var bk in player.buffs) {
          if (player.buffs[bk] > 0) {
            if (_maintainedBuffs[bk]) { player.buffs[bk] = Math.max(1, player.buffs[bk] - _secs); continue; }   
            player.buffs[bk] -= _secs;
            if (player.buffs[bk] <= 0) { player.buffs[bk] = 0; _ended = true; }
          }
        }
        if (_ended) { try { calcStats(); } catch (e) {} }   
      }
      for (var id in consumePerTick) {   
        consumeAcc[id] = (consumeAcc[id] || 0) + consumePerTick[id] * adv;
        while (consumeAcc[id] >= 1) { consumeAcc[id] -= 1; if (!fastConsumeOne(id)) { _dryHit = true; return false; } }
      }
      try {   
        if (state._junkSellAt == null) state._junkSellAt = state.ticks + _junkEvery;
        if (state.ticks >= state._junkSellAt) {
          if (typeof autoSellJunk === 'function' && (!player || player.autoSellOn !== false)) autoSellJunk();
          state._junkSellAt = state.ticks + _junkEvery;
        }
      } catch (e) {}
      return true;
    }
    function fastTeleportAwayBoss(m) {   
      try {
        var tChk = document.getElementById('set-teleport');
        if (!(tChk && tChk.checked)) return false;                                   
        if (!m || !m.boss || m.noAutoTeleport) return false;                         
        
        
        
        if (window.AFK_BOSSAVOID && AFK_BOSSAVOID.shouldAvoid && !AFK_BOSSAVOID.shouldAvoid(m)) return false;
        
        
        if (isSiegeArea(mapState.current) || PURE_BOSS_MAPS.includes(mapState.current)) return false;
        if (state.prideClimb || state.oblivion || state.riftRun) return false;
        
        
        
        var item = player.inv.find(function (i) { return i && i.id === 'scroll_teleport'; });
        if (!item) {
          var cost = shopPrice(DB.items.scroll_teleport.p);
          if (player.gold >= cost) { player.gold -= cost; gainItem('scroll_teleport', 1, true, true); item = player.inv.find(function (i) { return i && i.id === 'scroll_teleport'; }); }
        }
        if (!item) return false;                                                     
        var bossUid = m.uid;
        
        
        useItem(item.uid, true);
        return !mapState.mobs.some(function (x) { return x && x.uid === bossUid; });  
      } catch (e) { return false; }
    }
    function fastAliveIdx() {   
      var best = -1, bestBorn = Infinity;
      for (var i = 0; i < mapState.mobs.length; i++) {
        var m = mapState.mobs[i];
        if (m && !m._dead && (m._born || 0) < bestBorn) { best = i; bestBorn = m._born || 0; }
      }
      return best;
    }
    function fastKillMinors(n) {   
      
      
      
      
      var e, i, idx;
      for (e = 0; e < n; e++) {
        idx = -1;
        for (i = 0; i < mapState.mobs.length; i++) { var m = mapState.mobs[i]; if (m && !m._dead && !m.boss) { idx = i; break; } }
        if (idx < 0) break;
        try { killMob(idx); settleDeadMobs(); } catch (e1) { return; }
      }
      for (; e < n; e++) {
        idx = -1;
        for (i = 0; i < mapState.mobs.length; i++) if (!mapState.mobs[i]) { idx = i; break; }
        if (idx < 0) break;
        try {
          spawnMob(idx);
          var mm = mapState.mobs[idx];
          if (!mm) break;
          if (mm.boss) { e--; continue; }   
          killMob(idx);
          settleDeadMobs();
        } catch (e2) { break; }
      }
    }
    
    
    
    
    
    
    
    
    function partySnap() {
      var s = { hp: player.hp, mp: player.mp, al: [], pets: [], sums: [] };
      (player.allies || []).forEach(function (a) { if (a) s.al.push([a, a.curHp, a.mp, a._downed, a._reviveCd]); });
      try { if (typeof petsOutList === 'function') petsOutList().forEach(function (p) { if (p) s.pets.push([p, p.hp, p._downed]); }); } catch (e) {}
      (player.summonsV2 || []).forEach(function (m) { if (m) s.sums.push([m, m.hp, m._downed]); });
      return s;
    }
    function partyRestore(s) {
      if (!player.dead) {
        player.hp = Math.min(s.hp, player.mhp || s.hp);
        player.mp = Math.min(s.mp, player.mmp || s.mp);
      }
      s.al.forEach(function (r) {
        var a = r[0];
        if ((player.allies || []).indexOf(a) < 0) return;
        a._downed = r[3]; a._reviveCd = r[4];
        a.curHp = Math.min(r[1], a.mhp || r[1]);
        a.mp = Math.min(r[2], a.mmp || r[2]);
      });
      s.pets.forEach(function (r) { if (!r[2] && !r[0]._downed) r[0].hp = r[1]; });   
      s.sums.forEach(function (r) { if (!r[2] && !r[0]._downed) r[0].hp = r[1]; });
    }
    
    
    function fastAllyRevive(adv) {
      if (!(adv > 0)) return;
      GiranPartyView.combatAllies().forEach(function (a) {
        if (!a || !a._downed) return;
        if ((a._reviveCd || 0) > 0) a._reviveCd = Math.max(0, a._reviveCd - adv);
        try { if (typeof tryAutoReviveMercScroll === 'function') tryAutoReviveMercScroll(a); } catch (e) {}
      });
    }
    function fastStepGuarded() {
      if (player.classicMode) return fastEventStep();
      var snap = partySnap(), t0 = state.ticks, ok;
      _fastStepOn = true;
      try { ok = fastEventStep(); }
      finally { _fastStepOn = false; partyRestore(snap); }
      fastAllyRevive(state.ticks - t0);
      return ok;
    }
    function fastEventStep() {   
      try {
        maybeSpawnMobs();   
        var ti = fastAliveIdx();
        if (ti < 0) {   
          var nextAt = Infinity;
          for (var i = 0; i < (mapState.spawnAt || []).length; i++) {
            if (mapState.spawnAt[i] != null && mapState.spawnAt[i] < nextAt) nextAt = mapState.spawnAt[i];
          }
          
          
          if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[mapState.current] && state._kbRespawnAt != null && state._kbRespawnAt < nextAt) nextAt = state._kbRespawnAt;
          if (!isFinite(nextAt)) return false;   
          return fastAdvance(Math.max(1, nextAt - state.ticks));
        }
        var _m0 = mapState.mobs[ti];
        if (_m0.boss) {   
          if (fastTeleportAwayBoss(_m0)) return fastAdvance(1);   
          var _bs = bossStats[_m0.n];
          if (_bs && _bs.safe && Math.random() >= BOSS_REVERIFY_P) {
            
            
            
            
            var _uid0 = _m0.uid;
            fastKillMinors(_bs.minor || 0);   
            var _okAdv = fastAdvance(_bs.ticks);
            for (var bi = 0; bi < mapState.mobs.length; bi++) {
              var _bm2 = mapState.mobs[bi];
              if (_bm2 && _bm2.uid === _uid0 && !_bm2._dead) { killMob(bi); settleDeadMobs(); maybeSpawnMobs(); break; }
            }
            return _okAdv;
          }
          fastBossUid = _m0.uid; fastBossName = _m0.n || '?'; fastBossStart = done; fastBossMinHp = 1; fastBossKills0 = tallySum(killTally);   
          fastBossOwnKills0 = killTally[fastBossName] || 0;   
          console.info('[AFK] \u2694 \u5feb\u901f\u7d50\u7b97\u9047\u5230 BOSS\u300c' + fastBossName + '\u300d(' + (_bs && _bs.safe ? '\u62bd\u9a57' : '\u9996\u6b21') + ')\u2192 \u5207\u56de\u771f\u6a21\u64ec\u5c0d\u6253,\u5012\u4e0b\u5f8c\u540c\u540d BOSS \u624d\u53ef\u5feb\u8f49\u3002');
          return true;   
        }
        
        
        var _want = Math.floor(batchPerEvent) + ((Math.random() < (batchPerEvent % 1)) ? 1 : 0);
        var _killed = 0;
        while (_killed < _want) {
          var ki = fastAliveIdx();
          if (ki < 0) break;
          if (mapState.mobs[ki].boss) break;
          killMob(ki);
          settleDeadMobs();
          _killed++;
        }
        maybeSpawnMobs();   
                            
      } catch (e) { console.warn('[AFK] \u5feb\u901f\u7d50\u7b97\u6b65\u9a5f\u51fa\u932f,\u9000\u56de\u5168\u6a21\u64ec:', e); return false; }
      
      
      return fastAdvance(svcPerEvent * (_killed / batchPerEvent));
    }
    
    
    function tryOffStatsCache() {
      if (!(player._offStats && player._offStats.v === 1 && player._offStats.svcE > 0
            && player._offStats.sig === offStatsSig()
            && (Date.now() - (player._offStats.savedAt || 0)) < OFFSTATS_MAX_AGE_MS)) return false;
      svcPerEvent = player._offStats.svcE;
      batchPerEvent = Math.max(1, player._offStats.batch || 1);
      consumePerTick = {}; for (var _ck in player._offStats.consume) consumePerTick[_ck] = player._offStats.consume[_ck];
      consumeAcc = {};
      bossStats = player._offStats.boss || {};
      fastMode = true; fastWhy = 'cache';
      console.info('[AFK] \ud83d\udcbe \u7d71\u8a08\u5feb\u53d6\u547d\u4e2d:\u8df3\u904e\u53d6\u6a23\u8207 BOSS \u9996\u6253,\u76f4\u63a5\u5feb\u901f\u7d50\u7b97(\u6bcf\u4e8b\u4ef6 ' + svcPerEvent.toFixed(1) + ' \u62cd×' + batchPerEvent.toFixed(2) + ' \u96bb,BOSS \u5feb\u53d6 ' + Object.keys(bossStats).length + ' \u7a2e)\u3002');
      return true;
    }
    if (fastEligible) tryOffStatsCache();
    if (fastEligible && !fastMode) beginSample(0);
    

    var done = 0, died = false, _runErr = null;

    
    
    
    
    
    var _ckptLastMs = performance.now();
    function buildHistRec(checkpoint) {   
      var a2 = snapshot();
      var hKills = [];
      for (var kn in killTally) hKills.push({ n: kn, cnt: killTally[kn] });
      hKills.sort(function (x, y) { return x.cnt - y.cnt; });   
      var hKind, hMap;
      if (climbSegs && (climbSegs.length || segFloor > 0)) {
        hKind = 'climb';
        var _f0 = climbSegs.length ? climbSegs[0].floor : segFloor;
        var _f1 = segFloor > 0 ? segFloor : (climbSegs.length ? climbSegs[climbSegs.length - 1].floor : _f0);
        hMap = '\u50b2\u6162\u4e4b\u5854\uff08' + _f0 + ' \u2192 ' + _f1 + ' \u6a13\uff09';
      } else if (isObl) { hKind = 'oblivion'; hMap = mapName(oblEndMap || (mapState && mapState.current) || huntMap); }
      else if (isKing)  { hKind = 'king';     hMap = mapName(huntMap); }
      else              { hKind = 'normal';   hMap = mapName(huntMap); }
      var hExp = expTotal(a2.lv, a2.exp) - expTotal(before.lv, before.exp); if (hExp < 0) hExp = 0;
      var loginTs2 = (timing && timing.loginTs) || Date.now();
      return {
        v: 1, roleSeed: player.enSeed, checkpoint: !!checkpoint, source: timing.source || 'offline',
        closeTs: timing.closeTs,            
        loginTs: loginTs2,                  
        realMs: Math.max(0, loginTs2 - timing.closeTs),   
        settledMs: done * TICK_MS,          
        capped: (loginTs2 - timing.closeTs) > CAP_MS,     
        capH: CAP_HOURS,                    
        kind: hKind,                        
        map: hMap,
        exp: hExp,
        gold: (a2.gold || 0) - (before.gold || 0),
        lv: (a2.lv || 0) - (before.lv || 0),
        items: invDeltaList(before, a2),
        kills: hKills,
        died: !!(died || player.dead),
        keysUsed: isKing ? Math.max(0, kingKeysBefore - countKingKeys()) : 0,
        
        
        settleMs: Math.max(0, Math.round(performance.now() - _perfT0)),
        simTicks: _realSimTicks,
        fastEvents: _fastEvents,
        fastWhy: fastWhy,                   
        ckptMs: Math.round(_ckptMs),        
        ckptN: _ckptN,
        
        hiddenMs: Math.round(_hiddenMs + (_hiddenAt ? performance.now() - _hiddenAt : 0)),   
        paceMs: Math.round(_paceMs),        
        sliceN: _sliceN,                    
        sliceMax: Math.round(_sliceMax),    
        sliceHist: _sliceHist.slice(),      
        simMs: Math.round(_simSliceMs),     
        fastMs: Math.round(_fastSliceMs),   
        invMax: _invMax,                    
        
        batchE: (typeof batchPerEvent === 'number') ? Math.round(batchPerEvent * 100) / 100 : null,   
        svcE: (typeof svcPerEvent === 'number') ? Math.round(svcPerEvent * 100) / 100 : null,         
        perf: (function () { try { return { kill: Math.round(_perfSeg.kill), spawn: Math.round(_perfSeg.spawn), clan: Math.round(_perfSeg.clan), save: Math.round(_perfSeg.save), lsGet: _perfSeg.lsGet, lsSet: _perfSeg.lsSet, lsGetMB: Math.round(_perfSeg.lsGetKB / 1024) }; } catch (e) { return null; } })(),
        pvpOn: (function () { try { return !!player.pvpOn; } catch (e) { return null; } })(),          
        trollN: (function () { try { return (player.trollPlayers || []).length; } catch (e) { return -1; } })(),   
        allies: (function () { try { return (player.allies || []).length; } catch (e) { return -1; } })(),
        petsOut: _petsOut,                  
        settleSeq: _seqThis                 
      };
    }
    
    
    _ckptNow = function () {
      try {
        if (!timing || !timing.closeTs || done <= 0 || player.dead || !state.running) return;
        doCheckpoint();
      } catch (e) {}
    };
    function doCheckpoint() {
      
      
      
      var _ck0 = performance.now();
      try {
        var _sq = _saveSquelch; _saveSquelch = false;   
        wallHoldsRestore();   
        try { if (typeof saveGame === 'function') saveGame(); } finally { _saveSquelch = _sq; wallHoldsApply(); }   
        stampCore(timing.closeTs + done * TICK_MS);       
        _ckptN++; _ckptMs += performance.now() - _ck0;    
        recordHistory(buildHistRec(true));                
      } catch (eCk) {}
      _ckptLastMs = performance.now();
    }
    

    _saveSquelch = true;   
    try {
      while (done < totalTicks && !_abortCatchup && !orderTown) {
        if (player.dead || !state.running) { died = !!player.dead; break; }
        var t0 = performance.now(), _evBefore = _fastEvents;
        while (done < totalTicks && !player.dead && state.running && !_abortCatchup &&
               (performance.now() - t0) < (_holdStart ? HOLD_SLICE_MS : sliceMs)) {   
          if (fastMode) {
            
            if (isKing && !kingLeftRoom && mapState && mapState.current !== huntMap) {
              kingLeftRoom = true; fastMode = false; fastOff = true; fastWhy = 'king-left';
              console.info('[AFK] \u2694 \u8ecd\u738b\u4e4b\u5ba4:\u9470\u5319\u7528\u5b8c\u88ab\u50b3\u56de\u6751,\u5269\u9918\u96e2\u7dda\u6642\u9593\u7121\u6230\u9b25\u6536\u76ca\u3002');
              continue;
            }
            if (fastBossUid != null) {   
              tick();
              settleDeadMobs();
              done++; _realSimTicks++;
              var _hpB = (player.mhp > 0) ? (player.hp / player.mhp) : 1;
              if (_hpB < fastBossMinHp) fastBossMinHp = _hpB;
              var _bAlive = mapState.mobs.some(function (x) { return x && x.uid === fastBossUid && !x._dead; });   
              if (!_bAlive) {   
                fastBossUid = null;
                
                
                
                
                if ((killTally[fastBossName] || 0) <= fastBossOwnKills0) {
                  console.info('[AFK] \u2694 BOSS\u300c' + fastBossName + '\u300d\u672a\u88ab\u64ca\u6bba\u5c31\u96e2\u958b\u5834\u4e0a(\u77ac\u79fb\u9003\u96e2/\u5834\u9762\u91cd\u7f6e)\u2192 \u4e0d\u8a18\u9304\u5c0d\u6253\u7d71\u8a08,\u4e0b\u6b21\u4ecd\u7167\u8ff4\u907f\u8a2d\u5b9a\u8655\u7406\u3002');
                } else {
                  var _durB = Math.max(1, done - fastBossStart);
                  var _safeB = fastBossMinHp >= hpFloorNow();   
                  var _minorB = Math.max(0, (tallySum(killTally) - fastBossKills0) - 1);   
                  var _prevB = bossStats[fastBossName];
                  
                  
                  bossStats[fastBossName] = (_prevB && _prevB.safe && _safeB)
                    ? { ticks: (_prevB.ticks + _durB) / 2, safe: true, minor: Math.round(((_prevB.minor || 0) + _minorB) / 2) }
                    : { ticks: _durB, safe: _safeB, minor: _minorB };
                  saveOffStats();   
                  console.info('[AFK] \u2694 BOSS\u300c' + fastBossName + '\u300d\u5012\u4e0b:\u5be6\u6e2c ' + Math.round(_durB) + ' \u62cd\u3001\u540c\u5834\u5c0f\u602a ' + _minorB + ' \u96bb' + (_safeB ? ',\u4e4b\u5f8c\u540c\u540d BOSS \u5373\u6bba\u3001\u6642\u9593\u6309\u5be6\u6e2c(\u79fb\u52d5\u5e73\u5747)\u63a8\u9032\u4e26\u88dc\u56de\u5c0f\u602a\u3002' : ',\u5c0d\u6253\u6642\u8840\u91cf\u504f\u4f4e(' + Math.round(fastBossMinHp * 100) + '%) \u2192 \u4e4b\u5f8c\u6bcf\u6b21\u90fd\u771f\u6253\u3002'));
                }
              }
              if (fastBossUid == null && player.lv !== lastLv) {   
                lastLv = player.lv;
                fastMode = false; fastWhy = 'levelup'; sampleGrew = false; sampleEnd = done + FAST_RESAMPLE_TICKS;
                beginSample(done);
              }
              continue;
            }
            
            
            
            _fastEvents++;
            if (!fastStepGuarded()) {
              if (_dryHit) {
                _dryHit = false;
                fastMode = false; fastWhy = 'dry'; sampleGrew = false; hpFloorFixed = true;
                sampleEnd = done + FAST_SAMPLE_TICKS;
                beginSample(done);
                console.info('[AFK] \u26a1 \u6d88\u8017\u54c1\u65b7\u8ca8(\u6230\u5c40\u8cea\u8b8a):\u9000\u51fa\u5feb\u901f\u6bb5\u91cd\u65b0\u53d6\u6a23(\u56fa\u5b9a 70% \u8840\u91cf\u9580\u6abb),\u65b0\u6230\u5c40\u6490\u5f97\u7a69\u518d\u56de\u5feb\u901f\u3002');
                continue;
              }
              fastMode = false; fastOff = true; fastWhy = 'error';
              console.info('[AFK] \u26a1 \u5feb\u901f\u7d50\u7b97\u9000\u56de\u5168\u6a21\u64ec(\u6b65\u9a5f\u7570\u5e38),\u5269\u9918\u6642\u9593\u7167\u771f\u6a21\u64ec\u3002');
              continue;
            }
            if (player.lv !== lastLv) {   
              lastLv = player.lv;
              fastMode = false; fastWhy = 'levelup'; sampleGrew = false; sampleEnd = done + FAST_RESAMPLE_TICKS;
              beginSample(done);
            }
            continue;
          }
          tick();
          settleDeadMobs();
          done++; _realSimTicks++;
          if (_scale && !_scaleCache && _scaleKillStop > 0 && done % 10 === 0) { var _kn = 0; for (var _kk in killTally) _kn += killTally[_kk] || 0; if (_kn >= _scaleKillStop) { _scaleKilled = true; _scaleReal = done; totalTicks = done; } }   
          
          
          
          
          if (oblWaitIsland && mapState && mapState.current === 'oblivion_island') {
            oblWaitIsland = false;
            if (totalTicks - done >= FAST_SAMPLE_TICKS + FAST_MIN_REMAIN) {
              fastEligible = true; lastLv = player.lv;
              if (!tryOffStatsCache()) {
                fastWhy = 'sampling'; sampleGrew = false; sampleEnd = done + FAST_SAMPLE_TICKS; beginSample(done);
                console.info('[AFK] \ud83c\udfdd\ufe0f \u5df2\u62b5\u9054\u907a\u5fd8\u4e4b\u5cf6\u672c\u5cf6:\u904e\u5834\u7d50\u675f,\u958b\u59cb\u53d6\u6a23\u8a55\u4f30\u5feb\u901f\u7d50\u7b97\u3002');
              }
            }
          }
          if (fastEligible && !fastOff) {   
            if (mapState.mobs.some(function (m) { return m && !m._dead; })) busyTicks++;
            var _ks = tallySum(killTally);
            if (_ks > _prevKillSum) { deathEvents++; _prevKillSum = _ks; }
            var _hpP = (player.mhp > 0) ? (player.hp / player.mhp) : 1;
            if (_hpP < sampleMinHp) sampleMinHp = _hpP;
            
            
            if (!player.classicMode) {
              var _al = GiranPartyView.combatAllies();
              if (_al) for (var _ai = 0; _ai < _al.length; _ai++) {
                var _a = _al[_ai];
                if (!_a || _a._downed || !(_a.mhp > 0)) continue;
                var _ap = (_a.curHp || 0) / _a.mhp;
                if (_ap < sampleMinHp) sampleMinHp = _ap;
              }
            }
            if (player.lv !== lastLv) lastLv = player.lv;   
            if (done >= sampleEnd) {
              if (totalTicks - done >= FAST_MIN_REMAIN) evalSample();
              else { fastOff = true; fastWhy = 'short-remain'; }   
            }
          }
          if (isKing && !kingLeftRoom && mapState && mapState.current !== huntMap) kingLeftRoom = true;   
          if(useHuntOrders&&mapState.current.startsWith('town_')){orderTown=mapState.current;fastWhy='hunt-home';break;}
          if (climbSegs) {
            var nf = state.prideFloor || 0;
            if (nf !== segFloor) {   
              var sNow = snapshot();
              climbSegs.push(climbSegDelta(segFloor, segStart, sNow));
              segStart = sNow; segFloor = nf;
            }
          }
        }
        _sliceDone(performance.now() - t0, _fastEvents > _evBefore);   
        if (withOverlay) updateOverlay(done / totalTicks, done, totalTicks, _scale ? _scaleFull : 0);
        
        
        if (timing && timing.closeTs && done > 0 && !player.dead && state.running) {
          var sinceCkpt = performance.now() - _ckptLastMs;
          if (sinceCkpt >= CKPT_MAX_MS || (sinceCkpt >= CKPT_MS && !lzBacklog())) doCheckpoint();
        }
        var _pt0 = performance.now();
        await pace(sliceMs);   
        _paceMs += performance.now() - _pt0;   
        
        if (_holdStart && (performance.now() - _holdStart) >= HOLD_MS) _abortCatchup = true;
      }
    } catch (e) {
      
      
      _runErr = e;
      console.error('[AFK] \u96e2\u7dda\u88dc\u8dd1\u767c\u751f\u4f8b\u5916\uff0c\u5df2\u4e2d\u6b62:', e);
    } finally {
      _saveSquelch = false;   
      killTicker();   
      _ckptNow = null;   
      
      try { document.removeEventListener('visibilitychange', _visHandler); } catch (e) {}
      if (_hiddenAt) { _hiddenMs += performance.now() - _hiddenAt; _hiddenAt = 0; }
      settleDeadMobs();
    }

    scaleStop(_scale);
    if (_scale && !died && !player.dead && !_runErr && !_abortCatchup && !orderTown && done >= _scaleReal && _scaleFull > done) {
      try { var _how = 'scaled'; _scaling = true; try { _how = scaleFinish(_scale, before, done, _scaleFull, _scaleCache, huntMap, _scaleKilled); scaleSellReady(); } finally { _scaling = false; } done = _scaleFull; totalTicks = _scaleFull; fastWhy = _how; } catch (e) { console.warn('[AFK] scale', e); }
    }
    var after = snapshot();
    var oblEndMap = isObl ? (mapState && mapState.current) : null;   
    
    if (climbSegs && segFloor > 0) climbSegs.push(climbSegDelta(segFloor, segStart, after));

    
    
    if (died) { try { delete player._offStats; } catch (e) {} }   
    player.dead = false;
    if (isClimb) {
      if (died) {
        
        try { if (state.prideClimb && state.prideRanked && typeof prideRecord === 'function') prideRecord(state.prideFloor || 2); } catch (e) {}
        state.prideClimb = false; state.prideRanked = false; state.prideFloor = 0;
        gotoMap(homeTown());
      } else if (state.prideClimb) {
        
        try { if (player.mhp) player.hp = player.mhp; if (player.mmp) player.mp = player.mmp; } catch (e) {}
        state.ff = prevFf0; state.inTick = prevInTick0;   
        enterPrideFloor(state.prideFloor || 2);
      } else {
        
        gotoMap(homeTown());
      }
    } else if (isObl) {
      if (died) {
        
        state.oblivion = null; state._oblivionAdvance = false;
        gotoMap(homeTown());
      } else {
        
        try { if (player.mhp) player.hp = player.mhp; if (player.mmp) player.mp = player.mmp; } catch (e) {}
        state.ff = prevFf0; state.inTick = prevInTick0;   
        enterOblivionMap(mapState.current);
      }
    } else if(orderTown){
      gotoMap(orderTown);
    } else if (!died && huntMap) {
      
      
      
      if (isKing && kingLeftRoom) {
        gotoMap(homeTown());
      } else {
        try { if (player.mhp) player.hp = player.mhp; if (player.mmp) player.mp = player.mmp; } catch (e) {}
        gotoMap(huntMap);
      }
    } else {
      gotoMap(homeTown());
    }
    if (state.ff !== prevFf0) { state.ff = prevFf0; state.inTick = prevInTick0; }   
    wallHoldsRestore();   
    
    try { if (typeof window.__afkAutoSellFlush === 'function') window.__afkAutoSellFlush(); } catch (e) {}

    
    try { startGameTimers(); } catch (e) {}

    
    try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}

    var kingInfo = null;
    if (isKing) {
      var kingKeysUsed = Math.max(0, kingKeysBefore - countKingKeys());
      kingInfo = { keysUsed: kingKeysUsed, kills: kingKeysUsed + (kingLeftRoom ? 1 : 0), depleted: kingLeftRoom };
    }
    if (_giDefer) { window.gainItem = _giDefer; _giDefer = null; }   
    try { if (typeof autoSortInventory === 'function') autoSortInventory(); } catch (e) {}   
    if (climbSegs && climbSegs.length) summarizeClimb(climbSegs, done, died, totalTicks);   
    else summarize(before, after, done, died, (isObl && oblEndMap) ? oblEndMap : huntMap, kingInfo, totalTicks);   
    
    if (_runErr) {   
      var _eEsc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
      var _eMsg = _eEsc((_runErr && _runErr.message) ? _runErr.message : _runErr);
      var _eStack = (_runErr && _runErr.stack) ? String(_runErr.stack) : '';
      var _eAt = _eStack.split('\n').slice(1, 4).map(function (s) { return s.trim(); }).filter(Boolean);   
      
      
      
      
      
      
      
      
      var _foreign = false;
      try {
        var _o = location.origin, _top = _eAt[0] || '';
        _foreign = /extension:\/\//i.test(_top) || (_top.indexOf('eval at ') >= 0 && _top.indexOf(_o) < 0);
      } catch (e) {}
      try {
        if (typeof logSys === 'function') logSys('<span class="text-red-400 font-bold">\u26a0 \u96e2\u7dda\u7d50\u7b97\u4e2d\u65b7\uff1a' + _eMsg + '</span>'
          + (_eAt.length ? '<br><span style="color:#94a3b8;font-size:.85em;">' + _eAt.map(_eEsc).join('<br>') + '</span>' : '')
          + '<br><span style="color:#94a3b8;font-size:.85em;">\u6536\u76ca\u53ea\u7d50\u7b97\u5230\u4e2d\u65b7\u524d\u3002'
          + (_foreign
            ? '\u5075\u6e2c\u5230<b>\u700f\u89bd\u5668\u64f4\u5145\uff0f\u4f7f\u7528\u8005\u8173\u672c</b>\uff08\u6cb9\u7334\u4e4b\u985e\uff09\u6539\u5beb\u4e86\u904a\u6232\u51fd\u5f0f\uff0c\u662f\u5b83\u8b93\u7d50\u7b97\u4e2d\u65b7\u7684\uff0c\u4e0d\u662f\u904a\u6232\u672c\u8eab\u7684\u554f\u984c\u3002\u8acb\u5148\u505c\u7528\u90a3\u985e\u8173\u672c\u518d\u91cd\u65b0\u8f09\u5165\u3002'
            : '\u8acb\u628a\u9019\u6bb5\u8a0a\u606f\u56de\u5831\u7d66\u4f5c\u8005\u3002')
          + '</span>');
      } catch (e) {}
    }
    if (_abortCatchup) {   
      var _skipMin = Math.max(0, Math.round((totalTicks - done) * TICK_MS / 60000));
      try { if (typeof logSys === 'function') logSys('<span style="color:#fca5a5;font-weight:bold;">\u23ed \u5df2\u653e\u68c4\u5269\u9918\u7d04 ' + _skipMin + ' \u5206\u9418\u7684\u96e2\u7dda\u6536\u76ca\uff08\u4f60\u63d0\u524d\u7d50\u675f\u4e86\u7d50\u7b97\uff09\u3002</span>'); } catch (e) {}
    }

    
    
    try {
      if (timing && timing.closeTs && done > 0) recordHistory(buildHistRec());
    } catch (e) { console.warn('[AFK] \u5beb\u96e2\u7dda\u7d00\u9304\u5931\u6557:', e); }
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}

    } catch (eRun) {   
      console.error('[AFK] \u96e2\u7dda\u7d50\u7b97\u767c\u751f\u4f8b\u5916\uff0c\u5df2\u4e2d\u6b62:', eRun);
      try { if (typeof logSys === 'function') logSys('<span class="text-red-400">\u96e2\u7dda\u7d50\u7b97\u767c\u751f\u932f\u8aa4\u800c\u63d0\u524d\u4e2d\u6b62\uff0c\u5df2\u4fdd\u7559\u7d50\u7b97\u5230\u76ee\u524d\u70ba\u6b62\u7684\u6536\u76ca\u3002</span>'); } catch (e2) {}
    } finally {
      killTicker();                                        
      _saveSquelch = false;                                
      if (_giDefer) { window.gainItem = _giDefer; _giDefer = null; }   
      killTally = null; gainTally = null;                  
      window.__afkKillTally = null; window.__afkGainTally = null;
      try { if (_perfSeg && _perfSeg.done) _perfSeg.done(); } catch (e4) {}   
      if (prevFf0 !== undefined && state.ff !== prevFf0) { state.ff = prevFf0; state.inTick = prevInTick0; }   
      try { if (typeof startGameTimers === 'function') startGameTimers(); } catch (e3) {}   
      removeOverlay();
      catchingUp = false; _relSample = null;   
      stamp();
    }
  }

  
  
  
  function maybeCatchup(preMap, preTs, prePride, preObl) {
    if (!validSlot() || !state || !state.running) return;
    var last = preTs;
    var savedMap = preMap;   
    var isClimb = !!(prePride && prePride.climb && !prePride.ranked);   
    var isObl = !!(preObl && preObl.phase && typeof enterOblivionMap === 'function');   
    if (isObl && !savedMap) savedMap = (preObl.phase === 'island') ? 'oblivion_island' : 'oblivion_travel';   
    var now = Date.now();
    
    
    if (prePride && prePride.climb && prePride.ranked) {
      
      console.info('[AFK] \u4e0a\u6b21\u5728\u50b2\u6162\u4e4b\u5854\u6392\u540d\u6311\u6230\u4e2d\uff1a\u4f9d\u8a2d\u8a08\u4e0d\u81ea\u52d5\u7e8c(\u91cd\u8f09\uff1d\u56de\u57ce\u3001\u8a72\u6b21\u6392\u540d\u4f5c\u5ee2)\u3002');
      skipNote('\u4e0a\u6b21\u5728\u50b2\u6162\u4e4b\u5854\u300c\u6392\u540d\u6311\u6230\u300d\u4e2d\uff1a\u4f9d\u8a2d\u8a08\u91cd\u8f09\uff1d\u56de\u57ce\u3001\u8a72\u6b21\u6392\u540d\u4f5c\u5ee2\uff0c\u4e0d\u7d50\u7b97\u96e2\u7dda\u6536\u76ca\u3002');
      return;
    }
    if (savedMap === 'rift_battle') {
      
      
      
      
      
      console.info('[AFK] \u4e0a\u6b21\u5728\u6642\u7a7a\u88c2\u75d5(\u6642\u9593\u6392\u540d\u6311\u6230)\u4e2d\uff1a\u4f9d\u8a2d\u8a08\u4e0d\u81ea\u52d5\u7e8c\u3001\u4e0d\u7d50\u7b97\u96e2\u7dda\u6536\u76ca\u3002');
      skipNote('\u4e0a\u6b21\u5728\u300c\u6642\u7a7a\u88c2\u75d5\u300d\u4e2d\uff1a\u6642\u9593\u6392\u540d\u6311\u6230\u4f9d\u8a2d\u8a08\u4e0d\u7d50\u7b97\u96e2\u7dda\u6536\u76ca\uff08\u8a72\u6b21\u6311\u6230\u5df2\u4f5c\u5ee2\uff09\u3002');
      return;
    }
    if (savedMap === 'afk_dummy') {
      
      
      console.info('[AFK] \u4e0a\u6b21\u5728\u6728\u4eba\u5834(\u6e2c DPS)\u4e2d\uff1a\u4e0d\u7d50\u7b97\u96e2\u7dda\u6536\u76ca\u3002');
      skipNote('\u4e0a\u6b21\u5728\u6728\u4eba\u5834\uff08\u6e2c DPS\uff09\uff1a\u6728\u4eba\u7121\u734e\u52f5\uff0c\u96e2\u7dda\u671f\u9593\u7121\u6536\u76ca\u3002');
      return;
    }
    
    
    
    if (!last) {
      
      if (isClimb || isObl) runCatchup(0, false, savedMap, prePride, preObl);
      return;
    }
    var gap = now - last;
    
    
    if (!isClimb && !isObl) {
      
      
      
      var _asMerc = false;
      try { _asMerc = (typeof currentRoleIsMercenary === 'function') && currentRoleIsMercenary(); } catch (e) {}
      if (_asMerc) {
        console.info('[AFK] \u53d7\u50f1\u50ad\u5175\uff1a\u88ab\u9396\u5728\u5b89\u5168\u5340\u3001\u4e0d\u81ea\u884c\u639b\u6a5f\uff0c\u7565\u904e\u96e2\u7dda\u7d50\u7b97\u3002');
        skipNote('\u9019\u96bb\u89d2\u8272\u76ee\u524d\u53d7\u50f1\u70ba\u5176\u4ed6\u89d2\u8272\u7684\u50ad\u5175\uff0c\u7121\u6cd5\u81ea\u884c\u639b\u6a5f\uff0c\u60f3\u6062\u5fa9\u96e2\u7dda\u639b\u6a5f\u8acb\u5148\u89e3\u6563\u50ad\u5175\u8eab\u5206\u3002');
        return;
      }
      if (!savedMap || savedMap.indexOf('town_') === 0) {
        console.info('[AFK] \u95dc\u9589\u6642\u4f4d\u65bc\u6751\u838a/\u7121\u6709\u6548\u5730\u5716\uff0c\u7121\u96e2\u7dda\u6230\u9b25\u6536\u76ca\u3002');
        skipNote('\u4e0a\u6b21\u95dc\u9589\u6642\u4eba\u5728\u6751\u838a/\u5b89\u5168\u5340\uff08' + (savedMap ? mapName(savedMap) : '\u7121\u5730\u5716') + '\uff09\uff0c\u96e2\u7dda\u671f\u9593\u6c92\u6709\u6230\u9b25\u6536\u76ca\u3002\u8981\u96e2\u7dda\u639b\u6a5f\u8acb\u5148\u524d\u5f80\u72e9\u7375\u5730\u5716\u518d\u95dc\u9589\u904a\u6232\u3002');
        return;
      }
      if (typeof isSiegeArea === 'function' && isSiegeArea(savedMap)) {
        console.info('[AFK] \u95dc\u9589\u6642\u4f4d\u65bc\u653b\u57ce\u5340\uff0c\u7565\u904e\u96e2\u7dda\u7d50\u7b97\u3002');
        skipNote('\u4e0a\u6b21\u95dc\u9589\u6642\u4f4d\u65bc\u653b\u57ce\u5340\uff1a\u653b\u57ce\u6230\u4e0d\u7d50\u7b97\u96e2\u7dda\u6536\u76ca\u3002');
        return;
      }
      
      
      if (typeof DB !== 'undefined' && DB.maps && !DB.maps[savedMap]) {
        console.info('[AFK] \u4e0a\u6b21\u5730\u5716\u300c' + savedMap + '\u300d\u975e\u6a19\u6e96\u72e9\u7375\u5716(\u4e0d\u5728 DB.maps)\uff0c\u96e2\u7dda\u7565\u904e\u4ee5\u514d\u7a7a\u8f49\u3002');
        skipNote('\u4e0a\u6b21\u6240\u5728\u7684\u300c' + mapName(savedMap) + '\u300d\u5c6c\u7279\u6b8a\u6230\u5834\uff0c\u4e0d\u652f\u63f4\u96e2\u7dda\u7d50\u7b97\u3002');
        return;
      }
    }

    var ms = Math.min(gap, CAP_MS);
    var ticks = Math.floor(ms / TICK_MS);
    
    if (ticks <= 0 && !isClimb && !isObl) return;   
    runCatchup(Math.max(0, ticks), ticks > OVERLAY_MIN_TICK, savedMap, prePride, preObl, { closeTs: last, loginTs: now });   
  }

  
  
  window.offlineStamp = stamp;
  
  window.offlinePreLoad = function () {
    var map = readMap();
    
    
    
    
    if (!map) {
      try {
        var _u = (typeof _saveUnwrap === 'function' && typeof _lzGet === 'function') ? _saveUnwrap(_lzGet('lineage_idle_save_' + currentSlot)) : null;
        var _pj = (_u && _u.payload) ? JSON.parse(_u.payload) : null;
        map = (_pj && _pj.ms && _pj.ms.current) || '';
      } catch (e) {}
    }
    return { map: map, ts: readTs(), pride: readPride(), obl: readObl() };
  };
  
  window.offlineAfterLoad = function (pre) {
    if (!pre || player?.dead) return;
    try { maybeCatchup(pre.map, pre.ts, pre.pride, pre.obl); } catch (e) { console.warn('[AFK] offlineAfterLoad error:', e); }
  };

  
  
  window.__afkKillTally = null;
  window.__afkGainTally = null;

  
  

  
  setInterval(function () {
    if (validSlot() && state && state.running) stamp();
  }, HEARTBEAT_MS);
  window.addEventListener('beforeunload', stamp);
  window.addEventListener('pagehide', stamp);

  
  
  
  
  
  
  var HANDOVER_MS = 15 * 60 * 1000;   
  function handoverMap() {
    try {
      if (!state || !state.running || !player || player.dead) return '';
      if (state.prideClimb || state.oblivion || state.riftRun) return '';
      var m = (typeof mapState !== 'undefined' && mapState && mapState.current) || '';
      if (!m || m.indexOf('town_') === 0 || m === 'rift_battle' || m === 'afk_dummy') return '';
      if (m === 'afk_soul_room') return '';   
      if (typeof DB === 'undefined' || !DB.maps || !DB.maps[m]) return '';
      if (typeof isSiegeArea === 'function' && isSiegeArea(m)) return '';
      
      
      if (typeof currentRoleIsMercenary === 'function' && currentRoleIsMercenary()) return '';
      return m;
    } catch (e) { return ''; }
  }
  function tryHandover() {
    try {
      if (catchingUp || document.hidden || !validSlot()) return false;
      var debt = coreLagMs();
      if (debt < HANDOVER_MS) return false;
      var m = handoverMap(); if (!m) return false;
      var ticks = Math.floor(Math.min(debt, CAP_MS) / TICK_MS);
      if (typeof _ffCancelScheduledLoop === 'function') _ffCancelScheduledLoop();
      if (typeof _ffAcc !== 'undefined' && _ffAcc && typeof _ffFinishCatchup === 'function') _ffFinishCatchup();   
      _tickDebt = 0;
      var now = Date.now();
      console.info('[AFK] \u80cc\u666f\u6b20 ' + Math.round(debt / 60000) + ' \u5206\u9418 \u2192 \u6539\u7528\u96e2\u7dda\u7d50\u7b97\uff08\u5feb\u8f49\uff09');
      var closeTs = now - ticks * TICK_MS;
      runCatchup(ticks, true, m, null, null, { closeTs: closeTs, loginTs: now, source:'background' });
      return true;
    } catch (e) { console.warn('[AFK] handover', e); return false; }
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(tryHandover, 50); });
  setInterval(tryHandover, 1000);   

  
  window.__afk = {
    scaleMin: function (n) { if (Number(n) > 0) { SCALE_REAL_MIN = Number(n); SCALE_REAL_TICKS = Math.round(SCALE_REAL_MIN * 60 * 1000 / TICK_MS); } return SCALE_REAL_MIN; },   
    version: '2.0.0',   
    capHours: CAP_HOURS,
    handover: tryHandover,   
    stamp: stamp,
    readTs: readTs,
    mapName: mapName,   
    
    
    busy: function () { return catchingUp; },
    histKey: histKey,   
    fastWhyText: fastWhyText,   
    setCkptMs: function (ms) { CKPT_MS = Math.max(200, +ms || 5000); },   
    forceCatchup: function (mins, noFast) { _forceNoFast = !!noFast; runCatchup(Math.floor((mins || 60) * 60000 / TICK_MS), true, (typeof mapState !== 'undefined' && mapState && mapState.current) || ''); }   
  };

  
  
  
  (function installOfflineHooks() {
    if (typeof saveGame === 'function') {
      var _save = saveGame;
      window.saveGame = function () {
        if (_saveSquelch) return;   
        var r = _save.apply(this, arguments); try { stamp(r !== false); } catch (e) {} return r;   
      };
    }
    if (typeof changeMap === 'function') {
      var _cm = changeMap;
      window.changeMap = function () { var r = _cm.apply(this, arguments); try { stamp(); } catch (e) {} return r; };
    }
    
  
  
  function installFfPerfHooks() {
    
    
    if (typeof _saveUnwrap === 'function') {
      var _uw = _saveUnwrap, _uwKeys = [], _uwVals = Object.create(null), UW_MAX = 8;
      window._saveUnwrap = function (raw) {
        if (typeof raw !== 'string' || raw.length < 64) return _uw.apply(this, arguments);
        var hit = _uwVals[raw];
        if (!hit) {
          hit = _uw.call(this, raw);
          _uwVals[raw] = hit; _uwKeys.push(raw);
          while (_uwKeys.length > UW_MAX) delete _uwVals[_uwKeys.shift()];
        }
        return { payload: hit.payload, signed: hit.signed, ok: hit.ok };
      };
    }
    
    if (typeof _seedHash === 'function') {
      var _sh = _seedHash, _shKeys = [], _shVals = Object.create(null), SH_MAX = 64, _shLong = [];
      window._seedHash = function (str) {
        if (typeof str !== 'string' || str.length < 32) return _sh.apply(this, arguments);
        if (str.length > 4096) {   
          for (var li = 0; li < _shLong.length; li++) if (_shLong[li][0] === str) return _shLong[li][1];
          var lv = _sh.call(this, str); _shLong.push([str, lv]); if (_shLong.length > 4) _shLong.shift(); return lv;
        }
        if (!(str in _shVals)) {
          _shVals[str] = _sh.call(this, str); _shKeys.push(str);
          while (_shKeys.length > SH_MAX) delete _shVals[_shKeys.shift()];
        }
        return _shVals[str];
      };
    }
    
    if (typeof isSiegeArea === 'function') {
      var _isa = isSiegeArea, _isaVals = Object.create(null);
      window.isSiegeArea = function (v) {
        var k = String(v);
        if (!(k in _isaVals)) _isaVals[k] = _isa.call(this, v);
        return _isaVals[k];
      };
    }
    
    
    
    
    
    
    
    
    
    
    if (typeof pvpEnsureState === 'function') {
      var _pes = pvpEnsureState, _pesSig = null;
      window.pvpEnsureState = function () {
        if (!(typeof state !== 'undefined' && state && state.ff && !state.ffSmall)) { _pesSig = null; return _pes.apply(this, arguments); }
        var sig;
        try {
          var sc = player.socialNpcContacts, rv = player.pvpRevengeList,
              tp = player.trollPlayers, kw = player.pvpKillWhispers;
          sig = (sc ? sc.length : -1) + '|' + (sc && sc[0] ? (sc[0].lastChatAt || 0) : 0)
              + '|' + (rv ? rv.length : -1) + '|' + (tp ? tp.length : -1) + '|' + (kw ? kw.length : -1);
        } catch (e) { sig = null; }
        if (sig != null && sig === _pesSig) {
          try {   
            if (typeof pvpClampAlignment === 'function') player.alignmentValue = pvpClampAlignment(player.alignmentValue);
            if (player.pvpOn === undefined) player.pvpOn = false;
            if (typeof npcClanWarActive === 'function' && npcClanWarActive(player)) player.pvpOn = true;
          } catch (e) {}
          return;
        }
        var r = _pes.apply(this, arguments);
        _pesSig = sig;
        return r;
      };
    }
    
    
    
    
    
    
    
    if (typeof updateUI === 'function') {
      var _uui = updateUI;
      window.updateUI = function () { if (catchingUp) return; return _uui.apply(this, arguments); };
    }
    console.log('[AFK] \u26a1 \u88dc\u8dd1\u71b1\u9ede\u5feb\u53d6\u5df2\u639b\u4e0a(_saveUnwrap/_seedHash/isSiegeArea/pvpEnsureState/updateUI)');
  }

  
  
  
  
  
  
  
  
  
  
  if (typeof npcClanMaybeStartGroupBattle === 'function') {
    var _startGB = npcClanMaybeStartGroupBattle;
    window.npcClanMaybeStartGroupBattle = function () {
      if (catchingUp && !chaseOn()) {
        
        
        
        
        
        var _p = (typeof NPC_CLAN_GROUP_CHANCE !== 'undefined') ? NPC_CLAN_GROUP_CHANCE : 0.01;
        if (_gbPossible && Math.random() < _p) _gbBlocked++;
        return false;
      }
      return _startGB.apply(this, arguments);
    };
  }
  installFfPerfHooks();

  
    
    
    
    if (typeof autoSellJunk === 'function') {
      var AUTOSELL_CKPT_TICKS = 3000;
      var _asj = autoSellJunk, _asjLastTick = -1e9;
      window.autoSellJunk = function (manual) {
        if (catchingUp && !manual) {
          var t = (typeof state !== 'undefined' && state) ? (state.ticks || 0) : 0;
          if (t - _asjLastTick < AUTOSELL_CKPT_TICKS) return;   
          _asjLastTick = t;
        }
        return _asj.apply(this, arguments);
      };
      
      window.__afkAutoSellFlush = function () {
        _asjLastTick = -1e9;
        if (!player || player.autoSellOn === false) return;
        try { _asj.call(window); } catch (e) {}
      };
    }
    if (typeof loadGame === 'function') {
      var _load = loadGame;
      window.loadGame = function () {
        var pre = null; try { pre = window.offlinePreLoad(); } catch (e) {}   
        var r = _load.apply(this, arguments);
        try { window.offlineAfterLoad(pre); } catch (e) { try { console.warn('[AFK] offlineAfterLoad error:', e); } catch (_) {} }
        return r;
      };
    }
    if (typeof killMob === 'function') {
      var _km = killMob;
      window.killMob = function (idx) {
        var m0 = null; try { m0 = mapState.mobs[idx]; } catch (e) {}
        var live = !!(m0 && !m0._dead && m0.n);
        if (live && window.__afkKillTally) { try { window.__afkKillTally[m0.n] = (window.__afkKillTally[m0.n] || 0) + 1; } catch (e) {} }
        relDropCapWrap();
        var _pp0 = _relPend, _pend = _relPend = [];
        _killDepth++;
        try { var r = _km.apply(this, arguments); } finally { _killDepth--; _relPend = _pp0; }
        try { if (live && m0._dead && !_scaling) { drateKill(); relKillDone(_pend); } } catch (e) {}
        return r;
      };
    }
    if (typeof gainItem === 'function') {
      var _gi = gainItem;
      window.gainItem = function (id, cnt) {
        if (_killDepth > 0 && _gainDepth === 0 && !_scaling && id) { try { drateGain(id, cnt == null ? 1 : cnt); } catch (e) {} }   
        if (window.__afkGainTally && id) { try { window.__afkGainTally[id] = (window.__afkGainTally[id] || 0) + (cnt == null ? 1 : cnt); } catch (e) {} }
        _gainDepth++;
        try { return _gi.apply(this, arguments); } finally { _gainDepth--; }
      };
    }
    
    
    
    
    
    
    
    
    if (typeof settleBackgroundMs === 'function' && typeof queueCatchupMs === 'function') {
      var _sbg = settleBackgroundMs;
      window.settleBackgroundMs = function (ms, reason) {
        if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('offline')) return _sbg.apply(this, arguments);   
        return queueCatchupMs(ms) || true;   
      };
    }

    
    
    
    
    ['_playerMorphApply', '_allySpritesApply'].forEach(function (fn) {
      if (typeof window[fn] === 'function' && !window[fn].__afkFfGuard) {
        var _o = window[fn];
        window[fn] = function () { if (typeof state !== 'undefined' && state && state.ff && !state.ffSmall) return; return _o.apply(this, arguments); };
        window[fn].__afkFfGuard = true;
      }
    });
    ['playSfx', 'playMobHurt', 'playSpellCast', 'playMobKill'].forEach(function (fn) {
      if (typeof window[fn] === 'function' && !window[fn].__afkFfGuard) {
        var _o = window[fn];
        window[fn] = function () { if (typeof state !== 'undefined' && state && state.ff) return; return _o.apply(this, arguments); };
        window[fn].__afkFfGuard = true;
      }
    });
  })();

  console.log('[AFK] hooks OK \u2014 \u96e2\u7dda\u639b\u6a5f(\u5916\u639b)\u5df2\u555f\u7528(\u4e0a\u9650 ' + CAP_HOURS + ' \u5c0f\u6642\uff0c\u649e\u6b7b\u5373\u505c\uff0c\u5b58\u6d3b\u56de\u539f\u72e9\u7375\u5716\uff0c\u5206\u6bb5\u6aa2\u67e5\u9ede\u9632\u4e2d\u65b7)\u3002');
})();

}catch(e){try{console.error("[pack] afk-offline.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
