 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var IMG = function (n) { return 'assets/icons/items/' + n + '.png'; };
  var STAGE_C = { 1: 'text-slate-200', 2: 'text-sky-300', 3: 'text-rose-400', 4: 'text-amber-300' };
  var STAGE_N = { 1: '\u968e\u6bb5\u4e00', 2: '\u968e\u6bb5\u4e8c', 3: '\u968e\u6bb5\u4e09', 4: '\u50b3\u8aaa' };
  
  var RUNES = [
    ['hui', '\u7a57', 1, 'aid', '\u6750\u6599\u6389\u843d +15%\uff08\u5168\u8eab\u6700\u591a\u7b97 2 \u9846\uff09'],
    ['feng', '\u8c50', 1, 'aid', '\u91d1\u5e63 +25%\u3001\u7d93\u9a57 +10%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['xun', '\u5c0b', 1, 'aid', '\u907a\u7269\u6389\u843d\u5224\u5b9a +25%\uff08\u6700\u591a 2 \u9846\uff0c\u8ddf\u5e78\u904b\u66b4\u8d70\u5154\u8173\u76f8\u4e58\uff1b\u6642\u7a7a\u88c2\u75d5\u88e1\u4e0d\u7b97\uff09'],
    ['shi', '\u62fe', 1, 'aid', '\u5922\u57df\u5c08\u5c6c\u6750\u6599 +25%\uff1a\u5922\u57df\u5875\u3001\u56de\u5922\u9999\u5875\u3001\u95c7\u9f8d\u7684\u62b5\u6297\u8005\u788e\u7247\u3001\u4e4b\u9b42\uff08\u6700\u591a 2 \u9846\uff09'],
    ['quan', '\u6cc9', 1, 'potion', '\u85e5\u6c34\u56de\u5fa9\u91cf +25%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['shun', '\u77ac', 1, 'potion', '\u6bcf\u6b21\u559d\u85e5\u6c34 25% \u6a5f\u7387\u4e0d\u9032\u51b7\u537b\uff08\u6700\u591a 2 \u9846\uff09'],
    ['ni', '\u9006', 1, 'potion', '\u4e0d\u53d7\u300c\u6b7b\u4ea1\u85e5\u6c34\u300d\u5f71\u97ff\uff1a\u559d\u6cbb\u7652\u85e5\u6c34\u7167\u6a23\u88dc\u8840'],
    ['yin', '\u98f2', 1, 'potion', '\u4e00\u6b21\u559d\u4e09\u7f50\uff1a\u6263 3 \u74f6\u3001\u56de\u5fa9 ×3\uff0c\u51b7\u537b\u4e0d\u8b8a'],
    ['dun', '\u76fe', 2, 'guard', '\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u22126%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['zhao', '\u7f69', 2, 'guard', '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22126%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['jing', '\u6de8', 2, 'guard', '\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3 \u22128%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['hai', '\u9ab8', 2, 'guard', '\u53d7\u5230\u7684\u771f\u5be6\u50b7\u5bb3 \u221210%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['zong', '\u9b03', 2, 'pet', '\u5bf5\u7269\u57fa\u672c\u5c6c\u6027 +15%\uff08\u6700\u591a 2 \u9846\uff09'],
    ['ya', '\u7259', 2, 'pet', '\u5bf5\u7269\u591a\u5b78 1 \u500b\u6280\u80fd\uff08\u5176\u4ed6\u5bf5\u7269\u7684\u653b\u64ca\u9b54\u6cd5\uff0c\u6bcf\u96bb\u5bf5\u7269\u56fa\u5b9a\uff1b\u6700\u591a 2 \u9846\uff09'],
    ['qi', '\u5951', 2, 'pet', '\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u9762\u677f 30% \u2192 40%\uff08\u5169\u9846 50%\uff09'],
    ['meng', '\u5922', 3, 'set', '\u5922\u57df\u5e2d\u7433\u5957\u88dd\u7684\u767e\u5206\u6bd4\u6548\u679c +20%\uff08\u53ea\u653e\u5927\u591a\u51fa\u4f86\u7684\u90e8\u5206\uff09'],
    ['yan', '\u9b58', 3, 'set', '\u5922\u57df\u5e2d\u7433\u5957\u88dd\u7684\u80fd\u529b\u52a0\u6210\uff08\u529b\u91cf\u3001\u547d\u4e2d\u3001\u9b54\u9632\u9019\u985e\u56fa\u5b9a\u6578\u503c\uff09×1.5'],
    ['hun', '\u9b42', 3, 'set', '\u5e2d\u7433\u5957\u88dd\u9700\u8981\u7684\u4ef6\u6578 \u22121\uff0c\u53ef\u4ee5\u8ddf\u4e4b\u9b42\u758a\u52a0\uff08\u6700\u5c11 1 \u4ef6\uff09'],
    ['ming', '\u51a5', 3, 'set', '\u5922\u57df\u5957\u88dd\u7684\u5438\u8840 ×1.5\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%'],
    ['lei', '\u96f7', 3, 'attack', '\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\uff1a\u9b54\u6cd5\u547d\u4e2d\u5f8c 20% \u6a5f\u7387\u518d\u6253 50%\uff1b\u914d\u4e0a\u300c\u88c2\u300d\u6642\uff0c\u8ff4\u97ff\u7cbe\u901a\u7684\u9023\u767c\u3001\u9b54\u6cd5\u7cbe\u901a\u7684\u8ffd\u52a0\u65bd\u653e\u4e5f\u80fd\u7206\u64ca'],
    ['lie', '\u88c2', 3, 'attack', '\u7b26\u6587\u7684\u4e8c\u6b21\u50b7\u5bb3\uff08\u96f7\u3001\u6975\u610f\uff09\u53ef\u4ee5\u7206\u64ca\uff0c\u7167\u9b54\u6cd5\u7206\u64ca\u7387\u8207\u7206\u64ca\u50b7\u5bb3\u7b97\uff08\u6c92\u6709\u9019\u9846\u6642\u4e8c\u6b21\u50b7\u5bb3\u4e00\u5f8b\u4e0d\u7206\u64ca\uff09'],
    ['jian', '\u6ffa', 3, 'attack', '\u8fd1\u8ddd\u96e2\u6216\u9060\u8ddd\u96e2\u653b\u64ca\u7206\u64ca\u6642\uff0c\u628a\u9019\u4e00\u64ca 20% \u7684\u50b7\u5bb3\u6ffa\u7d66\u5834\u4e0a\u5176\u4ed6\u6bcf\u4e00\u500b\u6575\u4eba\uff0c\u4e3b\u76ee\u6a19\u5c11\u53d7\u540c\u6a23\u7684 20%\uff08\u65c1\u908a\u6c92\u6709\u5176\u4ed6\u6575\u4eba\u5c31\u4e0d\u6263\uff09\uff1b\u7206\u64ca\u7387\u9084\u6c92\u5230 80% \u4e5f\u6703\u767c\u52d5\uff08\u7206\u64ca\u7387 80% \u4ee5\u4e0a\u6642\uff0c\u672c\u4f86\u5c31\u6703\u6ffa\u5c04 50%\uff0c\u9019\u9846\u4e0d\u53e6\u5916\u52a0\uff09'],
    ['po', '\u7834', 3, 'attack', '\u7121\u8996\u76ee\u6a19 20% \u7684\u6e1b\u50b7\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +5%'],
    ['zhan', '\u65ac', 3, 'attack', '\u5c0d\u982d\u76ee\u50b7\u5bb3 +15%'],
    ['shi_k', '\u8a93', 3, 'class', '\u9a0e\u58eb\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['ye', '\u8449', 3, 'class', '\u5996\u7cbe\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['zhi', '\u8b58', 3, 'class', '\u6cd5\u5e2b\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['ying', '\u5f71', 3, 'class', '\u9ed1\u6697\u5996\u7cbe\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['guan', '\u51a0', 3, 'class', '\u738b\u65cf\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['lin', '\u9c57', 3, 'class', '\u9f8d\u9a0e\u58eb\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['huan', '\u5e7b', 3, 'class', '\u5e7b\u8853\u58eb\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    ['nu', '\u6012', 3, 'class', '\u6230\u58eb\uff1a\u5728\u4f50\u723e\u9813\u300c\u8077\u696d\u7b26\u6587\uff1a\u6307\u5b9a\u6280\u80fd\u300d\u7684\u300c\u50b7\u5bb3\u683c\u300d\u9078\u4e00\u500b\u6280\u80fd\uff08\u8981\u9472\u5728\u4e3b\u624b\u6b66\u5668\uff09\u2014\u2014\u589e\u76ca\u6280\u80fd\u5230\u671f\u5c31\u81ea\u52d5\u91cd\u653e\uff08\u5e38\u99d0\uff09\uff0c\u653b\u64ca\u6280\u80fd\u6bcf 8 \u79d2\u81ea\u52d5\u65bd\u653e\u4e00\u6b21\uff08\u7167\u5e38\u6263 MP\uff09\uff1b\u8077\u696d\u4e0d\u7b26\u6c92\u6709\u6548\u679c'],
    
    ['po_l', '\u6c72', 4, 'aid', '\u5438\u6536 MP\uff1a\u4e00\u822c\u653b\u64ca\u6216\u653b\u64ca\u9b54\u6cd5\u547d\u4e2d\u6642\uff0c\u56de\u5fa9 MP\uff1d\u9762\u677f\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3\uff0f\u9060\u8ddd\u96e2\u50b7\u5bb3\uff0f\u9b54\u6cd5\u50b7\u5bb3\uff08\u770b\u9019\u4e00\u64ca\u662f\u54ea\u4e00\u7a2e\uff09×100%\uff0c\u51b7\u537b 3 \u79d2\uff1b\u9472\u8457\u6642\u9020\u6210\u7684\u50b7\u5bb3 +5%\u3002\u5168\u8eab\u53ea\u80fd\u88dd\u4e00\u9846']
  ];
  var UNIQUE = { po_l: true };
  var CLASS_OF = { shi_k: 'knight', ye: 'elf', zhi: 'mage', ying: 'dark', guan: 'royal', lin: 'dragon', huan: 'illusion', nu: 'warrior' };
  var CAT_N = { aid: '\u88dc\u52a9', potion: '\u85e5\u6c34', guard: '\u6e1b\u50b7', pet: '\u5bf5\u7269', set: '\u5957\u88dd', attack: '\u653b\u64ca', 'class': '\u8077\u696d' };
  var SLOT_CATS = { weapon: ['attack', 'set', 'class'], armor: ['guard', 'potion', 'pet'], acc: ['aid'] };
  var IMG_CH = { po_l: '\u7834' };   
  var list = RUNES.map(function (r) { return { id: 'afk_rune_' + r[0], key: r[0], ch: r[1], stage: r[2], cat: r[3], d: r[4], cls: CLASS_OF[r[0]] || null, unique: !!UNIQUE[r[0]], nk: UNIQUE[r[0]] ? r[0] : r[1] }; });   
  var byId = {}; list.forEach(function (r) { byId[r.id] = r; });
  
  
  var WORDS = [
    ['bulwark', '\u58c1\u58d8', 'armor', '\u76fe\u7f69', '\u7269\u7406\u3001\u9b54\u6cd5\u50b7\u5bb3\u518d\u5404 \u22123%'],
    ['pure', '\u7121\u57a2', 'armor', '\u6de8\u9ab8', '\u5c6c\u6027\u3001\u771f\u5be6\u50b7\u5bb3\u518d\u5404 \u22125%'],
    ['sanct', '\u8056\u57df', 'armor', '\u7f69\u9006', '\u300c\u6e1b\u5c11\u6cbb\u7642\u300d\u7684\u6548\u679c\u6e1b\u534a'],
    ['uncurse', '\u89e3\u5492', 'armor', '\u9006\u6de8', '\u4e5f\u4e0d\u53d7\u300c\u6b7b\u4ea1\u6cbb\u7642\u300d\u5f71\u97ff'],
    ['nectar', '\u7518\u9732', 'armor', '\u6cc9\u98f2', '\u4e00\u6b21\u559d\u4e09\u7f50\u53ea\u6263 2 \u74f6'],
    ['spring', '\u6e67\u6cc9', 'armor', '\u77ac\u6cc9', '\u6bcf\u6b21\u559d\u85e5\u6c34 20% \u6a5f\u7387\u4e0d\u9032\u51b7\u537b'],
    ['beastking', '\u7378\u738b', 'armor', '\u9b03\u7259', '\u5bf5\u7269\u6280\u80fd\u89f8\u767c\u7387 +30%'],
    ['bond', '\u540c\u5fc3', 'armor', '\u5951\u9b03', '\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%'],
    ['shatter', '\u788e\u9663', 'weapon', '\u6ffa\u7834', '\u7206\u64ca\u7387\u672a\u6eff 80% \u6642\uff0c\u8fd1\u8ddd\u96e2\u6216\u9060\u8ddd\u96e2\u653b\u64ca\u7206\u64ca\u6703\u628a 35% \u7684\u50b7\u5bb3\u6ffa\u7d66\u5176\u4ed6\u6bcf\u4e00\u500b\u6575\u4eba\uff08\u53d6\u4ee3\u300c\u6ffa\u300d\u7684\u6bd4\u4f8b\uff09\uff0c\u4e3b\u76ee\u6a19\u5c11\u53d7\u540c\u6a23\u7684\u91cf'],
    ['thunder', '\u96f7\u88c2', 'weapon', '\u96f7\u88c2', '\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\u7684\u6a5f\u7387 20% \u2192 35%'],
    ['regicide', '\u5f12\u738b', 'weapon', '\u65ac\u7834', '\u5c0d\u982d\u76ee\u50b7\u5bb3\u518d +10%'],
    ['nightmare', '\u5922\u9b58', 'weapon', '\u5922\u9b58', '\u5922\u57df\u5957\u88dd\u767e\u5206\u6bd4\u6548\u679c\u518d +10%'],
    ['pact', '\u51a5\u5951', 'weapon', '\u9b42\u51a5', '\u5922\u57df\u5957\u88dd\u7684\u5438\u8840\u518d ×1.3'],
    ['dreamhunt', '\u7375\u5922', 'weapon', '\u5922\u65ac', '\u5c0d\u5922\u57df\u7684\u6575\u4eba\u50b7\u5bb3 +15%'],
    ['mastery', '\u5c08\u7cbe', 'weapon', '\u8077\u65ac', '\u5728\u4f50\u723e\u9813\u300c\u50b7\u5bb3\u683c\u300d\u9078\u7684\u6280\u80fd\uff0c\u50b7\u5bb3 +30%'],
    ['awaken', '\u89ba\u9192', 'weapon', '\u8077\u88c2', '\u5728\u4f50\u723e\u9813\u300c\u51b7\u537b\u683c\u300d\u9078\u7684\u6280\u80fd\uff0c\u51b7\u537b\u6642\u9593 \u221230%'],
    ['skyfall', '\u5929\u5d29', 'weapon', '\u6ffa\u7834\u88c2', '\u7206\u64ca\u7387 80% \u4ee5\u4e0a\u6642\uff0c\u7206\u64ca\u6ffa\u7d66\u5176\u4ed6\u6575\u4eba\u7684 50% \u50b7\u5bb3\u4e0d\u6703\u5f9e\u4e3b\u76ee\u6a19\u6263\u6389'],
    ['judgment', '\u96f7\u9706\u5be9\u5224', 'weapon', '\u96f7\u88c2\u65ac', '\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\u6539\u6210 100% \u50b7\u5bb3'],
    ['eternal', '\u6c38\u5922', 'weapon', '\u5922\u9b58\u9b42', '\u5922\u57df\u5957\u88dd\u6548\u679c\u518d +15%'],
    ['grace', '\u5e2d\u7433\u7684\u7737\u9867', 'weapon', '\u9b42\u51a5\u5922', '\u5922\u57df\u5957\u88dd\u5438\u8840 ×2\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u22125%'],
    ['dragonslay', '\u5c60\u9f8d', 'weapon', '\u65ac\u7834\u6ffa', '\u5c0d\u56db\u9f8d\uff08\u542b\u5404\u968e\u578b\u614b\uff09\u50b7\u5bb3 +25%'],
    ['zenith', '\u6975\u610f', 'weapon', '\u8077\u96f7\u88c2', '\u300c\u50b7\u5bb3\u683c\u300d\u9078\u7684\u6280\u80fd\u547d\u4e2d\u6642\uff0c35% \u6a5f\u7387\u8ffd\u52a0\u4e00\u6b21\u4e8c\u6b21\u50b7\u5bb3\uff08\u50b7\u5bb3\u7167\u300c\u96f7\u300d\u7684\u4e8c\u6b21\u50b7\u5bb3\u7b97\uff09'],
    ['kingsway', '\u738b\u9053', 'weapon', '\u8077\u65ac\u7834', '\u300c\u50b7\u5bb3\u683c\u300d\u9078\u7684\u6280\u80fd\u50b7\u5bb3 +50%\uff0c\u4e26\u7121\u8996\u76ee\u6a19 20% \u7684\u6e1b\u50b7'],
    ['styx', '\u51a5\u6cb3', 'weapon', '\u51a5\u65ac\u88c2', '\u64ca\u6bba\u6642\u56de\u5fa9 3% \u6700\u5927 HP'],
    
    
    ['harvest', '\u8c50\u9952', 'accline', '\u7a57\u8c50\u5c0b', '\u6750\u6599\u3001\u91d1\u5e63\u3001\u907a\u7269\u6389\u843d\u518d\u5404 +10%'],
    ['gleaner', '\u62fe\u5149', 'accline', '\u5c0b\u62fe\u8c50', '\u5922\u57df\u5c08\u5c6c\u6750\u6599\u518d +20%\u3001\u7d93\u9a57\u518d +10%'],
    ['lifespring', '\u751f\u751f\u4e0d\u606f', 'armorline', '\u6cc9\u77ac\u98f2', '\u85e5\u6c34\u56de\u5fa9\u91cf\u518d +25%'],
    ['phoenix', '\u4e0d\u6b7b\u85e5', 'armorline', '\u9006\u6cc9\u77ac', '\u559d\u6cbb\u7652\u85e5\u6c34\u6642\u53e6\u5916\u56de\u5fa9\u6700\u5927 HP 3%'],
    ['vajra', '\u91d1\u525b', 'armorline', '\u76fe\u7f69\u6de8', '\u7269\u7406\u3001\u9b54\u6cd5\u3001\u5c6c\u6027\u50b7\u5bb3\u518d\u5404 \u22124%'],
    ['adamant', '\u4e0d\u58de', 'armorline', '\u9ab8\u6de8\u76fe', '\u771f\u5be6\u50b7\u5bb3\u518d \u22128%'],
    ['menagerie', '\u842c\u7378', 'armorline', '\u9b03\u5951\u7259', '\u5bf5\u7269\u80fd\u529b\u518d +15%\u3001\u7e7c\u627f\u4e3b\u4eba\u9762\u677f\u518d +5%'],
    ['soulreturn', '\u9b42\u6b78', 'weapon', '\u9b42\u51a5\u9b58', '\u5922\u57df\u5957\u88dd\u5438\u8840\u518d ×1.3\u3001\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u22125%']
  ].map(function (w) { return { id: w[0], n: w[1], where: w[2], seq: w[3].split(''), d: w[4] }; });
  
  var wordsOf = function (r) { return WORDS.filter(function (w) { return w.seq.indexOf(r.ch) >= 0 || (r.cls && w.seq.indexOf('\u8077') >= 0); }).map(function (w) { return '\u300c' + w.n + '\u300d'; }); };
  var wordTxt = function (r) { var a = wordsOf(r); return a.length ? '\u53ef\u7d44\u6210\u7684\u7b26\u6587\u4e4b\u8a9e\uff1a' + a.join('\u3001') + '\u3002' : ''; };
  var ITEMS = {};
  list.forEach(function (r) {
    ITEMS[r.id] = { n: r.ch + '\u4e4b\u7b26\u6587' + (r.stage === 4 ? '\uff08\u50b3\u8aaa\uff09' : ''), c: STAGE_C[r.stage], img: IMG('\u7b26\u6587(' + (IMG_CH[r.key] || r.ch) + ')'),
      d: '\u3010\u7b26\u6587\u77f3\u30fb' + STAGE_N[r.stage] + '\u30fb' + CAT_N[r.cat] + '\u3011' + r.d + '\u3002\u5728\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\u90a3\u88e1\u9472\u9032' + (r.cat === 'aid' ? '\u98fe\u54c1\u6216\u8170\u5e36' : (SLOT_CATS.armor.indexOf(r.cat) >= 0 ? '\u9632\u5177' : '\u6b66\u5668')) + '\u7684\u661f\u8755·\u89e3\u5b54\u3002' + wordTxt(r) };
  });
  list.forEach(function (r) { if (r.stage === 4) ITEMS[r.id].d += '\u53d6\u5f97\uff1a\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\u7528\u89e3\u547d\u77f3 1\uff0b\u54c0\u77f3\u7d50\u6676 30 \u63db\u53d6\uff1b\u6216\u5728\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u6a21\u5f0f\uff09\u524d 9 \u5206\u9418\uff0c\u6bcf\u6b21\u64ca\u6bba 1% \u6389\u843d\uff08\u4e00\u8d9f\u6700\u591a\u4e00\u9846\uff09\u3002\u9472\u5d4c\u8cbb\u54c0\u77f3\u7d50\u6676 40\u3002'; });
  
  
  
  
  var NO_STAR = { hun: 1, po_l: 1 }, WIP_STAR = {};   
  var STAR_TXT = {
    hui: ['\u6750\u6599\u6389\u843d +20%', '\u6750\u6599\u6389\u843d +25%', '\u6750\u6599\u6389\u843d +30%'],
    feng: ['\u91d1\u5e63 +30%\u3001\u7d93\u9a57 +15%', '\u91d1\u5e63 +35%\u3001\u7d93\u9a57 +20%', '\u91d1\u5e63 +40%\u3001\u7d93\u9a57 +25%'],
    xun: ['\u907a\u7269\u6389\u843d\u5224\u5b9a +30%', '\u907a\u7269\u6389\u843d\u5224\u5b9a +35%', '\u907a\u7269\u6389\u843d\u5224\u5b9a +40%'],
    shi: ['\u5922\u57df\u5c08\u5c6c\u6750\u6599 +30%', '\u5922\u57df\u5c08\u5c6c\u6750\u6599 +35%', '\u5922\u57df\u5c08\u5c6c\u6750\u6599 +40%'],
    quan: ['\u85e5\u6c34\u56de\u5fa9\u91cf +30%', '\u85e5\u6c34\u56de\u5fa9\u91cf +35%', '\u85e5\u6c34\u56de\u5fa9\u91cf +40%'],
    shun: ['\u6bcf\u6b21\u559d\u85e5\u6c34 30% \u4e0d\u9032\u51b7\u537b', '\u6bcf\u6b21\u559d\u85e5\u6c34 35% \u4e0d\u9032\u51b7\u537b', '\u6bcf\u6b21\u559d\u85e5\u6c34 40% \u4e0d\u9032\u51b7\u537b'],
    ni: ['\u53e6\u5916\u300c\u6e1b\u5c11\u6cbb\u7642\u300d\u7684\u6548\u679c \u22125%', '\u300c\u6e1b\u5c11\u6cbb\u7642\u300d\u7684\u6548\u679c \u221210%', '\u300c\u6e1b\u5c11\u6cbb\u7642\u300d\u7684\u6548\u679c \u221215%'],
    yin: ['5% \u6a5f\u7387\u4e00\u6b21\u559d\u56db\u7f50', '10% \u6a5f\u7387\u4e00\u6b21\u559d\u56db\u7f50', '15% \u6a5f\u7387\u4e00\u6b21\u559d\u4e94\u7f50\uff0c\u53e6\u6709 1% \u6a5f\u7387\u4e00\u6b21\u559d\u5341\u7f50'],
    dun: ['\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u22129%', '\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u221212%', '\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u221215%'], zhao: ['\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u22129%', '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u221212%', '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u221215%'],
    jing: ['\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3 \u221211%', '\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3 \u221214%', '\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3 \u221217%'], hai: ['\u53d7\u5230\u7684\u771f\u5be6\u50b7\u5bb3 \u221213%', '\u53d7\u5230\u7684\u771f\u5be6\u50b7\u5bb3 \u221216%', '\u53d7\u5230\u7684\u771f\u5be6\u50b7\u5bb3 \u221219%'],
    zong: ['\u5bf5\u7269\u57fa\u672c\u5c6c\u6027 +18%', '\u5bf5\u7269\u57fa\u672c\u5c6c\u6027 +21%', '\u5bf5\u7269\u57fa\u672c\u5c6c\u6027 +24%'], qi: ['\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u9762\u677f\u518d +3%', '\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u9762\u677f\u518d +6%', '\u5bf5\u7269\u7e7c\u627f\u4e3b\u4eba\u9762\u677f\u518d +9%'],
    meng: ['\u5922\u57df\u5957\u88dd\u767e\u5206\u6bd4\u6548\u679c +25%', '\u5922\u57df\u5957\u88dd\u767e\u5206\u6bd4\u6548\u679c +30%', '\u5922\u57df\u5957\u88dd\u767e\u5206\u6bd4\u6548\u679c +40%'], yan: ['\u5922\u57df\u5957\u88dd\u7684\u56fa\u5b9a\u6578\u503c ×1.6', '\u5922\u57df\u5957\u88dd\u7684\u56fa\u5b9a\u6578\u503c ×1.7', '\u5922\u57df\u5957\u88dd\u7684\u56fa\u5b9a\u6578\u503c ×1.8'],
    ming: ['\u5922\u57df\u5957\u88dd\u5438\u8840 ×1.6\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22126%', '\u5922\u57df\u5957\u88dd\u5438\u8840 ×1.7\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22127%', '\u5922\u57df\u5957\u88dd\u5438\u8840 ×2.0\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22128%'],
    lei: ['\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\u6a5f\u7387 25%', '\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\u6a5f\u7387 30%', '\u9b54\u6cd5\u4e8c\u6b21\u50b7\u5bb3\u6a5f\u7387 30%\uff0c\u4e8c\u6b21\u50b7\u5bb3\u6539\u6210 60%'],
    jian: ['\u6ffa\u5c04 25%', '\u6ffa\u5c04 30%', '\u6ffa\u5c04 35%\uff0c\u4e3b\u76ee\u6a19\u53ea\u6263\u4e00\u534a'],
    po: ['\u7121\u8996\u76ee\u6a19 25% \u7684\u6e1b\u50b7\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +5%', '\u7121\u8996\u76ee\u6a19 30% \u7684\u6e1b\u50b7\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +5%', '\u7121\u8996\u76ee\u6a19 35% \u7684\u6e1b\u50b7\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +5%\uff0c\u53e6\u5916\u518d +5%'],
    zhan: ['\u5c0d\u982d\u76ee\u50b7\u5bb3 +18%', '\u5c0d\u982d\u76ee\u50b7\u5bb3 +21%', '\u5c0d\u982d\u76ee\u50b7\u5bb3 +25%\uff0c\u982d\u76ee HP 50% \u4ee5\u4e0b\u518d +5%'],
    lie: ['\u4e8c\u6b21\u50b7\u5bb3\u7684\u7206\u64ca\u50b7\u5bb3 +10%', '\u4e8c\u6b21\u50b7\u5bb3\u7684\u7206\u64ca\u50b7\u5bb3 +20%', '\u4e8c\u6b21\u50b7\u5bb3\u7684\u7206\u64ca\u50b7\u5bb3 +30%\uff0c\u4e8c\u6b21\u50b7\u5bb3\u7684\u7206\u64ca\u7387 +10%'],
    ya: ['\u5bf5\u7269\u6280\u80fd\u89f8\u767c\u7387 +3%', '\u5bf5\u7269\u6280\u80fd\u89f8\u767c\u7387 +6%', '\u5bf5\u7269\u6280\u80fd\u89f8\u767c\u7387 +9%'],
    shi_k: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    ye: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    zhi: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    ying: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    guan: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    lin: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    huan: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175'],
    nu: ['\u653b\u64ca\u578b\u6bcf 7 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221230%', '\u653b\u64ca\u578b\u6bcf 6 \u79d2\u65bd\u653e\uff1b\u589e\u76ca\u578b\u91cd\u653e\u7684 MP \u221260%', '\u653b\u64ca\u578b\u6bcf 5 \u79d2\u65bd\u653e\u3001\u6307\u5b9a\u6280\u80fd\u50b7\u5bb3 +20%\uff1b\u589e\u76ca\u578b\u91cd\u653e\u4e0d\u8017 MP\uff0c\u800c\u4e14\u4e5f\u5957\u7528\u5230\u5168\u90e8\u50ad\u5175']
  };
  
  
  
  
  var STAR_COST = { 1: { afk_rune_dim: 2 }, 2: { afk_rune_dim2: 5 }, 3: { afk_rune_dim3: 8 } };   
  var STAR_COST_N = { 1: { afk_lament_gem: 50 }, 2: { afk_fate_unlock: 10 }, 3: {} };            
  var starOk = function (r) { return !!(r && !r.star && !r.unique && !NO_STAR[r.key] && !WIP_STAR[r.key] && STAR_TXT[r.key]); };
  var starId = function (baseId, n, normal) { return n > 0 ? baseId + (normal ? '_n' : '_s') + n : baseId; };
  var STARS = ['', '\u26051', '\u26052', '\u26053'];
  var COST_TXT_D = '\u6b21\u5143\u5347\u661f\uff1a\u26051 \u6b21\u5143\u7b26\u6587\u77f3\u26051 ×2\u3001\u26052 \u6b21\u5143\u7b26\u6587\u77f3\u26052 ×5\u3001\u26053 \u6b21\u5143\u7b26\u6587\u77f3\u26053 ×8\uff08\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff09\u3002', COST_TXT_N = '\u4e00\u822c\u5347\u661f\uff1a\u26051 \u54c0\u77f3\u7d50\u6676 50\u3001\u26052 \u89e3\u547d\u77f3 10\u3001\u26053 \u5169\u9846\u540c\u540d \u26052 \u5408\u6210\uff08\u71c3\u67f3\u6751\u7684\u7b26\u6587\u5e2b\u4f50\u723e\u9813\uff09\u3002';
  list.forEach(function (r) {
    if (!starOk(r)) return;
    for (var n = 1; n <= 3; n++) {
      var id = starId(r.id, n), idn = starId(r.id, n, true);
      byId[id] = Object.assign({}, r, { id: id, star: n, base: r.id, dim: true });
      byId[idn] = Object.assign({}, r, { id: idn, star: n, base: r.id });
      ITEMS[id] = { n: '\u6b21\u5143 ' + r.ch + '\u4e4b\u7b26\u6587 ' + STARS[n], c: STAGE_C[r.stage], img: IMG('\u7b26\u6587(' + r.ch + ')'),
        d: '\u3010\u6b21\u5143\u7b26\u6587\u77f3\u30fb' + STAGE_N[r.stage] + '\u30fb' + CAT_N[r.cat] + '\u30fb' + STARS[n] + '\u3011' + STAR_TXT[r.key][n - 1] + '\u3002\u539f\u672c\u6548\u679c\uff1a' + r.d + '\u3002' + wordTxt(r) + '\u7b26\u6587\u4e4b\u8a9e\u8ddf\u8457\u661f\u6578\u52a0\u6210\uff08\u6bcf\u661f +10%\uff09\u3002' + COST_TXT_D };
      ITEMS[idn] = { n: r.ch + '\u4e4b\u7b26\u6587 ' + STARS[n], c: STAGE_C[r.stage], img: IMG('\u7b26\u6587(' + r.ch + ')'),
        d: '\u3010\u7b26\u6587\u77f3\u30fb' + STAGE_N[r.stage] + '\u30fb' + CAT_N[r.cat] + '\u30fb' + STARS[n] + '\u3011' + STAR_TXT[r.key][n - 1] + '\u3002\u539f\u672c\u6548\u679c\uff1a' + r.d + '\u3002' + wordTxt(r) + '\u7b26\u6587\u4e4b\u8a9e\u4e0d\u8ddf\u661f\u6578\uff08\u958b\u4e86\u7b26\u6587\u6b21\u5143\u6a21\u5f0f\u624d\u8ddf\uff09\u3002' + COST_TXT_N };
    }
  });
  var BOX = { 1: 'afk_runebox_1', 2: 'afk_runebox_2', 3: 'afk_runebox_3' };
  var SRC = { 1: '\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u6a21\u5f0f\uff09', 2: '\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u6a21\u5f0f\uff09', 3: '\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09' };
  [1, 2, 3].forEach(function (s) {
    ITEMS[BOX[s]] = { n: '\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08' + STAGE_N[s] + '\uff09', c: STAGE_C[s], img: IMG('\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3(\u968e\u6bb5' + s + ')'), eff: 'afk_runebox', stage: s,
      d: '\u9eef\u6de1\u7121\u5149\u7684\u7b26\u6587\u77f3\uff0c\u63e1\u5728\u624b\u88e1\u624d\u5fae\u5fae\u767c\u71b1\u3002\u4f7f\u7528\u5f8c' + ({ 1: '\uff08\u6d88\u8017\u9b54\u6cd5\u7d50\u6676\u9ad4 100 \u500b\uff09', 2: '\uff08\u6d88\u8017\u9b54\u6cd5\u7d50\u6676\u9ad4 150 \u500b\uff09', 3: '' })[s] + '\u96a8\u6a5f\u8b8a\u6210\u4e00\u9846' + STAGE_N[s] + '\u7684\u7b26\u6587\uff08' + list.filter(function (r) { return r.stage === s; }).map(function (r) { return r.ch; }).join('\u3001') + '\uff09\u3002' + SRC[s] + '\u7684\u7d50\u7b97\u734e\u52f5\u3002' };
  });
  var LAMENT = {
    afk_lament_dust: ['\u54c0\u77f3\u5875\u57c3', 'text-slate-300', '\u5e2d\u7433\u7684\u5606\u606f\u843d\u9032\u6642\u7a7a\u88c2\u7e2b\u5f8c\u51dd\u6210\u7684\u7d30\u7802\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u3001\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a 1%\u300160 \u7b49\u4ee5\u4e0b\u982d\u76ee 10%\u300160 \u7b49\u4ee5\u4e0a\u982d\u76ee 25%\u3001\u7b2c 35 \u5206\u9418\u8d77\u982d\u76ee\u5fc5\u6389\u3002'],
    afk_lament_shard: ['\u54c0\u77f3\u788e\u7247', 'text-violet-300', '\u760b\u72c2\u4e2d\u7684\u5e2d\u7433\u54ac\u788e\u7684\u60b2\u50b7\uff0c\u908a\u7de3\u9084\u5e36\u8457\u5c16\u92b3\u7684\u6012\u610f\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a 1%\u300160 \u7b49\u4ee5\u4e0b\u982d\u76ee 10%\u300160 \u7b49\u4ee5\u4e0a\u982d\u76ee 25%\u3001\u7b2c 35 \u5206\u9418\u8d77\u982d\u76ee\u5fc5\u6389\u3002'],
    afk_lament_stone: ['\u54c0\u77f3', 'text-teal-300', '\u5728\u5922\u57df\u6df1\u8655\u5b8c\u6574\u6210\u5f62\u7684\u60b2\u50b7\uff0c\u63e1\u4e45\u4e86\u6703\u807d\u898b\u9060\u65b9\u7684\u6f6e\u8072\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\uff1a\u4e00\u822c\u602a 1%\u300160 \u7b49\u4ee5\u4e0b\u982d\u76ee 10%\u300160 \u7b49\u4ee5\u4e0a\u982d\u76ee 25%\u3001\u7b2c 35 \u5206\u9418\u8d77\u982d\u76ee\u5fc5\u6389\u3002500 \u500b\u53ef\u4ee5\u8acb\u4f50\u723e\u9813\u628a\u4e00\u9846\u7b26\u6587\u5b8c\u6574\u62c6\u4e0b\u4f86\u3002'],
    afk_lament_crystal: ['\u54c0\u77f3\u6c34\u6676', 'text-sky-200', '\u4e00\u767e\u4e94\u5341\u7c92\u5875\u57c3\u58d3\u6210\u7684\u900f\u660e\u7d50\u6676\uff0c\u80fd\u8b93\u7b2c\u4e00\u968e\u6bb5\u7684\u7b26\u6587\u5b89\u7a69\u5d4c\u9032\u5b54\u88e1\u3002\u4f50\u723e\u9813\uff1a\u54c0\u77f3\u5875\u57c3 150 \u500b\u63db 1 \u500b\u3002\u9472\u5165\u968e\u6bb5\u4e00\u7b26\u6587\u6bcf\u6b21 5 \u500b\u3002'],
    afk_lament_essence: ['\u54c0\u77f3\u7cbe\u83ef', 'text-violet-300', '\u5f9e\u788e\u7247\u88e1\u6dec\u51fa\u7684\u7cbe\u83ef\uff0c\u7b2c\u4e8c\u968e\u6bb5\u7684\u7b26\u6587\u8981\u9760\u5b83\u624d\u80af\u505c\u7559\u3002\u4f50\u723e\u9813\uff1a\u54c0\u77f3\u788e\u7247 150 \u500b\u63db 1 \u500b\u3002\u9472\u5165\u968e\u6bb5\u4e8c\u7b26\u6587\u6bcf\u6b21 10 \u500b\u3002'],
    afk_lament_gem: ['\u54c0\u77f3\u7d50\u6676', 'text-rose-300', '\u60b2\u50b7\u51dd\u5230\u6975\u81f4\u7684\u7d50\u6676\uff0c\u9023\u7b2c\u4e09\u968e\u6bb5\u7684\u7b26\u6587\u4e5f\u9396\u5f97\u4f4f\u3002\u4f50\u723e\u9813\uff1a\u54c0\u77f3 150 \u500b\u63db 1 \u500b\u3002\u9472\u5165\u968e\u6bb5\u4e09\u7b26\u6587\u6bcf\u6b21 20 \u500b\uff1b\u6212\u6307\u3001\u9805\u934a\u3001\u8033\u74b0\u958b\u5b54 5 \u500b\u3002'],
    afk_miasma_stone: ['\u7634\u6c23\u9b54\u77f3', 'text-lime-300', '\u88c2\u75d5\u5d29\u584c\u6642\u5674\u51fa\u7684\u7634\u6c23\uff0c\u88ab\u6642\u9593\u58d3\u6210\u4e86\u77f3\u982d\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u5e2d\u7433\u3001\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\u7684\u734e\u52f5\u3002\u89e3\u547d\u77f3\u7684\u6750\u6599\u3002'],
    afk_bone_stone: ['\u9ab8\u9aa8\u9b54\u77f3', 'text-stone-200', '\u88ab\u6642\u7a7a\u78be\u788e\u7684\u9ab8\u9aa8\uff0c\u5728\u760b\u72c2\u7684\u88c2\u75d5\u88e1\u91cd\u65b0\u51dd\u7d50\u800c\u6210\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u760b\u72c2\u5e2d\u7433\u3001\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\u7684\u734e\u52f5\u3002\u89e3\u547d\u77f3\u7684\u6750\u6599\u3002'],
    afk_void_stone: ['\u7834\u7a7a\u77f3', 'text-cyan-300', '\u53ea\u6709\u6490\u904e\u5922\u57df\u5d29\u584c\u7684\u4eba\uff0c\u624d\u64bf\u5f97\u5230\u9019\u584a\u80fd\u5283\u958b\u7a7a\u9593\u7684\u77f3\u982d\u3002\u6642\u7a7a\u88c2\u75d5\uff08\u5922\u57df\u93e1\u5e2d\u7433\u6a21\u5f0f\uff09\u6490\u6eff 60 \u5206\u9418\u5b8c\u5168\u901a\u95dc\u7684\u734e\u52f5\u3002\u89e3\u547d\u77f3\u7684\u6750\u6599\u3002'],
    afk_fate_unlock: ['\u89e3\u547d\u77f3', 'text-yellow-300', '\u4e09\u7a2e\u9b54\u77f3\u7194\u6210\u7684\u9470\u5319\uff0c\u80fd\u89e3\u958b\u88ab\u547d\u904b\u9396\u4f4f\u7684\u6700\u5f8c\u4e00\u500b\u5b54\u3002\u4f50\u723e\u9813\uff1a\u7634\u6c23\u9b54\u77f3 1,000\u3001\u9ab8\u9aa8\u9b54\u77f3 500\u3001\u7834\u7a7a\u77f3 100 \u63db 1 \u500b\u3002\u7528\u4f86\u6253\u958b\u7634\u9ab8·\u7834\u7b49\u7d1a\u7684\u7b26\u6587\u5b54\uff08\u6b66\u5668\u7b2c\u4e09\u5b54\u3001\u8170\u5e36\u4e09\u5b54\uff09\u3002']
  };
  var LIMG = { afk_lament_dust: '\u54c0\u77f3\u5875\u57c3', afk_lament_shard: '\u54c0\u77f3\u788e\u7247', afk_lament_stone: '\u54c0\u77f3', afk_lament_crystal: '\u54c0\u77f3\u6c34\u6676', afk_lament_essence: '\u54c0\u77f3\u7cbe\u83ef', afk_lament_gem: '\u54c0\u77f3\u7d50\u6676', afk_miasma_stone: '\u7634\u6c23\u9b54\u77f3', afk_bone_stone: '\u9ab8\u9aa8\u9b54\u77f3', afk_void_stone: '\u7834\u7a7a\u77f3', afk_fate_unlock: '\u89e3\u547d\u77f3' };
  Object.keys(LAMENT).forEach(function (id) { var x = LAMENT[id]; ITEMS[id] = { n: x[0], c: x[1], img: IMG(LIMG[id]), d: x[2] }; });
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', p: 0, c: x.c, img: x.img, noUse: !x.eff, gachaWeight: 0, d: x.d };
    if (x.eff) { DB.items[id].eff = x.eff; DB.items[id].runeStage = x.stage; }
    if (/_n\d$/.test(id)) return;   
    try { if (typeof miscCatKey === 'function' && typeof MISC_CAT_ITEMS !== 'undefined') { var k = miscCatKey(id, DB.items[id]); if (k && MISC_CAT_ITEMS[k] && !MISC_ITEM_CAT[id]) { MISC_CAT_ITEMS[k].push(id); MISC_ITEM_CAT[id] = k; if (typeof OBTAINABLE_MISC !== 'undefined') OBTAINABLE_MISC[id] = true; } } } catch (e) {}
  });
  
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  
  var OPEN_COST = { 1: 100, 2: 150, 3: 0 };
  var crystalId = function () { var X = W.AFK_TTMI_ITEMS, id = X && X.resolve ? X.resolve(7102) : null; if (id && DB.items[id]) return id; return Object.keys(DB.items).find(function (k) { return DB.items[k] && DB.items[k].n === '\u9b54\u6cd5\u7d50\u6676\u9ad4'; }) || null; };
  var haveOf = function (p, id) { return (p.inv || []).filter(function (x) { return x && x.id === id && !x.lock; }).reduce(function (n, x) { return n + (Number(x.cnt) || 1); }, 0); };
  var takeOf = function (p, id, n) { (p.inv || []).filter(function (x) { return x && x.id === id && !x.lock; }).forEach(function (x) { if (n <= 0) return; var c = Number(x.cnt) || 1, k = Math.min(c, n); n -= k; if (c - k > 0) x.cnt = c - k; else p.inv.splice(p.inv.indexOf(x), 1); }); };
  
  var whHave = function (id) { try { return typeof whCountId === 'function' ? whCountId(id) : 0; } catch (e) { return 0; } };
  var allHave = function (p, id) { return haveOf(p, id) + whHave(id); };
  var takeAll = function (p, id, n) {   
    var a = Math.min(n, haveOf(p, id)); if (a > 0) takeOf(p, id, a); n -= a;
    if (n > 0) { try { if (typeof whConsumeId === 'function') n -= whConsumeId(id, n); } catch (e) {} }
    return n <= 0;
  };
  var refinePlan = function (p, cid, short) {
    var X = W.AFK_TTMI_ITEMS, rs = (X && X.recipes) || [], rows = [];
    rs.forEach(function (r) {
      if (r.result !== cid || r.ttmiRecipeKind !== 'refine') return;
      var mat = r.req.filter(function (q) { return q.id !== 'gold'; })[0], g = r.req.filter(function (q) { return q.id === 'gold'; })[0];
      if (!mat || !DB.items[mat.id]) return;
      var have = allHave(p, mat.id), y = Math.max(1, r.yield || 1), times = Math.floor(have / mat.cnt);
      if (times > 0) rows.push({ mat: mat.id, per: mat.cnt, gold: g ? g.cnt : 0, y: y, times: times });
    });
    rows.sort(function (a, b) { return (a.gold / a.y) - (b.gold / b.y) || b.times - a.times; });   
    var plan = [], gold = Number(p.gold) || 0, got = 0, cost = 0;
    rows.forEach(function (r) {
      if (got >= short) return;
      var k = Math.min(r.times, Math.ceil((short - got) / r.y));
      if (r.gold > 0) k = Math.min(k, Math.floor((gold - cost) / r.gold));
      if (k <= 0) return;
      plan.push({ mat: r.mat, n: k * r.per, times: k, gold: k * r.gold, y: k * r.y }); got += k * r.y; cost += k * r.gold;
    });
    return { plan: plan, got: got, gold: cost };
  };
  var openBox = function (it) {
    var p = P(), d = DB.items[it.id], s = d.runeStage;
    var cost = OPEN_COST[s] || 0, cid = cost ? crystalId() : null;
    if (cost && cid) {
      var have = allHave(p, cid), made = null;
      if (have < cost) {
        var pl = refinePlan(p, cid, cost - have);
        if (have + pl.got < cost) {
          try { logSys('<span class="text-red-400">\u89e3\u958b' + d.n + '\u9700\u8981\u9b54\u6cd5\u7d50\u6676\u9ad4 ' + cost + ' \u500b\uff08\u80cc\u5305\uff0b\u5009\u5eab\u672a\u4e0a\u9396\u7684\u6709 ' + have + ' \u500b'
            + (pl.got ? '\uff0c\u7528\u80cc\u5305\uff0b\u5009\u5eab\u7684\u6750\u6599\u6700\u591a\u9084\u80fd\u63d0\u7149 ' + pl.got + ' \u500b' : '\uff0c\u80cc\u5305\uff0b\u5009\u5eab\u4e5f\u6c92\u6709\u80fd\u63d0\u7149\u7684\u6750\u6599') + '\uff09\u3002</span>'); } catch (e) {}
          return null;
        }
        pl.plan.forEach(function (x) { takeAll(p, x.mat, x.n); });
        p.gold = (Number(p.gold) || 0) - pl.gold;
        gainItem(cid, pl.got, true, true);
        made = pl;
      }
      takeAll(p, cid, cost);
      if (made) { try { logSys('<span class="text-cyan-300">\u9b54\u6cd5\u7d50\u6676\u9ad4\u4e0d\u5920\uff0c\u5148\u81ea\u52d5\u63d0\u7149\u4e86 ' + made.got + ' \u500b\uff1a' + made.plan.map(function (x) { return (DB.items[x.mat] || {}).n + ' ×' + x.n.toLocaleString(); }).join('\u3001') + (made.gold ? '\uff0c\u91d1\u5e63 ' + made.gold.toLocaleString() : '') + '\uff08\u80cc\u5305\u512a\u5148\uff0c\u518d\u7528\u5009\u5eab\uff09\u3002</span>'); } catch (e) {} }
    }
    var pool = list.filter(function (r) { return r.stage === s; });
    var r = pool[Math.floor(Math.random() * pool.length)];
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    gainItem(r.id, 1, true, true);
    try { logSys('<span class="' + STAGE_C[s] + ' font-bold">\u7b26\u6587\u77f3\u91cd\u65b0\u4eae\u4e86\u8d77\u4f86\uff1a' + DB.items[r.id].n + '\u3002</span>'); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(); saveGame(); } catch (e) {}
    return r.id;
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_runebox') { if (it.lock) return; openBox(it); try { if (typeof closeModal === 'function') { var left = p.inv.find(function (x) { return x.uid === uid; }); if (left && typeof openModal === 'function') openModal(left, false); else closeModal(); } } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
  }
  W.__afkRuneData = { wordsOf: wordsOf, list: list, byId: byId, WORDS: WORDS, CAT_N: CAT_N, SLOT_CATS: SLOT_CATS, STAGE_N: STAGE_N, STAGE_C: STAGE_C, BOX: BOX, CLASS_OF: CLASS_OF,
    DUST: { sherine: 'afk_lament_dust', mad: 'afk_lament_shard', dream: 'afk_lament_stone' },
    CUR: { 1: 'afk_lament_crystal', 2: 'afk_lament_essence', 3: 'afk_lament_gem', 4: 'afk_lament_gem' },
    EXCHANGE: { afk_lament_dust: 'afk_lament_crystal', afk_lament_shard: 'afk_lament_essence', afk_lament_stone: 'afk_lament_gem' }, EX_RATE: 150,
    FATE: { id: 'afk_fate_unlock', need: { afk_miasma_stone: 1000, afk_bone_stone: 500, afk_void_stone: 100 } },
    CLEAR: { sherine: ['afk_miasma_stone', 100], mad: ['afk_bone_stone', 50], dream: ['afk_void_stone', 10] },
    INLAY: { 1: 5, 2: 10, 3: 20, 4: 40 },
    
    LEGEND: { 'afk_rune_po_l': { afk_fate_unlock: 1, afk_lament_gem: 30 } },
    
    
    COMBINE: { n: 3, cost: ['afk_lament_gem', 10], from: [1, 2] },
    STAR_TXT: STAR_TXT, STAR_COST: STAR_COST, STAR_COST_N: STAR_COST_N, NO_STAR: NO_STAR, WIP_STAR: WIP_STAR, starOk: starOk, starId: starId, STARS: STARS,
    BAL: { po_l: 5, '\u7834': 5   }, OPEN_COST: OPEN_COST, REMOVE: ['afk_lament_stone', 500], openBox: openBox, refinePlan: refinePlan };
})();

}catch(e){try{console.error("[pack] afk-runedata.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  var enabled = function () { return !T || T.enabled('relicplus'); };
  var disabled = function () { return { ok: false, msg: '\u907a\u7269\u5f37\u5316\u529f\u80fd\u5df2\u95dc\u9589\u3002' }; };
  if (typeof DB === 'undefined' || !DB.items || typeof isRelic !== 'function') { try { console.warn('[AFK-relicplus] \u627e\u4e0d\u5230\u7269\u54c1\u8cc7\u6599\uff0c\u672a\u555f\u7528'); } catch (e) {} return; }

  var MAX = 15;
  var REG_KEY = 'afk_relicplus_ids';
  var ID_RE = /(?:relic_|wpn_)[a-z0-9_]+~r\d{1,2}(?:~(?:relic_|wpn_)[a-z0-9_]+)?(?:~a\d)?(?:~e\d)?(?:~g(?:relic_|wpn_)[a-z0-9_]+)?(?:~u\d\d)?/g;
  var WHITE = ['hit', 'dmgBonus', 'bowHit', 'bowDmg', 'magicHit', 'mdmg', 'extraDmg', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'mr', 'dr', 'extraMp'];   
  var RATE_TOP = /^(comboRate|pierceChance|procRateBase|dblStrikeRate|missGrazeRate|heavyRatePct|windSpellProcRate|procFireSkillRate|procPoisonRate)$/;
  
  var NOT_FX = new Set(['n', 'type', 'slot', 'relic', 'noEnhance', 'dmgS', 'dmgL', 'hit', 'dmgBonus', 'req', 'p', 'gachaWeight', 'd', 'c', 'img',
    'isBow', 'ranged', 'rapidfire', 'rapidMax', 'isWand', 'qigu', 'chainsword', 'oneHand', 'w2h', 'isArrow', 'noConsume', 'eff', 'comboRate', 'ele',
    'extraMp', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'mr', 'mdmg', 'mpR', 'hpR', 'mhp', 'mmp', 'dr', 'magicHit', 'relicRole', 'h', 'classicOk',
    'maxLv', 'noBleed', 'tag', 'bowHit', 'bowDmg', 'extraDmg', 'relicBase', 'relicPlus', 'relicFx', 'relicBleedBonus', 'safe', 'maxEn',
    'ac', 'er', 'resFire', 'resWater', 'resWind', 'resEarth', 'weight', 'fireNullifyTicks', 'armguard', 'cls',
    'relicCatalogId', 'relicStage', 'relicRuntime', 'relicLore', 'relicAsc', 'relicEvo', 'relicFxRes', 'noAscUp', 'gmOnly', 'relicChase', 'fxResonance', 'fxMagicStrike',
    'relicSourceId', 'relicWeaponStage', 'relicHealingCd', 'relicFx3', 'relicInheritedEffects',
    'allLures', 'hardskinFireProc']);   
  try { ['relic_tamer_petarm', 'relic_imp_fang'].forEach(function (id) { var d = DB.items[id]; if (d && d.d) d.d = d.d.replace('\u5bf5\u7269\u5c08\u7528\uff0c\u7121\u6cd5\u5f37\u5316\u3002', '\u5bf5\u7269\u5c08\u7528\uff0c\u53ef\u4ee5\u5728\u54c8\u746a\u5927\u5e2b\u5408\u6210\u3001\u6607\u83ef\u3002'); }); } catch (e) {}
  var RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var ASC_RES = 2, FX_RES = 3, CHASE_FX = 2.5;
  
  var noFx = function (d) { if (d.type === 'wpn') d.relicChase = (Number(d.relicChase) || 0) + CHASE_FX; else RES4.forEach(function (f) { d[f] = (Number(d[f]) || 0) + FX_RES; }); };
  var mechTxt = function (k, st) { try { return W2().__afkRelicMechTxt(k, st) || ''; } catch (e) { return ''; } }; var W2 = function () { return window; };
  var noFxTxt = function (d) { return d && d.type === 'wpn' ? '\u8ffd\u64ca 2.5%' : '\u56db\u5c6c\u6027\u6297\u6027 +3'; };   
  var KIND_OK = function (d) { return !!(d && isRelic(d) && !d.gmOnly && !d.relicNoStack && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && ['pet', 'doll'].indexOf(d.slot) < 0); };   
  var PET_SLOT = { petwpn: 1, petarm: 1 };
  
  
  
  var fxAt = function (base) { var d = DB.items[base]; return d && d.type === 'acc' ? 5 : 10; };
  var maxOf = function (base) { var d = DB.items[base]; if (!d) return 15; var cap = 15; try { cap = enhanceCap(d); } catch (e) { cap = d.type === 'acc' ? 5 : 15; } return cap <= 5 ? 10 : 15; };

  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  
  
  var FX_GROUPS = [
    ['procSkill', 'spellProc', 'procRateBase', 'procRatePerEn', 'procOnHit'],
    ['onDmgHeal', 'onDmgHealCd']
  ];
  function inheritEffects(d, b, donor) {
    var blocked = new Set(), fields = [];
    FX_GROUPS.forEach(function (group) {
      if (group.some(function (f) { return f in b || f in d; })) group.forEach(function (f) { blocked.add(f); });
    });
    Object.keys(donor).forEach(function (f) {
      if (NOT_FX.has(f) || blocked.has(f) || f in b || f in d) return;
      d[f] = clone(donor[f]); fields.push(f);
    });
    
    
    if (d.relicPlus >= 10 && fields.indexOf('procPoison') >= 0 && d.procPoison && typeof d.procPoison.rate === 'number') d.procPoison.rate = 100;
    if (d.relicPlus >= 10 && fields.indexOf('procPoisonRate') >= 0) d.procPoisonRate = 100;
    if (fields.indexOf('onDmgHeal') >= 0) d.onDmgHealCd = Math.max(10, Number(d.onDmgHealCd) || 0);
    
    if (fields.indexOf('procRateBase') >= 0 && typeof d.procRateBase === 'number') d.procRateBase = d.procRateBase / 2;
    if (fields.indexOf('procSkill2') >= 0 && d.procSkill2 && typeof d.procSkill2.rate === 'number') d.procSkill2.rate = d.procSkill2.rate / 2;
    ['procFireSkillRate', 'windSpellProcRate'].forEach(function (f) { if (fields.indexOf(f) >= 0 && typeof d[f] === 'number') d[f] = d[f] / 2; });
    return fields;
  }
  
  
  
  
  function inheritMix(d, b, donorId, donor) {
    var out = [];
    try { if (d.type === 'wpn' && typeof isResonanceWeapon === 'function' && isResonanceWeapon(donorId) && !isResonanceWeapon(d.relicBase || '') && !d.fxResonance) { d.fxResonance = 0.5; out.push('fxResonance'); } } catch (e) {}
    if (donor.eff === 'magicstrike' && b.eff !== 'magicstrike' && !d.relicMagicStrike) { d.relicMagicStrike = true; d.fxMagicStrike = 0.5; out.push('fxMagicStrike'); }
    var dsk = typeof donor.procSkill === 'string' ? donor.procSkill : (donor.spellProc && donor.spellProc.skId) || null;
    if (dsk && (b.procSkill || b.spellProc || d.procSkill) && !d.procSkill2 && dsk !== (d.procSkill || (d.spellProc && d.spellProc.skId))) {
      d.procSkill2 = { skId: dsk, rate: Math.max(1, Math.round(((Number(donor.procRateBase) || (donor.spellProc && Number(donor.spellProc.rate)) || 5) / 2) * 10) / 10) }; out.push('procSkill2');
    }
    return out;
  }
  var parseId = function (id) {
    var m = /^((?:relic_|wpn_)[a-z0-9_]+)~r(\d{1,2})(?:~((?:relic_|wpn_)[a-z0-9_]+))?(?:~a(\d))?(?:~e(\d))?(?:~g((?:relic_|wpn_)[a-z0-9_]+))?(?:~u(\d)(\d))?$/.exec(String(id || ''));
    if (!m) return null;
    
    return { base: m[1], n: Math.min(MAX, parseInt(m[2], 10)), fx: m[3] || null, asc: m[4] != null ? Math.min(5, parseInt(m[4], 10)) : null, evo: m[5] != null ? parseInt(m[5], 10) : null, fx3: m[6] || null,
      u2: m[7] != null ? Math.min(5, parseInt(m[7], 10)) : 0, u3: m[8] != null ? Math.min(5, parseInt(m[8], 10)) : 0 };
  };
  var baseOf = function (id) { var p = parseId(id); return p ? p.base : id; };
  var levelOf = function (id) { var p = parseId(id); return p ? p.n : 0; };
  var fxOf = function (id) { var p = parseId(id); return p ? p.fx : null; };
  var ascOf = function (id) { var p = parseId(id); return p ? p.asc : null; };
  var evoOf = function (id) { var p = parseId(id); return p ? p.evo : null; };
  var fx3Of = function (id) { var p = parseId(id); return p ? p.fx3 : null; };
  var makeId = function (base, n, fx, asc, evo, fx3, u2, u3) { if (n <= 0) return base; var id = base + '~r' + n + (fx ? '~' + fx : '') + (asc != null ? '~a' + asc : '') + (evo != null && asc === 5 ? '~e' + evo : '') + (fx3 && evo != null && asc === 5 ? '~g' + fx3 : ''); u2 = fx ? (u2 | 0) : 0; u3 = (fx3 && evo != null && asc === 5) ? (u3 | 0) : 0; if (u2 || u3) id += '~u' + Math.min(5, u2) + Math.min(5, u3); return id; };
  
  var EVO = [null, '\u514b\u7279\u5957\u88dd', '\u6b7b\u4ea1\u9a0e\u58eb\u5957\u88dd', '\u60e1\u9b54\u5957\u88dd', '\u56db\u5927\u8ecd\u738b\u5957\u88dd', '\u771f\uff0e\u51a5\u7687\u5957\u88dd', '\u5168\u80fd\u529b +30', '\u9762\u677f\u80fd\u529b +50', '\u56db\u5c6c\u6027\u6297\u6027 +100', '\u5168\u90e8\u516b\u7a2e\u7279\u6548'];
  
  
  var EVO_WPN_NONE = 0;
  var evoTag = function (e) { return EVO[e] ? '\u3010' + EVO[e] + '\u3011' : ''; };
  var isWpnBase = function (base) { var d = DB.items[base]; return !!(d && d.type === 'wpn'); };
  var catOf = function (id) { try { return equipCatKey(id, DB.items[id]); } catch (e) { return null; } };

  
  
  
  var GROWTH = new Set(['dmgS', 'dmgL', 'ac', 'mr', 'er', 'dr', 'hpR', 'mpR', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'resFire', 'resWater', 'resWind', 'resEarth', 'relicBleedBonus', 'petDmg', 'petHit', 'petAc', 'petMr', 'petDmgReduce']);
  var STAGE_N = ['+0', '+0', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];
  var stageArgs = function (fx, st) { var mx = maxOf(fx); return st <= 1 ? null : st === 2 ? [5, null] : st === 3 ? [10, null] : st === 4 ? [mx, 0] : [mx, 5]; };
  var tierDonor = function (fx, st, orig) {
    var a = stageArgs(fx, st); if (!a || !KIND_OK(DB.items[fx])) return { d: orig, txt: '' };
    var t; try { t = buildDef(fx, a[0], null, a[1], null, null); } catch (e) { return { d: orig, txt: '' }; }
    var out = {};
    Object.keys(t).forEach(function (k) { if (GROWTH.has(k) && !(k in orig)) return; out[k] = t[k]; });
    var bd = String(orig.d || ''), td = String(t.d || ''), txt = td.indexOf(bd) === 0 ? td.slice(bd.length).split(' \u3014\u907a\u7269\u5f37\u5316')[0].trim() : '';
    return { d: out, txt: txt };
  };
  
  var mergeRfx = function (d, t) {
    if (!t || !t.rfx || !d.rfx || d.rfx === t.rfx) return;
    (t.rfx.hit || []).forEach(function (h) { d.rfx.hit.push(clone(h)); });
    Object.keys(t.rfx.dmg || {}).forEach(function (k) { if (!(k in d.rfx.dmg)) d.rfx.dmg[k] = clone(t.rfx.dmg[k]); });
    Object.keys(t.rfx).forEach(function (k) { if (k !== 'hit' && k !== 'dmg' && !(k in d.rfx)) d.rfx[k] = clone(t.rfx[k]); });
  };
  var mechStage = function (st) { return st >= 5 ? 4 : st === 4 ? 3 : st === 3 ? 2 : 1; };

  
  function buildDef(base, n, fx, asc, evo, fx3, u2, u3) {
    u2 = u2 | 0; u3 = u3 | 0;
    var b = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.originalBase(base)) || DB.items[base];
    var d = clone(b);
    d.relicBase = base; d.relicPlus = n; d.relicFx = fx || null; d.relicAsc = (asc != null) ? asc : null; d.relicEvo = (evo != null && asc === 5) ? evo : null;
    d.gachaWeight = 0;
    try { d.img = getIconUrl(b); } catch (e) {}
    var r = Math.floor(n / 5) * 5, k3 = Math.floor(n / 3), k5 = Math.floor(n / 5);
    if (PET_SLOT[b.slot]) {
      
      if (b.slot === 'petwpn') { d.petDmg = (Number(b.petDmg) || 0) + n; d.petHit = (Number(b.petHit) || 0) + k3; }
      else { d.petAc = (Number(b.petAc) || 0) + n; d.petMr = (Number(b.petMr) || 0) + n; if (k5) d.petDmgReduce = Math.round(((Number(b.petDmgReduce) || 0) + k5 * 0.01) * 100) / 100; }
    } else if (b.type === 'wpn') {
      
      d.dmgS = (Number(b.dmgS) || 0) + n;
      d.dmgL = (Number(b.dmgL) || 0) + n;
      if (k3) WHITE.forEach(function (f) { if (typeof b[f] === 'number' && b[f] !== 0) d[f] = b[f] + k3; });
    } else {
      
      d.ac = (Number(b.ac) || 0) + n;
      d.mr = (Number(b.mr) || 0) + n;
      if (k3) d.er = (Number(b.er) || 0) + k3;
      if (k5) d.dr = (Number(b.dr) || 0) + k5;
    }
    
    ['hpR', 'mpR'].forEach(function (f) { if (typeof b[f] === 'number' && b[f] > 0) d[f] = b[f] + n * (b[f] >= 50 ? 10 : 1); });
    if (k5) {
      {
        
        Object.keys(b).forEach(function (f) {
          var v = b[f];
          if (typeof v === 'number' && RATE_TOP.test(f)) d[f] = Math.min(100, v + r);
          else if (v && typeof v === 'object' && !Array.isArray(v) && /^proc/.test(f)) {
            if (typeof v.rate === 'number') d[f].rate = Math.min(100, v.rate + r);
            else if (typeof v.pct === 'number') d[f].pct = Math.min(100, v.pct + r);
          }
        });
        
        if (b.highestAttrPlus) d.highestAttrPlus = 1 + k5;                 
        if (b.fireNullify) d.fireNullifyTicks = n >= 10 ? 1 : 50;          
      }
      try { if (b.type === 'wpn' && typeof weaponHasBleed === 'function' && weaponHasBleed(base)) d.relicBleedBonus = r; } catch (e) {}
    }
    
    
    if (n >= 10) {
      if (d.procPoison && typeof d.procPoison.rate === 'number') d.procPoison.rate = 100;
      if (typeof d.procPoisonRate === 'number') d.procPoisonRate = 100;
    }
    if (typeof window.__afkRelicTier === 'function') window.__afkRelicTier(d, b, n, asc);
    var fxName = '', inherited = [];
    if (fx && DB.items[fx]) {
      
      
      
      var donor = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.originalBase(fx)) || DB.items[fx];
      var tf = tierDonor(fx, u2, donor), hadRfx = !!d.rfx;
      var fields = inheritEffects(d, b, tf.d); fields = fields.concat(inheritMix(d, b, fx, donor)); var copied = fields.length;
      if (hadRfx) mergeRfx(d, tf.d);
      if (u2) { d.relicFxStage = u2; d.relicFxMechS = mechStage(u2); d.relicFxTierTxt = copied ? tf.txt.replace(/\u200b/g, '') : ''; }
      if (copied) inherited.push({key:fx,fields:fields});
      
      
      if (!copied) { if (window.__afkRelicMechHas && window.__afkRelicMechHas(fx)) d.relicFxMech = fx; else { noFx(d); d.relicFxRes = true; } }   
      fxName = donor.n;
    }
    
    var fx3Name = '', fx3Res = false;
    if (fx3 && DB.items[fx3]) {
      var donor3 = (window.AFK_RELIC_RUNTIME && window.AFK_RELIC_RUNTIME.originalBase(fx3)) || DB.items[fx3];
      var tf3 = tierDonor(fx3, u3, donor3), hadRfx3 = !!d.rfx;
      var fields3 = inheritEffects(d, b, tf3.d); fields3 = fields3.concat(inheritMix(d, b, fx3, donor3)); var copied3 = fields3.length;
      if (hadRfx3) mergeRfx(d, tf3.d);
      if (u3) { d.relicFx3Stage = u3; d.relicFx3MechS = mechStage(u3); d.relicFx3TierTxt = copied3 ? tf3.txt.replace(/\u200b/g, '') : ''; }
      if (copied3) inherited.push({key:fx3,fields:fields3});
      var fx3Mech = false; if (!copied3) { if (window.__afkRelicMechHas && window.__afkRelicMechHas(fx3)) { d.relicFx3Mech = fx3; fx3Mech = true; } else { noFx(d); fx3Res = true; } }
      fx3Name = donor3.n; d.relicFx3 = fx3;
    }
    
    
    d.relicInheritedEffects = inherited;
    
    if (asc != null && asc > 0) {
      var A = asc;
      if (b.type === 'wpn') {
        d.dmgS += 10 * A; d.dmgL += 10 * A;
        WHITE.forEach(function (f) { if (typeof b[f] === 'number' && b[f] !== 0) d[f] = (Number(d[f]) || 0) + 5 * A; });
      } else {
        if (b.type === 'arm') { d.hpR = (Number(d.hpR) || 0) + 50 * A; d.mpR = (Number(d.mpR) || 0) + 50 * A; }
        ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (f) { d[f] = (Number(d[f]) || 0) + A; });
        d.er = (Number(d.er) || 0) + A; d.ac = (Number(d.ac) || 0) + A; d.mr = (Number(d.mr) || 0) + A; d.dr = (Number(d.dr) || 0) + A;
        RES4.forEach(function (f) { d[f] = (Number(d[f]) || 0) + ASC_RES * A; });   
      }
    }
    d.d = (d.d || b.d || '') + ' \u3014\u907a\u7269\u5f37\u5316 +' + n + '\u3015' + (asc != null ? '\u3014\u6607\u83ef\u652f\u914d +' + asc + '\u3015' : '') + (fxName ? (d.relicFxMech ? '\u3014\u7b2c\u4e8c\u8a5e\u7db4\uff1a\u7e7c\u627f\u300c' + fxName + '\u300d\uff1a' + mechTxt(d.relicFxMech, d.relicFxMechS) + '\u3015' : d.relicFxRes ? '\u3014\u7b2c\u4e8c\u8a5e\u7db4\uff1a\u62bd\u5230\u300c' + fxName + '\u300d\uff08\u6c92\u6709\u65b0\u7279\u6548\uff09\u2192 ' + noFxTxt(d) + '\u3015' : '\u3014\u7b2c\u4e8c\u8a5e\u7db4\uff1a\u7e7c\u627f\u300c' + fxName + '\u300d\u7684\u7279\u6548\u3015') : '') + (asc != null && asc >= 5 ? (d.relicEvo != null ? (EVO[d.relicEvo] ? '\u3014\u81f3\u9ad8\u7684\u652f\u914d\uff1a' + EVO[d.relicEvo] + '\u3015' : '\u3014\u81f3\u9ad8\u7684\u652f\u914d\u3015') : '\u3014\u53ef\u9032\u5316\uff1a\u81f3\u9ad8\u7684\u652f\u914d\u3015') : '');
    if (fx3Name) d.d += fx3Mech ? '\u3014\u7b2c\u4e09\u8a5e\u7db4\uff1a\u7e7c\u627f\u300c' + fx3Name + '\u300d\uff1a' + mechTxt(d.relicFx3Mech, d.relicFx3MechS) + '\u3015' : fx3Res ? '\u3014\u7b2c\u4e09\u8a5e\u7db4\uff1a\u62bd\u5230\u300c' + fx3Name + '\u300d\uff08\u6c92\u6709\u65b0\u7279\u6548\uff09\u2192 ' + noFxTxt(d) + '\u3015' : '\u3014\u7b2c\u4e09\u8a5e\u7db4\uff1a\u7e7c\u627f\u300c' + fx3Name + '\u300d\u7684\u7279\u6548\u3015';
    
    var stg = function (lab, st, tt) { if (!st) return; var nm = st === 1 ? '\u5df2\u89e3\u653e\uff08+0\uff09' : '\u5df2\u63d0\u5347\u5230 ' + STAGE_N[st]; d.d = d.d.replace('\u3014' + lab + '\uff1a', '\u3014' + lab + '\uff08' + nm + '\uff09\uff1a'); if (tt) d.d += '\u3014' + lab + ' ' + STAGE_N[st] + ' \u5206\u6bb5\u6548\u679c\uff1a' + tt + '\u3015'; };
    stg('\u7b2c\u4e8c\u8a5e\u7db4', u2, d.relicFxTierTxt); stg('\u7b2c\u4e09\u8a5e\u7db4', u3, d.relicFx3TierTxt);
    if (d.fxResonance) d.d += '\u3014\u7e7c\u627f\uff1a\u5171\u9cf4\uff08\u6a5f\u7387\u6e1b\u534a\uff09\u3015';
    if (d.fxMagicStrike) d.d += '\u3014\u7e7c\u627f\uff1a\u9b54\u64ca\uff08\u6a5f\u7387\u6e1b\u534a\uff09\u3015';
    return d;
  }
  function ensure(id) {
    var p = parseId(id), current = DB.items[id], on = enabled();
    if (current && (!p || current._relicDataEnabled === on)) return true;
    if (!p || !KIND_OK(DB.items[p.base]) || p.n > maxOf(p.base)) return false;
    if (p.asc != null && p.n !== maxOf(p.base) && !(DB.items[p.base].type === 'acc' && p.n === 5)) return false; 
    if (p.evo != null && (p.asc !== 5 || p.evo < 0 || p.evo > 9)) return false;
    if (p.fx3 && (p.evo == null || !DB.items[p.fx3])) return false;
    if (p.fx && !DB.items[p.fx]) p.fx = null;
    
    
    var def = on ? buildDef(p.base, p.n, p.fx, p.asc, p.evo, p.fx3, p.u2, p.u3) : buildDef(p.base, 0, null, null, null);
    if (!on) def.d = (def.d || '').replace(/ \u3014\u907a\u7269\u5f37\u5316 \+0\u3015$/, '');
    Object.defineProperty(def, '_relicDataEnabled', { value: on, configurable: true });
    Object.defineProperty(DB.items, id, { value: def, writable: true, configurable: true, enumerable: false });
    try {
      if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[p.base] && !WEAPON_TAGS[id])
        Object.defineProperty(WEAPON_TAGS, id, { value: WEAPON_TAGS[p.base], writable: true, configurable: true, enumerable: false });
    } catch (e) {}
    return true;
  }
  var registry = function () { try { var a = JSON.parse(localStorage.getItem(REG_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  var remember = function (id) {
    var a = registry(); if (a.indexOf(id) >= 0) return;
    a.push(id); try { localStorage.setItem(REG_KEY, JSON.stringify(a.slice(-2000))); } catch (e) {}
  };
  var scanText = function (s) { if (!s || s.indexOf('~r') < 0) return; var m = String(s).match(ID_RE); if (m) m.forEach(function (id) { if (ensure(id)) remember(id); }); };
  var scanKey = function (key) {
    try { scanText(localStorage.getItem(key)); } catch (e) {}
    try { if (typeof _lsGet === 'function') scanText(_lsGet(key)); } catch (e) {}
    try { var raw = (typeof _lzGet === 'function') ? _lzGet(key) : null; if (raw) { var u = _saveUnwrap(raw); scanText(u && u.ok !== false && u.payload ? u.payload : raw); } } catch (e) {}
  };
  var scanAll = function () {
    registry().forEach(ensure);
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/lineage|wh|warehouse|pet_roster/i.test(k)) scanKey(k); } } catch (e) {}
  };
  function ensureItems(items) { (items || []).forEach(function (it) { if (it && it.id) ensure(it.id); }); }
  function ensureActor(actor) {
    if (!actor) return;
    [actor].concat(actor.allies || []).forEach(function (p) { if (!p) return; ensureItems(p.inv); ensureItems(Object.keys(p.eq || {}).map(function (k) { return p.eq[k]; })); });
  }
  function refreshData() {
    Object.getOwnPropertyNames(DB.items).forEach(function (id) { if (parseId(id)) ensure(id); });
    scanAll();
    var R = window.AFK_RELIC_RUNTIME; if (R && R.invalidate) R.invalidate();
  }
  
  
  
  
  function migrateEn(items) {
    var n = 0;
    if (!enabled()) return 0;   
    (items || []).forEach(function (it) {
      if (!it || !it.id) return;
      if (String(it.id).indexOf('~') >= 0) {   
        var pp = parseId(it.id);
        if (pp && pp.evo != null && pp.evo !== EVO_WPN_NONE && isWpnBase(pp.base)) {   
          var f3 = pp.fx3 || rollFx3Id(pp.base, pp.fx), wid = makeId(pp.base, pp.n, pp.fx, pp.asc, EVO_WPN_NONE, f3); ensure(wid);
          if (DB.items[wid]) { var oldNm = EVO[pp.evo]; it.id = wid; n++; try { logSys('<span class="text-amber-300">\u6b66\u5668\u7684\u81f3\u9ad8\u7684\u652f\u914d\u6539\u70ba\u300c\u7b2c\u4e09\u8a5e\u7db4\u300d\uff1a' + esc(DB.items[pp.base].n) + ' \u62ff\u6389\u3010' + oldNm + '\u3011' + (pp.fx3 ? '\uff0c\u4fdd\u7559\u539f\u672c\u7684\u7b2c\u4e09\u8a5e\u7db4' : '\uff0c\u6539\u9644\u7b2c\u4e09\u8a5e\u7db4\u300c' + esc((DB.items[f3] || {}).n || '\u56db\u5c6c\u6027\u6297\u6027 +3') + '\u300d') + '\u3002</span>'); } catch (e) {} }
          return;
        }
        if (pp && pp.n >= fxAt(pp.base) && !pp.fx) { var dd = donorsFor(pp.base); if (dd.length) { var nid = makeId(pp.base, pp.n, dd[Math.floor(Math.random() * dd.length)], pp.asc, pp.evo); ensure(nid); if (DB.items[nid]) { it.id = nid; n++; } } }
        return;
      }
      var d = DB.items[it.id], en = Math.floor(Number(it.en) || 0);
      if (en <= 0 || !KIND_OK(d)) return;
      var lv = Math.min(en, maxOf(it.id)), fx = null;
      if (lv >= fxAt(it.id)) { var ds = donorsFor(it.id); fx = ds.length ? ds[Math.floor(Math.random() * ds.length)] : null; }   
      var id = makeId(it.id, lv, fx);
      ensure(id); if (!DB.items[id]) return;
      it.id = id; it.en = 0; n++;
    });
    return n;
  }
  function migrateActor(actor) {
    if (!actor) return 0;
    var n = 0;
    [actor].concat(actor.allies || []).forEach(function (p) { if (!p) return; n += migrateEn(p.inv); n += migrateEn(Object.keys(p.eq || {}).map(function (k) { return p.eq[k]; })); });
    return n;
  }
  var migrateNow = function () {
    try {
      var p = (typeof player !== 'undefined' && player && player.cls) ? player : null; if (!p) return;
      if (migrateActor(p) > 0) { try { calcStats(); } catch (e) {} try { updateUI(); } catch (e) {} try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
    } catch (e) {}
  };
  setInterval(migrateNow, 3000);
  
  
  
  (function () {
    var PEEK = '__afk_fx_peek', busy = false, memo = {};
    var peek = function (d, fields) {
      var t = { n: '', type: d.type, slot: d.slot, relic: true };
      fields.forEach(function (f) { if (f in d) t[f] = d[f]; });
      var html = '';
      busy = true;
      try { DB.items[PEEK] = t; html = window.buildItemDescHTML({ id: PEEK, uid: PEEK, en: 0 }) || ''; } catch (e) { html = ''; }
      finally { busy = false; try { delete DB.items[PEEK]; } catch (e) {} }
      var fxm = /\u7279\u6548\uff1a([\s\S]*?)<\/span>/.exec(html);
      if (fxm) { var one = fxm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); if (one) return one; }
      var lines = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n').replace(/<[^>]+>/g, '').split('\n')
        .map(function (l) { return l.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\u7279\u6548\uff1a/, ''); })
        .filter(function (l) { return l && !/^(\u9069\u7528\u8077\u696d|\u91cd\u91cf|\u9053\u5177\u60c5\u5831|\u6a19\u7c64\u5361|\u25c6|×|\u95dc\u9589|\u8acb\u81f3|\u5df2\u9054|\u53ef\u9032\u5316|\u5b89\u5b9a\u503c|\u653b\u64ca\u901f\u5ea6: \u6bcf\u5206\u9418|\u786c\u76f4|\u5c0f\u578b\u50b7\u5bb3)/.test(l) && l.indexOf('undefined') < 0; });
      return lines.join('\uff1b');
    };
    var detail = function (id, d, key, fields) {
      var k = id + '|' + key;
      if (memo[k] == null) memo[k] = peek(d, fields);
      return memo[k];
    };
    var hook = function () {
      var o = window.buildItemDescHTML; if (typeof o !== 'function' || o.__afkFxDetail) return;
      var f = function (it) {
        var r = o.apply(this, arguments);
        if (busy || typeof r !== 'string' || !it || !it.id) return r;
        try {
          var d = DB.items[it.id], inh = d && d.relicInheritedEffects;
          if (!inh || !inh.length || r.indexOf('\u300d\u7684\u7279\u6548\u3015') < 0) return r;
          inh.forEach(function (x) {
            var nm = (DB.items[x.key] || {}).n; if (!nm || !x.fields || !x.fields.length) return;
            var txt = detail(it.id, d, x.key, x.fields), tail;
            if (txt) tail = '\uff1a' + txt + '\u3015';
            else {   
              var dd = String((DB.items[x.key] || {}).d || '').replace(/^\u3010\u907a\u7269\u3011/, ''), cut = dd.indexOf('\u3002');
              dd = (cut >= 0 && cut < dd.length - 1 ? dd.slice(cut + 1) : dd).trim();
              if (!dd) return;
              tail = '\u7684\u7279\u6548\uff08\u539f\u907a\u7269\u8aaa\u660e\uff1a' + esc(dd) + '\uff09\u3015';
            }
            var nmRe = nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            ['\u7b2c\u4e8c\u8a5e\u7db4', '\u7b2c\u4e09\u8a5e\u7db4'].forEach(function (lab) {
              r = r.replace(new RegExp('\u3014' + lab + '((?:\uff08[^\uff09]*\uff09)?)\uff1a\u7e7c\u627f\u300c' + nmRe + '\u300d\u7684\u7279\u6548\u3015', 'g'), function (_, st) { return '\u3014' + lab + st + '\uff1a\u7e7c\u627f\u300c' + nm + '\u300d' + tail; });
            });
          });
        } catch (e) {}
        return r;
      };
      f.__afkFxDetail = true; f.__afkDL = o.__afkDL; f.__afkTagDesc = o.__afkTagDesc;
      window.buildItemDescHTML = f;
      try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
    };
    hook();
  })();
  window.__afkRelicData = { migrateEn: migrateEn, migrateNow: migrateNow, ensure: ensure, buildDef: buildDef, makeId: makeId, parseId: parseId, scanAll: scanAll, refresh: refreshData, enabled: enabled };
  scanAll();
  
  ['loadGame', 'toggleAlly'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () { try { scanAll(); if (typeof currentSlot !== 'undefined') scanKey('lineage_idle_save_' + currentSlot); ensureActor(typeof player !== 'undefined' ? player : null); } catch (e) {} return o.apply(this, arguments); };
  });
  if (typeof window.loadWarehouse === 'function') {
    var oWh = window.loadWarehouse;
    window.loadWarehouse = function () { var w = oWh.apply(this, arguments); try { var mig = migrateEn(w && w.items); ensureItems(w && w.items); if (mig > 0 && typeof player !== 'undefined' && player && player.cls && typeof window.saveWarehouse === 'function') window.saveWarehouse(w); } catch (e) {} return w; };   
  }
  if (typeof window.purgeOrphanItems === 'function') {
    var oPurge = window.purgeOrphanItems;
    window.purgeOrphanItems = function (warehouse) { ensureActor(typeof player !== 'undefined' ? player : null); ensureItems(warehouse && warehouse.items); return oPurge.apply(this, arguments); };
  }
  if (T && typeof T.set === 'function') {
    var oToggle = T.set;
    T.set = function (id, on) {
      var prior = enabled(), out = oToggle.apply(this, arguments);
      if (id === 'relicplus' && prior !== enabled()) {
        refreshData();
        var p = typeof player !== 'undefined' ? player : null, R = window.AFK_RELIC_RUNTIME;
        if (p && p.cls && R && R.recalc) [p].concat(p.allies || []).forEach(function (actor) { R.recalc(actor); });
        if (!enabled()) { doClose(); ['rp-open','m-afk-nav-relicplus'].forEach(function (key) { var el = document.getElementById(key); if (el) el.remove(); }); }
      }
      return out;
    };
  }
  
  if (typeof window.getItemFullName === 'function') {
    var oName = window.getItemFullName;
    window.getItemFullName = function (item) {
      if (item && item.id) ensure(item.id);
      var s = oName.apply(this, arguments);
      try {
        var d = item && DB.items[item.id], saved = item && parseId(item.id);
        var level = saved || d && d.relicPlus && { n: d.relicPlus, asc: d.relicAsc, evo: d.relicEvo };
        
        
        if (!enabled() && saved && saved.asc != null && item.attrMagicStar > 3)
          s = s.replace(/^(<span[^>]*>)\u2605+(<\/span>)/, '$1' + '\u2605'.repeat(Math.min(5, Math.floor(item.attrMagicStar))) + '$2');
        if (d && level && level.n) {
          var i = s.lastIndexOf('>' + d.n);
          if (i >= 0) {
            if (level.evo != null) s = s.slice(0, i + 1) + d.n + '\u81f3\u9ad8\u7684\u652f\u914d' + evoTag(level.evo) + s.slice(i + 1 + d.n.length);
            else if (level.asc != null) s = s.slice(0, i + 1) + '+' + level.asc + ' ' + d.n + '\u6607\u83ef\u652f\u914d' + s.slice(i + 1 + d.n.length);   
            else s = s.slice(0, i + 1) + '+' + level.n + ' ' + s.slice(i + 1);
          }
        }
      } catch (e) {}
      return s;
    };
  }

  
  var PASS = window.__afkPassTune = { id: 'numeric_pass_stone', shard: 'numeric_pass_shard', need: 30, blood: 1000, drop: 0.02 };   
  if (!DB.items[PASS.id]) DB.items[PASS.id] = { n: '\u5fc5\u904e\u77f3', type: 'etc', p: 0, c: 'text-amber-300', noUse: true, gachaWeight: 0, img: 'assets/icons/items/\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3(\u6b66\u5668).png', d: '\u5728\u54c8\u746a\u5927\u5e2b\u5f37\u5316\u907a\u7269 +1\uff5e+15 \u6642\u4f7f\u7528\uff0c\u9019\u4e00\u6b21\u5fc5\u5b9a\u6210\u529f\uff0c\u6750\u6599\u7167\u6263\u3002\u6607\u83ef\u652f\u914d\u4ee5\u4e0a\u4e0d\u80fd\u7528\u3002\u5fc5\u904e\u77f3\u788e\u7247 30 \u500b\uff0b1,000 \u8840\u9f8d\u947d\u5408\u6210\u3002' };
  if (!DB.items[PASS.shard]) DB.items[PASS.shard] = { n: '\u5fc5\u904e\u77f3\u788e\u7247', type: 'etc', p: 0, c: 'text-amber-200', noUse: true, gachaWeight: 0, img: 'assets/icons/items/\u6607\u83ef\u652f\u914d\u788e\u7247.png', d: '\u5e2d\u7433\u4e16\u754c\u7684\u9996\u9818\u6709 2% \u6a5f\u7387\u6389\u843d\uff0c\u4e5f\u53ef\u4ee5\u5728\u71c3\u67f3\u6751\u7684\u54c8\u746a\u5927\u5e2b\u7528 1,000 \u679a\u72e9\u7375\u786c\u5e63\u63db\u300230 \u500b\uff0b1,000 \u8840\u9f8d\u947d\u5408\u6210 1 \u9846\u5fc5\u904e\u77f3\u3002' };
  if (typeof window.killMob === 'function') {
    var oKillPass = window.killMob;
    window.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, live = !!(m && !m._dead), r = oKillPass.apply(this, arguments);
      try { if (live && m._dead && m.boss && m._sherine && !m.transformTo && m.race !== '\u5efa\u7bc9' && enabled() && Math.random() < PASS.drop) { gainItem(PASS.shard, 1, true, true); logSys('<span class="text-amber-300 font-bold">\u2726 ' + m.n + ' \u7559\u4e0b\u4e86 \u5fc5\u904e\u77f3\u788e\u7247\u3002</span>'); } } catch (e) {}
      return r;
    };
  }

  
  var CRYSTAL = 'sherine_crystal', DREAM = 'afk_dream_crystal';
  
  var GEMS = ['new_item_158', 'new_item_161', 'new_item_155'];   
  var GEAR = [null, [100, 50, 1e6], [200, 100, 5e6, 0, 0, 0.8], [300, 200, 1e7, 0, 0, 0.6], [400, 300, 15e6, 0, 0, 0.4], [500, 500, 2e7],
    [7000, 7e4, 5e7, 100, 500, 0.8], [9000, 8e4, 8e7, 200, 1000, 0.7], [12000, 9e4, 12e7, 300, 1500, 0.6], [20000, 1e5, 2e8, 400, 2000, 0.5], [30000, 15e4, 3e8, 500, 5000]];
  var LATE = [5e4, 2e5, 5e8, 0, 1e4];                        
  var ACC_LOW = [0, 0.8, 0.7, 0.6, 0.5, 1], ACC_HIGH = { 6: 0.8, 7: 0.7, 8: 0.6, 9: 0.5 }, FEE = 1e4;   
  
  var PITY = { step: 0.02, max: 0.50 };
  var pityOf = function (target) { var p = typeof P === 'function' ? P() : null; var m = p && p.afkRelicPity; return m && m[target] > 0 ? Math.floor(m[target]) : 0; };
  var feeOf = function (target) { var p = typeof P === 'function' ? P() : null; var m = p && p.afkRelicFee; return m && m[target] > 0 ? Math.min(1e4, Math.floor(m[target])) : 0; };
  function costOf(target, base) {   
    var kd = (DB.items[base] || {}).type, acc = kd === 'acc', c = { dia: 0, blood: 0, gold: 0, items: {}, equip: [], rate: 1, gate: target % 5 === 0 && !(acc && target > 5) };
    var row = acc ? (target > 9 ? LATE : target > 5 ? GEAR[6].slice(0, 5).map(function (x) { return x * (target - 5); }) : GEAR[target + 5]) : (target > 10 ? LATE : GEAR[target]);
    var put = function (id, k) { if (k) c.items[id] = (c.items[id] || 0) + k; };
    put(CRYSTAL, row[0]); c.dia = row[1]; c.gold = row[2]; GEMS.forEach(function (id) { put(id, row[3]); }); put(DREAM, row[4]);
    if (row === LATE) CONTEMPT.forEach(function (id) { put(id, acc ? 50 : 10); });
    if (acc) {
      put(CRYSTAL, 500);                                      
      if (target > 5) { put(DREAM, 500); c.blood = 1000; c.feed = { n: Math.min(5, target - 5), k: 3 }; }
      c.rate = target > 5 ? ACC_HIGH[target] || 1 : ACC_LOW[target];
      if (target > 5 && target < 10) { c.fee = true; c.dia += FEE * feeOf(target); }
    } else if (target > 10) { c.pity = true; c.rate = Math.min(PITY.max, 0.10 + PITY.step * pityOf(target)); }
    else c.rate = row[5] || 1;
    return c;
  }
  function donorsFor(base) {
    var ck = catOf(base), b = DB.items[base];
    return Object.keys(DB.items).filter(function (id) {
      var d = DB.items[id];
      return id !== base && !!d && isRelic(d) && !d.wbRelic && !d.dimRelic && d.dimDragon == null && d.type === b.type && catOf(id) === ck;   
    });
  }

  
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var attrTier = function (it) { try { var a = (typeof getAttrAffix === 'function') ? getAttrAffix(it.attr) : null; return a ? a.tier : (it.attr ? 1 : 0); } catch (e) { return it.attr ? 1 : 0; } };
  var affixScore = function (it) {
    return (it.bless ? 1 + (Number(it.blessLv) || 1) : 0) + (it.anc ? 1 : 0) + attrTier(it) + (it.attrMagic ? 1 + (Number(it.attrMagicStar) || 1) : 0)
      + (it.will ? 2 : 0) + (it.dmark ? 1 + (Number(it.dmarkStar) || 0) : 0) + (it.dscar ? 1 + (Number(it.dscarStar) || 0) : 0) + (it.tree ? 1 : 0) + (it.dres ? 1 : 0);
  };
  
  
  
  var NO_COPY = { id: 1, uid: 1, cnt: 1, lock: 1, junk: 1, _rpEq: 1 };
  var copyAff = function (it) { var o = {}; for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k) && !NO_COPY[k]) o[k] = it[k]; return o; };
  
  var gradeOf = function (it) { return window.LineageGrade ? window.LineageGrade.of(it) : 5; };
  function matesOf(g, body) {
    var p = P(), bd = DB.items[g.base], ck = catOf(g.base), out = [];
    if (!p || !body) return out;
    (p.inv || []).forEach(function (it) {
      if (!it || !it.id || it.lock || it._rpEq || (it === body && Math.max(1, Math.floor(Number(it.cnt) || 1)) < 2)) return;
      var b2 = baseOf(it.id), d = DB.items[b2];
      if (!KIND_OK(d) || d.wbRelic || d.type !== bd.type || catOf(b2) !== ck || levelOf(it.id) !== g.n || evoOf(it.id) != null || (ascOf(it.id) == null ? -1 : ascOf(it.id)) !== (g.asc == null ? -1 : g.asc) || gradeOf(it) !== gradeOf(body)) return;
      out.push({ uid: it.uid, it: it, base: b2, same: b2 === g.base });
    });
    return out.sort(function (a, b) { return (b.same - a.same) || (affixScore(a.it) - affixScore(b.it)); });
  }
  
  function feedsOf(g, body, f) {
    var p = P(), out = [];
    if (!p || !body || !f) return out;
    (p.inv || []).forEach(function (it) {
      if (!it || !it.id || it.lock || it._rpEq || it === body || baseOf(it.id) !== g.base || levelOf(it.id) !== f.n || ascOf(it.id) != null || evoOf(it.id) != null || gradeOf(it) > gradeOf(body)) return;
      for (var k = Math.min(f.k, Math.max(1, Math.floor(Number(it.cnt) || 1))); k > 0; k--) out.push(it);
    });
    return out.sort(function (a, b) { return (gradeOf(a) - gradeOf(b)) || (affixScore(a) - affixScore(b)); }).slice(0, f.k);
  }
  var feedTxt = function (g, f) { return '\u540c\u6b3e\u7684 ' + DB.items[g.base].n + ' +' + f.n; };
  
  var bodyOf = function (g) { var p = P(), w = usableEq(p).filter(function (e) { return keyOf(e.it) === g.key; })[0]; return w ? w.it : g.stacks.slice().sort(function (a, b) { return ((b._rpEq ? 1 : 0) - (a._rpEq ? 1 : 0)) || (affixScore(b) - affixScore(a)); })[0] || null; };
  var keyOf = function (it) {
    var base = baseOf(it.id), n = levelOf(it.id), asc = ascOf(it.id), evo = evoOf(it.id);
    return base + '|' + n + '|' + (fxOf(it.id) || '') + '|' + (asc != null ? asc : '') + '|' + (evo != null ? evo : '') + '|' + (fx3Of(it.id) || '') + (/~u\d\d$/.test(it.id) ? '|' + it.id.slice(-2) : '') + (window.LineageGrade ? window.LineageGrade.sig(it) : '');
  };
  
  
  
  var petList = function () { try { var r = (0, eval)('typeof _petRoster !== "undefined" ? _petRoster : null'); return Array.isArray(r) ? r : []; } catch (e) { return []; } };
  var eqRelics = function (p) {
    var out = [];
    var scan = function (eq, who, pet) {
      Object.keys(eq || {}).forEach(function (k) { var it = eq[k]; if (it && !it.lock && it.id && KIND_OK(DB.items[baseOf(it.id)])) out.push({ slot: who + k, it: it, h: eq, k: k, pet: pet || null }); });
    };
    if (!p) return out;
    scan(p.eq, '');
    
    petList().forEach(function (pt, i) { if (pt && pt.eq) scan(pt.eq, 'pet' + i + ':', pt); });
    return out;
  };
  
  var withDepth = 0;   
  var usableEq = function (p) {
    var all = eqRelics(p), own = {}, other = {};
    if (withDepth > 0) return all.filter(function (e) { return e.h === p.eq; });
    all.forEach(function (e) { if (e.h === p.eq) own[keyOf(e.it)] = 1; });
    return all.filter(function (e) {
      if (e.h === p.eq) return true;
      var k = keyOf(e.it); if (own[k] || other[k]) return false;
      other[k] = 1; return true;
    });
  };
  
  function groups(invOnly) {
    var p = P(); if (!p) return [];
    var map = {};
    var add = function (it, slot) {
      var base = baseOf(it.id), d = DB.items[base];
      if (!KIND_OK(d) || d.wbRelic) return;   
      var key = keyOf(it);
      var g = map[key] || (map[key] = { key: key, base: base, n: levelOf(it.id), fx: fxOf(it.id), asc: ascOf(it.id), evo: evoOf(it.id), fx3: fx3Of(it.id), cnt: 0, stacks: [], eqSlots: [] });
      g.cnt += slot ? 1 : Math.max(1, Math.floor(Number(it.cnt) || 1));
      if (slot) g.eqSlots.push(slot); else g.stacks.push(it);
    };
    (p.inv || []).forEach(function (it) { if (it && !it.lock && it.id) add(it, null); });
    if (!invOnly) usableEq(p).forEach(function (e) { add(e.it, e.slot); });
    var tier = function (g) { return (g.eqSlots.length ? 2 : 0) + ((g.n > 0 || g.asc != null || g.evo != null) ? 1 : 0); };
    return Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return (tier(b) - tier(a)) || ((b.asc != null ? b.asc + 1 : 0) - (a.asc != null ? a.asc + 1 : 0)) || (b.n - a.n) || ((DB.items[a.base].n || '') < (DB.items[b.base].n || '') ? -1 : 1); });
  }
  
  function withEq(fn) {
    return function (key) {
      var p = P(); if (!p || !p.eq || !p.inv) return fn.apply(this, arguments);
      var moved = usableEq(p).filter(function (e) { return keyOf(e.it) === key; });
      if (!moved.length) return fn.apply(this, arguments);
      moved.forEach(function (e) { e.h[e.k] = null; e.it._rpEq = 1; p.inv.push(e.it); });
      var r;
      withDepth++;
      try { r = fn.apply(this, arguments); }
      finally {
        withDepth--;
        var newer = (r && r.ok && r.id) ? p.inv.filter(function (x) { return x && x.id === r.id && (!r.uid || x.uid === r.uid); }) : [];
        moved.forEach(function (e) {
          delete e.it._rpEq;
          var i = p.inv.indexOf(e.it);
          if (i >= 0) { p.inv.splice(i, 1); e.h[e.k] = e.it; }
          else { var nx = newer.pop(); if (nx) { p.inv.splice(p.inv.indexOf(nx), 1); e.h[e.k] = nx; } }
          if (e.pet) { try { e.pet.eqV = (typeof _petNowStamp === 'function') ? _petNowStamp() : Date.now(); } catch (x) {} }
        });
        if (moved.some(function (e) { return e.pet; })) { try { if (typeof petMarkDirty === 'function') petMarkDirty(); if (typeof petRosterSave === 'function') petRosterSave(); } catch (x) {} }
        try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
        if (r && r.ok) { try { saveGame(); } catch (e) {} }
        try { if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {}
      }
      return r;
    };
  }
  var diamonds = function () { try { return Math.max(0, Math.floor(Number(window.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } };
  var gold = function () { var p = P(); return p ? Math.max(0, Math.floor(Number(p.gold) || 0)) : 0; };

  
  function take(g, k) {
    var p = P(), got = [], snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; });
    var stacks = g.stacks.slice().sort(function (a, b) { return ((b._rpEq ? 1 : 0) - (a._rpEq ? 1 : 0)) || (affixScore(b) - affixScore(a)); });   
    for (var i = 0; i < stacks.length && got.length < k; i++) {
      var it = stacks[i];
      while (got.length < k && Math.max(1, Math.floor(Number(it.cnt) || 1)) > 0 && p.inv.indexOf(it) >= 0) {
        var c = Math.max(1, Math.floor(Number(it.cnt) || 1)) - 1, af = copyAff(it); if (c <= 0) af._uid0 = it.uid;   
        got.push(af);
        if (c <= 0) { p.inv.splice(p.inv.indexOf(it), 1); break; } else it.cnt = c;
      }
    }
    return { got: got, restore: function () { p.inv = snap; snap.forEach(function (x, i) { if (x) x.cnt = cnts[i]; }); } };
  }
  function pushResult(id, aff) {
    var p = P();
    var it = { cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: false };
    for (var k in (aff || {})) if (!NO_COPY[k]) it[k] = aff[k];
    if (it.attrMagic && !it.attrMagicStar) it.attrMagicStar = 1;   
    it.id = id; it.uid = it._uid0 || (typeof uid === 'function' ? uid() : String(Math.random()).slice(2)); delete it._uid0; it.cnt = 1; it.lock = false; it.junk = false;
    p.inv.push(it);
    try { if (window.__afkAcStamp) window.__afkAcStamp(it); } catch (e) {}   
    return it;
  }
  var saveOk = function () { try { return typeof saveGame === 'function' && saveGame() === true; } catch (e) { return false; } };
  var adjustDia = function (delta) { try { var r = window.pandoraAdjustSharedDiamonds(delta) || {}; return r.ok ? { ok: true } : { ok: false, error: r.error || '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\u3002' }; } catch (e) { return { ok: false, error: '\u9f8d\u4e4b\u947d\u77f3\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002' }; } };

  var bloods = function () { try { return Math.max(0, Math.floor(Number(window.__afkBloodAcct.get()) || 0)); } catch (e) { return 0; } };
  
  function stepOf(g, useStone) {
    var mx = maxOf(g.base), up = g.asc == null && g.n < mx;
    if (g.evo != null || g.asc === 5) return null;
    if (up) return { kind: 'up', to: g.n + 1, c: costOf(g.n + 1, g.base) };
    var to = g.asc == null ? 0 : g.asc + 1, c = ascCost(to);
    if (useStone && to > 0 && stoneOf(g.base)) { c = { dia: 0, blood: 0, gold: 0, items: {}, equip: [], rate: 1, gate: false }; c.items[stoneOf(g.base)] = 1; }
    return { kind: 'asc', to: to, c: c };
  }
  function needs(c) {   
    var out = [];
    Object.keys(c.items).forEach(function (id) { out.push([(DB.items[id] || {}).n || id, invCnt(id), c.items[id]]); });
    c.equip.forEach(function (nm) { out.push([nm, Math.min(1, nameCnt(nm)), 1]); });
    if (c.dia) out.push(['\u9f8d\u4e4b\u947d\u77f3', diamonds(), c.dia]);
    if (c.blood) out.push(['\u8840\u9f8d\u947d', bloods(), c.blood]);
    if (c.gold) out.push(['\u91d1\u5e63', gold(), c.gold]);
    return out;
  }
  var lackOf = function (c) { return needs(c).filter(function (x) { return x[1] < x[2]; }).map(function (x) { return x[0] + ' ' + x[1].toLocaleString() + '/' + x[2].toLocaleString(); }); };
  
  function forge(key, opt) {
    if (!enabled()) return disabled();
    opt = opt || {};
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    var g = groups().filter(function (x) { return x.key === key; })[0];
    if (!g) return { ok: false, msg: '\u627e\u4e0d\u5230\u9019\u500b\u907a\u7269\uff0c\u53ef\u80fd\u5df2\u7d93\u88ab\u79fb\u52d5\u3002' };
    if (g.asc != null && typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) return { ok: false, msg: '\u9019\u4ef6\u907a\u7269\u6607\u83ef\u652f\u914d\u5f8c\u7121\u6cd5\u518d\u5f37\u5316\u3002' };
    var s = stepOf(g, opt.stone); if (!s) return { ok: false, msg: '\u5df2\u7d93\u662f\u6700\u9ad8\u7684\u5f37\u5316\u3002' };
    if (opt.kind && opt.kind !== s.kind) return { ok: false, msg: s.kind === 'up' ? '\u9700\u8981\u5148\u5f37\u5316\u5230 +' + maxOf(g.base) + '\u3002' : '\u9019\u4ef6\u907a\u7269\u5df2\u7d93\u5f37\u5316\u5230\u9802\uff0c\u8acb\u4f7f\u7528\u6607\u83ef\u652f\u914d\u3002' };
    var c = s.c, pass = !!opt.pass && s.kind === 'up' && c.rate < 1, miss = lackOf(c), body = bodyOf(g), mate = null, feeds = feedsOf(g, body, c.feed);
    if (c.feed && feeds.length < c.feed.k) miss.unshift(feedTxt(g, c.feed) + ' ' + feeds.length + '/' + c.feed.k);
    if (pass && invCnt(PASS.id) < 1) miss.unshift('\u5fc5\u904e\u77f3 0/1');
    if (miss.length) return { ok: false, msg: '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.join('\u3001') + '\u3002' };
    if (c.gate) {
      var ms = matesOf(g, body);
      mate = opt.mate ? ms.filter(function (m) { return m.uid === opt.mate; })[0] : ms.filter(function (m) { return m.same; })[0];
      if (!mate) return { ok: false, msg: ms.length ? '\u8acb\u5148\u9078\u64c7\u8981\u4e00\u8d77\u6295\u5165\u7684\u907a\u7269\u3002' : '\u9084\u8981\u4e00\u4ef6\u540c\u90e8\u4f4d\u7684 ' + stageTxt(g) + ' \u907a\u7269\uff08\u540c\u54c1\u968e\uff09\u3002' };
    }
    var fx = g.fx;
    if (s.kind === 'up' && s.to === fxAt(g.base) && !fx) { var ds = donorsFor(g.base); fx = ds.length ? ds[Math.floor(Math.random() * ds.length)] : null; }
    var newId = s.kind === 'up' ? makeId(g.base, s.to, fx) : makeId(g.base, g.n, fx, s.to);
    if (!ensure(newId)) return { ok: false, msg: '\u7121\u6cd5\u5efa\u7acb\u9019\u4e00\u968e\u7684\u8cc7\u6599\u3002' };
    var dust = s.kind === 'asc' && c.rate < 1 ? Math.max(0, Math.min(5, Math.floor(Number(opt.dust) || 0), invCnt(DUST))) : 0;
    var rate = pass ? 1 : Math.min(1, c.rate + 0.10 * dust), won = Math.random() < rate;
    var undoInv = snapInv(), gold0 = p.gold, pity0 = JSON.stringify(p.afkRelicPity || {}), fee0 = JSON.stringify(p.afkRelicFee || {}), paidB = 0, paidD = 0;
    var undo = function () { undoInv(); p.gold = gold0; p.afkRelicPity = JSON.parse(pity0); if (c.fee) p.afkRelicFee = JSON.parse(fee0); if (paidD) adjustDia(paidD); if (paidB) window.__afkBloodAcct.adjust(paidB); };
    if (c.dia) { var pay = adjustDia(-c.dia); if (!pay.ok) return { ok: false, msg: pay.error }; paidD = c.dia; }
    if (c.blood) { window.__afkBloodAcct.adjust(-c.blood); paidB = c.blood; }
    p.gold = gold0 - c.gold;
    var ok = Object.keys(c.items).every(function (id) { return takeId(id, c.items[id]); }) && c.equip.every(takeName) && (!dust || takeId(DUST, dust)) && (!pass || takeId(PASS.id, 1)), made = null;
    if (ok) feeds.forEach(function (it) { var n = Math.max(1, Math.floor(Number(it.cnt) || 1)), i = p.inv.indexOf(it); if (i < 0) ok = false; else if (n > 1) it.cnt = n - 1; else p.inv.splice(i, 1); });   
    if (ok && won) {
      if (mate) { var mc = Math.max(1, Math.floor(Number(mate.it.cnt) || 1)); if (mc > 1) mate.it.cnt = mc - 1; else p.inv.splice(p.inv.indexOf(mate.it), 1); }
      var tk = take(g, 1);
      if (tk.got.length < 1) ok = false;
      else { if (mate && mate.it.bnd) tk.got[0].bnd = mate.it.bnd; made = pushResult(newId, tk.got[0]); remember(newId); }
    }
    if (!ok) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    if (c.pity) { if (!p.afkRelicPity || typeof p.afkRelicPity !== 'object') p.afkRelicPity = {}; p.afkRelicPity[s.to] = won ? 0 : pityOf(s.to) + 1; }
    if (c.fee) { var fn = feeOf(s.to); if (!p.afkRelicFee || typeof p.afkRelicFee !== 'object') p.afkRelicFee = {}; p.afkRelicFee[s.to] = won ? 0 : fn + 1; }
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\uff08\u6750\u6599\u5df2\u9000\u56de\uff09\u3002' }; }
    try { if (window.__afkBloodSync) window.__afkBloodSync(); if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    var nm = (DB.items[g.base] || {}).n, asc = s.kind === 'asc';
    var msg = won ? (asc ? nm + '\u6d78\u900f\u4e86\u652f\u914d\u7684\u9ed1\u5149\uff0c\u6607\u83ef\u70ba +' + s.to + '\u3002' : '\u54c8\u746a\u5927\u5e2b\u7684\u9435\u939a\u843d\u4e0b\u6700\u5f8c\u4e00\u64ca\u2014\u2014' + nm + ' +' + s.to + '\u3002' + (s.to === fxAt(g.base) && fx && !g.fx ? '\u300c' + DB.items[fx].n + '\u300d\u7684\u529b\u91cf\u4e5f\u4e00\u4f75\u70d9\u9032\u4e86\u907a\u7269\u3002' : ''))
      : (asc ? '\u9ed1\u5149\u9000\u6563\uff0c' + nm + ' \u62d2\u7d55\u4e86\u652f\u914d\uff0c\u6750\u6599\u7528\u6389\u4e86\u3002' : '\u706b\u82b1\u7184\u6ec5\uff0c' + nm + ' \u4ecd\u505c\u5728 +' + g.n + '\uff0c\u6750\u6599' + (c.feed ? '\u548c 3 \u4ef6\u540c\u6b3e' : '') + '\u7528\u6389\u4e86\u3002') + (c.fee ? '\u4e0b\u4e00\u6b21\u591a\u6536 1 \u842c\u9f8d\u4e4b\u947d\u77f3\u3002' : '') + (c.pity ? '\u4e0b\u4e00\u6b21\u7684\u6210\u529f\u7387 ' + Math.round(costOf(s.to, g.base).rate * 100) + '%\u3002' : '');
    try { logSys('<span class="' + (won ? 'text-amber-300 font-bold' : 'text-slate-300') + '">' + msg + '</span>'); } catch (e) {}
    return { ok: true, success: won, msg: msg, rate: rate, id: won ? newId : null, uid: made && made.uid };
  }
  var stageTxt = function (g) { return g.asc != null ? '\u6607\u83ef\u652f\u914d +' + g.asc : '+' + g.n; };
  function upgrade(key, mate, pass) { return forge(key, { kind: 'up', mate: mate, pass: pass }); }
  function ascend(key, dust, stone, mate) { return forge(key, { kind: 'asc', dust: dust, stone: stone, mate: mate }); }

  
  
  
  
  var CONTEMPT = ['afk_contempt_earth', 'afk_contempt_water', 'afk_contempt_wind', 'afk_contempt_fire'];
  var DRAGON_ARMORS = ['\u53e4\u4ee3\u5730\u9f8d\u9c57\u76d4\u7532', '\u53e4\u4ee3\u6c34\u9f8d\u9c57\u76d4\u7532', '\u53e4\u4ee3\u706b\u9f8d\u9c57\u76d4\u7532', '\u53e4\u4ee3\u98a8\u9f8d\u9c57\u76d4\u7532'];
  var mingNames = null;
  function mingSet() {
    if (mingNames) return mingNames;
    var seen = {};
    Object.keys(DB.items).forEach(function (id) { var d = DB.items[id]; if (d && /^\u771f\uff0e\u51a5\u7687/.test(d.n || '') && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && !d.relic) seen[d.n] = 1; });
    mingNames = Object.keys(seen);
    return mingNames;
  }
  function ascCost(A) {
    var c = { dia: 0, blood: 0, gold: 0, items: {}, equip: [], rate: [1, 1, 0.5, 0.3, 0.1, 1][A] || 1, gate: A === 5 }, k = A || 1;
    CONTEMPT.forEach(function (id) { c.items[id] = 20 * k; });
    c.items.afk_dark_stardust = 5 * k; c.items[CRYSTAL] = 10000 * k;
    if (A === 0) { c.dia = 100000; c.items[DREAM] = 500; c.items.afk_hell_essence = 100; c.equip = DRAGON_ARMORS.concat(mingSet()); }
    else { c.dia = 10000 * A; c.blood = 1000 * A; c.items[DREAM] = 10000 * A; }
    return c;
  }
  var DUST = 'afk_dream_dust';
  var invCnt = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (s2, i) { return s2 + (i && i.id === id && !i.lock ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0) : 0; };
  var nameCnt = function (nm) { var p = P(); return p ? (p.inv || []).filter(function (i) { return i && !i.lock && DB.items[i.id] && DB.items[i.id].n === nm; }).length : 0; };
  function snapInv() { var p = P(), snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; }); return function () { p.inv = snap; snap.forEach(function (x, j) { if (x) x.cnt = cnts[j]; }); }; }
  function takeId(id, k) {
    var p = P();
    for (var i = p.inv.length - 1; i >= 0 && k > 0; i--) {
      var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c2 = Math.max(1, Math.floor(Number(it.cnt) || 1)), use = Math.min(c2, k);
      k -= use; if (c2 - use <= 0) p.inv.splice(i, 1); else it.cnt = c2 - use;
    }
    return k <= 0;
  }
  function takeName(nm) {   
    var p = P();
    var cand = p.inv.filter(function (i) { return i && !i.lock && DB.items[i.id] && DB.items[i.id].n === nm; })
      .sort(function (a, b) { return (affixScore(a) - affixScore(b)) || ((Number(a.en) || 0) - (Number(b.en) || 0)); });
    if (!cand.length) return false;
    var it = cand[0], c2 = Math.max(1, Math.floor(Number(it.cnt) || 1));
    if (c2 > 1) it.cnt = c2 - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    return true;
  }
  var dustUse = 0, stoneUse = false, passUse = false;
  var STONE = { wpn: 'afk_asc_stone_wpn', arm: 'afk_asc_stone_arm', acc: 'afk_asc_stone_acc' };
  var stoneOf = function (base) { var d = DB.items[base]; return d ? STONE[d.type] : null; };
  
  function craftStardust(times) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    times = Math.max(1, Math.floor(Number(times) || 1));
    times = Math.min(times, Math.floor(invCnt('afk_hell_essence') / 20));
    if (times < 1) return { ok: false, msg: '\u5730\u7344\u7cbe\u83ef\u4e0d\u8db3 20 \u500b\u3002' };
    var undo = snapInv();
    if (!takeId('afk_hell_essence', 20 * times)) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\u3002' }; }
    var ok = 0; for (var i = 0; i < times; i++) if (Math.random() < 0.7) ok++;
    if (ok) gainItem('afk_dark_stardust', ok, true, true);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    var msg = '\u54c8\u746a\u5927\u5e2b\u7194\u7149\u4e86 ' + (20 * times) + ' \u500b\u5730\u7344\u7cbe\u83ef\uff1a\u6210\u529f ' + ok + ' \u6b21\u3001\u5931\u6557 ' + (times - ok) + ' \u6b21\uff0c\u7372\u5f97\u81f3\u6697\u661f\u5875 × ' + ok + '\u3002';
    try { logSys('<span class="text-violet-300">' + msg + '</span>'); } catch (e) {}
    return { ok: true, made: ok, tries: times, msg: msg };
  }


  
  var TS_MATS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var EVO_MAX_EQUIP = 6;
  var equippedEvo = function (who) {
    if (!enabled()) return [];
    var out = []; var eq = (who || P() || {}).eq || {};
    Object.keys(eq).forEach(function (k) { var e = eq[k]; var d = e && DB.items[e.id]; if (d && d.relicEvo != null) out.push(d.relicEvo); });
    return out;
  };
  
  var rollFx3Id = function (base, fx) {
    var pool = donorsFor(base).filter(function (id) { return id !== fx && !/~/.test(id); });
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  };
  function evolve(key) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    var g = groups().filter(function (x) { return x.key === key; })[0];
    if (!g) return { ok: false, msg: '\u627e\u4e0d\u5230\u9019\u500b\u907a\u7269\u3002' };
    if (g.asc !== 5 || g.evo != null) return { ok: false, msg: '\u53ea\u6709\u300c+5 \u6607\u83ef\u652f\u914d\u300d\u624d\u80fd\u9032\u5316\u3002' };
    if (typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) return { ok: false, msg: '\u9019\u4ef6\u907a\u7269\u7121\u6cd5\u9032\u5316\u3002' };
    var miss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
    if (miss.length) return { ok: false, msg: '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('\u3001') };
    var bd = DB.items[g.base], evo;
    var fx3w = null;
    if (bd && bd.type === 'wpn') { evo = EVO_WPN_NONE; fx3w = rollFx3Id(g.base, g.fx); }   
    else if (bd && bd.set === 'priest') evo = 9;   
    else {
      var have = {}; equippedEvo(p).forEach(function (e) { have[e] = 1; });
      (p.inv || []).forEach(function (it) { var d = it && DB.items[it.id]; if (d && d.relicEvo != null) have[d.relicEvo] = 1; });
      var all8 = [1, 2, 3, 4, 5, 6, 7, 8];
      var pool = all8.filter(function (e) { return !have[e]; });
      if (!pool.length) pool = all8;
      evo = pool[Math.floor(Math.random() * pool.length)];
    }
    var newId = makeId(g.base, g.n, g.fx, 5, evo, fx3w);
    if (!ensure(newId)) return { ok: false, msg: '\u7121\u6cd5\u5efa\u7acb\u81f3\u9ad8\u7684\u652f\u914d\u8cc7\u6599\u3002' };
    var undo = snapInv();
    if (!TS_MATS.every(function (id) { return takeId(id, 1); })) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    var tk = take(g, 1);
    if (tk.got.length < 1) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    pushResult(newId, tk.got[0]); remember(newId);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = bd.n + '\u892a\u53bb\u51e1\u9435\u4e4b\u8ec0\uff0c\u6210\u70ba\u81f3\u9ad8\u7684\u652f\u914d' + evoTag(evo) + (fx3w ? '\uff0c\u7b2c\u4e09\u8a5e\u7db4\u7e7c\u627f\u4e86\u300c' + DB.items[fx3w].n + '\u300d' : '') + '\u3002';
    try { logSys('<span class="text-yellow-300 font-bold">' + msg + '</span>'); } catch (e) {}
    
    if (bd && bd.type === 'wpn') try { logSys('<span class="text-sky-300">\u5929\u7a7a\u88c2\u958b\u4e00\u9053\u7d30\u7e2b\uff0c\u6709\u9053\u76ee\u5149\u5ac9\u5992\u5730\u843d\u5728' + esc(bd.n) + '\u4e0a\u2026\u2026\u51b0\u51b7\u7684\u6c34\u4e4b\u9396\u5f9e\u51a5\u754c\u5782\u4e0b\uff0c\u5e2d\u7433\u7684\u5c01\u5370\u7e8f\u4e0a\u4e86\u5b83\u2014\u2014\u5b83\u73fe\u5728\u662f\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\u3002\u5e36\u5b83\u53bb\u5e2d\u7433\u795e\u6bbf\u627e\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\uff0c\u624d\u80fd\u89e3\u958b\u5c01\u5370\u3002</span>'); } catch (e) {}
    return { ok: true, id: newId, evo: evo, msg: msg };
  }
  
  var evoSet = function (p) {
    var s2 = {}, eqv = (p || P() || {}).eq || {};
    
    Object.keys(eqv).map(function (k) { var e = eqv[k], d = e && DB.items[e.id]; return d && d.relicEvo != null && !e.dimV && enabled() ? d.relicEvo : null; }).filter(function (e) { return e != null; }).forEach(function (e) { if (e === 9) [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (x) { s2[x] = 1; }); else s2[e] = 1; });
    return s2;
  };
  
  var hiForm = function (p) {
    try { var A = window.AFK_CARD_ASCENSION; if (!A || !p) return false; var keep = p._setPoly; p._setPoly = null; try { return !!A.active(p); } finally { p._setPoly = keep; } } catch (e) { return false; }
  };
  window.__afkSetBoost = function (p, setCheck) {
    var e = evoSet(p), keepForm = (e[1] || e[2] || e[3]) && hiForm(p);
    p._afkEvoFlat = null;
    if (keepForm) {
      var f = { ac: 0, hpR: 0 };
      if (e[1] && !((setCheck.kurt || 0) >= 4)) f.ac -= 4;
      if (e[2] && !((setCheck.dk || 0) >= 4)) f.ac -= 4;
      if (e[3] && !((setCheck.demon || 0) >= 4)) { f.ac -= 2; f.hpR += 5; }
      p._afkEvoFlat = f;
    } else {
      if (e[1]) setCheck.kurt = Math.max(setCheck.kurt || 0, 4);
      if (e[2]) setCheck.dk = Math.max(setCheck.dk || 0, 4);
      if (e[3]) setCheck.demon = Math.max(setCheck.demon || 0, 4);
    }
    if (e[4]) setCheck.kinglord = Math.max(setCheck.kinglord || 0, 4);
    if (e[5]) setCheck.emperor = Math.max(setCheck.emperor || 0, 5);
  };
  window.__afkAttrBoost = function (p, d) {
    if (!evoSet(p)[6]) return;
    ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (f) { d[f] = (Number(d[f]) || 0) + 30; });
  };
  if (typeof window.recomputeStats === 'function') {
    var oRecomp = window.recomputeStats;
    window.recomputeStats = function () {
      var r = oRecomp.apply(this, arguments);
      try {
        var p = P(), e = p && evoSet(p);
        if (p && !p._afkImmortalSeen && equippedEvo(p).length >= EVO_MAX_EQUIP) p._afkImmortalSeen = true;   
        if (p && p.d && p._afkEvoFlat) { p.d.ac = (Number(p.d.ac) || 0) + p._afkEvoFlat.ac; p.d.hpR = (Number(p.d.hpR) || 0) + p._afkEvoFlat.hpR; }
        if (e && p.d) {
          if (e[7]) { ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er'].forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + 50; }); p.d.ac = (Number(p.d.ac) || 0) - 50; }
          if (e[8]) RES4.forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + 100; });
        }
      } catch (e2) {}
      return r;
    };
  }
  
  if (typeof window.equipItem === 'function') {
    var oEquip = window.equipItem;
    window.equipItem = function (item) {
      var d = item && DB.items[item.id];
      if (d && d.relicEvo != null && equippedEvo().length >= EVO_MAX_EQUIP) {
        try { logSys('<span class="text-amber-300">\u81f3\u9ad8\u7684\u652f\u914d\u6700\u591a\u540c\u6642\u88dd\u5099 ' + EVO_MAX_EQUIP + ' \u4ef6\uff0c\u8acb\u5148\u5378\u4e0b\u4e00\u4ef6\u3002</span>'); } catch (e) {}
        return;
      }
      return oEquip.apply(this, arguments);
    };
  }
  
  var immortalAt = 0;
  if (typeof window.killPlayer === 'function') {
    var oKillP = window.killPlayer;
    window.killPlayer = function () {
      try {
        var t = (typeof state !== 'undefined' && state) ? state.ticks : 0;
        if (equippedEvo().length >= EVO_MAX_EQUIP && t >= immortalAt && !player.dead) {
          immortalAt = t + 300;
          player.hp = Math.max(1, player.hp > 0 ? player.hp : 1);
          try { logCombat('<span class="text-yellow-300 font-bold">\u3010\u81f3\u6697\u652f\u914d\u30fb\u5e2d\u7433\u7684\u6c38\u751f\u3011</span>\u5e2d\u7433\u7684\u624b\u652b\u4f4f\u4e86\u4f60\u5c07\u901d\u7684\u9748\u9b42\uff0c\u5c07\u5b83\u63a8\u56de\u4eba\u9593\u3002\uff0830 \u79d2\u5f8c\u53ef\u518d\u6b21\u89f8\u767c\uff09', 'heal'); } catch (e) {}
          try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oKillP.apply(this, arguments);
    };
  }

  
  function exchange(kind, arg, times) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    times = Math.max(1, Math.floor(Number(times) || 1));
    var from, to, per, nmTo, fee = 0;
    
    if (kind === 'shard') { if (['earth', 'water', 'wind', 'fire'].indexOf(arg) < 0) return { ok: false, msg: '\u672a\u77e5\u7684\u514c\u63db\u3002' }; from = 'afk_contempt_shard'; per = 100; to = 'afk_contempt_' + arg; }
    else if (kind === 'ascshard') { if (!Object.prototype.hasOwnProperty.call(STONE, arg)) return { ok: false, msg: '\u672a\u77e5\u7684\u514c\u63db\u3002' }; from = 'afk_asc_shard'; per = 100; to = STONE[arg]; }
    else if (kind === 'pass') { from = PASS.shard; per = PASS.need; to = PASS.id; fee = PASS.blood; }
    else if (kind === 'hunt') {   
      var HC = window.__afkHuntCoin; if (!HC || !HC.on()) return { ok: false, msg: '\u672a\u77e5\u7684\u514c\u63db\u3002' };
      times = Math.min(times, Math.floor(HC.have(p) / HC.TUNE.cost));
      if (times < 1) return { ok: false, msg: '\u72e9\u7375\u786c\u5e63\u4e0d\u8db3 ' + HC.TUNE.cost.toLocaleString() + ' \u679a\u3002' };
      var undoH = snapInv(), coin0 = HC.have(p); HC.add(-HC.TUNE.cost * times, p); gainItem(PASS.shard, times, true, true);
      if (!saveOk()) { undoH(); HC.add(coin0 - HC.have(p), p); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
      try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
      var mh = '\u7528 ' + (HC.TUNE.cost * times).toLocaleString() + ' \u679a\u72e9\u7375\u786c\u5e63\u63db\u5230\u5fc5\u904e\u77f3\u788e\u7247 × ' + times + '\u3002';
      try { logSys('<span class="text-amber-200">' + mh + '</span>'); } catch (e) {}
      return { ok: true, msg: mh };
    }
    else if (kind === 'cancel') {
      var cost = 10 * times;
      if (diamonds() < cost) return { ok: false, msg: '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3 ' + cost + '\u3002' };
      var pay = adjustDia(-cost); if (!pay.ok) return { ok: false, msg: pay.error };
      gainItem('afk_cancel_scroll', times, true, true);
      if (!saveOk()) { try { saveGame(); } catch (e) {} }
      try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
      var m0 = '\u5411\u54c8\u746a\u5927\u5e2b\u8cb7\u4e86\u76f8\u6d88\u8853\u5377\u8ef8 × ' + times + '\uff08' + cost + ' \u9f8d\u947d\uff09\u3002';
      try { logSys('<span class="text-emerald-300">' + m0 + '</span>'); } catch (e) {}
      return { ok: true, msg: m0 };
    } else return { ok: false, msg: '\u672a\u77e5\u7684\u514c\u63db\u3002' };
    if (!DB.items[to]) return { ok: false, msg: '\u627e\u4e0d\u5230\u514c\u63db\u76ee\u6a19\u3002' };
    times = Math.min(times, Math.floor(invCnt(from) / per));
    if (times < 1) return { ok: false, msg: (DB.items[from] || {}).n + '\u4e0d\u8db3 ' + per + ' \u500b\u3002' };
    if (fee) { times = Math.min(times, Math.floor(bloods() / fee)); if (times < 1) return { ok: false, msg: '\u8840\u9f8d\u947d\u4e0d\u8db3 ' + fee.toLocaleString() + '\u3002' }; window.__afkBloodAcct.adjust(-fee * times); }
    var undoI = snapInv(), undo = function () { undoI(); if (fee) window.__afkBloodAcct.adjust(fee * times); };
    if (!takeId(from, per * times)) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\u3002' }; }
    gainItem(to, times, true, true);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    try { if (fee && window.__afkBloodSync) window.__afkBloodSync(); if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    nmTo = DB.items[to].n;
    var msg = '\u54c8\u746a\u5927\u5e2b\u7528 ' + (per * times) + ' \u500b' + DB.items[from].n + (fee ? '\u548c ' + (fee * times).toLocaleString() + ' \u8840\u9f8d\u947d' : '') + '\u63db\u6210\u4e86 ' + nmTo + ' × ' + times + '\u3002';
    try { logSys('<span class="text-fuchsia-300">' + msg + '</span>'); } catch (e) {}
    return { ok: true, msg: msg };
  }

  
  
  
  var inHama = false;
  function relicWpnForAttr() {
    var p = P(); var it = p && p.eq && p.eq.wpn; var d = it && DB.items[it.id];
    if (!d || !d.relicPlus || d.type !== 'wpn' || d.relicPlus < 15) return null;
    return it;
  }
  function hamaAttr(ele) {
    if (!enabled()) return disabled();
    var it = relicWpnForAttr(); if (!it) return { ok: false, msg: '\u8acb\u5148\u5728\u6b66\u5668\u6b04\u88dd\u5099 +15 \u4ee5\u4e0a\u7684\u907a\u7269\u6b66\u5668\u3002' };
    if (typeof doBianAttr !== 'function') return { ok: false, msg: '\u627e\u4e0d\u5230\u5c6c\u6027\u5377\u8ef8\u529f\u80fd\u3002' };
    var d = DB.items[it.id];
    
    try { var ca = getAttrAffix(it.attr), cm = getAttrMagicProc(it); if (ca && ca.ele === ele && ca.tier >= 5 && cm && cm.star >= 3) return cm.star >= starCap(it) ? { ok: false, msg: '\u5c6c\u6027\u9b54\u6cd5\u5df2\u7d93\u662f\u6700\u9ad8\u661f\u6578\u3002' } : washOne(it, ele); } catch (e) {}
    var oRel = window.isRelic, oTrig = window.weaponHasBaseTriggeredSkill, oRender = window.renderBianAttr;
    window.isRelic = function (x) { return x === d ? false : oRel.apply(this, arguments); };
    window.weaponHasBaseTriggeredSkill = function (x) { return x === d ? false : oTrig.apply(this, arguments); };
    window.renderBianAttr = function () {};
    inHama = true;
    try { doBianAttr('wpn', ele); } finally { inHama = false; window.isRelic = oRel; window.weaponHasBaseTriggeredSkill = oTrig; window.renderBianAttr = oRender; }
    return { ok: true };
  }
  
  
  
  
  var starCap = function (it) { var d = it && DB.items[it.id]; return d && d.relicAsc != null ? 5 : 3; };
  
  
  var WASH = { 3: 0.01, 4: 0.005 };
  var washRoll = function (st, mg, pool) {   
    if (!(Math.random() < (WASH[st] || 0))) return { star: st, mg: mg, kind: null };
    var pk = pool[Math.floor(Math.random() * pool.length)].skId;
    if (pk === mg) return { star: st + 1, mg: mg, kind: 'up' };
    if (st === 3) return { star: 3, mg: pk, kind: 'change' };
    return { star: 3, mg: mg, kind: 'fall' };
  };
  function washOne(it, ele) {
    var sc = ATTR_SCROLLS[ele], pool = ATTR_MAGIC_SKILLS[ele] || [], cm = getAttrMagicProc(it);
    if (!sc || !pool.length || !cm) return { ok: false, msg: '\u627e\u4e0d\u5230\u5c6c\u6027\u5377\u8ef8\u529f\u80fd\u3002' };
    if (cm.star >= starCap(it)) return { ok: false, msg: '\u5c6c\u6027\u9b54\u6cd5\u5df2\u7d93\u662f\u6700\u9ad8\u661f\u6578\u3002' };
    if (!takeId(sc.id, 1)) return { ok: false, msg: '\u6c92\u6709' + sc.n + '\u3002' };
    var r = washRoll(cm.star, cm.skId, pool), nm = function (id) { return (DB.skills[id] && DB.skills[id].n) || id; };
    it.attrMagic = r.mg; it.attrMagicStar = r.star;
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    saveOk();
    var msg = r.kind === 'up' ? nm(r.mg) + ' \u5347\u70ba ' + '\u2605'.repeat(r.star) + '\uff01' : r.kind === 'change' ? '\u6d17\u5230\u5225\u7a2e\uff1a\u9b54\u6cd5\u63db\u6210 \u2605\u2605\u2605 ' + nm(r.mg) + '\u3002' : r.kind === 'fall' ? '\u6d17\u5230\u5225\u7a2e\uff1a' + nm(r.mg) + ' \u8dcc\u56de \u2605\u2605\u2605\u3002' : '\u6c92\u6709\u53cd\u61c9\uff08' + '\u2605'.repeat(cm.star) + ' ' + nm(cm.skId) + ' \u4e0d\u8b8a\uff09\u3002';
    try { logSys('<span class="' + (r.kind === 'up' ? 'text-yellow-300 font-bold' : r.kind ? 'text-amber-300' : 'text-slate-300') + '">\u78a7\u6069\u7528\u4e86 1 \u5f35' + esc(sc.n) + '\uff1a' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, msg: msg };
  }
  
  
  function autoAttr(target) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    var it = relicWpnForAttr(); if (!it) return { ok: false, msg: '\u8acb\u5148\u5728\u6b66\u5668\u6b04\u88dd\u5099 +15 \u4ee5\u4e0a\u7684\u907a\u7269\u6b66\u5668\u3002' };
    if (typeof getAttrAffix !== 'function' || typeof ATTR_MAGIC_SKILLS === 'undefined' || typeof ATTR_SCROLLS === 'undefined' || typeof ATTR_ELE_PREFIX === 'undefined') return { ok: false, msg: '\u627e\u4e0d\u5230\u5c6c\u6027\u5377\u8ef8\u529f\u80fd\u3002' };
    var cap = starCap(it); target = Math.max(1, Math.min(cap, Math.floor(Number(target) || cap)));
    var cur = getAttrAffix(it.attr); if (!cur) return { ok: false, msg: '\u9019\u628a\u6b66\u5668\u9084\u6c92\u6709\u5c6c\u6027\uff1a\u5148\u7528\u4efb\u4e00\u7a2e\u5c6c\u6027\u5377\u8ef8\u8ce6\u4e88\u5c6c\u6027\uff0c\u4e00\u9375\u885d\u661f\u6703\u6cbf\u7528\u90a3\u500b\u5c6c\u6027\u3002' };
    var ele = cur.ele, sc = ATTR_SCROLLS[ele], pool = ATTR_MAGIC_SKILLS[ele] || [];
    if (!sc || !pool.length) return { ok: false, msg: '\u9019\u500b\u5c6c\u6027\u6c92\u6709\u53ef\u9644\u52a0\u7684\u9b54\u6cd5\u3002' };
    var mg0 = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(it) : null;
    if (cur.tier >= 5 && mg0 && mg0.star >= target) return { ok: false, msg: '\u5df2\u7d93\u662f ' + '\u2605'.repeat(mg0.star) + '\uff0c\u4e0d\u7528\u518d\u885d\u3002' };
    var have = invCnt(sc.id); if (have < 1) return { ok: false, msg: '\u6c92\u6709' + sc.n + '\u3002' };
    var tier = cur.tier, mg = mg0 ? mg0.skId : null, star = mg0 ? mg0.star : 0, used = 0, tierUps = 0, hits = 0, resets = 0, ups = 0, falls = 0, changes = 0;
    var tier0 = tier, mgStart = mg, star0 = star;
    while (used < have && !(tier >= 5 && mg && star >= target)) {
      used++;
      if (tier < 5) { if (Math.random() < 0.07) { tier++; tierUps++; } continue; }
      if (mg && star >= 3) {   
        var w = washRoll(star, mg, pool);
        if (w.kind === 'up') ups++; else if (w.kind === 'fall') falls++; else if (w.kind === 'change') changes++;
        star = w.star; mg = w.mg; continue;
      }
      if (Math.random() < 0.01) {
        hits++;
        var pk = pool[Math.floor(Math.random() * pool.length)].skId;
        if (mg && pk === mg) star = Math.min(3, star + 1); else { if (mg) resets++; mg = pk; star = 1; }
      }
    }
    var short = 0;
    if (!used) return { ok: false, msg: '\u6c92\u6709' + sc.n + '\u3002' };
    if (!takeId(sc.id, used)) return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' };
    it.attr = ATTR_ELE_PREFIX[ele] + tier;
    if (mg) { it.attrMagic = mg; it.attrMagicStar = star; }
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    saveOk();
    try { if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    var skN = function (id) { return (DB.skills[id] && DB.skills[id].n) || id; };
    var done = tier >= 5 && mg && star >= target;
    var msg = '\u78a7\u6069\u4e00\u53e3\u6c23\u7528\u4e86 ' + used.toLocaleString() + ' \u5f35' + sc.n + '\uff1a'
      + (tierUps ? '\u5c6c\u6027\u7b2c ' + tier0 + ' \u968e \u2192 \u7b2c ' + tier + ' \u968e\uff1b' : '\u5c6c\u6027\u7b2c ' + tier + ' \u968e\uff1b')
      + (mg ? (mgStart === mg && star0 ? skN(mg) + ' ' + '\u2605'.repeat(star0) + ' \u2192 ' + '\u2605'.repeat(star) : '\u5c6c\u6027\u9b54\u6cd5 ' + skN(mg) + ' ' + '\u2605'.repeat(star)) : '\u9084\u6c92\u62bd\u5230\u5c6c\u6027\u9b54\u6cd5')
      + (hits ? '\uff08\u523b\u5370\u56de\u61c9 ' + hits + ' \u6b21' + (resets ? '\uff0c\u5176\u4e2d ' + resets + ' \u6b21\u63db\u6210\u5225\u7a2e\u9b54\u6cd5\u3001\u661f\u6578\u91cd\u4f86' : '') + '\uff09' : '')
      + (ups || falls || changes ? '\uff083 \u661f\u4ee5\u4e0a\uff1a\u5347\u661f ' + ups + ' \u6b21' + (changes ? '\u30013 \u661f\u63db\u9b54\u6cd5 ' + changes + ' \u6b21' : '') + (falls ? '\u30014 \u661f\u8dcc\u56de 3 \u661f ' + falls + ' \u6b21' : '') + '\uff09' : '')
      + (done ? '\u3002\u9054\u6210\u76ee\u6a19 ' + '\u2605'.repeat(target) + '\uff01' : '\u3002\u5377\u8ef8\u7528\u5b8c\u4e86\uff0c\u76ee\u524d ' + '\u2605'.repeat(star) + '\u3002');
    try { logSys('<span class="' + (done ? 'text-yellow-300 font-bold' : 'text-slate-300') + '">' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, done: done, used: used, tier: tier, magic: mg, star: star, msg: msg };
  }
  function askAutoAttr(target) {
    var it = relicWpnForAttr(), cur = it && typeof getAttrAffix === 'function' ? getAttrAffix(it.attr) : null;
    if (!it || !cur) { var r0 = autoAttr(target); if (!r0.ok) { try { logSys('<span class="text-red-400">' + esc(r0.msg) + '</span>'); } catch (e) {} } return refreshAttr(); }
    var sc = ATTR_SCROLLS[cur.ele], have = invCnt(sc.id);
    var msg = '\u7528' + sc.n + '\u4e00\u9375\u885d\u5230 ' + '\u2605'.repeat(target) + '\uff08' + DB.items[it.id].n + '\uff09\u3002\n'
      + (cur.tier < 5 ? '\u6703\u5148\u628a\u5c6c\u6027\u885d\u5230\u7b2c 5 \u968e\uff08\u6bcf\u5f35 7%\uff09\uff0c' : '') + '1\uff5e3 \u661f\u6bcf\u5f35 1% \u62bd\u4e00\u7a2e\u5c6c\u6027\u9b54\u6cd5\uff08\u62bd\u5230\u540c\u4e00\u7a2e +1 \u661f\u3001\u62bd\u5230\u5225\u7a2e\u5f9e 1 \u661f\u91cd\u4f86\uff09'
      + (target > 3 ? '\uff1b3 \u661f\u4ee5\u4e0a\u6539\u7528\u6d17\u7684\uff1a\u26053 \u6bcf\u5f35 1%\u3001\u26054 \u6bcf\u5f35 0.5% \u62bd\u4e00\u7a2e\uff0c\u62bd\u5230\u540c\u4e00\u7a2e +1 \u661f\uff1b\u62bd\u5230\u5225\u7a2e\u6642 \u26053 \u6703\u63db\u9b54\u6cd5\uff08\u7dad\u6301 3 \u661f\uff09\u3001\u26054 \u6703\u8dcc\u56de 3 \u661f\uff08\u9b54\u6cd5\u4e0d\u63db\uff09' : '') + '\u3002'
      + '\n\u5230\u9054\u76ee\u6a19\u6216\u5377\u8ef8\u7528\u5b8c\u5c31\u505c\uff1b\u6700\u591a\u7528\u6389\u5168\u90e8 ' + have.toLocaleString() + ' \u5f35\u3002';
    var go = function () { var r = autoAttr(target); refreshAttr(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u4e00\u9375 ' + target + ' \u661f', message: msg, okText: '\u958b\u59cb', cancelText: '\u53d6\u6d88', onOk: go });
    else if (confirm(msg)) go();
  }
  var ATTR5 = {
    fire: { n: '\u7206\u708e\u6d41\u661f\u96e8', sk: ['sk_meteor'] },
    water: { n: '\u5bd2\u51ac\u51b0\u96ea\u66b4', sk: ['sk_fire_storm', 'sk_blizzard'] },
    wind: { n: '\u9748\u9b42\u98a8\u66b4', sk: ['sk_thunder_storm', 'sk_tornado'] },
    earth: { n: '\u9677\u9663\u5ca9\u5d29', sk: ['sk_earthquake', 'sk_blaze'] }   
  };
  window.__afkAttr5 = function (target, inst, wpn, proc) {
    if (!enabled()) return;
    if (Math.random() * 100 >= 25) return;   
    var cfg = ATTR5[proc.ele]; if (!cfg) return;
    try { logCombat('<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #a21caf">\u3010' + cfg.n + '\u3011</span>\u652f\u914d\u4e4b\u529b\u81ea\u907a\u7269\u4e2d\u5954\u6e67\u800c\u51fa\u3002', 'player-special'); } catch (e) {}
    var prev = window.__afkSpellMult; window.__afkSpellMult = 1.5;
    try {
      for (var k = 0; k < 3; k++) cfg.sk.forEach(function (skId) {
        var sk = DB.skills[skId]; if (!sk) return;
        var alive = mapState.mobs.filter(function (m) { return m && m.curHp > 0 && !m._dead; });
        if (!alive.length) return;
        if (sk.target === 'all') procFreeMagicSkill(alive[0], skId, 0, false, wpn);
        else alive.forEach(function (m) { procFreeMagicSkill(m, skId, 0, true, wpn); });
      });
    } finally { window.__afkSpellMult = prev; }
    
    try { var H = window.LineageHybrid; if (H && H.addVuln) mapState.mobs.forEach(function (m) { if (m && m.curHp > 0 && !m._dead) H.addVuln(m, proc.ele, 'attr5', ATTR5_VULN); }); } catch (e) {}
  };
  var ATTR5_VULN = 0.08;
  window.__afkAttr5Text = function (ele) {
    var c = ATTR5[ele]; if (!c) return '';
    var nm = function (id) { return (DB.skills[id] && DB.skills[id].n) || id; };
    return '\u2605\u2605\u2605\u2605\u2605 \u5c6c\u6027\u9644\u52a0\u9b54\u6cd5\uff1a\u653b\u64ca\u6642 25% \u6a5f\u7387\u767c\u52d5\u3010' + c.n + '\u3011\uff08' + c.sk.map(nm).join('\uff0b') + '\u9023\u653e 3 \u8f2a\u3001\u50b7\u5bb3 ×1.5\uff1b\u6253\u5230\u7684\u6575\u4eba' + ({ fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' })[ele] + '\u5c6c\u6027\u6613\u50b7 +8%\uff0c5 \u79d2\uff09';
  };
  
  (function () {
    var hook = function () {
      var o = window.buildItemDescHTML; if (typeof o !== 'function' || o.__afkAttr5) return;
      var f = function (it) {
        var r = o.apply(this, arguments);
        try {
          if (typeof r === 'string' && it && typeof it === 'object' && r.indexOf('\u2605\u2605\u2605\u2605\u2605 \u5c6c\u6027\u9644\u52a0\u9b54\u6cd5') >= 0) {
            var mg = typeof getAttrMagicProc === 'function' ? getAttrMagicProc(it) : null;
            if (mg && mg.star >= 5) r = r.replace(/\u2605\u2605\u2605\u2605\u2605 \u5c6c\u6027\u9644\u52a0\u9b54\u6cd5\uff1a[^<]*/, window.__afkAttr5Text(mg.ele));
          }
        } catch (e) {}
        return r;
      };
      f.__afkAttr5 = true; f.__afkDL = o.__afkDL; window.buildItemDescHTML = f;
      try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
    };
    hook(); try { window.addEventListener('load', function () { setTimeout(hook, 2500); }); } catch (e) {}
  })();

  
  function statLine(d, base) {
    var b = DB.items[base], out = b.type === 'wpn' ? ['\u5c0f\u578b\uff0f\u5927\u578b\u50b7\u5bb3 ' + d.dmgS + '\uff0f' + d.dmgL] : ['\u9632\u79a6 ' + (-(d.ac || 0)) + '\u3001\u9b54\u6cd5\u9632\u79a6 ' + (d.mr || 0)];
    ['er', 'dr', 'hpR', 'mpR'].forEach(function (f) { if ((d[f] || 0) !== (b[f] || 0)) out.push(f + ' ' + (b[f] || 0) + '\u2192' + d[f]); });
    if ((d.resFire || 0) !== (b.resFire || 0) && !d.relicFxRes) out.push('\u56db\u5c6c\u6027\u6297\u6027 +' + ((d.resFire || 0) - (b.resFire || 0)));
    if (d.highestAttrPlus && d.highestAttrPlus !== b.highestAttrPlus && d.highestAttrPlus !== true) out.push('\u4e3b\u5c6c\u6027\u5f37\u5316 +' + d.highestAttrPlus);
    if (d.fireNullifyTicks) out.push(d.fireNullifyTicks <= 1 ? '\u706b\u7130\u5316\u89e3\uff1a\u5b8c\u5168\u514d\u75ab' : '\u706b\u7130\u5316\u89e3\u6bcf ' + d.fireNullifyTicks / 10 + ' \u79d2');
    if (b.type === 'wpn') WHITE.forEach(function (f) { if (typeof b[f] === 'number' && b[f] !== 0 && d[f] !== b[f]) out.push(f + ' ' + b[f] + '\u2192' + d[f]); });
    Object.keys(b).forEach(function (f) {
      var v = b[f];
      if (typeof v === 'number' && RATE_TOP.test(f) && d[f] !== v) out.push(f + ' ' + v + '%\u2192' + d[f] + '%');
      else if (v && typeof v === 'object' && /^proc/.test(f)) {
        if (d[f] && typeof v.rate === 'number' && d[f].rate !== v.rate) out.push(f + ' ' + v.rate + '%\u2192' + d[f].rate + '%');
        else if (d[f] && typeof v.pct === 'number' && d[f].pct !== v.pct) out.push(f + ' ' + v.pct + '%\u2192' + d[f].pct + '%');
      }
    });
    if (d.relicBleedBonus) out.push('\u51fa\u8840 20%\u2192' + (20 + d.relicBleedBonus) + '%');
    return out.join('\u3001');
  }
  var LABEL = { er: '\u9060\u8ddd\u8ff4\u907f', dr: '\u50b7\u5bb3\u6e1b\u514d', hpR: '\u751f\u547d\u81ea\u7136\u6062\u5fa9', mpR: '\u9b54\u529b\u81ea\u7136\u6062\u5fa9', hit: '\u8fd1\u8ddd\u547d\u4e2d', dmgBonus: '\u8fd1\u8ddd\u50b7\u5bb3', bowHit: '\u9060\u8ddd\u547d\u4e2d', bowDmg: '\u9060\u8ddd\u50b7\u5bb3', magicHit: '\u9b54\u6cd5\u547d\u4e2d', mdmg: '\u9b54\u6cd5\u50b7\u5bb3', extraDmg: '\u984d\u5916\u50b7\u5bb3',
    str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b', mr: '\u9b54\u6cd5\u9632\u79a6', extraMp: '\u984d\u5916\u9b54\u529b',
    comboRate: '\u9023\u64ca\u7387', pierceChance: '\u7a7f\u900f\u7387', procRateBase: '\u6280\u80fd\u89f8\u767c\u7387', procPoison: '\u4e2d\u6bd2\u7387', procStatusSkill: '\u7570\u5e38\u89f8\u767c\u7387', procBonusDmg: '\u8ffd\u52a0\u50b7\u5bb3\u7387', procBurn: '\u707c\u71d2\u7387', procPoisonPct: '\u5287\u6bd2\u7387', dblStrikeRate: '\u96d9\u91cd\u7834\u58de\u7387', missGrazeRate: '\u64e6\u50b7\u7387', heavyRatePct: '\u91cd\u64ca\u7387', windSpellProcRate: '\u98a8\u7cfb\u6cd5\u8853\u89f8\u767c\u7387', procFireSkillRate: '\u706b\u7cfb\u6cd5\u8853\u89f8\u767c\u7387', procPoisonRate: '\u4e2d\u6bd2\u7387' };
  var pretty = function (s) { return s.replace(/([a-zA-Z]+)(?= )/g, function (k) { return LABEL[k] || k; }); };

  
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var layer = null;
  function css() {
    if (document.getElementById('rp-css')) return;
    var st = document.createElement('style'); st.id = 'rp-css';
    st.textContent = [
      '.rp-open{display:block;width:100%;margin:0 0 12px;padding:9px 12px;border:1px solid #b45309;border-radius:9px;background:linear-gradient(135deg,#3b2105,#6b3a0a);color:#fde68a;font-weight:800;font-size:14px;cursor:pointer;font-family:inherit}',
      '.rp-open:hover{filter:brightness(1.15)}',
      '#rp-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9700;background:rgba(2,6,23,.72);display:none;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;font-size:14px;line-height:1.65}',
      '.rp-box{width:min(760px,100%);max-height:100%;min-height:0;display:flex;flex-direction:column;background:#0b1220;border:2px solid #b45309;border-radius:14px;overflow:hidden;color:#e2e8f0;box-shadow:0 22px 60px rgba(0,0,0,.75)}',
      '.rp-head{display:flex;flex-wrap:wrap;flex-shrink:0;align-items:center;gap:10px;padding:11px 14px;background:#1c1206;border-bottom:1px solid #78350f;font-weight:800;font-size:17px;color:#fcd34d}',
      '.rp-head .rp-bal{margin-left:auto;font-weight:600;font-size:13px;color:#e2e8f0}',
      '.rp-x{border:0;background:#334155;color:#e2e8f0;border-radius:6px;min-width:40px;min-height:40px;padding:2px 10px;cursor:pointer;font-size:18px}',
      '.rp-content{min-height:0;overflow-y:auto;overscroll-behavior:contain}',
      '.rp-rule{padding:8px 14px;font-size:13px;color:#cbd5e1;border-bottom:1px solid #1e293b;line-height:1.7;flex-shrink:0}',
      '.rp-rule summary{cursor:pointer;font-weight:700;color:#fde68a}.rp-rule p{margin:8px 0}',
      '.rp-list{padding:8px 10px}',
      '.rp-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:8px;border:1px solid #1e293b;border-radius:9px;margin-bottom:6px;background:#0f172a}',
      '.rp-row img{width:36px;height:36px;image-rendering:pixelated;flex:0 0 auto}',
      '.rp-eqtag{display:inline-block;font-size:11.5px;font-weight:700;color:#fde68a;border:1px solid rgba(253,230,138,.55);border-radius:3px;padding:0 5px;margin-left:4px;vertical-align:1px}.rp-mid{flex:1 1 180px;min-width:0}.rp-nm{font-weight:800;color:#67e8f9}.rp-sub{font-size:13px;color:#94a3b8;margin-top:2px;overflow-wrap:break-word}',
      '.rp-go{flex:0 1 auto;max-width:100%;min-height:40px;padding:6px 10px;border-radius:8px;border:1px solid #b45309;background:#78350f;color:#fef3c7;font-weight:800;cursor:pointer;font-size:13px;white-space:normal}',
      '.rp-go[disabled]{opacity:.45;cursor:not-allowed}',
      '.rp-empty{padding:30px;text-align:center;color:#64748b}',
      '.rp-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 14px;border-bottom:1px solid #1e293b;font-size:13px;color:#cbd5e1}',
      '.rp-tools button,.rp-tools select{font:inherit;min-height:40px;max-width:100%;padding:4px 10px;border-radius:7px;border:1px solid #6d28d9;background:#2e1065;color:#ede9fe;cursor:pointer}',
      '.rp-tools select{font-size:16px}.rp-tools input[type=checkbox]{min-width:18px;min-height:18px}',
      '.rp-tools button[disabled]{opacity:.45;cursor:not-allowed}',
      '.rp-asc{border-color:#a21caf!important;background:#4a044e!important;color:#fae8ff!important}',
      '.rp-miss{color:#fca5a5}',
      '#rp-modal.rp-embed{position:static;inset:auto;background:none;padding:0;z-index:auto;display:block}',
      '.rp-embed .rp-box{width:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:transparent;font-size:14px}',
      '.rp-embed .rp-head{background:transparent;border-bottom:1px solid #334155;padding:4px 2px 8px;font-size:15px}',
      '.rp-embed .rp-x{display:none}',
      '.rp-embed .rp-content{overflow:visible}',
      '.rp-embed .rp-rule{font-size:14px;color:#cbd5e1;padding:8px 2px}',
      '.rp-embed .rp-tools{font-size:14px;padding:8px 2px}',
      '.rp-embed .rp-sub{font-size:13px}.rp-embed .rp-nm{font-size:15px}',
      '.rp-embed .rp-list{overflow:visible;padding:8px 0}',
      '.rp-mate{font-size:16px;min-height:40px;max-width:100%;padding:4px 8px;border-radius:7px;border:1px solid #b45309;background:#1c1206;color:#fde68a}',
      '.rp-autobar,.rp-batch{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.rp-autobar{padding:8px 2px;border-bottom:1px solid #1e293b}.rp-batch{flex:1 1 100%;padding-top:8px;border-top:1px dashed #334155}',
      '.rp-autobar .rp-sub{flex:1 1 100%;margin:0}.rp-autobar select,.rp-batch select{font-size:16px;min-height:40px;max-width:100%;padding:4px 8px;border-radius:7px;border:1px solid #b45309;background:#1c1206;color:#fde68a}',
      '.rp-chk{display:inline-flex;gap:6px;align-items:center;cursor:pointer;min-height:40px}.rp-chk input{min-width:18px;min-height:18px}',
      '.rp-bgo{min-height:40px;padding:6px 14px;border-radius:8px;border:1px solid #b45309;background:#78350f;color:#fef3c7;font-weight:800;cursor:pointer;font-size:13px;font-family:inherit}.rp-bgo[disabled]{opacity:.45;cursor:not-allowed}.rp-bnote{font-size:13px;color:#fca5a5}'
    ].join('\n');
    document.head.appendChild(st);
  }
  
  var ui = { filter: 'all', q: '', sel: '', more: 0, mate: '' }, PAGE = 60;
  var KIND_N = { all: '\u5168\u90e8', wpn: '\u6b66\u5668', arm: '\u9632\u5177', acc: '\u98fe\u54c1' };
  function build() {
    css(); if (window.__afkNpcKit) window.__afkNpcKit.css();
    var m = document.createElement('div'); m.id = 'rp-modal';
    m.innerHTML = '<div class="rp-box" role="dialog" aria-modal="true" aria-label="\u54c8\u746a\u5927\u5e2b\u30fb\u907a\u7269\u5f37\u5316"><div class="rp-head">\ud83d\udd28 \u54c8\u746a\u5927\u5e2b\u30fb\u907a\u7269\u5f37\u5316<span class="rp-bal" id="rp-bal"></span><button class="rp-x" type="button" id="rp-x" aria-label="\u95dc\u9589\u907a\u7269\u5f37\u5316">\u2715</button></div>'
      + '<div class="rp-content afk-ax"><p class="ax-lore">\u300c\u540c\u6e90\u7684\u907a\u7269\u6703\u4e92\u76f8\u547c\u559a\u3002\u628a\u5b83\u5011\u4ea4\u7d66\u7210\u706b\uff0c\u8b93\u6c89\u7761\u7684\u529b\u91cf\u9192\u4f86\u5427\u3002\u300d\u2014\u2014\u54c8\u746a</p><div id="rp-mats"></div><details class="rp-rule"><summary>\u5f37\u5316\u8207\u6607\u83ef\u8aaa\u660e</summary>'
      + '<div class="rp-doc">'
      + '<table class="rp-tbl"><thead><tr><th>\u76ee\u6a19</th><th>\u6750\u6599</th><th>\u6210\u529f\u7387</th></tr></thead><tbody>'
      + '<tr><td>+1\uff5e+5</td><td>\u5e2d\u7433\u7d50\u6676\u3001\u9f8d\u4e4b\u947d\u77f3\u3001\u91d1\u5e63</td><td>100\uff0f80\uff0f60\uff0f40\uff0f100%</td></tr>'
      + '<tr><td>+6\uff5e+10</td><td>\u518d\u52a0\u54c1\u8cea\u7d05\u3001\u85cd\u3001\u7da0\u5bf6\u77f3\u3001\u5922\u8277\u7d50\u6676</td><td>80\uff0f70\uff0f60\uff0f50\uff0f100%</td></tr>'
      + '<tr><td>+11\uff5e+15</td><td>\u5e2d\u7433\u7d50\u6676\u3001\u9f8d\u4e4b\u947d\u77f3\u3001\u91d1\u5e63\u3001\u5922\u8277\u7d50\u6676\u3001\u56db\u7a2e\u6ec5\u9b54\u8511\u8996\u6c34\u6676</td><td>10% \u8d77<small>\u540c\u4e00\u7d1a\u6bcf\u5931\u6557\u4e00\u6b21 +2%\uff0c\u6700\u9ad8 50%</small></td></tr>'
      + '<tr><td>\u98fe\u54c1 +1\uff5e+5</td><td>\u6b66\u5668\u3001\u9632\u5177 +6\uff5e+10 \u7684\u6750\u6599</td><td>80\uff0f70\uff0f60\uff0f50\uff0f100%</td></tr>'
      + '<tr><td>\u98fe\u54c1 +6\uff5e+10</td><td>\u518d\u52a0 3 \u4ef6\u540c\u6b3e\u98fe\u54c1</td><td>80\uff0f70\uff0f60\uff0f50\uff0f100%</td></tr>'
      + '</tbody></table>'
      + '<p class="rp-fee">\u6b66\u5668\u3001\u9632\u5177 +5\u3001+10\u3001+15\uff0c\u98fe\u54c1 +5 \u548c\u6607\u83ef\u652f\u914d +5\uff0c\u53e6\u5916\u8981\u4e00\u4ef6\u540c\u90e8\u4f4d\u3001\u540c\u5f37\u5316\u3001\u540c\u54c1\u968e\u7684\u907a\u7269\u3002\u5931\u6557\u53ea\u6263\u6750\u6599\uff0c\u5169\u4ef6\u907a\u7269\u90fd\u7559\u8457\u3002<br>\u98fe\u54c1 +6\uff5e+10 \u8981 3 \u4ef6\u540c\u6b3e\uff08+6 \u7528 +1\u3001+7 \u7528 +2\uff0c\u4f9d\u6b64\u985e\u63a8\uff09\uff0c\u5931\u6557\u4e5f\u6703\u7528\u6389\uff0c\u800c\u4e14\u540c\u4e00\u7d1a\u4e0b\u4e00\u6b21\u591a\u6536 1 \u842c\u9f8d\u4e4b\u947d\u77f3\u3002\u98fe\u54c1\u6700\u9ad8 +10\u3002</p>'
      + '<dl class="rp-dl">'
      + '<dt>\u80fd\u529b\u6210\u9577</dt><dd>\u6b66\u5668\u6bcf +1\uff1a\u5c0f\u578b\uff0f\u5927\u578b\u50b7\u5bb3\u5404 +1\uff0c\u6bcf +3 \u539f\u6709\u80fd\u529b\u5404 +1\u3002\u9632\u5177\u3001\u98fe\u54c1\u6bcf +1\uff1a\u9632\u79a6 \u22121\u3001\u9b54\u6cd5\u9632\u79a6 +1\uff1b\u6bcf +3 \u9060\u8ddd\u8ff4\u907f +1\uff1b\u6bcf +5 \u50b7\u5bb3\u6e1b\u514d +1\u3002\u5404\u4ef6\u7684\u5c08\u5c6c\u968e\u6bb5\u6578\u503c\u512a\u5148\uff0c\u5b8c\u6574\u6548\u679c\u898b\u5c0f\u767e\u79d1\u300c\u907a\u7269\u9032\u968e\u300d\u3002</dd>'
      + '<dt>\u7b2c\u4e8c\u8a5e\u7db4</dt><dd>\u6b66\u5668\u3001\u9632\u5177 +10\uff1b\u98fe\u54c1 +5\u3002\u96a8\u6a5f\u62bd\u540c\u90e8\u4f4d\u53e6\u4e00\u4ef6\u907a\u7269\uff0c\u7e7c\u627f\u5b83\u539f\u59cb\u7279\u6548\u4e2d\u6c92\u91cd\u8907\u7684\u6b04\u4f4d\uff1b\u6c92\u6709\u53ef\u7e7c\u627f\u7684\u6548\u679c\u6642\uff0c\u6539\u7d66\u56db\u5c6c\u6027\u6297\u6027\u5404 +3\u3002</dd>'
      + '<dt>\u6607\u83ef\u652f\u914d</dt><dd>\u6b66\u5668\u3001\u9632\u5177 +15\uff0c\u98fe\u54c1 +10 \u5f8c\u958b\u653e\u3002\u6bcf +1\uff1a\u6b66\u5668\u5927\u5c0f\u578b\u50b7\u5bb3\u5404 +10\u3001\u539f\u6709\u80fd\u529b\u5404 +5\uff1b\u9632\u5177\u3001\u98fe\u54c1\u516d\u9805\u80fd\u529b\u5404 +1\u3001\u9632\u79a6 \u22121\u3001\u9b54\u6cd5\u9632\u79a6\uff0f\u9060\u8ddd\u8ff4\u907f\uff0f\u6e1b\u50b7\u5404 +1\u3001\u56db\u5c6c\u6027\u6297\u6027\u5404 +2\uff1b\u9632\u5177\u53e6\u52a0\u751f\u547d\u3001\u9b54\u529b\u81ea\u7136\u6062\u5fa9\u5404 50\u3002</dd>'
      + '<dt>\u6ce8\u610f</dt><dd>\u53ea\u7528\u80cc\u5305\u88e1\u672a\u9396\u5b9a\u7684\u907a\u7269\u8207\u6750\u6599\uff1b\u7a7f\u6234\u4e2d\u3001\u5009\u5eab\u5167\u6216\u4e0a\u9396\u7684\u4e0d\u5217\u5165\u3002\u7b2c 029 \u4ef6\u6607\u83ef\u5f8c\u5373\u9054\u7d42\u968e\uff1bGM \u6e2c\u8a66\u9053\u5177\u4e0d\u80fd\u5408\u6210\u3002</dd>'
      + '</dl></div></details>'
      + '<p style="margin:6px 0 10px;padding:8px 10px;border:1px solid #f59e0b;border-radius:8px;background:rgba(120,53,15,.35);color:#fde68a;font-size:14px;line-height:1.5">\u26a0\ufe0f \u8acb\u52ff\u62ff\u50ad\u5175\u8eab\u4e0a\u7684\u88dd\u5099\u4f86\u5f37\u5316\u3002\u8981\u5f37\u5316\u50ad\u5175\u7684\u907a\u7269\uff0c\u8acb\u5148\u5207\u63db\u5230\u90a3\u4f4d\u50ad\u5175\u7684\u89d2\u8272\uff0c\u518d\u4f86\u627e\u54c8\u746a\u5927\u5e2b\u3002</p><div class="ax-h">\u2460 \u9078\u64c7\u907a\u7269</div><div class="rp-list" id="rp-list"></div>'
      + '<div class="ax-h">\u2461 \u7194\u7149\u8207\u514c\u63db</div><div class="rp-svc" id="rp-tools"></div></div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    document.getElementById('rp-x').onclick = close;
    var listEl = document.getElementById('rp-list'), qT = 0;
    listEl.addEventListener('click', function (e) {
      var f = e.target.closest('[data-rpf]'); if (f) { ui.filter = f.getAttribute('data-rpf'); ui.more = 0; render(); return; }
      if (e.target.closest('[data-rpmore]')) { ui.more++; render(); return; }
      var pk = e.target.closest('[data-rppick]'); if (pk) { ui.sel = pk.getAttribute('data-rppick'); render(); return; }
      var b = e.target.closest('.rp-go'); if (!b || b.disabled) return;
      if (b.classList.contains('rp-evo')) askEvo(b.getAttribute('data-k'));
      if (b.classList.contains('rp-fx3')) askFx3(b.getAttribute('data-k'));
      else if (!b.classList.contains('rp-evo')) ask(b.getAttribute('data-k'));
    });
    listEl.addEventListener('change', function (e) {
      var t = e.target;
      if (t.id === 'rp-mate') { ui.mate = t.value; render(); }
    });
    listEl.addEventListener('input', function (e) {
      if (e.target.id !== 'rp-q') return;
      ui.q = e.target.value; ui.more = 0; clearTimeout(qT);
      qT = setTimeout(function () { render(); var q = document.getElementById('rp-q'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e2) {} } }, 250);
    });
    document.getElementById('rp-tools').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-rpsvc]'); if (!b || b.disabled) return;
      var v = b.getAttribute('data-rpsvc').split(':'), r;
      if (v[0] === 'craft') r = craftStardust(Number(v[1]));
      else if (v[0] === 'ex') r = exchange(v[1], v[2] || null, Number(v[3]) || 1);
      if (r && !r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e2) {} }
      render();
    });
    document.getElementById('rp-tools').addEventListener('change', function (e) { if (e.target.id === 'rp-dust') { dustUse = Number(e.target.value) || 0; render(); } if (e.target.id === 'rp-stone') { stoneUse = !!e.target.checked; render(); } if (e.target.id === 'rp-pass') { passUse = !!e.target.checked; render(); } });
  }
  
  function info(g) {
    var bd = DB.items[g.base], cur = DB.items[makeId(g.base, g.n, g.fx, g.asc)] || bd;
    var st = stepOf(g, stoneUse), btn, ascTxt = '', label = '', ready = false, nextTxt = '';
    var A = g.asc == null ? 0 : g.asc + 1;
    if (g.asc != null && typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) {
        btn = '<button class="rp-go" disabled>\u5df2\u9054\u7d42\u968e</button>'; label = '\u5df2\u9054\u7d42\u968e';
        ascTxt = '<div class="rp-sub">\u9019\u4ef6\u907a\u7269\u6607\u83ef\u652f\u914d\u5f8c\u5373\u9054\u7d42\u968e\uff0c\u6c92\u6709\u5f8c\u7e8c\u5f37\u5316\u3002</div>';
      }
      else if (A > 5 && g.evo != null) {
        var lk = fx3Lock(g), f3m = TS_MATS.filter(function (id) { return invCnt(id) < 1; }).length || invCnt('afk_dark_stardust') < FX3_COST.stardust;
        ready = !lk && !f3m; label = lk ? '\u81f3\u9ad8\u7684\u652f\u914d' : (g.fx3 ? '\u91cd\u62bd\u7b2c\u4e09\u8a5e\u7db4' : '\u62bd\u7b2c\u4e09\u8a5e\u7db4');
        if (!lk && f3m) { var f3l = TS_MATS.filter(function (id) { return invCnt(id) < 1; }).map(function (id) { return (DB.items[id] || {}).n || id; }); if (invCnt('afk_dark_stardust') < FX3_COST.stardust) f3l.push('\u81f3\u6697\u661f\u5875 ' + invCnt('afk_dark_stardust') + '/' + FX3_COST.stardust); label += '\uff5c\u7f3a ' + f3l.join('\u3001'); }
        btn = lk ? '<button class="rp-go" disabled>\u81f3\u9ad8\u7684\u652f\u914d<br><span style="font-weight:600;font-size:13px">' + esc(EVO[g.evo] || '\u7b2c\u4e09\u8a5e\u7db4') + '</span></button>'
          : '<button class="rp-go rp-fx3" type="button" data-k="' + esc(g.key) + '"' + (f3m ? ' disabled' : '') + '>' + (g.fx3 ? '\u91cd\u62bd' : '\u62bd\u53d6') + '<br><span style="font-weight:600;font-size:13px">\u7b2c\u4e09\u8a5e\u7db4</span></button>';
        ascTxt = '<div class="rp-sub" style="color:#fde047">\u81f3\u9ad8\u7684\u652f\u914d' + esc(evoTag(g.evo)) + (g.fx3 ? '\uff1b\u7b2c\u4e09\u8a5e\u7db4\uff1a' + esc((DB.items[g.fx3] || {}).n || g.fx3) : '') + '</div>'
          + '<div class="rp-sub">' + (lk ? esc(lk) : '\u7b2c\u4e09\u8a5e\u7db4\uff1a\u6d88\u8017\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5404 1\u3001\u81f3\u6697\u661f\u5875 ' + FX3_COST.stardust + '\uff08\u81f3\u6697\u661f\u5875 ' + invCnt('afk_dark_stardust') + '\uff09') + '</div>';
      }
      else if (A > 5) {
        var evMiss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
        ready = !evMiss.length; label = '\u9032\u5316\uff1a\u81f3\u9ad8\u7684\u652f\u914d' + (evMiss.length ? '\uff5c\u7f3a ' + evMiss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('\u3001') : '');
        btn = '<button class="rp-go rp-evo" type="button" data-k="' + esc(g.key) + '"' + (evMiss.length ? ' disabled' : '') + '>\u9032\u5316<br><span style="font-weight:600;font-size:13px">\u81f3\u9ad8\u7684\u652f\u914d 100%</span></button>';
        ascTxt = '<div class="rp-sub" style="color:#fde047">\u9032\u5316\uff1a\u96a8\u6a5f\u7372\u5f97\u4e00\u7a2e\u81f3\u9ad8\u7684\u652f\u914d\u7279\u6548\uff08' + (bd.type === 'wpn' ? '\u6b66\u5668\u6c92\u6709\u516b\u7a2e\u7279\u6548\uff0c\u6539\u6210\u9032\u5316\u6642\u76f4\u63a5\u9644\u4e0a\u300c\u7b2c\u4e09\u8a5e\u7db4\u300d\uff1a\u96a8\u6a5f\u7e7c\u627f\u53e6\u4e00\u4ef6\u907a\u7269\u7684\u80fd\u529b\uff0c\u4e4b\u5f8c\u53ef\u5728\u9019\u88e1\u91cd\u6d17\uff1b\u9032\u5316\u5f8c\u6703\u88ab\u5e2d\u7433\u5c01\u5370\u6210\u300c\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\uff0c\u8981\u5230\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u89e3\u958b' : '\u514b\u7279\uff0f\u6b7b\u4ea1\u9a0e\u58eb\uff0f\u60e1\u9b54\uff0f\u56db\u5927\u8ecd\u738b\uff0f\u771f\uff0e\u51a5\u7687\u5957\u88dd\u3001\u5168\u80fd\u529b +30\u3001\u9762\u677f\u80fd\u529b +50\u3001\u56db\u5c6c\u6027\u6297\u6027 +100\uff0c\u4e0d\u8ddf\u4f60\u5df2\u6709\u7684\u91cd\u8907') + '\uff09' + '</div>'
          + '<div class="rp-sub">\u9700\u8981\uff1a' + TS_MATS.map(function (id) { var h = invCnt(id); return '<span class="' + (h ? '' : 'rp-miss') + '">' + esc((DB.items[id] || {}).n || id) + ' ' + h + '/1</span>'; }).join('\u3001') + '</div>';
      }
      else {
        var c = st.c, up = st.kind === 'up', ps = up && passUse && c.rate < 1, rate = ps ? 1 : Math.min(1, c.rate + (!up && c.rate < 1 ? 0.1 * dustUse : 0)), mates = c.gate ? matesOf(g, bodyOf(g)) : [], miss = lackOf(c), fd = c.feed ? feedsOf(g, bodyOf(g), c.feed).length : 0;
        if (ps && invCnt(PASS.id) < 1) miss.unshift('\u5fc5\u904e\u77f3 0/1');
        if (c.feed && fd < c.feed.k) miss.unshift(feedTxt(g, c.feed) + ' ' + fd + '/' + c.feed.k);
        var pickM = mates.filter(function (m) { return m.uid === ui.mate; })[0] || mates.filter(function (m) { return m.same; })[0] || null;
        if (c.gate && !mates.length) miss.unshift('\u540c\u90e8\u4f4d\u7684 ' + stageTxt(g) + ' \u907a\u7269'); 
        ready = !miss.length; label = (up ? '\u5f37\u5316 +' : '\u6607\u83ef\u652f\u914d +') + st.to + (miss.length ? '\uff5c\u7f3a ' + miss.join('\u3001') : '');
        btn = '<button class="rp-go' + (up ? '' : ' rp-asc') + '" type="button" data-k="' + esc(g.key) + '"' + (miss.length || c.gate && !pickM ? ' disabled' : '') + '>' + (up ? '\u5f37\u5316 +' : '\u6607\u83ef\u652f\u914d +') + st.to + '<br><span style="font-weight:600;font-size:13px">\u6210\u529f\u7387 ' + Math.round(rate * 100) + '%</span></button>';
        var need = needs(c).map(function (x) { return '<span class="' + (x[1] >= x[2] ? '' : 'rp-miss') + '">' + esc(x[0]) + ' ' + x[1].toLocaleString() + '/' + x[2].toLocaleString() + '</span>'; });
        if (ps) need.push('<span class="' + (invCnt(PASS.id) ? '' : 'rp-miss') + '">\u5fc5\u904e\u77f3 ' + invCnt(PASS.id) + '/1</span>');
        if (c.feed) need.push('<span class="' + (fd >= c.feed.k ? '' : 'rp-miss') + '">' + esc(feedTxt(g, c.feed)) + ' ' + fd + '/' + c.feed.k + '</span>');
        if (c.gate && !mates.length) need.push('<span class="rp-miss">\u540c\u90e8\u4f4d\u3001\u540c\u54c1\u968e\u7684 ' + stageTxt(g) + ' \u907a\u7269 0/1</span>');
        ascTxt = '<div class="rp-sub">\u9700\u8981\uff1a' + need.join('\u3001') + '</div>';
        if (mates.length) ascTxt += '<div class="rp-sub"><label for="rp-mate">\u4e00\u8d77\u6295\u5165\uff1a</label><select id="rp-mate" class="rp-mate">' + (pickM ? '' : '<option value="">\u8acb\u9078\u64c7</option>') + mates.slice(0, 60).map(function (m) { return '<option value="' + esc(m.uid) + '"' + (m === pickM ? ' selected' : '') + '>' + esc(DB.items[m.base].n + ' ' + stageTxt(g) + (affixScore(m.it) ? '\uff08\u6709\u8a5e\u7db4\uff09' : '')) + '</option>'; }).join('') + '</select></div>';
        if (up) nextTxt = '\u4e0b\u4e00\u7d1a\uff1a' + pretty(statLine(DB.items[makeId(g.base, st.to, g.fx)] || buildDef(g.base, st.to, g.fx), g.base)) + (st.to === fxAt(g.base) && !g.fx ? '\u3001\u7372\u5f97\u7b2c\u4e8c\u8a5e\u7db4\uff08\u96a8\u6a5f\u540c\u90e8\u4f4d\u907a\u7269\u7279\u6548\uff09' : '');
        else ascTxt = '<div class="rp-sub" style="color:#f0abfc">\u6607\u83ef\u652f\u914d +' + A + '\uff1a' + esc(pretty(statLine(buildDef(g.base, g.n, g.fx, A), g.base))) + '</div>' + ascTxt;
      }
    return { bd: bd, cur: cur, btn: btn, ascTxt: ascTxt, nextTxt: nextTxt, label: label, ready: ready };
  }
  var gName = function (g, bd) { return g.asc != null ? '+' + g.asc + ' ' + esc(bd.n) + '\u6607\u83ef\u652f\u914d' : (g.n ? '+' + g.n + ' ' : '') + esc(bd.n); };
  var gImg = function (bd) { var img = ''; try { img = getIconUrl(bd); } catch (e) {} return img; };
  function render() {
    var K = window.__afkNpcKit;
    var bal = document.getElementById('rp-bal'); if (bal) bal.innerHTML = '';
    var mats = document.getElementById('rp-mats');
    if (mats && K) mats.innerHTML = K.matBar([{ img: 'assets/icons/items/\u9f8d\u4e4b\u947d\u77f3.png', n: '\u9f8d\u4e4b\u947d\u77f3', v: diamonds() }, { img: 'assets/icons/items/\u91d1\u5e63.png', n: '\u91d1\u5e63', v: gold() }, CRYSTAL, 'afk_dark_stardust', DUST, STONE.wpn, STONE.arm, STONE.acc, PASS.id]);
    var tools = document.getElementById('rp-tools');
    if (tools && K) {
      var ess = invCnt('afk_hell_essence'), dustHave = invCnt(DUST);
      if (dustUse > Math.min(5, dustHave)) dustUse = Math.min(5, dustHave);
      var opts = ''; for (var di = 0; di <= Math.min(5, dustHave); di++) opts += '<option value="' + di + '"' + (di === dustUse ? ' selected' : '') + '>\u5922\u57df\u5875 ' + di + ' \u9846</option>';
      var shard = invCnt('afk_contempt_shard'), ascS = invCnt('afk_asc_shard'), cancel = invCnt('afk_cancel_scroll');
      var ico = function (id) { return DB.items[id] ? K.itemIco(id) : K.icoTag('', '', false); };
      var ps10 = invCnt(PASS.shard), HC = window.__afkHuntCoin, coin = HC && HC.on() ? HC.have(P()) : -1;
      tools.innerHTML = (coin < 0 ? [] : [
        { ico: K.icoTag('assets/icons/items/\u91d1\u5e63.png', '', false), name: '\u72e9\u7375\u786c\u5e63', color: '#fde68a', desc: '\u6253\u5012\u602a\u7269\u5c31\u6703\u5f97\u5230\uff0c\u602a\u7269\u7b49\u7d1a\u8d8a\u9ad8\u8d8a\u591a\uff0c\u9996\u9818\u7d66 20 \u500d\u30021,000 \u679a\u63db 1 \u500b\u5fc5\u904e\u77f3\u788e\u7247\u3002',
          req: K.reqTxt(coin, HC.TUNE.cost, '\u72e9\u7375\u786c\u5e63'), btns: [1, 10, 100].map(function (n) { return ['ex:hunt::' + n, '\u63db ' + n + ' \u500b', coin >= HC.TUNE.cost * n]; }) }
      ]).concat([
        { ico: ico(PASS.id), name: '\u5fc5\u904e\u77f3', color: '#fcd34d', desc: '\u5fc5\u904e\u77f3\u788e\u7247 30 \u500b\uff0b1,000 \u8840\u9f8d\u947d\u5408\u6210 1 \u9846\u3002\u52fe\u9078\u5f8c\uff0c+1\uff5e+15 \u6703\u5931\u6557\u7684\u90a3\u5e7e\u7d1a\u6bcf\u6b21\u7528 1 \u9846\uff0c\u5fc5\u5b9a\u6210\u529f\uff0c\u6750\u6599\u7167\u6263\u3002', note: '\u5fc5\u904e\u77f3 ' + invCnt(PASS.id).toLocaleString(),
          pick: '<label class="rp-chk"><input type="checkbox" id="rp-pass"' + (passUse ? ' checked' : '') + '><span>\u5f37\u5316\u6642\u4f7f\u7528\u5fc5\u904e\u77f3</span></label>',
          req: K.reqTxt(ps10, PASS.need, '\u5fc5\u904e\u77f3\u788e\u7247') + '\u3000' + K.reqTxt(bloods(), PASS.blood, '\u8840\u9f8d\u947d'), btns: [['ex:pass::1', '\u5408\u6210 1 \u9846', ps10 >= PASS.need && bloods() >= PASS.blood]] },
        { ico: ico('afk_dark_stardust'), name: '\u7194\u7149\u81f3\u6697\u661f\u5875', color: '#c4b5fd', desc: '20 \u500b\u5730\u7344\u7cbe\u83ef\u7194\u6210 1 \u500b\u81f3\u6697\u661f\u5875\uff0c\u6210\u529f\u7387 70%\uff08\u5931\u6557\u7cbe\u83ef\u7167\u6263\uff09\u3002', note: '\u81f3\u6697\u661f\u5875 ' + invCnt('afk_dark_stardust').toLocaleString(),
          req: K.reqTxt(ess, 20, '\u5730\u7344\u7cbe\u83ef'), btns: [['craft:1', '\u7194\u7149 ×1', ess >= 20], ['craft:10', '\u7194\u7149 ×10', ess >= 200]] },
        { ico: ico(DUST), name: '\u6607\u83ef\u652f\u914d\u7684\u8f14\u52a9', color: '#f0abfc', desc: '\u6607\u83ef\u652f\u914d\u6642\u6bcf\u9846\u5922\u57df\u5875\u6210\u529f\u7387 +10%\uff08\u6700\u591a 5 \u9846\uff09\uff1b\u52fe\u9078\u300c\u6539\u7528\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u300d\u5247\u6bcf\u6b21\u53ea\u7528 1 \u9846\u5c0d\u61c9\u90e8\u4f4d\u7684\u5f37\u5316\u77f3\uff0c\u5fc5\u5b9a\u6210\u529f\u3002\u4e0b\u9762\u6e05\u55ae\u7684\u6607\u83ef\u6309\u9215\u6703\u7167\u9019\u88e1\u7684\u8a2d\u5b9a\u3002',
          note: '\u5f37\u5316\u77f3\uff1a\u6b66\u5668 ' + invCnt(STONE.wpn) + '\u3001\u9632\u5177 ' + invCnt(STONE.arm) + '\u3001\u98fe\u54c1 ' + invCnt(STONE.acc),
          pick: '<select id="rp-dust" aria-label="\u6607\u83ef\u652f\u914d\u4f7f\u7528\u5922\u57df\u5875">' + opts + '</select><label class="rp-chk"><input type="checkbox" id="rp-stone"' + (stoneUse ? ' checked' : '') + '><span>\u6539\u7528\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3</span></label>', btns: [] },
        { ico: ico('afk_contempt_shard'), name: '\u6ec5\u9b54\u8511\u8996\u6c34\u6676', color: '#67e8f9', desc: '100 \u500b\u6ec5\u9b54\u8511\u8996\u6c34\u6676\u788e\u7247\u63db 1 \u500b\u6307\u5b9a\u5c6c\u6027\u7684\u8511\u8996\u6c34\u6676\u3002',
          req: K.reqTxt(shard, 100, '\u6ec5\u9b54\u8511\u8996\u6c34\u6676\u788e\u7247'), btns: [['earth', '\u5730'], ['water', '\u6c34'], ['wind', '\u98a8'], ['fire', '\u706b']].map(function (x) { return ['ex:shard:' + x[0] + ':1', x[1], shard >= 100]; }) },
        { ico: ico('afk_asc_shard'), name: '\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3', color: '#f0abfc', desc: '100 \u500b\u6607\u83ef\u652f\u914d\u788e\u7247\u63db 1 \u9846\u6307\u5b9a\u90e8\u4f4d\u7684\u6607\u83ef\u652f\u914d\u5f37\u5316\u77f3\u3002',
          req: K.reqTxt(ascS, 100, '\u6607\u83ef\u652f\u914d\u788e\u7247'), btns: [['wpn', '\u6b66\u5668'], ['arm', '\u9632\u5177'], ['acc', '\u98fe\u54c1']].map(function (x) { return ['ex:ascshard:' + x[0] + ':1', x[1], ascS >= 100]; }) },
        { ico: ico('afk_cancel_scroll'), name: '\u76f8\u6d88\u8853\u5377\u8ef8', color: '#fde68a', desc: '\u6bcf\u5f35 10 \u9f8d\u4e4b\u947d\u77f3\u3002\u5e36\u5728\u8eab\u4e0a\u6642\uff0c\u6697\u5922\u661f\u8ff4\u982d\u76ee\u5f35\u958b\u8056\u7d50\u754c\u6703\u81ea\u52d5\u7528\u6389 1 \u5f35\u3002', note: '\u6301\u6709 ' + cancel.toLocaleString(),
          btns: [1, 10, 100].map(function (n) { return ['ex:cancel::' + n, '\u8cb7 ' + n, diamonds() >= 10 * n]; }) }
      ]).map(function (sv) { return K.rowHtml(sv, 'data-rpsvc'); }).join('')
        + '<div class="ax-note">\u6b66\u5668\u5c6c\u6027\u5377\u8ef8\uff08+15 \u4ee5\u4e0a\u907a\u7269\u6b66\u5668\u7684\u5c6c\u6027\u8207\u5c6c\u6027\u9b54\u6cd5\u661f\u6578\uff09\u6539\u5230\u8c61\u7259\u5854\u7684\u78a7\u6069\u90a3\u88e1\u3002</div>';
    }
    var list = document.getElementById('rp-list'); if (!list) return;
    var gs = groups();
    if (!gs.length) { list.innerHTML = '<div class="rp-empty">\u80cc\u5305\u548c\u8eab\u4e0a\u90fd\u6c92\u6709\u53ef\u5408\u6210\u7684\u907a\u7269\u3002\u8acb\u5f9e\u5009\u5eab\u53d6\u51fa\uff0c\u4e26\u78ba\u8a8d\u7269\u54c1\u672a\u9396\u5b9a\u3002</div>'; return; }
    var q = String(ui.q || '').trim();
    var shown = gs.filter(function (g) { var bd = DB.items[g.base]; return (ui.filter === 'all' || bd.type === ui.filter) && (!q || String(bd.n).indexOf(q) >= 0 || gName(g, bd).indexOf(q) >= 0); });
    if (!gs.some(function (g) { return g.key === ui.sel; })) ui.sel = (shown[0] || gs[0]).key;
    var lim = PAGE * (1 + ui.more), part = shown.slice(0, lim);
    var lst = list.querySelector('.ax-list'), lt = lst ? lst.scrollTop : 0;
    var h = '<div class="ax-filter">' + Object.keys(KIND_N).map(function (k) { return '<button type="button" data-rpf="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + KIND_N[k] + '</button>'; }).join('')
      + '<input id="rp-q" type="search" placeholder="\u641c\u5c0b\u907a\u7269\u540d\u7a31" aria-label="\u641c\u5c0b\u907a\u7269\u540d\u7a31" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    h += '<div class="ax-list">' + (part.length ? part.map(function (g) {
      var f = info(g);
      return '<div class="ax-eq' + (g.key === ui.sel ? ' on' : '') + '" data-rppick="' + esc(g.key) + '">' + (K ? K.icoTag(gImg(f.bd), '', false) : '')
        + '<div style="min-width:0"><div class="rp-nm">' + gName(g, f.bd) + ' <span style="color:#94a3b8;font-weight:600">× ' + g.cnt + '</span>' + (g.eqSlots && g.eqSlots.length ? ' <span class="rp-eqtag">\u88dd\u5099\u4e2d</span>' : '') + '</div>'
        + '<div class="ax-where">' + (f.label ? '\u4e0b\u4e00\u6b65\uff1a<span class="' + (f.ready ? 'ok' : 'no') + '">' + esc(f.label) + (f.label === '\u5df2\u9054\u7d42\u968e' ? '' : f.ready ? '\uff08\u53ef\u4ee5\u505a\uff09' : (/\uff5c/.test(f.label) ? '' : '\uff08\u6750\u6599\u4e0d\u8db3\uff09')) + '</span>' : '') + (g.fx && DB.items[g.fx] ? '\u3000\u30fb\u7b2c\u4e8c\u8a5e\u7db4\uff1a' + esc(DB.items[g.fx].n) : '') + '' + '</div></div></div>';
    }).join('') + (shown.length > lim ? '<div class="ax-eq ax-where" data-rpmore="1" style="justify-content:center;color:#fde68a">\u9084\u6709 ' + (shown.length - lim).toLocaleString() + ' \u7d44\uff0c\u9ede\u9019\u88e1\u591a\u986f\u793a ' + PAGE + ' \u7d44\uff0c\u6216\u7528\u641c\u5c0b\u7e2e\u5c0f\u7bc4\u570d</div>' : '') : '<div class="ax-eq ax-where">\u6c92\u6709\u7b26\u5408\u7684\u907a\u7269\u3002</div>') + '</div>';
    var g = gs.filter(function (x) { return x.key === ui.sel; })[0];
    if (g) {
      var f = info(g);
      h += '<div class="ax-h">\u5df2\u9078\u64c7</div><div class="rp-row rp-selcard"><img src="' + esc(gImg(f.bd)) + '" alt="" onerror="this.style.visibility=\'hidden\'">'
        + '<div class="rp-mid"><div class="rp-nm">' + gName(g, f.bd) + ' <span style="color:#94a3b8;font-weight:600">× ' + g.cnt + '</span>' + (g.eqSlots && g.eqSlots.length ? ' <span class="rp-eqtag">\u88dd\u5099\u4e2d</span>' : '') + '</div>'
        + '<div class="rp-sub">\u76ee\u524d\uff1a' + pretty(statLine(f.cur, g.base)) + (g.fx && DB.items[g.fx] ? (f.cur.relicFxRes ? '\u3001\u7b2c\u4e8c\u8a5e\u7db4\uff1a' + noFxTxt(f.cur) : '\u3001\u7b2c\u4e8c\u8a5e\u7db4\uff1a\u300c' + esc(DB.items[g.fx].n) + '\u300d\u7279\u6548') : '') + '</div>'
        + (f.nextTxt ? '<div class="rp-sub" style="color:#fcd34d">' + esc(f.nextTxt) + '</div>' : '') + f.ascTxt + '</div>' + f.btn + '</div>';
    }
    list.innerHTML = h;
    var nl = list.querySelector('.ax-list'); if (nl) nl.scrollTop = lt;
  }
  function ask(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var s = stepOf(g, stoneUse); if (!s) return render();
    var c = s.c, up = s.kind === 'up', nm = DB.items[g.base].n, ms = c.gate ? matesOf(g, bodyOf(g)) : [], m = ms.filter(function (x) { return x.uid === ui.mate; })[0] || ms.filter(function (x) { return x.same; })[0] || null;
    var dust = !up && c.rate < 1 ? dustUse : 0, ps = up && passUse && c.rate < 1, rate = ps ? 1 : Math.min(1, c.rate + 0.1 * dust);
    var msg = (up ? (g.n ? '+' + g.n + ' ' : '') + nm + ' \u5f37\u5316\u5230 +' + s.to : nm + ' \u6607\u83ef\u652f\u914d +' + s.to) + '\uff0c\u6210\u529f\u7387 ' + Math.round(rate * 100) + '%\u3002\n\u7528\u6389\uff1a' + needs(c).map(function (x) { return x[0] + ' ' + x[2].toLocaleString(); }).concat(dust ? ['\u5922\u57df\u5875 ' + dust] : []).concat(ps ? ['\u5fc5\u904e\u77f3 1'] : []).concat(c.feed ? [c.feed.k + ' \u4ef6' + feedTxt(g, c.feed)] : []).concat(m ? ['\u4e00\u4ef6 ' + DB.items[m.base].n + ' ' + stageTxt(g)] : []).join('\u3001') + '\u3002' + (rate < 1 ? (c.feed ? '\n\u5931\u6557\u4e5f\u6703\u7528\u6389\u6750\u6599\u548c\u9019 ' + c.feed.k + ' \u4ef6\uff0c\u800c\u4e14\u4e0b\u4e00\u6b21\u591a\u6536 1 \u842c\u9f8d\u4e4b\u947d\u77f3\uff1b\u8981\u5f37\u5316\u7684\u9019\u4ef6\u4e0d\u6703\u6d88\u5931\u3002' : '\n\u5931\u6557\u53ea\u6263\u6750\u6599\uff0c\u907a\u7269\u4e0d\u6703\u6d88\u5931\u3002') : '');
    var go = function () { var r = up ? upgrade(key, m && m.uid, ps) : ascend(key, dust, stoneUse, m && m.uid); ui.mate = ''; if (r.uid) { var it = (P().inv || []).concat(Object.values(P().eq || {})).filter(function (x) { return x && x.uid === r.uid; })[0]; if (it) ui.sel = keyOf(it); } render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: up ? '\u907a\u7269\u5f37\u5316' : '\u6607\u83ef\u652f\u914d', message: msg, okText: '\u78ba\u5b9a', cancelText: '\u53d6\u6d88', onOk: go });
    else if (confirm(msg)) go();
  }
  function attrPanel() {
    var it = relicWpnForAttr();
    if (!it) return '';
    var cur = (typeof getAttrAffix === 'function') ? getAttrAffix(it.attr) : null, mg = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(it) : null;
    var cnt = function (id) { return invCnt(id); };
    var html = '<div class="rp-chips"><span>\u76ee\u524d\u5c6c\u6027 <b>' + (cur ? esc(cur.n) + '\uff08\u7b2c ' + cur.tier + ' \u968e\uff09' : '\u7121') + '</b></span>'
      + (mg ? '<span>\u5c6c\u6027\u9b54\u6cd5 <b>' + '\u2605'.repeat(mg.star) + ' ' + esc(mg.star >= 5 && ATTR5[mg.ele] ? ATTR5[mg.ele].n : ((DB.skills[mg.skId] || {}).n || mg.skId)) + '</b></span>' : '') + '</div>';
    var cap = starCap(it), sc0 = cur ? ATTR_SCROLLS[cur.ele] : null, h0 = sc0 ? cnt(sc0.id) : 0, st0 = mg ? mg.star : 0;
    html += '<div class="rp-kv"><span>\u4e00\u9375\u885d\u661f\uff08\u6cbf\u7528\u76ee\u524d\u5c6c\u6027\uff0c\u5230\u76ee\u6a19\u6216\u5377\u8ef8\u7528\u5b8c\u5c31\u505c\uff09</span></div><div class="rp-btns">'
      + [[3, '\u4e00\u9375 3 \u661f'], [4, '\u6d17\u5230 4 \u661f'], [5, '\u4e00\u9375 5 \u661f']].map(function (x) {
        var n = x[0], up = n === 4, at5 = cur && cur.tier >= 5;
        var why = !cur ? '\u5148\u8ce6\u4e88\u5c6c\u6027' : n > cap ? '\u8981\u6607\u83ef\u652f\u914d' : (at5 && st0 >= n) ? '\u5df2\u9054\u6210' : !h0 ? '\u6c92\u6709\u5377\u8ef8' : '';
        var sub = up ? '\u26053 \u6bcf\u5f35 1%' : (sc0 ? esc(sc0.n.replace('\u6b66\u5668\u5f37\u5316\u5377\u8ef8', '')) + ' ' + h0.toLocaleString() : '');
        return '<button type="button" data-autostar="' + n + '"' + (why ? ' disabled title="' + why + '"' : '') + '>' + x[1] + '<small>' + (why ? why + (up && sub ? '\u30fb' + sub : '') : sub) + '</small></button>';
      }).join('') + '</div>'
      + '<p class="rp-note">\u5148\u885d\u5230\u5c6c\u6027\u7b2c 5 \u968e\u624d\u958b\u59cb\u52a0\u661f\u30021\uff5e3 \u661f\u6bcf\u5f35 1% \u62bd\uff08\u540c\u4e00\u7a2e +1 \u661f\u3001\u5225\u7a2e\u5f9e 1 \u661f\u91cd\u4f86\uff09\uff1b3 \u661f\u4ee5\u4e0a\u6539\u7528\u6d17\u7684\uff1a\u26053 \u6bcf\u5f35 1%\u3001\u26054 \u6bcf\u5f35 0.5% \u62bd\u4e00\u7a2e\uff0c\u62bd\u5230\u540c\u4e00\u7a2e +1 \u661f\uff1b\u62bd\u5230\u5225\u7a2e\u6642 \u26053 \u6703\u63db\u6210\u90a3\u7a2e\u9b54\u6cd5\uff08\u7dad\u6301 3 \u661f\uff09\uff0c\u26054 \u8dcc\u56de 3 \u661f\uff084 \u661f\u8d77\u9b54\u6cd5\u9396\u4f4f\u4e0d\u63db\uff09\u30025 \u661f\u628a\u9b54\u6cd5\u63db\u6210\u8a72\u5c6c\u6027\u7684\u5927\u62db\uff0c\u4e0d\u80fd\u518d\u6d17\u30024\u30015 \u661f\u53ea\u6709\u6607\u83ef\u652f\u914d\u3001\u81f3\u9ad8\u7684\u652f\u914d\u80fd\u5347\uff08+15 \u6c92\u6607\u83ef\u6700\u9ad8 3 \u661f\uff09\u3002\u6607\u83ef\u3001\u9032\u5316\u6642\u5c6c\u6027\u968e\u3001\u661f\u6578\u8207\u5176\u4ed6\u8a5e\u7db4\u90fd\u6703\u4fdd\u7559\u3002</p>';
    return html;
  }
  
  var refreshAttr = function () {
    try { if (document.getElementById('rp-list')) render(); } catch (e) {}
    var el = document.getElementById('interaction-content');
    if (el && el.querySelector('#rp-bian') && typeof window.renderBianAttr === 'function') { try { window.renderBianAttr(el); } catch (e) {} }
  };
  if (typeof window.doBianAttr === 'function') {
    var oDoBian = window.doBianAttr;
    window.doBianAttr = function (slotKey, ele) {
      var p = P();
      if (!inHama && enabled() && slotKey === 'wpn' && p && p.eq && p.eq.wpn && relicWpnForAttr() === p.eq.wpn) {
        var r = hamaAttr(ele);
        if (!r.ok) { try { logSys('<span class="text-amber-300">' + esc(r.msg) + '</span>'); } catch (e) {} }
        var el = document.getElementById('interaction-content'); if (el && typeof window.renderBianAttr === 'function') { try { window.renderBianAttr(el); } catch (e) {} }
        return;
      }
      return oDoBian.apply(this, arguments);
    };
  }
  if (typeof window.renderBianAttr === 'function') {
    var oRenderBian = window.renderBianAttr;
    window.renderBianAttr = function (el) {
      var r = oRenderBian.apply(this, arguments);
      try {
        if (!enabled() || !el || !P()) return r;
        css();
        var it = relicWpnForAttr(), wpn = P().eq && P().eq.wpn, wd = wpn && DB.items[wpn.id];
        var host = el.firstElementChild || el, box = document.createElement('div');
        box.id = 'rp-bian'; box.className = 'rp-tools';
        box.innerHTML = '<section class="rp-sec rp-wide"><h4><span>\u2694 \u907a\u7269\u6b66\u5668\u7684\u5c6c\u6027</span><small>+15 \u4ee5\u4e0a\u907a\u7269\u6b66\u5668</small></h4>'
          + (it ? '<p class="rp-note">\u4f60\u7684\u4e3b\u624b\u662f +15 \u4ee5\u4e0a\u7684\u907a\u7269\u6b66\u5668\uff1a\u4e0a\u9762\u300c\u6b66\u5668\u300d\u90a3\u4e00\u5217\u7684\u56db\u9846\u5c6c\u6027\u6309\u9215\u7167\u6a23\u80fd\u7528\uff08\u907a\u7269\u4e0d\u53d7\u5f37\u5316\u503c\u9580\u6abb\u9650\u5236\u3001\u539f\u672c\u6709\u89f8\u767c\u7279\u6548\u4e5f\u80fd\u9644\u52a0\u9b54\u6cd5\uff09\u3002\u4e0b\u9762\u53ef\u4ee5\u4e00\u9375\u885d\u661f\uff1b\u6607\u83ef\u652f\u914d\u3001\u81f3\u9ad8\u7684\u652f\u914d\u6700\u9ad8 5 \u661f\u3002</p>' + attrPanel()
            : '<p class="rp-note">\u907a\u7269\u6b66\u5668\u8981\u5148\u5728\u54c8\u746a\u5927\u5e2b\u90a3\u88e1\u5f37\u5316\u5230 +15\uff0c\u624d\u80fd\u5728\u9019\u88e1\u8ce6\u4e88\u5c6c\u6027' + (wd && wd.relicPlus ? '\uff08\u4f60\u7684\u4e3b\u624b\u76ee\u524d +' + wd.relicPlus + '\uff09' : '') + '\u3002\u6607\u83ef\u652f\u914d\u3001\u81f3\u9ad8\u7684\u652f\u914d\u7684\u5c6c\u6027\u9b54\u6cd5\u6700\u9ad8 5 \u661f\u3002</p>')
          + '</section>';
        host.appendChild(box);
        box.addEventListener('click', function (e) {
          var aa = e.target.closest('[data-autostar]'); if (aa && !aa.disabled) { askAutoAttr(Number(aa.getAttribute('data-autostar'))); return; }
          var ab = e.target.closest('[data-attr]'); if (ab && !ab.disabled) { var ar = hamaAttr(ab.getAttribute('data-attr')); if (!ar.ok) { try { logSys('<span class="text-red-400">' + esc(ar.msg) + '</span>'); } catch (e3) {} } refreshAttr(); }
        });
      } catch (e) { console.warn('[AFK-relicplus] bian', e); }
      return r;
    };
  }
  
  
  
  var FX3_COST = { stardust: 20 };
  var fx3Lock = function (g) {
    var d = DB.items[g.base], p = P();
    if (!g || g.evo == null) return '\u53ea\u6709\u81f3\u9ad8\u7684\u652f\u914d\u624d\u80fd\u62bd\u7b2c\u4e09\u8a5e\u7db4\u3002';
    if (!d || d.type === 'acc') return '\u98fe\u54c1\uff08\u6212\u6307\u3001\u8033\u74b0\u3001\u9805\u934a\u3001\u8170\u5e36\uff09\u6c92\u6709\u7b2c\u4e09\u8a5e\u7db4\uff0c\u6700\u9ad8\u5c31\u662f\u6607\u83ef\u652f\u914d\u3002';
    if (d.type === 'arm' && !(p && p._afkImmortalSeen)) return '\u9632\u5177\u7684\u7b2c\u4e09\u8a5e\u7db4\uff1a\u5148\u6e4a\u6eff 6 \u4ef6\u81f3\u9ad8\u7684\u652f\u914d\u3001\u767c\u52d5\u904e\u300c\u5e2d\u7433\u7684\u6c38\u751f\u300d\u624d\u6703\u958b\u653e\u3002';
    return null;
  };
  function rollFx3(key) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return { ok: false, msg: '\u627e\u4e0d\u5230\u9019\u500b\u907a\u7269\u3002' };
    var lock = fx3Lock(g); if (lock) return { ok: false, msg: lock };
    var miss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
    if (invCnt('afk_dark_stardust') < FX3_COST.stardust) miss.push('\u81f3\u6697\u661f\u5875 ×' + FX3_COST.stardust);
    if (miss.length) return { ok: false, msg: '\u6750\u6599\u4e0d\u8db3\uff1a' + miss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('\u3001') };
    var pool = donorsFor(g.base).filter(function (id) { return id !== g.fx && id !== g.fx3 && !/~/.test(id); });
    if (!pool.length) return { ok: false, msg: '\u6c92\u6709\u53ef\u4ee5\u7e7c\u627f\u7684\u907a\u7269\u3002' };
    var fx3 = pool[Math.floor(Math.random() * pool.length)];
    var gu = /\|(\d)(\d)$/.exec(g.key || ''); var newId = makeId(g.base, g.n, g.fx, 5, g.evo, fx3, gu ? +gu[1] : 0, 0);   
    if (!ensure(newId)) return { ok: false, msg: '\u7121\u6cd5\u5efa\u7acb\u7b2c\u4e09\u8a5e\u7db4\u8cc7\u6599\u3002' };
    var undo = snapInv();
    if (!TS_MATS.every(function (id) { return takeId(id, 1); }) || !takeId('afk_dark_stardust', FX3_COST.stardust)) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    var tk = take(g, 1);
    if (tk.got.length < 1) { undo(); return { ok: false, msg: '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    pushResult(newId, tk.got[0]); remember(newId);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = DB.items[g.base].n + '\u7684\u7b2c\u4e09\u8a5e\u7db4\u7526\u9192\u4e86\uff1a\u7e7c\u627f\u300c' + DB.items[fx3].n + '\u300d' + (DB.items[newId] && DB.items[newId].relicFx3Mech ? '\u7684\u65b0\u6a5f\u5236' : DB.items[newId] && DB.items[newId].d && DB.items[newId].d.indexOf('\u6c92\u6709\u65b0\u7279\u6548') >= 0 ? '\uff08\u6c92\u6709\u65b0\u7279\u6548 \u2192 ' + noFxTxt(DB.items[newId]) + '\uff09' : '\u7684\u7279\u6548') + '\u3002';
    try { logSys('<span class="text-yellow-300 font-bold">' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, id: newId, fx3: fx3, msg: msg };
  }
  function askFx3(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var nm = DB.items[g.base].n;
    var msg = '\u70ba\u300c' + nm + '\u81f3\u9ad8\u7684\u652f\u914d\u300d\u62bd\u7b2c\u4e09\u8a5e\u7db4\uff1a\u96a8\u6a5f\u7e7c\u627f\u4e00\u4ef6\u540c\u90e8\u4f4d\u907a\u7269\u7684\u7279\u6548\uff08\u6c92\u6709\u65b0\u7279\u6548\u6642\u6539\u70ba\u56db\u5c6c\u6027\u6297\u6027 +3\uff09\u3002\n\u6d88\u8017\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5404 1 \u500b\u3001\u81f3\u6697\u661f\u5875 ' + FX3_COST.stardust + ' \u500b\u3002' + (g.fx3 ? '\n\u76ee\u524d\u7684\u7b2c\u4e09\u8a5e\u7db4\u300c' + ((DB.items[g.fx3] || {}).n || g.fx3) + '\u300d\u6703\u88ab\u53d6\u4ee3\u3002' : '');
    var go = function () { var r = rollFx3(key); render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u7b2c\u4e09\u8a5e\u7db4', message: msg, okText: '\u62bd\u53d6', cancelText: '\u53d6\u6d88', onOk: go });
    else if (confirm(msg)) go();
  }
  function askEvo(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var nm = DB.items[g.base].n;
    var msg = DB.items[g.base].type === 'wpn'
      ? '\u628a\u300c+5 ' + nm + '\u6607\u83ef\u652f\u914d\u300d\u9032\u5316\u70ba\u300c' + nm + '\u81f3\u9ad8\u7684\u652f\u914d\u300d\uff0c\u6210\u529f\u7387 100%\u3002\n\u6d88\u8017\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5404 1 \u500b\uff0c\u9032\u5316\u6642\u76f4\u63a5\u9644\u4e0a\u300c\u7b2c\u4e09\u8a5e\u7db4\u300d\u3002\n\n\u26a0 \u51e1\u9435\u892a\u53bb\u7684\u90a3\u4e00\u523b\uff0c\u5b83\u7684\u5149\u8292\u6703\u76f4\u9054\u5929\u4e0a\u2014\u2014\u6709\u795e\u7947\u5ac9\u5992\u9019\u80a1\u529b\u91cf\uff0c\u6c89\u7761\u5728\u51a5\u754c\u7684\u5e2d\u7433\u4e5f\u6703\u5bdf\u89ba\u3002\u6b66\u5668\u4e00\u6210\u70ba\u81f3\u9ad8\u7684\u652f\u914d\uff0c\u5c31\u6703\u88ab\u7e8f\u4e0a\u5e2d\u7433\u7684\u5c01\u5370\uff0c\u6210\u70ba\u300c' + nm + '\u81f3\u9ad8\u652f\u914d\u30fb\u5c01\u300d\uff1a\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\u9020\u6210\u7684\u50b7\u5bb3 \u221210%\u3002\n\u8981\u89e3\u958b\u5c01\u5370\uff0c\u5f97\u5e36\u8457\u5b83\u53bb\u5e2d\u7433\u795e\u6bbf\uff0c\u627e\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u3002'
      : '\u628a\u300c+5 ' + nm + '\u6607\u83ef\u652f\u914d\u300d\u9032\u5316\u70ba\u300c' + nm + '\u81f3\u9ad8\u7684\u652f\u914d\u300d\uff0c\u6210\u529f\u7387 100%\u3002\n\u6d88\u8017\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5404 1 \u500b\uff0c\u96a8\u6a5f\u7372\u5f97\u4e00\u7a2e\u81f3\u9ad8\u7684\u652f\u914d\u7279\u6548\u3002\n\u88dd\u6eff 6 \u4ef6\u81f3\u9ad8\u7684\u652f\u914d\uff1a\u767c\u52d5\u300c\u81f3\u6697\u652f\u914d\u30fb\u5e2d\u7433\u7684\u6c38\u751f\u300d\uff08\u514d\u75ab\u6b7b\u4ea1\u4e00\u6b21\uff0c\u51b7\u537b 30 \u79d2\uff09\u3002';
    var go = function () { var r = evolve(key); render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u81f3\u9ad8\u7684\u652f\u914d', message: msg, okText: '\u9032\u5316', cancelText: '\u53d6\u6d88', onOk: go });
    else if (confirm(msg)) go();
  }
  function open() {
    if (!enabled() || !P()) return;
    if (!document.getElementById('rp-modal')) build();
    var mm = document.getElementById('rp-modal');
    if (mm.classList.contains('rp-embed')) { mm.classList.remove('rp-embed'); document.body.appendChild(mm); }
    mm.style.display = 'flex';
    render();
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;
    document.getElementById('rp-x').focus();
  }
  function close() {
    var mm = document.getElementById('rp-modal');
    if (mm && mm.classList.contains('rp-embed')) { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); return; }
    if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose();
  }
  
  function embed(div) {
    if (!enabled() || !P() || !div) return;
    if (!document.getElementById('rp-modal')) build();
    var mm = document.getElementById('rp-modal');
    mm.classList.add('rp-embed'); div.innerHTML = ''; div.appendChild(mm); mm.style.display = 'block';
    render();
  }
  function doClose() { layer = null; var m = document.getElementById('rp-modal'); if (m) m.style.display = 'none'; }

  
  
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (enabled() && town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === 'npc_hama'; })) {
      town.npcs.push({ id: 'npc_hama', n: '\u54c8\u746a\u5927\u5e2b', title: '\u907a\u7269\u5f37\u5316', type: 'relicsmith',
        d: '\u7210\u706b\u6620\u8457\u6b72\u6708\uff0c\u54c8\u746a\u5c07\u540c\u6e90\u907a\u7269\u7194\u9444\u5408\u4e00\uff0c\u559a\u9192\u5176\u4e2d\u6c89\u7761\u7684\u529b\u91cf\u3002\u6b66\u5668\u8207\u9632\u5177\u6700\u9ad8 +15\uff0c\u6212\u6307\u3001\u8033\u74b0\u7b49\u98fe\u54c1\u6700\u9ad8 +10\uff0c\u6eff\u968e\u5f8c\u53ef\u6607\u83ef\u652f\u914d\u3002' });
    }
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED.npc_hama) NPC_SPR_FIXED.npc_hama = '1768';
    
    var bian = DB.towns && DB.towns.town_ivory_tower && (DB.towns.town_ivory_tower.npcs || []).filter(function (x) { return x.id === 'npc_bian'; })[0];
    if (enabled() && bian && String(bian.d).indexOf('\u907a\u7269\u6b66\u5668') < 0) bian.d += '+15 \u4ee5\u4e0a\u7684\u907a\u7269\u6b66\u5668\u4e5f\u80fd\u5728\u9019\u88e1\u8ce6\u4e88\u5c6c\u6027\uff0c\u6607\u83ef\u652f\u914d\u3001\u81f3\u9ad8\u7684\u652f\u914d\u7684\u5c6c\u6027\u9b54\u6cd5\u6700\u9ad8 5 \u661f\u3002';   
  } catch (e) {}
  if (typeof window.interactNPC === 'function') {
    var oNpc = window.interactNPC;
    window.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      if (enabled() && npcId === 'npc_hama') { try { embed(document.getElementById('interaction-content')); } catch (e) {} }
      return r;
    };
  }


  
  
  
  
  
  
  var DOTB = new WeakMap(), DOT_PANEL = 2, DOT_HP = 0.005;   
  window.__afkDotGate = function (m, dmg, attacker, asc) {
    if (!m || typeof m !== 'object' || !(dmg > 0)) return Math.max(0, dmg || 0);
    var sec = Math.floor(((typeof state !== 'undefined' && state && state.ticks) || 0) / 10);
    var mhp = Number(m.hp) || Number(m.maxHp) || Number(m.mhp) || Number(m.curHp) || 0;
    var b = DOTB.get(m); if (!b || b.sec !== sec) { b = { sec: sec, used: 0, panel: 0, asc: false }; DOTB.set(m, b); }
    if (asc) b.asc = true;
    var who = attacker || (typeof player !== 'undefined' ? player : null);
    var pd = typeof window.__afkPanelDmg === 'function' ? window.__afkPanelDmg(who) : 0;
    if (pd > 0) b.panel = Math.max(b.panel, pd * DOT_PANEL);
    var cap = mhp * DOT_HP; if (b.panel > 0) cap = Math.min(cap, b.panel);
    if (b.asc) cap *= 1.5;
    cap = Math.max(1, Math.floor(cap));
    var allow = Math.max(0, Math.min(dmg, cap - b.used));
    b.used += allow;
    return allow;
  };
  window.__afkDotCap = function (m, dmg) {
    if (!enabled()) return dmg;
    try {
      if (!m || !(dmg > 0)) return dmg;
      return window.__afkDotGate(m, dmg, null, !!m._afkAscDot);
    } catch (e) { return dmg; }
  };

  
  if (typeof window.logCombat === 'function') {
    var oLogCombat = window.logCombat;
    window.logCombat = function (h, kind) { if (kind === 'dot' && typeof h === 'string' && (/\u53d7\u5230(\u51fa\u8840|\u4e2d\u6bd2)\u50b7\u5bb3 0 \u9ede/.test(h) || /\u53d7\u5230\u51fa\u8840\u50b7\u5bb3 1 \u9ede\uff08(?:[2-9]|\d\d) \u5c64\uff09/.test(h))) return;     return oLogCombat.apply(this, arguments); };
    try { (0, eval)('logCombat = window.logCombat'); } catch (e) {}
  }

  
  window.__afkRelicDropMult = function () {
    if (!enabled()) return 1;
    try {
      if (typeof player === 'undefined' || !player || player._allyName || (typeof _recomputingAlly !== 'undefined' && _recomputingAlly) || !player.eq) return 1;
      var c = 0, cj = 0; for (var k in player.eq) { var it = player.eq[k], d = it && DB.items[it.id]; if (d && d.relicDropX2) { if (d.relicNoStack) cj = 1; else c++; } }
      var mult = Math.max(c ? Math.pow(2, c) : 1, cj ? 4 : 1);   
      
      if (player.sherineDream && player.sherineMad) {
        var want = Math.min(8, 1 + (player.allies || []).filter(function (a) { return a && !a._downed; }).length);
        var have = 1; try { have = Math.max(1, Number(typeof partyRewardMult === 'function' ? partyRewardMult() : 1) || 1); } catch (e) {}
        mult *= want / have;
      }
      return mult;
    } catch (e) { return 1; }
  };

  upgrade = withEq(upgrade); ascend = withEq(ascend); evolve = withEq(evolve); rollFx3 = withEq(rollFx3);
  var featureApi = { autoAttr: autoAttr, rollFx3: rollFx3, fx3Lock: fx3Lock, hamaAttr: hamaAttr, ascend: ascend, ascCost: ascCost, craftStardust: craftStardust, open: open, upgrade: upgrade, groups: groups, ensure: ensure, exchange: exchange, embed: embed, evolve: evolve, equippedEvo: equippedEvo, EVO: EVO, buildDef: buildDef, costOf: costOf, donorsFor: donorsFor, makeId: makeId, parseId: parseId, remember: remember, fxAt: fxAt, kindOk: KIND_OK, matesOf: function (key) { var g = groups().filter(function (x) { return x.key === key; })[0]; return g ? matesOf(g, bodyOf(g)) : []; }, stepOf: stepOf, needs: needs, select: function (key) { ui.sel = key; render(); }, ui: ui };
  Object.defineProperty(window, '__afkRelicPlus', { configurable: true, get: function () { return enabled() ? featureApi : null; } });
  
  (function () {
    var PIECES = ['relic_priest_hood', 'relic_priest_gloves', 'relic_priest_collar', 'relic_priest_robe', 'relic_priest_sandals'];
    PIECES.forEach(function (id) { var d = DB.items[id]; if (d && typeof d.d === 'string' && d.d.indexOf('\u907a\u7269\u30fb\u53f8\u796d\u82e6\u884c\u5957\u88dd') < 0) d.d = d.d.replace('\u53f8\u796d\u82e6\u884c\u5957\u88dd', '\u907a\u7269\u30fb\u53f8\u796d\u82e6\u884c\u5957\u88dd'); });
    try {
      if (typeof MOB_DROPS === 'undefined') return;
      ['\u4e00', '\u4e8c', '\u4e09', '\u56db', '\u4e94'].forEach(function (k) {
        var key = '\u58ae\u843d\u7684\u53f8\u796d(' + k + '\u968e)', list = MOB_DROPS[key]; if (!list) return;
        var rate = 0;
        for (var i = list.length - 1; i >= 0; i--) { var e = list[i], id = Array.isArray(e) ? e[0] : e; if (PIECES.indexOf(id) >= 0) { rate = Math.max(rate, Number(e[1]) || 0); list.splice(i, 1); } }
        if (!rate) return;
        PIECES.forEach(function (id) { if (DB.items[id]) list.push([id, rate / PIECES.length]); });   
      });
    } catch (e) { console.warn('[AFK-relicplus] \u53f8\u796d\u82e6\u884c\u6389\u843d', e); }
  })();
  if (enabled()) console.log('[AFK-relicplus] \u5df2\u555f\u7528\uff1a\u907a\u7269\u5f37\u5316');
})();

}catch(e){try{console.error("[pack] afk-relicplus.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, ID = 'huntcoin';
  if (T && T.register) T.register({ id: ID, name: '\u72e9\u7375\u786c\u5e63', group: '\u904a\u6232\u5167\u5bb9', seal: true, desc: '\u6253\u5012\u602a\u7269\u5f97\u5230\u72e9\u7375\u786c\u5e63\uff0c\u53ef\u5728\u54c8\u746a\u5927\u5e2b\u63db\u5fc5\u904e\u77f3\u788e\u7247' });
  var on = function () { return !T || T.enabled(ID); };
  var TUNE = { per: 10, boss: 20, cost: 1000 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var have = function (p) { p = p || P(); var n = p && p.huntCoin && Number(p.huntCoin.n); return n > 0 ? Math.floor(n) : 0; };
  var add = function (n, p) { p = p || P(); if (!p) return; if (!p.huntCoin || typeof p.huntCoin !== 'object') p.huntCoin = {}; p.huntCoin.n = Math.max(0, Math.min(9e15, have(p) + n)); };
  var worth = function (m) { return Math.ceil(Math.max(1, Math.min(1000, Number(m.lv) || 1)) / TUNE.per) * (m.boss ? TUNE.boss : 1); };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, live = !!(m && !m._dead), r = oKill.apply(this, arguments);
      try { var p = P(); if (live && m._dead && p && !p.classicMode && on() && !m.transformTo && !m._train && !m._dummy && m.race !== '\u5efa\u7bc9') add(worth(m), p); } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  W.__afkHuntCoin = { TUNE: TUNE, on: on, have: have, add: add, worth: worth };
})();

}catch(e){try{console.error("[pack] afk-huntcoin.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var BASE = 'relic_genie_wishes';
  var POOL = ['hp60', 'mp30', 'md3', 'rd3', 'mdmg2', 'sp6', 'hpr10', 'mpr5', 'dr3', 'ac3', 'mr6', 'str1', 'dex1', 'int1', 'wis1', 'con1', 'cha1'];   
  var isGenie = function (it) { return !!(it && typeof it.id === 'string' && (it.id === BASE || it.id.indexOf(BASE + '~') === 0)); };
  var hash = function (s) { s = String(s || ''); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  var rng = function (seed) { var t = seed >>> 0; return function () { t = (t + 0x6D2B79F5) | 0; var x = Math.imul(t ^ (t >>> 15), t | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
  var roll = function (it) {
    var r = rng(hash('geniewish|' + (it.uid || it.id))), pool = POOL.slice(), out = [];
    for (var k = 0; k < 3; k++) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    return out;
  };
  var fix = function (it) {
    if (!isGenie(it)) return false;
    if (Array.isArray(it.gw) && it.gw.length) return false;
    if (!it.uid && typeof uid === 'function') it.uid = uid();
    it.gw = roll(it);
    return true;
  };
  var sweep = function () {
    var p = (typeof player !== 'undefined' && player) ? player : null; if (!p) return 0;
    var n = 0;
    (p.inv || []).forEach(function (it) { if (fix(it)) n++; });
    var eq = p.eq || {}; for (var k in eq) if (fix(eq[k])) n++;
    (p.allies || []).forEach(function (a) { if (!a) return; (a.inv || []).forEach(function (it) { if (fix(it)) n++; }); var e = a.eq || {}; for (var j in e) if (fix(e[j])) n++; });
    if (n) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} }
    return n;
  };
  
  if (typeof W.itemSig === 'function' && !W.itemSig.__afkGenie) {
    var oSig = W.itemSig;
    var sig = function (it) {
      var s = oSig.apply(this, arguments);
      return (it && Array.isArray(it.gw) && it.gw.length && isGenie(it)) ? s + '|gw:' + it.gw.join(',') : s;
    };
    sig.__afkGenie = true; W.itemSig = sig;
    try { (0, eval)('itemSig = window.itemSig'); } catch (e) {}
  }
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); try { sweep(); } catch (e) {} return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  
  if (typeof W.loadWarehouse === 'function') {
    var oWh = W.loadWarehouse;
    W.loadWarehouse = function () {
      var w = oWh.apply(this, arguments);
      try {
        var n = 0; (w && Array.isArray(w.items) ? w.items : []).forEach(function (it) { if (fix(it)) n++; });
        if (n && typeof _whLoadOk !== 'undefined' && _whLoadOk !== false && typeof saveWarehouse === 'function') saveWarehouse(w);
      } catch (e) {}
      return w;
    };
    try { (0, eval)('loadWarehouse = window.loadWarehouse'); } catch (e) {}
  }
  setInterval(function () { try { if (!document.hidden) sweep(); } catch (e) {} }, 3000);
  W.__afkGenieWish = { sweep: sweep, roll: roll, fix: fix };
})();

}catch(e){try{console.error("[pack] afk-geniewish.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  
  if (T && T.register) T.register({ id: 'hades', name: '\u51a5\u738b\u57df\uff08\u8f2a\u8ff4\u8f49\u751f\u5165\u53e3\uff09', desc: '\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u7684\u300c\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u300d\uff1a\u96c6\u9f4a\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u3001Lv100 \u9032\u5165\u5c31\u8f2a\u8ff4\u8f49\u751f\uff1b\u7b2c\u4e8c\u6b21\u8f49\u751f\u4e5f\u5f9e\u9019\u88e1\u9032', group: '\u904a\u6232\u73a9\u6cd5' });
  var dsOn = !T || T.enabled('dreamstar'), hadesOn = !T || T.enabled('hades');
  if (!dsOn && !hadesOn) return;
  if (typeof DB === 'undefined' || typeof window.spawnRiftMob !== 'function' || typeof window.enterRift !== 'function' || typeof window.killMob !== 'function') {
    console.warn('[AFK-dreamstar] \u627e\u4e0d\u5230\u6642\u7a7a\u88c2\u75d5\u51fd\u5f0f\uff0c\u7565\u904e'); return;
  }

  var NAME = '\u88c2\u7e2b\u5922\u5883\u8005\u6295\u5f71';
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var on = function () { var s = S(); return !!(s.dreamStar && s.riftRun); };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + (c || '#c084fc') + ';">\u3010' + t + '\u3011</span>'; };

  
  var bossPool = null;
  var pool = function () {
    if (bossPool) return bossPool;
    var stages = {};
    Object.keys(DB.mobs).forEach(function (k) { var t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) stages[t] = 1; });
    bossPool = Object.keys(DB.mobs).filter(function (id) {
      var m = DB.mobs[id];
      return m && m.boss && typeof m.lv === 'number' && !m.siegeEnemy && !m.pledgeEnemy && m.race !== '\u5efa\u7bc9' && id !== 'kari' && !stages[id] && !m.transformTo && !m.trollPlayer;   
    });
    return bossPool;
  };

  
  
  
  
  
  var DS = { atk: [6, 40], db: 80, hit: 200, spd: 2, hp: 335000000, hpScale: 0.11, wallEvery: 30, wallPct: 0.10, rageMax: 1.0, body: 0.70, phase: 0.70, ac: -80, dr: 30, mr: 300, res: 300, rage: 0.10, eclipse: 0.05, devour: 0.30, fall: 0.10, burst: 0.10 };
  
  
  window.__afkDreamStarCfg = DS;
  
  var rageOf = function (m) { if (m._dsMode === 'mad') return 1; var age = (S().ticks || 0) - (m._dsBorn || 0); return 1 + Math.min(DS.rageMax, DS.rage * (Math.floor(age / 600) + 1)); };
  var full = function (m) { return m._dsMode !== 'mad'; };
  var phaseOf = function (m) { var age = (S().ticks || 0) - (m._dsBorn || 0); return Math.floor(age / 600) % 2 === 0 ? 'phys' : 'magic'; };
  var hooked = false;
  var hookDamage = function () {
    var C = window.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return;
    hooked = true;
    var oD = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = oD.apply(this, arguments);
      try {
        if (target && target._dreamStar && r > 0 && on()) {
          var k = (opt && opt.kind) || 'melee', mag = k === 'magic', phys = k === 'melee' || k === 'ranged' || k === 'phys';
          var f = target._dsMode === 'mad' ? 1 - (1 - DS.body) * 0.5 : DS.body * ((phaseOf(target) === 'phys' && phys) || (phaseOf(target) === 'magic' && mag) ? DS.phase : 1);
          r = Math.max(1, Math.floor(r * f));
        }
      } catch (e) {}
      return r;
    };
  };

  
  var dsBoss = null;   
  var oSpawn = window.spawnRiftMob;
  window.spawnRiftMob = function (idx) {
    if (!on()) return oSpawn.apply(this, arguments);
    if (idx !== 1) return;
    if (S()._dsOver) return;   
    
    var unpaid = (mapState.mobs || []).concat([dsBoss]).filter(function (x) { return deadBoss(x) && !x._dsPaid; });
    if (unpaid.length) { unpaid.forEach(payLoot); finish(); return; }
    if (dsBoss && !dsBoss._dsPaid && !dsBoss._dsBlast && mapState.mobs.indexOf(dsBoss) < 0) { payLoot(dsBoss); finish(); return; }   
    if (mapState.mobs.some(function (m) { return m && !m._dead && m.curHp > 0; })) return;
    var ids = pool(); if (!ids.length) return;
    var id = (window.__afkDsForceBoss && DB.mobs[window.__afkDsForceBoss]) ? window.__afkDsForceBoss : ids[Math.floor(Math.random() * ids.length)], base = DB.mobs[id];
    var m = { ...base, curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus() };
    mapState.mobs[idx] = m;
    var keep = { w: player.sherineWorld, mad: player.sherineMad, dream: player.sherineDream };
    var mode = player.sherineDream ? 'dream' : 'mad';   
    try {
      player.sherineMad = true; player.sherineDream = mode === 'dream';
      applySherineBuff(idx);
      if (mode === 'dream' && window.__afkDreamHell && !m._dream) window.__afkDreamHell.applyDream(m);
    } finally { player.sherineWorld = keep.w; player.sherineMad = keep.mad; player.sherineDream = keep.dream; }
    m._dsMode = mode;
    if (m.hard && typeof initHardSkin === 'function') initHardSkin(m);
    m.transformTo = null;   
    m._dreamStar = true; m._dsName = NAME; m._dsBorn = S().ticks || 0; m._dsRage = m.rageDmgMult || 1;
    m._dsLoot = rollLoot();   
    dsBoss = m;
    
    
    var party = 1 + ((player.allies || []).filter(function (a) { return a && !a._downed; }).length);
    m._dsParty = Math.max(1, Math.min(16, party));
    m.hp = m.curHp = Math.round(DS.hp * (m._dsParty / 16) * DS.hpScale);
    
    m.ac = DS.ac; m.dr = DS.dr; m.hard = false; m.hardSkin = 0; m._noBossRegen = true;   
    m.regenHp = 0; m._dreamRegen = 0;
    
    m.dmg = DS.atk.slice(); m.db = DS.db; m.hit = DS.hit; m.atkSpd = DS.spd;   
    m.mr = DS.mr;
    ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = DS.res; });
    if (mode === 'mad') {   
      m.ac = Math.round(DS.ac * 0.5); m.dr = Math.round(DS.dr * 0.5); m.mr = Math.round(DS.mr * 0.5);
      ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = Math.round(DS.res * 0.5); });
    }
    hookDamage();
    m.exp = 0; m.goldMin = 0; m.goldMax = 0; m.noGold = true;
    sys('<span class="font-bold" style="color:#c084fc;">\u5922\u5883\u7684\u88c2\u7e2b\u7121\u8072\u5f35\u958b\uff0c' + NAME + '\u2014\u2014' + base.n + '\u7684\u6295\u5f71\u2014\u2014\u81ea\u661f\u5c51\u4e2d\u8d70\u51fa\u3002</span>');
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(m); } catch (e) {} }
    if (!S().ff) { try { renderMobs(); } catch (e) {} }
  };

  
  var members = function () {
    var a = [];
    if (!player.dead) a.push(player);
    GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) a.push(x); });
    return a;
  };
  var nameOf = function (t) { return t === player ? '\u4f60' : '\u5354\u529b·' + (t._allyName || '\u50ad\u5175'); };
  var hurt = function (t, dmg, why) {
    dmg = Math.max(1, Math.floor(dmg));
    if (window.__afkPetTank && why !== '\u6b7b\u4ea1\u85e5\u6c34' && why !== '\u8840\u58c1\u7a7a\u9593') { dmg = window.__afkPetTank.split(t, dmg); if (!(dmg > 0)) return false; }   
    if (t === player) {
      player.hp -= dmg;
      if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; }
    } else {
      t.curHp -= dmg;
      if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; log('<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ' + t._allyName + ' \u88ab' + why + '\u64ca\u5012\u3002</span>'); }
    }
    return false;
  };
  var hpNow = function (t) { return t === player ? (player.hp || 0) : (t.curHp || 0); };
  var pctAll = function (pct, why) { var dead = false; members().forEach(function (x) { if (dead) return; dead = hurt(x, (x.mhp || 1) * pct, why); }); return dead; };
  var dispel = function (m, t) {
    if (t === player) { try { applyMobMagic(m, { type: 'dispel', skn: '\u9b54\u6cd5\u76f8\u6d88\u8853' }); } catch (e) {} return; }
    var kept = {};
    for (var k in (t.buffs || {})) { var d = DB.skills[k]; if (k === 'poly' || (d && d.summon)) kept[k] = t.buffs[k]; }
    t.buffs = kept;
    log('<span class="text-fuchsia-300">' + NAME + '</span> \u4f4e\u8aa6\u76f8\u6d88\u4e4b\u5492\uff0c' + nameOf(t) + ' \u8eab\u4e0a\u7684\u795d\u798f\u76e1\u6578\u525d\u843d\u3002');
  };
  var stun = function (m, t) {
    var sk = { type: 'stun', pbase: 250, skn: '\u885d\u64ca\u4e4b\u6688' };
    try { if (t === player) applyMobMagic(m, sk); else applyMobMagicToAlly(m, sk, t); } catch (e) {}
  };

  var effRes = function (t, ele) {
    if (window.__afkEleMult) return window.__afkEleMult(t.d || {}, ele, false, true);   
    var d = t.d || {}, v = { fire: d.resFire, water: d.resWater, wind: d.resWind, earth: d.resEarth }[ele] || 0;
    var pct = (typeof effResistPct === 'function') ? effResistPct(v) : v;
    return Math.max(0, Math.min(1, 1 - pct / 100));
  };
  var invCnt = function (id) { return (player.inv || []).reduce(function (s2, i) { return s2 + (i && i.id === id ? Math.max(1, Math.floor(Number(i.cnt) || 1)) : 0); }, 0); };
  
  var coreCnt = function () { var m = window.__afkMatWh; return (m && m.on()) ? m.total('mat_crack_core') : invCnt('mat_crack_core'); };
  var takeN = function (id, k) {
    for (var i = player.inv.length - 1; i >= 0 && k > 0; i--) {
      var it = player.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c = Math.max(1, Math.floor(Number(it.cnt) || 1)), use = Math.min(c, k);
      k -= use; if (c - use <= 0) player.inv.splice(i, 1); else it.cnt = c - use;
    }
    return k <= 0;
  };

  
  var holy = function (m) { return !!(m && m._dsHolyUntil && (S().ticks || 0) <= m._dsHolyUntil); };
  window.__afkDsHoly = holy;   
  var oRW = window.reflectWallOnDamage;
  if (typeof oRW === 'function') {
    window.reflectWallOnDamage = function (mob, dmg) {
      if (holy(mob) && dmg > 0 && !mob._dead) {
        mob.curHp = Math.min(mob.hp, mob.curHp + dmg);
        var now = Date.now();
        if (!mob._dsHolyLog || now - mob._dsHolyLog >= 1000) { mob._dsHolyLog = now; log(tag('\u8056\u7d50\u754c', '#fde68a') + NAME + ' \u7684\u8056\u7d50\u754c\u541e\u6c92\u4e86\u4e00\u5207\u653b\u64ca\u3002\uff08\u552f\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\uff09'); }
        return;
      }
      
      try {
        var kind = arguments[2], mir = mob && mob._dsMirror, mirOn = !!(mir && mir.until >= (S().ticks || 0) && (mir.kind === kind || (mir.kind === 'phys' && (kind === 'melee' || kind === 'ranged'))));
        if (mob && mob._dreamStar && dmg > 0 && ((mob._dsWallUntil || 0) >= (S().ticks || 0) || mirOn) && !mob._dead) {
          var vv = arguments[3] || player, back = Math.max(1, Math.floor(dmg * DS.wallPct));
          if (vv === player ? !player.dead : !vv._downed) {
            hurt(vv, back, '\u8840\u58c1\u7a7a\u9593');
            var nw = Date.now(); if (!mob._dsWallLog || nw - mob._dsWallLog >= 1000) { mob._dsWallLog = nw; log(tag('\u8840\u58c1\u7a7a\u9593', '#f87171') + nameOf(vv) + ' \u7684\u653b\u64ca\u649e\u4e0a\u8840\u58c1\uff0c' + back + ' \u9ede\u50b7\u5bb3\u6298\u8fd4\u3002'); }
          }
        }
      } catch (e) {}
      
      try {
        if (mob && mob._dreamStar && dmg > 0) {
          var a = Array.prototype.slice.call(arguments), v = a[3] || player;
          a[1] = Math.min(dmg, Math.max(1, Math.floor((Number(v.mhp) || 1) * 0.3)));
          return oRW.apply(this, a);
        }
      } catch (e) {}
      return oRW.apply(this, arguments);
    };
  }
  var oCap = window.__afkDotCap;
  window.__afkDotCap = function (m, dmg) { if (holy(m)) return 0; return typeof oCap === 'function' ? oCap.apply(this, arguments) : dmg; };
  var holyMob = function () { return (mapState.mobs || []).filter(function (m) { return m && m._dreamStar && holy(m); })[0] || null; };
  var CANCEL_MARK = 'foulWater';   
  var oHas = window.teamHasCurableStatus;
  if (typeof oHas === 'function') window.teamHasCurableStatus = function (kinds) {
    if (on() && kinds && kinds.indexOf(CANCEL_MARK) >= 0 && holyMob()) return true;
    return oHas.apply(this, arguments);
  };
  var oClean = window.teamCleanseOne;
  if (typeof oClean === 'function') window.teamCleanseOne = function (kinds) {
    var hm = on() && kinds && kinds.indexOf(CANCEL_MARK) >= 0 ? holyMob() : null;
    if (hm) {
      hm._dsHolyUntil = 0;
      log(tag('\u9b54\u6cd5\u76f8\u6d88\u8853', '#86efac') + '\u8056\u7d50\u754c\u61c9\u8072\u788e\u88c2\uff0c' + NAME + ' \u518d\u5ea6\u66b4\u9732\u65bc\u5200\u92d2\u4e4b\u4e0b\u3002');
      return player;
    }
    return oClean.apply(this, arguments);
  };

  var useCancelScroll = function (m) {
    if (invCnt('afk_cancel_scroll') > 0 && takeN('afk_cancel_scroll', 1)) {
      m._dsHolyUntil = 0;
      log(tag('\u76f8\u6d88\u8853\u5377\u8ef8', '#86efac') + '\u4f60\u6495\u958b\u4e00\u5f35\u76f8\u6d88\u8853\u5377\u8ef8\uff0c\u8056\u7d50\u754c\u61c9\u8072\u788e\u88c2\u3002\uff08\u5269 ' + invCnt('afk_cancel_scroll') + ' \u5f35\uff09');
      try { if (typeof renderTabs === 'function' && !S().ff) renderTabs(true); } catch (e) {}
    }
  };
  
  var teamCanCancel = function () {
    try {
      var sk = DB.skills.sk_cancel || {}, mp = sk.mp || 40;
      var blocked = function (st) { return typeof dispelCasterBlocked === 'function' && dispelCasterBlocked(st); };
      if ((player.skills || []).indexOf('sk_cancel') >= 0 && !player.dead && (player.mp || 0) >= mp && !blocked(player.statuses)) {
        var cb = document.getElementById('auto-sk-' + 'sk_cancel'); if (cb && cb.checked) return true;
      }
      return GiranPartyView.combatAllies().some(function (a) { return a && !a._downed && (a.skills || []).indexOf('sk_cancel') >= 0 && (a.mp || 0) >= mp && !blocked(a.statuses); });
    } catch (e) { return false; }
  };
  
  var SEC = 10;
  var every = function (age, sec) { return age > 0 && age % (sec * SEC) === 0; };
  var timeline = function () {
    if (!on() || player.dead) return;
    var t = S().ticks || 0;
    for (var i = 0; i < mapState.mobs.length; i++) {
      var m = mapState.mobs[i];
      if (!m || !m._dreamStar || m._dead || m.curHp <= 0) continue;
      var age = t - (m._dsBorn || t);
      var team = members(); if (!team.length) return;
      var pick = function () { return team[Math.floor(Math.random() * team.length)]; };
      if (m._dsIllu && t > m._dsIllu) { m._dsIllu = 0; log(NAME + ' \u7684\u5e7b\u5f71\u892a\u53bb\uff0c\u56de\u6b78\u672c\u76f8\u3002'); }
      
      m.rageDmgMult = m._dsRage * rageOf(m) * (m._dsIllu ? 1.5 : 1) * (full(m) ? 1 : 0.5);
      if (!full(m)) {   
        if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '\u661f\u8755'); log(tag('\u661f\u8755', '#a78bfa') + '\u661f\u5149\u4e00\u6697\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(DS.eclipse * 100) + '% \u7684\u751f\u547d\u3002'); }
        if (age >= 900 * SEC) { m.curHp = 0; m._dsBlast = true; sys('<span class="text-red-500 font-bold">' + NAME + ' \u7684\u8eab\u8ec0\u5316\u70ba\u5149\u7130\u70b8\u88c2\uff0c\u5922\u5883\u96a8\u4e4b\u5d29\u584c\u2014\u2014\u7121\u4eba\u751f\u9084\u3002</span>'); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } }); player.hp = 0; forceDie(); return; }
        continue;
      }
      if (age > 0 && age % (60 * SEC) === 0) {
        log(tag('\u66b4\u8d70', '#ef4444') + NAME + ' \u7684\u6bba\u610f\u53c8\u6df1\u4e86\u4e00\u5c64\uff08\u50b7\u5bb3 +' + Math.round((rageOf(m) - 1) * 100) + '%\uff09\u3002' + (phaseOf(m) === 'phys' ? tag('\u661f\u8f1d\u8b77\u7532', '#fde68a') + '\u5200\u528d\u4e4b\u50b7\u6e1b\u4e09\u6210\u3002' : tag('\u5922\u7d17', '#c4b5fd') + '\u5492\u6587\u4e4b\u50b7\u6e1b\u4e09\u6210\u3002'));
      }
      
      if (age === 240 * SEC || age === 480 * SEC) {
        log(tag('\u66b4\u6c23', '#dc2626') + NAME + ' \u7684\u6bba\u610f\u70b8\u88c2\u958b\u4f86\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP ' + Math.round(DS.burst * 100) + '% \u7684\u885d\u64ca\u3002');
        if (pctAll(DS.burst, '\u66b4\u6c23')) return;
      }
      
      if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '\u661f\u8755'); log(tag('\u661f\u8755', '#a78bfa') + '\u661f\u5149\u4e00\u6697\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(DS.eclipse * 100) + '% \u7684\u751f\u547d\u3002'); }
      if (every(age, 35)) { var top = team.slice().sort(function (a, b) { return hpNow(b) - hpNow(a); })[0]; if (top) { hurt(top, hpNow(top) * DS.devour, '\u5922\u566c'); log(tag('\u5922\u566c', '#f0abfc') + NAME + ' \u54ac\u5411\u751f\u547d\u6700\u76db\u7684 ' + nameOf(top) + '\uff0c\u596a\u8d70\u5176\u73fe\u6709\u751f\u547d\u7684 ' + Math.round(DS.devour * 100) + '%\u3002'); } }
      if (age >= 150 * SEC && every(age - 30 * SEC, 60)) { pctAll(DS.fall, '\u589c\u661f'); log(tag('\u589c\u661f', '#fb7185') + '\u5922\u5883\u7684\u661f\u8fb0\u5d29\u843d\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP ' + Math.round(DS.fall * 100) + '% \u7684\u50b7\u5bb3\u3002'); }
      if (every(age, 15)) dispel(m, pick());
      if (every(age, 30)) {
        stun(m, pick());
        if (!holy(m)) {
          m._dsHolyUntil = Infinity;
          log(tag('\u8056\u7d50\u754c', '#fde68a') + NAME + ' \u5f35\u958b\u8056\u7d50\u754c\uff0c\u5200\u528d\u8207\u5492\u6587\u7686\u4e0d\u5f97\u8fd1\u8eab\u3002\uff08\u552f\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\uff09');
          
          if (teamCanCancel()) m._dsScrollAt = t + 3 * SEC; else useCancelScroll(m);
        }
      }
      if (m._dsScrollAt && t >= m._dsScrollAt) { m._dsScrollAt = 0; if (holy(m)) useCancelScroll(m); }
      if (every(age, DS.wallEvery)) {
        m._dsWallUntil = t + 3 * SEC;
        log(tag('\u8840\u58c1\u7a7a\u9593', '#f87171') + NAME + ' \u5468\u8eab\u8840\u58c1\u6e67\u52d5\uff0c3 \u79d2\u5167\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u7684\u50b7\u5bb3\u90fd\u6709\u4e00\u6210\u539f\u8def\u6298\u8fd4\u3002');
      }
      if (every(age, 60)) { try { applyMobMagic(m, { type: 'self_buff', buffKind: 'guard', skn: '\u5805\u56fa\u9632\u79a6', drBase: 10, dr50: 12, drStep: 2 }); } catch (e) {} }
      if (age === 180 * SEC) { m._dsIllu = t + 30 * SEC; log(tag('\u5e7b\u8853\u30fb\u5168\u5e7b\u89ba', '#a78bfa') + NAME + ' \u5316\u4f5c\u5343\u91cd\u5e7b\u5f71\uff0c30 \u79d2\u5167\u50b7\u5bb3 ×1.5\u3002'); }
      if (age === 300 * SEC) { m._dsMirror = { kind: 'magic', until: t + 10 * SEC }; log(tag('\u93e1\u53cd\u5c04', '#93c5fd') + NAME + ' \u7acb\u8d77\u93e1\u9762\uff0c10 \u79d2\u5167\u5492\u6587\u7684\u4e00\u6210\u5c07\u6620\u56de\u65bd\u8853\u8005\u3002'); }
      if (age === 360 * SEC) { m._dsMirror = { kind: 'phys', until: t + 10 * SEC }; log(tag('\u75bc\u75db\u6b61\u6109', '#fca5a5') + NAME + ' \u6c89\u9189\u65bc\u75db\u695a\u4e4b\u4e2d\uff0c10 \u79d2\u5167\u5200\u528d\u4e4b\u50b7\u7684\u4e00\u6210\u5c07\u53cd\u566c\u5176\u4e3b\u3002'); }
      if (age >= 420 * SEC && age % SEC === 0) {
        var dead = false;
        members().forEach(function (x) {
          if (dead) return;
          var dm = ['earth', 'water', 'fire', 'wind'].reduce(function (a, e) { return a + 100 * effRes(x, e); }, 0);
          if (dm >= 1) dead = hurt(x, dm, '\u56db\u5c6c\u6027\u98a8\u66b4');
        });
        if (age % (10 * SEC) === 0) log(tag('\u56db\u5c6c\u6027\u98a8\u66b4', '#fb923c') + '\u5730\u3001\u6c34\u3001\u706b\u3001\u98a8\u56db\u9053\u6d2a\u6d41\u5e2d\u6372\u5168\u968a\uff08\u6bcf\u79d2\u5404 100\uff0c\u53d7\u5c6c\u6027\u6297\u6027\u6e1b\u514d\uff09\u3002');
        if (dead) return;
      }
      if (age >= 605 * SEC && age <= 611 * SEC && (age - 605 * SEC) % (2 * SEC) === 0) {
        var k4 = (age - 605 * SEC) / (2 * SEC), nm = ['\u6d41\u661f\u96e8', '\u51b0\u96ea\u98b6\u98a8', '\u96f7\u9706\u98a8\u66b4', '\u5927\u5730\u5d29\u88c2'][k4], ele = ['fire', 'water', 'wind', 'earth'][k4];
        log(tag('\u7a76\u6975\u9b54\u6cd5\u30fb' + nm, '#f472b6') + NAME + ' \u8a60\u5531\u7981\u5fcc\u7684\u7a76\u6975\u9b54\u6cd5\uff0c\u5168\u968a\u53d7\u5230\u6700\u5927 HP 12% \u7684\u50b7\u5bb3\uff08\u53d7\u5c6c\u6027\u6297\u6027\u6e1b\u514d\uff0c\u81f3\u5c11 5%\uff09\u3002');
        var dd = false;
        members().forEach(function (x) { if (dd) return; var mh = x.mhp || x.hp || x.curHp || 1; dd = hurt(x, Math.max(mh * 0.05, mh * 0.12 * effRes(x, ele)), '\u7a76\u6975\u9b54\u6cd5'); });
        if (dd) return;
      }
      if (age >= 900 * SEC) {
        sys('<span class="text-red-500 font-bold">' + NAME + ' \u7684\u8eab\u8ec0\u5316\u70ba\u5149\u7130\u70b8\u88c2\uff0c\u5922\u5883\u96a8\u4e4b\u5d29\u584c\u2014\u2014\u7121\u4eba\u751f\u9084\u3002</span>');
        GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } });
        m.curHp = 0; m._dsBlast = true;
        player.hp = 0; forceDie();
        return;
      }
    }
  };
  
  var forceDie = function () {
    window.__afkForceDeath = true;
    try { if (typeof killPlayer === 'function') killPlayer(); } finally { window.__afkForceDeath = false; }
    try { if (S().dreamStar && S().riftRun && player && !player.dead) { riftEndRun(); setMapSelectors('town_rift'); changeMap(true); saveGame(); } } catch (e) {}
  };
  var oTick = window.tick;
  window.tick = function () {
    var t0 = S().ticks;
    try { return oTick.apply(this, arguments); }
    finally { if (S().ticks !== t0) { try { timeline(); } catch (e) { console.warn('[AFK-dreamstar] timeline', e); } } }   
  };

  
  var trialFull = function () { return on() && (mapState.mobs || []).some(function (m) { return m && m._dreamStar && !m._dead && m._dsMode !== 'mad'; }); };
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  if (typeof window.useItem === 'function') {
    var oUse = window.useItem;
    window.useItem = function (u) {
      var it = trialFull() ? (player.inv || []).find(function (i) { return i && i.uid === u; }) : null;
      if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
      var h0 = player.hp, r = oUse.apply(this, arguments), gain = player.hp - h0;
      if (gain > 0) { var half = Math.floor(gain / 2); player.hp = h0 + (gain - half); hurt(player, half, '\u6b7b\u4ea1\u85e5\u6c34'); log(tag('\u6b7b\u4ea1\u85e5\u6c34', '#f87171') + '\u5922\u5883\u626d\u66f2\u4e86\u85e5\u6548\uff1a\u56de\u5fa9 ' + (gain - half) + '\uff0c\u540c\u6642\u707c\u50b7 ' + half + '\u3002'); }
      return r;
    };
  }
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!trialFull()) return oAp.apply(this, arguments);
      var h0 = ally.curHp, r = oAp.apply(this, arguments), gain = (ally.curHp || 0) - h0;
      if (gain > 0) { var half = Math.floor(gain / 2); ally.curHp = h0 + (gain - half); hurt(ally, half, '\u6b7b\u4ea1\u85e5\u6c34'); }
      return r;
    };
  }

  
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var MATS = [['afk_dream_crystal', 30], ['afk_hell_essence', 20], ['afk_contempt_earth', 8], ['afk_contempt_water', 8], ['afk_contempt_wind', 8], ['afk_contempt_fire', 8], ['afk_dark_stardust', 8], ['afk_dream_dust', 4], ['afk_abyss_key', 2]];
  
  var FATE = [['royal', '\u738b\u65cf', '\u738b\u51a0'], ['knight', '\u9a0e\u58eb', '\u65b7\u528d'], ['elf', '\u5996\u7cbe', '\u5f13\u5f26'], ['mage', '\u6cd5\u5e2b', '\u6cd5\u5178'], ['dark', '\u9ed1\u6697\u5996\u7cbe', '\u6697\u5203'], ['dragon', '\u9f8d\u9a0e\u58eb', '\u9f8d\u9c57'], ['illusion', '\u5e7b\u8853\u5e2b', '\u5e7b\u6676'], ['warrior', '\u6230\u58eb', '\u6230\u65a7']];
  var FATE_IDS = FATE.map(function (f) { return 'afk_fate_' + f[0]; });
  FATE.forEach(function (f) {
    var id = 'afk_fate_' + f[0]; if (DB.items[id]) return;
    DB.items[id] = { n: '\u4e0d\u5c48\u7684\u547d\u904b(' + f[1] + ')', type: 'etc', p: 0, c: 'text-amber-200', noUse: true, noSell: true, gachaWeight: 0, img: 'assets/icons/items/\u4e0d\u5c48\u7684\u547d\u904b.png',
      d: '\u4e00\u679a\u523b\u8457' + f[2] + '\u7d0b\u6a23\u7684\u547d\u904b\u788e\u7247\u2014\u2014' + f[1] + '\u7684\u9748\u9b42\u4e00\u6b21\u6b21\u5012\u4e0b\uff0c\u53c8\u4e00\u6b21\u6b21\u7ad9\u8d77\u3002\u6697\u5922\u661f\u8ff4\u30fb\u661f\u8ff4\u8a66\u7149\u7684\u982d\u76ee\u5fc5\u5b9a\u6389\u843d\u4e00\u9846\uff08\u96a8\u6a5f\u8077\u696d\uff09\u3002\u516b\u8077\u696d\u5404\u4e00\u9846\u5168\u90e8\u96c6\u9f4a\uff0c\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u6703\u70ba\u8d70\u904e\u8f2a\u8ff4\u7684\u4eba\u518d\u6b21\u958b\u9580\uff08\u7b2c\u4e8c\u6b21\u8f49\u751f\uff0c\u5167\u5bb9\u66ab\u7121\uff09\u3002' };
  });
  var fateHave = function () { var M = window.__afkMatWh, mw = M && M.on && M.on() ? M : null; return FATE_IDS.filter(function (id) { return invCnt(id) > 0 || (mw && mw.wh(id) > 0); }).length; };   
  var pickW = function (arr) { var tot = 0; arr.forEach(function (x) { tot += x[1]; }); var r = Math.random() * tot; for (var i = 0; i < arr.length; i++) { r -= arr[i][1]; if (r < 0) return arr[i][0]; } return arr[arr.length - 1][0]; };
  var addDia = function (n) { try { if (typeof window.pandoraAdjustSharedDiamonds === 'function') return !!(window.pandoraAdjustSharedDiamonds(n) || {}).ok; } catch (e) {} return false; };
  
  var relicBases = function () {
    return Object.keys(DB.items).filter(function (id) {
      var d = DB.items[id];
      return d && typeof isRelic === 'function' && isRelic(d) && !d.relicPlus && !d.isArrow && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && ['pet', 'petwpn', 'petarm', 'doll'].indexOf(d.slot) < 0;
    });
  };
  var randomAscRelic = function () {
    var RP = window.__afkRelicPlus; if (!RP) return null;
    var bases = relicBases();
    for (var tries = 0; tries < 20 && bases.length; tries++) {
      var b = bases[Math.floor(Math.random() * bases.length)];
      var cap = 15; try { cap = enhanceCap(DB.items[b]) <= 5 ? 5 : 15; } catch (e) { cap = DB.items[b].type === 'acc' ? 5 : 15; }
      var id = RP.makeId(b, cap, null, 0);
      if (RP.ensure(id)) return id;
    }
    return null;
  };
  
  
  var rollLoot = function () {
    var L = [];
    L.push(['item', TS[Math.floor(Math.random() * TS.length)], 1]);
    L.push(['dia', 5000]);
    L.push(['item', FATE_IDS[Math.floor(Math.random() * FATE_IDS.length)], 1]);
    if (Math.random() < 0.5) { for (var q = 0; q < 3; q++) L.push(['item', pickW(MATS), 1]); }
    
    return L;
  };
  var payLoot = function (m) {
    if (!m || !m._dreamStar || m._dsPaid || m._dsBlast) return false;
    m._dsPaid = true;
    var info = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
    try { _lootMobInfo = { n: NAME, lv: m.lv, boss: true }; } catch (e) {}
    try {
      var got = [];
      (m._dsLoot || rollLoot()).forEach(function (x) {
        if (x[0] === 'dia') { if (addDia(x[1])) got.push('\u9f8d\u4e4b\u947d\u77f3 ' + x[1]); return; }
        if (DB.items[x[1]]) { gainItem(x[1], x[2]); got.push(DB.items[x[1]].n); }
      });
      sys('<span class="font-bold" style="color:#c084fc;">' + NAME + ' \u5316\u4f5c\u661f\u5c51\u6563\u53bb\u3002</span>' + (got.length ? '<span class="text-fuchsia-200">\u5b83\u907a\u4e0b\u4e86\uff1a' + got.join('\u3001') + '</span>' : '<span class="text-slate-400">\u5922\u5883\u4ec0\u9ebc\u4e5f\u6c92\u6709\u7559\u4e0b\u3002</span>'));
    } catch (e) { console.warn('[AFK-dreamstar] \u6389\u843d', e); }
    finally { try { _lootMobInfo = info; } catch (e) {} }
    return true;
  };
  var deadBoss = function (m) { return !!(m && m._dreamStar && !m._dsBlast && (m._dead || !(m.curHp > 0))); };
  var finish = function () {
    if (S()._dsOver) return;
    S()._dsOver = true;
    
    setTimeout(function () {
      try {
        if (!S().dreamStar || !S().riftRun) return;
        riftEndRun(); setMapSelectors('town_rift'); changeMap(true); saveGame();
      } catch (e) { console.warn('[AFK-dreamstar] \u96e2\u958b', e); }
    }, 300);
  };
  var sweepDead = function () {   
    if (!on() || typeof mapState === 'undefined' || !mapState.mobs) return;
    mapState.mobs.concat(dsBoss ? [dsBoss] : []).forEach(function (m) { if (deadBoss(m) && !m._dsPaid && m._dsDeadSeen) { if (payLoot(m)) finish(); } else if (deadBoss(m)) m._dsDeadSeen = true; });
  };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
    if (!m || !m._dreamStar) return oKill.apply(this, arguments);
    m._afkDreamPaid = true;                
    var gI = window.gainItem, aC = window.acquireCard;
    window.gainItem = function () { return false; };
    if (typeof aC === 'function') window.acquireCard = function () { return false; };
    var r;
    try { r = oKill.apply(this, arguments); }
    finally { window.gainItem = gI; if (typeof aC === 'function') window.acquireCard = aC; }
    if (deadBoss(m) && payLoot(m)) finish();
    return r;
  };
  if (typeof window.tick === 'function') {
    var oTickL = window.tick;
    window.tick = function () { var r = oTickL.apply(this, arguments); try { sweepDead(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  var oRecord = window.riftRecord;
  if (typeof oRecord === 'function') window.riftRecord = function () { if (S().dreamStar) return; return oRecord.apply(this, arguments); };
  var oEnd = window.riftEndRun;
  window.riftEndRun = function () {
    var ds = !!(S().dreamStar && S().riftRun);
    if (ds) { try { (mapState.mobs || []).concat(dsBoss ? [dsBoss] : []).forEach(function (m) { if (deadBoss(m)) payLoot(m); }); } catch (e) {} dsBoss = null; }
    var keep = player.riftRewardMs;
    var r = oEnd.apply(this, arguments);
    if (ds) { player.riftRewardMs = keep; S().dreamStar = false; S()._dsOver = false; sys('<span class="text-fuchsia-300">\u4f60\u81ea\u5922\u5883\u4e2d\u9192\u8f49\uff0c\u96e2\u958b\u4e86\u6697\u5922\u661f\u8ff4\u3002</span>'); }
    return r;
  };

  
  var SOLO_CORES = 1000;
  window.enterDreamStar = function (mode) {
    if (!dsOn) return;
    if (mode === 'multi') { sys('<span class="text-amber-300">\u5883\u6ec5\u4ea1\u57df\u7684\u9580\u6249\u5c1a\u672a\u958b\u555f\uff08\u591a\u4eba\u6a21\u5f0f\u5c1a\u672a\u958b\u653e\uff09\uff0c\u76ee\u524d\u53ea\u80fd\u7368\u81ea\u5165\u5922\u3002</span>'); return; }
    if ((player.lv || 1) < 40) { sys('<span class="text-red-400">\u4f60\u7684\u529b\u91cf\u5c1a\u6dfa\uff08\u9700 Lv40\uff09\uff0c\u5922\u5883\u62d2\u4f60\u65bc\u9580\u5916\u3002</span>'); return; }
    if (!(player.sherineMad && player.sherineDream)) { sys('<span class="text-red-400">\u661f\u8ff4\u8a66\u7149\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\u958b\u555f\u2014\u2014\u5148\u5230\u5e2d\u7433\u795e\u6bbf\u7948\u79b1\u3002</span>'); return; }
    if (player.riftRewardMs != null) { sys('<span class="text-amber-300">\u8acb\u5148\u5728\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u9818\u53d6\u734e\u52f5\uff0c\u518d\u8e0f\u5165\u6697\u5922\u661f\u8ff4\u3002</span>'); return; }
    var have = coreCnt();
    if (have < SOLO_CORES) { sys('<span class="text-red-400">\u5165\u5922\u9700\u8981 ' + SOLO_CORES + ' \u9846\u9f9c\u88c2\u4e4b\u6838\uff08\u4f60\u53ea\u6709 ' + have + ' \u9846\uff09\u3002</span>'); return; }
    
    if (player.sherineDream && mode !== 'force' && invCnt('afk_cancel_scroll') < 1) {
      var canCancel = [player].concat(GiranPartyView.combatAllies()).some(function (a) { return a && !a._downed && (a.skills || []).indexOf('sk_cancel') >= 0; });
      if (!canCancel) {
        var msg = '\u4f60\u8eab\u4e0a\u6c92\u6709\u300c\u76f8\u6d88\u8853\u5377\u8ef8\u300d\uff0c\u968a\u4f0d\u88e1\u4e5f\u6c92\u6709\u4eba\u6703\u300c\u9b54\u6cd5\u76f8\u6d88\u8853\u300d\u3002\n\n\u661f\u8ff4\u8a66\u7149\u7684\u982d\u76ee\u6bcf 30 \u79d2\u5f35\u958b\u8056\u7d50\u754c\uff0c\u53ea\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u7834\u2014\u2014\u6c92\u6709\u7684\u8a71\u5b83\u5e7e\u4e4e\u4e00\u76f4\u7121\u6575\uff0c\u5341\u4e94\u5206\u9418\u5167\u6253\u4e0d\u5012\u3002\n\n\u76f8\u6d88\u8853\u5377\u8ef8\uff1a\u71c3\u67f3\u6751\u300c\u54c8\u746a\u5927\u5e2b\u300d\u8ca9\u552e\uff0c\u6bcf\u5f35 10 \u9846\u9f8d\u4e4b\u947d\u77f3\uff0c\u5e36\u5728\u8eab\u4e0a\u6703\u81ea\u52d5\u4f7f\u7528\uff08\u4e00\u5834\u7d04 30 \u5f35\uff09\u3002';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u661f\u8ff4\u8a66\u7149\uff1a\u7f3a\u5c11\u9b54\u6cd5\u76f8\u6d88\u8853', message: msg, okText: '\u4ecd\u8981\u9032\u5165', cancelText: '\u5148\u53bb\u6e96\u5099', onOk: function () { window.enterDreamStar('force'); } });
        else if (confirm(msg + '\n\n\u4ecd\u8981\u9032\u5165\u55ce\uff1f')) window.enterDreamStar('force');
        return;
      }
    }
    try { var MW = window.__afkMatWh; if (MW && MW.on() && !MW.pull('mat_crack_core', SOLO_CORES)) { sys('<span class="text-red-400">\u5009\u5eab\u66ab\u6642\u7121\u6cd5\u53d6\u51fa\u9f9c\u88c2\u4e4b\u6838\u3002</span>'); return; } } catch (e) {}
    var p = player, snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; });
    takeN('mat_crack_core', SOLO_CORES - 1);   
    S().dreamStar = true; S()._dsOver = false;
    try { window.enterRift(); } finally {
      if (!S().riftRun) { S().dreamStar = false; p.inv = snap; snap.forEach(function (x, j2) { if (x) x.cnt = cnts[j2]; }); }
    }
    if (S().dreamStar) sys('<span class="font-bold" style="color:#c084fc;">' + SOLO_CORES + ' \u9846\u9f9c\u88c2\u4e4b\u6838\u5728\u638c\u4e2d\u788e\u88c2\uff0c\u4f60\u6c89\u5165\u6697\u5922\u661f\u8ff4\u3002\u5922\u5883\u8005\u7684\u6295\u5f71\u5df2\u5728\u7b49\u5019\u2014\u2014\u5341\u4e94\u5206\u9418\u5167\u672a\u80fd\u64ca\u5012\uff0c\u5b83\u5c07\u8207\u5922\u5883\u4e00\u540c\u5d29\u6bc0\u3002</span>');
  };
  var hasAllTS = function () { return TS.every(function (id) { return invCnt(id) > 0; }); };
  
  window.enterHades = function () {
    if (!hadesOn) { sys('<span class="text-slate-300">\u51a5\u738b\u57df\uff08\u5916\u639b\u958b\u95dc\uff09\u76ee\u524d\u95dc\u9589\u3002</span>'); return; }
    if (!hasAllTS()) { sys('<span class="text-red-400">\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u672a\u9f4a\uff0c\u51a5\u738b\u57df\u7684\u5927\u9580\u7d0b\u7d72\u4e0d\u52d5\u3002</span>'); return; }
    if (player.rebirth > 0) {
      if (fateHave() >= FATE_IDS.length) sys('<span class="font-bold" style="color:#fda4af;">\u516b\u9846\u4e0d\u5c48\u7684\u547d\u904b\u5728\u638c\u4e2d\u5171\u9cf4\uff0c\u51a5\u738b\u57df\u7684\u9580\u7e2b\u900f\u51fa\u5fae\u5149\u2014\u2014\u7b2c\u4e8c\u6b21\u8f49\u751f\u7684\u5167\u5bb9\u5c1a\u672a\u958b\u653e\uff08\u8f49\u751f\u8cc7\u8a0a\uff1a\u66ab\u7121\uff09\u3002</span>');
      else sys('<span class="text-slate-300">\u4f60\u5df2\u8d70\u904e\u4e00\u6b21\u8f2a\u8ff4\u3002\u96c6\u9f4a\u516b\u8077\u696d\u7684\u300c\u4e0d\u5c48\u7684\u547d\u904b\u300d\uff08\u76ee\u524d ' + fateHave() + '\uff0f8\uff09\uff0c\u51a5\u738b\u57df\u624d\u6703\u518d\u6b21\u56de\u61c9\u3002</span>');
      return;
    }
    if ((player.lv || 1) < 100) { sys('<span class="text-red-400">\u51a5\u738b\u57df\u53ea\u63a5\u7d0d Lv100 \u7684\u9748\u9b42\uff08\u4f60\u76ee\u524d Lv' + (player.lv || 1) + '\uff09\u3002</span>'); return; }
    if (S().riftRun) { sys('<span class="text-amber-300">\u4f60\u4ecd\u8eab\u5728\u6642\u7a7a\u88c2\u75d5\u4e4b\u4e2d\uff0c\u5148\u96e2\u958b\u624d\u80fd\u8d70\u5411\u51a5\u738b\u57df\u3002</span>'); return; }
    var go = function () {
      player.hadesUnlocked = true;
      var r = (typeof window.doRebirth === 'function') ? window.doRebirth(true) : { ok: false, msg: '\u8f2a\u8ff4\u8f49\u751f\u672a\u555f\u7528\u3002' };
      if (!r || !r.ok) { sys('<span class="text-red-400">' + ((r && r.msg) || '\u8f2a\u8ff4\u5931\u6557') + '</span>'); return; }
      sys('<span class="font-bold" style="color:#fda4af;">\u51a5\u738b\u57df\u541e\u6c92\u4e86\u4f60\u534a\u751f\u7684\u4fee\u70ba\u3002\u9ed1\u6697\u9000\u53bb\u6642\uff0c\u4f60\u5728\u8aaa\u8a71\u4e4b\u5cf6\u7684\u6d77\u98a8\u4e2d\u91cd\u65b0\u775c\u958b\u96d9\u773c\u3002</span>');
      try { setMapSelectors('town_talking'); changeMap(true); } catch (e) {}
      try { saveGame(); } catch (e) {}
    };
    var msg = '\u26b0\ufe0f \u8f2a\u8ff4\u958b\u59cb\n\n\u9032\u5165\u51a5\u738b\u57df\u5c31\u6703\u8f2a\u8ff4\u8f49\u751f\uff1a\u7b49\u7d1a\u56de\u5230 1\u3001\u7d93\u9a57\u6b78\u96f6\uff0c\u4e26\u50b3\u9001\u56de\u8aaa\u8a71\u4e4b\u5cf6\u3002\n\u5c6c\u6027\u3001\u6280\u80fd\u3001\u88dd\u5099\u3001\u80cc\u5305\u90fd\u4fdd\u7559\uff08Lv50\uff5e100 \u7684 51 \u9ede\u5347\u7d1a\u9ede\u6578\u6536\u56de\uff0c\u7df4\u56de\u4f86\u518d\u62ff\uff09\uff1b\u63db\u4f86\u5c6c\u6027\u4e0a\u9650 200\u3001\u88dd\u5099\u4e0d\u9650\u8077\u696d\u3001\u9762\u677f\u80fd\u529b +50\u3002\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u8f2a\u8ff4\u4e00\u6b21\uff0c\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u26b0\ufe0f \u8f2a\u8ff4\u958b\u59cb', message: msg, okText: '\u9032\u5165\u51a5\u738b\u57df', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };
  window.unlockHades = window.enterHades;   
  if (typeof window.renderRiftEntrance === 'function') {
    var oEnt = window.renderRiftEntrance;
    window.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try {
        var box = container && container.querySelector('button[onclick="enterRift()"]');
        if (box && !container.querySelector('#afk-ds-box')) {
          var cores = coreCnt(), keys = invCnt('afk_abyss_key');
          var MWx = window.__afkMatWh, tsHave = TS.filter(function (id) { return invCnt(id) > 0 || !!(MWx && MWx.on() && MWx.wh(id) > 0); }).length;   
          var fbOk = true; try { var FBB = window.__afkFinalBoss, fr = FBB && FBB.rec ? FBB.rec() : null; if (FBB && FBB.rec) fbOk = !!(fr && !fr.pending); } catch (e) {}   
          var dsHtml = ('<button id="afk-ds-btn" onclick="enterDreamStar()" class="btn w-full py-4 text-xl font-bold ' + (cores >= SOLO_CORES ? 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-500' : 'bg-slate-700 border-slate-500 opacity-70') + ' border text-white shadow-lg">\ud83c\udf0c \u6697\u5922\u661f\u8ff4\u30fb\u55ae\u4eba\uff08\u9f9c\u88c2\u4e4b\u6838 ' + cores.toLocaleString() + '\uff0f' + SOLO_CORES + '\uff09</button>'
            + '<button id="afk-ds-multi" onclick="enterDreamStar(\'multi\')" class="btn w-full py-2 font-bold bg-slate-800 border border-slate-600 text-slate-300">\ud83d\udc65 \u6697\u5922\u661f\u8ff4\u30fb\u591a\u4eba\uff08\u5883\u6ec5\u4ea1\u57df\u9470\u5319 ' + keys + '\uff09\u2014 \u5c1a\u672a\u958b\u653e</button>'
            );   
          var hdHtml = (''
            + (player.rebirth > 0
              ? '<button id="afk-hades-btn" onclick="enterHades()" class="btn w-full py-3 font-bold bg-rose-950 border border-rose-700 text-rose-200 ' + (fateHave() >= 8 ? '' : 'opacity-80') + '">\u26b0\ufe0f \u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u30fb\u7b2c\u4e8c\u6b21\u8f49\u751f\uff08\u4e0d\u5c48\u7684\u547d\u904b ' + fateHave() + '\uff0f8\uff1b\u8f49\u751f\u8cc7\u8a0a\uff1a\u66ab\u7121\uff09</button>'
              : '<button id="afk-hades-btn" onclick="enterHades()" ' + (tsHave >= 6 && fbOk ? '' : 'disabled ') + 'class="btn w-full py-3 font-bold ' + (tsHave >= 6 && fbOk ? 'bg-rose-900 hover:bg-rose-800 border-rose-500' : 'bg-slate-800 border-slate-600 opacity-60') + ' border text-white">\u26b0\ufe0f \u9032\u5165\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u30fb\u8f2a\u8ff4\u8f49\u751f\uff08\u6642\u7a7a\u6750\u6599 ' + tsHave + '\uff0f6 \u7a2e\uff0c\u9700 Lv100' + (fbOk ? '' : '\uff0c\u8981\u5148\u6311\u6230\u904e\u6700\u7d42\u982d\u76ee\u300c\u5e2d\u7433\u300d') + '\uff09</button>')
          );
          box.insertAdjacentHTML('afterend', '<div id="afk-ds-box" class="flex flex-col gap-2">' + (dsOn ? dsHtml : '') + (hadesOn ? hdHtml : '') + '</div>');
        }
      } catch (e) {}
      return r;
    };
  }

  
  if (typeof window._renderMobsImpl === 'function') {
    var oRender = window._renderMobsImpl;
    window._renderMobsImpl = function () {
      var r = oRender.apply(this, arguments);
      try {
        (mapState.mobs || []).forEach(function (m) {
          if (!m || !m._dsName) return;
          var nmEl = document.querySelector('.mob-target[data-uid="' + m.uid + '"] .mob-name');
          if (!nmEl) return;
          var tg = nmEl.previousElementSibling;
          if (!tg || !tg.classList.contains('afk-ds-tag')) { tg = document.createElement('div'); tg.className = 'afk-ds-tag text-[11px] font-bold text-center'; tg.style.color = '#c084fc'; nmEl.parentNode.insertBefore(tg, nmEl); }
          tg.textContent = m._dsName + (holy(m) ? '\u3010\u8056\u7d50\u754c\u3011' : '');
        });
      } catch (e) {}
      return r;
    };
  }

  window.__afkDreamStar = { coreCnt: coreCnt, FATE_IDS: FATE_IDS, fateHave: function () { return fateHave(); }, on: on, pool: pool, randomAscRelic: randomAscRelic, timeline: timeline, NAME: NAME };
  console.log('[AFK-dreamstar] \u5df2\u555f\u7528\uff1a\u6697\u5922\u661f\u8ff4\uff08\u55ae\u6a5f\u7248\uff09');
})();

}catch(e){try{console.error("[pack] afk-dreamstar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('corrupt')) return;
  if (typeof DB === 'undefined' || typeof ANTHARAS_AREA_BOSS === 'undefined' || typeof window.antharasOnBossKill !== 'function' || typeof window.enterOblivionMap !== 'function') {
    console.warn('[AFK-corrupt] \u627e\u4e0d\u5230\u5b89\u5854\u745e\u65af\u526f\u672c\uff0c\u7565\u904e'); return;
  }

  var PARTS = ['\u5de2\u7a74\u5165\u53e3', '\u5de2\u7a74\u901a\u9053', '\u5de2\u7a74\u6df1\u8655', '\u68f2\u606f\u5730'];
  var DRAGONS = {
    fafurion: { pre: '\u7834\u6ec5', dragon: '\u6cd5\u5229\u6602', ele: 'water', res: 'resWater', doll: 'doll_\u6cd5\u5229\u6602', color: '#38bdf8',
      minions: [['\u7834\u6ec5\u7684\u6df1\u6df5\u6c34\u9748', '\u6df1\u6df5\u6c34\u9748'], ['\u7834\u6ec5\u7684\u9bca\u9b5a', '\u9bca\u9b5a'], ['\u7834\u6ec5\u7684\u6c34\u5143\u7d20\u5b88\u8b77\u8005', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005']],
      bosses: [['\u7834\u6ec5\u7684\u6c34\u7cbe\u9748\u738b', '\u6c34\u7cbe\u9748\u738b'], ['\u7834\u6ec5\u7684\u6c34\u9748\u4e4b\u4e3b', '\u6c34\u9748\u4e4b\u4e3b'], ['\u7834\u6ec5\u7684\u5361\u666e', '\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc']],
      skills: { breath: '\u5bd2\u51b0\u5674\u5410', crack: '\u6c34\u9f8d\u6f29\u6e26', quake: '\u51b0\u6cb3\u885d\u64ca' } },
    valakas: { pre: '\u6df1\u6df5', dragon: '\u5df4\u62c9\u5361\u65af', ele: 'fire', res: 'resFire', doll: 'doll_\u5df4\u62c9\u5361\u65af', color: '#f97316',
      minions: [['\u6df1\u6df5\u7684\u706b\u7130\u6230\u58eb', '\u6697\u9ed1\u706b\u7130\u6230\u58eb'], ['\u6df1\u6df5\u7684\u706b\u7130\u5f13\u7bad\u624b', '\u6697\u9ed1\u706b\u7130\u5f13\u7bad\u624b'], ['\u6df1\u6df5\u7684\u7194\u5ca9\u9ad8\u5d19', '\u7194\u5ca9\u9ad8\u5d19']],
      bosses: [['\u6df1\u6df5\u7684\u963f\u897f\u5854\u57fa\u5967', '\u706b\u7130\u963f\u897f\u5854\u57fa\u5967'], ['\u6df1\u6df5\u7684\u4f0a\u5f17\u5229\u7279', '\u6050\u6016\u7684\u4f0a\u5f17\u5229\u7279'], ['\u6df1\u6df5\u7684\u706b\u9748\u4e4b\u4e3b', '\u706b\u9748\u4e4b\u4e3b']],
      skills: { breath: '\u70c8\u7130\u5674\u5410', crack: '\u7194\u5ca9\u7206\u88c2', quake: '\u706b\u5c71\u9707\u64ca' } },
    lindvior: { pre: '\u707d\u5384', dragon: '\u6797\u5fb7\u62dc\u723e', ele: 'wind', res: 'resWind', doll: 'doll_\u6797\u5fb7\u62dc\u723e', color: '#4ade80',
      minions: [['\u707d\u5384\u7684\u6df1\u6df5\u98a8\u9748', '\u6df1\u6df5\u98a8\u9748'], ['\u707d\u5384\u7684\u98db\u9f8d', '\u98db\u9f8d'], ['\u707d\u5384\u7684\u7ffc\u9f8d', '\u7ffc\u9f8d']],
      bosses: [['\u707d\u5384\u7684\u98a8\u7cbe\u9748\u738b', '\u98a8\u7cbe\u9748\u738b'], ['\u707d\u5384\u7684\u98a8\u9748\u4e4b\u4e3b', '\u98a8\u9748\u4e4b\u4e3b'], ['\u707d\u5384\u7684\u98a8\u4e4b\u7259', '\u98a8\u4e4b\u7259']],
      skills: { breath: '\u98b6\u98a8\u5674\u5410', crack: '\u771f\u7a7a\u88c2\u5203', quake: '\u9f8d\u6372\u885d\u64ca' } }
  };
  var ELE_RES = { water: 'resWater', fire: 'resFire', wind: 'resWind', earth: 'resEarth' };
  var ELE_N = { water: '\u6c34', fire: '\u706b', wind: '\u98a8', earth: '\u5730' };

  
  var MAT = { scale: '\u9c57', bone: '\u9aa8', claw: '\u722a', blood: '\u8840', flesh: '\u8089', fang: '\u7259', eye: '\u773c', heart: '\u5fc3' };
  Object.keys(DRAGONS).forEach(function (key) {
    var C = DRAGONS[key];
    Object.keys(MAT).forEach(function (part) {
      var id = 'mat_' + key + '_' + part; if (DB.items[id]) return;
      var a = DB.items['mat_antharas_' + part] || {};
      DB.items[id] = { n: C.dragon + '\u4e4b' + MAT[part], type: 'etc', p: a.p || 1000, c: 'text-amber-300', noUse: true, gachaWeight: 0,
        img: 'assets/icons/items/' + C.dragon + '\u4e4b' + MAT[part] + '.png',
        d: '\u53d6\u81ea' + C.pre + '\u7684' + C.dragon + '\u7684\u9f8d\u4e4b\u7d20\u6750\uff08' + MAT[part] + '\uff09\uff0c\u4ecd\u6b98\u7559\u53e4\u9f8d\u6c23\u606f\u3002\u540c\u4e00\u689d\u9f8d\u7684\u5fc3\u3001\u722a\u3001\u773c\u3001\u7259\u3001\u8089\u3001\u9aa8\u3001\u8840\u3001\u9c57\u5404 1 \u500b\uff0c\u53ef\u4ee5\u8acb\u827e\u683c\u5c3c\u7d72\u5316\u6210\u9f8d\u5370\u788e\u7247\uff1b\u5fc3\u3001\u9c57\u3001\u9aa8\u4e5f\u662f\u9f8d\u4e4b\u76d4\u7532\u7684\u6750\u6599\u3002' };   
    });
  });

  
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var reSkill = function (m, sk, ele) {
    Object.keys(m).forEach(function (f) {
      if (!/^mag\d*$/.test(f) || !m[f] || typeof m[f] !== 'object') return;
      var g = m[f];
      if (g.ele === 'earth') g.ele = ele;
      if (g.skn === '\u5287\u6bd2\u5674\u5410') g.skn = sk.breath;
      else if (g.skn === '\u5730\u88c2\u8853' || g.skn === '\u5730\u9762\u9707\u88c2') g.skn = sk.crack;
      else if (g.skn === '\u5c6c\u6027\u5674\u5410') g.skn = sk.breath;
      else if (g.skn === '\u7926\u77f3\u6295\u64f2') g.skn = sk.quake;
    });
  };
  var aliasPairs = [], allMaps = [], finals = {}, areasOf = {}, keyOfMap = {};
  
  var STAGES = ['\u72c2\u6012', '\u767c\u760b', '\u7672\u72c2', '\u58ae\u843d', '\u6ec5\u5875', '\u6642\u7a7a'];
  var grow = function (m) {
    m.hp = Math.round((m.hp || 1) * 1.1); m.lv = (m.lv || 95) + 1;
    if (m.db != null) m.db = Math.round(m.db * 1.01);
    if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(1, Math.round(m.dmg[1] * 1.01))];
    Object.keys(m).forEach(function (f) { if (/^mag\d*$/.test(f) && m[f] && typeof m[f] === 'object' && m[f].db != null) m[f].db = Math.round(m[f].db * 1.01); });
  };
  var chainUp = function (ids, names) {   
    ids.forEach(function (id, i) {
      var m = DB.mobs[id]; if (!m) return;
      m.n = names[i]; m._afkDragonStage = i + 1;
      if (i < ids.length - 1) { m.transformTo = ids[i + 1]; m.transformHpPct = 0.01; m.transformFxText = names[i] + '\u9677\u5165' + STAGES[i]; m.transformLogText = '\u7684\u529b\u91cf\u518d\u5ea6\u66b4\u8d70\uff0c\u5316\u70ba\u300c' + STAGES[i] + '\u300d\u578b\u614b'; }
      else { delete m.transformTo; delete m.transformHpPct; delete m.transformFxText; delete m.transformLogText; }
    });
  };
  var extend = function (ids, names, fromIdx) {   
    for (var i = fromIdx; i < 7; i++) { if (DB.mobs[ids[i]]) continue; var m = clone(DB.mobs[ids[i - 1]]); m.n = names[i]; grow(m); DB.mobs[ids[i]] = m; }
  };
  Object.keys(DRAGONS).forEach(function (key) {
    var C = DRAGONS[key], ids = {};
    var mk = function (id, tpl, n, anim, extra) {
      var b = DB.mobs[tpl]; if (!b) return null;
      var m = clone(b); m.n = n; m.e = C.ele; reSkill(m, C.skills, C.ele);
      if (extra) Object.keys(extra).forEach(function (k) { m[k] = extra[k]; });
      m.afkCorrupt = key;
      DB.mobs[id] = m; ids[id] = 1;
      if (anim) aliasPairs.push([n, anim]);
      return id;
    };
    var p = 'cr_' + key + '_';
    mk(p + 'm1', 'ant_kama_nan', C.minions[0][0], C.minions[0][1]);
    mk(p + 'm2', 'ant_kama_flame', C.minions[1][0], C.minions[1][1]);
    mk(p + 'm3', 'ant_earth_wild_dragon', C.minions[2][0], C.minions[2][1]);
    mk(p + 'b1', 'ant_kama_flame_king', C.bosses[0][0], C.bosses[0][1]);
    mk(p + 'b2', 'ant_kama_nan_king', C.bosses[1][0], C.bosses[1][1]);
    mk(p + 'b3', 'ant_kama_king', C.bosses[2][0], C.bosses[2][1]);
    var dn = [C.pre + '\u7684' + C.dragon].concat(STAGES.map(function (st) { return C.pre + '\u7684' + st + C.dragon; }));
    var di = [1, 2, 3, 4, 5, 6, 7].map(function (i) { return p + 'd' + i; });
    mk(di[0], 'ant_antharas_eroded', dn[0], C.dragon);
    mk(di[1], 'ant_antharas_fury', dn[1], C.dragon);
    mk(di[2], 'ant_antharas_mad', dn[2], C.dragon);
    extend(di, dn, 3);
    dn.slice(3).forEach(function (n) { aliasPairs.push([n, C.dragon]); });
    chainUp(di, dn);
    var n3 = dn[6];
    finals[key] = n3;
    
    var maps = PARTS.map(function (part, i) { return 'cr_' + key + (i < 3 ? '_nest_' + (i + 1) : '_lair'); });
    areasOf[key] = maps;
    maps.forEach(function (mp, i) {
      allMaps.push(mp); keyOfMap[mp] = key;
      var nm = C.pre + '\u7684' + C.dragon + PARTS[i];
      ANTHARAS_AREA_NAMES[mp] = nm;
      ANTHARAS_AREA_BOSS[mp] = [p + 'b1', p + 'b2', p + 'b3', p + 'd1'][i];
      DB.maps[mp] = i < 2 ? [p + 'm1', p + 'm2'] : (i === 2 ? [p + 'm1', p + 'm2', p + 'm3'] : [p + 'm3']);
      try { if (typeof AREA_1920 !== 'undefined') AREA_1920.add(nm); } catch (e) {}
      try { if (typeof HUNT_BGM !== 'undefined') HUNT_BGM[mp] = ['music128', 'music130', 'music130', 'music133'][i]; } catch (e) {}
    });
    
    if (typeof MOB_DROPS !== 'undefined') {
      var src = function (n) { return (MOB_DROPS[n] || []).map(function (x) { return x.slice(); }); };
      MOB_DROPS[C.minions[0][0]] = src('\u5580\u746a\u5357'); MOB_DROPS[C.minions[1][0]] = src('\u5580\u746a\u7130'); MOB_DROPS[C.minions[2][0]] = src('\u5927\u5730\u8352\u9f8d');
      MOB_DROPS[C.bosses[0][0]] = src('\u5580\u746a\u7130\u738b'); MOB_DROPS[C.bosses[1][0]] = src('\u5580\u746a\u5357\u738b'); MOB_DROPS[C.bosses[2][0]] = src('\u5580\u746a\u738b');
      
      var fin = src('\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af').filter(function (x) { return x[0] !== 'item_sealed_earth_eye'; }).map(function (x) {
        var m = /^mat_antharas_(\w+)$/.exec(x[0]); return m ? ['mat_' + key + '_' + m[1], x[1]] : x;
      });
      if (DB.items[C.doll]) fin.push([C.doll, 1]);
      MOB_DROPS[n3] = fin;
    }
  });
  
  try {
    var AOLD = '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af';
    var an = ['\u88ab\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af'].concat(STAGES.map(function (st) { return '\u88ab\u4fb5\u8755\u7684' + st + '\u5b89\u5854\u745e\u65af'; }));
    var ai = ['ant_antharas_eroded', 'ant_antharas_fury', 'ant_antharas_mad', 'ant_antharas_s4', 'ant_antharas_s5', 'ant_antharas_s6', 'ant_antharas_s7'];
    if (DB.mobs.ant_antharas_mad) {
      DB.mobs.ant_antharas_mad.n = an[2];
      extend(ai, an, 3);
      chainUp(ai, an);
      window.__afkAntFinal = an[6];
      if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[AOLD]) { MOB_DROPS[an[6]] = MOB_DROPS[AOLD]; delete MOB_DROPS[AOLD]; }
      an.slice(2).forEach(function (n) { aliasPairs.push([n, AOLD]); });
      try { if (typeof CARD_DROP_ALIAS !== 'undefined') { delete CARD_DROP_ALIAS[AOLD]; CARD_DROP_ALIAS[an[6]] = an[0]; } } catch (e) {}
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5b89\u5854\u745e\u65af\u4e03\u968e', e); }

  
  try {
    if (typeof CARD_REGIONS !== 'undefined' && typeof CARD_MOB_INFO !== 'undefined') {
      var RSTAT = { fafurion: 'resWater', valakas: 'resFire', lindvior: 'resWind' };
      Object.keys(DRAGONS).forEach(function (key) {
        var C = DRAGONS[key], rk = 'cr_' + key, maps = areasOf[key];
        if (!CARD_REGIONS.some(function (r) { return r.key === rk; })) CARD_REGIONS.push({ key: rk, name: C.pre + C.dragon + '\u5de2\u7a74', stat: RSTAT[key], vals: [1, 2, 3, 4, 5], maps: maps });
        var names = [];
        var reg = function (id, mk) {
          var mob = DB.mobs[id]; if (!mob) return; var n = mob.n;
          if (names.indexOf(n) < 0) names.push(n);
          if (!CARD_MOB_INFO[n]) CARD_MOB_INFO[n] = { id: id, mob: mob };
          (CARD_MOB_REGIONS[n] = CARD_MOB_REGIONS[n] || []); if (CARD_MOB_REGIONS[n].indexOf(rk) < 0) CARD_MOB_REGIONS[n].push(rk);
          (CARD_MOB_MAPS[n] = CARD_MOB_MAPS[n] || []); if (CARD_MOB_MAPS[n].indexOf(mk) < 0) CARD_MOB_MAPS[n].push(mk);
        };
        var p = 'cr_' + key + '_';
        reg(p + 'm1', maps[0]); reg(p + 'm2', maps[0]); reg(p + 'm3', maps[2]);
        reg(p + 'b1', maps[0]); reg(p + 'b2', maps[1]); reg(p + 'b3', maps[2]); reg(p + 'd1', maps[3]);
        try { if (typeof _CARD_MAP_NAMES !== 'undefined') maps.forEach(function (mk) { _CARD_MAP_NAMES[mk] = ANTHARAS_AREA_NAMES[mk]; }); } catch (e) {}
        names.sort(function (a, b) { return (CARD_MOB_INFO[a].mob.lv || 0) - (CARD_MOB_INFO[b].mob.lv || 0); });
        CARD_REGION_MOBS[rk] = names;
        if (typeof CARD_DROP_ALIAS !== 'undefined') CARD_DROP_ALIAS[finals[key]] = DB.mobs[p + 'd1'].n;
        names.forEach(function (n) {
          CARD_TIERS.forEach(function (ct) {
            var id = cardId(n, ct.t); if (DB.items[id]) return;
            DB.items[id] = { n: n + ' \u7684' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: n, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
              d: '\u5c01\u8457\u300c' + n + '\u300d\u8eab\u5f71\u7684\u602a\u7269\u5361\u7247\uff0c\u5361\u9762\u96b1\u7d04\u900f\u8457\u9f8d\u606f\u4fb5\u8755\u7684\u75d5\u8de1\u3002\u4f7f\u7528\u5f8c\u5728\u5361\u7247\u6536\u96c6\u518a\u767b\u9304\uff08' + ct.sfx + '\u6548\u679c\uff09\u3002' };
          });
        });
      });
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5361\u7247', e); }

  
  try {
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'];
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'];
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };   
    var setObjs = SETS.map(get), objObjs = OBJS.map(get), names = get('MOB_ANIM_NAMES');
    aliasPairs.forEach(function (pr) {
      var n = pr[0], target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[pr[1]]) || pr[1];
      if (!names || !names.has(pr[1])) return;   
      MOB_ANIM_ALIAS[n] = target;
      setObjs.forEach(function (s) { if (s && s.has && s.has(pr[1])) s.add(n); });
      objObjs.forEach(function (o) { if (o && o[pr[1]] != null && o[n] == null) o[n] = o[pr[1]]; });
    });
  } catch (e) { console.warn('[AFK-corrupt] \u52d5\u756b alias', e); }

  
  try { if (Array.isArray(window.__afkCorruptDragonMaps)) allMaps.forEach(function (m) { if (window.__afkCorruptDragonMaps.indexOf(m) < 0) window.__afkCorruptDragonMaps.push(m); }); } catch (e) {}
  window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat(allMaps);

  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var cur = function () { var s = S(); return (s.antharas && s._afkDragon && DRAGONS[s._afkDragon]) ? s._afkDragon : null; };
  var inMap = function () { var k = cur(); return k && keyOfMap[mapState.current] === k; };

  
  var ctx = null;   
  var withCtx = function (k, fn) { var o = ctx; ctx = k; try { return fn(); } finally { ctx = o; } };
  var oRef = window.antharasRoleRef;
  window.antharasRoleRef = function (role) {
    var r = oRef.apply(this, arguments);
    if (r && ctx) r.savedDay = Math.max(0, Math.floor(Number(role && role['afkClearDay_' + ctx]) || 0));
    return r;
  };
  var oKey = window.antharasRoleClearKey;
  window.antharasRoleClearKey = function () { var k = oKey.apply(this, arguments); return ctx ? k + '__' + ctx : k; };
  var oClaim = window.antharasClaimDailyClear;
  window.antharasClaimDailyClear = function () {
    if (!ctx) return oClaim.apply(this, arguments);
    var roles = [player].concat((player.allies || []).filter(Boolean));
    var keep = roles.map(function (r) { return r.antharasClearDay; });
    var res = oClaim.apply(this, arguments);
    var today = (typeof antharasDayKey === 'function') ? antharasDayKey() : 0;
    roles.forEach(function (r, i) { if (res && res.ok) r['afkClearDay_' + ctx] = today; r.antharasClearDay = keep[i]; });
    return res;
  };

  
  window.afkCorruptEnter = function (key) {
    var C = DRAGONS[key]; if (!C) return;
    if (S().antharas) { logSys('\u4f60\u65e9\u5df2\u8eab\u5728\u9f8d\u4e4b\u5de2\u7a74\u3002'); return; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(areasOf[key][0])) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
      logSys('\u4f60\u7684\u8eab\u8ec0\u4e0d\u807d\u4f7f\u559a\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u8e0f\u4e0d\u9032\u5de2\u7a74\u3002'); return;
    }
    var used = withCtx(key, function () { return antharasPartyUsedToday(); });
    if (used.length) { logSys('<span class="text-amber-300">\u968a\u4f0d\u4e2d\u7684 ' + used.map(function (r) { return r.name; }).join('\u3001') + ' \u4eca\u65e5\u5df2\u901a\u95dc' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff1b\u8acb\u66f4\u63db\u6216\u89e3\u6563\u5df2\u4f7f\u7528\u6b21\u6578\u7684\u50ad\u5175\u5f8c\u518d\u9032\u5165\uff08\u6bcf\u5929 00:00\uff08\u53f0\u7063\u6642\u9593\uff09\u91cd\u7f6e\uff09\u3002</span>'); return; }
    var s = S(); s.antharas = 1; s._antAdvance = false; s._afkDragon = key;
    logSys('<span class="font-bold" style="color:' + C.color + '">\u4f60\u8e0f\u5165\u4e86' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff0c\u7a7a\u6c23\u88e1\u6eff\u662f\u9f8d\u606f\u7684\u707c\u71b1\u3002</span><span class="text-amber-200"> \u5340\u5167\u7121\u6cd5\u9078\u64c7\u5730\u5716\uff0c\u4e5f\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\u8207\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u64ca\u6557\u5404\u5340\u982d\u76ee\u5c07\u81ea\u52d5\u6df1\u5165\u3002\u5de2\u7a74\u88e1\u7030\u6f2b\u8457' + ELE_N[C.ele] + '\u5c6c\u6027\u7684\u4fb5\u8755\u4e4b\u529b\uff08\u6bcf\u79d2\u53d7\u5230\u5c6c\u6027\u50b7\u5bb3\uff09\u3002</span>');
    enterOblivionMap(areasOf[key][0]);
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
    try { updateUI(); saveGame(); } catch (e) {}
  };

  
  
  
  var dreamNow = function () { try { return !!(window.__afkDreamHell && window.__afkDreamHell.on()); } catch (e) { return false; } };
  var FIN7 = {}, FIN3 = {};
  Object.keys(finals).forEach(function (key) {
    var p = 'cr_' + key + '_', f3 = DB.mobs[p + 'd3'] && DB.mobs[p + 'd3'].n, f7 = finals[key];
    if (!f3) return; FIN7[key] = f7; FIN3[key] = f3;
    try { if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[f7]) MOB_DROPS[f3] = MOB_DROPS[f7]; } catch (e) {}
    try { if (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[f7]) CARD_DROP_ALIAS[f3] = CARD_DROP_ALIAS[f7]; } catch (e) {}
    Object.defineProperty(finals, key, { enumerable: true, configurable: true, get: function () { return dreamNow() ? FIN7[key] : FIN3[key]; } });
  });
  try {
    var A3 = DB.mobs.ant_antharas_mad && DB.mobs.ant_antharas_mad.n, A7 = window.__afkAntFinal;
    if (A3 && A7 && A3 !== A7) {
      if (typeof MOB_DROPS !== 'undefined' && MOB_DROPS[A7]) MOB_DROPS[A3] = MOB_DROPS[A7];
      if (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[A7]) CARD_DROP_ALIAS[A3] = CARD_DROP_ALIAS[A7];
      Object.defineProperty(window, '__afkAntFinal', { configurable: true, get: function () { return dreamNow() ? A7 : A3; }, set: function () {} });
      FIN7.antharas = A7; FIN3.antharas = A3;
    }
  } catch (e) { console.warn('[AFK-corrupt] \u5b89\u5854\u745e\u65af\u4e09\uff0f\u4e03\u968e', e); }
  var stopAt3 = function (m) { if (m && m._afkDragonStage === 3 && m.transformTo && !dreamNow()) { delete m.transformTo; delete m.transformHpPct; delete m.transformFxText; delete m.transformLogText; } };
  if (typeof window.doMobTransform === 'function') {
    var oTf = window.doMobTransform;
    window.doMobTransform = function (idx) { var r = oTf.apply(this, arguments); try { stopAt3(mapState.mobs[idx]); } catch (e) {} return r; };
  }
  
  var oTickTf = window.tick;
  window.tick = function () { var r = oTickTf.apply(this, arguments); try { if (S().ticks % 10 === 0 && S().antharas) (mapState.mobs || []).forEach(stopAt3); } catch (e) {} return r; };

  
  var oBossKill = window.antharasOnBossKill;
  window.antharasOnBossKill = function (bossName) {
    var key = cur(); if (!key) return oBossKill.apply(this, arguments);
    var C = DRAGONS[key], s = S();
    if (bossName === finals[key]) {
      s.antharas = 0; s._antAdvance = false; s._afkDragon = null;
      logSys('<span class="font-bold" style="color:' + C.color + '">' + finals[key] + '\u8f5f\u7136\u5012\u5730\uff0c\u5de2\u7a74\u7684\u7634\u6c23\u96a8\u4e4b\u6563\u53bb\u3002</span>\u4f60\u8207\u540c\u884c\u7684\u50ad\u5175\u5e36\u8457\u4eca\u65e5\u7684\u6230\u679c\uff0c\u56de\u5230\u4e86\u5a01\u9813\u6751\u3002');
      setMapSelectors('town_witon'); changeMap(true);
      if (!s.ff) saveGame();
      return;
    }
    var next = Math.min(4, (s.antharas || 1) + 1); s.antharas = next;
    var mp = areasOf[key][next - 1];
    logSys('<span class="font-bold" style="color:' + C.color + '">\u5b88\u8b77\u8005\u5012\u4e0b\u4e86\u3002\u4f60\u8e0f\u8457\u9f8d\u8840\uff0c\u8d70\u5411\u66f4\u6df1\u8655\u2014\u2014' + ANTHARAS_AREA_NAMES[mp] + '\u3002</span>');
    enterOblivionMap(mp);
    if (!s.ff) saveGame();
  };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var key = cur(), m = mapState.mobs[idx];
    if (key && m && !m._dead && m.n === finals[key] && !(m.transformTo) && mapState.current === areasOf[key][3]) {
      var res = withCtx(key, function () { return antharasClaimDailyClear(); });
      if (!res.ok) {
        if (res.storageError) { m.curHp = 1; logSys('<span class="text-red-400 font-bold">\u901a\u95dc\u7d00\u9304\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u982d\u76ee\u6062\u5fa9 1 HP\uff1b\u8acb\u518d\u6b21\u653b\u64ca\u91cd\u8a66\u3002</span>'); return; }
        m._dead = true; m.curHp = 0;
        var s = S(); s.antharas = 0; s._antAdvance = false; s._afkDragon = null;
        logSys('<span class="text-amber-300 font-bold">' + ((res.names || []).join('\u3001') || '\u968a\u4f0d\u4e2d\u7684\u89d2\u8272') + ' \u4eca\u65e5\u5df2\u5b8c\u6210\u904e\u9019\u5ea7\u526f\u672c\uff0c\u672c\u6b21\u4e0d\u91cd\u8907\u7d50\u7b97\u901a\u95dc\u8207\u6389\u843d\u3002</span>');
        setMapSelectors('town_witon'); changeMap(true); try { saveGame(); } catch (e) {}
        return;
      }
    }
    var r = oKill.apply(this, arguments);
    try { if (m && m._dead && !m._afkCrCard && FINAL_ALL.indexOf(m.n) >= 0) { m._afkCrCard = true; finalBonus(m); } } catch (e) {}
    
    try { if (m && m._dead && !m._afkCrCry) { var fk = Object.keys(finals).find(function (k) { return finals[k] === m.n; }); if (fk) { m._afkCrCry = true; var cid = 'afk_contempt_' + DRAGONS[fk].ele; if (DB.items[cid]) gainItem(cid, 1); } } } catch (e) {}    
    return r;
  };
  
  var FINAL_ALL = [FIN7.antharas || '\u88ab\u4fb5\u8755\u7684\u760b\u72c2\u5b89\u5854\u745e\u65af', FIN3.antharas].concat(Object.keys(FIN7).map(function (k) { return FIN7[k]; }), Object.keys(FIN3).map(function (k) { return FIN3[k]; })).filter(Boolean);   
  var finalBonus = function (m) {
    var rx = (typeof window.__afkRelicDropMult === 'function') ? window.__afkRelicDropMult() : 1;
    var rate = (typeof partyDropRate === 'function') ? partyDropRate(0.00001 * rx) : 0.00001 * rx;
    if (typeof CARD_MOB_INFO !== 'undefined' && Math.random() < rate) {
      var names = Object.keys(CARD_MOB_INFO), nm = names[Math.floor(Math.random() * names.length)];
      if (typeof acquireCard === 'function') acquireCard(nm, 4, 1);
    }
    if (DB.items.afk_card_pick && Math.random() < 0.0001) {
      gainItem('afk_card_pick', 1);
      try { logSys('<span class="c-card-diamond font-bold">' + m.n + ' \u7684\u6b98\u9ab8\u4e2d\uff0c\u4e00\u5f35\u947d\u767d\u91d1\u5e7b\u5316\u9583\u8457\u51b7\u5149\u3002</span>'); } catch (e) {}
    }
  };
  
  var oSpawn = window.spawnMob;
  window.spawnMob = function (idx) {
    var key = cur();
    if (!key || mapState.current !== areasOf[key][3]) return oSpawn.apply(this, arguments);
    var id = idx === 1 ? ANTHARAS_AREA_BOSS[mapState.current] : 'cr_' + key + '_m3';
    if (idx === 1 && mapState.mobs.some(function (x) { return x && x.boss && !x._dead; })) return;
    var b = DB.mobs[id]; if (!b) return;
    mapState.mobs[idx] = { ...b, curHp: b.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() };
    applySherineBuff(idx);
    if (b.hard) initHardSkin(mapState.mobs[idx]);
    if (b.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }
    if (!S().ff) renderMobs();
  };
  
  ['changeMap', 'killPlayer'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () { var r = o.apply(this, arguments); try { if (!S().antharas) S()._afkDragon = null; } catch (e) {} return r; };
  });

  
  var debuff = new WeakMap();   
  
  var has = function (t, k) { var d = t && debuff.get(t); if (!(d && d[k] > (S().ticks || 0))) return false; try { if (typeof window.__afkRuneImmune === 'function' && window.__afkRuneImmune(t, k)) return false; } catch (e) {} return true; };
  var DEB = [['pot', '\u6b7b\u4ea1\u85e5\u6c34', '\u559d\u6cbb\u7652\u85e5\u6c34\u6703\u8b8a\u6210\u6263\u8840'], ['heal', '\u6b7b\u4ea1\u6cbb\u7642', '\u6cbb\u7652\u9b54\u6cd5\u6703\u8b8a\u6210\u6263\u8840'], ['half', '\u6e1b\u5c11\u6cbb\u7642', '\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a']];
  var team = function () { var a = []; if (!player.dead) a.push(player); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) a.push(x); }); return a; };
  var hurt = function (t, dmg, opts) {
    if (!t || (t === player ? player.dead || player.hp <= 0 : t._downed || t.curHp <= 0)) return false;
    dmg = Math.max(0, Math.floor(dmg));
    var R = window.AFK_RELIC_RUNTIME;
    var context = Object.assign({ kind: 'dot', dotKind: 'healing-reversal', origin: 'healing-reversal', direct: false, main: false }, opts || {});
    if (R) dmg = R.incoming(t, dmg, context.attacker || null, context);
    if (t === player) player.hp -= dmg; else t.curHp -= dmg;
    if (R) R.afterIncoming(t, dmg, context.attacker || null, context);
    if (t === player) { if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; } }
    else if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; }
    return false;
  };
  
  
  ['_reviveAllyDone', 'reviveInPlace', 'revive'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (ally) {
      var t = fn === '_reviveAllyDone' ? ally : player;
      try { if (t) debuff.delete(t); } catch (e) {}
      return o.apply(this, arguments);
    };
  });
  if (typeof window.foulWaterHealMult === 'function') {
    var oFw = window.foulWaterHealMult;
    window.foulWaterHealMult = function (t) { var m = oFw.apply(this, arguments); return has(t, 'half') ? m * (typeof window.__afkRuneHalfHeal === 'function' ? window.__afkRuneHalfHeal(t) : 0.5) : m; };
  }
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dStats, caster, target) {
      var v = oRoll.apply(this, arguments);
      if (v > 0 && has(target, 'heal')) { hurt(target, v); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">\u3010\u6b7b\u4ea1\u6cbb\u7642\u3011</span>\u6cbb\u7652\u4e4b\u5149\u5316\u70ba\u8150\u8755\uff0c\u53cd\u566c ' + Math.floor(v) + ' \u9ede\u3002', 'enemy'); } catch (e) {} return 0; }
      return v;
    };
  }
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  var oUse = window.useItem;
  window.useItem = function (u) {
    var it = has(player, 'pot') ? player.inv.find(function (i) { return i.uid === u; }) : null;
    if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
    var h0 = player.hp, r = oUse.apply(this, arguments), gain = player.hp - h0;
    if (gain > 0) { player.hp = h0; hurt(player, gain); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">\u3010\u6b7b\u4ea1\u85e5\u6c34\u3011</span>\u5165\u5589\u7684\u85e5\u6c34\u5316\u4f5c\u6bd2\u6db2\uff0c\u4f60\u53d7\u5230 ' + Math.floor(gain) + ' \u9ede\u50b7\u5bb3\u3002', 'enemy'); } catch (e) {} }
    return r;
  };
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!has(ally, 'pot')) return oAp.apply(this, arguments);
      var h0 = ally.curHp, r = oAp.apply(this, arguments), gain = (ally.curHp || 0) - h0;
      if (gain > 0) { ally.curHp = h0; hurt(ally, gain); }
      return r;
    };
  }

  
  var effRes = function (t, ele) { if (window.__afkEleMult) return window.__afkEleMult(t.d || {}, ele, false, true); var d = t.d || {}, v = d[ELE_RES[ele]] || 0, pct = (typeof effResistPct === 'function') ? effResistPct(v) : v; return Math.max(0, Math.min(1, 1 - pct / 100)); };
  var lastDeb = 0;
  
  var inAny0 = function () { try { return !!(S().antharas && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mapState.current]); } catch (e) { return false; } };
  
  var dreamOnly = function () { if (window.__afkDragonFxAlways) return true; try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };   
  var inAny = function () { return inAny0() && dreamOnly(); };
  var dragonEle = function () { var k = cur(); return k ? DRAGONS[k].ele : 'earth'; };
  var dlog = function (h) { try { if (!S().ff) logCombat(h, 'enemy'); } catch (e) {} };
  var drain = function (m) {
    team().forEach(function (x) {
      if (x === player) { player.hp = Math.max(1, player.hp - Math.floor((player.mhp || 0) * 0.2)); player.mp = Math.max(0, player.mp - Math.floor((player.mmp || 0) * 0.8)); }
      else { x.curHp = Math.max(1, (x.curHp || 0) - Math.floor((x.mhp || 0) * 0.2)); x.mp = Math.max(0, (x.mp || 0) - Math.floor((x.mmp || 0) * 0.8)); }
    });
    dlog('<span class="font-bold" style="color:#c084fc">\u3010\u9f8d\u9b42\u5438\u53d6\u3011</span>' + m.n + ' \u81e8\u6b7b\u524d\u5f35\u53e3\u4e00\u5438\uff0c\u5168\u968a\u7684 20% \u751f\u547d\u8207 80% \u9b54\u529b\u88ab\u6372\u5165\u9f8d\u5589\u3002');
  };
  var startLock = function (m) {
    if (m._afkLockUntil) return;
    m._afkLockUntil = (S().ticks || 0) + 100; m.curHp = 1;
    dlog('<span class="font-bold" style="color:#f87171">\u3010\u4e0d\u6ec5\u9f8d\u5fc3\u3011</span>' + m.n + ' \u7684\u9f8d\u5fc3\u4ecd\u5728\u8df3\u52d5\u2014\u2014\u4ee5 1 \u9ede HP \u6490\u4f4f 10 \u79d2\u3002');
  };
  var HP_CUT = 0.6, REGEN_PCT = 0.05;   
  var dragonTick = function () {
    var t = S().ticks || 0;
    (mapState.mobs || []).forEach(function (m, idx) {
      if (!m || m._dead || !m._afkDragonStage) return;
      if (m._afkBornT == null) { m._afkBornT = t; m._afkRefAt = t; }
      
      if (!m._afkHpCut) { m._afkHpCut = true; var ratio = m.hp > 0 ? Math.max(0, m.curHp) / m.hp : 1; m.hp = Math.max(1, Math.round(m.hp * HP_CUT)); m.curHp = Math.max(1, Math.round(m.hp * ratio)); }
      if (m._afkLockUntil) {
        if (t < m._afkLockUntil) { if (!(m.curHp >= 1)) m.curHp = 1; return; }
        if (!m._afkLockDone) {
          m._afkLockDone = true; drain(m);
          if (m.transformTo && DB.mobs[m.transformTo]) doMobTransform(idx);
          else { m.curHp = 0; killMob(idx); }
        }
        return;
      }
      if (window.__afkHalted && window.__afkHalted(m)) { m._afkRefAt = t; m._afkBornT++; return; }   
      
      if (m._afkHealAt == null) m._afkHealAt = m._afkBornT;
      if (t - m._afkHealAt >= 600) {
        m._afkHealAt = t;
        if (m.curHp > 0 && m.curHp < m.hp) {
          var hv = Math.floor(m.hp * REGEN_PCT); m.curHp = Math.min(m.hp, m.curHp + hv);
          dlog('<span class="font-bold" style="color:#4ade80">\u3010\u9f8d\u4e4b\u518d\u751f\u3011</span>\u53c8\u4e00\u500b\u516d\u5341\u79d2\u904e\u53bb\uff0c' + m.n + ' \u7684\u9f8d\u9c57\u4e0b\u6e67\u51fa\u65b0\u8840\uff0c\u56de\u5fa9 ' + hv.toLocaleString() + ' \u751f\u547d\uff08\u6700\u5927 HP 5%\uff09\u3002');
        }
      }
      if (t - m._afkRefAt >= 50) {
        m._afkRefAt = t;
        var kind = Math.random() < 0.5 ? 'phys' : 'magic';
        m._reflectWall = { kind: kind, until: t + 10 };   
        dlog('<span class="font-bold" style="color:#fb7185">\u3010\u9f8d\u9c57\u53cd\u5c04\u3011</span>' + m.n + ' \u7684\u9f8d\u9c57\u6cdb\u8d77\u7570\u5149\uff0c1 \u79d2\u5167' + (kind === 'phys' ? '\u5200\u528d' : '\u5492\u6587') + '\u5c07\u88ab\u5f48\u56de\u3002');
      }
    });
  };
  if (typeof window.doMobTransform === 'function') {
    var oTrans = window.doMobTransform;
    window.doMobTransform = function (idx) {
      var m = mapState.mobs[idx];
      if (m && m._afkDragonStage && !m._afkLockDone && inAny()) { startLock(m); return; }
      return oTrans.apply(this, arguments);
    };
  }
  var oKillD = window.killMob;
  window.killMob = function (idx) {
    var m = mapState.mobs[idx];
    if (m && !m._dead && m._afkDragonStage && !m._afkLockDone && inAny()) { if (m.transformTo) { startLock(m); m.curHp = 1; return; } startLock(m); m.curHp = 1; return; }
    return oKillD.apply(this, arguments);
  };
  var pulse = function () {
    if (inAny() && !player.dead) {
      var t0 = S().ticks || 0;
      try { dragonTick(); } catch (e) {}
      if (t0 % 10 === 0) {
        var ele = dragonEle(), died0 = false;
        team().forEach(function (x) { if (!died0) died0 = hurt(x, 500 + 500 * effRes(x, ele), { dotKind: 'environment', origin: 'dragon-aura', element: ele }); });   
        if (died0) return;
      }
    }
    if (!inMap() || player.dead) return;
    var s = S(), t = s.ticks || 0, key = cur(), C = DRAGONS[key];
    var boss = mapState.mobs.some(function (m) { return m && m.boss && !m._dead && m.curHp > 0 && !(window.__afkHalted && window.__afkHalted(m)); });
    if (boss && dreamOnly() && t - lastDeb >= 200) {
      lastDeb = t;
      var pick = DEB[Math.floor(Math.random() * DEB.length)];
      team().forEach(function (x) { var d = debuff.get(x) || {}; d[pick[0]] = t + 100; debuff.set(x, d); });
      try { if (!s.ff) logCombat('<span class="font-bold" style="color:' + C.color + '">\u3010' + pick[1] + '\u3011</span>' + C.pre + '\u4e4b\u9f8d\u7684\u8a5b\u5492\u58d3\u5728\u5168\u968a\u8eab\u4e0a\uff1a' + pick[2] + '\uff0810 \u79d2\uff09\u3002', 'enemy'); } catch (e) {}
    }
    if (!boss) lastDeb = t - 100;   
  };
  var oTick = window.tick;
  window.tick = function () { var t0 = S().ticks; try { return oTick.apply(this, arguments); } finally { if (S().ticks !== t0) { try { pulse(); } catch (e) {} } } };   

  
  try { var st = document.createElement('style'); st.textContent = '.mob-target[data-afk-corrupt] .mob-img-inner img{filter:drop-shadow(0 0 6px #7e22ce) drop-shadow(0 0 2px #a855f7) saturate(.8)}'; document.head.appendChild(st); } catch (e) {}
  if (typeof window._renderMobsImpl === 'function') {
    var oR = window._renderMobsImpl;
    window._renderMobsImpl = function () {
      var r = oR.apply(this, arguments);
      try { (mapState.mobs || []).forEach(function (m) { if (!m || !(m.afkCorrupt || /^(\u88ab?\u4fb5\u8755|\u7834\u6ec5|\u6df1\u6df5|\u707d\u5384)\u7684/.test(m.n || ''))) return; var el = document.querySelector('.mob-target[data-uid="' + m.uid + '"]'); if (el) el.setAttribute('data-afk-corrupt', '1'); }); } catch (e) {}
      return r;
    };
  }

  
  if (typeof window.renderDorugaBell === 'function') {
    var oNpc = window.renderDorugaBell;
    window.renderDorugaBell = function (div) {
      var r = oNpc.apply(this, arguments);
      try {
        var html = '<div class="border-t border-slate-700 pt-2 mt-2 space-y-2"><div class="font-bold text-fuchsia-300">\u5176\u4ed6\u9f8d\u4e4b\u5de2\u7a74</div>'
          + '<div class="text-xs text-slate-400">\u6bcf\u5ea7\u526f\u672c\u6bcf\u65e5\u53ef\u901a\u95dc\u4e00\u6b21\u3002\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\uff1a\u5de2\u7a74\u6bcf\u79d2\u9020\u6210 500 \u771f\u5be6\u50b7\u5bb3\u8207 500 \u9f8d\u5c6c\u6027\u50b7\u5bb3\uff08\u5c6c\u6027\u90e8\u5206\u53ef\u7528\u6297\u6027\u6e1b\u514d\uff09\uff0c\u982d\u76ee\u6bcf 20 \u79d2\u96a8\u6a5f\u65bd\u653e\u6b7b\u4ea1\u85e5\u6c34\u3001\u6b7b\u4ea1\u6cbb\u7642\u6216\u6e1b\u5c11\u6cbb\u7642\uff0c\u6700\u7d42\u9f8d\u6703\u9f8d\u9b42\u5438\u53d6\u3001\u4e0d\u6ec5\u9f8d\u5fc3\u3001\u9f8d\u4e4b\u518d\u751f\u3001\u9f8d\u9c57\u53cd\u5c04\u3002</div>';
        Object.keys(DRAGONS).forEach(function (key) {
          var C = DRAGONS[key], used = withCtx(key, function () { return antharasPartyUsedToday(); });
          html += '<button onclick="afkCorruptEnter(\'' + key + '\')" ' + (used.length ? 'disabled ' : '') + 'class="btn w-full font-bold py-2 rounded ' + (used.length ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 border-slate-500') + '" style="color:' + C.color + '">'
            + (used.length ? '\u4eca\u65e5\u5df2\u901a\u95dc\uff1a' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff08' + used.map(function (x) { return x.name; }).join('\u3001') + '\uff09' : '\ud83d\udc09 \u9032\u5165' + C.pre + '\u7684' + C.dragon + '\u5de2\u7a74\uff08' + ELE_N[C.ele] + '\u5c6c\u6027\uff09') + '</button>';
        });
        html += '</div>';
        var box = div.querySelector('.text-sm.space-y-3') || div;
        box.insertAdjacentHTML('beforeend', html);
      } catch (e) {}
      return r;
    };
  }

  
  
  try {
    if (typeof ANT_POINT_VALUES !== 'undefined') {
      Object.keys(ANT_POINT_VALUES).slice().forEach(function (id) {
        var m = /^mat_antharas_(\w+)$/.exec(id); if (!m) return;
        Object.keys(DRAGONS).forEach(function (key) { var nid = 'mat_' + key + '_' + m[1]; if (DB.items[nid] && !ANT_POINT_VALUES[nid]) ANT_POINT_VALUES[nid] = ANT_POINT_VALUES[id]; });
      });
    }
  } catch (e) {}
  var ptsSet = function (v) { _lzSet(_antPointsKey(), String(Math.max(0, Math.floor(v)))); };
  var rileyRefresh = function () { try { saveGame(); updateUI(); renderTabs(true); } catch (e) {} var c = document.getElementById('interaction-content'); if (c && typeof renderRileyAide === 'function') renderRileyAide(c); };
  var dreamOnR = function () { return !!(player && player.sherineDream && player.sherineMad); };
  var ANC = [true, 'eternal', 'immortal', 'primordial'];
  var ANC_EXCHANGE = true;   
  var ancTier = function (it) { if (window.__afkAffixPlus && window.__afkAffixPlus.on === false) return; var t = Math.random(), lv = t < 0.01 ? 3 : t < 0.06 ? 2 : 0; if (lv) { it.ancLv = lv; try { var A = window.__afkAffixPlus, nm = (A && A.ancTierName) ? A.ancTierName(it.anc, lv) : ''; logSys('<span class="c-sherine font-bold">\u2726\u2726 ' + ((DB.items[it.id] || {}).n || '') + ' \u5e36\u8457\u300c' + nm + '\u300d\uff01\uff08\u9060\u53e4\u6548\u679c ×' + lv + '\uff09\u2726\u2726</span>'); } catch (e) {} } };
  var withAnc = function (fn) {   
    if (!ANC_EXCHANGE || !dreamOnR()) return fn();
    var before = {}; player.inv.forEach(function (i) { before[i.uid] = i.cnt || 1; });
    var r = fn();
    try {
      player.inv.slice().forEach(function (it) {
        var d = DB.items[it.id]; if (!d || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc') || d.isArrow) return;
        var was = before[it.uid] || 0, now = it.cnt || 1; if (now <= was || it.anc) return;
        var anc = ANC[Math.floor(Math.random() * ANC.length)];
        if (was === 0 && now === 1) { it.anc = anc; ancTier(it); return; }
        it.cnt = was; var nu = Object.assign({}, it, { uid: uid(), cnt: now - was, anc: anc }); player.inv.push(nu); ancTier(nu);
      });
    } catch (e) {}
    return r;
  };
  if (typeof window.antHeirloomOpen === 'function') {
    var oHeir = window.antHeirloomOpen;
    window.antHeirloomOpen = function () { var self = this, args = arguments; return withAnc(function () { return oHeir.apply(self, args); }); };
  }
  window.afkRileyBuy = function (kind, arg) {
    var pts = antPointsGet();
    var cost = { relic: 1000, stone: 500, asc: 5000 }[kind];
    if (!cost) return;
    if (pts < cost) { logSys('<span class="text-red-400">\u4f60\u7684\u7a4d\u5206\u9084\u4e0d\u5920\uff08\u9700\u8981 ' + cost + ' \u5206\uff09\u3002</span>'); return; }
    var got = null;
    withAnc(function () {
      if (kind === 'relic') {
        var pool = (typeof allRelicIds === 'function') ? allRelicIds() : []; if (!pool.length) return;
        got = pool[Math.floor(Math.random() * pool.length)]; gainItem(got, 1, true);
      } else if (kind === 'stone') {
        got = { wpn: 'afk_asc_stone_wpn', arm: 'afk_asc_stone_arm', acc: 'afk_asc_stone_acc' }[arg]; if (!got || !DB.items[got]) { got = null; return; } gainItem(got, 1, true, true);
      } else if (kind === 'asc') {
        got = (window.__afkDreamStar && window.__afkDreamStar.randomAscRelic) ? window.__afkDreamStar.randomAscRelic() : null;
        if (got) gainItem(got, 1, true, true);
      }
    });
    if (!got) { logSys('<span class="text-red-400">\u514c\u63db\u6c92\u6709\u6210\u529f\uff0c\u7a4d\u5206\u5206\u6beb\u672a\u52d5\u3002</span>'); return; }
    ptsSet(pts - cost);
    logSys('<span class="text-yellow-300 font-bold">\u840a\u5229\u7684\u8f14\u4f50\u5b98</span>\u6536\u4e0b ' + cost + ' \u7a4d\u5206\uff0c\u905e\u7d66\u4f60 <span class="text-amber-200">' + ((DB.items[got] || {}).n || got) + '</span>\u3002');
    rileyRefresh();
  };
  if (typeof window.renderRileyAide === 'function') {
    var oRiley = window.renderRileyAide;
    window.renderRileyAide = function (div) {
      var r = oRiley.apply(this, arguments);
      try {
        var pts = antPointsGet();
        var b = function (on, label, js) { return '<button onclick="' + js + '" ' + (on ? '' : 'disabled') + ' class="btn font-bold py-2 rounded ' + (on ? 'bg-amber-800 hover:bg-amber-700 border-amber-500' : 'bg-slate-700 border-slate-600 opacity-60') + '">' + label + '</button>'; };
        var box = document.createElement('div');
        box.className = 'text-sm space-y-2 mt-3 border-t border-slate-700 pt-3';
        box.innerHTML = '<div class="text-amber-300 font-bold">\u7a4d\u5206\u514c\u63db</div>'
          + '<div class="grid grid-cols-1 gap-2">'
          + b(pts >= 1000, '\ud83c\udffa 1,000 \u7a4d\u5206\uff1a\u62bd\u4e00\u4ef6\u907a\u7269', "afkRileyBuy('relic')")
          + '<div class="grid grid-cols-3 gap-2">' + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u6b66\u5668)', "afkRileyBuy('stone','wpn')") + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u9632\u5177)', "afkRileyBuy('stone','arm')") + b(pts >= 500, '500\uff1a\u5f37\u5316\u77f3(\u98fe\u54c1)', "afkRileyBuy('stone','acc')") + '</div>'
          + b(pts >= 5000, '\ud83d\udc51 5,000 \u7a4d\u5206\uff1a\u62bd\u4e00\u4ef6\u6607\u83ef\u652f\u914d\u907a\u7269', "afkRileyBuy('asc')")
          + '</div>'
          + '<div class="text-xs text-slate-400">\u56db\u5927\u9f8d\u526f\u672c\u7684\u9f8d\u6750\u6599\uff08\u5b89\u5854\u745e\u65af\u3001\u6cd5\u5229\u6602\u3001\u5df4\u62c9\u5361\u65af\u3001\u6797\u5fb7\u62dc\u723e\uff09\u90fd\u80fd\u63db\u7a4d\u5206\uff0c\u5206\u6578\u76f8\u540c\u3002'
          + (dreamOnR() ? '<span class="text-fuchsia-300">\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\uff1a\u50b3\u5bb6\u4e4b\u5bf6\u8207\u9019\u88e1\u63db\u5230\u7684\u88dd\u5099\u4e00\u5b9a\u5e36\u9060\u53e4\u7cfb\u8a5e\u689d\uff085% \u89ba\u9192\u7684\u30011% \u5275\u4e16\u7684\uff09\u3002</span>' : '\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d\u63db\u5230\u7684\u88dd\u5099\u4e00\u5b9a\u5e36\u9060\u53e4\u7cfb\u8a5e\u689d\uff085% \u89ba\u9192\u7684\u30011% \u5275\u4e16\u7684\uff09\u3002') + '</div>';
        (div.firstElementChild || div).appendChild(box);
      } catch (e) {}
      return r;
    };
  }

  window.__afkCorrupt = { DRAGONS: DRAGONS, areasOf: areasOf, finals: finals, isFinal: function (n) { return FINAL_ALL.indexOf(n) >= 0; }, cur: cur, debuff: function (t) { return debuff.get(t); }, pulse: pulse, withCtx: withCtx };
  
  window.__afkCorrupt.resumeHere = function () { try { resumeRun(); } catch (e) {} return !!S().antharas; };
  
  
  
  
  var resumeRun = function () {
    try {
      var s = S(), mp = mapState && mapState.current;
      if (!mp || s.antharas || typeof ANTHARAS_AREA_BOSS === 'undefined' || !ANTHARAS_AREA_BOSS[mp]) return;
      var key = keyOfMap[mp] || null, list = key ? areasOf[key] : (0, eval)('ANTHARAS_AREAS');
      var i = list ? list.indexOf(mp) : -1; if (i < 0) return;
      s.antharas = i + 1; s._antAdvance = false; s._afkDragon = key;
      var nm = key ? DRAGONS[key].pre + '\u7684' + DRAGONS[key].dragon + '\u5de2\u7a74' : '\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af\u5de2\u7a74';
      logSys('<span class="text-amber-200">\u4f60\u4ecd\u5728' + nm + '\uff08' + ((typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[mp]) || '') + '\uff09\uff0c\u6311\u6230\u7e7c\u7e8c\uff1b\u64ca\u6557\u9019\u4e00\u5340\u7684\u982d\u76ee\u5c31\u6703\u5f80\u66f4\u6df1\u8655\u524d\u9032\u3002</span>');
    } catch (e) { console.warn('[AFK-corrupt] \u63a5\u56de\u9032\u5ea6', e); }
  };
  
  
  
  
  
  var oKillPend = window.killMob;
  if (typeof oKillPend === 'function') {
    window.killMob = function (idx) {
      var m = mapState && mapState.mobs && mapState.mobs[idx];
      var r = oKillPend.apply(this, arguments);
      try {
        var s = S(), mp = mapState.current;
        if (m && m._dead && m.boss && player && player.dead && s.antharas && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mp]) { s._afkPendAdvance = m.n; s._afkPendMap = mp; }
      } catch (e) {}
      return r;
    };
  }
  var healSeen = 0, oTickHeal = window.tick;
  if (typeof oTickHeal === 'function') {
    window.tick = function () {
      var r = oTickHeal.apply(this, arguments);
      try {
        var s = S();
        if (s._afkPendAdvance) {
          if (!s.antharas || mapState.current !== s._afkPendMap) s._afkPendAdvance = null;
          else if (player && !player.dead && !s._antAdvance) {
            s._antAdvance = s._afkPendAdvance; s._afkPendAdvance = null;
            logSys('<span class="text-amber-200">\u4f60\u5012\u4e0b\u6642\u968a\u4f0d\u5df2\u64ca\u6557\u9019\u4e00\u5340\u7684\u982d\u76ee\uff0c\u7ad9\u8d77\u4f86\u5f8c\u7e7c\u7e8c\u5f80\u524d\u63a8\u9032\u3002</span>');
          }
        }
        if ((s.ticks || 0) % 10 === 0) {
          var mp = mapState && mapState.current;
          if (mp && !s.antharas && player && !player.dead && typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[mp]) { if (++healSeen >= 2) { healSeen = 0; resumeRun(); } }
          else healSeen = 0;
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof window.loadGame === 'function') {
    var oLoad = window.loadGame;
    window.loadGame = function () { var r = oLoad.apply(this, arguments); resumeRun(); return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  setTimeout(resumeRun, 0);

  console.log('[AFK-corrupt] \u5df2\u555f\u7528\uff1a\u7834\u6ec5\u6cd5\u5229\u6602\uff0f\u6df1\u6df5\u5df4\u62c9\u5361\u65af\uff0f\u707d\u5384\u6797\u5fb7\u62dc\u723e\u5de2\u7a74');
})();

}catch(e){try{console.error("[pack] afk-corrupt.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('relicplus')) return;

  var ANC = [true, 'eternal', 'immortal', 'primordial'];
  var ELE = ['fr', 'wa', 'wi', 'ea'];
  var dream = function () { return !!(typeof player !== 'undefined' && player && player.sherineDream && player.sherineMad); };
  var R = function (k) { try { return (typeof lootRng === 'function') ? lootRng(k) : Math.random(); } catch (e) { return Math.random(); } };
  var pick = function (a, r) { return a[Math.min(a.length - 1, Math.floor(r * a.length))]; };

  
  var oAff = window.__afkRelicAffix;
  window.__afkRelicAffix = function (d, id) {
    var base = (typeof oAff === 'function') ? oAff.apply(this, arguments) : null;
    try {
      if (!dream() || !d || !d.relic || d.isArrow || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return base;
      var info = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
      if (!info) return base;   
      var both = !!info.boss || R('drelicab') < 0.001;
      var anc = both || R('drelica') < 0.01, attr = both || R('drelicx') < 0.01;
      if (!anc && !attr) return base;
      var out = base ? { bless: base.bless, anc: base.anc, attr: base.attr } : { bless: false, anc: false, attr: false };
      if (anc) out.anc = pick(ANC, R('drelicat'));
      if (attr && d.type === 'wpn') out.attr = pick(ELE, R('drelicxe')) + '5';
      return out;
    } catch (e) { return base; }
  };

  
  var isRelicD = function (d) { return !!d && (d.relic || (typeof isRelic === 'function' && isRelic(d))); };
  var relicPrice = function (d) {
    var lv = (d.relicAsc != null) ? 15 : Math.max(0, Math.min(15, Number(d.relicPlus) || 0));
    return 500 + 100 * lv;
  };
  var addDia = function (n) {
    try { var r = window.pandoraAdjustSharedDiamonds(n) || {}; return !!r.ok; } catch (e) { return false; }
  };
  if (typeof window.sellItem === 'function') {
    var oSell = window.sellItem;
    window.sellItem = function (uid, count) {
      var it = player.inv.find(function (i) { return i.uid === uid; }), d = it && DB.items[it.id];
      if (!it || it.lock || !isRelicD(d) || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return oSell.apply(this, arguments);
      var n = Math.max(1, Math.min(count || 1, it.cnt || 1)), got = n * relicPrice(d);
      if (!addDia(got)) { logSys('<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c\u6c92\u6709\u8ce3\u51fa\u3002</span>'); return; }
      var wasGrant = !!d.grantSkills;
      it.cnt = (it.cnt || 1) - n;
      if (it.cnt <= 0) { player.inv = player.inv.filter(function (i) { return i.uid !== uid; }); try { closeModal(); } catch (e) {} }
      else { try { openModal(it, false); } catch (e) {} }
      logSys('\u5546\u4eba\u6536\u4e0b\u4e86 ' + n + ' \u500b' + d.n + '\uff0c\u4ed8\u7d66\u4f60 <span class="text-cyan-300 font-bold">' + got + ' \u9f8d\u4e4b\u947d\u77f3</span>\u3002');
      try { renderTabs(); updateUI(); if (wasGrant) { calcStats(); renderSkillSelects(); } saveGame(); } catch (e) {}
    };
  }

  
  var selling = false;
  var relicEq = function (d) { return isRelicD(d) && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc'); };
  if (typeof window.getSellPrice === 'function') {
    var oPrice = window.getSellPrice;
    window.getSellPrice = function (item) {
      if (selling && relicEq(item && DB.items[item.id])) return 0;
      return oPrice.apply(this, arguments);
    };
  }
  if (typeof window.autoSellJunk === 'function') {
    var oAuto = window.autoSellJunk;
    window.autoSellJunk = function (manual) {
      var before = {}, held = [];
      (player && player.inv || []).forEach(function (i) { var d = i && DB.items[i.id]; if (i && i.junk && !i.lock && relicEq(d)) before[i.uid] = { cnt: i.cnt || 1, p: relicPrice(d), it: i }; });
      if (!Object.keys(before).length) return oAuto.apply(this, arguments);
      if (typeof window.pandoraAdjustSharedDiamonds !== 'function') {   
        Object.keys(before).forEach(function (u) { held.push(before[u].it); before[u].it.junk = false; });
        try { return oAuto.apply(this, arguments); } finally { held.forEach(function (i) { i.junk = true; }); }
      }
      selling = true;
      var r;
      try { r = oAuto.apply(this, arguments); } finally { selling = false; }
      var left = {}; (player.inv || []).forEach(function (i) { if (i && before[i.uid]) left[i.uid] = i.cnt || 0; });
      var dia = 0, n = 0;
      Object.keys(before).forEach(function (u) { var sold = before[u].cnt - (left[u] != null ? left[u] : 0); if (sold > 0) { dia += sold * before[u].p; n += sold; } });
      if (dia > 0) {
        if (addDia(dia)) logSys('<span class="text-cyan-300">' + (manual ? '\u4e00\u9375\u8ce3\u51fa' : '\u7cfb\u7d71\u81ea\u52d5\u8ce3\u51fa') + '\u7684 ' + n + ' \u500b\u907a\u7269\u6539\u4ed8\u9f8d\u4e4b\u947d\u77f3\uff1a<span class="font-bold">' + dia + '</span> \u9846\u3002</span>');
        else logSys('<span class="text-red-400">\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u66ab\u6642\u7121\u6cd5\u5beb\u5165\uff0c' + n + ' \u500b\u907a\u7269\u7684 ' + dia + ' \u9846\u9f8d\u947d\u6c92\u6709\u5165\u5e33\u3002</span>');
      }
      return r;
    };
  }

  
  var STONES = [['afk_asc_stone_wpn', '\u6b66\u5668'], ['afk_asc_stone_arm', '\u9632\u5177'], ['afk_asc_stone_acc', '\u98fe\u54c1']];
  window.afkAscDecompose = function (uid, stone) {
    var it = player.inv.find(function (i) { return i.uid === uid; }), d = it && DB.items[it.id];
    if (!it || !d || d.relicAsc == null) return { ok: false, msg: '\u53ea\u6709\u6607\u83ef\u652f\u914d\u907a\u7269\u53ef\u4ee5\u5206\u89e3\u3002' };
    if (it.lock) return { ok: false, msg: '\u9396\u5b9a\u7684\u7269\u54c1\u4e0d\u80fd\u5206\u89e3\u3002' };
    if (!STONES.some(function (s) { return s[0] === stone; }) || !DB.items[stone]) return { ok: false, msg: '\u8acb\u9078\u64c7\u8981\u63db\u7684\u5f37\u5316\u77f3\u3002' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002' };
    it.cnt = (it.cnt || 1) - 1;
    if (it.cnt <= 0) player.inv = player.inv.filter(function (i) { return i.uid !== uid; });
    gainItem(stone, 1, true, true);
    logSys('<span class="text-fuchsia-300 font-bold">' + (typeof getItemFullName === 'function' ? getItemFullName(it) : d.n) + ' \u5728\u7194\u7210\u4e2d\u74e6\u89e3\uff0c\u51dd\u6210\u4e86\u4e00\u9846' + DB.items[stone].n + '\u3002</span>');
    try { closeModal(); renderTabs(true); updateUI(); saveGame(); } catch (e) {}
    return { ok: true };
  };
  if (typeof window.openModal === 'function') {
    var oModal = window.openModal;
    window.openModal = function (item, isEq) {
      var r = oModal.apply(this, arguments);
      try {
        var d = item && DB.items[item.id], box = document.getElementById('modal-actions');
        if (!d || !box || isEq || item.lock) return r;
        if (isRelicD(d) && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) {
          var p = relicPrice(d);
          box.querySelectorAll('button').forEach(function (b) {
            var oc = b.getAttribute('onclick') || '';
            if (oc.indexOf('sellItem(') === 0) b.textContent = (b.textContent.indexOf('\u5168\u90e8') >= 0 ? '\u5168\u90e8\u8ce3\u51fa' : '\u8ca9\u8ce3') + '\uff08' + p + ' \u9f8d\u947d\uff0f\u500b\uff09';
          });
        }
        if (d.relicAsc != null) {
          STONES.forEach(function (s) {
            if (!DB.items[s[0]]) return;
            var b = document.createElement('button');
            b.className = 'btn border-fuchsia-700 bg-fuchsia-950 hover:bg-fuchsia-900 text-fuchsia-200 py-2 text-sm font-bold';
            b.textContent = '\u5206\u89e3\u2192\u5f37\u5316\u77f3(' + s[1] + ')';
            b.addEventListener('click', function () { var res = window.afkAscDecompose(item.uid, s[0]); if (!res.ok) logSys('<span class="text-amber-300">' + res.msg + '</span>'); });
            box.appendChild(b);
          });
        }
      } catch (e) {}
      return r;
    };
  }
  window.__afkRelicSell = { price: function (id) { return relicPrice(DB.items[id]); } };
  console.log('[AFK-relicsell] \u5df2\u555f\u7528\uff1a\u5e2d\u7433\u5922\u57df\u93e1\u907a\u7269\u8a5e\u689d\u3001\u5546\u4eba\u6536\u907a\u7269\u3001\u6607\u83ef\u652f\u914d\u5206\u89e3');
})();

}catch(e){try{console.error("[pack] afk-relicsell.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
