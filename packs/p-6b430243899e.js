 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bossrelic', name: '\u738b\u8005\u907a\u7269', group: '\u904a\u6232\u5167\u5bb9', desc: '79 \u96bb\u5730\u5716\u738b\u3001\u526f\u672c\u738b\u5404\u6389\u4e00\u4ef6\u5c08\u5c6c\u907a\u7269' });
  if (T && !T.enabled('bossrelic')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var X = function () { return W.__afkProc; };
  var tk = function () { try { return Number(state.ticks) || 0; } catch (e) { return 0; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var RATE = 0.0001;

  
  var BASE = {
    sword1: { type: 'wpn', tags: ['\u55ae\u624b\u528d'], req: 'royal,knight,elf,mage,dark,dragon', s: { dmgS: 7, dmgL: 8, hit: 11, dmgBonus: 11 }, img: 'relic_goblin_blade', cat: '\u55ae\u624b\u528d' },
    dagger: { type: 'wpn', tags: ['\u5315\u9996'], req: 'royal,knight,elf,mage,dark', s: { dmgS: 6, dmgL: 6, hit: 11, dmgBonus: 9 }, img: 'relic_doberman_fang', cat: '\u5315\u9996' },
    wand: { type: 'wpn', isWand: true, ignHardSkin: true, req: 'royal,knight,elf,mage,illusion', s: { dmgS: 6, dmgL: 6, hit: 11, dmgBonus: 11, extraMp: 3 }, img: 'relic_zombie_shin', cat: '\u9b54\u6756' },
    blunt2: { type: 'wpn', w2h: true, eff: 'crush', ignHardSkin: true, tags: ['\u96d9\u624b\u920d\u5668'], req: 'royal,knight,elf,illusion,dragon,warrior', s: { dmgS: 21, dmgL: 23, hit: 11, dmgBonus: 12 }, img: 'relic_golem_fist', cat: '\u96d9\u624b\u920d\u5668' },
    chainsword: { type: 'wpn', w2h: true, chainsword: true, eff: 'combo', ignHardSkin: true, weakExpose: true, req: 'dragon', s: { dmgS: 23, dmgL: 21, hit: 15, dmgBonus: 15, comboRate: 20 }, img: 'relic_starfish_arm', cat: '\u9396\u93c8\u528d' },
    spear: { type: 'wpn', w2h: true, eff: 'pierce', pierceChance: 100, ignHardSkin: true, tags: ['\u77db'], req: 'royal,knight,warrior', s: { dmgS: 13, dmgL: 14, hit: 13, dmgBonus: 12, mhp: 9 }, img: 'relic_executor_skewer', cat: '\u77db' },
    bow: { type: 'wpn', w2h: true, isBow: true, ranged: true, ignHardSkin: true, req: 'royal,knight,elf,mage,illusion', s: { dmgS: 3, dmgL: 3, hit: 13, dmgBonus: 12, rapidfire: 70 }, img: 'relic_orcarcher_bow', cat: '\u5f13' },
    claw: { type: 'wpn', w2h: true, eff: 'combo', ignHardSkin: true, tags: ['\u92fc\u722a'], req: 'dark', s: { dmgS: 17, dmgL: 15, hit: 11, dmgBonus: 12, comboRate: 40 }, img: 'relic_spider_claw', cat: '\u92fc\u722a' },
    dual: { type: 'wpn', w2h: true, eff: 'combo', ignHardSkin: true, tags: ['\u96d9\u5200'], req: 'dark', s: { dmgS: 15, dmgL: 11, hit: 14, dmgBonus: 14, comboRate: 30 }, img: 'relic_elastic_rib', cat: '\u96d9\u5200' },
    katana: { type: 'wpn', tags: ['\u55ae\u624b\u528d', '\u6b66\u58eb\u5200'], req: 'royal,knight,elf,dark,dragon', s: { dmgS: 15, dmgL: 13, hit: 16, dmgBonus: 15 }, img: 'relic_darkelf_grindblade', cat: '\u6b66\u58eb\u5200' },
    sword2: { type: 'wpn', w2h: true, eff: 'cleave', tags: ['\u96d9\u624b\u528d'], req: 'royal,knight,dragon', s: { dmgS: 22, dmgL: 24, hit: 13, dmgBonus: 16 }, img: 'relic_venom_fang', cat: '\u96d9\u624b\u528d' },
    shield: { type: 'arm', slot: 'shield', req: 'royal,knight,elf,mage,dark,dragon,illusion', s: { ac: 5, mr: 4, dr: 3, mhp: 7, block: 12 }, img: 'relic_orc_lid', cat: '\u76fe\u724c' },
    armor: { type: 'arm', slot: 'armor', req: 'all', s: { ac: 10, mr: 4, dr: 2 }, img: 'relic_wolf_shawl', cat: '\u76d4\u7532' },
    cloak: { type: 'arm', slot: 'cloak', req: 'all', s: { ac: 6, mr: 5, er: 2, dr: 1 }, img: 'relic_dwarf_sheet', cat: '\u6597\u7bf7' },
    helm: { type: 'arm', slot: 'helm', req: 'all', s: { ac: 5, mr: 5 }, img: 'relic_mushroom_cap', cat: '\u982d\u76d4' },
    gloves: { type: 'arm', slot: 'gloves', req: 'all', s: { ac: 5 }, img: 'relic_monsterhand_skin', cat: '\u624b\u5957' },
    boots: { type: 'arm', slot: 'boots', req: 'all', s: { ac: 7, er: 2, mmp: 8, mpR: 1 }, img: 'relic_shepherd_boots', cat: '\u9577\u9774' },
    shin: { type: 'arm', slot: 'shin', req: 'all', s: { ac: 3, mr: 1 }, img: 'relic_orc_loincloth', cat: '\u811b\u7532' },
    amulet: { type: 'acc', slot: 'amulet', req: 'all', s: { mr: 1, er: 1, mmp: 4 }, img: 'relic_ghoul_bracelet', cat: '\u9805\u934a' },
    ear: { type: 'acc', slot: 'ear', req: 'all', s: { ac: 1, hpR: 4 }, img: 'relic_bear_fishbone', cat: '\u8033\u74b0' },
    ring: { type: 'acc', slot: 'ring', req: 'all', s: { mr: 1, mhp: 8, hpR: 2, mpR: 2 }, img: 'relic_mermaid_tear', cat: '\u6212\u6307' },
    belt: { type: 'acc', slot: 'belt', req: 'all', s: { ac: 1, hpR: 2 }, img: 'relic_ohm_shackle', cat: '\u8170\u5e36' }
  };

  
  var LIST = [
    ['gorun', 'shield', '\u8001\u6a39\u7cbe\u7684\u5e74\u8f2a\u76fe', '\u8001\u6a39\u7cbe\u54e5\u502b\u6389\u4e0b\u7684\u4e00\u5708\u5e74\u8f2a\uff0c\u5e74\u5e74\u9577\u51fa\u65b0\u7684\u5ae9\u82bd\u3002', ['regen', { p: 1 }], ['summon', { name: '\u5c0f\u6a39\u7cbe', p: 30 }], ['share', { p: 4 }]],
    ['dela', 'chainsword', '\u9edb\u83c8\u7684\u8513\u523a\u97ad', '\u58ae\u843d\u6a39\u5996\u7684\u85e4\u8513\u7de8\u6210\u7684\u97ad\u5b50\uff0c\u5012\u523a\u6703\u7dca\u7dca\u7e8f\u4f4f\u7375\u7269\u3002', ['entangle', { c: 10, p: 15 }], ['vsMarked', { p: 15 }]],
    ['sarna', 'armor', '\u5de8\u87d2\u7684\u86fb\u76ae\u7532', '\u5de8\u87d2\u85a9\u723e\u7d0d\u86fb\u4e0b\u7684\u76ae\uff0c\u9c57\u7247\u4e4b\u9593\u9084\u6ef2\u8457\u6bd2\u6db2\u3002', ['magicCut', { p: 5 }], ['thorn', { c: 20, p: 5 }]],
    ['odi', 'sword1', '\u53db\u9a0e\u58eb\u7684\u65b7\u8a93\u528d', '\u6b50\u8fea\u80cc\u68c4\u8a93\u8a00\u90a3\u5929\u6298\u65b7\u7684\u528d\uff0c\u65b7\u53e3\u53cd\u800c\u66f4\u92d2\u5229\u3002', ['block', { c: 6 }], ['blockNext', { p: 50 }]],
    ['kajie', 'dagger', '\u76dc\u8cca\u738b\u7684\u6c99\u6697\u5315\u9996', '\u5361\u5091\u85cf\u5728\u6c99\u5875\u88e1\u51fa\u624b\u7684\u5315\u9996\uff0c\u898b\u5149\u4e4b\u524d\u4e00\u5207\u5c31\u7d50\u675f\u4e86\u3002', ['stealth', { t: 15, p: 150 }], ['gold', { p: 10 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['kentgen', 'amulet', '\u65b7\u528d\u5c07\u8ecd\u7684\u8ecd\u4ee4\u7ae0', '\u80af\u7279\u5c07\u8ecd\u81f3\u6b7b\u5225\u5728\u80f8\u524d\u7684\u8ecd\u4ee4\u7ae0\uff0c\u90e8\u4e0b\u898b\u5230\u5b83\u4fbf\u4e0d\u6703\u9000\u3002', ['allyDmg', { p: 10 }], ['lowHpTeam', { p: 3 }]],
    ['scar', 'dual', '\u5200\u75a4\u7684\u96d9\u5203', '\u76dc\u8cca\u5718\u9577\u5200\u75a4\u7684\u4e00\u5c0d\u77ed\u5203\uff0c\u4e00\u5200\u898b\u8840\u3001\u4e00\u5200\u596a\u8ca1\u3002', ['mpSteal', { c: 15, n: 5 }], ['double', { c: 10 }]],
    ['melo', 'wand', '\u6f6e\u6c50\u5973\u5deb\u7684\u73e0\u6756', '\u6885\u6d1b\u4ee5\u6d77\u6f6e\u6dec\u934a\u7684\u73e0\u6756\uff0c\u5492\u6587\u4e00\u51fa\u4fbf\u6372\u8d77\u6c34\u67f1\u3002', ['splash', { c: 15, p: 40 }], ['magicCut', { p: 5 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['polly', 'gloves', '\u5de8\u4eba\u738b\u7684\u6295\u77f3\u81c2\u7532', '\u7368\u773c\u5de8\u4eba\u4e4b\u738b\u6295\u64f2\u5de8\u77f3\u6642\u7a7f\u7684\u81c2\u7532\uff0c\u8d8a\u9060\u8d8a\u6709\u52c1\u3002', ['ranged', { p: 8 }], ['berserk', { p: 15 }]],
    ['fenris', 'cloak', '\u51b0\u72fc\u738b\u7684\u6bdb\u76ae\u6597\u7bf7', '\u82ac\u91cc\u65af\u7684\u6bdb\u76ae\uff0c\u62ab\u4e0a\u7684\u4eba\u8eab\u908a\u7e3d\u8ddf\u8457\u4e00\u982d\u51b0\u72fc\u3002', ['summon', { name: '\u51b0\u72fc', p: 30 }], ['res', { k: 'resWater', n: 20 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['saka', 'spear', '\u880d\u738b\u7684\u5c3e\u9264', '\u880d\u738b\u85a9\u5361\u7684\u5c3e\u9264\uff0c\u6bd2\u6db2\u4e00\u5c64\u758a\u904e\u4e00\u5c64\u3002', ['poison', { c: 15, p: 2, k: 3 }], ['invuln', { th: 30, d: 2, cd: 120 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['karan', 'ring', '\u6230\u9b42\u7684\u4e0d\u6ec5\u6212', '\u4e0d\u6563\u7684\u6230\u9b42\u5361\u862d\u7559\u4e0b\u7684\u6212\u6307\uff0c\u5012\u4e0b\u7684\u4eba\u9084\u6703\u518d\u63e1\u7dca\u6b66\u5668\u3002', ['lastStand', { cd: 180, p: 20 }]],
    ['wag', 'claw', '\u9280\u72fc\u4eba\u7684\u5229\u722a', '\u9280\u8272\u72fc\u4eba\u74e6\u683c\u7684\u722a\u5b50\uff0c\u5c08\u6311\u865b\u5f31\u7684\u7375\u7269\u4e0b\u624b\u3002', ['hunt', { p: 12 }], ['lifesteal', { p: 2 }]],
    ['red', 'bow', '\u9ed1\u9b0d\u5b50\u7684\u71e7\u767c\u77ed\u9283', '\u6d77\u8cca\u8239\u9577\u96f7\u5fb7\u7684\u77ed\u9283\uff0c\u5fc5\u8981\u6642\u6574\u8258\u8239\u7684\u7832\u53e3\u90fd\u6703\u8ddf\u8457\u958b\u706b\u3002', ['pulse', { name: '\u7832\u64ca', t: 8, p: 60 }], ['gold', { p: 10 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['isfi', 'armor', '\u6df1\u6d77\u5b88\u8b77\u8005\u7684\u9c57\u7532', '\u4f0a\u65af\u83f2\u5728\u6df1\u6d77\u5b88\u4e86\u5343\u5e74\u7684\u9c57\u7532\uff0c\u6f6e\u6c34\u6703\u66ff\u7a7f\u7684\u4eba\u7642\u50b7\u3002', ['physCut', { p: 5 }], ['regen', { p: 1 }], ['absorb', { e: 'water', p: 20 }]],
    ['sphinx', 'ear', '\u7345\u8eab\u4eba\u9762\u7684\u8b0e\u4e4b\u8033\u74b0', '\u7b54\u4e0d\u51fa\u8b0e\u984c\u7684\u4eba\uff0c\u653b\u64ca\u90fd\u6703\u539f\u5c01\u4e0d\u52d5\u5730\u56de\u5230\u81ea\u5df1\u8eab\u4e0a\u3002', ['guard', { p: 3 }], ['reflect', { c: 15, p: 30 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['kuku', 'helm', '\u7fbd\u86c7\u796d\u53f8\u7684\u7fbd\u51a0', '\u5eab\u5eab\u796d\u7940\u7fbd\u86c7\u6642\u6234\u7684\u7fbd\u51a0\uff0c\u7fbd\u6bdb\u88e1\u85cf\u8457\u795e\u7684\u5e87\u8b77\u3002', ['magicDmg', { p: 8 }], ['invuln', { th: 30, d: 2, cd: 120 }], ['weak', { e: 'wind', c: 20, p: 20 }]],
    ['ronin', 'katana', '\u843d\u6b66\u8005\u7684\u5c45\u5408\u5200', '\u7121\u540d\u843d\u6b66\u8005\u7684\u4f69\u5200\uff0c\u6536\u5200\u7684\u90a3\u4e00\u77ac\u9593\u624d\u770b\u5f97\u898b\u5200\u5149\u3002', ['iai', { t: 6, p: 250 }], ['block', { c: 6 }]],
    ['drake', 'amulet', '\u9ed1\u9c57\u5e7c\u9f8d\u7684\u9006\u9c57', '\u9ed1\u9c57\u5e7c\u9f8d\u5589\u4e0b\u552f\u4e00\u5012\u9577\u7684\u9c57\u7247\uff0c\u78b0\u5230\u4fbf\u5674\u51fa\u9f8d\u606f\u3002', ['pulse', { name: '\u9f8d\u606f', t: 8, p: 60 }], ['res', { k: 'resFire', n: 20 }], ['weak', { e: 'fire', c: 20, p: 20 }]],
    ['recruit', 'amulet', '\u6559\u5b98\u4eba\u5076\u7684\u8a13\u7df4\u5fbd\u7ae0', '\u4fee\u7df4\u5834\u6559\u5b98\u4eba\u5076\u80f8\u53e3\u7684\u5fbd\u7ae0\uff0c\u6234\u8457\u5b83\u7df4\u529f\u4e8b\u534a\u529f\u500d\u3002', ['exp', { p: 5 }], ['regen', { p: 1 }]],
    ['spartoi', 'shield', '\u9aa8\u5175\u9577\u7684\u9aa8\u76fe', '\u6c89\u9ed8\u7684\u9aa8\u5175\u9577\u7528\u540c\u888d\u9ab8\u9aa8\u62fc\u6210\u7684\u76fe\uff0c\u6572\u4e00\u4e0b\u9ab7\u9acf\u5175\u5c31\u6703\u7ad9\u8d77\u4f86\u3002', ['summon', { name: '\u9ab7\u9acf\u5175', p: 30 }], ['block', { c: 6 }]],
    ['hermit', 'amulet', '\u96b1\u9041\u738b\u7684\u5730\u7344\u72ac\u9805\u5708', '\u85a9\u723e\u74e6\u990a\u7684\u5730\u7344\u72ac\u6234\u7684\u9805\u5708\uff0c\u805e\u5230\u8840\u5473\u7684\u90a3\u4e00\u523b\u6700\u5147\u3002', ['petDmg', { p: 10 }], ['ambush', { p: 100 }]],
    ['gate', 'shield', '\u9435\u58c1\u5c07\u8ecd\u7684\u5854\u76fe', '\u6b63\u9580\u7684\u9435\u58c1\u5c07\u8ecd\u625b\u4e86\u4e00\u8f29\u5b50\u7684\u5854\u76fe\uff0c\u518d\u5927\u7684\u738b\u4e5f\u649e\u4e0d\u958b\u3002', ['block', { c: 6 }], ['bossCut', { p: 5 }]],
    ['tamer', 'chainsword', '\u99b4\u7378\u738b\u7684\u76ae\u97ad', '\u53d7\u8a5b\u5492\u7684\u99b4\u7378\u738b\u7684\u76ae\u97ad\uff0c\u97ad\u8072\u4e00\u97ff\u767e\u7378\u767c\u72c2\u3002', ['allyDmg', { p: 10 }], ['berserk', { p: 15 }]],
    ['sadtio', 'dagger', '\u8840\u796d\u53f8\u7684\u737b\u796d\u77ed\u5203', '\u795e\u5edf\u6df1\u8655\u7684\u8840\u796d\u53f8\u7528\u4f86\u737b\u796d\u7684\u77ed\u5203\uff0c\u523a\u4e0b\u53bb\u7684\u8840\u90fd\u6b78\u6301\u6709\u8005\u3002', ['lifesteal', { p: 2 }], ['magicCut', { p: 5 }]],
    ['bandit', 'boots', '\u6e38\u64ca\u982d\u5b50\u7684\u8f15\u9774', '\u5df4\u6d1b\u6253\u4e86\u5c31\u8dd1\u7684\u8f15\u9774\uff0c\u7e3d\u80fd\u6436\u5728\u5c0d\u624b\u524d\u9762\u51fa\u624b\u3002', ['ambush', { p: 100 }], ['atk', { p: 6 }]],
    ['tiger', 'ear', '\u767d\u864e\u738b\u7684\u7259\u98fe', '\u68ee\u6797\u767d\u864e\u738b\u5854\u52a0\u7684\u7360\u7259\uff0c\u53d7\u50b7\u8d8a\u91cd\u8d8a\u5147\u731b\u3002', ['melee', { p: 8 }], ['berserk', { p: 15 }], ['weak', { e: 'wind', c: 20, p: 20 }]],
    ['scarbeast', 'ring', '\u7570\u754c\u7378\u7684\u8b8a\u7570\u6838', '\u95c7\u9f8d\u50b7\u75d5\u88e1\u9577\u51fa\u7684\u7570\u754c\u7378\u6838\u5fc3\uff0c\u9084\u5728\u4e00\u4e0b\u4e00\u4e0b\u5730\u8df3\u52d5\u3002', ['poison', { c: 15, p: 2, k: 3 }], ['regen', { p: 1 }], ['vsWeak', { p: 15 }]],
    ['lizardk', 'shin', '\u8725\u8734\u738b\u7684\u9c57\u7247\u8b77\u817f', '\u5bc6\u6797\u8725\u8734\u738b\u6208\u672d\u7684\u9c57\u7247\uff0c\u5200\u69cd\u6cd5\u8853\u90fd\u96e3\u4ee5\u7a7f\u900f\u3002', ['guard', { p: 3 }], ['magicCut', { p: 3 }]],
    ['handy', 'gloves', '\u602a\u624b\u7684\u5438\u76e4\u624b\u5957', '\u6d77\u5e95\u96a7\u9053\u602a\u624b\u7684\u5438\u76e4\uff0c\u6293\u4f4f\u5c31\u4e0d\u653e\uff0c\u9084\u6703\u62db\u4f86\u89f8\u624b\u3002', ['entangle', { c: 10, p: 15 }], ['summon', { name: '\u89f8\u624b', p: 30 }]],
    ['dwarfgen', 'blunt2', '\u4f8f\u5112\u5927\u5c07\u8ecd\u7684\u6230\u65d7', '\u4f8f\u5112\u5927\u5c07\u8ecd\u63d2\u5728\u9663\u524d\u7684\u6230\u65d7\uff0c\u4eba\u8d8a\u591a\u65d7\u8d8a\u91cd\u3002', ['perAlly', { p: 2 }], ['teamDmg', { p: 4 }]],
    ['lykan2', 'helm', '\u72fc\u7fa4\u9996\u9818\u7684\u982d\u9aa8\u76d4', '\u5317\u5cf6\u72fc\u7fa4\u9996\u9818\u7684\u982d\u9aa8\uff0c\u6234\u4e0a\u5b83\u72fc\u7fa4\u4fbf\u8a8d\u4f60\u70ba\u738b\u3002', ['summon', { name: '\u72fc\u7fa4', p: 30 }], ['berserk', { p: 15 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['orcelder', 'wand', '\u5927\u9577\u8005\u7684\u9aa8\u6756', '\u5996\u9b54\u90e8\u843d\u5927\u9577\u8005\u7684\u9aa8\u6756\uff0c\u6572\u5730\u4e00\u4e0b\u8a5b\u5492\u8207\u6230\u58eb\u4e00\u8d77\u73fe\u8eab\u3002', ['curse', { c: 10, p: 10 }], ['summon', { name: '\u5996\u9b54\u6230\u58eb', p: 30 }]],
    ['griffin', 'bow', '\u683c\u5229\u82ac\u738b\u7684\u7ffc\u7fbd\u5f13', '\u8352\u5730\u683c\u5229\u82ac\u738b\u7684\u7ffc\u7fbd\u88fd\u6210\u7684\u5f13\uff0c\u7b2c\u4e00\u7bad\u7e3d\u662f\u6700\u72e0\u3002', ['ambush', { p: 100 }], ['pulse', { name: '\u4fef\u885d', t: 8, p: 60 }], ['weak', { e: 'wind', c: 20, p: 20 }]],
    ['kraken', 'belt', '\u5927\u738b\u70cf\u8cca\u7684\u58a8\u56ca', '\u5927\u738b\u70cf\u8cca\u7684\u58a8\u56ca\uff0c\u88ab\u6253\u4e2d\u6642\u4e00\u5718\u58a8\u5c31\u5674\u4e86\u51fa\u53bb\u3002', ['ink', { c: 15, p: 25 }], ['summon', { name: '\u89f8\u624b', p: 30 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['spiderq', 'cloak', '\u8718\u86db\u5973\u738b\u7684\u7d72\u7db2\u6597\u7bf7', '\u5730\u5e95\u8718\u86db\u5973\u738b\u7684\u7d72\u7db2\uff0c\u78b0\u5230\u7684\u4eba\u624b\u8173\u90fd\u6162\u4e86\u4e0b\u4f86\u3002', ['web', { c: 15, p: 15 }], ['summon', { name: '\u5c0f\u8718\u86db', p: 30 }], ['vsWeak', { p: 15 }]],
    ['keeper', 'amulet', '\u5b88\u5893\u4eba\u7684\u63d0\u71c8', '\u88ab\u907a\u5fd8\u7684\u5b88\u5893\u4eba\u63d0\u8457\u7684\u71c8\uff0c\u71c8\u706b\u4e0d\u6ec5\uff0c\u5b88\u5893\u4eba\u4e5f\u4e0d\u6703\u5012\u4e0b\u3002', ['summon', { name: '\u9ab7\u9acf', p: 30 }], ['lastStand', { cd: 180, p: 20 }]],
    ['one', 'ear', '\u5922\u9b58\u5e7c\u9f8d\u7684\u7720\u9c57', '\u6b50\u6d85\u8eab\u4e0a\u7684\u9c57\u7247\uff0c\u770b\u4e45\u4e86\u5c31\u6703\u6c89\u6c89\u7761\u53bb\u3002', ['control', { c: 5, d: 3, name: '\u7761\u7720' }], ['berserk', { p: 15 }], ['vsWeak', { p: 15 }]],
    ['warden', 'chainsword', '\u76e3\u7344\u9577\u7684\u9396\u934a', '\u5947\u5ca9\u76e3\u7344\u9577\u7684\u9396\u934a\uff0c\u9396\u4e0a\u7684\u56da\u72af\u518d\u4e5f\u9003\u4e0d\u6389\u3002', ['curse', { c: 10, p: 10 }], ['block', { c: 6 }]],
    ['pharaoh', 'helm', '\u6cd5\u8001\u7684\u9ec3\u91d1\u9762\u5177', '\u6cd5\u8001\u7684\u5f71\u5b50\u7559\u4e0b\u7684\u9762\u5177\uff0c\u9762\u5177\u4e0b\u7684\u773c\u775b\u4ecd\u5728\u8a5b\u5492\u76dc\u5893\u8005\u3002', ['curse', { c: 10, p: 10 }], ['summon', { name: '\u6728\u4e43\u4f0a', p: 30 }], ['weak', { e: 'fire', c: 20, p: 20 }]],
    ['bone', 'armor', '\u9f8d\u9aa8\u5b88\u885b\u7684\u9aa8\u7532', '\u9f8d\u9aa8\u5b88\u885b\u7684\u808b\u9aa8\u93a7\u7532\uff0c\u53d7\u64ca\u6642\u6703\u9707\u8d77\u4e00\u9663\u5730\u9cf4\u3002', ['shield', { t: 15, p: 5 }], ['reflect', { c: 15, p: 30 }]],
    ['antguard', 'gloves', '\u8fd1\u885b\u9577\u7684\u7532\u6bbc\u8b77\u624b', '\u5de8\u87fb\u8fd1\u885b\u9577\u7684\u7532\u6bbc\uff0c\u5175\u87fb\u807d\u5230\u5b83\u7684\u8072\u97f3\u5c31\u6703\u8d95\u4f86\u3002', ['summon', { name: '\u5175\u87fb', p: 30 }], ['physCut', { p: 5 }]],
    ['rat', 'dagger', '\u6bd2\u9f20\u738b\u7684\u9f20\u7259', '\u4e0b\u6c34\u9053\u6bd2\u9f20\u738b\u7684\u9580\u7259\uff0c\u54ac\u904e\u7684\u50b7\u53e3\u6c38\u9060\u4e0d\u6703\u4e7e\u6de8\u3002', ['poison', { c: 15, p: 2, k: 5 }], ['hunt', { p: 12 }]],
    ['golem', 'ring', '\u9b54\u5c0e\u4eba\u5076\u7684\u6838\u5fc3', '\u5931\u63a7\u9b54\u5c0e\u4eba\u5076\u7684\u52d5\u529b\u6838\u5fc3\uff0c\u540c\u6642\u64cb\u5f97\u4f4f\u528d\u8207\u9b54\u6cd5\u3002', ['guard', { p: 3 }], ['magicDmg', { p: 8 }], ['vsWeak', { p: 15 }]],
    ['watcher', 'cloak', '\u76e3\u8996\u8005\u7684\u6697\u5f71\u62ab\u98a8', '\u6697\u5f71\u76e3\u8996\u8005\u7684\u62ab\u98a8\uff0c\u85cf\u8eab\u5176\u4e2d\uff0c\u51fa\u624b\u524d\u6c92\u4eba\u770b\u5f97\u898b\u3002', ['ambush', { p: 100 }], ['blind', { c: 10, p: 20 }]],
    ['giantking', 'shield', '\u5b88\u9675\u738b\u7684\u5893\u7891\u76fe', '\u5de8\u4eba\u5893\u5b88\u9675\u738b\u4ee5\u5893\u7891\u6539\u6210\u7684\u76fe\uff0c\u4ea1\u9b42\u9084\u5728\u7891\u5f8c\u5b88\u8457\u3002', ['shield', { t: 15, p: 5 }], ['summon', { name: '\u5de8\u4eba\u4ea1\u9b42', p: 30 }]],
    ['crystal', 'amulet', '\u92fc\u5fc3\u5de8\u50cf\u7684\u6c34\u6676\u5fc3', '\u6c34\u6676\u6d1e\u92fc\u5fc3\u5de8\u50cf\u80f8\u4e2d\u7684\u6c34\u6676\uff0c\u6eab\u6f64\u7684\u5149\u6703\u6162\u6162\u6cbb\u597d\u50b7\u53e3\u3002', ['block', { c: 6 }], ['regen', { p: 1 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['ghoulking', 'claw', '\u98df\u5c4d\u9b3c\u738b\u7684\u8150\u722a', '\u683c\u9b6f\u8150\u721b\u7684\u722a\u5b50\uff0c\u6495\u958b\u7684\u50b7\u53e3\u6703\u721b\u4e0b\u53bb\uff0c\u5403\u6389\u7684\u751f\u547d\u6703\u56de\u4f86\u3002', ['poison', { c: 15, p: 2, k: 3 }], ['killHp', { p: 2 }]],
    ['elder13', 'ear', '\u8001\u9577\u8001\u7684\u667a\u6167\u8033\u74b0', '\u5730\u76e3\u8001\u9577\u8001\u6b50\u5df4\u7684\u8033\u74b0\uff0c\u807d\u5f97\u898b\u5492\u6587\uff0c\u4e5f\u64cb\u5f97\u4f4f\u5492\u6587\u3002', ['shield', { t: 15, p: 5 }], ['curse', { c: 10, p: 10 }]],
    ['pan', 'wand', '\u6f58\u6069\u7684\u6c61\u67d3\u7b1b', '\u6c61\u67d3\u7684\u68ee\u6797\u4e4b\u4e3b\u6f58\u6069\u7684\u7b1b\u5b50\uff0c\u7b1b\u8072\u8b93\u85e4\u8513\u7e8f\u4e0a\u6575\u4eba\u3002', ['entangle', { c: 10, p: 15 }], ['regen', { p: 1 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['dudama', 'blunt2', '\u5927\u65cf\u9577\u7684\u6230\u65a7', '\u90fd\u9054\u746a\u62c9\u5927\u65cf\u9577\u7684\u6230\u65a7\uff0c\u8209\u8d77\u4f86\u5168\u65cf\u90fd\u6703\u8ddf\u8457\u885d\u3002', ['summon', { name: '\u5996\u9b54\u6230\u58eb', p: 30 }], ['perAlly', { p: 2 }]],
    ['crypt18', 'sword1', '\u5c4d\u9aa8\u5c07\u7684\u9aa8\u5203', '\u5947\u5ca9\u5893\u7a74\u5c4d\u9aa8\u5c07\u7684\u9aa8\u5203\uff0c\u63e1\u8457\u5b83\u7684\u4eba\u5012\u4e0b\u5f8c\u9084\u80fd\u518d\u7ad9\u8d77\u4f86\u3002', ['block', { c: 6 }], ['revive', { cd: 240, h: 20 }]],
    ['lykan', 'amulet', '\u840a\u5361\u7684\u6708\u7259\u9805\u934a', '\u72fc\u4eba\u982d\u76ee\u840a\u5361\u7684\u9805\u934a\uff0c\u6708\u7259\u5f62\u7684\u7360\u7259\u5c08\u54ac\u6b98\u8840\u7684\u7375\u7269\u3002', ['hunt', { p: 12 }], ['ambush', { p: 100 }]],
    ['kastel', 'belt', '\u6398\u5730\u5c07\u8ecd\u7684\u7926\u5de5\u8170\u5e36', '\u5361\u53f8\u7279\u6398\u5730\u5c07\u8ecd\u7684\u8170\u5e36\uff0c\u4e00\u62cd\u5730\u9762\u5c31\u9707\u5f97\u5230\u8655\u90fd\u662f\u571f\u77f3\u3002', ['pulse', { name: '\u5730\u9707', t: 8, p: 60 }], ['summon', { name: '\u5361\u53f8\u7279', p: 30 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['shelob', 'ring', '\u6bd2\u86db\u7684\u6bd2\u817a', '\u6c99\u4e0b\u6bd2\u86db\u590f\u6d1b\u7684\u6bd2\u817a\uff0c\u6bd2\u6db2\u4e00\u6cbe\u4e0a\u5c31\u52d5\u5f48\u4e0d\u5f97\u3002', ['poison', { c: 15, p: 2, k: 3 }], ['entangle', { c: 10, p: 15 }]],
    ['ogre23', 'ring', '\u98df\u4eba\u5996\u7cbe\u968a\u9577\u7684\u9435\u6307\u74b0', '\u98df\u4eba\u5996\u7cbe\u968a\u9577\u7684\u9435\u6307\u74b0\uff0c\u6253\u5f97\u8d8a\u51f6\u6436\u5f97\u8d8a\u591a\u3002', ['berserk', { p: 15 }], ['gold', { p: 10 }]],
    ['ogre24', 'belt', '\u98df\u4eba\u5996\u7cbe\u796d\u53f8\u7684\u9aa8\u9234', '\u98df\u4eba\u5996\u7cbe\u796d\u53f8\u7684\u9aa8\u9234\uff0c\u9234\u8072\u662f\u8a5b\u5492\u4e5f\u662f\u795d\u798f\u3002', ['curse', { c: 10, p: 10 }], ['regen', { p: 1 }]],
    ['skelwar', 'sword2', '\u9ab7\u9acf\u528d\u8056\u7684\u53e4\u528d', '\u9f8d\u8c37\u9ab7\u9acf\u528d\u8056\u7684\u53e4\u528d\uff0c\u64cb\u4e0b\u4e00\u528d\u5c31\u9084\u4e00\u528d\uff0c\u5012\u4e0b\u4e86\u4e5f\u6703\u518d\u7ad9\u8d77\u4f86\u3002', ['block', { c: 6 }], ['blockNext', { p: 50 }], ['revive', { cd: 240, h: 20 }]],
    ['monia', 'gloves', '\u83ab\u59ae\u4e9e\u7684\u6bd2\u7d72\u624b\u5957', '\u7e54\u7db2\u7684\u83ab\u59ae\u4e9e\u5973\u738b\u7528\u6bd2\u7d72\u7e54\u7684\u624b\u5957\u3002', ['entangle', { c: 10, p: 15 }], ['poison', { c: 15, p: 2, k: 3 }]],
    ['aruba', 'blunt2', '\u5de8\u4eba\u9996\u9818\u7684\u6230\u9318', '\u963f\u9b6f\u5df4\u5de8\u4eba\u9996\u9818\u7684\u6230\u9318\uff0c\u7838\u4e0b\u53bb\u6574\u7247\u5730\u90fd\u5728\u6416\u3002', ['pulse', { name: '\u5730\u9707', t: 8, p: 60 }], ['berserk', { p: 15 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['scuba', 'cloak', '\u6230\u722d\u6bcd\u540e\u7684\u7fc5\u819c', '\u601d\u514b\u5df4\u6230\u722d\u6bcd\u540e\u7684\u7fc5\u819c\uff0c\u632f\u7fc5\u4e00\u6b21\u5168\u8ecd\u90fd\u8ddf\u8457\u885d\u3002', ['summon', { name: '\u601d\u514b\u5df4', p: 30 }], ['teamDmg', { p: 4 }]],
    ['scubaq', 'helm', '\u601d\u514b\u5df4\u5973\u5e1d\u7684\u51a0\u5195', '\u9f8d\u8c37\u6df1\u8655\u601d\u514b\u5df4\u5973\u5e1d\u7684\u51a0\u5195\uff0c\u8b77\u8457\u5973\u5e1d\uff0c\u4e5f\u8b77\u8457\u5979\u7684\u50d5\u5f9e\u3002', ['shield', { t: 15, p: 5 }], ['allyDmg', { p: 10 }]],
    ['whiteant', 'belt', '\u5de5\u5175\u9577\u7684\u87fb\u9178\u74f6', '\u767d\u87fb\u5de2\u5de5\u5175\u9577\u7684\u87fb\u9178\u74f6\uff0c\u6f51\u4e0a\u53bb\u7684\u76d4\u7532\u6703\u6162\u6162\u6eb6\u6389\u3002', ['curse', { c: 10, p: 10, name: '\u9178\u8755' }], ['summon', { name: '\u5de5\u5175\u87fb', p: 30 }]],
    ['naga', 'wand', '\u86c7\u5973\u796d\u53f8\u7684\u86c7\u6756', '\u5730\u4e0b\u6c34\u9053\u86c7\u5973\u796d\u53f8\u7684\u86c7\u6756\uff0c\u5492\u6587\u7e5e\u8457\u6756\u8eab\u76e4\u6210\u4e00\u9053\u76fe\u3002', ['curse', { c: 10, p: 10 }], ['shield', { t: 15, p: 5 }], ['weak', { e: 'water', c: 20, p: 20 }]],
    ['eyes', 'ear', '\u5343\u773c\u7684\u51dd\u8996\u4e4b\u773c', '\u6b50\u5eab\u5343\u96bb\u773c\u775b\u88e1\u7684\u4e00\u96bb\uff0c\u88ab\u5b83\u76ef\u4e0a\u7684\u6703\u8b8a\u6210\u77f3\u982d\u3002', ['control', { c: 5, d: 3, name: '\u77f3\u5316' }], ['invuln', { th: 30, d: 2, cd: 120 }], ['weak', { e: 'earth', c: 20, p: 20 }]],
    ['armor37', 'shield', '\u5b88\u9580\u5de8\u50cf\u7684\u77f3\u76fe', '\u8c61\u7259\u5854\u5b88\u9580\u5de8\u50cf\u7684\u77f3\u81c2\u5316\u6210\u7684\u5de8\u76fe\uff0c\u4ec0\u9ebc\u90fd\u64cb\u5f97\u4e0b\u4f86\u3002', ['shield', { t: 15, p: 5 }], ['block', { c: 6 }]],
    ['armor38', 'armor', '\u7a7a\u6bbc\u9a0e\u58eb\u7684\u93a7\u7532', '\u8c61\u7259\u5854\u7a7a\u6bbc\u9a0e\u58eb\u7684\u93a7\u7532\uff0c\u88e1\u9762\u7a7a\u7121\u4e00\u4eba\uff0c\u537b\u6c38\u9060\u4e0d\u6703\u5012\u3002', ['block', { c: 6 }], ['revive', { cd: 240, h: 20 }]],
    ['reaper', 'spear', '\u6536\u9b42\u8005\u7684\u942e\u5200', '\u8c61\u7259\u5854\u6536\u9b42\u8005\u7684\u942e\u5200\uff0c\u6bcf\u6536\u8d70\u4e00\u500b\u9b42\u5c31\u591a\u4e00\u5206\u529b\u3002', ['killMp', { p: 3 }], ['ambush', { p: 100 }]],
    ['wraith', 'amulet', '\u54c0\u6ce3\u4ea1\u9748\u7684\u6dda\u6ef4', '\u8c61\u7259\u5854\u54c0\u6ce3\u4ea1\u9748\u7684\u773c\u6dda\uff0c\u51b0\u51b7\u5f97\u9023\u6b7b\u4ea1\u90fd\u78b0\u4e0d\u5230\u3002', ['invuln', { th: 30, d: 2, cd: 120 }], ['poison', { c: 15, p: 2, k: 3 }]],
    ['ohm1', 'gloves', '\u6b50\u59c6\u7d71\u9818\u7684\u72c2\u6230\u8b77\u8155', '\u72c2\u66b4\u7684\u6b50\u59c6\u7d71\u9818\u7684\u8b77\u8155\uff0c\u8d8a\u75db\u6253\u5f97\u8d8a\u72e0\u3002', ['berserk', { p: 15 }], ['shield', { t: 15, p: 5 }]],
    ['remnant', 'amulet', '\u85a9\u6069\u7684\u6307\u63ee\u5b98\u5fbd\u7ae0', '\u6b98\u5175\u6307\u63ee\u5b98\u85a9\u6069\u7684\u5fbd\u7ae0\uff0c\u6b98\u5175\u5011\u9084\u5728\u7b49\u5b83\u7684\u865f\u4ee4\u3002', ['allyDmg', { p: 10 }], ['summon', { name: '\u6b98\u5175', p: 30 }]],
    ['bast', 'wand', '\u5b88\u5893\u795e\u5b98\u7684\u6b0a\u6756', '\u91d1\u5b57\u5854\u5b88\u5893\u795e\u5b98\u7684\u6b0a\u6756\uff0c\u8a5b\u5492\u5165\u4fb5\u8005\uff0c\u4e5f\u559a\u9192\u5012\u4e0b\u7684\u5b88\u5893\u4eba\u3002', ['curse', { c: 10, p: 10 }], ['revive', { cd: 240, h: 20 }], ['weak', { e: 'fire', c: 20, p: 20 }]],
    ['elemlab', 'ring', '\u56db\u5143\u7d20\u6838\u5fc3\u788e\u7247', '\u5931\u63a7\u7684\u56db\u5143\u7d20\u6838\u5fc3\u5d29\u4e0b\u7684\u788e\u7247\uff0c\u56db\u7a2e\u529b\u91cf\u4e92\u76f8\u62b5\u6d88\u3002', ['res4', { n: 10 }], ['shield', { t: 15, p: 5 }], ['weakAura', { e: 'rand', t: 12, p: 20 }]],
    ['necro', 'spear', '\u6559\u982d\u7684\u96d9\u5203\u621f', '\u51a5\u6cd5\u8ecd\u6559\u982d\u7684\u96d9\u5203\u621f\uff0c\u653b\u5b88\u4e00\u9ad4\u3002', ['berserk', { p: 15 }], ['block', { c: 6 }]],
    ['jelly', 'belt', '\u679c\u51cd\u738b\u7684\u9ecf\u6db2', '\u706b\u7130\u4e4b\u5f71\u679c\u51cd\u738b\u7684\u9ecf\u6db2\uff0c\u50b7\u53e3\u6cbe\u4e0a\u5c31\u6162\u6162\u5408\u8d77\u4f86\u3002', ['regen', { p: 1 }], ['invuln', { th: 30, d: 2, cd: 120 }], ['absorb', { e: 'fire', p: 20 }]],
    ['wingdemon', 'boots', '\u7ffc\u9b54\u6559\u5b98\u7684\u8760\u7ffc\u9774', '\u4fee\u7df4\u5730\u76e3\u7ffc\u9b54\u6559\u5b98\u7684\u9774\u5b50\uff0c\u5f9e\u9ad8\u8655\u64b2\u4e0b\u7684\u7b2c\u4e00\u64ca\u6700\u81f4\u547d\u3002', ['ambush', { p: 100 }], ['shield', { t: 15, p: 5 }], ['weak', { e: 'wind', c: 20, p: 20 }]],
    ['ogrechief', 'ear', '\u5927\u9996\u9818\u7684\u7378\u7259\u8033\u74b0', '\u90aa\u60e1\u7684\u98df\u4eba\u5996\u7cbe\u5927\u9996\u9818\u7684\u8033\u74b0\uff0c\u6234\u4e0a\u5b83\u5c0f\u5f1f\u5011\u90fd\u6703\u4f86\u5e6b\u5fd9\u3002', ['berserk', { p: 15 }], ['summon', { name: '\u98df\u4eba\u5996\u7cbe', p: 30 }]],
    ['desire', 'wand', '\u56db\u5143\u4e4b\u4e3b\u7684\u5143\u7d20\u7403', '\u617e\u671b\u6d1e\u7a74\u56db\u5143\u4e4b\u4e3b\u7684\u5143\u7d20\u7403\uff0c\u56db\u7a2e\u5143\u7d20\u8f2a\u6d41\u5b88\u8b77\u6301\u6709\u8005\u3002', ['magicDmg', { p: 8 }], ['shield', { t: 15, p: 5 }], ['regen', { p: 1 }], ['weakAura', { e: 'rand', t: 12, p: 20 }], ['vsWeak', { p: 15 }]],
    ['lab', 'gloves', '\u8a66\u4f5c\u5175\u5668\u7684\u6a5f\u68b0\u81c2', '\u9b54\u65cf\u5be6\u9a57\u5ba4\u8a66\u4f5c\u5175\u5668\u7684\u6a5f\u68b0\u81c2\uff0c\u58de\u4e86\u4e5f\u6703\u81ea\u5df1\u91cd\u65b0\u555f\u52d5\u3002', ['block', { c: 6 }], ['revive', { cd: 240, h: 20 }], ['vsWeak', { p: 15 }]]
  ];

  
  var LIST2 = [
    ["fill_m01", "ear", "\u4ed9\u4eba\u638c\u72d7\u7684\u5c16\u523a\u8033\u98fe", "\u4ed9\u4eba\u638c\u72d7\u8033\u908a\u7684\u4e00\u64ae\u786c\u523a\uff0c\u78b0\u5230\u7684\u4eba\u90fd\u6703\u6328\u4e0a\u4e00\u4e0b\u3002", "\u4ed9\u4eba\u638c\u72d7", ["thorn", {"c": 20, "p": 5}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_m02", "gloves", "\u760b\u72c2\u4ed9\u4eba\u638c\u7684\u523a\u624b\u5957", "\u760b\u72c2\u4ed9\u4eba\u638c\u7684\u523a\u76ae\u7e2b\u6210\u7684\u624b\u5957\uff0c\u8d8a\u88ab\u6253\u8d8a\u60f3\u9084\u624b\u3002", "\u760b\u72c2\u4ed9\u4eba\u638c", ["reflect", {"c": 15, "p": 30}], ["revenge", {"p": 50}]],
    ["fill_m03", "helm", "\u5b62\u5b50\u4eba\u7684\u83cc\u5e3d", "\u5b62\u5b50\u4eba\u982d\u4e0a\u7684\u83cc\u5098\uff0c\u88e1\u9762\u585e\u6eff\u4e86\u96a8\u6642\u6703\u7206\u958b\u7684\u5b62\u5b50\u3002", "\u5b62\u5b50\u4eba", ["poison", {"c": 15, "p": 2, "k": 3}], ["bomb", {"name": "\u5b62\u5b50", "c": 10, "p": 40}]],
    ["fill_m04", "spear", "\u9ab7\u9acf\u69cd\u5175\u7684\u9aa8\u77db", "\u9ab7\u9acf\u69cd\u5175\u4e00\u8f29\u5b50\u53ea\u6703\u5f80\u540c\u4e00\u500b\u5730\u65b9\u523a\uff0c\u523a\u5230\u7a7f\u70ba\u6b62\u3002", "\u9ab7\u9acf\u69cd\u5175", ["focus", {"p": 3, "k": 5}]],
    ["fill_m05", "armor", "\u72b0\u72f3\u7684\u6372\u6bbc\u7532", "\u72b0\u72f3\u6372\u8d77\u4f86\u7684\u786c\u6bbc\uff0c\u91cd\u64ca\u6253\u4e0a\u53bb\u53ea\u6703\u6ed1\u958b\u3002", "\u72b0\u72f3", ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_m06", "belt", "\u767d\u87fb\u7684\u9178\u56ca", "\u767d\u87fb\u8179\u4e2d\u7684\u9178\u56ca\uff0c\u6f51\u4e0a\u53bb\u9023\u77f3\u982d\u90fd\u6703\u9b06\u52d5\u3002", "\u5de8\u5927\u767d\u879e\u87fb", ["curse", {"c": 10, "p": 10, "name": "\u9178\u8755"}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_m07", "shield", "\u7532\u87f2\u7684\u786c\u6bbc\u76fe", "\u7532\u87f2\u7684\u80cc\u6bbc\uff0c\u64cb\u5f97\u4f4f\u528d\uff0c\u66f4\u64cb\u5f97\u4f4f\u91cd\u9318\u3002", "\u7532\u87f2", ["block", {"c": 6}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_m08", "boots", "\u9df9\u7345\u7684\u7ffc\u722a\u9774", "\u9df9\u7345\u4fef\u885d\u6642\u7684\u722a\u5b50\uff0c\u7b2c\u4e00\u64ca\u7e3d\u662f\u5f9e\u98a8\u88e1\u4f86\u3002", "\u9df9\u7345", ["ambush", {"p": 100}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_m09", "ring", "\u6bd2\u87f2\u7684\u6bd2\u56ca", "\u6bd2\u87f2\u7684\u6bd2\u56ca\uff0c\u8d8a\u865b\u5f31\u7684\u7375\u7269\u8d8a\u7d93\u4e0d\u8d77\u3002", "\u6bd2\u87f2", ["poison", {"c": 15, "p": 2, "k": 3}], ["vsMarked", {"p": 15}]],
    ["fill_m10", "cloak", "\u7ffc\u8718\u86db\u7684\u7d72\u7ffc", "\u7ffc\u8718\u86db\u632f\u7fc5\u6642\u7051\u4e0b\u7684\u7d72\uff0c\u4e00\u9583\u8eab\u5c31\u4e0d\u898b\u4e86\u3002", "\u7ffc\u8718\u86db", ["web", {"c": 15, "p": 15}], ["phase", {"c": 5}]],
    ["fill_m11", "shin", "\u6c99\u6f20\u8725\u8734\u7684\u9c57\u7247\u8b77\u817f", "\u6c99\u6f20\u8725\u8734\u7684\u9c57\u7247\uff0c\u88ab\u6c99\u66b4\u6253\u904e\u53cd\u800c\u66f4\u7d50\u5be6\u3002", "\u6c99\u6f20\u8725\u8734", ["absorb", {"e": "earth", "p": 20}], ["guard", {"p": 3}]],
    ["fill_m12", "sword1", "\u76dc\u8cca\u5718\u7684\u5f4e\u5200", "\u76dc\u8cca\u5718\u6230\u58eb\u7684\u5f4e\u5200\uff0c\u780d\u5012\u4e00\u500b\u5c31\u60f3\u518d\u6436\u4e0b\u4e00\u500b\u3002", "\u76dc\u8cca\u5718\u6230\u58eb", ["gold", {"p": 10}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_m13", "bow", "\u76dc\u8cca\u5718\u7684\u77ed\u5f13", "\u76dc\u8cca\u5718\u5f13\u624b\u7684\u77ed\u5f13\uff0c\u9023\u5c04\u5230\u7b2c\u4e94\u7bad\u6642\u624b\u6700\u7a69\u3002", "\u76dc\u8cca\u5718\u5f13\u624b", ["ranged", {"p": 8}], ["echo", {"p": 100}]],
    ["fill_m14", "wand", "\u76dc\u8cca\u5718\u7684\u5492\u6756", "\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b\u7684\u5492\u6756\uff0c\u5492\u6587\u88e1\u5e36\u8457\u71d2\u707c\u7684\u5473\u9053\u3002", "\u76dc\u8cca\u5718\u9b54\u6cd5\u5e2b", ["mpSteal", {"c": 15, "n": 5}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m15", "amulet", "\u60e1\u9748\u7684\u51a5\u706b", "\u8239\u8236\u4e4b\u5893\u7684\u51a5\u706b\uff0c\u98c4\u5ffd\u5f97\u9023\u5200\u90fd\u780d\u4e0d\u4e2d\u3002", "\u60e1\u9748", ["killMp", {"p": 3}], ["phase", {"c": 5}]],
    ["fill_m16", "claw", "\u5be6\u9a57\u9ad4\u7684\u8150\u722a", "\u5be6\u9a57\u9ad4\u541e\u4e0b\u7684\u7375\u7269\uff0c\u9023\u6700\u5f8c\u4e00\u53e3\u529b\u6c23\u90fd\u4e0d\u6d6a\u8cbb\u3002", "\u60e1\u9b54\u5be6\u9a57\u9ad4(\u98df\u8150\u7378)", ["killHp", {"p": 2}], ["overkill", {"p": 50}]],
    ["fill_m17", "ear", "\u5be6\u9a57\u9ad4\u7684\u706b\u6838\u8033\u74b0", "\u5be6\u9a57\u9ad4\u9ad4\u5167\u7684\u706b\u6838\uff0c\u9760\u8457\u706b\u7130\u6d3b\u4e0b\u53bb\u3002", "\u60e1\u9b54\u5be6\u9a57\u9ad4(\u6df1\u6df5\u706b\u9748)", ["absorb", {"e": "fire", "p": 20}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m18", "dagger", "\u85cd\u820c\u7684\u820c\u523a", "\u85cd\u820c\u7684\u820c\u523a\uff0c\u8214\u4e00\u6b21\u5c31\u505c\u4e0d\u4e0b\u4f86\u3002", "\u85cd\u820c", ["lifesteal", {"p": 2}], ["focus", {"p": 3, "k": 5}]],
    ["fill_m19", "dual", "\u6c99\u9c2d\u7684\u96d9\u9c2d\u5203", "\u6c99\u9c2d\u5728\u6c99\u4e2d\u6e38\u52d5\u7684\u5169\u7247\u9c2d\uff0c\u4e00\u4f86\u4e00\u56de\u90fd\u662f\u5200\u3002", "\u6c99\u9c2d", ["double", {"c": 10}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_m20", "katana", "\u528d\u9f52\u864e\u7684\u528d\u9f52\u5200", "\u528d\u9f52\u864e\u7684\u9577\u7259\u78e8\u6210\u7684\u5200\uff0c\u7b49\u6700\u597d\u7684\u90a3\u4e00\u523b\u624d\u51fa\u624b\u3002", "\u528d\u9f52\u864e", ["iai", {"t": 6, "p": 250}], ["execute", {"c": 5, "p": 10}]],
    ["fill_m21", "belt", "\u98df\u8150\u7378\u7684\u80c3\u888b", "\u98df\u8150\u7378\u7684\u80c3\u888b\uff0c\u8d8a\u5403\u8d8a\u6709\u529b\u6c23\u3002", "\u98df\u8150\u7378", ["killHp", {"p": 2}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_m22", "ring", "\u7279\u63d0\u65af\u7684\u89f8\u9b1a\u74b0", "\u7279\u63d0\u65af\u7684\u89f8\u9b1a\uff0c\u7e8f\u4f4f\u7684\u7375\u7269\u6703\u88ab\u62d6\u9032\u6df1\u6c34\u3002", "\u7279\u63d0\u65af", ["entangle", {"c": 10, "p": 15}], ["weak", {"e": "water", "c": 20, "p": 20}]],
    ["fill_m23", "amulet", "\u9583\u96fb\u7403\u7684\u96f7\u6838", "\u9583\u96fb\u7403\u7684\u96f7\u6838\uff0c\u96fb\u5149\u6703\u5f9e\u4e00\u500b\u4eba\u8df3\u5230\u53e6\u4e00\u500b\u4eba\u8eab\u4e0a\u3002", "\u9583\u96fb\u7403", ["chain", {"c": 15, "p": 50}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_m24", "spear", "\u6df7\u6c8c\u53f8\u796d\u7684\u9577\u621f", "\u6df7\u6c8c\u53f8\u796d\u7684\u9577\u621f\uff0c\u8a5b\u5492\u4e00\u5c64\u4e00\u5c64\u523b\u9032\u540c\u4e00\u9053\u50b7\u53e3\u3002", "\u6df7\u6c8c\u7684\u53f8\u796d(\u69cd\u5175)", ["curse", {"c": 10, "p": 10}], ["focus", {"p": 3, "k": 5}]],
    ["fill_m25", "sword2", "\u6df7\u6c8c\u9a0e\u5175\u7684\u5927\u528d", "\u6df7\u6c8c\u9a0e\u5175\u7684\u5927\u528d\uff0c\u780d\u7a7f\u4e00\u500b\u9084\u4e0d\u5920\u3002", "\u6df7\u6c8c\u7684\u53f8\u796d(\u9a0e\u5175)", ["melee", {"p": 8}], ["overkill", {"p": 50}]],
    ["fill_m26", "gloves", "\u6df7\u6c8c\u91ce\u7378\u7684\u722a\u5957", "\u6df7\u6c8c\u91ce\u7378\u7684\u722a\u5957\uff0c\u6328\u7684\u6bcf\u4e00\u4e0b\u90fd\u6703\u8a18\u4f4f\u3002", "\u6df7\u6c8c\u7684\u53f8\u796d(\u91ce\u7378)", ["berserk", {"p": 15}], ["revenge", {"p": 50}]],
    ["fill_m27", "cloak", "\u7ffc\u9b54\u7684\u8760\u7ffc", "\u7ffc\u9b54\u7684\u8760\u7ffc\uff0c\u6536\u8d77\u4f86\u5c31\u6c92\u4eba\u770b\u5f97\u898b\u3002", "\u7ffc\u9b54", ["stealth", {"t": 15, "p": 150}], ["phase", {"c": 5}]],
    ["fill_m28", "helm", "\u963f\u52aa\u65af\u7684\u80e1\u72fc\u982d\u76d4", "\u80e1\u72fc\u795e\u963f\u52aa\u65af\u7684\u982d\u76d4\uff0c\u770b\u5f97\u898b\u6bcf\u500b\u7375\u7269\u5269\u4e0b\u7684\u58fd\u547d\u3002", "\u5e95\u6bd4\u65af \u963f\u52aa\u65af", ["hunt", {"p": 12}], ["execute", {"c": 5, "p": 10}]],
    ["fill_m29", "dagger", "\u9ed1\u963f\u52aa\u65af\u7684\u51a5\u5203", "\u9ed1\u963f\u52aa\u65af\u7684\u51a5\u5203\uff0c\u7559\u4e0b\u7684\u5370\u8a18\u4e94\u79d2\u5f8c\u624d\u6703\u767c\u4f5c\u3002", "\u5e95\u6bd4\u65af \u963f\u52aa\u65af(\u9ed1)", ["vsMarked", {"p": 15}], ["bomb", {"name": "\u51a5\u5370", "c": 10, "p": 40}]],
    ["fill_m30", "ear", "\u5df4\u65af\u7684\u8c93\u773c\u8033\u74b0", "\u5df4\u65af\u7684\u8c93\u773c\uff0c\u76ef\u4f4f\u7684\u7375\u7269\u770b\u4e0d\u6e05\u65b9\u5411\u3002", "\u5e95\u6bd4\u65af \u5df4\u65af", ["blind", {"c": 10, "p": 20}], ["phase", {"c": 5}]],
    ["fill_m31", "wand", "\u7d05\u5df4\u65af\u7684\u65e5\u8f2a\u6756", "\u7d05\u5df4\u65af\u7684\u65e5\u8f2a\u6756\uff0c\u65e5\u5149\u5e95\u4e0b\u842c\u7269\u90fd\u6015\u706b\u3002", "\u5e95\u6bd4\u65af \u5df4\u65af(\u7d05)", ["magicDmg", {"p": 8}], ["weakAura", {"e": "fire", "t": 12, "p": 20}]],
    ["fill_m32", "shield", "\u8fd1\u885b\u968a\u9577\u7684\u7d0b\u7ae0\u76fe", "\u8fd1\u885b\u968a\u9577\u7684\u7d0b\u7ae0\u76fe\uff0c\u625b\u4f4f\u4e86\uff0c\u5168\u968a\u5c31\u80fd\u5f80\u524d\u885d\u3002", "\u62c9\u65af\u5854\u5df4\u5fb7\u8fd1\u885b\u968a\u968a\u9577", ["blockNext", {"p": 50}], ["bigHitCut", {"th": 20, "p": 25}], ["teamDmg", {"p": 4}]],
    ["fill_m33", "boots", "\u7ffc\u9f8d\u7684\u76ae\u9774", "\u7ffc\u9f8d\u7684\u76ae\u9774\uff0c\u8e29\u904e\u7684\u98a8\u90fd\u8b8a\u5f97\u92d2\u5229\u3002", "\u7ffc\u9f8d", ["atk", {"p": 6}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_m34", "ring", "\u5c0f\u773c\u9b54\u7684\u773c\u73e0", "\u5c0f\u773c\u9b54\u7684\u773c\u73e0\uff0c\u88ab\u770b\u4e0a\u4e00\u773c\u8173\u5c31\u52d5\u4e0d\u4e86\u3002", "\u5c0f\u5e7b\u8c61\u773c\u9b54", ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_m35", "armor", "\u6bad\u5c4d\u738b\u7684\u8150\u7532", "\u6bad\u5c4d\u738b\u7684\u8150\u7532\uff0c\u88ab\u6253\u5f97\u8d8a\u6158\uff0c\u9084\u624b\u8d8a\u72e0\u3002", "\u6050\u6016\u7684\u6bad\u5c4d\u738b", ["regen", {"p": 1}], ["revenge", {"p": 50}]],
    ["fill_m36", "belt", "\u827e\u8389\u7d72\u7684\u86c7\u9c57\u8170\u5e36", "\u827e\u8389\u7d72\u7684\u86c7\u9c57\uff0c\u6bd2\u8207\u77f3\u5316\u5f9e\u4f86\u4e0d\u5206\u5bb6\u3002", "\u827e\u8389\u7d72", ["poison", {"c": 15, "p": 2, "k": 3}], ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}]],
    ["fill_m37", "amulet", "\u6728\u4e43\u4f0a\u738b\u7684\u8056\u7532\u87f2", "\u6728\u4e43\u4f0a\u738b\u966a\u846c\u7684\u8056\u7532\u87f2\uff0c\u8a5b\u5492\u5165\u4fb5\u8005\u71d2\u6210\u7070\u3002", "\u6728\u4e43\u4f0a\u738b", ["curse", {"c": 10, "p": 10}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m38", "cloak", "\u5438\u8840\u9b3c\u7684\u8840\u8272\u6597\u7bf7", "\u5438\u8840\u9b3c\u7684\u6597\u7bf7\uff0c\u5438\u4f86\u7684\u8840\u6703\u5728\u8eab\u4e0a\u51dd\u6210\u4e00\u5c64\u6bbc\u3002", "\u99ac\u6606\u65af\u5438\u8840\u9b3c", ["lifesteal", {"p": 2}], ["dmgShield", {"p": 3}]],
    ["fill_m39", "shin", "\u571f\u7cbe\u9748\u738b\u7684\u5ca9\u8b77\u817f", "\u571f\u7cbe\u9748\u738b\u7684\u5ca9\u8b77\u817f\uff0c\u5927\u5730\u7684\u529b\u91cf\u50b7\u4e0d\u4e86\u5b83\u7684\u4e3b\u4eba\u3002", "\u571f\u7cbe\u9748\u738b", ["absorb", {"e": "earth", "p": 20}], ["weakAura", {"e": "earth", "t": 12, "p": 20}]],
    ["fill_m40", "ring", "\u6c34\u7cbe\u9748\u738b\u7684\u6c34\u6ef4\u6212", "\u6c34\u7cbe\u9748\u738b\u7684\u6c34\u6ef4\uff0c\u6f6e\u6c34\u6703\u66ff\u5b83\u7684\u4e3b\u4eba\u7642\u50b7\u3002", "\u6c34\u7cbe\u9748\u738b", ["absorb", {"e": "water", "p": 20}], ["weakAura", {"e": "water", "t": 12, "p": 20}]],
    ["fill_m41", "boots", "\u98a8\u7cbe\u9748\u738b\u7684\u75be\u98a8\u9774", "\u98a8\u7cbe\u9748\u738b\u7684\u75be\u98a8\u9774\uff0c\u7a7f\u8457\u5b83\u5c31\u7ad9\u5728\u98a8\u7684\u9019\u4e00\u908a\u3002", "\u98a8\u7cbe\u9748\u738b", ["absorb", {"e": "wind", "p": 20}], ["weakAura", {"e": "wind", "t": 12, "p": 20}]],
    ["fill_m42", "wand", "\u706b\u7cbe\u9748\u738b\u7684\u7130\u6756", "\u706b\u7cbe\u9748\u738b\u7684\u7130\u6756\uff0c\u706b\u7130\u53ea\u6703\u71d2\u5411\u6575\u4eba\u3002", "\u706b\u7cbe\u9748\u738b", ["absorb", {"e": "fire", "p": 20}], ["weakAura", {"e": "fire", "t": 12, "p": 20}]],
    ["fill_m43", "sword2", "\u8303\u5fb7\u7684\u9a0e\u58eb\u528d", "\u9a0e\u58eb\u8303\u5fb7\u7684\u9a0e\u58eb\u528d\uff0c\u76ef\u4e0a\u7684\u5c0d\u624b\u7d55\u4e0d\u653e\u904e\u3002", "\u9a0e\u58eb\u8303\u5fb7", ["block", {"c": 6}], ["focus", {"p": 3, "k": 5}]],
    ["fill_m44", "amulet", "\u6df1\u6df5\u6c34\u9748\u7684\u6f6e\u73e0", "\u6df1\u6df5\u6c34\u9748\u51dd\u6210\u7684\u6f6e\u73e0\uff0c\u51b0\u51b7\u5f97\u80fd\u51cd\u7a7f\u4efb\u4f55\u9632\u79a6\u3002", "\u6df1\u6df5\u6c34\u9748", ["res", {"k": "resWater", "n": 20}], ["weak", {"e": "water", "c": 20, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_m45", "ear", "\u6df1\u6df5\u98a8\u9748\u7684\u98a8\u74b0", "\u6df1\u6df5\u98a8\u9748\u7e8f\u6210\u7684\u98a8\u74b0\uff0c\u98a8\u8072\u88e1\u85cf\u8457\u5f31\u9ede\u7684\u4f4d\u7f6e\u3002", "\u6df1\u6df5\u98a8\u9748", ["res", {"k": "resWind", "n": 20}], ["weak", {"e": "wind", "c": 20, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_m46", "belt", "\u6df1\u6df5\u706b\u9748\u7684\u7130\u74b0", "\u6df1\u6df5\u706b\u9748\u71d2\u6210\u7684\u7130\u74b0\uff0c\u88ab\u5b83\u7167\u5230\u7684\u90fd\u6703\u6015\u706b\u3002", "\u6df1\u6df5\u706b\u9748", ["res", {"k": "resFire", "n": 20}], ["weak", {"e": "fire", "c": 20, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_m47", "wand", "\u5df4\u98a8\u7279\u53f8\u796d\u7684\u9aa8\u6756", "\u5df4\u98a8\u7279\u53f8\u796d\u7684\u9aa8\u6756\uff0c\u8a5b\u5492\u6703\u9806\u8457\u5c4d\u9ad4\u4e00\u8def\u50b3\u4e0b\u53bb\u3002", "\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u98a8\u7279)", ["curse", {"c": 10, "p": 10}], ["chain", {"c": 15, "p": 50}]],
    ["fill_m48", "blunt2", "\u5df4\u5217\u65af\u53f8\u796d\u7684\u6230\u939a", "\u5df4\u5217\u65af\u53f8\u796d\u7684\u6230\u939a\uff0c\u7838\u788e\u4e00\u500b\uff0c\u9918\u52c1\u9084\u80fd\u518d\u7838\u4e00\u500b\u3002", "\u6b7b\u4ea1\u7684\u53f8\u796d(\u5df4\u5217\u65af)", ["berserk", {"p": 15}], ["overkill", {"p": 50}]],
    ["fill_m49", "helm", "\u60e1\u9b54\u53f8\u796d\u7684\u89d2\u51a0", "\u60e1\u9b54\u53f8\u796d\u7684\u89d2\u51a0\uff0c\u6234\u4e0a\u5b83\uff0c\u5492\u6587\u90fd\u5e36\u8457\u786b\u78fa\u5473\u3002", "\u6b7b\u4ea1\u7684\u53f8\u796d(\u60e1\u9b54)", ["magicDmg", {"p": 8}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m50", "ear", "\u5c0f\u60e1\u9b54\u7684\u706b\u53c9\u8033\u74b0", "\u5c0f\u60e1\u9b54\u7684\u706b\u53c9\uff0c\u7b2c\u4e00\u4e0b\u7e3d\u662f\u5f9e\u80cc\u5f8c\u4f86\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5c0f\u60e1\u9b54)", ["ambush", {"p": 100}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m51", "gloves", "\u5df4\u5217\u65af\u89aa\u885b\u7684\u9435\u62f3\u5957", "\u5df4\u5217\u65af\u89aa\u885b\u7684\u9435\u62f3\uff0c\u6328\u4e86\u6253\u5c31\u8981\u52a0\u500d\u6253\u56de\u53bb\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u5217\u65af)", ["melee", {"p": 8}], ["revenge", {"p": 50}]],
    ["fill_m52", "shield", "\u5df4\u98a8\u7279\u89aa\u885b\u7684\u5c71\u7f8a\u76fe", "\u5df4\u98a8\u7279\u89aa\u885b\u7684\u5c71\u7f8a\u76fe\uff0c\u649e\u4e0a\u4f86\u7684\u90fd\u6703\u88ab\u5f48\u56de\u53bb\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u5df4\u98a8\u7279)", ["block", {"c": 6}], ["reflect", {"c": 15, "p": 30}]],
    ["fill_m53", "cloak", "\u601d\u514b\u5df4\u89aa\u885b\u7684\u7fc5\u819c", "\u601d\u514b\u5df4\u89aa\u885b\u7684\u7fc5\u819c\uff0c\u8f15\u8f15\u4e00\u9583\u5c31\u8b93\u958b\u4e86\u653b\u64ca\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u601d\u514b\u5df4)", ["allyDmg", {"p": 10}], ["phase", {"c": 5}]],
    ["fill_m54", "armor", "\u60e1\u9b54\u89aa\u885b\u7684\u7126\u7532", "\u60e1\u9b54\u89aa\u885b\u7684\u7126\u7532\uff0c\u5728\u706b\u88e1\u6ce1\u904e\uff0c\u518d\u5927\u7684\u706b\u4e5f\u53ea\u662f\u6eab\u6696\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u60e1\u9b54)", ["absorb", {"e": "fire", "p": 20}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_m55", "spear", "\u89aa\u885b\u69cd\u5175\u7684\u7130\u77db", "\u89aa\u885b\u69cd\u5175\u7684\u7130\u77db\uff0c\u523a\u9032\u53bb\u7684\u5730\u65b9\u6703\u4e00\u76f4\u71d2\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u69cd\u5175)", ["hunt", {"p": 12}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m56", "boots", "\u89aa\u885b\u9a0e\u5175\u7684\u99ac\u9774", "\u89aa\u885b\u9a0e\u5175\u7684\u99ac\u9774\uff0c\u4e00\u8def\u8e0f\u904e\u53bb\uff0c\u8d8a\u8e0f\u8d8a\u5feb\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u5175(\u9a0e\u5175)", ["atk", {"p": 6}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_m57", "helm", "\u89aa\u885b\u968a\u9577\u7684\u5c71\u7f8a\u76d4", "\u89aa\u885b\u968a\u9577\u7684\u5c71\u7f8a\u76d4\uff0c\u968a\u9577\u4e0d\u5012\uff0c\u968a\u4f0d\u5c31\u4e0d\u6563\u3002", "\u706b\u7130\u4e4b\u5f71\u89aa\u885b\u968a(\u5df4\u98a8\u7279)", ["teamDmg", {"p": 4}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_m58", "ring", "\u708e\u9b54\u5206\u8eab\u7684\u706b\u5f71\u6212", "\u708e\u9b54\u5206\u8eab\u7684\u706b\u5f71\uff0c\u4f60\u7684\u6bcf\u4e94\u6b21\u653b\u64ca\u88e1\uff0c\u7e3d\u6709\u4e00\u6b21\u662f\u5b83\u66ff\u4f60\u51fa\u624b\u3002", "\u708e\u9b54\u7684\u5206\u8eab", ["echo", {"p": 100}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m59", "claw", "\u708e\u9b54\u60e1\u9b54\u7684\u7126\u722a", "\u708e\u9b54\u60e1\u9b54\u7684\u7126\u722a\uff0c\u722a\u5b50\u5283\u904e\u7684\u5730\u65b9\u6703\u5192\u51fa\u706b\u7130\u3002", "\u708e\u9b54\u7684\u60e1\u9b54", ["pulse", {"name": "\u706b\u7130", "t": 8, "p": 60}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_m60", "ear", "\u5486\u54ee\u7ffc\u9b54\u7684\u8072\u56ca", "\u5486\u54ee\u7ffc\u9b54\u7684\u8072\u56ca\uff0c\u543c\u8072\u6703\u9707\u5f97\u4e00\u6574\u6392\u6575\u4eba\u767c\u6688\u3002", "\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)", ["control", {"c": 5, "d": 3, "name": "\u6688\u7729"}], ["chain", {"c": 15, "p": 50}]],
    ["fill_m61", "shield", "\u6c34\u6676\u60e1\u9b54\u7684\u6676\u76fe", "\u6c34\u6676\u60e1\u9b54\u7684\u6676\u76fe\uff0c\u9023\u9b54\u6cd5\u90fd\u6703\u88ab\u5b83\u7167\u56de\u53bb\u3002", "\u5be6\u9a57\u8b8a\u7570\u602a(\u6c34\u6676\u60e1\u9b54)", ["reflect", {"c": 15, "p": 30}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_m62", "ring", "\u6f54\u5c3c\u65af\u7684\u5973\u738b\u6212", "\u6f54\u5c3c\u65af\u5973\u738b\u7684\u6212\u6307\uff0c\u5492\u6587\u5230\u4e86\u5b83\u9762\u524d\u6703\u539f\u8def\u6298\u8fd4\u3002", "\u6f54\u5c3c\u65af\u5973\u738b", ["magicDmg", {"p": 8}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_m63", "amulet", "\u5e7b\u8c61\u773c\u9b54\u7684\u5e7b\u773c", "\u5e7b\u8c61\u773c\u9b54\u7684\u5e7b\u773c\uff0c\u770b\u898b\u7684\u6c38\u9060\u4e0d\u662f\u771f\u7684\u3002", "\u5e7b\u8c61\u773c\u9b54", ["blind", {"c": 10, "p": 20}], ["phase", {"c": 5}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_m64", "dagger", "\u5438\u8840\u9b3c\u7684\u7360\u7259", "\u5438\u8840\u9b3c\u7684\u7360\u7259\uff0c\u5438\u4f86\u7684\u8840\u4e00\u534a\u7559\u8457\u7576\u93a7\u7532\u3002", "\u5438\u8840\u9b3c", ["lifesteal", {"p": 2}], ["dmgShield", {"p": 3}]],
    ["fill_m65", "gloves", "\u6bad\u5c4d\u738b\u7684\u8150\u624b", "\u6bad\u5c4d\u738b\u7684\u8150\u624b\uff0c\u6bcf\u4e00\u4e0b\u75db\u695a\u90fd\u5316\u6210\u529b\u6c23\u3002", "\u6bad\u5c4d\u738b", ["killHp", {"p": 2}], ["revenge", {"p": 50}]],
    ["fill_m66", "boots", "\u9ed1\u8c79\u7684\u8edf\u588a\u9774", "\u9ed1\u8c79\u7684\u8edf\u588a\u9774\uff0c\u6084\u7121\u8072\u606f\u5730\u54ac\u4f4f\u5c31\u4e0d\u9b06\u53e3\u3002", "\u9ed1\u8c79", ["ambush", {"p": 100}], ["focus", {"p": 3, "k": 5}]],
    ["fill_m67", "belt", "\u652f\u914d\u6728\u4e43\u4f0a\u738b\u7684\u88f9\u5c4d\u5e03", "\u652f\u914d\u8005\u6728\u4e43\u4f0a\u738b\u7684\u88f9\u5c4d\u5e03\uff0c\u8a5b\u5492\u6703\u5728\u7375\u7269\u8eab\u4e0a\u6162\u6162\u767c\u9175\u3002", "\u6728\u4e43\u4f0a\u738b(\u652f\u914d)", ["curse", {"c": 10, "p": 10}], ["bomb", {"name": "\u8a5b\u5492", "c": 10, "p": 40}]],
    ["fill_m68", "ear", "\u652f\u914d\u827e\u8389\u7d72\u7684\u86c7\u773c", "\u652f\u914d\u8005\u827e\u8389\u7d72\u7684\u86c7\u773c\uff0c\u88ab\u770b\u4f4f\u7684\u7375\u7269\u9023\u9003\u90fd\u5fd8\u4e86\u3002", "\u827e\u8389\u7d72(\u652f\u914d)", ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}], ["vsMarked", {"p": 15}]],
    ["fill_m69", "sword1", "\u652f\u914d\u8303\u5fb7\u7684\u65b7\u7f6a\u528d", "\u652f\u914d\u8005\u8303\u5fb7\u7684\u65b7\u7f6a\u528d\uff0c\u6b98\u5b58\u7684\u6575\u4eba\u4e00\u528d\u4e86\u65b7\u3002", "\u9a0e\u58eb\u8303\u5fb7(\u652f\u914d)", ["block", {"c": 6}], ["execute", {"c": 5, "p": 10}]],
    ["fill_m70", "wand", "\u5deb\u5996\u7684\u51a5\u6756", "\u5deb\u5996\u7684\u51a5\u6756\uff0c\u51a5\u706b\u6703\u5f9e\u5929\u4e0a\u627e\u5230\u6bcf\u4e00\u500b\u6575\u4eba\u3002", "\u5deb\u5996", ["killMp", {"p": 3}], ["starfall", {"name": "\u51a5\u706b", "t": 10, "p": 80}]],
    ["fill_m71", "blunt2", "\u70cf\u683c\u5974\u65af\u7684\u5de8\u939a", "\u70cf\u683c\u5974\u65af\u7684\u5de8\u939a\uff0c\u7838\u4e0b\u53bb\u9023\u5927\u5730\u90fd\u88c2\u51fa\u5f31\u9ede\u3002", "\u70cf\u683c\u5974\u65af", ["pulse", {"name": "\u5730\u9707", "t": 8, "p": 60}], ["weakAura", {"e": "earth", "t": 12, "p": 20}]],
    ["fill_b01", "sword1", "\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u528d", "\u54c8\u8499\u5c07\u8ecd\u4e0d\u80af\u5b89\u606f\u7684\u6028\u5ff5\uff0c\u5012\u4e0b\u4e86\u4e5f\u8981\u7ad9\u8d77\u4f86\u5831\u4ec7\u3002", "\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u9748", ["revive", {"cd": 240, "h": 20}], ["block", {"c": 6}], ["revenge", {"p": 50}]],
    ["fill_b02", "gloves", "\u6c99\u4eba\u7684\u7802\u792b\u62f3\u5957", "\u6c99\u4eba\u7684\u7802\u792b\u62f3\u5957\uff0c\u63ee\u51fa\u53bb\u5c31\u662f\u4e00\u9663\u6c99\u66b4\u3002", "\u6c99\u4eba", ["blind", {"c": 10, "p": 20}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_b03", "shield", "\u5ca9\u77f3\u91ce\u7378\u7684\u5ca9\u76fe", "\u5ca9\u77f3\u91ce\u7378\u7684\u5ca9\u76fe\uff0c\u8d8a\u91cd\u7684\u653b\u64ca\u8d8a\u6253\u4e0d\u7a7f\u3002", "\u5ca9\u77f3\u91ce\u7378", ["block", {"c": 6}], ["reflect", {"c": 15, "p": 30}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_b04", "blunt2", "\u5ca9\u77f3\u6230\u58eb\u7684\u77f3\u939a", "\u5ca9\u77f3\u6230\u58eb\u7684\u77f3\u939a\uff0c\u6bcf\u4e00\u4e0b\u90fd\u8b93\u5927\u5730\u9b06\u52d5\u3002", "\u5ca9\u77f3\u6230\u58eb", ["pulse", {"name": "\u5730\u9707", "t": 8, "p": 60}], ["weakAura", {"e": "earth", "t": 12, "p": 20}]],
    ["fill_b05", "armor", "\u58b3\u5893\u5b88\u8b77\u8005\u7684\u77f3\u68fa\u7532", "\u58b3\u5893\u5b88\u8b77\u8005\u7684\u77f3\u68fa\uff0c\u88e1\u9762\u7684\u4eba\u600e\u6a23\u90fd\u4e0d\u6703\u6b7b\u53bb\u3002", "\u58b3\u5893\u5b88\u8b77\u8005", ["physCut", {"p": 5}], ["lastStand", {"cd": 180, "p": 20}]],
    ["fill_b06", "shield", "\u5de8\u5927\u5b88\u8b77\u8005\u7684\u5893\u9580\u76fe", "\u5de8\u5927\u5b88\u8b77\u8005\u7684\u5893\u9580\uff0c\u64cb\u4e0b\u7684\u653b\u64ca\u90fd\u6703\u8a18\u5728\u5e33\u4e0a\u3002", "\u5de8\u5927\u58b3\u5893\u5b88\u8b77\u8005", ["block", {"c": 6}], ["shield", {"t": 15, "p": 5}], ["revenge", {"p": 50}]],
    ["fill_b07", "spear", "\u5df4\u5217\u65af\u7684\u7344\u708e\u621f", "\u5df4\u5217\u65af\u7684\u7344\u708e\u621f\uff0c\u71d2\u7a7f\u4e00\u500b\u9084\u6703\u71d2\u5411\u4e0b\u4e00\u500b\u3002", "\u708e\u9b54\u7684\u5df4\u5217\u65af", ["berserk", {"p": 15}], ["weak", {"e": "fire", "c": 20, "p": 20}], ["overkill", {"p": 50}]],
    ["fill_b08", "cloak", "\u58ae\u843d\u7684\u9ed1\u7ffc", "\u58ae\u843d\u5929\u4f7f\u7684\u9ed1\u7ffc\uff0c\u8a5b\u5492\u8207\u9bae\u8840\u662f\u5b83\u7684\u4f9b\u54c1\u3002", "\u58ae\u843d", ["curse", {"c": 10, "p": 10}], ["lifesteal", {"p": 2}], ["phase", {"c": 5}]],
    ["fill_b09", "wand", "\u626d\u66f2\u5973\u738b\u7684\u6b0a\u6756", "\u626d\u66f2\u5973\u738b\u7684\u6b0a\u6756\uff0c\u6240\u6709\u5492\u6587\u90fd\u6703\u7e5e\u56de\u65bd\u6cd5\u7684\u4eba\u8eab\u4e0a\u3002", "\u626d\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b", ["magicDmg", {"p": 8}], ["curse", {"c": 10, "p": 10}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_b10", "ear", "\u4e0d\u5e78\u773c\u9b54\u7684\u90aa\u773c", "\u4e0d\u5e78\u773c\u9b54\u7684\u90aa\u773c\uff0c\u88ab\u770b\u4e0a\u7684\u4eba\u53ea\u5269\u77f3\u982d\u8207\u9ed1\u6697\u3002", "\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54", ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}], ["blind", {"c": 10, "p": 20}]],
    ["fill_b11", "cloak", "\u6050\u6016\u5438\u8840\u9b3c\u7684\u591c\u4e4b\u6597\u7bf7", "\u6050\u6016\u5438\u8840\u9b3c\u7684\u591c\u4e4b\u6597\u7bf7\uff0c\u591c\u88e1\u51fa\u624b\uff0c\u8840\u5316\u6210\u76fe\u3002", "\u6050\u6016\u7684\u5438\u8840\u9b3c", ["lifesteal", {"p": 2}], ["stealth", {"t": 15, "p": 150}], ["dmgShield", {"p": 3}]],
    ["fill_b12", "ring", "\u72c4\u9ad8\u7684\u6c34\u4e4b\u5fc3", "\u6c34\u4e4b\u9818\u57df\u72c4\u9ad8\u7684\u5fc3\u81df\uff0c\u6f6e\u6c34\u5728\u5b83\u56db\u5468\u6c38\u4e0d\u6b62\u606f\u3002", "\u72c4\u9ad8", ["absorb", {"e": "water", "p": 20}], ["weakAura", {"e": "water", "t": 12, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_b13", "amulet", "\u5b89\u52a0\u65af\u7684\u706b\u4e4b\u5fc3", "\u706b\u4e4b\u9818\u57df\u5b89\u52a0\u65af\u7684\u5fc3\u81df\uff0c\u9760\u8fd1\u7684\u4e00\u5207\u90fd\u6703\u71d2\u8d77\u4f86\u3002", "\u5b89\u52a0\u65af", ["absorb", {"e": "fire", "p": 20}], ["weakAura", {"e": "fire", "t": 12, "p": 20}], ["pulse", {"name": "\u706b\u7130", "t": 8, "p": 60}]],
    ["fill_b14", "boots", "\u5df4\u85a9\u65af\u7684\u98a8\u4e4b\u5fc3", "\u98a8\u4e4b\u9818\u57df\u5df4\u85a9\u65af\u7684\u5fc3\u81df\uff0c\u98a8\u6703\u66ff\u5b83\u7684\u4e3b\u4eba\u591a\u63ee\u4e00\u5200\u3002", "\u5df4\u85a9\u65af", ["absorb", {"e": "wind", "p": 20}], ["weakAura", {"e": "wind", "t": 12, "p": 20}], ["double", {"c": 10}]],
    ["fill_b15", "dual", "\u53f2\u96f7\u4f5b\u7684\u6697\u6bba\u96d9\u5203", "\u6697\u6bba\u8ecd\u738b\u7684\u96d9\u5203\uff0c\u96b1\u8eab\u3001\u51fa\u624b\u3001\u4e86\u7d50\uff0c\u4e00\u6c23\u5475\u6210\u3002", "\u6697\u6bba\u8ecd\u738b\u53f2\u96f7\u4f5b", ["stealth", {"t": 15, "p": 150}], ["execute", {"c": 5, "p": 10}], ["hunt", {"p": 12}]],
    ["fill_b16", "gloves", "\u6b7b\u4ea1\u6bad\u5c4d\u738b\u7684\u5c4d\u722a", "\u6b7b\u4ea1\u6bad\u5c4d\u738b\u7684\u5c4d\u722a\uff0c\u6b7b\u904e\u4e00\u6b21\u7684\u4eba\u4e0d\u6015\u518d\u6b7b\u3002", "\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b", ["killHp", {"p": 2}], ["revive", {"cd": 240, "h": 20}]],
    ["fill_b17", "sword2", "\u706b\u7130\u4e4b\u5f71\u7684\u9b54\u528d", "\u706b\u7130\u4e4b\u5f71\u7684\u9b54\u528d\uff0c\u528d\u4e0a\u7684\u6697\u7130\u6703\u5728\u6575\u9663\u88e1\u7206\u958b\u3002", "\u706b\u7130\u4e4b\u5f71", ["pulse", {"name": "\u6697\u7130", "t": 8, "p": 60}], ["berserk", {"p": 15}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_b18", "claw", "\u5df4\u862d\u5361\u7684\u7378\u738b\u722a", "\u5df4\u862d\u5361\u7684\u7378\u738b\u722a\uff0c\u9b54\u7378\u805e\u5230\u8840\u8165\u5c31\u6703\u8d95\u4f86\u3002", "\u9b54\u7378\u8ecd\u738b\u5df4\u862d\u5361", ["summon", {"name": "\u9b54\u7378", "p": 30}], ["focus", {"p": 3, "k": 5}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_b19", "wand", "\u857e\u96c5\u7684\u6cd5\u4ee4\u6b0a\u6756", "\u857e\u96c5\u7684\u6cd5\u4ee4\u6b0a\u6756\uff0c\u9055\u6297\u6cd5\u4ee4\u7684\u5492\u6587\u6703\u88ab\u539f\u5c01\u9000\u56de\u3002", "\u6cd5\u4ee4\u8ecd\u738b\u857e\u96c5", ["curse", {"c": 10, "p": 10}], ["shield", {"t": 15, "p": 5}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_b20", "boots", "\u5730\u7344\u9ed1\u8c79\u7684\u5f71\u6b65\u9774", "\u5730\u7344\u9ed1\u8c79\u7684\u5f71\u6b65\u9774\uff0c\u5f71\u5b50\u7e3d\u6bd4\u672c\u9ad4\u5feb\u4e00\u6b65\u51fa\u624b\u3002", "\u5730\u7344\u7684\u9ed1\u8c79", ["ambush", {"p": 100}], ["echo", {"p": 100}]],
    ["fill_b21", "ring", "\u8cfd\u5c3c\u65af\u7684\u9b54\u5973\u6212", "\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u6212\u6307\uff0c\u5492\u6587\u6703\u5728\u6575\u4eba\u4e4b\u9593\u8df3\u4f86\u8df3\u53bb\u3002", "\u8cfd\u5c3c\u65af(\u9996\u9818)", ["magicDmg", {"p": 8}], ["mpSteal", {"c": 15, "n": 5}], ["chain", {"c": 15, "p": 50}]],
    ["fill_b22", "sword2", "\u80af\u6069\u7684\u53cd\u9006\u5927\u528d", "\u53cd\u738b\u80af\u6069\u7684\u5927\u528d\uff0c\u8d8a\u662f\u88ab\u903c\u5230\u7d55\u5883\u8d8a\u662f\u5147\u72e0\u3002", "\u53cd\u738b\u80af\u6069", ["melee", {"p": 8}], ["lastStand", {"cd": 180, "p": 20}], ["revenge", {"p": 50}]],
    ["fill_b23", "belt", "\u4e0d\u6b7b\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u8170\u5e36", "\u4e0d\u6b7b\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u8170\u5e36\uff0c\u8a5b\u5492\u6c38\u9060\u4e0d\u6703\u6d88\u5931\u3002", "\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b", ["curse", {"c": 10, "p": 10}], ["revive", {"cd": 240, "h": 20}], ["bomb", {"name": "\u8a5b\u5492", "c": 10, "p": 40}]],
    ["fill_b24", "ear", "\u51b7\u9177\u827e\u8389\u7d72\u7684\u86c7\u9aee", "\u51b7\u9177\u827e\u8389\u7d72\u7684\u86c7\u9aee\uff0c\u6bd2\u7259\u8207\u77f3\u5316\u4e4b\u773c\u4e00\u8d77\u767c\u4f5c\u3002", "\u51b7\u9177\u7684\u827e\u8389\u7d72", ["poison", {"c": 15, "p": 2, "k": 3}], ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}], ["vsMarked", {"p": 15}]],
    ["fill_b25", "amulet", "\u6df1\u6df5\u4e4b\u4e3b\u7684\u5143\u7d20\u73e0", "\u6df1\u6df5\u4e4b\u4e3b\u7684\u5143\u7d20\u73e0\uff0c\u56db\u7a2e\u5143\u7d20\u8f2a\u6d41\u6495\u958b\u6575\u4eba\u7684\u9632\u79a6\u3002", "\u6df1\u6df5\u4e4b\u4e3b", ["res4", {"n": 10}], ["weakAura", {"e": "rand", "t": 12, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_b26", "armor", "\u5927\u5730\u9b54\u50cf\u7684\u5ca9\u7532", "\u5927\u5730\u9b54\u50cf\u7684\u5ca9\u7532\uff0c\u5927\u5730\u7684\u653b\u64ca\u53ea\u6703\u8b93\u5b83\u66f4\u786c\u3002", "\u4f69\u7279\u62c9\u5927\u5730\u9b54\u50cf", ["physCut", {"p": 5}], ["thorn", {"c": 20, "p": 5}], ["absorb", {"e": "earth", "p": 20}]],
    ["fill_b27", "gloves", "\u4f69\u7279\u62c9\u9b54\u50cf\u7684\u5ca9\u62f3", "\u4f69\u7279\u62c9\u9b54\u50cf\u7684\u5ca9\u62f3\uff0c\u653b\u5b88\u90fd\u786c\u5f97\u50cf\u77f3\u982d\u3002", "\u4f69\u7279\u62c9\u9b54\u50cf", ["melee", {"p": 8}], ["block", {"c": 6}]],
    ["fill_b28", "shield", "\u4f69\u7279\u62c9\u5b88\u8b77\u8005\u7684\u53e4\u76fe", "\u4f69\u7279\u62c9\u5b88\u8b77\u8005\u7684\u53e4\u76fe\uff0c\u5b88\u4e86\u5ee2\u589f\u5343\u5e74\u5f9e\u672a\u88ab\u6253\u7a7f\u3002", "\u4f69\u7279\u62c9\u5b88\u8b77\u8005", ["block", {"c": 6}], ["guard", {"p": 3}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_b29", "cloak", "\u4e0d\u6b7b\u9ce5\u7684\u7fbd\u8863", "\u4e0d\u6b7b\u9ce5\u7684\u7fbd\u8863\uff0c\u71c3\u76e1\u4e4b\u5f8c\u9084\u6703\u5f9e\u7070\u88e1\u98db\u8d77\u4f86\u3002", "\u4e0d\u6b7b\u9ce5", ["revive", {"cd": 240, "h": 20}], ["absorb", {"e": "fire", "p": 20}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_b30", "blunt2", "\u53e4\u4ee3\u5de8\u4eba\u7684\u5de8\u6728\u68d2", "\u53e4\u4ee3\u5de8\u4eba\u7684\u5de8\u6728\u68d2\uff0c\u7838\u5012\u4e00\u500b\uff0c\u5730\u9707\u9084\u6703\u50b3\u5230\u4e0b\u4e00\u500b\u3002", "\u53e4\u4ee3\u5de8\u4eba", ["pulse", {"name": "\u5730\u9707", "t": 8, "p": 60}], ["berserk", {"p": 15}], ["overkill", {"p": 50}]],
    ["fill_b31", "ring", "\u51b0\u9b54\u7684\u51b0\u6838", "\u51b0\u9b54\u7684\u51b0\u6838\uff0c\u5bd2\u6c23\u6703\u947d\u9032\u6575\u4eba\u7684\u9aa8\u982d\u88e1\u3002", "\u51b0\u9b54", ["absorb", {"e": "water", "p": 20}], ["control", {"c": 5, "d": 3, "name": "\u51b0\u51cd"}], ["weak", {"e": "water", "c": 20, "p": 20}]],
    ["fill_b32", "helm", "\u963f\u52aa\u6bd4\u65af\u7684\u80e1\u72fc\u51a0", "\u963f\u52aa\u6bd4\u65af\u7684\u80e1\u72fc\u51a0\uff0c\u79e4\u904e\u9748\u9b42\u7684\u91cd\u91cf\uff0c\u518d\u53d6\u8d70\u5b83\u3002", "\u5e95\u6bd4\u65af \u963f\u52aa\u6bd4\u65af", ["hunt", {"p": 12}], ["execute", {"c": 5, "p": 10}], ["killMp", {"p": 3}]],
    ["fill_b33", "bow", "\u8cc0\u6d1b\u65af\u7684\u9df9\u773c\u5f13", "\u8cc0\u6d1b\u65af\u7684\u9df9\u773c\uff0c\u5f9e\u9ad8\u7a7a\u5c31\u770b\u5f97\u898b\u7375\u7269\u7684\u7834\u7dbb\u3002", "\u5e95\u6bd4\u65af \u8cc0\u6d1b\u65af", ["ranged", {"p": 8}], ["ambush", {"p": 100}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_b34", "wand", "\u6d77\u9732\u62dc\u7684\u51a5\u6cd5\u6756", "\u51a5\u6cd5\u8ecd\u738b\u7684\u6b0a\u6756\uff0c\u51a5\u706b\u5f9e\u5929\u800c\u964d\uff0c\u9ab7\u9acf\u5f9e\u5730\u800c\u8d77\u3002", "\u51a5\u6cd5\u8ecd\u738b\u6d77\u9732\u62dc", ["curse", {"c": 10, "p": 10}], ["summon", {"name": "\u9ab7\u9acf", "p": 30}], ["starfall", {"name": "\u51a5\u706b", "t": 10, "p": 80}]],
    ["fill_b35", "helm", "\u6df7\u6c8c\u7684\u9762\u7532", "\u6df7\u6c8c\u7684\u9762\u7532\uff0c\u6234\u4e0a\u5b83\u7684\u4eba\u5468\u570d\u4ec0\u9ebc\u90fd\u6703\u4e82\u6389\u3002", "\u6df7\u6c8c", ["curse", {"c": 10, "p": 10}], ["guard", {"p": 3}], ["weakAura", {"e": "rand", "t": 12, "p": 20}]],
    ["fill_b36", "spear", "\u6b7b\u4ea1\u7684\u942e\u69cd", "\u6b7b\u4ea1\u7684\u942e\u69cd\uff0c\u63ee\u904e\u7684\u5730\u65b9\u4e0d\u6703\u7559\u4e0b\u6d3b\u53e3\u3002", "\u6b7b\u4ea1", ["hunt", {"p": 12}], ["execute", {"c": 5, "p": 10}], ["killHp", {"p": 2}]],
    ["fill_b37", "dagger", "\u53f2\u52d2\u592b\u7684\u6bd2\u91dd", "\u53f2\u52d2\u592b\u7684\u6bd2\u91dd\uff0c\u523a\u4e0b\u53bb\u7684\u6bd2\u4e94\u79d2\u5f8c\u624d\u771f\u6b63\u767c\u4f5c\u3002", "\u53ef\u7591\u7684\u9b54\u65cf\u53f2\u52d2\u592b", ["poison", {"c": 15, "p": 2, "k": 3}], ["stealth", {"t": 15, "p": 150}], ["bomb", {"name": "\u6bd2", "c": 10, "p": 40}]],
    ["fill_b38", "armor", "\u8b8a\u7570\u5be6\u9a57\u9ad4\u7684\u518d\u751f\u8089\u7532", "\u8b8a\u7570\u5be6\u9a57\u9ad4\u7684\u518d\u751f\u8089\u7532\uff0c\u50b7\u53e3\u9577\u56de\u4f86\u6642\u6703\u5e36\u8457\u6012\u6c23\u3002", "\u8b8a\u7570\u5be6\u9a57\u9ad4", ["regen", {"p": 1}], ["shield", {"t": 15, "p": 5}], ["revenge", {"p": 50}]],
    ["fill_b39", "belt", "\u9808\u66fc\u7684\u6e56\u5e95\u9c57\u5e36", "\u5730\u5e95\u6e56\u9808\u66fc\u7684\u9c57\u5e36\uff0c\u6e56\u6c34\u6703\u7e8f\u4f4f\u6bcf\u4e00\u500b\u6575\u4eba\u3002", "\u9808\u66fc", ["absorb", {"e": "water", "p": 20}], ["entangle", {"c": 10, "p": 15}], ["weak", {"e": "water", "c": 20, "p": 20}]],
    ["fill_b40", "wand", "\u51b0\u4e4b\u5973\u738b\u7684\u51b0\u6676\u6756", "\u51b0\u4e4b\u5973\u738b\u7684\u51b0\u6676\u6756\uff0c\u6574\u7247\u6230\u5834\u90fd\u6703\u88ab\u51b0\u5c01\u3002", "\u51b0\u4e4b\u5973\u738b", ["control", {"c": 5, "d": 3, "name": "\u51b0\u51cd"}], ["magicDmg", {"p": 8}], ["weakAura", {"e": "water", "t": 12, "p": 20}], ["shield", {"t": 15, "p": 5}]],
    ["fill_b41", "ear", "\u7389\u85fb\u7684\u4e5d\u5c3e\u8033\u98fe", "\u7389\u85fb\u4e5d\u689d\u5c3e\u5df4\u4e0a\u7684\u72d0\u706b\uff0c\u771f\u8eab\u5f9e\u4f86\u4e0d\u5728\u4f60\u770b\u898b\u7684\u5730\u65b9\u3002", "\u767d\u9762\u91d1\u6bdb\u4e5d\u5c3e\u72d0\u30fb\u7389\u85fb", ["summon", {"name": "\u72d0\u706b", "p": 30}], ["blind", {"c": 10, "p": 20}], ["starfall", {"name": "\u72d0\u706b", "t": 10, "p": 80}], ["phase", {"c": 5}]],
    ["fill_b42", "sword2", "\u95c7\u9ed1\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u528d", "\u95c7\u9ed1\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u528d\uff0c\u64cb\u4e0b\u4e00\u528d\u5c31\u9084\u4e00\u528d\uff0c\u4e00\u528d\u6bd4\u4e00\u528d\u91cd\u3002", "\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7", ["block", {"c": 6}], ["blockNext", {"p": 50}], ["focus", {"p": 3, "k": 5}]],
    ["fill_b43", "ring", "\u53f2\u5854\u4f2f\u6d1b\u7684\u5384\u904b\u6212", "\u53f2\u5854\u4f2f\u6d1b\u7684\u5384\u904b\u6212\uff0c\u628a\u9709\u904b\u7a2e\u5728\u6575\u4eba\u8eab\u4e0a\u3002", "\u4e0d\u5e78\u7684\u53f2\u5854\u4f2f\u6d1b", ["curse", {"c": 10, "p": 10}], ["gold", {"p": 10}], ["bomb", {"name": "\u5384\u904b", "c": 10, "p": 40}]],
    ["fill_b44", "amulet", "\u6b6a\u66f2\u5973\u738b\u7684\u9805\u934a", "\u6b6a\u66f2\u5973\u738b\u7684\u9805\u934a\uff0c\u9b54\u6cd5\u5728\u5b83\u9762\u524d\u6703\u626d\u66f2\u56de\u53bb\u3002", "\u6b6a\u66f2\u7684\u6f54\u5c3c\u65af\u5973\u738b", ["magicDmg", {"p": 8}], ["shield", {"t": 15, "p": 5}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_b45", "helm", "\u652f\u914d\u773c\u9b54\u7684\u773c\u51a0", "\u652f\u914d\u8005\u773c\u9b54\u7684\u773c\u51a0\uff0c\u80fd\u770b\u7a7f\u5927\u5730\u7684\u5f31\u9ede\u3002", "\u4e0d\u5e78\u7684\u5e7b\u8c61\u773c\u9b54(\u652f\u914d)", ["control", {"c": 5, "d": 3, "name": "\u77f3\u5316"}], ["guard", {"p": 3}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_b46", "ring", "\u652f\u914d\u5438\u8840\u9b3c\u7684\u8840\u6212", "\u652f\u914d\u8005\u5438\u8840\u9b3c\u7684\u8840\u6212\uff0c\u8840\u559d\u5f97\u8d8a\u591a\uff0c\u76fe\u5c31\u8d8a\u539a\u3002", "\u6050\u6016\u7684\u5438\u8840\u9b3c(\u652f\u914d)", ["lifesteal", {"p": 2}], ["berserk", {"p": 15}], ["dmgShield", {"p": 3}]],
    ["fill_b47", "amulet", "\u742a\u5a1c\u7684\u9577\u8001\u8056\u5370", "\u9577\u8001\u742a\u5a1c\u7684\u8056\u5370\uff0c\u8b77\u8457\u6301\u6709\u8005\uff0c\u4e5f\u9ede\u71c3\u6575\u4eba\u3002", "\u9577\u8001\uff0e\u742a\u5a1c", ["regen", {"p": 1}], ["shield", {"t": 15, "p": 5}], ["weak", {"e": "fire", "c": 20, "p": 20}]],
    ["fill_b48", "wand", "\u827e\u8fea\u723e\u7684\u9577\u8001\u6756", "\u9577\u8001\u827e\u8fea\u723e\u7684\u6cd5\u6756\uff0c\u5077\u4f86\u7684\u9b54\u529b\u5316\u6210\u5bd2\u6d41\u3002", "\u9577\u8001\uff0e\u827e\u8fea\u723e", ["magicDmg", {"p": 8}], ["mpSteal", {"c": 15, "n": 5}], ["weak", {"e": "water", "c": 20, "p": 20}]],
    ["fill_b49", "ear", "\u5df4\u5854\u65af\u7684\u9577\u8001\u8033\u74b0", "\u9577\u8001\u5df4\u5854\u65af\u7684\u8033\u74b0\uff0c\u807d\u5f97\u898b\u5492\u6587\uff0c\u4e5f\u807d\u5f97\u898b\u98a8\u3002", "\u9577\u8001\uff0e\u5df4\u5854\u65af", ["guard", {"p": 3}], ["magicCut", {"p": 5}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_b50", "ring", "\u5df4\u6d1b\u65af\u7684\u9577\u8001\u6212", "\u9577\u8001\u5df4\u6d1b\u65af\u7684\u6212\u6307\uff0c\u8a5b\u5492\u6703\u5f9e\u8173\u4e0b\u7684\u571f\u88e1\u9577\u51fa\u4f86\u3002", "\u9577\u8001\uff0e\u5df4\u6d1b\u65af", ["curse", {"c": 10, "p": 10}], ["killMp", {"p": 3}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_b51", "belt", "\u6cf0\u746a\u65af\u7684\u9577\u8001\u8170\u5e36", "\u9577\u8001\u6cf0\u746a\u65af\u7684\u8170\u5e36\uff0c\u5371\u6025\u6642\u6703\u5f35\u958b\u4e00\u9053\u5149\u3002", "\u9577\u8001\uff0e\u6cf0\u746a\u65af", ["regen", {"p": 1}], ["invuln", {"th": 30, "d": 2, "cd": 120}]],
    ["fill_b52", "boots", "\u5b89\u8fea\u65af\u7684\u9577\u8001\u9774", "\u9577\u8001\u5b89\u8fea\u65af\u7684\u9774\u5b50\uff0c\u5feb\u5f97\u8b93\u4eba\u4ee5\u70ba\u6709\u5169\u500b\u4ed6\u3002", "\u9577\u8001\uff0e\u5b89\u8fea\u65af", ["double", {"c": 10}], ["ambush", {"p": 100}], ["echo", {"p": 100}]],
    ["fill_b53", "cloak", "\u62c9\u66fc\u65af\u7684\u9577\u8001\u6597\u7bf7", "\u9577\u8001\u62c9\u66fc\u65af\u7684\u6597\u7bf7\uff0c\u5492\u6587\u6253\u4e0a\u53bb\u53ea\u6703\u88ab\u5f48\u958b\u3002", "\u9577\u8001\uff0e\u62c9\u66fc\u65af", ["magicCut", {"p": 5}], ["mirror", {"c": 10, "p": 50}]],
    ["fill_b54", "helm", "\u5df4\u9678\u5fb7\u7684\u9577\u8001\u51a0", "\u9577\u8001\u5df4\u9678\u5fb7\u7684\u51a0\u5195\uff0c\u8b93\u6574\u652f\u968a\u4f0d\u770b\u5f97\u898b\u6575\u4eba\u7684\u5f31\u9ede\u3002", "\u9577\u8001\uff0e\u5df4\u9678\u5fb7", ["teamDmg", {"p": 4}], ["lowHpTeam", {"p": 3}], ["vsWeak", {"p": 15}]],
    ["fill_b55", "amulet", "\u4e0d\u6ec5\u5deb\u5996\u7684\u547d\u5323", "\u4e0d\u6ec5\u5deb\u5996\u7684\u547d\u5323\uff0c\u53ea\u8981\u547d\u5323\u9084\u5728\uff0c\u5deb\u5996\u5c31\u4e0d\u6703\u771f\u7684\u6b7b\u53bb\u3002", "\u4e0d\u6ec5\u7684\u5deb\u5996", ["revive", {"cd": 240, "h": 20}], ["killMp", {"p": 3}], ["starfall", {"name": "\u51a5\u706b", "t": 10, "p": 80}]],
    ["fill_b56", "spear", "\u942e\u5200\u6b7b\u795e\u7684\u5927\u942e", "\u942e\u5200\u6b7b\u795e\u7684\u5927\u942e\uff0c\u4e00\u63ee\u5c31\u6536\u8d70\u6b98\u5b58\u7684\u751f\u547d\u3002", "\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e", ["hunt", {"p": 12}], ["execute", {"c": 5, "p": 10}], ["overkill", {"p": 50}]],
    ["fill_b57", "chainsword", "\u708e\u9b54\u7684\u7344\u706b\u97ad", "\u708e\u9b54\u7684\u7344\u706b\u97ad\uff0c\u62bd\u5230\u54ea\u88e1\uff0c\u54ea\u88e1\u5c31\u662f\u5730\u7344\u3002", "\u708e\u9b54", ["pulse", {"name": "\u7344\u706b", "t": 8, "p": 60}], ["berserk", {"p": 15}], ["absorb", {"e": "fire", "p": 20}], ["weakAura", {"e": "fire", "t": 12, "p": 20}]],
    ["fill_b58", "armor", "\u652f\u914d\u6bad\u5c4d\u738b\u7684\u5c4d\u7532", "\u652f\u914d\u8005\u6bad\u5c4d\u738b\u7684\u5c4d\u7532\uff0c\u6b7b\u4e0d\u4e86\uff0c\u4e5f\u5fd8\u4e0d\u4e86\u75db\u3002", "\u6b7b\u4ea1\u7684\u6bad\u5c4d\u738b(\u652f\u914d)", ["physCut", {"p": 5}], ["revive", {"cd": 240, "h": 20}], ["revenge", {"p": 50}]],
    ["fill_b59", "claw", "\u652f\u914d\u9ed1\u8c79\u7684\u5f71\u722a", "\u652f\u914d\u8005\u9ed1\u8c79\u7684\u5f71\u722a\uff0c\u5f71\u5b50\u6703\u5728\u7b2c\u4e94\u4e0b\u66ff\u4f60\u88dc\u4e0a\u4e00\u64ca\u3002", "\u5730\u7344\u7684\u9ed1\u8c79(\u652f\u914d)", ["ambush", {"p": 100}], ["hunt", {"p": 12}], ["echo", {"p": 100}]],
    ["fill_b60", "helm", "\u652f\u914d\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u9762\u5177", "\u652f\u914d\u8005\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u9762\u5177\uff0c\u8a5b\u5492\u6bd4\u4e3b\u4eba\u6d3b\u5f97\u66f4\u4e45\u3002", "\u4e0d\u6b7b\u7684\u6728\u4e43\u4f0a\u738b(\u652f\u914d)", ["curse", {"c": 10, "p": 10}], ["lastStand", {"cd": 180, "p": 20}], ["bomb", {"name": "\u8a5b\u5492", "c": 10, "p": 40}]],
    ["fill_b61", "dagger", "\u6b98\u5fcd\u827e\u8389\u7d72\u7684\u86c7\u7259", "\u6b98\u5fcd\u827e\u8389\u7d72\u7684\u86c7\u7259\uff0c\u54ac\u4f4f\u5c31\u4e0d\u6703\u9b06\u53e3\u3002", "\u6b98\u5fcd\u7684\u827e\u8389\u7d72", ["poison", {"c": 15, "p": 2, "k": 3}], ["vsMarked", {"p": 15}], ["focus", {"p": 3, "k": 5}]],
    ["fill_b62", "shield", "\u9ed1\u6697\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u76fe", "\u9ed1\u6697\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u76fe\uff0c\u91cd\u64ca\u6253\u4e0a\u53bb\u5c31\u88ab\u539f\u6a23\u9001\u56de\u53bb\u3002", "\u9ed1\u6697\u7684\u9a0e\u58eb\u8303\u5fb7", ["block", {"c": 6}], ["reflect", {"c": 15, "p": 30}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_b63", "boots", "\u98a8\u9f8d\u5b88\u8b77\u8005\u7684\u98a8\u9774", "\u98a8\u9f8d\u5b88\u8b77\u8005\u7684\u98a8\u9774\uff0c\u4e58\u98a8\u800c\u884c\uff0c\u98a8\u5c31\u4e0d\u6703\u50b7\u5b83\u3002", "\u98a8\u9f8d\u7684\u5b88\u8b77\u8005", ["absorb", {"e": "wind", "p": 20}], ["atk", {"p": 6}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_b64", "ear", "\u652f\u914d\u5deb\u5996\u7684\u9b42\u706b", "\u652f\u914d\u8005\u5deb\u5996\u7684\u9b42\u706b\uff0c\u9023\u9396\u7684\u51a5\u706b\u6703\u71d2\u904d\u6575\u9663\u3002", "\u4e0d\u6ec5\u7684\u5deb\u5996(\u652f\u914d)", ["magicDmg", {"p": 8}], ["invuln", {"th": 30, "d": 2, "cd": 120}], ["chain", {"c": 15, "p": 50}]],
    ["fill_b65", "gloves", "\u5967\u99ac\u723e\u7684\u50b2\u6162\u4e4b\u62f3", "\u5967\u99ac\u723e\u7684\u50b2\u6162\u4e4b\u62f3\uff0c\u6328\u7684\u6bcf\u4e00\u62f3\u90fd\u6703\u9023\u672c\u5e36\u5229\u9084\u56de\u53bb\u3002", "\u50b2\u6162\u7684\u5967\u99ac\u723e", ["melee", {"p": 8}], ["berserk", {"p": 15}], ["block", {"c": 6}], ["revenge", {"p": 50}]],
    ["fill_b66", "sword2", "\u70cf\u683c\u5974\u65af\u7684\u50b2\u6162\u5927\u528d", "\u70cf\u683c\u5974\u65af\u7684\u50b2\u6162\u5927\u528d\uff0c\u5012\u4e0b\u4e00\u500b\uff0c\u529b\u9053\u5c31\u58d3\u5411\u4e0b\u4e00\u500b\u3002", "\u50b2\u6162\u7684\u70cf\u683c\u5974\u65af", ["pulse", {"name": "\u91cd\u64ca", "t": 8, "p": 60}], ["lastStand", {"cd": 180, "p": 20}], ["guard", {"p": 3}], ["overkill", {"p": 50}]],
    ["fill_b67", "shin", "\u98a8\u6ce5\u9f8d\u7684\u9c57\u811b\u7532", "\u98a8\u6ce5\u9f8d\u7684\u9c57\u7247\uff0c\u5728\u98a8\u88e1\u53cd\u800c\u66f4\u5805\u97cc\u3002", "\u6ce5\u9f8d(\u98a8)", ["absorb", {"e": "wind", "p": 20}], ["physCut", {"p": 5}]],
    ["fill_b68", "belt", "\u5730\u6ce5\u9f8d\u7684\u6ce5\u9c57\u5e36", "\u5730\u6ce5\u9f8d\u7684\u6ce5\u9c57\uff0c\u5927\u5730\u6703\u6162\u6162\u628a\u5b83\u7684\u50b7\u53e3\u586b\u5e73\u3002", "\u6ce5\u9f8d(\u5730)", ["absorb", {"e": "earth", "p": 20}], ["regen", {"p": 1}]],
    ["fill_b69", "bow", "\u98a8\u8352\u9f8d\u7684\u7ffc\u9aa8\u5f13", "\u98a8\u8352\u9f8d\u7684\u7ffc\u9aa8\u5f13\uff0c\u5c04\u51fa\u53bb\u7684\u7bad\u5e36\u8457\u9f8d\u606f\u3002", "\u8352\u9f8d(\u98a8)", ["ranged", {"p": 8}], ["pulse", {"name": "\u9f8d\u606f", "t": 8, "p": 60}], ["weak", {"e": "wind", "c": 20, "p": 20}]],
    ["fill_b70", "shield", "\u5730\u8352\u9f8d\u7684\u9c57\u76fe", "\u5730\u8352\u9f8d\u7684\u9c57\u76fe\uff0c\u9023\u5927\u5730\u672c\u8eab\u90fd\u649e\u4e0d\u958b\u3002", "\u8352\u9f8d(\u5730)", ["block", {"c": 6}], ["absorb", {"e": "earth", "p": 20}], ["weak", {"e": "earth", "c": 20, "p": 20}]],
    ["fill_b71", "dual", "\u652f\u914d\u6b7b\u795e\u7684\u96d9\u942e", "\u652f\u914d\u8005\u6b7b\u795e\u7684\u96d9\u942e\uff0c\u4e00\u5de6\u4e00\u53f3\uff0c\u6536\u5272\u5f97\u66f4\u5feb\u3002", "\u90aa\u60e1\u7684\u942e\u5200\u6b7b\u795e(\u652f\u914d)", ["hunt", {"p": 12}], ["double", {"c": 10}], ["execute", {"c": 5, "p": 10}]],
    ["fill_b72", "armor", "\u6050\u6016\u5b89\u5854\u745e\u65af\u7684\u9f8d\u9c57\u7532", "\u6050\u6016\u5b89\u5854\u745e\u65af\u7684\u9f8d\u9c57\uff0c\u88ab\u5b83\u64cb\u4e0b\u7684\u653b\u64ca\u90fd\u6703\u4ed8\u51fa\u4ee3\u50f9\u3002", "\u6050\u6016\u7684\u5b89\u5854\u745e\u65af", ["physCut", {"p": 5}], ["absorb", {"e": "earth", "p": 20}], ["thorn", {"c": 20, "p": 5}], ["bigHitCut", {"th": 20, "p": 25}]],
    ["fill_b73", "blunt2", "\u5b89\u5854\u745e\u65af\u7684\u5730\u9f8d\u7259\u939a", "\u5730\u9f8d\u5b89\u5854\u745e\u65af\u7684\u7360\u7259\uff0c\u6bcf\u4e00\u6b21\u843d\u5730\u90fd\u8b93\u5927\u5730\u5d29\u88c2\u3002", "\u5b89\u5854\u745e\u65af", ["pulse", {"name": "\u5730\u9707", "t": 8, "p": 60}], ["berserk", {"p": 15}], ["weakAura", {"e": "earth", "t": 12, "p": 20}], ["overkill", {"p": 50}]],
    ["fill_b74", "wand", "\u6cd5\u5229\u6602\u7684\u6c34\u9f8d\u73e0\u6756", "\u6c34\u9f8d\u6cd5\u5229\u6602\u7684\u9f8d\u73e0\uff0c\u6f6e\u6c34\u6703\u6df9\u6c92\u6574\u7247\u6230\u5834\u3002", "\u6cd5\u5229\u6602", ["splash", {"c": 15, "p": 40}], ["magicDmg", {"p": 8}], ["weakAura", {"e": "water", "t": 12, "p": 20}], ["vsWeak", {"p": 15}]],
    ["fill_b75", "sword2", "\u5df4\u62c9\u5361\u65af\u7684\u706b\u9f8d\u7259\u528d", "\u706b\u9f8d\u5df4\u62c9\u5361\u65af\u7684\u7360\u7259\uff0c\u9f8d\u606f\u4e00\u6b21\u6bd4\u4e00\u6b21\u731b\u70c8\u3002", "\u5df4\u62c9\u5361\u65af", ["pulse", {"name": "\u9f8d\u606f", "t": 8, "p": 60}], ["melee", {"p": 8}], ["weakAura", {"e": "fire", "t": 12, "p": 20}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_b76", "bow", "\u6797\u5fb7\u62dc\u723e\u7684\u98a8\u9f8d\u5f13", "\u98a8\u9f8d\u6797\u5fb7\u62dc\u723e\u7684\u7ffc\u9aa8\uff0c\u7bad\u6703\u96a8\u8457\u98a8\u5728\u6575\u9663\u88e1\u8df3\u8e8d\u3002", "\u6050\u6016\u7684\u6797\u5fb7\u62dc\u723e", ["ranged", {"p": 8}], ["double", {"c": 10}], ["weakAura", {"e": "wind", "t": 12, "p": 20}], ["chain", {"c": 15, "p": 50}]],
    ["fill_b77", "katana", "\u4e39\u7279\u65af\u7684\u51a5\u7687\u5200", "\u51a5\u7687\u4e39\u7279\u65af\u7684\u4f69\u5200\uff0c\u4e00\u5200\u65ac\u65b7\u751f\u6b7b\u7684\u754c\u7dda\u3002", "\u51a5\u7687\u4e39\u7279\u65af", ["iai", {"t": 6, "p": 250}], ["revive", {"cd": 240, "h": 20}], ["teamDmg", {"p": 4}], ["execute", {"c": 5, "p": 10}]],
    ["fill_b78", "spear", "\u8b00\u53db\u80af\u6069\u7684\u53db\u65d7\u69cd", "\u8b00\u53db\u8005\u80af\u6069\u7684\u53db\u65d7\uff0c\u65d7\u4e0b\u7684\u4eba\u8d8a\u591a\uff0c\u53db\u4e82\u5c31\u8d8a\u5147\u3002", "\u53cd\u738b\u80af\u6069(\u8b00\u53db)", ["perAlly", {"p": 2}], ["allyDmg", {"p": 10}], ["killRush", {"p": 5, "k": 3}]],
    ["fill_b79", "amulet", "\u8b00\u53db\u8cfd\u5c3c\u65af\u7684\u9b54\u5973\u5fc3", "\u8b00\u53db\u9b54\u5973\u8cfd\u5c3c\u65af\u7684\u5fc3\u81df\uff0c\u9084\u5728\u8df3\u8457\u8a5b\u5492\u7684\u7bc0\u62cd\u3002", "\u9b54\u5973\u8cfd\u5c3c\u65af(\u8b00\u53db)", ["curse", {"c": 10, "p": 10}], ["magicDmg", {"p": 8}], ["mpSteal", {"c": 15, "n": 5}], ["mirror", {"c": 10, "p": 50}]]
  ];

  
  var tier = function (n, a) { return a != null ? (a >= 5 ? 4 : 3) : n >= 10 ? 2 : n >= 5 ? 1 : 0; };
  var STAGE_N = ['\u672c\u9ad4', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];
  var MP = [1, 1.25, 1.5, 2.4, 3.5], MC = [1, 1.2, 1.4, 1.8, 2.2], MT = [1, 1.1, 1.2, 1.4, 1.6], MK = [0, 0, 1, 2, 3], MD = [1, 1.15, 1.3, 1.6, 2];
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var val = function (o, s) {
    var v = {};
    Object.keys(o).forEach(function (k) {
      var x = o[k];
      if (Array.isArray(x)) { v[k] = x[s]; return; }   
      if (typeof x !== 'number') { v[k] = x; return; }
      if (k === 'p' || k === 'n' || k === 'h') v[k] = r1(x * MP[s]);
      else if (k === 'c') v[k] = Math.min(100, Math.round(x * MC[s]));
      else if (k === 't' || k === 'cd') v[k] = r1(x / MT[s]);
      else if (k === 'k') v[k] = x + MK[s];
      else if (k === 'd') v[k] = r1(x * MD[s]);
      else v[k] = x;
    });
    return v;
  };
  var SAVES = { invuln: 1, lastStand: 1, revive: 1, husk: 1 };
  var TXT = {
    acid: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642\u8b93\u76ee\u6a19 AC +' + v.p + '\uff08\u6700\u591a ' + v.k + ' \u5c64\uff09'; },
    husk: function (v) { return '\u5012\u4e0b\u6642\u7559\u4e0b\u7a7a\u6bbc\uff1a\u4fdd\u4f4f 1 HP \u4e26 ' + v.d + ' \u79d2\u4e0d\u53d7\u50b7\u5bb3\uff08\u51b7\u537b ' + v.cd + ' \u79d2\uff09'; },
    shadow: function (v) { return '\u5f71\u5206\u8eab\u65ac\uff1a\u6bcf ' + v.t + ' \u79d2\u5f71\u5b50\u8ffd\u52a0\u4e00\u6b21\u653b\u64ca\uff08\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%\uff09'; },
    scarab: function (v) { return '\u8056\u7532\u87f2\u7fa4\uff1a\u6bcf ' + v.t + ' \u79d2\u54ac\u5168\u9ad4\u6575\u4eba\uff08\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%\uff09\u4e26\u4e0a\u4e00\u5c64\u5f31\u9ede'; },
    forkRush: function (v) { return '\u706b\u53c9\u9023\u523a\uff1a\u5c0d\u65b0\u76ee\u6a19\u7684\u524d 3 \u4e0b\u50b7\u5bb3 +' + v.p + '%'; },
    thirst: function (v) { return '\u8840\u4e4b\u6e34\u671b\uff1aHP \u4f4e\u65bc 30% \u6642\u5438\u8840 +' + v.p + '%'; },
    teamRegen: function (v) { return '\u6e05\u6d41\uff1a\u5168\u968a\u6bcf ' + v.t + ' \u79d2\u6062\u5fa9\u6700\u5927 HP ' + v.p + '%'; },
    windBlade: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8ffd\u52a0\u98a8\u5203\uff08' + v.p + '% \u50b7\u5bb3\uff09'; },
    burnHit: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8b93\u76ee\u6a19\u71c3\u71d2 5 \u79d2\uff0c\u6bcf\u79d2\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    vow: function (v) { return '\u9ed1\u9a0e\u58eb\u4e4b\u8a93\uff1a\u968a\u53cb HP \u4f4e\u65bc 30% \u6642\u4f60\u66ff\u4ed6\u5403\u4e0b\u4e00\u64ca\uff08\u51b7\u537b ' + v.cd + ' \u79d2\uff09'; },
    regen: function (v) { return '\u6bcf 10 \u79d2\u6062\u5fa9\u6700\u5927 HP ' + v.p + '%'; },
    summon: function (v) { return '\u53ec\u559a\u300c' + v.name + '\u300d\u5354\u6230\uff1a\u6230\u9b25\u4e2d\u6bcf 3 \u79d2\u653b\u64ca\u76ee\u6a19\u4e00\u6b21\uff0c\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%\uff08\u7b97\u53ec\u559a\u7269\uff1a\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b\u7684\u50b7\u5bb3\u52a0\u6210\u90fd\u6709\u6548\uff09'; },
    share: function (v) { return '\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.p + '%\uff08\u53ec\u559a\u7269\u5206\u64d4\uff09'; },
    entangle: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u7e8f\u7e5e\u76ee\u6a19 5 \u79d2\uff1a\u76ee\u6a19\u9020\u6210\u7684\u50b7\u5bb3 \u2212' + v.p + '%'; },
    web: function (v) { return '\u53d7\u5230\u653b\u64ca\u6642 ' + v.c + '% \u7528\u7d72\u7db2\u7e8f\u4f4f\u653b\u64ca\u8005 5 \u79d2\uff1a\u5b83\u9020\u6210\u7684\u50b7\u5bb3 \u2212' + v.p + '%'; },
    vsMarked: function (v) { return '\u5c0d\u88ab\u7e8f\u7e5e\u3001\u8a5b\u5492\u3001\u4e2d\u6bd2\u7684\u76ee\u6a19\u50b7\u5bb3 +' + v.p + '%'; },
    curse: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% ' + (v.name || '\u8a5b\u5492') + '\u76ee\u6a19 8 \u79d2\uff1a\u76ee\u6a19\u53d7\u5230\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    thorn: function (v) { return '\u53d7\u5230\u8fd1\u8ddd\u96e2\u653b\u64ca\u6642 ' + v.c + '% \u8b93\u653b\u64ca\u8005\u4e2d\u6bd2 5 \u79d2\uff0c\u6bcf\u79d2\u53d7\u5230\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    poison: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8b93\u76ee\u6a19\u4e2d\u6bd2\u4e00\u5c64\uff08\u6700\u591a ' + v.k + ' \u5c64\uff0c8 \u79d2\uff09\uff0c\u6bcf\u5c64\u6bcf\u79d2\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    block: function (v) { return '\u53d7\u5230\u7269\u7406\u653b\u64ca\u6642 ' + v.c + '% \u683c\u64cb\uff08\u9019\u4e00\u4e0b\u4e0d\u53d7\u50b7\u5bb3\uff09'; },
    blockNext: function (v) { return '\u683c\u64cb\u4e4b\u5f8c\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    stealth: function (v) { return '\u6bcf ' + v.t + ' \u79d2\u96b1\u8eab\u4e00\u6b21\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    gold: function (v) { return '\u6253\u5012\u602a\u7269\u5f97\u5230\u7684\u91d1\u5e63 +' + v.p + '%'; },
    exp: function (v) { return '\u5f97\u5230\u7684\u7d93\u9a57\u503c +' + v.p + '%'; },
    allyDmg: function (v) { return '\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    petDmg: function (v) { return '\u5bf5\u7269\u3001\u53ec\u559a\u7269\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    lowHpTeam: function (v) { return '\u4f60\u7684 HP \u6bcf\u5c11 25%\uff0c\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.p + '%\uff08\u6700\u591a 3 \u6bb5\uff09'; },
    mpSteal: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u5438\u53d6 ' + Math.round(v.n) + ' \u9ede MP'; },
    double: function (v) { return '\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u518d\u8ffd\u52a0\u4e00\u6b21\u540c\u6a23\u7684\u50b7\u5bb3'; },
    splash: function (v) { return '\u9b54\u6cd5\u547d\u4e2d\u6642 ' + v.c + '% \u6372\u8d77\u6c34\u67f1\uff0c\u5176\u4ed6\u6575\u4eba\u5404\u53d7\u5230\u9019\u6b21\u50b7\u5bb3 ' + v.p + '%'; },
    magicCut: function (v) { return '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u2212' + v.p + '%'; },
    physCut: function (v) { return '\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u2212' + v.p + '%'; },
    guard: function (v) { return '\u53d7\u5230\u7684\u7269\u7406\u3001\u9b54\u6cd5\u50b7\u5bb3\u5404 \u2212' + v.p + '%'; },
    ranged: function (v) { return '\u9060\u8ddd\u96e2\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    melee: function (v) { return '\u8fd1\u8ddd\u96e2\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    atk: function (v) { return '\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    magicDmg: function (v) { return '\u9b54\u6cd5\u50b7\u5bb3 +' + v.p + '%'; },
    berserk: function (v) { return '\u72c2\u66b4\uff1aHP \u4f4e\u65bc 50% \u6642\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    hunt: function (v) { return '\u5c0d HP \u4f4e\u65bc 50% \u7684\u76ee\u6a19\u50b7\u5bb3 +' + v.p + '%'; },
    lifesteal: function (v) { return '\u9020\u6210\u50b7\u5bb3\u7684 ' + v.p + '% \u8f49\u70ba\u81ea\u5df1\u7684 HP'; },
    pulse: function (v) { return '\u6230\u9b25\u4e2d\u6bcf ' + v.t + ' \u79d2' + v.name + '\u4e00\u6b21\uff0c\u5c0d\u5168\u90e8\u6575\u4eba\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    reflect: function (v) { return '\u53d7\u5230\u653b\u64ca\u6642 ' + v.c + '% \u628a\u9019\u6b21\u50b7\u5bb3\u7684 ' + v.p + '% \u53cd\u5f48\u7d66\u653b\u64ca\u8005'; },
    iai: function (v) { return '\u5c45\u5408\uff1a\u6bcf ' + v.t + ' \u79d2\uff0c\u4e0b\u4e00\u6b21\u8fd1\u8ddd\u96e2\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    control: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8b93\u76ee\u6a19' + v.name + ' ' + v.d + ' \u79d2\uff08\u671f\u9593\u5b83\u9020\u6210\u7684\u50b7\u5bb3\u6b78\u96f6\uff1b\u982d\u76ee\u7121\u6548\uff09'; },
    blind: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u81f4\u76f2\u76ee\u6a19 5 \u79d2\uff1a\u5b83\u7684\u653b\u64ca ' + v.p + '% \u843d\u7a7a'; },
    ink: function (v) { return '\u53d7\u5230\u653b\u64ca\u6642 ' + v.c + '% \u5674\u58a8\uff0c\u653b\u64ca\u8005 5 \u79d2\u5167\u7684\u653b\u64ca ' + v.p + '% \u843d\u7a7a'; },
    shield: function (v) { return '\u6230\u9b25\u4e2d\u6bcf ' + v.t + ' \u79d2\u5f97\u5230\u6700\u5927 HP ' + v.p + '% \u7684\u8b77\u76fe\uff08\u4e0d\u758a\u52a0\uff1b\u53ea\u6709\u4f60\u81ea\u5df1\uff09'; },
    killHp: function (v) { return '\u6253\u5012\u602a\u7269\u6642\u6062\u5fa9\u6700\u5927 HP ' + v.p + '%'; },
    killMp: function (v) { return '\u6253\u5012\u602a\u7269\u6642\u6062\u5fa9\u6700\u5927 MP ' + v.p + '%'; },
    teamDmg: function (v) { return '\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    ambush: function (v) { return '\u4f0f\u64ca\uff1a\u5c0d\u6bcf\u500b\u76ee\u6a19\u7684\u7b2c\u4e00\u6b21\u653b\u64ca\u50b7\u5bb3 +' + v.p + '%'; },
    perAlly: function (v) { return '\u968a\u4f0d\u88e1\u6bcf\u6709\u4e00\u540d\u50ad\u5175\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    bossCut: function (v) { return '\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3 \u2212' + v.p + '%'; },
    res: function (v) { return ({ resWater: '\u6c34', resFire: '\u706b', resWind: '\u98a8', resEarth: '\u5730' })[v.k] + '\u5c6c\u6027\u6297\u6027 +' + Math.round(v.n); },
    res4: function (v) { return '\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u5c6c\u6027\u6297\u6027\u5404 +' + Math.round(v.n); },
    invuln: function (v) { return '\u4fdd\u547d\uff1aHP \u4f4e\u65bc ' + v.th + '% \u6642\u7121\u6575 ' + v.d + ' \u79d2\uff08\u51b7\u537b ' + Math.round(v.cd) + ' \u79d2\uff09'; },
    lastStand: function (v) { return '\u4fdd\u547d\uff1a\u53d7\u5230\u81f4\u547d\u50b7\u5bb3\u6642\u4fdd\u4f4f 1 HP\uff08\u51b7\u537b ' + Math.round(v.cd) + ' \u79d2\uff09\uff0c\u4e4b\u5f8c 10 \u79d2\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%\uff08\u50ad\u5175\u7a7f\u6234\u6642\u6c92\u6709\u6548\u679c\uff09'; },
    revive: function (v) { return '\u4fdd\u547d\uff1a\u5012\u4e0b\u6642\u4ee5\u6700\u5927 HP ' + v.h + '% \u7ad9\u8d77\u4f86\uff08\u51b7\u537b ' + Math.round(v.cd) + ' \u79d2\uff1b\u50ad\u5175\u7a7f\u6234\u6642\u6c92\u6709\u6548\u679c\uff09'; },
    
    petOnly: function (v) { return '\u5bf5\u7269\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    summonDmg: function (v) { return '\u53ec\u559a\u7269\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    petPanel: function (v) { return '\u5bf5\u7269\u5403\u4f60\u7684\u9762\u677f\uff1a\u5bf5\u7269\u6bcf\u6b21\u653b\u64ca\u8ffd\u52a0\u4f60\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u9b54\u6cd5\u50b7\u5bb3\u88e1\u6700\u9ad8\u90a3\u4e00\u9805\u7684 ' + v.p + '%'; },
    petTaken: function (v) { return '\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v.p + '%'; },
    petHp: function (v) { return '\u5bf5\u7269\u6700\u5927 HP +' + v.p + '%'; },
    petHeal: function (v) { return '\u5bf5\u7269\u5e6b\u5fd9\u56de\u8840\uff1a\u5bf5\u7269\u5728\u5834\u6642\uff0c\u6bcf ' + v.t + ' \u79d2\u5168\u968a\u6062\u5fa9\u6700\u5927 HP ' + v.p + '%'; },
    petBreak: function (v) { return '\u5bf5\u7269\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u7834\u7532\u7834\u9b54\uff1a\u76ee\u6a19\u53d7\u5230\u7684\u50b7\u5bb3 +' + v.p + '%\uff088 \u79d2\uff09'; },
    petPoison: function (v) { return '\u5bf5\u7269\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8b93\u76ee\u6a19\u4e2d\u6bd2 8 \u79d2\uff0c\u6bcf\u79d2\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    petCast: function (v) { return '\u5bf5\u7269\u984d\u5916\u65bd\u6cd5\uff1a\u6bcf ' + v.t + ' \u79d2\u5c0d\u76ee\u6a19\u65bd\u653e\u4e00\u6b21\uff0c\u9020\u6210\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; },
    petAura: function (v) { return '\u5bf5\u7269\u5728\u5834\u6642\uff0c\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +' + v.p + '%'; },
    petRevive: function (v) { return '\u5bf5\u7269\u5012\u4e0b ' + v.t + ' \u79d2\u5f8c\u81ea\u52d5\u7ad9\u8d77\u4f86\uff08\u6bcf\u96bb\u51b7\u537b ' + Math.round(v.cd) + ' \u79d2\uff09'; },
    healRecv: function (v) { return '\u53d7\u5230\u7684\u6cbb\u7642 +' + v.p + '%'; },
    regenLow: function () { return 'HP \u4f4e\u65bc 50% \u6642\uff0c\u6bcf 10 \u79d2\u6062\u5fa9\u7684\u91cf ×2'; },
    overShield: function (v) { return '\u6bcf 10 \u79d2\u6062\u5fa9\u8d85\u904e\u6700\u5927 HP \u7684\u90e8\u5206\u8f49\u6210\u8b77\u76fe\uff08\u6700\u591a\u6700\u5927 HP ' + v.p + '%\uff1b\u53ea\u6709\u4f60\u81ea\u5df1\uff09'; },
    mpRegen: function (v) { return '\u6bcf 10 \u79d2\u6062\u5fa9\u6700\u5927 MP ' + v.p + '%'; },
    mpRescue: function (v) { return 'MP \u4f4e\u65bc ' + v.th + '% \u6642\u7acb\u523b\u6062\u5fa9\u6700\u5927 MP ' + v.p + '%\uff08\u51b7\u537b ' + Math.round(v.cd) + ' \u79d2\uff09'; },
    bigHitCut: function (v) { return '\u55ae\u6b21\u53d7\u5230\u8d85\u904e\u6700\u5927 HP ' + v.th + '% \u7684\u50b7\u5bb3\u6642\uff0c\u90a3\u4e00\u4e0b \u2212' + v.p + '%'; },
    lowHpCut: function (v) { return 'HP \u4f4e\u65bc ' + v.th + '% \u6642\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u2212' + v.p + '%'; },
    eleCut: function (v) { return '\u53d7\u5230' + v.en + '\u5c6c\u6027\u602a\u7269\u7684\u50b7\u5bb3 \u2212' + v.p + '%'; },
    eleAbsorb: function (v) { return '\u53d7\u5230' + v.en + '\u5c6c\u6027\u602a\u7269\u653b\u64ca\u6642 ' + v.c + '% \u628a\u90a3\u4e00\u4e0b\u50b7\u5bb3\u7684 ' + v.p + '% \u8f49\u6210 HP'; },
    stat: function (v) { return v.label + ' +' + v.n; },
    
    weak: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u8b93\u76ee\u6a19\u9677\u5165' + EN[v.e] + '\u5c6c\u6027\u5f31\u9ede 5 \u79d2\uff08\u53d7\u5230' + EN[v.e] + '\u5c6c\u6027\u50b7\u5bb3 +' + v.p + '%\uff09'; },
    weakAura: function (v) { return '\u6230\u9b25\u4e2d\u6bcf ' + v.t + ' \u79d2\u8b93\u5168\u90e8\u6575\u4eba\u9677\u5165' + (v.e === 'rand' ? '\u96a8\u6a5f\u4e00\u7a2e' : EN[v.e]) + '\u5c6c\u6027\u5f31\u9ede 5 \u79d2\uff08\u53d7\u5230\u8a72\u5c6c\u6027\u50b7\u5bb3 +' + v.p + '%\uff09'; },
    vsWeak: function (v) { return '\u5c0d\u5c6c\u6027\u5f31\u9ede\u4e2d\u7684\u76ee\u6a19\u50b7\u5bb3 +' + v.p + '%'; },
    absorb: function (v) { return '\u53d7\u5230' + EN[v.e] + '\u5c6c\u6027\u50b7\u5bb3\u6642\uff0c\u628a\u90a3\u4e00\u4e0b\u50b7\u5bb3\u7684 ' + v.p + '% \u8f49\u6210 HP'; },
    chain: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u9023\u9396\uff1a\u518d\u8df3\u5230 2 \u500b\u6575\u4eba\uff0c\u5404\u53d7\u5230\u9019\u6b21\u50b7\u5bb3 ' + v.p + '%'; },
    execute: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u65ac\u9996\uff1a\u76f4\u63a5\u6253\u5012 HP \u4f4e\u65bc ' + v.p + '% \u7684\u76ee\u6a19\uff08\u982d\u76ee\u7121\u6548\uff09'; },
    bomb: function (v) { return '\u653b\u64ca\u547d\u4e2d\u6642 ' + v.c + '% \u57cb\u4e0b' + (v.name || '\u5370\u8a18') + '\uff0c5 \u79d2\u5f8c\u5f15\u7206\uff0c\u9020\u6210\u9019 5 \u79d2\u5167\u4f60\u5c0d\u5b83\u50b7\u5bb3\u7684 ' + v.p + '%'; },
    focus: function (v) { return '\u5c08\u6ce8\uff1a\u9023\u7e8c\u653b\u64ca\u540c\u4e00\u500b\u76ee\u6a19\uff0c\u6bcf\u4e0b\u50b7\u5bb3 +' + v.p + '%\uff08\u6700\u591a ' + v.k + ' \u5c64\uff0c\u63db\u76ee\u6a19\u6b78\u96f6\uff09'; },
    killRush: function (v) { return '\u6bba\u610f\uff1a\u6253\u5012\u602a\u7269\u5f8c 8 \u79d2\u5167\u50b7\u5bb3 +' + v.p + '%\uff08\u6700\u591a\u758a ' + v.k + ' \u5c64\uff09'; },
    revenge: function (v) { return '\u5fa9\u4ec7\uff1a\u53d7\u5230\u7684\u50b7\u5bb3\u6703\u5b58\u8d77\u4f86\uff08\u6700\u591a\u6700\u5927 HP 50%\uff09\uff0c\u4e0b\u4e00\u6b21\u653b\u64ca\u8ffd\u52a0\u5b58\u91cf\u7684 ' + v.p + '%'; },
    echo: function (v) { return '\u8ff4\u97ff\uff1a\u6bcf\u7b2c 5 \u6b21\u653b\u64ca\uff0c\u518d\u8ffd\u52a0\u4e00\u6b21\u9019\u4e0b\u50b7\u5bb3\u7684 ' + v.p + '%'; },
    dmgShield: function (v) { return '\u8840\u76fe\uff1a\u9020\u6210\u50b7\u5bb3\u7684 ' + v.p + '% \u8f49\u6210\u8b77\u76fe\uff08\u6700\u591a\u6700\u5927 HP 10%\uff1b\u53ea\u6709\u4f60\u81ea\u5df1\uff09'; },
    mirror: function (v) { return '\u9b54\u93e1\uff1a\u53d7\u5230\u9b54\u6cd5\u6642 ' + v.c + '% \u628a\u90a3\u4e00\u4e0b\u50b7\u5bb3\u7684 ' + v.p + '% \u53cd\u5f48\u7d66\u65bd\u6cd5\u8005'; },
    phase: function (v) { return '\u76f8\u4f4d\uff1a\u53d7\u5230\u653b\u64ca\u6642 ' + v.c + '% \u5b8c\u5168\u9583\u958b\uff08\u9b54\u6cd5\u4e5f\u7b97\uff09'; },
    overkill: function (v) { return '\u6ea2\u6bba\uff1a\u6253\u5012\u602a\u7269\u6642\u591a\u51fa\u4f86\u7684\u50b7\u5bb3\uff0c' + v.p + '% \u8f49\u7d66\u4e0b\u4e00\u500b\u6575\u4eba'; },
    starfall: function (v) { return '\u6230\u9b25\u4e2d\u6bcf ' + v.t + ' \u79d2' + v.name + '\u843d\u4e0b\uff0c\u6253\u96a8\u6a5f 3 \u500b\u6575\u4eba\uff0c\u5404\u53d7\u5230\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 ' + v.p + '%'; }
  };
  var EN = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', rand: '\u96a8\u6a5f' };
  
  var MIGHT_BASE = { sword1: 0, dagger: 0, katana: 12, sword2: 12, spear: 10, blunt2: 30, bow: 15, wand: 15, claw: 15, dual: 15, chainsword: 15 };
  var MIGHT_K = [1, 1.1, 1.2, 1.4, 1.6];
  var might = function (row, s) { var b = MIGHT_BASE[row[1]]; return b ? Math.round(b * MIGHT_K[s]) : 0; };
  var isWpnRow = function (row) { return BASE[row[1]].type === 'wpn'; };
  var FILL = {}, MOBN = {};
  var tag = function (key) { return FILL[key] ? '' : '\u738b\u8005\u907a\u7269\u30fb'; };
  var VSF = [1, 1.2, 1.4, 1.8, 2.2];
  var varLines = function (row, s) { var vn = VARN[row[2]], l = []; if (!vn) return l; row.slice(4).forEach(function (e) { var f = e[0] === 'weakAura' || e[0] === 'vsWeak' ? 'weak' : e[0]; if (VFAM[f] && vn[f] && l.indexOf(VTXT[f][vn[f]]) < 0) l.push(VTXT[f][vn[f]] + (s > 0 ? '\uff08\u5f37\u5ea6 ×' + VSF[s] + '\uff09' : '')); }); return l; };
  var fxText = function (row, s) { return (might(row, s) ? (FILL['relic_boss_' + row[0]] || FILL['relic_' + row[0]] ? '\u907a\u7269\u4e4b\u5a01' : '\u738b\u8005\u4e4b\u5a01') + '\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +' + might(row, s) + '%\uff1b' : '') + row.slice(4).map(function (e) { return TXT[e[0]](val(e[1], s)); }).concat(varLines(row, s)).join('\uff1b'); };

  
  var BY = {}, KEYS = [];
  var boss = function (id) { try { return W.__afkMapBoss && W.__afkMapBoss.BY[id]; } catch (e) { return null; } };
  var imgOf = function (k) { try { return getIconUrl(DB.items[k]); } catch (e) { return ''; } };
  LIST2.forEach(function (row) { var key = 'relic_' + row[0]; FILL[key] = 1; MOBN[key] = row[4]; row.splice(4, 1); });
  
  var REPL = {
    '\u5de5\u5175\u9577\u7684\u87fb\u9178\u74f6': ['summon', ['acid', { k: 5, p: 2 }]], '\u7a7a\u6bbc\u9a0e\u58eb\u7684\u93a7\u7532': ['revive', ['husk', { cd: 240, d: 3 }]], '\u706b\u7130\u4e4b\u5f71\u7684\u9b54\u528d': ['pulse', ['shadow', { t: 10, p: 100 }]],
    '\u6728\u4e43\u4f0a\u738b\u7684\u8056\u7532\u87f2': ['curse', ['scarab', { t: 15, p: 50 }]], '\u5c0f\u60e1\u9b54\u7684\u706b\u53c9\u8033\u74b0': ['ambush', ['forkRush', { p: 30 }]], '\u5438\u8840\u9b3c\u7684\u7360\u7259': ['dmgShield', ['thirst', { p: 100 }]],
    '\u6c34\u7cbe\u9748\u738b\u7684\u6c34\u6ef4\u6212': ['weakAura', ['teamRegen', { t: 5, p: 1 }]], '\u98a8\u7cbe\u9748\u738b\u7684\u75be\u98a8\u9774': ['weakAura', ['teamDmg', { p: 3 }]], '\u706b\u7cbe\u9748\u738b\u7684\u7130\u6756': ['weakAura', ['teamDmg', { p: 3 }]],
    '\u6df1\u6df5\u98a8\u9748\u7684\u98a8\u74b0': ['vsWeak', ['windBlade', { c: 8, p: 40 }]], '\u6df1\u6df5\u706b\u9748\u7684\u7130\u74b0': ['vsWeak', ['burnHit', { c: 8, p: 10 }]], '\u5ca9\u77f3\u6230\u58eb\u7684\u77f3\u939a': ['weakAura', ['acid', { k: 10, p: 1 }]],
    '\u9ed1\u6697\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u76fe': ['reflect', ['vow', { cd: 20 }]]
  };
  LIST.concat(LIST2).forEach(function (row) { var r = REPL[row[2]]; if (!r) return; for (var i = 4; i < row.length; i++) if (Array.isArray(row[i]) && row[i][0] === r[0]) { row[i] = r[1]; break; } });
  var VARL = {
    weak: { spread: '\u76dc\u8cca\u738b\u7684\u6c99\u6697\u5315\u9996\u3001\u7fbd\u86c7\u796d\u53f8\u7684\u7fbd\u51a0\u3001\u683c\u5229\u82ac\u738b\u7684\u7ffc\u7fbd\u5f13\u3001\u6f58\u6069\u7684\u6c61\u67d3\u7b1b\u3001\u5343\u773c\u7684\u51dd\u8996\u4e4b\u773c\u3001\u9df9\u7345\u7684\u7ffc\u722a\u9774\u3001\u7279\u63d0\u65af\u7684\u89f8\u9b1a\u74b0\u3001\u6df1\u6df5\u6c34\u9748\u7684\u6f6e\u73e0\u3001\u708e\u9b54\u5206\u8eab\u7684\u706b\u5f71\u6212\u3001\u5df4\u5217\u65af\u7684\u7344\u708e\u621f\u3001\u9808\u66fc\u7684\u6e56\u5e95\u9c57\u5e36\u3001\u5df4\u6d1b\u65af\u7684\u9577\u8001\u6212',
      boom: '\u6f6e\u6c50\u5973\u5deb\u7684\u73e0\u6756\u3001\u9ed1\u9c57\u5e7c\u9f8d\u7684\u9006\u9c57\u3001\u5927\u738b\u70cf\u8cca\u7684\u58a8\u56ca\u3001\u6398\u5730\u5c07\u8ecd\u7684\u7926\u5de5\u8170\u5e36\u3001\u5b88\u5893\u795e\u5b98\u7684\u6b0a\u6756\u3001\u76dc\u8cca\u5718\u7684\u5492\u6756\u3001\u7ffc\u9f8d\u7684\u76ae\u9774\u3001\u6df1\u6df5\u98a8\u9748\u7684\u98a8\u74b0\u3001\u708e\u9b54\u60e1\u9b54\u7684\u7126\u722a\u3001\u706b\u7130\u4e4b\u5f71\u7684\u9b54\u528d\u3001\u652f\u914d\u773c\u9b54\u7684\u773c\u51a0\u3001\u98a8\u9f8d\u5b88\u8b77\u8005\u7684\u98a8\u9774',
      focus: '\u51b0\u72fc\u738b\u7684\u6bdb\u76ae\u6597\u7bf7\u3001\u767d\u864e\u738b\u7684\u7259\u98fe\u3001\u6cd5\u8001\u7684\u9ec3\u91d1\u9762\u5177\u3001\u5de8\u4eba\u9996\u9818\u7684\u6230\u9318\u3001\u7ffc\u9b54\u6559\u5b98\u7684\u8760\u7ffc\u9774\u3001\u5be6\u9a57\u9ad4\u7684\u706b\u6838\u8033\u74b0\u3001\u5c0f\u773c\u9b54\u7684\u773c\u73e0\u3001\u6df1\u6df5\u706b\u9748\u7684\u7130\u74b0\u3001\u5e7b\u8c61\u773c\u9b54\u7684\u5e7b\u773c\u3001\u4e0d\u6b7b\u9ce5\u7684\u7fbd\u8863\u3001\u742a\u5a1c\u7684\u9577\u8001\u8056\u5370\u3001\u98a8\u8352\u9f8d\u7684\u7ffc\u9aa8\u5f13',
      drain: '\u880d\u738b\u7684\u5c3e\u9264\u3001\u72fc\u7fa4\u9996\u9818\u7684\u982d\u9aa8\u76d4\u3001\u92fc\u5fc3\u5de8\u50cf\u7684\u6c34\u6676\u5fc3\u3001\u86c7\u5973\u796d\u53f8\u7684\u86c7\u6756\u3001\u4ed9\u4eba\u638c\u72d7\u7684\u5c16\u523a\u8033\u98fe\u3001\u6c99\u9c2d\u7684\u96d9\u9c2d\u5203\u3001\u6728\u4e43\u4f0a\u738b\u7684\u8056\u7532\u87f2\u3001\u60e1\u9b54\u53f8\u796d\u7684\u89d2\u51a0\u3001\u6c99\u4eba\u7684\u7802\u792b\u62f3\u5957\u3001\u51b0\u9b54\u7684\u51b0\u6838\u3001\u827e\u8fea\u723e\u7684\u9577\u8001\u6756\u3001\u5730\u8352\u9f8d\u7684\u9c57\u76fe',
      brk: '\u9ed1\u9b0d\u5b50\u7684\u71e7\u767c\u77ed\u9283\u3001\u7345\u8eab\u4eba\u9762\u7684\u8b0e\u4e4b\u8033\u74b0\u3001\u767d\u87fb\u7684\u9178\u56ca\u3001\u9583\u96fb\u7403\u7684\u96f7\u6838\u3001\u5c0f\u60e1\u9b54\u7684\u706b\u53c9\u8033\u74b0\u3001\u89aa\u885b\u69cd\u5175\u7684\u7130\u77db\u3001\u8cc0\u6d1b\u65af\u7684\u9df9\u773c\u5f13\u3001\u5df4\u5854\u65af\u7684\u9577\u8001\u8033\u74b0' },
    block: { thorn: '\u53db\u9a0e\u58eb\u7684\u65b7\u8a93\u528d\u3001\u76e3\u7344\u9577\u7684\u9396\u934a\u3001\u5b88\u9580\u5de8\u50cf\u7684\u77f3\u76fe\u3001\u7532\u87f2\u7684\u786c\u6bbc\u76fe\u3001\u54c8\u8499\u5c07\u8ecd\u7684\u6028\u528d\u3001\u4f69\u7279\u62c9\u9b54\u50cf\u7684\u5ca9\u62f3\u3001\u5967\u99ac\u723e\u7684\u50b2\u6162\u4e4b\u62f3',
      charge: '\u843d\u6b66\u8005\u7684\u5c45\u5408\u5200\u3001\u92fc\u5fc3\u5de8\u50cf\u7684\u6c34\u6676\u5fc3\u3001\u7a7a\u6bbc\u9a0e\u58eb\u7684\u93a7\u7532\u3001\u8303\u5fb7\u7684\u9a0e\u58eb\u528d\u3001\u5ca9\u77f3\u91ce\u7378\u7684\u5ca9\u76fe\u3001\u4f69\u7279\u62c9\u5b88\u8b77\u8005\u7684\u53e4\u76fe\u3001\u5730\u8352\u9f8d\u7684\u9c57\u76fe',
      guard: '\u9aa8\u5175\u9577\u7684\u9aa8\u76fe\u3001\u5c4d\u9aa8\u5c07\u7684\u9aa8\u5203\u3001\u6559\u982d\u7684\u96d9\u5203\u621f\u3001\u5df4\u98a8\u7279\u89aa\u885b\u7684\u5c71\u7f8a\u76fe\u3001\u5de8\u5927\u5b88\u8b77\u8005\u7684\u5893\u9580\u76fe\u3001\u95c7\u9ed1\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u528d',
      heal: '\u9435\u58c1\u5c07\u8ecd\u7684\u5854\u76fe\u3001\u9ab7\u9acf\u528d\u8056\u7684\u53e4\u528d\u3001\u8a66\u4f5c\u5175\u5668\u7684\u6a5f\u68b0\u81c2\u3001\u652f\u914d\u8303\u5fb7\u7684\u65b7\u7f6a\u528d\u3001\u9ed1\u6697\u8303\u5fb7\u7684\u9ed1\u9a0e\u58eb\u76fe' },
    curse: { spread: '\u5927\u9577\u8005\u7684\u9aa8\u6756\u3001\u98df\u4eba\u5996\u7cbe\u796d\u53f8\u7684\u9aa8\u9234\u3001\u767d\u87fb\u7684\u9178\u56ca\u3001\u5df4\u98a8\u7279\u53f8\u796d\u7684\u9aa8\u6756\u3001\u857e\u96c5\u7684\u6cd5\u4ee4\u6b0a\u6756\u3001\u53f2\u5854\u4f2f\u6d1b\u7684\u5384\u904b\u6212',
      deep: '\u76e3\u7344\u9577\u7684\u9396\u934a\u3001\u5de5\u5175\u9577\u7684\u87fb\u9178\u74f6\u3001\u6df7\u6c8c\u53f8\u796d\u7684\u9577\u621f\u3001\u652f\u914d\u6728\u4e43\u4f0a\u738b\u7684\u88f9\u5c4d\u5e03\u3001\u4e0d\u6b7b\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u8170\u5e36\u3001\u5df4\u6d1b\u65af\u7684\u9577\u8001\u6212',
      back: '\u6cd5\u8001\u7684\u9ec3\u91d1\u9762\u5177\u3001\u86c7\u5973\u796d\u53f8\u7684\u86c7\u6756\u3001\u6728\u4e43\u4f0a\u738b\u7684\u8056\u7532\u87f2\u3001\u58ae\u843d\u7684\u9ed1\u7ffc\u3001\u6d77\u9732\u62dc\u7684\u51a5\u6cd5\u6756\u3001\u652f\u914d\u6728\u4e43\u4f0a\u738b\u7684\u9ec3\u91d1\u9762\u5177',
      drain: '\u8001\u9577\u8001\u7684\u667a\u6167\u8033\u74b0\u3001\u5b88\u5893\u795e\u5b98\u7684\u6b0a\u6756\u3001\u626d\u66f2\u5973\u738b\u7684\u6b0a\u6756\u3001\u6df7\u6c8c\u7684\u9762\u7532\u3001\u8b00\u53db\u8cfd\u5c3c\u65af\u7684\u9b54\u5973\u5fc3' },
    absorb: { shield: '\u6df1\u6d77\u5b88\u8b77\u8005\u7684\u9c57\u7532\u3001\u571f\u7cbe\u9748\u738b\u7684\u5ca9\u8b77\u817f\u3001\u60e1\u9b54\u89aa\u885b\u7684\u7126\u7532\u3001\u5927\u5730\u9b54\u50cf\u7684\u5ca9\u7532\u3001\u9808\u66fc\u7684\u6e56\u5e95\u9c57\u5e36\u3001\u5730\u6ce5\u9f8d\u7684\u6ce5\u9c57\u5e36',
      mp: '\u679c\u51cd\u738b\u7684\u9ecf\u6db2\u3001\u6c34\u7cbe\u9748\u738b\u7684\u6c34\u6ef4\u6212\u3001\u72c4\u9ad8\u7684\u6c34\u4e4b\u5fc3\u3001\u4e0d\u6b7b\u9ce5\u7684\u7fbd\u8863\u3001\u708e\u9b54\u7684\u7344\u706b\u97ad\u3001\u5730\u8352\u9f8d\u7684\u9c57\u76fe',
      charge: '\u6c99\u6f20\u8725\u8734\u7684\u9c57\u7247\u8b77\u817f\u3001\u98a8\u7cbe\u9748\u738b\u7684\u75be\u98a8\u9774\u3001\u5b89\u52a0\u65af\u7684\u706b\u4e4b\u5fc3\u3001\u51b0\u9b54\u7684\u51b0\u6838\u3001\u98a8\u9f8d\u5b88\u8b77\u8005\u7684\u98a8\u9774',
      share: '\u5be6\u9a57\u9ad4\u7684\u706b\u6838\u8033\u74b0\u3001\u706b\u7cbe\u9748\u738b\u7684\u7130\u6756\u3001\u5df4\u85a9\u65af\u7684\u98a8\u4e4b\u5fc3\u3001\u98a8\u6ce5\u9f8d\u7684\u9c57\u811b\u7532\u3001\u6050\u6016\u5b89\u5854\u745e\u65af\u7684\u9f8d\u9c57\u7532' }
  };
  var VARN = {};   
  Object.keys(VARL).forEach(function (fam) { Object.keys(VARL[fam]).forEach(function (vn) { VARL[fam][vn].split('\u3001').forEach(function (n) { (VARN[n] = VARN[n] || {})[fam] = vn; }); }); });
  var VTXT = {
    weak: { spread: '\u5f31\u9ede\u50b3\u67d3\uff1a\u76ee\u6a19\u5012\u4e0b\u6642\uff0c\u5f31\u9ede\u50b3\u7d66\u6700\u8fd1\u4e00\u96bb\u602a', boom: '\u5f31\u9ede\u5f15\u7206\uff1a\u540c\u4e00\u76ee\u6a19\u88ab\u4f60\u4e0a\u5f31\u9ede 5 \u6b21\u6642\u5f15\u7206\uff08\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 100%\uff09', focus: '\u5f31\u9ede\u96c6\u706b\uff1a\u5168\u968a\u6253\u6709\u5f31\u9ede\u7684\u76ee\u6a19\u50b7\u5bb3 +3%', drain: '\u5f31\u9ede\u6c72\u53d6\uff1a\u6253\u6709\u5f31\u9ede\u7684\u76ee\u6a19\u56de MP 0.3%\uff08\u6bcf\u79d2\u4e00\u6b21\uff09', brk: '\u5f31\u9ede\u7834\u7532\uff1a\u6bcf\u6b21\u4e0a\u5f31\u9ede\u8b93\u76ee\u6a19 AC +2\uff08\u6700\u591a 10\uff09' },
    block: { thorn: '\u683c\u64cb\u53cd\u523a\uff1a\u683c\u64cb\u6642\u53cd\u64ca\u4e00\u6b21\uff08\u4f60\u8fd1 5 \u79d2\u6bcf\u79d2\u50b7\u5bb3 60%\uff09', charge: '\u683c\u64cb\u84c4\u529b\uff1a\u6bcf\u6b21\u683c\u64cb +1 \u5c64\uff0c\u6eff 5 \u5c64\u4e0b\u4e00\u64ca\u50b7\u5bb3 +50%', guard: '\u683c\u64cb\u8b77\u885b\uff1a\u968a\u53cb\u88ab\u7269\u7406\u653b\u64ca\u6642 5% \u7531\u4f60\u64cb\u4e0b', heal: '\u683c\u64cb\u56de\u5fa9\uff1a\u683c\u64cb\u6642\u56de HP 0.5%' },
    curse: { spread: '\u8a5b\u5492\u64f4\u6563\uff1a\u88ab\u8a5b\u5492\u7684\u602a\u5012\u4e0b\u6642\uff0c\u8a5b\u5492\u8df3\u5230\u4e00\u96bb\u602a', deep: '\u8a5b\u5492\u52a0\u6df1\uff1a\u8a5b\u5492\u6bcf 3 \u79d2\u6548\u679c +5%\uff08\u6700\u591a +25%\uff09', back: '\u8a5b\u5492\u53cd\u566c\uff1a\u88ab\u8a5b\u5492\u7684\u602a\u653b\u64ca\u6642 5% \u6253\u5230\u81ea\u5df1', drain: '\u8a5b\u5492\u6c72\u53d6\uff1a\u8a5b\u5492\u4e2d\u7684\u602a\u53d7\u5230\u4f60\u7684\u50b7\u5bb3 1% \u56de\u4f60 HP' },
    absorb: { shield: '\u5438\u6536\u8b77\u76fe\uff1a\u5438\u6536\u91cf 30% \u8b8a\u6210\u8b77\u76fe', mp: '\u5438\u6536\u56de\u9b54\uff1a\u5438\u6536\u91cf 20% \u8b8a\u6210 MP', charge: '\u5438\u6536\u84c4\u80fd\uff1a\u5438\u6536\u91cf\u7d2f\u7a4d\u5230\u6700\u5927 HP 30% \u6642\u653e\u4e00\u6b21\u5143\u7d20\u7206\u767c\uff08\u5168\u9ad4\u3001\u7d2f\u7a4d\u91cf 100%\uff09', share: '\u5438\u6536\u5206\u4eab\uff1a\u5438\u6536\u91cf\u4e00\u534a\u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb' }
  };
  var VFAM = { weak: 1, block: 1, curse: 1, absorb: 1 };
  var ALL = LIST.map(function (r) { return ['relic_boss_' + r[0], r]; }).concat(LIST2.map(function (r) { return ['relic_' + r[0], r]; }));
  ALL.forEach(function (pair) {
    var key = pair[0], row = pair[1], B = BASE[row[1]];
    var d = { n: row[2], type: B.type, relic: true, noEnhance: true, req: B.req, p: 10000, gachaWeight: 0, bossRelicKey: key, bossRelic: 0 };
    if (FILL[key]) d.relicFill = 1;   
    if (B.slot) d.slot = B.slot;
    ['isBow', 'ranged', 'w2h', 'chainsword', 'isWand', 'eff', 'ignHardSkin', 'weakExpose', 'pierceChance'].forEach(function (f) { if (B[f]) d[f] = B[f]; });
    Object.keys(B.s).forEach(function (f) { d[f] = B.s[f]; });
    row.slice(4).forEach(function (e) { if (e[0] === 'res') d[e[1].k] = (d[e[1].k] || 0) + e[1].n; if (e[0] === 'res4') ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (f) { d[f] = (d[f] || 0) + e[1].n; }); });
    d.d = '\u3010\u907a\u7269\u3011' + row[3] + ' \u3014' + tag(key) + STAGE_N[0] + '\u3015' + fxText(row, 0) + '\u3002';
    d.img = FILL[key] ? 'assets/icons/relic-fill/' + key + '.webp' : 'assets/icons/relic-boss/' + key + '.webp';   
    if (!DB.items[key]) DB.items[key] = d;
    try { if (B.tags && typeof WEAPON_TAGS !== 'undefined' && !WEAPON_TAGS[key]) WEAPON_TAGS[key] = B.tags.slice(); } catch (e) {}
    BY[key] = row; KEYS.push(key);
  });
  
  try {
    if (typeof getIconUrl === 'function' && !getIconUrl.__afkBossRelic) {
      var oIcon = getIconUrl;
      var nIcon = function (d) { if (d && d.bossRelicKey && !d.img && BASE[BY[d.bossRelicKey][1]]) { var k = BASE[BY[d.bossRelicKey][1]].img; if (DB.items[k]) return oIcon.call(this, DB.items[k]); } return oIcon.apply(this, arguments); };
      nIcon.__afkBossRelic = true; W.getIconUrl = nIcon; try { (0, eval)('getIconUrl = window.getIconUrl'); } catch (e) {}
    }
  } catch (e) {}
  
  try {
    if (typeof RELIC_CAT_ITEMS !== 'undefined' && typeof equipCatKey === 'function') KEYS.forEach(function (k) {
      var ck = equipCatKey(k, DB.items[k]); if (!ck || !RELIC_CAT_ITEMS[ck] || RELIC_CAT_ITEMS[ck].indexOf(k) >= 0) return;
      RELIC_CAT_ITEMS[ck].push(k); RELIC_ITEM_CAT[k] = ck;
    });
  } catch (e) {}
  
  var addDrops = function () {
    if (typeof MOB_DROPS === 'undefined' || !W.__afkMapBoss) return false;
    LIST.forEach(function (row) {
      var b = boss(row[0]); if (!b) return; var key = 'relic_boss_' + row[0], l = MOB_DROPS[b.n] = MOB_DROPS[b.n] || [];
      if (!l.some(function (x) { return x[0] === key; })) l.push([key, RATE]);
    });
    Object.keys(MOBN).forEach(function (key) { var l = MOBN[key] && (MOB_DROPS[MOBN[key]] = MOB_DROPS[MOBN[key]] || []); if (l && !l.some(function (x) { return x[0] === key; })) l.push([key, RATE]); });
    return true;
  };
  addDrops(); W.addEventListener('load', function () { addDrops(); setTimeout(addDrops, 0); });   

  
  var fxLines = function (key, row, s) {
    var l = []; if (might(row, s)) l.push((FILL[key] ? '\u907a\u7269\u4e4b\u5a01' : '\u738b\u8005\u4e4b\u5a01') + '\uff1a\u9020\u6210\u7684\u50b7\u5bb3 +' + might(row, s) + '%');
    row.slice(4).forEach(function (e) { if (e[0] === 'res' || e[0] === 'res4') return; l.push(TXT[e[0]](val(e[1], s))); });
    return l.concat(varLines(row, s));
  };
  var tipHtml = function (d) {
    var key = d.bossRelicKey, row = BY[key], s = Math.max(0, Math.min(4, N(d.bossRelic)));
    var head = '\u3010\u907a\u7269\u3011' + row[3] + ' \u3014' + tag(key) + STAGE_N[s] + '\u3015' + fxText(row, s) + '\u3002', raw = String(d.d || ''), tail = raw.indexOf(head) === 0 ? raw.slice(head.length).trim() : '';
    var h = '<span class="text-slate-300">' + esc(row[3]) + '</span><br><span class="text-amber-300 font-bold">' + (FILL[key] ? '\u907a\u7269\u7279\u6548' : '\u738b\u8005\u907a\u7269\u7279\u6548') + '\u30fb' + STAGE_N[s] + '</span><br>'
      + fxLines(key, row, s).map(function (x) { return '<span class="text-amber-200">\u30fb' + esc(x) + '</span>'; }).join('<br>');
    if (s < 4) h += '<br><span class="text-slate-400" style="font-size:11px">\u4e0b\u4e00\u968e\uff08' + STAGE_N[s + 1] + '\uff09\uff1a' + esc(fxLines(key, row, s + 1).join('\uff1b')) + '</span>';
    if (tail) h += '<br><span class="text-slate-400">' + esc(tail) + '</span>';
    return h;
  };
  
  var plainRelicTip = function (r) {
    var body = r.slice(4), tail = '', m = body.match(/(\s*\u3014[^\u3015]*\u3015)+\s*$/); if (m) { tail = m[0].trim(); body = body.slice(0, m.index); }
    var cut = body.indexOf('\u3002'); if (cut < 0 || cut > 80) return r;
    var lore = body.slice(0, cut + 1).trim(), fx = body.slice(cut + 1).trim().replace(/\u3002$/, '');
    if (!fx) return r;
    var parts = []; var depth = 0, cur = '';
    for (var i = 0; i < fx.length; i++) { var c = fx[i]; if (c === '\uff08') depth++; else if (c === '\uff09') depth = Math.max(0, depth - 1); if ((c === '\uff1b' || c === '\uff0f' && fx[i - 1] === ' ') && !depth) { if (cur.trim()) parts.push(cur.trim().replace(/\s*\/$/, '')); cur = ''; continue; } cur += c; }
    if (cur.trim()) parts.push(cur.trim().replace(/^\/\s*/, ''));
    parts = parts.map(function (x) { return x.replace(/^\/\s*/, '').replace(/\s*\/$/, ''); }).filter(Boolean);
    return '<span class="text-slate-300">' + esc(lore) + '</span><br>' + parts.map(function (x) { return '<span class="text-amber-200">\u30fb' + esc(x) + '</span>'; }).join('<br>') + (tail ? '<br><span class="text-slate-400">' + esc(tail) + '</span>' : '');
  };
  var hookTip = function () {
    var o = W.tooltipItemDescription; if (typeof o !== 'function' || o.__afkBR) return;
    var f = function (d, id) {
      try { if (d && d.bossRelicKey && BY[d.bossRelicKey] && !(d.relicBase && d.relicBase !== d.bossRelicKey)) return tipHtml(d); } catch (e) {}
      var r = o.apply(this, arguments);
      
      try {
        if (d && d.bossRelicKey && BY[d.bossRelicKey] && d.relicBase && d.relicBase !== d.bossRelicKey) {
          if (typeof r === 'string' && r.indexOf('\u3010\u907a\u7269\u3011') === 0 && r.indexOf('<') < 0) r = plainRelicTip(r);
          var dk = d.bossRelicKey;
          r += '<br><span class="text-amber-300 font-bold">\u8a5e\u7db4\u7279\u6548\u30fb' + esc(BY[dk][2]) + '</span><br>' + fxLines(dk, BY[dk], 0).map(function (x) { return '<span class="text-amber-200">\u30fb' + esc(x) + '</span>'; }).join('<br>');
          return r;
        }
      } catch (e) {}
      try { if (d && d.relic && typeof r === 'string' && r.indexOf('\u3010\u907a\u7269\u3011') === 0 && r.indexOf('<') < 0) r = plainRelicTip(r); } catch (e) {}
      
      try {
        var NM = W.__afkNemesis, hb = d && d.relicBase && DB.items[d.relicBase];
        if (NM && d && d.nemesisSword && hb && !hb.nemesisSword && typeof r === 'string') {
          var ns = tier(N(d.relicPlus), d.relicAsc != null ? N(d.relicAsc) : null);
          r += '<br><span class="text-amber-300 font-bold">\u8a5e\u7db4\u7279\u6548\u30fb' + esc((DB.items[NM.KEY] || {}).n || '\u6d85\u9ed8\u897f\u65af\u7684\u7b26\u77f3\u528d') + '\uff08' + STAGE_N[ns] + '\uff09</span><br><span class="text-amber-200">' + esc(NM.fxText(ns)) + '</span>';
        }
      } catch (e) {}
      return r;
    };
    f.__afkBR = true; W.tooltipItemDescription = f; try { (0, eval)('tooltipItemDescription = window.tooltipItemDescription'); } catch (e) {}
  };
  hookTip(); W.addEventListener('load', hookTip);

  
  var hookTier = function () {
    var o = W.__afkRelicTier; if (typeof o !== 'function' || o.__afkBossRelic) return false;
    var f = function (d, b, n, asc) {
      var r = o.apply(this, arguments);
      try {
        if (d && b && b.bossRelicKey && BY[b.bossRelicKey]) {
          var s = tier(n, asc), row = BY[b.bossRelicKey];
          d.bossRelicKey = b.bossRelicKey; d.bossRelic = s;
          row.slice(4).forEach(function (e) {
            if (e[0] === 'res') d[e[1].k] = N(d[e[1].k]) - e[1].n + Math.round(val(e[1], s).n);
            if (e[0] === 'res4') ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { d[k] = N(d[k]) - e[1].n + Math.round(val(e[1], s).n); });
          });
          d.d = '\u3010\u907a\u7269\u3011' + row[3] + ' \u3014' + tag(b.bossRelicKey) + STAGE_N[s] + '\u3015' + fxText(row, s) + '\u3002';
        } else if (d && d.relicBase && EVO[d.relicBase]) {
          var s2 = tier(n, asc); d.relicEvoKey = d.relicBase; d.relicEvoStage = s2;
          if (s2 > 0) {
            EVO[d.relicBase].fx.forEach(function (e) { if (e[0] !== 'stat') return; var o = val(e[1], s2); if (N(o.n)) (o.k === 'res4' ? ['resFire', 'resWater', 'resWind', 'resEarth'] : [o.k]).forEach(function (k) { d[k] = N(d[k]) + N(o.n); }); });
            d.d = (d.d || '') + '\u3014\u9032\u968e\u7279\u6548\u30fb' + STAGE_N[s2] + '\u3015' + evoText(d.relicBase, s2) + '\u3002';
          }
        }
      } catch (e) {}
      return r;
    };
    f.__afkBossRelic = true; W.__afkRelicTier = f; return true;
  };
  if (!hookTier()) W.addEventListener('load', hookTier);

  
  var on = function () { var p = P(); return !!(p && !p.classicMode); };
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && !a.dead; })); };
  var isPlayer = function (x) { return x && x === P(); };
  var isAlly = function (x) { var p = P(); return !!(x && p && x !== p && (p.allies || []).indexOf(x) >= 0); };
  var hpOf = function (x) { return isPlayer(x) ? N(x.hp) : N(x.curHp); };
  var mhpOf = function (x) { return Math.max(1, N(x.mhp)); };
  var heal = function (x, n) { n = Math.floor(n); if (!(n > 0)) return; if (isPlayer(x)) x.hp = Math.min(x.mhp, N(x.hp) + n); else if (N(x.curHp) > 0) x.curHp = Math.min(mhpOf(x), N(x.curHp) + n); };
  
  var DPS = new WeakMap();
  var dpsAdd = function (x, v) { var t = Math.floor(tk() / 10), o = DPS.get(x); if (!o) { o = { b: [0, 0, 0, 0, 0, 0], t: t }; DPS.set(x, o); } if (t !== o.t) { for (var i = o.t + 1; i <= t && i - o.t <= 6; i++) o.b[i % 6] = 0; o.t = t; } o.b[t % 6] += v; };
  var panel = function (x) { var o = DPS.get(x); if (!o) return 0; var t = Math.floor(tk() / 10); if (t - o.t >= 6) return 0; var sum = 0; for (var i = 1; i <= 5; i++) { if (t - i < o.t - 5 || t - i > o.t) continue; sum += o.b[(t - i + 6) % 6]; } return sum / 5; };
  var alive = function (m) { return m && !m._dead && N(m.curHp) > 0; };
  var mobs = function () { try { return (mapState.mobs || []).filter(alive); } catch (e) { return []; } };
  var target = function () { try { var t = typeof getTarget === 'function' ? getTarget() : null; return alive(t) ? t : mobs()[0] || null; } catch (e) { return null; } };
  var hit = function (m, n) { var x = X(); return x && n > 0 && alive(m) ? x.hitMob(m, n) : 0; };
  
  
  var SUMENT = new WeakMap();
  var sumEnt = function (a, name) { var m = SUMENT.get(a); if (!m) { m = {}; SUMENT.set(a, m); } return m[name] || (m[name] = { skId: 'relic_summon', n: name, form: name, _relicSummon: 1 }); };
  var sumHit = function (a, m, n, name) {
    if (!(n > 0) || !alive(m)) return 0;
    var R = W.AFK_RELIC_RUNTIME, f = fx(a), mult = 1;
    try {
      if (f) { if (f.allyDmg) mult += f.allyDmg.p / 100; if (f.petDmg) mult += f.petDmg.p / 100; if (f.summonDmg) mult += f.summonDmg.p / 100; }
      mult += (Math.min(20, teamSum('teamDmg')) + Math.min(15, petAuraOn() ? teamSum('petAura') : 0)) / 100;
      n = n * mult;
      if (R && typeof R.companionDamage === 'function') n = R.companionDamage(a, sumEnt(a, name), m, n, { source: 'relic-summon' });
    } catch (e) {}
    var r = hit(m, n);
    try { if (R && typeof R.flushCompanionHits === 'function') R.flushCompanionHits(a); } catch (e) {}
    return r;
  };

  
  var CACHE = new WeakMap(), GEN = 0;
  
  var hookGen = function () {
    ['calcStats', 'recomputeStats'].forEach(function (fn) {
      var o = W[fn]; if (typeof o !== 'function' || o.__afkBossRelicGen) return;
      var f = function () { GEN++; return o.apply(this, arguments); }; f.__afkBossRelicGen = true; W[fn] = f;
      try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
    });
  };
  hookGen(); W.addEventListener('load', hookGen);
  
  var merge = function (v, k, o) {
    v.has = true;
    if (LISTK[k]) { (v[k] = v[k] || []).push(o); return; }
    var cur = v[k];
    if (!cur) { v[k] = Object.assign({}, o); return; }
    if (o.p != null) cur.p = r1(N(cur.p) + o.p);
    if (o.c != null) cur.c = Math.min(100, r1(N(cur.c) + o.c));
    if (o.n != null && k === 'mpSteal') cur.n += o.n;
    if (o.k != null) cur.k = Math.max(cur.k, o.k);
    if (o.t != null) cur.t = Math.min(cur.t, o.t);
    if (o.d != null) cur.d = Math.max(cur.d, o.d);
    if (o.cd != null) cur.cd = Math.min(cur.cd, o.cd);
    if (o.th != null) cur.th = Math.max(cur.th, o.th);
  };
  var LISTK = { summon: 1, pulse: 1, weak: 1, weakAura: 1, absorb: 1, starfall: 1 };   
  var EVO = {};
  var evoInto = function (v, key, s) {
    EVO[key].fx.forEach(function (e) {
      var k = e[0]; if (k === 'stat') return; var o = val(e[1], s);
      if (!Object.keys(o).some(function (k2) { return k2 !== 'th' && typeof o[k2] === 'number' && o[k2] > 0; })) return;   
      if (k === 'eleCut' || k === 'eleAbsorb') { var l = v[k] = v[k] || []; l.push(o); v.has = true; return; }
      merge(v, k, o);
    });
  };
  var evoText = function (key, s) {
    return EVO[key].fx.map(function (e) { var o = val(e[1], s); if (!Object.keys(o).some(function (k2) { return k2 !== 'th' && typeof o[k2] === 'number' && o[k2] > 0; })) return ''; return TXT[e[0]] ? TXT[e[0]](o) : ''; }).filter(Boolean).join('\uff1b');
  };
  
  var rebuildEvo = function () {
    var D = W.__afkRelicData; if (!D || !D.parseId || !D.ensure) return;
    Object.getOwnPropertyNames(DB.items).forEach(function (id) { var q = D.parseId(id); if (!q || !EVO[q.base]) return; var d = DB.items[id]; if (d && d.relicEvoKey) return; try { delete DB.items[id]; D.ensure(id); } catch (e) {} });
    GEN++;
  };
  var addEvo = function (map) { Object.keys(map).forEach(function (k) { if (DB.items[k]) EVO[k] = map[k]; }); rebuildEvo(); };
  W.addEventListener('load', function () { setTimeout(rebuildEvo, 0); });
  
  var CAPS = { vsWeak: 80, focus: 10, killRush: 15, revenge: 150, echo: 300, dmgShield: 15, overkill: 100, execute: 50, petOnly: 150, petPanel: 100, petHp: 200, petHeal: 8, petCast: 120, petPoison: 6, summonDmg: 150, healRecv: 100, mpRegen: 15, regen: 10, guard: 30, magicCut: 40, physCut: 40, lowHpCut: 40, double: 60, atk: 80, magicDmg: 80, hunt: 80, ambush: 300, gold: 50 };
  var CCAPS = { phase: 25, execute: 30, chain: 60, mirror: 60 };   
  var paC = { t: -1, v: false };
  var petAuraOn = function () { var t = tk(); if (paC.t === t) return paC.v; paC.t = t; try { paC.v = (typeof petsOutList === 'function' ? petsOutList() : []).some(function (pt) { return pt && !pt._downed && N(pt.hp) > 0; }); } catch (e) { paC.v = false; } return paC.v; };
  
  var hookPet = function () {
    var o1 = W.petArmorDmgReduceMult;
    if (typeof o1 === 'function' && !o1.__afkEvo) { var f1 = function (pt) { var m = o1.apply(this, arguments); try { if (on()) { var f = fx(P()); if (f && f.petTaken) m *= 1 - Math.min(60, f.petTaken.p) / 100; } } catch (e) {} return m; }; f1.__afkEvo = true; W.petArmorDmgReduceMult = f1; try { (0, eval)('petArmorDmgReduceMult = window.petArmorDmgReduceMult'); } catch (e) {} }
    var o2 = W.petMhpEff;
    if (typeof o2 === 'function' && !o2.__afkEvo) { var f2 = function (pt) { var m = o2.apply(this, arguments); try { if (on()) { var f = fx(P()); if (f && f.petHp) m = Math.floor(m * (1 + f.petHp.p / 100)); } } catch (e) {} return m; }; f2.__afkEvo = true; W.petMhpEff = f2; try { (0, eval)('petMhpEff = window.petMhpEff'); } catch (e) {} }
    var o3 = W.foulWaterHealMult;   
    if (typeof o3 === 'function' && !o3.__afkEvo) { var f3 = function (tg) { var m = o3.apply(this, arguments); try { if (on() && tg && (isPlayer(tg) || isAlly(tg))) { var f = fx(tg); if (f && f.healRecv) m *= 1 + f.healRecv.p / 100; } } catch (e) {} return m; }; f3.__afkEvo = true; W.foulWaterHealMult = f3; try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {} }
  };
  hookPet(); W.addEventListener('load', hookPet);
  var fx = function (x) {
    if (!x || !x.eq) return null;
    var t = tk() + ':' + GEN, c = CACHE.get(x); if (c && c.t === t) return c.v;
    var v = { has: false }, save = null;
    Object.keys(x.eq).forEach(function (slot) {
      var it = x.eq[slot], d = it && DB.items[it.id]; if (!d) return;
      if (slot === 'wpn2' || /^rem_|^doll|^mio/.test(slot)) return;
      if (d.relicEvoKey && EVO[d.relicEvoKey] && N(d.relicEvoStage) > 0) { evoInto(v, d.relicEvoKey, N(d.relicEvoStage)); return; }
      if (!d.bossRelicKey || !BY[d.bossRelicKey]) return;
      var s = Math.max(0, Math.min(4, N(d.bossRelic))), row = BY[d.bossRelicKey];
      if (slot === 'wpn' && might(row, s)) { v.has = true; v.might = N(v.might) + might(row, s); }
      var vn = VARN[row[2]]; if (vn) row.slice(4).forEach(function (e) { var f0 = e[0] === 'weakAura' || e[0] === 'vsWeak' ? 'weak' : e[0]; if (VFAM[f0] && vn[f0]) { var kk = 'vr_' + f0 + '_' + vn[f0]; v[kk] = Math.max(N(v[kk]), VSF[s]); v.has = true; } });
      row.slice(4).forEach(function (e) {
        var k = e[0], o = val(e[1], s); v.has = true;
        if (SAVES[k]) { if (!save || s > save.s) save = { k: k, s: s, o: o, key: d.bossRelicKey }; return; }
        if (LISTK[k]) { (v[k] = v[k] || []).push(o); return; }
        var cur = v[k];
        if (!cur) { v[k] = Object.assign({}, o); return; }
        if (o.p != null) cur.p = r1(N(cur.p) + o.p);
        if (o.c != null) cur.c = Math.min(100, r1(N(cur.c) + o.c));
        if (o.n != null && k === 'mpSteal') cur.n += o.n;
        if (o.k != null) cur.k = Math.max(cur.k, o.k);
        if (o.t != null) cur.t = Math.min(cur.t, o.t);
        if (o.d != null) cur.d = Math.max(cur.d, o.d);
      });
    });
    
    if (x === P()) { try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (!pt || !pt.eq) return; Object.keys(pt.eq).forEach(function (k) { var e = pt.eq[k], d = e && DB.items[e.id]; if (d && d.relicEvoKey && EVO[d.relicEvoKey] && N(d.relicEvoStage) > 0) evoInto(v, d.relicEvoKey, N(d.relicEvoStage)); }); }); } catch (e) {} }
    if (save) v.save = save;
    Object.keys(CAPS).forEach(function (k) { if (v[k] && v[k].p > CAPS[k]) v[k].p = CAPS[k]; if (v[k] && k === 'double' && v[k].c > CAPS[k]) v[k].c = CAPS[k]; });
    Object.keys(CCAPS).forEach(function (k) { if (v[k] && v[k].c > CCAPS[k]) v[k].c = CCAPS[k]; });
    CACHE.set(x, { t: t, v: v.has ? v : null }); return v.has ? v : null;
  };
  
  var ST = new WeakMap();
  var st = function (x) { var s = ST.get(x); if (!s) { s = { icd: {}, stealthAt: -1e9, iaiAt: -1e9, saveCd: -1e9, invUntil: 0, lsUntil: 0, blockReady: false, shieldAt: -1e9, regenAt: 0, sumAt: 0, pulseAt: {} }; ST.set(x, s); } return s; };
  var proc = function (x, key, c) { var s = st(x), t = tk(); if ((s.icd[key] || -1e9) > t - 5) return false; if (Math.random() * 100 >= c) return false; s.icd[key] = t; return true; };
  
  var MK_ = new WeakMap();
  var mk = function (m) { var o = MK_.get(m); if (!o) { o = { dots: [] }; MK_.set(m, o); } return o; };
  var marked = function (m) { var o = MK_.get(m), t = tk(); return !!(o && ((o.ent || 0) > t || (o.curse || 0) > t || o.dots.some(function (d) { return d.until > t; }))); };
  var note = function (key, h) { try { var x = X(); if (x) x.note('br_' + key, h); } catch (e) {} };
  var popFx = function (key, txt) { try { var x = X(); if (x) x.pop('br_' + key, '', txt, '#fcd34d'); } catch (e) {} };

  
  var TS = { t: -1, g: -1, v: {} };
  var teamSum = function (k) { var t = tk(); if (TS.t !== t || TS.g !== GEN) { TS.t = t; TS.g = GEN; TS.v = {}; } var c = TS.v[k]; if (c !== undefined) return c; var n = 0; party().forEach(function (a) { var f = fx(a); if (f && f[k]) n += N(f[k].p); }); TS.v[k] = n; return n; };

  var TV = { t: -1, g: -1, v: {} };
  var teamVar = function (k) { var t = tk(); if (TV.t !== t || TV.g !== GEN) { TV.t = t; TV.g = GEN; TV.v = {}; } if (TV.v[k] !== undefined) return TV.v[k]; var n = 0; party().forEach(function (a) { var f = fx(a); if (f && f[k]) n = Math.max(n, N(f[k])); }); TV.v[k] = n; return n; };
  
  var RAPI = function () { var R = W.AFK_RELIC_RUNTIME; return R && R.api; };
  var ELES = ['fire', 'water', 'wind', 'earth'];
  var setWeak = function (m, e, p) { try { var a = RAPI(); if (a && a.status && alive(m)) a.status(m, (e === 'rand' ? ELES[Math.floor(Math.random() * 4)] : e) + 'Vulnerability', 5, p / 100); } catch (e2) {} };
  var hasWeak = function (m) { try { var a = RAPI(); return !!(a && a.hasStatus && m && ELES.some(function (e) { return a.hasStatus(m, e + 'Vulnerability'); })); } catch (e) { return false; } };
  var others = function (m, n) { var l = mobs().filter(function (x) { return x !== m; }); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = l[i]; l[i] = l[j]; l[j] = q; } return l.slice(0, n); };

  
  var dealt = function (actor, tgt, v, opt) {
    if (!on() || !(v > 0) || !tgt || !actor || typeof actor !== 'object') return v;
    var p = P(), kind = opt && opt.kind, main = kind === 'melee' || kind === 'ranged' || kind === 'magic', t = tk();
    var src = null; try { src = typeof _combatSrc !== 'undefined' ? _combatSrc : null; } catch (e) {}
    var comp = src === 'pet' || src === 'summon';   
    var mine = !comp && (isPlayer(actor) || isAlly(actor));
    if (mine) dpsAdd(actor, v);
    var pf = fx(p), mult = 1, om0 = MK_.get(tgt);
    if (om0 && (om0.curse || 0) > t) { mult += Math.min(60, N(om0.curseP)) / 100; var dpf = teamVar('vr_curse_deep'); if (dpf && om0.curseAt) mult += Math.min(25, Math.floor((t - om0.curseAt) / 30) * 5) * dpf / 100; }   
    var fcf = teamVar('vr_weak_focus'); if (fcf && hasWeak(tgt)) mult += 0.03 * fcf;   
    var aura = Math.min(15, petAuraOn() ? teamSum('petAura') : 0), team = Math.min(20, teamSum('teamDmg'));
    if (!mine) {   
      if (pf) {
        if (pf.allyDmg) mult += pf.allyDmg.p / 100; if (pf.petDmg) mult += pf.petDmg.p / 100;
        if (src === 'pet' && pf.petOnly) mult += pf.petOnly.p / 100;
        if (src === 'summon' && pf.summonDmg) mult += pf.summonDmg.p / 100;
      }
      mult += (team + aura) / 100;
      v = v * mult;
      if (src === 'pet' && pf) {
        if (pf.petPanel) { var dd = p.d || {}; v += Math.max(N(dd.meleeDmg), N(dd.rangedDmg), N(dd.magicDmg)) * pf.petPanel.p / 100; }
        var o3 = mk(tgt);
        if (pf.petBreak && proc(p, 'pbk', pf.petBreak.c)) { o3.curse = t + 80; o3.curseP = Math.max(N(o3.curseP), pf.petBreak.p); }
        if (pf.petPoison && proc(p, 'ppo', pf.petPoison.c)) {   
          var pl = o3.dots.filter(function (d) { return d.k === 'ppo' && d.until > t; });
          if (pl.length < 3) o3.dots.push({ src: p, k: 'ppo', until: t + 80, per: panel(p) * pf.petPoison.p / 100 }); else { pl.sort(function (a, b) { return a.until - b.until; }); pl[0].until = t + 80; pl[0].per = panel(p) * pf.petPoison.p / 100; }
        }
      }
      return v;
    }
    mult += aura / 100;
    if (isAlly(actor) && pf && pf.allyDmg) mult += pf.allyDmg.p / 100;
    if (team) mult += team / 100;
    var f = fx(actor);
    if (!f) return mult !== 1 ? v * mult : v;
    var s = st(actor), add = N(f.might);
    if (f.ranged && kind === 'ranged') add += f.ranged.p;
    if (f.melee && kind === 'melee') add += f.melee.p;
    if (f.atk && (kind === 'melee' || kind === 'ranged')) add += f.atk.p;
    if (f.magicDmg && kind === 'magic') add += f.magicDmg.p;
    if (f.berserk && hpOf(actor) < mhpOf(actor) * 0.5) add += f.berserk.p;
    if (f.hunt && N(tgt.curHp) < N(tgt.hp) * 0.5) add += f.hunt.p;
    if (f.vsMarked && marked(tgt)) add += f.vsMarked.p;
    if (f.perAlly && p) add += f.perAlly.p * Math.min(15, GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; }).length);
    if (s.lsUntil > t && s.lsP) add += s.lsP;
    if (f.vsWeak && hasWeak(tgt)) add += f.vsWeak.p;
    if (f.killRush && s.krUntil > t) add += f.killRush.p * N(s.krN);
    if (f.focus && main) { if (s.fT === tgt) s.fN = Math.min(f.focus.k, N(s.fN) + 1); else { s.fT = tgt; s.fN = 0; } add += f.focus.p * N(s.fN); }
    if (main) {
      if (f.stealth && t - s.stealthAt >= f.stealth.t * 10) { add += f.stealth.p; s.stealthAt = t; popFx('st', '\u96b1\u8eab'); }
      if (f.iai && kind === 'melee' && t - s.iaiAt >= f.iai.t * 10) { add += f.iai.p; s.iaiAt = t; popFx('iai', '\u5c45\u5408'); }
      if (f.blockNext && s.blockReady) { add += f.blockNext.p; s.blockReady = false; }
      if (f.ambush) { var o = mk(tgt); o.amb = o.amb || []; if (o.amb.indexOf(actor) < 0) { o.amb.push(actor); add += f.ambush.p; } }
      if (f.forkRush) { var ofr = mk(tgt); ofr.fr = ofr.fr || new Map(); var nfr = ofr.fr.get(actor) || 0; if (nfr < 3) { ofr.fr.set(actor, nfr + 1); add += f.forkRush.p; } }
      if (f.vr_block_charge && N(s.bc) >= 5) { s.bc = 0; add += 50 * f.vr_block_charge; popFx('bc', '\u84c4\u529b\u4e00\u64ca'); }
      if (f.thirst && hpOf(actor) < mhpOf(actor) * 0.3) s.thirstOn = true; else s.thirstOn = false;
    }
    mult += add / 100; v = v * mult;
    if (!main) return v;
    
    var o2 = mk(tgt);
    if (f.entangle && proc(actor, 'ent', f.entangle.c)) { o2.ent = t + 50; o2.entP = Math.max(o2.ent > t ? N(o2.entP) : 0, f.entangle.p); }
    if (f.curse && proc(actor, 'cur', f.curse.c)) { if (!((o2.curse || 0) > t)) o2.curseAt = t; o2.curse = t + 80; o2.curseP = Math.max(N(o2.curseP), f.curse.p); }
    if (f.vr_curse_drain && (o2.curse || 0) > t) heal(actor, v * 0.01 * f.vr_curse_drain);
    if (f.blind && proc(actor, 'bli', f.blind.c)) { o2.blind = t + 50; o2.blindP = Math.max(N(o2.blindP), f.blind.p); }
    if (f.control && !tgt.boss && proc(actor, 'ctl', f.control.c)) { o2.ctl = t + Math.round(f.control.d * 10); }
    if (f.poison && proc(actor, 'poi', f.poison.c)) {
      var mine2 = o2.dots.filter(function (d) { return d.src === actor && d.k === 'poi' && d.until > t; });
      if (mine2.length < f.poison.k) o2.dots.push({ src: actor, k: 'poi', until: t + 80, per: panel(actor) * f.poison.p / 100 });
      else { mine2.sort(function (a, b) { return a.until - b.until; }); mine2[0].until = t + 80; }
    }
    if (f.mpSteal && isPlayer(actor) && proc(actor, 'mps', f.mpSteal.c)) actor.mp = Math.min(N(actor.mmp), N(actor.mp) + Math.round(f.mpSteal.n));
    if (f.lifesteal) heal(actor, v * f.lifesteal.p / 100 * (s.thirstOn ? 1 + f.thirst.p / 100 : 1));
    if (f.acid) { o2.acid = N(o2.acid); if (o2.acid < f.acid.k) { o2.acid++; tgt.ac = N(tgt.ac) + f.acid.p; } }
    if (f.windBlade && proc(actor, 'wbl', f.windBlade.c)) { var wbv = v * f.windBlade.p / 100; setTimeout(function () { hit(tgt, wbv); }, 0); }
    if (f.burnHit && proc(actor, 'brn', f.burnHit.c)) o2.dots.push({ src: actor, k: 'brn', until: t + 50, per: panel(actor) * f.burnHit.p / 100 });
    if (f.vr_weak_drain && hasWeak(tgt) && isPlayer(actor) && t - N(s.wdAt) >= 10) { s.wdAt = t; actor.mp = Math.min(N(actor.mmp), N(actor.mp) + Math.floor(N(actor.mmp) * 0.003 * f.vr_weak_drain)); }
    if (f.double && (kind === 'melee' || kind === 'ranged') && proc(actor, 'dbl', f.double.c)) { var dv = Math.floor(v); setTimeout(function () { hit(tgt, dv); }, 0); }
    if (f.splash && kind === 'magic' && proc(actor, 'spl', f.splash.c)) { var sv = v * f.splash.p / 100; setTimeout(function () { mobs().forEach(function (m) { if (m !== tgt) hit(m, sv); }); }, 0); }
    
    if (f.revenge && s.rev > 0) { v += s.rev * f.revenge.p / 100; s.rev = 0; popFx('rev', '\u5fa9\u4ec7'); }
    if (f.weak) f.weak.forEach(function (o) { if (proc(actor, 'wk' + o.e, o.c)) { setWeak(tgt, o.e, o.p);
      if (f.vr_weak_boom) { o2.wkN = N(o2.wkN) + 1; if (o2.wkN >= 5) { o2.wkN = 0; var bv = panel(actor) * f.vr_weak_boom; setTimeout(function () { hit(tgt, bv); }, 0); popFx('wkb', '\u5f31\u9ede\u5f15\u7206'); } }
      if (f.vr_weak_brk) { var cap = Math.round(10 * f.vr_weak_brk), cur = N(o2.wkAc); if (cur < cap) { var addAc = Math.min(cap - cur, Math.round(2 * f.vr_weak_brk)); o2.wkAc = cur + addAc; tgt.ac = N(tgt.ac) + addAc; } } } });
    if (f.execute && !tgt.boss && N(tgt.curHp) - v <= N(tgt.hp) * f.execute.p / 100 && N(tgt.curHp) > v && proc(actor, 'exe', f.execute.c)) { v = N(tgt.curHp); popFx('exe', '\u65ac\u9996'); }
    var bl = o2.bomb; if (bl) for (var bi = 0; bi < bl.length; bi++) if (bl[bi].src === actor) bl[bi].acc += v;
    if (f.bomb && proc(actor, 'bmb', f.bomb.c) && !(bl && bl.some(function (b) { return b.src === actor; }))) { (o2.bomb = o2.bomb || []).push({ src: actor, until: t + 50, acc: 0, p: f.bomb.p, name: f.bomb.name }); BOMB_MOBS.add(tgt); }
    if (f.chain && proc(actor, 'chn', f.chain.c)) { var cv = v * f.chain.p / 100; setTimeout(function () { others(tgt, 2).forEach(function (m) { hit(m, cv); }); }, 0); }
    if (f.echo) { s.echoN = N(s.echoN) + 1; if (s.echoN >= 5) { s.echoN = 0; var ev = v * f.echo.p / 100; setTimeout(function () { hit(tgt, ev); }, 0); } }
    if (f.dmgShield && isPlayer(actor)) { try { X().shield.add(v * f.dmgShield.p / 100, Math.floor(mhpOf(actor) * 0.1)); } catch (e) {} }
    if (f.overkill && v > N(tgt.curHp)) { var ov = (v - N(tgt.curHp)) * f.overkill.p / 100; setTimeout(function () { var nx = others(tgt, 1)[0]; if (nx) hit(nx, ov); }, 0); }
    return v;
  };

  
  var taken = function (ent, dmg, mob, kind) {
    if (!on() || !(dmg > 0) || !ent) return dmg;
    if (!isPlayer(ent) && !isAlly(ent)) return dmg;
    var t = tk(), s = st(ent), p = P();
    if (s.invUntil > t) return 0;
    var raw = dmg;
    if (mob) {
      var o = MK_.get(mob);
      if (o) {
        if ((o.ctl || 0) > t) return 0;
        if ((o.blind || 0) > t && Math.random() * 100 < o.blindP) return 0;
        if ((o.ink || 0) > t && Math.random() * 100 < o.inkP) return 0;
        if ((o.ent || 0) > t) dmg *= 1 - Math.min(60, N(o.entP)) / 100;
        if ((o.web || 0) > t) dmg *= 1 - Math.min(60, N(o.webP)) / 100;
      }
    }
    var pf = fx(p);
    if (isAlly(ent) && pf) {
      if (pf.vr_block_guard && kind === 'phys' && Math.random() * 100 < 5 * pf.vr_block_guard) { popFx('bgd', '\u8b77\u885b\u683c\u64cb'); return 0; }
      if (pf.vow && hpOf(ent) < mhpOf(ent) * 0.3 && t - N(st(p).vowAt) >= pf.vow.cd * 10) { st(p).vowAt = t; p.hp = Math.max(1, N(p.hp) - dmg); popFx('vow', '\u9ed1\u9a0e\u58eb\u4e4b\u8a93'); return 0; }
    }
    if (mob) { var omc = MK_.get(mob), cbf = teamVar('vr_curse_back'); if (cbf && omc && (omc.curse || 0) > t && Math.random() * 100 < 5 * cbf) { var cbv = dmg; setTimeout(function () { hit(mob, cbv); }, 0); popFx('cbk', '\u8a5b\u5492\u53cd\u566c'); return 0; } }
    
    if (pf && pf.lowHpTeam) { var steps = Math.min(3, Math.floor((1 - hpOf(p) / mhpOf(p)) * 4 + 1e-9)); if (steps > 0) dmg *= 1 - pf.lowHpTeam.p * steps / 100; }
    var f = fx(ent);
    if (!f) return dmg;
    if (f.phase && proc(ent, 'pha', f.phase.c)) { popFx('pha', '\u76f8\u4f4d'); return 0; }
    if (f.block && kind === 'phys' && proc(ent, 'blk', f.block.c)) {
      s.blockReady = true; popFx('blk', '\u683c\u64cb');
      if (f.vr_block_thorn && mob && alive(mob)) { var btv = panel(ent) * 0.6 * f.vr_block_thorn; setTimeout(function () { hit(mob, btv); }, 0); }
      if (f.vr_block_charge) s.bc = Math.min(5, N(s.bc) + 1);
      if (f.vr_block_heal) heal(ent, mhpOf(ent) * 0.005 * f.vr_block_heal);
      return 0;
    }
    var cut = 0;
    if (f.share) cut += f.share.p;
    if (f.guard) cut += f.guard.p;
    if (f.physCut && kind === 'phys') cut += f.physCut.p;
    if (f.magicCut && kind === 'magic') cut += f.magicCut.p;
    if (f.bossCut && mob && mob.boss) cut += f.bossCut.p;
    var me = mob && (mob.ele || mob.e);
    if (f.eleCut && me) f.eleCut.forEach(function (o) { if (o.e === me || o.e === 'all') cut += o.p; });
    if (f.lowHpCut && hpOf(ent) < mhpOf(ent) * f.lowHpCut.th / 100) cut += f.lowHpCut.p;
    if (cut) dmg *= 1 - Math.min(50, cut) / 100;
    if (f.bigHitCut && dmg > mhpOf(ent) * f.bigHitCut.th / 100) dmg *= 1 - Math.min(60, f.bigHitCut.p) / 100;
    if (f.eleAbsorb && me) f.eleAbsorb.forEach(function (o) { if ((o.e === me || o.e === 'all') && proc(ent, 'eab' + o.e, o.c)) { var hv = dmg * o.p / 100; setTimeout(function () { heal(ent, hv); }, 0); } });
    if (f.absorb) { var ae = kind === 'magic' ? (W.__afkTakenEle && W.__afkTakenEle !== 'none' ? W.__afkTakenEle : me) : me; if (ae) f.absorb.forEach(function (o) { if (o.e === ae) { var av = dmg * o.p / 100; setTimeout(function () { heal(ent, av); }, 0);
      if (f.vr_absorb_shield && isPlayer(ent)) { try { X().shield.add(av * 0.3 * f.vr_absorb_shield, Math.floor(mhpOf(ent) * 0.2)); } catch (e) {} }
      if (f.vr_absorb_mp && isPlayer(ent)) ent.mp = Math.min(N(ent.mmp), N(ent.mp) + Math.floor(av * 0.2 * f.vr_absorb_mp));
      if (f.vr_absorb_charge) { s.absAcc = N(s.absAcc) + av * f.vr_absorb_charge; if (s.absAcc >= mhpOf(ent) * 0.3) { var aav = s.absAcc; s.absAcc = 0; setTimeout(function () { mobs().forEach(function (m) { hit(m, aav); }); }, 0); popFx('abc', '\u5143\u7d20\u7206\u767c'); } }
      if (f.vr_absorb_share) { var lw = party().filter(function (x) { return x !== ent; }).sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; if (lw) { var shv = av * 0.5 * f.vr_absorb_share; setTimeout(function () { heal(lw, shv); }, 0); } } } }); }
    if (f.revenge) s.rev = Math.min(mhpOf(ent) * 0.5, N(s.rev) + dmg);
    if (mob && alive(mob)) {
      var om = mk(mob);
      if (f.mirror && kind === 'magic' && proc(ent, 'mir', f.mirror.c)) { var mv = raw * f.mirror.p / 100; setTimeout(function () { hit(mob, mv); }, 0); popFx('mir', '\u9b54\u93e1'); }
      if (f.thorn && kind === 'phys' && proc(ent, 'thn', f.thorn.c)) om.dots.push({ src: ent, k: 'thn', until: t + 50, per: panel(ent) * f.thorn.p / 100 });
      if (f.reflect && proc(ent, 'ref', f.reflect.c)) { var rv = raw * f.reflect.p / 100; setTimeout(function () { hit(mob, rv); }, 0); }
      if (f.ink && proc(ent, 'ink', f.ink.c)) { om.ink = t + 50; om.inkP = Math.max(N(om.inkP), f.ink.p); }
      if (f.web && proc(ent, 'web', f.web.c)) { om.web = t + 50; om.webP = Math.max(N(om.webP), f.web.p); }
    }
    return dmg;
  };

  
  var DOT_MOBS = new Set(), BOMB_MOBS = new Set();
  var tick = function () {
    if (!on()) return;
    var t = tk(), fight = false; try { fight = X().inCombat(); } catch (e) {}
    party().forEach(function (a) {
      var f = fx(a); if (!f) return; var s = st(a);
      if ((f.regen || f.mpRegen) && t - s.regenAt >= 100) {
        s.regenAt = t;
        if (f.regen && hpOf(a) > 0) {
          var amt = mhpOf(a) * f.regen.p / 100 * (f.regenLow && hpOf(a) < mhpOf(a) * 0.5 ? 2 : 1), over = hpOf(a) + amt - mhpOf(a);
          heal(a, amt);
          if (f.overShield && isPlayer(a) && over > 0) { try { var cap0 = Math.floor(mhpOf(a) * f.overShield.p / 100); X().shield.add(over, cap0); } catch (e) {} }
        }
        if (f.mpRegen && isPlayer(a) && N(a.mmp) > 0) a.mp = Math.min(N(a.mmp), N(a.mp) + Math.floor(N(a.mmp) * f.mpRegen.p / 100));
      }
      if (f.mpRescue && isPlayer(a) && N(a.mmp) > 0 && N(a.mp) < N(a.mmp) * f.mpRescue.th / 100 && t - (s.mpResAt || -1e9) >= f.mpRescue.cd * 10) { s.mpResAt = t; a.mp = Math.min(N(a.mmp), N(a.mp) + Math.floor(N(a.mmp) * f.mpRescue.p / 100)); popFx('mpr', '\u9b54\u529b\u6e67\u6cc9'); }
      if (f.save && f.save.k === 'invuln' && hpOf(a) > 0 && hpOf(a) < mhpOf(a) * f.save.o.th / 100 && t - s.saveCd >= f.save.o.cd * 10) {
        s.saveCd = t; s.invUntil = t + Math.round(f.save.o.d * 10); popFx('inv' + (isPlayer(a) ? 'p' : 'a'), '\u7121\u6575');
        note('inv', '<span class="text-amber-300 font-bold">\u3010\u738b\u8005\u907a\u7269\u3011' + esc(isPlayer(a) ? '\u4f60' : (a._allyName || '\u968a\u53cb')) + '\u77ed\u66ab\u7121\u6575 ' + f.save.o.d + ' \u79d2\u3002</span>');
      }
      if (!fight) return;
      if (f.summon && t - s.sumAt >= 30) {
        s.sumAt = t; var tg = target(), pv = panel(a);
        if (tg && pv > 0) f.summon.forEach(function (o) { sumHit(a, tg, pv * o.p / 100, o.name); });
      }
      if (f.pulse) f.pulse.forEach(function (o, i) {
        var at = s.pulseAt[i] || 0; if (t - at < o.t * 10) return; s.pulseAt[i] = t;
        var pv = panel(a); if (pv > 0) { mobs().forEach(function (m) { hit(m, pv * o.p / 100); }); popFx('pl' + i, o.name); }
      });
      if (f.weakAura) f.weakAura.forEach(function (o, i) {
        s.waAt = s.waAt || {}; if (t - (s.waAt[i] || 0) < o.t * 10) return; s.waAt[i] = t;
        mobs().forEach(function (m) { setWeak(m, o.e, o.p); }); popFx('wa' + i, '\u5f31\u9ede\u9818\u57df');
      });
      if (f.starfall) f.starfall.forEach(function (o, i) {
        s.sfAt = s.sfAt || {}; if (t - (s.sfAt[i] || 0) < o.t * 10) return; s.sfAt[i] = t;
        var pv = panel(a); if (pv > 0) { var l = mobs(); for (var j = l.length - 1; j > 0; j--) { var q = Math.floor(Math.random() * (j + 1)), w = l[j]; l[j] = l[q]; l[q] = w; } l.slice(0, 3).forEach(function (m) { hit(m, pv * o.p / 100); }); popFx('sf' + i, o.name); }
      });
      if (f.shadow && t - N(s.shdAt) >= f.shadow.t * 10) { s.shdAt = t; var tgS = target(), pvS = panel(a); if (tgS && pvS > 0) { hit(tgS, pvS * f.shadow.p / 100); popFx('shd', '\u5f71\u5206\u8eab\u65ac'); } }
      if (f.scarab && t - N(s.scrAt) >= f.scarab.t * 10) { s.scrAt = t; var pvC = panel(a); if (pvC > 0) { mobs().forEach(function (m) { hit(m, pvC * f.scarab.p / 100); setWeak(m, 'rand', 10); }); popFx('scr', '\u8056\u7532\u87f2\u7fa4'); } }
      if (f.shield && isPlayer(a) && t - s.shieldAt >= f.shield.t * 10) {
        s.shieldAt = t; try { var cap = Math.floor(mhpOf(a) * f.shield.p / 100); X().shield.add(cap, cap); } catch (e) {}
      }
    });
    party().forEach(function (a) { var f = fx(a); if (!f || !f.teamRegen) return; var s = st(a); if (t - N(s.trAt) < f.teamRegen.t * 10) return; s.trAt = t; party().forEach(function (b) { heal(b, mhpOf(b) * f.teamRegen.p / 100); }); });
    
    var pf2 = fx(P());
    if (pf2 && (pf2.petHeal || pf2.petCast || pf2.petRevive)) {
      var pets = []; try { pets = typeof petsOutList === 'function' ? petsOutList() : []; } catch (e) {}
      var up = pets.filter(function (pt) { return pt && !pt._downed && N(pt.hp) > 0; }), sP = st(P());
      if (pf2.petHeal && up.length && t - (sP.petHealAt || 0) >= pf2.petHeal.t * 10) { sP.petHealAt = t; party().forEach(function (a) { heal(a, mhpOf(a) * pf2.petHeal.p / 100); }); }
      if (pf2.petCast && up.length && fight && t - (sP.petCastAt || 0) >= pf2.petCast.t * 10) { sP.petCastAt = t; var tg2 = target(), pv2 = panel(P()); if (tg2 && pv2 > 0) { hit(tg2, pv2 * pf2.petCast.p / 100); popFx('pcast', '\u5bf5\u7269\u65bd\u6cd5'); } }
      if (pf2.petRevive) pets.forEach(function (pt) {
        if (!pt || !pt._downed) return; var ps = st(pt);
        if (!ps.downAt) ps.downAt = t;
        if (t - ps.downAt >= pf2.petRevive.t * 10 && t - (ps.revAt || -1e9) >= pf2.petRevive.cd * 10) { ps.revAt = t; ps.downAt = 0; try { _petReviveDone(pt, '\u907a\u7269\u7684\u529b\u91cf'); } catch (e) {} }
      });
      pets.forEach(function (pt) { if (pt && !pt._downed) { var ps2 = ST.get(pt); if (ps2) ps2.downAt = 0; } });
    }
    
    if (BOMB_MOBS.size && t % 2 === 0) BOMB_MOBS.forEach(function (m) {
      var o = MK_.get(m); if (!o || !o.bomb || !o.bomb.length || !alive(m)) { BOMB_MOBS.delete(m); return; }
      o.bomb = o.bomb.filter(function (b) { if (b.until > t) return true; if (b.acc > 0) { hit(m, b.acc * b.p / 100); popFx('bomb', (b.name || '\u5370\u8a18') + '\u5f15\u7206'); } return false; });
      if (!o.bomb.length) BOMB_MOBS.delete(m);
    });
    
    if (t % 10 === 0) mobs().forEach(function (m) {
      var o = MK_.get(m); if (!o || !o.dots.length) return;
      o.dots = o.dots.filter(function (d) { return d.until > t; });
      var sum = 0; o.dots.forEach(function (d) { sum += d.per; });
      if (sum > 0) hit(m, sum);
    });
  };

  
  var kill = function (m0) {
    if (!on()) return; var p = P();
    try { if (m0) { var sp = teamVar('vr_weak_spread'); if (sp && hasWeak(m0)) { var nx = others(m0, 1)[0]; if (nx) setWeak(nx, 'rand', 20 * sp); } var csp = teamVar('vr_curse_spread'), oc = MK_.get(m0), t0 = tk(); if (csp && oc && (oc.curse || 0) > t0) { var nc = others(m0, 1)[0]; if (nc) { var ocn = mk(nc); ocn.curse = t0 + 80; ocn.curseP = Math.max(N(ocn.curseP), N(oc.curseP)); ocn.curseAt = t0; } } } } catch (e) {}
    var f = fx(p); if (!f) return;
    if (f.killHp) heal(p, mhpOf(p) * f.killHp.p / 100);
    if (f.killRush) { var s = st(p), t = tk(); s.krN = s.krUntil > t ? Math.min(f.killRush.k, N(s.krN) + 1) : 1; s.krUntil = t + 80; }
    if (f.killMp && N(p.mmp) > 0) p.mp = Math.min(N(p.mmp), N(p.mp) + Math.floor(N(p.mmp) * f.killMp.p / 100));
  };
  var death = function () {
    if (!on()) return false; var p = P(), f = fx(p); if (!f || !f.save) return false;
    var s = st(p), t = tk(), sv = f.save;
    if (sv.k === 'invuln' || t - s.saveCd < sv.o.cd * 10) return false;
    s.saveCd = t;
    if (sv.k === 'lastStand') { p.hp = 1; s.lsUntil = t + 100; s.lsP = sv.o.p; s.invUntil = t + 5; popFx('ls', '\u4e0d\u6ec5'); note('ls', '<span class="text-amber-300 font-bold">\u3010\u738b\u8005\u907a\u7269\u3011\u4f60\u6490\u4f4f\u4e86\u6700\u5f8c\u4e00\u53e3\u6c23\uff01</span>'); return true; }
    if (sv.k === 'husk') { p.hp = 1; s.invUntil = t + Math.round(N(sv.o.d) * 10); popFx('hk', '\u7a7a\u6bbc\u66ff\u8eab'); note('hk', '<span class="text-amber-300 font-bold">\u3010\u738b\u8005\u907a\u7269\u3011\u7a7a\u6bbc\u66ff\u4f60\u64cb\u4f4f\u4e86\u9019\u4e00\u4e0b\uff01</span>'); return true; }
    if (sv.k === 'revive') { p.hp = Math.max(1, Math.floor(mhpOf(p) * sv.o.h / 100)); s.invUntil = t + 5; popFx('rv', '\u518d\u8d77'); note('rv', '<span class="text-amber-300 font-bold">\u3010\u738b\u8005\u907a\u7269\u3011\u4f60\u91cd\u65b0\u7ad9\u4e86\u8d77\u4f86\uff01</span>'); return true; }
    return false;
  };
  var bind = function () {
    var x = X(); if (!x || bind.done) return; bind.done = true;
    x.on('dealt', dealt); x.on('taken', taken); x.on('tick', tick); x.on('kill', kill); x.on('death', death);
  };
  bind(); W.addEventListener('load', bind);

  
  var hookEco = function () {
    if (typeof W.dollFieldVal === 'function' && !W.dollFieldVal.__afkBossRelic) {
      var oD = W.dollFieldVal;
      var nD = function (field) { var r = oD.apply(this, arguments); try { if (field === 'goldBonus' && on()) { var f = fx(P()); if (f && f.gold) r = N(r) + f.gold.p; } } catch (e) {} return r; };
      nD.__afkBossRelic = true; W.dollFieldVal = nD; try { (0, eval)('dollFieldVal = window.dollFieldVal'); } catch (e) {}
    }
    var oE = W.__afkTtmiExpMult;
    if (!(oE && oE.__afkBossRelic)) {
      var nE = function (a) { var r = typeof oE === 'function' ? N(oE.apply(this, arguments)) || 1 : 1; try { if (on()) { var f = fx(P()); if (f && f.exp) r *= 1 + f.exp.p / 100; } } catch (e) {} return r; };
      nE.__afkBossRelic = true; W.__afkTtmiExpMult = nE;
    }
  };
  hookEco(); W.addEventListener('load', hookEco);

  W.__afkBossRelic = { LIST2: LIST2, MOBN: MOBN, FILL: FILL, _tick: tick, _kill: kill, _panel: panel, addEvo: addEvo, EVO: EVO, evoText: evoText, _death: death, _taken: taken, _dealt: dealt, LIST: LIST, BASE: BASE, BY: BY, KEYS: KEYS, tier: tier, val: val, fx: fx, text: fxText, STAGE_N: STAGE_N, TXT: TXT, RATE: RATE };
})();

}catch(e){try{console.error("[pack] afk-bossrelic.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs) return;
  
  var ROWS = [
    ["skel_spear","wpn_4","slow"], 
    ["ant_giant_white","arm_108","mend"], 
    ["tomb_guardian","arm_108","spines"], 
    ["sanct_cursed_fighter","wpn_dual_spike","disease"], 
    ["sanct_cursed_mage","amr_darkmage_robe","spirit"], 
    ["sanct_cursed_knight","wpn_sword_rasta","silence"], 
    ["sanct_scavenger","wpn_claw_steel","poison"], 
    ["sanct_tethys","arm_stone_glove","bastion"], 
    ["iv_armor","amr_plate","spines"], 
    ["demon_assassin","wpn_dagger_rasta","poison"], 
    ["ant_kama_nan","glv_fire_spirit","emberguard"], 
    ["flame_baless","wpn_powerless_baless","flame"], 
    ["ant_kama_flame","glv_water_spirit","coldguard"], 
    ["thebes_anus","blt_thebes_osiris","rebirth"], 
    ["pride_small_phantom","shd_illu_book","mirror"], 
    ["sanct_wyvern","clk_pride_wind","stormguard"], 
    ["de_elder_captain","wpn_dual_spike","stun"], 
    ["death_priest_baphomet","amr_priest","rebirth"], 
    ["chaos_priest_beast","wpn_hate_claw","disease"], 
    ["iv_deathsword","wpn_dark_sword","vampire"], 
    ["iv_chimera","amr_centipede","purify"], 
    ["iv_elder","acc_125","spirit"], 
    ["iv_lightball","rng_wind","mirror"], 
    ["abyss_water","glv_water_spirit","coldguard"], 
    ["abyss_fire","glv_fire_spirit","emberguard"], 
    ["abyss_wind","glv_wind_spirit","stormguard"], 
    ["pride_iris_mob","arm_99","mirror"], 
    ["pride_terror_zombie_king","arm_99","purify"], 
    ["iv_lamia","acc_131","purify"], 
    ["thebes_anus_b","blt_thebes_osiris","rebirth"], 
    ["pride_marcus_vampire","wpn_chain_bloodthirst","vampire"], 
    ["tomb_guardian_giant","arm_108","spines"], 
    ["iv_blackelder","wpn_witchwand","thunder"], 
    ["flame_avatar","wpn_demon_axe","fireball"], 
    ["iv_reaper","glv_reaper","spirit"], 
    ["iv_blackmage","acc_demonbane","spirit"], 
    ["iv_shadow","clk_dark","mirror"], 
    ["thebes_bas","blt_thebes_osiris","mirror"], 
    ["pride_mummy_king_mob","rng_earth","rebirth"], 
    ["iv_flameslave","shd_priest_book","flameguard"], 
    ["iv_spirit","amr_robe","spirit"], 
    ["iv_imp","wpn_demon_axe","flame"], 
    ["iv_baless","wpn_powerless_baless","fireball"], 
    ["thebes_bas_r","blt_thebes_osiris","mirror"], 
    ["pride_earth_king","rng_earth","bastion"], 
    ["pride_water_king","rng_water","coldguard"], 
    ["pride_fire_king","rng_fire","emberguard"], 
    ["pride_wind_king","rng_wind","stormguard"], 
    ["iv_hatin","wpn_demon_sword","thunder"], 
    ["pride_vander_mob","wpn_siruge","stun"], 
    ["pride_phantom_boss","wpn_crystal_dagger","stone"], 
    ["pride_jenis","acc_138","purify"], 
    ["pride_vampire_boss","arm_87","rebirth"], 
    ["iv_wing","clk_pride_wind","stormguard"], 
    ["flame_demon","wpn_hate_claw","fireball"], 
    ["de_king_slayer","wpn_assassin_mark","poison"], 
    ["iv_baphomet","wpn_powerless_baphomet","earthquake"], 
    ["ant_earth_wild_dragon","armguard_dragonscale","bastion"], 
    ["ant_kama_nan_king","glv_fire_spirit","emberguard"], 
    ["ant_kama_flame_king","glv_water_spirit","coldguard"], 
    ["pride_zombie_king","blt_mr","rebirth"], 
    ["iv_flameshadow","clk_pride_fire","emberguard"], 
    ["iv_demonshadow","wpn_demon_dual","fireball"], 
    ["de_king_baranka","wpn_baranka_claw","broken"], 
    ["flameshadow_guard_baphomet","shd_priest_book","mend"], 
    ["pride_mummy_king","rng_earth","rebirth"], 
    ["pride_panther_boss","wpn_claw_abyss","stun"], 
    ["pride_iris_boss","arm_99","mirror"], 
    ["de_king_laia","amr_laia_robe","coldguard"], 
    ["abyss_lord","acc_abyss_ring","spirit"], 
    ["fallen_boss","blt_mr","rebirth"], 
    ["phoenix","wpn_redflame_bow","fireball"], 
    ["ant_kama_king","wpn_qigu_obsidian","earthquake"], 
    ["giant_ancient","wpn_greatsword","stun"], 
    ["ant_queen","wpn_ancient_elf_xbow","poison"], 
    ["ice_demon","wpn_crystal_dagger","freeze"], 
    ["death_boss","wpn_iron_axehead","vampire"], 
    ["thebes_anubis","blt_thebes_osiris","rebirth"], 
    ["thebes_horus","amu_int","stormguard"], 
    ["de_king_heruby","shd_priest_book","mend"], 
    ["chaos_boss","wpn_chaos_thorn","disease"], 
    ["nm_034","wpn_2hsword","flame"], 
    ["ice_queen","glv_crystal","coldguard"], 
    ["pride_vander_boss","wpn_siruge","stun"], 
    ["de_elder_kina","amr_laia_robe","mirror"], 
    ["pride_lich_boss","clk_silver_light","spirit"], 
    ["pride_reaper_boss","wpn_dual_abyss","vampire"], 
    ["de_elder_adiel","glv_dark","purify"], 
    ["de_elder_batas","wpn_dual_spike","broken"], 
    ["de_elder_balos","wpn_red_crystalwand","thunder"], 
    ["de_elder_taimas","wpn_blood_2hsword","vampire"], 
    ["lindvior","clk_pride_wind","stormguard"], 
    ["de_elder_andis","wpn_official_blade","silence"], 
    ["de_elder_ramas","wpn_claw_dark","poison"], 
    ["fafurion","acc_131","coldguard"], 
    ["antaras","amr_plate","bastion"], 
    ["valakas","wpn_qigu_resonance","firestorm"], 
    ["ant_antharas_mad","wpn_claw_abyss","collapse"], 
    ["de_elder_balud","wpn_red_crystalwand","firestorm"], 
    ["sanct_giltas","wpn_official_blade","collapse"], 
  ];
  var KEYS = [];
  (function () {
    const positive = value => Number.isFinite(value) ? Math.max(0, value) : 0;
    const meanRoll = dice => Array.isArray(dice) ? positive(dice[0]) * (positive(dice[1]) + 1) / 2 : 0;
    function powerOf(mob) {
        const lv = Math.max(1, positive(mob.lv));
        let pressure = (meanRoll(mob.dmg) + positive(mob.db)) / Math.max(0.5, positive(mob.atkSpd));
        for (const key of ['mag', 'mag2', 'mag3']) {
            const skill = mob[key];
            if (!skill) continue;
            const hit = (meanRoll(skill.dmg) + positive(skill.db)) * Math.max(1, positive(skill.times));
            const dot = positive(skill.d) * Math.max(1, positive(skill.dur) / Math.max(1, positive(skill.tick)));
            pressure += (hit + dot) / Math.max(1, positive(skill.cd) / 10);
        }
        
        
        return Math.round(lv + (mob.boss ? 12 : 0)
            + 2 * Math.log2(1 + positive(mob.hp) / (50 + lv * 10))
            + 3 * Math.log2(1 + pressure / 10)
            + positive(-mob.ac) / 40 + positive(mob.mr) / 75 + positive(mob.dr) / 10);
    }
    
    
    const spellEffects = {
        fireball: 'sk_fireball', flame: 'sk_blaze', thunder: 'sk_thunder',
        earthquake: 'sk_earthquake', vampire: 'sk_vampire',
        firestorm: 'sk_fire_storm', collapse: 'sk_earth_collapse'
    };
    const statusEffects = {
        stun: 'sk_relic_stun', freeze: 'sk_relic_freeze', slow: 'sk_relic_slow',
        silence: 'sk_relic_silence', stone: 'sk_relic_stone', broken: 'sk_relic_broken', disease: 'sk_disease'
    };
    function specialEffect(key, power) {
        const tier = Math.min(5, Math.max(1, Math.floor(power / 30)));
        if (spellEffects[key]) return { procSkill2: { skId: spellEffects[key],
            rate: key === 'firestorm' || key === 'collapse' ? 3 + Math.floor(tier / 2) : 4 + tier } };
        if (statusEffects[key]) return { procStatusSkill: { skId: statusEffects[key],
            rate: key === 'disease' ? 4 + tier : 1 + Math.floor(power / 55) } };
        switch (key) {
            case 'poison': return { procPoison: { rate: 8 + tier * 2, dmg: [6 + tier * 4, 1], dur: 6, tick: 1 } };
            case 'mend': return { onDmgHeal: power < 80 ? 'sk_heal1' : 'sk_heal_mid', onDmgHealCd: Math.max(5, 9 - tier) };
            case 'spines': return { thorns: 4 + tier * 3, physDrGated: 8 + tier * 2 };
            case 'bastion': return { physDrGated: 10 + tier * 3, thorns: tier * 2 };
            case 'mirror': return { dmgReflect: 2 + tier };
            case 'purify': return { statusHealHp: 10 + tier * 8 };
            case 'spirit': return { dotMpRefund: 10 + tier * 3 };
            case 'flameguard': return { fireNullify: true };
            case 'emberguard': return { fireNullify: true, thorns: tier * 2 };
            case 'coldguard': return { statusHealHp: 10 + tier * 6, dmgReflect: 2 + tier };
            case 'stormguard': return { dmgReflect: 2 + tier, dotMpRefund: 10 + tier * 2 };
            case 'rebirth': return { statusHealHp: 15 + tier * 10, dotMpRefund: 10 + tier * 2 };
            default: throw new Error('Unknown relic special effect: ' + key);
        }
    }

    ROWS.forEach(function (row) {
      var mobId = row[0], baseId = row[1], effectKey = row[2];
      var mob = DB.mobs[mobId], base = DB.items[baseId], id = 'relic_echo_' + mobId;
      if (!mob || !base || base.relic || base.legend || ['wpn', 'arm', 'acc'].indexOf(base.type) < 0 || base.isArrow || base.slot === 'petwpn' || base.slot === 'petarm') return;
      if (DB.items[id]) { KEYS.push(id); return; }
      var power = powerOf(mob), item = JSON.parse(JSON.stringify(base));
      Object.assign(item, {
        n: mob.n + '\u7684' + base.n, img: getIconUrl(base),
        relic: true, noEnhance: true, gachaWeight: 0, p: 10000, noRiftRelic: true,
        relicBaseId: baseId, relicSourceId: mobId, relicPower: power, relicEffectKey: effectKey, relicEcho: 1,
        d: '\u3010\u907a\u7269\u3011' + mob.n + '\u907a\u7559\u7684' + base.n + '\uff0c\u5728\u6230\u9b25\u4e2d\u51dd\u805a\u4e86\u8d85\u8d8a\u539f\u578b\u7684\u529b\u91cf\u3002'
      });
      delete item._spdFam;
      var add = function (key, amount) { var v = Number(item[key]) || 0; if (amount > 0 && v >= 0) item[key] = v + amount; };
      if (base.type === 'wpn') {
        add('dmgS', Math.ceil(power / 20)); add('dmgL', Math.ceil(power / 20));
        add('hit', Math.ceil(power / 12)); add('dmgBonus', Math.ceil(power / 8));
        if (base.qigu || base.isWand || base.extraMp || /\u6756|\u6c34\u6676\u7403/.test(base.n)) { add('extraMp', Math.ceil(power / 20)); add('mdmg', Math.floor(power / 40)); }
      } else if (base.type === 'arm') {
        add('ac', Math.ceil(power / 15)); add('dr', Math.floor(power / 35));
        add('mr', Math.ceil(power / 10)); add('mhp', 5 * Math.ceil(power / 10));
      } else {
        add('ac', Math.floor(power / 30)); add('dr', Math.floor(power / 40));
        add('mr', Math.ceil(power / 10)); add('mhp', 5 * Math.ceil(power / 10));
        add('extraDmg', Math.floor(power / 25)); add('extraHit', Math.floor(power / 25));
      }
      var fx; try { fx = specialEffect(effectKey, power); } catch (e) { return; }
      Object.keys(fx).forEach(function (k) { if (base[k] === undefined) item[k] = fx[k]; });
      DB.items[id] = item; KEYS.push(id);
      try { if (typeof ITEM_WEIGHTS !== 'undefined') ITEM_WEIGHTS[item.n] = ITEM_WEIGHTS[base.n] || 0; } catch (e) {}
      try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[baseId] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[baseId].slice(); } catch (e) {}
    });
  })();
  
  var addBook = function () {
    try {
      if (typeof RELIC_CAT_ITEMS === 'undefined' || typeof equipCatKey !== 'function') return;
      KEYS.forEach(function (k) { var ck = equipCatKey(k, DB.items[k]); if (!ck || !RELIC_CAT_ITEMS[ck] || RELIC_CAT_ITEMS[ck].indexOf(k) >= 0) return; RELIC_CAT_ITEMS[ck].push(k); RELIC_ITEM_CAT[k] = ck; });
    } catch (e) {}
  };
  
  var addDrops = function () {
    if (typeof MOB_DROPS === 'undefined') return;
    KEYS.forEach(function (id) { var mob = DB.mobs[DB.items[id].relicSourceId]; if (!mob) return; var l = MOB_DROPS[mob.n] = MOB_DROPS[mob.n] || []; if (!l.some(function (x) { return x[0] === id; })) l.push([id, 0.0001]); });
  };
  addBook(); addDrops();
  W.addEventListener('load', function () { addBook(); addDrops(); setTimeout(addDrops, 0); setTimeout(addDrops, 700); });
  
  
  var addAllRelics = function () {
    try {
      if (typeof RELIC_CAT_ITEMS === 'undefined' || typeof equipCatKey !== 'function' || typeof isRelic !== 'function') return 0;
      var n = 0, touched = {};
      Object.keys(DB.items).forEach(function (id) {
        if (RELIC_ITEM_CAT[id] || id.indexOf('~') >= 0) return;
        var d = DB.items[id]; if (!d || !isRelic(d) || (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc')) return;
        if (d.afkDeleted || d.ttmiRetired || d.lmDropOptional) return;
        var ck = null; try { ck = equipCatKey(id, d); } catch (e) {} if (!ck || !RELIC_CAT_ITEMS[ck]) return;
        RELIC_CAT_ITEMS[ck].push(id); RELIC_ITEM_CAT[id] = ck; touched[ck] = 1; n++;
      });
      Object.keys(touched).forEach(function (k) { RELIC_CAT_ITEMS[k].sort(function (a, b) { return ((DB.items[a].p || 0) - (DB.items[b].p || 0)) || ((DB.items[a].n || '') < (DB.items[b].n || '') ? -1 : 1); }); });
      
      if (n && typeof player !== 'undefined' && player && typeof registerRelicObtained === 'function') {
        (player.inv || []).forEach(function (i) { if (i && i.id) registerRelicObtained(i.id); });
        if (player.eq) Object.keys(player.eq).forEach(function (k) { var i = player.eq[k]; if (i && i.id) registerRelicObtained(i.id); });
      }
      return n;
    } catch (e) { return 0; }
  };
  W.addEventListener('load', function () { setTimeout(addAllRelics, 800); setTimeout(addAllRelics, 5000); });
  W.__afkEchoRelic = { KEYS: KEYS, addAll: addAllRelics };
})();

}catch(e){try{console.error("[pack] afk-echorelic.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicevo', name: '\u907a\u7269\u9032\u968e\u7279\u6548\uff08\u88dc\u9f4a\uff09', group: '\u904a\u6232\u5167\u5bb9', desc: '\u539f\u672c\u6c92\u6709\u9032\u968e\u7279\u6548\u7684\u907a\u7269\uff0c+5\uff0f+10\uff0f\u6607\u83ef\u652f\u914d\uff0f\u6607\u83ef\u652f\u914d +5 \u5404\u52a0\u4e00\u5c64\u6548\u679c' });
  if (T && !T.enabled('relicevo')) return;
  var B = W.__afkBossRelic; if (!B || !B.addEvo || typeof DB === 'undefined') return;
  var K = {"pet":["relic_tamer_petarm","relic_imp_fang","relic_hellhound_chain","relic_shepherd_boots","relic_collie_fur","relic_doberman_fang","relic_cat_paw","relic_fox_scarf"],"sum":["relic_croc_soul","relic_dream_mushroom_soul","relic_dream_flamesoul","relic_mini_darkelf","relic_zombie_shin","relic_beholder_gaze","relic_giantant_antenna"],"heal":["relic_doro_vitality","relic_troll_regen_ring","relic_crescent_earring","relic_kasta_hump","relic_black_gale","relic_bear_vitality","relic_bandit_token","relic_mermaid_tear","relic_mana_spring_boots","relic_evilchest_relic","relic_paper_cloak","relic_wither_amulet","relic_dark_manaball","relic_orin_ring","relic_lizard_scale","relic_cyclops_dollsuit"],"dr":["relic_troll_belly","relic_slave_shirt","relic_arrowfur_cloak","relic_ohm_heavyarmor","relic_dragonturtle_shell","relic_giant_clubfrag","relic_ogre_mawashi","relic_panda_eyes","relic_dullahan_ember","relic_yeti_foot","relic_bear_fur","relic_darkspirit_shroud","relic_red_wraith","relic_bat_wing","relic_bara_wing","relic_frost_stone_shield","relic_dwarf_chainmail","relic_metalshell_shin","relic_gatekeeper_boots","relic_soldierant_carapace","relic_heavy_belt","relic_ska_armguard","relic_teo_footprint","relic_remnant_barrier","relic_wisp_thought","relic_ohm_hidepants","relic_sr_aooni_shirt","relic_blackmane_coat"],"ele":["relic_earth_barrier","relic_water_barrier","relic_fire_barrier","relic_wind_barrier","relic_azt_prism","relic_soldier_medal","relic_sr_kappa_plate","relic_sr_kettle_lid","relic_sr_old_umbrella","relic_maid_gift","relic_fireegg_orb","relic_burning_love","relic_deepfish_skin","relic_caveman_webbing","relic_thunder_crown","relic_scarab_shin","relic_seawater_shirt","relic_pirate_bandana"],"wpn":["relic_goblin_blade","relic_gladiator_scimitar","relic_orc_nail","relic_orc_cleaver","relic_hobgoblin_grinder","relic_orc_butcher","relic_venom_fang","relic_parrot_beak","relic_pirate_scimitar","relic_whirlwind_xbow","relic_modded_crossbow","relic_handy_quiver","relic_yuka_quiver","relic_bk_lance","relic_powder_arrow","relic_elmore_greatsword"],"arm":["relic_mushroom_cap","relic_gnomeearth_tshirt","relic_wolf_shawl","relic_dwarf_sheet","relic_bear_fishbone","relic_eye_crystal","relic_monsterhand_skin","relic_croc_tshirt","relic_orcmage_cloth","relic_roach_shell","relic_ungoliant_plate","relic_darkremnant_boots","relic_wornout_underwear","relic_blackmage_pants","relic_shapeshifter_underwear","relic_charm_heart","relic_lycan_swiftlegs","relic_redscorpion_ring","relic_griffin_feather","relic_rabbit_foot","relic_drake_pawprint","relic_sr_neck_scarf","relic_sr_akaoni_pants"],"info":{"relic_doro_vitality":"hp","relic_troll_regen_ring":"hp","relic_crescent_earring":"hp","relic_kasta_hump":"hp","relic_black_gale":"hp","relic_bear_vitality":"hp","relic_bandit_token":"hp","relic_mermaid_tear":"mp","relic_mana_spring_boots":"mp","relic_evilchest_relic":"mp","relic_paper_cloak":"mp","relic_wither_amulet":"mp","relic_dark_manaball":"mp","relic_orin_ring":"mp","relic_lizard_scale":"mp","relic_cyclops_dollsuit":"mp","relic_troll_belly":"phys","relic_slave_shirt":"phys","relic_arrowfur_cloak":"phys","relic_ohm_heavyarmor":"phys","relic_dragonturtle_shell":"phys","relic_giant_clubfrag":"phys","relic_ogre_mawashi":"phys","relic_panda_eyes":"phys","relic_dullahan_ember":"magic","relic_yeti_foot":"phys","relic_bear_fur":"magic","relic_darkspirit_shroud":"magic","relic_red_wraith":"magic","relic_bat_wing":"magic","relic_bara_wing":"magic","relic_frost_stone_shield":"magic","relic_dwarf_chainmail":"phys","relic_metalshell_shin":"phys","relic_gatekeeper_boots":"phys","relic_soldierant_carapace":"phys","relic_heavy_belt":"phys","relic_ska_armguard":"phys","relic_teo_footprint":"phys","relic_remnant_barrier":"magic","relic_wisp_thought":"magic","relic_ohm_hidepants":"magic","relic_sr_aooni_shirt":"phys","relic_blackmane_coat":"phys","relic_earth_barrier":"earth","relic_water_barrier":"water","relic_fire_barrier":"fire","relic_wind_barrier":"wind","relic_azt_prism":"all","relic_soldier_medal":"all","relic_sr_kappa_plate":"all","relic_sr_kettle_lid":"fire,water","relic_sr_old_umbrella":"water","relic_maid_gift":"water","relic_fireegg_orb":"fire","relic_burning_love":"fire","relic_deepfish_skin":"water,wind","relic_caveman_webbing":"water","relic_thunder_crown":"wind","relic_scarab_shin":"earth","relic_seawater_shirt":"fire","relic_pirate_bandana":"water","relic_goblin_blade":"atk","relic_gladiator_scimitar":"atk","relic_orc_nail":"atk","relic_orc_cleaver":"atk","relic_hobgoblin_grinder":"atk","relic_orc_butcher":"atk","relic_venom_fang":"atk","relic_parrot_beak":"atk","relic_pirate_scimitar":"atk","relic_whirlwind_xbow":"atk","relic_modded_crossbow":"atk","relic_handy_quiver":"atk","relic_yuka_quiver":"atk","relic_bk_lance":"atk","relic_powder_arrow":"atk","relic_elmore_greatsword":"atk"}};
  var EN = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', all: '\u56db\u7a2e' };
  var RESK = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };
  var MAP = {};
  var put = function (k, fx) { MAP[k] = { fx: fx }; };

  
  var PET = function (extra) {
    return [
      ['petOnly', { p: [0, 15, 20, 30, 40] }], ['petPanel', { p: [0, 10, 15, 20, 30] }],
      ['petTaken', { p: [0, 0, 20, 25, 30] }], ['petHp', { p: [0, 0, 30, 40, 50] }], ['petHeal', { t: [0, 0, 8, 8, 6], p: [0, 0, 2, 3, 4] }],
      ['petBreak', { c: [0, 0, 0, 15, 25], p: [0, 0, 0, 15, 20] }], ['petPoison', { c: [0, 0, 0, 20, 30], p: [0, 0, 0, 2, 3] }],
      ['petCast', { t: [0, 0, 0, 0, 6], p: [0, 0, 0, 0, 40] }], ['petAura', { p: [0, 0, 0, 0, 6] }], ['petRevive', { t: [0, 0, 0, 0, 15], cd: [0, 0, 0, 0, 60] }]
    ].concat(extra || []);
  };
  var PETX = {
    relic_tamer_petarm: [['petTaken', { p: [0, 10, 10, 10, 10] }], ['petHp', { p: [0, 20, 20, 20, 20] }]],
    relic_imp_fang: [['petPoison', { c: [0, 10, 10, 10, 10], p: [0, 1, 1, 1, 1] }]],
    relic_hellhound_chain: [['petBreak', { c: [0, 10, 10, 10, 10], p: [0, 10, 10, 10, 10] }]],
    relic_shepherd_boots: [['guard', { p: [0, 2, 3, 4, 6] }]],
    relic_collie_fur: [['petHeal', { t: [0, 8, 8, 8, 6], p: [0, 1, 1, 1, 1] }]],
    relic_doberman_fang: [['petOnly', { p: [0, 10, 10, 10, 10] }]],
    relic_cat_paw: [['petTaken', { p: [0, 10, 10, 10, 10] }]],
    relic_fox_scarf: [['gold', { p: [0, 5, 6, 8, 10] }]]
  };
  K.pet.forEach(function (k) { put(k, PET(PETX[k])); });

  
  var SNAME = { relic_croc_soul: '\u9c77\u9b5a\u4e4b\u5f71', relic_dream_mushroom_soul: '\u8611\u83c7\u4e4b\u5f71', relic_dream_flamesoul: '\u706b\u708e\u4e4b\u5f71', relic_mini_darkelf: '\u95c7\u7cbe\u9748\u4e4b\u5f71', relic_zombie_shin: '\u6bad\u5c4d', relic_beholder_gaze: '\u773c\u9b54\u4e4b\u5f71', relic_giantant_antenna: '\u5175\u87fb' };
  var SUMX = {
    relic_croc_soul: [['splash', { c: [0, 0, 10, 12, 15], p: [0, 0, 30, 40, 50] }]],
    relic_dream_mushroom_soul: [['poison', { c: [0, 0, 10, 10, 10], p: [0, 0, 3, 3, 3], k: [0, 0, 3, 3, 5] }]],
    relic_dream_flamesoul: [['pulse', { name: '\u706b\u708e\u7206\u767c', t: [0, 0, 8, 8, 6], p: [0, 0, 40, 60, 80] }]],
    relic_mini_darkelf: [['blind', { c: [0, 0, 10, 12, 15], p: [0, 0, 20, 25, 30] }]],
    relic_zombie_shin: [['summon', { name: '\u6bad\u5c4d', p: [0, 0, 20, 30, 40] }]],
    relic_beholder_gaze: [['pulse', { name: '\u51dd\u8996', t: [0, 0, 6, 6, 5], p: [0, 0, 30, 40, 60] }]],
    relic_giantant_antenna: [['double', { c: [0, 0, 6, 8, 10] }]]
  };
  K.sum.forEach(function (k) {
    put(k, [['summonDmg', { p: [0, 15, 20, 30, 40] }], ['summon', { name: SNAME[k] || '\u5f71\u5b50', p: [0, 0, 30, 50, 80] }],
      ['poison', { c: [0, 0, 0, 15, 25], p: [0, 0, 0, 3, 4], k: [0, 0, 0, 3, 5] }], ['teamDmg', { p: [0, 0, 0, 0, 5] }]].concat(SUMX[k] || []));
  });

  
  K.heal.forEach(function (k) {
    if (K.info[k] === 'mp') put(k, [['mpRegen', { p: [0, 1.5, 2.5, 3, 5] }], ['healRecv', { p: [0, 0, 0, 10, 15] }], ['mpRescue', { th: [0, 0, 0, 0, 30], p: [0, 0, 0, 0, 30], cd: [0, 0, 0, 0, 60] }]]);
    else put(k, [['healRecv', { p: [0, 10, 15, 20, 30] }], ['regen', { p: [0, 1, 2, 2.5, 4] }], ['regenLow', { on: [0, 0, 0, 1, 1] }], ['overShield', { p: [0, 0, 0, 0, 12] }]]);
  });

  
  K.dr.forEach(function (k) {
    put(k, [['stat', { k: 'dr', label: '\u50b7\u5bb3\u6e1b\u514d', n: [0, 3, 5, 6, 8] }], [K.info[k] === 'magic' ? 'magicCut' : 'physCut', { p: [0, 0, 6, 8, 10] }],
      ['bigHitCut', { th: 20, p: [0, 0, 0, 35, 40] }], ['lowHpCut', { th: 30, p: [0, 0, 0, 0, 15] }]]);
  });

  
  K.ele.forEach(function (k) {
    var els = String(K.info[k]).split(','), fx = [];
    if (els[0] === 'all') fx.push(['stat', { k: 'res4', label: '\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u5c6c\u6027\u6297\u6027\u5404', n: [0, 6, 12, 20, 35] }]);
    else els.forEach(function (e) { fx.push(['stat', { k: RESK[e], label: EN[e] + '\u5c6c\u6027\u6297\u6027', n: [0, 12, 25, 40, 70] }]); });
    els.forEach(function (e) {
      fx.push(['eleCut', { e: e, en: EN[e], p: [0, 0, 10, 15, 20] }]);
      fx.push(['eleAbsorb', { e: e, en: EN[e], c: [0, 0, 0, 15, 25], p: [0, 0, 0, 50, 60] }]);
    });
    put(k, fx);
  });

  
  K.wpn.forEach(function (k) {
    put(k, [[K.info[k] === 'magic' ? 'magicDmg' : 'atk', { p: [0, 8, 12, 18, 25] }], ['double', { c: [0, 0, 6, 10, 15] }], ['hunt', { p: [0, 0, 0, 15, 25] }], ['ambush', { p: [0, 0, 0, 0, 100] }]]);
  });
  K.arm.forEach(function (k) {
    put(k, [['teamDmg', { p: [0, 2, 3, 4, 6] }], ['guard', { p: [0, 0, 3, 4, 6] }], ['regen', { p: [0, 0, 0, 1, 2] }], ['lowHpTeam', { p: [0, 0, 0, 0, 3] }]]);
  });

  B.addEvo(MAP);
  W.__afkRelicEvo = { MAP: MAP, K: K };
})();

}catch(e){try{console.error("[pack] afk-relicevo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicmech', name: '\u907a\u7269\u65b0\u6a5f\u5236', group: '\u904a\u6232\u5167\u5bb9', desc: '\u907a\u7269\u5f37\u5316\u3001\u6607\u83ef\u5f8c\u7684\u65b0\u6a5f\u5236\uff08\u56de\u97ff\u907a\u7269\u3001\u7a2e\u65cf\u7375\u624b\u3001\u5c6c\u6027\u6a5f\u5236\uff09' });
  if (T && !T.enabled('relicmech')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var X = function () { return W.__afkProc; };
  var RA = function () { var R = W.AFK_RELIC_RUNTIME; return R && R.api; };
  var tk = function () { try { return Number(state.ticks) || 0; } catch (e) { return 0; } };
  var on = function () { var p = P(); return !!(p && !p.classicMode); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var STAGE_N = ['\u672c\u9ad4', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];
  var tier = function (n, a) { return a != null ? (a >= 5 ? 4 : 3) : n >= 10 ? 2 : n >= 5 ? 1 : 0; };

  
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && !a.dead && N(a.curHp) > 0; })); };
  var isPlayer = function (x) { return !!x && x === P(); };
  var isAlly = function (x) { var p = P(); return !!(x && p && x !== p && (p.allies || []).indexOf(x) >= 0); };
  var hpOf = function (x) { return isPlayer(x) ? N(x.hp) : N(x.curHp); };
  var mhpOf = function (x) { return Math.max(1, N(x.mhp)); };
  var mpOf = function (x) { return isPlayer(x) ? N(x.mp) : N(x.curMp != null ? x.curMp : x.mp); };
  var setMp = function (x, v) { tr(); if (isPlayer(x)) x.mp = Math.max(0, Math.min(N(x.mmp), v)); else if (x.curMp != null) x.curMp = Math.max(0, Math.min(N(x.mmp), v)); };
  var heal = function (x, n) { n = Math.floor(HF(n)); if (!(n > 0) || !x) return 0; tr(); var b = hpOf(x); if (isPlayer(x)) { if (x.dead) return 0; x.hp = Math.min(x.mhp, N(x.hp) + n); return x.hp - b; } if (N(x.curHp) > 0) { x.curHp = Math.min(mhpOf(x), N(x.curHp) + n); return x.curHp - b; } return 0; };
  var shield = function (x, n, capPct) { n = HF(n); if (!(n > 0)) return; tr(); if (isPlayer(x)) { try { X().shield.add(n, Math.floor(mhpOf(x) * (capPct || 20) / 100)); } catch (e) {} } else heal(x, n * 0.5); };
  var alive = function (m) { return m && !m._dead && N(m.curHp) > 0; };
  var mobs = function () { try { return (mapState.mobs || []).filter(alive); } catch (e) { return []; } };
  var target = function () { try { var t = typeof getTarget === 'function' ? getTarget() : null; return alive(t) ? t : mobs()[0] || null; } catch (e) { return null; } };
  var others = function (m, n) { var l = mobs().filter(function (x) { return x !== m; }); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), q = l[i]; l[i] = l[j]; l[j] = q; } return l.slice(0, n); };
  var nearest = function (m) { return others(m, 1)[0] || null; };
  
  var PEND = new Set();
  var HF = function (n) { try { var T = W.TwistedSpace; return T && T.gdHere && T.gdHere() ? n * 0.5 : n; } catch (e) { return n; } };   
  var hit = function (m, n) { n = HF(n); var x = X(); if (!(x && n > 0 && alive(m))) return 0; tr(); var cap = W.__afkRMHitCap; if (cap > 0) { var t = tk(); if (m._rmHitT !== t) { m._rmHitT = t; m._rmHitN = 0; } if (++m._rmHitN > cap) { m._rmPend = N(m._rmPend) + n; PEND.add(m); return 0; } } return x.hitMob(m, n); };
  var flushPend = function () { if (!PEND.size) return; var x = X(); PEND.forEach(function (m) { var v = N(m._rmPend); m._rmPend = 0; if (x && v > 0 && alive(m)) x.hitMob(m, v); }); PEND.clear(); };
  var later = function (fn, ms) { var k = CURK; setTimeout(function () { var pk = CURK; CURK = k; try { fn(); } catch (e) { if (W.__afkRMErr) W.__afkRMErr.push((k || '?') + ' later ' + e.message); } CURK = pk; }, ms || 0); };
  var panel = function (a) { var v = 0; try { v = N(W.__afkPanelDmg(a)); } catch (e) {} if (!(v > 0)) { try { var d = a.d || {}; v = Math.max(N(d.meleeDmg), N(d.rangedDmg), N(d.magicDmg)) || 50; } catch (e2) { v = 50; } } return v; };
  
  var PGX = function (k, d) { try { var f = W.__afkRelicPg && W.__afkRelicPg[k]; return f ? N(f()) : d; } catch (e) { return d; } };
  var roll = function (c) { return Math.random() * 100 < c + PGX('proc', 0); };
  var pop = function (key, txt) { tr(); try { X().pop('rm_' + key, '', txt, '#a5f3fc'); } catch (e) {} };
  var note = function (key, h) { try { X().note('rm_' + key, '<span style="color:#a5f3fc">' + h + '</span>'); } catch (e) {} };
  
  var CURK = null; var tr = function () { var T0 = W.__afkRMTrace; if (T0 && CURK) T0[CURK] = (T0[CURK] || 0) + 1; };
  var HARD = { stun: 1, freeze: 1, stone: 1, sleep: 1, paralyze: 1 };
  var bossDelay = function (m) { var o = mk(m), t = tk(); if ((o.bdAt || -1e9) > t - 100) return false; o.bdAt = t; try { var a = RA(); if (a && a.status) a.status(m, 'attackDelay', 0.3, 1); else m._atkCd = N(m._atkCd) + 3; } catch (e) {} return true; };
  var stat = function (m, kind, sec) {
    if (!alive(m)) return false; tr();
    if (m.boss && HARD[kind]) return bossDelay(m);
    try { var a = RA(); if (a && a.status) return a.status(m, kind, sec, 1); } catch (e) {}
    m.st = m.st || {}; m.st[kind] = Math.max(N(m.st[kind]), Math.round(sec * 10)); return true;
  };
  var hasHard = function (m) { var s = m && m.st; return !!(s && (s.freeze > 0 || s.stun > 0 || s.stone > 0 || s.sleep > 0 || s.paralyze > 0)); };

  
  var MK_ = new WeakMap();
  var mk = function (m) { var o = MK_.get(m); if (!o) { o = { vul: [], dots: [], st: {} }; MK_.set(m, o); } return o; };
  var DOTM = new Set();
  var vuln = function (m, src, p, sec) { if (!alive(m)) return; tr(); var o = mk(m), t = tk(), u = t + Math.round(sec * 10); var e = o.vul.find(function (x) { return x.src === src; }); if (e) { e.p = Math.max(e.until > t ? e.p : 0, p); e.until = Math.max(e.until, u); } else o.vul.push({ src: src, p: p, until: u }); };
  var vulnOf = function (m) { var o = MK_.get(m); if (!o || !o.vul.length) return 0; var t = tk(), s = 0; o.vul = o.vul.filter(function (x) { return x.until > t; }); o.vul.forEach(function (x) { s += x.p; }); return Math.min(60, s); };
  var acShred = function (m, n, cap) { if (!alive(m)) return; tr(); var o = mk(m); var cur = N(o.ac), nx = Math.min(cap, cur + n); if (nx > cur) { m.ac = N(m.ac) + (nx - cur); o.ac = nx; } return o.ac; };
  var dot = function (m, src, key, per, sec, maxLayers) {
    if (!alive(m) || !(per > 0)) return 0; tr(); var o = mk(m), t = tk(), u = t + Math.round(sec * 10);
    var mine = o.dots.filter(function (d) { return d.src === src && d.k === key && d.until > t; });
    if (mine.length < (maxLayers || 1)) o.dots.push({ src: src, k: key, per: per, until: u });
    else { mine.sort(function (a, b) { return a.until - b.until; }); mine[0].until = u; mine[0].per = Math.max(mine[0].per, per); }
    DOTM.add(m); return Math.min(maxLayers || 1, mine.length + 1);
  };
  var dotLayers = function (m, key, src) { var o = MK_.get(m); if (!o) return 0; var t = tk(); return o.dots.filter(function (d) { return d.k === key && d.until > t && (!src || d.src === src); }).length; };
  var dotLeft = function (m, key, src) { var o = MK_.get(m); if (!o) return 0; var t = tk(); return o.dots.filter(function (d) { return d.k === key && d.until > t && (!src || d.src === src); }).reduce(function (s, d) { return s + d.per * (d.until - t) / 10; }, 0); };
  var clearDots = function (m, key, src) { var o = MK_.get(m); if (o) o.dots = o.dots.filter(function (d) { return !(d.k === key && (!src || d.src === src)); }); };

  
  var STS = new WeakMap();
  var S = function (a, key) { var m = STS.get(a); if (!m) { m = {}; STS.set(a, m); } return m[key] || (m[key] = {}); };
  var inDeath = false;
  var cd = function (o, k, sec) { if (inDeath) sec *= 1 - PGX('save', 0); var t = tk(); if ((o[k] || -1e9) > t - sec * 10) return false; o[k] = t; return true; };

  
  var RACEF = { '\u4eba\u5f62': ['\u4eba\u5f62', '\u4e9e\u4eba', '\u5f37\u76dc', '\u9ed1\u6697\u5996\u7cbe', '\u62c9\u65af\u5854\u5df4\u5fb7', '\u9ed1\u9a0e\u58eb', '\u4f8f\u5112', '\u6b50\u59c6', '\u9577\u8001', '\u9577\u8005', '\u6cd5\u5e2b', '\u9ed1\u6697\u7cbe\u9748'], '\u4e0d\u6b7b': ['\u4e0d\u6b7b', '\u6bad\u5c4d', '\u5deb\u5996', '\u6b7b\u795e', '\u5438\u8840\u9b3c'], '\u60e1\u9b54': ['\u60e1\u9b54', '\u601d\u514b\u5df4'], '\u5143\u7d20': ['\u5143\u7d20', '\u4e0d\u6b7b\u9ce5'], '\u91ce\u7378': ['\u52d5\u7269', '\u91ce\u7378', '\u72fc\u4eba', '\u8725\u8734\u4eba', '\u5947\u7f8e\u62c9', '\u90aa\u60e1\u8725\u8734'], '\u9f8d': ['\u9f8d', '\u98db\u9f8d'], '\u87f2\u86db': ['\u6606\u87f2', '\u8718\u86db', '\u6bd2\u880d', '\u879e\u87fb'], '\u9b54\u9020': ['\u9b54\u6cd5\u751f\u7269', '\u9ad8\u5d19', '\u8b8a\u5f62\u602a', '\u773c\u9b54', '\u58b3\u5893\u5b88\u8b77\u8005'], '\u5de8\u4eba': ['\u5de8\u4eba', '\u98df\u4eba\u5996\u7cbe', '\u725b\u4eba', '\u6b50\u5409'], '\u5996\u602a': ['\u5996\u602a'], '\u7570\u57df': ['\u5e95\u6bd4\u65af', '\u63d0\u5361\u723e', '\u5580\u746a', '\u7570\u754c\u751f\u7269', '\u86c7\u5973'], '\u5996\u9b54': ['\u5996\u9b54', '\u54e5\u5e03\u6797', '\u5361\u53f8\u7279'] };
  var FAMS = Object.keys(RACEF), R2F = {}; FAMS.forEach(function (f) { RACEF[f].forEach(function (r) { R2F[r] = f; }); });
  var famOf = function (m) { return m ? (R2F[m.race] || null) : null; };
  var TMUL = {}, SRCF = {}, SRCMOB = {};
  var calcTier = function () {
    try {
      var byName = {}; Object.keys(DB.mobs).forEach(function (id) { var m = DB.mobs[id]; (byName[m.n] = byName[m.n] || []).push(m); });
      Object.keys(MOB_DROPS).forEach(function (mn) { (MOB_DROPS[mn] || []).forEach(function (e) {
        var id = e[0], d = DB.items[id]; if (!d || !d.relic || /~/.test(id)) return;
        (byName[mn] || []).forEach(function (m) {
          var cur = SRCMOB[id]; var easier = !cur || (N(cur.boss ? 1 : 0) > (m.boss ? 1 : 0)) || ((!!cur.boss === !!m.boss) && N(m.lv) < N(cur.lv));
          if (easier) SRCMOB[id] = m;
        });
      }); });
      Object.getOwnPropertyNames(DB.items).forEach(function (id) {
        var d = DB.items[id]; if (!d || !d.relic || /~/.test(id)) return;
        if (d.r126) { TMUL[id] = 1.15; return; }    
        var m = d.relicEcho && DB.mobs[d.relicSourceId] ? DB.mobs[d.relicSourceId] : SRCMOB[id], t = 1.15;
        if (d.bossRelicKey && !d.relicFill) t = 1.45;
        else if (m) t = m.boss ? (N(m.lv) >= 70 ? 1.7 : 1.55) : (N(m.lv) >= 65 ? 1.3 : N(m.lv) >= 40 ? 1.15 : 1.0);
        TMUL[id] = t; if (m) SRCF[id] = famOf(m);
      });
    } catch (e) { console.warn('[AFK-relicmech] tier', e); }
  };
  var SC = { c: 1, p: 1, h: 1, x: 1 };   
  var scale = function (o, mul) { if (!o || mul === 1) return o; var r = {}; Object.keys(o).forEach(function (k) { var v = o[k]; r[k] = SC[k] && typeof v === 'number' ? (k === 'c' ? Math.min(100, r1(v * mul)) : k === 'x' && v <= 5 ? (v <= 1 ? v : Math.round((1 + (v - 1) * mul) * 100) / 100) : r1(v * mul)) : v;     }); return r; };

  
  var M = {};
  var def = function (id, v, h) { h.v = v; M[id] = h; };
  
  var petsUp = function () { try { return (typeof petsOutList === 'function' ? petsOutList() : []).filter(function (pt) { return pt && !pt._downed && N(pt.hp) > 0; }); } catch (e) { return []; } };
  var sums = function () { try { return (typeof summonV2List === 'function' ? summonV2List() : []).filter(function (s) { return s && !s._dead && N(s.hp != null ? s.hp : 1) > 0; }); } catch (e) { return []; } };
  def('relic_tamer_petarm', [{ p: 15 }, { p: 20, tn: 2 }, { p: 25, tn: 3, cut: 20 }, { p: 30, tn: 3, cut: 20, last: 50 }], {
    t: function (o) { return '\u5bf5\u7269\u66ff\u968a\u53cb\u64cb\u4e0b\u7684\u50b7\u5bb3 ' + o.p + '%' + (o.tn ? '\uff1b\u5bf5\u7269\u6bcf 20 \u79d2\u5632\u8af7\u8eab\u908a ' + o.tn + ' \u96bb\u602a' : '') + (o.cut ? '\uff1b\u5bf5\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.cut + '%' : '') + (o.last ? '\uff1b\u5bf5\u7269\u5012\u4e0b\u524d\u628a\u5269\u4e0b HP \u7684 ' + o.last + '% \u8b8a\u6210\u5168\u968a\u8b77\u76fe' : ''); },
    taken: function (a, o, c) { if (!isPlayer(a) && !isAlly(a)) return c.dmg; var pt = petsUp()[0]; if (!pt) return c.dmg; var mv = c.dmg * (o.p - 10) / 100; if (mv <= 0) return c.dmg; pt.hp = Math.max(1, N(pt.hp) - mv * (1 - N(o.cut) / 100)); return c.dmg - mv; },
    tick: function (a, o, c) { if (!o.tn || !c.fight || !isPlayer(a)) return; var s = S(a, 'tamer'); if (!cd(s, 'tn', 20)) return; var pt = petsUp()[0]; if (!pt) return; mobs().slice(0, o.tn).forEach(function (m) { try { if (typeof ironGuardTaunt === 'function') ironGuardTaunt(m, pt); } catch (e) {} }); pop('tamer', '\u5bf5\u7269\u5632\u8af7'); }
  });
  def('relic_imp_fang', [{ p: 5 }, { p: 8 }, { p: 12, mp: 1 }, { p: 15, mp: 1, ks: 1 }], {
    t: function (o) { return '\u5bf5\u7269\u9020\u6210\u50b7\u5bb3\u7684 ' + o.p + '% \u56de\u5230\u4f60\u8eab\u4e0a' + (o.mp ? '\uff08HP \u6eff\u6642\u6539\u56de MP\uff09' : '') + (o.ks ? '\uff1b\u5bf5\u7269\u6253\u5012\u602a\u7269\u5f8c 5 \u79d2\u5438\u8840 ×2' : ''); },
    comp: function (a, o, c) { if (c.src !== 'pet') return 0; var s = S(a, 'imp'), m = (s.ksUntil || 0) > tk() ? 2 : 1, v = c.v * o.p / 100 * m; if (o.mp && hpOf(a) >= mhpOf(a)) setMp(a, mpOf(a) + v * 0.2); else heal(a, v); return 0; },
    kill: function (a, o, c) { if (o.ks && c.bySrc === 'pet') S(a, 'imp').ksUntil = tk() + 50; }
  });
  def('relic_hellhound_chain', [{ c: 10, d: 0.5 }, { c: 15, d: 1 }, { c: 20, d: 1, p: 10 }, { c: 25, d: 1.5, p: 20 }], {
    t: function (o) { return '\u5bf5\u7269\u547d\u4e2d\u6642 ' + o.c + '% \u9396\u4f4f\u76ee\u6a19 ' + o.d + ' \u79d2' + (o.p ? '\uff1b\u88ab\u9396\u4f4f\u7684\u602a\u53d7\u5230\u5168\u968a\u50b7\u5bb3 +' + o.p + '%' : ''); },
    compHit: function (a, o, c) { if (c.src !== 'pet' || !roll(o.c)) return; if (stat(c.tgt, 'stun', o.d) && o.p) vuln(c.tgt, 'chain', o.p, o.d + 2); }
  });
  def('relic_shepherd_boots', [{ p: 1 }, { p: 2 }, { p: 3 }, { p: 3, rush: 200 }], {
    t: function (o) { return '\u5834\u4e0a\u6bcf\u591a\u4e00\u96bb\u5bf5\u7269\u6216\u53ec\u559a\u7269\uff0c\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%\uff08\u6700\u591a 5 \u5c64\uff09' + (o.rush ? '\uff1b\u6eff 5 \u5c64\u6642\u6bcf 30 \u79d2\u5bf5\u7269\u3001\u53ec\u559a\u7269\u4e00\u8d77\u885d\u92d2\uff0c\u6253\u5168\u9ad4\u4e00\u6b21' : ''); },
    team: function (a, o) { return o.p * Math.min(5, petsUp().length + sums().length); },
    tick: function (a, o, c) { if (!o.rush || !c.fight || !isPlayer(a) || petsUp().length + sums().length < 5) return; var s = S(a, 'shep'); if (!cd(s, 'r', 30)) return; var v = panel(a) * o.rush / 100; mobs().forEach(function (m) { hit(m, v); }); pop('shep', '\u7267\u7fa4\u885d\u92d2'); }
  });
  def('relic_collie_fur', [{ c: 10, h: 50 }, { c: 15, h: 70 }, { c: 20, h: 100 }, { c: 25, h: 100, rez: 1 }], {
    t: function (o) { return '\u5bf5\u7269\u653b\u64ca\u6642 ' + o.c + '% \u6cbb\u7642 HP \u6700\u4f4e\u7684\u968a\u53cb\uff08' + o.h + '% \u5bf5\u7269\u653b\u64ca\uff09' + (o.rez ? '\uff1b\u6709\u4eba\u5012\u4e0b\u6642\u5bf5\u7269 3 \u79d2\u5f8c\u628a\u4ed6\u62c9\u8d77\u4f86\uff08HP 20%\uff0c\u51b7\u537b 90 \u79d2\uff09' : ''); },
    compHit: function (a, o, c) { if (c.src !== 'pet' || !roll(o.c)) return; var low = party().sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; if (low) heal(low, c.v * o.h / 100); },
    tick: function (a, o, c) { if (!o.rez || !isPlayer(a) || !petsUp().length) return; var s = S(a, 'collie'); var dn = GiranPartyView.combatAllies(a).find(function (x) { return x && x._downed; }); if (!dn) { s.downAt = 0; return; } if (!s.downAt) s.downAt = tk(); if (tk() - s.downAt >= 30 && cd(s, 'rz', 90)) { try { dn._downed = false; dn.curHp = Math.floor(mhpOf(dn) * 0.2); } catch (e) {} s.downAt = 0; pop('collie', '\u5bf5\u7269\u6551\u63f4'); } }
  });
  def('relic_doberman_fang', [{ p: 15 }, { p: 20 }, { p: 30 }, { p: 30, crit: 1 }], {
    t: function (o) { return '\u4f60\u548c\u5bf5\u7269\u6253\u540c\u4e00\u500b\u76ee\u6a19\u6642\uff0c\u5bf5\u7269\u50b7\u5bb3 +' + o.p + '%' + (o.crit ? '\uff1b\u4f60\u7206\u64ca\u5f8c\u5bf5\u7269\u4e0b\u4e00\u64ca\u50b7\u5bb3 ×1.5' : ''); },
    comp: function (a, o, c) { if (c.src !== 'pet') return 0; var s = S(a, 'dob'), add = 0; if (c.tgt === target()) add += o.p; if (s.crit) { s.crit = 0; add += 50; } return add; },
    hit: function (a, o, c) { if (o.crit && c.crit) S(a, 'dob').crit = 1; }
  });
  def('relic_cat_paw', [{ p: 20 }, { p: 30 }, { p: 40 }, { p: 50, inv: 1 }], {
    t: function (o) { return '\u5bf5\u7269\u5012\u4e0b\u6642\u4f60\u5f97\u5230\u8b77\u76fe\uff08\u5bf5\u7269\u6700\u5927 HP ' + o.p + '%\uff09' + (o.inv ? '\uff1b\u5bf5\u7269\u7ad9\u8d77\u4f86\u6642 5 \u79d2\u5167\u4e0d\u6703\u5012\u4e0b' : ''); },
    tick: function (a, o) { if (!isPlayer(a)) return; var s = S(a, 'paw'); s.seen = s.seen || new WeakSet(); (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (!pt) return; if (pt._downed && !s.seen.has(pt)) { s.seen.add(pt); shield(a, mhpOf(pt) * o.p / 100, 30); pop('paw', '\u8089\u7403\u8b77\u7b26'); } if (!pt._downed && s.seen.has(pt)) { s.seen.delete(pt); if (o.inv) pt._rmInv = tk() + 50; } }); }
  });
  def('relic_fox_scarf', [{ p: 10 }, { p: 15 }, { p: 20 }, { p: 25, mat: 1 }], {
    t: function (o) { return '\u5bf5\u7269\u5728\u5834\u6642\uff0c\u6253\u5012\u602a\u7269\u7684\u91d1\u5e63 +' + o.p + '%' + (o.mat ? '\uff1b\u6253\u5012\u602a\u7269 1% \u591a\u62ff\u4e00\u500b\u90a3\u5f35\u5730\u5716\u7684\u7d20\u6750' : ''); },
    gold: function (a, o) { return petsUp().length ? o.p : 0; },
    kill: function (a, o, c) { if (!o.mat || !petsUp().length || !roll(1)) return; try { var l = (MOB_DROPS[c.m.n] || []).filter(function (e) { var d = DB.items[e[0]]; return d && (d.type === 'material' || d.type === 'etc') && !d.relic; }); var e = l[Math.floor(Math.random() * l.length)]; if (e) gainItem(e[0], 1, true, true); } catch (e2) {} }
  });
  
  var tempHit = function (a, m, n) { if (!(n > 0)) return; hit(m, n); };
  def('relic_croc_soul', [{ p: 30 }, { p: 40 }, { p: 50, wet: 1 }, { p: 70, wet: 1, x: 2 }], {
    t: function (o) { return '\u53ec\u559a\u7269\u6d88\u5931\u6642\u5316\u6210\u6c34\u67f1\uff0c\u5468\u570d\u6575\u4eba\u53d7\u5230\u5b83\u6700\u5927 HP ' + o.p + '% \u7684\u50b7\u5bb3' + (o.wet ? '\u4e26\u6fd5\u8eab 5 \u79d2' : '') + (o.x ? '\uff1b\u6bcf 30 \u79d2\u7b2c\u4e00\u6b21\u6c34\u67f1 ×2' : ''); },
    tick: function (a, o) { if (!isPlayer(a)) return; var s = S(a, 'croc'); var now = sums(); s.prev = s.prev || []; s.prev.forEach(function (sm) { if (now.indexOf(sm) < 0) { var mul = o.x && cd(s, 'x', 30) ? 2 : 1, v = N(sm.mhp || sm.hp || 500) * o.p / 100 * mul; mobs().forEach(function (m) { hit(m, v); if (o.wet) wet(m, 5); }); pop('croc', '\u6c34\u67f1'); } }); s.prev = now.slice(); }
  });
  def('relic_dream_mushroom_soul', [{ c: 10, p: 1 }, { c: 15, p: 1, jump: 1 }, { c: 20, p: 1.5, jump: 2 }, { c: 25, p: 2, jump: 2, sprout: 3 }], {
    t: function (o) { return '\u53ec\u559a\u7269\u547d\u4e2d\u6642 ' + o.c + '% \u8b93\u76ee\u6a19\u4e2d\u5b62\u5b50\u6bd2\uff08\u6bcf\u79d2\u4f60\u50b7\u5bb3\u7684 ' + o.p + '%\uff0c8 \u79d2\uff09' + (o.jump ? '\uff0c\u6bd2\u6703\u8df3\u5230\u65c1\u908a ' + o.jump + ' \u96bb' : '') + (o.sprout ? '\uff1b\u4e2d\u6bd2\u7684\u602a\u5012\u4e0b\u6642\u9577\u51fa\u8611\u83c7\uff0c20 \u79d2\u5167\u5e6b\u4f60\u6253\uff08\u6700\u591a 3 \u96bb\uff09' : ''); },
    compHit: function (a, o, c) { if (c.src !== 'summon' || !roll(o.c)) return; var per = panel(a) * o.p / 100; dot(c.tgt, a, 'spore', per, 8, 1); if (o.jump) others(c.tgt, o.jump).forEach(function (m) { dot(m, a, 'spore', per, 8, 1); }); },
    kill: function (a, o, c) { if (!o.sprout || !dotLayers(c.m, 'spore', a)) return; var s = S(a, 'mush'); s.l = (s.l || []).filter(function (x) { return x > tk(); }); if (s.l.length < o.sprout) { s.l.push(tk() + 200); pop('mush', '\u8611\u83c7\u9577\u51fa\u4f86\u4e86'); } },
    tick: function (a, o, c) { if (!o.sprout || !c.fight) return; var s = S(a, 'mush'); var n = (s.l || []).filter(function (x) { return x > tk(); }).length; if (n && tk() % 20 === 0) { var tg = target(); if (tg) tempHit(a, tg, panel(a) * 0.2 * n); } }
  });
  def('relic_dream_flamesoul', [{ p: 2 }, { p: 3 }, { p: 4 }, { p: 5, giant: 1 }], {
    t: function (o) { return '\u5834\u4e0a\u6bcf\u96bb\u53ec\u559a\u7269\u8b93\u4f60\u7684\u9b54\u6cd5\u50b7\u5bb3 +' + o.p + '%\uff08\u6700\u591a 5 \u96bb\uff09' + (o.giant ? '\uff1b\u6eff 5 \u96bb\u6642\u6bcf 60 \u79d2\u5408\u9ad4\u6210\u706b\u708e\u5de8\u9748 10 \u79d2\uff08\u6bcf 3 \u79d2\u706b\u98a8\u66b4\uff09' : ''); },
    dmg: function (a, o, c) { return c.kind === 'magic' ? o.p * Math.min(5, sums().length) : 0; },
    tick: function (a, o, c) { if (!o.giant || !c.fight || !isPlayer(a)) return; var s = S(a, 'flame'); if (sums().length >= 5 && cd(s, 'g', 60)) { s.until = tk() + 100; pop('flame', '\u706b\u708e\u5de8\u9748'); } if ((s.until || 0) > tk() && tk() % 30 === 0) mobs().forEach(function (m) { hit(m, panel(a) * 1.5); }); }
  });
  def('relic_mini_darkelf', [{ x: 1 }, { x: 1, bl: 2 }, { x: 1, bl: 3 }, { x: 1, bl: 3, hide: 1 }], {
    t: function (o) { return '\u53ec\u559a\u7269\u5c0d\u6bcf\u500b\u76ee\u6a19\u7684\u7b2c\u4e00\u64ca\u50b7\u5bb3 ×2' + (o.bl ? '\u4e26\u81f4\u76f2 ' + o.bl + ' \u79d2\uff08\u653b\u64ca 30% \u843d\u7a7a\uff09' : '') + (o.hide ? '\uff1b\u53ec\u559a\u7269\u6bcf 20 \u79d2\u96b1\u8eab 3 \u79d2\uff0c\u671f\u9593\u50b7\u5bb3 ×2' : ''); },
    comp: function (a, o, c) { if (c.src !== 'summon') return 0; var m = mk(c.tgt), add = 0; if (!m.de) { m.de = 1; add += 100; if (o.bl) m.blind = tk() + o.bl * 10; } if (o.hide) { var s = S(a, 'de'); if (cd(s, 'h', 20)) s.until = tk() + 30; if ((s.until || 0) > tk()) add += 100; } return add; }
  });
  def('relic_zombie_shin', [{ c: 5, n: 2, d: 20 }, { c: 8, n: 3, d: 20 }, { c: 10, n: 4, d: 30 }, { c: 12, n: 5, d: 30, bite: 200 }], {
    t: function (o) { return '\u6253\u5012\u7684\u4e00\u822c\u602a ' + o.c + '% \u5fa9\u6d3b\u6210\u6bad\u5c4d\u8ddf\u8457\u6253 ' + o.d + ' \u79d2\uff08\u6700\u591a ' + o.n + ' \u96bb\uff09' + (o.bite ? '\uff1b\u6bad\u5c4d\u5012\u4e0b\u6642\u54ac\u5468\u570d\u7684\u602a' : ''); },
    kill: function (a, o, c) { if (c.m.boss || !roll(o.c)) return; var s = S(a, 'zom'); s.l = (s.l || []).filter(function (x) { return x > tk(); }); if (s.l.length < o.n) { s.l.push(tk() + o.d * 10); pop('zom', '\u6bad\u5c4d\u722c\u8d77\u4f86\u4e86'); } },
    tick: function (a, o, c) { var s = S(a, 'zom'); if (!s.l || !s.l.length) return; var t = tk(), live = s.l.filter(function (x) { return x > t; }); if (o.bite && live.length < s.l.length) mobs().forEach(function (m) { hit(m, panel(a) * 0.4 * (s.l.length - live.length)); }); s.l = live; if (c.fight && live.length && t % 20 === 0) { var tg = target(); if (tg) tempHit(a, tg, panel(a) * 0.15 * live.length); } }
  });
  def('relic_beholder_gaze', [{ c: 20 }, { c: 30 }, { c: 40 }, { c: 50, gaze: 1 }], {
    t: function (o) { return '\u4f60\u7684\u63a7\u5236\u6253\u4e2d\u6642\uff0c\u53ec\u559a\u7269 ' + o.c + '% \u5728\u540c\u4e00\u76ee\u6a19\u518d\u88dc\u4e00\u6b21\uff08\u6642\u9593\u5ef6\u9577 1 \u79d2\uff09' + (o.gaze ? '\uff1b\u6bcf 15 \u79d2\u51dd\u8996\u5168\u9ad4 1 \u79d2\u77f3\u5316\uff08\u982d\u76ee\u6539\u6210\u77ed\u66ab\u786c\u76f4\uff09' : ''); },
    hit: function (a, o, c) { if (!sums().length || !hasHard(c.tgt) || !roll(o.c)) return; var s = c.tgt.st; ['stun', 'freeze', 'stone', 'paralyze'].forEach(function (k) { if (s[k] > 0) s[k] += 10; }); },
    tick: function (a, o, c) { if (!o.gaze || !c.fight || !sums().length) return; if (cd(S(a, 'gaze'), 'g', 15)) { mobs().forEach(function (m) { stat(m, 'stone', 1); }); pop('gaze', '\u51dd\u8996'); } }
  });
  def('relic_giantant_antenna', [{ n: 1, egg: 0 }, { n: 1, egg: 20 }, { n: 2, egg: 30 }, { n: 2, egg: 100, two: 1 }], {
    t: function (o) { return '\u5c0f\u5175\u87fb\uff1a\u53ec\u559a\u7269\u5728\u5834\u6642\u6bcf 3 \u79d2\u5c0d\u76ee\u6a19\u653b\u64ca ' + o.n + ' \u6b21\uff08\u4f60\u50b7\u5bb3\u7684 15%\uff09' + (o.egg ? '\uff1b\u53ec\u559a\u7269\u6d88\u5931\u6642 ' + o.egg + '% \u518d\u751f\u51fa ' + (o.two ? 2 : 1) + ' \u96bb\u5c0f\u5175\u87fb\uff0810 \u79d2\uff09' : ''); },
    tick: function (a, o, c) { if (!isPlayer(a)) return; var s = S(a, 'ant'), now = sums(); s.prev = s.prev || []; if (o.egg) s.prev.forEach(function (sm) { if (now.indexOf(sm) < 0 && roll(o.egg)) { s.l = (s.l || []); s.l.push(tk() + 100); if (o.two) s.l.push(tk() + 100); } }); s.prev = now.slice(); if (!c.fight || tk() % 30) return; var tg = target(); if (!tg) return; var k = (now.length ? o.n : 0) + (s.l || []).filter(function (x) { return x > tk(); }).length; if (k) tempHit(a, tg, panel(a) * 0.15 * k); }
  });
  
  var lowest = function () { return party().sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; };
  def('relic_doro_vitality', [{ p: 20 }, { p: 30 }, { p: 40, cap: 15 }, { p: 50, cap: 20, burst: 1 }], {
    t: function (o) { return '\u4f60\u7684\u6cbb\u7642\u8d85\u904e\u7684\u90e8\u5206 ' + o.p + '% \u8b8a\u6210\u8b77\u76fe' + (o.burst ? '\uff1b\u8b77\u76fe\u88ab\u6253\u7834\u6642\u5c0d\u5468\u570d\u6575\u4eba\u9020\u6210\u8b77\u76fe\u91cf\u7684\u50b7\u5bb3' : ''); },
    healOut: function (a, o, c) { if (c.over > 0) { shield(c.to, c.over * o.p / 100, o.cap || 10); if (o.burst) S(a, 'doro').sh = c.over * o.p / 100; } }
  });
  def('relic_troll_regen_ring', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, big: 1 }], {
    t: function (o) { return 'HP \u6bcf\u5c11 10%\uff0c\u6bcf 5 \u79d2\u56de\u5fa9\u6700\u5927 HP \u7684 ' + r1(o.p / 10) + '%' + (o.big ? '\uff1bHP \u4f4e\u65bc 20% \u6642 3 \u79d2\u5167\u56de\u6700\u5927 HP 50%\uff08\u51b7\u537b 120 \u79d2\uff09' : ''); },
    tick: function (a, o) { var s = S(a, 'troll'), t = tk(); if (t % 50 === 0) { var miss = Math.floor((1 - hpOf(a) / mhpOf(a)) * 10); if (miss > 0) heal(a, mhpOf(a) * o.p / 1000 * miss); } if (o.big && hpOf(a) > 0 && hpOf(a) < mhpOf(a) * 0.2 && cd(s, 'b', 120)) { s.bu = t + 30; pop('troll', '\u518d\u751f'); } if ((s.bu || 0) > t) heal(a, mhpOf(a) * 0.5 / 30); }
  });
  def('relic_crescent_earring', [{ p: 10 }, { p: 15 }, { p: 20 }, { p: 30, cave: 30 }], {
    t: function (o) { return '\u4f60\u6cbb\u7642\u5225\u4eba\u6642\uff0c\u81ea\u5df1\u56de\u90a3\u500b\u91cf\u7684 ' + o.p + '%' + (o.cave ? '\uff1b\u6d1e\u7a9f\u3001\u5730\u4e0b\u57ce\u88e1\u4f60\u7684\u6cbb\u7642\u91cf +30%' : ''); },
    healOut: function (a, o, c) { if (c.to !== a && c.amt > 0) heal(a, c.amt * o.p / 100); },
    healMul: function (a, o) { if (!o.cave) return 0; var k = String((typeof mapState !== 'undefined' && mapState.current) || ''); return /cave|dungeon|tower|tomb|lair|hell|abyss|\u6d1e|\u5854/.test(k) ? o.cave : 0; }
  });
  def('relic_kasta_hump', [{ p: 10 }, { p: 15 }, { p: 20, x: 1.2 }, { p: 20, x: 1.2, steal: 1 }], {
    t: function (o) { return '\u4f60\u53d7\u5230\u7684\u6cbb\u7642 ' + o.p + '% \u5206\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb' + (o.x ? '\uff08\u5206\u51fa\u53bb\u7684\u91cf ×' + o.x + '\uff09' : '') + (o.steal ? '\uff1b\u968a\u53cb\u5012\u4e0b\u6642\u628a\u4ed6\u7684\u589e\u76ca\u5438\u5230\u4f60\u8eab\u4e0a' : ''); },
    healIn: function (a, o, c) { var l = party().filter(function (x) { return x !== a; }).sort(function (x, y) { return hpOf(x) / mhpOf(x) - hpOf(y) / mhpOf(y); })[0]; if (l && c.amt > 0) heal(l, c.amt * o.p / 100 * (o.x || 1)); }
  });
  def('relic_black_gale', [{ c: 10, p: 5 }, { c: 15, p: 8 }, { c: 20, p: 10 }, { c: 25, p: 10, all: 15 }], {
    t: function (o) { return '\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642 ' + o.c + '% \u6cbb\u7642 HP \u6700\u4f4e\u7684\u968a\u53cb\uff08\u4f60\u50b7\u5bb3\u7684 ' + o.p + '%\uff09' + (o.all ? '\uff1b\u6bcf\u6253 15 \u4e0b\u5168\u9ad4\u6cbb\u7642\uff08\u4f60\u50b7\u5bb3\u7684 30%\uff09' : ''); },
    hit: function (a, o, c) { if (c.kind === 'magic') return; if (roll(o.c)) { var l = lowest(); if (l) heal(l, c.v * o.p / 100); } if (o.all) { var s = S(a, 'gale'); s.n = N(s.n) + 1; if (s.n >= o.all) { s.n = 0; party().forEach(function (x) { heal(x, c.v * 0.3); }); pop('gale', '\u75be\u98a8\u6cbb\u7642'); } } }
  });
  def('relic_bear_vitality', [{ p: 1 }, { p: 1.5 }, { p: 2 }, { p: 3, full: 10 }], {
    t: function (o) { return '\u5168\u968a\u6bcf 10 \u79d2\u56de\u5fa9\u4f60\u6700\u5927 HP \u7684 ' + o.p + '%' + (o.full ? '\uff1b\u4f60 HP \u5168\u6eff\u6642\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%' : ''); },
    tick: function (a, o) { if (tk() % 100 === 0) party().forEach(function (x) { heal(x, mhpOf(a) * o.p / 100); }); },
    teamCut: function (a, o) { return o.full && hpOf(a) >= mhpOf(a) ? o.full : 0; }
  });
  def('relic_bandit_token', [{ p: 1 }, { p: 1.5, c: 10 }, { p: 2, c: 15 }, { p: 2, c: 20, team: 1 }], {
    t: function (o) { return '\u6253\u5012\u602a\u7269\u56de HP ' + o.p + '%' + (o.c ? '\uff1b' + o.c + '% \u6436\u5230\u6230\u5229\u54c1\uff1a' + (o.team ? '\u5168\u968a' : '\u4f60') + ' 10 \u79d2\u50b7\u5bb3 +10%' : ''); },
    kill: function (a, o) { heal(a, mhpOf(a) * o.p / 100); if (o.c && roll(o.c)) { var s = S(a, 'band'); s.until = tk() + 100; s.team = !!o.team; pop('band', '\u6436\u5230\u4e86'); } },
    dmg: function (a, o) { var s = S(a, 'band'); return (s.until || 0) > tk() ? 10 : 0; },
    team: function (a, o) { var s = S(a, 'band'); return s.team && (s.until || 0) > tk() ? 10 : 0; }
  });
  def('relic_mermaid_tear', [{ p: 5 }, { p: 8 }, { p: 10 }, { p: 10, song: 15 }], {
    t: function (o) { return '\u4f60\u7684\u6cbb\u7642\u4e5f\u5e6b\u76ee\u6a19\u56de MP\uff08\u6cbb\u7642\u91cf\u7684 ' + o.p + '%\uff09' + (o.song ? '\uff1b\u6bcf 30 \u79d2\u5168\u968a\u56de MP 15%' : ''); },
    healOut: function (a, o, c) { if (c.amt > 0) setMp(c.to, mpOf(c.to) + c.amt * o.p / 100); },
    tick: function (a, o) { if (o.song && cd(S(a, 'mer'), 's', 30)) party().forEach(function (x) { setMp(x, mpOf(x) + N(x.mmp) * 0.15); }); }
  });
  def('relic_mana_spring_boots', [{ p: 5 }, { p: 8 }, { p: 10 }, { p: 12, free: 1 }], {
    t: function (o) { return 'MP \u6eff\u7684\u6642\u5019\u6bcf 5 \u79d2\u5f97\u5230\u8b77\u76fe\uff08\u6700\u5927 MP ' + o.p + '%\uff09' + (o.free ? '\uff1b\u8b77\u76fe\u88ab\u6253\u7834\u6642\u56de MP 15%' : ''); },
    tick: function (a, o) { if (!isPlayer(a) || N(a.mmp) <= 0) return; if (mpOf(a) >= N(a.mmp) && tk() % 50 === 0) shield(a, N(a.mmp) * o.p / 100, 25); }
  });
  def('relic_evilchest_relic', [{ t: 30 }, { t: 20 }, { t: 15 }, { t: 15, jack: 10 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u958b\u5bf6\u7bb1\uff1a\u96a8\u6a5f\u4e00\u500b\u589e\u76ca 10 \u79d2\uff08\u50b7\u5bb3 +10%\u3001\u6e1b\u50b7 +10%\u3001\u56de HP 5%\u3001\u56de MP 5%\uff09' + (o.jack ? '\uff1b10% \u958b\u51fa\u5927\u734e\uff0c\u56db\u7a2e\u540c\u6642\u751f\u6548' : ''); },
    tick: function (a, o, c) { var s = S(a, 'chest'); if (!c.fight || !cd(s, 'o', o.t)) return; var all = o.jack && roll(o.jack), r = Math.floor(Math.random() * 4); s.until = tk() + 100; s.dmg = all || r === 0; s.cut = all || r === 1; if (all || r === 2) heal(a, mhpOf(a) * 0.05); if (all || r === 3) setMp(a, mpOf(a) + N(a.mmp) * 0.05); pop('chest', all ? '\u5927\u734e\uff01' : '\u958b\u5bf6\u7bb1'); },
    dmg: function (a) { var s = S(a, 'chest'); return s.dmg && (s.until || 0) > tk() ? 10 : 0; },
    cut: function (a) { var s = S(a, 'chest'); return s.cut && (s.until || 0) > tk() ? 10 : 0; }
  });
  def('relic_paper_cloak', [{ x: 1, cd: 120 }, { x: 1.5, cd: 90 }, { x: 2, cd: 60 }, { x: 2, cd: 60, decoy: 1 }], {
    t: function (o) { return '\u53d7\u5230\u81f4\u547d\u50b7\u6642\u6539\u6263 MP\uff08\u6bcf 1 MP \u64cb ' + o.x + ' HP\uff0c\u51b7\u537b ' + o.cd + ' \u79d2\uff09' + (o.decoy ? '\uff1b\u64cb\u4e0b\u5f8c 3 \u79d2\u7d19\u4eba\u5e6b\u4f60\u5438\u5f15\u653b\u64ca\uff08\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%\uff09' : ''); },
    taken: function (a, o, c) { if (!isPlayer(a) || c.dmg < hpOf(a)) return c.dmg; var s = S(a, 'paper'); if (!cd(s, 'u', o.cd)) return c.dmg; var need = (c.dmg - hpOf(a) + 1) / o.x, mp = mpOf(a); if (mp <= 0) return c.dmg; var use = Math.min(mp, need); setMp(a, mp - use); if (o.decoy) s.decoy = tk() + 30; pop('paper', '\u7d19\u66ff\u8eab'); return Math.max(0, c.dmg - use * o.x); },
    cut: function (a, o) { return o.decoy && (S(a, 'paper').decoy || 0) > tk() ? 50 : 0; }
  });
  def('relic_wither_amulet', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 15, low: 50 }], {
    t: function (o) { return 'MP \u4f4e\u65bc 20% \u6642\uff0c\u6bcf 3 \u79d2\u7528 HP 2% \u63db MP 4%\uff1b\u9019\u6642\u9b54\u6cd5\u50b7\u5bb3 +' + o.p + '%' + (o.low ? '\uff1bHP \u4f4e\u65bc 30% \u6642\u9b54\u6cd5\u50b7\u5bb3\u518d +50%' : ''); },
    tick: function (a, o) { if (!isPlayer(a) || N(a.mmp) <= 0 || tk() % 30) return; if (mpOf(a) < N(a.mmp) * 0.2 && hpOf(a) > mhpOf(a) * 0.1) { a.hp -= Math.floor(mhpOf(a) * 0.02); setMp(a, mpOf(a) + N(a.mmp) * 0.04); } },
    dmg: function (a, o, c) { if (c.kind !== 'magic') return 0; var add = mpOf(a) < N(a.mmp) * 0.2 ? o.p : 0; if (o.low && hpOf(a) < mhpOf(a) * 0.3) add += o.low; return add; }
  });
  def('relic_dark_manaball', [{ p: 10 }, { p: 15 }, { p: 20 }, { p: 30, blast: 1 }], {
    t: function (o) { return '\u88ab\u9b54\u6cd5\u6253\u4e2d\u6642\uff0c\u90a3\u4e00\u4e0b\u7684 ' + o.p + '% \u8b8a\u6210 MP' + (o.blast ? '\uff1bMP \u6eff\u6642\u628a\u5438\u6536\u91cf\u8f5f\u56de\u5168\u9ad4\u6575\u4eba\uff08\u51b7\u537b 20 \u79d2\uff09' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'magic') return c.dmg; var v = c.dmg * o.p / 100, s = S(a, 'mball'); setMp(a, mpOf(a) + v); s.acc = N(s.acc) + v; if (o.blast && mpOf(a) >= N(a.mmp) && cd(s, 'b', 20)) { var bv = s.acc; s.acc = 0; mobs().forEach(function (m) { hit(m, bv); }); pop('mball', '\u9b54\u529b\u53cd\u8f5f'); } return c.dmg; }
  });
  def('relic_orin_ring', [{ p: 10 }, { p: 15 }, { p: 20 }, { p: 20, oath: 1 }], {
    t: function (o) { return '\u548c\u7b2c\u4e00\u4f4d\u50ad\u5175\u4e92\u76f8\u5206\u4eab ' + o.p + '% \u7684\u6cbb\u7642' + (o.oath ? '\uff1b\u5176\u4e2d\u4e00\u4eba\u5012\u4e0b\u6642\u53e6\u4e00\u4eba 10 \u79d2\u50b7\u5bb3 ×2\uff0c\u4e26\u628a\u4ed6\u62c9\u8d77\u4f86\uff08HP 30%\uff0c\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09' : ''); },
    healIn: function (a, o, c) { var p = P(), mate = isPlayer(a) ? (p.allies || [])[0] : p; if (mate && mate !== a && c.amt > 0) heal(mate, c.amt * o.p / 100); },
    tick: function (a, o) { if (!o.oath || !isPlayer(a)) return; var s = S(a, 'orin'), mate = (a.allies || [])[0], mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; s.used = 0; } if (mate && mate._downed && !s.used) { s.used = 1; s.until = tk() + 100; try { mate._downed = false; mate.curHp = Math.floor(mhpOf(mate) * 0.3); } catch (e) {} pop('orin', '\u8a93\u7d04'); } },
    dmg: function (a) { return (S(a, 'orin').until || 0) > tk() ? 100 : 0; }
  });
  def('relic_lizard_scale', [{ t: 60, p: 5 }, { t: 45, p: 8 }, { t: 30, p: 10 }, { t: 30, p: 10, husk: 1 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u86fb\u76ae\uff1a\u89e3\u9664\u7570\u5e38\u72c0\u614b\u3001\u56de MP ' + o.p + '%' + (o.husk ? '\uff1b\u86fb\u76ae\u5f8c 2 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 \u221250%' : ''); },
    tick: function (a, o, c) { var s = S(a, 'liz'); if (!c.fight || !cd(s, 'm', o.t)) return; cleanse(a, 9); setMp(a, mpOf(a) + N(a.mmp) * o.p / 100); if (o.husk) s.husk = tk() + 20; pop('liz', '\u86fb\u76ae'); },
    cut: function (a, o) { return o.husk && (S(a, 'liz').husk || 0) > tk() ? 50 : 0; }
  });
  def('relic_cyclops_dollsuit', [{ p: 20 }, { p: 30 }, { p: 40 }, { p: 50, skill: 1 }], {
    t: function (o) { return '\u9b54\u6cd5\u5a03\u5a03\u5728\u8eab\u4e0a\u6642\uff0c\u4f60\u9020\u6210\u7684\u50b7\u5bb3 +' + r1(o.p / 10) + '%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + r1(o.p / 10) + '%' + (o.skill ? '\uff1b\u5a03\u5a03\u6bcf 20 \u79d2\u51fa\u624b\u4e00\u6b21\uff08\u653b\u64ca\u578b\u8ffd\u64ca\u3001\u8f14\u52a9\u578b\u5168\u968a\u56de HP 3%\uff09' : ''); },
    dmg: function (a, o) { return dollOn(a) ? o.p / 10 : 0; }, cut: function (a, o) { return dollOn(a) ? o.p / 10 : 0; },
    tick: function (a, o, c) { if (!o.skill || !c.fight || !dollOn(a) || !cd(S(a, 'doll'), 's', 20)) return; var tg = target(); if (tg && roll(50)) hit(tg, panel(a) * 1.5); else party().forEach(function (x) { heal(x, mhpOf(x) * 0.03); }); pop('doll', '\u5a03\u5a03\u51fa\u624b'); }
  });
  var dollOn = function (a) { try { return !!(a && a.eq && Object.keys(a.eq).some(function (k) { return /^doll/.test(k) && a.eq[k]; })); } catch (e) { return false; } };
  var cleanse = function (a, n) { var s = isPlayer(a) ? a.statuses : (a.st || a.statuses); if (!s) return 0; var k = 0; ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'slow', 'silence', 'magicseal', 'poison', 'blind', 'confuse', 'panic', 'curse'].forEach(function (x) { if (k < n && s[x] > 0) { s[x] = 0; k++; } }); return k; };

  
  def('relic_troll_belly', [{ th: 15, d: 2 }, { th: 15, d: 3 }, { th: 15, d: 3, hx: 1.5 }, { th: 15, d: 4, hx: 2 }], {
    t: function (o) { return '\u55ae\u6b21\u8d85\u904e\u6700\u5927 HP ' + o.th + '% \u7684\u50b7\u5bb3\uff0c\u6539\u6210 ' + o.d + ' \u79d2\u5167\u5206\u6b21\u6263' + (o.hx ? '\uff1b\u5206\u6b21\u6263\u7684\u671f\u9593\u53d7\u5230\u7684\u6cbb\u7642 ×' + o.hx : ''); },
    taken: function (a, o, c) { if (c.dmg <= mhpOf(a) * o.th / 100) return c.dmg; var s = S(a, 'belly'); s.q = (s.q || []); s.q.push({ per: c.dmg / (o.d * 10), until: tk() + o.d * 10 }); return 0; },
    tick: function (a, o) { var s = S(a, 'belly'); if (!s.q || !s.q.length) return; var t = tk(), sum = 0; s.q = s.q.filter(function (x) { if (x.until <= t) return false; sum += x.per; return true; }); if (sum > 0) { if (isPlayer(a)) { a.hp -= Math.floor(sum); if (a.hp <= 0) { a.hp = 0; try { killPlayer(); } catch (e) {} } } else { a.curHp -= Math.floor(sum); } } },
    healMulIn: function (a, o) { var s = S(a, 'belly'); return o.hx && s.q && s.q.length ? (o.hx - 1) * 100 : 0; }
  });
  def('relic_slave_shirt', [{ k: 10, p: 20 }, { k: 10, p: 30 }, { k: 20, p: 40 }, { k: 20, p: 50, team: 15 }], {
    t: function (o) { return '\u6bcf\u53d7\u5230\u4e00\u6b21\u50b7\u5bb3 +1 \u5c64\u5fcd\u8010\uff08\u6700\u591a ' + o.k + ' \u5c64\uff09\uff0c\u6eff\u5c64\u4e0b\u4e00\u64ca\u8ffd\u52a0\u7d2f\u7a4d\u53d7\u50b7\u91cf\u7684 ' + o.p + '%' + (o.team ? '\uff1b\u6eff\u5c64\u6642\u5168\u968a 5 \u79d2\u50b7\u5bb3 +15%' : ''); },
    taken: function (a, o, c) { var s = S(a, 'slave'); s.n = Math.min(o.k, N(s.n) + 1); s.acc = N(s.acc) + c.dmg; if (s.n >= o.k && o.team && !s.tm) { s.tm = 1; s.tu = tk() + 50; } return c.dmg; },
    hit: function (a, o, c) { var s = S(a, 'slave'); if (N(s.n) >= o.k) { var v = s.acc * o.p / 100; s.n = 0; s.acc = 0; s.tm = 0; later(function () { hit(c.tgt, v); }); pop('slave', '\u5fcd\u8010\u7206\u767c'); } },
    team: function (a, o) { return (S(a, 'slave').tu || 0) > tk() ? N(o.team) : 0; }
  });
  def('relic_arrowfur_cloak', [{ c: 30, p: 10 }, { c: 50, p: 15 }, { c: 70, p: 20 }, { c: 100, p: 30, volley: 10 }], {
    t: function (o) { return '\u9060\u8ddd\u96e2\u7684\u602a ' + o.c + '% \u6539\u6253\u4f60\uff1b\u53d7\u5230\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 \u2212' + o.p + '%' + (o.volley ? '\uff1b\u6bcf\u64cb 10 \u652f\u7bad\u56de\u5c04\u4e00\u8f2a\uff08\u5168\u9ad4\u3001\u4f60\u50b7\u5bb3\u7684 100%\uff09' : ''); },
    taken: function (a, o, c) { if (!c.mob || !c.mob.ranged) return c.dmg; var s = S(a, 'arrow'); if (o.volley) { s.n = N(s.n) + 1; if (s.n >= 10) { s.n = 0; var v = panel(a); mobs().forEach(function (m) { hit(m, v); }); pop('arrow', '\u56de\u5c04'); } } return c.dmg * (1 - o.p / 100); },
    tick: function (a, o, c) { if (!c.fight || tk() % 20) return; mobs().forEach(function (m) { if (m.ranged && roll(o.c)) { try { ironGuardTaunt(m, a); } catch (e) {} } }); }
  });
  def('relic_ohm_heavyarmor', [{ p: 5 }, { p: 8, stun: 1 }, { p: 12, stun: 1 }, { p: 15, stun: 1, still: 20 }], {
    t: function (o) { return '\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.stun ? '\uff1b\u4e0d\u6703\u88ab\u6688\u7729' : '') + (o.still ? '\uff1b\u6301\u7e8c\u88ab\u6253 5 \u79d2\u4ee5\u4e0a\u9032\u5165\u4e0d\u52d5\uff1a\u53d7\u5230\u7684\u50b7\u5bb3\u518d \u221220%' : ''); },
    cut: function (a, o) { var s = S(a, 'ohm'), add = o.p; if (o.still && s.since && tk() - s.since >= 50 && tk() - N(s.last) < 20) add += o.still; return add; },
    taken: function (a, o, c) { var s = S(a, 'ohm'), t = tk(); if (!s.last || t - s.last > 20) s.since = t; s.last = t; return c.dmg; },
    resist: function (a, o, k) { return !!(o.stun && k === 'stun'); }
  });
  def('relic_dragonturtle_shell', [{ d: 1, cd: 90 }, { d: 2, cd: 75 }, { d: 3, cd: 60 }, { d: 3, cd: 60, ram: 50 }], {
    t: function (o) { return 'HP \u4f4e\u65bc 30% \u6642\u7e2e\u6bbc\uff1a' + o.d + ' \u79d2\u4e0d\u53d7\u50b7\u5bb3\uff08\u51b7\u537b ' + o.cd + ' \u79d2\uff09' + (o.ram ? '\uff1b\u7e2e\u6bbc\u7d50\u675f\u628a\u64cb\u4e0b\u7684\u50b7\u5bb3 50% \u649e\u56de\u53bb' : ''); },
    taken: function (a, o, c) { var s = S(a, 'turtle'), t = tk(); if ((s.until || 0) > t) { s.acc = N(s.acc) + c.dmg; return 0; } if (hpOf(a) - c.dmg < mhpOf(a) * 0.3 && cd(s, 'u', o.cd)) { s.until = t + o.d * 10; s.acc = c.dmg; s.mob = c.mob; pop('turtle', '\u7e2e\u6bbc'); return 0; } return c.dmg; },
    tick: function (a, o) { var s = S(a, 'turtle'); if (o.ram && s.acc && (s.until || 0) <= tk()) { var v = s.acc * o.ram / 100; s.acc = 0; var m = alive(s.mob) ? s.mob : target(); if (m) hit(m, v); } }
  });
  def('relic_giant_clubfrag', [{ c: 10, d: 0.5 }, { c: 15, d: 1 }, { c: 20, d: 1 }, { c: 25, d: 1, wave: 10 }], {
    t: function (o) { return '\u683c\u64cb\u6210\u529f\u6642 ' + o.c + '% \u8b93\u653b\u64ca\u8005\u6688 ' + o.d + ' \u79d2' + (o.wave ? '\uff1b\u6bcf\u683c\u64cb 10 \u6b21\uff0c\u4e0b\u4e00\u6b21\u76fe\u64ca\u6253\u5168\u9ad4' : ''); },
    block: function (a, o, c) { var s = S(a, 'club'); s.n = N(s.n) + 1; var all = o.wave && s.n >= o.wave; if (all) s.n = 0; if (all) mobs().forEach(function (m) { stat(m, 'stun', o.d); }); else if (roll(o.c)) stat(c.mob, 'stun', o.d); }
  });
  def('relic_ogre_mawashi', [{ c: 5 }, { c: 8 }, { c: 10 }, { c: 12, p: 20 }], {
    t: function (o) { return '\u88ab\u8fd1\u6230\u653b\u64ca\u6642 ' + o.c + '% \u6253\u65b7\u90a3\u96bb\u602a\u7684\u4e0b\u4e00\u62db\uff08\u5ef6\u5f8c 1.5 \u79d2\uff09' + (o.p ? '\uff1b\u88ab\u6253\u65b7\u7684\u602a 3 \u79d2\u53d7\u5230\u50b7\u5bb3 +20%' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'phys' || !c.mob || c.mob.ranged || !roll(o.c)) return c.dmg; c.mob._atkCd = N(c.mob._atkCd) + 15; if (o.p) vuln(c.mob, 'mawashi', o.p, 3); return c.dmg; }
  });
  def('relic_panda_eyes', [{ s: 5, p: 30 }, { s: 4, p: 40 }, { s: 3, p: 50 }, { s: 3, p: 50, nap: 2 }], {
    t: function (o) { return o.s + ' \u79d2\u6c92\u88ab\u6253\uff0c\u4e0b\u4e00\u6b21\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.nap ? '\uff1b\u6253\u778c\u7761\u6642\u6bcf\u79d2\u56de HP 2%' : ''); },
    taken: function (a, o, c) { var s = S(a, 'panda'), t = tk(), ready = t - N(s.last) >= o.s * 10; s.last = t; return ready ? c.dmg * (1 - o.p / 100) : c.dmg; },
    tick: function (a, o) { if (!o.nap || tk() % 10) return; var s = S(a, 'panda'); if (tk() - N(s.last) >= o.s * 10) heal(a, mhpOf(a) * o.nap / 100); }
  });
  def('relic_dullahan_ember', [{ s: 2 }, { s: 3 }, { s: 4 }, { s: 5, rise: 20 }], {
    t: function (o) { return '\u5012\u4e0b\u5f8c ' + o.s + ' \u79d2\u5167\u9084\u80fd\u6230\u9b25\uff08\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09' + (o.rise ? '\uff1b\u9019\u6bb5\u6642\u9593\u6253\u5012\u602a\u7269\u5c31\u7ad9\u8d77\u4f86\uff08HP 20%\uff09' : ''); },
    death: function (a, o) { var s = S(a, 'dull'), mp = String(mapState.current || ''); if (s.map === mp) return false; s.map = mp; s.until = tk() + o.s * 10; a.hp = 1; pop('dull', '\u9918\u706b'); return true; },
    taken: function (a, o, c) { var s = S(a, 'dull'); if ((s.until || 0) > tk()) return 0; return c.dmg; },
    tick: function (a, o) { var s = S(a, 'dull'); if (s.until && s.until <= tk()) { s.until = 0; if (isPlayer(a) && !s.rose) { a.hp = 0; try { killPlayer(); } catch (e) {} } s.rose = 0; } },
    kill: function (a, o) { var s = S(a, 'dull'); if (o.rise && (s.until || 0) > tk()) { s.until = 0; s.rose = 1; a.hp = Math.floor(mhpOf(a) * 0.2); pop('dull', '\u91cd\u65b0\u7ad9\u8d77'); } }
  });
  def('relic_yeti_foot', [{ k: 20, d: 0.5 }, { k: 15, d: 1 }, { k: 10, d: 1 }, { k: 10, d: 1.5, p: 25 }], {
    t: function (o) { return '\u88ab\u6253\u4e00\u4e0b\u7d2f\u7a4d 1 \u5c64\u5bd2\u6c23\uff0c' + o.k + ' \u5c64\u6642\u51cd\u4f4f\u5468\u570d\u6575\u4eba ' + o.d + ' \u79d2' + (o.p ? '\uff1b\u51cd\u4f4f\u7684\u602a\u53d7\u5230\u50b7\u5bb3 +25%' : ''); },
    taken: function (a, o, c) { var s = S(a, 'yeti'); s.n = N(s.n) + 1; if (s.n >= o.k) { s.n = 0; mobs().forEach(function (m) { if (stat(m, 'freeze', o.d) && o.p) vuln(m, 'yeti', o.p, o.d + 1); }); pop('yeti', '\u5bd2\u6c23\u7206\u767c'); } return c.dmg; }
  });
  def('relic_bear_fur', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, share: 1 }], {
    t: function (o) { return '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 ' + o.p + '% \u8b8a\u6210\u8b77\u76fe' + (o.share ? '\uff1b\u540c\u6642\u7d66 HP \u6700\u4f4e\u7684\u968a\u53cb\u56de\u5fa9\u540c\u6a23\u7684\u91cf' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'magic') return c.dmg; var v = c.dmg * o.p / 100; shield(a, v, 10); if (o.share) { var l = lowest(); if (l && l !== a) heal(l, v); } return c.dmg; }
  });
  def('relic_darkspirit_shroud', [{ p: 30 }, { p: 100 }, { p: 100, er: 15 }, { p: 100, er: 30, d: 1.5 }], {
    t: function (o) { return '\u8ff4\u907f\u6210\u529f\u5f8c\u4e0b\u4e00\u64ca' + (o.p >= 100 ? '\u5fc5\u5b9a\u7206\u64ca' : '\u7206\u64ca\u7387 +' + o.p + '%') + (o.er ? '\uff1b\u8ff4\u907f\u5f8c ' + (o.d || 1) + ' \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.er + '%' : ''); },
    evade: function (a, o) { var s = S(a, 'shroud'); s.ready = 1; s.until = tk() + (o.d || 1) * 10; },
    dmg: function (a, o, c) { var s = S(a, 'shroud'); if (s.ready && c.kind !== 'magic') { s.ready = 0; return o.p >= 100 ? 50 : o.p / 2; } return 0; },
    cut: function (a, o) { return o.er && (S(a, 'shroud').until || 0) > tk() ? o.er : 0; }
  });
  def('relic_red_wraith', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 15, back: 1 }], {
    t: function (o) { return '\u53d7\u5230\u7684\u50b7\u5bb3 ' + o.p + '% \u7531\u80cc\u5f8c\u9748\u5403\u4e0b\uff0c5 \u79d2\u5f8c\u5728\u653b\u64ca\u8005\u8eab\u4e0a\u7206\u958b' + (o.back ? '\uff0c\u4e26\u56de\u4f60\u540c\u6a23\u7684 HP' : ''); },
    taken: function (a, o, c) { var v = c.dmg * o.p / 100, m = c.mob; if (v > 0) later(function () { if (alive(m)) hit(m, v); if (o.back) heal(a, v); }, 5000); return c.dmg - v; }
  });
  def('relic_bat_wing', [{ c: 5, p: 30 }, { c: 8, p: 40 }, { c: 10, p: 50 }, { c: 15, p: 60, team: 1 }], {
    t: function (o) { return '\u53d7\u64ca\u6642 ' + o.c + '% \u653e\u51fa\u8759\u8760\u5438\u653b\u64ca\u8005\u7684\u8840\uff08\u4f60\u50b7\u5bb3\u7684 ' + o.p + '%\uff09' + (o.team ? '\uff0c\u5438\u7684\u8840\u5206\u7d66\u5168\u968a' : '') ; },
    taken: function (a, o, c) { if (!c.mob || !roll(o.c)) return c.dmg; var v = panel(a) * o.p / 100; hit(c.mob, v); if (o.team) party().forEach(function (x) { heal(x, v / party().length); }); else heal(a, v); return c.dmg; }
  });
  def('relic_bara_wing', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 15, ff: 10 }], {
    t: function (o) { return '\u653b\u64ca\u4f60\u7684\u602a 5 \u79d2\u5167\u653b\u64ca\u6709 ' + o.p + '% \u843d\u7a7a' + (o.ff ? '\uff1b\u4e2d\u9c57\u7c89\u7684\u602a 10% \u6253\u5230\u81ea\u5df1\u4eba' : ''); },
    taken: function (a, o, c) { if (!c.mob) return c.dmg; var m = mk(c.mob), t = tk(); var had = (m.dust || 0) > t; m.dust = t + 50; m.dustP = o.p; if (had && o.ff && roll(o.ff)) { var nx = nearest(c.mob); if (nx) hit(nx, c.dmg); return 0; } return c.dmg; }
  });
  def('relic_frost_stone_shield', [{ p: 10 }, { p: 20 }, { p: 30 }, { p: 30, shatter: 10 }], {
    t: function (o) { return '\u683c\u64cb\u6642\u51cd\u4f4f\u653b\u64ca\u8005\u7684\u6b66\u5668\uff1a\u653b\u64ca\u901f\u5ea6 \u2212' + o.p + '%\uff083 \u79d2\uff09' + (o.shatter ? '\uff1b\u88ab\u51cd\u4f4f\u7684\u602a\u5012\u4e0b\u6642\u788e\u88c2\uff0c\u5468\u570d\u53d7\u5230\u5b83\u6700\u5927 HP 10%' : ''); },
    block: function (a, o, c) { try { var r = RA(); if (r) r.status(c.mob, 'attackSlow', 3, o.p / 100); } catch (e) {} mk(c.mob).frost = tk() + 30; },
    kill: function (a, o, c) { if (!o.shatter || (mk(c.m).frost || 0) <= tk()) return; var v = N(c.m.hp) * o.shatter / 100; mobs().forEach(function (m) { hit(m, v); }); }
  });
  def('relic_dwarf_chainmail', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, all: 1 }], {
    t: function (o) { return '\u66ff HP \u6700\u4f4e\u7684\u968a\u53cb\u627f\u53d7 ' + o.p + '% \u50b7\u5bb3' + (o.all ? '\uff1b\u4ed6 HP \u4f4e\u65bc 20% \u6642\u4f60\u66ff\u4ed6\u5403 100%\uff083 \u79d2\uff0c\u51b7\u537b 60 \u79d2\uff09' : ''); },
    guard: function (a, o, who, c) { if (who === a) return c.dmg; var l = lowest(); if (l !== who) return c.dmg; var s = S(a, 'dwarf'), p = o.p; if (o.all && hpOf(who) < mhpOf(who) * 0.2) { if ((s.until || 0) > tk() || cd(s, 'u', 60)) { if (!s.until || s.until < tk()) s.until = tk() + 30; p = 100; } } var mv = c.dmg * p / 100; if (isPlayer(a)) a.hp = Math.max(1, a.hp - mv); else a.curHp = Math.max(1, N(a.curHp) - mv); return c.dmg - mv; }
  });
  def('relic_metalshell_shin', [{ p: 5, k: 2 }, { p: 8, k: 3 }, { p: 10, k: 4 }, { p: 12, k: 5, x: 20 }], {
    t: function (o) { return '\u53cd\u5f48\u7269\u7406\u50b7\u5bb3 ' + o.p + '%\uff0c\u653b\u64ca\u8005 AC +' + o.k + '\uff08\u6700\u591a 5 \u5c64\uff09' + (o.x ? '\uff1b\u758a\u6eff\u7684\u602a\u53d7\u5230\u5168\u968a\u7269\u7406\u50b7\u5bb3 +20%' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'phys' || !c.mob) return c.dmg; hit(c.mob, c.dmg * o.p / 100); var n = acShred(c.mob, o.k, o.k * 5); if (o.x && n >= o.k * 5) vuln(c.mob, 'metal', o.x, 5); return c.dmg; }
  });
  def('relic_gatekeeper_boots', [{ s: 2, p: 10 }, { s: 3, p: 15 }, { s: 4, p: 20 }, { s: 5, p: 30, h: 0.5 }], {
    t: function (o) { return '\u6bcf\u5834\u6230\u9b25\u958b\u59cb\u5632\u8af7\u5168\u90e8\u6575\u4eba\uff0c' + o.s + ' \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.h ? '\uff1b\u9019\u6bb5\u6642\u9593\u6bcf\u64cb\u4e00\u4e0b\u5168\u968a\u56de HP 0.5%' : ''); },
    tick: function (a, o, c) { var s = S(a, 'gate'); if (!c.fight) { s.started = 0; return; } if (!s.started) { s.started = 1; s.until = tk() + o.s * 10; mobs().forEach(function (m) { try { ironGuardTaunt(m, a); } catch (e) {} }); pop('gate', '\u5b88\u9580'); } },
    taken: function (a, o, c) { var s = S(a, 'gate'); if ((s.until || 0) > tk()) { if (o.h) party().forEach(function (x) { heal(x, mhpOf(x) * o.h / 100); }); return c.dmg * (1 - o.p / 100); } return c.dmg; }
  });
  def('relic_soldierant_carapace', [{ p: 0.5 }, { p: 1 }, { p: 1.5 }, { p: 2, half: 1 }], {
    t: function (o) { return '\u968a\u4f0d\u6bcf\u591a\u4e00\u4eba\uff0c\u4f60\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.half ? '\uff1b\u9019\u90e8\u5206\u6e1b\u50b7\u7684\u4e00\u534a\u5206\u7d66\u5168\u968a' : ''); },
    cut: function (a, o) { return o.p * Math.max(0, party().length - 1); },
    teamCut: function (a, o) { return o.half ? o.p * Math.max(0, party().length - 1) / 2 : 0; }
  });
  def('relic_heavy_belt', [{ s: 2 }, { s: 3 }, { s: 4 }, { s: 5, p: 15 }], {
    t: function (o) { return '\u653b\u64ca\u4f60\u7684\u982d\u76ee\u88ab\u9396\u4f4f\uff0c' + o.s + ' \u79d2\u5167\u53ea\u80fd\u6253\u4f60\uff08\u51b7\u537b 30 \u79d2\uff09' + (o.p ? '\uff1b\u9396\u93c8\u671f\u9593\u982d\u76ee\u53d7\u5230\u50b7\u5bb3 +15%' : ''); },
    taken: function (a, o, c) { if (!c.mob || !c.mob.boss) return c.dmg; var s = S(a, 'belt'); if (cd(s, 'l', 30)) { try { ironGuardTaunt(c.mob, a); } catch (e) {} if (o.p) vuln(c.mob, 'belt', o.p, o.s); pop('belt', '\u9396\u93c8'); } return c.dmg; }
  });
  def('relic_ska_armguard', [{ t: 40, k: 1 }, { t: 30, k: 2 }, { t: 25, k: 3 }, { t: 20, k: 3, rock: 5 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u9577\u51fa\u4e00\u5c64\u77f3\u819a\uff0c\u64cb\u4e0b\u4e00\u6b21\u653b\u64ca\uff08\u6700\u591a ' + o.k + ' \u5c64\uff09' + (o.rock ? '\uff1b\u77f3\u819a\u7834\u6389\u6642\u788e\u77f3\u6253\u5168\u9ad4\uff08\u4f60\u6700\u5927 HP 5%\uff09' : ''); },
    tick: function (a, o) { var s = S(a, 'ska'); if (cd(s, 'g', o.t)) s.n = Math.min(o.k, N(s.n) + 1); },
    taken: function (a, o, c) { var s = S(a, 'ska'); if (N(s.n) > 0) { s.n--; if (o.rock) mobs().forEach(function (m) { hit(m, mhpOf(a) * o.rock / 100); }); pop('ska', '\u77f3\u819a'); return 0; } return c.dmg; }
  });
  def('relic_teo_footprint', [{ k: 20, p: 5 }, { k: 15, p: 5 }, { k: 10, p: 8 }, { k: 10, p: 10, stun: 1 }], {
    t: function (o) { return '\u6bcf\u88ab\u6253 ' + o.k + ' \u4e0b\u8e0f\u5730\u4e00\u6b21\uff1a\u5168\u9ad4\u6575\u4eba\u53d7\u5230\u4f60\u6700\u5927 HP ' + o.p + '% \u7684\u50b7\u5bb3' + (o.stun ? '\u4e26\u6688 0.5 \u79d2' : ''); },
    taken: function (a, o, c) { var s = S(a, 'teo'); s.n = N(s.n) + 1; if (s.n >= o.k) { s.n = 0; var v = mhpOf(a) * o.p / 100; mobs().forEach(function (m) { hit(m, v); if (o.stun) stat(m, 'stun', 0.5); }); pop('teo', '\u9707\u5730'); } return c.dmg; }
  });
  def('relic_remnant_barrier', [{ p: 10 }, { p: 20 }, { p: 30 }, { p: 40, refill: 1 }], {
    t: function (o) { return '\u53d7\u5230\u50b7\u5bb3\u7684 ' + o.p + '% \u6539\u6263 MP\uff081 MP \u64cb 1 HP\uff09' + (o.refill ? '\uff1bMP \u4f4e\u65bc 20% \u6642\u56de 30%\uff08\u51b7\u537b 60 \u79d2\uff09' : ''); },
    taken: function (a, o, c) { var mv = Math.min(mpOf(a), c.dmg * o.p / 100); if (mv > 0) setMp(a, mpOf(a) - mv); if (o.refill && N(a.mmp) > 0 && mpOf(a) < N(a.mmp) * 0.2 && cd(S(a, 'rem'), 'r', 60)) setMp(a, mpOf(a) + N(a.mmp) * 0.3); return c.dmg - mv; }
  });
  def('relic_wisp_thought', [{ p: 10 }, { p: 15 }, { p: 20 }, { p: 30, swap: 1 }], {
    t: function (o) { return '\u968a\u53cb\u5012\u4e0b\u6642\uff0c\u4f60 30 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%' + (o.swap ? '\uff1b\u9019\u6bb5\u6642\u9593\u4f60\u5012\u4e0b\u6642\u6539\u7531\u90a3\u540d\u968a\u53cb\u7ad9\u8d77\u4f86\uff08HP 30%\uff09' : ''); },
    tick: function (a, o) { var s = S(a, 'wisp'), p = P(), dn = GiranPartyView.combatAllies(p).filter(function (x) { return x && x._downed; }).length; if (dn > N(s.dn)) { s.until = tk() + 300; s.who = GiranPartyView.combatAllies(p).find(function (x) { return x && x._downed; }); } s.dn = dn; },
    dmg: function (a, o) { return (S(a, 'wisp').until || 0) > tk() ? o.p : 0; },
    death: function (a, o) { var s = S(a, 'wisp'); if (!o.swap || (s.until || 0) <= tk() || !s.who || !s.who._downed) return false; s.who._downed = false; s.who.curHp = Math.floor(mhpOf(s.who) * 0.3); s.until = 0; return false; }
  });
  def('relic_ohm_hidepants', [{ p: 20 }, { p: 30 }, { p: 40 }, { p: 50, x: 2 }], {
    t: function (o) { return '\u4e2d\u6bd2\u3001\u6d41\u8840\u3001\u71c3\u71d2\u5c0d\u4f60\u7684\u50b7\u5bb3 \u2212' + o.p + '%\uff0c\u6e1b\u6389\u7684\u91cf\u56de\u6d41\u7d66\u4f86\u6e90' + (o.x ? '\uff08×2\uff09' : ''); },
    dotIn: function (a, o, c) { var cut = c.dmg * o.p / 100; var m = target(); if (m) hit(m, cut * (o.x || 1)); return c.dmg - cut; }
  });
  def('relic_sr_aooni_shirt', [{ p: 1 }, { p: 2 }, { p: 3 }, { p: 4, crit: 1 }], {
    t: function (o) { return 'HP \u6bcf\u5c11 10%\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%' + (o.crit ? '\uff1bHP \u4f4e\u65bc 20% \u6642\u50b7\u5bb3\u518d +50%' : ''); },
    dmg: function (a, o) { var miss = Math.floor((1 - hpOf(a) / mhpOf(a)) * 10), add = o.p * miss; if (o.crit && hpOf(a) < mhpOf(a) * 0.2) add += 50; return add; }
  });
  def('relic_blackmane_coat', [{ c: 5 }, { c: 8 }, { c: 12 }, { c: 15, sure: 1 }], {
    t: function (o) { return '\u653b\u64ca\u4f60\u7684\u602a ' + o.c + '% \u4e0b\u4e00\u62db\u843d\u7a7a' + (o.sure ? '\uff1b\u5a01\u5687\u6210\u529f\u6642\u5168\u968a\u4e0b\u4e00\u64ca\u50b7\u5bb3 +30%' : ''); },
    taken: function (a, o, c) { if (!c.mob || !roll(o.c)) return c.dmg; mk(c.mob).miss = 1; if (o.sure) party().forEach(function (x) { S(x, 'mane').next = 1; }); return 0; },
    dmg: function (a, o) { var s = S(a, 'mane'); if (s.next) { s.next = 0; return 30; } return 0; }
  });
  
  var eleOfMob = function (m) { return m && (m.e || m.ele) || 'none'; };
  var wet = function (m, sec) { if (alive(m)) mk(m).wet = tk() + sec * 10; };
  var isWet = function (m) { return (mk(m).wet || 0) > tk(); };
  def('relic_earth_barrier', [{ c: 10 }, { c: 15 }, { c: 20 }, { c: 25, slow: 1 }], {
    t: function (o) { return '\u53d7\u5230\u5730\u5c6c\u6027\u602a\u7269\u653b\u64ca\u6642 ' + o.c + '% \u751f\u6210\u77f3\u7246\uff0c\u64cb\u4e0b\u90a3\u4e00\u6b21' + (o.slow ? '\uff1b\u77f3\u7246\u788e\u6389\u6642\u5468\u570d\u6575\u4eba\u653b\u901f\u8b8a\u6162 3 \u79d2' : ''); },
    taken: function (a, o, c) { if (eleOfMob(c.mob) !== 'earth' || !roll(o.c)) return c.dmg; if (o.slow) mobs().forEach(function (m) { try { RA().status(m, 'attackSlow', 3, 0.3); } catch (e) {} }); pop('eb', '\u77f3\u7246'); return 0; }
  });
  def('relic_water_barrier', [{ c: 10 }, { c: 20 }, { c: 30 }, { c: 30, team: 1 }], {
    t: function (o) { return '\u53d7\u5230\u6c34\u5c6c\u6027\u602a\u7269\u653b\u64ca\u6642\uff0c\u90a3\u4e00\u4e0b ' + o.c + '% \u8f49\u6210\u6cbb\u7642' + (o.team ? '\uff1b\u5168\u968a\u53d7\u5230\u7684\u6c34\u5c6c\u6027\u50b7\u5bb3\u4e00\u8d77\u8f49' : ''); },
    taken: function (a, o, c) { if (eleOfMob(c.mob) !== 'water') return c.dmg; var v = c.dmg * o.c / 100; later(function () { heal(a, v); }); return c.dmg - v; },
    teamTaken: function (a, o, who, c) { if (!o.team || who === a || eleOfMob(c.mob) !== 'water') return c.dmg; var v = c.dmg * o.c / 100; later(function () { heal(who, v); }); return c.dmg - v; }
  });
  def('relic_fire_barrier', [{ c: 10 }, { c: 15 }, { c: 20 }, { c: 25, cut: 30 }], {
    t: function (o) { return '\u88ab\u706b\u5c6c\u6027\u602a\u7269\u6253\u5230\u6642 ' + o.c + '% \u8b93\u653b\u64ca\u8005\u71c3\u71d2 5 \u79d2' + (o.cut ? '\uff1b\u71c3\u71d2\u4e2d\u7684\u602a\u5c0d\u4f60\u7684\u50b7\u5bb3 \u221230%' : ''); },
    taken: function (a, o, c) { if (!c.mob) return c.dmg; var m = mk(c.mob); if (o.cut && (m.burnA || 0) > tk()) c.dmg *= 0.7; if (eleOfMob(c.mob) === 'fire' && roll(o.c)) { dot(c.mob, a, 'burn', panel(a) * 0.1, 5, 1); m.burnA = tk() + 50; } return c.dmg; }
  });
  def('relic_wind_barrier', [{ c: 10 }, { c: 15 }, { c: 20 }, { c: 25, spd: 20 }], {
    t: function (o) { return '\u98a8\u5c6c\u6027\u602a\u7269\u7684\u653b\u64ca ' + o.c + '% \u88ab\u5439\u6563\uff08\u4e0d\u53d7\u50b7\uff09' + (o.spd ? '\uff1b\u5439\u6563\u6642 5 \u79d2\u50b7\u5bb3 +20%' : ''); },
    taken: function (a, o, c) { if (eleOfMob(c.mob) !== 'wind' || !roll(o.c)) return c.dmg; if (o.spd) S(a, 'wb').until = tk() + 50; pop('wb', '\u5439\u6563'); return 0; },
    dmg: function (a, o) { return o.spd && (S(a, 'wb').until || 0) > tk() ? o.spd : 0; }
  });
  def('relic_azt_prism', [{ s: 4 }, { s: 6 }, { s: 8, p: 15 }, { s: 8, p: 30 }], {
    t: function (o) { return '\u53d7\u5230\u67d0\u5c6c\u6027\u602a\u7269\u653b\u64ca\u5f8c ' + o.s + ' \u79d2\u5167\uff0c\u4f60\u5c0d\u524b\u5236\u90a3\u500b\u5c6c\u6027\u7684\u602a\u50b7\u5bb3 +' + (o.p || 10) + '%'; },
    taken: function (a, o, c) { var e = eleOfMob(c.mob); if (e !== 'none') { var s = S(a, 'prism'); s.e = e; s.until = tk() + o.s * 10; } return c.dmg; },
    dmg: function (a, o, c) { var s = S(a, 'prism'); if ((s.until || 0) <= tk()) return 0; return eleOfMob(c.tgt) === s.e ? (o.p || 10) : 0; }
  });
  def('relic_soldier_medal', [{ p: 3 }, { p: 5 }, { p: 8 }, { p: 10, hard: 1 }], {
    t: function (o) { return '\u5c0d\u7121\u5c6c\u6027\u602a\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.hard ? '\uff1b\u6253\u7121\u5c6c\u6027\u602a\u6642\u7121\u8996\u786c\u76ae' : ''); },
    dmg: function (a, o, c) { var add = eleOfMob(c.tgt) === 'none' ? o.p : 0; if (o.hard && add && N(c.tgt.hardSkin) > 0) add += 15; return add; },
    taken: function (a, o, c) { return eleOfMob(c.mob) === 'none' ? c.dmg * (1 - o.p / 100) : c.dmg; }
  });
  def('relic_sr_kappa_plate', [{ c: 10, p: 10 }, { c: 15, p: 15 }, { c: 20, p: 20 }, { c: 25, p: 20, arc: 1 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u8b93\u76ee\u6a19\u6fd5\u8eab 5 \u79d2\uff1a\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 +' + o.p + '%' + (o.arc ? '\uff1b\u6fd5\u8eab\u7684\u602a\u88ab\u9b54\u6cd5\u6253\u4e2d\u6642\u5c0e\u96fb\u7d66\u65c1\u908a 1 \u96bb\uff0830%\uff09' : ''); },
    hit: function (a, o, c) { if (roll(o.c)) wet(c.tgt, 5); if (o.arc && c.kind === 'magic' && isWet(c.tgt)) { var nx = nearest(c.tgt); if (nx) hit(nx, c.v * 0.3); } },
    dmg: function (a, o, c) { return c.kind === 'magic' && isWet(c.tgt) ? o.p : 0; }
  });
  def('relic_sr_kettle_lid', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, burn: 10 }], {
    t: function (o) { return '\u64cb\u4e0b\u706b\u6216\u6c34\u5c6c\u6027\u653b\u64ca\u6642\u5674\u84b8\u6c23\uff1a\u5468\u570d\u6575\u4eba 5 \u79d2\u653b\u64ca ' + o.p + '% \u843d\u7a7a' + (o.burn ? '\uff1b\u84b8\u6c23\u88e1\u7684\u602a\u6bcf\u79d2\u53d7\u5230\u4f60\u50b7\u5bb3\u7684 10%' : ''); },
    taken: function (a, o, c) { var e = eleOfMob(c.mob); if (e !== 'fire' && e !== 'water') return c.dmg; var s = S(a, 'kettle'); if (cd(s, 'st', 3)) mobs().forEach(function (m) { var k = mk(m); k.dust = tk() + 50; k.dustP = o.p; if (o.burn) dot(m, a, 'steam', panel(a) * o.burn / 100, 5, 1); }); return c.dmg; }
  });
  def('relic_sr_old_umbrella', [{ p: 5, m: 5 }, { p: 10, m: 8 }, { p: 15, m: 12 }, { p: 20, m: 15, arc: 1 }], {
    t: function (o) { return '\u5168\u968a\u53d7\u5230\u7684\u706b\u5c6c\u6027\u50b7\u5bb3 \u2212' + o.p + '%\uff1b\u4f60\u7684\u9b54\u6cd5\u50b7\u5bb3 +' + o.m + '%' + (o.arc ? '\uff1b\u4f60\u7684\u9b54\u6cd5\u6253\u4e2d\u6fd5\u8eab\u7684\u602a\u6703\u5c0e\u96fb\u7d66\u65c1\u908a 1 \u96bb' : ''); },
    teamTaken: function (a, o, who, c) { return eleOfMob(c.mob) === 'fire' ? c.dmg * (1 - o.p / 100) : c.dmg; },
    dmg: function (a, o, c) { return c.kind === 'magic' ? o.m : 0; },
    hit: function (a, o, c) { if (o.arc && c.kind === 'magic' && isWet(c.tgt)) { var nx = nearest(c.tgt); if (nx) hit(nx, c.v * 0.3); } }
  });
  def('relic_maid_gift', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, shatter: 3 }], {
    t: function (o) { return '\u5c0d\u51b0\u51cd\u4e2d\u7684\u602a\u50b7\u5bb3 +' + o.p + '%' + (o.shatter ? '\uff1b\u51b0\u51cd\u7d50\u675f\u6642\u788e\u88c2\uff08\u5b83\u6700\u5927 HP 3%\uff0c\u982d\u76ee 0.3%\uff09' : ''); },
    dmg: function (a, o, c) { var f = c.tgt.st && c.tgt.st.freeze > 0; if (f && o.shatter) mk(c.tgt).iced = a; return f ? o.p : 0; },
    tick: function (a, o) { if (!o.shatter || tk() % 5) return; mobs().forEach(function (m) { var k = mk(m); if (k.iced === a && !(m.st && m.st.freeze > 0)) { k.iced = null; hit(m, N(m.hp) * (m.boss ? 0.003 : 0.03)); } }); }
  });
  def('relic_fireegg_orb', [{ t: 6, n: 1 }, { t: 4, n: 1 }, { t: 3, n: 1 }, { t: 3, n: 3 }], {
    t: function (o) { return '\u708e\u7403\u74b0\u7e5e\uff1a\u6bcf ' + o.t + ' \u79d2\u71d2\u9644\u8fd1 ' + o.n + ' \u96bb\u602a\uff08\u4f60\u50b7\u5bb3\u7684 50%\uff09'; },
    tick: function (a, o, c) { if (!c.fight || !cd(S(a, 'orb'), 'o', o.t)) return; var tg = target(), l = [tg].concat(others(tg, o.n - 1)).filter(alive); l.forEach(function (m) { hit(m, panel(a) * 0.5); }); }
  });
  def('relic_burning_love', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 15, m: 30 }], {
    t: function (o) { return '\u88ab\u706b\u5c6c\u6027\u602a\u7269\u6253\u5230\u6642\u56de MP\uff08\u90a3\u4e00\u4e0b\u7684 ' + o.p + '%\uff09' + (o.m ? '\uff1b\u4f60\u7684\u9b54\u6cd5\u50b7\u5bb3 +30%' : ''); },
    taken: function (a, o, c) { if (eleOfMob(c.mob) === 'fire') setMp(a, mpOf(a) + c.dmg * o.p / 100); return c.dmg; },
    dmg: function (a, o, c) { return o.m && c.kind === 'magic' ? o.m : 0; }
  });
  def('relic_deepfish_skin', [{ c: 5, d: 0.5 }, { c: 8, d: 1 }, { c: 12, d: 1 }, { c: 15, d: 1, arc: 1 }], {
    t: function (o) { return '\u88ab\u8fd1\u6230\u653b\u64ca\u6642 ' + o.c + '% \u9ebb\u75fa\u653b\u64ca\u8005 ' + o.d + ' \u79d2' + (o.arc ? '\uff0c\u4e26\u5c0e\u96fb\u7d66\u65c1\u908a 1 \u96bb' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'phys' || !c.mob || c.mob.ranged || !roll(o.c)) return c.dmg; stat(c.mob, 'paralyze', o.d); if (o.arc) { var nx = nearest(c.mob); if (nx) stat(nx, 'paralyze', o.d); } return c.dmg; }
  });
  def('relic_caveman_webbing', [{ p: 5 }, { p: 8 }, { p: 12 }, { p: 15, ev: 20 }], {
    t: function (o) { return '\u6c34\u5c6c\u6027\u602a\u591a\u7684\u5730\u5716\uff0c\u4f60\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%' + (o.ev ? '\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%' : ''); },
    waterMap: function () { var l = mobs(); return l.length && l.filter(function (m) { return eleOfMob(m) === 'water'; }).length * 2 >= l.length; },
    dmg: function (a, o) { return M.relic_caveman_webbing.waterMap() ? o.p : 0; },
    cut: function (a, o) { return o.ev && M.relic_caveman_webbing.waterMap() ? o.ev : 0; }
  });
  def('relic_thunder_crown', [{ t: 20 }, { t: 15 }, { t: 10 }, { t: 10, wet: 2 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u5c0d HP \u6700\u9ad8\u7684\u602a\u843d\u96f7\uff08\u4f60\u50b7\u5bb3\u7684 200%\uff09' + (o.wet ? '\uff1b\u6253\u5230\u6fd5\u8eab\u7684\u602a ×2' : ''); },
    tick: function (a, o, c) { if (!c.fight || !cd(S(a, 'crown'), 'l', o.t)) return; var m = mobs().sort(function (x, y) { return N(y.curHp) - N(x.curHp); })[0]; if (m) { hit(m, panel(a) * 2 * (o.wet && isWet(m) ? 2 : 1)); pop('crown', '\u843d\u96f7'); } }
  });
  def('relic_scarab_shin', [{ s: 5, h: 10 }, { s: 4, h: 20 }, { s: 3, h: 30 }, { s: 3, h: 30, blind: 1 }], {
    t: function (o) { return '\u5012\u4e0b\u6642\u5316\u70ba\u8056\u7532\u87f2\uff0c' + o.s + ' \u79d2\u5f8c\u7ad9\u8d77\u4f86\uff08HP ' + o.h + '%\uff0c\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09' + (o.blind ? '\uff1b\u7ad9\u8d77\u4f86\u6642\u5468\u570d\u6575\u4eba 3 \u79d2\u653b\u64ca 50% \u843d\u7a7a' : ''); },
    death: function (a, o) { var s = S(a, 'scarab'), mp = String(mapState.current || ''); if (s.map === mp) return false; s.map = mp; a.hp = 1; s.until = tk() + o.s * 10; pop('scarab', '\u8056\u7532\u87f2'); return true; },
    taken: function (a, o, c) { var s = S(a, 'scarab'); return (s.until || 0) > tk() ? 0 : c.dmg; },
    tick: function (a, o) { var s = S(a, 'scarab'); if (s.until && s.until <= tk()) { s.until = 0; a.hp = Math.max(1, Math.floor(mhpOf(a) * o.h / 100)); if (o.blind) mobs().forEach(function (m) { var k = mk(m); k.dust = tk() + 30; k.dustP = 50; }); } }
  });
  def('relic_seawater_shirt', [{ t: 30 }, { t: 20 }, { t: 15 }, { t: 15, sh: 1 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u64cb\u4e0b\u4e00\u6b21\u706b\u5c6c\u6027\u50b7\u5bb3' + (o.sh ? '\uff0c\u64cb\u4e0b\u7684\u91cf\u8b8a\u6210\u8b77\u76fe' : ''); },
    taken: function (a, o, c) { if (eleOfMob(c.mob) !== 'fire' || !cd(S(a, 'sea'), 'f', o.t)) return c.dmg; if (o.sh) shield(a, c.dmg, 20); return 0; }
  });
  def('relic_pirate_bandana', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 20, chest: 3 }], {
    t: function (o) { return '\u6253\u5012\u6c34\u5c6c\u6027\u602a\u7684\u91d1\u5e63 +' + o.p + '%' + (o.chest ? '\uff1b3% \u64bf\u5230\u6d77\u8cca\u9322\u888b\uff08\u90a3\u96bb\u602a\u91d1\u5e63 ×5\uff09' : ''); },
    kill: function (a, o, c) { if (eleOfMob(c.m) !== 'water' || !isPlayer(a)) return; var g = Math.floor((N(c.m.goldMin) + N(c.m.goldMax)) / 2 * o.p / 100); if (o.chest && roll(o.chest)) g += Math.floor((N(c.m.goldMin) + N(c.m.goldMax)) / 2 * 5); if (g > 0) a.gold = N(a.gold) + g; }
  });
  
  def('relic_goblin_blade', [{ k: 20, p: 100 }, { k: 15, p: 100 }, { k: 10, p: 150 }, { k: 10, p: 200, ac: 10 }], {
    t: function (o) { return '\u6253\u5012\u602a\u7269\u64bf 1 \u7247\u77f3\u7247\uff0c' + o.k + ' \u7247\u6642\u6295\u51fa\u6253\u5168\u9ad4\uff08\u4f60\u50b7\u5bb3\u7684 ' + o.p + '%\uff09' + (o.ac ? '\uff1b\u6253\u4e2d\u7684\u602a AC +10' : ''); },
    kill: function (a, o) { var s = S(a, 'gob'); s.n = N(s.n) + 1; if (s.n >= o.k) { s.n = 0; var v = panel(a) * o.p / 100; mobs().forEach(function (m) { hit(m, v); if (o.ac) acShred(m, 10, 10); }); pop('gob', '\u6295\u77f3'); } }
  });
  def('relic_gladiator_scimitar', [{ p: 1, k: 10 }, { p: 1, k: 20 }, { p: 2, k: 30 }, { p: 2, k: 30, crit: 5 }], {
    t: function (o) { return '\u53ea\u6709\u4e00\u96bb\u6575\u4eba\u6642\uff0c\u9023\u6253\u540c\u4e00\u76ee\u6a19\u6bcf\u4e0b +' + o.p + '%\uff08\u6700\u591a ' + o.k + '%\uff09' + (o.crit ? '\uff1b\u758a\u6eff\u5f8c\u6bcf 5 \u4e0b\u50b7\u5bb3 ×1.5' : ''); },
    dmg: function (a, o, c) { var s = S(a, 'glad'); if (mobs().length > 1) { s.n = 0; return 0; } if (s.t === c.tgt) s.n = Math.min(o.k / o.p, N(s.n) + 1); else { s.t = c.tgt; s.n = 0; } var add = s.n * o.p; if (o.crit && add >= o.k) { s.c = N(s.c) + 1; if (s.c >= o.crit) { s.c = 0; add += 50; } } return add; }
  });
  def('relic_orc_nail', [{ c: 3, d: 1 }, { c: 5, d: 2 }, { c: 8, d: 2 }, { c: 10, d: 2, gas: 1 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u8b93\u76ee\u6a19\u767c\u81ed ' + o.d + ' \u79d2\uff1a\u65c1\u908a\u7684\u602a\u53bb\u6253\u5b83\uff08\u982d\u76ee\u7121\u6548\uff09' + (o.gas ? '\uff1b\u81ed\u5230\u5012\u4e0b\u7684\u602a\u7206\u51fa\u6bd2\u9727' : ''); },
    hit: function (a, o, c) { if (c.tgt.boss || !roll(o.c)) return; var m = mk(c.tgt); m.stink = tk() + o.d * 10; m.stinkA = a; stat(c.tgt, 'confuse', o.d); },
    tick: function (a, o) { if (tk() % 10) return; mobs().forEach(function (m) { var k = MK_.get(m); if (k && k.stinkA === a && (k.stink || 0) > tk()) others(m, 1).forEach(function (x) { hit(m, N(x.lv) * 3); }); }); },
    kill: function (a, o, c) { var k = MK_.get(c.m); if (o.gas && k && k.stinkA === a && (k.stink || 0) > tk()) mobs().forEach(function (m) { dot(m, a, 'gas', panel(a) * 0.1, 5, 1); }); }
  });
  def('relic_orc_cleaver', [{ c: 1 }, { c: 2 }, { c: 3 }, { c: 3, team: 1 }], {
    t: function (o) { return '\u6253\u5012\u602a\u7269 ' + o.c + '% \u505a\u51fa\u4e00\u9053\u6599\u7406\uff1a' + (o.team ? '\u5168\u968a' : '\u4f60') + ' 30 \u79d2\u96a8\u6a5f\u4e00\u9805 +10%\uff08\u50b7\u5bb3\u3001\u6e1b\u50b7\u3001\u56de HP\uff09'; },
    kill: function (a, o) { if (!roll(o.c)) return; var s = S(a, 'cook'); s.until = tk() + 300; s.k = Math.floor(Math.random() * 3); s.team = !!o.team; pop('cook', '\u6599\u7406\u5b8c\u6210'); },
    dmg: function (a) { var s = S(a, 'cook'); return (s.until || 0) > tk() && s.k === 0 ? 10 : 0; },
    cut: function (a) { var s = S(a, 'cook'); return (s.until || 0) > tk() && s.k === 1 ? 10 : 0; },
    team: function (a) { var s = S(a, 'cook'); return s.team && (s.until || 0) > tk() && s.k === 0 ? 10 : 0; },
    tick: function (a) { var s = S(a, 'cook'); if ((s.until || 0) > tk() && s.k === 2 && tk() % 50 === 0) (s.team ? party() : [a]).forEach(function (x) { heal(x, mhpOf(x) * 0.02); }); }
  });
  def('relic_hobgoblin_grinder', [{ k: 10 }, { k: 15 }, { k: 20 }, { k: 20, ign: 1 }], {
    t: function (o) { return '\u6bcf\u4e0b\u8b93\u76ee\u6a19 AC +1\uff08\u6700\u591a ' + o.k + ' \u5c64\uff09' + (o.ign ? '\uff1b\u758a\u6eff\u6642 5 \u79d2\u5167\u4f60\u7684\u7269\u7406\u50b7\u5bb3 +25%' : ''); },
    hit: function (a, o, c) { if (c.kind === 'magic') return; var n = acShred(c.tgt, 1, o.k); if (o.ign && n >= o.k) { var m = mk(c.tgt); if (!m.ground || m.ground < tk()) m.ground = tk() + 50; } },
    dmg: function (a, o, c) { var m = MK_.get(c.tgt); return o.ign && m && (m.ground || 0) > tk() && c.kind !== 'magic' ? 25 : 0; }
  });
  def('relic_orc_butcher', [{ th: 5 }, { th: 8 }, { th: 12 }, { th: 15, rush: 1 }], {
    t: function (o) { return '\u4e00\u822c\u602a HP \u4f4e\u65bc ' + o.th + '% \u6642\u76f4\u63a5\u65ac\u6bba' + (o.rush ? '\uff1b\u65ac\u6bba\u6642\u56de HP 5%' : ''); },
    hit: function (a, o, c) { var m = c.tgt; if (m.boss || !alive(m) || N(m.curHp) > N(m.hp) * o.th / 100) return; later(function () { if (alive(m)) { hit(m, N(m.curHp)); if (o.rush) heal(a, mhpOf(a) * 0.05); } }); }
  });
  def('relic_venom_fang', [{ k: 2 }, { k: 3 }, { k: 4 }, { k: 5, boom: 1.5 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 15% \u8b93\u76ee\u6a19\u4e2d\u6bd2\uff08\u6bcf\u5c64\u6bcf\u79d2\u4f60\u50b7\u5bb3\u7684 5%\uff0c8 \u79d2\uff0c\u6700\u591a ' + o.k + ' \u5c64\uff09' + (o.boom ? '\uff1b\u758a\u6eff\u6642\u5f15\u7206\u5269\u4e0b\u7684\u6bd2\u50b7 ×1.5' : ''); },
    hit: function (a, o, c) { if (!roll(15 * (M.relic_venom_fang._mul || 1))) return; var n = dot(c.tgt, a, 'venom', panel(a) * 0.05, 8, o.k); if (o.boom && n >= o.k) { var left = dotLeft(c.tgt, 'venom', a); clearDots(c.tgt, 'venom', a); hit(c.tgt, left * o.boom); pop('venom', '\u6bd2\u7206'); } }
  });
  def('relic_parrot_beak', [{ c: 5 }, { c: 8 }, { c: 12 }, { c: 15, all: 1 }], {
    t: function (o) { return '\u88ab\u9b54\u6cd5\u6253\u4e2d\u6642 ' + o.c + '% \u7528\u540c\u6a23\u7684\u529b\u91cf\u56de\u656c' + (o.all ? '\uff08\u6253\u5168\u9ad4\uff09' : ''); },
    taken: function (a, o, c) { if (c.kind !== 'magic' || !c.mob || !roll(o.c)) return c.dmg; var v = c.dmg; (o.all ? mobs() : [c.mob]).forEach(function (m) { later(function () { hit(m, v); }); }); pop('parrot', '\u6a21\u4eff'); return c.dmg; }
  });
  def('relic_pirate_scimitar', [{ c: 2 }, { c: 3, buff: 1 }, { c: 4, buff: 1 }, { c: 5, buff: 1, team: 1 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u6436\u91d1\u5e63\uff08\u90a3\u96bb\u602a\u91d1\u5e63\u7684 10%\uff09' + (o.buff ? '\uff0c\u4e26\u8b93' + (o.team ? '\u5168\u968a' : '\u4f60') + ' 5 \u79d2\u50b7\u5bb3 +10%' : ''); },
    hit: function (a, o, c) { if (!roll(o.c)) return; if (isPlayer(a)) a.gold = N(a.gold) + Math.floor((N(c.tgt.goldMin) + N(c.tgt.goldMax)) / 20); if (o.buff) { var s = S(a, 'pir'); s.until = tk() + 50; s.team = !!o.team; } },
    dmg: function (a) { return (S(a, 'pir').until || 0) > tk() ? 10 : 0; },
    team: function (a) { var s = S(a, 'pir'); return s.team && (s.until || 0) > tk() ? 10 : 0; }
  });
  def('relic_whirlwind_xbow', [{ c: 30, n: 1 }, { c: 40, n: 1 }, { c: 50, n: 2 }, { c: 100, n: 9, inc: 10 }], {
    t: function (o) { return o.n >= 9 ? '\u9060\u8ddd\u96e2\u653b\u64ca\u7a7f\u900f\u6240\u6709\u602a\uff0c\u6bcf\u7a7f\u904e\u4e00\u96bb +10%' : '\u9060\u8ddd\u96e2\u653b\u64ca ' + o.c + '% \u7a7f\u904e\u53bb\u6253\u5f8c\u9762 ' + o.n + ' \u96bb\uff0850% \u50b7\u5bb3\uff09'; },
    hit: function (a, o, c) { if (c.kind !== 'ranged' || !roll(o.c)) return; var l = others(c.tgt, o.n), v = c.v * 0.5; l.forEach(function (m, i) { later(function () { hit(m, v * (1 + (o.inc ? o.inc * (i + 1) / 100 : 0))); }); }); }
  });
  def('relic_modded_crossbow', [{ k: 10 }, { k: 8 }, { k: 5 }, { k: 5, all: 1 }], {
    t: function (o) { return '\u6bcf ' + o.k + ' \u4e0b\u63db\u4e00\u7a2e\u5f48\uff1a\u706b\uff08\u71c3\u71d2\uff09\u3001\u51b0\uff08\u653b\u901f\u8b8a\u6162\uff09\u3001\u6bd2\u3001\u7206\uff08\u7bc4\u570d 30%\uff09' + (o.all ? '\uff1b\u6bcf 60 \u79d2\u56db\u7a2e\u540c\u6642\u88dd\u586b 10 \u79d2' : ''); },
    hit: function (a, o, c) { if (c.kind === 'magic') return; var s = S(a, 'mod'); s.n = N(s.n) + 1; if (s.n % o.k === 0) s.b = (N(s.b) + 1) % 4; var all = o.all && ((s.allU || 0) > tk() || cd(s, 'all', 60) && (s.allU = tk() + 100)); var ks = all ? [0, 1, 2, 3] : [N(s.b)], m = c.tgt, v = c.v; ks.forEach(function (k) { if (k === 0) dot(m, a, 'mburn', v * 0.1, 3, 1); else if (k === 1) { try { RA().status(m, 'attackSlow', 3, 0.2); } catch (e) {} } else if (k === 2) dot(m, a, 'mpoi', v * 0.08, 5, 1); else others(m, 3).forEach(function (x) { later(function () { hit(x, v * 0.3); }); }); }); }
  });
  def('relic_handy_quiver', [{ k: 10 }, { k: 8 }, { k: 5 }, { k: 5, jump: 1 }], {
    t: function (o) { return '\u6bcf ' + o.k + ' \u7bad\u4e00\u767c\u8ffd\u8e64\u7bad\uff08\u518d\u6253\u4e00\u6b21 100%\uff09' + (o.jump ? '\uff0c\u8ffd\u8e64\u7bad\u6703\u518d\u8df3\u5230\u7b2c\u4e8c\u96bb' : ''); },
    hit: function (a, o, c) { if (c.kind !== 'ranged') return; var s = S(a, 'quiv'); s.n = N(s.n) + 1; if (s.n < o.k) return; s.n = 0; var v = c.v, m = c.tgt; later(function () { hit(m, v); if (o.jump) { var nx = nearest(m); if (nx) hit(nx, v); } }); }
  });
  def('relic_yuka_quiver', [{ p: 0.5, k: 10 }, { p: 1, k: 20 }, { p: 1, k: 30 }, { p: 1, k: 30, keep: 1 }], {
    t: function (o) { return '\u9023\u7e8c\u6253\u540c\u4e00\u76ee\u6a19\uff0c\u6bcf\u4e0b\u50b7\u5bb3 +' + o.p + '%\uff08\u6700\u591a ' + o.k + '%\uff09' + (o.keep ? '\uff1b\u63db\u76ee\u6a19\u6642\u4fdd\u7559\u4e00\u534a' : ''); },
    dmg: function (a, o, c) { var s = S(a, 'yuka'); if (s.t === c.tgt) s.v = Math.min(o.k, N(s.v) + o.p); else { s.t = c.tgt; s.v = o.keep ? N(s.v) / 2 : 0; } return s.v; }
  });
  def('relic_bk_lance', [{ x: 50, d: 0.5 }, { x: 100, d: 0.5 }, { x: 150, d: 1 }, { x: 200, d: 1, chain: 1 }], {
    t: function (o) { return '\u6bcf\u5834\u7b2c\u4e00\u64ca\u5fc5\u5b9a\u6688\u7729 ' + o.d + ' \u79d2\uff0c\u50b7\u5bb3 +' + o.x + '%' + (o.chain ? '\uff1b\u6253\u5012\u76ee\u6a19\u5f8c\u5c0d\u4e0b\u4e00\u96bb\u518d\u885d\u92d2\uff08\u51b7\u537b 5 \u79d2\uff09' : ''); },
    dmg: function (a, o, c) { var s = S(a, 'lance'); if (c.kind === 'magic') return 0; if (!s.used) { s.used = 1; stat(c.tgt, 'stun', o.d); pop('lance', '\u885d\u92d2'); return o.x; } return 0; },
    tick: function (a, o, c) { if (!c.fight) S(a, 'lance').used = 0; },
    kill: function (a, o) { if (o.chain && cd(S(a, 'lance'), 'c', 5)) S(a, 'lance').used = 0; }
  });
  def('relic_powder_arrow', [{ c: 5, p: 30 }, { c: 8, p: 40 }, { c: 12, p: 50 }, { c: 15, p: 50, fire: 10 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u7206\u70b8\uff0c\u5468\u570d\u53d7\u5230 ' + o.p + '% \u50b7\u5bb3' + (o.fire ? '\uff0c\u4e26\u71d2 3 \u79d2\uff08\u6bcf\u79d2 10%\uff09' : ''); },
    hit: function (a, o, c) { if (c.kind === 'magic' || !roll(o.c)) return; var v = c.v * o.p / 100, m = c.tgt; mobs().forEach(function (x) { if (x !== m) later(function () { hit(x, v); }); if (o.fire) dot(x, a, 'powder', c.v * 0.1, 3, 1); }); }
  });
  def('relic_elmore_greatsword', [{ p: 1, k: 10 }, { p: 1, k: 20 }, { p: 2, k: 30 }, { p: 2, k: 30, fall: 1 }], {
    t: function (o) { return '\u6230\u9b25\u6bcf 10 \u79d2 +' + o.p + '% \u50b7\u5bb3\uff08\u6700\u591a ' + o.k + '%\uff0c\u63db\u5730\u5716\u6b78\u96f6\uff09' + (o.fall ? '\uff1b\u968a\u53cb\u5012\u4e0b\u6642\u76f4\u63a5\u758a\u6eff' : ''); },
    tick: function (a, o, c) { var s = S(a, 'elm'), mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; s.v = 0; } if (c.fight && tk() % 100 === 0) s.v = Math.min(o.k, N(s.v) + o.p); if (o.fall && GiranPartyView.combatAllies(P()).some(function (x) { return x && x._downed; })) s.v = o.k; },
    dmg: function (a) { return N(S(a, 'elm').v); }
  });
  
  def('relic_mushroom_cap', [{ c: 3, d: 1 }, { c: 5, d: 2 }, { c: 8, d: 2 }, { c: 10, d: 2, wake: 1 }], {
    t: function (o) { return '\u88ab\u6253\u6642 ' + o.c + '% \u8b93\u653b\u64ca\u8005\u7761 ' + o.d + ' \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09' + (o.wake ? '\uff1b\u53eb\u9192\u90a3\u4e00\u4e0b\u50b7\u5bb3 ×2' : ''); },
    taken: function (a, o, c) { if (!c.mob || !roll(o.c)) return c.dmg; if (stat(c.mob, 'sleep', o.d) && o.wake) mk(c.mob).wake = 1; return c.dmg; },
    dmg: function (a, o, c) { var m = MK_.get(c.tgt); if (m && m.wake && c.tgt.st && c.tgt.st.sleep > 0) { m.wake = 0; return 100; } return 0; }
  });
  def('relic_gnomeearth_tshirt', [{ p: 5 }, { p: 10 }, { p: 15 }, { p: 15, root: 1 }], {
    t: function (o) { return '\u653b\u64ca\u4f60\u7684\u602a\u653b\u901f \u2212' + o.p + '%\uff083 \u79d2\uff09' + (o.root ? '\uff1b\u758a 3 \u6b21\u5b9a\u8eab 2 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09' : ''); },
    taken: function (a, o, c) { if (!c.mob) return c.dmg; try { RA().status(c.mob, 'attackSlow', 3, o.p / 100); } catch (e) {} if (o.root) { var m = mk(c.mob); m.mud = N(m.mud) + 1; if (m.mud >= 3) { m.mud = 0; stat(c.mob, 'stun', 2); } } return c.dmg; }
  });
  def('relic_wolf_shawl', [{ p: 0.5 }, { p: 1 }, { p: 1.5 }, { p: 1.5, full: 5 }], {
    t: function (o) { return '\u968a\u4f0d\u6bcf\u591a\u4e00\u4eba\uff0c\u5168\u968a\u50b7\u5bb3 +' + o.p + '%' + (o.full ? '\uff1b\u6eff 8 \u4eba\u518d +5%' : ''); },
    team: function (a, o) { var n = party().length; return o.p * Math.max(0, n - 1) + (o.full && n >= 8 ? 5 : 0); }
  });
  def('relic_dwarf_sheet', [{ sh: 0 }, { sh: 10 }, { sh: 20 }, { sh: 20, exp: 3 }], {
    t: function (o) { return '\u63db\u5730\u5716\u5f8c\u7b2c\u4e00\u5834\u6230\u9b25 HP\u3001MP \u5168\u6eff' + (o.sh ? '\u4e26\u6709\u8b77\u76fe\uff08\u6700\u5927 HP ' + o.sh + '%\uff09' : '') + (o.exp ? '\uff1b\u9023\u7e8c\u639b\u7db2 1 \u5c0f\u6642\u5f8c\u5168\u968a\u7d93\u9a57 +3%' : ''); },
    tick: function (a, o, c) { var s = S(a, 'sheet'), mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; s.done = 0; } if (c.fight && !s.done) { s.done = 1; if (isPlayer(a)) { a.hp = a.mhp; a.mp = a.mmp; } else { a.curHp = a.mhp; } if (o.sh) shield(a, mhpOf(a) * o.sh / 100, o.sh); } }
  });
  def('relic_bear_fishbone', [{ x: 1.2 }, { x: 1.3 }, { x: 1.5 }, { x: 1.5, cut: 20 }], {
    t: function (o) { return '\u559d\u6cbb\u7652\u85e5\u6c34\u56de\u5fa9 ×' + o.x + (o.cut ? '\uff1b\u559d\u85e5\u6c34\u5f8c 3 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%' : ''); },
    potion: function (a, o, c) { heal(a, c.est * (o.x - 1)); if (o.cut) S(a, 'fish').until = tk() + 30; },
    cut: function (a, o) { return o.cut && (S(a, 'fish').until || 0) > tk() ? o.cut : 0; }
  });
  def('relic_eye_crystal', [{ p: 5 }, { p: 8 }, { p: 12 }, { p: 15, team: 1 }], {
    t: function (o) { return '\u6253\u524b\u5236\u5c6c\u6027\uff08\u4f60\u7684\u653b\u64ca\u5c6c\u6027\u524b\u5236\u5c0d\u65b9\uff09\u6642\u50b7\u5bb3 +' + o.p + '%' + (o.team ? '\uff1b\u5168\u968a\u540c\u4eab' : ''); },
    weak: function (a, m) { try { var r = W.AFK_RELIC_RUNTIME; var w = a && a.eq && a.eq.wpn, e = (w && typeof getWpnEle === 'function' ? getWpnEle(w, DB.items[w.id], a) : null) || 'none';     return r && r.api && e !== 'none' && r.api.weakTo(m, e); } catch (e2) { return false; } },
    dmg: function (a, o, c) { return M.relic_eye_crystal.weak(a, c.tgt) ? o.p : 0; },
    team: function (a, o, c) { return o.team && c && c.tgt && M.relic_eye_crystal.weak(a, c.tgt) ? o.p : 0; }
  });
  def('relic_monsterhand_skin', [{ c: 2 }, { c: 3 }, { c: 4 }, { c: 5, x: 2 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u5077\u8d70\u529b\u91cf\uff1a' + (o.x ? 10 : 5) + ' \u79d2\u50b7\u5bb3 +10%\u3001\u76ee\u6a19\u50b7\u5bb3 \u221210%'; },
    hit: function (a, o, c) { if (!roll(o.c)) return; S(a, 'hand').until = tk() + (o.x ? 100 : 50); try { RA().status(c.tgt, 'directDamageDown', o.x ? 10 : 5, 0.1); } catch (e) {} },
    dmg: function (a) { return (S(a, 'hand').until || 0) > tk() ? 10 : 0; }
  });
  def('relic_croc_tshirt', [{ c: 10 }, { c: 15 }, { c: 20, ct: 100 }, { c: 30, ct: 100, team: 1 }], {
    t: function (o) { return '\u88ab\u63a7\u5236\u6642 ' + o.c + '% \u7acb\u523b\u6399\u812b' + (o.ct ? '\u4e26\u53cd\u64ca\uff08\u4f60\u50b7\u5bb3\u7684 100%\uff09' : '') + (o.team ? '\uff1b\u6399\u812b\u6642\u5168\u968a 3 \u79d2\u4e0d\u53d7\u63a7\u5236' : ''); },
    tick: function (a, o) { var s = a.statuses || a.st; if (!s || tk() % 3) return; if ((s.stun > 0 || s.freeze > 0 || s.stone > 0 || s.paralyze > 0 || s.sleep > 0) && roll(o.c)) { cleanse(a, 5); if (o.ct) { var tg = target(); if (tg) hit(tg, panel(a)); } if (o.team) party().forEach(function (x) { S(x, 'croc').imm = tk() + 30; }); pop('croct', '\u6399\u812b'); } },
    resist: function (a, o, k) { return HARD[k] && (S(a, 'croc').imm || 0) > tk(); }
  });
  def('relic_orcmage_cloth', [{ p: 2 }, { p: 3 }, { p: 5 }, { p: 5, x: 3 }], {
    t: function (o) { return '\u5bb4\u6703\uff1a\u5168\u968a\u50b7\u5bb3 +' + o.p + '%' + (o.x ? '\uff1b\u8eab\u4e0a\u6709\u589e\u76ca\u85e5\u6c34\u6642\u518d +3%' : ''); },
    team: function (a, o) { var add = o.p; if (o.x) { try { var b = P().buffs || {}; if (Object.keys(b).some(function (k) { return /haste|brave|elf|wis|potion|sk_haste/.test(k) && b[k] > 0; })) add += o.x; } catch (e) {} } return add; }
  });
  def('relic_roach_shell', [{ cd: 300 }, { cd: 240 }, { cd: 180 }, { cd: 120, h: 50 }], {
    t: function (o) { return '\u53d7\u5230\u81f4\u547d\u50b7\u6642\u4fdd\u4f4f 1 HP\uff08\u51b7\u537b ' + o.cd + ' \u79d2\uff09' + (o.h ? '\uff1b\u4e4b\u5f8c 3 \u79d2\u56de HP 50%' : ''); },
    death: function (a, o) { var s = S(a, 'roach'); if (!cd(s, 'u', o.cd)) return false; a.hp = 1; if (o.h) s.hu = tk() + 30; pop('roach', '\u6253\u4e0d\u6b7b'); return true; },
    tick: function (a, o) { var s = S(a, 'roach'); if ((s.hu || 0) > tk()) heal(a, mhpOf(a) * 0.5 / 30); }
  });
  def('relic_ungoliant_plate', [{ c: 3 }, { c: 5 }, { c: 8 }, { c: 10, p: 15 }], {
    t: function (o) { return '\u653b\u64ca\u4f60\u7684\u602a ' + o.c + '% \u88ab\u9ecf\u4f4f\uff08\u653b\u901f\u8b8a\u6162 3 \u79d2\uff09' + (o.p ? '\uff1b\u88ab\u9ecf\u4f4f\u7684\u602a\u53d7\u5230\u50b7\u5bb3 +15%' : ''); },
    taken: function (a, o, c) { if (!c.mob || !roll(o.c)) return c.dmg; try { RA().status(c.mob, 'attackSlow', 3, 0.3); } catch (e) {} if (o.p) vuln(c.mob, 'web', o.p, 3); return c.dmg; }
  });
  def('relic_darkremnant_boots', [{ p: 3 }, { p: 5 }, { p: 8 }, { p: 10, ult: 1 }], {
    t: function (o) { return '\u50ad\u5175\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%' + (o.ult ? '\uff1b\u50ad\u5175\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%' : ''); },
    allyDmg: function (a, o) { return o.p; }, allyCut: function (a, o) { return o.ult ? 10 : 0; }
  });
  def('relic_wornout_underwear', [{ k: 200, m: 5 }, { k: 150, m: 10 }, { k: 100, m: 15 }, { k: 100, m: 20, team: 1 }], {
    t: function (o) { return '\u9019\u5f35\u5730\u5716\u6bcf\u6253\u5012 ' + o.k + ' \u96bb\u602a +1% \u50b7\u5bb3\uff08\u6700\u591a ' + o.m + '%\uff09' + (o.team ? '\uff1b\u758a\u6eff\u6642\u5168\u968a\u540c\u4eab' : ''); },
    kill: function (a, o) { var s = S(a, 'vet'), mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; s.n = 0; } s.n = N(s.n) + 1; },
    dmg: function (a, o) { var s = S(a, 'vet'); return Math.min(o.m, Math.floor(N(s.n) / o.k)); },
    team: function (a, o) { var s = S(a, 'vet'); return o.team && Math.floor(N(s.n) / o.k) >= o.m ? o.m : 0; }
  });
  def('relic_blackmage_pants', [{ p: 3 }, { p: 5 }, { p: 8 }, { p: 10, free: 5 }], {
    t: function (o) { return '\u65bd\u653e\u7684\u9b54\u6cd5 MP \u6d88\u8017 \u2212' + o.p + '%' + (o.free ? '\uff1b\u6bcf 5 \u500b\u9b54\u6cd5\u6709 1 \u500b\u4e0d\u8017 MP' : ''); },
    mpCost: function (a, o) { var s = S(a, 'bmp'); s.n = N(s.n) + 1; if (o.free && s.n % o.free === 0) return 100; return o.p; }
  });
  def('relic_shapeshifter_underwear', [{ p: 5 }, { p: 8 }, { p: 12 }, { p: 15, swap: 1 }], {
    t: function (o) { return '\u8b8a\u8eab\u4e2d\u9020\u6210\u7684\u50b7\u5bb3 +' + o.p + '%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.p + '%' + (o.swap ? '\uff1b\u8b8a\u8eab\u4e2d\u6bcf 30 \u79d2\u56de HP 10%' : ''); },
    poly: function (a) { return !!(a && (a.poly || a.morph || a.polyId || (a.buffs && Object.keys(a.buffs).some(function (k) { return /^poly|morph/.test(k) && a.buffs[k] > 0; })))); },
    dmg: function (a, o) { return M.relic_shapeshifter_underwear.poly(a) ? o.p : 0; }, cut: function (a, o) { return M.relic_shapeshifter_underwear.poly(a) ? o.p : 0; },
    tick: function (a, o) { if (o.swap && M.relic_shapeshifter_underwear.poly(a) && cd(S(a, 'shape'), 'h', 30)) heal(a, mhpOf(a) * 0.1); }
  });
  def('relic_charm_heart', [{ c: 1, d: 3 }, { c: 2, d: 3 }, { c: 3, d: 5 }, { c: 3, d: 5, h: 3 }], {
    t: function (o) { return '\u547d\u4e2d\u6642 ' + o.c + '% \u8b93\u4e00\u822c\u602a\u5e6b\u4f60\u6253 ' + o.d + ' \u79d2' + (o.h ? '\uff1b\u88ab\u9b45\u60d1\u7684\u602a\u5012\u4e0b\u6642\u5168\u968a\u56de HP 3%' : ''); },
    hit: function (a, o, c) { if (c.tgt.boss || !roll(o.c)) return; var m = mk(c.tgt); m.charm = tk() + o.d * 10; m.charmA = a; stat(c.tgt, 'confuse', o.d); },
    tick: function (a, o) { if (tk() % 10) return; mobs().forEach(function (m) { var k = MK_.get(m); if (k && k.charmA === a && (k.charm || 0) > tk()) { var nx = nearest(m); if (nx) hit(nx, N(m.lv) * 5); } }); },
    kill: function (a, o, c) { var k = MK_.get(c.m); if (o.h && k && k.charmA === a && (k.charm || 0) > tk()) party().forEach(function (x) { heal(x, mhpOf(x) * 0.03); }); }
  });
  def('relic_lycan_swiftlegs', [{ p: 10 }, { p: 20 }, { p: 30 }, { p: 30, exp: 1 }], {
    t: function (o) { return '\u63db\u5730\u5716\u5f8c\u7b2c\u4e00\u5834\u6230\u9b25 5 \u79d2\u5167\u50b7\u5bb3 +' + o.p + '%' + (o.exp ? '\uff0c\u9019\u6bb5\u6642\u9593\u6253\u5012\u7684\u602a\u591a\u7d66\u4e00\u6b21\u7d93\u9a57' : ''); },
    tick: function (a, o, c) { var s = S(a, 'lyc'), mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; s.done = 0; } if (c.fight && !s.done) { s.done = 1; s.until = tk() + 50; } },
    dmg: function (a, o) { return (S(a, 'lyc').until || 0) > tk() ? o.p : 0; },
    kill: function (a, o, c) { if (o.exp && isPlayer(a) && (S(a, 'lyc').until || 0) > tk()) { try { gainExp(N(c.m.exp)); } catch (e) {} } }
  });
  def('relic_redscorpion_ring', [{ c: 5, p: 10 }, { c: 8, p: 10 }, { c: 12, p: 10 }, { c: 15, p: 10, back: 10 }], {
    t: function (o) { return '\u88ab\u8fd1\u6230\u653b\u64ca\u6642 ' + o.c + '% \u8b93\u653b\u64ca\u8005\u4e2d\u6bd2\uff08\u6bcf\u79d2\u4f60\u50b7\u5bb3\u7684 10%\uff0c5 \u79d2\uff09' + (o.back ? '\uff1b\u4e2d\u6bd2\u7684\u602a\u6253\u4f60\u6642\u56de\u4f60\u90a3\u4e00\u4e0b 10% HP' : ''); },
    taken: function (a, o, c) { if (!c.mob) return c.dmg; if (o.back && dotLayers(c.mob, 'scorp', a)) heal(a, c.dmg * 0.1); if (c.kind === 'phys' && !c.mob.ranged && roll(o.c)) dot(c.mob, a, 'scorp', panel(a) * o.p / 100, 5, 1); return c.dmg; }
  });
  def('relic_griffin_feather', [{ c: 20, p: 60 }, { c: 30, p: 60 }, { c: 40, p: 80 }, { c: 50, p: 100, crit: 1 }], {
    t: function (o) { return '\u8ff4\u907f\u5f8c ' + o.c + '% \u53cd\u64ca\uff08\u4f60\u50b7\u5bb3\u7684 ' + o.p + '%\uff09' + (o.crit ? '\uff0c\u53cd\u64ca\u50b7\u5bb3 ×1.5' : ''); },
    evade: function (a, o, c) { if (!c.mob || !roll(o.c)) return; hit(c.mob, panel(a) * o.p / 100 * (o.crit ? 1.5 : 1)); }
  });
  def('relic_rabbit_foot', [{ c: 5 }, { c: 10 }, { c: 15 }, { c: 25, drop: 1 }], {
    t: function (o) { return '\u53d7\u5230\u81f4\u547d\u50b7\u6642 ' + o.c + '% \u514d\u6b7b\uff08\u51b7\u537b 60 \u79d2\uff09' + (o.drop ? '\uff1b\u514d\u6b7b\u5f8c 5 \u79d2\u5167\u6253\u5012\u7684\u602a\u591a\u5224\u5b9a\u4e00\u6b21\u6389\u5bf6' : ''); },
    death: function (a, o) { var s = S(a, 'rab'); if (!roll(o.c) || !cd(s, 'u', 60)) return false; a.hp = 1; if (o.drop) s.until = tk() + 50; pop('rab', '\u5e78\u904b\uff01'); return true; }
  });
  def('relic_sr_akaoni_pants', [{ t: 40, p: 5 }, { t: 30, p: 8 }, { t: 20, p: 10 }, { t: 20, p: 10, ls: 5 }], {
    t: function (o) { return '\u6bcf ' + o.t + ' \u79d2\u865f\u4ee4\uff1a\u5168\u968a 5 \u79d2\u50b7\u5bb3 +' + o.p + '%' + (o.ls ? '\uff0c\u671f\u9593\u6253\u4e2d\u56de HP\uff08\u50b7\u5bb3\u7684 5%\uff09' : ''); },
    tick: function (a, o, c) { if (c.fight && cd(S(a, 'aka'), 'c', o.t)) { S(a, 'aka').until = tk() + 50; pop('aka', '\u9b3c\u795e\u865f\u4ee4'); } },
    team: function (a, o) { return (S(a, 'aka').until || 0) > tk() ? o.p : 0; },
    teamHit: function (a, o, who, c) { if (o.ls && (S(a, 'aka').until || 0) > tk()) heal(who, c.v * o.ls / 100); }
  });
  
  var HUNTER_ITEM = { relic_drake_pawprint: '\u9f8d', relic_sr_neck_scarf: '\u5996\u602a' };
  
  def('relic_boss_recruit', [{ p: 1, k: 5 }, { p: 1, k: 10 }, { p: 1, k: 15 }, { p: 1, k: 20, keep: 1 }], {
    t: function (o) { return '\u968a\u4f0d\u6253\u5012\u7684\u602a\u90fd\u7b97\u9032\u4f60\u7684\u9023\u6bba\uff1b\u6bcf 50 \u9023\u6bba\u5168\u968a\u50b7\u5bb3 +1%\uff08\u6700\u591a ' + o.k + '%\uff09' + (o.keep ? '\uff1b\u63db\u5730\u5716\u4e0d\u6b78\u96f6\uff08\u5012\u4e0b\u624d\u6b78\u96f6\uff09' : ''); },
    kill: function (a, o) { var s = S(a, 'rec'); s.n = N(s.n) + 1; },
    tick: function (a, o) { var s = S(a, 'rec'), mp = String(mapState.current || ''); if (isPlayer(a) && a.dead) s.n = 0; if (s.map !== mp) { s.map = mp; if (!o.keep) s.n = 0; } },
    team: function (a, o) { return Math.min(o.k, Math.floor(N(S(a, 'rec').n) / 50)); }
  });
  def('relic_boss_gate', [{ p: 25 }, { p: 25 }, { p: 35 }, { p: 40, x: 15 }], {
    t: function (o) { return '\u982d\u76ee\u65bd\u653e\u9b54\u6cd5\u6642\u81ea\u52d5\u8209\u76fe\uff0c\u5168\u968a\u53d7\u5230\u90a3\u4e00\u4e0b \u2212' + o.p + '%\uff08\u51b7\u537b 30 \u79d2\uff09' + (o.x ? '\uff1b\u8209\u76fe\u6210\u529f\u6642\u982d\u76ee 3 \u79d2\u53d7\u5230\u50b7\u5bb3 +15%' : ''); },
    teamTaken: function (a, o, who, c) { if (!c.mob || !c.mob.boss || c.kind !== 'magic') return c.dmg; var s = S(a, 'gate2'); if ((s.until || 0) <= tk()) { if (!cd(s, 'u', 30)) return c.dmg; s.until = tk() + 5; if (o.x) vuln(c.mob, 'gate2', o.x, 3); pop('gate2', '\u8209\u76fe'); } return c.dmg * (1 - o.p / 100); }
  });
  def('relic_fill_b27', [{ p: 50 }, { p: 50 }, { p: 70 }, { p: 100, boss: 1 }], {
    t: function (o) { return '\u683c\u64cb\u5f8c\u4e0b\u4e00\u62f3\u628a\u76ee\u6a19\u6253\u98db\uff08\u5ef6\u5f8c 2 \u79d2\uff09\uff0c\u649e\u5230\u65c1\u908a\u7684\u602a\u9020\u6210 ' + o.p + '%' + (o.boss ? '\uff1b\u982d\u76ee\u4e5f\u6703\u88ab\u6253\u65b7\uff08\u51b7\u537b 20 \u79d2\uff09' : ''); },
    block: function (a, o) { S(a, 'fist').ready = 1; },
    hit: function (a, o, c) { var s = S(a, 'fist'); if (!s.ready || c.kind === 'magic') return; s.ready = 0; var m = c.tgt; if (!m.boss || (o.boss && cd(s, 'b', 20))) m._atkCd = N(m._atkCd) + 20; var nx = nearest(m); if (nx) hit(nx, c.v * o.p / 100); }
  });
  

  
  var EFAM = { fireball: 'spell', flame: 'spell', thunder: 'spell', earthquake: 'spell', vampire: 'spell', firestorm: 'spell', collapse: 'spell', stun: 'status', freeze: 'status', slow: 'status', silence: 'status', stone: 'status', broken: 'status', disease: 'status', poison: 'poison', mend: 'mend', spines: 'spines', bastion: 'spines', mirror: 'mirror', purify: 'purify', coldguard: 'purify', rebirth: 'purify', spirit: 'spirit', stormguard: 'spirit', flameguard: 'guard', emberguard: 'guard' };
  var ST_OF = { stun: 'stun', freeze: 'freeze', slow: 'slow', silence: 'silence', stone: 'stone', broken: 'attackSlow', disease: 'healReduction' };
  var ECHO = {
    spell: { v: [{ e: 30 }, { e: 40, trace: 1 }, { e: 40, trace: 1, up: 6 }, { e: 40, trace: 1, up: 6, lord: 60 }],
      t: function (o, d) { return '\u539f\u672c\u7684\u653b\u64ca\u65bd\u6cd5\u89f8\u767c\u5f8c 1 \u79d2\u518d\u97ff\u4e00\u6b21\uff08' + o.e + '% \u50b7\u5bb3\uff09' + (o.trace ? '\uff1b\u7559\u4e0b 3 \u79d2\u5c6c\u6027\u75d5\u8de1\uff08\u707c\u71d2\uff0f\u611f\u96fb\uff0f\u88c2\u5730\uff0f\u8840\u9727\uff09' : '') + (o.up ? '\uff1b\u6bcf\u89f8\u767c ' + o.up + ' \u6b21\u6539\u653e\u4e00\u6b21\u5f37\u529b\u7248\uff08\u6253\u5168\u9ad4\uff09' : '') + (o.lord ? '\uff1b\u6bcf ' + o.lord + ' \u79d2\u539f\u4e3b\u7684\u5e7b\u5f71\u73fe\u8eab\uff0c\u5c0d\u5168\u9ad4\u65bd\u653e\u4e00\u6b21\uff08\u4f60\u50b7\u5bb3\u7684 300%\uff09' : ''); },
      hit: function (a, o, c, d) { var rate = (d.procSkill2 && d.procSkill2.rate) || 5; if (!roll(rate)) return; var m = c.tgt, v = c.v, s = S(a, 'ec_' + d._b); later(function () { hit(m, v * o.e / 100); }, 1000); if (o.trace) { var k = d.relicEffectKey; if (/fire|flame|firestorm/.test(k)) dot(m, a, 'trace', v * 0.2, 3, 1); else if (k === 'thunder') vuln(m, 'tr_' + d._b, 20, 3); else if (/earth|collapse/.test(k)) { try { RA().status(m, 'attackSlow', 3, 0.2); } catch (e) {} } else heal(a, v * 0.1); } if (o.up) { s.n = N(s.n) + 1; if (s.n >= o.up) { s.n = 0; mobs().forEach(function (x) { later(function () { hit(x, v); }); }); pop('ecup', '\u5f37\u529b\u65bd\u6cd5'); } } if (o.lord && cd(s, 'lord', o.lord)) { var pv = panel(a) * 3; mobs().forEach(function (x) { hit(x, pv); }); pop('eclord', (DB.mobs[d.relicSourceId] || {}).n || '\u539f\u4e3b'); } } },
    status: { v: [{ p: 8 }, { p: 12, sp: 25 }, { p: 12, sp: 35, ex: 3 }, { p: 12, sp: 35, ex: 4, boss: 1 }],
      t: function (o) { return '\u539f\u672c\u7684\u7570\u5e38\u89f8\u767c\u6642\uff0c\u76ee\u6a19 6 \u79d2\u53d7\u5230\u4f60\u7684\u50b7\u5bb3 +' + o.p + '%' + (o.sp ? '\uff1b' + o.sp + '% \u540c\u6642\u50b3\u7d66\u65c1\u908a 1 \u96bb' : '') + (o.ex ? '\uff1b\u6253\u4e2d\u9019\u500b\u76ee\u6a19\u6642 10% \u8ffd\u52a0\u5b83\u6700\u5927 HP ' + o.ex + '%\uff08\u982d\u76ee 0.3%\uff09' : '') + (o.boss ? '\uff1b\u982d\u76ee\u4e5f\u6703\u88ab\u77ed\u66ab\u6253\u65b7\uff08\u540c\u4e00\u982d\u76ee 10 \u79d2\u4e00\u6b21\uff09' : ''); },
      hit: function (a, o, c, d) { var rate = (d.procStatusSkill && d.procStatusSkill.rate) || 3, m = c.tgt, k = ST_OF[d.relicEffectKey] || 'slow', mm = mk(m); if (roll(rate)) { vuln(m, 'es_' + d._b, o.p, 6); mm.esA = a; mm.esU = tk() + 60; if (o.sp && roll(o.sp)) { var nx = nearest(m); if (nx) stat(nx, k, 2); } if (o.boss && m.boss) bossDelay(m); } if (o.ex && mm.esA === a && (mm.esU || 0) > tk() && roll(10)) { var v = N(m.hp) * (m.boss ? 0.003 : o.ex / 100); later(function () { hit(m, v); }); } } },
    poison: { v: [{ k: 2 }, { k: 3, fog: 1 }, { k: 3, fog: 1, cor: 50 }, { k: 3, fog: 1, cor: 50, boom: 1.5 }],
      t: function (o) { return '\u4e2d\u6bd2\u53ef\u758a ' + o.k + ' \u5c64\uff08\u6bcf\u5c64\u6bcf\u79d2\u4f60\u50b7\u5bb3\u7684 4%\uff09' + (o.fog ? '\uff1b\u4e2d\u6bd2\u7684\u602a\u5012\u4e0b\u6642\u70b8\u51fa\u6bd2\u9727' : '') + (o.cor ? '\uff1b\u4e2d\u6bd2\u7684\u602a\u53d7\u5230\u7684\u6cbb\u7642 \u221250%\u3001AC +10' : '') + (o.boom ? '\uff1b\u758a\u6eff\u6642\u5f15\u7206\u5269\u4e0b\u7684\u6bd2\u50b7 ×1.5' : ''); },
      hit: function (a, o, c, d) { var rate = (d.procPoison && d.procPoison.rate) || 10; if (!roll(rate)) return; var m = c.tgt, n = dot(m, a, 'ep_' + d._b, panel(a) * 0.04, 8, o.k); if (o.cor) { try { RA().status(m, 'healReduction', 8, 0.5); } catch (e) {} acShred(m, 10, 10); } if (o.boom && n >= o.k) { var left = dotLeft(m, 'ep_' + d._b, a); clearDots(m, 'ep_' + d._b, a); hit(m, left * o.boom); } },
      kill: function (a, o, c, d) { if (o.fog && dotLayers(c.m, 'ep_' + d._b, a)) mobs().forEach(function (m) { dot(m, a, 'ep_' + d._b, panel(a) * 0.04, 8, o.k); }); } },
    mend: { v: [{ sh: 10 }, { sh: 10, cl: 1 }, { sh: 10, cl: 1, sh2: 1 }, { sh: 15, cl: 1, sh2: 1, last: 1 }],
      t: function (o) { return '\u539f\u672c\u7684\u53d7\u50b7\u56de\u8840\u89f8\u767c\u6642\uff0c\u591a\u4e00\u5c64\u8b77\u76fe\uff08\u6700\u5927 HP ' + o.sh + '%\uff09' + (o.cl ? '\u4e26\u89e3\u9664\u4e00\u500b\u7570\u5e38' : '') + (o.sh2 ? '\uff1bHP \u6700\u4f4e\u7684\u968a\u53cb\u56de\u6700\u5927 HP 5%' : '') + (o.last ? '\uff1bHP \u4f4e\u65bc 20% \u6642\u5fc5\u5b9a\u89f8\u767c\u4e26 2 \u79d2\u4e0d\u53d7\u50b7\u5bb3\uff08\u51b7\u537b 90 \u79d2\uff09' : ''); },
      taken: function (a, o, c, d) { var s = S(a, 'em_' + d._b), cdS = N(d.onDmgHealCd) || 5, low = o.last && hpOf(a) - c.dmg < mhpOf(a) * 0.2; if (low && cd(s, 'last', 90)) { s.inv = tk() + 20; pop('emlast', '\u6700\u5f8c\u4e00\u53e3\u6c23'); } if ((s.inv || 0) > tk()) return 0; if (!cd(s, 'u', cdS)) return c.dmg; shield(a, mhpOf(a) * o.sh / 100, o.sh); if (o.cl) cleanse(a, 1); if (o.sh2) { var l = lowest(); if (l) heal(l, mhpOf(l) * 0.05); } return c.dmg; } },
    spines: { v: [{ k: 10, p: 50 }, { k: 10, p: 50, back: 2 }, { k: 10, p: 50, back: 2, net: 1 }, { k: 10, p: 50, back: 2, net: 1, wall: 1 }],
      t: function (o) { return '\u88ab\u6253\u4e00\u4e0b\u7d2f\u7a4d 1 \u5c64\u6012\u523a\uff08\u6700\u591a ' + o.k + '\uff09\uff0c\u6eff\u5c64\u4e0b\u4e00\u64ca\u8ffd\u52a0\u7d2f\u7a4d\u53d7\u50b7\u91cf\u7684 ' + o.p + '%' + (o.back ? '\uff1b\u540c\u6642\u88ab 3 \u96bb\u4ee5\u4e0a\u7684\u602a\u570d\u4f4f\u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%' : '') + (o.net ? '\uff1b\u53cd\u50b7\u6253\u6240\u6709\u653b\u64ca\u4f60\u7684\u602a' : '') + (o.wall ? '\uff1b\u53d7\u5230\u81f4\u547d\u50b7\u6642\u4fdd\u4f4f 1 HP \u4e26\u628a\u90a3\u4e00\u4e0b\u5168\u90e8\u53cd\u5f48\uff08\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09' : ''); },
      taken: function (a, o, c, d) { var s = S(a, 'esp_' + d._b); s.n = Math.min(o.k, N(s.n) + 1); s.acc = N(s.acc) + c.dmg; var dmg = c.dmg; if (o.back && mobs().length >= 3) dmg *= 0.85; if (o.net && c.mob && d.thorns) mobs().forEach(function (m) { if (m !== c.mob) hit(m, c.dmg * N(d.thorns) / 100); }); if (o.wall && dmg >= hpOf(a)) { var mp = String(mapState.current || ''); if (s.map !== mp) { s.map = mp; if (c.mob) hit(c.mob, c.dmg); return Math.max(0, hpOf(a) - 1); } } return dmg; },
      hit: function (a, o, c, d) { var s = S(a, 'esp_' + d._b); if (N(s.n) >= o.k) { var v = N(s.acc) * o.p / 100; s.n = 0; s.acc = 0; later(function () { hit(c.tgt, v); }); } } },
    mirror: { v: [{ mg: 1 }, { mg: 1, half: 1 }, { mg: 1, half: 1, clone: 8 }, { mg: 1, half: 1, clone: 8, perf: 30 }],
      t: function (o) { return '\u9b54\u6cd5\u50b7\u5bb3\u4e5f\u80fd\u53cd\u5f48' + (o.half ? '\uff1b\u53cd\u5f48\u7684\u50b7\u5bb3\u518d\u5206\u4e00\u534a\u6253\u53e6\u4e00\u96bb' : '') + (o.clone ? '\uff1b\u53cd\u5f48\u6642 8% \u53ec\u559a\u93e1\u4e2d\u5206\u8eab 6 \u79d2\uff08\u6bcf\u79d2\u6253\u4f60\u50b7\u5bb3\u7684 40%\uff09' : '') + (o.perf ? '\uff1b\u6bcf 30 \u79d2\u7b2c\u4e00\u6b21\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3\u5b8c\u5168\u53cd\u5f48\u3001\u81ea\u5df1\u4e0d\u53d7\u50b7' : ''); },
      taken: function (a, o, c, d) { if (c.kind !== 'magic' || !c.mob) return c.dmg; var s = S(a, 'emi_' + d._b), rv = c.dmg * N(d.dmgReflect) / 100, perf = o.perf && cd(s, 'pf', o.perf); if (perf) rv = c.dmg; hit(c.mob, rv); if (o.half) { var nx = nearest(c.mob); if (nx) hit(nx, rv / 2); } if (o.clone && roll(o.clone)) s.clone = tk() + 60; return perf ? 0 : c.dmg; },
      tick: function (a, o, c, d) { var s = S(a, 'emi_' + d._b); if ((s.clone || 0) > tk() && tk() % 10 === 0) { var tg = target(); if (tg) hit(tg, panel(a) * 0.4); } } },
    purify: { v: [{ im: 3 }, { im: 3, tr: 30 }, { im: 3, tr: 30, ally: 1 }, { im: 3, tr: 30, ally: 1, cap: 1 }],
      t: function (o, d) { var k = d.relicEffectKey; return '\u539f\u672c\u7684\u7570\u5e38\u56de\u8840\u89f8\u767c\u6642\uff0c3 \u79d2\u5167\u4e0d\u518d\u4e2d\u540c\u4e00\u7a2e\u7570\u5e38' + (o.tr ? '\uff1b' + o.tr + '% \u628a\u7570\u5e38\u8f49\u7d66\u653b\u64ca\u4f60\u7684\u602a' : '') + (o.ally ? '\uff1b\u540c\u6642\u89e3\u9664\u4e00\u540d\u968a\u53cb\u7684\u7570\u5e38' : '') + (o.cap ? (k === 'rebirth' ? '\uff1b\u5012\u4e0b\u6642 5 \u79d2\u5f8c\u7ad9\u8d77\u4f86\uff08HP 30%\uff0c\u6bcf\u5f35\u5730\u5716\u4e00\u6b21\uff09' : k === 'coldguard' ? '\uff1b\u89e3\u9664\u6642\u51cd\u4f4f\u76ee\u6a19 1 \u79d2' : '\uff1b\u6bcf\u89e3\u9664\u4e00\u6b21\u5168\u968a 10 \u79d2\u50b7\u5bb3 +5%\uff08\u6700\u591a 5 \u5c64\uff09') : ''); },
      tick: function (a, o, c, d) { if (tk() % 3) return; var st0 = a.statuses || a.st; if (!st0) return; var got = ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'poison', 'slow', 'silence', 'magicseal'].filter(function (k) { return st0[k] > 0; }); if (!got.length) return; var s = S(a, 'epu_' + d._b); if (!cd(s, 'u', 3)) return; got.forEach(function (k) { st0[k] = 0; s['im_' + k] = tk() + o.im * 10; }); var tg = target(); if (o.tr && tg && roll(o.tr)) stat(tg, got[0] === 'magicseal' ? 'silence' : got[0], 2); if (o.ally) { var al = GiranPartyView.combatAllies(P()).find(function (x) { return x && !x._downed && x.st && ['stun', 'freeze', 'stone', 'paralyze'].some(function (k) { return x.st[k] > 0; }); }); if (al) cleanse(al, 3); } if (o.cap) { var key = d.relicEffectKey; if (key === 'coldguard' && tg) stat(tg, 'freeze', 1); if (key === 'purify') { s.pn = Math.min(5, ((s.pu || 0) > tk() ? N(s.pn) : 0) + 1); s.pu = tk() + 100; } } },
      resist: function (a, o, k, d) { var s = S(a, 'epu_' + d._b); return (s['im_' + k] || 0) > tk(); },
      team: function (a, o, c, d) { var s = S(a, 'epu_' + d._b); return o.cap && d.relicEffectKey === 'purify' && (s.pu || 0) > tk() ? 5 * N(s.pn) : 0; },
      death: function (a, o, d) { if (!o.cap || d.relicEffectKey !== 'rebirth') return false; var s = S(a, 'epu_' + d._b), mp = String(mapState.current || ''); if (s.map === mp) return false; s.map = mp; a.hp = 1; s.rise = tk() + 50; pop('reb', '\u91cd\u751f\u4e4b\u606f'); return true; },
      taken2: function (a, o, c, d) { var s = S(a, 'epu_' + d._b); if ((s.rise || 0) > tk()) return 0; if (s.rise && s.rise <= tk()) { s.rise = 0; a.hp = Math.floor(mhpOf(a) * 0.3); } return c.dmg; } },
    spirit: { v: [{ ov: 3 }, { ov: 3, gale: 1 }, { ov: 3, gale: 1, share: 1 }, { ov: 3, gale: 1, share: 1, tide: 20 }],
      t: function (o, d) { return 'MP \u6eff\u7684\u6642\u5019\u6bcf\u79d2\u7d2f\u7a4d\u4e0b\u4e00\u6b21\u9b54\u6cd5\u50b7\u5bb3 +' + o.ov + '%\uff08\u6700\u591a 30%\uff09' + (o.gale ? (d.relicEffectKey === 'stormguard' ? '\uff1b\u88ab\u6253\u6642 10% \u5f97\u5230\u98a8\u4e4b\u75be\u8d70\uff085 \u79d2\u50b7\u5bb3 +15%\uff09' : '\uff1b\u4f60\u7684\u6301\u7e8c\u50b7\u5bb3\u6bcf\u8df3 5% \u5ef6\u9577 1 \u79d2') : '') + (o.share ? '\uff1b\u6bcf 10 \u79d2\u5206\u7d66 MP \u6700\u4f4e\u7684\u968a\u53cb 5% MP' : '') + (o.tide ? '\uff1b\u6bcf 20 \u79d2\u56de MP 15%' : ''); },
      tick: function (a, o, c, d) { var s = S(a, 'esi_' + d._b), t = tk(); if (t % 10 === 0 && N(a.mmp) > 0 && mpOf(a) >= N(a.mmp)) s.ov = Math.min(30, N(s.ov) + o.ov); if (o.share && t % 100 === 0) { var l = party().filter(function (x) { return x !== a && N(x.mmp) > 0; }).sort(function (x, y) { return mpOf(x) / N(x.mmp) - mpOf(y) / N(y.mmp); })[0]; if (l) setMp(l, mpOf(l) + N(l.mmp) * 0.05); } if (o.tide && cd(s, 'tide', o.tide)) setMp(a, mpOf(a) + N(a.mmp) * 0.15); },
      dmg: function (a, o, c, d) { var s = S(a, 'esi_' + d._b), add = 0; if (c.kind === 'magic' && N(s.ov) > 0) { add += s.ov; s.ov = 0; } if ((s.gu || 0) > tk()) add += 15; return add; },
      taken: function (a, o, c, d) { if (o.gale && d.relicEffectKey === 'stormguard' && roll(10)) S(a, 'esi_' + d._b).gu = tk() + 50; return c.dmg; } },
    guard: { v: [{ eat: 15 }, { eat: 20, back: 15 }, { eat: 25, back: 20, fuel: 1 }, { eat: 30, back: 25, fuel: 1, avatar: 1 }],
      t: function (o, d) { var e = d._ge || 'fire', w = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121' }[e]; return '\u53d7\u5230' + w + '\u5c6c\u6027\u653b\u64ca\u6642\uff0c\u90a3\u4e00\u4e0b ' + o.eat + '% \u8f49\u6210 HP' + (o.back ? '\uff1b' + o.back + '% \u56de\u656c\u653b\u64ca\u8005\uff08\u71c3\u71d2\uff0f\u6fd5\u8eab\uff0f\u5439\u958b\uff0f\u7de9\u901f\uff0f\u6c89\u9ed8\uff09' : '') + (o.fuel ? '\uff1b\u6bcf\u64cb\u4e00\u6b21\u4f60\u7684\u653b\u64ca +3%\uff08\u6700\u591a 10 \u5c64\uff0c15 \u79d2\uff09' : '') + (o.avatar ? '\uff1b\u5168\u968a\u53d7\u5230\u7684' + w + '\u5c6c\u6027\u50b7\u5bb3 \u221230%' : ''); },
      taken: function (a, o, c, d) { var e = d._ge || 'fire'; if (eleOfMob(c.mob) !== e && !(c.kind === 'magic' && W.__afkTakenEle === e)) return c.dmg; var s = S(a, 'eg_' + d._b); heal(a, c.dmg * o.eat / 100); if (o.back && c.mob && roll(o.back)) { if (e === 'fire') dot(c.mob, a, 'egb', panel(a) * 0.1, 5, 1); else if (e === 'water') wet(c.mob, 5); else if (e === 'wind') c.mob._atkCd = N(c.mob._atkCd) + 10; else if (e === 'earth') { try { RA().status(c.mob, 'attackSlow', 3, 0.3); } catch (x) {} } else stat(c.mob, 'silence', 1); } if (o.fuel) { s.n = Math.min(10, ((s.u || 0) > tk() ? N(s.n) : 0) + 1); s.u = tk() + 150; } return c.dmg * (1 - o.eat / 100); },
      dmg: function (a, o, c, d) { var s = S(a, 'eg_' + d._b); return o.fuel && (s.u || 0) > tk() ? 3 * N(s.n) : 0; },
      teamTaken: function (a, o, who, c, d) { var e = d._ge || 'fire'; return o.avatar && eleOfMob(c.mob) === e ? c.dmg * 0.7 : c.dmg; } }
  };
  
  var HUNT = {
    '\u4eba\u5f62': { t: function (s) { return '\u7e73\u68b0\uff1a\u547d\u4e2d ' + [2, 3, 5, 8, 10][s] + '% \u8b93\u7260 5 \u79d2\u50b7\u5bb3 \u221230%'; }, hit: function (a, s, m) { if (roll([2, 3, 5, 8, 10][s])) { try { RA().status(m, 'directDamageDown', 5, 0.3); } catch (e) {} } } },
    '\u4e0d\u6b7b': { t: function (s) { return '\u6de8\u5316\uff1a\u88ab\u4f60\u6253\u4e2d\u5f8c ' + [2, 3, 5, 8, 10][s] + ' \u79d2\u53d7\u5230\u7684\u6cbb\u7642 \u2212100%'; }, hit: function (a, s, m) { try { RA().status(m, 'healReduction', [2, 3, 5, 8, 10][s], 1); } catch (e) {} } },
    '\u60e1\u9b54': { t: function (s) { return '\u5c01\u5370\uff1a\u547d\u4e2d ' + [2, 3, 5, 8, 10][s] + '% \u6253\u65b7\u7260\u7684\u9b54\u6cd5'; }, hit: function (a, s, m) { if (roll([2, 3, 5, 8, 10][s])) stat(m, 'silence', 2); } },
    '\u5143\u7d20': { t: function (s) { return '\u74e6\u89e3\uff1a\u547d\u4e2d ' + [3, 5, 8, 12, 15][s] + '% \u8b93\u7260 5 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 +20%'; }, hit: function (a, s, m) { if (roll([3, 5, 8, 12, 15][s])) vuln(m, 'hunt_ele', 20, 5); } },
    '\u91ce\u7378': { t: function (s) { return '\u99b4\u670d\uff1a\u4e00\u822c\u602a HP \u4f4e\u65bc 20% \u6642 ' + [1, 1, 2, 3, 5][s] + '% \u88ab\u4f60\u99b4\u670d\uff08\u76f4\u63a5\u5012\u4e0b\uff09'; }, hit: function (a, s, m) { if (!m.boss && N(m.curHp) < N(m.hp) * 0.2 && roll([1, 1, 2, 3, 5][s])) later(function () { if (alive(m)) hit(m, N(m.curHp)); }); } },
    '\u9f8d': { t: function (s) { return '\u5c60\u9f8d\uff1a\u5c0d\u9f8d\u7cfb\u982d\u76ee\u50b7\u5bb3\u518d +' + [2, 3, 5, 8, 10][s] + '%'; }, dmg: function (a, s, m) { return m.boss ? [2, 3, 5, 8, 10][s] : 0; } },
    '\u87f2\u86db': { t: function (s) { return '\u6bba\u87f2\uff1a\u4f60\u5c0d\u7260\u7684\u6301\u7e8c\u50b7\u5bb3 ×' + [1.1, 1.2, 1.4, 1.6, 2][s]; }, dotX: function (a, s) { return [1.1, 1.2, 1.4, 1.6, 2][s]; } },
    '\u9b54\u9020': { t: function (s) { return '\u62c6\u89e3\uff1a\u6253\u7260\u6642\u50b7\u5bb3\u518d +' + [3, 5, 8, 12, 15][s] + '%\uff08\u7121\u8996\u786c\u76ae\uff09'; }, dmg: function (a, s, m) { return [3, 5, 8, 12, 15][s]; } },
    '\u5de8\u4eba': { t: function (s) { return '\u64bc\u52d5\uff1a\u4f9d\u7260\u7684\u9ad4\u578b\u50b7\u5bb3\u6700\u591a +' + [5, 5, 10, 15, 20][s] + '%'; }, dmg: function (a, s, m) { return Math.min([5, 5, 10, 15, 20][s], N(m.hp) / 2000); } },
    '\u5996\u602a': { t: function (s) { return '\u9664\u5996\uff1a\u4e0d\u6703\u88ab\u7260\u6df7\u4e82\u3001\u9b45\u60d1\uff1b\u5c0d\u7260\u50b7\u5bb3\u518d +' + [2, 3, 5, 8, 10][s] + '%'; }, dmg: function (a, s) { return [2, 3, 5, 8, 10][s]; } },
    '\u7570\u57df': { t: function (s) { return '\u89e3\u5492\uff1a\u7260\u9020\u6210\u7684\u50b7\u5bb3 \u2212' + [5, 10, 15, 20, 25][s] + '%'; }, cut: function (a, s) { return [5, 10, 15, 20, 25][s]; } },
    '\u5996\u9b54': { t: function (s) { return '\u5a01\u58d3\uff1a\u4e00\u822c\u602a HP \u4f4e\u65bc 25% \u6642 ' + [3, 5, 10, 20, 30][s] + '% \u5687\u8dd1\uff08\u76f4\u63a5\u5012\u4e0b\uff09'; }, hit: function (a, s, m) { if (!m.boss && N(m.curHp) < N(m.hp) * 0.25 && roll([3, 5, 10, 20, 30][s])) later(function () { if (alive(m)) hit(m, N(m.curHp)); }); } }
  };
  
  var ELEX = {
    atk: { fire: function (a, o, c) { if (roll(o[0])) dot(c.tgt, a, 'xburn', c.v * o[1] / 100, 5, 1); }, water: function (a, o, c) { if (roll(o[0])) wet(c.tgt, 5); }, wind: function (a, o, c) { if (roll(o[0])) { var v = c.v * o[1] / 100; later(function () { hit(c.tgt, v); }); } }, earth: function (a, o, c) { if (roll(o[0])) acShred(c.tgt, o[1], o[1]); }, none: function (a, o, c) { if (roll(o[0])) { var v = c.v * o[1] / 100; later(function () { hit(c.tgt, v); }); } } },
    atkV: { fire: [[8, 10], [15, 15]], water: [[8, 15], [15, 25]], wind: [[8, 40], [15, 60]], earth: [[8, 5], [15, 10]], none: [[8, 30], [15, 50]] },
    grdV: { fire: [[10], [20]], water: [[3], [6]], wind: [[10], [20]], earth: [[20, 8], [12, 15]], none: [[10], [20]] },
    auraV: { fire: [3, 6], water: [1, 2], wind: [3, 6], earth: [3, 6], none: [5, 10] },
    petV: { fire: [15, 30], water: [2, 4], wind: [15, 30], earth: [15, 30], none: [10, 20] },
    sumV: { fire: [30, 60], water: [1, 2], wind: [30, 30], earth: [20, 40], none: [10, 20] },
    healV: { fire: [10, 20], water: [5, 10], wind: [10, 20], earth: [5, 10], none: [10, 20] }
  };
  var EW = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', none: '\u7121' };
  var eleText = function (role, e, i) {
    var v;
    if (role === 'atk') { v = ELEX.atkV[e][i]; return { fire: '\u547d\u4e2d ' + v[0] + '% \u71c3\u71d2 5 \u79d2\uff08\u6bcf\u79d2 ' + v[1] + '%\uff09', water: '\u547d\u4e2d ' + v[0] + '% \u6fd5\u8eab 5 \u79d2', wind: '\u547d\u4e2d ' + v[0] + '% \u8ffd\u52a0\u98a8\u5203\uff08' + v[1] + '%\uff09', earth: '\u547d\u4e2d ' + v[0] + '% \u8b93\u76ee\u6a19 AC +' + v[1], none: '\u547d\u4e2d ' + v[0] + '% \u8ffd\u52a0\u865b\u64ca\uff08' + v[1] + '%\uff09' }[e]; }
    if (role === 'grd') { v = ELEX.grdV[e][i]; return { fire: '\u88ab\u8fd1\u6230\u6253\u5230 ' + v[0] + '% \u8b93\u653b\u64ca\u8005\u71c3\u71d2', water: '\u53d7\u5230\u50b7\u5bb3\u7684 ' + v[0] + '% \u8f49\u6210\u6cbb\u7642', wind: v[0] + '% \u5b8c\u5168\u9583\u958b\u4e00\u4e0b', earth: '\u6bcf ' + v[0] + ' \u79d2\u5f97\u5230\u6700\u5927 HP ' + v[1] + '% \u7684\u8b77\u76fe', none: '\u53d7\u5230\u7684\u5c6c\u6027\u50b7\u5bb3 \u2212' + v[0] + '%' }[e]; }
    if (role === 'aura') { v = ELEX.auraV[e][i]; return { fire: '\u5168\u968a\u50b7\u5bb3 +' + v + '%', water: '\u5168\u968a\u6bcf 5 \u79d2\u56de HP ' + v + '%', wind: '\u5168\u968a\u50b7\u5bb3 +' + v + '%\uff08\u9806\u98a8\uff09', earth: '\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%', none: '\u5168\u9ad4\u6575\u4eba\u9b54\u6cd5\u50b7\u5bb3 \u2212' + v + '%' }[e]; }
    if (role === 'pet') { v = ELEX.petV[e][i]; return { fire: '\u5bf5\u7269\u50b7\u5bb3 +' + v + '%\uff08\u9644\u52a0\u706b\u7130\uff09', water: '\u5bf5\u7269\u9020\u6210\u50b7\u5bb3\u7684 ' + (v / 2) + '% \u56de\u4f60 MP', wind: '\u5bf5\u7269\u50b7\u5bb3 +' + v + '%\uff08\u98a8\u72fc\uff09', earth: '\u5bf5\u7269\u66ff\u4f60\u64cb\u4e0b ' + (v / 3) + '% \u50b7\u5bb3', none: '\u5bf5\u7269\u50b7\u5bb3 +' + v + '%\uff08\u5f71\u7378\uff09' }[e]; }
    if (role === 'sum') { v = ELEX.sumV[e][i]; return { fire: '\u53ec\u559a\u7269\u6d88\u5931\u6642\u7206\u70b8\uff08\u5b83\u6700\u5927 HP ' + v + '%\uff09', water: '\u53ec\u559a\u7269\u5728\u5834\u6642\u6bcf 5 \u79d2\u56de MP ' + v + '%', wind: '\u53ec\u559a\u7269\u50b7\u5bb3 +' + v + '%\uff08\u65cb\u98a8\uff09', earth: '\u53ec\u559a\u7269\u5728\u5834\u6642\u4f60\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + (v / 4) + '%', none: '\u53ec\u559a\u7269\u50b7\u5bb3 +' + v + '%\uff08\u865b\u5f71\uff09' }[e]; }
    v = ELEX.healV[e][i]; return { fire: '\u4f60\u6cbb\u7642\u6642 ' + v + '% \u540c\u6642\u71d2\u5468\u570d\u6575\u4eba', water: '\u4f60\u7684\u6cbb\u7642\u91cf +' + v + '%', wind: '\u4f60\u7684\u6cbb\u7642 ' + v + '% \u8df3\u5230\u7b2c\u4e8c\u500b\u968a\u53cb', earth: '\u88ab\u4f60\u6cbb\u7642\u7684\u4eba 5 \u79d2\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + v + '%', none: '\u4f60\u7684\u6cbb\u7642 ' + v + '% \u540c\u6642\u7d66 3 \u79d2\u4e0d\u4e2d\u7570\u5e38' }[e];
  };
  var ACCI = null;
  var accIdx = function (b) { if (!ACCI) { ACCI = {}; try { (W.__afkEchoRelic.KEYS || []).filter(function (k) { return DB.items[k] && DB.items[k].type === 'acc'; }).forEach(function (k, i) { ACCI[k] = i; }); } catch (e) {} } return N(ACCI[b]); };
  var ROLE_OF = function (d, idx) { if (d.type === 'wpn') return (d.relicEffectKey === 'vampire' || d.relicEffectKey === 'mend') ? 'heal' : 'atk'; if (d.type === 'arm') return (d.relicEffectKey === 'purify' || d.relicEffectKey === 'rebirth') ? 'heal' : 'grd'; return ['aura', 'pet', 'sum'][idx % 3]; };

  
  var hashS = function (s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
  var hunterAffix = function (base, fx) { if (!fx) return null; var h = hashS(base + '|' + fx); return h % 5 === 0 ? FAMS[Math.floor(h / 5) % FAMS.length] : null; };

  
  var CAT = {};
  var cat = function (name, h) { CAT[name] = h; };
  cat('\u4f86\u81ea\u9670\u5f71\u7684\u523a\u528d', { t: '\u6253\u5012\u5e36\u6d41\u8840\u7684\u602a\u6642\uff0c\u7260\u8eab\u4e0a\u4f60\u9020\u6210\u7684\u6d41\u8840\u8f49\u5230\u53e6\u4e00\u96bb\u602a', kill: function (a, c) { try { var r = RA(); var nx = nearest(c.m); if (r && nx && r.dotLayers(c.m, 'bleed') > 0) r.transferDots(c.m, nx, { owner: a, kinds: ['bleed'] }); } catch (e) {} } });
  cat('\u523a\u91dd', { t: '\u86db\u7d72\uff1a\u540c\u4e00\u76ee\u6a19\u6bcf\u6b21\u547d\u4e2d +1 \u5c64\uff08\u6700\u591a 10\uff09\uff0c\u6bcf\u5c64\u53d7\u5230\u4f60\u7684\u50b7\u5bb3 +4%', dmg: function (a, c) { var s = S(a, 'cat_sp'); if (s.t === c.tgt) s.n = Math.min(10, N(s.n) + 1); else { s.t = c.tgt; s.n = 0; } return 4 * s.n; } });
  cat('\u6bba\u4eba\u8702\u7684\u5c3e\u523a', { t: '\u8fd1\u6230\u547d\u4e2d\u6642 30% \u7acb\u523b\u518d\u6b21\u52a0\u901f', hit: function (a, c) { if (c.kind === 'melee' && roll(30)) { try { if (a.buffs) a.buffs.sk_haste = Math.max(N(a.buffs.sk_haste), 30); } catch (e) {} } } });
  cat('\u827e\u5eab\u5361\u4f0a\u62c9\u7684\u6bd2\u7259', { asc: 1, t: '\u53c8\u4e2d\u6bd2\u53c8\u51fa\u8840\u7684\u76ee\u6a19\uff0c\u4f60\u5c0d\u7260\u50b7\u5bb3 +30%\uff1b\u4e2d\u6bd2\u7684\u602a\u5012\u4e0b\u6642\u6bd2\u50b3\u7d66\u5468\u570d 2 \u96bb', dmg: function (a, c) { try { var r = RA(); return r && r.hasStatus(c.tgt, 'poison') && r.hasStatus(c.tgt, 'bleed') ? 30 : 0; } catch (e) { return 0; } }, kill: function (a, c, s) { if (s < 4) return; try { var r = RA(); if (r && r.hasStatus(c.m, 'poison')) others(c.m, 2).forEach(function (m) { r.status(m, 'poison', 8, 1); }); } catch (e) {} } });
  cat('\u8b8a\u7a2e\u86c7\u5973\u7684\u8a6d\u7570\u9c57\u7247', { t: '\u9ebb\u75fa\u4e2d\u7684\u602a\u53d7\u5230\u5168\u968a\u50b7\u5bb3 +15%', hit: function (a, c) { if (c.tgt.st && c.tgt.st.paralyze > 0) vuln(c.tgt, 'cat_snake', 15, 2); } });
  cat('\u9bca\u9b5a\u7684\u5343\u5203\u7259', { t: '\u6c34\u5c6c\u6027\u653b\u64ca\u8b93\u76ee\u6a19\u6fd5\u8eab\uff08\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 +25%\uff09\uff0c\u5c0d\u6fd5\u8eab\u7684\u76ee\u6a19\u50b7\u5bb3 +30%', hit: function (a, c) { wet(c.tgt, 5); }, dmg: function (a, c) { return isWet(c.tgt) ? (c.kind === 'magic' ? 25 : 0) + 30 : 0; } });
  cat('\u5147\u6b98\u60e1\u9b3c\u7684\u6bd2\u7259', { t: '\u53d7\u5230\u8fd1\u6230\u653b\u64ca\u6642\u53cd\u64ca\u5168\u9ad4\u6575\u4eba\uff08\u6bcf\u96bb\u4f60\u50b7\u5bb3\u7684 50%\uff0c\u51b7\u537b 3 \u79d2\uff09', taken: function (a, c) { if (c.kind === 'phys' && cd(S(a, 'cat_gh'), 'c', 3)) { var v = panel(a) * 0.5; mobs().forEach(function (m) { hit(m, v); }); } return c.dmg; } });
  cat('\u5927\u5730\u788e\u88c2\u528d', { t: '\u547d\u4e2d\u6642 15% \u8b93\u76ee\u6a19\u77f3\u5316 1 \u79d2\uff08\u982d\u76ee\u6539\u6210\u77ed\u66ab\u786c\u76f4\uff09', hit: function (a, c) { if (roll(15)) stat(c.tgt, 'stone', 1); } });
  cat('\u7070\u71fc\u6230\u58eb\u7684\u706b\u7130\u9577\u528d', { t: '\u6bcf 10 \u6b21\u547d\u4e2d\uff0c\u4e0b\u4e00\u64ca\u8ffd\u52a0\u4e00\u6b21\u70c8\u708e\uff08\u4f60\u50b7\u5bb3\u7684 200%\uff09', hit: function (a, c) { var s = S(a, 'cat_ash'); s.n = N(s.n) + 1; if (s.n >= 10) { s.n = 0; var v = c.v * 2; later(function () { hit(c.tgt, v); }); } } });
  cat('\u5fa9\u4ec7\u8005\u7684\u5341\u5b57\u5f29\u5f13', { t: '\u8eab\u4e0a\u6709\u51fa\u8840\u4e5f\u6709\u4e2d\u6bd2\u7684\u76ee\u6a19\uff0c\u4f60\u5c0d\u7260\u50b7\u5bb3 +25%', dmg: function (a, c) { try { var r = RA(); return r && r.hasStatus(c.tgt, 'poison') && r.hasStatus(c.tgt, 'bleed') ? 25 : 0; } catch (e) { return 0; } } });
  cat('\u51b0\u539f\u5341\u5b57\u93ac', { t: '\u6253\u4e2d\u51b0\u51cd\u4e2d\u7684\u602a\u6703\u788e\u88c2\uff1a\u7260\u6700\u5927 HP 3%\uff08\u982d\u76ee 0.3%\uff09', hit: function (a, c) { if (c.tgt.st && c.tgt.st.freeze > 0 && cd(S(a, 'cat_ice'), 'c', 1)) { var v = N(c.tgt.hp) * (c.tgt.boss ? 0.003 : 0.03); later(function () { hit(c.tgt, v); }); } } });
  cat('\u5f37\u97cc\u7684\u5927\u817f\u9aa8', { t: '\u64cb\u4e0b\u81f4\u6b7b\u653b\u64ca\u5f8c 5 \u79d2\uff0c\u5c0d\u4e0d\u6b7b\u7cfb\u50b7\u5bb3 ×2', death: function (a) { S(a, 'cat_bone').until = tk() + 50; return false; }, dmg: function (a, c) { return (S(a, 'cat_bone').until || 0) > tk() && famOf(c.tgt) === '\u4e0d\u6b7b' ? 100 : 0; } });
  cat('\u696d\u706b\u935b\u9020\u939a', { t: '\u628a\u786c\u76ae\u6253\u5230 0 \u7684\u602a\u7194\u7532 10 \u79d2\uff1a\u5168\u968a\u5c0d\u7260\u7684\u50b7\u5bb3 +20%', hit: function (a, c) { if (N(c.tgt.hardSkin) <= 0 && c.tgt._hardSkinMax > 0) vuln(c.tgt, 'cat_melt', 20, 10); } });
  cat('\u725b\u982d\u4eba\u7684\u6d41\u661f\u939a', { t: '\u540c\u4e00\u96bb\u602a\u88ab\u6253 10 \u6b21\u5f8c\u6688 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u77ed\u66ab\u786c\u76f4\uff09', hit: function (a, c) { var m = mk(c.tgt); m.minot = N(m.minot) + 1; if (m.minot >= 10) { m.minot = 0; stat(c.tgt, 'stun', 3); } } });
  cat('\u963f\u8332\u7279\u737b\u796d\u4ea1\u9748', { t: '\u6253\u5012\u7684\u4e00\u822c\u602a\u5316\u70ba\u4ea1\u9748\u66ff\u4f60\u6253 10 \u79d2\uff08\u6700\u591a 3 \u96bb\uff0c\u4f60\u50b7\u5bb3\u7684 30%\uff09', kill: function (a, c) { if (c.m.boss) return; var s = S(a, 'cat_azt'); s.l = (s.l || []).filter(function (x) { return x > tk(); }); if (s.l.length < 3) s.l.push(tk() + 100); }, tick: function (a, c) { var s = S(a, 'cat_azt'); var n = (s.l || []).filter(function (x) { return x > tk(); }).length; if (n && c.fight && tk() % 10 === 0) { var tg = target(); if (tg) hit(tg, panel(a) * 0.3 * n); } } });
  cat('\u5091\u514b\u7684\u5f48\u5f13', { t: '\u5c0d\u5de8\u4eba\u7cfb\u8207 HP \u5f88\u9ad8\u7684\u602a\uff0c\u9060\u8ddd\u96e2\u50b7\u5bb3 +30%', dmg: function (a, c) { return c.kind === 'ranged' && (famOf(c.tgt) === '\u5de8\u4eba' || N(c.tgt.hp) > 50000) ? 30 : 0; } });
  cat('\u5730\u7cbe\u9748\u738b\u7684\u6297\u62d2', { t: '\u53d7\u5230\u653b\u64ca\u6642 10% \u8b93\u653b\u64ca\u8005\u77f3\u5316 0.5 \u79d2\uff1b\u5730\u7cbe\u9748\u738b\u5728\u5834\u6642\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%', taken: function (a, c) { if (c.mob && roll(10)) stat(c.mob, 'stone', 0.5); return c.dmg * (sums().length ? 0.85 : 1); } });
  cat('\u5c4d\u6bd2\u4e4b\u91dd', { t: '\u9ebb\u75fa\u4e2d\u7684\u602a\uff0c\u4f60\u5c0d\u7260\u7684\u9060\u8ddd\u96e2\u50b7\u5bb3 +40%', dmg: function (a, c) { return c.kind === 'ranged' && c.tgt.st && c.tgt.st.paralyze > 0 ? 40 : 0; } });
  cat('\u6c34\u9748\u7684\u7434\u5f26', { t: '\u547d\u4e2d\u6642 20% \u8b93\u76ee\u6a19\u6fd5\u8eab 5 \u79d2\uff1b\u5c0d\u6fd5\u8eab\u7684\u76ee\u6a19\u50b7\u5bb3 +25%', hit: function (a, c) { if (roll(20)) wet(c.tgt, 5); }, dmg: function (a, c) { return isWet(c.tgt) ? 25 : 0; } });
  cat('\u707c\u71b1\u8725\u8734\u9577\u820c', { t: '\u547d\u4e2d\u6642 10% \u628a\u707c\u71d2\u50b3\u7d66\u5468\u570d 2 \u96bb', hit: function (a, c) { if (!roll(10)) return; others(c.tgt, 2).forEach(function (m) { dot(m, a, 'cat_tongue', c.v * 0.2, 5, 1); }); } });
  cat('\u55dc\u8840\u9a0e\u58eb\u7684\u96d9\u5200', { t: '\u6253\u5012\u602a\u7269\u6642 10 \u79d2\u50b7\u5bb3 +10%\uff08\u53ef\u758a 3 \u5c64\uff09', kill: function (a) { var s = S(a, 'cat_bk'); s.n = Math.min(3, ((s.u || 0) > tk() ? N(s.n) : 0) + 1); s.u = tk() + 100; }, dmg: function (a) { var s = S(a, 'cat_bk'); return (s.u || 0) > tk() ? 10 * N(s.n) : 0; } });
  cat('\u9577\u8001\u7684\u96f7\u96fb\u80fd\u91cf', { t: '\u540c\u4e00\u76ee\u6a19\u9023\u7e8c\u88ab\u4f60\u7684\u9b54\u6cd5\u6253\u4e2d 3 \u6b21\u6642\u9ebb\u75fa 1 \u79d2\uff08\u982d\u76ee\u6539\u6210\u77ed\u66ab\u786c\u76f4\uff09', hit: function (a, c) { if (c.kind !== 'magic') return; var s = S(a, 'cat_eld'); if (s.t === c.tgt) s.n = N(s.n) + 1; else { s.t = c.tgt; s.n = 1; } if (s.n >= 3) { s.n = 0; stat(c.tgt, 'paralyze', 1); } } });
  cat('\u98a8\u7cbe\u9748\u738b\u7684\u72c2\u562f', { t: '\u9b54\u6cd5\u6253\u4e2d\u6642 10% \u8b93\u76ee\u6a19\u6d6e\u7a7a 1 \u79d2\uff08\u4e0d\u80fd\u653b\u64ca\uff0c\u982d\u76ee\u7121\u6548\uff09\uff1b\u5c0d\u6d6e\u7a7a\u7684\u602a\u50b7\u5bb3 +50%', hit: function (a, c) { if (c.kind === 'magic' && !c.tgt.boss && roll(10)) { stat(c.tgt, 'stun', 1); mk(c.tgt).air = tk() + 10; } }, dmg: function (a, c) { return (mk(c.tgt).air || 0) > tk() ? 50 : 0; } });
  cat('\u706b\u4e4b\u7259\u7684\u9918\u71fc', { t: '\u547d\u4e2d\u6642 15% \u9ede\u71c3\u5730\u9762 3 \u79d2\uff08\u6bcf\u79d2\u90a3\u4e00\u4e0b\u7684 30%\uff09', hit: function (a, c) { if (roll(15)) dot(c.tgt, a, 'cat_ember', c.v * 0.3, 3, 1); } });
  cat('\u98a8\u4e4b\u7259\u7684\u5fae\u98a8', { t: '\u6253\u5012\u602a\u7269\u6642\u518d\u5206\u88c2 2 \u9053\u98a8\u5203\uff08\u4f60\u50b7\u5bb3\u7684 50%\uff09', kill: function (a, c) { var v = panel(a) * 0.5; others(c.m, 2).forEach(function (m) { hit(m, v); }); } });
  cat('\u8725\u8734\u9818\u4e3b\u7684\u738b\u51a0', { t: '\u6253\u5012\u602a\u7269\u6642\u5168\u968a\u5bf5\u7269 10 \u79d2\u50b7\u5bb3 +30%', kill: function (a) { S(a, 'cat_liz').u = tk() + 100; }, comp: function (a, c) { return c.src === 'pet' && (S(a, 'cat_liz').u || 0) > tk() ? 30 : 0; } });
  var CATKEY = {};   
  var catInit = function () { try { (W.AFK_RELIC_CATALOG || []).forEach(function (x) { if (CAT[x.name]) CATKEY[x.key] = x.name; }); } catch (e) {} };

  
  var GEN = 0, CACHE = new WeakMap();
  var hookGen = function () { ['calcStats', 'recomputeStats'].forEach(function (fn) { var o = W[fn]; if (typeof o !== 'function' || o.__afkRM) return; var f = function () { return o.apply(this, arguments); };     f.__afkRM = true; W[fn] = f; try { (0, eval)(fn + ' = window.' + fn); } catch (e) {} }); };
  var sigOf = function (a) { var s = []; for (var k in a.eq) { var e = a.eq[k]; s.push(e ? e.id : ''); } if (a === P()) { try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (pt && pt.eq) for (var k2 in pt.eq) { var e2 = pt.eq[k2]; s.push(e2 ? e2.id : ''); } s.push('|'); }); } catch (e) {} } return s; };
  var sameSig = function (x, y) { if (!x || x.length !== y.length) return false; for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
  var stageOf = function (it) { var d = it && DB.items[it.id]; if (!d || !d.relic) return null; var base = d.relicBase || it.id, n = N(d.relicPlus), asc = d.relicAsc != null ? d.relicAsc : null; return { d: d, base: base, s: n > 0 || asc != null ? tier(n, asc) : 0, fx: d.relicFx || null }; };
  var collect = function (a) {
    if (!a || !a.eq) return null;
    
    var t0 = tk(), c = CACHE.get(a); if (c && c.t === t0 && c.g === GEN) return c.v;
    var sg = sigOf(a); if (c && c.g === GEN && sameSig(c.sig, sg)) { c.t = t0; return c.v; }
    var L = [], fam = {};
    var add = function (h, o, s, d, slot) { var e = { o: o, s: s, d: d, slot: slot }; if (h && h.v) e.h = h; else if (h) Object.keys(h).forEach(function (k) { e[k] = h[k]; }); L.push(e); };
    var take = function (it, slot) {
      var q = stageOf(it); if (!q) return; var d = q.d, b = q.base, bd = DB.items[b] || d, s = q.s, mul = (TMUL[b] || 1.15) / 1.15 * (s >= 3 ? 1 + PGX('asc', 0) : 1);
      if (SRCF[b]) fam[SRCF[b]] = N(fam[SRCF[b]]) + 1;
      if (M[b] && (s >= 1 || M[b].s0)) add(M[b], scale(M[b].v[M[b].s0 ? s : s - 1], mul), s, d, slot);    
      if (HUNTER_ITEM[b] && s >= 1) add({ hunt: HUNTER_ITEM[b] }, null, s, d, slot);
      if (bd.relicEcho) {
        var fk = EFAM[bd.relicEffectKey], E = ECHO[fk]; var dd = Object.create(d); dd._b = b; dd.relicEffectKey = bd.relicEffectKey; dd.relicSourceId = bd.relicSourceId; dd._ge = fk === 'guard' ? (eleOfMob(DB.mobs[bd.relicSourceId]) === 'wind' ? (/\u795e\u5b98|\u66f8/.test(bd.n) ? 'none' : 'wind') : 'fire') : null;
        if (E && s >= 1) add(E, scale(E.v[s - 1], mul), s, dd, slot);
        var sm = DB.mobs[bd.relicSourceId], f0 = famOf(sm);
        if (f0) add({ hunt: f0, grudge: 1 }, null, s, d, slot);
        if (s >= 2) { var e = eleOfMob(sm), role = ROLE_OF(bd, accIdx(b)); add({ ele: e, role: role }, null, s >= 4 ? 1 : 0, d, slot); }
      }
      var hf = s >= 2 ? hunterAffix(b, q.fx) : null; if (hf) add({ hunt: hf, affix: 1 }, null, Math.min(4, s), d, slot);
      
      (W.__afkRelicMechAllTest ? [d.relicFx, d.relicFx3] : [d.relicFxMech, d.relicFx3Mech]).forEach(function (k) {     if (!k || !M[k] || k === b) return; var dd = Object.create(d); dd._b = k; var st = Math.max(1, Math.min(M[k].v.length, (k === d.relicFx3Mech ? d.relicFx3MechS : d.relicFxMechS) || 1));   add(M[k], scale(M[k].v[st - 1], (TMUL[k] || 1.15) / 1.15 * (1 + PGX('affix', 0))), st, dd, slot); });
      if (s >= 4 && CATKEY[b]) add({ cat: CAT[CATKEY[b]] }, null, s, d, slot);
      if (s === 3 && CATKEY[b] && CAT[CATKEY[b]].asc) add({ cat: CAT[CATKEY[b]] }, null, s, d, slot);    
    };
    Object.keys(a.eq).forEach(function (slot) { if (slot === 'wpn2' || /^rem_|^doll|^mio/.test(slot)) return; take(a.eq[slot], slot); });
    if (a === P()) { try { (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (pt && pt.eq) Object.keys(pt.eq).forEach(function (k) { take(pt.eq[k], 'pet'); }); }); } catch (e) {} }
    
    var reso = {}; Object.keys(fam).forEach(function (f) { var n = fam[f]; if (n >= 2) reso[f] = n >= 6 ? 15 : n >= 4 ? 10 : 5; });
    
    var best = {}; L.forEach(function (x, i) { if (!x.h) return; var bk = (x.d && (x.d._b || x.d.relicBase)) || '?'; var j = best[bk]; if (j == null || L[j].s < x.s) best[bk] = i; });
    L = L.filter(function (x, i) { if (!x.h) return true; var bk = (x.d && (x.d._b || x.d.relicBase)) || '?'; return best[bk] === i; });
    var v = { L: L, F: {}, reso: reso, six: Object.keys(fam).filter(function (f) { return fam[f] >= 6; }) };
    CACHE.set(a, { t: t0, g: GEN, sig: sg, v: v }); return v;
  };
  var keyOf = function (x) { var d = x.d || {}; return (d._b || d.relicBase || '?') + ':' + (x.h ? 'M' : x.hunt ? (x.grudge ? 'G' : x.affix ? 'A' : 'H') : x.ele ? 'E' : x.cat ? 'C' : '?'); };
  var each = function (a, fn) { var v = collect(a); if (!v) return; for (var i = 0; i < v.L.length; i++) { var pk = CURK; if (W.__afkRMTrace) CURK = keyOf(v.L[i]); try { fn(v.L[i]); } catch (e) { if (W.__afkRMErr) W.__afkRMErr.push(keyOf(v.L[i]) + ' ' + e.message); if (!each.warned) { each.warned = 1; console.warn('[AFK-relicmech]', e); } } CURK = pk; } };
  
  var hh = function (x, k) { return !!(x.h && x.h[k]); }, cc = function (x, k) { return !!(x.cat && x.cat[k]); }, er = function (x, r) { return !!(x.ele && x.ele.role === r); };
  var PRED = {
    comp: function (x) { return hh(x, 'comp') || cc(x, 'comp') || er(x, 'pet') || er(x, 'sum'); },
    compHit: function (x) { return hh(x, 'compHit'); },
    allyDmg: function (x) { return hh(x, 'allyDmg'); }, allyCut: function (x) { return hh(x, 'allyCut'); },
    dmg: function (x) { return hh(x, 'dmg') || !!x.hunt || cc(x, 'dmg'); },
    hit: function (x) { return hh(x, 'hit') || !!x.hunt || er(x, 'atk') || cc(x, 'hit'); },
    cut: function (x) { return hh(x, 'cut') || !!x.hunt || er(x, 'grd') || er(x, 'sum') || er(x, 'pet'); },
    taken: function (x) { return hh(x, 'taken') || hh(x, 'taken2') || cc(x, 'taken'); },
    tick: function (x) { return hh(x, 'tick') || cc(x, 'tick') || !!x.ele; },
    kill: function (x) { return hh(x, 'kill') || cc(x, 'kill'); }, death: function (x) { return hh(x, 'death') || cc(x, 'death'); },
    evade: function (x) { return hh(x, 'evade'); }, resist: function (x) { return hh(x, 'resist'); }, potion: function (x) { return hh(x, 'potion'); }, block: function (x) { return hh(x, 'block'); },
    healIn: function (x) { return hh(x, 'healIn'); }, healOut: function (x) { return hh(x, 'healOut') || er(x, 'heal'); },
    healMulIn: function (x) { return hh(x, 'healMulIn'); }, healMul: function (x) { return hh(x, 'healMul') || er(x, 'heal'); },
    gold: function (x) { return hh(x, 'gold'); }, mpCost: function (x) { return hh(x, 'mpCost'); }, dotIn: function (x) { return hh(x, 'dotIn'); },
    hunt: function (x) { return !!x.hunt; }
  };
  var eachK = function (k, a, fn) { var v = collect(a); if (!v) return; var L = v.F[k] || (v.F[k] = v.L.filter(PRED[k])); for (var i = 0; i < L.length; i++) { var pk = CURK; if (W.__afkRMTrace) CURK = keyOf(L[i]); try { fn(L[i]); } catch (e) { if (W.__afkRMErr) W.__afkRMErr.push(keyOf(L[i]) + ' ' + e.message); } CURK = pk; } };

  
  
  var TIDX = { k: null, v: null }, TKEYS = ['team', 'teamHit', 'guard', 'teamTaken', 'teamCut'];
  var teamIdx = function () {
    var key = tk() + ':' + GEN; if (TIDX.k === key) return TIDX.v;
    var o = { aura: [] }; TKEYS.forEach(function (k) { o[k] = []; });
    party().forEach(function (a) { var c = collect(a); if (!c) return; c.L.forEach(function (x) { if (x.h) TKEYS.forEach(function (k) { if (x.h[k]) o[k].push([a, x]); }); if (x.ele && x.ele.role === 'aura' && x.ele.e === 'earth') o.aura.push([a, x]); }); });
    TIDX.k = key; TIDX.v = o; return o;
  };
  var eachT = function (k, fn) { var L = teamIdx()[k]; for (var i = 0; i < L.length; i++) { var pk = CURK; if (W.__afkRMTrace) CURK = keyOf(L[i][1]); try { fn(L[i][0], L[i][1]); } catch (e) { if (W.__afkRMErr) W.__afkRMErr.push(keyOf(L[i][1]) + ' ' + e.message); } CURK = pk; } };
  var teamPct = function (k, ctx) { var n = 0; eachT(k, function (a, x) { var tv = N(x.h[k](a, x.o, ctx, x.d)); if (tv) { n += tv; tr(); } }); return n; };
  var dealt = function (actor, tgt, v, opt) {
    if (!on() || !(v > 0) || !tgt || !actor || typeof actor !== 'object' || !alive(tgt)) return v;
    var kind = opt && opt.kind, main = kind === 'melee' || kind === 'ranged' || kind === 'magic', src = null;
    try { src = typeof _combatSrc !== 'undefined' ? _combatSrc : null; } catch (e) {}
    var comp = src === 'pet' || src === 'summon', p = P(), add = 0, ctx = { tgt: tgt, kind: kind, v: v, src: src, crit: !!(opt && opt.crit) };
    add += vulnOf(tgt);
    add += Math.min(30, teamPct('team', ctx));
    if (comp) {
      eachK('comp', p, function (x) { if (x.h && x.h.comp) { var cpv = N(x.h.comp(p, x.o, ctx, x.d)); if (cpv) { add += cpv; tr(); } } if (x.ele && x.ele.role === 'pet' && src === 'pet') { var pv = ELEX.petV[x.ele.e][x.s]; if (x.ele.e === 'water') setMp(p, mpOf(p) + v * pv / 200); else if (x.ele.e !== 'earth') add += pv; } if (x.ele && x.ele.role === 'sum' && src === 'summon' && (x.ele.e === 'wind' || x.ele.e === 'none')) add += ELEX.sumV[x.ele.e][x.s]; if (x.cat && x.cat.comp) { var ccv = N(x.cat.comp(p, ctx)); if (ccv) { add += ccv; tr(); } } });
      v = v * (1 + add / 100);
      eachK('compHit', p, function (x) { if (x.h && x.h.compHit) x.h.compHit(p, x.o, { tgt: tgt, v: v, src: src }, x.d); });
      return v;
    }
    if (!isPlayer(actor) && !isAlly(actor)) return v * (1 + add / 100);
    if (isAlly(actor)) eachK('allyDmg', p, function (x) { if (x.h && x.h.allyDmg) add += N(x.h.allyDmg(p, x.o)); });
    var f = famOf(tgt), cv = collect(actor);
    if (cv && f && cv.reso[f]) add += cv.reso[f];
    eachK('dmg', actor, function (x) {
      if (x.h && x.h.dmg) { var dv = N(x.h.dmg(actor, x.o, ctx, x.d)); if (dv) { add += dv; tr(); } }
      if (x.hunt && x.hunt === f) { if (x.grudge) add += 5; else if (x.affix) add += 10; else add += [0, 5, 8, 12, 15][x.s] || 0; var H = HUNT[f]; if (H && H.dmg) add += N(H.dmg(actor, x.s, tgt)); }
      if (x.cat && x.cat.dmg) { var cv2 = N(x.cat.dmg(actor, ctx, x.s)); if (cv2) { add += cv2; tr(); } }
    });
    v = v * (1 + Math.min(200, add) / 100);
    if (!main) return v;
    ctx.v = v;
    eachK('hit', actor, function (x) {
      if (x.h && x.h.hit) x.h.hit(actor, x.o, ctx, x.d);
      if (x.hunt && x.hunt === f) { var H = HUNT[f]; if (H && H.hit) { var six = cv && cv.six.indexOf(f) >= 0; H.hit(actor, x.s, tgt); if (six) H.hit(actor, x.s, tgt); } }
      if (x.ele && x.ele.role === 'atk') ELEX.atk[x.ele.e](actor, ELEX.atkV[x.ele.e][x.s], ctx);
      if (x.cat && x.cat.hit) x.cat.hit(actor, ctx, x.s);
    });
    eachT('teamHit', function (a, x) { x.h.teamHit(a, x.o, actor, ctx, x.d); });
    return v;
  };
  var taken = function (ent, dmg, mob, kind) {
    if (!on() || !(dmg > 0) || !ent || (!isPlayer(ent) && !isAlly(ent))) return dmg;
    var t = tk(), mm = mob && MK_.get(mob);
    if (mm) { if (mm.miss) { mm.miss = 0; return 0; } if ((mm.dust || 0) > t && roll(N(mm.dustP))) return 0; if ((mm.blind || 0) > t && roll(30)) return 0; }
    var c = { dmg: dmg, raw: dmg, mob: mob, kind: kind };
    
    eachT('guard', function (a, x) { if (a !== ent) c.dmg = x.h.guard(a, x.o, ent, c, x.d); }); eachT('teamTaken', function (a, x) { c.dmg = x.h.teamTaken(a, x.o, ent, c, x.d); }); eachT('aura', function (a, x) { c.dmg *= 1 - ELEX.auraV.earth[x.s] / 100; });
    var tc = Math.min(20, teamPct('teamCut', c)); if (tc) c.dmg *= 1 - tc / 100;
    if (isAlly(ent)) eachK('allyCut', P(), function (x) { if (x.h && x.h.allyCut) c.dmg *= 1 - N(x.h.allyCut(P(), x.o)) / 100; });
    var cut = 0, f = famOf(mob);
    eachK('cut', ent, function (x) {
      if (x.h && x.h.cut) { var ct = N(x.h.cut(ent, x.o, c, x.d)); if (ct) { cut += ct; tr(); } }
      if (x.hunt && x.hunt === f) { if (x.grudge) cut += 5; var H = HUNT[f]; if (H && H.cut) cut += N(H.cut(ent, x.s)); }
      if (x.ele && x.ele.role === 'grd') { var g = ELEX.grdV[x.ele.e][x.s]; if (x.ele.e === 'none' && mob && eleOfMob(mob) !== 'none') cut += g[0]; if (x.ele.e === 'wind' && roll(g[0])) c.dmg = 0; if (x.ele.e === 'water') heal(ent, c.dmg * g[0] / 100); if (x.ele.e === 'fire' && kind === 'phys' && mob && roll(g[0])) dot(mob, ent, 'xgb', panel(ent) * 0.1, 5, 1); }
      if (x.ele && x.ele.role === 'sum' && x.ele.e === 'earth' && sums().length) cut += ELEX.sumV.earth[x.s] / 4;
      if (x.ele && x.ele.role === 'pet' && x.ele.e === 'earth' && petsUp().length) cut += ELEX.petV.earth[x.s] / 3;
    });
    if (cut) c.dmg *= 1 - Math.min(50, cut) / 100;
    eachK('taken', ent, function (x) { var d0 = c.dmg; if (x.h && x.h.taken) c.dmg = Math.max(0, N(x.h.taken(ent, x.o, c, x.d))); if (c.dmg !== d0) tr(); if (x.h && x.h.taken2) c.dmg = Math.max(0, N(x.h.taken2(ent, x.o, c, x.d))); if (x.cat && x.cat.taken) c.dmg = Math.max(0, N(x.cat.taken(ent, c))); });
    return c.dmg;
  };
  var DOT_T = 0;
  var tick = function () {
    if (!on()) return; flushPend();
    var t = tk(), fight = false; try { fight = X().inCombat(); } catch (e) {}
    var ctx = { fight: fight };
    party().forEach(function (a) {
      eachK('tick', a, function (x) {
        if (x.h && x.h.tick) x.h.tick(a, x.o, ctx, x.d);
        if (x.cat && x.cat.tick) x.cat.tick(a, ctx);
        if (x.ele && fight) {
          var e = x.ele.e, i = x.s, s = S(a, 'ele_' + x.ele.role + e);
          if (x.ele.role === 'aura' && e === 'water' && t % 50 === 0) party().forEach(function (y) { heal(y, mhpOf(y) * ELEX.auraV.water[i] / 100); });
          if (x.ele.role === 'grd' && e === 'earth' && cd(s, 'sh', ELEX.grdV.earth[i][0])) shield(a, mhpOf(a) * ELEX.grdV.earth[i][1] / 100, 20);
          if (x.ele.role === 'sum' && e === 'water' && sums().length && t % 50 === 0) setMp(a, mpOf(a) + N(a.mmp) * ELEX.sumV.water[i] / 100);
          if (x.ele.role === 'sum' && e === 'fire' && isPlayer(a)) { var now = sums(); s.prev = s.prev || []; s.prev.forEach(function (sm) { if (now.indexOf(sm) < 0) { var v = N(sm.mhp || sm.hp || 500) * ELEX.sumV.fire[i] / 100; mobs().forEach(function (m) { hit(m, v); }); } }); s.prev = now.slice(); }
        }
      });
    });
    
    if (t % 10 === 0 && DOTM.size) DOTM.forEach(function (m) {
      var o = MK_.get(m); if (!o || !alive(m)) { DOTM.delete(m); return; }
      o.dots = o.dots.filter(function (d) { return d.until > t; }); if (!o.dots.length) { DOTM.delete(m); return; }
      var sum = 0, f = famOf(m); o.dots.forEach(function (d) { var mul = 1; if (d.src && f === '\u87f2\u86db') eachK('hunt', d.src, function (x) { if (x.hunt === '\u87f2\u86db') mul = Math.max(mul, HUNT['\u87f2\u86db'].dotX(d.src, x.s)); }); sum += d.per * mul; });
      if (sum > 0) { try { if (typeof W.__afkDotCap === 'function') sum = Math.max(0, N(W.__afkDotCap(m, sum, 'relicmech'))) || sum; } catch (e) {} hit(m, sum); }
    });
  };
  var kill = function (m) {
    if (!on() || !m) return; var src = null; try { src = typeof _combatSrc !== 'undefined' ? _combatSrc : null; } catch (e) {}
    party().forEach(function (a) { eachK('kill', a, function (x) { var c = { m: m, bySrc: src }; if (x.h && x.h.kill) x.h.kill(a, x.o, c, x.d); if (x.cat && x.cat.kill) x.cat.kill(a, c, x.s); }); });
    try { MK_.delete(m); DOTM.delete(m); } catch (e) {}
  };
  var death = function () {
    if (!on()) return false; var p = P(), saved = false;
    inDeath = true; try { eachK('death', p, function (x) { if (saved) return; if (x.h && x.h.death && x.h.death(p, x.o, x.d)) saved = true; else if (x.cat && x.cat.death && x.cat.death(p)) saved = true; }); } finally { inDeath = false; }
    if (saved && p.hp <= 0) p.hp = 1;
    return saved;
  };
  var evade = function (mob) { if (!on()) return; var p = P(); eachK('evade', p, function (x) { if (x.h && x.h.evade) x.h.evade(p, x.o, { mob: mob }, x.d); }); };
  var resist = function (k) { if (!on()) return false; var p = P(), r = false; eachK('resist', p, function (x) { if (!r && x.h && x.h.resist && x.h.resist(p, x.o, k, x.d)) r = true; }); return r; };
  var potion = function (def0, est) { if (!on()) return; var p = P(); eachK('potion', p, function (x) { if (x.h && x.h.potion) x.h.potion(p, x.o, { est: est }, x.d); }); };
  W.__afkOnBlock = (function (prev) { return function (ent, mob) { try { if (typeof prev === 'function') prev(ent, mob); } catch (e) {} if (!on()) return; eachK('block', ent, function (x) { if (x.h && x.h.block) x.h.block(ent, x.o, { mob: mob }, x.d); }); }; })(W.__afkOnBlock);
  
  var hookHeal = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || !R.observe || hookHeal.done) return; hookHeal.done = true;
    var o = W.foulWaterHealMult;
    if (typeof o === 'function' && !o.__afkRM) { var f = function (tg) { var m = o.apply(this, arguments); try { if (on() && tg && (isPlayer(tg) || isAlly(tg))) { var add = 0; eachK('healMulIn', tg, function (x) { if (x.h && x.h.healMulIn) add += N(x.h.healMulIn(tg, x.o)); }); var p = P(); eachK('healMul', p, function (x) { if (x.h && x.h.healMul) add += N(x.h.healMul(p, x.o)); if (x.ele && x.ele.role === 'heal' && x.ele.e === 'water') add += ELEX.healV.water[x.s]; }); if (add) m *= 1 + add / 100; } } catch (e) {} return m; }; f.__afkRM = true; W.foulWaterHealMult = f; try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {} }
  };
  
  var HPS = new WeakMap();
  var healWatch = function () {
    if (!on() || tk() % 5) return; var p = P(); if (!p) return;
    party().forEach(function (a) {
      var before = HPS.get(a), now = hpOf(a); HPS.set(a, now);
      if (before == null || now <= before || a.dead) return;
      var amt = now - before, over = 0;
      eachK('healIn', a, function (x) { if (x.h && x.h.healIn) x.h.healIn(a, x.o, { amt: amt }, x.d); });
      if (amt > mhpOf(a) * 0.02) eachK('healOut', p, function (x) {
        if (x.h && x.h.healOut) x.h.healOut(p, x.o, { to: a, amt: amt, over: now >= mhpOf(a) ? amt * 0.3 : 0 }, x.d);
        if (x.ele && x.ele.role === 'heal') { var e = x.ele.e, hv = ELEX.healV[e][x.s]; if (e === 'fire' && roll(hv)) mobs().forEach(function (m) { hit(m, amt * 0.5); }); if (e === 'wind' && roll(hv)) { var l = party().filter(function (y) { return y !== a; })[0]; if (l) heal(l, amt * 0.5); } if (e === 'earth') S(a, 'xheal').cut = tk() + 50; if (e === 'none' && roll(hv)) S(a, 'xheal').imm = tk() + 30; }
      });
    });
  };
  var bind = function () {
    var x = X(); if (!x || bind.done) return; bind.done = true;
    x.on('dealt', dealt); x.on('taken', taken); x.on('tick', tick); x.on('tick', healWatch); x.on('kill', kill); x.on('death', death); x.on('evade', evade); x.on('resist', resist); x.on('potion', potion);
  };
  
  var hookEco = function () {
    if (typeof W.dollFieldVal === 'function' && !W.dollFieldVal.__afkRM) {
      var oD = W.dollFieldVal;
      var nD = function (field) { var r = oD.apply(this, arguments); try { if (field === 'goldBonus' && on()) { var p = P(); eachK('gold', p, function (x) { if (x.h && x.h.gold) r = N(r) + N(x.h.gold(p, x.o)); }); } } catch (e) {} return r; };
      nD.__afkRM = true; W.dollFieldVal = nD; try { (0, eval)('dollFieldVal = window.dollFieldVal'); } catch (e) {}
    }
  };

  
  var textFor = function (base, d, s, fxId) {
    var out = [], bd = DB.items[base] || d, mul = (TMUL[base] || 1.15) / 1.15;
    if (M[base] && (s >= 1 || M[base].s0)) out.push(M[base].t(scale(M[base].v[M[base].s0 ? s : s - 1], mul)));
    if (HUNTER_ITEM[base] && s >= 1) out.push('\u5c0d' + HUNTER_ITEM[base] + '\u7cfb' + HUNT[HUNTER_ITEM[base]].t(s));
    if (bd.relicEcho) {
      var fk = EFAM[bd.relicEffectKey], E = ECHO[fk]; var dd = Object.create(bd); dd._b = base; dd._ge = fk === 'guard' ? (eleOfMob(DB.mobs[bd.relicSourceId]) === 'wind' ? (/\u795e\u5b98|\u66f8/.test(bd.n) ? 'none' : 'wind') : 'fire') : null;
      if (E && s >= 1) out.push(E.t(scale(E.v[s - 1], mul), dd));
      if (s >= 2) { var sm = DB.mobs[bd.relicSourceId]; out.push(EW[eleOfMob(sm)] + '\u4e4b\u529b\uff1a' + eleText(ROLE_OF(bd, accIdx(base)), eleOfMob(sm), s >= 4 ? 1 : 0)); }
    }
    var hf = s >= 2 ? hunterAffix(base, fxId) : null; if (hf) out.push('\u7a2e\u65cf\u7375\u624b\uff08' + hf + '\u7cfb\uff09\uff1a\u5c0d' + hf + '\u7cfb\u50b7\u5bb3 +10%\uff1b' + HUNT[hf].t(Math.min(4, s)));
    if (s >= 4 && CATKEY[base]) out.push(CAT[CATKEY[base]].t);
    else if (s >= 3 && CATKEY[base] && CAT[CATKEY[base]].asc) out.push(CAT[CATKEY[base]].t.split('\uff1b')[0]);
    return out.filter(Boolean).join('\uff1b');
  };
  var hookTier = function () {
    var o = W.__afkRelicTier; if (typeof o !== 'function' || o.__afkRM) return false;
    var f = function (d, b, n, asc) {
      var r = o.apply(this, arguments);
      try { var base = d && d.relicBase; if (base && on()) { var s = tier(n, asc), tx = textFor(base, d, s, d.relicFx); if (tx) { d.d = String(d.d || '').replace(/\u200b\u3014[^\u3015]*\u3015[^\u200b]*$/, '') + '\u200b\u3014' + (s < 3 ? '\u5f37\u5316 ' : '') + STAGE_N[s] + '\u3015' + tx + '\u3002'; } } } catch (e) {}
      return r;
    };
    f.__afkRM = true; W.__afkRelicTier = f; return true;
  };
  
  var baseText = function () {
    try { (W.__afkEchoRelic && W.__afkEchoRelic.KEYS || []).forEach(function (k) { var d = DB.items[k], sm = d && DB.mobs[d.relicSourceId], f = famOf(sm); if (!d || !f || /\u539f\u4e3b\u4e4b\u4ec7/.test(d.d || '')) return; d.d = String(d.d || '') + '\u3014\u539f\u4e3b\u4e4b\u4ec7\u3015\u5c0d' + f + '\u7cfb\u50b7\u5bb3 +5%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%\uff1b' + HUNT[f].t(0) + '\u3002'; }); } catch (e) {}
  };
  
  var rebuild = function () {
    var D = W.__afkRelicData; if (!D || !D.parseId || !D.ensure) return;
    Object.getOwnPropertyNames(DB.items).forEach(function (id) { var q = D.parseId(id); if (!q) return; var b = q.base, bd = DB.items[b]; if (!(M[b] || HUNTER_ITEM[b] || (bd && bd.relicEcho) || CATKEY[b] || q.fx)) return; var d = DB.items[id]; if (d && /\u3014\u65b0\u6a5f\u5236/.test(d.d || '') && !(d.relicEvoKey && M[b])) return; try { delete DB.items[id]; D.ensure(id); } catch (e) {} });
    GEN++;
  };

  
  var dropEvo = function () { try { var B = W.__afkBossRelic; if (B && B.EVO) Object.keys(M).concat(Object.keys(HUNTER_ITEM)).forEach(function (k) { delete B.EVO[k]; }); } catch (e) {} };
  
  var hookRT = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R) return;
    if (R.castCost && !R.castCost._rm) {
      var oc = R.castCost;
      R.castCost = function (actor, skill, id, cost) {
        var c = oc.apply(this, arguments);
        try { if (on() && isPlayer(actor) && c > 0 && c < Number.MAX_SAFE_INTEGER && skill && (skill.dmgType || 'magic') === 'magic') { var pc = 0; eachK('mpCost', actor, function (x) { if (x.h && x.h.mpCost) { pc = Math.max(pc, N(x.h.mpCost(actor, x.o))); if (pc) tr(); } }); if (pc) c = Math.max(0, Math.floor(c * (1 - Math.min(100, pc) / 100))); } } catch (e) {}
        return c;
      };
      R.castCost._rm = 1;
    }
    if (R.incoming && !R.incoming._rm) {
      var oi = R.incoming;
      R.incoming = function (ent, dmg, src, opt) {
        var v = oi.apply(this, arguments);
        try { if (on() && opt && opt.kind === 'dot' && /^(poison|burn|bleed)$/.test(opt.dotKind || '') && v > 0 && (isPlayer(ent) || isAlly(ent))) eachK('dotIn', ent, function (x) { if (x.h && x.h.dotIn) { var d0 = v; v = Math.max(0, N(x.h.dotIn(ent, x.o, { dmg: v, kind: opt.dotKind }))); if (v !== d0) tr(); } }); } catch (e) {}
        return v;
      };
      R.incoming._rm = 1;
    }
  };
  var init = function () { if (init.done) return; init.done = true; dropEvo(); calcTier(); catInit(); hookGen(); hookHeal(); hookEco(); hookRT(); bind(); hookTier(); baseText(); rebuild(); };
  hookGen(); bind(); hookTier();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else queueMicrotask(init);
  W.addEventListener('load', function () { setTimeout(init, 0); setTimeout(function () { hookHeal(); hookEco(); rebuild(); }, 800); });
  W.__afkRelicMechHas = function (k) { return !!M[k]; };
  W.__afkRelicMechTxtS = function (k, st) { var h = M[k]; if (!h || !(st >= 1)) return ''; try { return h.t(scale(h.v[h.s0 ? Math.min(st, h.v.length - 1) : Math.min(st, h.v.length) - 1], (TMUL[k] || 1.15) / 1.15)); } catch (e) { return ''; } };
  W.__afkRelicMechTxt = function (k, st) { var h = M[k]; if (!h) return ''; if (h.s0) { st = Math.max(1, Math.min(h.v.length - 1, st || 1)); try { return h.t(h.v[st]); } catch (e0) { return ''; } } st = Math.max(1, Math.min(h.v.length, st || 1)); try { return h.t(scale(h.v[st - 1], (TMUL[k] || 1.15) / 1.15)); } catch (e) { return ''; } };   
  W.__afkRelicMech = { M: M, ECHO: ECHO, HUNT: HUNT, CAT: CAT, CATKEY: CATKEY, TMUL: TMUL, SRCF: SRCF, collect: collect, textFor: textFor, hunterAffix: hunterAffix, tier: tier, _dealt: dealt, _taken: taken, _tick: tick, _kill: kill, _death: death, init: init, scale: scale, bump: function () { GEN++; },
    H: { P: P, N: N, X: X, RA: RA, tk: tk, on: on, party: party, isPlayer: isPlayer, isAlly: isAlly, hpOf: hpOf, mhpOf: mhpOf, mpOf: mpOf, setMp: setMp, heal: heal, shield: shield, alive: alive, mobs: mobs, target: target, others: others, nearest: nearest, hit: hit, later: later, panel: panel, roll: roll, pop: pop, note: note, stat: stat, hasHard: hasHard, bossDelay: bossDelay, mk: mk, vuln: vuln, vulnOf: vulnOf, acShred: acShred, dot: dot, dotLayers: dotLayers, dotLeft: dotLeft, clearDots: clearDots, S: S, cd: cd, petsUp: petsUp, lowest: lowest, def: def } };
})();

}catch(e){try{console.error("[pack] afk-relicmech.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
