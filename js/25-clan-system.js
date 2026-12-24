


const CLAN_STATE_KEY = 'fb5_clan_state_v1';
const CLAN_LOCK_KEY = 'fb5_clan_state_v1_lock';
const CLAN_CREATE_COST = 30000;
const CLAN_BUFF_HOUR_MS = 60 * 60 * 1000;
const CLAN_BUFF_HOUR_COST = 5;
const CLAN_LEVEL_COSTS = [1000, 2000, 4000, 8000, 16000, 32000, 64000, 128000, 250000];
const CLAN_BUFF_BY_LEVEL = [
    null,
    { hp:20,  mp:5,  extraDmg:1, extraHit:1, mr:1,  magicDmg:1, hpR:1,  mpR:1,  ac:-1 },
    { hp:30,  mp:5,  extraDmg:1, extraHit:1, mr:2,  magicDmg:1, hpR:2,  mpR:2,  ac:-1 },
    { hp:40,  mp:10, extraDmg:2, extraHit:2, mr:3,  magicDmg:2, hpR:3,  mpR:3,  ac:-2 },
    { hp:50,  mp:15, extraDmg:2, extraHit:2, mr:4,  magicDmg:2, hpR:4,  mpR:4,  ac:-2 },
    { hp:60,  mp:20, extraDmg:3, extraHit:3, mr:5,  magicDmg:3, hpR:5,  mpR:5,  ac:-3 },
    { hp:70,  mp:25, extraDmg:3, extraHit:3, mr:6,  magicDmg:3, hpR:6,  mpR:6,  ac:-3 },
    { hp:80,  mp:30, extraDmg:4, extraHit:4, mr:7,  magicDmg:4, hpR:7,  mpR:7,  ac:-4 },
    { hp:100, mp:35, extraDmg:4, extraHit:4, mr:8,  magicDmg:4, hpR:8,  mpR:8,  ac:-4 },
    { hp:120, mp:40, extraDmg:5, extraHit:5, mr:9,  magicDmg:5, hpR:9,  mpR:9,  ac:-5 },
    { hp:150, mp:50, extraDmg:5, extraHit:5, mr:10, magicDmg:5, hpR:10, mpR:10, ac:-5 }
];
const CLAN_CLASS_NAMES = {
    royal:'\u738b\u65cf', knight:'\u9a0e\u58eb', elf:'\u5996\u7cbe', mage:'\u6cd5\u5e2b', dark:'\u9ed1\u6697\u5996\u7cbe',
    dragon:'\u9f8d\u9a0e\u58eb', warrior:'\u6230\u58eb', illusion:'\u5e7b\u8853\u58eb'
};
const CLAN_CASTLE_NAMES = { kent:'\u80af\u7279\u57ce', windwood:'\u98a8\u6728\u57ce', heine:'\u6d77\u97f3\u57ce' };
const NPC_CLAN_WORLD_COUNT = 30;    
const NPC_CLAN_MORALE_MAX = 1000;
const NPC_CLAN_HATRED_MAX = 100;
const NPC_CLAN_HATRED_DECAY_MS = 60 * 60 * 1000;
const NPC_CLAN_WAR_MIN_MS = 24 * 60 * 60 * 1000;
const NPC_CLAN_COUNTER_WAR_STEP = 0.05;
const NPC_CLAN_GROUP_CHANCE = 0.01;
const NPC_CLAN_WAR_ENCOUNTER_CHANCE = 0.80;
const NPC_CLAN_PLAYER_WAR_ENCOUNTER_CHANCE = 0.50;
const NPC_CLAN_MUTUAL_WILD_CHANCE = 0.03;
const NPC_CLAN_DEFAULT_MEMBER_CHANCE = 0.50;
const NPC_CLAN_MERCY_MIN_MS = 10 * 60 * 1000;
const NPC_CLAN_MERCY_MAX_MS = 30 * 60 * 1000;
const NPC_CLAN_PRIVATE_DIPLOMACY_COOLDOWN_MS = 5 * 60 * 1000;
const NPC_CLAN_GROUP_ESCAPE_MORALE = 50;
const NPC_CLAN_NAME_STEMS = [
    '\u4e9e\u4e01','\u5947\u5ca9','\u6d77\u97f3','\u98a8\u6728','\u80af\u7279','\u9280\u9a0e\u58eb','\u53e4\u9b6f\u4e01','\u50b2\u5854','\u9f8d\u8c37','\u706b\u9f8d\u7a9f',
    '\u6708\u5149','\u661f\u5875','\u84bc\u708e','\u7dcb\u6708','\u6975\u591c','\u9ece\u660e','\u9ec3\u660f','\u795e\u57df','\u738b\u8005','\u6230\u795e',
    '\u98a8\u66b4','\u5e7b\u5f71','\u6c38\u6046','\u7121\u540d','\u8d64\u6708','\u9ed1\u66dc','\u5929\u7fbd','\u96f7\u9706','\u8056\u5149','\u51a5\u754c',
    '\u8aaa\u5cf6','\u6b50\u745e','\u5a01\u9813','\u4e9e\u4e01\u57ce','\u65e5\u51fa','\u907a\u5fd8\u5cf6','\u5922\u5e7b\u5cf6','\u8c61\u7259\u5854','\u62c9\u65af\u5854\u5df4\u5fb7','\u6642\u7a7a\u88c2\u75d5',
    '\u6668\u66e6','\u66ae\u8272','\u6d41\u661f','\u9280\u6cb3','\u5929\u7a79','\u78a7\u6d77','\u767d\u9280','\u8d64\u7130','\u971c\u96ea','\u75be\u98a8',
    '\u5927\u5730','\u70c8\u967d','\u5e7d\u5f71','\u7d2b\u96fb','\u9752\u5d50','\u7384\u6b66','\u6731\u96c0','\u767d\u864e','\u9752\u9f8d','\u9cf3\u51f0',
    '\u4fee\u7f85','\u7f85\u524e','\u5929\u547d','\u5bbf\u547d','\u69ae\u8000','\u81ea\u7531','\u8a93\u7d04','\u7f88\u7d46','\u4fe1\u5ff5','\u52c7\u8005',
    '\u4e0d\u673d','\u4e0d\u6557','\u9006\u98a8','\u8ffd\u5922','\u653e\u7f6e','\u56de\u61b6','\u521d\u5fc3','\u72c2\u60f3','\u6a02\u5712','\u6843\u6e90'
];
const NPC_CLAN_NAME_FORMS = [
    '\u8fd1\u885b\u8ecd','\u9060\u5f81\u968a','\u9a0e\u58eb\u5718','\u65c5\u5718','\u5341\u5b57\u8ecd','\u540c\u76df','\u7687\u671d','\u8056\u6bbf','\u795e\u8a71','\u50b3\u8aaa',
    '\u7981\u885b\u968a','\u5b88\u671b\u8005','\u5192\u96aa\u5718','\u5144\u5f1f\u6703','\u8336\u6703','\u4ff1\u6a02\u90e8','\u806f\u5408\u8ecd','\u50ad\u5175\u5718','\u516c\u6703','\u738b\u570b',
    '\u89aa\u885b\u968a','\u8a0e\u4f10\u968a','\u63a2\u7d22\u968a','\u7a81\u64ca\u968a','\u5148\u92d2\u968a','\u8b77\u885b\u968a','\u5b88\u5099\u968a','\u904a\u64ca\u968a','\u7279\u653b\u968a','\u6551\u63f4\u968a',
    '\u7375\u5718','\u6230\u968a','\u8ecd\u5718','\u5175\u5718','\u7fa9\u52c7\u8ecd','\u8b77\u570b\u8ecd','\u806f\u76df','\u806f\u90a6','\u8b70\u6703','\u8a55\u8b70\u6703',
    '\u5143\u8001\u9662','\u5b78\u9662','\u5b78\u793e','\u7814\u7a76\u793e','\u4e8b\u52d9\u6240','\u5546\u6703','\u5354\u6703','\u6703\u9928','\u672c\u90e8','\u7e3d\u90e8',
    '\u6bbf\u5802','\u8056\u5802','\u738b\u5ead','\u5e1d\u570b','\u9818\u5730','\u9818\u57df','\u570b\u5ea6','\u6a02\u5712','\u5bb6\u65cf','\u4e16\u5bb6',
    '\u4e00\u65cf','\u9580\u6d3e','\u5c71\u838a','\u5c71\u5be8','\u9152\u9928','\u65c5\u5e97','\u98df\u5802','\u5ee3\u5834','\u804a\u5929\u5ba4','\u540c\u597d\u6703'
];
const NPC_CLAN_NAME_CURATED = [
    '\u8840\u8272\u9ece\u660e','\u6708\u4e0b\u795e\u6bbf','\u9ed1\u591c\u5341\u5b57\u8ecd','\u84bc\u7a79\u4e4b\u7ffc','\u672b\u65e5\u5be9\u5224','\u6c38\u6046\u570b\u5ea6','\u795e\u8a71\u518d\u81e8','\u738b\u8005\u5929\u4e0b',
    '\u4e82\u4e16\u689f\u96c4','\u7fa4\u82f1\u6703','\u96e8\u591c\u661f\u8fb0','\u7dcb\u8272\u5e7b\u60f3','\u851a\u85cd\u5929\u7a7a','\u9280\u6708\u65c5\u5718','\u6697\u591c\u73ab\u7470','\u6975\u60e1\u4e16\u4ee3',
    '\u7121\u9650\u8f2a\u8ff4','\u9f8d\u9b42\u6bbf','\u661f\u591c\u8a93\u7d04','\u98a8\u4e4b\u7f88\u7d46','\u8af8\u795e\u9ec3\u660f','\u8056\u57df\u4e4b\u9580','\u5922\u5883\u5f7c\u7aef','\u5929\u547d\u4e4b\u7ffc',
    '\u9435\u8840\u4e39\u5fc3','\u69ae\u8000\u6bbf\u5802','\u81ea\u7531\u4e4b\u4e18','\u4e0d\u6ec5\u6230\u9b42','\u9006\u5929\u800c\u884c','\u773e\u795e\u9818\u57df','\u4e00\u9a0e\u7576\u5343','\u5929\u4e0b\u7121\u96d9',
    '\u4e9e\u4e01\u591c\u672a\u7720','\u5947\u5ca9\u4e0d\u6253\u70ca','\u6d77\u97f3\u89c0\u5149\u5718','\u98a8\u6728\u6d41\u6d6a\u6f22','\u80af\u7279\u5b88\u9580\u54e1','\u8aaa\u5cf6\u540c\u5b78\u6703','\u50b2\u5854\u623f\u5ba2',
    '\u9f8d\u8c37\u5de1\u7530\u968a','\u7d05\u6c34\u559d\u5230\u98fd','\u56de\u5377\u96a8\u8eab\u5e36','\u639b\u7db2\u4e5f\u8981\u8d0f','\u4eca\u665a\u4e0d\u4e0b\u7dda','\u6253\u5bf6\u9760\u4fe1\u4ef0','\u5b89\u5b9a\u503c\u6b78\u96f6',
    '\u76df\u5009\u4fdd\u5168\u968a','\u795d\u6b66\u7814\u7a76\u793e','\u85cd\u5e03\u8ffd\u5922\u4eba','\u5305\u5834\u5148\u8b1b\u7406','\u88dc\u6a5f\u4ff1\u6a02\u90e8','\u8001\u53f8\u6a5f\u806f\u76df','\u53ea\u6536\u81ea\u5df1\u4eba',
    'NoMercy','OnlyOne','JustPlay','Lineage\u9b42','NeverDie','LastOrder','OneShot','RoyalGuard',
    '\u591c\u8c93\u4ff1\u6a02\u90e8','\u590f\u591c\u5fae\u5149','\u5348\u5f8c\u7d05\u8336\u6703','\u661f\u7a7a\u4e0b\u96c6\u5408','\u8a18\u5f97\u5e36\u56de\u5377','\u4eca\u5929\u6709\u51fa\u5bf6','\u660e\u5929\u518d\u653b\u57ce',
    '\u5225\u554f\u6389\u5bf6\u7387','\u5168\u6751\u7684\u5e0c\u671b','\u76df\u4e3b\u53c8\u8ff7\u8def','\u88dc\u5e2b\u5148\u5225\u7761','\u9a0e\u58eb\u5411\u524d\u885d','\u5996\u7cbe\u7ad9\u5f8c\u6392','\u6cd5\u5e2b\u6c92\u9b54\u4e86',
    '\u9ed1\u5996\u4e0d\u96b1\u8eab','\u738b\u65cf\u5728\u958b\u6703','\u9f8d\u9a0e\u5f88\u5fd9','\u6230\u58eb\u559d\u7d05\u6c34','\u5e7b\u8853\u90fd\u662f\u5922'
];
const NPC_CLAN_DISSOLVE_REASONS = [
    '\u5167\u90e8\u70ba\u4e86\u76df\u5009\u5206\u914d\u5435\u5230\u7ffb\u684c\uff0c\u6210\u54e1\u4e00\u591c\u6563\u5149\u3002',
    '\u653b\u57ce\u6307\u63ee\u9023\u7e8c\u4e0b\u932f\u547d\u4ee4\uff0c\u5e79\u90e8\u96c6\u9ad4\u9000\u76df\u3002',
    '\u76df\u4e3b\u7a81\u7136\u5ba3\u5e03\u96b1\u5c45\uff0c\u6c92\u6709\u4eba\u9858\u610f\u63a5\u4e0b\u721b\u6524\u5b50\u3002',
    '\u6210\u54e1\u5c0d\u7df4\u529f\u5340\u5206\u914d\u610f\u898b\u4e0d\u5408\uff0c\u6700\u5f8c\u5404\u8d70\u5404\u7684\u3002',
    '\u8840\u76df\u6703\u8b70\u5f9e\u665a\u4e0a\u5435\u5230\u5929\u4eae\uff0c\u8ac7\u5b8c\u53ea\u5269\u76df\u4e3b\u5728\u7dda\u3002',
    '\u76df\u5009\u5e33\u76ee\u5c0d\u4e0d\u4e0a\uff0c\u731c\u7591\u8b93\u6574\u500b\u8840\u76df\u5206\u5d29\u96e2\u6790\u3002',
    '\u4e3b\u529b\u6210\u54e1\u8f49\u6230\u5225\u670d\uff0c\u7559\u4e0b\u7684\u4eba\u6c7a\u5b9a\u89e3\u6563\u3002',
    '\u653b\u57ce\u5931\u5229\u5f8c\u4e92\u76f8\u7529\u934b\uff0c\u8840\u76df\u7576\u5834\u62c6\u5925\u3002',
    '\u9577\u671f\u58eb\u6c23\u4f4e\u8ff7\uff0c\u6210\u54e1\u9678\u7e8c\u6458\u4e0b\u76df\u5fbd\u3002',
    '\u76df\u4e3b\u8aaa\u53ea\u662f\u66ab\u96e2\u4e00\u4e0b\uff0c\u7d50\u679c\u518d\u4e5f\u6c92\u6709\u4e0a\u7dda\u3002',
    '\u5206\u88dd\u898f\u5247\u6539\u4e86\u53c8\u6539\uff0c\u6700\u5f8c\u6c92\u6709\u4eba\u9858\u610f\u7559\u4e0b\u3002',
    '\u8a9e\u97f3\u983b\u9053\u5929\u5929\u5435\u67b6\uff0c\u5e79\u90e8\u6c7a\u5b9a\u95dc\u76df\u6536\u5834\u3002',
    '\u4e3b\u6230\u6d3e\u8207\u548c\u5e73\u6d3e\u5fb9\u5e95\u6c7a\u88c2\uff0c\u8840\u76df\u6b63\u5f0f\u74e6\u89e3\u3002',
    '\u6210\u54e1\u5acc\u76df\u4e3b\u53ea\u6703\u558a\u96c6\u5408\uff0c\u4e7e\u8106\u96c6\u9ad4\u9000\u76df\u3002',
    '\u9023\u7e8c\u5e7e\u5834\u5718\u6230\u6158\u6557\uff0c\u6700\u5f8c\u4e00\u9ede\u5411\u5fc3\u529b\u4e5f\u8017\u76e1\u3002',
    '\u8840\u76df\u540d\u7a31\u88ab\u7b11\u592a\u4e45\uff0c\u5927\u5bb6\u6c7a\u5b9a\u5404\u81ea\u91cd\u65b0\u958b\u59cb\u3002',
    '\u88dc\u5e2b\u8207\u524d\u6392\u4e92\u76f8\u5c01\u9396\uff0c\u5718\u968a\u518d\u4e5f\u7d44\u4e0d\u8d77\u4f86\u3002',
    '\u76df\u5167\u9078\u8209\u8ac7\u4e0d\u650f\uff0c\u5169\u6d3e\u4eba\u99ac\u5404\u81ea\u53e6\u7acb\u9580\u6236\u3002',
    '\u57ce\u5821\u5922\u788e\u4e4b\u5f8c\uff0c\u6210\u54e1\u6c7a\u5b9a\u628a\u76df\u5fbd\u7559\u5728\u5009\u5eab\u3002',
    '\u76df\u4e3b\u628a\u96c6\u5408\u6642\u9593\u8a18\u932f\u4e09\u6b21\uff0c\u8840\u76df\u5c31\u6b64\u6210\u70ba\u6b77\u53f2\u3002'
];
const NPC_CLAN_MERCY_LINES = [
    '\u6211\u5011\u5df2\u7d93\u4e0d\u60f3\u518d\u6253\u4e86\uff0c\u9019\u5834\u6069\u6028\u5230\u6b64\u70ba\u6b62\u5427\u3002',
    '\u76df\u88e1\u7684\u4eba\u5feb\u6563\u5149\u4e86\uff0c\u80fd\u4e0d\u80fd\u505c\u6230\uff1f',
    '\u4f60\u8d0f\u4e86\uff0c\u6211\u5011\u9858\u610f\u89e3\u9664\u6575\u5c0d\uff0c\u5225\u518d\u8ffd\u4e86\u3002',
    '\u518d\u6253\u4e0b\u53bb\u5927\u5bb6\u90fd\u4e0d\u7528\u7df4\u529f\uff0c\u8ac7\u500b\u505c\u6230\u5427\u3002',
    '\u4e4b\u524d\u662f\u6211\u5011\u592a\u885d\uff0c\u73fe\u5728\u53ea\u60f3\u628a\u76df\u5e36\u56de\u6b63\u8ecc\u3002',
    '\u76df\u4e3b\u89aa\u81ea\u4f86\u8ac7\uff0c\u9019\u6b21\u771f\u7684\u60f3\u505c\u6230\u3002',
    '\u6211\u5011\u6703\u64a4\u6389\u8ffd\u6bba\uff0c\u9019\u7b46\u5e33\u5c31\u7b97\u4e86\u597d\u55ce\uff1f',
    '\u57ce\u4e5f\u4e1f\u4e86\u3001\u4eba\u4e5f\u6563\u4e86\uff0c\u7d66\u5f7c\u6b64\u4e00\u689d\u8def\u5427\u3002',
    '\u4f60\u5011\u7684\u5be6\u529b\u6211\u5011\u8a8d\u4e86\uff0c\u89e3\u9664\u6575\u5c0d\u5427\u3002',
    '\u518d\u9019\u6a23\u4e0b\u53bb\u8840\u76df\u8981\u89e3\u6563\u4e86\uff0c\u505c\u624b\u5427\u3002'
];
const NPC_CLAN_TAUNT_LINES = [
    '\u73fe\u5728\u624d\u77e5\u9053\u6015\uff1f\u628a\u4eba\u53eb\u9f4a\u518d\u4f86\u8ac7\u3002',
    '\u6c42\u9952\u592a\u5c0f\u8072\u4e86\uff0c\u983b\u9053\u4e0a\u7684\u4eba\u807d\u4e0d\u5230\u3002',
    '\u4e0d\u662f\u5f88\u6703\u5305\u5834\uff1f\u600e\u9ebc\u958b\u59cb\u8ac7\u548c\u5e73\u4e86\u3002',
    '\u76df\u5fbd\u5148\u5225\u6458\uff0c\u6211\u9084\u6c92\u6253\u5920\u3002',
    '\u525b\u525b\u7684\u6c23\u52e2\u53bb\u54ea\u4e86\uff1f\u518d\u7d44\u4e00\u5718\u4f86\u3002',
    '\u60f3\u505c\u6230\u53ef\u4ee5\uff0c\u5148\u8b49\u660e\u4f60\u5011\u4e0d\u662f\u53ea\u6703\u8eba\u3002',
    '\u4f60\u5011\u4e0d\u662f\u8aaa\u898b\u4e00\u6b21\u6bba\u4e00\u6b21\uff1f\u7e7c\u7e8c\u554a\u3002',
    '\u56de\u53bb\u88dc\u6eff\u7d05\u6c34\uff0c\u6211\u7b49\u4f60\u5011\u518d\u4f86\u4e00\u6b21\u3002',
    '\u6c42\u9952\u4e0d\u7b97\u8f38\uff0c\u89e3\u6563\u624d\u7b97\u3002',
    '\u76df\u4e3b\u90fd\u958b\u53e3\u4e86\uff0c\u90a3\u6211\u53ea\u597d\u6253\u5f97\u66f4\u8a8d\u771f\u3002'
];

let _clanLastSettleByRole = Object.create(null);
let _npcClanNamePoolCache = null;
let _npcClanNamePartsCache = Object.create(null);
const NPC_CLAN_NAME_STEMS_LONGEST = NPC_CLAN_NAME_STEMS.slice().sort((a, b) => b.length - a.length);
const NPC_CLAN_NAME_FORMS_LONGEST = NPC_CLAN_NAME_FORMS.slice().sort((a, b) => b.length - a.length);
let _npcClanWarCache = {
    normal:{ at:0, ids:[], playerIds:[], npcIds:[], mutualIds:[] },
    classic:{ at:0, ids:[], playerIds:[], npcIds:[], mutualIds:[] }
};
let _clanPanelView = 'home';

function _clanDefaultState() {
    return {
        v:2,
        xp:0,
        modes:{ normal:null, classic:null },
        members:{},
        npcWorlds:{ normal:null, classic:null },
        updatedAt:Date.now()
    };
}

function clanModeKey(p) {
    return p && p.classicMode ? 'classic' : 'normal';
}

function clanRoleId(p) {
    if (!p || !p.cls) return '';
    if (p.enSeed) return String(p.enSeed).slice(0, 96);
    let src = [p.name || '', p.cls || '', p.avatar || '', p.classicMode ? 'classic' : 'normal'].join('|');
    if (typeof _seedHash === 'function') return 'legacy_' + _seedHash(src).toString(36);
    let h = 2166136261;
    for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'legacy_' + (h >>> 0).toString(36);
}

function _clanNormalizeMode(raw) {
    if (!raw || typeof raw !== 'object') return null;
    let name = String(raw.name || '').trim().slice(0, 20);
    let leaderId = String(raw.leaderId || '').slice(0, 96);
    if (!name || !leaderId) return null;
    let faction = raw.faction === 'esti' ? 'esti' : 'tros';
    let castle = Object.prototype.hasOwnProperty.call(CLAN_CASTLE_NAMES, raw.castle) ? raw.castle : null;
    
    
    let guards = null;
    if (raw.guards && typeof raw.guards === 'object' &&
        Object.prototype.hasOwnProperty.call(CLAN_CASTLE_NAMES, raw.guards.city)) {
        let cnt = Math.max(0, Math.min(4, Math.floor(Number(raw.guards.count) || 0)));
        if (cnt > 0) guards = { city:raw.guards.city, count:cnt, hiredAt:Math.max(0, Math.floor(Number(raw.guards.hiredAt) || 0)) };
    }
    return {
        name:name,
        leaderId:leaderId,
        faction:faction,
        createdAt:Math.max(0, Math.floor(Number(raw.createdAt) || 0)),
        castle:castle,
        guards:guards
    };
}

function _npcClanNamePool() {
    if (_npcClanNamePoolCache) return _npcClanNamePoolCache.slice();
    let names = NPC_CLAN_NAME_CURATED.slice();
    NPC_CLAN_NAME_STEMS.forEach(stem => {
        NPC_CLAN_NAME_FORMS.forEach(form => names.push(stem + form));
    });
    _npcClanNamePoolCache = Array.from(new Set(names.map(n => String(n || '').trim()).filter(n => n && n.length <= 20)));
    return _npcClanNamePoolCache.slice();
}

function _npcClanNameParts(name) {
    name = String(name || '');
    if (_npcClanNamePartsCache[name]) return _npcClanNamePartsCache[name];
    let parts = {
        stem:NPC_CLAN_NAME_STEMS_LONGEST.find(part => name.indexOf(part) === 0) || '',
        form:NPC_CLAN_NAME_FORMS_LONGEST.find(part => name.endsWith(part)) || ''
    };
    _npcClanNamePartsCache[name] = parts;
    return parts;
}

function _npcClanNameUsage(world, ignoreClanId) {
    let stems = Object.create(null), forms = Object.create(null);
    (world && Array.isArray(world.clans) ? world.clans : []).forEach(clan => {
        if (!clan || clan.id === ignoreClanId) return;
        let parts = _npcClanNameParts(clan.name);
        if (parts.stem) stems[parts.stem] = (stems[parts.stem] || 0) + 1;
        if (parts.form) forms[parts.form] = (forms[parts.form] || 0) + 1;
    });
    return { stems:stems, forms:forms };
}

function _npcClanPickDiverseName(world, ignoreClanId, avoidName) {
    let used = new Set((world && Array.isArray(world.clans) ? world.clans : [])
        .filter(clan => clan && clan.id !== ignoreClanId)
        .map(clan => clan.name));
    let retired = new Set((world && Array.isArray(world.retiredNames) ? world.retiredNames : []));
    let available = _npcClanNamePool().filter(name => name !== avoidName && !used.has(name) && !retired.has(name));
    if (!available.length) return null;

    let usage = _npcClanNameUsage(world, ignoreClanId);
    let best = [], bestScore = Infinity;
    available.forEach(name => {
        let parts = _npcClanNameParts(name);
        let score = (parts.stem ? (usage.stems[parts.stem] || 0) : 0) +
            (parts.form ? (usage.forms[parts.form] || 0) : 0);
        if (score < bestScore) {
            bestScore = score;
            best = [name];
        } else if (score === bestScore) {
            best.push(name);
        }
    });
    return _npcClanPick(best);
}

function _npcClanDefaultWorld() {
    let now = Date.now();
    return {
        v:2,
        clans:[],
        memberships:{},
        castleOwners:{ kent:null, windwood:null, heine:null },
        retiredNames:[],
        lastHateDecayAt:now,
        createdAt:now
    };
}

function _npcClanNormalizeLeader(raw) {
    if (!raw || typeof raw !== 'object') return null;
    let name = String(raw.n || '').trim().slice(0, 24);
    if (!name) return null;
    let avatar = raw.avatar === '\u516c\u4e3b' ? '\u516c\u4e3b' : '\u738b\u5b50';
    return {
        n:name,
        avatar:avatar,
        alignmentValue:typeof pvpClampAlignment === 'function' ? pvpClampAlignment(raw.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(raw.alignmentValue) || 0))),
        levelOffset:Math.max(-10, Math.min(10, Math.round(Number(raw.levelOffset) || 0)))
    };
}

function _npcClanNormalizeEntry(raw, legacyCombinedWar) {
    if (!raw || typeof raw !== 'object') return null;
    let id = String(raw.id || '').slice(0, 64);
    let name = String(raw.name || '').trim().slice(0, 20);
    if (!id || !name) return null;
    let morale = Math.max(0, Math.min(NPC_CLAN_MORALE_MAX, Math.round(Number(raw.morale) || 0)));
    let hatred = Math.max(0, Math.min(NPC_CLAN_HATRED_MAX, Math.round(Number(raw.hatred) || 0)));
    let mercy = null;
    if (raw.mercy && typeof raw.mercy === 'object' && raw.mercy.pending) {
        mercy = {
            pending:true,
            nextAt:Math.max(0, Math.floor(Number(raw.mercy.nextAt) || 0))
        };
    }
    let playerWar = !!raw.war;
    let npcHostile = !!raw.hostile || (!!legacyCombinedWar && playerWar);
    let warStartedAt = playerWar
        ? Math.max(0, Math.floor(Number(raw.warStartedAt) || Number(raw.createdAt) || 0))
        : 0;
    let counterWarChance = playerWar && !npcHostile ? Math.max(0, Math.min(1, Number(raw.counterWarChance) || 0)) : 0;
    return {
        id:id,
        name:name,
        morale:morale,
        hatred:hatred,
        known:!!raw.known || npcHostile || playerWar,
        hostile:npcHostile,
        war:playerWar,
        warStartedAt:warStartedAt,
        counterWarChance:counterWarChance,
        privateDiplomacyAt:Math.max(0, Math.floor(Number(raw.privateDiplomacyAt) || 0)),
        mercyUsed:!!raw.mercyUsed,
        mercy:mercy,
        leader:_npcClanNormalizeLeader(raw.leader),
        createdAt:Math.max(0, Math.floor(Number(raw.createdAt) || 0))
    };
}

function _npcClanNormalizeMembership(raw) {
    if (!raw || typeof raw !== 'object') return null;
    let clanId = raw.clanId == null ? null : String(raw.clanId).slice(0, 64);
    let avatar = (typeof TROLL_CLASS_BY_AVATAR !== 'undefined' && TROLL_CLASS_BY_AVATAR[raw.avatar]) ? raw.avatar : '\u7537\u6230\u58eb';
    return {
        clanId:clanId,
        leader:!!raw.leader,
        avatar:avatar,
        alignmentValue:typeof pvpClampAlignment === 'function' ? pvpClampAlignment(raw.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(raw.alignmentValue) || 0))),
        levelOffset:Math.max(-10, Math.min(10, Math.round(Number(raw.levelOffset) || 0))),
        assignedAt:Math.max(0, Math.floor(Number(raw.assignedAt) || 0))
    };
}

function _npcClanNormalizeWorld(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    let out = _npcClanDefaultWorld();
    let legacyCombinedWar = Math.max(1, Math.floor(Number(raw.v) || 1)) < 2;
    out.clans = (Array.isArray(raw.clans) ? raw.clans : []).map(clan => _npcClanNormalizeEntry(clan, legacyCombinedWar)).filter(Boolean).slice(0, NPC_CLAN_WORLD_COUNT);
    let validIds = new Set(out.clans.map(c => c.id));
    if (raw.memberships && typeof raw.memberships === 'object' && !Array.isArray(raw.memberships)) {
        Object.keys(raw.memberships).slice(0, 10000).forEach(name => {
            let rec = _npcClanNormalizeMembership(raw.memberships[name]);
            if (!rec || (rec.clanId && !validIds.has(rec.clanId))) return;
            out.memberships[String(name).slice(0, 24)] = rec;
        });
    }
    out.castleOwners = { kent:null, windwood:null, heine:null };
    Object.keys(out.castleOwners).forEach(city => {
        let id = raw.castleOwners && raw.castleOwners[city] != null ? String(raw.castleOwners[city]).slice(0, 64) : null;
        out.castleOwners[city] = id && validIds.has(id) ? id : null;
    });
    out.retiredNames = Array.from(new Set((Array.isArray(raw.retiredNames) ? raw.retiredNames : [])
        .map(n => String(n || '').trim().slice(0, 20)).filter(Boolean))).slice(-500);
    out.lastHateDecayAt = Math.max(0, Math.floor(Number(raw.lastHateDecayAt) || Date.now()));
    out.createdAt = Math.max(0, Math.floor(Number(raw.createdAt) || Date.now()));
    return out;
}






const CLAN_MEMBER_CAP = 256;
function _clanMemberKeepFilter(raw) {
    let ids = Object.keys(raw.members);
    if (ids.length <= CLAN_MEMBER_CAP) return () => true;
    let must = new Set();
    try { if (typeof player !== 'undefined' && player && player.cls) must.add(String(clanRoleId(player)).slice(0, 96)); } catch (e) {}
    ['normal', 'classic'].forEach(k => {
        let m = raw.modes && raw.modes[k];
        if (m && m.leaderId != null) must.add(String(m.leaderId).slice(0, 96));
    });
    let score = id => {
        let m = raw.members[id];
        if (!m || typeof m !== 'object') return -1;
        let c = Math.max(0, Math.floor(Number(m.contribution) || 0));
        return (c > 0 || m.buffOn) ? c : 0;
    };
    let order = ids.map((id, i) => ({ id, i, must:must.has(String(id).slice(0, 96)), s:score(id) }))
        .filter(x => x.s >= 0)
        .sort((a, b) => (b.must - a.must) || ((b.s > 0) - (a.s > 0)) || (b.s - a.s) || (b.i - a.i));
    let keep = new Set(order.slice(0, CLAN_MEMBER_CAP).map(x => x.id));
    return id => keep.has(id);
}

function _clanNormalizeState(raw) {
    let out = _clanDefaultState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    out.xp = Math.max(0, Math.min(1000000000000, Math.floor(Number(raw.xp) || 0)));
    out.modes.normal = _clanNormalizeMode(raw.modes && raw.modes.normal);
    out.modes.classic = _clanNormalizeMode(raw.modes && raw.modes.classic);
    if (raw.members && typeof raw.members === 'object' && !Array.isArray(raw.members)) {
        Object.keys(raw.members).filter(_clanMemberKeepFilter(raw)).forEach(id => {
            let m = raw.members[id];
            if (!m || typeof m !== 'object') return;
            let buffAt = Math.max(0, Math.floor(Number(m.buffAt) || 0));
            out.members[String(id).slice(0, 96)] = {
                mode:m.mode === 'classic' ? 'classic' : 'normal',
                contribution:Math.max(0, Math.min(1000000000000, Math.floor(Number(m.contribution) || 0))),
                buffOn:!!m.buffOn && buffAt > 0,
                buffAt:buffAt
            };
        });
    }
    out.npcWorlds.normal = _npcClanNormalizeWorld(raw.npcWorlds && raw.npcWorlds.normal);
    out.npcWorlds.classic = _npcClanNormalizeWorld(raw.npcWorlds && raw.npcWorlds.classic);
    out.updatedAt = Math.max(0, Math.floor(Number(raw.updatedAt) || Date.now()));
    return out;
}

function _clanReadStateResult() {
    try {
        let raw = (typeof _lzGet === 'function') ? _lzGet(CLAN_STATE_KEY) : localStorage.getItem(CLAN_STATE_KEY);
        if (raw == null || raw === '') return { ok:true, state:_clanDefaultState() };
        let text = raw;
        if (typeof _saveUnwrap === 'function') {
            let u = _saveUnwrap(raw);
            if (u && u.signed && !u.ok) return { ok:false, error:'\u8840\u76df\u8cc7\u6599\u5b8c\u6574\u6027\u6821\u9a57\u5931\u6557\u3002' };
            if (u && u.payload != null) text = u.payload;
        }
        return { ok:true, state:_clanNormalizeState(JSON.parse(text)) };
    } catch (e) {
        return { ok:false, error:'\u8840\u76df\u8cc7\u6599\u7121\u6cd5\u8b80\u53d6\u3002' };
    }
}

function _clanReadState() {
    let result = _clanReadStateResult();
    return result.ok ? result.state : null;
}


function _clanPeekState() {
    return (typeof window.__afkClanPeek === 'function' && window.__afkClanPeek()) || _clanReadState();
}

function _clanWriteState(st) {
    try {
        st.v = 2;
        st.updatedAt = Date.now();
        let clean = _clanNormalizeState(st);
        let raw = JSON.stringify(clean);
        if (typeof _saveWrap === 'function') raw = _saveWrap(raw);
        let ok;
        if (typeof _lzSet === 'function') ok = !!_lzSet(CLAN_STATE_KEY, raw);
        else {
            localStorage.setItem(CLAN_STATE_KEY, raw);
            ok = true;
        }
        if (ok) {
            let now = Date.now();
            ['normal', 'classic'].forEach(mode => {
                let world = clean.npcWorlds[mode];
                _npcClanWarCache[mode] = _npcClanConflictSnapshot(world, now);
            });
        }
        return ok;
    } catch (e) {
        return false;
    }
}

function _clanStorageGet(key) {
    if (typeof _lsGet === 'function') return _lsGet(key);
    return localStorage.getItem(key);
}

function _clanStorageSet(key, value) {
    if (typeof _lsSet === 'function') return !!_lsSet(key, value);
    localStorage.setItem(key, value);
    return true;
}

function _clanStorageRemove(key) {
    if (typeof _lsRemove === 'function') _lsRemove(key);
    else localStorage.removeItem(key);
}

function _clanWithLock(mutator) {
    let now = Date.now();
    let token = Math.random().toString(36).slice(2) + now.toString(36);
    let stamp = token + '|' + now;
    try {
        let old = _clanStorageGet(CLAN_LOCK_KEY);
        if (old) {
            let pos = old.lastIndexOf('|');
            let oldAt = pos >= 0 ? Number(old.slice(pos + 1)) : 0;
            if (oldAt && now - oldAt < 5000) return { ok:false, busy:true, error:'\u8840\u76df\u8cc7\u6599\u6b63\u5728\u7531\u5176\u4ed6\u5206\u9801\u66f4\u65b0\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
        }
        if (!_clanStorageSet(CLAN_LOCK_KEY, stamp) || _clanStorageGet(CLAN_LOCK_KEY) !== stamp) {
            return { ok:false, busy:true, error:'\u8840\u76df\u8cc7\u6599\u6b63\u5728\u7531\u5176\u4ed6\u5206\u9801\u66f4\u65b0\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
        }
        let read = _clanReadStateResult();
        if (!read.ok) return { ok:false, error:read.error };
        let st = read.state;
        let result = mutator(st) || {};
        if (result.commit === false) return Object.assign({ ok:false, state:st }, result);
        if (!_clanWriteState(st)) return { ok:false, state:st, error:'\u8840\u76df\u8cc7\u6599\u5132\u5b58\u5931\u6557\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
        return Object.assign({ ok:true, state:st }, result);
    } catch (e) {
        return { ok:false, error:'\u8840\u76df\u8cc7\u6599\u66ab\u6642\u5fd9\u788c\uff0c\u8acb\u7a0d\u5f8c\u91cd\u8a66\u3002' };
    } finally {
        try { if (_clanStorageGet(CLAN_LOCK_KEY) === stamp) _clanStorageRemove(CLAN_LOCK_KEY); } catch (e) {}
    }
}

function _npcClanPick(list) {
    return list && list.length ? list[Math.floor(Math.random() * list.length)] : null;
}

function _npcClanShuffle(list) {
    list = (list || []).slice();
    for (let i = list.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    }
    return list;
}

function _npcClanNewId(mode) {
    return 'npc_' + mode + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
}

function _npcClanNewLeader(world) {
    let used = new Set(Object.keys(world.memberships || {}));
    let name = '';
    for (let tries = 0; tries < 100; tries++) {
        name = typeof pvpRandomName === 'function' ? pvpRandomName() : ('\u76df\u4e3b' + Math.floor(Math.random() * 99999));
        if (!used.has(name)) break;
    }
    if (!name || used.has(name)) name = '\u76df\u4e3b' + Date.now().toString(36).slice(-6);
    return {
        n:String(name).slice(0, 24),
        avatar:Math.random() < 0.5 ? '\u738b\u5b50' : '\u516c\u4e3b',
        alignmentValue:typeof pvpRandomAlignment === 'function' ? pvpRandomAlignment() : Math.floor(Math.random() * 65535) - 32767,
        levelOffset:typeof pvpRandomLevelOffset === 'function' ? pvpRandomLevelOffset() : Math.floor(Math.random() * 21) - 10
    };
}

function _npcClanCreateOne(world, mode) {
    let name = _npcClanPickDiverseName(world, null, '');
    if (!name) {
        world.retiredNames = [];
        name = _npcClanPickDiverseName(world, null, '');
    }
    let leader = _npcClanNewLeader(world);
    let clan = {
        id:_npcClanNewId(mode),
        name:name || ('\u4e9e\u4e01\u8840\u76df' + Math.floor(Math.random() * 9999)),
        morale:500,
        hatred:0,
        known:false,
        hostile:false,
        war:false,
        warStartedAt:0,
        counterWarChance:0,
        privateDiplomacyAt:0,
        mercyUsed:false,
        mercy:null,
        leader:leader,
        createdAt:Date.now()
    };
    world.clans.push(clan);
    world.memberships[leader.n] = {
        clanId:clan.id,
        leader:true,
        avatar:leader.avatar,
        alignmentValue:leader.alignmentValue,
        levelOffset:leader.levelOffset,
        assignedAt:Date.now()
    };
    return clan;
}

function _npcClanDiversifyNames(world) {
    if (!world || !Array.isArray(world.clans)) return false;
    let changed = false;
    let prior = { clans:[] };
    world.clans.forEach(clan => {
        if (!clan || !clan.name) return;
        let parts = _npcClanNameParts(clan.name);
        let usage = _npcClanNameUsage(prior, null);
        let tooMany = (parts.stem && (usage.stems[parts.stem] || 0) >= 2) ||
            (parts.form && (usage.forms[parts.form] || 0) >= 2);
        if (tooMany) {
            let oldName = clan.name;
            let replacement = _npcClanPickDiverseName(world, clan.id, oldName);
            if (replacement) {
                clan.name = replacement;
                world.retiredNames = Array.from(new Set((world.retiredNames || []).concat(oldName))).slice(-500);
                changed = true;
            }
        }
        prior.clans.push(clan);
    });
    return changed;
}

function _npcClanNamesNeedDiversify(world) {
    if (!world || !Array.isArray(world.clans)) return false;
    let prior = { clans:[] };
    for (let clan of world.clans) {
        if (!clan || !clan.name) continue;
        let parts = _npcClanNameParts(clan.name);
        let usage = _npcClanNameUsage(prior, null);
        if ((parts.stem && (usage.stems[parts.stem] || 0) >= 2) ||
            (parts.form && (usage.forms[parts.form] || 0) >= 2)) return true;
        prior.clans.push(clan);
    }
    return false;
}

function _npcClanEnsureWorldData(world, mode) {
    let changed = false;
    if (!world || typeof world !== 'object') return changed;
    if (!Array.isArray(world.clans)) { world.clans = []; changed = true; }
    if (!world.memberships || typeof world.memberships !== 'object' || Array.isArray(world.memberships)) { world.memberships = {}; changed = true; }
    if (!world.castleOwners || typeof world.castleOwners !== 'object') {
        world.castleOwners = { kent:null, windwood:null, heine:null };
        changed = true;
    }
    if (!Array.isArray(world.retiredNames)) { world.retiredNames = []; changed = true; }
    let clanIds = new Set();
    world.clans = world.clans.filter(c => {
        if (!c || !c.id || !c.name || clanIds.has(c.id)) { changed = true; return false; }
        clanIds.add(c.id);
        if (!c.leader || !c.leader.n) {
            c.leader = _npcClanNewLeader(world);
            changed = true;
        }
        let rec = world.memberships[c.leader.n];
        if (!rec || rec.clanId !== c.id || !rec.leader) {
            world.memberships[c.leader.n] = {
                clanId:c.id,
                leader:true,
                avatar:c.leader.avatar,
                alignmentValue:c.leader.alignmentValue,
                levelOffset:c.leader.levelOffset,
                assignedAt:Date.now()
            };
            changed = true;
        }
        return true;
    }).slice(0, NPC_CLAN_WORLD_COUNT);
    while (world.clans.length < NPC_CLAN_WORLD_COUNT) {
        _npcClanCreateOne(world, mode);
        changed = true;
    }
    if (_npcClanDiversifyNames(world)) changed = true;
    clanIds = new Set(world.clans.map(c => c.id));
    Object.keys(world.memberships).forEach(name => {
        let rec = world.memberships[name];
        if (rec && rec.clanId && !clanIds.has(rec.clanId)) { delete world.memberships[name]; changed = true; }
    });
    Object.keys(CLAN_CASTLE_NAMES).forEach(city => {
        let id = world.castleOwners[city];
        if (id && !clanIds.has(id)) { world.castleOwners[city] = null; changed = true; }
        else if (!Object.prototype.hasOwnProperty.call(world.castleOwners, city)) { world.castleOwners[city] = null; changed = true; }
    });
    if (!world.lastHateDecayAt) { world.lastHateDecayAt = Date.now(); changed = true; }
    return changed;
}


let _npcClanReadyWorld = null;
function _npcClanWorldReady(p) {
    let st = _clanPeekState(), world = st && st.npcWorlds && st.npcWorlds[clanModeKey(p || player)];
    if (!world || !world.clans || world.clans.length !== NPC_CLAN_WORLD_COUNT) return false;
    if (world === _npcClanReadyWorld) return true;
    if (!world.clans.every(c => c && c.leader && c.leader.n) || _npcClanNamesNeedDiversify(world)) return false;
    _npcClanReadyWorld = world;
    return true;
}

function npcClanEnsureWorld(p) {
    let mode = clanModeKey(p || player);
    let preview = _clanReadState();
    let world = preview && preview.npcWorlds && preview.npcWorlds[mode];
    if (world && world.clans && world.clans.length === NPC_CLAN_WORLD_COUNT &&
        world.clans.every(c => c && c.leader && c.leader.n) &&
        !_npcClanNamesNeedDiversify(world)) { _npcClanEnsureFresh = world; return world; }    
    let result = _clanWithLock(st => {
        let live = st.npcWorlds[mode];
        if (!live) {
            live = st.npcWorlds[mode] = _npcClanDefaultWorld();
        }
        _npcClanEnsureWorldData(live, mode);
        return { world:live };
    });
    return result && result.ok ? result.world : world;
}

let _npcClanEnsureFresh = null;    
function npcClanGetWorld(p) {
    _npcClanEnsureFresh = null;
    let _ew = npcClanEnsureWorld(p || player);
    if (_ew && _ew === _npcClanEnsureFresh) { _npcClanEnsureFresh = null; return _ew; }    
    _npcClanEnsureFresh = null;
    let st = _clanReadState();
    return st && st.npcWorlds ? st.npcWorlds[clanModeKey(p || player)] : null;
}

function _npcClanById(world, clanId) {
    return world && Array.isArray(world.clans) ? world.clans.find(c => c && c.id === clanId) || null : null;
}

function npcClanGetById(clanId, p) {
    return _npcClanById(npcClanGetWorld(p || player), clanId);
}

function npcClanSocialRoster(p) {
    let world = npcClanGetWorld(p || player);
    if (!world || !world.memberships) return [];
    return Object.keys(world.memberships).map(name => {
        let rec = world.memberships[name];
        if (!rec) return null;
        let clan = rec.clanId ? _npcClanById(world, rec.clanId) : null;
        return {
            n:String(name).slice(0, 24),
            avatar:rec.avatar || '\u7537\u6230\u58eb',
            alignmentValue:rec.alignmentValue,
            levelOffset:rec.levelOffset,
            clanId:clan ? clan.id : null,
            clanName:clan ? clan.name : '',
            clanLeader:!!(clan && rec.leader),
            clanConflict:!!(clan && (clan.hostile || clan.war)),
            assignedAt:Math.max(0, Number(rec.assignedAt) || 0)
        };
    }).filter(Boolean);
}

function _npcClanWarRemainingMs(clan, now) {
    if (!clan || !clan.war) return 0;
    let startedAt = Math.max(0, Math.floor(Number(clan.warStartedAt) || 0));
    if (!startedAt) return 0;
    return Math.max(0, startedAt + NPC_CLAN_WAR_MIN_MS - (Number(now) || Date.now()));
}

function npcClanHostileList(p) {
    let world = npcClanGetWorld(p || player);
    return world ? world.clans.filter(c => c && (c.hostile || c.war || (c.mercy && c.mercy.pending))) : [];
}

function _npcClanConflictSnapshot(world, at) {
    let playerIds = [];
    let npcIds = [];
    let mutualIds = [];
    (world && Array.isArray(world.clans) ? world.clans : []).forEach(clan => {
        if (!clan) return;
        if (clan.war) playerIds.push(clan.id);
        if (clan.hostile) npcIds.push(clan.id);
        if (clan.war && clan.hostile) mutualIds.push(clan.id);
    });
    return {
        at:Number(at) || Date.now(),
        ids:playerIds.slice(),
        playerIds:playerIds,
        npcIds:npcIds,
        mutualIds:mutualIds
    };
}

function npcClanWarIds(p) {
    let mode = clanModeKey(p || player);
    let cached = _npcClanWarCache[mode];
    let now = Date.now();
    if (cached && now - cached.at < 2000) return (cached.playerIds || cached.ids || []).slice();
    let world = npcClanGetWorld(p || player);
    cached = _npcClanWarCache[mode] = _npcClanConflictSnapshot(world, now);
    return cached.playerIds.slice();
}

function npcClanWarActive(p) {
    return npcClanWarIds(p || player).length > 0;
}

function npcClanEncounterProfile(p) {
    let mode = clanModeKey(p || player);
    let cached = _npcClanWarCache[mode];
    let now = Date.now();
    if (!cached || now - cached.at >= 2000 || !Array.isArray(cached.playerIds) ||
        !Array.isArray(cached.npcIds) || !Array.isArray(cached.mutualIds)) {
        cached = _npcClanWarCache[mode] = _npcClanConflictSnapshot(npcClanGetWorld(p || player), now);
    }
    let playerIds = cached.playerIds.slice();
    let npcIds = cached.npcIds.slice();
    let mutualIds = cached.mutualIds.slice();
    let mutualSet = new Set(mutualIds);
    let playerOnlyIds = playerIds.filter(id => !mutualSet.has(id));
    let npcOnlyIds = npcIds.filter(id => !mutualSet.has(id));
    let state = 'none';
    let clanIds = [];
    let chance = 0.01;
    let enemyClanChance = 0;
    if (mutualIds.length) {
        state = 'mutual';
        clanIds = mutualIds;
        chance = NPC_CLAN_MUTUAL_WILD_CHANCE;
        enemyClanChance = NPC_CLAN_WAR_ENCOUNTER_CHANCE;
    } else if (npcOnlyIds.length) {
        state = 'npc';
        clanIds = npcOnlyIds;
        enemyClanChance = 1;
    } else if (playerOnlyIds.length) {
        state = 'player';
        clanIds = playerOnlyIds;
        enemyClanChance = NPC_CLAN_PLAYER_WAR_ENCOUNTER_CHANCE;
    }
    return {
        active:state !== 'none',
        state:state,
        chance:chance,
        enemyClanChance:enemyClanChance,
        clanIds:clanIds,
        forcePvp:playerIds.length > 0,
        npcInitiated:npcIds.length > 0,
        hasMutual:mutualIds.length > 0,
        hasPlayerOnly:playerOnlyIds.length > 0,
        hasNpcOnly:npcOnlyIds.length > 0
    };
}

function _npcClanRandomDelay(min, max) {
    min = Math.max(0, Number(min) || 0);
    max = Math.max(min, Number(max) || min);
    return Math.floor(min + Math.random() * (max - min + 1));
}

function _npcClanDissolveLocked(world, clan, events, mode) {
    if (!world || !clan) return;
    let reason = _npcClanPick(NPC_CLAN_DISSOLVE_REASONS) || '\u6210\u54e1\u5404\u5954\u6771\u897f\uff0c\u8840\u76df\u6b63\u5f0f\u89e3\u6563\u3002';
    if (events) events.push({ type:'dissolve', name:clan.name, reason:reason });
    world.retiredNames = (world.retiredNames || []).filter(n => n !== clan.name).concat(clan.name).slice(-500);
    world.clans = world.clans.filter(c => c && c.id !== clan.id);
    Object.keys(world.memberships || {}).forEach(name => {
        if (world.memberships[name] && world.memberships[name].clanId === clan.id) delete world.memberships[name];
    });
    Object.keys(CLAN_CASTLE_NAMES).forEach(city => {
        if (world.castleOwners[city] === clan.id) world.castleOwners[city] = null;
    });
    _npcClanCreateOne(world, mode);
}

function _npcClanApplyMoraleLocked(world, clan, delta, events, mode) {
    if (!clan || !delta) return clan;
    let before = clan.morale;
    clan.morale = Math.max(0, Math.min(NPC_CLAN_MORALE_MAX, clan.morale + Math.trunc(delta)));
    if (clan.morale <= 0) {
        _npcClanDissolveLocked(world, clan, events, mode);
        return null;
    }
    if (before >= 100 && clan.morale < 100 && !clan.mercyUsed) {
        clan.mercyUsed = true;
        clan.hatred = 0;
        clan.hostile = false;
        clan.counterWarChance = 0;
        clan.mercy = {
            pending:true,
            nextAt:Date.now() + _npcClanRandomDelay(60 * 1000, 5 * 60 * 1000)
        };
        if (events) events.push({ type:'mercy', id:clan.id, name:clan.name });
    }
    return clan;
}

function _npcClanApplyHatredLocked(clan, delta) {
    if (!clan || !delta) return;
    clan.hatred = Math.max(0, Math.min(NPC_CLAN_HATRED_MAX, clan.hatred + Math.trunc(delta)));
    if (clan.hatred >= 50) {
        clan.known = true;
        clan.hostile = true;
        clan.counterWarChance = 0;
    }
}


function npcClanAdjustHatred(clanId, delta, p) {
    let role = p || (typeof player !== 'undefined' ? player : null);
    let amount = Math.trunc(Number(delta) || 0);
    if (!clanId || !amount || !role || !role.cls) return { ok:false, missing:true };
    let mode = clanModeKey(role);
    npcClanEnsureWorld(role);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, String(clanId));
        if (!clan) return { commit:false, missing:true };
        let before = clan.hatred;
        _npcClanApplyHatredLocked(clan, amount);
        return { hatred:clan.hatred, changed:clan.hatred !== before };
    });
    if (result && result.ok) delete _npcClanWarCache[mode];
    return result;
}

function npcClanAdjustMorale(clanId, delta, p) {
    let role = p || (typeof player !== 'undefined' ? player : null);
    let amount = Math.trunc(Number(delta) || 0);
    if (!clanId || !amount || !role || !role.cls) return { ok:false, missing:true };
    let mode = clanModeKey(role);
    let events = [];
    npcClanEnsureWorld(role);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, String(clanId));
        if (!clan) return { commit:false, missing:true };
        let before = clan.morale;
        clan = _npcClanApplyMoraleLocked(world, clan, amount, events, mode);
        return { morale:clan ? clan.morale : 0, changed:!clan || clan.morale !== before };
    });
    if (result && result.ok) {
        delete _npcClanWarCache[mode];
        _npcClanEventLog(events);
    }
    return result;
}

function npcClanPrivateDiplomacy(clanId, action, p) {
    let role = p || (typeof player !== 'undefined' ? player : null);
    if (!clanId || !role || !role.cls) return { ok:false, error:'\u76ee\u524d\u7121\u6cd5\u8207\u5c0d\u65b9\u4ea4\u6d89\u3002' };
    if (!clanGetModeInfo(role)) return { ok:false, error:'\u52a0\u5165\u8840\u76df\u5f8c\uff0c\u624d\u80fd\u4ee3\u8868\u6211\u65b9\u8207 NPC \u8840\u76df\u76df\u4e3b\u4ea4\u6d89\u3002' };
    if (action !== 'peace' && action !== 'taunt') return { ok:false, error:'\u7121\u6548\u7684\u4ea4\u6d89\u5167\u5bb9\u3002' };
    let mode = clanModeKey(role);
    let now = Date.now();
    npcClanEnsureWorld(role);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, String(clanId));
        if (!clan || !clan.leader) return { commit:false, error:'\u8a72\u8840\u76df\u5df2\u4e0d\u5b58\u5728\u3002' };
        let elapsed = now - Math.max(0, Number(clan.privateDiplomacyAt) || 0);
        if (elapsed < NPC_CLAN_PRIVATE_DIPLOMACY_COOLDOWN_MS) {
            let seconds = Math.ceil((NPC_CLAN_PRIVATE_DIPLOMACY_COOLDOWN_MS - elapsed) / 1000);
            return { commit:false, cooldown:true, error:`\u5c0d\u65b9\u66ab\u6642\u4e0d\u60f3\u518d\u8ac7\uff0c\u8acb\u65bc ${seconds} \u79d2\u5f8c\u518d\u8a66\u3002` };
        }
        clan.privateDiplomacyAt = now;
        if (action === 'taunt') {
            _npcClanApplyHatredLocked(clan, 8 + Math.floor(Math.random() * 8));
            return {
                accepted:false,
                raised:true,
                clanName:clan.name,
                leaderName:clan.leader.n,
                reply:_npcClanPick([
                    '\u5f88\u597d\uff0c\u9019\u53e5\u8a71\u6211\u6703\u8f49\u544a\u5168\u76df\u3002',
                    '\u53e3\u6c23\u4e0d\u5c0f\uff0c\u91ce\u5916\u6700\u597d\u5225\u8b93\u6211\u5011\u9047\u5230\u3002',
                    '\u8ac7\u4e0d\u650f\u5c31\u5225\u8ac7\uff0c\u4f60\u7684\u540d\u5b57\u6211\u5011\u8a18\u4f4f\u4e86\u3002',
                    '\u6562\u9019\u6a23\u8ddf\u6211\u8aaa\u8a71\uff0c\u5c31\u6e96\u5099\u627f\u53d7\u5f8c\u679c\u3002'
                ])
            };
        }
        let moraleRatio = Math.max(0, Math.min(1, clan.morale / NPC_CLAN_MORALE_MAX));
        let hatredRatio = Math.max(0, Math.min(1, clan.hatred / NPC_CLAN_HATRED_MAX));
        let acceptChance = clan.mercy && clan.mercy.pending
            ? 0.95
            : Math.max(0.08, Math.min(0.82, 0.82 - moraleRatio * 0.58 - hatredRatio * 0.16));
        if (Math.random() < acceptChance) {
            _npcClanApplyHatredLocked(clan, -(8 + Math.floor(Math.random() * 8)));
            return {
                accepted:true,
                raised:false,
                clanName:clan.name,
                leaderName:clan.leader.n,
                reply:_npcClanPick([
                    '\u6211\u53ef\u4ee5\u7d04\u675f\u76df\u54e1\uff0c\u4f46\u4f60\u5011\u4e5f\u5225\u518d\u6311\u4e8b\u3002',
                    '\u9019\u6b21\u5148\u5230\u6b64\u70ba\u6b62\uff0c\u5f8c\u9762\u770b\u4f60\u5011\u7684\u884c\u52d5\u3002',
                    '\u6211\u63a5\u53d7\u4f60\u7684\u8aaa\u6cd5\uff0c\u5148\u8b93\u96d9\u65b9\u51b7\u975c\u3002',
                    '\u53ef\u4ee5\u8ac7\uff0c\u4f46\u5225\u628a\u6211\u5011\u7684\u9000\u8b93\u7576\u6210\u8edf\u5f31\u3002'
                ])
            };
        }
        let raised = Math.random() < (0.25 + moraleRatio * 0.55);
        if (raised) _npcClanApplyHatredLocked(clan, 3 + Math.floor(Math.random() * 5));
        return {
            accepted:false,
            raised:raised,
            clanName:clan.name,
            leaderName:clan.leader.n,
            reply:raised
                ? _npcClanPick([
                    '\u73fe\u5728\u624d\u60f3\u8ac7\uff1f\u6211\u5011\u5360\u4e0a\u98a8\uff0c\u6c92\u5fc5\u8981\u807d\u4f60\u7684\u3002',
                    '\u4f60\u628a\u8ac7\u548c\u7576\u6210\u6c42\u9952\u5c31\u884c\uff0c\u6211\u5011\u4e0d\u63a5\u53d7\u3002',
                    '\u5148\u524d\u7684\u5e33\u9084\u6c92\u7b97\u5b8c\uff0c\u9019\u53e5\u8a71\u53ea\u6703\u8b93\u6211\u5011\u66f4\u706b\u3002',
                    '\u58eb\u6c23\u6b63\u65fa\uff0c\u4f60\u6c92\u6709\u8cc7\u683c\u958b\u689d\u4ef6\u3002'
                ])
                : _npcClanPick([
                    '\u6211\u66ab\u6642\u4e0d\u63a5\u53d7\uff0c\u7b49\u4f60\u62ff\u51fa\u8aa0\u610f\u518d\u8aaa\u3002',
                    '\u73fe\u5728\u8ac7\u9019\u500b\u592a\u65e9\uff0c\u4e4b\u5f8c\u518d\u770b\u3002',
                    '\u4f60\u7684\u8a71\u6211\u807d\u5230\u4e86\uff0c\u4f46\u6211\u5011\u9084\u4e0d\u6253\u7b97\u505c\u624b\u3002',
                    '\u5148\u8b93\u6211\u770b\u770b\u4f60\u5011\u63a5\u4e0b\u4f86\u600e\u9ebc\u505a\u3002'
                ])
        };
    });
    if (result && result.ok) delete _npcClanWarCache[mode];
    return result;
}

function _npcClanEventLog(events) {
    (events || []).forEach(event => {
        if (!event) return;
        if (event.type === 'dissolve' && typeof logSys === 'function') {
            logSys(`<span class="text-cyan-300 font-bold">\u3010\u4e16\u754c\u983b\u9053\u3011</span><span class="text-slate-200">\u8840\u76df\u300c${clanEsc(event.name)}\u300d\u5ba3\u5e03\u89e3\u6563\uff1a${clanEsc(event.reason)}</span>`);
        } else if (event.type === 'mercy' && typeof logSys === 'function') {
            logSys(`<span class="text-amber-300">NPC \u8840\u76df\u300c${clanEsc(event.name)}\u300d\u5df2\u5931\u53bb\u6230\u610f\uff0c\u4e3b\u52d5\u89e3\u9664\u6575\u5c0d\u3002</span>`);
        }
    });
}

function _npcClanApplyAssignment(entry, assignment) {
    if (!entry || !assignment) return entry;
    entry.n = assignment.n;
    entry.avatar = assignment.avatar;
    entry.alignmentValue = assignment.alignmentValue;
    entry.levelOffset = assignment.levelOffset;
    entry.clanId = assignment.clanId || null;
    entry.clanName = assignment.clanName || '';
    entry.clanLeader = !!assignment.clanLeader;
    entry.clanAtWar = !!assignment.clanAtWar;
    entry.clanConflict = !!assignment.clanConflict;
    entry.clanHasCastle = !!assignment.clanHasCastle;
    entry._npcClanAssigned = true;
    return entry;
}

function npcClanAssignOpponent(entry, opts) {
    if (!entry || !entry.n || typeof player === 'undefined' || !player || !player.cls) return entry;
    opts = opts || {};
    let mode = clanModeKey(player);
    if (!_npcClanWorldReady(player)) npcClanEnsureWorld(player);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode] || (st.npcWorlds[mode] = _npcClanDefaultWorld());
        _npcClanEnsureWorldData(world, mode);
        let name = String(entry.n).slice(0, 24);
        let rec = world.memberships[name] || null;
        let forceClanId = opts.forceClanId && _npcClanById(world, opts.forceClanId) ? opts.forceClanId : null;
        let desiredClan = null;
        let contextualPick = false;
        if (forceClanId) {
            desiredClan = _npcClanById(world, forceClanId);
            contextualPick = true;
        } else if (opts.defenderClanId && _npcClanById(world, opts.defenderClanId)) {
            let defenderChance = Number.isFinite(Number(opts.defenderChance)) ? Number(opts.defenderChance) : 0.5;
            if (Math.random() < defenderChance) desiredClan = _npcClanById(world, opts.defenderClanId);
            contextualPick = true;
        } else if (opts.warEncounter) {
            let requestedIds = Array.isArray(opts.encounterClanIds)
                ? new Set(opts.encounterClanIds.map(String))
                : null;
            let wars = world.clans.filter(c => c && (requestedIds ? requestedIds.has(c.id) : c.war));
            let encounterChance = Number(opts.enemyClanChance);
            if (!Number.isFinite(encounterChance)) encounterChance = NPC_CLAN_WAR_ENCOUNTER_CHANCE;
            encounterChance = Math.max(0, Math.min(1, encounterChance));
            if (wars.length && Math.random() < encounterChance) desiredClan = _npcClanPick(wars);
            contextualPick = wars.length > 0;
        }
        if (!contextualPick && rec) {
            let clan = rec.clanId ? _npcClanById(world, rec.clanId) : null;
            return {
                assignment:{
                    n:name,
                    avatar:rec.avatar,
                    alignmentValue:rec.alignmentValue,
                    levelOffset:rec.levelOffset,
                    clanId:clan ? clan.id : null,
                    clanName:clan ? clan.name : '',
                    clanLeader:!!rec.leader && !!clan,
                    clanAtWar:!!(clan && clan.war),
                    clanConflict:!!(clan && (clan.hostile || clan.war)),
                    clanHasCastle:!!(clan && Object.values(world.castleOwners || {}).includes(clan.id))
                }
            };
        }
        let chosen = desiredClan;
        if (!contextualPick && Math.random() < NPC_CLAN_DEFAULT_MEMBER_CHANCE) chosen = _npcClanPick(world.clans);
        let desiredClanId = chosen ? chosen.id : null;
        if (contextualPick && (!rec || (rec.clanId || null) !== desiredClanId)) {
            rec = null;
            if (chosen && !opts.noLeader && Math.random() < 0.08 &&
                chosen.leader && !(opts.onFieldNames || []).includes(chosen.leader.n)) {
                name = chosen.leader.n;
                rec = world.memberships[name] || null;
            }
            if (!rec) {
                let knownNames = Object.keys(world.memberships).filter(candidate => {
                    let known = world.memberships[candidate];
                    return known && (known.clanId || null) === desiredClanId && !known.leader &&
                        !(opts.onFieldNames || []).includes(candidate);
                });
                if (knownNames.length) {
                    name = _npcClanPick(knownNames);
                    rec = world.memberships[name];
                }
            }
            if (!rec) {
                for (let tries = 0; tries < 100; tries++) {
                    let candidate = typeof pvpRandomName === 'function' ? pvpRandomName() : ('\u73a9\u5bb6' + Math.floor(Math.random() * 99999));
                    if (!world.memberships[candidate] && !(opts.onFieldNames || []).includes(candidate)) {
                        name = candidate;
                        break;
                    }
                }
            }
        }
        if (!contextualPick && chosen && !opts.noLeader && Math.random() < 0.08 &&
            chosen.leader && !(opts.onFieldNames || []).includes(chosen.leader.n)) {
            name = chosen.leader.n;
            rec = world.memberships[name];
        }
        if (!rec) {
            rec = {
                clanId:chosen ? chosen.id : null,
                leader:false,
                avatar:(typeof TROLL_CLASS_BY_AVATAR !== 'undefined' && TROLL_CLASS_BY_AVATAR[entry.avatar]) ? entry.avatar : '\u7537\u6230\u58eb',
                alignmentValue:typeof pvpClampAlignment === 'function' ? pvpClampAlignment(entry.alignmentValue) : Math.max(-32767, Math.min(32767, Math.round(Number(entry.alignmentValue) || 0))),
                levelOffset:Math.max(-10, Math.min(10, Math.round(Number(entry.levelOffset) || 0))),
                assignedAt:Date.now()
            };
            world.memberships[name] = rec;
        }
        let clan = rec.clanId ? _npcClanById(world, rec.clanId) : null;
        return {
            assignment:{
                n:name,
                avatar:rec.avatar,
                alignmentValue:rec.alignmentValue,
                levelOffset:rec.levelOffset,
                clanId:clan ? clan.id : null,
                clanName:clan ? clan.name : '',
                clanLeader:!!rec.leader && !!clan,
                clanAtWar:!!(clan && clan.war),
                clanConflict:!!(clan && (clan.hostile || clan.war)),
                clanHasCastle:!!(clan && Object.values(world.castleOwners || {}).includes(clan.id))
            }
        };
    });
    if (result && result.ok && result.assignment) return _npcClanApplyAssignment(entry, result.assignment);
    if (opts.forceClanId) {
        let clan = npcClanGetById(opts.forceClanId, player);
        if (clan) {
            entry.clanId = clan.id;
            entry.clanName = clan.name;
            entry.clanLeader = false;
            entry.clanAtWar = !!clan.war;
            entry.clanConflict = !!(clan.hostile || clan.war);
            let world = npcClanGetWorld(player);
            entry.clanHasCastle = !!(world && Object.values(world.castleOwners || {}).includes(clan.id));
            entry._npcClanAssigned = true;
        }
    }
    return entry;
}

function npcClanUpdateMemberAlignment(name, alignmentValue, p) {
    if (!name || !p || !p.cls) return false;
    let key = String(name).slice(0, 24);
    let value = typeof pvpClampAlignment === 'function'
        ? pvpClampAlignment(alignmentValue)
        : Math.max(-32767, Math.min(32767, Math.round(Number(alignmentValue) || 0)));
    let mode = clanModeKey(p);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode] || (st.npcWorlds[mode] = _npcClanDefaultWorld());
        _npcClanEnsureWorldData(world, mode);
        let rec = world.memberships[key];
        if (!rec) return { commit:false, missing:true };
        rec.alignmentValue = value;
        if (rec.leader && rec.clanId) {
            let clan = _npcClanById(world, rec.clanId);
            if (clan && clan.leader && clan.leader.n === key) clan.leader.alignmentValue = value;
        }
        return { alignmentValue:value };
    });
    return !!(result && result.ok);
}

function npcClanCreateGroupBattleOpponent(clanId) {
    let entry = typeof pvpCreateRandomOpponent === 'function'
        ? pvpCreateRandomOpponent(null, { skipClanAssign:true })
        : { n:'\u6575\u76df\u73a9\u5bb6', avatar:'\u7537\u6230\u58eb', alignmentValue:0, levelOffset:0, pvpRandom:true };
    entry._npcClanBattle = true;
    return npcClanAssignOpponent(entry, { forceClanId:clanId, noLeader:false });
}

function npcClanCastleDefender(city, p) {
    let world = npcClanGetWorld(p || player);
    let id = world && world.castleOwners ? world.castleOwners[city] : null;
    return id ? _npcClanById(world, id) : null;
}

function npcClanSiegeDefenderId() {
    if (!player || !player.siege || !player.siege.active) return null;
    let id = player.siege.npcDefenderClanId;
    return id && npcClanGetById(id, player) ? id : null;
}

function npcClanSiegeRespawnMultiplier() {
    return npcClanSiegeDefenderId() ? 0.5 : 1;
}

function npcClanOnSiegeResult(city, result, defenderClanId) {
    if (!player || !player.cls) return { ok:false };
    let mode = clanModeKey(player);
    let events = [];
    let outcome = _clanWithLock(st => {
        let world = st.npcWorlds[mode] || (st.npcWorlds[mode] = _npcClanDefaultWorld());
        _npcClanEnsureWorldData(world, mode);
        let defender = _npcClanById(world, defenderClanId);
        if (result === 'lose') {
            if (defender) _npcClanApplyMoraleLocked(world, defender, 100, events, mode);
            return {};
        }
        if (result !== 'win') return {};
        if (defender) _npcClanApplyMoraleLocked(world, defender, -300, events, mode);
        world.castleOwners[city] = null;
        let otherCities = Object.keys(CLAN_CASTLE_NAMES).filter(key => key !== city);
        let picks = _npcClanShuffle(world.clans.filter(clan => clan && (!defender || clan.id !== defender.id))).slice(0, otherCities.length);
        otherCities.forEach((otherCity, index) => {
            let clan = picks[index];
            world.castleOwners[otherCity] = clan ? clan.id : null;
            if (clan) _npcClanApplyMoraleLocked(world, clan, 200, events, mode);
        });
        return {};
    });
    if (outcome && outcome.ok) _npcClanEventLog(events);
    return outcome;
}

function npcClanOnNpcKilled(mob) {
    if (!mob || !mob._npcClanId || !player || !player.cls) return;
    let mode = clanModeKey(player);
    let events = [];
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, mob._npcClanId);
        if (!clan) return { commit:false, missing:true };
        let clanName = clan.name;
        let atWar = !!clan.war;
        let counterDeclared = false;
        let leaderKill = atWar && !!mob._npcClanLeader;
        let impact = leaderKill ? 10 : 1;
        _npcClanApplyHatredLocked(clan, impact);
        if (atWar && !clan.hostile) {
            clan.counterWarChance = Math.min(1, Math.max(0, Number(clan.counterWarChance) || 0) + NPC_CLAN_COUNTER_WAR_STEP);
            if (Math.random() < clan.counterWarChance) {
                clan.known = true;
                clan.hostile = true;
                clan.counterWarChance = 0;
                counterDeclared = true;
            }
        }
        if (atWar) clan = _npcClanApplyMoraleLocked(world, clan, -impact, events, mode);
        return { clanAlive:!!clan, clanWar:!!(clan && clan.war), wasWar:atWar, counterDeclared:!!clan && counterDeclared, clanName:clanName };
    });
    if (result && result.ok) {
        mob._npcClanWarKill = !!result.wasWar;
        _npcClanEventLog(events);
        if (result.counterDeclared && typeof logSys === 'function') {
            logSys(`<span class="text-red-400 font-bold">NPC \u8840\u76df\u300c${clanEsc(result.clanName)}\u300d\u5c0d\u4f60\u7684\u8840\u76df\u5ba3\u6230\uff0c\u96d9\u65b9\u9032\u5165\u4e92\u5ba3\u72c0\u614b\uff01</span>`);
        }
    }
    let battle = mapState && mapState.npcClanBattle;
    if (battle && battle.clanId === mob._npcClanId) {
        battle.kills = Math.max(0, Number(battle.kills) || 0) + 1;
        if (battle.kills >= battle.target) npcClanGroupBattleEnd('victory');
        else if (!result || !result.ok || !result.clanAlive || !result.clanWar) npcClanGroupBattleEnd('retreat');
    }
}

function npcClanOnPlayerKilledBy(killers) {
    if (!Array.isArray(killers) || !killers.length || !player || !player.cls) return;
    let ids = Array.from(new Set(killers.map(m => m && m._npcClanId).filter(Boolean)));
    if (!ids.length) return;
    let mode = clanModeKey(player);
    let hasPlayerClan = !!clanGetModeInfo(player);
    let playerIsLeader = hasPlayerClan && typeof clanIsLeaderRole === 'function' && clanIsLeaderRole(player);
    let events = [];
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        if (!world) return { commit:false };
        ids.forEach(id => {
            let clan = _npcClanById(world, id);
            if (clan) {
                if (hasPlayerClan) clan.known = true;
                _npcClanApplyHatredLocked(clan, -1);
                if (hasPlayerClan) _npcClanApplyMoraleLocked(world, clan, playerIsLeader ? 10 : 1, events, mode);
            }
        });
        return {};
    });
    if (result && result.ok) {
        delete _npcClanWarCache[mode];
        _npcClanEventLog(events);
    }
}

function npcClanKillIgnoresAlignment(mob) {
    if (!mob || !mob._npcClanId) return false;
    let clan = npcClanGetById(mob._npcClanId, player);
    return !!(mob._npcClanBattle || mob._npcClanWarKill || (clan && clan.war));
}

function npcClanGroupBattleActive() {
    let battle = mapState && mapState.npcClanBattle;
    return !!(battle && battle.map === mapState.current && npcClanGetById(battle.clanId, player));
}

function npcClanGroupBattleFill() {
    if (!npcClanGroupBattleActive() || mapState._npcClanBattleFilling) return;
    mapState._npcClanBattleFilling = true;
    try {
        let slots = typeof backSlotsActive === 'function' && backSlotsActive() ? 5 : 3;
        for (let i = 0; i < slots; i++) {
            if (!mapState.mobs[i]) spawnMob(i);
        }
    } finally {
        mapState._npcClanBattleFilling = false;
    }
}

function npcClanGroupBattleEnd(reason) {
    let battle = mapState && mapState.npcClanBattle;
    if (!battle) return;
    let name = battle.clanName || '';
    if (reason === 'leave' && battle.clanId && typeof clanGetModeInfo === 'function' && clanGetModeInfo(player)) {
        npcClanAdjustMorale(battle.clanId, NPC_CLAN_GROUP_ESCAPE_MORALE, player);
    }
    mapState.npcClanBattle = null;
    for (let i = 0; i < mapState.mobs.length; i++) {
        let mob = mapState.mobs[i];
        if (mob && mob._npcClanBattle) mapState.mobs[i] = null;
    }
    let nowT = typeof state !== 'undefined' ? state.ticks : 0;
    mapState.spawnAt = mapState.mobs.map(m => m ? null : nowT + 50);
    mapState.targetIdx = -1;
    if (reason === 'victory' && typeof logSys === 'function') {
        logSys(`<span class="text-emerald-300 font-bold">\u4f60\u64ca\u9000\u4e86\u300c${clanEsc(name)}\u300d\u7684\u5718\u6230\u90e8\u968a\uff0c\u72e9\u7375\u5340\u6062\u5fa9\u5e73\u975c\u3002</span>`);
    } else if (reason === 'retreat' && typeof logSys === 'function') {
        logSys(`<span class="text-amber-300">\u300c${clanEsc(name)}\u300d\u5931\u53bb\u6230\u610f\uff0c\u5718\u6230\u90e8\u968a\u64a4\u96e2\u4e86\u3002</span>`);
    } else if (reason === 'leave' && typeof logSys === 'function') {
        logSys(`<span class="text-amber-300">\u4f60\u64a4\u96e2\u4e86\u8207\u300c${clanEsc(name)}\u300d\u7684\u5718\u6230\uff0c\u5c0d\u65b9\u8840\u76df\u58eb\u6c23\u4e0a\u5347\u3002</span>`);
    }
    if (typeof renderMobs === 'function') renderMobs();
}

function npcClanOnLeaveBattleArea(escaped) {
    if (mapState && mapState.npcClanBattle) npcClanGroupBattleEnd(escaped === false ? 'cancel' : 'leave');
    if (typeof wcMassTauntOnLeaveBattleArea === 'function') wcMassTauntOnLeaveBattleArea();
}

function npcClanMaybeStartGroupBattle(mob) {
    if (!mob || mob.boss || mob.trollPlayer || mob.race === '\u5efa\u7bc9' || mob.race === '\u8840\u76df' ||
        !mapState || !mapState.current || mapState.current.startsWith('town_') ||
        (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) ||
        (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[mapState.current]) ||
        (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.includes(mapState.current)) ||
        npcClanGroupBattleActive()) return false;
    
    
    if (Math.random() >= NPC_CLAN_GROUP_CHANCE) return false;
    let world = npcClanGetWorld(player);
    let candidates = world ? world.clans.filter(c => c && c.war && c.hatred > 80) : [];
    if (!candidates.length) return false;
    let clan = _npcClanPick(candidates);
    mapState.npcClanBattle = {
        clanId:clan.id,
        clanName:clan.name,
        map:mapState.current,
        kills:0,
        target:20 + Math.floor(Math.random() * 31),
        startedAt:Date.now()
    };
    for (let i = 0; i < mapState.mobs.length; i++) {
        let live = mapState.mobs[i];
        if (live && !live.boss) mapState.mobs[i] = null;
    }
    mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1;
    if (typeof logSys === 'function') {
        logSys(`<span class="text-red-400 font-bold">\u300c${clanEsc(clan.name)}\u300d\u767c\u52d5\u5718\u6230\uff01</span>\u64ca\u9000 ${mapState.npcClanBattle.target} \u540d\u6575\u76df\u73a9\u5bb6\uff0c\u6216\u96e2\u958b\u6b64\u5340\u57df\u5373\u53ef\u7d50\u675f\u3002`);
    }
    npcClanGroupBattleFill();
    return true;
}

function npcClanSetWar(clanId, on) {
    if (!player || player.cls !== 'royal') { alert('\u53ea\u6709\u738b\u65cf\u53ef\u4ee5\u5c0d NPC \u8840\u76df\u5ba3\u6230\u6216\u505c\u6b62\u5ba3\u6230\u3002'); return; }
    if (!clanGetModeInfo(player)) { alert('\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002'); return; }
    let mode = clanModeKey(player);
    let now = Date.now();
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, clanId);
        if (!clan) return { commit:false, error:'\u8a72 NPC \u8840\u76df\u5df2\u4e0d\u5b58\u5728\u3002' };
        if (on) {
            clan.known = true;   
            if (!clan.war) {
                clan.war = true;
                clan.warStartedAt = now;
                clan.counterWarChance = 0;
            }
            clan.mercy = null;
        } else {
            let remaining = _npcClanWarRemainingMs(clan, now);
            if (remaining > 0) {
                return { commit:false, error:`\u5ba3\u6230\u5f8c\u5fc5\u9808\u7dad\u6301 24 \u5c0f\u6642\uff0c\u5c1a\u9700 ${_npcClanWarRemainingText(remaining)}\u624d\u80fd\u505c\u6b62\u5ba3\u6230\u3002` };
            }
            clan.war = false;
            clan.warStartedAt = 0;
            clan.counterWarChance = 0;
            clan.mercy = null;
        }
        return { name:clan.name, npcHostile:!!clan.hostile };
    });
    if (!result.ok) { alert(result.error || '\u5ba3\u6230\u72c0\u614b\u66f4\u65b0\u5931\u6557\u3002'); return; }
    if (on) {
        player.pvpOn = true;
        if (typeof logSys === 'function') logSys(`<span class="text-red-400 font-bold">\u4f60\u5c0d NPC \u8840\u76df\u300c${clanEsc(result.name)}\u300d\u5ba3\u6230\uff01${result.npcHostile ? '\u96d9\u65b9\u9032\u5165\u4e92\u5ba3\u72c0\u614b\uff0c' : ''}\u540c\u6a21\u5f0f\u89d2\u8272\u5f37\u5236\u9032\u5165 PVP\u3002</span>`);
    } else {
        if (mapState && mapState.npcClanBattle && mapState.npcClanBattle.clanId === clanId) npcClanGroupBattleEnd('retreat');
        if (typeof logSys === 'function') logSys(`<span class="text-emerald-300">\u4f60\u5df2\u505c\u6b62\u5c0d NPC \u8840\u76df\u300c${clanEsc(result.name)}\u300d\u5ba3\u6230\u3002${result.npcHostile ? '\u5c0d\u65b9\u4ecd\u7dad\u6301\u55ae\u65b9\u9762\u5ba3\u6230\u3002' : ''}</span>`);
    }
    if (typeof saveGame === 'function') saveGame();
    if (typeof renderPvpTab === 'function') renderPvpTab();
    renderClanTab();
}

function npcClanMercyAction(clanId, action) {
    if (!player || player.cls !== 'royal') { alert('\u53ea\u6709\u738b\u65cf\u53ef\u4ee5\u56de\u61c9 NPC \u8840\u76df\u76df\u4e3b\u3002'); return; }
    let mode = clanModeKey(player);
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        let clan = world && _npcClanById(world, clanId);
        if (!clan) return { commit:false, error:'\u8a72 NPC \u8840\u76df\u5df2\u4e0d\u5b58\u5728\u3002' };
        if (!clan.mercy || !clan.mercy.pending) return { commit:false, error:'\u9019\u6b21\u6c42\u9952\u5df2\u7d93\u5931\u6548\u3002' };
        if (action !== 'taunt') {
            let remaining = _npcClanWarRemainingMs(clan, Date.now());
            if (remaining > 0) return { commit:false, error:`\u5ba3\u6230\u672a\u6eff 24 \u5c0f\u6642\uff0c\u5c1a\u9700 ${_npcClanWarRemainingText(remaining)}\u624d\u80fd\u63a5\u53d7\u505c\u6230\u3002` };
        }
        clan.mercy = null;
        if (action === 'taunt') {
            clan.morale = Math.min(NPC_CLAN_MORALE_MAX, clan.morale + 200);
            clan.hatred = NPC_CLAN_HATRED_MAX;
            clan.known = true;
            clan.hostile = true;
            if (!clan.war) {
                clan.war = true;
                clan.warStartedAt = Date.now();
            }
            clan.counterWarChance = 0;
        } else {
            clan.hatred = 0;
            clan.hostile = false;
            clan.war = false;
            clan.warStartedAt = 0;
            clan.counterWarChance = 0;
        }
        return { name:clan.name, taunted:action === 'taunt' };
    });
    if (!result.ok) { alert(result.error || '\u56de\u61c9\u5931\u6557\u3002'); return; }
    if (result.taunted) {
        player.pvpOn = true;
        if (typeof logSys === 'function') logSys(`<span class="wander-chat-out">-&gt; [${clanEsc(result.name)}\u76df\u4e3b] ${clanEsc(_npcClanPick(NPC_CLAN_TAUNT_LINES))}</span>`);
        if (typeof logSys === 'function') logSys(`<span class="text-red-400 font-bold">\u5c0d\u65b9\u60f1\u7f9e\u6210\u6012\uff0c\u91cd\u65b0\u96c6\u7d50\u4e26\u6062\u5fa9\u6575\u5c0d\u3002</span>`);
    } else if (typeof logSys === 'function') {
        logSys(`<span class="text-emerald-300">\u4f60\u63a5\u53d7\u300c${clanEsc(result.name)}\u300d\u7684\u6c42\u548c\uff0c\u96d9\u65b9\u89e3\u9664\u6575\u5c0d\u3002</span>`);
    }
    if (typeof saveGame === 'function') saveGame();
    if (typeof renderPvpTab === 'function') renderPvpTab();
    renderClanTab();
}

function openNpcClanMercyMenu(clanId, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    let clan = npcClanGetById(clanId, player);
    if (!clan || !clan.mercy || !clan.mercy.pending) {
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u9019\u5247\u6c42\u9952\u79c1\u8a0a\u5df2\u7d93\u5931\u6548\u3002</span>');
        return;
    }
    if (player.cls !== 'royal') {
        if (typeof logSys === 'function') logSys('<span class="text-slate-400">\u53ea\u6709\u738b\u65cf\u89d2\u8272\u53ef\u4ee5\u4ee3\u8868\u8840\u76df\u56de\u61c9\u3002</span>');
        return;
    }
    let old = document.getElementById('npc-clan-mercy-menu');
    if (old) old.remove();
    let menu = document.createElement('div');
    menu.id = 'npc-clan-mercy-menu';
    menu.className = 'pvp-kill-whisper-menu';
    menu.innerHTML =
        `<div class="pvp-kill-whisper-heading">${clanEsc(clan.name)}\u76df\u4e3b\u6b63\u5728\u6c42\u548c</div>` +
        `<button type="button" onclick="npcClanMercyAction('${clanEsc(clan.id)}','taunt');this.parentElement.remove()">\u5632\u8af7\u5c0d\u65b9</button>` +
        `<button type="button" onclick="npcClanMercyAction('${clanEsc(clan.id)}','release');this.parentElement.remove()">\u89e3\u9664\u6575\u5c0d</button>`;
    document.body.appendChild(menu);
    let x = ev && Number.isFinite(ev.clientX) ? ev.clientX : window.innerWidth / 2;
    let y = ev && Number.isFinite(ev.clientY) ? ev.clientY : window.innerHeight / 2;
    let rect = menu.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(y + 8, window.innerHeight - rect.height - 8)) + 'px';
}

function _npcClanMercyWhisper(clan) {
    if (!clan || typeof logSys !== 'function') return;
    let name = clanEsc(clan.leader && clan.leader.n ? clan.leader.n : (clan.name + '\u76df\u4e3b'));
    let line = clanEsc(_npcClanPick(NPC_CLAN_MERCY_LINES));
    if (player && player.cls === 'royal') {
        logSys(`<span class="wander-chat-in"><button type="button" class="pvp-kill-whisper-name" onclick="openNpcClanMercyMenu('${clanEsc(clan.id)}',event)">[${name}]</button> ${line}</span>`);
    } else {
        logSys(`<span class="wander-chat-in"><span class="wander-chat-speaker">[${name}]</span> ${line}</span>`);
    }
}

function npcClanWorldTick() {
    if (!player || !player.cls) return;
    let mode = clanModeKey(player);
    npcClanEnsureWorld(player);
    let whispers = [];
    let now = Date.now();
    let result = _clanWithLock(st => {
        let world = st.npcWorlds[mode];
        if (!world) return { commit:false };
        let hours = Math.max(0, Math.floor((now - (world.lastHateDecayAt || now)) / NPC_CLAN_HATRED_DECAY_MS));
        let changed = false;
        if (hours > 0) {
            world.clans.forEach(clan => { clan.hatred = Math.max(0, clan.hatred - hours); });
            world.lastHateDecayAt += hours * NPC_CLAN_HATRED_DECAY_MS;
            changed = true;
        }
        world.clans.forEach(clan => {
            if (!clan.mercy || !clan.mercy.pending || now < clan.mercy.nextAt) return;
            whispers.push({ id:clan.id });
            clan.mercy.nextAt = now + _npcClanRandomDelay(NPC_CLAN_MERCY_MIN_MS, NPC_CLAN_MERCY_MAX_MS);
            changed = true;
        });
        if (!changed) return { commit:false, unchanged:true };
        return {};
    });
    if (npcClanWarActive(player)) player.pvpOn = true;
    whispers.forEach(item => {
        let clan = npcClanGetById(item.id, player);
        if (clan && clan.mercy && clan.mercy.pending) _npcClanMercyWhisper(clan);
    });
    if (result && result.ok && whispers.length && typeof saveGame === 'function') saveGame();
    let tab = document.getElementById('tab-clan');
    if (tab && !tab.classList.contains('hidden')) renderClanTab();
}

function clanLevelInfo(xp) {
    xp = Math.max(0, Math.floor(Number(xp) || 0));
    let level = 1, spent = 0;
    for (let i = 0; i < CLAN_LEVEL_COSTS.length; i++) {
        if (xp - spent < CLAN_LEVEL_COSTS[i]) break;
        spent += CLAN_LEVEL_COSTS[i];
        level++;
    }
    let next = level >= 10 ? 0 : CLAN_LEVEL_COSTS[level - 1];
    return { level:level, current:Math.max(0, xp - spent), next:next, total:xp };
}

function clanGetModeInfo(p) {
    let st = _clanPeekState();
    if (!st) return null;
    let info = st.modes[clanModeKey(p || player)];
    return info ? Object.assign({}, info, info.guards ? { guards:Object.assign({}, info.guards) } : null) : null;
}

function clanGetCastleCity(p) {
    let info = clanGetModeInfo(p || player);
    return info && info.castle ? info.castle : null;
}

function clanSetCastle(city) {
    if (!Object.prototype.hasOwnProperty.call(CLAN_CASTLE_NAMES, city)) return { ok:false, error:'\u7121\u6548\u7684\u57ce\u5821\u3002' };
    let mode = clanModeKey(player);
    return _clanWithLock(st => {
        let info = st.modes[mode];
        if (!info) return { commit:false, error:'\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        let previous = info.castle || null;
        info.castle = city;
        return { previous:previous, castle:city };
    });
}

let _clanScanCache = { mode:null, at:0, roles:null };

let _clanRoleParsed = {};
function _clanRoleRead(slot) {
    let raw = null; try { raw = _lsGet('lineage_idle_save_' + slot); } catch (e) { raw = null; }
    let c = _clanRoleParsed[slot];
    if (c && c.raw === raw) return c.p;
    let p = _roleReadSavePlayer(slot);
    _clanRoleParsed[slot] = { raw: raw, p: p };
    return p;
}
function clanScanRoles(mode) {
    mode = mode || clanModeKey(player);
    
    
    
    let now = Date.now();
    if (_clanScanCache.roles && _clanScanCache.mode === mode && now - _clanScanCache.at < 3000) return _clanScanCache.roles.slice();
    let byId = {};
    if (typeof _roleReadSavePlayer === 'function') {
        for (let slot = 1; slot <= SAVE_SLOT_MAX; slot++) {
            
            if (typeof currentSlot !== 'undefined' && slot === Number(currentSlot) && typeof player !== 'undefined' && player && player.cls && clanModeKey(player) === mode && clanRoleId(player)) continue;
            let p = _clanRoleRead(slot);
            if (!p || !p.cls || clanModeKey(p) !== mode) continue;
            let id = clanRoleId(p);
            if (id) byId[id] = { id:id, slot:slot, player:p };
        }
    }
    if (typeof player !== 'undefined' && player && player.cls && clanModeKey(player) === mode) {
        let id = clanRoleId(player);
        if (id) byId[id] = { id:id, slot:(typeof currentSlot === 'undefined' ? 0 : currentSlot), player:player };
    }
    let roles = Object.keys(byId).map(id => byId[id]).sort((a, b) => (a.slot || 99) - (b.slot || 99));
    _clanScanCache = { mode:mode, at:now, roles:roles };
    return roles.slice();
}

function clanLeaderRole(p) {
    let mode = clanModeKey(p || player);
    let info = clanGetModeInfo(p || player);
    if (!info) return null;
    return clanScanRoles(mode).find(r => r.id === info.leaderId && r.player && r.player.cls === 'royal') || null;
}

function clanHasFoundingRoyal(p) {
    return !!clanLeaderRole(p || player);
}


function clanIsLeaderRole(p) {
    if (!p || !p.cls) return false;
    let st = _clanReadState();
    let info = st && st.modes[clanModeKey(p)];
    return !!(info && info.leaderId && info.leaderId === clanRoleId(p));
}

function clanCanSiege(p) {
    return !!clanGetModeInfo(p || player) && clanHasFoundingRoyal(p || player);
}

function clanLeaderDisplayName(p) {
    let info = clanGetModeInfo(p || player);
    let role = clanLeaderRole(p || player);
    if (role && role.player && String(role.player.name || '').trim()) return String(role.player.name).trim();
    return info && info.faction === 'esti' ? '\u516c\u4e3b' : '\u738b\u5b50';
}

function clanNameForPlayer(p) {
    let info = p && p.cls ? clanGetModeInfo(p) : null;
    return info ? info.name : '';
}

function clanSyncCurrentPlayer() {
    if (typeof player === 'undefined' || !player || !player.cls) return false;
    let mode = clanModeKey(player);
    let st = _clanReadState();
    let info = st && st.modes[mode];
    if (player.siege) {
        delete player.siege.victoryUntil;
        delete player.siege.victoryCity;
        delete player.siege.rewardPending;
    }
    if (!info) {
        player.bloodPledge = null;
        player.clanName = null;
        return false;
    }
    player.bloodPledge = info.faction;
    player.clanName = info.name;
    let id = clanRoleId(player);
    if (!id || (st.members[id] && st.members[id].mode === mode)) return true;
    _clanWithLock(live => {
        if (!live.modes[mode]) return { commit:false, error:'\u8840\u76df\u5df2\u4e0d\u5b58\u5728\u3002' };
        if (!live.members[id]) live.members[id] = { mode:mode, contribution:0, buffOn:false, buffAt:0 };
        return {};
    });
    return true;
}

function clanOnRoleDeleted(oldPlayer) {
    if (!oldPlayer || !oldPlayer.cls) return { ok:true };
    let mode = clanModeKey(oldPlayer);
    let id = clanRoleId(oldPlayer);
    if (!id) return { ok:true };
    let result = _clanWithLock(st => {
        let info = st.modes[mode];
        if (info && info.leaderId === id) {
            
            info.leaderId = 'vacant:' + id;
            delete st.members[id];
            return { vacant:true };
        }
        delete st.members[id];
        return {};
    });
    _clanScanCache.at = 0;   
    return result;
}

function clanCreateFromInput() {
    if (!player || player.cls !== 'royal') { alert('\u53ea\u6709\u738b\u65cf\u53ef\u4ee5\u5275\u7acb\u8840\u76df\u3002'); return; }
    
    
    let existing = clanGetModeInfo(player);
    if (existing && /^vacant:/.test(existing.leaderId || '')) {   
        let mode0 = clanModeKey(player), me = clanRoleId(player);
        let r0 = _clanWithLock(st => { let inf = st.modes[mode0]; if (!inf || !/^vacant:/.test(inf.leaderId || '')) return { commit:false, error:'\u8840\u76df\u76df\u4e3b\u5df2\u7d93\u6709\u4eba\u4e86\u3002' }; inf.leaderId = me; if (!st.members[me]) st.members[me] = { mode:mode0, contribution:0, buffOn:false, buffAt:0 }; return {}; });
        if (!r0.ok) { alert(r0.error || '\u63a5\u4efb\u76df\u4e3b\u5931\u6557\u3002'); return; }
        player.bloodPledge = existing.faction; player.clanName = existing.name;
        _clanScanCache.at = 0;
        if (typeof saveGame === 'function') saveGame();
        if (typeof logSys === 'function') logSys(`<span class="text-amber-300 font-bold">\u4f60\u63a5\u4efb\u4e86\u8840\u76df\u300c${clanEsc(existing.name)}\u300d\u7684\u76df\u4e3b\u3002</span>`);
        if (typeof updateUI === 'function') updateUI();
        renderClanTab();
        return;
    }
    if (existing) {
        clanSyncCurrentPlayer();
        alert('\u6b64\u6a21\u5f0f\u5df2\u6709\u4e3b\u8981\u8840\u76df\u300c' + existing.name + '\u300d\uff0c\u5176\u4ed6\u738b\u65cf\u5171\u7528\u6b64\u8840\u76df\uff1b\u539f\u76df\u4e3b\u3001\u57ce\u5821\u8207\u8ca2\u737b\u7dad\u6301\u4e0d\u8b8a\u3002');
        return;
    }
    let input = document.getElementById('clan-name-input');
    let name = String(input ? input.value : '').trim();
    if (!name || name.length > 20) { alert('\u8840\u76df\u540d\u7a31\u9700\u70ba 1 \u81f3 20 \u500b\u5b57\u3002'); return; }
    if ((player.gold || 0) < CLAN_CREATE_COST) { alert('\u5275\u7acb\u8840\u76df\u9700\u8981 30,000 \u91d1\u5e63\u3002'); return; }
    let mode = clanModeKey(player);
    let leaderId = clanRoleId(player);
    let faction = player.avatar === '\u516c\u4e3b' ? 'esti' : 'tros';
    let result = _clanWithLock(st => {
        if (st.modes[mode]) return { commit:false, error:'\u6b64\u6a21\u5f0f\u5df2\u7d93\u5275\u7acb\u8840\u76df\u3002' };
        st.modes[mode] = { name:name, leaderId:leaderId, faction:faction, createdAt:Date.now(), castle:null };
        if (!st.members[leaderId]) st.members[leaderId] = { mode:mode, contribution:0, buffOn:false, buffAt:0 };
        return {};
    });
    if (!result.ok) { alert(result.error || '\u5275\u7acb\u8840\u76df\u5931\u6557\u3002'); return; }
    let oldGold = player.gold;
    player.gold -= CLAN_CREATE_COST;
    player.bloodPledge = faction;
    player.clanName = name;
    if (typeof saveGame === 'function' && saveGame() !== true) {
        player.gold = oldGold;
        player.bloodPledge = null;
        player.clanName = null;
        let rb = _clanWithLock(st => {
            if (st.modes[mode] && st.modes[mode].leaderId === leaderId) st.modes[mode] = null;
            delete st.members[leaderId];
            return {};
        });
        
        
        let restored = (typeof saveGame === 'function') && saveGame() === true;
        alert('\u89d2\u8272\u5b58\u6a94\u5931\u6557\uff0c\u5275\u7acb\u8840\u76df\u5df2\u53d6\u6d88'
            + (rb && rb.ok ? '' : '\uff08\u8840\u76df\u8cc7\u6599\u56de\u6efe\u5931\u6557\uff0c\u8840\u76df\u53ef\u80fd\u4ecd\u5b58\u5728\uff0c\u8acb\u958b\u555f\u8840\u76df\u5206\u9801\u78ba\u8a8d\uff09')
            + (restored ? '\uff0c\u91d1\u5e63\u672a\u6263\u9664\u3002' : '\uff1b\u91d1\u5e63\u5df2\u5728\u8a18\u61b6\u9ad4\u4e2d\u9084\u539f\u4f46\u5c1a\u672a\u5beb\u5165\u5b58\u6a94\uff0c\u8acb\u52ff\u7e7c\u7e8c\u64cd\u4f5c\u4e26\u91cd\u65b0\u6574\u7406\u9801\u9762\u3002'));
        return;
    }
    _clanScanCache.at = 0;   
    if (typeof logSys === 'function') logSys(`<span class="text-amber-300 font-bold">\u4f60\u5275\u7acb\u4e86\u8840\u76df\u300c${clanEsc(name)}\u300d\u3002</span>`);
    if (typeof updateUI === 'function') updateUI();
    renderClanTab();
}

function _clanAdjustContribution(points) {
    points = Math.trunc(Number(points) || 0);
    if (!points) return { ok:true };
    let mode = clanModeKey(player);
    let id = clanRoleId(player);
    return _clanWithLock(st => {
        if (!st.modes[mode]) return { commit:false, error:'\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        let member = st.members[id] || (st.members[id] = { mode:mode, contribution:0, buffOn:false, buffAt:0 });
        if (member.mode !== mode) member = st.members[id] = { mode:mode, contribution:0, buffOn:false, buffAt:0 };
        if (points < 0 && member.contribution < -points) return { commit:false, error:'\u8ca2\u737b\u5ea6\u4e0d\u8db3\u3002' };
        member.contribution = Math.max(0, member.contribution + points);
        st.xp = Math.max(0, st.xp + points);
        return { contribution:member.contribution, xp:st.xp };
    });
}




const CLAN_COMP_KEY = 'fb5_clan_comp_1209';
const CLAN_COMP_HASH = '4459d5cc2bf66471';
function _clanCompHash(t) {
    let f = x => { let h = 2166136261; for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
    return f(t) + f(t.split('').reverse().join('') + '|clancomp');
}
function _clanCompEligible() {
    try {
        if (_clanStorageGet(CLAN_COMP_KEY)) return false;
        if (player && player.afkClanComp1209) return false;
        let st = _clanReadState();
        return !!(st && st.modes[clanModeKey(player)] && Object.keys(st.members).length >= 128);
    } catch (e) { return false; }
}
function _clanCompRow() {
    if (!_clanCompEligible()) return '';
    return `<div class="flex gap-2 mt-2"><input id="clan-comp-code" maxlength="20" placeholder="\u88dc\u511f\u78bc\uff08\u8ca2\u737b\u6c92\u5165\u5e33\u7684\u73a9\u5bb6\uff09" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded"><button class="btn px-3 py-2 font-bold bg-emerald-900 border-emerald-600 text-emerald-100" onclick="clanRedeemComp()">\u9818\u88dc\u511f</button></div>`;
}
function clanRedeemComp() {
    let el = document.getElementById('clan-comp-code');
    let code = String(el && el.value || '').trim().toUpperCase();
    if (!_clanCompEligible()) { alert('\u9019\u53f0\u88dd\u7f6e\u4e0d\u9700\u8981\u6216\u5df2\u7d93\u9818\u904e\u88dc\u511f\u3002'); return; }
    if (_clanCompHash(code) !== CLAN_COMP_HASH) { alert('\u88dc\u511f\u78bc\u4e0d\u6b63\u78ba\u3002'); return; }
    let mode = clanModeKey(player), id = clanRoleId(player);
    let result = _clanWithLock(st => {
        if (!st.modes[mode]) return { commit:false, error:'\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        let member = st.members[id];
        if (!member || member.mode !== mode) member = st.members[id] = { mode:mode, contribution:0, buffOn:false, buffAt:0 };
        member.contribution += 1000000;
        return { contribution:member.contribution };
    });
    if (!result.ok) { alert(result.error || '\u88dc\u511f\u9818\u53d6\u5931\u6557\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002'); return; }
    try { _clanStorageSet(CLAN_COMP_KEY, String(Date.now())); } catch (e) {}
    player.afkClanComp1209 = Date.now();
    if (typeof saveGame === 'function') saveGame();
    if (typeof logSys === 'function') logSys('<span class="text-emerald-300">\u5df2\u88dc\u56de 1,000,000 \u8840\u76df\u8ca2\u737b\u3002</span>');
    renderClanTab();
}

function clanDonateGold() {
    let el = document.getElementById('clan-gold-donate');
    let amount = Math.floor(Number(el && el.value) || 0);
    if (amount < 10000 || amount % 10000 !== 0) { alert('\u91d1\u5e63\u6350\u737b\u9700\u70ba 10,000 \u7684\u6574\u6578\u500d\u3002'); return; }
    if ((player.gold || 0) < amount) { alert('\u91d1\u5e63\u4e0d\u8db3\u3002'); return; }
    let points = amount / 10000;
    player.gold -= amount;
    let result = _clanAdjustContribution(points);
    if (!result.ok) { player.gold += amount; alert(result.error || '\u6350\u737b\u5931\u6557\u3002'); return; }
    if (typeof saveGame === 'function' && saveGame() !== true) {
        let rb = _clanAdjustContribution(-points);   
        player.gold += amount;
        
        let restored = (typeof saveGame === 'function') && saveGame() === true;
        alert('\u89d2\u8272\u5b58\u6a94\u5931\u6557\uff0c\u672c\u6b21\u6350\u737b\u5df2\u53d6\u6d88'
            + (rb && rb.ok ? '' : '\uff08\u8ca2\u737b\u56de\u6efe\u5931\u6557\uff0c\u672c\u6b21\u8ca2\u737b\u8207\u8840\u76df\u7d93\u9a57\u5df2\u4fdd\u7559\uff09')
            + (restored ? '\uff0c\u91d1\u5e63\u672a\u6263\u9664\u3002' : '\uff1b\u91d1\u5e63\u5df2\u5728\u8a18\u61b6\u9ad4\u4e2d\u9084\u539f\u4f46\u5c1a\u672a\u5beb\u5165\u5b58\u6a94\uff0c\u8acb\u52ff\u7e7c\u7e8c\u64cd\u4f5c\u4e26\u91cd\u65b0\u6574\u7406\u9801\u9762\u3002'));
        return;
    }
    if (typeof logSys === 'function') logSys(`<span class="text-amber-300">\u6350\u737b ${amount.toLocaleString()} \u91d1\u5e63\uff0c\u7372\u5f97 ${points.toLocaleString()} \u8ca2\u737b\u8207\u8840\u76df\u7d93\u9a57\u3002</span>`);
    if (typeof updateUI === 'function') updateUI();
    renderClanTab();
}

function clanDonateDiamonds() {
    let el = document.getElementById('clan-diamond-donate');
    let amount = Math.floor(Number(el && el.value) || 0);
    if (amount < 1) { alert('\u8acb\u8f38\u5165\u8981\u6350\u737b\u7684\u9f8d\u4e4b\u947d\u77f3\u6578\u91cf\u3002'); return; }
    if (typeof window.pandoraAdjustSharedDiamonds !== 'function') { alert('\u9f8d\u4e4b\u947d\u77f3\u8cc7\u6599\u76ee\u524d\u7121\u6cd5\u4f7f\u7528\u3002'); return; }
    let spend = window.pandoraAdjustSharedDiamonds(-amount);
    if (!spend || !spend.ok) { alert((spend && spend.error) || '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u8db3\u3002'); return; }
    let points = amount * 100;
    let result = _clanAdjustContribution(points);
    if (!result.ok) {
        let refund = window.pandoraAdjustSharedDiamonds(amount);   
        alert((result.error || '\u6350\u737b\u5931\u6557\u3002') + ((refund && refund.ok) ? '' : ' \u4e14\u9f8d\u4e4b\u947d\u77f3\u9000\u56de\u5931\u6557\uff0c\u8acb\u91cd\u65b0\u6574\u7406\u5f8c\u65bc\u9ed1\u5e02\u78ba\u8a8d\u947d\u77f3\u6578\u91cf\u3002'));
        return;
    }
    if (typeof logSys === 'function') logSys(`<span class="text-cyan-300">\u6350\u737b ${amount.toLocaleString()} \u9846\u9f8d\u4e4b\u947d\u77f3\uff0c\u7372\u5f97 ${points.toLocaleString()} \u8ca2\u737b\u8207\u8840\u76df\u7d93\u9a57\u3002</span>`);
    if (typeof updateUI === 'function') updateUI();
    renderClanTab();
}

function _clanSettleRole(p) {
    if (!p || !p.cls) return { changed:false };
    let mode = clanModeKey(p), id = clanRoleId(p), now = Date.now();
    let preview = _clanPeekState();
    let member = preview && preview.members[id];
    if (!preview || !preview.modes[mode] || !member || member.mode !== mode || !member.buffOn) return { changed:false };
    let elapsed = Math.floor((now - (member.buffAt || now)) / CLAN_BUFF_HOUR_MS);
    if (member.contribution >= CLAN_BUFF_HOUR_COST && elapsed < 1) return { changed:false };
    return _clanWithLock(st => {
        let live = st.members[id];
        if (!st.modes[mode] || !live || live.mode !== mode || !live.buffOn) return { commit:false, changed:false };
        let due = Math.max(0, Math.floor((now - (live.buffAt || now)) / CLAN_BUFF_HOUR_MS));
        let affordable = Math.floor(live.contribution / CLAN_BUFF_HOUR_COST);
        let paid = Math.min(due, affordable);
        if (paid > 0) {
            live.contribution -= paid * CLAN_BUFF_HOUR_COST;
            live.buffAt = (live.buffAt || now) + paid * CLAN_BUFF_HOUR_MS;
        }
        let stop = live.contribution < CLAN_BUFF_HOUR_COST || paid < due;
        if (stop) { live.buffOn = false; live.buffAt = 0; }
        if (!paid && !stop) return { commit:false, changed:false };
        return { changed:true, turnedOff:stop, paid:paid, contribution:live.contribution };
    });
}

function getClanBuffStats(p) {
    p = p || player;
    if (!p || !p.cls) return null;
    let id = clanRoleId(p);
    let now = Date.now();
    if (id && now - (Number(_clanLastSettleByRole[id]) || 0) >= 30000) {
        _clanLastSettleByRole[id] = now;
        let settled = _clanSettleRole(p);
        if (settled && settled.ok && settled.turnedOff && typeof logSys === 'function' &&
            !(typeof _recomputingAlly !== 'undefined' && _recomputingAlly)) {
            logSys('<span class="text-amber-300">\u8840\u76df\u8ca2\u737b\u4e0d\u8db3\uff0c\u8840\u76df Buff \u5df2\u81ea\u52d5\u95dc\u9589\u3002</span>');
        }
    }
    let st = (typeof window.__afkClanPeek === 'function' && window.__afkClanPeek()) || _clanReadState();
    let mode = clanModeKey(p);
    let member = st && st.members[id];
    if (!st || !st.modes[mode] || !member || member.mode !== mode || !member.buffOn || member.contribution < CLAN_BUFF_HOUR_COST) return null;
    let level = clanLevelInfo(st.xp).level;
    return Object.assign({}, CLAN_BUFF_BY_LEVEL[level]);
}

function clanToggleBuff(on) {
    let mode = clanModeKey(player), id = clanRoleId(player);
    let result = _clanWithLock(st => {
        if (!st.modes[mode]) return { commit:false, error:'\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        let member = st.members[id] || (st.members[id] = { mode:mode, contribution:0, buffOn:false, buffAt:0 });
        if (member.buffOn === !!on) return { commit:false, unchanged:true };
        if (on && member.contribution < CLAN_BUFF_HOUR_COST) return { commit:false, error:'\u81f3\u5c11\u9700\u8981 5 \u9ede\u8ca2\u737b\u624d\u80fd\u958b\u555f\u8840\u76df Buff\u3002' };
        let partialCharged = false;
        if (!on && member.buffOn && member.buffAt > 0) {
            
            
            let now = Date.now();
            let due = Math.max(0, Math.floor((now - member.buffAt) / CLAN_BUFF_HOUR_MS));
            let affordable = Math.floor(member.contribution / CLAN_BUFF_HOUR_COST);
            let paid = Math.min(due, affordable);
            member.contribution -= paid * CLAN_BUFF_HOUR_COST;
            member.buffAt += paid * CLAN_BUFF_HOUR_MS;
            if (paid >= due && now > member.buffAt) {
                member.contribution = Math.max(0, member.contribution - CLAN_BUFF_HOUR_COST);
                partialCharged = true;
            }
        }
        member.buffOn = !!on;
        member.buffAt = on ? Date.now() : 0;
        return { partialCharged:partialCharged, contribution:member.contribution };
    });
    if (result.unchanged) { renderClanTab(); return; }
    if (!result.ok) { alert(result.error || '\u8840\u76df Buff \u8a2d\u5b9a\u5931\u6557\u3002'); renderClanTab(); return; }
    delete _clanLastSettleByRole[id];
    if (typeof calcStats === 'function') calcStats();
    if (typeof updateUI === 'function') updateUI();
    if (typeof logSys === 'function') logSys(on ? '<span class="text-green-300">\u8840\u76df Buff \u5df2\u958b\u555f\uff0c\u6bcf\u5c0f\u6642\u6d88\u8017 5 \u9ede\u8ca2\u737b\uff08\u95dc\u9589\u6642\u672a\u6eff 1 \u5c0f\u6642\u4ea6\u8a08\u6536 5 \u9ede\uff09\u3002</span>'
        : `<span class="text-slate-300">\u8840\u76df Buff \u5df2\u95dc\u9589\u3002${result.partialCharged ? '\u672a\u6eff 1 \u5c0f\u6642\u7684\u4f7f\u7528\u6642\u9593\u5df2\u8a08\u6536 5 \u9ede\u8ca2\u737b\u3002' : ''}</span>`);
    renderClanTab();
}


function clanRenameFromInput() {
    if (!player || !player.cls) return;   
    let input = document.getElementById('clan-rename-input');
    let name = String(input ? input.value : '').trim();
    if (!name || name.length > 20) { alert('\u8840\u76df\u540d\u7a31\u9700\u70ba 1 \u81f3 20 \u500b\u5b57\u3002'); return; }
    let mode = clanModeKey(player), id = clanRoleId(player);
    let result = _clanWithLock(st => {
        let info = st.modes[mode];
        if (!info) return { commit:false, error:'\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002' };
        if (info.name === name) return { commit:false, error:'\u65b0\u540d\u7a31\u8207\u76ee\u524d\u540d\u7a31\u76f8\u540c\u3002' };
        let oldName = info.name;
        info.name = name;
        return { oldName:oldName };
    });
    if (!result.ok) { alert(result.error || '\u8840\u76df\u6539\u540d\u5931\u6557\u3002'); return; }
    player.clanName = name;   
    if (typeof saveGame === 'function') saveGame();
    if (typeof logSys === 'function') logSys(`<span class="text-amber-300 font-bold">\u8840\u76df\u300c${clanEsc(result.oldName)}\u300d\u5df2\u66f4\u540d\u70ba\u300c${clanEsc(name)}\u300d\u3002</span>`);
    if (typeof updateUI === 'function') updateUI();
    renderClanTab();
}

function clanNpcVisible(npcId, townId) {
    if (!player || !player.cls || player.cls === 'royal') return false;
    let info = clanGetModeInfo(player);
    if (!info || !clanHasFoundingRoyal(player)) return false;
    if (info.faction === 'esti') return npcId === 'npc_esti' && townId === 'town_heine';
    return npcId === 'npc_tros' && townId === 'town_oren';
}

function clanNpcDisplayName() {
    return clanLeaderDisplayName(player);
}

function clanOpenSiegePanel() {
    let info = clanGetModeInfo(player);
    if (!info) { alert('\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\u3002'); return; }
    if (!clanCanSiege(player)) { alert('\u6b64\u6a21\u5f0f\u6c92\u6709\u5275\u7acb\u8840\u76df\u7684\u738b\u65cf\uff0c\u7121\u6cd5\u653b\u57ce\u3002'); return; }
    if (typeof openTownFloatWindow !== 'function' || typeof openSiegeSelect !== 'function') return;
    openTownFloatWindow(clanLeaderDisplayName(player), '\u8840\u76df', el => openSiegeSelect(info.faction, el));
}

function clanEsc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function _clanRoleDisplayName(p) {
    let name = String(p && p.name || '').trim();
    return name || CLAN_CLASS_NAMES[p && p.cls] || '\u89d2\u8272';
}

function _clanBuffText(buff) {
    if (!buff) return '';
    return `HP +${buff.hp}\u3001MP +${buff.mp}\u3001\u984d\u5916\u50b7\u5bb3 +${buff.extraDmg}\u3001\u984d\u5916\u547d\u4e2d +${buff.extraHit}\u3001\u9b54\u6cd5\u9632\u79a6 +${buff.mr}\u3001\u9b54\u6cd5\u50b7\u5bb3 +${buff.magicDmg}\u3001HP/MP \u81ea\u7136\u6062\u5fa9 +${buff.hpR}\u3001\u9632\u79a6 ${buff.ac}`;
}

function setClanPanelView(view) {
    _clanPanelView = view === 'hostile' ? 'hostile' : 'home';
    renderClanTab();
}

function _npcClanCastleLabel(world, clanId) {
    if (!world || !world.castleOwners) return '\u672a\u4f54\u9818\u57ce\u5821';
    let cities = Object.keys(CLAN_CASTLE_NAMES).filter(city => world.castleOwners[city] === clanId);
    return cities.length ? cities.map(city => CLAN_CASTLE_NAMES[city]).join('\u3001') : '\u672a\u4f54\u9818\u57ce\u5821';
}

function _npcClanWarRemainingText(ms) {
    let totalMinutes = Math.max(1, Math.ceil((Number(ms) || 0) / 60000));
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;
    if (!hours) return `${minutes} \u5206\u9418`;
    return `${hours} \u5c0f\u6642${minutes ? ` ${minutes} \u5206\u9418` : ''}`;
}



function _npcClanHostilePanelHtml() {
    let world = npcClanGetWorld(player);
    let clans = world && Array.isArray(world.clans) ? world.clans.filter(Boolean) : [];
    let royal = player.cls === 'royal';
    let rows = clans.map(clan => {
        let status, statusCls;
        if (clan.war && clan.hostile) { status = '\u4e92\u76f8\u5ba3\u6230'; statusCls = 'clan-dip-mutual'; }
        else if (clan.war)            { status = '\u5ba3\u6230';     statusCls = 'clan-dip-war'; }
        else if (clan.hostile)        { status = '\u5c0d\u65b9\u5ba3\u6230'; statusCls = 'clan-dip-enemy'; }
        else                          { status = '\u548c\u5e73';     statusCls = 'clan-dip-peace'; }
        let warRemaining = _npcClanWarRemainingMs(clan, Date.now());
        let mercyTag = (clan.mercy && clan.mercy.pending) ? '<span class="text-amber-300 font-bold ml-2">\uff08\u6c42\u548c\u4e2d\uff09</span>' : '';
        let warLockTag = warRemaining > 0 ? `<span class="text-amber-300 font-normal ml-2">\uff08${_npcClanWarRemainingText(warRemaining)}\u5f8c\u53ef\u505c\u6b62\uff09</span>` : '';
        let leader = clan.leader && clan.leader.n ? clan.leader.n : '\u672a\u77e5\u76df\u4e3b';
        let actions = '';
        if (royal && clan.mercy && clan.mercy.pending) {
            actions = `<div class="flex gap-2 shrink-0">
                <button class="btn px-3 py-2 text-sm font-bold bg-red-900 border-red-600 text-red-100" onclick="npcClanMercyAction('${clan.id}','taunt')">\u5632\u8af7</button>
                ${warRemaining > 0
                    ? '<button class="btn px-3 py-2 text-sm font-bold opacity-60 cursor-not-allowed" disabled>\u5c1a\u4e0d\u53ef\u89e3\u9664</button>'
                    : `<button class="btn px-3 py-2 text-sm font-bold bg-emerald-900 border-emerald-600 text-emerald-100" onclick="npcClanMercyAction('${clan.id}','release')">\u89e3\u9664</button>`}
            </div>`;
        } else if (royal && clan.war) {
            actions = warRemaining > 0
                ? '<button class="btn shrink-0 px-3 py-2 text-sm font-bold opacity-60 cursor-not-allowed" disabled>\u5c1a\u4e0d\u53ef\u89e3\u9664</button>'
                : `<button class="btn shrink-0 px-3 py-2 text-sm font-bold bg-emerald-900 border-emerald-600 text-emerald-100" onclick="npcClanSetWar('${clan.id}',false)">\u505c\u6b62\u5ba3\u6230</button>`;
        } else if (royal) {
            actions = `<button class="btn shrink-0 px-3 py-2 text-sm font-bold bg-red-900 border-red-600 text-red-100" onclick="npcClanSetWar('${clan.id}',true)">\u5ba3\u6230</button>`;
        }
        return `<div class="border border-slate-700 bg-slate-900/80 rounded p-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
                <div class="font-bold text-slate-100 truncate">${clanEsc(clan.name)}</div>
                <div class="text-xs text-slate-400 mt-1">\u76df\u4e3b\uff1a${clanEsc(leader)}\u30fb${clanEsc(_npcClanCastleLabel(world, clan.id))}</div>
                <div class="text-xs font-bold mt-1 ${statusCls}">${status}${mercyTag}${warLockTag}</div>
            </div>
            ${actions}
        </div>`;
    }).join('');
    return `<div class="flex flex-col gap-3">
        ${rows || '<div class="text-slate-500 text-sm bg-slate-900/60 border border-slate-800 rounded p-4 text-center">\u76ee\u524d\u4e16\u754c\u4e0a\u6c92\u6709 NPC \u8840\u76df\u3002</div>'}
    </div>`;
}

function renderClanTab() {
    let div = document.getElementById('tab-clan');
    if (!div || !player || !player.cls) return;
    clanSyncCurrentPlayer();
    let read = _clanReadStateResult();
    if (!read.ok) {
        div.innerHTML = `<div class="p-3 text-red-300 font-bold">${clanEsc(read.error)}</div>`;
        return;
    }
    let st = read.state, mode = clanModeKey(player), info = st.modes[mode];
    if (!info) {
        div.innerHTML = `
            <div class="flex flex-col gap-4 p-2">
                <div class="border-b border-slate-600 pb-3">
                    <div class="text-amber-200 font-bold text-lg">\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df</div>
                    <div class="text-xs text-slate-400 mt-1">\u8840\u76df\u7de8\u865f\uff1a${clanEsc((window.__afkAccount && __afkAccount.id()) || '\u2014')}\uff08\u9084\u6c92\u5275\u7acb\u8840\u76df\u4e5f\u6709\uff1b\u642c\u5bb6\u3001\u532f\u5165\u5b58\u6a94\u6642\u7528\u4f86\u6838\u5c0d\u540c\u4e00\u500b\u5e33\u865f\uff09</div>
                    <div class="text-sm text-slate-400 mt-1">\u6b64\u6a21\u5f0f\u7531\u4e00\u540d\u738b\u65cf\u5275\u7acb\u4e3b\u8981\u8840\u76df\uff0c\u5176\u4ed6\u89d2\u8272\uff08\u5305\u542b\u738b\u65cf\uff09\u5171\u7528\u540c\u4e00\u8840\u76df\u3002</div>
                </div>
                ${player.cls === 'royal' ? `
                <div class="flex flex-col gap-2">
                    <label class="text-sm text-slate-300" for="clan-name-input">\u8840\u76df\u540d\u7a31</label>
                    <input id="clan-name-input" maxlength="20" class="w-full bg-slate-900 border border-slate-600 text-white px-3 py-2 rounded" placeholder="\u8f38\u5165 1 \u81f3 20 \u500b\u5b57">
                    <button class="btn py-2 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="clanCreateFromInput()">\u5275\u7acb\u8840\u76df\uff0830,000 \u91d1\u5e63\uff09</button>
                </div>` : ''}
            </div>`;
        return;
    }
    _clanSettleRole(player);
    st = _clanReadState() || st;
    info = st.modes[mode];
    npcClanEnsureWorld(player);
    let hostileCount = npcClanHostileList(player).length;
    let clanNav = `<div class="grid grid-cols-2 gap-2 border-b border-slate-700 pb-3">
        <button class="btn py-2 font-bold ${_clanPanelView === 'home' ? 'bg-amber-800 border-amber-500 text-amber-100' : 'bg-slate-800 border-slate-600 text-slate-300'}" onclick="setClanPanelView('home')">\u8840\u76df</button>
        <button class="btn py-2 font-bold ${_clanPanelView === 'hostile' ? 'bg-red-900 border-red-600 text-red-100' : 'bg-slate-800 border-slate-600 text-slate-300'}" onclick="setClanPanelView('hostile')">\u5ba3\u6230${hostileCount ? `\uff08${hostileCount}\uff09` : ''}</button>
    </div>`;
    if (_clanPanelView === 'hostile') {
        div.innerHTML = `<div class="flex flex-col gap-4 p-2">${clanNav}${_npcClanHostilePanelHtml()}</div>`;
        return;
    }
    let levelInfo = clanLevelInfo(st.xp);
    let buff = CLAN_BUFF_BY_LEVEL[levelInfo.level];
    let id = clanRoleId(player);
    let current = st.members[id] || { contribution:0, buffOn:false };
    let roles = clanScanRoles(mode);
    roles.sort((a, b) => (a.id === info.leaderId ? -1 : 0) - (b.id === info.leaderId ? -1 : 0) || (a.slot || 99) - (b.slot || 99));
    let memberRows = roles.map(role => {
        let p = role.player, member = st.members[role.id] || { contribution:0 };
        let isLeader = role.id === info.leaderId;
        return `<div class="flex items-center justify-between gap-3 py-2 border-b border-slate-700">
            <div class="min-w-0">
                <span class="text-slate-100 font-bold">${clanEsc(_clanRoleDisplayName(p))}</span>
                <span class="text-xs text-slate-400 ml-2">${clanEsc(CLAN_CLASS_NAMES[p.cls] || p.cls)}</span>
                ${isLeader ? '<span class="text-xs text-amber-300 ml-2">\u76df\u4e3b</span>' : ''}
            </div>
            <span class="text-cyan-200 shrink-0">${member.contribution.toLocaleString()} \u8ca2\u737b</span>
        </div>`;
    }).join('');
    let xpText = levelInfo.level >= 10 ? `${st.xp.toLocaleString()}\uff08\u6700\u9ad8\u7b49\u7d1a\uff09` : `${levelInfo.current.toLocaleString()} / ${levelInfo.next.toLocaleString()}`;
    let diamonds = typeof window.pandoraGetSharedDiamonds === 'function' ? Number(window.pandoraGetSharedDiamonds()) || 0 : 0;
    let castle = info.castle ? CLAN_CASTLE_NAMES[info.castle] : '\u5c1a\u672a\u4f54\u9818';
    div.innerHTML = `
        <div class="flex flex-col gap-4 p-2">
            ${clanNav}
            <div class="flex items-start justify-between gap-3 border-b border-slate-600 pb-3">
                <div>
                    <div class="text-amber-200 font-bold text-xl">${clanEsc(info.name)}</div>
                    <div class="text-sm text-slate-400 mt-1">\u76df\u4e3b\uff1a${clanEsc(clanLeaderDisplayName(player))}\u3000\u57ce\u5821\uff1a${clanEsc(castle)}</div>
                </div>
                <div class="text-right shrink-0">
                    <div class="text-cyan-200 font-bold">\u8840\u76df Lv.${levelInfo.level}</div>
                    <div class="text-xs text-slate-400">\u7d93\u9a57 ${xpText}</div>
                </div>
            </div>
            <div class="text-sm text-slate-400 clan-primary-policy">\u540c\u6a21\u5f0f\u5171\u7528\u4e00\u500b\u4e3b\u8981\u8840\u76df\uff1b\u5176\u4ed6\u738b\u65cf\u70ba\u6210\u54e1\uff0c\u4e0d\u6703\u53e6\u7acb\u8840\u76df\u6216\u53d6\u4ee3\u76df\u4e3b\u3002</div>
            <div>
                <div class="flex items-center justify-between gap-3 mb-2">
                    <div>
                        <div class="text-slate-100 font-bold">\u8840\u76df Buff</div>
                        <div class="text-xs text-slate-400">\u6bcf\u5c0f\u6642\u6d88\u8017 5 \u8ca2\u737b\uff08\u95dc\u9589\u6642\u672a\u6eff 1 \u5c0f\u6642\u4ea6\u8a08 5 \u9ede\uff09\uff0c\u76ee\u524d ${current.contribution.toLocaleString()} \u8ca2\u737b</div>
                    </div>
                    <label class="flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
                        <input type="checkbox" ${current.buffOn ? 'checked' : ''} onchange="clanToggleBuff(this.checked)">
                        <span>${current.buffOn ? '\u5df2\u958b\u555f' : '\u5df2\u95dc\u9589'}</span>
                    </label>
                </div>
                <div class="text-sm text-emerald-200 leading-relaxed border-l-2 border-emerald-700 pl-3">${_clanBuffText(buff)}</div>
            </div>
            <div class="border-t border-slate-700 pt-3">
                <div class="text-slate-100 font-bold mb-2">\u6350\u737b</div>
                <div class="flex gap-2 mb-2">
                    <input id="clan-gold-donate" type="number" min="10000" step="10000" value="10000" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded">
                    <button class="btn px-3 py-2 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="clanDonateGold()">\u6350\u91d1\u5e63</button>
                </div>
                <div class="flex gap-2">
                    <input id="clan-diamond-donate" type="number" min="1" step="1" value="1" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded">
                    <button class="btn px-3 py-2 font-bold bg-cyan-900 border-cyan-600 text-cyan-100" onclick="clanDonateDiamonds()">\u6350\u9f8d\u947d\uff08\u6301\u6709 ${diamonds.toLocaleString()}\uff09</button>
                </div>
                <div class="text-xs text-slate-400 mt-2">10,000 \u91d1\u5e63 = 1 \u8ca2\u737b\uff1b1 \u9f8d\u4e4b\u947d\u77f3 = 100 \u8ca2\u737b\u3002\u8ca2\u737b\u6703\u589e\u52a0\u7b49\u91cf\u7684\u5168\u6a21\u5f0f\u5171\u7528\u8840\u76df\u7d93\u9a57\u3002</div>
                ${_clanCompRow()}
            </div>
            <div class="border-t border-slate-700 pt-3">
                <div class="text-slate-100 font-bold mb-1">\u8840\u76df\u6210\u54e1</div>
                ${memberRows || '<div class="text-slate-400 py-2">\u76ee\u524d\u6c92\u6709\u53ef\u986f\u793a\u7684\u6210\u54e1\u3002</div>'}
            </div>
            ${true ? `
            <div class="border-t border-slate-700 pt-3">
                <div class="text-slate-100 font-bold mb-2">\u8840\u76df\u6539\u540d</div>
                <div class="flex gap-2">
                    <input id="clan-rename-input" maxlength="20" value="${clanEsc(info.name)}" class="min-w-0 flex-1 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded">
                    <button class="btn px-3 py-2 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="clanRenameFromInput()">\u6539\u540d</button>
                </div>
            </div>` : ''}
            ${(player.cls === 'royal' && /^vacant:/.test(info.leaderId || '')) ? '<button class="btn py-3 font-bold bg-amber-800 border-amber-500 text-amber-100" onclick="clanCreateFromInput()">\u76df\u4e3b\u7a7a\u7f3a\uff1a\u63a5\u4efb\u76df\u4e3b\uff08\u514d\u8cbb\uff09</button>' : ''}
            <div class="text-xs text-slate-500">\u8840\u76df\u7de8\u865f\uff1a${clanEsc((window.__afkAccount && __afkAccount.id()) || '\u2014')}\u30fb\u8840\u76df\u4e0d\u6703\u89e3\u6563</div>
            ${player.cls === 'royal' ? '<button class="btn py-3 font-bold bg-red-900 border-red-600 text-red-100" onclick="clanOpenSiegePanel()">\u653b\u57ce</button>' : ''}
        </div>`;
}

function clanExportSharedState() {
    let st = _clanReadState();
    return st ? JSON.parse(JSON.stringify(st)) : null;
}

function clanRestoreSharedState(snapshot) {
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) return { ok:false, error:'\u8840\u76df\u8cc7\u6599\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002' };
    let clean = _clanNormalizeState(snapshot);
    return _clanWithLock(st => {
        st.v = clean.v;
        st.xp = clean.xp;
        st.modes = clean.modes;
        st.members = clean.members;
        st.npcWorlds = clean.npcWorlds;
        return {};
    });
}

function _clanBuffTimerTick() {
    if (!player || !player.cls) return;
    let main = player;
    let roles = [main].concat(Array.isArray(main.allies) ? main.allies.filter(a => a && !a._downed) : []);
    let changedMain = false, changedAllies = [];
    roles.forEach((role, index) => {
        let result = _clanSettleRole(role);
        if (!result || !result.ok || !result.changed) return;
        let id = clanRoleId(role);
        if (id) _clanLastSettleByRole[id] = Date.now();
        if (index === 0) {
            changedMain = true;
            if (result.turnedOff && typeof logSys === 'function') logSys('<span class="text-amber-300">\u8840\u76df\u8ca2\u737b\u4e0d\u8db3\uff0c\u8840\u76df Buff \u5df2\u81ea\u52d5\u95dc\u9589\u3002</span>');
        } else {
            changedAllies.push(role);
        }
    });
    if (!changedMain && !changedAllies.length) return;
    if (changedMain && typeof calcStats === 'function') calcStats();
    changedAllies.forEach(ally => {
        try { if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(ally); } catch (e) {}
    });
    if (typeof updateUI === 'function') updateUI();
    let tab = document.getElementById('tab-clan');
    if (tab && !tab.classList.contains('hidden')) renderClanTab();
}

setInterval(() => {
    _clanBuffTimerTick();
    npcClanWorldTick();
}, 60000);

if (typeof window !== 'undefined') {
    window.clanExportSharedState = clanExportSharedState;
    window.clanRestoreSharedState = clanRestoreSharedState;
}
