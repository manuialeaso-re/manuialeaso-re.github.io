

(function () {
    'use strict';

    const TEST_BUILD = !!(typeof window !== 'undefined' && window.__FB5_TEST_BUILD);
    const STORE_KEY = 'fb5_pandora_relic_market_v1';
    const LOCK_KEY = STORE_KEY + '_lock';
    const STORE_VERSION = 3;
    const CHECK_MS = 10 * 60 * 1000;
    const WANDERER_LIFE_MS = 2 * 60 * 60 * 1000;
    const BROADCAST_MS = 5 * 60 * 1000;
    const GOLD_BROADCAST_OFFSET_MS = 1 * 60 * 1000;   
    const BROADCAST_PIN_MAX = 2;   
    const BOARD_COOLDOWN_MS = 24 * 60 * 60 * 1000;
    const RELIC_SEARCH_COST = 100;
    const WANDERER_CHANCE = 0.50;
    const GOLD_WANDERER_CHANCE = 0.30;
    const WANDERER_CARD_CHANCE = 0.10;

    
    
    const EXCLUDED_TOWNS = new Set([
        'town_sherine',           
        'town_kent_castle',       
        'town_heine_castle',      
        'town_windwood_castle',   
        'town_flame_audience'     
    ]);
    const EXCLUDED_TOWN_NAMES = ['\u5e2d\u7433\u795e\u6bbf'];

    const PLAYER_AVATARS = [
        '\u738b\u5b50', '\u516c\u4e3b', '\u7537\u9a0e\u58eb', '\u5973\u9a0e\u58eb', '\u7537\u6cd5\u5e2b', '\u5973\u6cd5\u5e2b', '\u7537\u5996\u7cbe', '\u5973\u5996\u7cbe',
        '\u7537\u9ed1\u6697\u5996\u7cbe', '\u5973\u9ed1\u6697\u5996\u7cbe', '\u7537\u5e7b\u8853\u58eb', '\u5973\u5e7b\u8853\u58eb', '\u7537\u9f8d\u9a0e\u58eb', '\u5973\u9f8d\u9a0e\u58eb', '\u7537\u6230\u58eb', '\u5973\u6230\u58eb'
    ];
    const SILENCE_COMPLAINTS = [
        '\u5435\u6b7b\u4e86', '\u5b89\u975c\u4e00\u9ede', '\u5225\u518d\u558a\u4e86', '\u4e0d\u8981\u4e00\u76f4\u5ee3\u64ad', '\u5225\u6d17\u4e86', '\u53ef\u4ee5\u505c\u4e00\u4e0b\u55ce', '\u5225\u518d\u6d17\u983b\u4e86', '\u5b89\u975c\u5566',
        '\u4e0d\u8981\u91cd\u8907\u558a', '\u6211\u5df2\u7d93\u770b\u5230\u4e86', '\u5225\u4e00\u76f4\u5237\u8a0a\u606f', '\u53ef\u4ee5\u9589\u5634\u4e86', '\u8b93\u983b\u9053\u5b89\u975c\u4e00\u4e0b', '\u4e0d\u8981\u518d\u6d17\u7248', '\u505c\u4e00\u4e0b\u597d\u55ce', '\u5920\u4e86\u5594',
        '\u5225\u558a\u500b\u4e0d\u505c', '\u5927\u5bb6\u90fd\u770b\u898b\u4e86', '\u4e0d\u8981\u4e00\u76f4\u5237\u5b58\u5728\u611f', '\u4f11\u606f\u4e00\u4e0b\u5427', '\u8acb\u505c\u6b62\u5ee3\u64ad', '\u8033\u6735\u90fd\u8981\u807e\u4e86', '\u771f\u7684\u5f88\u5435', '\u4e0d\u8981\u518d\u91cd\u8907\u4e86',
        '\u8a0a\u606f\u770b\u5230\u4e86\u5225\u518d\u558a', '\u5b89\u975c\u4e09\u5206\u9418\u597d\u55ce', '\u5225\u4e00\u76f4\u4f54\u983b\u9053', '\u8b93\u5225\u4eba\u8aaa\u8a71\u5566', '\u4e0d\u8981\u518d\u5237\u983b', '\u5df2\u7d93\u77e5\u9053\u4f60\u8981\u6536\u4e86', '\u5148\u505c\u4e00\u4e0b', '\u5225\u5435\u4e86',
        '\u80fd\u4e0d\u80fd\u5c0f\u8072\u4e00\u9ede', '\u8acb\u4f60\u5b89\u975c', '\u5ee3\u64ad\u5230\u6b64\u70ba\u6b62', '\u4e0d\u7528\u518d\u63d0\u9192\u4e86', '\u5225\u518d\u5927\u8072\u5ba3\u50b3', '\u983b\u9053\u90fd\u88ab\u4f60\u6d17\u6389\u4e86', '\u4e0d\u8981\u6bcf\u6b21\u90fd\u558a', '\u6536\u8cfc\u8a0a\u606f\u770b\u5230\u4e86',
        '\u53ef\u4ee5\u4e0d\u8981\u6d17\u756b\u9762\u55ce', '\u5b89\u975c\u505a\u751f\u610f\u5427', '\u5225\u518d\u5435\u5927\u5bb6', '\u8b93\u983b\u9053\u4f11\u606f\u4e00\u4e0b', '\u4e0d\u7528\u4e00\u76f4\u5ba3\u50b3', '\u505c\u624b\u5427\u5ee3\u64ad\u738b', '\u5225\u628a\u983b\u9053\u7576\u4f60\u5bb6', '\u5c11\u558a\u5169\u53e5',
        '\u9019\u88e1\u4e0d\u662f\u5ee3\u64ad\u53f0', '\u8acb\u505c\u6b62\u6d17\u983b\u884c\u70ba', '\u5225\u518d\u9023\u7e8c\u5ba3\u50b3', '\u4f60\u7684\u6536\u8cfc\u5927\u5bb6\u77e5\u9053\u4e86', '\u5148\u5b89\u975c\u505a\u751f\u610f', '\u4e0d\u8981\u518d\u4f54\u7248\u9762', '\u53ef\u4ee5\u6536\u8072\u4e86', '\u5225\u4e00\u76f4\u6d17\u540c\u4e00\u53e5',
        '\u62dc\u8a17\u5b89\u975c\u4e00\u4e0b', '\u4e0d\u8981\u518d\u5ee3\u64ad\u6536\u8cfc\u4e86', '\u8b93\u6211\u770b\u5176\u4ed6\u8a0a\u606f', '\u4f60\u7684\u5ee3\u64ad\u592a\u5bc6\u96c6\u4e86', '\u5225\u518d\u5435\u4eba\u4e86', '\u5230\u6b64\u70ba\u6b62\u5427', '\u505c\u6b62\u91cd\u64ad', '\u8acb\u628a\u5ee3\u64ad\u95dc\u6389'
    ];
    const LOW_PRICE_COMPLAINTS = [
        '\u51fa\u9019\u4ec0\u9ebc\u767d\u76ee\u50f9', '\u5148\u53bb\u770b\u4e00\u4e0b\u5e02\u5834\u50f9\u683c\u597d\u55ce\uff1f', '\u4e0d\u6703\u558a\u50f9\u5c31\u4e0d\u8981\u558a', '\u9019\u50f9\u683c\u4f60\u81ea\u5df1\u7559\u8457\u5427', '\u4f60\u662f\u5728\u6536\u88dd\u9084\u662f\u5728\u6436\u52ab\uff1f',
        '\u9019\u9ede\u9322\u4e5f\u6562\u6d17\u983b\uff1f', '\u5e02\u5834\u50f9\u90fd\u4e0d\u67e5\u5c31\u4f86\u6536\uff1f', '\u4f60\u7576\u5927\u5bb6\u90fd\u662f\u65b0\u624b\uff1f', '\u9019\u50f9\u683c\u9023\u8def\u908a\u5546\u4eba\u90fd\u7b11\u4f60', '\u5c11\u62ff\u9019\u7a2e\u7834\u50f9\u4f86\u9a19\u4eba',
        '\u4f60\u9019\u51fa\u50f9\u662f\u5728\u4fae\u8fb1\u8ab0\uff1f', '\u5148\u628a\u884c\u60c5\u641e\u61c2\u518d\u558a', '\u9019\u7a2e\u50f9\u683c\u9084\u6562\u8aaa\u610f\u8005\u5bc6', '\u4f60\u662f\u5c11\u6253\u4e00\u500b\u96f6\u5427\uff1f', '\u9019\u50f9\u9322\u9023\u9451\u5b9a\u8cbb\u90fd\u4e0d\u5920',
        '\u6536\u4e0d\u5230\u4e0d\u662f\u6c92\u6709\u539f\u56e0', '\u62ff\u96f6\u982d\u51fa\u4f86\u6536\u795e\u88dd\u5594\uff1f', '\u4f60\u4e7e\u8106\u53eb\u4eba\u514d\u8cbb\u9001\u4f60\u597d\u4e86', '\u9019\u50f9\u683c\u662f\u5728\u91e3\u65b0\u624b\u5427', '\u5225\u628a\u4fbf\u5b9c\u7576\u6210\u884c\u60c5',
        '\u4f60\u7684\u7b97\u76e4\u662f\u4e0d\u662f\u58de\u4e86\uff1f', '\u9019\u50f9\u6211\u4e1f\u5546\u5e97\u90fd\u6bd4\u8f03\u591a', '\u5546\u5e97\u8001\u95c6\u90fd\u6bd4\u4f60\u6709\u8aa0\u610f', '\u9019\u7a2e\u51fa\u50f9\u9084\u60f3\u6210\u4ea4\uff1f', '\u558a\u9019\u50f9\u4e0d\u6015\u88ab\u5168\u983b\u7b11\uff1f',
        '\u4f60\u5148\u88dc\u9ede\u91d1\u5e63\u518d\u4f86\u6536', '\u9019\u50f9\u4f4e\u5230\u6211\u4ee5\u70ba\u770b\u932f', '\u4f60\u6536\u8cfc\u50f9\u5c11\u5f97\u592a\u8a87\u5f35\u4e86', '\u5225\u7528\u4e5e\u4e10\u50f9\u6d17\u983b\u9053', '\u60f3\u64bf\u6f0f\u4e5f\u4e0d\u662f\u9019\u6a23\u64bf',
        '\u9019\u884c\u60c5\u4f60\u5f9e\u54ea\u500b\u5922\u88e1\u770b\u7684\uff1f', '\u4f60\u662f\u4e0d\u662f\u6c92\u901b\u904e\u5e02\u5834\uff1f', '\u51fa\u4e0d\u8d77\u5c31\u5225\u4e00\u76f4\u558a', '\u9019\u50f9\u683c\u53ea\u5920\u8cb7\u7a7a\u6c23', '\u4f60\u7684\u8aa0\u610f\u8ddf\u51fa\u50f9\u4e00\u6a23\u4f4e',
        '\u9019\u50f9\u9023\u6211\u5009\u5eab\u7070\u5875\u90fd\u4e0d\u8ce3', '\u5148\u5b78\u6703\u4f30\u50f9\u518d\u4f86\u505a\u751f\u610f', '\u4f60\u628a\u5225\u4eba\u90fd\u7576\u767d\u7661\u5594\uff1f', '\u9019\u50f9\u4e5f\u60f3\u6536\u5230\u6771\u897f\uff0c\u505a\u5922\u5427', '\u5c11\u5728\u983b\u9053\u558a\u9019\u7a2e\u7b11\u8a71',
        '\u9019\u4e0d\u662f\u6536\u8cfc\uff0c\u9019\u662f\u660e\u6436', '\u4f60\u7684\u50f9\u683c\u6bd4\u6389\u5bf6\u7387\u9084\u4f4e', '\u770b\u5230\u9019\u51fa\u50f9\u6211\u90fd\u7b11\u4e86', '\u9019\u9ede\u91d1\u5e63\u7559\u8457\u8cb7\u85e5\u6c34\u5427', '\u884c\u60c5\u5dee\u6210\u9019\u6a23\u9084\u6562\u6536',
        '\u4f60\u5148\u554f\u554f\u6b63\u5e38\u73a9\u5bb6\u600e\u9ebc\u51fa\u50f9', '\u9019\u7a2e\u50f9\u53ea\u9a19\u5f97\u5230\u525b\u5275\u89d2\u7684', '\u4f60\u662f\u4e0d\u662f\u4ee5\u70ba\u88dd\u5099\u4e0d\u7528\u6253\uff1f', '\u50f9\u683c\u958b\u6b63\u5e38\u4e00\u9ede\u518d\u8aaa', '\u518d\u558a\u9019\u7a2e\u4f4e\u50f9\u7167\u6a23\u5674\u4f60'
    ];
    const SILENCE_APOLOGIES = [
        '\u5c0d\u4e0d\u8d77', '\u62b1\u6b49', '\u6253\u64fe\u4e86', '\u4e0d\u597d\u610f\u601d', '\u771f\u7684\u5f88\u62b1\u6b49', '\u6211\u6703\u5b89\u975c\u7684', '\u5c0d\u4e0d\u8d77\u6211\u4e0d\u558a\u4e86', '\u62b1\u6b49\u6253\u64fe\u5927\u5bb6',
        '\u77e5\u9053\u4e86\uff0c\u6211\u6703\u505c\u4e0b\u4f86', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u6536\u8072', '\u62b1\u6b49\uff0c\u6211\u6c92\u6ce8\u610f\u5230', '\u5c0d\u4e0d\u8d77\uff0c\u9020\u6210\u56f0\u64fe\u4e86', '\u6211\u9019\u5c31\u505c\u6b62\u5ee3\u64ad', '\u62b1\u6b49\u8b93\u4f60\u89ba\u5f97\u5435', '\u4e0d\u597d\u610f\u601d\uff0c\u6253\u64fe\u4f60\u4e86', '\u6536\u5230\uff0c\u6211\u4e0d\u518d\u558a\u4e86',
        '\u5c0d\u4e0d\u8d77\uff0c\u6211\u5b89\u975c\u505a\u751f\u610f', '\u62b1\u6b49\uff0c\u662f\u6211\u558a\u592a\u591a\u6b21\u4e86', '\u6211\u660e\u767d\u4e86\uff0c\u5c0d\u4e0d\u8d77', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u6703\u514b\u5236', '\u62b1\u6b49\u4f54\u7528\u983b\u9053\u4e86', '\u5c0d\u4e0d\u8d77\uff0c\u5df2\u7d93\u95dc\u6389\u5ee3\u64ad', '\u6211\u4e0d\u518d\u91cd\u8907\u4e86\uff0c\u62b1\u6b49', '\u62b1\u6b49\u5f71\u97ff\u4f60\u770b\u8a0a\u606f',
        '\u4e0d\u597d\u610f\u601d\uff0c\u99ac\u4e0a\u505c\u6b62', '\u5c0d\u4e0d\u8d77\uff0c\u8b93\u5927\u5bb6\u56f0\u64fe\u4e86', '\u62b1\u6b49\uff0c\u6211\u6703\u4fdd\u6301\u5b89\u975c', '\u4e86\u89e3\uff0c\u6211\u4e0d\u5ee3\u64ad\u4e86', '\u662f\u6211\u592a\u5435\u4e86\uff0c\u5c0d\u4e0d\u8d77', '\u62b1\u6b49\uff0c\u6211\u53ea\u662f\u6025\u8457\u6536\u6771\u897f', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u6703\u5c0f\u8072\u9ede', '\u6536\u5230\uff0c\u6211\u505c\u6b62\u5ba3\u50b3',
        '\u5c0d\u4e0d\u8d77\uff0c\u4e0d\u6703\u518d\u6d17\u983b\u4e86', '\u62b1\u6b49\uff0c\u6211\u9019\u5c31\u9589\u9ea5', '\u4e0d\u597d\u610f\u601d\uff0c\u9020\u6210\u6253\u64fe', '\u4e86\u89e3\uff0c\u63a5\u4e0b\u4f86\u6211\u6703\u5b89\u975c', '\u5c0d\u4e0d\u8d77\uff0c\u6211\u4e0d\u518d\u5237\u8a0a\u606f', '\u62b1\u6b49\uff0c\u8b93\u4f60\u7684\u983b\u9053\u88ab\u6d17\u6389\u4e86', '\u6211\u6703\u505c\u624b\uff0c\u771f\u7684\u62b1\u6b49', '\u4e0d\u597d\u610f\u601d\uff0c\u662f\u6211\u592a\u5fc3\u6025',
        '\u5c0d\u4e0d\u8d77\uff0c\u6211\u6c92\u6709\u60e1\u610f', '\u62b1\u6b49\uff0c\u6211\u99ac\u4e0a\u95dc\u6389\u5ee3\u64ad', '\u6536\u5230\uff0c\u4e4b\u5f8c\u4e0d\u518d\u6253\u64fe', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u5b89\u975c\u7b49\u4eba\u4f86', '\u62b1\u6b49\uff0c\u6211\u6703\u8010\u5fc3\u4e00\u9ede', '\u5c0d\u4e0d\u8d77\uff0c\u8f9b\u82e6\u4f60\u63d0\u9192\u4e86', '\u597d\uff0c\u6211\u4e0d\u558a\u4e86\uff0c\u62b1\u6b49', '\u4e0d\u597d\u610f\u601d\uff0c\u5ee3\u64ad\u5df2\u505c\u6b62',
        '\u62b1\u6b49\uff0c\u6211\u6703\u6ce8\u610f\u983b\u7387', '\u5c0d\u4e0d\u8d77\uff0c\u8b93\u4f60\u4e0d\u8212\u670d\u4e86', '\u4e86\u89e3\uff0c\u8b1d\u8b1d\u63d0\u9192', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u4e0d\u518d\u4f54\u7248\u9762', '\u62b1\u6b49\uff0c\u63a5\u4e0b\u4f86\u4fdd\u6301\u5b89\u975c', '\u6536\u5230\uff0c\u6211\u6703\u4e56\u4e56\u7b49', '\u5c0d\u4e0d\u8d77\uff0c\u6211\u5df2\u7d93\u505c\u6b62\u91cd\u64ad', '\u62b1\u6b49\uff0c\u662f\u6211\u5ba3\u50b3\u904e\u982d\u4e86',
        '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u4e0d\u518d\u5435\u5927\u5bb6', '\u4e86\u89e3\uff0c\u5ee3\u64ad\u5230\u6b64\u70ba\u6b62', '\u5c0d\u4e0d\u8d77\uff0c\u6211\u6703\u6539\u9032', '\u62b1\u6b49\uff0c\u7d66\u4f60\u6dfb\u9ebb\u7169\u4e86', '\u4e0d\u597d\u610f\u601d\uff0c\u6211\u9019\u5c31\u505c', '\u6536\u5230\uff0c\u8acb\u5225\u751f\u6c23', '\u5c0d\u4e0d\u8d77\uff0c\u6253\u64fe\u5230\u4f60\u4e86', '\u62b1\u6b49\uff0c\u6211\u6703\u5b89\u975c\u7b49\u5019'
    ];
    const SILENCE_SPICY_REPLIES = [
        '\u53eb\u4e09\u5c0f\uff1f', '\u4f86 PK \u554a', '\u4f60\u7b97\u8001\u5e7e\uff1f', '\u4f60\u5f88\u5927\u8072\u6b38', '\u4e0d\u723d\u4f86\u5947\u5ca9\u5916\u9762', '\u5c11\u5728\u90a3\u908a\u6307\u63ee', '\u6211\u6536\u6771\u897f\u7919\u5230\u4f60\u5594', '\u6709\u7a2e\u5831\u5ea7\u6a19',
        '\u5225\u54ed\u5566', '\u5b89\u975c\u7684\u662f\u4f60\u5427', '\u4f60\u8ab0\u5566', '\u4e0d\u8981\u4e00\u526f GM \u6a23', '\u6253\u5b57\u5f88\u5147\u5594', '\u4f86\u554a\uff0c\u55ae\u6311', '\u7b11\u6b7b\uff0c\u73bb\u7483\u5fc3\u5594', '\u6211\u5c31\u558a\uff0c\u600e\u6a23',
        '\u5148\u554f\u4f60\u7b49\u7d1a\u591a\u5c11', '\u5225\u8eb2\u5b89\u5168\u5340\u5634', '\u83dc\u5473\u5f88\u91cd\u5594', '\u61c2\u4e0d\u61c2\u5e02\u5834\u884c\u60c5', '\u9019\u983b\u9053\u4f60\u958b\u7684\uff1f', '\u6211\u558a\u6211\u7684\uff0c\u4f60\u7df4\u4f60\u7684', '\u60f3\u7ba1\u6211\u5148\u6253\u8d0f', '\u4f60\u9019\u9ebc\u6025\u5e79\u561b',
        '\u6015\u5435\u53ef\u4ee5\u95dc\u983b\u9053', '\u770b\u4e0d\u723d\u5c31\u4f86', '\u5594\u662f\u5594\u771f\u7684\u5047\u7684', '\u4f60\u5148\u6392\u968a\u5566', '\u8b1b\u90a3\u9ebc\u591a\uff0c\u4e0d\u670d\u4f86\u6230', '\u5225\u5728\u90a3\u908a\u88dd\u5927\u54e5', '\u5c0f\u8072\u9ede\uff1f\u4f60\u5148\u5566', '\u5df2\u8b80\u4e0d\u56de\u4e5f\u8981\u7ba1\uff1f',
        '\u7b11\u6b7b\uff0c\u8b1b\u5f97\u4f60\u597d\u50cf\u5f88\u5f37', '\u4f60\u7684\u5b58\u5728\u611f\u6bd4\u6389\u5bf6\u7387\u9084\u4f4e', '\u5148\u628a\u88dd\u5099\u7a7f\u597d\u518d\u5634', '\u4f60\u90a3\u6230\u529b\u4e5f\u6562\u51fa\u8072\u5594', '\u558a\u4f60\u4e00\u4e0b\u5c31\u7834\u9632\uff1f', '\u4f60\u5f88\u52c7\u561b\uff0c\u5831\u540d\u724c\u554a', '\u5225\u6025\u8457\u4e1f\u81c9', '\u4f60\u5148\u53bb\u7df4\u7b49\u5566',
        '\u5634\u5f88\u5feb\uff0c\u624b\u901f\u6709\u8ddf\u4e0a\u55ce', '\u5225\u53ea\u6703\u5728\u5b89\u5168\u5340\u7576\u9ad8\u624b', '\u4f60\u9019\u6c23\u52e2\u53ea\u5920\u8cb7\u7d05\u6c34', '\u8b1b\u90a3\u9ebc\u5927\u8072\uff0c\u9322\u5920\u55ce', '\u4f60\u662f\u4e0d\u662f\u6c92\u4eba\u7406\u624d\u4f86\u7ba1\u6211', '\u6211\u9084\u4ee5\u70ba\u662f\u54ea\u4f4d\u5927\u4eba\u7269\u5462', '\u9019\u9ebc\u5147\uff0c\u7d50\u679c\u53ea\u6703\u6309\u62b1\u6028', '\u5225\u628a\u81ea\u5c0a\u62ff\u4f86\u62cd\u8ce3',
        '\u4f60\u7684\u610f\u898b\u6211\u653e\u5009\u5eab\u4e86', '\u6536\u5230\uff0c\u5b8c\u5168\u4e0d\u60f3\u807d', '\u518d\u5435\u6211\u52a0\u50f9\u6536\u7d66\u4f60\u770b', '\u4f60\u7ba1\u5929\u7ba1\u5730\u7ba1\u4e0d\u5230\u6211\u558a\u50f9', '\u5148\u8d0f\u4e00\u5834\u518d\u6559\u6211\u5b89\u975c', '\u4f60\u9019\u767c\u8a00\u5f88\u6709 Lv.1 \u7684\u7f8e\u611f', '\u5225\u9b27\uff0c\u5e02\u5834\u4e0d\u662f\u7d66\u4f60\u54ed\u7684', '\u7b11\u5230\u6211\u5fd8\u8a18\u8981\u6536\u4ec0\u9ebc',
        '\u4f60\u9019\u53e5\u8a71\u50b7\u5bb3\u5927\u6982 1 \u9ede', '\u4f60\u662f\u4e0d\u662f\u628a\u52c7\u6c23\u559d\u5230\u5634\u4e0a\u4e86', '\u4f86\u554a\uff0c\u6211\u7ad9\u8457\u7b49\u4f60', '\u4f60\u558a\u7834\u5589\u56a8\u4e5f\u4e0d\u6703\u8b8a\u5f37', '\u5634\u7832\u6709\u5b89\u5b9a\u503c\u55ce', '\u4f60\u9019\u6c23\u52e2\u9023\u5377\u8ef8\u90fd\u9ede\u4e0d\u4eae', '\u5225\u6f14\u4e86\uff0c\u5927\u5bb6\u90fd\u770b\u8457\u5462', '\u5148\u5b58\u5920\u50b3\u9001\u8cbb\u518d\u5147'
    ];
    const OFFLINE_TAUNT_CHOICES = {
        lowPrice: [
            '\u51fa {price} \u91d1\u5e63\u6536 {item}\uff0c\u4f60\u662f\u5c11\u6253\u4e00\u500b\u96f6\u55ce\uff1f',
            '\u9019\u7a2e\u50f9\u683c\u4e5f\u6562\u558a\uff0c\u4f60\u7576\u6574\u500b\u983b\u9053\u90fd\u662f\u65b0\u624b\uff1f',
            '{price} \u91d1\u5e63\u7559\u8457\u8cb7\u7d05\u6c34\u5427\uff0c\u5225\u62ff\u4f86\u4fae\u8fb1 {item}\u3002',
            '\u4f60\u7684\u51fa\u50f9\u6bd4\u6389\u5bf6\u7387\u9084\u96e3\u770b\uff0c\u5148\u53bb\u5e02\u5834\u7e5e\u4e00\u5708\u3002',
            '\u958b\u9019\u7a2e\u7834\u50f9\u9084\u6562\u53eb\u4eba\u5bc6\u4f60\uff0c\u81c9\u76ae\u9ede\u5e7e\u7684\uff1f',
            '\u6536\u4e0d\u8d77 {item} \u5c31\u76f4\u8aaa\uff0c\u4e0d\u7528\u5728\u9019\u88e1\u88dd\u884c\u60c5\u5927\u5e2b\u3002',
            '\u9019\u50f9\u9322\u62ff\u53bb\u8cb7\u7bad\u90fd\u5acc\u5bd2\u9178\uff0c\u5225\u62ff\u4f86\u558a {item}\u3002',
            '{item} \u88ab\u4f60\u558a\u5230\u50cf\u6e05\u5009\u5ee2\u6599\uff0c\u62dc\u8a17\u5c0a\u91cd\u4e00\u4e0b\u7269\u54c1\u3002',
            '\u4f60\u9019\u4e0d\u662f\u6536\u8cfc\uff0c\u662f\u5728\u516c\u958b\u793a\u7bc4\u4ec0\u9ebc\u53eb\u6c92\u9810\u7b97\u3002',
            '\u51fa {price} \u91d1\u5e63\u9084\u6562\u558a\u90a3\u9ebc\u5927\u8072\uff0c\u52c7\u6c23\u85e5\u6c34\u559d\u592a\u591a\uff1f',
            '\u5e02\u5834\u770b\u5230\u4f60\u9019\u50f9\u683c\u90fd\u60f3\u767b\u51fa\u3002',
            '\u5225\u4fae\u8fb1 {item}\uff0c\u5b83\u518d\u721b\u4e5f\u4e0d\u662f\u9019\u500b\u50f9\u3002',
            '\u558a\u9019\u7a2e\u4f4e\u50f9\u9084\u88dd\u8001\u624b\uff0c\u7b11\u9ede\u6bd4\u50f9\u683c\u9084\u4f4e\u3002',
            '{price} \u91d1\u5e63\u6536 {item}\uff1f\u4f60\u662f\u4e0d\u662f\u628a\u5009\u5eab\u7576\u6148\u5584\u7bb1\u3002',
            '\u9019\u50f9\u4f4d\u9023\u8def\u904e\u7684\u65b0\u624b\u90fd\u6703\u6416\u982d\u3002',
            '\u7701\u9322\u4e0d\u662f\u554f\u984c\uff0c\u554f\u984c\u662f\u4f60\u7701\u5230\u6c92\u5c0a\u56b4\u3002'
        ],
        price: [
            '{price} \u91d1\u5e63\u7684\u884c\u60c5\u662f\u4f60\u5922\u88e1\u67e5\u5230\u7684\u55ce\uff1f',
            '\u6709\u9322\u558a\u50f9\u4e0d\u4ee3\u8868\u4f60\u61c2\u50f9\u683c\uff0c\u5148\u505a\u9ede\u529f\u8ab2\u5427\u3002',
            '\u4f60\u9019\u50f9\u683c\u5f88\u6709\u81ea\u4fe1\uff0c\u53ef\u60dc\u770b\u8d77\u4f86\u6c92\u4ec0\u9ebc\u5e38\u8b58\u3002',
            '\u62ff\u91d1\u5e63\u7838\u983b\u9053\u5f88\u5e25\u55ce\uff1f\u5148\u78ba\u5b9a\u771f\u7684\u6709\u4eba\u60f3\u8ce3\u3002',
            '\u558a\u5f97\u50cf\u5e02\u5834\u8001\u5927\uff0c\u7d50\u679c\u50f9\u683c\u4e00\u770b\u5c31\u9732\u9921\u3002',
            '\u50f9\u683c\u958b\u6210\u9019\u6a23\uff0c\u4f60\u662f\u6536\u88dd\u9084\u662f\u5728\u6536\u7b11\u8a71\uff1f',
            '\u4f60\u9019\u50f9\u683c\u50cf\u4e82\u6578\u9ab0\u51fa\u4f86\u7684\uff0c\u9084\u6562\u53eb\u884c\u60c5\u3002',
            '\u558a\u50f9\u524d\u5148\u9192\u9192\uff0c\u5225\u628a\u5922\u88e1\u7684\u5e02\u5834\u642c\u51fa\u4f86\u3002',
            '{price} \u91d1\u5e63\u8b1b\u5f97\u50cf\u5f88\u8c6a\u9081\uff0c\u5be6\u969b\u770b\u8d77\u4f86\u5f88\u5916\u884c\u3002',
            '\u9019\u50f9\u683c\u4e0d\u662f\u76e4\uff0c\u5c31\u662f\u60f3\u627e\u76e4\u3002',
            '\u4f60\u662f\u4e0d\u662f\u628a\u4f30\u50f9\u5e2b\u9ede\u5230\u8ca0\u6578\u4e86\uff1f',
            '\u884c\u60c5\u4e0d\u662f\u9760\u4f60\u5634\u786c\u5c31\u6703\u6210\u7acb\u3002',
            '\u5225\u7528\u9019\u7a2e\u50f9\u683c\u6e2c\u5927\u5bb6\u667a\u5546\u3002',
            '\u4f60\u558a\u50f9\u7684\u81ea\u4fe1\uff0c\u6bd4\u4f60\u7684\u5e02\u5834\u89c0\u5ff5\u9084\u8a87\u5f35\u3002',
            '\u50f9\u683c\u958b\u6210\u9019\u6a23\uff0c\u6211\u61f7\u7591\u4f60\u9023\u5546\u5e97\u5728\u54ea\u90fd\u4e0d\u77e5\u9053\u3002',
            '\u5148\u5b78\u6703\u7b97\u9322\uff0c\u518d\u4f86\u7576\u6536\u8cfc\u5927\u5e2b\u3002'
        ],
        item: [
            '\u9023 {item} \u90fd\u8981\u9760\u6d17\u983b\u6536\uff0c\u4f60\u5e73\u5e38\u5230\u5e95\u5728\u6253\u4ec0\u9ebc\uff1f',
            '\u70ba\u4e86 {item} \u558a\u6210\u9019\u6a23\uff0c\u770b\u4f86\u4f60\u771f\u7684\u5f88\u7f3a\u3002',
            '\u6536\u500b {item} \u4e5f\u80fd\u9019\u9ebc\u9ad8\u8abf\uff0c\u4f60\u662f\u6015\u6c92\u4eba\u8a8d\u8b58\u4f60\uff1f',
            '{item} \u9084\u6c92\u6536\u5230\uff0c\u5b58\u5728\u611f\u5012\u662f\u5148\u5237\u6eff\u4e86\u3002',
            '\u4f60\u8ddf {item} \u54ea\u4e00\u500b\u6bd4\u8f03\u96e3\u6389\uff1f\u6211\u770b\u662f\u4f60\u7684\u9762\u5b50\u3002',
            '\u4e00\u76f4\u558a {item}\uff0c\u4e0d\u77e5\u9053\u7684\u9084\u4ee5\u70ba\u4f60\u5728\u89e3\u65b0\u624b\u4efb\u52d9\u3002',
            '\u4f60\u9023 {item} \u90fd\u6536\u4e0d\u5230\uff0c\u9084\u6562\u5728\u9019\u88e1\u64fa\u67b6\u5b50\u3002',
            '\u70ba\u4e86 {item} \u53eb\u6210\u9019\u6a23\uff0c\u5834\u9762\u771f\u7684\u5f88\u96e3\u770b\u3002',
            '{item} \u9084\u6c92\u5230\u624b\uff0c\u4f60\u7684\u540d\u8072\u5148\u6389\u5149\u4e86\u3002',
            '\u4e00\u76f4\u558a {item}\uff0c\u662f\u6015\u5927\u5bb6\u4e0d\u77e5\u9053\u4f60\u6253\u4e0d\u5230\u55ce\uff1f',
            '\u4f60\u8ddf {item} \u7684\u8ddd\u96e2\uff0c\u5927\u6982\u6bd4\u4f60\u8ddf\u5f37\u8005\u9084\u9060\u3002',
            '\u6536\u500b {item} \u641e\u5f97\u50cf\u653b\u57ce\u5ba3\u6230\uff0c\u6709\u5fc5\u8981\u55ce\uff1f',
            '{item} \u4e0d\u96e3\uff0c\u96e3\u7684\u662f\u5fcd\u53d7\u4f60\u4e00\u76f4\u558a\u3002',
            '\u770b\u4f60\u6536 {item} \u6536\u6210\u9019\u6a23\uff0c\u6211\u90fd\u66ff\u4f60\u88dd\u5099\u96e3\u904e\u3002',
            '\u7f3a {item} \u5c31\u53bb\u6253\uff0c\u5225\u5728\u9019\u88e1\u6f14\u60b2\u60c5\u983b\u9053\u4e3b\u3002',
            '{item} \u807d\u5230\u4f60\u558a\u50f9\u5927\u6982\u81ea\u5df1\u8eb2\u56de\u5009\u5eab\u3002'
        ],
        spam: [
            '\u6574\u500b\u983b\u9053\u90fd\u662f\u4f60\uff0c\u6536\u4e0d\u5230\u5c31\u5b89\u975c\u4e00\u9ede\u3002',
            '\u558a\u9019\u9ebc\u4e45\u9084\u6536\u4e0d\u5230\uff0c\u554f\u984c\u53ef\u80fd\u4e0d\u662f\u983b\u9053\u3002',
            '\u5225\u518d\u5237\u5b58\u5728\u611f\u4e86\uff0c\u5927\u5bb6\u65e9\u5c31\u770b\u5230\u4f60\u8981\u6536\u4ec0\u9ebc\u3002',
            '{town}\u4e0d\u662f\u4f60\u5bb6\u7684\u5ee3\u64ad\u53f0\uff0c\u5c11\u6d17\u5e7e\u6b21\u884c\u4e0d\u884c\uff1f',
            '\u6536\u6771\u897f\u9760\u884c\u60c5\uff0c\u4e0d\u662f\u9760\u628a\u5225\u4eba\u7684\u8a0a\u606f\u6d17\u6389\u3002',
            '\u4f60\u518d\u558a\u4e0b\u53bb\uff0c\u5927\u5bb6\u8a18\u4f4f\u7684\u53ea\u6703\u662f\u4f60\u5f88\u5435\u3002',
            '{town} \u7684\u983b\u9053\u5feb\u88ab\u4f60\u5237\u6210\u500b\u4eba\u983b\u9053\u4e86\u3002',
            '\u4f60\u9019\u5ee3\u64ad\u983b\u7387\u6bd4\u602a\u7269\u91cd\u751f\u9084\u7169\u3002',
            '\u6d17\u9019\u9ebc\u4e45\u9084\u6c92\u4eba\u7406\uff0c\u7b54\u6848\u5df2\u7d93\u5f88\u660e\u986f\u4e86\u3002',
            '\u5927\u5bb6\u4e0d\u662f\u6c92\u770b\u5230\uff0c\u662f\u61f6\u5f97\u7406\u4f60\u3002',
            '\u62dc\u8a17\u628a\u983b\u9053\u9084\u7d66\u6b63\u5e38\u4eba\u3002',
            '\u4f60\u518d\u558a\u4e0b\u53bb\uff0cNPC \u90fd\u60f3\u628a\u4f60\u5c01\u9396\u3002',
            '\u6536\u8cfc\u4e0d\u662f\u9760\u97f3\u91cf\uff0c\u5c11\u5237\u4e00\u9ede\u3002',
            '\u4f60\u628a {town} \u7576\u81ea\u5df1\u8840\u76df\u983b\u9053\u5594\uff1f',
            '\u5237\u5230\u6211\u90fd\u6703\u80cc\u4e86\uff0c\u9084\u662f\u6c92\u4eba\u8ce3\u4f60\u3002',
            '\u4f60\u7684\u5ee3\u64ad\u5b58\u5728\u611f\u5f88\u9ad8\uff0c\u50f9\u503c\u611f\u5f88\u4f4e\u3002'
        ],
        strength: [
            '\u5634\u90a3\u9ebc\u5927\u8072\uff0c\u6230\u529b\u6709\u8ddf\u4e0a\u55ce\uff1f',
            '\u5148\u628a\u88dd\u5099\u7a7f\u597d\uff0c\u518d\u4f86\u88dd\u5e02\u5834\u8001\u5927\u3002',
            '\u4f60\u662f\u4f86\u6536\u88dd\uff0c\u9084\u662f\u4f86\u8b49\u660e\u81ea\u5df1\u5f88\u7f3a\u5b58\u5728\u611f\uff1f',
            '\u6709\u672c\u4e8b\u51fa\u5b89\u5168\u5340\u8b1b\uff0c\u5225\u53ea\u6703\u8eb2\u8457\u558a\u3002',
            '\u770b\u4f60\u558a\u5f97\u9019\u9ebc\u6709\u529b\uff0c\u6211\u9084\u4ee5\u70ba\u4f60\u80fd\u55ae\u5403\u982d\u76ee\u3002',
            '\u4f60\u9019\u6c23\u52e2\u5f88\u5f37\uff0c\u53ef\u60dc\u770b\u8d77\u4f86\u53ea\u6709\u983b\u9053\u5403\u5f97\u5230\u50b7\u5bb3\u3002',
            '\u4f60\u9019\u53e3\u6c23\u5f88\u50cf\u6703\u5674\u88dd\u7684\u4eba\u3002',
            '\u5c11\u88dd\u5927\u5c3e\uff0c\u51fa\u6751\u4e09\u6b65\u5c31\u77e5\u9053\u7b54\u6848\u3002',
            '\u5225\u53ea\u6703\u5634\uff0c\u6b66\u5668\u62ff\u7a69\u518d\u8aaa\u3002',
            '\u4f60\u90a3\u6c23\u52e2\u62ff\u53bb\u6253\u602a\uff0c\u5927\u6982\u602a\u90fd\u89ba\u5f97\u5435\u3002',
            '\u8b1b\u5f97\u50cf\u738b\u8005\uff0c\u7ad9\u59ff\u50cf\u7b49\u6551\u63f4\u3002',
            '\u4f60\u9019\u7a0b\u5ea6\u9084\u60f3\u58d3\u5834\uff0c\u5148\u58d3\u4f4f\u81ea\u5df1\u7684\u5634\u3002',
            '\u5225\u5728\u983b\u9053\u88dd\u72e0\uff0c\u50b7\u5bb3\u6578\u5b57\u6703\u8aaa\u771f\u8a71\u3002',
            '\u4f60\u770b\u8d77\u4f86\u6bd4\u8f03\u9069\u5408\u8eb2\u5009\u5eab\uff0c\u4e0d\u9069\u5408\u55c6\u4eba\u3002',
            '\u5634\u5df4\u9ede\u6eff\u4e5f\u4e0d\u6703\u52a0\u547d\u4e2d\u3002',
            '\u4f60\u5982\u679c\u771f\u7684\u5f88\u5f37\uff0c\u5c31\u4e0d\u6703\u9700\u8981\u4e00\u76f4\u5237\u5b58\u5728\u611f\u3002'
        ]
    };
    const OFFLINE_NPC_CHAT = {
        fierce: {
            open: ['\u53eb\u4e09\u5c0f\uff1f', '\u4f60\u53c8\u662f\u54ea\u4f4d\uff1f', '\u5634\u5f88\u79cb\u5594\uff0c', '\u6562\u9019\u6a23\u8b1b\uff0c'],
            end: ['\u4e0d\u723d\u5c31\u4f86\u57ce\u5916\u3002', '\u6709\u7a2e\u5831\u5ea7\u6a19\u3002', '\u5225\u53ea\u6703\u8eb2\u5b89\u5168\u5340\u3002', '\u5148\u6253\u8d0f\u6211\u518d\u7e7c\u7e8c\u5634\u3002']
        },
        proud: {
            open: ['\u7b11\u6b7b\uff0c', '\u5c31\u9019\uff1f', '\u6211\u9084\u4ee5\u70ba\u662f\u54ea\u4f4d\u5927\u4eba\u7269\uff0c', '\u5634\u5b8c\u4e86\u55ce\uff1f'],
            end: ['\u5148\u7167\u7167\u93e1\u5b50\u518d\u56de\u4f86\u3002', '\u4f60\u7684\u610f\u898b\u6211\u5148\u4e1f\u5009\u5eab\u3002', '\u518d\u7df4\u5e7e\u7d1a\u624d\u6bd4\u8f03\u6709\u8aaa\u670d\u529b\u3002', '\u5225\u6025\u8457\u5728\u983b\u9053\u4e1f\u81c9\u3002']
        },
        trader: {
            open: ['\u5148\u5b78\u6703\u770b\u884c\u60c5\u518d\u958b\u53e3\uff0c', '\u505a\u751f\u610f\u4e0d\u662f\u9760\u4f60\u4e00\u5f35\u5634\uff0c', '\u6c92\u8ca8\u5c31\u5225\u88dd\u5c08\u5bb6\uff0c', '\u5e02\u5834\u770b\u4e45\u4e00\u9ede\u518d\u4f86\uff0c'],
            end: ['\u6709\u6771\u897f\u5c31\u62ff\u4f86\uff0c\u6c92\u6709\u5c31\u65c1\u908a\u7ad9\u3002', '\u6210\u4ea4\u4e0d\u4e86\u4e5f\u8f2a\u4e0d\u5230\u4f60\u6559\u6211\u3002', '\u884c\u60c5\u4e0d\u662f\u4f60\u558a\u4e86\u7b97\u3002', '\u5225\u62ff\u5634\u5df4\u7576\u8ca8\u4ea4\u3002']
        },
        cool: {
            open: ['\u8b1b\u5b8c\u4e86\u55ce\uff1f', '\u55ef\uff0c\u7136\u5f8c\u5462\uff1f', '\u4f60\u5f88\u5728\u610f\u6211\u5594\uff0c', '\u7279\u5730\u9ede\u6211\u5c31\u70ba\u4e86\u9019\u53e5\uff1f'],
            end: ['\u8981\u8ce3\u5c31\u5bc6\uff0c\u4e0d\u8ce3\u5c31\u7b97\u4e86\u3002', '\u6211\u7e7c\u7e8c\u6536\uff0c\u4f60\u6162\u6162\u6c23\u3002', '\u5225\u8b93\u81ea\u5df1\u770b\u8d77\u4f86\u66f4\u6025\u3002', '\u7701\u9ede\u529b\u6c23\u53bb\u6253\u602a\u5427\u3002']
        }
    };
    const OFFLINE_NPC_REPLY_CORES = {
        price: [
            '\u6211\u958b {price} \u91d1\u5e63\uff0c\u6536\u4e0d\u6536\u8f2a\u4e0d\u5230\u4f60\u66ff\u5225\u4eba\u6c7a\u5b9a\u3002',
            '\u50f9\u683c\u770b\u4e0d\u61c2\u5c31\u5225\u88dd\u884c\u60c5\u5c08\u5bb6\u3002',
            '\u5acc\u50f9\u683c\u4e0d\u5408\u5c31\u5225\u8ce3\uff0c\u5e02\u5834\u53c8\u4e0d\u662f\u53ea\u6709\u4f60\u3002',
            '\u81f3\u5c11\u6211\u91d1\u5e63\u62ff\u5f97\u51fa\u4f86\uff0c\u4f60\u6709\u8ca8\u55ce\uff1f',
            '\u6703\u5acc\u50f9\u7684\u4eba\u5f88\u591a\uff0c\u771f\u7684\u6709 {item} \u7684\u6c92\u5e7e\u500b\u3002'
        ],
        item: [
            '\u81f3\u5c11\u6211\u6536\u5f97\u8d77 {item}\uff0c\u4f60\u8eab\u4e0a\u6709\u55ce\uff1f',
            '\u6253\u4e0d\u5230 {item} \u624d\u9700\u8981\u6536\uff0c\u9019\u9053\u7406\u5f88\u96e3\u61c2\uff1f',
            '\u6211\u8981\u6536\u4ec0\u9ebc\u95dc\u4f60\u4ec0\u9ebc\u4e8b\uff0c\u5148\u9867\u597d\u81ea\u5df1\u7684\u80cc\u5305\u3002',
            '{item} \u9084\u6c92\u770b\u5230\uff0c\u5012\u662f\u5148\u770b\u5230\u4f60\u8dd1\u4f86\u5237\u5b58\u5728\u611f\u3002',
            '\u6709\u8ca8\u5c31\u62ff\u51fa\u4f86\uff0c\u6c92\u8ca8\u5225\u62ff\u5634\u5df4\u6e4a\u6578\u3002'
        ],
        spam: [
            '\u983b\u9053\u53c8\u4e0d\u662f\u4f60\u79df\u7684\uff0c\u6211\u558a\u6211\u7684\uff0c\u4f60\u53ef\u4ee5\u4e0d\u770b\u3002',
            '\u6211\u6bcf\u4e09\u5206\u9418\u624d\u558a\u4e00\u6b21\uff0c\u9019\u6a23\u4f60\u5c31\u7834\u9632\u4e86\uff1f',
            '\u5927\u5bb6\u90fd\u6c92\u8aaa\u8a71\uff0c\u5c31\u4f60\u6025\u8457\u8df3\u51fa\u4f86\u7ba1\u3002',
            '\u6536\u5f97\u5230\u81ea\u7136\u5c31\u4e0d\u558a\uff0c\u9084\u7528\u4f60\u63d0\u9192\uff1f',
            '\u5acc\u5435\u53ef\u4ee5\u95dc\u983b\u9053\uff0c\u5225\u628a\u81ea\u5df1\u7576\u7ba1\u7406\u54e1\u3002'
        ],
        strength: [
            '\u4f60 Lv.{level} \u7684\u81ea\u4fe1\uff0c\u662f\u54ea\u96bb\u602a\u6389\u7684\uff1f',
            '{player}\uff0c\u5148\u51fa\u5b89\u5168\u5340\u518d\u8aaa\uff0c\u5225\u53ea\u8b93\u9375\u76e4\u66ff\u4f60\u6253\u3002',
            '\u6230\u529b\u5148\u5831\u51fa\u4f86\uff0c\u4e0d\u7136\u6211\u4ee5\u70ba\u5728\u8ddf\u65b0\u624b\u8aaa\u8a71\u3002',
            '\u5634\u7832\u6c92\u6709\u547d\u4e2d\u52a0\u6210\uff0c\u4f60\u558a\u518d\u5927\u8072\u4e5f\u4e00\u6a23\u3002',
            '\u7b49\u4f60\u80fd\u55ae\u5403\u982d\u76ee\uff0c\u518d\u4f86\u8a55\u8ad6\u5225\u4eba\u7684\u88dd\u5099\u3002'
        ]
    };
    const OFFLINE_NPC_REPEAT_OPENERS = ['\u540c\u4e00\u5957\u4e00\u76f4\u8b1b\uff0c', '\u53c8\u662f\u9019\u53e5\uff1f', '\u4f60\u53ea\u6703\u6293\u8457\u9019\u9ede\u5594\uff1f', '\u8b1b\u7b2c\u4e8c\u6b21\u4e5f\u4e0d\u6703\u6bd4\u8f03\u6709\u50b7\u5bb3\uff0c'];

    const RELIC_CATEGORIES = {
        weapon: { label: '\u6b66\u5668\u907a\u7269', short: '\u6b66\u5668' },
        armor: { label: '\u9632\u5177\u907a\u7269', short: '\u9632\u5177' },
        accessory: { label: '\u98fe\u54c1\u907a\u7269', short: '\u98fe\u54c1' },
        unknown: { label: '\u672a\u77e5\u907a\u7269', short: '\u672a\u77e5' }   
    };

    let _lastBroadcastCycles = Object.create(null);
    let _wanderBroadcastQueue = [];
    let _wanderBroadcastQueuedIds = new Set();
    let _wanderBroadcastTimer = null;
    let _wanderBroadcastLastAt = 0;
    let _lastMapSignature = '';
    let _classFrameCache = Object.create(null);
    let _wanderingShoutMenu = null;
    let _activeTauntChoices = null;
    const _wandererChatMemory = new Map();

    function _esc(s) {
        if (typeof _pandoraEsc === 'function') return _pandoraEsc(s);
        return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[c]);
    }

    function _defaultState() {
        return {
            v: STORE_VERSION,
            seed: 'pb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10),
            seq: 0,
            lastCheckBucket: -1,
            diamonds: 0,
            wanderers: [],
            boards: [
                { contract: null, cooldownUntil: 0 },
                { contract: null, cooldownUntil: 0 },
                { contract: null, cooldownUntil: 0 }
            ],
            nameHistory: [],
            updatedAt: Date.now()
        };
    }

    function _normalizeState(value) {
        let st = value && typeof value === 'object' ? value : _defaultState();
        st.v = STORE_VERSION;
        if (!st.seed) st.seed = _defaultState().seed;
        st.seq = Math.max(0, Math.floor(Number(st.seq) || 0));
        st.lastCheckBucket = Number.isFinite(Number(st.lastCheckBucket)) ? Math.floor(Number(st.lastCheckBucket)) : -1;
        st.diamonds = Math.max(0, Math.floor(Number(st.diamonds) || 0));
        
        
        let oldWanderer = st.wanderer && typeof st.wanderer === 'object' ? st.wanderer : null;
        let wanderers = Array.isArray(st.wanderers) ? st.wanderers.slice() : [];
        if (oldWanderer) wanderers.push(oldWanderer);
        let seenTownCurrency = new Set();
        let seenId = new Set();
        st.wanderers = wanderers.filter(w => {
            if (!w || typeof w !== 'object' || !w.id || !w.townId) return false;
            let currency = w.currency === 'gold' ? 'gold' : 'diamond';
            let townCurrencyKey = currency + '|' + w.townId;
            if (seenTownCurrency.has(townCurrencyKey) || seenId.has(w.id)) return false;
            seenTownCurrency.add(townCurrencyKey);
            seenId.add(w.id);
            let spawnedAt = Math.max(0, Math.floor(Number(w.spawnedAt) || 0));
            let expiresAt = Math.max(0, Math.floor(Number(w.expiresAt) || 0));
            if (spawnedAt) w.expiresAt = Math.min(expiresAt || (spawnedAt + WANDERER_LIFE_MS), spawnedAt + WANDERER_LIFE_MS);
            w.currency = currency;   
            if (currency === 'gold') w.price = Math.max(1, Math.floor(Number(w.price) || 1));
            else w.reward = Math.max(1, Math.floor(Number(w.reward) || 1));
            w.alignmentValue = _normalizeAlignmentValue(w.alignmentValue);
            w.dismissed = !!w.dismissed;
            w.dismissedAt = w.dismissed ? Math.max(0, Math.floor(Number(w.dismissedAt) || 0)) : 0;
            w.broadcastStopped = !!w.broadcastStopped || w.dismissed;
            w.quietAt = Math.max(0, Math.floor(Number(w.quietAt) || 0));
            w.playerBlocked = !!w.playerBlocked;
            w.playerBlockedAt = w.playerBlocked ? Math.max(0, Math.floor(Number(w.playerBlockedAt) || 0)) : 0;
            return true;
        });
        delete st.wanderer;
        if (!Array.isArray(st.boards)) st.boards = [];
        st.boards = [0, 1, 2].map(i => {
            let b = st.boards[i] && typeof st.boards[i] === 'object' ? st.boards[i] : {};
            return {
                contract: b.contract && typeof b.contract === 'object' ? b.contract : null,
                cooldownUntil: Math.max(0, Math.floor(Number(b.cooldownUntil) || 0))
            };
        });
        delete st.equipmentProofUntil;   
        st.nameHistory = Array.isArray(st.nameHistory) ? st.nameHistory.filter(x => typeof x === 'string').slice(-20) : [];
        st.updatedAt = Math.max(0, Math.floor(Number(st.updatedAt) || 0));
        return st;
    }

    function _readState() {
        try {
            let raw = _lzGet(STORE_KEY);
            if (!raw) return _defaultState();
            let unwrapped = _saveUnwrap(raw);
            if (!unwrapped.ok) return _defaultState();
            return _normalizeState(JSON.parse(unwrapped.payload));
        } catch (e) {
            return _defaultState();
        }
    }

    function _writeState(st) {
        try {
            st.updatedAt = Date.now();
            return _lzSet(STORE_KEY, _saveWrap(JSON.stringify(_normalizeState(st)))) !== false;
        } catch (e) {
            return false;
        }
    }

    function _withStateLock(mutator) {
        let now = Date.now();
        let token = Math.random().toString(36).slice(2) + now.toString(36);
        let stamp = token + '|' + now;
        try {
            let old = _lsGet(LOCK_KEY);
            if (old) {
                let p = old.lastIndexOf('|');
                let oldAt = p >= 0 ? Number(old.slice(p + 1)) : 0;
                if (oldAt && now - oldAt < 5000) return { ok: false, busy: true };
            }
            _lsSet(LOCK_KEY, stamp);
            if (_lsGet(LOCK_KEY) !== stamp) return { ok: false, busy: true };
            let st = _readState();
            let result = mutator(st) || {};
            if (result.commit === false) return Object.assign({ ok: false, state: st }, result);
            if (!_writeState(st)) {
                
                
                try { if (typeof result.rollback === 'function') result.rollback(); } catch (e) {}
                return { ok: false, error: '\u5171\u7528\u8cc7\u6599\u5132\u5b58\u5931\u6557\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002', state: st };
            }
            return Object.assign({ ok: true, state: st }, result);
        } catch (e) {
            return { ok: false, error: '\u5171\u7528\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
        } finally {
            try { if (_lsGet(LOCK_KEY) === stamp) _lsRemove(LOCK_KEY); } catch (e) {}
        }
    }

    function _rand(st, tag) {
        let n = st.seq++;
        return _seededFloat(st.seed + '|' + n + '|' + String(tag || ''));
    }

    function _pick(st, list, tag) {
        if (!list || !list.length) return null;
        return list[Math.floor(_rand(st, tag) * list.length) % list.length];
    }

    function _pickSilenceReply(forceSpicy) {
        let spicy = !!forceSpicy || Math.random() < 0.8;
        let list = spicy ? SILENCE_SPICY_REPLIES : SILENCE_APOLOGIES;
        return { text: list[Math.floor(Math.random() * list.length)], spicy: spicy };
    }

    function _pickSilenceComplaint(w) {
        let isGoldBuyer = _wandererCurrency(w) === 'gold';
        let d = isGoldBuyer && typeof DB !== 'undefined' && DB.items ? DB.items[w.itemId] : null;
        let basePrice = Math.max(0, Math.floor(Number(d && d.p) || 0));
        let offeredPrice = isGoldBuyer ? _goldBuyerPrice(w) : 0;
        let belowBase = isGoldBuyer && offeredPrice < basePrice;
        let useLowPriceComplaint = belowBase || (isGoldBuyer && offeredPrice > basePrice && Math.random() < 0.30);
        let list = useLowPriceComplaint ? LOW_PRICE_COMPLAINTS : SILENCE_COMPLAINTS;
        return list[Math.floor(Math.random() * list.length)];
    }

    function _normalizeAlignmentValue(v) {
        if (typeof pvpClampAlignment === 'function') return pvpClampAlignment(v);
        v = Math.round(Number(v) || 0);
        return Math.max(-32767, Math.min(32767, v));
    }

    function _isEvilAlignmentValue(v) {
        let a = _normalizeAlignmentValue(v);
        let evilLine = (typeof PVP_ALIGN_EVIL !== 'undefined') ? PVP_ALIGN_EVIL : -1000;
        return a <= evilLine;
    }

    function _tauntChaseRate(alignmentValue) {
        let alignment = _normalizeAlignmentValue(alignmentValue);
        let evilLine = (typeof PVP_ALIGN_EVIL !== 'undefined') ? PVP_ALIGN_EVIL : -1000;
        let justiceLine = (typeof PVP_ALIGN_JUSTICE !== 'undefined') ? PVP_ALIGN_JUSTICE : 1000;
        if (alignment <= evilLine) return 1;
        if (alignment >= justiceLine) return 0.2;
        return 0.5;
    }

    function _logWandererBlocked(w) {
        if (typeof logSys !== 'function') return;
        logSys('<span class="text-slate-400">\u4f60\u5df2\u88ab\u5c0d\u65b9\u5c01\u9396</span>');
    }

    function _startWandererChase(w) {
        if (!w || typeof player === 'undefined' || !player || !player.cls) return false;
        if (!Array.isArray(player.trollPlayers)) player.trollPlayers = [];
        let old = player.trollPlayers.find(t => t && t.n === w.name);
        let alignmentValue = (typeof pvpLockAlignment === 'function')
            ? pvpLockAlignment(w.name, w.alignmentValue, old && old.clanId)
            : _normalizeAlignmentValue(w.alignmentValue);
        let chase = {
            n: w.name,
            avatar: w.avatar || '\u7537\u6230\u58eb',
            alignmentValue: alignmentValue,
            until: Date.now() + 2 * 60 * 60 * 1000
        };
        if (old && Number.isFinite(Number(old.levelOffset))) chase.levelOffset = old.levelOffset;
        player.trollPlayers = player.trollPlayers.filter(t => t && t.n !== w.name);
        player.trollPlayers.push(chase);
        let quietResult = _stopWanderingBroadcast(w.id);
        if (quietResult && !quietResult.gone) _lastBroadcastCycles[w.id] = 'quiet';
        try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
        return true;
    }

    function pandoraUpdateWandererAlignment(name, alignmentValue) {
        name = String(name || '').slice(0, 24);
        if (!name) return false;
        let value = _normalizeAlignmentValue(alignmentValue);
        let result = _withStateLock(st => {
            let changed = false;
            (st.wanderers || []).forEach(w => {
                if (!w || String(w.name || '').slice(0, 24) !== name || w.alignmentValue === value) return;
                w.alignmentValue = value;
                changed = true;
            });
            return changed ? { alignmentValue:value } : { commit:false, unchanged:true };
        });
        return !!(result && result.ok);
    }

    function _blockPlayerForWanderer(wandererId) {
        return _withStateLock(st => {
            let w = _findWanderer(st, wandererId);
            if (!_wandererPresent(w)) return { commit: false, gone: true };
            if (w.playerBlocked) return { commit: false, already: true, name: w.name };
            w.playerBlocked = true;
            w.playerBlockedAt = Date.now();
            return { name: w.name };
        });
    }

    function _makeAlignmentValue(st) {
        return _normalizeAlignmentValue(Math.floor(-32767 + _rand(st, 'wander-alignment') * 65535));
    }

    
    
    
    
    
    
    let _wandererClanCache = Object.create(null);
    function _wandererClanName(w) {
        let n = w && w.name ? String(w.name) : '';
        if (!n) return '';
        if (Object.prototype.hasOwnProperty.call(_wandererClanCache, n)) return _wandererClanCache[n];
        let clan = '';
        if (typeof npcClanAssignOpponent === 'function' && typeof player !== 'undefined' && player && player.cls) {
            try {
                let res = npcClanAssignOpponent({
                    n: n,
                    avatar: w.avatar || '\u7537\u6230\u58eb',
                    alignmentValue: _normalizeAlignmentValue(w.alignmentValue),
                    levelOffset: 0,
                    pvpRandom: true
                }, { noLeader: true });
                if (res && res.n === n) clan = res.clanName || '';   
            } catch (e) {}
        } else {
            return '';   
        }
        _wandererClanCache[n] = clan;
        return clan;
    }
    function _wandererClanRowHtml(w) {
        let clan = _wandererClanName(w);
        return clan ? `<div class="wc-menu-clan">\uff3b${_esc(clan)}\uff3d</div>` : '';   
    }

    function _wandererNameHtml(w) {
        let a = _normalizeAlignmentValue(w && w.alignmentValue);
        let n = w && w.name ? w.name : '';
        return (typeof pvpNameHtml === 'function') ? pvpNameHtml(n, a, 'font-bold') : `<span class="font-bold">${_esc(n)}</span>`;
    }

    function _chatHash(text) {
        let h = 2166136261;
        text = String(text || '');
        for (let i = 0; i < text.length; i++) {
            h ^= text.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function _chatMemoryFor(w) {
        let id = String(w && w.id || '');
        let memory = _wandererChatMemory.get(id);
        if (!memory) {
            memory = { turns: 0, lastIntent: '', used: Object.create(null), touchedAt: Date.now() };
            _wandererChatMemory.set(id, memory);
        }
        memory.touchedAt = Date.now();
        if (_wandererChatMemory.size > 20) {
            let oldestId = '', oldestAt = Infinity;
            _wandererChatMemory.forEach((entry, entryId) => {
                if (entryId !== id && entry.touchedAt < oldestAt) {
                    oldestAt = entry.touchedAt;
                    oldestId = entryId;
                }
            });
            if (oldestId) _wandererChatMemory.delete(oldestId);
        }
        return memory;
    }

    function _chatPick(memory, key, list) {
        if (!Array.isArray(list) || !list.length) return '';
        let recent = memory.used[key] || [];
        let available = list.filter(text => !recent.includes(text));
        if (!available.length) available = list.slice();
        let picked = available[Math.floor(Math.random() * available.length)] || available[0];
        recent.push(picked);
        memory.used[key] = recent.slice(-Math.min(4, Math.max(1, list.length - 1)));
        return picked;
    }

    function _chatContext(w) {
        let d = (typeof DB !== 'undefined' && DB.items) ? DB.items[w.itemId] : null;
        let isGold = _wandererCurrency(w) === 'gold';
        return {
            item: _requirementText(w.itemId, w.en),
            price: isGold ? _goldBuyerPrice(w).toLocaleString() : '\u9f8d\u4e4b\u947d\u77f3',
            town: _townName(w.townId),
            player: (typeof player !== 'undefined' && player && player.name) ? player.name : '\u4f60',
            level: Math.max(1, Math.floor(Number(typeof player !== 'undefined' && player && player.lv) || 1)),
            basePrice: Math.max(0, Math.floor(Number(d && d.p) || 0)),
            isGold: isGold
        };
    }

    function _chatFill(template, ctx) {
        return String(template || '').replace(/\{(item|price|town|player|level)\}/g, (_, key) => String(ctx[key] == null ? '' : ctx[key]));
    }

    function _chatPersona(w) {
        if (_isEvilAlignmentValue(w && w.alignmentValue)) return 'fierce';
        let alignment = _normalizeAlignmentValue(w && w.alignmentValue);
        let pool = alignment >= 1000 ? ['cool', 'trader'] : ['proud', 'trader', 'cool'];
        return pool[_chatHash((w && w.id) + '|persona') % pool.length];
    }

    function _buildOfflineTauntChoices(w) {
        let memory = _chatMemoryFor(w);
        let ctx = _chatContext(w);
        let pools = [];
        if (ctx.isGold) {
            let low = ctx.basePrice > 0 && _goldBuyerPrice(w) < ctx.basePrice;
            pools.push({ intent: 'price', key: low ? 'lowPrice' : 'price' });
        } else {
            pools.push({ intent: 'item', key: 'item' });
        }
        pools.push({ intent: 'spam', key: 'spam' }, { intent: 'strength', key: 'strength' });
        return pools.map(entry => ({
            intent: entry.intent,
            text: _chatFill(_chatPick(memory, 'choice-' + entry.key, OFFLINE_TAUNT_CHOICES[entry.key]), ctx)
        }));
    }

    function _buildOfflineNpcReply(w, choice) {
        let memory = _chatMemoryFor(w);
        let ctx = _chatContext(w);
        let personaKey = _chatPersona(w);
        let persona = OFFLINE_NPC_CHAT[personaKey];
        let repeated = memory.lastIntent === choice.intent;
        let opener = repeated
            ? _chatPick(memory, 'repeat-open', OFFLINE_NPC_REPEAT_OPENERS)
            : _chatPick(memory, 'open-' + personaKey, persona.open);
        let core = _chatPick(memory, 'reply-' + choice.intent, OFFLINE_NPC_REPLY_CORES[choice.intent] || OFFLINE_NPC_REPLY_CORES.item);
        let ending = memory.turns > 0 ? _chatPick(memory, 'end-' + personaKey, persona.end) : '';
        memory.turns += 1;
        memory.lastIntent = choice.intent;
        return _chatFill(opener + core + ending, ctx);
    }

    function _isEquipmentDef(d) {
        if (!d) return false;
        return d.type === 'wpn' || d.type === 'arm' || d.type === 'acc' || d.slot === 'petwpn' || d.slot === 'petarm';
    }

    function _isEnhanceableDef(d) {
        return _isEquipmentDef(d) && !d.noEnhance && !d.isArrow && Number.isFinite(Number(d.safe));
    }

    function _safeValue(d) {
        return Math.max(0, Math.min(20, Math.floor(Number(d && d.safe) || 0)));
    }

    function _wandererCurrency(w) {
        return w && w.currency === 'gold' ? 'gold' : 'diamond';
    }

    function _goldBuyerPrice(w) {
        return Math.max(1, Math.floor(Number(w && w.price) || 1));
    }

    function _makeGoldBuyerPrice(st, d, mult, alignmentValue) {
        let basePrice = Math.max(1, Math.floor(Math.max(0, Number(d && d.p) || 0)));
        mult = Math.max(1, Number(mult) || 1);
        let lowball = basePrice > 1
            && _isEvilAlignmentValue(alignmentValue)
            && _rand(st, 'wander-gold-lowball') < 0.5;
        let rollMax = lowball
            ? Math.max(1, Math.floor((basePrice - 1) / mult))
            : Math.max(1, basePrice * 50);
        let rolledPrice = 1 + Math.floor(_rand(st, 'wander-gold-price') * rollMax);
        let price = Math.max(1, Math.floor(rolledPrice * mult));
        return lowball ? Math.min(basePrice - 1, price) : price;
    }

    function _buyerTitle(w) {
        return _wandererCurrency(w) === 'gold' ? '\u91d1\u5e63\u6536\u8cfc' : '\u9f8d\u947d\u6536\u8cfc';
    }

    function _requirementText(id, en) {
        let d = DB.items[id];
        if (!d) return id;
        return (en == null ? '' : ('+' + en + ' ')) + d.n;
    }

    function _townName(id) {
        return DB.towns && DB.towns[id] ? DB.towns[id].n : id;
    }

    function _eligibleTowns() {
        if (typeof DB === 'undefined' || !DB.towns) return [];
        return Object.keys(DB.towns).filter(id => {
            let t = DB.towns[id];
            if (!t || EXCLUDED_TOWNS.has(id) || /_castle$/.test(id)) return false;  
            let name = String(t.n || '');
            return !EXCLUDED_TOWN_NAMES.some(x => name.includes(x));
        });
    }

    function _wandererItemPool(currency) {
        if (typeof DB === 'undefined' || !DB.items) return [];
        let maxWeight = currency === 'gold' ? 80 : 10;
        return Object.keys(DB.items).filter(id => {
            let d = DB.items[id];
            let w = Math.floor(Number(d && d.gachaWeight) || 0);
            return !!(d && d.n && !d.relic && w >= 1 && w <= maxWeight);
        });
    }

    function _pickWeightedWandererItem(st, items, tag) {
        let pool = (items || []).map(id => ({
            id: id,
            weight: Math.max(0, Number(DB.items[id] && DB.items[id].gachaWeight) || 0)
        })).filter(entry => entry.weight > 0);
        if (!pool.length) return null;
        let roll = _rand(st, tag) * pool.reduce((sum, entry) => sum + entry.weight, 0);
        for (let entry of pool) {
            roll -= entry.weight;
            if (roll < 0) return entry.id;
        }
        return pool[pool.length - 1].id;
    }

    function _pickWandererItem(st, currency) {
        let items = _wandererItemPool(currency);
        if (!items.length) return null;
        let wantCard = _rand(st, 'wander-item-kind|' + currency) < WANDERER_CARD_CHANCE;
        let categoryPool = items.filter(id => (DB.items[id] && DB.items[id].eff === 'card') === wantCard);
        if (!categoryPool.length) categoryPool = items;
        return _pickWeightedWandererItem(st, categoryPool, 'wander-item|' + currency + '|' + (wantCard ? 'card' : 'normal'));
    }

    function _makeName(st) {
        let history = new Set(st.nameHistory || []);
        let made = '';
        for (let tries = 0; tries < 12; tries++) {
            made = (typeof pvpRandomNameWith === 'function')
                ? pvpRandomNameWith(() => _rand(st, 'name-pvp'))
                : (typeof pvpRandomName === 'function' ? pvpRandomName() : ('\u73a9\u5bb6' + Math.floor(_rand(st, 'name-fallback') * 100000)));
            if (!history.has(made)) break;
        }
        st.nameHistory.push(made);
        st.nameHistory = st.nameHistory.slice(-20);
        return made;
    }

    function _makeWanderer(st, now, townId, currency) {
        let towns = _eligibleTowns();
        currency = currency === 'gold' ? 'gold' : 'diamond';
        if (!towns.length) return null;
        if (!townId || !towns.includes(townId)) townId = _pick(st, towns, 'wander-town');
        let itemId = _pickWandererItem(st, currency);
        if (!itemId) return null;
        let d = DB.items[itemId];
        let en = null;
        if (_isEnhanceableDef(d)) {
            let max = _safeValue(d) + 3;
            en = Math.floor(_rand(st, 'wander-enhance') * (max + 1));
        }
        let weight = Math.max(1, Math.min(currency === 'gold' ? 80 : 10, Math.floor(Number(d.gachaWeight) || 10)));
        let over = en == null ? 0 : Math.max(0, en - _safeValue(d));
        let mult = over === 1 ? 1.2 : over === 2 ? 1.5 : over >= 3 ? 2 : 1;
        let buyer = {
            id: 'wander-' + currency + '-' + now.toString(36) + '-' + Math.floor(_rand(st, 'wander-id|' + currency) * 0xffffff).toString(36),
            townId: townId,
            name: _makeName(st),
            avatar: _pick(st, PLAYER_AVATARS, 'wander-avatar'),
            alignmentValue: _makeAlignmentValue(st),
            currency: currency,
            itemId: itemId,
            en: en,
            weight: weight,
            spawnedAt: now,
            expiresAt: now + WANDERER_LIFE_MS,
            broadcastStopped: false,
            quietAt: 0,
            dismissed: false,
            dismissedAt: 0
        };
        if (currency === 'gold') {
            buyer.price = _makeGoldBuyerPrice(st, d, mult, buyer.alignmentValue);
        } else {
            buyer.reward = Math.max(1, Math.ceil((11 - weight) * mult));
        }
         
        if (typeof window !== 'undefined' && typeof window.__afkWandererMake === 'function') {
            try {
                let _afkR = window.__afkWandererMake(buyer, { rand: tag => _rand(st, tag), safeValue: _safeValue, isEnhanceable: _isEnhanceableDef });
                if (_afkR === false) return null;
            } catch (e) { try { console.warn('[afk] __afkWandererMake \u5931\u6557\uff0c\u6539\u7528\u539f\u7248\u5167\u5bb9', e); } catch (e2) {} }
        }
        return buyer;
    }

    function _activeSignature(wanderers) {
        if (!Array.isArray(wanderers)) return '';
        return wanderers
            .filter(w => w && w.id && w.townId)
            .map(w => [w.id, _wandererCurrency(w), w.townId, w.expiresAt, w.dismissed ? 1 : 0].join('|'))
            .sort()
            .join('||');
    }

    function _findWanderer(st, wandererId) {
        if (!st || !Array.isArray(st.wanderers)) return null;
        return st.wanderers.find(w => w && w.id === wandererId) || null;
    }

    function _wandererPresent(w, now) {
        return !!(w && !w.dismissed && Number(w.expiresAt) > (now == null ? Date.now() : now));
    }

    function _findWanderersForTown(st, townId) {
        if (!st || !Array.isArray(st.wanderers)) return [];
        return st.wanderers
            .filter(w => w && w.townId === townId && !/_castle$/.test(String(townId)) && _wandererPresent(w))
            .sort((a, b) => _wandererCurrency(a).localeCompare(_wandererCurrency(b)) || String(a.id).localeCompare(String(b.id)));
    }

    function _findWandererForTown(st, townId) {
        return _findWanderersForTown(st, townId)[0] || null;
    }

    function _currentTownWanderer(st) {
        let townId = typeof mapState !== 'undefined' && mapState ? mapState.current : '';
        return _findWandererForTown(st, townId);
    }

    function _wanderBroadcastGapMs() {
        return 10000 + Math.floor(Math.random() * 10001);
    }

    function _queuedLiveWanderer(wandererId) {
        if (typeof player === 'undefined' || !player || typeof logWorld !== 'function') return null;
        if (typeof state !== 'undefined' && state && state.ff) return null;
        let live = _findWanderer(_readState(), wandererId);
        return _wandererPresent(live) && !live.broadcastStopped ? live : null;
    }

    function _runWanderBroadcastQueue() {
        _wanderBroadcastTimer = null;
        
        
        
        
        if (typeof state !== 'undefined' && state && state.ff) {
            if (_wanderBroadcastQueue.length) _wanderBroadcastTimer = setTimeout(_runWanderBroadcastQueue, _wanderBroadcastGapMs());
            return;
        }
        let live = null;
        while (_wanderBroadcastQueue.length && !live) {
            let wandererId = _wanderBroadcastQueue.shift();
            _wanderBroadcastQueuedIds.delete(wandererId);
            live = _queuedLiveWanderer(wandererId);
        }
        if (live) {
            logWorld(_broadcastLineHTML(live));
            _wanderBroadcastLastAt = Date.now();
        }
        if (!_wanderBroadcastQueue.length) return;
        _wanderBroadcastTimer = setTimeout(_runWanderBroadcastQueue, _wanderBroadcastGapMs());
    }

    function _queueWanderBroadcast(w) {
        let wandererId = String(w && w.id || '');
        if (!wandererId || _wanderBroadcastQueuedIds.has(wandererId)) return;
        _wanderBroadcastQueuedIds.add(wandererId);
        _wanderBroadcastQueue.push(wandererId);
        if (_wanderBroadcastTimer) return;

        let sinceLast = Date.now() - _wanderBroadcastLastAt;
        if (!_wanderBroadcastLastAt || sinceLast >= 10000) {
            _runWanderBroadcastQueue();
            return;
        }
        _wanderBroadcastTimer = setTimeout(_runWanderBroadcastQueue, _wanderBroadcastGapMs());
    }

    function _announceWanderer(w) {
        
        
        
        if (!_wandererPresent(w) || w.broadcastStopped) return;
        if (typeof player === 'undefined' || !player || typeof logSys !== 'function') return;
        if (typeof state !== 'undefined' && state && state.ff) return;
        let spawnedAt = Math.max(0, Number(w.spawnedAt) || Date.now());
        let offset = _wandererCurrency(w) === 'gold' ? GOLD_BROADCAST_OFFSET_MS : 0;
        let elapsed = Date.now() - spawnedAt - offset;
        if (elapsed < 0) return;
        let cycle = Math.floor(elapsed / BROADCAST_MS);
        if (_lastBroadcastCycles[w.id] === cycle) return;
        
        
        if (cycle > 0 && _pinnedWandererIds().has(w.id)) { _lastBroadcastCycles[w.id] = cycle; return; }
        _lastBroadcastCycles[w.id] = cycle;
        
        _queueWanderBroadcast(w);
    }

    
    
    function _activeBroadcasters(st) {
        let now = Date.now();
        let list = (st && Array.isArray(st.wanderers)) ? st.wanderers : [];
        return list
            .filter(w => w && w.id && !w.broadcastStopped && _wandererPresent(w, now))
            .sort((a, b) => ((Number(a.spawnedAt) || 0) - (Number(b.spawnedAt) || 0)) || String(a.id).localeCompare(String(b.id)));
    }

    function _pinnedWanderers(st) {
        return _activeBroadcasters(st || _readState()).slice(0, BROADCAST_PIN_MAX);
    }

    
    let _pinnedIdSet = new Set();
    function _pinnedWandererIds() { return _pinnedIdSet; }

    
    
    let _pinExpiryDue = 0;
    function _pinExpiryWatch() {
        if (!_pinExpiryDue || Date.now() < _pinExpiryDue) return;
        _pinExpiryDue = 0;
        renderWanderBroadcastPins();
    }

    function _broadcastLineHTML(w) {
        let offer = _wandererCurrency(w) === 'gold'
            ? `\u6536 ${_esc(_requirementText(w.itemId, w.en))} ${_goldBuyerPrice(w).toLocaleString()} \u91d1\u5e63`
            : `\u947d\u6536 ${_esc(_requirementText(w.itemId, w.en))}`;
        return `<button type="button" class="wander-broadcast-name" ` +
            `onclick="openWanderingShoutMenu('${_esc(w.id)}',event)">${_wandererNameHtml(w)}</button>` +
            `<span class="wander-broadcast-text">\uff1a${offer}\uff0c\u4eba\u5728 ` +
            `<span class="text-amber-200">${_esc(_townName(w.townId))}</span>\uff0c\u610f\u8005\u5bc6</span>`;
    }

    
    
    function renderWanderBroadcastPins(st) {
        let list = _pinnedWanderers(st);
        let el = (typeof document !== 'undefined') ? document.getElementById('sys-log-pins') : null;
        
        _pinnedIdSet = el ? new Set(list.map(w => w.id)) : new Set();
        _pinExpiryDue = el && list.length ? Math.min.apply(null, list.map(w => Number(w.expiresAt) || 0)) : 0;
        if (!el) return;
        let sig = list.map(w => [w.id, _wandererCurrency(w), w.itemId, w.en, w.price, w.townId].join('|')).join('||');
        if (el._pinSig === sig) return;
        el._pinSig = sig;
        el.innerHTML = list.map(w =>
            `<div class="wander-pin"><span class="wander-pin-tag">${_esc(_buyerTitle(w))}</span>` +
            `<span class="wander-pin-body">${_broadcastLineHTML(w)}</span></div>`
        ).join('');
    }

    function _refreshTownMapIfNeeded(signature) {
        if (signature === _lastMapSignature) return;
        _lastMapSignature = signature;
        try {
            if (typeof mapState !== 'undefined' && mapState && String(mapState.current || '').startsWith('town_') &&
                typeof renderTownNPCMap === 'function') {
                renderTownNPCMap(mapState.current);
            }
        } catch (e) {}
    }

    
    let _wasInGame = false;
    function _inGame() { return typeof state !== 'undefined' && !!(state && state.running); }
    function _enterGameWatch() {   
        let on = _inGame();
        if (on && !_wasInGame) wanderingBuyerSystemTick();
        _wasInGame = on;
    }

    function wanderingBuyerSystemTick() {
        if (typeof DB === 'undefined' || !DB.items || !DB.towns || !_inGame()) return;
        let now = Date.now();
        let bucket = Math.floor(now / CHECK_MS);
        let before = _readState();
        let beforeSig = _activeSignature(before.wanderers);
        let result = _withStateLock(st => {
            let changed = false;
            let active = st.wanderers.filter(w => w && Number(w.expiresAt) > now);
            if (active.length !== st.wanderers.length) {
                st.wanderers = active;
                changed = true;
            }
            if (st.lastCheckBucket !== bucket) {
                st.lastCheckBucket = bucket;
                changed = true;
                [
                    { currency: 'diamond', chance: WANDERER_CHANCE },
                    { currency: 'gold', chance: GOLD_WANDERER_CHANCE }
                ].forEach(kind => {
                    let occupiedTowns = new Set(st.wanderers
                        .filter(w => _wandererCurrency(w) === kind.currency)
                        .map(w => w.townId));
                    let availableTowns = _eligibleTowns().filter(id => !occupiedTowns.has(id));
                    if (availableTowns.length && _rand(st, 'wander-roll|' + kind.currency + '|' + bucket) < kind.chance) {
                        let townId = _pick(st, availableTowns, 'wander-town|' + kind.currency + '|' + bucket);
                        let made = _makeWanderer(st, now, townId, kind.currency);
                        if (made) st.wanderers.push(made);
                    }
                });
            }
            return changed ? {} : { commit: false, unchanged: true };
        });
        let latest = result.state || _readState();
        let sig = _activeSignature(latest.wanderers);
        if (sig !== beforeSig || sig !== _lastMapSignature) _refreshTownMapIfNeeded(sig);
        renderWanderBroadcastPins(latest);   
        latest.wanderers
            .filter(w => _wandererPresent(w, now))
            .forEach(_announceWanderer);
    }

    function getWanderingBuyersForTown(townId) {
        let st = _readState();
        let list = _findWanderersForTown(st, townId);
        return list.map((w, index) => Object.assign({
            _wanderer: true,
            _wandererIndex: index,
            _wandererCount: list.length,
            n: w.name,
            title: _buyerTitle(w)
        }, w));
    }

    function getWanderingBuyerForTown(townId) {
        return getWanderingBuyersForTown(townId)[0] || null;
    }

    function wanderingBuyerSpriteData(w) {
        
        let _dirs = ['', 'F', '2'];
        let _sid = String((w && w.id) || ''), _h = 0;
        for (let i = 0; i < _sid.length; i++) _h = (_h * 31 + _sid.charCodeAt(i)) >>> 0;
        let folder = String((w && w.avatar) || '\u7537\u9a0e\u58eb') + _dirs[_h % 3];
        let key = folder + '|idle';
        if (!_classFrameCache[key]) {
            let base = 'assets/classanim/' + folder;
            let manifest = (typeof ANIM_MANIFEST !== 'undefined' && ANIM_MANIFEST) ? ANIM_MANIFEST[base] : null;
            let count = Math.max(1, Math.floor(Number(manifest && manifest.unarmed_idle_) || 8));
            let frames = [], shadows = [];
            for (let i = 0; i < count; i++) {
                let body = new Image();
                body.src = base + '/unarmed_idle_' + i + '.png';
                frames.push(body);
                let shadow = new Image();
                shadow.src = base + '/unarmed_idle_s_' + i + '.png';
                shadows.push(shadow);
            }
            _classFrameCache[key] = { folder: folder, frames: frames, shadows: shadows };
        }
        return _classFrameCache[key];
    }

    function _findMatches(requirements, st) {
        let inv = (typeof player !== 'undefined' && player && Array.isArray(player.inv)) ? player.inv : [];
        let warehouse = [];
        try {
            if (typeof loadWarehouse === 'function') {
                let w = loadWarehouse();
                warehouse = w && Array.isArray(w.items) ? w.items : [];
            }
        } catch (e) {}
        let sources = [
            { name: 'inventory', items: inv },
            { name: 'warehouse', items: warehouse }
        ];
        let used = new Set();
        let matches = [];
        for (let req of requirements) {
            let found = null;
            for (let source of sources) {
                for (let i = 0; i < source.items.length; i++) {
                    let usedKey = source.name + ':' + i;
                    if (used.has(usedKey)) continue;
                    let it = source.items[i];
                    let count = Math.floor(Number(it && it.cnt));
                    if (!Number.isFinite(count) || count < 1) count = it ? 1 : 0;
                    if (!it || it.id !== req.id || count < 1) continue;
                    if (req.en != null) {
                         
                         
                        let _afkOk = (typeof window !== 'undefined' && typeof window.__afkBuyerEnMatch === 'function')
                            ? window.__afkBuyerEnMatch(it, req, source.name) : null;
                        if (_afkOk == null) { if (Math.floor(Number(it.en) || 0) !== Math.floor(Number(req.en) || 0)) continue; }
                        else if (!_afkOk) continue;
                    }
                    found = { source: source.name, index: i, item: it, usedKey: usedKey };
                    break;
                }
                if (found) break;
            }
            if (!found) return { ok: false, matches: matches, missing: req };
            used.add(found.usedKey);
            matches.push({ source: found.source, index: found.index, item: found.item, req: req });
        }
        return { ok: true, matches: matches };
    }

    
    function _snapshotItemState() {
        let wh = null, inv = null;
        try { wh = JSON.parse(JSON.stringify(loadWarehouse())); } catch (e) {}
        try { inv = JSON.parse(JSON.stringify(player.inv || [])); } catch (e) {}
        return function () {
            
            
            
            
            
            try { if (wh && typeof loadWarehouse === 'function') loadWarehouse(); } catch (e) {}
            try { if (wh) saveWarehouse(wh); } catch (e) {}
            try { if (inv) player.inv = inv; } catch (e) {}
            try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
        };
    }
    function _consumeMatchedItems(matches) {
        let warehouseMatches = matches.filter(m => m.source === 'warehouse');
        if (warehouseMatches.length) {
            if (typeof loadWarehouse !== 'function' || typeof saveWarehouse !== 'function') return false;
            let w;
            try { w = loadWarehouse(); } catch (e) { return false; }
            if (!w || !Array.isArray(w.items)) return false;
            for (let m of warehouseMatches) {
                let idx = m.item && m.item.uid != null
                    ? w.items.findIndex(it => it && it.uid === m.item.uid)
                    : w.items.findIndex(it => it && it.id === m.item.id &&
                        Math.floor(Number(it.en) || 0) === Math.floor(Number(m.item.en) || 0) &&
                        !!it.bless === !!m.item.bless && !!it.anc === !!m.item.anc &&
                        String(it.attr || '') === String(m.item.attr || '') &&
                        String(it.seteff || '') === String(m.item.seteff || ''));
                if (idx < 0) return false;
                let count = Math.floor(Number(w.items[idx].cnt));
                if (!Number.isFinite(count) || count < 1) count = 1;
                count -= 1;
                if (count <= 0) w.items.splice(idx, 1);
                else w.items[idx].cnt = count;
            }
            try { if (!saveWarehouse(w)) return false; } catch (e) { return false; }
        }

        let remove = [];
        for (let m of matches.filter(x => x.source !== 'warehouse')) {
            let live = m.item && m.item.uid != null
                ? player.inv.find(it => it && it.uid === m.item.uid)
                : player.inv.find(it => it === m.item);
            if (!live) return false;
            let count = Math.floor(Number(live.cnt));
            if (!Number.isFinite(count) || count < 1) count = 1;
            count -= 1;
            if (count <= 0) remove.push(live);
            else live.cnt = count;
        }
        if (remove.length) player.inv = player.inv.filter(it => !remove.includes(it));
        return true;
    }

    function _remainingText(ms) {
        ms = Math.max(0, Number(ms) || 0);
        let totalMin = Math.ceil(ms / 60000);
        let d = Math.floor(totalMin / 1440);
        let h = Math.floor((totalMin % 1440) / 60);
        let m = totalMin % 60;
        if (d) return `${d}\u5929 ${h}\u5c0f\u6642`;
        if (h) return `${h}\u5c0f\u6642 ${m}\u5206`;
        return `${Math.max(1, m)}\u5206`;
    }

    let _shoutMenuDocHandler = null;
    function _closeWanderingShoutMenu() {
        if (_wanderingShoutMenu && _wanderingShoutMenu.parentNode) {
            _wanderingShoutMenu.parentNode.removeChild(_wanderingShoutMenu);
        }
        _wanderingShoutMenu = null;
        _activeTauntChoices = null;
        if (_shoutMenuDocHandler) { try { document.removeEventListener('click', _shoutMenuDocHandler); } catch (e) {} _shoutMenuDocHandler = null; }
    }

    function _mountWanderingShoutMenu(menu, ev) {
        document.body.appendChild(menu);
        let x = ev && Number.isFinite(ev.clientX) ? ev.clientX : Math.round(window.innerWidth / 2);
        let y = ev && Number.isFinite(ev.clientY) ? ev.clientY : Math.round(window.innerHeight / 2);
        let rect = menu.getBoundingClientRect();
        menu.style.left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8)) + 'px';
        menu.style.top = Math.max(8, Math.min(y + 8, window.innerHeight - rect.height - 8)) + 'px';
        _wanderingShoutMenu = menu;

        
        setTimeout(() => {
            if (_wanderingShoutMenu !== menu) return;
            _shoutMenuDocHandler = function (e) {
                if (!_wanderingShoutMenu || !_wanderingShoutMenu.contains(e.target)) _closeWanderingShoutMenu();
            };
            document.addEventListener('click', _shoutMenuDocHandler);
        }, 0);
    }

    function openWanderingShoutMenu(wandererId, ev) {
        if (ev) {
            ev.preventDefault();
            ev.stopPropagation();
        }
        _closeWanderingShoutMenu();
        let st = _readState();
        let w = _findWanderer(st, wandererId);
        
        
        if (!_wandererPresent(w)) {
            
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</span>');
            _lastMapSignature = '__force__';   
            renderWanderBroadcastPins(st);
            return;
        }

        let menu = document.createElement('div');
        menu.id = 'wandering-shout-menu';
        menu.className = 'wandering-shout-menu';
        menu.innerHTML =
            _wandererClanRowHtml(w) +   
            `<button type="button" class="wandering-taunt-entry" onclick="openWanderingTauntMenu('${_esc(w.id)}',event)">\u5632\u8af7</button>` +
            (w.broadcastStopped ? '' : `<button type="button" onclick="silenceWanderingBuyer('${_esc(w.id)}')">\u5435\u6b7b\u4e86</button>`) +   
            `<button type="button" onclick="hurryToWanderingBuyer('${_esc(w.id)}')">\u99ac\u4e0a\u5230</button>`;
        _mountWanderingShoutMenu(menu, ev);
    }

    function openWanderingTauntMenu(wandererId, ev) {
        if (ev) {
            ev.preventDefault();
            ev.stopPropagation();
        }
        _closeWanderingShoutMenu();
        let st = _readState();
        let w = _findWanderer(st, wandererId);
        if (!_wandererPresent(w)) {
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</span>');
            renderWanderBroadcastPins(st);
            return;
        }
        if (w.playerBlocked) {
            _logWandererBlocked(w);
            return;
        }
        let choices = _buildOfflineTauntChoices(w);
        _activeTauntChoices = { wandererId: w.id, choices: choices, createdAt: Date.now() };
        let menu = document.createElement('div');
        menu.id = 'wandering-shout-menu';
        menu.className = 'wandering-shout-menu wandering-taunt-menu';
        menu.innerHTML =
            `<div class="wandering-taunt-heading">\u9078\u4e00\u53e5\u56de ${_wandererNameHtml(w)}</div>` +
            choices.map((choice, index) =>
                `<button type="button" onclick="tauntWanderingBuyer('${_esc(w.id)}',${index})">${_esc(choice.text)}</button>`
            ).join('');
        _mountWanderingShoutMenu(menu, ev);
    }

    function tauntWanderingBuyer(wandererId, choiceIndex) {
        let active = _activeTauntChoices;
        let choice = active && active.wandererId === wandererId && Date.now() - active.createdAt < 60000
            ? active.choices[Math.max(0, Math.floor(Number(choiceIndex) || 0))]
            : null;
        let st = _readState();
        let w = _findWanderer(st, wandererId);
        _closeWanderingShoutMenu();
        if (!_wandererPresent(w)) {
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</span>');
            renderWanderBroadcastPins(st);
            return;
        }
        if (w.playerBlocked) {
            _logWandererBlocked(w);
            return;
        }
        if (!choice) {
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u5632\u8af7\u9078\u9805\u5df2\u5931\u6548\uff0c\u8acb\u91cd\u65b0\u9ede\u9078\u9019\u540d\u73a9\u5bb6\u3002</span>');
            return;
        }
        let reply = _buildOfflineNpcReply(w, choice);
        if (typeof logSys === 'function') {
            logWorld(
                `<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> ` +
                `<span class="wander-chat-target">[${_wandererNameHtml(w)}]</span> ${_esc(choice.text)}</span>`
            );
            logWorld(
                `<span class="wander-chat-in"><span class="wander-chat-speaker">[${_wandererNameHtml(w)}]</span> ` +
                `${_esc(reply)}</span>`
            );
        }
        if (Math.random() < _tauntChaseRate(w.alignmentValue)) {
            if (_startWandererChase(w) && typeof logSys === 'function') {
                logWorld(`<span class="text-rose-400 font-bold">[${_wandererNameHtml(w)}] \u60e1\u72e0\u72e0\u5730\u8a18\u4f4f\u4e86\u4f60\u2026\u2026</span>`);
            }
            return;
        }
        if (Math.random() < 0.2) {
            let blockResult = _blockPlayerForWanderer(w.id);
            if (blockResult.ok || blockResult.already) {
                w.playerBlocked = true;
                _logWandererBlocked(w);
            } else if (!blockResult.gone && typeof logSys === 'function') {
                logSys(`<span class="text-slate-400">${_esc(blockResult.error || '\u5171\u7528\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u5c01\u9396\u72c0\u614b\u672a\u80fd\u5132\u5b58\u3002')}</span>`);
            }
        }
    }

    function _stopWanderingBroadcast(wandererId) {
        let result = _withStateLock(st => {
            let w = _findWanderer(st, wandererId);
            if (!_wandererPresent(w)) {
                
                return { commit: false, gone: true, error: '\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002' };
            }
            if (w.broadcastStopped) return { commit: false, already: true, name: w.name };
            w.broadcastStopped = true;
            w.quietAt = Date.now();
            return { name: w.name };
        });
        renderWanderBroadcastPins(result && result.state);   
        return result;
    }

    function silenceWanderingBuyer(wandererId) {
        let st = _readState();
        let w = _findWanderer(st, wandererId);
        if (!_wandererPresent(w)) {
            _closeWanderingShoutMenu();
            return;
        }
        if (w.playerBlocked) {
            _closeWanderingShoutMenu();
            _logWandererBlocked(w);
            return;
        }
        let forceSpicy = _isEvilAlignmentValue(w.alignmentValue);
        let complaint = _pickSilenceComplaint(w);
        let _reply = _pickSilenceReply(forceSpicy);
        let apology = _reply.text;
        let result = _stopWanderingBroadcast(w.id);
        _closeWanderingShoutMenu();
        
        
        if (!result.ok) {
            if (!result.already && typeof logSys === 'function') {
                logSys(`<span class="text-slate-400">${_esc(result.error || '\u5171\u7528\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002')}</span>`);
            }
            return;
        }

        _lastBroadcastCycles[w.id] = 'quiet';
        if (typeof logSys === 'function') {
            logWorld(
                `<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> ` +
                `<span class="wander-chat-target">[${_wandererNameHtml(w)}]</span> ${_esc(complaint)}</span>`
            );
            logWorld(
                `<span class="wander-chat-in"><span class="wander-chat-speaker">[${_wandererNameHtml(w)}]</span> ` +
                `${_esc(apology)}</span>`
            );
        }
        
        if (_reply.spicy && (forceSpicy || TEST_BUILD || Math.random() < 0.2) && _startWandererChase(w)) {   
            if (typeof logWorld === "function") logWorld(`<span class="text-rose-400 font-bold">[${_wandererNameHtml(w)}] \u60e1\u72e0\u72e0\u5730\u8a18\u4f4f\u4e86\u4f60\u2026\u2026</span>`);
        }
    }

    function hurryToWanderingBuyer(wandererId) {
        let st = _readState();
        let w = _findWanderer(st, wandererId);
        if (!_wandererPresent(w)) {
            _closeWanderingShoutMenu();
            return;
        }
        if (!DB.towns || !DB.towns[w.townId] ||
            typeof setMapSelectors !== 'function' || typeof changeMap !== 'function') {
            _closeWanderingShoutMenu();
            if (typeof logSys === 'function') {
                logSys('<span class="text-red-400">\u76ee\u524d\u7121\u6cd5\u524d\u5f80\u8a72\u73a9\u5bb6\u6240\u5728\u7684\u5b89\u5168\u5340\u3002</span>');
            }
            return;
        }

        let result = _stopWanderingBroadcast(w.id);
        _closeWanderingShoutMenu();
        
        
        
        
        
        if (result.gone) {
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</span>');
            return;
        }
        if (!result.ok && !result.already && typeof logSys === 'function') {
            logSys(`<span class="text-amber-300">${_esc(result.error || '\u5171\u7528\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u53eb\u8ce3\u6c92\u80fd\u505c\u4e0b\u3002')}</span>`);
        }
        _lastBroadcastCycles[w.id] = 'quiet';

        if (typeof logSys === 'function') {
            logWorld(
                `<span class="wander-chat-out"><span class="wander-chat-arrow">-&gt;</span> ` +
                `<span class="wander-chat-target">[${_wandererNameHtml(w)}]</span> \u99ac\u4e0a\u5230</span>`
            );
        }

        
        if (typeof state !== 'undefined' && state) {
            if (state.prideClimb) {
                if (state.prideRanked && typeof prideRecord === 'function') prideRecord(state.prideFloor || 2);
                state.prideClimb = false;
                state.prideRanked = false;
                state.prideFloor = 0;
            }
            if (state.riftRun && typeof riftEndRun === 'function') riftEndRun();
            if (state.oblivion) {
                state.oblivion = null;
                state._oblivionAdvance = false;
            }
        }

        setMapSelectors(w.townId);
        changeMap(true);
        if (typeof logSys === 'function') {
            logSys(`<span class="text-emerald-300">\u4f60\u50b3\u9001\u5230\u4e86 ${_esc(_townName(w.townId))}\u3002</span>`);
        }
        try { saveGame(); } catch (e) {}
    }

    function openWanderingBuyerDialog(wandererId) {
        let st = _readState();
        let w = wandererId ? _findWanderer(st, wandererId) : _currentTownWanderer(st);
        if (!_wandererPresent(w)) {
            if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</span>');
            
            
            _lastMapSignature = '__force__';
            _refreshTownMapIfNeeded(_activeSignature(st.wanderers));
            return;
        }
        if (typeof mapState !== 'undefined' && mapState && mapState.current !== w.townId) return;
        if (!w.broadcastStopped) {
            _stopWanderingBroadcast(w.id);
            _lastBroadcastCycles[w.id] = 'quiet';
        }
        if (typeof openTownFloatWindow === 'function') {
            openTownFloatWindow(w.name, _buyerTitle(w), div => renderWanderingBuyerDialog(div, w.id));
        }
    }

    function renderWanderingBuyerDialog(div, wandererId) {
        if (!div) return;
        let st = _readState();
        let w = wandererId ? _findWanderer(st, wandererId) : _currentTownWanderer(st);
        if (!_wandererPresent(w)) {
            div.innerHTML = '<div class="p-8 text-center text-slate-400">\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002</div>';
            return;
        }
        let d = DB.items[w.itemId];
        let req = { id: w.itemId, en: w.en };
        let match = _findMatches([req], st);
        let icon = d ? getIconUrl(d) : '';
        let isGoldBuyer = _wandererCurrency(w) === 'gold';
        let goldPrice = _goldBuyerPrice(w);
        let buyerVerb = isGoldBuyer ? '\u6536' : '\u947d\u6536';
        let buyerAmount = isGoldBuyer ? ` <b>${goldPrice.toLocaleString()} \u91d1\u5e63</b>` : '';
        let rewardText = isGoldBuyer ? `\u5831\u916c\uff1a${goldPrice.toLocaleString()} \u91d1\u5e63` : `\u5831\u916c\uff1a\u9f8d\u4e4b\u947d\u77f3 × ${Math.max(1, Math.floor(Number(w.reward) || 1))}`;
        let proofText = d && _isEquipmentDef(d)
            ? '\u6210\u4ea4\u5f8c\u6703\u6d88\u8017\u9053\u5177\u6b04\u6216\u5009\u5eab\u5167\u9019\u4ef6\u6307\u5b9a\u88dd\u5099\uff1b\u5df2\u7a7f\u6234\u7684\u88dd\u5099\u4e0d\u6703\u88ab\u6d88\u8017\u3002'
            : '\u6210\u4ea4\u5f8c\u6703\u6d88\u8017\u9053\u5177\u6b04\u6216\u5009\u5eab\u5167 1 \u500b\u6307\u5b9a\u7269\u54c1\u3002';
        div.innerHTML = `
            <div class="wandering-buyer-dialog">
                <div class="wandering-buyer-head">
                    <div class="wandering-buyer-avatar">${_esc(w.avatar || '')}</div>
                    <div>
                        <div class="wandering-buyer-line">${_wandererNameHtml(w)}\uff1a${buyerVerb} <b>${_esc(_requirementText(w.itemId, w.en))}</b>${buyerAmount}</div>
                        <div class="wandering-buyer-meta">\u4f4d\u65bc ${_esc(_townName(w.townId))}\u30fb\u5269\u9918 ${_remainingText(w.expiresAt - Date.now())}${_wandererClanName(w) ? '\u30fb\u8840\u76df ' + _esc(_wandererClanName(w)) : ''}</div>
                    </div>
                </div>
                <div class="wandering-buyer-offer">
                    <img src="${_esc(icon)}" alt="" onmouseenter="pandoraRelicTipShow(event,'${_esc(w.itemId)}')" onmousemove="pandoraTipMove(event)" onmouseleave="pandoraTipHide()">
                    <div class="wandering-buyer-offer-main">
                        <div class="${d ? getItemColor({ id: w.itemId }) : ''}">${_esc(_requirementText(w.itemId, w.en))}</div>
                        <div class="wandering-buyer-reward">${rewardText}</div>
                        <div class="wandering-buyer-note">${_esc(proofText)}</div>
                    </div>
                    <div class="${match.ok ? 'text-green-400' : 'text-red-400'} wandering-buyer-state">${match.ok ? '\u53ef\u4ea4\u4ed8' : '\u9053\u5177\u6b04\uff0f\u5009\u5eab\u7f3a\u5c11'}</div>
                </div>
                <div class="wandering-buyer-actions">
                    <button class="btn wandering-buyer-dismiss" onclick="dismissWanderingBuyer('${_esc(w.id)}')">\u9a45\u96e2</button>
                    <button class="btn wandering-buyer-submit ${match.ok ? '' : 'opacity-60'}" onclick="performWanderingBuyerTrade('${_esc(w.id)}')">\u4ea4\u4ed8\u7269\u54c1</button>
                </div>
                <div id="wandering-buyer-msg"></div>
            </div>`;
    }

    function _wanderingMessage(text, error) {
        let el = document.getElementById('wandering-buyer-msg');
        if (el) el.innerHTML = `<span class="${error ? 'text-red-400' : 'text-green-400'}">${_esc(text)}</span>`;
    }

    function dismissWanderingBuyer(wandererId) {
        let before = _readState();
        let w = _findWanderer(before, wandererId);
        if (!_wandererPresent(w)) {
            _wanderingMessage('\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002', true);
            return;
        }
        let result = _withStateLock(st => {
            let liveWanderer = _findWanderer(st, wandererId);
            if (!_wandererPresent(liveWanderer)) {
                return { commit: false, gone: true, error: '\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002' };
            }
            liveWanderer.dismissed = true;
            liveWanderer.dismissedAt = Date.now();
            liveWanderer.broadcastStopped = true;
            liveWanderer.quietAt = liveWanderer.dismissedAt;
            return { name: liveWanderer.name, expiresAt: liveWanderer.expiresAt };
        });
        if (!result.ok) {
            _wanderingMessage(result.error || '\u5171\u7528\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002', true);
            return;
        }
        _lastBroadcastCycles[w.id] = 'dismissed';
        _lastMapSignature = '__force__';
        let after = result.state || _readState();
        _refreshTownMapIfNeeded(_activeSignature(after.wanderers));
        renderWanderBroadcastPins(after);
        if (typeof logSys === 'function') {
            logSys(`<span class="text-slate-300">\u4f60\u5c07 ${_wandererNameHtml(w)} \u9a45\u96e2\u4e86\u9019\u5ea7\u57ce\u93ae\u3002</span>`);
        }
        try { closeNpcInteraction(); } catch (e) {}
    }

    function performWanderingBuyerTrade(wandererId) {
        let before = _readState();
        let w = wandererId ? _findWanderer(before, wandererId) : _currentTownWanderer(before);
        if (!_wandererPresent(w)) {
            _wanderingMessage('\u9019\u540d\u73a9\u5bb6\u5df2\u7d93\u96e2\u958b\u3002', true);
            return;
        }
        let match = _findMatches([{ id: w.itemId, en: w.en }], before);
        if (!match.ok) {
            _wanderingMessage('\u9053\u5177\u6b04\u8207\u5009\u5eab\u5167\u90fd\u6c92\u6709\u7b26\u5408\u5f37\u5316\u503c\u7684\u6307\u5b9a\u7269\u54c1\u3002', true);
            return;
        }
        let result = _withStateLock(st => {
            let liveWanderer = _findWanderer(st, w.id);
            if (!_wandererPresent(liveWanderer)) {
                return { commit: false, error: '\u9019\u7b46\u6536\u8cfc\u5df2\u7d93\u7d50\u675f\u3002' };
            }
            let liveMatch = _findMatches([{ id: liveWanderer.itemId, en: liveWanderer.en }], st);
            if (!liveMatch.ok) {
                return { commit: false, error: '\u9053\u5177\u6b04\u8207\u5009\u5eab\u5167\u90fd\u6c92\u6709\u7b26\u5408\u5f37\u5316\u503c\u7684\u6307\u5b9a\u7269\u54c1\u3002' };
            }
            let isGoldBuyer = _wandererCurrency(liveWanderer) === 'gold';
            if (isGoldBuyer && (typeof player === 'undefined' || !player)) {
                return { commit: false, error: '\u76ee\u524d\u7121\u6cd5\u767c\u653e\u91d1\u5e63\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
            }
            let _rb = _snapshotItemState();   
            if (!_consumeMatchedItems(liveMatch.matches)) {
                return { commit: false, error: '\u4ea4\u4ed8\u7269\u54c1\u6642\u5009\u5eab\u8cc7\u6599\u767c\u751f\u8b8a\u52d5\uff0c\u8acb\u91cd\u65b0\u958b\u555f\u8996\u7a97\u78ba\u8a8d\u3002' };
            }
            let amount = isGoldBuyer
                ? _goldBuyerPrice(liveWanderer)
                : Math.max(1, Math.floor(Number(liveWanderer.reward) || 1));
            let goldBefore = Math.max(0, Math.floor(Number(player.gold) || 0));
            if (isGoldBuyer) player.gold = goldBefore + amount;
            else st.diamonds += amount;
            st.wanderers = st.wanderers.filter(entry => entry && entry.id !== liveWanderer.id);
            return {
                isGoldBuyer: isGoldBuyer,
                amount: amount,
                rollback: function () {
                    _rb();
                    if (isGoldBuyer && typeof player !== 'undefined' && player) player.gold = goldBefore;
                }
            };
        });
        if (!result.ok) {
            _wanderingMessage(result.error || '\u4ea4\u6613\u8cc7\u6599\u6b63\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002', true);
            return;
        }
        try { saveGame(); } catch (e) {}
        try { updateUI(); renderTabs(); } catch (e) {}
        if (typeof logSys === 'function') {
            let rewardText = result.isGoldBuyer
                ? `${result.amount.toLocaleString()} \u91d1\u5e63`
                : `\u9f8d\u4e4b\u947d\u77f3 × ${result.amount}`;
            logSys(`<span class="text-amber-300">\u5b8c\u6210 ${_wandererNameHtml(w)} \u7684\u6536\u8cfc\uff0c\u7372\u5f97 <b>${rewardText}</b>\u3002</span>`);
        }
        _lastMapSignature = '__force__';
        let _after = result.state || _readState();
        _refreshTownMapIfNeeded(_activeSignature(_after.wanderers));
        renderWanderBroadcastPins(_after);   
        try { closeNpcInteraction(); } catch (e) {}
    }

    function _craftableIds() {
        let out = new Set();
        if (typeof CRAFT_RECIPES === 'undefined' || !CRAFT_RECIPES) return out;
        Object.keys(CRAFT_RECIPES).forEach(k => {
            (CRAFT_RECIPES[k] || []).forEach(r => {
                if (r && r.result && DB.items[r.result]) out.add(r.result);
            });
        });
        return out;
    }

    function _relicCategoryOf(d) {
        if (!d || !d.relic) return null;
        if (d.type === 'wpn' || d.slot === 'petwpn') return 'weapon';
        if (d.type === 'arm' || d.slot === 'petarm') return 'armor';
        if (d.type === 'acc') return 'accessory';
        return null;
    }

    function _ownedRelicIds() {
        let ids = new Set();
        if (typeof player === 'undefined' || !player) return ids;
        (player.inv || []).forEach(it => { if (it && DB.items[it.id] && DB.items[it.id].relic) ids.add(it.id); });
        if (player.eq && typeof player.eq === 'object') {
            Object.keys(player.eq).forEach(k => {
                let it = player.eq[k];
                if (it && DB.items[it.id] && DB.items[it.id].relic) ids.add(it.id);
            });
        }
        return ids;
    }

    
    function _relicDexKnown(id) {
        let d = DB.items[id] || {};
        if (d.type === 'etc') return typeof miscDexHas === 'function' && miscDexHas(id);
        return typeof relicDexHas === 'function' && relicDexHas(id);
    }

    function _makeRelicContract(st, category) {
        let active = new Set();
        st.boards.forEach(b => { if (b.contract && b.contract.relicId) active.add(b.contract.relicId); });
        let owned = _ownedRelicIds();
        let relicPool = Object.keys(DB.items).filter(id => {
            let d = DB.items[id];
            if (!d || !d.relic || d.wbRelic || active.has(id)) return false;
            
            if (category === 'unknown') {
                if (!_relicCategoryOf(d) && d.type !== 'etc') return false;   
                return TEST_BUILD || !_relicDexKnown(id);
            }
            return _relicCategoryOf(d) === category && (TEST_BUILD || !owned.has(id));
        });
        if (!relicPool.length) return { error: category === 'unknown' ? '\u6240\u6709\u907a\u7269\u90fd\u5df2\u6536\u9304\u5716\u9451\uff0c\u76ee\u524d\u6c92\u6709\u53ef\u641c\u5c0b\u7684\u672a\u77e5\u907a\u7269\u3002' : '\u6b64\u985e\u5225\u76ee\u524d\u6c92\u6709\u53ef\u641c\u5c0b\u7684\u65b0\u907a\u7269\u3002' };
        let relicId = _pick(st, relicPool, 'relic-target|' + category);
        let craftable = _craftableIds();
        let base = Object.keys(DB.items).filter(id => {
            let d = DB.items[id];
            let w = Math.floor(Number(d && d.gachaWeight) || 0);
            return !!(d && d.n && !d.relic && d.eff !== 'card' && id !== relicId && ((w >= 1 && w <= 50) || craftable.has(id)));
        });
        let p1 = base.filter(id => Math.floor(Number(DB.items[id].gachaWeight) || 0) === 1);
        let p2 = base.filter(id => {
            let w = Math.floor(Number(DB.items[id].gachaWeight) || 0);
            return w >= 1 && w <= 20;
        });
        let p3 = base.filter(id => {
            let w = Math.floor(Number(DB.items[id].gachaWeight) || 0);
            return (w >= 1 && w <= 50) || craftable.has(id);
        });
        if (!p1.length || !p2.length || !p3.length) return { error: '\u907a\u7269\u59d4\u8a17\u6750\u6599\u6c60\u4e0d\u8db3\uff0c\u8acb\u5148\u6aa2\u67e5\u6f58\u6735\u62c9\u6b0a\u91cd\u8207\u88fd\u4f5c\u8cc7\u6599\u3002' };
        let chosen = [];
        function choose(pool, tag) {
            let avail = pool.filter(id => !chosen.includes(id));
            let id = _pick(st, avail, tag);
            if (id) chosen.push(id);
            return id;
        }
        let a = choose(p1, 'relic-req-weight1');
        let b = choose(p2, 'relic-req-weight1-20');
        let c = choose(p3, 'relic-req-weight1-50-craft');
        if (!a || !b || !c) return { error: '\u7121\u6cd5\u5efa\u7acb\u4e09\u7a2e\u4e0d\u91cd\u8907\u7684\u59d4\u8a17\u7269\u54c1\u3002' };
        return {
            contract: {
                id: 'relic-' + Date.now().toString(36) + '-' + Math.floor(_rand(st, 'relic-contract-id') * 0xffffff).toString(36),
                category: category,
                relicId: relicId,
                requirements: chosen.map(id => ({
                    id: id,
                    en: null,
                    weight: Math.floor(Number(DB.items[id].gachaWeight) || 0),
                    craftable: craftable.has(id)
                })),
                createdAt: Date.now()
            }
        };
    }

    function pandoraRelicSuggestionHTML(query) {
        query = String(query || '').trim();
        if (!query.includes('\u907a\u7269')) return '';
        return Object.keys(RELIC_CATEGORIES).map(key => {
            let c = RELIC_CATEGORIES[key];
            return `<button type="button" class="pandora-buy-suggestion pandora-relic-suggestion" onclick="pandoraChooseRelicSearch('${key}')">${c.label}<span>\u6d88\u8017 ${RELIC_SEARCH_COST} \u9f8d\u4e4b\u947d\u77f3</span></button>`;
        }).join('');
    }

    function pandoraRelicOnSearchInput(value) {
        let nameEl = document.getElementById('pandora-buy-name');
        let priceEl = document.getElementById('pandora-buy-price');
        if (!nameEl || !nameEl.dataset.relicCat) return;
        let cat = nameEl.dataset.relicCat;
        if (!RELIC_CATEGORIES[cat] || String(value || '').trim() !== RELIC_CATEGORIES[cat].label) {
            delete nameEl.dataset.relicCat;
            if (priceEl) {
                priceEl.disabled = false;
                priceEl.value = '';
                priceEl.placeholder = '\u6536\u8cfc\u50f9\u9322';
            }
        }
    }

    function pandoraClearRelicSearchChoice() {
        let nameEl = document.getElementById('pandora-buy-name');
        let priceEl = document.getElementById('pandora-buy-price');
        if (nameEl) delete nameEl.dataset.relicCat;
        if (priceEl) priceEl.disabled = false;
    }

    function pandoraChooseRelicSearch(category) {
        let cfg = RELIC_CATEGORIES[category];
        if (!cfg) return;
        let nameEl = document.getElementById('pandora-buy-name');
        let priceEl = document.getElementById('pandora-buy-price');
        let box = document.getElementById('pandora-buy-suggestions');
        if (nameEl) {
            nameEl.value = cfg.label;
            nameEl.dataset.relicCat = category;
        }
        if (priceEl) {
            priceEl.value = String(RELIC_SEARCH_COST) + ' \u9f8d\u4e4b\u947d\u77f3';
            priceEl.disabled = true;
        }
        if (box) {
            box.innerHTML = '';
            box.classList.add('hidden');
        }
    }

    function _setPandoraNotice(type, text) {
        let m = typeof player !== 'undefined' && player ? player.pandoraMarket2 : null;
        if (typeof _pandoraSetNotice === 'function') _pandoraSetNotice(m, type, text);
    }

    function _rerenderPandora() {
        try {
            if (typeof _pandoraDiv !== 'undefined' && _pandoraDiv && typeof pandoraRenderMarket === 'function') {  
                if (document.body.contains(_pandoraDiv) && _pandoraDiv.querySelector('#pandora-msg')) pandoraRenderMarket(_pandoraDiv);
                else _pandoraDiv = null;
            }
        } catch (e) {}
    }

    function pandoraTryRelicSearchFromInputs() {
        let nameEl = document.getElementById('pandora-buy-name');
        let name = nameEl ? nameEl.value.trim() : '';
        let category = nameEl && nameEl.dataset ? nameEl.dataset.relicCat : '';
        if (!category) {
            Object.keys(RELIC_CATEGORIES).some(k => {
                if (RELIC_CATEGORIES[k].label === name) { category = k; return true; }
                return false;
            });
        }
        if (!category && name === '\u907a\u7269') {
            _setPandoraNotice('error', '\u8acb\u5148\u5f9e\u5019\u88dc\u9078\u64c7\u6b66\u5668\u907a\u7269\u3001\u9632\u5177\u907a\u7269\u3001\u98fe\u54c1\u907a\u7269\u6216\u672a\u77e5\u907a\u7269\u3002');
            _rerenderPandora();
            return true;
        }
        if (!category) return false;
        pandoraStartRelicSearch(category);
        return true;
    }

    function pandoraStartRelicSearch(category) {
        if (!RELIC_CATEGORIES[category]) return;
        let now = Date.now();
        let result = _withStateLock(st => {
            let slot = st.boards.findIndex(b => !b.contract && Number(b.cooldownUntil || 0) <= now);
            if (slot < 0) return { commit: false, error: '\u4e09\u500b\u907a\u7269\u6b04\u4f4d\u90fd\u5728\u4f7f\u7528\u4e2d\u6216\u51b7\u537b\u4e2d\u3002' };
            if (st.diamonds < RELIC_SEARCH_COST) return { commit: false, error: `\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\uff0c\u9700\u8981 ${RELIC_SEARCH_COST} \u9846\u3002` };
            let made = _makeRelicContract(st, category);
            if (made.error) return { commit: false, error: made.error };
            st.diamonds -= RELIC_SEARCH_COST;
            st.boards[slot].contract = made.contract;
            st.boards[slot].cooldownUntil = 0;
            return { slot: slot, contract: made.contract };
        });
        if (!result.ok) {
            _setPandoraNotice('error', result.error || '\u907a\u7269\u641c\u5c0b\u8cc7\u6599\u6b63\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002');
        } else {
            let d = DB.items[result.contract.relicId];
            _setPandoraNotice('success', `\u5df2\u5728\u7b2c ${result.slot + 1} \u6b04\u627e\u5230${d ? d.n : '\u907a\u7269'}\u7684\u5e03\u544a\uff0c\u6d88\u8017 ${RELIC_SEARCH_COST} \u9846\u9f8d\u4e4b\u947d\u77f3\u3002`);
            try { saveGame(); } catch (e) {}
        }
        _rerenderPandora();
    }

    function pandoraRelicBalanceHTML() {
        let st = _readState();
        return `\uff5c\u9f8d\u4e4b\u947d\u77f3 <span class="pandora-diamond-count">${st.diamonds.toLocaleString()}</span>`;
    }

    function pandoraRelicBoardHTML() {
        let st = _readState();
        let now = Date.now();
        let cards = st.boards.map((b, i) => {
            if (b.contract) {
                let c = b.contract;
                let d = DB.items[c.relicId];
                let match = _findMatches(c.requirements || [], st);
                let reqHtml = (c.requirements || []).map(req => {
                    let one = _findMatches([req], st).ok;
                    let rd = DB.items[req.id];
                    return `<div class="pandora-relic-req ${one ? 'has' : 'missing'}"
                        onmouseenter="pandoraRelicTipShow(event,'${_esc(req.id)}')" onmousemove="pandoraTipMove(event)" onmouseleave="pandoraTipHide()">
                        <img src="${rd ? _esc(getIconUrl(rd)) : ''}" alt="">
                        <span>${_esc(_requirementText(req.id, req.en))}</span>
                    </div>`;
                }).join('');
                let category = RELIC_CATEGORIES[c.category] || { short: '\u907a\u7269' };
                return `<div class="pandora-relic-slot active">
                    <div class="pandora-relic-slot-no">\u5e03\u544a ${i + 1}\u30fb${category.short}</div>
                    <div class="pandora-relic-target" onmouseenter="pandoraRelicTipShow(event,'${_esc(c.relicId)}')" onmousemove="pandoraTipMove(event)" onmouseleave="pandoraTipHide()">
                        <div class="pandora-collection-icon pandora-relic-icon-wrap">
                            <img src="${d ? _esc(getIconUrl(d)) : ''}" alt="">
                            ${typeof pandoraUncollectedBadgeHTML === 'function' ? pandoraUncollectedBadgeHTML(c.relicId) : ''}
                        </div>
                        <b class="${d ? getItemColor({ id: c.relicId }) : ''}">${_esc(d ? d.n : c.relicId)}</b>
                    </div>
                    <div class="pandora-relic-reqs">${reqHtml}</div>
                    <div class="pandora-relic-actions">
                        <button class="btn pandora-relic-exchange ${match.ok ? '' : 'opacity-60'}" onclick="pandoraExchangeRelic(${i})">\u514c\u63db</button>
                        <button class="pandora-relic-cancel" onclick="pandoraCancelRelicBoard(${i})">\u53d6\u6d88\u5e03\u544a</button>
                    </div>
                </div>`;
            }
            if (Number(b.cooldownUntil || 0) > now) {
                return `<div class="pandora-relic-slot cooling">
                    <div class="pandora-relic-slot-no">\u5e03\u544a ${i + 1}</div>
                    <div class="pandora-relic-empty-icon">\u231b</div>
                    <div>\u6b04\u4f4d\u51b7\u537b\u4e2d</div>
                    <small class="pandora-relic-cd" data-until="${Math.floor(b.cooldownUntil)}">${_remainingText(b.cooldownUntil - now)}</small>
                </div>`;
            }
            return `<div class="pandora-relic-slot empty">
                <div class="pandora-relic-slot-no">\u5e03\u544a ${i + 1}</div>
                <div class="pandora-relic-empty-icon">\u25c7</div>
                <div>\u5c1a\u672a\u641c\u5c0b\u907a\u7269</div>
                <small>\u5728\u4e0a\u65b9\u8f38\u5165\u300c\u907a\u7269\u300d\u9078\u64c7\u985e\u5225</small>
            </div>`;
        }).join('');
        return `<section class="pandora-relic-board">
            <div class="pandora-relic-board-head">
                <b>\u907a\u7269\u5e03\u544a\u6b04</b>
                <span>\u641c\u5c0b\u8cbb\u7528 ${RELIC_SEARCH_COST} \u9f8d\u4e4b\u947d\u77f3\u30fb\u5b8c\u6210\u6216\u53d6\u6d88\u5f8c\uff0c\u8a72\u6b04\u51b7\u537b 24 \u5c0f\u6642</span>
            </div>
            <div class="pandora-relic-grid">${cards}</div>
        </section>`;
    }

    function pandoraRelicBindBoardCountdowns() {
        document.querySelectorAll('.pandora-relic-cd[data-until]').forEach(el => {
            let until = Number(el.dataset.until) || 0;
            el.textContent = until > Date.now() ? _remainingText(until - Date.now()) : '\u51b7\u537b\u5b8c\u6210\uff0c\u91cd\u65b0\u958b\u555f\u9ed1\u5e02\u5373\u53ef\u4f7f\u7528';
        });
    }

    function pandoraRelicTipShow(ev, id) {
        let d = DB.items[id];
        if (!d || typeof _pandoraTipEl !== 'function') return;
        let inst = { id: id, en: 0, bless: false, anc: false, attr: false };
        let desc = '';
        try { desc = buildItemDescHTML(inst); } catch (e) {}
        let el = _pandoraTipEl();
        el.innerHTML = `<div class="font-bold ${getItemColor(inst)}">${_esc(d.n || id)}</div><div class="text-slate-300">${desc}</div>`;
        el.style.display = 'block';
        if (typeof pandoraTipMove === 'function') pandoraTipMove(ev);
    }

    function pandoraExchangeRelic(slotIndex) {
        let before = _readState();
        let board = before.boards[slotIndex];
        let contract = board && board.contract;
        if (!contract) {
            _setPandoraNotice('error', '\u6b64\u907a\u7269\u5e03\u544a\u5df2\u4e0d\u5b58\u5728\u3002');
            _rerenderPandora();
            return;
        }
        let match = _findMatches(contract.requirements || [], before);
        if (!match.ok) {
            let missing = match.missing;
            _setPandoraNotice('error', `\u9053\u5177\u6b04\u8207\u5009\u5eab\u7f3a\u5c11\uff1a${_requirementText(missing.id, missing.en)}\u3002`);
            _rerenderPandora();
            return;
        }
        let result = _withStateLock(st => {
            let live = st.boards[slotIndex] && st.boards[slotIndex].contract;
            if (!live || live.id !== contract.id) return { commit: false, error: '\u6b64\u907a\u7269\u5e03\u544a\u5df2\u88ab\u5b8c\u6210\u6216\u53d6\u6d88\u3002' };
            let liveMatch = _findMatches(live.requirements || [], st);
            if (!liveMatch.ok) {
                return { commit: false, error: `\u9053\u5177\u6b04\u8207\u5009\u5eab\u7f3a\u5c11\uff1a${_requirementText(liveMatch.missing.id, liveMatch.missing.en)}\u3002` };
            }
            let _rb = _snapshotItemState();   
            if (!_consumeMatchedItems(liveMatch.matches)) {
                return { commit: false, error: '\u4ea4\u4ed8\u7269\u54c1\u6642\u5009\u5eab\u8cc7\u6599\u767c\u751f\u8b8a\u52d5\uff0c\u8acb\u91cd\u65b0\u958b\u555f\u9ed1\u5e02\u78ba\u8a8d\u3002' };
            }
            st.boards[slotIndex].contract = null;
            st.boards[slotIndex].cooldownUntil = Date.now() + BOARD_COOLDOWN_MS;
            return { relicId: live.relicId, rollback: _rb };
        });
        if (!result.ok) {
            _setPandoraNotice('error', result.error || '\u514c\u63db\u8cc7\u6599\u6b63\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002');
            _rerenderPandora();
            return;
        }
        try {
            let oldTrad = (typeof _tradLootCtx !== 'undefined') ? _tradLootCtx : false;
            if (typeof _tradLootCtx !== 'undefined') _tradLootCtx = true;
            try { gainItem(result.relicId, 1, true, true, false); } finally {
                if (typeof _tradLootCtx !== 'undefined') _tradLootCtx = oldTrad;
            }
        } catch (e) {
            gainItem(result.relicId, 1, true, true, false);
        }
        let d = DB.items[result.relicId];
        _setPandoraNotice('success', `\u5b8c\u6210\u907a\u7269\u5e03\u544a\uff0c\u7372\u5f97${d ? d.n : '\u907a\u7269'}\u3002\u7b2c ${slotIndex + 1} \u6b04\u9032\u5165 24 \u5c0f\u6642\u51b7\u537b\u3002`);
        if (typeof logSys === 'function') logSys(`<span class="text-purple-300 font-bold">\u5b8c\u6210\u6f58\u6735\u62c9\u907a\u7269\u5e03\u544a\uff0c\u7372\u5f97 ${_esc(d ? d.n : result.relicId)}\u3002</span>`);
        try { updateUI(); renderTabs(); saveGame(); } catch (e) {}
        _rerenderPandora();
    }

    function pandoraCancelRelicBoard(slotIndex) {
        let result = _withStateLock(st => {
            let b = st.boards[slotIndex];
            if (!b || !b.contract) return { commit: false, error: '\u6b64\u6b04\u76ee\u524d\u6c92\u6709\u907a\u7269\u5e03\u544a\u3002' };
            let relicId = b.contract.relicId;
            b.contract = null;
            b.cooldownUntil = Date.now() + BOARD_COOLDOWN_MS;
            return { relicId: relicId };
        });
        if (!result.ok) _setPandoraNotice('error', result.error || '\u53d6\u6d88\u8cc7\u6599\u6b63\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002');
        else _setPandoraNotice('info', `\u5df2\u53d6\u6d88\u7b2c ${slotIndex + 1} \u6b04\u7684\u907a\u7269\u5e03\u544a\uff0c\u8a72\u6b04\u9032\u5165 24 \u5c0f\u6642\u51b7\u537b\u3002`);
        _rerenderPandora();
    }

    
    function pandoraTestSetDiamonds(amount) {
        if (!TEST_BUILD) return false;
        let value = Math.max(0, Math.floor(Number(amount) || 0));
        let result = _withStateLock(st => {
            st.diamonds = value;
            return { diamonds: value };
        });
        if (result.ok) _rerenderPandora();
        return !!result.ok;
    }

    
    function pandoraGetSharedDiamonds() {
        return _readState().diamonds;
    }

    function pandoraAdjustSharedDiamonds(delta, mailReceipt) {
        delta = Math.trunc(Number(delta) || 0);
        if (!delta) return { ok: true, diamonds: _readState().diamonds };
        let result = _withStateLock(st => {
            if (mailReceipt && st.lastMailReceipt === mailReceipt) return { diamonds: st.diamonds };
            let next = Math.floor(Number(st.diamonds) || 0) + delta;
            if (next < 0) return { commit: false, error: '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\u3002' };
            if (!Number.isSafeInteger(next)) return { commit: false, error: '\u9f8d\u4e4b\u947d\u77f3\u5df2\u9054\u4e0a\u9650\u3002' };
            st.diamonds = next;
            if (mailReceipt) st.lastMailReceipt = mailReceipt;
            return { diamonds: next };
        });
        
        
        if (result.ok && !mailReceipt) _rerenderPandora();
        return result;
    }

    function pandoraRestoreSharedDiamonds(amount) {
        let value = Math.max(0, Math.floor(Number(amount) || 0));
        let result = _withStateLock(st => {
            st.diamonds = value;
            return { diamonds: value };
        });
        if (result.ok) _rerenderPandora();
        return result;
    }

    window.wanderingBuyerSystemTick = wanderingBuyerSystemTick;
    window.pandoraUpdateWandererAlignment = pandoraUpdateWandererAlignment;
    window.renderWanderBroadcastPins = renderWanderBroadcastPins;
    window.getWanderingBuyersForTown = getWanderingBuyersForTown;
    window.getWanderingBuyerForTown = getWanderingBuyerForTown;
    window.wanderingBuyerSpriteData = wanderingBuyerSpriteData;
    window.openWanderingBuyerDialog = openWanderingBuyerDialog;
    window.openWanderingShoutMenu = openWanderingShoutMenu;
    window.openWanderingTauntMenu = openWanderingTauntMenu;
    window.tauntWanderingBuyer = tauntWanderingBuyer;
    window.silenceWanderingBuyer = silenceWanderingBuyer;
    window.hurryToWanderingBuyer = hurryToWanderingBuyer;
    window.renderWanderingBuyerDialog = renderWanderingBuyerDialog;
    window.dismissWanderingBuyer = dismissWanderingBuyer;
    window.performWanderingBuyerTrade = performWanderingBuyerTrade;
    window.pandoraRelicSuggestionHTML = pandoraRelicSuggestionHTML;
    window.pandoraRelicOnSearchInput = pandoraRelicOnSearchInput;
    window.pandoraClearRelicSearchChoice = pandoraClearRelicSearchChoice;
    window.pandoraChooseRelicSearch = pandoraChooseRelicSearch;
    window.pandoraTryRelicSearchFromInputs = pandoraTryRelicSearchFromInputs;
    window.pandoraStartRelicSearch = pandoraStartRelicSearch;
    window.pandoraRelicBalanceHTML = pandoraRelicBalanceHTML;
    window.pandoraRelicBoardHTML = pandoraRelicBoardHTML;
    window.pandoraRelicBindBoardCountdowns = pandoraRelicBindBoardCountdowns;
    window.pandoraRelicTipShow = pandoraRelicTipShow;
    window.pandoraExchangeRelic = pandoraExchangeRelic;
    window.pandoraCancelRelicBoard = pandoraCancelRelicBoard;
    window.pandoraTestSetDiamonds = pandoraTestSetDiamonds;
    window.pandoraGetSharedDiamonds = pandoraGetSharedDiamonds;
    window.pandoraAdjustSharedDiamonds = pandoraAdjustSharedDiamonds;
    window.pandoraRestoreSharedDiamonds = pandoraRestoreSharedDiamonds;
    window.pandoraListWanderers = function () { return _readState().wanderers.filter(w => _wandererPresent(w)); };   

    setInterval(_enterGameWatch, 1000);
    setInterval(wanderingBuyerSystemTick, 30000);
    setInterval(pandoraRelicBindBoardCountdowns, 1000);
    setInterval(_pinExpiryWatch, 1000);   
    try {
        window.addEventListener('storage', e => {
            if (e && e.key === STORE_KEY) {
                let st = _readState();
                _refreshTownMapIfNeeded(_activeSignature(st.wanderers));
                renderWanderBroadcastPins(st);   
                st.wanderers.forEach(_announceWanderer);
            }
        });
    } catch (e) {}
})();
