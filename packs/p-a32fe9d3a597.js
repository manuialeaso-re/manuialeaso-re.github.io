 
;try{ 


(function () {
  'use strict';
  (function () {   
    if (document.getElementById('afk-ev-badges-css')) return;
    var st = document.createElement('style'); st.id = 'afk-ev-badges-css';
    st.textContent = '#afk-ev-badges{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;line-height:1.2;white-space:nowrap;font-size:13px;min-width:0}'
      + '#afk-ev-badges>span{margin-left:0!important}#afk-ev-badges:empty{display:none}'
      + '#map-view-panel>.panel-header>span:first-child{white-space:nowrap;min-width:0}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'regionboss', name: '\u5730\u5340\u9738\u4e3b', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u6bcf\u500b\u5730\u5340\u6709\u81ea\u5df1\u7684\u9738\u4e3b\uff1a\u5728\u8a72\u5730\u5340\u7684\u91ce\u5916\u8207\u5730\u76e3\u6bcf\u6b21\u51fa\u602a 1% \u73fe\u8eab\uff08\u540c\u5730\u5340 30 \u5206\u9418\u4e00\u6b21\uff09\uff0c\u5b88\u5728\u539f\u5730 5 \u5206\u9418\uff0c\u6253\u5012\u5f97\u5bf6\u7bb1\u8207\u9738\u4e3b\u7684\u8b49\u660e' });
  if (T && !T.enabled('regionboss')) return;
  if (!L || typeof DB === 'undefined' || !DB.mobs || typeof MAP_REGIONS === 'undefined') return;

  var RATE = 0.01, CD_MS = 30 * 60 * 1000, GAP_MS = 5 * 60 * 1000, DUR = 3000, LV_MIN = 15, REF = 65;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };
  var mobIdByName = function (n) { for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === n && !DB.mobs[k].boss) return k; return null; };
  var protoOf = function (n) { var hit = null; for (var k in DB.mobs) if (DB.mobs[k] && DB.mobs[k].n === n) { hit = k; if (!DB.mobs[k].afkTtmi) break; } return hit; };

  
  var R = [
    { r: 'silverknight', n: '\u80cc\u8a93\u7684\u9280\u9a0e\u58eb \u6b50\u5fb7', proto: '\u9ed1\u9a0e\u58eb', race: '\u9ed1\u9a0e\u58eb', e: 'none', mech: ['summon', 'enrage'], minion: '\u9ab7\u9acf',
      lore: '\u66fe\u7d93\u5b88\u885b\u9280\u9a0e\u58eb\u6751\u7684\u9a0e\u58eb\u3002\u70ba\u4e86\u6d3b\u4e0b\u53bb\u5411\u9ed1\u9a0e\u58eb\u5718\u4f4e\u982d\uff0c\u5f9e\u6b64\u5e36\u8457\u4ea1\u8005\u5728\u6751\u5916\u904a\u8569\u3002', trophy: '\u80cc\u8a93\u8005\u7684\u9280\u5fbd\u7ae0', ti: 'items/\u6cd5\u4ee4\u8ecd\u738b\u5fbd\u5370' },
    { r: 'fairyforest', n: '\u8150\u5316\u7684\u5361\u53f8\u7279\u4e4b\u738b', proto: '\u5361\u53f8\u7279', race: '\u5361\u53f8\u7279', e: 'earth', mech: ['regen', 'summon'], minion: '\u90a3\u9b6f\u52a0\u5996\u9b54',
      lore: '\u559d\u4e86\u88ab\u6c59\u67d3\u7684\u6cc9\u6c34\u800c\u5de8\u5927\u5316\u7684\u5361\u53f8\u7279\u3002\u5996\u7cbe\u5011\u8aaa\u7260\u7684\u6839\u624e\u9032\u4e86\u68ee\u6797\u7684\u50b7\u53e3\uff0c\u53ea\u8981\u9084\u7ad9\u8457\u5c31\u6703\u4e00\u76f4\u9577\u56de\u4f86\u3002', trophy: '\u8150\u5316\u7684\u6a39\u6839', ti: 'items/\u6c61\u6fc1\u5b89\u7279\u7684\u6a39\u679d' },
    { r: 'talkingisland', n: '\u86db\u5de2\u4e4b\u6bcd', proto: '\u963f\u52d2\u5c3c\u4e9e', race: '\u8718\u86db', e: 'earth', mech: ['summon', 'quake'], minion: '\u694a\u679c\u91cc\u6069',
      lore: '\u8aaa\u8a71\u4e4b\u5cf6\u5317\u65b9\u68ee\u6797\u6df1\u8655\u7684\u5de8\u5927\u6bcd\u86db\u3002\u7260\u7522\u4e0b\u7684\u694a\u679c\u91cc\u6069\uff0c\u5c31\u662f\u5cf6\u4e0a\u8718\u86db\u8d8a\u6253\u8d8a\u591a\u7684\u539f\u56e0\u3002', trophy: '\u6bcd\u86db\u7684\u6bd2\u56ca', ti: 'items/\u58ae\u843d\u4e4b\u6bd2' },
    { r: 'burningwillow', n: '\u6c89\u6c92\u7684\u6d77\u8cca\u738b \u5fb7\u96f7\u514b', proto: '\u5fb7\u96f7\u514b', race: '\u4e0d\u6b7b', e: 'water', mech: ['quake', 'summon'], minion: '\u6d77\u8cca\u9ab7\u9acf',
      lore: '\u6d77\u8cca\u5cf6\u50b3\u8aaa\u88e1\u6c89\u4e86\u8239\u7684\u6d77\u8cca\u738b\u3002\u6eff\u6708\u7684\u591c\u88e1\uff0c\u4ed6\u6703\u5e36\u8457\u8239\u54e1\u722c\u4e0a\u5cb8\uff0c\u7528\u5e7d\u9748\u70ae\u8f5f\u64ca\u6240\u6709\u9760\u8fd1\u5bf6\u85cf\u7684\u4eba\u3002', trophy: '\u6d77\u8cca\u738b\u7684\u91d1\u5e63', ti: 'items/\u91d1\u5e63' },
    { r: 'gludin', n: '\u53e4\u9b6f\u4e01\u7684\u5b88\u5893\u4eba', proto: '\u6b7b\u795e', race: '\u4e0d\u6b7b', e: 'earth', mech: ['summon', 'enrage'], minion: '\u98df\u5c4d\u9b3c',
      lore: '\u53e4\u9b6f\u4e01\u5893\u5712\u88e1\u6c92\u6709\u4eba\u8a18\u5f97\u540d\u5b57\u7684\u5b88\u5893\u4eba\u3002\u8ab0\u9a5a\u52d5\u4e86\u4ea1\u8005\uff0c\u4ed6\u5c31\u8b93\u8ab0\u4e00\u8d77\u7559\u4e0b\u4f86\u3002', trophy: '\u5b88\u5893\u4eba\u7684\u942e\u5200\u788e\u7247', ti: 'items/\u58ae\u843d\u942e\u5200' },
    { r: 'kent', n: '\u80af\u7279\u8349\u539f\u7684\u72c2\u66b4\u6b50\u5409', proto: '\u6b50\u5409', race: '\u6b50\u5409', e: 'none', mech: ['enrage', 'quake'], minion: '\u6b50\u5409',
      lore: '\u5728\u80af\u7279\u57ce\u5916\u7684\u8349\u539f\u4e0a\u6a6b\u885d\u76f4\u649e\u7684\u5de8\u5927\u6b50\u5409\u3002\u8173\u6b65\u4e00\u843d\uff0c\u5730\u9762\u5c31\u8ddf\u8457\u9707\u52d5\u3002', trophy: '\u72c2\u66b4\u6b50\u5409\u7684\u7360\u7259', ti: 'items/\u58ae\u843d\u4e4b\u7259' },
    { r: 'windwood', n: '\u5931\u63a7\u7684\u5be6\u9a57\u9ad4\u300c\u96f6\u865f\u300d', proto: '\u5be6\u9a57\u8b8a\u7570\u602a(\u5486\u54ee\u7ffc\u9b54)', race: '\u60e1\u9b54', e: 'wind', mech: ['shieldP', 'summon'], minion: '\u79d8\u5bc6\u5be6\u9a57\u5ba4\u9a0e\u5175',
      lore: '\u9b54\u65cf\u5be6\u9a57\u5ba4\u6700\u65e9\u7684\u4f5c\u54c1\uff0c\u9003\u51fa\u4f86\u4e4b\u5f8c\u4e00\u76f4\u5728\u98a8\u6728\u6c99\u6f20\u904a\u8569\u3002\u5916\u6bbc\u6703\u5f35\u958b\u4e00\u5c64\u64cb\u4f4f\u5200\u528d\u7684\u5c4f\u969c\u3002', trophy: '\u96f6\u865f\u7684\u5be6\u9a57\u6838\u5fc3', ti: 'items/\u7634\u6c23\u9b54\u77f3' },
    { r: 'heine', n: '\u66b4\u8d70\u7684\u53e4\u4ee3\u9ad8\u5d19', proto: '\u725b\u4eba\u9ad8\u5d19', race: '\u9ad8\u5d19', e: 'earth', mech: ['shieldM', 'quake'], minion: '\u9ad8\u5d19\u5b88\u8b77\u8005(\u77f3\u982d)',
      lore: '\u6d77\u97f3\u4e00\u5e36\u53e4\u738b\u570b\u7559\u4e0b\u7684\u9ad8\u5d19\u3002\u6838\u5fc3\u88e1\u523b\u8457\u62d2\u7d55\u9b54\u6cd5\u7684\u5492\u6587\uff0c\u66b4\u8d70\u4e4b\u5f8c\u8ab0\u4e5f\u505c\u4e0d\u4e0b\u4f86\u3002', trophy: '\u53e4\u4ee3\u9ad8\u5d19\u7684\u5492\u6587\u6838\u5fc3', ti: 'items/\u9ad8\u5d19\u4e4b\u5fc3' },
    { r: 'giran', n: '\u5947\u5ca9\u53e2\u6797\u7684\u864e\u738b', proto: '\u68ee\u6797\u8001\u864e', race: '\u52d5\u7269', e: 'water', mech: ['enrage', 'regen'], minion: '\u68ee\u6797\u8001\u864e',
      lore: '\u5947\u5ca9\u53e2\u6797\u6700\u6df1\u8655\u7684\u8001\u864e\u4e4b\u738b\u3002\u7375\u4eba\u8aaa\u7260\u7684\u50b7\u53e3\u4e00\u8f49\u773c\u5c31\u6703\u7652\u5408\uff0c\u8981\u4e00\u53e3\u6c23\u6253\u5012\u3002', trophy: '\u864e\u738b\u7684\u6bdb\u76ae', ti: 'items/\u5947\u7f8e\u62c9\u4e4b\u76ae(\u7345\u5b50)' },
    { r: 'dragonvalley', n: '\u9f8d\u4e4b\u8c37\u7684\u53e4\u8001\u98db\u9f8d', proto: '\u98db\u9f8d', race: '\u98db\u9f8d', e: 'wind', mech: ['quake', 'enrage'], minion: '\u601d\u514b\u5df4',
      lore: '\u5728\u9f8d\u4e4b\u8c37\u4e0a\u7a7a\u76e4\u65cb\u4e86\u5e7e\u767e\u5e74\u7684\u8001\u98db\u9f8d\u3002\u7260\u4e00\u843d\u5730\uff0c\u9f8d\u606f\u5c31\u6703\u6383\u904e\u6574\u7247\u5c71\u8c37\u3002', trophy: '\u53e4\u8001\u98db\u9f8d\u7684\u9c57\u7247', ti: 'items/\u98db\u9f8d\u7684\u722a\u5b50' },
    { r: 'witon', n: '\u7194\u5ca9\u4e4b\u5fc3 \u963f\u897f\u5854\u57fa\u5967', proto: '\u963f\u897f\u5854\u57fa\u5967', race: '\u963f\u897f\u5854\u57fa\u5967', e: 'fire', mech: ['quake', 'shieldP'], minion: '\u706b\u8725\u8734',
      lore: '\u706b\u9f8d\u7a9f\u7194\u5ca9\u88e1\u9577\u51fa\u4f86\u7684\u963f\u897f\u5854\u57fa\u5967\u4e4b\u738b\u3002\u7194\u5ca9\u5916\u6bbc\u64cb\u5f97\u4f4f\u5200\u528d\uff0c\u5674\u767c\u6642\u6574\u500b\u6d1e\u7a9f\u90fd\u5728\u71c3\u71d2\u3002', trophy: '\u7194\u5ca9\u4e4b\u5fc3', ti: 'items/\u4e0d\u6b7b\u9ce5\u4e4b\u5fc3' },
    { r: 'oren', n: '\u6b50\u745e\u96ea\u539f\u7684\u96ea\u602a\u738b', proto: '\u96ea\u602a', race: '\u52d5\u7269', e: 'water', mech: ['summon', 'quake'], minion: '\u96ea\u602a',
      lore: '\u6b50\u745e\u96ea\u539f\u4e0a\u6700\u5927\u7684\u96ea\u602a\u3002\u7260\u4e00\u543c\uff0c\u96ea\u5d29\u5c31\u5f9e\u5c71\u4e0a\u6efe\u4e0b\u4f86\uff0c\u65cf\u7fa4\u8ddf\u8457\u885d\u4e0b\u5c71\u3002', trophy: '\u96ea\u602a\u738b\u7684\u5fc3\u81df', ti: 'items/\u96ea\u602a\u4e4b\u5fc3' },
    { r: 'aden', n: '\u9ec3\u660f\u5c71\u8108\u7684\u5de8\u4eba\u738b', proto: '\u53e4\u4ee3\u5de8\u4eba', race: '\u5de8\u4eba', e: 'earth', mech: ['quake', 'enrage'], minion: null,
      lore: '\u53e4\u4ee3\u5de8\u4eba\u4e00\u65cf\u6700\u5f8c\u7684\u738b\uff0c\u5b88\u8457\u9ec3\u660f\u5c71\u8108\u7684\u5c71\u53e3\u3002\u4ed6\u6bcf\u8e0f\u4e00\u6b65\uff0c\u5c71\u8108\u5c31\u8ddf\u8457\u6416\u6643\u3002', trophy: '\u5de8\u4eba\u738b\u7684\u81c2\u74b0', ti: 'items/\u6230\u58eb\u7684\u5370\u8a18(\u6cf0\u5766\uff1a\u5ca9\u77f3)' },
    { r: 'tower', n: '\u50b2\u6162\u4e4b\u5854\u7684\u5b88\u9580\u4eba', proto: '\u95c7\u9ed1\u7684\u9a0e\u58eb\u8303\u5fb7', race: '\u4e9e\u4eba', e: 'none', mech: ['shieldM', 'shieldP'], minion: null,
      lore: '\u50b2\u6162\u4e4b\u5854\u5efa\u6210\u6642\u5c31\u7ad9\u5728\u5854\u88e1\u7684\u5b88\u9580\u4eba\u3002\u4ed6\u8f2a\u6d41\u5f35\u958b\u5169\u7a2e\u5c4f\u969c\uff0c\u53ea\u8b93\u61c2\u5f97\u8b8a\u63db\u6230\u6cd5\u7684\u4eba\u901a\u904e\u3002', trophy: '\u5b88\u9580\u4eba\u7684\u9470\u5319', ti: 'items/\u53e4\u4ee3\u9470\u5319' },
    { r: 'rastabad', n: '\u53db\u4e82\u7684\u9ed1\u6697\u9577\u8001', proto: '\u9577\u8001\uff0e\u742a\u5a1c', race: '\u62c9\u65af\u5854\u5df4\u5fb7', e: 'none', mech: ['shieldM', 'summon'], minion: '\u95c7\u9ed1\u541b\u738b',
      lore: '\u60f3\u5728\u9577\u8001\u6703\u8b70\u4e4b\u5916\u53e6\u7acb\u541b\u738b\u7684\u9ed1\u6697\u9577\u8001\u3002\u4ed6\u7528\u9ed1\u9b54\u6cd5\u64cb\u4e0b\u5492\u6587\uff0c\u547d\u4ee4\u51a5\u6cd5\u8ecd\u66ff\u4ed6\u6230\u9b25\u3002', trophy: '\u53db\u4e82\u9577\u8001\u7684\u5370\u6212', ti: 'items/\u51a5\u6cd5\u8ecd\u738b\u5fbd\u5370' }
  ];
  var MECH_N = { summon: '\u53ec\u559a', enrage: '\u72c2\u66b4', quake: '\u9707\u5730', regen: '\u518d\u751f', shieldM: '\u9b54\u6cd5\u5c4f\u969c', shieldP: '\u7269\u7406\u5c4f\u969c' };
  var MECH_D = { summon: '\u6bcf 45 \u79d2\uff0c\u624b\u4e0b\u5c11\u65bc 2 \u540d\u6642\u53eb 2 \u540d', enrage: 'HP 30% \u4ee5\u4e0b\u72c2\u66b4\uff1a\u653b\u64ca\u901f\u5ea6 ×1.5\u3001\u9020\u6210\u7684\u50b7\u5bb3 ×1.3', quake: '\u6bcf 30 \u79d2\u5168\u968a\u53d7\u5230\u6700\u5927 HP 6% \u7684\u50b7\u5bb3',
    regen: '\u6bcf 10 \u79d2\u56de\u5fa9\u6700\u5927 HP 2%', shieldM: '\u6bcf 40 \u79d2\u5f35\u958b 6 \u79d2\uff1a\u9b54\u6cd5\u50b7\u5bb3\u7121\u6548\uff08\u5e7b\u8853\u58eb\u300c\u7c89\u788e\u80fd\u91cf\u300d\u6253\u7834\uff09', shieldP: '\u6bcf 40 \u79d2\u5f35\u958b 6 \u79d2\uff1a\u7269\u7406\u50b7\u5bb3\u7121\u6548\uff08\u5996\u7cbe\u300c\u6c61\u6fc1\u4e4b\u6c34\u300d\u6c96\u6563\uff09' };
  var regionLabel = {}; MAP_REGIONS.forEach(function (x) { regionLabel[x.key] = x.label; });
  var BY = {}, TTMI = {};
  try { ((W.AFK_TTMI_ITEMS && W.AFK_TTMI_ITEMS.items) || []).forEach(function (id) { TTMI[id] = 1; }); } catch (e) {}
  R.forEach(function (b) {
    b.id = 'afk_rb_' + b.r; b.label = regionLabel[b.r] || b.r; b.trophyId = 'afk_rb_tr_' + b.r;
    var pk = protoOf(b.proto), base = pk ? JSON.parse(JSON.stringify(DB.mobs[pk])) : {};
    ['n', 'afkTtmi', 'hard', 'img', 'boss', 'mag', 'mag2', 'mag3'].forEach(function (k) { delete base[k]; });
    L.addMob(b.id, Object.assign(base, { s: 'L', beh: '\u4e3b\u52d5', lv: REF }, { n: b.n, boss: true, race: b.race, e: b.e, hp: 30000, ac: -65, mr: 90, exp: 5000, goldMin: 3000, goldMax: 7000,
      atkSpd: 1.6, dmg: [3, 40], db: 40, hit: 80, afkRb: b.r,
      mag: { skn: b.n.split(' ').pop() + '\u7684\u91cd\u64ca', cd: 70, chance: 0.4, dmg: [4, 60], db: 80, ele: b.e === 'none' ? 'none' : b.e, alwaysHit: true } }), b.proto);
    try { if (typeof MOB_DROPS !== 'undefined' && !MOB_DROPS[b.n] && MOB_DROPS[b.proto]) MOB_DROPS[b.n] = MOB_DROPS[b.proto].filter(function (x) { return !TTMI[x[0]] && !(DB.items[x[0]] && DB.items[x[0]].questItem); }).map(function (x) { return x.slice(); }); } catch (e) {}   
    L.addItem(b.trophyId, { n: b.trophy, type: 'misc', c: 'text-amber-200', img: IC(b.ti), p: 2000, afkRbTrophy: b.r,
      d: b.label + '\u7684\u9738\u4e3b\u300c' + b.n + '\u300d\u7559\u4e0b\u7684\u8b49\u660e\u3002' + b.lore + '\uff08\u7279\u6b8a\u6536\u85cf\uff1a\u5730\u5340\u9738\u4e3b\uff09' });
    BY[b.r] = b;
  });

  
  var BOX = 'afk_rb_box';
  L.addItem(BOX, { n: '\u5730\u5340\u9738\u4e3b\u7684\u5bf6\u7bb1', type: 'misc', eff: 'afk_rb_box', c: 'text-amber-300', img: IC('items/\u6230\u58eb\u7684\u5370\u8a18(\u4ea1\u547d\u4e4b\u5f92)'), p: 0, afkRbBox: true,    
    d: '\u6253\u5012\u5730\u5340\u9738\u4e3b\u5f97\u5230\u7684\u5bf6\u7bb1\u3002\u6253\u958b\u96a8\u6a5f\u5f97\u5230\uff1a\u9b54\u6cd5\u7d50\u6676\u9ad4 20\uff5e40\uff0855%\uff09\u3001\u91d1\u5e63\uff08\u9738\u4e3b\u7b49\u7d1a×1,000\uff0c10%\uff09\u3001\u795d\u798f\u7684 \u5c0d\u76d4\u7532\u65bd\u6cd5\u7684\u5377\u8ef8\uff0820%\uff09\u3001\u795d\u798f\u7684 \u5c0d\u6b66\u5668\u65bd\u6cd5\u7684\u5377\u8ef8\uff0810%\uff09\u3001\u9f8d\u4e4b\u947d\u77f3 ×3\uff085%\uff09\u3002' });
  var CRYSTAL = function () { try { return W.AFK_TTMI_ITEMS.resolve(7102); } catch (e) { return null; } };
  var rint = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var openBox = function (it) {
    var p = P(); if (!p || !it) return;
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    var r = Math.random(), got = '', lv = Number(it.rbLv) || Number(p.lv) || 30;
    if (r < 0.55 && CRYSTAL() && DB.items[CRYSTAL()]) { var n = rint(20, 40); gainItem(CRYSTAL(), n, true, true); got = DB.items[CRYSTAL()].n + ' ×' + n; }
    else if (r < 0.65) { var g = Math.min(120, lv) * 1000; p.gold = (Number(p.gold) || 0) + g; got = g.toLocaleString() + ' \u91d1\u5e63'; }
    else if (r < 0.85) { gainItem('scroll_armor_b', 1, true, true); got = DB.items.scroll_armor_b.n; }
    else if (r < 0.95) { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; }
    else { var ok = false; try { ok = !!(W.pandoraAdjustSharedDiamonds(3) || {}).ok; } catch (e) {} if (ok) got = '\u9f8d\u4e4b\u947d\u77f3 ×3'; else { gainItem('scroll_weapon_b', 1, true, true); got = DB.items.scroll_weapon_b.n; } }
    sys('<span class="text-amber-300">\u6253\u958b\u5730\u5340\u9738\u4e3b\u7684\u5bf6\u7bb1\uff1a' + got + '</span>');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; });
      if (it && it.id === BOX && !it.lock) { openBox(it); try { var left = p.inv.find(function (x) { return x.uid === uid; }); if (left && typeof openModal === 'function') openModal(left, false); else if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
  }

  
  var catOf = function (id) { if (typeof MAP_CATEGORIES === 'undefined') return null; for (var k in MAP_CATEGORIES) if ((MAP_CATEGORIES[k] || []).some(function (m) { return m.v === id; })) return k; return null; };
  var NO = { training: 1, dream_island: 1, barlog_room: 1, town_pride: 1 };
  var okMap = function (id) {
    if (W.__afkKurtHunt && W.__afkKurtHunt.okMap) return W.__afkKurtHunt.okMap(id);
    if (!id || id === 'rift_battle' || NO[id] || /^afk_|^dom_tower|^town_/.test(id)) return false;
    var c = catOf(id); if (c !== 'wild' && c !== 'dungeon' && c !== 'tower' && c !== 'pirate_island') return false;
    if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(id) >= 0) return false;
    if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[id]) return false;
    if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[id]) return false;
    if ((W.__afkNoOfflineMaps || []).indexOf(id) >= 0) return false;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(id)) return false; } catch (e) {}
    return !!(DB.maps[id] && DB.maps[id].length);
  };
  var regionOf = function (id) { try { var al = typeof W.__afkRbRegionOf === 'function' ? W.__afkRbRegionOf(id, Object.keys(BY)) : null; if (al && BY[al]) return al; var k = typeof mapRegionOf === 'function' ? mapRegionOf(id) : null; return k && BY[k] ? k : null; } catch (e) { return null; } };   
  var mapLv = function (id) { var ls = (DB.maps[id] || []).map(function (k) { return DB.mobs[k]; }).filter(function (m) { return m && !m.boss; }).map(function (m) { return Number(m.lv) || 1; }); return ls.length ? Math.round(ls.reduce(function (a, b) { return a + b; }, 0) / ls.length) : 1; };
  var levelFor = function (id) { return Math.max(18, Math.min(120, mapLv(id) + 5)); };
  var scale = function (base, Lv, hpMult) {
    var k = Lv / REF, m = JSON.parse(JSON.stringify(base));
    m.lv = Lv; m.hp = Math.max(1, Math.round(base.hp * Math.pow(k, 2.5) * (hpMult || 1)));
    if (Array.isArray(base.dmg)) m.dmg = [base.dmg[0], Math.max(2, Math.round(base.dmg[1] * k))];
    m.db = Math.max(0, Math.round((base.db || 0) * Math.pow(k, 1.3))); m.hit = Math.round((base.hit || 0) * k); m.ac = Math.round((base.ac || 0) * k); m.mr = Math.round((base.mr || 0) * k);
    ['mag', 'mag2'].forEach(function (f) { var s = m[f]; if (!s) return; if (Array.isArray(s.dmg)) { s.dmg = [s.dmg[0], Math.max(2, Math.round(s.dmg[1] * k))]; s.db = Math.round((s.db || 0) * Math.pow(k, 1.3)); } });
    m.exp = Math.round((base.exp || 0) * k * k * 3); m.goldMin = Math.round((base.goldMin || 0) * k * 3); m.goldMax = Math.round((base.goldMax || 0) * k * 3);
    return m;
  };
  var allyCount = function () { var p = P(); return p ? (p.allies || []).filter(Boolean).length : 0; };

  
  var act = null;
  var store = function () { var p = P(); if (!p) return { cd: {}, gap: 0, stats: {} }; if (!p.afkRb || typeof p.afkRb !== 'object') p.afkRb = { cd: {}, gap: 0, stats: {} }; p.afkRb.cd = p.afkRb.cd || {}; p.afkRb.stats = p.afkRb.stats || {}; return p.afkRb; };
  var stat = function (r) { var s = store().stats; return s[r] || (s[r] = { met: 0, kills: 0, first: 0 }); };
  var busy = function () {
    try { if (W.__afkWorldEvents && W.__afkWorldEvents.active && W.__afkWorldEvents.active()) return true; } catch (e) {}
    try { if (W.__afkKurtHunt && W.__afkKurtHunt.hunt && W.__afkKurtHunt.hunt()) return true; } catch (e) {}
    try { if (W.__afkGhostShip && W.__afkGhostShip.run && W.__afkGhostShip.run()) return true; } catch (e) {}
    try { if (typeof W.__afkOfflineNow === 'function' && W.__afkOfflineNow()) return true; } catch (e) {}
    return false;
  };
  var canTrigger = function (mapId) {
    var p = P(); if (!p || act || p.dead || (Number(p.lv) || 0) < LV_MIN || busy()) return null;
    if (p.classicMode) return null;   
    if (p.sherineWorld && !p.sherineMad && !p.classicMode) return null;   
    if (!okMap(mapId)) return null;
    var r = regionOf(mapId); if (!r) return null;
    var s = store(); if (Date.now() < (Number(s.gap) || 0) || Date.now() < (Number(s.cd[r]) || 0)) return null;
    return r;
  };
  var onField = function (role) { return (mapState.mobs || []).map(function (m, i) { return [m, i]; }).filter(function (x) { var m = x[0]; return m && act && m._afkRb === act.r && !m._dead && m.curHp > 0 && (role === 'boss' ? m._rbBoss : role === 'minion' ? m._rbMinion : true); }); };
  var badge = function () {
    try {
      var el = document.getElementById('afk-rb-badge');
      if (!act) { if (el) el.remove(); return; }
      var host = document.getElementById('afk-ev-badges');
      if (!host) { var sa = document.getElementById('status-alerts'); if (!sa || !sa.parentNode) return; host = document.createElement('span'); host.id = 'afk-ev-badges'; host.className = 'text-sm'; host.style.cssText = 'font-weight:bold;font-variant-numeric:tabular-nums;white-space:nowrap'; sa.parentNode.insertBefore(host, sa.nextSibling); }
      if (!el) { el = document.createElement('span'); el.id = 'afk-rb-badge'; el.style.cssText = 'font-weight:bold;margin-left:6px;color:#fcd34d'; host.appendChild(el); }
      var s = Math.max(0, Math.ceil(act.left / 10)), mm = Math.floor(s / 60), ss = s % 60;
      var tx = '\ud83d\udc51 ' + BY[act.r].label + '\u9738\u4e3b ' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss; if (el.textContent !== tx) el.textContent = tx;
    } catch (e) {}
  };
  var start = function (r, idx) {
    var b = BY[r], cur = mapState.current, Lv = levelFor(cur), p = P();
    var m = scale(DB.mobs[b.id], Lv, 1 + 0.15 * allyCount());
    var mob = L.boss.place(idx, m, { mobId: b.id, _afkRb: r, _rbBoss: true, _rbL: Lv });
    if (!mob) return false;
    
    var DBS = W.__afkDreamBoss, swarm = 0;
    try {
      if (DBS && DBS.on && DBS.on() && Math.random() < DBS.SWARM) {
        (mapState.mobs || []).forEach(function (o, j) {
          if (j === idx || (o && !o._dead && (o.boss || o._afkFinal))) return;
          if (L.boss.place(j, scale(DB.mobs[b.id], Lv, 1 + 0.15 * allyCount()), { mobId: b.id, _afkRb: r, _rbBoss: true, _rbL: Lv, _rbSwarmCopy: true })) swarm++;
        });
        if (swarm) mob._rbSwarm = swarm;
      }
    } catch (e) { console.warn('[AFK-region-boss] swarm', e); }
    act = { r: r, map: cur, left: DUR, L: Lv, summonAt: tk() + 150, quakeAt: tk() + 300, regenAt: tk() + 100, shieldAt: tk() + 200, shieldKind: 0, enraged: false, swarm: swarm };
    store().cd[r] = Date.now() + CD_MS; store().gap = Date.now() + GAP_MS; stat(r).met++;
    try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(mob); } catch (e) {}
    try { if (!S().ff) renderMobs(); } catch (e) {}
    sys('<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 8px #000">\ud83d\udc51 ' + esc(b.label) + '\u7684\u9738\u4e3b\u300c' + esc(b.n) + '\u300d\u51fa\u73fe\u4e86\uff01</span><span class="text-slate-300">\uff08Lv' + Lv + '\uff0c' + (dreamUp() ? b.mech.map(function (k) { return MECH_N[k]; }).join('\u3001') + '\uff1b' : '') + '5 \u5206\u9418\u5167\u6253\u5012\uff0c\u63db\u5730\u5716\u5b83\u5c31\u56de\u5de2\u7a74\uff09</span>');
    if (swarm) sys('<span class="font-bold" style="color:#fcd34d;text-shadow:0 0 8px #000">\ud83d\udc51 \u9738\u4e3b\u7fa4\uff01\u5834\u4e0a ' + (swarm + 1) + ' \u96bb\u90fd\u662f\u300c' + esc(b.n) + '\u300d\uff01</span>');
    badge();
    return true;
  };
  var end = function (why) {
    if (!act) return;
    var b = BY[act.r];
    onField().forEach(function (x) { if (why !== 'kill' || !x[0]._rbBoss) mapState.mobs[x[1]] = null; });
    try { if (!S().ff) renderMobs(); } catch (e) {}
    if (why === 'leave') sys('<span style="color:#fcd34d">\ud83d\udc51 ' + esc(b.n) + ' \u56de\u5230\u4e86\u5de2\u7a74\u3002</span>');
    else if (why === 'time') sys('<span style="color:#fcd34d">\ud83d\udc51 ' + esc(b.n) + ' \u4e0d\u518d\u7406\u6703\u4f60\u5011\uff0c\u56de\u5230\u4e86\u5de2\u7a74\u3002</span>');
    else if (why === 'kill') sys('<span class="font-bold" style="color:#fcd34d">\ud83d\udc51 ' + esc(b.label) + '\u7684\u9738\u4e3b\u300c' + esc(b.n) + '\u300d\u5012\u4e0b\u4e86\uff01</span>');
    store().gap = Date.now() + GAP_MS;
    act = null; badge();
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var r = oSpawn.apply(this, arguments);
      try {
        var m = mapState.mobs && mapState.mobs[idx];
        if (m && !m.boss && !m._afkWe && !m._afkKurt && !m._afkRb && !act) { var rg = canTrigger(mapState.current); if (rg && Math.random() < (typeof W.__afkEventRateMult === 'function' ? (Number(W.__afkEventRateMult(mapState.current)) || 1) : 1) * RATE + (typeof W.__afkRbRateAdd === 'function' ? (Number(W.__afkRbRateAdd(rg)) || 0) : 0)) start(rg, idx); }       
      } catch (e) { console.warn('[AFK-region-boss] spawn', e); }
      return r;
    };
  }

  
  
  var dreamUp = function () { try { return !!((W.__afkDreamHell && W.__afkDreamHell.on && W.__afkDreamHell.on()) || (W.__afkDimRiftOn && W.__afkDimRiftOn())); } catch (e) { return false; } };
  var has = function (k) { if (!dreamUp()) return false; return BY[act.r].mech.indexOf(k) >= 0; };
  var skills = function (m) {
    var t = tk(), b = BY[act.r];
    if (L.boss.halted(m)) { ['summonAt', 'quakeAt', 'regenAt', 'shieldAt'].forEach(function (k) { act[k]++; }); return; }
    if (has('enrage') && !act.enraged && m.curHp <= m.hp * 0.3) {
      act.enraged = true; m._rbEnraged = true; m.atkSpd = Math.max(0.3, (Number(m.atkSpd) || 1.6) / 1.5);
      clog('<span class="font-bold" style="color:#f87171">\u3010\u72c2\u66b4\u3011</span>' + esc(m.n) + ' \u6012\u543c\u8d77\u4f86\u2014\u2014\u653b\u64ca\u901f\u5ea6 ×1.5\u3001\u50b7\u5bb3 ×1.3\uff01');
    }
    if (has('summon') && t >= act.summonAt) {
      act.summonAt = t + 450;
      var mid = b.minion && mobIdByName(b.minion);
      if (mid && onField('minion').length < 2) { var n = L.boss.summon(mid, 2, { _afkRb: act.r, _rbMinion: true }); if (n) clog('<span class="font-bold" style="color:#fcd34d">\u3010\u53ec\u559a\u3011</span>' + esc(m.n) + ' \u53eb\u4f86\u4e86 ' + n + ' \u540d' + esc(b.minion) + '\u3002'); }
    }
    if (has('quake') && t >= act.quakeAt) {
      act.quakeAt = t + 300;
      L.boss.party().forEach(function (x) { if (!x || x.dead || x._downed) return; var mx = x === P() ? (x.mhp || 1) : (x.mhp || x.curHp || 1); L.boss.hurt(x, mx * 0.06, true, m); });
      clog('<span class="font-bold" style="color:#fb923c">\u3010\u9707\u5730\u3011</span>' + esc(m.n) + ' \u91cd\u91cd\u8e0f\u5730\u2014\u2014\u5168\u968a\u53d7\u5230\u6700\u5927 HP 6% \u7684\u50b7\u5bb3\u3002');
    }
    if (has('regen') && t >= act.regenAt) { act.regenAt = t + 100; if (m.curHp < m.hp) m.curHp = Math.min(m.hp, m.curHp + Math.ceil(m.hp * 0.02)); }
    if ((has('shieldM') || has('shieldP')) && t >= act.shieldAt) {
      act.shieldAt = t + 400;
      var kinds = ['shieldM', 'shieldP'].filter(has), k = kinds[act.shieldKind++ % kinds.length], magic = k === 'shieldM';
      m._reflectWall = { kind: magic ? 'magic' : 'phys', until: t + 60, block: true, afkRb: true };
      clog('<span class="font-bold" style="color:#a78bfa">\u3010' + MECH_N[k] + '\u3011</span>' + esc(m.n) + ' \u5f35\u958b\u4e86' + MECH_N[k] + '\u2014\u20146 \u79d2\u5167' + (magic ? '\u9b54\u6cd5' : '\u7269\u7406') + '\u50b7\u5bb3\u7121\u6548' + (magic ? '\uff08\u5e7b\u8853\u58eb\u7684\u7c89\u788e\u80fd\u91cf\u53ef\u4ee5\u6253\u7834\uff09' : '\uff08\u5996\u7cbe\u7684\u6c61\u6fc1\u4e4b\u6c34\u53ef\u4ee5\u6c96\u6563\uff09') + '\u3002');
    }
  };
  var step = function () {
    if (!act) return;
    var p = P(); if (!p) return;
    if (mapState.current !== act.map) { end('leave'); return; }
    var bb = onField('boss')[0];
    if (!bb) { end('leave'); return; }
    act.left--;
    if (act.left <= 0) { end('time'); return; }
    skills(bb[0]);
    if (tk() % 10 === 0) badge();
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { step(); } catch (e) { console.warn('[AFK-region-boss] tick', e); } } return r; };
  }
  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { return mob && mob._rbEnraged && mob._afkRb ? 1.3 : 1; });
  
  if (typeof W.reflectWallOnDamage === 'function') {
    var oRW = W.reflectWallOnDamage;
    W.reflectWallOnDamage = function (mob) {
      var w = mob && mob._reflectWall; if (!w || !w.afkRb || typeof W.logCombat !== 'function') return oRW.apply(this, arguments);
      var oLog = W.logCombat;
      W.logCombat = function (h, c) { return oLog.call(this, String(h).replace('\u3010\u6050\u6016\u7684\u9762\u8c8c\u3011', '\u3010\u9738\u4e3b\u7684\u5c4f\u969c\u3011'), c); };
      try { return oRW.apply(this, arguments); } finally { W.logCombat = oLog; }
    };
  }
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && m._rbBoss && !m._rbPaid && act && m._afkRb === act.r) {
          m._rbPaid = true;
          var b = BY[act.r], st = stat(act.r), got = [];
          gainItem(BOX, 1, true, true); got.push(DB.items[BOX].n);
          try { var p = P(), bx = p && p.inv.filter(function (x) { return x && x.id === BOX; }).pop(); if (bx && !bx.rbLv) bx.rbLv = m._rbL; } catch (e) {}
          gainItem(b.trophyId, 1, true, true); got.push(b.trophy);
          st.kills++; if (!st.first) st.first = Date.now();
          if (got.length) sys('<span class="text-amber-300">' + esc(m.n) + ' \u7559\u4e0b\u4e86\uff1a' + got.join('\u3001') + '</span>');
          if (!onField('boss').length) end('kill');   
        }
      } catch (e) { console.warn('[AFK-region-boss] kill', e); }
      return r;
    };
  }

  
  var PLAIN_SHERINE_BOSS = 0.5;
  (function () {
    var prev = W.__afkBossChanceAdj;
    W.__afkBossChanceAdj = function (c) {
      if (typeof prev === 'function') c = prev(c);
      var p = P();
      if (p && p.sherineWorld && !p.sherineMad && !p.classicMode) c = c * PLAIN_SHERINE_BOSS;
      return c;
    };
  })();
  W.__afkRegionBoss = { PLAIN_SHERINE_BOSS: PLAIN_SHERINE_BOSS, LIST: R, BY: BY, RATE: RATE, CD_MS: CD_MS, GAP_MS: GAP_MS, DUR: DUR, LV_MIN: LV_MIN, BOX: BOX, MECH_N: MECH_N, MECH_D: MECH_D,
    active: function () { return act; }, canTrigger: canTrigger, regionOf: regionOf, okMap: okMap, levelFor: levelFor, stats: stat, store: store, step: step, end: end, openBox: openBox,
    start: function (r) { var ms = mapState.mobs || [], i; for (i = 0; i < ms.length; i++) if (!ms[i] || ms[i]._dead) break; if (i >= ms.length) for (i = 0; i < ms.length; i++) if (ms[i] && !ms[i].boss) break; if (i >= ms.length) return false; return start(r || regionOf(mapState.current), i); } };
  try { console.log('[AFK-region-boss] \u5df2\u8f09\u5165\uff1a\u5730\u5340\u9738\u4e3b ' + R.length + ' \u540d'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-region-boss.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  (function () {   
    if (document.getElementById('afk-ev-badges-css')) return;
    var st = document.createElement('style'); st.id = 'afk-ev-badges-css';
    st.textContent = '#afk-ev-badges{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;line-height:1.2;white-space:nowrap;font-size:13px;min-width:0}'
      + '#afk-ev-badges>span{margin-left:0!important}#afk-ev-badges:empty{display:none}'
      + '#map-view-panel>.panel-header>span:first-child{white-space:nowrap;min-width:0}';
    (document.head || document.documentElement).appendChild(st);
  })();
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'hunter', name: '\u9b54\u7269\u7375\u4eba\u6a21\u5f0f\uff08\u5192\u96aa\u8005\u516c\u6703\uff09', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u5192\u96aa\u8005\u516c\u6703\u7684\u72e9\u7375\u59d4\u8a17\u8207\u5192\u96aa\u8005\u7b49\u7d1a F\uff5eS\uff08\u6bcf\u500b\u89d2\u8272\u5404\u81ea\u8a08\u7b97\uff0c\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\uff09\uff1bS \u7d1a\u624d\u80fd\u6311\u6230\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64' });
  if (T && !T.enabled('hunter')) return;
  if (!L || typeof DB === 'undefined' || !DB.towns) return;

  var RANKS = [['F', 0, '#94a3b8'], ['E', 100, '#a3e635'], ['D', 300, '#4ade80'], ['C', 600, '#38bdf8'], ['B', 1000, '#818cf8'], ['A', 1500, '#f472b6'], ['S', 2000, '#fbbf24']];
  var DAY_MAX = 5, CD_MS = 0, ACTIVE_MAX = 3, BOARD_N = 4;
  var LV_BELOW = 10, LV_ABOVE = 2, LV_DRIFT = 5;   
  var PTS = { kill: 10, rb: 25, we: 25 }, BADGE = { kill: 1, rb: 3, we: 3 }, BONUS_PTS = 15;
  var PER_RANK = { mhp: 30, mmp: 15, drop: 0.03 };
  var S_BUFF = { dr: 0.10, atk: 0.10, gazeCut: 0.5, shieldPct: 0.10, shieldSec: 15 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = L.esc, sys = L.sys, clog = L.clog;
  var IC = function (p) { return 'assets/icons/' + p + '.png'; };
  var classic = function (p) { return !!(p && p.classicMode); };

  
  var store = function (p) {
    p = p || P(); if (!p) return null;
    if (!p.afkHunter || typeof p.afkHunter !== 'object') p.afkHunter = { pts: 0, done: 0, badges: 0, day: '', today: 0, nextAt: 0, board: [], active: [], seq: 0, kinds: {} };
    var h = p.afkHunter; ['board', 'active'].forEach(function (k) { if (!Array.isArray(h[k])) h[k] = []; }); if (!h.kinds) h.kinds = {};
    return h;
  };
  var rankIdx = function (p) { if (!p || classic(p)) return 0; var h = p.afkHunter, pts = (h && Number(h.pts)) || 0, r = 0; if (W.__afkTpNum) pts = W.__afkTpNum(p, 'hunter', pts); for (var i = 0; i < RANKS.length; i++) if (pts >= RANKS[i][1]) r = i; return r; };
  var rankOf = function (p) { return RANKS[rankIdx(p)]; };
  var isS = function (p) { return !!p && !classic(p) && rankIdx(p) >= RANKS.length - 1; };
  var today = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) {
    if (!p || classic(p) || !p.afkHunter) return; var r = rankIdx(p); if (!r) return;
    p.mhp = (Number(p.mhp) || 0) + PER_RANK.mhp * r; p.mmp = (Number(p.mmp) || 0) + PER_RANK.mmp * r;
  });
  if (typeof W.partyDropRate === 'function') {
    var oDrop = W.partyDropRate;
    W.partyDropRate = function (rate) { var p = P(), r = (p && !classic(p)) ? rankIdx(p) : 0; return oDrop.call(this, r ? (Number(rate) || 0) * (1 + PER_RANK.drop * r) : rate); };
  }

  
  
  var SET = [
    { id: 'afk_hunter_helm', n: '\u5192\u96aa\u8005\u7684\u5e3d\u5b50', slot: 'helm', img: 'armors/\u76ae\u5e3d\u5b50', rank: 1, cost: 10 },
    { id: 'afk_hunter_gloves', n: '\u5192\u96aa\u8005\u7684\u624b\u5957', slot: 'gloves', img: 'armors/\u624b\u5957', rank: 2, cost: 20 },
    { id: 'afk_hunter_boots', n: '\u5192\u96aa\u8005\u7684\u9577\u9774', slot: 'boots', img: 'armors/\u653e\u7267\u8005\u7684\u76ae\u9774', rank: 3, cost: 30 },
    { id: 'afk_hunter_cloak', n: '\u5192\u96aa\u8005\u7684\u6597\u7bf7', slot: 'cloak', img: 'armors/\u72fc\u76ae\u6597\u7bf7', rank: 4, cost: 40 }
  ];
  var GROW = {   
    afk_hunter_helm: { 1: { ac: 2, mr: 2, mhp: 20, hpR: 1 }, 2: { ac: 3, mr: 4, mhp: 40, hpR: 2 }, 3: { ac: 4, mr: 6, mhp: 60, hpR: 3 }, 4: { ac: 5, mr: 8, mhp: 80, hpR: 4 }, 5: { ac: 6, mr: 10, mhp: 100, hpR: 5 } },
    afk_hunter_gloves: { 2: { ac: 2, extraHit: 1 }, 3: { ac: 3, extraHit: 2, extraDmg: 1 }, 4: { ac: 4, extraHit: 3, extraDmg: 1 }, 5: { ac: 5, extraHit: 4, extraDmg: 2 } },
    afk_hunter_boots: { 3: { ac: 3, er: 2, mr: 4, mhp: 40 }, 4: { ac: 4, er: 3, mr: 6, mhp: 60 }, 5: { ac: 5, er: 4, mr: 8, mhp: 80 } },
    afk_hunter_cloak: { 4: { ac: 4, mr: 12, extraDmg: 1, mdmg: 1 }, 5: { ac: 5, mr: 15, extraDmg: 2, mdmg: 2 } }
  };
  var SET_GROW = { 1: [{ mhp: 30 }, null], 2: [{ mhp: 50, mr: 3 }, null], 3: [{ mhp: 70, mr: 5 }, null], 4: [{ mhp: 90, mr: 5 }, { dr: 1, extraHit: 2 }], 5: [{ mhp: 110, mr: 7 }, { dr: 2, extraHit: 3 }] };
  var GROW_KEYS = ['ac', 'mr', 'mhp', 'hpR', 'extraHit', 'extraDmg', 'er', 'mdmg', 'dr'];
  var STAT_N = { ac: 'AC', mr: '\u9b54\u9632', mhp: '\u6700\u5927 HP', hpR: 'HP \u56de\u5fa9', extraHit: '\u984d\u5916\u547d\u4e2d', extraDmg: '\u984d\u5916\u50b7\u5bb3', er: '\u8ff4\u907f', mdmg: '\u9b54\u6cd5\u50b7\u5bb3', dr: '\u50b7\u5bb3\u6e1b\u514d' };
  var statTxt = function (o) { return Object.keys(o || {}).map(function (k) { return (STAT_N[k] || k) + (k === 'ac' ? ' ' : ' +') + o[k]; }).join('\u3001'); };
  var growRank = function (r) { return Math.max(1, Math.min(5, r || 1)); };
  var pieceStats = function (id, r) { var g = GROW[id], x = SET.filter(function (q) { return q.id === id; })[0]; if (!g || !x) return {}; return g[Math.max(x.rank, growRank(r))] || {}; };
  var setTiers = [[2, {}], [4, {}]], SET_OBJ = { ids: SET.map(function (x) { return x.id; }), tiers: setTiers };
  var setTxt = function (r) { var t = SET_GROW[growRank(r)]; return '\u5192\u96aa\u8005\u5957\u88dd\uff08\u4f9d\u4f60\u7684\u5192\u96aa\u7b49\u7d1a\uff09\uff1a2 \u4ef6 ' + statTxt(t[0]) + (t[1] ? '\uff1b4 \u4ef6 \u518d\u52a0 ' + statTxt(t[1]) : '\uff1b4 \u4ef6\u6548\u679c B \u7d1a\u8d77') + '\u3002'; };
  var SET_TXT = '\u5192\u96aa\u8005\u5957\u88dd\uff1a\u6578\u503c\u8ddf\u8457\u5192\u96aa\u7b49\u7d1a\u6210\u9577\uff0c\u5230 A \u7d1a\u5c01\u9802\uff08\u8ffd\u5e73\u95c7\u9f8d\u7375\u4eba\u90a3\u4e00\u7d1a\uff1bS \u7d1a\u8d77\u6539\u63db\u81ea\u9078\u907a\u7269\uff09\uff1b2 \u4ef6 \u6700\u5927 HP\u3001\u9b54\u9632\uff0c4 \u4ef6\uff08B \u7d1a\u8d77\uff09\u518d\u52a0 \u50b7\u5bb3\u6e1b\u514d\u3001\u547d\u4e2d\u3002';
  var curGrow = -1;
  var applyGrow = function (r) {   
    r = growRank(r); if (r === curGrow) return; curGrow = r;
    SET.forEach(function (x) {
      var d = DB.items[x.id]; if (!d) return;
      GROW_KEYS.forEach(function (k) { delete d[k]; });
      var st = pieceStats(x.id, r); Object.keys(st).forEach(function (k) { d[k] = st[k]; });
      d.d = '\u5192\u96aa\u8005\u516c\u6703\u767c\u7d66 ' + RANKS[x.rank][0] + ' \u7d1a\u4ee5\u4e0a\u5192\u96aa\u8005\u7684\u88dd\u5099\uff0c\u7528\u72e9\u7375\u5fbd\u7ae0 ' + x.cost + ' \u679a\u4ea4\u63db\u3002\u76ee\u524d\uff08' + RANKS[Math.max(x.rank, r)][0] + ' \u7d1a\uff09\uff1a' + statTxt(st)
        + '\u3002A \u7d1a\uff1a' + statTxt(GROW[x.id][5]) + '\u3002\u53ef\u5728\u5192\u96aa\u8005\u516c\u6703\u7528\u5192\u96aa\u9ede\u6578\uff0b\u72e9\u7375\u5fbd\u7ae0\u5f37\u5316\u5230 +6\uff08\u53ea\u52a0 AC\uff0c\u4e0d\u6703\u5931\u6557\uff09\u3002' + setTxt(r);
    });
    var t = SET_GROW[r];
    [0, 1].forEach(function (i) { var o = setTiers[i][1]; Object.keys(o).forEach(function (k) { delete o[k]; }); Object.assign(o, t[i] || {}); });
  };
  SET.forEach(function (x) {
    L.addItem(x.id, { n: x.n, type: 'arm', slot: x.slot, req: 'all', safe: 6, noEnhance: true, p: 5000, c: 'text-lime-300', img: IC(x.img), afkHunterSet: true, d: '' });
  });
  L.defineSet(SET_OBJ);

  
  var okMap = function (id) { try { if (W.__afkKurtHunt && W.__afkKurtHunt.okMap) return W.__afkKurtHunt.okMap(id); } catch (e) {} return !!(DB.maps[id] && DB.maps[id].length) && !/^town_|^afk_/.test(id); };
  var mapName = function (v) {
    try { for (var i = 0; i < MAP_REGIONS.length; i++) { var m = MAP_REGIONS[i].maps.find(function (x) { return x.v === v; }); if (m) return m.t; } } catch (e) {}
    try { var e = mapEntryOf(v); if (e) return e.t || e.n || v; } catch (e2) {}
    return v;
  };
  
  var floorClosed = function (id) { try { return !!(W.AFK_EXTRA && typeof AFK_EXTRA.floorHidden === 'function' && AFK_EXTRA.floorHidden(id)); } catch (e) { return false; } };
  var mapPool = null;
  var maps = function () {
    if (mapPool) return mapPool;
    var seen = {}; mapPool = [];
    try { MAP_REGIONS.forEach(function (r) { r.maps.forEach(function (m) { if (seen[m.v]) return; seen[m.v] = 1; if (!okMap(m.v)) return;
      var mobs = (DB.maps[m.v] || []).map(function (k) { return DB.mobs[k]; }).filter(function (x) { return x && !x.boss && !x.noAttack; });
      if (!mobs.length) return;
      var avg = Math.round(mobs.reduce(function (a, x) { return a + (Number(x.lv) || 1); }, 0) / mobs.length);
      mapPool.push({ v: m.v, avg: avg, mobs: mobs.map(function (x) { return x.n; }).filter(function (n, i, a) { return a.indexOf(n) === i; }) }); }); }); } catch (e) {}
    return mapPool;
  };
  var rint = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var newKill = function (p, h) {
    var lv = Number(p.lv) || 1, all = maps().filter(function (m) { return !floorClosed(m.v); }), lo = lv - LV_BELOW, hi = lv + LV_ABOVE;   
    var c = all.filter(function (m) { return m.avg >= lo && m.avg <= hi; });
    if (!c.length) c = all.filter(function (m) { return m.avg <= hi; }).sort(function (a, b) { return b.avg - a.avg; }).slice(0, 4);   
    if (!c.length) c = all.slice(0, 6);
    var m = c[Math.floor(Math.random() * c.length)]; if (!m) return null;
    var mob = m.mobs[Math.floor(Math.random() * m.mobs.length)];
    var need = Math.max(6, Math.min(30, Math.round(rint(50, 70) / m.mobs.length)));
    return { id: ++h.seq, kind: 'kill', mob: mob, map: m.v, mapN: mapName(m.v), avg: m.avg, lv: lv, need: need, got: 0 };
  };
  var newSpecial = function (p, h) {
    var lv = Number(p.lv) || 1, RB = W.__afkRegionBoss, WE = W.__afkWorldEvents || W.__afkKurtHunt;
    var rbOk = !!RB && lv >= (RB.LV_MIN || 15), weOk = !!WE && lv >= (WE.LV_MIN || 30);   
    var k = rbOk && weOk ? (Math.random() < 0.5 ? 'rb' : 'we') : rbOk ? 'rb' : weOk ? 'we' : null;
    if (!k) return newKill(p, h);
    return { id: ++h.seq, kind: k, need: 1, got: 0, lv: lv };
  };
  
  var stale = function (p, c) {
    var lv = Number(p.lv) || 1;
    if (c.kind === 'kill') {
      if (floorClosed(c.map)) return true;
      if (c.lv == null) { var m = maps().filter(function (x) { return x.v === c.map; })[0]; return !m || m.avg < lv - LV_BELOW || m.avg > lv + LV_ABOVE + 2; }
      return Math.abs(lv - c.lv) > LV_DRIFT;
    }
    if (c.kind === 'we') { var WE = W.__afkWorldEvents || W.__afkKurtHunt; return lv < ((WE && WE.LV_MIN) || 30); }
    if (c.kind === 'rb') { var RB = W.__afkRegionBoss; return lv < ((RB && RB.LV_MIN) || 15); }
    return false;
  };
  var fillBoard = function (p, h) {
    var kills = h.board.filter(function (x) { return x.kind === 'kill'; }).length, sp = h.board.length - kills;
    while (kills < BOARD_N - 1) { var c = newKill(p, h); if (!c) break; h.board.push(c); kills++; }
    if (sp < 1) { var s2 = newSpecial(p, h); if (s2) h.board.push(s2); }
  };
  var roll = function (p) {
    p = p || P(); var h = store(p); if (!h) return h;
    var d = today();
    if (h.day !== d) { h.day = d; h.today = 0; h.board = []; }
    else h.board = h.board.filter(function (c) { return !stale(p, c); });
    fillBoard(p, h);
    return h;
  };
  var title = function (c) {
    if (c.kind === 'kill') return '\u8a0e\u4f10\uff1a' + c.mob + ' ×' + c.need + '\uff08' + c.mapN + (c.avg ? '\u30fb\u602a\u7269\u5e73\u5747 Lv' + c.avg : '') + '\uff09';
    if (c.kind === 'rb') return '\u9738\u4e3b\u8a0e\u4f10\uff1a\u6253\u5012\u4efb\u4e00\u5730\u5340\u7684\u9738\u4e3b';
    return '\u4e16\u754c\u4e8b\u4ef6\uff1a\u6253\u5012\u4e16\u754c\u4e8b\u4ef6\u7684\u982d\u76ee\uff08\u514b\u7279\u3001\u9b54\u5973\u8cfd\u5c3c\u65af\u3001\u51b0\u4e4b\u5973\u738b\u2026\uff0c\u6216\u5e7d\u9748\u8239\u9577\uff09';
  };
  var canAccept = function (p) {
    var h = roll(p); if (!h) return '\u8acb\u5148\u9032\u5165\u904a\u6232';
    if (classic(p)) return '\u5192\u96aa\u8005\u516c\u6703\u4e0d\u53d7\u7406\u7d93\u5178\u6a21\u5f0f\u7684\u5192\u96aa\u8005';
    if (h.today >= DAY_MAX) return '\u4eca\u5929\u7684 ' + DAY_MAX + ' \u500b\u59d4\u8a17\u90fd\u63a5\u5b8c\u4e86\uff0c\u660e\u5929\u518d\u4f86';
    if (h.active.length >= ACTIVE_MAX) return '\u8eab\u4e0a\u6700\u591a\u540c\u6642 ' + ACTIVE_MAX + ' \u500b\u59d4\u8a17';
    if (CD_MS > 0) { var left = (Number(h.nextAt) || 0) - Date.now(); if (left > 0) return '\u4e0b\u4e00\u500b\u59d4\u8a17\u8981\u518d\u7b49 ' + Math.ceil(left / 60000) + ' \u5206\u9418'; }
    return '';
  };
  var accept = function (id) {
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232' };
    var why = canAccept(p); if (why) return { ok: false, msg: why };
    var h = store(p), i = h.board.findIndex(function (x) { return x.id === id; }); if (i < 0) return { ok: false, msg: '\u9019\u500b\u59d4\u8a17\u5df2\u7d93\u4e0d\u5728\u59d4\u8a17\u677f\u4e0a\u4e86' };
    var c = h.board.splice(i, 1)[0]; c.at = Date.now(); h.active.push(c);
    h.today++; h.nextAt = Date.now() + CD_MS;
    fillBoard(p, h);
    sys('<span class="text-lime-300">\u63a5\u4e0b\u59d4\u8a17\uff1a' + esc(title(c)) + '\u3002</span>');
    try { saveGame(); } catch (e) {}
    return { ok: true };
  };
  var abandon = function (id) {
    var p = P(), h = store(p); if (!h) return;
    var i = h.active.findIndex(function (x) { return x.id === id; }); if (i < 0) return;
    var c = h.active.splice(i, 1)[0];
    sys('<span class="text-slate-300">\u653e\u68c4\u59d4\u8a17\uff1a' + esc(title(c)) + '\uff08\u4eca\u5929\u7684\u6b21\u6578\u4e0d\u6703\u9000\u56de\uff09\u3002</span>');
    try { saveGame(); } catch (e) {}
  };
  var addPts = function (p, n, why) {
    var h = store(p); if (!h || classic(p)) return;
    var r0 = rankIdx(p); h.pts = (Number(h.pts) || 0) + n; var r1 = rankIdx(p);
    if (r1 > r0) {
      sys('<span class="font-bold" style="color:' + RANKS[r1][2] + ';text-shadow:0 0 8px #000">\ud83c\udfc5 \u5192\u96aa\u8005\u7b49\u7d1a\u63d0\u5347\u70ba ' + RANKS[r1][0] + ' \u7d1a\uff01</span>'
        + (r1 === RANKS.length - 1 ? '<span class="text-amber-200">\uff08S \u7d1a\u5192\u96aa\u8005\uff1a\u53ef\u4ee5\u6311\u6230\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64\uff0c\u4e26\u5728\u7b2c\u4e8c\u3001\u4e09\u968e\u5c64\u8207\u4e8c\u8f49\u55ae\u4eba\u8a66\u7149\u5f97\u5230 S \u7d1a\u52a0\u6210\uff09</span>' : ''));
      try { recomputeStats(); } catch (e) {}
    }
  };
  var complete = function (p, c) {
    var h = store(p), i = h.active.indexOf(c); if (i >= 0) h.active.splice(i, 1);
    var gold = Math.max(1000, (Number(p.lv) || 1) * 300);
    h.done = (h.done || 0) + 1; h.kinds[c.kind] = (h.kinds[c.kind] || 0) + 1; h.badges = (h.badges || 0) + BADGE[c.kind];
    p.gold = (Number(p.gold) || 0) + gold;
    sys('<span class="font-bold text-lime-300">\u2714 \u59d4\u8a17\u5b8c\u6210\uff1a' + esc(title(c)) + '</span><span class="text-amber-200">\uff08\u5192\u96aa\u9ede\u6578 +' + PTS[c.kind] + '\u3001\u91d1\u5e63 +' + gold.toLocaleString() + '\u3001\u72e9\u7375\u5fbd\u7ae0 +' + BADGE[c.kind] + '\uff09</span>');
    addPts(p, PTS[c.kind]);
    try { updateUI(); saveGame(); } catch (e) {}
  };
  var isWeBoss = function (m) { return !!(m && (m._weBoss || (m._afkKurt && m.boss) || m.mobId === 'afk_gs_captain' || m.n === '\u5e7d\u9748\u8239\u9577')); };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, r = oKill.apply(this, arguments);
      try {
        var p = P();
        if (p && !classic(p) && m && m._dead && !m._afkHunted) {
          m._afkHunted = true;
          var h = store(p), rb = !!m._rbBoss, we = isWeBoss(m), usedBonus = false;
          h.active.slice().forEach(function (c) {
            if (c.kind === 'kill' && m.n === c.mob) { c.got++; if (c.got >= c.need) complete(p, c); }
            else if ((c.kind === 'rb' && rb) || (c.kind === 'we' && we)) { c.got = 1; usedBonus = true; complete(p, c); }
          });
          if ((rb || we) && !usedBonus) { addPts(p, BONUS_PTS); sys('<span class="text-lime-300">\u5192\u96aa\u9ede\u6578 +' + BONUS_PTS + '\uff08\u6253\u5012' + (rb ? '\u5730\u5340\u9738\u4e3b' : '\u4e16\u754c\u4e8b\u4ef6\u7684\u982d\u76ee') + '\uff09\u3002</span>'); }
        }
      } catch (e) { console.warn('[AFK-hunter] kill', e); }
      return r;
    };
  }

  
  var allyS = {};
  var sOf = function (ent) {
    var p = P(); if (!ent || !p) return false;
    if (ent === p) return isS(p);
    if (ent.afkHunter) return isS(ent);
    var slot = ent._slot; if (slot == null) return false;
    var c = allyS[slot], now = Date.now();
    if (!c || now - c.at > 30000) {
      var v = false; try { var sp = typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(slot) : null; v = !!(sp && isS(sp)); } catch (e) {}
      c = allyS[slot] = { v: v, at: now };
    }
    return c.v;
  };
  var tierOn = function () { var FB = W.__afkFinalBoss; try { if (!FB || !FB.on()) return false; var md = FB.mode(); return md === 'tier2' || md === 'tier3'; } catch (e) { return false; } };
  var tk = function () { return Number(S().ticks) || 0; };
  var whoN = function (t) { return t === P() ? '\u4f60' : '\u5354\u529b·' + esc(t._allyName || '\u50ad\u5175'); };
  var shield = function (t, dmg, label) {
    var mx = t === P() ? (Number(t.mhp) || 1) : (Number(t.mhp) || Number(t.curHp) || 1);
    if (!(dmg >= mx * S_BUFF.shieldPct)) return dmg;
    if ((t._afkSShieldAt || 0) > tk()) return dmg;
    t._afkSShieldAt = tk() + S_BUFF.shieldSec * 10;
    clog('<span class="font-bold" style="color:#fbbf24">\u3010S \u7d1a\u5192\u96aa\u8005\u3011</span>' + whoN(t) + '\u7684\u8b77\u76fe\u64cb\u4e0b\u4e86' + (label ? '\u300c' + esc(label) + '\u300d' : '\u9019\u4e00\u64ca') + '\uff08' + Math.floor(dmg).toLocaleString() + ' \u9ede\uff09\u3002', 'player');
    shieldBadge();
    return 0;
  };
  
  var soloOn = function () { var FB = W.__afkFinalBoss; try { return !!(FB && FB.on() && (FB.mode() === 'solo' || FB.mode() === 'practice')); } catch (e) { return false; } };   
  W.__afkFbOutMod = function (actor, target, r) { return ((tierOn() || soloOn()) && sOf(actor)) ? r * (1 + S_BUFF.atk) : r; };
  W.__afkFbGazeMod = function (actor, pct) { return (tierOn() && sOf(actor)) ? pct * S_BUFF.gazeCut : pct; };
  W.__afkFbHurtMod = function (t, dmg, why) { if (!tierOn() || !sOf(t)) return dmg; return shield(t, dmg * (1 - S_BUFF.dr), why); };
  var hookIncoming = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.incoming !== 'function' || R.__afkHunter) return;   
    var o = R.incoming;
    R.incoming = function (actor, amount, attacker, opts) {
      var r = o.apply(this, arguments);
      try {
        if (r > 0 && attacker && (attacker._afkFinal || attacker._afkApostle) && tierOn() && sOf(actor)) {
          r = Math.max(1, Math.floor(r * (1 - S_BUFF.dr)));
          r = shield(actor, r, opts && opts.skill && opts.skill.skn);
        }
      } catch (e) {}
      return r;
    };
    R.__afkHunter = true;
  };
  hookIncoming(); W.addEventListener('load', hookIncoming);
  
  var shieldBadge = function () {
    try {
      var el = document.getElementById('afk-sshield-badge'), p = P();
      if (!tierOn() || !isS(p)) { if (el) el.remove(); return; }
      var host = document.getElementById('afk-ev-badges');
      if (!host) { var sa = document.getElementById('status-alerts'); if (!sa || !sa.parentNode) return; host = document.createElement('span'); host.id = 'afk-ev-badges'; host.className = 'text-sm'; host.style.cssText = 'font-weight:bold;font-variant-numeric:tabular-nums;white-space:nowrap'; sa.parentNode.insertBefore(host, sa.nextSibling); }
      if (!el) { el = document.createElement('span'); el.id = 'afk-sshield-badge'; el.style.cssText = 'font-weight:bold;margin-left:6px'; host.appendChild(el); }
      var left = Math.max(0, Math.ceil(((p._afkSShieldAt || 0) - tk()) / 10));
      var tx = left ? '\ud83d\udee1 S \u8b77\u76fe ' + left + 's' : '\ud83d\udee1 S \u8b77\u76fe'; if (el.textContent !== tx) el.textContent = tx;
      el.style.color = left ? '#64748b' : '#fbbf24'; el.style.opacity = left ? '0.7' : '1';
      el.title = 'S \u7d1a\u5192\u96aa\u8005\uff1a\u6bcf 15 \u79d2\u62b5\u92b7\u4e0b\u4e00\u6b21\u55ae\u6b21\u8d85\u904e\u6700\u5927 HP 10% \u7684\u50b7\u5bb3';
    } catch (e) {}
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { if (tk() % 10 === 0) shieldBadge(); } catch (e) {} return r; };
  }

  
  var NPC_ID = 'npc_afk_guild', NPC_N = '\u5192\u96aa\u8005\u516c\u6703 \u63a5\u5f85\u54e1 \u7c73\u96c5';
  var NPC_D = '\u5192\u96aa\u8005\u516c\u6703\u7684\u63a5\u5f85\u54e1\u3002\u66ff\u5404\u5730\u7684\u59d4\u8a17\u4eba\u5f35\u8cbc\u72e9\u7375\u59d4\u8a17\uff0c\u4e5f\u66ff\u5192\u96aa\u8005\u8a55\u5b9a\u7b49\u7d1a\uff08F\uff5eS\uff09\u3002';
  [['town_talking', [84, 40]], ['town_giran', [84, 40]], ['town_aden', [84, 40]], ['town_oren', [84, 40]]].forEach(function (x) {
    L.addNpc(x[0], { id: NPC_ID, n: NPC_N, title: '\u5192\u96aa\u8005\u516c\u6703', type: 'quest', classicHide: true, d: NPC_D }, '949', x[1]);
  });
  var bar = function (a, b, color) { var pc = b > 0 ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 100; return '<div style="height:8px;border-radius:4px;background:#1e293b;overflow:hidden"><div style="width:' + pc + '%;height:100%;background:' + color + '"></div></div>'; };
  var render = function (div) {
    var p = P(); if (!p || !div) return;
    if (classic(p)) { div.innerHTML = '<div class="text-sm text-slate-300">\u300c\u62b1\u6b49\uff0c\u5192\u96aa\u8005\u516c\u6703\u4e0d\u53d7\u7406\u7d93\u5178\u6a21\u5f0f\u7684\u5192\u96aa\u8005\u3002\u300d</div>'; return; }
    var h = roll(p), ri = rankIdx(p), rk = RANKS[ri], nx = RANKS[ri + 1], why = canAccept(p);
    var hh = '<div class="text-sm space-y-3" id="afk-guild">'
      + '<div class="text-slate-300">\u300c\u6b61\u8fce\u4f86\u5230\u5192\u96aa\u8005\u516c\u6703\u3002\u59d4\u8a17\u6bcf\u5929\u63db\u65b0\uff0c\u4e00\u5929\u6700\u591a\u63a5 ' + DAY_MAX + ' \u500b\u3002\u300d</div>'
      + '<div class="p-3 rounded border border-slate-600 bg-slate-900/60"><div class="flex items-center justify-between"><b style="font-size:20px;color:' + rk[2] + '">\u5192\u96aa\u8005\u7b49\u7d1a ' + rk[0] + '</b><span class="text-slate-300">\u9ede\u6578 ' + (h.pts || 0).toLocaleString() + (nx ? '\uff0f' + nx[1].toLocaleString() + '\uff08\u4e0b\u4e00\u7d1a ' + nx[0] + '\uff09' : '\uff08\u6700\u9ad8\uff09') + '</span></div>'
      + bar((h.pts || 0) - rk[1], nx ? nx[1] - rk[1] : 1, rk[2])
      + '<div class="text-xs text-slate-400 mt-1">\u5b8c\u6210\u59d4\u8a17 ' + (h.done || 0) + ' \u500b\u30fb\u72e9\u7375\u5fbd\u7ae0 ' + (h.badges || 0) + ' \u679a'
      + (ri ? '\u30fb\u7b49\u7d1a\u52a0\u6210\uff1a\u6700\u5927 HP +' + PER_RANK.mhp * ri + '\u3001\u6700\u5927 MP +' + PER_RANK.mmp * ri + '\u3001\u6389\u843d\u6a5f\u7387 +' + Math.round(PER_RANK.drop * ri * 100) + '%' : '') + '</div>'
      + (ri === RANKS.length - 1 ? '<div class="text-xs mt-1" style="color:#fde68a">S \u7d1a\u5192\u96aa\u8005\uff1a\u53ef\u4ee5\u6311\u6230\u7d42\u7109\u7b2c\u4e8c\u968e\u5c64\uff1b\u5728\u7b2c\u4e8c\u3001\u4e09\u968e\u5c64\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\u3001\u9020\u6210\u7684\u50b7\u5bb3 +10%\u3001\u51dd\u8996\u7684\u50b7\u5bb3\u4e0b\u964d\u6e1b\u534a\uff0c\u6bcf 15 \u79d2\u62b5\u92b7\u4e00\u6b21\u5927\u50b7\u5bb3\uff1b\u4e8c\u8f49\u55ae\u4eba\u8a66\u7149\u9020\u6210\u7684\u50b7\u5bb3\u4e5f +10%\u3002</div>' : '') + '</div>';
    hh += '<div class="font-bold text-lime-300">\u9032\u884c\u4e2d\u7684\u59d4\u8a17\uff08' + h.active.length + '\uff0f' + ACTIVE_MAX + '\uff09</div>';
    hh += h.active.length ? h.active.map(function (c) {
      return '<div class="p-2 rounded border border-lime-800 bg-slate-900/40"><div class="flex justify-between gap-2"><span>' + esc(title(c)) + '</span><span class="text-lime-300">' + c.got + '\uff0f' + c.need + '</span></div>' + bar(c.got, c.need, '#84cc16')
        + '<div class="text-right mt-1"><button type="button" class="btn px-2 py-0.5 text-xs" data-hq="drop:' + c.id + '">\u653e\u68c4</button></div></div>';
    }).join('') : '<div class="text-slate-400 text-xs">\uff08\u6c92\u6709\uff09</div>';
    hh += '<div class="font-bold text-amber-300">\u59d4\u8a17\u677f <span id="afk-guild-left" class="text-sm" style="color:' + (h.today >= DAY_MAX ? '#f87171' : '#bef264') + '">\u4eca\u65e5\u5269\u9918 ' + Math.max(0, DAY_MAX - h.today) + '/' + DAY_MAX + '</span></div>' + (why ? '<div class="text-xs text-amber-200">' + esc(why) + '</div>' : '');
    hh += h.board.map(function (c) {
      return '<div class="p-2 rounded border border-slate-600 bg-slate-900/40 flex items-center justify-between gap-2"><span>' + esc(title(c)) + '<br><small class="text-slate-400">\u5192\u96aa\u9ede\u6578 ' + PTS[c.kind] + '\u30fb\u72e9\u7375\u5fbd\u7ae0 ' + BADGE[c.kind] + '\u30fb\u91d1\u5e63 ' + Math.max(1000, (Number(p.lv) || 1) * 300).toLocaleString() + '</small></span>'
        + '<button type="button" class="btn px-3 py-1 text-sm font-bold" style="white-space:nowrap;flex-shrink:0"' + (why ? ' disabled' : '') + ' data-hq="take:' + c.id + '">\u63a5\u53d6</button></div>';
    }).join('');
    hh += '<div class="font-bold text-sky-300">\u5192\u96aa\u8005\u5957\u88dd\uff08\u72e9\u7375\u5fbd\u7ae0 ' + (h.badges || 0) + ' \u679a\u30fb\u53ef\u7528\u5192\u96aa\u9ede\u6578 ' + availPts(p).toLocaleString() + '\uff09</div><div class="text-xs text-slate-400">' + esc(setTxt(ri)) + ' \u5230 A \u7d1a\u5c01\u9802\uff08\u8ffd\u5e73\u95c7\u9f8d\u7375\u4eba\u90a3\u4e00\u7d1a\uff09\uff0cS \u7d1a\u8d77\u6539\u63db\u81ea\u9078\u907a\u7269\u3002\u5f37\u5316\uff1a\u53ea\u52a0 AC\u3001\u4e0d\u6703\u5931\u6557\u3001\u6700\u9ad8 +' + ENH_MAX + '\uff08\u7528\u6389\u7684\u5192\u96aa\u9ede\u6578\u4e0d\u6703\u8b93\u5192\u96aa\u7b49\u7d1a\u4e0b\u964d\uff09\u3002</div>';
    hh += SET.map(function (x) {
      var lock = ri < x.rank ? RANKS[x.rank][0] + ' \u7d1a\u4ee5\u4e0a' : (h.badges || 0) < x.cost ? '\u5fbd\u7ae0\u4e0d\u8db3' : '';
      var own = owned(p, x.id);
      return '<div class="p-2 rounded border border-slate-700"><div class="flex items-center justify-between gap-2"><span><img src="' + IC(x.img) + '" style="width:28px;height:28px;display:inline-block;vertical-align:middle;margin-right:6px">' + esc(x.n) + ' <small class="text-slate-400">' + esc(statTxt(pieceStats(x.id, ri))) + '\u30fb' + RANKS[x.rank][0] + ' \u7d1a\u30fb' + x.cost + ' \u679a</small></span>'
        + '<button type="button" class="btn px-3 py-1 text-sm" style="white-space:nowrap;flex-shrink:0"' + (lock ? ' disabled title="' + lock + '"' : '') + ' data-hq="buy:' + x.id + '">' + (lock || '\u4ea4\u63db') + '</button></div>'
        + own.map(function (o) {
          var en = Number(o.it.en) || 0, c = ENH[en + 1], why3 = enhWhy(p, o.it);
          return '<div class="flex items-center justify-between gap-2 mt-1 text-xs"><span class="text-slate-300">' + (o.slot ? '\u88dd\u5099\u4e2d' : '\u80cc\u5305') + '\uff1a+' + en + '</span>'
            + (en >= ENH_MAX ? '<span class="text-amber-300">\u5df2\u5f37\u5316\u5230 +' + ENH_MAX + '</span>'
              : '<button type="button" class="btn px-2 py-0.5 text-xs" style="white-space:nowrap"' + (why3 ? ' disabled title="' + esc(why3) + '"' : '') + ' data-hq="enh:' + esc(o.key) + '">\u5f37\u5316\u5230 +' + (en + 1) + '\uff08\u9ede\u6578 ' + c[0] + '\u30fb\u5fbd\u7ae0 ' + c[1] + '\uff09</button>') + '</div>';
        }).join('') + '</div>';
    }).join('');
    hh += '<div class="font-bold" style="color:#c4b5fd">S \u7d1a\uff1a\u81ea\u9078\u907a\u7269\uff08\u6b66\u5668\u3001\u9632\u5177\u3001\u98fe\u54c1\u5404\u4e00\u6b21\uff0c\u6bcf\u4ef6\u72e9\u7375\u5fbd\u7ae0 ' + RELIC_COST + ' \u679a\uff1b\u63db\u5230\u7684\u662f\u7d81\u5b9a\uff0c\u4e0d\u80fd\u4e0a\u5bc4\u8ce3\u6524\uff09</div>';
    hh += '<div class="grid grid-cols-3 gap-2">' + RELIC_CATS.map(function (c) {
      var why2 = relicWhy(p, c[0]), got = h.relics && h.relics[c[0]];
      return '<button type="button" class="btn px-2 py-2 text-sm" style="line-height:1.3"' + (why2 && !got ? ' title="' + esc(why2) + '"' : '') + (why2 ? ' disabled' : '') + ' data-hq="relic:' + c[0] + '"><b>' + c[1] + '</b><br><small class="text-xs">' + esc(got ? (DB.items[got] ? DB.items[got].n : '\u5df2\u514c\u63db') : why2 || '\u9078\u64c7\u907a\u7269') + '</small></button>';
    }).join('') + '</div>';
    hh += '<details class="text-xs text-slate-300"><summary class="cursor-pointer">\u7b49\u7d1a\u8868</summary>' + RANKS.map(function (r, i) { return '<div><b style="color:' + r[2] + '">' + r[0] + '</b>\uff1a' + r[1].toLocaleString() + ' \u9ede' + (i ? '\uff08HP +' + PER_RANK.mhp * i + '\u3001MP +' + PER_RANK.mmp * i + '\u3001\u6389\u843d +' + Math.round(PER_RANK.drop * i * 100) + '%\uff09' : '') + '</div>'; }).join('')
      + '<div class="mt-1">\u9ede\u6578\uff1a\u8a0e\u4f10\u59d4\u8a17 ' + PTS.kill + '\u3001\u9738\u4e3b\uff0f\u4e16\u754c\u4e8b\u4ef6\u59d4\u8a17 ' + PTS.rb + '\uff1b\u4e0d\u5728\u59d4\u8a17\u88e1\u6253\u5012\u5730\u5340\u9738\u4e3b\u6216\u4e16\u754c\u4e8b\u4ef6\u7684\u982d\u76ee\u4e5f +' + BONUS_PTS + '\u3002</div></details>';
    div.innerHTML = hh + '</div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-hq]'); if (!b || b.disabled) return;
      var v = b.getAttribute('data-hq').split(':'), r;
      if (v[0] === 'take') { r = accept(Number(v[1])); if (!r.ok) sys('<span class="text-amber-300">' + esc(r.msg) + '</span>'); }
      else if (v[0] === 'drop') abandon(Number(v[1]));
      else if (v[0] === 'buy') { r = buy(v[1]); if (!r.ok) sys('<span class="text-amber-300">' + esc(r.msg) + '</span>'); }
      else if (v[0] === 'relic') { openPicker(v[1], function () { render(div); }); return; }
      else if (v[0] === 'enh') { r = enhance(v.slice(1).join(':')); if (!r.ok) sys('<span class="text-amber-300">' + esc(r.msg) + '</span>'); }
      render(div);
    };
  };
  var buy = function (id) {
    var p = P(), h = store(p), x = SET.filter(function (s) { return s.id === id; })[0];
    if (!p || !x) return { ok: false, msg: '\u6c92\u6709\u9019\u4ef6\u88dd\u5099' };
    if (classic(p)) return { ok: false, msg: '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e' };
    if (rankIdx(p) < x.rank) return { ok: false, msg: '\u8981 ' + RANKS[x.rank][0] + ' \u7d1a\u4ee5\u4e0a\u5192\u96aa\u8005' };
    if ((h.badges || 0) < x.cost) return { ok: false, msg: '\u72e9\u7375\u5fbd\u7ae0\u4e0d\u8db3' };
    h.badges -= x.cost; gainItem(x.id, 1, true, true);
    sys('<span class="text-sky-300">\u7528\u72e9\u7375\u5fbd\u7ae0 ' + x.cost + ' \u679a\u63db\u5230\u300c' + esc(x.n) + '\u300d\u3002</span>');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
    return { ok: true };
  };
  
  
  
  var ENH = { 1: [100, 40], 2: [100, 40], 3: [100, 40], 4: [100, 40], 5: [200, 80], 6: [300, 160] }, ENH_MAX = 6;   
  var availPts = function (p) { var h = p && p.afkHunter; if (!h) return 0; var pt = Number(h.pts) || 0; if (W.__afkTpNum) pt = W.__afkTpNum(p, 'hunter', pt); return Math.max(0, pt - (Number(h.spent) || 0)); };
  var owned = function (p, id) {
    var out = [];
    Object.keys((p && p.eq) || {}).forEach(function (k) { var it = p.eq[k]; if (it && it.id === id) out.push({ it: it, slot: k, key: 'eq:' + k }); });
    ((p && p.inv) || []).forEach(function (it, i) { if (it && it.id === id) out.push({ it: it, slot: null, key: 'inv:' + (it.uid != null ? it.uid : '#' + i) }); });
    return out;
  };
  var findOwned = function (p, key) {
    var k = String(key || ''), i;
    if (k.indexOf('eq:') === 0) { var it = p.eq && p.eq[k.slice(3)]; return it && SET.some(function (x) { return x.id === it.id; }) ? it : null; }
    if (k.indexOf('inv:#') === 0) { i = Number(k.slice(5)); var it2 = p.inv && p.inv[i]; return it2 && SET.some(function (x) { return x.id === it2.id; }) ? it2 : null; }
    if (k.indexOf('inv:') === 0) { var u = k.slice(4); return (p.inv || []).filter(function (x) { return x && String(x.uid) === u && SET.some(function (q) { return q.id === x.id; }); })[0] || null; }
    return null;
  };
  var enhWhy = function (p, it) {
    if (!p || !it) return '\u627e\u4e0d\u5230\u9019\u4ef6\u88dd\u5099';
    if (classic(p)) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e';
    var en = Number(it.en) || 0; if (en >= ENH_MAX) return '\u5df2\u7d93 +' + ENH_MAX;
    if ((Number(it.cnt) || 1) > 1) return '\u8acb\u5148\u628a\u758a\u5728\u4e00\u8d77\u7684\u62c6\u958b';
    var c = ENH[en + 1], h = store(p);
    if (availPts(p) < c[0]) return '\u5192\u96aa\u9ede\u6578\u4e0d\u8db3\uff08\u8981 ' + c[0] + '\uff0c\u53ef\u7528 ' + availPts(p) + '\uff09';
    if ((h.badges || 0) < c[1]) return '\u72e9\u7375\u5fbd\u7ae0\u4e0d\u8db3\uff08\u8981 ' + c[1] + '\uff09';
    return '';
  };
  var enhance = function (key) {
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232' };
    var it = findOwned(p, key), why = enhWhy(p, it); if (why) return { ok: false, msg: why };
    var h = store(p), en = Number(it.en) || 0, c = ENH[en + 1];
    h.spent = (Number(h.spent) || 0) + c[0]; h.badges -= c[1]; it.en = en + 1;
    var d = DB.items[it.id];
    sys('<span class="text-sky-300">\u5192\u96aa\u8005\u516c\u6703\u66ff\u4f60\u5f37\u5316\u4e86\u300c' + esc(d ? d.n : it.id) + '\u300d\uff1a+' + en + ' \u2192 <b>+' + it.en + '</b>\uff08\u5192\u96aa\u9ede\u6578 \u2212' + c[0] + '\u3001\u72e9\u7375\u5fbd\u7ae0 \u2212' + c[1] + '\uff09\u3002</span>');
    try { recomputeStats(); renderTabs(); updateUI(); saveGame(); } catch (e) {}
    return { ok: true, en: it.en };
  };
  
  var playerGrow = function () { var p = P(); applyGrow(p ? rankIdx(p) : 1); };
  if (typeof W.recomputeStats === 'function') {
    var oRe2 = W.recomputeStats;
    W.recomputeStats = function () { try { playerGrow(); } catch (e) {} return oRe2.apply(this, arguments); };
  }
  if (typeof W.buildAlly === 'function') {
    var oBA = W.buildAlly;
    W.buildAlly = function (slotN) {
      var r0 = 1; try { var sp = typeof _roleReadSavePlayer === 'function' ? _roleReadSavePlayer(String(slotN)) : null; r0 = sp ? rankIdx(sp) : 1; } catch (e) {}
      applyGrow(r0);
      try { return oBA.apply(this, arguments); } finally { try { playerGrow(); } catch (e) {} }
    };
  }
  applyGrow(1); try { playerGrow(); } catch (e) {}
  
  
  var RELIC_COST = 40, RELIC_CATS = [['weapon', '\u6b66\u5668'], ['armor', '\u9632\u5177'], ['accessory', '\u98fe\u54c1']];
  var relicCat = function (d) {
    if (!d || !d.relic || d.gmOnly) return null;
    if (d.type === 'wpn' || d.slot === 'petwpn') return 'weapon';
    if (d.type === 'arm' || d.slot === 'petarm') return 'armor';
    if (d.type === 'acc') return 'accessory';
    return null;
  };
  var relicList = null;
  var relics = function () {
    if (relicList) return relicList;
    relicList = { weapon: [], armor: [], accessory: [] };
    (W.AFK_RELIC_CATALOG || []).forEach(function (c) {
      var d = DB.items[c.key], k = relicCat(d); if (!k) return;
      relicList[k].push({ id: c.key, n: d.n, slot: c.slot || '', eff: c.base_effect || '', req: d.req || 'all' });
    });
    return relicList;
  };
  var canUse = function (p, x) { return !x.req || x.req === 'all' || String(x.req).split(',').indexOf(p.cls) >= 0; };
  var relicWhy = function (p, cat) {
    var h = store(p); if (!h) return '\u8acb\u5148\u9032\u5165\u904a\u6232';
    if (classic(p)) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e';
    if (!isS(p)) return '\u8981 S \u7d1a\u5192\u96aa\u8005';
    if (h.relics && h.relics[cat]) { var d0 = DB.items[h.relics[cat]]; return '\u5df2\u514c\u63db\uff08' + (d0 ? d0.n : h.relics[cat]) + '\uff09'; }
    if ((h.badges || 0) < RELIC_COST) return '\u72e9\u7375\u5fbd\u7ae0\u4e0d\u8db3\uff08\u8981 ' + RELIC_COST + ' \u679a\uff09';
    return '';
  };
  var buyRelic = function (cat, id) {
    var p = P(), h = store(p); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232' };
    var why = relicWhy(p, cat); if (why) return { ok: false, msg: why };
    var x = (relics()[cat] || []).filter(function (r) { return r.id === id; })[0]; if (!x) return { ok: false, msg: '\u9019\u4ef6\u4e0d\u5728\u53ef\u514c\u63db\u7684\u907a\u7269\u88e1' };
    h.badges -= RELIC_COST; h.relics = h.relics || {}; h.relics[cat] = id;
    var got = null; try { got = W.__afkBound ? W.__afkBound.gain(id) : gainItem(id, 1, true, true, false); } catch (e) { got = null; }   
    if (!got) { h.badges += RELIC_COST; delete h.relics[cat]; return { ok: false, msg: '\u514c\u63db\u5931\u6557\uff0c\u5fbd\u7ae0\u5df2\u9000\u56de' }; }
    sys('<span class="font-bold text-purple-300">\ud83c\udfc5 S \u7d1a\u5192\u96aa\u8005\u7528\u72e9\u7375\u5fbd\u7ae0 ' + RELIC_COST + ' \u679a\u63db\u5230\u907a\u7269\u300c' + esc(x.n) + '\u300d\u3002</span>');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
    return { ok: true };
  };
  var pickerCss = false;
  var openPicker = function (cat, back) {
    var p = P(); if (!p) return;
    if (!pickerCss) {
      pickerCss = true;
      var st = document.createElement('style'); st.id = 'afk-hrelic-css';
      st.textContent = '#afk-hrelic{position:fixed;inset:0;z-index:9700;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:12px}'
        + '#afk-hrelic .box{background:#0f172a;border:1px solid #475569;border-radius:10px;width:min(760px,100%);max-height:88vh;display:flex;flex-direction:column;color:#e2e8f0}'
        + '#afk-hrelic .hd{padding:10px 12px;border-bottom:1px solid #334155;display:flex;gap:8px;align-items:center;justify-content:space-between}#afk-hrelic .hd button{white-space:nowrap;flex-shrink:0}'
        + '#afk-hrelic .flt{padding:8px 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;border-bottom:1px solid #1e293b}'
        + '#afk-hrelic .flt button{padding:2px 8px;border-radius:999px;border:1px solid #475569;font-size:12px;background:#1e293b}#afk-hrelic .flt button.on{background:#7c3aed;border-color:#a78bfa}'
        + '#afk-hrelic .lst{overflow:auto;padding:6px 12px;flex:1;min-height:120px}'
        + '#afk-hrelic .row{display:flex;gap:8px;align-items:flex-start;padding:6px 4px;border-bottom:1px solid #1e293b;cursor:pointer}#afk-hrelic .row:hover{background:#1e293b}#afk-hrelic .row.sel{background:#3b0764}'
        + '#afk-hrelic .row img{width:32px;height:32px;flex-shrink:0;image-rendering:pixelated}#afk-hrelic .row small{display:block;color:#94a3b8;font-size:11px;line-height:1.35}'
        + '#afk-hrelic .ft{padding:10px 12px;border-top:1px solid #334155;font-size:13px}';
      document.head.appendChild(st);
    }
    var old = document.getElementById('afk-hrelic'); if (old) old.remove();
    var catN = RELIC_CATS.filter(function (c) { return c[0] === cat; })[0][1], list = relics()[cat] || [];
    var slots = list.map(function (x) { return x.slot; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    var ui = { slot: '', mine: true, q: '', sel: '' };
    var div = document.createElement('div'); div.id = 'afk-hrelic';
    var icon = function (id) { try { return typeof getIconUrl === 'function' ? getIconUrl(DB.items[id]) : ''; } catch (e) { return ''; } };
    var draw = function () {
      var why = relicWhy(p, cat);
      var rows = list.filter(function (x) { return (!ui.slot || x.slot === ui.slot) && (!ui.mine || canUse(p, x)) && (!ui.q || (x.n + x.eff).indexOf(ui.q) >= 0); });
      var sel = list.filter(function (x) { return x.id === ui.sel; })[0];
      div.innerHTML = '<div class="box"><div class="hd"><b style="color:#c4b5fd">S \u7d1a\u81ea\u9078\u907a\u7269\uff1a' + catN + '</b><span class="text-xs text-slate-400">\u72e9\u7375\u5fbd\u7ae0 ' + (store(p).badges || 0) + ' \u679a\u30fb\u6bcf\u4ef6 ' + RELIC_COST + ' \u679a\u30fb' + catN + '\u9650\u4e00\u6b21</span>'
        + '<button type="button" class="btn px-2 py-0.5 text-sm" data-hr="close">\u95dc\u9589</button></div>'
        + '<div class="flt"><button type="button" data-hr="slot:"' + (ui.slot ? '' : ' class="on"') + '>\u5168\u90e8</button>' + slots.map(function (v) { return '<button type="button" data-hr="slot:' + esc(v) + '"' + (ui.slot === v ? ' class="on"' : '') + '>' + esc(v) + '</button>'; }).join('')
        + '<label class="text-xs" style="margin-left:auto"><input type="checkbox" data-hr="mine"' + (ui.mine ? ' checked' : '') + '> \u53ea\u770b\u6211\u7684\u8077\u696d\u80fd\u7528\u7684</label>'
        + '<input type="search" placeholder="\u641c\u5c0b\u540d\u7a31\u6216\u6548\u679c" value="' + esc(ui.q) + '" data-hr="q" style="background:#020617;border:1px solid #475569;border-radius:6px;padding:2px 6px;font-size:12px;width:150px"></div>'
        + '<div class="lst">' + (rows.length ? rows.map(function (x) {
          return '<div class="row' + (x.id === ui.sel ? ' sel' : '') + '" data-hr="pick:' + esc(x.id) + '"><img alt="" loading="lazy" src="' + esc(icon(x.id)) + '"><div><b>' + esc(x.n) + '</b> <span class="text-xs text-slate-400">' + esc(x.slot) + '</span><small>' + esc(x.eff) + '</small></div></div>';
        }).join('') : '<div class="text-sm text-slate-400 p-3">\u6c92\u6709\u7b26\u5408\u7684\u907a\u7269\u3002</div>') + '</div>'
        + '<div class="ft">' + (sel ? '\u9078\u64c7\uff1a<b style="color:#e9d5ff">' + esc(sel.n) + '</b>\uff08' + esc(sel.slot) + '\uff09' + (canUse(p, sel) ? '' : '<span class="text-amber-300">\u3000\u4f60\u7684\u8077\u696d\u4e0d\u80fd\u88dd\u5099</span>') : '<span class="text-slate-400">\u9ede\u4e00\u4ef6\u907a\u7269\u4f86\u9078\u64c7\u3002</span>')
        + '<div class="mt-2 flex items-center justify-between gap-2"><span class="text-xs text-amber-200">' + esc(why) + '</span><button type="button" class="btn px-3 py-1 text-sm font-bold"' + (why || !sel ? ' disabled' : '') + ' data-hr="buy">\u78ba\u5b9a\u514c\u63db\uff08' + RELIC_COST + ' \u679a\uff09</button></div></div></div>';
      var q = div.querySelector('[data-hr="q"]');
      if (q) q.oninput = function () { ui.q = q.value.trim(); var pos = q.selectionStart; draw(); var q2 = div.querySelector('[data-hr="q"]'); if (q2) { q2.focus(); try { q2.setSelectionRange(pos, pos); } catch (e) {} } };
      var mine = div.querySelector('[data-hr="mine"]');
      if (mine) mine.onchange = function () { ui.mine = mine.checked; draw(); };
    };
    div.onclick = function (e) {
      if (e.target === div) { div.remove(); return; }
      var b = e.target.closest('[data-hr]'); if (!b || b.disabled) return;
      var v = b.getAttribute('data-hr');
      if (v === 'close') { div.remove(); return; }
      if (v.indexOf('slot:') === 0) { ui.slot = v.slice(5); draw(); return; }
      if (v.indexOf('pick:') === 0) { ui.sel = v.slice(5); draw(); return; }
      if (v === 'buy') { var r = buyRelic(cat, ui.sel); if (!r.ok) { sys('<span class="text-amber-300">' + esc(r.msg) + '</span>'); draw(); return; } div.remove(); if (back) back(); }
    };
    draw();
    document.body.appendChild(div);
  };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { if (npcId === NPC_ID) { var div = document.getElementById('interaction-content'); if (div) { div.onclick = null; render(div); } } } catch (e) { console.warn('[AFK-hunter] ui', e); }
      return r;
    };
  }

  W.__afkHunter = { RANKS: RANKS, DAY_MAX: DAY_MAX, CD_MS: CD_MS, ACTIVE_MAX: ACTIVE_MAX, PTS: PTS, BADGE: BADGE, BONUS_PTS: BONUS_PTS, PER_RANK: PER_RANK, S_BUFF: S_BUFF, SET: SET, SET_TXT: SET_TXT, NPC_ID: NPC_ID,
    ENH: ENH, ENH_MAX: ENH_MAX, GROW: GROW, SET_GROW: SET_GROW, applyGrow: applyGrow, pieceStats: pieceStats, availPts: availPts, enhance: enhance, enhWhy: enhWhy, owned: owned, setTxt: setTxt,
    RELIC_COST: RELIC_COST, RELIC_CATS: RELIC_CATS, relics: relics, relicWhy: relicWhy, buyRelic: buyRelic, openPicker: openPicker, stale: stale,
    store: store, rankIdx: rankIdx, rankOf: rankOf, isS: isS, sOf: sOf, roll: roll, accept: accept, abandon: abandon, buy: buy, canAccept: canAccept, addPts: addPts, title: title, render: render, tierOn: tierOn, maps: maps,
    _resetAllyCache: function () { allyS = {}; } };
  try { console.log('[AFK-hunter] \u5df2\u8f09\u5165\uff1a\u9b54\u7269\u7375\u4eba\u6a21\u5f0f'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-hunter.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  
  var on = function () { if (W.__afkTestNoFate) return false; return !T || T.enabled('hiddenbonus'); };   
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { try { return Number(state.ticks) || 0; } catch (e) { return 0; } };
  var CLASS_STEP = [0.10, 0.10, 0.10, 0.20, 0.40];   
  var KNIGHT_GUARD = [0.10, 0.05];                     
  var NO_ROYAL = { out: 0.8, inc: 1.2, ac: 50, mr: -50, drop: 0.4, min: 5 };   

  
  var cache = { key: '', v: null };
  var compute = function () {
    var p = P(); if (!p || !on() || p.classicMode) return null;
    
    var t = tk(), raw = cache.raw, al = GiranPartyView.combatAllies(p);
    if (raw && cache.tick === t && raw[0] === (p._slot || 'p') && raw[1] === p.cls) {
      var j = 2, same = true;
      for (var i = 0; i < al.length; i++) { var am = al[i]; if (!am) continue; if (raw[j] !== (am._slot || 'p') || raw[j + 1] !== am.cls) { same = false; break; } j += 2; }
      if (same && j === raw.length) return cache.v;
    }
    var allies = GiranPartyView.combatAllies(p).filter(Boolean), members = [p].concat(allies);
    var key = t + '|' + members.map(function (m) { return (m._slot || 'p') + ':' + m.cls; }).join(',');
    var raws = []; members.forEach(function (m) { raws.push(m._slot || 'p', m.cls); });
    if (cache.key === key) { cache.tick = t; cache.raw = raws; return cache.v; }
    var hasRoyal = members.some(function (m) { return m.cls === 'royal'; }), party = members.length >= NO_ROYAL.min;
    var out = new Map(), byCls = {};
    members.forEach(function (m) { (byCls[m.cls] = byCls[m.cls] || []).push(m); out.set(m, 1); });
    var knights = 0;
    Object.keys(byCls).forEach(function (c) {
      var g = byCls[c]; if (g.length <= 3) return;
      var bonus = c === 'knight' && hasRoyal;
      if (bonus) knights = g.length;
      g.forEach(function (m, i) { var s = CLASS_STEP[Math.min(i, CLASS_STEP.length - 1)]; out.set(m, bonus ? 1 + s : 1 - s); });
    });
    var inc = 1, guard = 0;
    if (knights >= 4) guard += KNIGHT_GUARD[0];
    if (knights >= 5) guard += KNIGHT_GUARD[1];
    inc *= (1 - guard);
    var noRoyal = party && !hasRoyal;
    if (noRoyal) { members.forEach(function (m) { out.set(m, out.get(m) * NO_ROYAL.out); }); inc *= NO_ROYAL.inc; }
    var v = { out: out, inc: inc, guard: guard, noRoyal: noRoyal, ac: noRoyal ? NO_ROYAL.ac : 0, mr: noRoyal ? NO_ROYAL.mr : 0, drop: noRoyal ? NO_ROYAL.drop : 1, members: members };
    cache = { key: key, v: v, tick: t, raw: raws };
    return v;
  };
  var outMult = function (actor) { var v = compute(); if (!v || !actor) return 1; var m = v.out.get(actor); return m == null ? 1 : m; };
  var isMember = function (ent) { var v = compute(); return !!(v && ent && v.out.has(ent)); };
  var incMult = function (ent) { var v = compute(); return (v && isMember(ent)) ? v.inc : 1; };

  
  var hookOut = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkFate) return;   
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && on() && actor && !isMember(target)) { var m = outMult(actor); if (m !== 1) r = Math.max(1, Math.floor(r * m)); } } catch (e) {}
      return r;
    };
    C.__afkFate = true;
  };
  
  var hookIn = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.incoming !== 'function' || R.__afkFate) return;
    var o = R.incoming;
    R.incoming = function (actor, amount) {
      var r = o.apply(this, arguments);
      try { if (r > 0 && on()) { var m = incMult(actor); if (m !== 1) r = Math.max(1, Math.floor(r * m)); } } catch (e) {}
      return r;
    };
    R.__afkFate = true;
  };
  var prevInc = W.__afkIncomingMod;
  W.__afkIncomingMod = function (t, dmg) {
    if (typeof prevInc === 'function') dmg = prevInc(t, dmg);
    try { if (dmg > 0 && on()) { var m = incMult(t); if (m !== 1) dmg = dmg * m; } } catch (e) {}
    return dmg;
  };
  hookOut(); hookIn(); W.addEventListener('load', function () { hookOut(); hookIn(); });

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try { var p = P(), v = compute(); if (p && p.d && v && (v.ac || v.mr)) { p.d.ac = (Number(p.d.ac) || 0) + v.ac; p.d.mr = Math.max(0, (Number(p.d.mr) || 0) + v.mr); } } catch (e) {}
      return r;
    };
  }
  var syncAllies = function () {
    var p = P(); if (!p) return;
    var v = compute(), want = { ac: v ? v.ac : 0, mr: v ? v.mr : 0 };
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || !a.d) return;
      var ap = a._afkFate;
      if (!ap || ap.d !== a.d || ap.rn !== a._recompN) ap = { ac: 0, mr: 0 };   
      var dac = want.ac - ap.ac, dmr = want.mr - ap.mr;
      if (dmr < 0) dmr = -Math.min(-dmr, Math.max(0, Number(a.d.mr) || 0));   
      if (dac) a.d.ac = (Number(a.d.ac) || 0) + dac;
      if (dmr) a.d.mr = (Number(a.d.mr) || 0) + dmr;
      a._afkFate = { ac: ap.ac + dac, mr: ap.mr + dmr, d: a.d, rn: a._recompN };
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { if (tk() % 10 === 0) syncAllies(); } catch (e) {} return r; };
  }
  
  if (typeof W.partyDropRate === 'function') {
    var oDrop = W.partyDropRate;
    W.partyDropRate = function (rate) { var r = oDrop.apply(this, arguments); try { var v = compute(); if (v && v.drop !== 1) r = r * v.drop; } catch (e) {} return r; };
  }

  W.__afkFate = { compute: compute, outMult: outMult, incMult: incMult, syncAllies: syncAllies, CLASS_STEP: CLASS_STEP, KNIGHT_GUARD: KNIGHT_GUARD, NO_ROYAL: NO_ROYAL,
    _reset: function () { cache = { key: '', v: null }; } };
})();

}catch(e){try{console.error("[pack] afk-fate.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'callallycd', name: '\u547c\u559a\u76df\u53cb\u51b7\u537b', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u738b\u65cf\u300c\u547c\u559a\u76df\u53cb\u300d\u51b7\u537b 3 \u79d2\uff0c\u6bcf\u540d\u50ad\u5175\u88ab\u547c\u559a\u6700\u591a\u4e00\u79d2\u4e00\u6b21' });
  var on = function () { return !T || T.enabled('callallycd'); };
  var CD = 30, PER = 10;   
  var tk = function () { try { return Number(state.ticks) || 0; } catch (e) { return 0; } };
  var isCall = function (id) { var sk = id && DB.skills && DB.skills[id]; return !!(sk && sk.callAllies); };
  var ready = function (ent) { return !((Number(ent && ent._afkCallCd) || 0) > tk()); };
  var inCall = 0, st = { casts: 0, blocked: 0, skippedAllies: 0 };
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (id) {
      if (!on() || !isCall(id)) return oCast.apply(this, arguments);
      if (!ready(player)) { st.blocked++; return false; }
      inCall++; var r;
      try { r = oCast.apply(this, arguments); } finally { inCall--; }
      if (r) { player._afkCallCd = tk() + CD; st.casts++; }
      return r;
    };
  }
  if (typeof W.allyRoyalAct === 'function') {
    var oAct = W.allyRoyalAct;
    W.allyRoyalAct = function (ally) {
      if (!on() || !ally || !isCall(ally._atkSkill)) return oAct.apply(this, arguments);
      if (!ready(ally)) {   
        st.blocked++;
        try { allyAttackOnce(ally); if (typeof allyRapidfire === 'function') allyRapidfire(ally); } catch (e) {}
        return false;
      }
      inCall++; var r;
      try { r = oAct.apply(this, arguments); } finally { inCall--; }
      if (r) { ally._afkCallCd = tk() + CD; st.casts++; }
      return r;
    };
  }
  if (typeof W.allyAttackOnce === 'function') {
    var oAtk = W.allyAttackOnce;
    W.allyAttackOnce = function (a) {
      if (inCall && on() && a) {
        var last = Number(a._afkCalledAt); if (Number.isFinite(last) && tk() - last < PER) { st.skippedAllies++; return; }
        a._afkCalledAt = tk();
      }
      return oAtk.apply(this, arguments);
    };
  }
  W.__afkCallAlly = { CD: CD, PER: PER, stats: function () { return Object.assign({}, st); } };
})();

}catch(e){try{console.error("[pack] afk-callally.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'resonancenerf', name: '\u5171\u9cf4\u8abf\u6574\uff08\u50b7\u5bb3\u8207\u56de\u9b54 \u221250%\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u9b54\u6756\u5171\u9cf4\u89f8\u767c\u7684\u5149\u7bad\u50b7\u5bb3 \u221250%\uff0c\u56de MP \u4e5f\u8ddf\u8457 \u221250%\uff08\u73a9\u5bb6\u8207\u50ad\u5175\uff1b\u7d93\u5178\u6a21\u5f0f\u7167\u539f\u4f5c\uff09' });
  var MULT = 0.5;
  W.__afkResoMult = function (who) {
    if (T && !T.enabled('resonancenerf')) return 1;
    try { if (who && who.classicMode) return 1; } catch (e) {}
    return MULT;
  };
  W.__afkResonance = { MULT: MULT };
})();

}catch(e){try{console.error("[pack] afk-resonance.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'savelite', name: '\u5b58\u6a94\u6e1b\u8ca0', group: '\u7cfb\u7d71\u8207\u5176\u4ed6',
    desc: '\u6253\u982d\u76ee\u89f8\u767c\u7684\u81ea\u52d5\u5b58\u6a94\u6700\u591a 30 \u79d2\u4e00\u6b21\uff08\u95dc\u9801\u3001\u5207\u80cc\u666f\u3001\u56de\u57ce\u3001\u5b9a\u6642\u5b58\u6a94\u7167\u6a23\u7acb\u523b\u5b58\uff09\uff1b\u5b58\u6a94\u524d\u7684\u89d2\u8272\u6aa2\u67e5\u4e0d\u518d\u6bcf\u6b21\u91cd\u8b80\u6574\u4efd\u5b58\u6a94\uff0c\u6e1b\u5c11\u5361\u9813' });
  var on = function () { return !T || T.enabled('savelite'); };
  var GAP = 30000;
  if (typeof W.saveGame !== 'function' || typeof W._roleSaveAllowed !== 'function' || typeof W._lsSet !== 'function') return;
  var KEY = function () { return 'lineage_idle_save_' + currentSlot; };
  var st = { saves: 0, skipped: 0, cacheHit: 0, cacheMiss: 0 };

  
  var cache = null, inSave = 0, saveFp = '', inWorker = 0;
  var oLsSet = W._lsSet;
  W._lsSet = function (k, v) {
    var r = oLsSet.apply(this, arguments);
    try {
      if (typeof k === 'string' && k.indexOf('lineage_idle_save_') === 0) {
        if (r && inSave && saveFp && k === KEY()) cache = { key: k, raw: v, fp: saveFp };          
        else if (r && inWorker && cache && cache.key === k) cache.raw = v;                            
        else if (cache && cache.key === k) cache = null;                                             
      }
    } catch (e) { cache = null; }
    return r;
  };
  try { _lsSet = W._lsSet; } catch (e) {}
  var oSetRaw = W._lzSetStoredRaw;
  if (typeof oSetRaw === 'function') { W._lzSetStoredRaw = function () { cache = null; var w = inSave; inSave = 0; try { return oSetRaw.apply(this, arguments); } finally { inSave = w; cache = null; } }; }
  var oGetW = W._getLzWorker;
  if (typeof oGetW === 'function') {
    W._getLzWorker = function () {
      var w = oGetW.apply(this, arguments);
      try {
        if (w && !w.__afkSaveLite && typeof w.onmessage === 'function') {
          var om = w.onmessage; w.__afkSaveLite = true;
          w.onmessage = function () { inWorker++; try { return om.apply(this, arguments); } finally { inWorker--; } };
        }
      } catch (e) {}
      return w;
    };
  }
  var storedFp = function (slot) {
    var k = 'lineage_idle_save_' + slot, raw = _lsGet(k);
    if (cache && cache.key === k && cache.raw === raw) { st.cacheHit++; return cache.fp; }
    st.cacheMiss++;
    var sp = _roleReadSavePlayer(slot), fp = sp ? _roleFingerprint(sp) : null;
    cache = { key: k, raw: raw, fp: fp };
    return fp;
  };
  var oAllowed = W._roleSaveAllowed;
  W._roleSaveAllowed = function () {
    if (!on() || typeof _roleReadSavePlayer !== 'function' || typeof _roleFingerprint !== 'function' || typeof ROLE_DELETED_GUARD_KEY === 'undefined') return oAllowed.apply(this, arguments);
    var fp = _roleFingerprint(player);
    if (!fp) return false;
    var guards = _roleReadObject(ROLE_DELETED_GUARD_KEY), sfp = storedFp(currentSlot);
    if (guards[fp] && sfp !== fp) return false;   
    return !sfp || sfp === fp;
  };
  try { _roleSaveAllowed = W._roleSaveAllowed; } catch (e) {}

  
  var inKill = 0, lastSave = 0, pending = false, pendSlot = null;
  var oKill = W.killMob;
  if (typeof oKill === 'function') {
    W.killMob = function () { inKill++; try { return oKill.apply(this, arguments); } finally { inKill--; } };
    try { killMob = W.killMob; } catch (e) {}
  }
  
  
  var inSoft = 0;
  ['_reviveAllyDone', '_ffFinishCatchup', '_settleAllyExpDirect'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function () { inSoft++; try { return o.apply(this, arguments); } finally { inSoft--; } };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });
  var oSave = W.saveGame;
  W.saveGame = function () {
    var now = Date.now();
    if (on() && (inKill || inSoft) && !W.__fb5CloseFlush && now - lastSave < GAP) { pending = true; pendSlot = currentSlot; st.skipped++; return true; }
    inSave++; try { saveFp = (typeof _roleFingerprint === 'function' && player) ? _roleFingerprint(player) : ''; } catch (e) { saveFp = ''; }
    var r;
    try { r = oSave.apply(this, arguments); } finally { inSave--; if (!inSave) saveFp = ''; }
    if (r) { lastSave = Date.now(); pending = false; st.saves++; }
    return r;
  };
  try { saveGame = W.saveGame; } catch (e) {}
  var flushTick = function () {
    try {
      if (!pending) return;
      if (pendSlot !== currentSlot || !player || !player.cls) { pending = false; return; }
      if (Date.now() - lastSave < GAP || player.dead) return;
      pending = false; W.saveGame();
    } catch (e) {}
  };
  setInterval(flushTick, 1000);
  W.__afkSaveLite = { adopt: function (k, raw, fp) { if (k === KEY() && raw && fp) cache = { key: k, raw: raw, fp: fp }; }, GAP: GAP, tick: flushTick, stats: function () { return { saves: st.saves, skipped: st.skipped, cacheHit: st.cacheHit, cacheMiss: st.cacheMiss, pending: pending }; }, _cache: function () { return cache; } };
})();

}catch(e){try{console.error("[pack] afk-savelite.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dreamboss', name: '\u5922\u57df\u93e1\u982d\u76ee\u5f37\u5316', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u5e2d\u7433\u5922\u57df\u93e1\u88e1\uff1a\u982d\u76ee\u51fa\u5834\u5c0d\u5168\u968a\u9020\u6210\u76ee\u524d HP \u7684\u50b7\u5bb3\u4e26\u6301\u7e8c\u6d41\u8840\uff08\u50b3\u9001\u63a7\u5236\u6212\u6307\u627e\u5230\u7684\u738b 30%\u3001\u526f\u672c\u738b 20%\u3001\u4e00\u822c 10%\u3001\u5730\u5340\u9738\u4e3b 5%\uff09\uff1b\u526f\u672c\u738b\u6703\u653e\u7fa4\u9ad4\u885d\u64ca\u4e4b\u6688\u3001\u76f8\u6d88\u8853\u3001\u75bc\u75db\u7684\u6b61\u6109\uff0c\u4e26\u5438\u9b54\u3001\u524a\u4e94\u5c6c\u6027\u6297\u6027' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var dream = function () { var p = P(); if (!p || p.classicMode) return false; try { if (W.__afkDreamHell && W.__afkDreamHell.on) return !!W.__afkDreamHell.on(); } catch (e) {} return !!(p.sherineDream && p.sherineMad); };
  var on = function () { return (!T || T.enabled('dreamboss')) && dream(); };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + c + '">\u3010' + t + '\u3011</span>'; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var ENTRY = {   
    ring:    { pct: 0.30, dot: [50, 3, 0.10], n: '\u50b3\u9001\u63a7\u5236\u6212\u6307\u7684\u738b' },
    dungeon: { pct: 0.20, dot: [50, 3, 0.05], n: '\u526f\u672c\u738b' },
    normal:  { pct: 0.10, dot: [50, 3, 0.05], n: '\u982d\u76ee' },
    region:  { pct: 0.05, dot: [10, 5, 0.03], n: '\u5730\u5340\u9738\u4e3b' }
  };
  var SWARM = 0.05, SWARM_PCT = 0.30, ENTRY_CD = 300;   
  var SK = { stun: 200, stunDur: 20, cancel: 300, pain: 200, painDur: 100, painRf: 0.25, mp: 300, mpPct: 0.05, res: 450, resStep: 50, resMax: 300 };
  var RES_KEYS = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];

  
  var everyone = function () {
    var p = P(), out = []; if (!p || p.dead) return out;
    out.push({ o: p, get: function () { return p.hp; }, set: function (v) { p.hp = v; } });
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) out.push({ o: a, get: function () { return a.curHp; }, set: function (v) { a.curHp = v; } }); });
    var hpEnt = function (x, pet) { if (x && !x._downed && (x.hp || 0) > 0) out.push({ o: x, pet: pet === true, get: function () { return x.hp; }, set: function (v) { x.hp = v; } }); };
    try { if (typeof petsOutList === 'function') petsOutList().forEach(function (pet) { hpEnt(pet, true); }); } catch (e) {}
    (p.summonsV2 || []).forEach(hpEnt);
    (p.guardsV2 || []).forEach(hpEnt);
    return out;
  };
  var chars = function () { var p = P(); if (!p || p.dead) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; })); };
  var pctCur = function (pct) {   
    var n = 0;
    everyone().forEach(function (e) {
      var cur = Number(e.get()) || 0, damage = Math.min(cur - 1, Math.floor(cur * pct));
      if (damage > 0) { e.set(cur - damage); n++; }
    });
    try { if (!S().ff && typeof updateUI === 'function') updateUI(); } catch (e) {}
    return n;
  };

  
  var PLUGIN_DG = { afk_traitor_whisper: 1, afk_hardin_time: 1, afk_giltas_altar: 1, afk_flame_depth: 1, afk_halpas_nest: 1 };
  var inDungeon = function () {
    var key = (typeof mapState !== 'undefined' && mapState.current) || '';
    if (PLUGIN_DG[key]) return true;
    try { var C = W.AFK_CARD_COMBAT; if (C && C.inDungeon && C.inDungeon()) return true; } catch (e) {}
    return false;
  };

  
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var fb = !!(typeof mapState !== 'undefined' && mapState.forceBoss), before = fb && mapState.mobs ? mapState.mobs.slice() : null;
      var r = oSpawn.apply(this, arguments);
      try { if (fb) (mapState.mobs || []).forEach(function (m, i) { if (m && m !== before[i] && m.boss) m._dbRing = true; }); } catch (e) {}   
      return r;
    };
  }

  
  var dots = [], lastEntry = {};
  var classify = function (m) {
    if (!m || m._afkFinal || m._afkApostle) return null;
    if (m._rbBoss) return m._rbSwarmCopy ? null : 'region';
    if (!m.boss) return null;
    if (m._dbRing) return 'ring';
    if (inDungeon()) return 'dungeon';
    return 'normal';
  };
  var entrance = function (m, kind) {
    var e = ENTRY[kind], t = tk();
    if (lastEntry[kind] != null && t - lastEntry[kind] < ENTRY_CD && t >= lastEntry[kind]) return;
    lastEntry[kind] = t;
    pctCur(e.pct);
    log(tag(e.n + '\u51fa\u5834', '#f43f5e') + esc(m.n) + ' \u7684\u5a01\u58d3\u5e2d\u6372\u5168\u5834\u2014\u2014\u5168\u968a\u53d7\u5230\u76ee\u524d HP ' + Math.round(e.pct * 100) + '% \u7684\u50b7\u5bb3\uff0c\u4e26\u6301\u7e8c\u6d41\u8840\u3002');
    dots.push({ left: e.dot[1], next: t + e.dot[0], iv: e.dot[0], pct: e.dot[2], map: mapState.current, n: e.n });
    if (kind === 'ring') {
      var cnt = 0;
      (mapState.mobs || []).forEach(function (o) {
        if (!o || o === m || o._dead || !(o.curHp > 0) || o.boss) return;   
        var w = o._reflectWall; if (w && w.block && t <= (w.until || 0)) return;   
        o._reflectWall = { kind: 'all', until: t + 10, afkDb: true }; cnt++;
      });
      if (cnt) log(tag('\u53cd\u5f48', '#a78bfa') + '\u5834\u4e0a\u5176\u4ed6 ' + cnt + ' \u96bb\u602a\u7269\u5f97\u5230 1 \u79d2\u7684\u7269\u7406\u8207\u9b54\u6cd5\u53cd\u5f48\u3002');
    }
    if (kind === 'region' && m._rbSwarm) {
      pctCur(SWARM_PCT);
      log(tag('\u9738\u4e3b\u7fa4', '#fcd34d') + '\u9738\u4e3b\u5011\u9f4a\u8072\u5486\u54ee\u2014\u2014\u5168\u968a\u518d\u53d7\u5230\u76ee\u524d HP ' + Math.round(SWARM_PCT * 100) + '% \u7684\u50b7\u5bb3\uff01');
    }
  };
  var tickDots = function () {
    var t = tk(), cur = mapState.current;
    for (var i = dots.length - 1; i >= 0; i--) {
      var d = dots[i];
      if (d.map !== cur) { dots.splice(i, 1); continue; }   
      if (t < d.next) continue;
      pctCur(d.pct); d.left--; d.next = t + d.iv;
      if (d.left <= 0) dots.splice(i, 1);
    }
  };

  
  var keepBuff = function (k) { var skd = DB.skills[k]; return k === 'sk_charm' || k === 'taming' || k === 'poly' || !!(skd && skd.summon); };
  var setSt = function (who, key, n, mob) { var B = W.AFK_RELIC_DEFENSE_BRIDGE; if (B && B.setStatus) B.setStatus(who, key, n, mob); else { who.statuses = who.statuses || {}; who.statuses[key] = n; } };
  var massStun = function (m) {
    var p = P(), hit = 0;
    chars().forEach(function (c) {
      var res = false;
      var forced = typeof W.__afkShockResist === 'function' ? W.__afkShockResist(c, m) : null;   
      if (forced !== null) res = forced;
      else try { res = c === p ? (typeof playerStatusResisted === 'function' && playerStatusResisted('stun', m)) : (typeof allyStatusResisted === 'function' && allyStatusResisted(c, 'stun', m)); } catch (e) {}
      if (!res) { setSt(c, 'stun', SK.stunDur, m); hit++; }
    });
    log(tag('\u7fa4\u9ad4\u885d\u64ca\u4e4b\u6688', '#f97316') + esc(m.n) + ' \u91cd\u64ca\u5927\u5730\u2014\u2014' + hit + ' \u540d\u89d2\u8272\u6688\u7729\u4e86 ' + (SK.stunDur / 10) + ' \u79d2\u3002');
  };
  var cancel = function (m) {
    var p = P();
    chars().forEach(function (c) {
      if (!c.buffs) return;
      var kept = {}; for (var k in c.buffs) if (keepBuff(k)) kept[k] = c.buffs[k];
      c.buffs = kept;
      try { if (c === p) { if (typeof calcStats === 'function') calcStats(); } else if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(c); } catch (e) {}
    });
    log(tag('\u76f8\u6d88\u8853', '#38bdf8') + esc(m.n) + ' \u65bd\u653e\u76f8\u6d88\u8853\uff0c\u9a45\u6563\u4e86\u5168\u968a\u7684\u589e\u76ca\u72c0\u614b\uff01');
    try { if (!S().ff && typeof updateUI === 'function') updateUI(); } catch (e) {}
  };
  var nameOf = function (c) { return c === P() ? '\u4f60' : '\u5354\u529b·' + (c._allyName || '\u50ad\u5175'); };
  var pain = function (m) {
    var cs = chars(); if (!cs.length) return;
    var c = cs[Math.floor(Math.random() * cs.length)];
    try { Object.defineProperty(m, '_dbPain', { value: { who: c, until: tk() + SK.painDur }, writable: true, configurable: true, enumerable: false }); } catch (e) { m._dbPain = { who: c, until: tk() + SK.painDur }; }   
    log(tag('\u75bc\u75db\u7684\u6b61\u6109', '#e879f9') + esc(m.n) + ' \u5c0d' + nameOf(c) + '\u65bd\u653e\u75bc\u75db\u7684\u6b61\u6109\u2014\u201410 \u79d2\u5167' + nameOf(c) + '\u4e0b\u4e00\u6b21\u6253\u5b83\u7684\u50b7\u5bb3 25% \u6703\u53cd\u5f48\u56de\u53bb\uff08\u53cd\u5f48\u4e00\u6b21\u5c31\u6d88\u5931\uff09\uff01');
  };
  var drainMp = function (m) {
    var sum = 0;
    
    var p = P(), hpSum = 0;
    chars().forEach(function (c) {
      var mx = Number(c.mmp) || 0, cur = Number(c.mp) || 0, want = Math.floor(mx * SK.mpPct), d = Math.min(cur, want);
      if (d > 0) { c.mp = cur - d; sum += d; }
      var shortPct = mx > 0 ? (want > 0 ? (want - d) / mx : 0) : SK.mpPct;
      if (shortPct > 0) {
        var mhp = Math.max(1, Number(c.mhp) || 1), cut = Math.max(1, Math.floor(mhp * shortPct));
        if (c === p) { var h0 = Number(p.hp) || 1; p.hp = Math.max(1, h0 - cut); hpSum += h0 - p.hp; }
        else { var a0 = Number(c.curHp) || 1; c.curHp = Math.max(1, a0 - cut); hpSum += a0 - c.curHp; }
      }
    });
    log(tag('\u5438\u9b54', '#818cf8') + esc(m.n) + ' \u5438\u8d70\u4e86\u5168\u968a\u6700\u5927 MP \u7684 5%\uff08\u5171 ' + sum + ' \u9ede\uff09' + (hpSum > 0 ? '\uff1bMP \u4e0d\u5920\u7684\u4eba\u6539\u88ab\u5438\u8d70 HP\uff08\u5171 ' + hpSum + ' \u9ede\uff09' : '') + '\u3002');
  };
  var resCut = 0, resMap = null, resIdle = 0;
  var applyResPlayer = function () { try { if (typeof recomputeStats === 'function') recomputeStats(); else if (typeof calcStats === 'function') calcStats(); } catch (e) {} };
  var shredRes = function (m) {
    if (resCut >= SK.resMax) return;
    resCut = Math.min(SK.resMax, resCut + SK.resStep); resMap = mapState.current;
    applyResPlayer(); syncAllyRes();
    log(tag('\u8755\u6297', '#94a3b8') + esc(m.n) + ' \u4fb5\u8755\u4e86\u5168\u968a\u7684\u4e94\u5c6c\u6027\u6297\u6027 \u2212' + SK.resStep + '\uff08\u76ee\u524d \u2212' + resCut + '\uff0c\u6700\u591a \u2212' + SK.resMax + '\uff09\u3002');
  };
  var clearRes = function () { if (!resCut) return; resCut = 0; resMap = null; applyResPlayer(); syncAllyRes(); };
  var syncAllyRes = function () {
    var p = P(); if (!p) return;
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || !a.d) return;
      var ap = a._afkDbRes;
      if (!ap || ap.d !== a.d || ap.rn !== a._recompN) ap = { amt: 0 };   
      var want = resCut, diff = want - ap.amt;
      if (diff) RES_KEYS.forEach(function (k) { a.d[k] = (Number(a.d[k]) || 0) - diff; });
      a._afkDbRes = { amt: want, d: a.d, rn: a._recompN };
    });
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try { var p = P(); if (p && p.d && resCut > 0) RES_KEYS.forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) - resCut; }); } catch (e) {}
      return r;
    };
    try { recomputeStats = W.recomputeStats; } catch (e) {}
  }
  var bossSkills = function (m) {
    var t = tk(), s = m._dbSk;
    if (!s) s = m._dbSk = { stun: t + 80, cancel: t + 150, pain: t + 50, mp: t + SK.mp, res: t + SK.res };
    if (W.__afkHalted && W.__afkHalted(m)) { for (var k in s) s[k]++; return; }   
    if (t >= s.stun) { s.stun = t + SK.stun; massStun(m); }
    if (t >= s.cancel) { s.cancel = t + SK.cancel; cancel(m); }
    if (t >= s.pain) { s.pain = t + SK.pain; pain(m); }
    if (t >= s.mp) { s.mp = t + SK.mp; drainMp(m); }
    if (t >= s.res) { s.res = t + SK.res; shredRes(m); }
  };

  
  var painLogAt = 0;
  var hookPain = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkDreamBoss) return;
    var oD = C.damage;
    C.damage = function (actor, target, amount, opt) {
      var r = oD.apply(this, arguments);
      try {
        var pn = target && target._dbPain;
        if (pn && r > 0 && actor && actor === pn.who && tk() <= pn.until && !(opt && opt.origin === 'reflection') && on()) {
          target._dbPain = null;   
          var d = Math.max(1, Math.floor(r * SK.painRf)), L = W.__afkLore;
          if (L && L.boss && L.boss.hurt) { if (W.__afkPetTank && W.__afkPetTank.noTank) W.__afkPetTank.noTank(function () { L.boss.hurt(actor, d); }); else L.boss.hurt(actor, d); }   
          else if (actor === P()) { actor.hp -= d; if (actor.hp <= 0 && typeof killPlayer === 'function') killPlayer(); }
          else { actor.curHp -= d; if (actor.curHp <= 0) { actor.curHp = 0; actor._downed = true; actor._reviveCd = 150; } }
          var now = Date.now(); if (now - painLogAt > 1000) { painLogAt = now; log(tag('\u75bc\u75db\u7684\u6b61\u6109', '#e879f9') + nameOf(actor) + '\u7684\u653b\u64ca\u88ab\u53cd\u5f48\u4e86 ' + d + ' \u9ede\u50b7\u5bb3\u3002'); }
        }
      } catch (e) {}
      return r;
    };
    C.__afkDreamBoss = true;
  };
  hookPain();

  
  var DRAIN = { base: 0.01, step: 0.01, per: 600, finalFlat: 0.01 }, drain = { map: null, t0: 0, lv: 0 };   
  var FINAL_MAP = 'afk_final_sea';
  var drainZone = function () {
    var key = (typeof mapState !== 'undefined' && mapState.current) || '';
    if (key === FINAL_MAP) return !!(S()._afkFinal && S()._afkFinalNovice);   
    if (key === 'rift_battle' || S().prideClimb) return false;
    return inDungeon();
  };
  var drainStep = function () {
    var key = mapState.current, t = tk();
    if (!drainZone()) { drain.map = null; return; }
    if (drain.map !== key) { drain.map = key; drain.t0 = t; drain.lv = 0; return; }
    
    var bossUp = (mapState.mobs || []).some(function (m) { return m && m.boss && !m._dead && m.curHp > 0; });
    if (!bossUp) { drain.t0 = t; drain.lv = 0; return; }
    var el = t - drain.t0; if (el <= 0 || el % 10 !== 0) return;
    var fin = key === FINAL_MAP && DRAIN.finalFlat != null;   
    var lv = fin ? 0 : Math.floor(el / DRAIN.per), pct = fin ? DRAIN.finalFlat : DRAIN.base + DRAIN.step * lv, p = P();
    if (lv !== drain.lv || el === 10) { drain.lv = lv; log(tag('\u526f\u672c\u4fb5\u8755', '#a855f7') + '\u5922\u57df\u5728\u526f\u672c\u88e1\u8513\u5ef6\u2014\u2014\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP \u8207 MP \u7684 ' + Math.round(pct * 100) + '%' + (fin ? '\u3002' : '\uff08\u6bcf\u904e 1 \u5206\u9418 +1%\uff09\u3002')); }
    chars().forEach(function (c) {
      var mh = Number(c === p ? c.mhp : c.mhp) || 0, mm = Number(c.mmp) || 0;
      if (mm > 0) c.mp = Math.max(0, (Number(c.mp) || 0) - Math.floor(mm * pct));
      var d = Math.max(1, Math.floor(mh * pct));
      if (c === p) { p.hp -= d; W.__afkDrainHit = (Number(W.__afkDrainHit) || 0) + d; if (p.hp <= 0 && !p.dead && typeof killPlayer === 'function') killPlayer(); }   
      else { c.curHp = (Number(c.curHp) || 0) - d; if (c.curHp <= 0) { c.curHp = 0; c._downed = true; c._reviveCd = 150; } }
    });
    try { if (!S().ff && typeof updateUI === 'function') updateUI(); } catch (e) {}
  };

  
  var lastMap = null;
  var step = function () {
    var cur = (typeof mapState !== 'undefined' && mapState.current) || '';
    if (cur !== lastMap) { lastMap = cur; dots.length = 0; lastEntry = {}; }
    if (!on()) { dots.length = 0; clearRes(); drain.map = null; return; }
    if (typeof W.__afkGraceOn === 'function' && W.__afkGraceOn()) return;   
    drainStep();
    var dgBossAlive = false;
    (mapState.mobs || []).forEach(function (m) {
      if (!m || m._dead || !(m.curHp > 0)) return;
      if (!m._dbSeen) { m._dbSeen = true; var k = classify(m); m._dbKind = k; if (k && (typeof W.__afkBossRankOk !== 'function' || W.__afkBossRankOk(m))) entrance(m, k); }   
      if (m._dbKind === 'dungeon') { dgBossAlive = true; bossSkills(m); }
    });
    tickDots();
    if (resCut) {
      if (resMap !== cur) clearRes();
      else if (!dgBossAlive) { if (++resIdle >= 50) { resIdle = 0; clearRes(); } }
      else { resIdle = 0; if (tk() % 10 === 0) syncAllyRes(); }
    }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick.apply(this, arguments); if (tk() !== t0) { try { step(); } catch (e) { console.warn('[AFK-dreamboss] tick', e); } } return r; };
  }

  W.__afkDreamBoss = { on: on, ENTRY: ENTRY, SWARM: SWARM, SWARM_PCT: SWARM_PCT, SK: SK, step: step, everyone: everyone, pctCur: pctCur, inDungeon: inDungeon, classify: classify, entrance: entrance,
    resCut: function () { return resCut; }, dots: function () { return dots.slice(); }, _reset: function () { dots.length = 0; lastEntry = {}; clearRes(); drain.map = null; }, DRAIN: DRAIN, drainZone: drainZone, _drain: drainStep };
})();

}catch(e){try{console.error("[pack] afk-dreamboss.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'revivefix', name: '\u5fa9\u6d3b\u898f\u5247\uff08\u5377\u8ef8 HP 100%\u3001\u5922\u57df\u93e1\u81ea\u5df1\u5fa9\u6d3b 3 \u6b21\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u5fa9\u6d3b\u5377\u8ef8\u8b93\u81ea\u5df1\u539f\u5730\u5fa9\u6d3b\u6642 HP \u56de\u6eff\uff1b\u5e2d\u7433\u5922\u57df\u93e1\u88e1\u540c\u4e00\u5f35\u5730\u5716\u6700\u591a\u81ea\u5df1\u539f\u5730\u5fa9\u6d3b 3 \u6b21\uff08\u63db\u5730\u5716\u91cd\u7b97\uff09' });
  var on = function () { try { return (!T || T.enabled('revivefix')) && !!(player && player.cls && !player.classicMode); } catch (e) { return false; } };
  var dream = function () { try { if (W.__afkDreamHell && W.__afkDreamHell.on) return !!W.__afkDreamHell.on(); return !!(player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  var LIMIT = 3;
  
  var cur = function () { var p = player, m = (typeof mapState !== 'undefined' && mapState.current) || ''; var rec = p._afkRevive; if (!rec || typeof rec !== 'object') rec = p._afkRevive = { map: m, n: 0 }; if (rec.map !== m) { rec.map = m; rec.n = 0; } return rec; };
  var blocked = function () { return on() && dream() && cur().n >= LIMIT; };
  var scrolls = function () { return (player.inv || []).reduce(function (s, i) { return s + (i && i.id === 'scroll_revive' ? Math.max(0,Number(i.cnt??1)||0) : 0); }, 0); };
  if (typeof W.reviveInPlace === 'function') {
    var oRIP = W.reviveInPlace;
    W.reviveInPlace = function () {
      if (blocked()) {
        try { if (player.dead && typeof logSys === 'function') logSys('<span class="text-red-400">\u5e2d\u7433\u5922\u57df\u93e1\u88e1\uff0c\u9019\u5f35\u5730\u5716\u4f60\u5df2\u7d93\u81ea\u5df1\u5fa9\u6d3b ' + LIMIT + ' \u6b21\u4e86\u2014\u2014\u53ea\u80fd\u56de\u6751\u5fa9\u6d3b\u3002</span>'); } catch (e) {}
        return;
      }
      var wasDead = player.dead, sc0 = scrolls(), r = oRIP.apply(this, arguments);
      try {
        if (on() && wasDead && !player.dead) {
          if (dream()) { cur().n++; if (typeof logSys === 'function') logSys('<span class="text-amber-300">\u5922\u57df\u93e1\u81ea\u5df1\u5fa9\u6d3b\uff1a\u9019\u5f35\u5730\u5716\u5df2\u7528 ' + cur().n + '\uff0f' + LIMIT + ' \u6b21\u3002</span>'); }
          if (scrolls() < sc0 && player.hp < player.mhp) { player.hp = player.mhp; try { updateUI(); } catch (e) {} }   
        }
      } catch (e) {}
      return r;
    };
    try { reviveInPlace = W.reviveInPlace; } catch (e) {}
  }
  if (typeof W.updateReviveInPlaceBtn === 'function') {
    var oBtn = W.updateReviveInPlaceBtn;
    W.updateReviveInPlaceBtn = function () {
      var r = oBtn.apply(this, arguments);
      try { if (blocked()) { var b = document.getElementById('btn-revive-inplace'); if (b) b.classList.add('hidden'); } } catch (e) {}
      return r;
    };
    try { updateReviveInPlaceBtn = W.updateReviveInPlaceBtn; } catch (e) {}
  }
  W.__afkRevive = { LIMIT: LIMIT, used: function () { return cur().n; }, blocked: blocked, _reset: function () { try { player._afkRevive = null; } catch (e) {} } };
})();

}catch(e){try{console.error("[pack] afk-revive.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bossrules', name: '\u982d\u76ee\u958b\u5834\u898f\u5247\uff08\u958b\u5834 2 \u79d2\u7121\u6575\u3001\u591a\u738b\u53ea\u6709\u7b2c\u4e00\u96bb\u653e\u5168\u9ad4 % \u50b7\u5bb3\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u9032\u5165\u8981\u6d88\u8017\u9470\u5319\u6216\u9053\u5177\u7684\u982d\u76ee\u623f\u3001\u526f\u672c\u6642\u524d 2 \u79d2\u7121\u6575\uff1b\u5834\u4e0a\u540c\u6642\u5169\u96bb\u4ee5\u4e0a\u7684\u738b\u6642\uff0c\u53ea\u6709\u6700\u65e9\u51fa\u5834\u7684\u90a3\u96bb\u6703\u653e\u5168\u968a\u6263 % \u8840\u7684\u62db\u5f0f\uff08\u4e8c\u8f49\u89d2\u8272\u3001\u50b3\u9001\u63a7\u5236\u6212\u6307\u7684\u738b\u4f8b\u5916\uff09\uff1b\u526f\u672c\u7684\u738b\u6bcf 80 \u79d2\u653e\u7159\u9727\uff08\u547d\u4e2d \u221250% 3 \u79d2\uff09\uff0c\u6253\u8d85\u904e 10 \u5206\u9418\u958b\u59cb\u5438\u56db\u5c6c\u6027\u6297\u6027' });
  var on = function () { try { return (!T || T.enabled('bossrules')) && !!(player && player.cls && !player.classicMode); } catch (e) { return false; } };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };

  
  var GRACE = 20, PLUGIN_DG = { afk_traitor_whisper: 1, afk_hardin_time: 1, afk_giltas_altar: 1, afk_flame_depth: 1, afk_halpas_nest: 1, afk_final_sea: 1, rift_battle: 1 };
  var keyMap = function (key) {
    if (!key || /^town_/.test(key)) return false;
    if (PLUGIN_DG[key]) return true;
    if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[key]) return true;
    if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(key) >= 0) return true;
    if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[key]) return true;
    return !!S().dreamStar;
  };
  var until = -1, lastMap = null;
  var graceOn = function () { return until > 0 && on() && tk() <= until; };
  W.__afkGraceOn = graceOn;
  var snap = function () { var p = P(); if (!p) return null; return { p: p.hp, a: GiranPartyView.combatAllies(p).map(function (a) { return a ? [a, a.curHp, !!a._downed] : null; }) }; };
  var restore = function (s) {
    var p = P(); if (!p || !s) return;
    if ((p.hp || 0) < s.p) p.hp = s.p;
    s.a.forEach(function (x) { if (!x) return; var a = x[0]; if ((a.curHp || 0) < x[1]) a.curHp = x[1]; if (!x[2] && a._downed && a.curHp > 0) { a._downed = false; a._reviveCd = 0; } });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var cur = (typeof mapState !== 'undefined' && mapState.current) || '';
      if (cur !== lastMap) { lastMap = cur; if (on() && keyMap(cur)) { until = tk() + GRACE; try { if (!S().ff && typeof logCombat === 'function') logCombat('<span class="text-sky-300 font-bold">\u3010\u958b\u5834\u4fdd\u8b77\u3011</span>2 \u79d2\u5167\u4f60\u8207\u50ad\u5175\u4e0d\u6703\u53d7\u5230\u50b7\u5bb3\u3002', 'magic'); } catch (e) {} } }
      var g = graceOn(), s0 = g ? snap() : null;
      try { return oTick.apply(this, arguments); }
      finally { if (g) { try { restore(s0); } catch (e) {} } }
    };
  }
  var installKill = function () {
    var oKill = W.killPlayer; if (typeof oKill !== 'function' || oKill.__afkGrace) return;
    W.killPlayer = function () {
      try { var p = P(); if (p && graceOn() && (p.hp || 0) <= 0) { p.hp = Math.max(1, Math.floor((p.mhp || 1) * 0.5)); return; } } catch (e) {}
      return oKill.apply(this, arguments);
    };
    W.killPlayer.__afkGrace = true;
  };
  if (document.readyState === 'complete') setTimeout(installKill, 60); else W.addEventListener('load', function () { setTimeout(installKill, 60); });   

  
  W.__afkBossRankOk = function (m) {
    if (!on() || !m) return true;
    var p = P(); if (p && (p.rebirth || 0) >= 2) return true;
    if (m._dbRing || (typeof mapState !== 'undefined' && mapState._afkRingBoss)) return true;
    var bs = ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (x) { return x && x.boss && !x._dead && x.curHp > 0 && x.race !== '\u8840\u76df' && x.race !== '\u5efa\u7bc9'; });
    if (bs.length < 2) return true;
    bs.sort(function (a, b) { return (Number(a._born) || 0) - (Number(b._born) || 0); });
    return bs[0] === m;
  };
  
  var DRAGON_MAP = { antaras_lair: 1, fafurion_lair: 1, valakas_lair: 1 };
  var KING4 = { king_baranka_room: 1, law_king_room: 1, necro_king_room: 1, assassin_king_room: 1 };   
  var isKing = function (k) { return !!KING4[k]; };
  var isDragon = function (k) { return !!DRAGON_MAP[k] || (typeof ANTHARAS_AREA_BOSS !== 'undefined' && !!ANTHARAS_AREA_BOSS[k]); };
  var SMOKE_PLUGIN = { afk_traitor_whisper: 1, afk_hardin_time: 1, afk_giltas_altar: 1, afk_halpas_nest: 1 };
  var smokeZone = function (k) { return isKing(k) || isDragon(k) || !!SMOKE_PLUGIN[k] || k === 'rift_battle' || k === 'afk_final_sea' || !!S().dreamStar; };
  var resZone = function (k) { return isKing(k) || isDragon(k) || k === 'rift_battle' || k === 'afk_final_sea' || !!S().dreamStar; };
  var SMOKE = { iv: 800, dur: 30, k: 0.5 }, HITS = ['meleeHit', 'rangedHit', 'magicHit'];
  var RES = { after: 6000, iv: 300, step: 50, max: 500 }, RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var zone = { map: null, t0: 0, smokeAt: 0, resAt: 0, res: 0 };
  var chars = function () { var p = P(); if (!p || p.dead) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; })); };
  var smokeOn = function (x) { return !!(x && x._afkSmoke2 && tk() <= x._afkSmoke2); };
  var recompute = function () { try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} };
  var castSmoke = function (m) {
    var until = tk() + SMOKE.dur;
    chars().forEach(function (x) {
      if (x._afkSmokeUntil && tk() <= x._afkSmokeUntil) return;   
      x._afkSmoke2 = until;
      if (x === P()) return;
      if (x.d && !(x._afkSmoke2Save && x._afkSmoke2Save.d === x.d)) { var sv = { d: x.d }; HITS.forEach(function (k) { sv[k] = Number(x.d[k]) || 0; x.d[k] = sv[k] > 0 ? Math.floor(sv[k] * (1 - SMOKE.k)) : sv[k]; }); x._afkSmoke2Save = sv; }
    });
    recompute();
    try { if (!S().ff && typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#94a3b8">\u3010\u7159\u9727\u3011</span>' + (m && m.n ? m.n : '\u982d\u76ee') + ' \u5410\u51fa\u6fc3\u7159\u2014\u2014\u4f60\u8207\u50ad\u5175\u6240\u6709\u547d\u4e2d \u221250%\uff083 \u79d2\uff09\u3002', 'enemy'); } catch (e) {}
  };
  var smokeEnd = function () {
    var p = P(); if (!p) return;
    if (p._afkSmoke2 && tk() > p._afkSmoke2) { p._afkSmoke2 = 0; recompute(); }
    GiranPartyView.combatAllies(p).forEach(function (x) { if (!x || !x._afkSmoke2Save || smokeOn(x)) return; var sv = x._afkSmoke2Save; x._afkSmoke2Save = null; x._afkSmoke2 = 0; if (x.d === sv.d) HITS.forEach(function (k) { x.d[k] = sv[k]; }); });
  };
  var applyResAlly = function () {
    var p = P(); if (!p) return;
    GiranPartyView.combatAllies(p).forEach(function (a) {
      if (!a || !a.d) return;
      var ap = a._afkRes4; if (!ap || ap.d !== a.d || ap.rn !== a._recompN) ap = { amt: 0 };
      var diff = zone.res - ap.amt; if (diff) RES4.forEach(function (k) { a.d[k] = (Number(a.d[k]) || 0) - diff; });
      a._afkRes4 = { amt: zone.res, d: a.d, rn: a._recompN };
    });
  };
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (p && p.d) {
          if (smokeOn(p)) HITS.forEach(function (k) { var v = Number(p.d[k]) || 0; if (v > 0) p.d[k] = Math.floor(v * (1 - SMOKE.k)); });
          if (zone.res > 0) RES4.forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) - zone.res; });
        }
      } catch (e) {}
      return r;
    };
    try { recomputeStats = W.recomputeStats; } catch (e) {}
  }
  var halted = function (m) { try { if (W.__afkHalted && W.__afkHalted(m)) return true; var st = m && m.st; return !!(st && (st.stun > 0 || st.freeze > 0 || st.stone > 0 || st.sleep > 0 || st.paralyze > 0)); } catch (e) { return false; } };
  var zoneStep = function () {
    var key = (typeof mapState !== 'undefined' && mapState.current) || '', t = tk();
    if (zone.map !== key) {
      var hadRes = zone.res > 0;
      zone = { map: key, t0: t, smokeAt: t + SMOKE.iv, resAt: t + RES.after, res: 0 };
      if (hadRes) { recompute(); applyResAlly(); }
    }
    smokeEnd();
    if (!on() && zone.res > 0) { zone.res = 0; recompute(); applyResAlly(); }
    if (!on() || graceOn()) { zone.smokeAt++; zone.resAt++; return; }
    var finalNovice = key === 'afk_final_sea' && !!S()._afkFinalNovice;   
    if (smokeZone(key) && !finalNovice && t >= zone.smokeAt) {
      var bs = ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (x) { return x && x.boss && !x._dead && x.curHp > 0; });
      var caster = bs.filter(function (x) { return !halted(x); })[0];
      if (caster) { zone.smokeAt = t + SMOKE.iv; castSmoke(caster); }
      else zone.smokeAt = t + 10;   
    }
    if (resZone(key) && t >= zone.resAt && zone.res < RES.max) {
      zone.resAt = t + RES.iv; zone.res = Math.min(RES.max, zone.res + RES.step);
      recompute(); applyResAlly();
      try { if (!S().ff && typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#94a3b8">\u3010\u8755\u6297\u3011</span>\u6230\u9b25\u62d6\u592a\u4e45\uff0c\u56db\u5c6c\u6027\u6297\u6027\u88ab\u5438\u8d70\u4e86 ' + RES.step + '\uff08\u76ee\u524d \u2212' + zone.res + '\uff0c\u6700\u591a \u2212' + RES.max + '\uff09\u3002', 'enemy'); } catch (e) {}
    } else if (zone.res > 0 && t % 10 === 0) applyResAlly();
  };
  if (typeof W.tick === 'function') {
    var oTick2 = W.tick;
    W.tick = function () { var t0 = tk(), r = oTick2.apply(this, arguments); if (tk() !== t0) { try { zoneStep(); } catch (e) {} } return r; };
  }

  W.__afkBossRules = { zoneStep: zoneStep, zone: function () { return zone; }, SMOKE: SMOKE, RES: RES, smokeZone: smokeZone, resZone: resZone, GRACE: GRACE, keyMap: keyMap, graceOn: graceOn, until: function () { return until; }, _set: function (t) { until = t; } };
})();

}catch(e){try{console.error("[pack] afk-bossrules.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'fix1030', name: '\u4fee\u6b63\uff1a\u653b\u57ce 0 \u8840\u7d50\u7b97\u3001\u88c2\u75d5\uff0f\u6700\u7d42\u6c7a\u6230\u8996\u7a97', group: '\u7cfb\u7d71\u8207\u5176\u4ed6', seal: true,
    desc: '\u653b\u57ce\u5854\u6216\u57ce\u9580 0 \u8840\u537b\u6c92\u7d50\u7b97\u3001\u6642\u7a7a\u88c2\u75d5\u91cd\u8907\u9032\u5834\u3001\u6700\u7d42\u6c7a\u6230\u8996\u7a97\u84cb\u4f4f\u756b\u9762\u3001\u4e2d\u9014\u91cd\u65b0\u6574\u7406\u7559\u5728\u6b7b\u4ea1\u4e4b\u6d77\u7b49\u554f\u984c\u7684\u4fee\u6b63' });
  if (T && !T.enabled('fix1030')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var closeNpc = function () { try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {} };

  
  var sweep = function () {
    var p = P(); if (!p || typeof mapState === 'undefined' || !mapState.mobs) return;
    var sg = p.siege;
    mapState.mobs.forEach(function (m, i) {
      if (!m || m._dead || !(m.curHp <= 0) || m._afkNoSweep) return;
      if (!p.dead) { try { killMob(i); } catch (e) {} return; }
      if (sg && sg.active && m.siegeEnemy && typeof siegeCityCfg === 'function') {   
        var c = siegeCityCfg(); m._dead = true; mapState.mobs[i] = null;
        if (m.n === c.tower && !sg.towerKilled) { sg.towerKilled = true; try { endSiege('win'); } catch (e) {} }
        else if (m.n === c.gate && !sg.gateKilled) { sg.gateKilled = true; sys('\ud83c\udff0 <span class="text-yellow-300 font-bold">' + c.gate + '\u5df2\u88ab\u653b\u7834\uff01</span>' + c.innerName + '\u5df2\u958b\u555f\u3002'); }
      }
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var t0 = S().ticks, r = oTick.apply(this, arguments); try { if (!S().ff && (S().ticks !== t0 || (P() && P().dead))) sweep(); } catch (e) {} return r; };
  }
  
  if (typeof W.saveSiegeBossHp === 'function') {
    var oSave = W.saveSiegeBossHp;
    W.saveSiegeBossHp = function () { try { sweep(); } catch (e) {} return oSave.apply(this, arguments); };
  }

  
  if (typeof W.enterRift === 'function') {
    var oRift = W.enterRift;
    W.enterRift = function () {
      if (S().riftRun) { sys('<span class="text-amber-300">\u4f60\u5df2\u7d93\u5728\u6642\u7a7a\u88c2\u75d5\u88e1\u4e86\u3002</span>'); closeNpc(); return; }
      var r = oRift.apply(this, arguments);
      if (S().riftRun) closeNpc();
      return r;
    };
    try { enterRift = W.enterRift; } catch (e) {}
  }
  if (typeof W.pickRiftMob === 'function') {
    var oPick = W.pickRiftMob;
    W.pickRiftMob = function () {
      for (var k = 0; k < 12; k++) { var id = oPick.apply(this, arguments), m = id && DB.mobs[id]; if (!m || !(m.trollPlayer || m.race === '\u73a9\u5bb6')) return id; }
      return null;
    };
    try { pickRiftMob = W.pickRiftMob; } catch (e) {}
  }

  
  var FB = W.__afkFinalBoss;
  if (typeof W.afkFinalEnter === 'function') {
    var oFE = W.afkFinalEnter;
    W.afkFinalEnter = function () {
      var oLog = W.logSys, r;
      if (typeof oLog === 'function') W.logSys = function (h) { if (String(h).indexOf('\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d') >= 0) return; return oLog.apply(this, arguments); };
      try { r = oFE.apply(this, arguments); } finally { if (typeof oLog === 'function') W.logSys = oLog; }
      if (S()._afkFinal) closeNpc();
      return r;
    };
  }
  if (typeof W.loadGame === 'function') {
    var oLoad = W.loadGame;
    W.loadGame = function () {
      var r = oLoad.apply(this, arguments);
      setTimeout(function () {
        try {
          var map = FB && FB.MAP;
          if (map && P() && typeof mapState !== 'undefined' && mapState.current === map && !S()._afkFinal) {
            var home = typeof getHomeTown === 'function' ? getHomeTown() : 'town_silver_knight';
            setMapSelectors(home); changeMap(true);
            sys('<span class="text-slate-300">\u6b7b\u4ea1\u4e4b\u6d77\u7684\u9580\u5df2\u7d93\u95dc\u4e0a\u4e86\uff0c\u4f60\u88ab\u9001\u56de\u4e86\u6751\u838a\u3002</span>');
          }
        } catch (e) {}
      }, 2500);
      return r;
    };
    try { loadGame = W.loadGame; } catch (e) {}
  }
  try {   
    if (FB && FB.TIER && typeof MOB_ANIM_ALIAS !== 'undefined') {
      var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
      var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
      var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
      var src = FB.BOSS_NAME;
      Object.keys(FB.TIER).forEach(function (k) {
        var nm = FB.TIER[k].n + ' ' + src;
        if (MOB_ANIM_ALIAS[src] && !MOB_ANIM_ALIAS[nm]) MOB_ANIM_ALIAS[nm] = MOB_ANIM_ALIAS[src];
        SETS.forEach(function (s) { if (s && s.has && s.has(src)) s.add(nm); });
        OBJS.forEach(function (o) { if (o && o[src] != null && o[nm] == null) o[nm] = o[src]; });
      });
    }
  } catch (e) {}

  
  var mobileHint = false;
  var hint = function () {
    try {
      if (mobileHint || !T || T.enabled('mobile') || W.innerWidth > 640) return;
      var gs = document.getElementById('game-screen'); if (!gs || gs.classList.contains('hidden')) return;
      mobileHint = true;
      var d = document.createElement('div'); d.id = 'afk-mobile-hint';
      d.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#1e293b;border:1px solid #38bdf8;border-radius:10px;padding:10px 12px;color:#e2e8f0;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.6)';
      d.innerHTML = '\u76ee\u524d\u7684\u756b\u9762\u5bec\u5ea6\u5efa\u8b70\u958b\u555f\u300c\u624b\u6a5f\u7248\u9762\u300d\uff0c\u5426\u5247\u6751\u838a\u7684\u65e5\u8a8c\u6703\u84cb\u4f4f\u5730\u5716\u8207 NPC\u3002<div style="margin-top:8px;display:flex;gap:8px;justify-content:flex-end"><button type="button" data-x="no" style="padding:6px 12px;border-radius:8px;background:#334155;color:#e2e8f0;border:0">\u5148\u4e0d\u8981</button><button type="button" data-x="yes" style="padding:6px 12px;border-radius:8px;background:#0ea5e9;color:#04263a;font-weight:700;border:0">\u958b\u555f\u4e26\u91cd\u65b0\u6574\u7406</button></div>';
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-x]'); if (!b) return; if (b.getAttribute('data-x') === 'yes') { try { T.set('mobile', true); if (typeof saveGame === 'function') saveGame(); } catch (er) {} location.reload(); } else d.remove(); });
      document.body.appendChild(d);
    } catch (e) {}
  };
  setInterval(hint, 3000);

  
  if (typeof W.openSiegeSelect === 'function') {
    var oOSS = W.openSiegeSelect;
    W.openSiegeSelect = function () {
      var r = oOSS.apply(this, arguments);
      try {
        var L = W.__afkSiegeLose; if (!L || !(L.left() > 0)) return r;
        setTimeout(function () {
          document.querySelectorAll('button[onclick*="startSiege"],button[onclick*="openPreparation"],button[onclick*="siegeV2"],[data-siege-city]').forEach(function (b) { b.disabled = true; b.style.opacity = '.5'; b.title = L.text(); });
          var host = document.getElementById('interaction-content') || document.body, n = document.getElementById('afk-siege-lock-note');
          if (!n && host) { n = document.createElement('div'); n.id = 'afk-siege-lock-note'; n.className = 'text-red-300 text-sm font-bold p-2'; n.textContent = '\u26d4 ' + L.text(); host.insertBefore(n, host.firstChild); }
        }, 0);
      } catch (e) {}
      return r;
    };
  }
  W.__afkFix1030 = { sweep: sweep };
})();

}catch(e){try{console.error("[pack] afk-fix1030.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'arrowsmith', name: '\u7bad\u77e2\u5de5\u5320 \u9580\u8607\uff08\u6b50\u745e\u6751\u838a\uff09', group: '\u904a\u6232\u5167\u5bb9',
    desc: '\u7528\u5c6c\u6027\u6de8\u5316\u77f3\u88fd\u4f5c\u5c6c\u6027\u7bad\u77e2\u8207\u4e00\u842c\u652f\u7684\u7bad\u77e2\u888b\uff1b\u7bad\u7528\u5b8c\u6642\u81ea\u52d5\u6253\u958b\u540c\u4e00\u7a2e\u7bad\u7684\u7bad\u77e2\u888b' });
  var on = function () { return !T || T.enabled('arrowsmith'); };
  if (!L || typeof DB === 'undefined' || !DB.items || !DB.towns) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = L.esc, sys = L.sys;

  var ELE = [['fire', '\u706b', 'ttmi_14526'], ['water', '\u6c34', 'ttmi_14527'], ['wind', '\u98a8', 'ttmi_14528'], ['earth', '\u5730', 'ttmi_14529']];
  var BM = { water: 'ttmi_14118', wind: 'ttmi_14119', earth: 'ttmi_14120', fire: 'ttmi_14121' };   
  var icon = function (id, fb) { var d = DB.items[id]; try { return d ? (d.img || getIconUrl(d)) : fb; } catch (e) { return fb; } };
  var TIERS = [
    { k: 'plain', label: '\u5c6c\u6027\u7bad', n: '\u9748\u7684\u7bad', dmgS: 8, dmgL: 7, mat: null, out: 1000, gold: 500000, stones: 50, bagMul: 7, img: 'assets/icons/weapons/\u9280\u7bad.png' },
    { k: 'gold', label: '\u5c6c\u6027\u9ec3\u91d1\u7bad', n: '\u9748\u7684\u9ec3\u91d1\u7bad', dmgS: 9, dmgL: 9, mat: 'ttmi_1041', out: 500, gold: 1000000, stones: 50, matCnt: 50, bagMul: 14, imgFrom: 'ttmi_1368' },
    { k: 'ori', label: '\u5c6c\u6027\u5967\u88e1\u54c8\u9b6f\u6839\u7bad', n: '\u9748\u7684\u5967\u88e1\u54c8\u9b6f\u6839\u7bad', dmgS: 12, dmgL: 12, unBonus: true, mat: 'new_item_173', out: 500, gold: 1000000, stones: 50, matCnt: 50, bagMul: 14, imgFrom: 'ttmi_1375' },
    { k: 'bm', label: '\u5c6c\u6027\u9ed1\u8272\u7c73\u7d22\u8389\u7bad', n: '\u9748\u7684\u9ed1\u8272\u7c73\u7d22\u8389\u7bad', mat: 'mat_black_mithril', out: 500, gold: 1000000, stones: 50, matCnt: 50, bagMul: 14, existing: true }
  ];
  var BAG_CNT = 10000, BAG_IMG = 'assets/icons/weapons/\u6539\u9020\u4fbf\u5229\u7bad\u7b52.png';
  var arrowId = function (t, ele) { return t.existing ? BM[ele] : 'afk_arw_' + (t.k === 'plain' ? '' : t.k + '_') + ele; };
  var bagId = function (t, ele) { return 'afk_arwbag_' + t.k + '_' + ele; };
  var BAG_OF = {}, ARROW_BAG = {};
  ELE.forEach(function (e) {
    TIERS.forEach(function (t) {
      var aid = arrowId(t, e[0]);
      if (!t.existing) {
        L.addItem(aid, { n: e[1] + t.n, type: 'wpn', isArrow: true, dmgS: t.dmgS, dmgL: t.dmgL, hit: 0, safe: 0, noEnhance: true, req: 'all', p: t.k === 'plain' ? 50 : 100,
          unBonus: !!t.unBonus || undefined, onHitEleDmg: { ele: e[0], dmg: 3, rate: 100 }, c: 'text-sky-200', img: t.img || icon(t.imgFrom, 'assets/icons/weapons/\u7bad.png'),
          d: '\u7bad\u77e2\u5de5\u5320\u9580\u8607\u7528' + DB.items[e[2]].n + '\u505a\u7684\u7bad\u3002\u547d\u4e2d\u6642\u8ffd\u52a0' + e[1] + '\u5c6c\u6027\u50b7\u5bb3 +3' + (t.unBonus ? '\uff0c\u5c0d\u4e0d\u6b7b\u7cfb\u8ffd\u52a0\u50b7\u5bb3' : '') + '\u3002' });
        try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[e[1] + t.n] == null) ITEM_WEIGHTS[e[1] + t.n] = 0.05; } catch (er) {}
      }
      var bid = bagId(t, e[0]), an = DB.items[aid] ? DB.items[aid].n : e[1] + t.n;
      L.addItem(bid, { n: an + '\u888b', type: 'misc', eff: 'afk_arrowbag', afkArrowBag: aid, p: 0, req: 'all', c: 'text-sky-300', img: BAG_IMG,
        d: '\u88dd\u8457 ' + BAG_CNT.toLocaleString() + ' \u652f\u300c' + an + '\u300d\u7684\u7bad\u77e2\u888b\u3002\u6253\u958b\uff08\u4f7f\u7528\uff09\u5c31\u6703\u62ff\u5230\u7bad\uff1b\u8eab\u4e0a\u7684' + an + '\u7528\u5b8c\u6642\u4e5f\u6703\u81ea\u52d5\u6253\u958b\u3002' });
      try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[an + '\u888b'] == null) ITEM_WEIGHTS[an + '\u888b'] = 20; } catch (er) {}
      BAG_OF[bid] = aid; ARROW_BAG[aid] = bid;
    });
  });

  
  var have = function (id) { var p = P(); if (!p) return 0; if (id === 'gold') return Number(p.gold) || 0; return (p.inv || []).reduce(function (s, it) { return s + (it && it.id === id && !it.lock ? (Number(it.cnt) || 1) : 0); }, 0); };
  var take = function (id, n) {
    var p = P(); if (id === 'gold') { p.gold -= n; return; }
    for (var i = p.inv.length - 1; i >= 0 && n > 0; i--) {
      var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue;
      var c = Number(it.cnt) || 1, use = Math.min(c, n); n -= use;
      if (c - use > 0) it.cnt = c - use; else p.inv.splice(i, 1);
    }
  };
  
  var needOf = function (t, ele, kind, times) {
    var mul = kind === 'bag' ? t.bagMul : 1, stone = ELE.filter(function (e) { return e[0] === ele; })[0][2], out = [];
    out.push([stone, t.stones * mul * times]);
    if (t.mat) out.push([t.mat, t.matCnt * mul * times]);
    out.push(['gold', t.gold * mul * times]);
    return out;
  };
  var canMake = function (t, ele, kind) { var n = Infinity; needOf(t, ele, kind, 1).forEach(function (q) { n = Math.min(n, Math.floor(have(q[0]) / q[1])); }); return Math.max(0, n === Infinity ? 0 : n); };
  var make = function (tk, ele, kind, times) {
    var p = P(); if (!p) return { ok: false, msg: '\u8acb\u5148\u9032\u5165\u904a\u6232' };
    if (!on()) return { ok: false, msg: '\u9580\u8607\u4eca\u5929\u4e0d\u958b\u5de5' };
    if (p.classicMode) return { ok: false, msg: '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e' };
    var t = TIERS.filter(function (x) { return x.k === tk; })[0]; if (!t || !ARROW_BAG[arrowId(t, ele)]) return { ok: false, msg: '\u6c92\u6709\u9019\u7a2e\u7bad' };
    times = Math.max(1, Math.floor(Number(times) || 1));
    var need = needOf(t, ele, kind, times), lack = need.filter(function (q) { return have(q[0]) < q[1]; })[0];
    if (lack) return { ok: false, msg: (lack[0] === 'gold' ? '\u91d1\u5e63' : (DB.items[lack[0]] || {}).n) + '\u4e0d\u8db3\uff08\u8981 ' + lack[1].toLocaleString() + '\uff0c\u8eab\u4e0a ' + have(lack[0]).toLocaleString() + '\uff09' };
    need.forEach(function (q) { take(q[0], q[1]); });
    var aid = arrowId(t, ele), got = kind === 'bag' ? bagId(t, ele) : aid, cnt = kind === 'bag' ? times : t.out * times;
    gainItem(got, cnt, true, true);
    sys('<span class="text-sky-300">\u9580\u8607\u66ff\u4f60\u505a\u597d\u4e86\u300c' + esc(DB.items[got].n) + '\u300d×' + cnt.toLocaleString() + '\u3002</span>');
    try { renderTabs(); updateUI(); saveGame(); } catch (e) {}
    return { ok: true, id: got, cnt: cnt };
  };

  
  var openBag = function (it, silent) {
    var p = P(), aid = it && BAG_OF[it.id]; if (!p || !aid) return false;
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    gainItem(aid, BAG_CNT, true, true);
    if (!silent) sys('<span class="text-sky-300">\u6253\u958b\u300c' + esc(DB.items[it.id] ? DB.items[it.id].n : '\u7bad\u77e2\u888b') + '\u300d\uff1a' + esc(DB.items[aid].n) + ' ×' + BAG_CNT.toLocaleString() + '\u3002</span>');
    return true;
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; });
      if (it && BAG_OF[it.id] && !it.lock) {
        openBag(it);
        try { renderTabs(); updateUI(); saveGame(); if (typeof closeModal === 'function') closeModal(); } catch (e) {}
        return;
      }
      return oUse.apply(this, arguments);
    };
  }
  var stats = { refillSame: 0, bagOpened: 0 };
  if (typeof W.consumeArrow === 'function') {
    var oArrow = W.consumeArrow;
    W.consumeArrow = function () {
      var p = P();
      try {
        if (p && p.eq) {
          var cur = p.eq.arrow;
          if (cur && cur.cnt > 0) p._afkLastArrow = cur.id;
          else if (p._afkLastArrow) {
            var last = p._afkLastArrow;
            var same = (p.inv || []).find(function (x) { return x && x.id === last && !x.lock; });   
            if (same) { equipItem(same); stats.refillSame++; }
            else if (on() && ARROW_BAG[last]) {                                                       
              var bag = (p.inv || []).find(function (x) { return x && x.id === ARROW_BAG[last] && !x.lock; });
              if (bag && openBag(bag, true)) {
                var fresh = p.inv.find(function (x) { return x && x.id === last; });
                if (fresh) { equipItem(fresh); stats.bagOpened++; if (typeof logSys === 'function') logSys('<span class="text-sky-300">\u7bad\u7528\u5b8c\u4e86\uff0c\u81ea\u52d5\u6253\u958b\u300c' + esc(DB.items[bag.id] ? DB.items[bag.id].n : '\u7bad\u77e2\u888b') + '\u300d\u88dc\u4e0a ' + BAG_CNT.toLocaleString() + ' \u652f\u3002</span>'); }
              }
            }
          }
        }
      } catch (e) {}
      return oArrow.apply(this, arguments);   
    };
  }

  
  
  
  
  var ORI_MAT = 'new_item_173';
  var ORI_ARROW = (function () {
    if (DB.items.ttmi_1375 && DB.items.ttmi_1375.isArrow) return 'ttmi_1375';
    var hit = Object.keys(DB.items).filter(function (id) { var d = DB.items[id]; return d && d.isArrow && d.n === '\u5967\u88e1\u54c8\u9b6f\u6839\u7bad'; })[0];
    return hit || null;
  })();
  var ORI_BAG = 'afk_arwbag_ori0', ORI = { out: 500, mat: 50, gold: 500000, bagMul: 14 };
  if (ORI_ARROW && DB.items[ORI_MAT]) {
    L.addItem(ORI_BAG, { n: DB.items[ORI_ARROW].n + '\u888b', type: 'misc', eff: 'afk_arrowbag', afkArrowBag: ORI_ARROW, p: 0, req: 'all', c: 'text-sky-300', img: BAG_IMG,
      d: '\u88dd\u8457 ' + BAG_CNT.toLocaleString() + ' \u652f\u300c' + DB.items[ORI_ARROW].n + '\u300d\u7684\u7bad\u77e2\u888b\u3002\u6253\u958b\uff08\u4f7f\u7528\uff09\u5c31\u6703\u62ff\u5230\u7bad\uff1b\u8eab\u4e0a\u7684' + DB.items[ORI_ARROW].n + '\u7528\u5b8c\u6642\u4e5f\u6703\u81ea\u52d5\u6253\u958b\u3002' });
    try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[DB.items[ORI_BAG].n] == null) ITEM_WEIGHTS[DB.items[ORI_BAG].n] = 20; } catch (er) {}
    BAG_OF[ORI_BAG] = ORI_ARROW; ARROW_BAG[ORI_ARROW] = ORI_BAG;
  }
  var NPC_ID = 'npc_afk_mensu', NPC_N = '\u9580\u8607';
  L.addNpc('town_oren', { id: NPC_ID, n: NPC_N, title: '\u7bad\u77e2\u5de5\u5320', type: 'craft', classicHide: true,
    d: '\u6b50\u745e\u6751\u838a\u7684\u7bad\u77e2\u5de5\u5320\uff0c\u80fd\u628a\u5c6c\u6027\u6de8\u5316\u77f3\u935b\u9032\u7bad\u982d\u88e1\uff0c\u4e5f\u66ff\u9060\u884c\u7684\u5f13\u624b\u628a\u7bad\u6574\u888b\u88dd\u597d\u3002' }, '1768', [16, 46]);
  var TABS = [['ori', '\u5967\u88e1\u54c8\u9b6f\u6839\u7bad']].concat(ELE.map(function (e) { return [e[0], e[1] + '\u5c6c\u6027\u7bad']; }));
  var ui = { tab: ORI_ARROW ? 'ori' : 'fire' };
  var recipesOf = function (tab) {
    var out = [];
    if (tab === 'ori') {
      if (!ORI_ARROW) return out;
      out.push({ result: ORI_ARROW, yield: ORI.out, req: [{ id: ORI_MAT, cnt: ORI.mat }, { id: 'gold', cnt: ORI.gold }] });
      out.push({ result: ORI_BAG, yield: 1, req: [{ id: ORI_MAT, cnt: ORI.mat * ORI.bagMul }, { id: 'gold', cnt: ORI.gold * ORI.bagMul }] });
      return out;
    }
    TIERS.forEach(function (t) {
      var aid = arrowId(t, tab); if (!DB.items[aid]) return;
      ['arrow', 'bag'].forEach(function (kind) {
        out.push({ result: kind === 'bag' ? bagId(t, tab) : aid, yield: kind === 'bag' ? 1 : t.out, req: needOf(t, tab, kind, 1).map(function (q) { return { id: q[0], cnt: q[1] }; }) });
      });
    });
    return out;
  };
  var RECIPES = [];
  var setTab = function (tab) { ui.tab = tab; RECIPES.length = 0; recipesOf(tab).forEach(function (r) { RECIPES.push(r); }); };
  try { if (typeof CRAFT_RECIPES !== 'undefined') { CRAFT_RECIPES[NPC_ID] = RECIPES; setTab(ui.tab); } } catch (e) {}
  var CSS_ID = 'afk-mensu-css';
  var css = function () {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement('style'); st.id = CSS_ID;
    st.textContent = '#afk-mensu-head{margin-bottom:10px}#afk-mensu-head .ms-say{color:#cbd5e1;font-size:14px;line-height:1.6;margin-bottom:8px}'
      + '#afk-mensu-head .ms-tabs{display:flex;flex-wrap:wrap;gap:6px}'
      + '#afk-mensu-head .ms-tab{padding:6px 12px;font-size:14px;font-weight:700;border-radius:6px;border:1px solid #475569;background:#1e293b;color:#cbd5e1}'
      + '#afk-mensu-head .ms-tab.on{background:linear-gradient(180deg,#0e7490,#0c4a6e) !important;border-color:#38bdf8 !important;color:#ecfeff !important;box-shadow:0 0 0 1px #38bdf8 inset,0 0 8px rgba(56,189,248,.45) !important}'
      + '#afk-mensu-foot{margin-top:6px;font-size:12px;color:#94a3b8;line-height:1.6}';
    document.head.appendChild(st);
  };
  var oUni = W.renderUniversalCraft;
  if (typeof oUni === 'function') {
    W.renderUniversalCraft = function (div, npcId) {
      if (npcId !== NPC_ID || !div) return oUni.apply(this, arguments);
      var p = P();
      if (!p || p.classicMode || !on()) { div.innerHTML = '<div class="text-sm text-slate-300">\u300c\u62b1\u6b49\uff0c\u6211\u7684\u5de5\u623f\u4eca\u5929\u4e0d\u958b\u3002\u300d</div>'; return; }
      css();
      if (!RECIPES.length) setTab(ui.tab);
      div.innerHTML = '<div id="afk-mensu"><div id="afk-mensu-head"><div class="ms-say">\u300c\u5967\u91cc\u54c8\u9b6f\u6839\u6253\u6210\u7684\u7bad\u982d\u5c0d\u4e0d\u6b7b\u7684\u6771\u897f\u7279\u5225\u6709\u6548\uff1b\u6de8\u5316\u77f3\u7684\u529b\u91cf\u935b\u9032\u7bad\u982d\uff0c\u5c04\u51fa\u53bb\u5c31\u5e36\u8457\u5143\u7d20\u3002\u8981\u6574\u888b\u7684\u8a71\uff0c\u4e00\u888b\u4e00\u842c\u652f\uff0c\u7b97\u4f60\u4e03\u6298\u3002\u5e78\u904b\u7684\u7bad\uff1f\u90a3\u500b\u6211\u505a\u4e0d\u51fa\u4f86\uff0c\u53ea\u80fd\u5f9e\u602a\u7269\u8eab\u4e0a\u627e\u3002\u300d</div>'
        + '<div class="ms-tabs">' + TABS.filter(function (t) { return t[0] !== 'ori' || ORI_ARROW; }).map(function (t) { return '<button type="button" class="btn ms-tab' + (t[0] === ui.tab ? ' on' : '') + '" data-ms="tab:' + t[0] + '">' + esc(t[1]) + '</button>'; }).join('') + '</div></div>'
        + '<div id="afk-mensu-list"></div>'
        + '<div id="afk-mensu-foot">\u7bad\u7528\u5b8c\u6642\u7684\u9806\u5e8f\uff1a\u88dd\u5099\u4e2d\u7684\u7bad \u2192 \u80cc\u5305\u88e1\u540c\u4e00\u7a2e\u7bad \u2192 \u81ea\u52d5\u6253\u958b\u540c\u4e00\u7a2e\u7bad\u7684\u7bad\u77e2\u888b \u2192 \u80cc\u5305\u88e1\u5176\u4ed6\u7684\u7bad \u2192 \u81ea\u52d5\u8cfc\u8cb7\u9280\u7bad\uff08\u6709\u52fe\u624d\u6703\uff09\u3002</div></div>';
      oUni.call(this, div.querySelector('#afk-mensu-list'), NPC_ID);
      var head = div.querySelector('#afk-mensu-head');
      head.onclick = function (ev) {
        var b = ev.target.closest('[data-ms]'); if (!b) return;
        var v = b.getAttribute('data-ms').split(':');
        if (v[0] === 'tab') { setTab(v[1]); W.renderUniversalCraft(div, NPC_ID); }
      };
    };
    try { (0, eval)('renderUniversalCraft = window.renderUniversalCraft'); } catch (e) {}
  }
  var render = function (div) { if (div) W.renderUniversalCraft(div, NPC_ID); };
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) {
      var r = oNpc.apply(this, arguments);
      try { if (npcId === NPC_ID) { var div = document.getElementById('interaction-content'); if (div && !div.querySelector('#afk-mensu')) { div.onclick = null; render(div); } } } catch (e) { console.warn('[AFK-arrowsmith] ui', e); }
      return r;
    };
  }
  W.__afkArrowSmith = { ORI_ARROW: ORI_ARROW, ORI_BAG: ORI_BAG, setTab: setTab, recipes: function () { return RECIPES.slice(); }, ELE: ELE, TIERS: TIERS, BAG_CNT: BAG_CNT, NPC_ID: NPC_ID, arrowId: arrowId, bagId: bagId, needOf: needOf, make: make, have: have, openBag: openBag, render: render, stats: function () { return Object.assign({}, stats); } };
})();

}catch(e){try{console.error("[pack] afk-arrowsmith.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'radio', name: '\u96fb\u53f0\uff08\u767b\u5165\u756b\u9762\u97f3\u6a02\u81ea\u9078\uff09', group: '\u904a\u6232\u4ecb\u9762',
    desc: '\u9996\u9801\u300c\u5916\u639b\u300d\u6309\u9215\u65c1\u7684\u96fb\u53f0\uff1a\u767b\u5165\u756b\u9762\u8981\u807d\u539f\u672c\u7684\u97f3\u6a02\uff0c\u9084\u662f\u96fb\u53f0\u6b4c\u66f2' });
  var on = function () { return !T || T.enabled('radio'); };
  var SCENE = 'afk_radio', FILE = 'radio_title', KEY = 'afk_radio_choice';
  var CH = [{ id: 'orig', n: '\u539f\u672c\u7684\u767b\u5165\u97f3\u6a02', ic: '\ud83c\udfb5' }, { id: 'song', n: '\u96fb\u53f0\u6b4c\u66f2', ic: '\ud83d\udcfb' }];
  var choice = function () { try { var v = localStorage.getItem(KEY); return (v === 'song' || v === 'yt') ? 'song' : 'orig'; } catch (e) { return 'orig'; } };   
  var setChoice = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
  var cfgOn = function () { try { return !(typeof _bgmCfg !== 'undefined' && _bgmCfg && _bgmCfg.on === false); } catch (e) { return true; } };
  var inGame = function () { var gs = document.getElementById('game-screen'); return !!(gs && !gs.classList.contains('hidden')); };
  var standalone = function () { try { return !!new URLSearchParams(location.search).get('view'); } catch (e) { return false; } };

  
  try {
    if (typeof BGM_TRACKS !== 'undefined' && BGM_TRACKS) BGM_TRACKS[SCENE] = FILE;   
    if (typeof _bgmInited !== 'undefined' && _bgmInited && typeof _bgmResolve === 'function') _bgmResolve(SCENE, FILE);
  } catch (e) {}
  var oDetect = W._bgmDetectScene;
  if (typeof oDetect === 'function') {
    W._bgmDetectScene = function () {
      var s = oDetect.apply(this, arguments);
      return (s === 'title' && on() && choice() === 'song') ? SCENE : s;
    };
  }
  var refresh = function () { try { if (typeof _bgmUrl !== 'undefined' && !_bgmUrl[SCENE] && typeof _bgmResolve === 'function') _bgmResolve(SCENE, FILE); _bgmScene = null; if (typeof _bgmTick === 'function') _bgmTick(); } catch (e) {} };

  
  var css = function () {
    if (document.getElementById('afk-radio-css')) return;
    var st = document.createElement('style'); st.id = 'afk-radio-css';
    st.textContent = '#afk-radio-btn{position:fixed;z-index:100001;background:rgba(15,23,42,.92);border:1px solid #64748b;color:#e2e8f0;border-radius:8px;padding:4px 9px;font-size:14px;font-weight:700;line-height:1.35;cursor:pointer}'
      + '#afk-radio-menu{position:fixed;z-index:100002;background:#0f172a;border:1px solid #475569;border-radius:8px;padding:6px;min-width:220px;box-shadow:0 8px 24px rgba(0,0,0,.5)}'
      + '#afk-radio-menu button{display:block;width:100%;text-align:left;padding:6px 8px;border-radius:6px;color:#e2e8f0;font-size:14px;background:transparent;border:0;cursor:pointer}'
      + '#afk-radio-menu button:hover{background:#1e293b}#afk-radio-menu button.on{background:#1d4ed8}'
      + '#afk-radio-menu small{display:block;color:#94a3b8;font-size:11px;padding:4px 8px 0}';
    document.head.appendChild(st);
  };
  var menuLayer = null, outsideListener = null;
  var dismissMenu = function () { menuLayer = null; var m = document.getElementById('afk-radio-menu'); if (m && m.parentNode) m.parentNode.removeChild(m); if (outsideListener) { document.removeEventListener('click', outsideListener, true); outsideListener = null; } };
  var closeMenu = function () { if (menuLayer && W.AFK_UI) W.AFK_UI.closeLayer(menuLayer); else dismissMenu(); };
  var pick = function (v) { setChoice(v === 'song' ? 'song' : 'orig'); closeMenu(); refresh(); };
  var openMenu = function (btn) {
    css(); if (document.getElementById('afk-radio-menu')) { closeMenu(); return; }
    var m = document.createElement('div'); m.id = 'afk-radio-menu';
    var cur = choice(), r = btn.getBoundingClientRect();
    m.style.left = r.left + 'px'; m.style.top = (r.bottom + 4) + 'px';
    m.innerHTML = CH.map(function (c) { return '<button type="button" data-v="' + c.id + '" class="' + (c.id === cur ? 'on' : '') + '">' + c.ic + ' ' + c.n + (c.id === cur ? '\u3000\u2713' : '') + '</button>'; }).join('')
      + '<small>\u53ea\u5728\u767b\u5165\u756b\u9762\u64ad\u653e\uff1b\u97f3\u91cf\u8ddf\u300c\u80cc\u666f\u97f3\u6a02\u300d\u8a2d\u5b9a\u4e00\u6a23\u3002' + (cfgOn() ? '' : '<br>\uff08\u80cc\u666f\u97f3\u6a02\u76ee\u524d\u95dc\u8457\uff0c\u5169\u7a2e\u90fd\u4e0d\u6703\u64ad\uff09') + '</small><button type="button" data-radio-close>\u95dc\u9589</button>';
    m.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) pick(b.getAttribute('data-v')); });
    document.body.appendChild(m);
    m.querySelector('[data-radio-close]').addEventListener('click', closeMenu);
    if (W.AFK_UI && W.AFK_UI.openLayer) menuLayer = W.AFK_UI.openLayer(dismissMenu);
    setTimeout(function () { if (!m.isConnected) return; outsideListener = function (e) { if (!e.target.closest('#afk-radio-menu,#afk-radio-btn')) closeMenu(); }; document.addEventListener('click', outsideListener, true); }, 0);
  };
  var placeBtn = function () {
    var b = document.getElementById('afk-radio-btn');
    if (!on()) { if (b && b.parentNode) b.parentNode.removeChild(b); return; }
    if (!document.body) return;
    if (!b) { css(); b = document.createElement('button'); b.id = 'afk-radio-btn'; b.type = 'button'; b.textContent = '\ud83d\udcfb \u96fb\u53f0'; b.title = '\u767b\u5165\u756b\u9762\u7684\u97f3\u6a02'; b.addEventListener('click', function () { openMenu(b); }); document.body.appendChild(b); }
    var e = document.getElementById('afk-toggles-entry');
    var hide = inGame() || standalone() || (e && e.style.display === 'none');
    b.style.display = hide ? 'none' : '';
    if (hide) { if (!document.getElementById('afk-radio-menu')?.classList.contains('lm-surface')) closeMenu(); return; }
    if (e) { var r = e.getBoundingClientRect(); b.style.left = (r.right + 6) + 'px'; b.style.top = r.top + 'px'; }
    else { b.style.left = '90px'; b.style.top = '6px'; }
  };
  var boot = function () { placeBtn(); setInterval(function () { if (!document.hidden) placeBtn(); }, 1000); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  W.__afkRadio = { SCENE: SCENE, FILE: FILE, choice: choice, pick: pick, close: closeMenu, sync: placeBtn };
})();

}catch(e){try{console.error("[pack] afk-radio.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var stOf = function (p, key) { try { return typeof trialQStateFor === 'function' ? trialQStateFor(p, key) : ((p.trialQ || {})[key] || 0); } catch (e) { return 0; } };
  var CLS_N = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', mage: '\u6cd5\u5e2b', elf: '\u5996\u7cbe', dark: '\u9ed1\u6697\u5996\u7cbe', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb' };

  
  var worldRows = function (p) {
    var rows = [];
    var K = W.__afkKurtHunt;
    if (K) { var ks = p.afkKurtStats || {}; rows.push({ icon: '\u2694', n: '\u514b\u7279\u7684\u8ffd\u6bba\u4ee4', met: ks.met || 0, kills: ks.kills || 0 }); }
    var E = W.__afkWorldEvents;
    if (E) { var es = (p.afkWe && p.afkWe.stats) || {}; E.IDS.forEach(function (id) { var e = E.EV[id], s = es[id] || {}; rows.push({ icon: e.badge.split(' ')[0], n: e.n, met: s.met || 0, kills: s.kills || 0 }); }); }
    var G = W.__afkGhostShip;
    if (G) { var gs = p.afkGs || {}; rows.push({ icon: '\u26f5', n: '\u5e7d\u9748\u8239\u51fa\u822a', met: gs.rides || 0, kills: gs.captains || 0, killN: '\u5e7d\u9748\u8239\u9577' }); }
    return rows;
  };
  var bossRows = function (p) {
    var B = W.__afkRegionBoss; if (!B) return [];
    var st = (p.afkRb && p.afkRb.stats) || {};
    return B.LIST.map(function (b) { var s = st[b.r] || {}; return { b: b, met: s.met || 0, kills: s.kills || 0, first: s.first || 0 }; });
  };
  var POST_T3 = { riftq: 1, evaq: 1 };   
  var storyGroups = function (p, forGate) {
    var out = [], L = W.__afkLore;
    if (L && L.lines) Object.keys(L.lines).forEach(function (id) {
      var line = L.lines[id];
      if (forGate && (POST_T3[id] || POST_T3[line.id])) return;
      out.push({ n: '\u5287\u60c5\u300c' + line.name + '\u300d', host: line.hostN, ch: line.chapters.map(function (c, i) { return { lv: c.lv, t: c.title, done: stOf(p, L.keyOf(line, i, QC(p))) === 2 }; }) });
    });
    var S = W.AFK_CLASS_SAGA;
    if (S && S.saga && S.saga[QC(p)]) out.push({ n: CLS_N[QC(p)] + '\u5c08\u5c6c\u5287\u60c5\u300c' + S.saga[QC(p)].arc + '\u300d', host: S.saga[QC(p)].hostN,
      ch: S.chapters.filter(function (q) { return q.cls === QC(p); }).map(function (q) { return { lv: q.lv, t: q.title, done: stOf(p, q.key) === 2 }; }) });
    var A = W.AFK_ADEN_QUESTS;
    if (A && A.quests) out.push({ n: '\u4e9e\u4e01\u7684\u9670\u5f71', host: '\u8fd1\u885b\u968a\u9577 \u96f7\u6b50', ch: A.quests.map(function (q) { return { lv: q.lv, t: q.title, done: stOf(p, A.keyOf(q, p)) === 2 }; }) });
    return out;
  };
  var questRows = function (p) {
    if (typeof TRIAL_Q === 'undefined') return [];
    return Object.keys(TRIAL_Q).filter(function (k) { var q = TRIAL_Q[k]; return q && q.cls === QC(p) && !q.afkLore && !q.afkSaga && !q.afkAden; })
      .map(function (k) { var q = TRIAL_Q[k]; return { lv: q.lv, npc: q.npc, rw: (q.rewards || []).map(function (id) { return DB.items[id] ? DB.items[id].n : id; }).join('\u3001'), done: stOf(p, k) === 2, on: stOf(p, k) === 1 }; })
      .sort(function (a, b) { return a.lv - b.lv; });
  };

  
  var bar = function (a, b) { var pc = b ? Math.round(a / b * 100) : 0; return '<span class="afk-sc-cnt">' + a + '\uff0f' + b + '</span><span class="afk-sc-bar"><i style="width:' + pc + '%"></i></span>'; };
  var sec = function (icon, title, a, b, body, open) { return '<details class="afk-sc-sec"' + (open ? ' open' : '') + '><summary><b>' + icon + ' ' + title + '</b>' + bar(a, b) + '</summary><div class="afk-sc-body">' + body + '</div></details>'; };
  var render = function (body) {
    var p = P(); if (!p) { body.innerHTML = '<p class="text-slate-300">\u8acb\u5148\u9032\u5165\u904a\u6232\u3002</p>'; return; }
    var h = '<p class="afk-sc-note">\u5404\u7a2e\u6311\u6230\u3001\u5287\u60c5\u8207\u4efb\u52d9\u7684\u7d00\u9304\u3002\u5287\u60c5\u8207\u4efb\u52d9\u986f\u793a\u76ee\u524d\u89d2\u8272\uff08' + esc(CLS_N[p.cls] || p.cls) + '\uff09\u7684\u9032\u5ea6\u3002</p>';
    
    var wr = worldRows(p);
    h += sec('\ud83c\udf0d', '\u4e16\u754c\u4e8b\u4ef6', wr.filter(function (r) { return r.kills > 0; }).length, wr.length,
      wr.length ? '<div class="afk-sc-grid">' + wr.map(function (r) { return '<div class="afk-sc-tile' + (r.kills ? ' got' : r.met ? ' met' : '') + '"><div class="afk-sc-ic">' + esc(r.icon) + '</div><b>' + esc(r.n) + '</b><small>\u9047\u5230 ' + r.met + ' \u6b21\u30fb' + (r.killN ? '\u6253\u5012' + esc(r.killN) + ' ' : '\u6253\u5012 ') + r.kills + ' \u6b21</small></div>'; }).join('') + '</div>' : '<p class="afk-sc-note">\u4e16\u754c\u4e8b\u4ef6\u76ee\u524d\u90fd\u95dc\u9589\u4e2d\u3002</p>', true);
    
    var br = bossRows(p);
    h += sec('\ud83d\udc51', '\u5730\u5340\u9738\u4e3b', br.filter(function (r) { return r.kills > 0; }).length, br.length,
      br.length ? '<div class="afk-sc-grid">' + br.map(function (r) {
        var tr = DB.items[r.b.trophyId];
        return '<div class="afk-sc-tile' + (r.kills ? ' got' : r.met ? ' met' : '') + '" title="' + esc(r.b.lore) + '"><img alt="" loading="lazy" src="' + esc(tr ? tr.img : '') + '"><b>' + esc(r.b.label) + '</b><small>' + esc(r.kills || r.met ? r.b.n : '\uff1f\uff1f\uff1f') + '</small><small>' + (r.kills ? '\u6253\u5012 ' + r.kills + ' \u6b21\u30fb' + esc(r.b.trophy) : r.met ? '\u9047\u5230 ' + r.met + ' \u6b21\u30fb\u5c1a\u672a\u6253\u5012' : '\u5c1a\u672a\u9047\u5230') + '</small></div>';
      }).join('') + '</div><p class="afk-sc-note">\u5730\u5340\u9738\u4e3b\u5728\u5404\u5730\u5340\u7684\u91ce\u5916\u8207\u5730\u76e3\u96a8\u6a5f\u73fe\u8eab\uff08Lv' + W.__afkRegionBoss.LV_MIN + ' \u4ee5\u4e0a\uff09\u3002</p>' : '<p class="afk-sc-note">\u300c\u5730\u5340\u9738\u4e3b\u300d\u76ee\u524d\u95dc\u9589\u4e2d\u3002</p>');
    
    var sg = storyGroups(p, !(p.afkFinalTier && p.afkFinalTier.t3 === 'win')), sd = 0, sn = 0;   
    sg.forEach(function (g) { g.ch.forEach(function (c) { sn++; if (c.done) sd++; }); });
    h += sec('\ud83d\udcdc', '\u5287\u60c5', sd, sn, sg.map(function (g) {
      var d = g.ch.filter(function (c) { return c.done; }).length;
      return '<div class="afk-sc-line"><div class="afk-sc-lh"><b>' + esc(g.n) + '</b><span>' + esc(g.host || '') + '\u30fb' + d + '\uff0f' + g.ch.length + ' \u7ae0</span></div><ol>'
        + g.ch.map(function (c) { return '<li class="' + (c.done ? 'done' : '') + '">' + (c.done ? '\u2714 ' : '\u30fb') + 'Lv' + c.lv + ' ' + esc(c.done ? c.t : c.t) + '</li>'; }).join('') + '</ol></div>';
    }).join(''));
    
    var qr = questRows(p);
    h += sec('\ud83d\udccb', '\u4efb\u52d9\uff08\u8077\u696d\u8a66\u7149\uff09', qr.filter(function (q) { return q.done; }).length, qr.length,
      '<ol class="afk-sc-q">' + qr.map(function (q) { return '<li class="' + (q.done ? 'done' : '') + '">' + (q.done ? '\u2714' : q.on ? '\u2026' : '\u30fb') + ' Lv' + q.lv + ' \u8a66\u7149\uff08' + esc(q.npc) + '\uff09<small>' + esc(q.rw) + '</small></li>'; }).join('') + '</ol>');
    
    var HU = W.__afkHunter;
    if (!HU) h += sec('\ud83c\udff9', '\u5192\u96aa\u8005\u7b49\u7d1a', 0, 0, '<p class="afk-sc-note">\u300c\u9b54\u7269\u7375\u4eba\u6a21\u5f0f\u300d\u76ee\u524d\u95dc\u9589\u4e2d\u3002</p>');
    else if (p.classicMode) h += sec('\ud83c\udff9', '\u5192\u96aa\u8005\u7b49\u7d1a', 0, 0, '<p class="afk-sc-note">\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\u5192\u96aa\u8005\u516c\u6703\u3002</p>');
    else {
      var hs = HU.store(p), ri = HU.rankIdx(p), R = HU.RANKS, own = function (id) { return (p.inv || []).some(function (x) { return x && x.id === id; }) || Object.keys(p.eq || {}).some(function (k) { return p.eq[k] && p.eq[k].id === id; }); };
      var setGot = HU.SET.filter(function (x) { return own(x.id); }).length;
      h += sec('\ud83c\udff9', '\u5192\u96aa\u8005\u7b49\u7d1a', ri, R.length - 1,
        '<div class="afk-sc-grid">' + R.map(function (r, i) { return '<div class="afk-sc-tile' + (i <= ri ? ' got' : '') + '"><div class="afk-sc-ic" style="color:' + r[2] + ';font-weight:900">' + r[0] + '</div><b>' + r[0] + ' \u7d1a</b><small>' + r[1].toLocaleString() + ' \u9ede</small></div>'; }).join('') + '</div>'
        + '<p class="afk-sc-note">\u76ee\u524d ' + R[ri][0] + ' \u7d1a\u30fb\u5192\u96aa\u9ede\u6578 ' + (hs.pts || 0).toLocaleString() + '\u30fb\u5b8c\u6210\u59d4\u8a17 ' + (hs.done || 0) + ' \u500b\uff08\u8a0e\u4f10 ' + ((hs.kinds || {}).kill || 0) + '\u3001\u9738\u4e3b ' + ((hs.kinds || {}).rb || 0) + '\u3001\u4e16\u754c\u4e8b\u4ef6 ' + ((hs.kinds || {}).we || 0) + '\uff09\u30fb\u5192\u96aa\u8005\u5957\u88dd ' + setGot + '\uff0f' + HU.SET.length + ' \u4ef6</p>'
        + '<p class="afk-sc-note">\u5192\u96aa\u8005\u516c\u6703\u7684\u63a5\u5f85\u54e1\u5728\u53e4\u9b6f\u4e01\u6751\u838a\u3001\u6b50\u745e\u6751\u838a\u3001\u6d77\u8cca\u5cf6\u6751\u838a\u3002</p>');
    }
    body.innerHTML = h;
  };

  
  
  var progress = function (p) {
    var out = [];
    if (!p || !p.cls) return out;
    var wr = worldRows(p); out.push({ k: 'world', n: '\u4e16\u754c\u4e8b\u4ef6', a: wr.filter(function (r) { return r.kills > 0; }).length, b: wr.length });
    var br = bossRows(p); out.push({ k: 'boss', n: '\u5730\u5340\u9738\u4e3b', a: br.filter(function (r) { return r.kills > 0; }).length, b: br.length });
    var sd = 0, sn = 0; storyGroups(p, true).forEach(function (g) { g.ch.forEach(function (c) { sn++; if (c.done) sd++; }); }); out.push({ k: 'story', n: '\u5287\u60c5', a: sd, b: sn });   
    var qr = questRows(p); out.push({ k: 'quest', n: '\u4efb\u52d9', a: qr.filter(function (q) { return q.done; }).length, b: qr.length });
    var HU = W.__afkHunter;
    if (HU && !p.classicMode) { try { out.push({ k: 'hunter', n: '\u5192\u96aa\u8005\u7b49\u7d1a', a: HU.rankIdx(p), b: HU.RANKS.length - 1 }); } catch (e) {} }
    return out;
  };
  var full = function (p) { var pr = progress(p); return pr.length > 0 && pr.every(function (x) { return !x.b || x.a >= x.b; }); };
  W.__afkSpecialCollection = { progress: progress, full: full, POST_T3: POST_T3 };

  var css = document.createElement('style');
  css.textContent = '.afk-sc-sec{border:1px solid #4e3526;border-radius:.4rem;background:#1b1a20;margin-bottom:10px}'
    + '.afk-sc-sec>summary{cursor:pointer;display:flex;align-items:center;gap:10px;padding:10px 12px;color:#fde68a;font-size:16px;list-style:none}'
    + '.afk-sc-sec>summary::-webkit-details-marker{display:none}.afk-sc-sec>summary b{flex:1}'
    + '.afk-sc-cnt{font-size:13px;color:#cbd5e1;font-variant-numeric:tabular-nums}.afk-sc-bar{width:80px;height:6px;border-radius:3px;background:#334155;overflow:hidden}.afk-sc-bar i{display:block;height:100%;background:#f59e0b}'
    + '.afk-sc-body{padding:4px 12px 12px}.afk-sc-note{font-size:13px;color:#a39a8e;margin:4px 0 10px}'
    + '.afk-sc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px}'
    + '.afk-sc-tile{border:1px solid #3f3a36;border-radius:.3rem;padding:8px;background:#211f26;opacity:.55;text-align:center}.afk-sc-tile.met{opacity:.8}.afk-sc-tile.got{opacity:1;border-color:#c9a03a;box-shadow:inset 0 0 8px rgba(234,179,8,.18)}'
    + '.afk-sc-tile img{width:36px;height:36px;margin:0 auto 4px;image-rendering:pixelated}.afk-sc-tile:not(.got) img{filter:grayscale(1)}.afk-sc-ic{font-size:22px;line-height:1.2}'
    + '.afk-sc-tile b{display:block;font-size:13px;color:#ece6dc}.afk-sc-tile small{display:block;font-size:11.5px;color:#a39a8e;line-height:1.35}.afk-sc-tile.got small{color:#fde68a}'
    + '.afk-sc-line{margin-bottom:10px}.afk-sc-lh{display:flex;justify-content:space-between;gap:8px;color:#ece6dc;font-size:14px}.afk-sc-lh span{color:#a39a8e;font-size:12.5px}'
    + '.afk-sc-line ol,.afk-sc-q{margin:4px 0 0;padding:0;list-style:none;font-size:13px;color:#8a8278}.afk-sc-line li.done,.afk-sc-q li.done{color:#86efac}'
    + '.afk-sc-q li{padding:3px 0;border-bottom:1px solid #2a2730}.afk-sc-q small{display:block;color:#a39a8e;font-size:11.5px;margin-left:1.2em}';
  document.head.appendChild(css);

  W.collectionOpenSpecial = function () {
    try { if (typeof leaveCollectionPanelForBook === 'function') leaveCollectionPanelForBook(); else if (typeof closeCollectionPanel === 'function') closeCollectionPanel(); } catch (e) {}
    var ov = document.getElementById('afk-special-book');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'afk-special-book';
      ov.className = 'fixed inset-0 bg-black/70 flex items-center justify-center p-4'; ov.style.zIndex = '9600';
      ov.innerHTML = '<div class="w-full max-w-4xl flex flex-col bg-slate-900/95 rounded-2xl border-2 border-amber-700/60 overflow-hidden" style="max-height:calc(100dvh - 32px)">'
        + '<div class="flex items-center justify-between px-5 py-3 border-b border-slate-700 bg-gradient-to-b from-[#3a2a12] to-[#1e160b]"><h2 class="text-2xl font-bold text-amber-200">\ud83c\udfc6 \u7279\u6b8a\u6536\u85cf</h2>'
        + '<button type="button" class="btn px-3 py-1.5 bg-slate-700 hover:bg-slate-600 border-slate-500 text-slate-200 font-bold" data-close>\u2715</button></div>'
        + '<div data-body class="p-4 overflow-y-auto" style="overscroll-behavior:contain"></div></div>';
      var close = function () { ov.remove(); if (_h && W.AFK_NAV) { try { AFK_NAV.pop(_h); } catch (e) {} } _h = null; };
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.hasAttribute('data-close')) close(); });
      document.body.appendChild(ov);
      var _h = null;
      try { if (W.AFK_NAV && AFK_NAV.push) _h = AFK_NAV.push(function () { _h = null; ov.remove(); }); } catch (e) {}
    }
    var body = ov.querySelector('[data-body]');
    try { render(body); } catch (e) { body.innerHTML = '<p>\u7279\u6b8a\u6536\u85cf\u8f09\u5165\u5931\u6557\u3002</p>'; console.warn('[AFK-special-collection]', e); }
  };
  var addBtn = function () {
    try {
      var cp = document.querySelector('#collection-panel .flex.flex-col.gap-3');
      if (cp && !document.getElementById('afk-coll-special')) {
        var bt = document.createElement('button'); bt.id = 'afk-coll-special'; bt.type = 'button'; bt.className = 'btn py-5 text-xl font-bold';
        bt.style.cssText = 'background: linear-gradient(135deg, #451a03, #b45309); color: #fef3c7; border-color: #f59e0b;';
        bt.textContent = '\ud83c\udfc6 \u7279\u6b8a\u6536\u85cf'; bt.onclick = function () { W.collectionOpenSpecial(); };
        cp.appendChild(bt);
      }
    } catch (e) {}
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBtn); else addBtn();
  W.AFK_SPECIAL_COLLECTION = { render: render, worldRows: worldRows, bossRows: bossRows, storyGroups: storyGroups, questRows: questRows };
})();

}catch(e){try{console.error("[pack] afk-special-collection.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicreroll', name: '\u827e\u5f7c\u8fea\u723e\uff1a\u907a\u7269\u7b2c\u4e8c\u8a5e\u7db4\u91cd\u6d17', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u9280\u9a0e\u58eb\u6751\u7684\u827e\u5f7c\u8fea\u723e\u7528\u4e00\u4ef6 +10 \u907a\u7269\uff0b\u56de\u5922\u6c34\u6676\u91cd\u6d17\u907a\u7269\u7684\u7b2c\u4e8c\u8a5e\u7db4\uff0c\u6d17\u5b8c\u53ef\u9078\u4fdd\u7559\u6216\u66ff\u63db\uff1b\u56de\u5922\u9999\u5875\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u5de2\u7a74\u6389\u843d\uff0c20 \u500b\u63db 1 \u500b\u56de\u5922\u6c34\u6676' });
  if (T && !T.enabled('relicreroll')) return;
  var K = W.__afkNpcKit;
  if (!K || !DB || !DB.items) { console.warn('[AFK-relicreroll] \u9700\u8981 afk-npc-kit\uff0c\u7565\u904e'); return; }

  var NPC_ID = 'npc_epidir', NPC_N = '\u827e\u5f7c\u8fea\u723e';
  var DUST = 'afk_reverie_incense', CRY = 'afk_reverie_crystal', COST = { dust: 20, crystal: 1, plus: 10 };
  var DROP = { boss: 2, final: 5, mob: 0.01 };
  var ITEMS = {};
  ITEMS[DUST] = { n: '\u56de\u5922\u9999\u5875', c: 'text-amber-200', img: 'assets/icons/items/\u56de\u5922\u9999\u5875.png',
    d: '\u56db\u689d\u9f8d\u5728\u5922\u88e1\u71c3\u76e1\u6642\u843d\u4e0b\u7684\u9999\u7070\uff0c\u805e\u8d77\u4f86\u50cf\u5f88\u4e45\u4ee5\u524d\u7684\u67d0\u500b\u65e9\u6668\u3002\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u5de2\u7a74\u6389\u843d\uff08\u5404\u5340\u982d\u76ee ' + DROP.boss + ' \u500b\u3001\u6700\u7d42\u9f8d ' + DROP.final + ' \u500b\u3001\u4e00\u822c\u602a 1%\uff09\u3002' + COST.dust + ' \u500b\u53ef\u4ee5\u5728\u9280\u9a0e\u58eb\u6751\u7684\u827e\u5f7c\u8fea\u723e\u90a3\u88e1\u63db 1 \u500b\u56de\u5922\u6c34\u6676\u3002' };
  ITEMS[CRY] = { n: '\u56de\u5922\u6c34\u6676', c: 'text-rose-300', img: 'assets/icons/items/\u5b8c\u6574\u53ec\u559a\u7403.png',
    d: '\u827e\u5f7c\u8fea\u723e\u628a ' + COST.dust + ' \u500b\u56de\u5922\u9999\u5875\u51dd\u6210\u7684\u6c34\u6676\uff0c\u88e1\u9762\u6620\u8457\u907a\u7269\u9084\u6c92\u9192\u4f86\u6642\u505a\u7684\u5922\u3002\u4ea4\u7d66\u9280\u9a0e\u58eb\u6751\u7684\u827e\u5f7c\u8fea\u723e\uff0c\u52a0\u4e0a\u4e00\u4ef6 +10 \u907a\u7269\uff0c\u5c31\u80fd\u91cd\u6d17\u53e6\u4e00\u4ef6\u907a\u7269\u7684\u7b2c\u4e8c\u8a5e\u7db4\u3002' };
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', p: 0, c: x.c, img: x.img, noUse: true, gachaWeight: 0, d: x.d };
    try { if (typeof miscCatKey === 'function' && typeof MISC_CAT_ITEMS !== 'undefined') { var k = miscCatKey(id, DB.items[id]); if (k && MISC_CAT_ITEMS[k] && !MISC_ITEM_CAT[id]) { MISC_CAT_ITEMS[k].push(id); MISC_ITEM_CAT[id] = k; if (typeof OBTAINABLE_MISC !== 'undefined') OBTAINABLE_MISC[id] = true; } } } catch (e) {}
  });

  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var R = function () { return W.__afkRelicPlus || null; };
  var esc = K.esc;
  var uid = function () { return 'RR' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e9).toString(36); };
  var nm = function (id) { return (DB.items[id] || {}).n || id; };
  var parse = function (it) { var r = R(); return r && it && it.id ? r.parseId(it.id) : null; };

  
  var NEST = /^(?:antharas|cr_[a-z]+)_(?:nest_[123]|lair)$/;
  var dreamOn = function () { var p = P(); return !!(p && p.sherineDream && p.sherineMad && !p.classicMode); };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, map = (typeof mapState !== 'undefined') ? mapState.current : '';
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !m._afkRrPaid && P() && dreamOn() && NEST.test(String(map || ''))) {
          m._afkRrPaid = true;
          var k = m.boss ? (/_lair$/.test(map) ? DROP.final : DROP.boss) : (Math.random() < DROP.mob ? 1 : 0);
          if (k) { gainItem(DUST, k, true); if (m.boss) { try { logSys('<span class="text-amber-200">' + esc(m.n) + ' \u71c3\u76e1\u7684\u5730\u65b9\u843d\u4e0b ' + k + ' \u500b\u56de\u5922\u9999\u5875\u3002</span>'); } catch (e) {} } }
        }
      } catch (e) { console.warn('[AFK-relicreroll] drop', e); }
      return r;
    };
  }

  
  var KIND = { all: '\u5168\u90e8', wpn: '\u6b66\u5668', arm: '\u9632\u5177', acc: '\u98fe\u54c1' };
  var ui = { filter: 'all', sel: '', q: '', more: 0, sac: '', err: '', msg: '' }, PAGE = 60;
  
  var targets = function () {
    var p = P(), out = []; if (!p || !R()) return out;
    Object.keys(p.eq || {}).forEach(function (k) { var it = p.eq[k], q = parse(it); if (q && q.fx && !it.lock) out.push({ ref: 'eq:' + k, it: it, q: q, where: '\u88dd\u5099\u4e2d' }); });
    (p.inv || []).forEach(function (it) { var q = parse(it); if (q && q.fx && !it.lock) out.push({ ref: 'inv:' + it.uid, it: it, q: q, where: '\u80cc\u5305' + ((Number(it.cnt) || 1) > 1 ? ' ×' + it.cnt : '') }); });
    return out;
  };
  
  var sacrifices = function (exceptUid) {
    var p = P(), out = []; if (!p || !R()) return out;
    (p.inv || []).forEach(function (it) {
      if (!it || it.lock || it.uid === exceptUid) return;
      var q = parse(it); if (!q || q.n !== COST.plus || q.asc != null) return;
      out.push({ it: it, q: q });
    });
    return out.sort(function (a, b) { return nm(a.q.base) < nm(b.q.base) ? -1 : 1; });
  };
  var findUid = function (u) {
    var p = P(); if (!p || !u) return null;
    for (var k in (p.eq || {})) if (p.eq[k] && p.eq[k].uid === u) return { it: p.eq[k], slot: k };
    var it = (p.inv || []).find(function (x) { return x && x.uid === u; });
    return it ? { it: it, slot: null } : null;
  };
  var plain = function (it) { try { return getItemFullName(it).replace(/<[^>]+>/g, ''); } catch (e) { return nm(it.id); } };
  var selOf = function () { var c = targets(); for (var i = 0; i < c.length; i++) if (c[i].ref === ui.sel) return c[i]; return null; };
  var fxText = function (q, fx) {
    var r = R(); if (!r || !fx) return '';
    var def = null; try { def = r.buildDef(q.base, q.n, fx, q.asc, q.evo, q.fx3); } catch (e) {}
    if (def && def.relicFxRes) return '\u300c' + esc(nm(fx)) + '\u300d\u2192 \u6c92\u6709\u53ef\u7e7c\u627f\u7684\u6548\u679c\uff0c\u6539\u7d66' + (def.type === 'wpn' ? '\u8ffd\u64ca 2.5%' : '\u56db\u5c6c\u6027\u6297\u6027\u5404 +3');
    var dd = DB.items[fx] && DB.items[fx].d ? String(DB.items[fx].d).replace(/<[^>]+>/g, '').replace(/\s*\u3014[^\u3015]*\u3015\s*$/, '') : '';
    return '\u300c' + esc(nm(fx)) + '\u300d\u7684\u7279\u6548' + (dd ? '<div class="ax-note">' + esc(dd.length > 120 ? dd.slice(0, 120) + '\u2026' : dd) + '</div>' : '');
  };
  var done = function (msg) {
    try { logSys(msg); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); else calcStats(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    try { saveGame(); } catch (e) {} try { updateUI(); } catch (e) {}
  };
  var pending = function () { var p = P(); var x = p && p._afkReroll; if (!x) return null; var f = findUid(x.uid); if (!f) { delete p._afkReroll; return null; } var q = parse(f.it); if (!q || q.fx !== x.oldFx) { delete p._afkReroll; return null; } return { x: x, f: f, q: q }; };

  
  var lastRef = '';
  var ACT = {
    exchange: function (all) {
      var h = K.have(DUST), n = all ? Math.floor(h / COST.dust) : Math.min(1, Math.floor(h / COST.dust));
      if (n < 1) return '\u9700\u8981 ' + COST.dust + ' \u500b\u56de\u5922\u9999\u5875\u3002';
      if (!K.take(DUST, n * COST.dust)) return '\u80cc\u5305\u8cc7\u6599\u8b8a\u52d5\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002';
      gainItem(CRY, n, true);
      done('<span class="text-rose-300 font-bold">' + NPC_N + '\u628a ' + (n * COST.dust) + ' \u500b\u56de\u5922\u9999\u5875\u51dd\u6210\u4e86 ' + n + ' \u500b\u56de\u5922\u6c34\u6676\u3002</span>');
      return null;
    },
    roll: function (ref, sacUid) {
      var p = P(), r = R(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002'; if (!r) return '\u907a\u7269\u5f37\u5316\u529f\u80fd\u5df2\u95dc\u9589\u3002';
      if (typeof state !== 'undefined' && state && state.ff) return '\u88dc\u8dd1\u4e2d\uff0c\u8acb\u7a0d\u5019\u518d\u8a66\u3002';
      if (pending()) return '\u5148\u6c7a\u5b9a\u4e0a\u4e00\u6b21\u91cd\u6d17\u7684\u7d50\u679c\uff08\u4fdd\u7559\u6216\u66ff\u63db\uff09\u3002';
      var c = targets().filter(function (x) { return x.ref === ref; })[0];
      if (!c) return '\u5148\u9078\u4e00\u4ef6\u6709\u7b2c\u4e8c\u8a5e\u7db4\u7684\u907a\u7269\u3002';
      if (K.have(CRY) < COST.crystal) return '\u9700\u8981\u56de\u5922\u6c34\u6676 ' + COST.crystal + ' \u500b\u3002';
      var pool = r.donorsFor(c.q.base).filter(function (id) { return id !== c.q.fx && id !== c.q.fx3 && !/~/.test(id); });
      if (!pool.length) return '\u9019\u4ef6\u907a\u7269\u6c92\u6709\u5225\u7684\u8a5e\u7db4\u53ef\u4ee5\u62bd\u3002';
      
      var it = c.it;
      if (ref.indexOf('inv:') === 0 && (Number(it.cnt) || 1) > 1) { it.cnt = (Number(it.cnt) || 1) - 1; var one = Object.assign({}, it, { uid: uid(), cnt: 1 }); p.inv.push(one); it = one; }
      var sac = sacrifices(it.uid).filter(function (x) { return x.it.uid === sacUid; })[0] || null;
      if (!sac) { if (it !== c.it) { p.inv.splice(p.inv.indexOf(it), 1); c.it.cnt = (Number(c.it.cnt) || 1) + 1; } return '\u9078\u4e00\u4ef6 +' + COST.plus + ' \u907a\u7269\u7576\u6750\u6599\uff08\u80cc\u5305\u3001\u672a\u4e0a\u9396\u3001\u6c92\u6607\u83ef\uff09\u3002'; }
      lastRef = ref.indexOf('eq:') === 0 ? ref : 'inv:' + it.uid;
      
      var s = sac.it; if ((Number(s.cnt) || 1) > 1) s.cnt = (Number(s.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(s), 1);
      K.take(CRY, COST.crystal);
      var fx = pool[Math.floor(Math.random() * pool.length)];
      p._afkReroll = { uid: it.uid, oldFx: c.q.fx, newFx: fx, at: Date.now() };
      done('<span class="text-amber-200">' + NPC_N + '\u628a\u300c+' + COST.plus + ' ' + esc(nm(sac.q.base)) + '\u300d\u548c\u56de\u5922\u6c34\u6676\u4e00\u8d77\u653e\u9032\u9999\u7210\uff1a' + esc(nm(c.q.base)) + '\u7684\u7b2c\u4e8c\u8a5e\u7db4\u5728\u5922\u88e1\u63db\u6210\u4e86\u300c' + esc(nm(fx)) + '\u300d\u3002\u8981\u4fdd\u7559\u539f\u672c\u7684\u300c' + esc(nm(c.q.fx)) + '\u300d\u9084\u662f\u63db\u6210\u65b0\u7684\uff1f</span>');
      return null;
    },
    decide: function (replace) {
      var p = P(), r = R(), pd = pending(); if (!p || !pd) return '\u6c92\u6709\u7b49\u5f85\u6c7a\u5b9a\u7684\u91cd\u6d17\u7d50\u679c\u3002'; if (!r) return '\u907a\u7269\u5f37\u5316\u529f\u80fd\u5df2\u95dc\u9589\u3002';
      var q = pd.q, it = pd.f.it, x = pd.x;
      delete p._afkReroll;
      lastRef = pd.f.slot ? 'eq:' + pd.f.slot : 'inv:' + it.uid;
      if (!replace) { done('<span class="text-slate-300">' + esc(nm(q.base)) + '\u4fdd\u7559\u539f\u672c\u7684\u7b2c\u4e8c\u8a5e\u7db4\u300c' + esc(nm(x.oldFx)) + '\u300d\u3002</span>'); return null; }
      var id = r.makeId(q.base, q.n, x.newFx, q.asc, q.evo, q.fx3, 0, q.u3);   
      if (!r.ensure(id)) { p._afkReroll = x; return '\u7121\u6cd5\u5efa\u7acb\u65b0\u7684\u907a\u7269\u8cc7\u6599\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u6539\u8b8a\u3002'; }
      r.remember(id);
      it.id = id;
      done('<span class="text-yellow-300 font-bold">' + esc(nm(q.base)) + '\u7684\u7b2c\u4e8c\u8a5e\u7db4\u63db\u6210\u4e86\u300c' + esc(nm(x.newFx)) + '\u300d\u3002</span>');
      return null;
    }
  };

  
  var render = function (box) {
    var p = P(); if (!box || !p) return;
    if (!R()) { box.innerHTML = '<p class="ax-lore">\u300c\u907a\u7269\u7684\u5922\u73fe\u5728\u5f88\u5b89\u975c\u2026\u2026\u300d\uff08\u907a\u7269\u5f37\u5316\u529f\u80fd\u5df2\u95dc\u9589\uff09</p>'; return; }
    var pd = pending();
    if (pd) ui.sel = pd.f.slot ? 'eq:' + pd.f.slot : 'inv:' + pd.f.it.uid;
    var x = selOf(); if (!x) ui.sel = '';
    var sacAll = sacrifices(x ? x.it.uid : '');
    var h = '<p class="ax-lore">\u300c\u907a\u7269\u4e5f\u6703\u505a\u5922\u3002\u7b2c\u4e8c\u500b\u8a5e\u7db4\u5c31\u662f\u5b83\u5922\u898b\u7684\u53e6\u4e00\u4ef6\u907a\u7269\u2014\u2014\u8b93\u5b83\u518d\u7761\u4e00\u6b21\uff0c\u8aaa\u4e0d\u5b9a\u6703\u5922\u5230\u4f60\u60f3\u8981\u7684\u90a3\u4ef6\u3002\u300d\u2014\u2014' + NPC_N + '</p>'
      + K.matBar([DUST, CRY, { img: K.iconUrl(DB.items[(sacAll[0] && sacAll[0].it.id) || CRY]), n: '+' + COST.plus + ' \u907a\u7269\uff08\u53ef\u7576\u6750\u6599\uff09', v: sacrifices('').length }])
      + '<div class="ax-h">\u2460 \u9078\u64c7\u907a\u7269\uff08\u6709\u7b2c\u4e8c\u8a5e\u7db4\u7684\uff09</div>'
      + '<div class="ax-filter">' + Object.keys(KIND).map(function (k) { return '<button type="button" data-rrf="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + KIND[k] + '</button>'; }).join('')
      + '<input id="afk-rr-q" type="search" placeholder="\u641c\u5c0b\u907a\u7269\u540d\u7a31" aria-label="\u641c\u5c0b\u907a\u7269\u540d\u7a31" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    var q = String(ui.q || '').trim();
    var all = targets().filter(function (c) { var d = DB.items[c.q.base]; return (ui.filter === 'all' || (d && d.type === ui.filter)) && (!q || plain(c.it).indexOf(q) >= 0); });
    var lim = PAGE * (1 + ui.more), list = all.slice(0, lim);
    h += '<div class="ax-list">' + (list.length ? list.map(function (c) {
      return '<div class="ax-eq' + (c.ref === ui.sel ? ' on' : '') + '" data-rrsel="' + esc(c.ref) + '">' + K.invIco(c.it, c.ref.indexOf('eq:') === 0 ? 'eq' : 'inv')
        + '<div style="min-width:0"><div>' + K.fullName(c.it) + '</div><div class="ax-where">' + esc(c.where) + '\u3000\u30fb\u7b2c\u4e8c\u8a5e\u7db4\uff1a' + esc(nm(c.q.fx)) + '</div></div></div>';
    }).join('') + (all.length > lim ? '<div class="ax-eq ax-where" data-rrmore="1" style="justify-content:center;color:#fde68a">\u9084\u6709 ' + (all.length - lim).toLocaleString() + ' \u4ef6\uff0c\u9ede\u9019\u88e1\u591a\u986f\u793a ' + PAGE + ' \u4ef6\uff0c\u6216\u7528\u641c\u5c0b\u7e2e\u5c0f\u7bc4\u570d</div>' : '') : '<div class="ax-eq ax-where">\u6c92\u6709\u5e36\u7b2c\u4e8c\u8a5e\u7db4\u7684\u907a\u7269\uff08\u6b66\u5668\u3001\u9632\u5177 +10\u3001\u98fe\u54c1 +5 \u624d\u6709\uff1b\u4e0a\u9396\u7684\u4e0d\u6703\u5217\u51fa\uff09\u3002</div>') + '</div>';
    if (x) {
      h += '<div class="ax-h">\u5df2\u9078\u64c7</div><div class="ax-sel">' + K.invIco(x.it, x.ref.indexOf('eq:') === 0 ? 'eq' : 'inv') + '<div style="min-width:0"><div>' + K.fullName(x.it) + '</div><div class="ax-where">' + esc(x.where) + '</div>'
        + '<div class="ax-desc">\u76ee\u524d\u7b2c\u4e8c\u8a5e\u7db4\uff1a' + fxText(x.q, x.q.fx) + '</div>' + (x.q.fx3 ? '<div class="ax-note">\u7b2c\u4e09\u8a5e\u7db4\u300c' + esc(nm(x.q.fx3)) + '\u300d\u4e0d\u6703\u8b8a\u3002</div>' : '') + '</div></div>';
    }
    if (pd) {
      h += '<div class="ax-h">\u5922\u9192\u4e86\uff1a\u8981\u54ea\u4e00\u500b\uff1f</div><div class="ax-pick">'
        + '<div class="ax-row" style="flex:1 1 260px"><div class="ax-main"><div style="min-width:0"><div class="ax-name" style="color:#94a3b8">\u4fdd\u7559\u539f\u672c</div><div class="ax-desc">' + fxText(pd.q, pd.x.oldFx) + '</div></div></div><div class="ax-act"><button type="button" data-rr="keep">\u4fdd\u7559</button></div></div>'
        + '<div class="ax-row" style="flex:1 1 260px;border-color:#f59e0b"><div class="ax-main"><div style="min-width:0"><div class="ax-name" style="color:#fde047">\u63db\u6210\u65b0\u7684</div><div class="ax-desc">' + fxText(pd.q, pd.x.newFx) + '</div></div></div><div class="ax-act"><button type="button" data-rr="replace">\u66ff\u63db</button></div></div>'
        + '</div><div class="ax-note">\u6750\u6599\u5728\u91cd\u6d17\u6642\u5df2\u7d93\u6263\u6389\u4e86\uff1b\u95dc\u6389\u8996\u7a97\u4e5f\u6703\u8a18\u4f4f\uff0c\u4e0b\u6b21\u4f86\u518d\u6c7a\u5b9a\u3002</div>';
    }
    h += '<div class="ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + ui.msg + '</div>';
    h += '<div class="ax-h">\u2461 \u670d\u52d9</div>';
    if (!sacAll.some(function (s) { return s.it.uid === ui.sac; })) ui.sac = sacAll[0] ? sacAll[0].it.uid : '';
    var pick = '<select id="afk-rr-sac" aria-label="\u7576\u6750\u6599\u7684 +10 \u907a\u7269">' + (sacAll.length ? sacAll.map(function (s) { return '<option value="' + esc(s.it.uid) + '"' + (s.it.uid === ui.sac ? ' selected' : '') + '>+' + COST.plus + ' ' + esc(nm(s.q.base)) + ((Number(s.it.cnt) || 1) > 1 ? ' ×' + s.it.cnt : '') + '</option>'; }).join('') : '<option value="">\u6c92\u6709 +' + COST.plus + ' \u907a\u7269</option>') + '</select>';
    h += K.rowHtml({ key: 'roll', ico: K.itemIco(CRY), name: '\u91cd\u6d17\u7b2c\u4e8c\u8a5e\u7db4', color: '#fde047',
      desc: '\u5f9e\u540c\u90e8\u4f4d\u7684\u907a\u7269\u88e1\u91cd\u65b0\u62bd\u4e00\u4ef6\u4f86\u7e7c\u627f\uff08\u4e0d\u6703\u62bd\u5230\u539f\u672c\u90a3\u4ef6\u3001\u4e5f\u4e0d\u6703\u62bd\u5230\u7b2c\u4e09\u8a5e\u7db4\u90a3\u4ef6\uff1b\u6c92\u6709\u53ef\u7e7c\u627f\u6548\u679c\u7684\uff1a\u6b66\u5668\u6539\u7d66\u8ffd\u64ca 2.5%\uff08\u666e\u653b\u5f8c 2.5% \u6a5f\u7387\u518d\u6253\u4e00\u6b21\uff09\uff0c\u9632\u5177\u3001\u98fe\u54c1\u6539\u7d66\u56db\u5c6c\u6027\u6297\u6027 +3\uff09\u3002\u62bd\u5b8c\u53ef\u4ee5\u9078\u4fdd\u7559\u6216\u66ff\u63db\uff1b\u5f37\u5316\u503c\u3001\u6607\u83ef\u8207\u8eab\u4e0a\u5176\u4ed6\u8a5e\u7db4\u90fd\u4e0d\u6703\u52d5\u3002',
      note: '\u7576\u6750\u6599\u7684 +10 \u907a\u7269\uff1a\u80cc\u5305\u3001\u672a\u4e0a\u9396\u3001\u6c92\u6607\u83ef\u7684\u4efb\u4f55\u4e00\u4ef6\u3002',
      req: K.reqTxt(K.have(CRY), COST.crystal, '\u56de\u5922\u6c34\u6676') + '\u3000' + K.reqTxt(sacAll.length ? 1 : 0, 1, '\u4ef6 +' + COST.plus + ' \u907a\u7269'),
      why: pd ? '\u5148\u6c7a\u5b9a\u4e0a\u4e00\u6b21\u7684\u7d50\u679c' : !x ? '\u5148\u5728\u4e0a\u9762\u9078\u4e00\u4ef6\u907a\u7269' : '', pick: pick, btns: [['roll', '\u91cd\u6d17', K.have(CRY) >= COST.crystal && sacAll.length > 0]] }, 'data-rr');
    h += K.rowHtml({ key: 'exchange', ico: K.itemIco(DUST), name: '\u56de\u5922\u6c34\u6676', color: '#fda4af',
      desc: COST.dust + ' \u500b\u56de\u5922\u9999\u5875\u63db 1 \u500b\u56de\u5922\u6c34\u6676\u3002\u56de\u5922\u9999\u5875\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u5de2\u7a74\u6389\u843d\uff1a\u5404\u5340\u982d\u76ee ' + DROP.boss + ' \u500b\u3001\u6700\u7d42\u9f8d ' + DROP.final + ' \u500b\u3001\u4e00\u822c\u602a 1%\u3002',
      req: K.reqTxt(K.have(DUST), COST.dust, '\u56de\u5922\u9999\u5875'), btns: [['ex1', '\u63db 1 \u500b', K.have(DUST) >= COST.dust], ['exAll', '\u5168\u90e8\u63db', K.have(DUST) >= COST.dust]] }, 'data-rr');
    K.repaint(box, h, '.ax-list');
  };
  var bind = function (host) {
    host.addEventListener('click', function (ev) {
      var f = ev.target.closest('[data-rrf]'); if (f) { ui.filter = f.getAttribute('data-rrf'); ui.more = 0; ui.err = ''; render(host); return; }
      if (ev.target.closest('[data-rrmore]')) { ui.more++; render(host); return; }
      var s = ev.target.closest('[data-rrsel]'); if (s) { if (!pending()) { ui.sel = s.getAttribute('data-rrsel'); ui.err = ''; ui.msg = ''; } render(host); return; }
      var b = ev.target.closest('button[data-rr]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-rr'), err = null; lastRef = '';
      if (a === 'ex1' || a === 'exAll') err = ACT.exchange(a === 'exAll');
      else if (a === 'roll') err = ACT.roll(ui.sel, ui.sac);
      else if (a === 'keep' || a === 'replace') err = ACT.decide(a === 'replace');
      ui.err = err || ''; ui.msg = err ? '' : '\u5b8c\u6210\u4e86\u3002';
      if (!err && lastRef) ui.sel = lastRef;
      render(host);
    });
    host.addEventListener('change', function (ev) { if (ev.target.id === 'afk-rr-sac') ui.sac = ev.target.value; });
    var t = 0;
    host.addEventListener('input', function (ev) {
      if (ev.target.id !== 'afk-rr-q') return;
      ui.q = ev.target.value; ui.more = 0; clearTimeout(t);
      t = setTimeout(function () { render(host); var q = host.querySelector('#afk-rr-q'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) {} } }, 250);
    });
  };
  var embed = function (div) {
    if (!div) return; K.css();
    var host = document.createElement('div'); host.className = 'afk-ax'; host.id = 'afk-rr-embed';
    div.innerHTML = ''; div.appendChild(host);
    ui.err = ''; ui.msg = '';
    render(host); bind(host);
  };
  K.addNpc('town_silver_knight', { id: NPC_ID, n: NPC_N, title: '\u907a\u7269\u91cd\u6d17', type: 'relicreroll',
    d: '\u9280\u9a0e\u58eb\u6751\u7684\u89e3\u5922\u4eba\u827e\u5f7c\u8fea\u723e\uff0c\u8aaa\u907a\u7269\u4e5f\u6703\u505a\u5922\u3002\u7528\u4e00\u4ef6 +10 \u907a\u7269\u548c\u56de\u5922\u6c34\u6676\uff0c\u66ff\u5225\u7684\u907a\u7269\u91cd\u6d17\u7b2c\u4e8c\u8a5e\u7db4\uff0c\u6d17\u5b8c\u53ef\u4ee5\u9078\u4fdd\u7559\u6216\u66ff\u63db\u3002' });
  K.hookNpc(NPC_ID, NPC_N, '\u907a\u7269\u91cd\u6d17', embed);
  W.__afkRelicReroll = { NPC_ID: NPC_ID, DUST: DUST, CRY: CRY, COST: COST, DROP: DROP, act: ACT, ui: ui, embed: embed, targets: targets, sacrifices: sacrifices, pending: pending };
  console.log('[AFK-relicreroll] \u5df2\u555f\u7528\uff1a\u9280\u9a0e\u58eb\u6751\u827e\u5f7c\u8fea\u723e\uff08\u907a\u7269\u7b2c\u4e8c\u8a5e\u7db4\u91cd\u6d17\u3001\u56de\u5922\u9999\u5875\uff0f\u56de\u5922\u6c34\u6676\uff09');
})();

}catch(e){try{console.error("[pack] afk-relicreroll.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bosstrack', name: '\u9b54\u7269\u8ffd\u8e64 24 \u5c0f\u6642\uff0bBOSS \u8ffd\u8e64', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u5967\u8c9d\u52d2\u7b49\u8ffd\u8e64 NPC\uff1a\u9b54\u7269\u8ffd\u8e64\u6548\u671f 8 \u2192 24 \u5c0f\u6642\uff1b\u65b0\u589e BOSS \u8ffd\u8e64\uff08\u6d88\u8017\u4efb\u610f\u907a\u7269\u8ffd\u8e64 8 \u5c0f\u6642\uff0c\u6bcf\u5ef6\u9577\u4e00\u6b21\u591a 1 \u4ef6\uff0c\u6700\u591a 24 \u5c0f\u6642\uff09' });
  if (T && !T.enabled('bosstrack')) return;
  if (typeof W.renderObelNPC !== 'function' || typeof W.spawnMob !== 'function') { console.warn('[AFK-bosstrack] \u627e\u4e0d\u5230\u8ffd\u8e64 NPC\uff0c\u7565\u904e'); return; }

  var H = 3600 * 1000, TRACK_H = 24, BOSS_H = 8, BOSS_MAX_H = 24;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var hm = function (ms) { var h = Math.floor(ms / H), m = Math.floor((ms % H) / 60000); return h + ' \u6642 ' + m + ' \u5206'; };
  var sel = { map: '', mob: '' };
  
  var dgNames = null;
  var dgBoss = function (id) {
    try {
      if (!dgNames) { var D = W.__afkRiftDg && W.__afkRiftDg.D; if (!D) return false; dgNames = {}; D.forEach(function (d) { (d.stages || []).forEach(function (st) { if (st.boss && st.boss.n) dgNames[st.boss.n] = 1; }); }); }
      var m = DB.mobs[id]; return !!(m && dgNames[m.n]);
    } catch (e) { return false; }
  };
  W.__afkDgBoss = dgBoss;
  W.__afkDgBossName = function (n) { try { dgBoss('__init__'); return !!(dgNames && dgNames[n]); } catch (e) { return false; } };

  
  W.obelStartTracking = function () {
    if (typeof _obelSel === 'undefined' || !_obelSel.mob || !_obelSel.map) return;
    if (dgBoss(_obelSel.mob)) { alert('\u526f\u672c\u7684\u738b\u4e0d\u80fd\u8ffd\u8e64\u3002\u7260\u5011\u53ea\u5728\u526f\u672c\u51fa\u73fe\u3002'); return; }
    var COST = (typeof W.__afkTrackCost === 'function') ? W.__afkTrackCost(player) : 100000;   
    if ((player.gold || 0) < COST) { alert('\u91d1\u5e63\u4e0d\u8db3\uff0c\u8ffd\u8e64\u9700\u8981 ' + COST.toLocaleString() + ' \u91d1\u5e63\u3002'); return; }
    player.gold -= COST;
    player.tracking = { map: _obelSel.map, mob: _obelSel.mob, until: Date.now() + TRACK_H * H };
    _obelSel = { map: '', mob: '' };
    try { renderTabs(); } catch (e) {} try { saveGame(); } catch (e) {}
    logSys('\u82b1\u8cbb ' + COST.toLocaleString() + ' \u91d1\u5e63\uff0c\u5967\u8c9d\u52d2\u958b\u59cb\u8ffd\u8e64 <span class="text-amber-300 font-bold">' + esc((DB.mobs[player.tracking.mob] || {}).n) + '</span>\uff0c\u6301\u7e8c ' + TRACK_H + ' \u5c0f\u6642\u3002');
    var el = document.getElementById('interaction-content'); if (el) W.renderObelNPC(el);
    try { updateUI(); } catch (e) {}
  };

  
  var rec = function () { var p = P(); var t = p && p.bossTracking; return t && t.until > Date.now() ? t : null; };
  var bossMaps = function () {
    var list = typeof W.obelMapList === 'function' ? W.obelMapList() : [];
    return list.filter(function (x) { return (DB.maps[x.v] || []).some(function (id) { return DB.mobs[id] && DB.mobs[id].boss && !dgBoss(id); }); });
  };
  var equipped = function (p, uid) { return Object.keys(p.eq || {}).some(function (k) { return p.eq[k] && p.eq[k].uid === uid; }); };
  var relicPool = function () {
    var p = P(); if (!p) return [];
    return (p.inv || []).filter(function (it) { var d = it && DB.items[it.id]; return d && d.relic && !d.wbRelic && !d.gmOnly && !it.lock && !equipped(p, it.uid); })
      .sort(function (a, b) { var da = DB.items[a.id], db = DB.items[b.id]; return ((da.relicPlus || 0) - (db.relicPlus || 0)) || ((Number(da.p) || 0) - (Number(db.p) || 0)); });
  };
  var relicCount = function () { return relicPool().reduce(function (n, it) { return n + (it.cnt || 1); }, 0); };
  var takeRelics = function (n) {
    var p = P(), list = relicPool(), names = [];
    for (var i = 0; i < list.length && n > 0; i++) {
      var it = list[i], k = Math.min(n, it.cnt || 1);
      names.push(DB.items[it.id].n + (k > 1 ? ' ×' + k : ''));
      if ((it.cnt || 1) > k) it.cnt -= k; else p.inv.splice(p.inv.indexOf(it), 1);
      n -= k;
    }
    return names;
  };
  var nextCost = function () { var t = rec(); return t ? (t.ext || 0) + 2 : 1; };
  W.afkBossTrackPick = function (kind, v) { if (kind === 'map') { sel.map = v; sel.mob = ''; } else sel.mob = sel.mob === v ? '' : v; redraw(); };
  W.afkBossTrackStart = function () {
    var p = P(); if (!p || !sel.map || !sel.mob || rec()) return;
    if (dgBoss(sel.mob)) { logSys('<span class="text-red-400">\u526f\u672c\u7684\u738b\u4e0d\u80fd\u8ffd\u8e64\u3002</span>'); return; }
    if (relicCount() < 1) { logSys('<span class="text-red-400">BOSS \u8ffd\u8e64\u8981\u6d88\u8017 1 \u4ef6\u907a\u7269\uff08\u80cc\u5305\u88e1\u3001\u672a\u4e0a\u9396\u3001\u6c92\u6709\u88dd\u5099\u8457\u7684\uff09\u3002</span>'); return; }
    var used = takeRelics(1);
    p.bossTracking = { map: sel.map, mob: sel.mob, until: Date.now() + BOSS_H * H, ext: 0 };
    sel = { map: '', mob: '' };
    logSys('\u4ea4\u51fa <span class="text-amber-200">' + esc(used.join('\u3001')) + '</span>\uff0c\u5967\u8c9d\u52d2\u958b\u59cb\u8ffd\u8e64\u982d\u76ee <span class="text-red-300 font-bold">' + esc((DB.mobs[p.bossTracking.mob] || {}).n) + '</span>\uff0c\u6301\u7e8c ' + BOSS_H + ' \u5c0f\u6642\u3002');
    try { saveGame(); } catch (e) {} try { renderTabs(); } catch (e) {}
    redraw();
  };
  W.afkBossTrackExtend = function () {
    var p = P(), t = rec(); if (!p || !t) return;
    if (t.until - Date.now() + BOSS_H * H > BOSS_MAX_H * H + 60000) { logSys('<span class="text-amber-300">BOSS \u8ffd\u8e64\u6700\u591a\u53ea\u80fd\u7d2f\u7a4d ' + BOSS_MAX_H + ' \u5c0f\u6642\u3002</span>'); return; }
    var need = nextCost();
    if (relicCount() < need) { logSys('<span class="text-red-400">\u5ef6\u9577\u8981\u6d88\u8017 ' + need + ' \u4ef6\u907a\u7269\uff08\u80cc\u5305\u88e1\u3001\u672a\u4e0a\u9396\u3001\u6c92\u6709\u88dd\u5099\u8457\u7684\uff09\u3002</span>'); return; }
    var used = takeRelics(need);
    t.until = Math.min(t.until + BOSS_H * H, Date.now() + BOSS_MAX_H * H); t.ext = (t.ext || 0) + 1;
    logSys('\u4ea4\u51fa <span class="text-amber-200">' + esc(used.join('\u3001')) + '</span>\uff0cBOSS \u8ffd\u8e64\u5ef6\u9577 ' + BOSS_H + ' \u5c0f\u6642\uff08\u5269 ' + hm(t.until - Date.now()) + '\uff09\u3002');
    try { saveGame(); } catch (e) {} try { renderTabs(); } catch (e) {}
    redraw();
  };
  W.afkBossTrackCancel = function () {
    var p = P(); if (!p || !rec()) return;
    if (!confirm('\u78ba\u5b9a\u8981\u53d6\u6d88 BOSS \u8ffd\u8e64\u55ce\uff1f\uff08\u4ea4\u51fa\u7684\u907a\u7269\u4e0d\u6703\u9000\u9084\uff09')) return;
    p.bossTracking = null; try { saveGame(); } catch (e) {}
    logSys('\u5df2\u53d6\u6d88 BOSS \u8ffd\u8e64\u3002'); redraw();
  };
  var redraw = function () { var el = document.getElementById('interaction-content'); if (el) W.renderObelNPC(el); };
  var panel = function () {
    var t = rec(), h = '<div class="mt-3 bg-slate-900/70 border border-red-800 rounded p-3 text-sm leading-relaxed"><div class="font-bold text-red-300 mb-1">\ud83d\udc51 BOSS \u8ffd\u8e64</div>';
    if (t) {
      var left = t.until - Date.now(), mapName = (bossMaps().find(function (x) { return x.v === t.map; }) || {}).t || t.map, need = nextCost(), canExt = left + BOSS_H * H <= BOSS_MAX_H * H + 60000;
      h += '<div class="text-slate-200">\u8ffd\u8e64\u982d\u76ee\uff1a<span class="text-red-300 font-bold">' + esc((DB.mobs[t.mob] || {}).n || t.mob) + '</span><br>\u8ffd\u8e64\u5730\u5340\uff1a<span class="text-sky-300">' + esc(mapName) + '</span><br>\u5269\u9918\u6642\u9593\uff1a<span class="text-green-400 font-bold">' + hm(left) + '</span></div>'
        + '<div class="text-xs text-slate-400 mt-1">\u5728\u8a72\u5730\u5340\u3001\u5834\u4e0a\u6c92\u6709\u9019\u96bb\u982d\u76ee\u6642\uff0c\u6bcf\u6b21\u51fa\u602a\u6709 50% \u6a5f\u7387\uff08\u5c0f\u7375\u72ac\u7684\u8ffd\u8e64\u9f3b 70%\uff09\u8b8a\u6210\u7260\u3002</div>'
        + '<div class="flex gap-2 mt-2 flex-wrap"><button class="btn ' + (canExt ? 'bg-red-800 hover:bg-red-700 border-red-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed') + ' py-1 px-3 font-bold" ' + (canExt ? '' : 'disabled') + ' onclick="afkBossTrackExtend()">\u5ef6\u9577 ' + BOSS_H + ' \u5c0f\u6642\uff08\u907a\u7269 ×' + need + '\uff09</button>'
        + '<button class="btn bg-slate-700 hover:bg-slate-600 border-slate-500 py-1 px-3" onclick="afkBossTrackCancel()">\u53d6\u6d88</button></div>'
        + (canExt ? '' : '<div class="text-xs text-amber-300 mt-1">\u5269\u9918\u6642\u9593\u6700\u591a ' + BOSS_MAX_H + ' \u5c0f\u6642\u3002</div>');
    } else {
      var maps = bossMaps(), mobs = sel.map ? (DB.maps[sel.map] || []).filter(function (id) { return DB.mobs[id] && DB.mobs[id].boss && !dgBoss(id); }) : [];
      var seen = {}; mobs = mobs.filter(function (id) { if (seen[id]) return false; seen[id] = 1; return true; });
      h += '<div class="text-slate-300">\u4ea4\u51fa 1 \u4ef6\u907a\u7269\uff08\u80cc\u5305\u88e1\u3001\u672a\u4e0a\u9396\u3001\u6c92\u6709\u88dd\u5099\u8457\u7684\uff0c\u81ea\u52d5\u6311\u6700\u4fbf\u5b9c\u7684\uff09\uff0c\u6211\u66ff\u4f60\u76ef\u4f4f\u4e00\u96bb\u982d\u76ee ' + BOSS_H + ' \u5c0f\u6642\uff1b\u6bcf\u5ef6\u9577\u4e00\u6b21\u591a\u4ea4 1 \u4ef6\uff0c\u6700\u591a\u7d2f\u7a4d ' + BOSS_MAX_H + ' \u5c0f\u6642\u3002</div>'
        + '<select class="w-full mt-2 bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded text-sm" onchange="afkBossTrackPick(\'map\', this.value)"><option value="">\u2014 \u9078\u64c7\u5730\u5340 \u2014</option>'
        + maps.map(function (x) { return '<option value="' + esc(x.v) + '"' + (sel.map === x.v ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select>';
      if (sel.map) h += '<div class="bg-slate-800/40 border border-slate-700 rounded p-2 mt-2 max-h-48 overflow-y-auto flex flex-col gap-0.5">' + (mobs.length ? mobs.map(function (id) {
        var mb = DB.mobs[id], on = sel.mob === id;
        return '<label class="flex items-center gap-2 cursor-pointer py-1 px-2 rounded ' + (on ? 'bg-red-900/50' : '') + '"><input type="checkbox" ' + (on ? 'checked' : '') + ' onclick="afkBossTrackPick(\'mob\', \'' + id + '\')"> <span class="' + (typeof getMobColor === 'function' ? getMobColor(mb.lv) : '') + '">' + esc(mb.n) + '</span> <span class="text-xs text-slate-500">Lv' + mb.lv + '</span></label>';
      }).join('') : '<span class="text-slate-500 text-sm">\u6b64\u5730\u5340\u6c92\u6709\u982d\u76ee</span>') + '</div>';
      var n = relicCount(), ok = !!sel.mob && n >= 1;
      h += '<button class="btn mt-2 w-full ' + (ok ? 'bg-red-800 hover:bg-red-700 border-red-500' : 'bg-slate-600 border-slate-500 opacity-60 cursor-not-allowed') + ' py-2 px-4 font-bold" ' + (ok ? '' : 'disabled') + ' onclick="afkBossTrackStart()">\u958b\u59cb BOSS \u8ffd\u8e64\uff08\u907a\u7269 ×1\uff1b\u53ef\u7528 ' + n + ' \u4ef6\uff09</button>';
    }
    return h + '</div>';
  };
  var oRender = W.renderObelNPC;
  W.renderObelNPC = function (div) {
    var r = oRender.apply(this, arguments);
    try {
      var box = div.querySelector('.flex.flex-col.gap-3') || div;
      box.querySelectorAll('.text-xs.text-slate-400').forEach(function (x) { if (/50% \u6a5f\u7387\u70ba\u8ffd\u8e64\u76ee\u6a19/.test(x.textContent)) x.textContent = '\u524d\u5f80\u8a72\u5730\u5340\u6642\uff0c\u6bcf\u6b21\u51fa\u602a\u6709 50% \u6a5f\u7387\u70ba\u8ffd\u8e64\u76ee\u6a19\uff08\u9b54\u7269\u8ffd\u8e64\u4e00\u6b21 ' + TRACK_H + ' \u5c0f\u6642\uff09\u3002'; });
      box.insertAdjacentHTML('beforeend', panel());
      div.querySelectorAll('option').forEach(function (o) { if (o.value && dgBoss(o.value)) o.remove(); });   
    } catch (e) { console.warn('[AFK-bosstrack] panel', e); }
    return r;
  };

  
  var oSpawn = W.spawnMob;
  W.spawnMob = function (idx) {
    var t = rec(), cur = typeof mapState !== 'undefined' ? mapState.current : null, pool = cur && DB.maps[cur];
    if (!t || t.map !== cur || !pool || pool.indexOf(t.mob) < 0 || !DB.mobs[t.mob] || (mapState.mobs || []).some(function (m) { return m && m.boss && m.n === DB.mobs[t.mob].n && !m._dead && m.curHp > 0; }))
      return oSpawn.apply(this, arguments);
    var rate = 0.5;
    try { var p = P(); for (var k in p.eq) { var e = p.eq[k]; if (e && DB.items[e.id] && DB.items[e.id].trackBoost) { rate = 0.7; break; } } } catch (e) {}
    if (Math.random() >= rate) return oSpawn.apply(this, arguments);
    var saved = DB.maps[cur], hadForce = mapState.forceBoss;
    DB.maps[cur] = saved.filter(function (id) { return !(DB.mobs[id] && DB.mobs[id].boss) || id === t.mob; });
    mapState.forceBoss = true;
    try { return oSpawn.apply(this, arguments); }
    finally { DB.maps[cur] = saved; if (mapState.forceBoss) mapState.forceBoss = hadForce; }
  };
  W.__afkBossTrack = { rec: rec, relicCount: relicCount, nextCost: nextCost, sel: function () { return sel; }, H: { track: TRACK_H, boss: BOSS_H, max: BOSS_MAX_H } };
  console.log('[AFK-bosstrack] \u5df2\u555f\u7528\uff1a\u9b54\u7269\u8ffd\u8e64 24 \u5c0f\u6642\uff0bBOSS \u8ffd\u8e64');
})();

}catch(e){try{console.error("[pack] afk-bosstrack.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'trackfind', name: '\u9b54\u7269\u8ffd\u8e64\uff1a\u540d\u7a31\u641c\u5c0b', group: '\u4ecb\u9762', desc: '\u8ffd\u8e64 NPC \u8996\u7a97\u53ef\u4ee5\u76f4\u63a5\u8f38\u5165\u9b54\u7269\u540d\u7a31\u641c\u5c0b' });
  if (T && !T.enabled('trackfind')) return;
  if (typeof W.renderObelNPC !== 'function') return;
  var q = '';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var maps = function () { try { return (typeof obelMapList === 'function') ? obelMapList() : []; } catch (e) { return []; } };
  
  var norm = function (t) { return String(t || '').replace(/\s+/g, '').replace(/\uff08/g, '(').replace(/\uff09/g, ')').toLowerCase(); };
  
  var search = function (txt) {
    var key = norm(txt); if (!key) return [];
    var byId = {};
    maps().forEach(function (m) {
      var ids = (DB.maps && DB.maps[m.v]) || [];
      ids.forEach(function (id) {
        var mb = DB.mobs[id]; if (!mb || !mb.n) return;
        var nn = norm(mb.n), pos = nn.indexOf(key); if (pos < 0) return;
        var o = byId[id] || (byId[id] = { id: id, n: mb.n, lv: mb.lv, boss: !!mb.boss, rank: nn === key ? 0 : pos === 0 ? 1 : 2, maps: [], seen: {} });
        if (!o.seen[m.v]) { o.seen[m.v] = 1; o.maps.push({ v: m.v, t: m.t }); }
      });
    });
    return Object.keys(byId).map(function (k) { return byId[k]; }).sort(function (a, b) {
      return (a.boss - b.boss) || (a.rank - b.rank) || ((a.lv || 0) - (b.lv || 0)) || (a.n < b.n ? -1 : 1);
    }).slice(0, 40);
  };
  var pick = function (map, id) {
    try {
      (0, eval)('_obelSel.map = ' + JSON.stringify(map) + '; _obelSel.mob = "";');
      if (typeof W.onObelMobToggle === 'function') W.onObelMobToggle(id);
      else { var el = document.getElementById('interaction-content'); if (el) W.renderObelNPC(el); }
      
      setTimeout(function () { var c = document.querySelector('#interaction-content input[type=checkbox]:checked'); if (c && c.scrollIntoView) c.scrollIntoView({ block: 'nearest' }); }, 30);
    } catch (e) { console.warn('[AFK-trackfind]', e); }
  };
  var listHtml = function () {
    var r = search(q);
    if (!q.trim()) return '';
    if (!r.length) return '<div class="text-slate-500 text-xs px-1">\u627e\u4e0d\u5230\u540d\u7a31\u542b\u300c' + esc(q) + '\u300d\u7684\u9b54\u7269</div>';
    return r.map(function (x) {
      var head = '<span class="' + (typeof getMobColor === 'function' ? getMobColor(x.lv) : '') + '">' + esc(x.n) + '</span> <span class="text-xs text-slate-500">Lv' + (x.lv || '?') + '</span>'
        + (x.boss ? ' <span class="text-xs text-rose-300">\u982d\u76ee\uff08\u7121\u6cd5\u8ffd\u8e64\uff09</span>' : '');
      if (x.boss) return '<div class="py-1 px-2 text-sm opacity-60">' + head + '</div>';
      var chips = x.maps.map(function (m) { return '<button type="button" class="afk-tf-pick text-xs py-0.5 px-2 rounded bg-slate-700 hover:bg-sky-800 border border-slate-600" data-map="' + esc(m.v) + '" data-id="' + esc(x.id) + '">' + esc(m.t) + '</button>'; }).join('');
      return '<div class="py-1 px-2 rounded hover:bg-slate-800/70"><div class="text-sm">' + head + '</div><div class="flex flex-wrap gap-1 mt-0.5">' + chips + '</div></div>';
    }).join('');
  };
  
  var autoPick = function (force) {
    var r = search(q).filter(function (x) { return !x.boss; });
    if (!r.length) return false;
    var only = r.length === 1 && r[0].maps.length === 1 && r[0].rank === 0;
    if (force || only) { pick(r[0].maps[0].v, r[0].id); return true; }
    return false;
  };
  var paintList = function (box) { var l = box.querySelector('.afk-tf-list'); if (l) l.innerHTML = listHtml(); };
  var inject = function (div) {
    if (!div || div.querySelector('#afk-tf-box')) return;
    var p = (typeof player !== 'undefined') ? player : null;
    if (p && p.tracking && p.tracking.until > Date.now()) return;   
    var sel = div.querySelector('select'); if (!sel) return;
    var box = document.createElement('div');
    box.id = 'afk-tf-box';
    box.className = 'flex flex-col gap-1';
    box.innerHTML = '<input id="afk-tf-input" type="search" placeholder="\ud83d\udd0d \u8f38\u5165\u9b54\u7269\u540d\u7a31\uff08\u6309 Enter \u76f4\u63a5\u9078\u7b2c\u4e00\u500b\uff09" class="w-full bg-slate-900 border border-slate-600 text-white px-2 py-2 rounded text-sm" value="' + esc(q) + '">'
      + '<div class="afk-tf-list max-h-48 overflow-y-auto flex flex-col bg-slate-800/40 rounded"></div>';
    sel.parentNode.insertBefore(box, sel);
    paintList(box);
    var inp = box.querySelector('#afk-tf-input');
    var composing = false;
    inp.addEventListener('compositionstart', function () { composing = true; });
    inp.addEventListener('compositionend', function () { composing = false; q = inp.value; paintList(box); autoPick(false); });
    inp.addEventListener('input', function () { q = inp.value; paintList(box); if (!composing) autoPick(false); });
    inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); q = inp.value; autoPick(true); } });
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('.afk-tf-pick'); if (!b) return;
      pick(b.getAttribute('data-map'), b.getAttribute('data-id'));
    });
  };
  var oR = W.renderObelNPC;
  W.renderObelNPC = function (div) {
    var hadFocus = document.activeElement && document.activeElement.id === 'afk-tf-input';
    var r = oR.apply(this, arguments);
    try { inject(div); if (hadFocus) { var i = document.getElementById('afk-tf-input'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } } catch (e) { console.warn('[AFK-trackfind]', e); }
    return r;
  };
  try { (0, eval)('renderObelNPC = window.renderObelNPC'); } catch (e) {}
  W.__afkTrackFind = { search: search, pick: pick };
})();

}catch(e){try{console.error("[pack] afk-trackfind.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'noviceecon', name: '\u65b0\u624b\u7d93\u6fdf\uff08\u6389\u843d\u3001\u91d1\u5e63\u3001\u8ffd\u8e64\u6536\u8cbb\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6c92\u7528\u7684\u6389\u843d\u7269\u6a5f\u7387 ×0.2\uff1bLv30 \u4ee5\u4e0b\u7684\u602a\u6bcf\u6b21\u90fd\u6389\u91d1\u5e63\uff1b\u9b54\u7269\u8ffd\u8e64\u6536\u8cbb\u4f9d\u7b49\u7d1a Lv²×10\uff08\u6700\u4f4e 2,000\u3001\u6700\u9ad8 100,000\uff09' });
  if (T && !T.enabled('noviceecon')) return;
  var USELESS = { new_item_148: 1, new_item_149: 1, new_item_147: 1, new_item_145: 1, new_item_146: 1, new_item_232: 1 };
  
  
  var SUPER_SALE_PRICE = 50000;
  Object.keys(USELESS).forEach(function (id) {
    var d = DB.items[id]; if (!d) return;
    d.afkSuperSale = true;
    d.d = String(d.d || '').replace(/\uff08\u76ee\u524d\u6c92\u6709 NPC \u6536\u3001\u4e5f\u6c92\u6709\u7528\u9014\uff0c\u53ea\u80fd\u8ce3\u7d66\u5546\u5e97\uff1b\u6389\u843d\u6a5f\u7387\u5df2\u8abf\u4f4e\u3002\uff09/g, '').replace(/\u3010\u8d85\u7d1a\u8ca9\u8ce3\u7269\u54c1\u3011[^\n]*/g, '').trim();
    d.d += (d.d ? '\n' : '') + '\u3010\u8d85\u7d1a\u8ca9\u8ce3\u7269\u54c1\u3011\u6bcf\u500b\u56fa\u5b9a\u8ca9\u8ce3 50,000 \u91d1\u5e63\u3002\u53ef\u767b\u9304\u9053\u5177\u6536\u85cf\u3002';
  });
  if (typeof W.getSellPrice === 'function') {
    var oldSalePrice = W.getSellPrice;
    W.getSellPrice = function (item) { return item && USELESS[item.id] ? SUPER_SALE_PRICE : oldSalePrice.apply(this, arguments); };
  }
  if (typeof W.getItemFullName === 'function') {
    var oldItemName = W.getItemFullName;
    W.getItemFullName = function (item) {
      var name = oldItemName.apply(this, arguments);
      return item && USELESS[item.id] ? name + ' <small class="text-amber-300">\u3010\u8d85\u7d1a\u8ca9\u8ce3\u7269\u54c1\u3011</small>' : name;
    };
  }
  if (typeof W.sellItem === 'function') {
    var oldSell = W.sellItem;
    W.sellItem = function (uid, count, unitPrice) {
      var p = typeof player !== 'undefined' && player, item = p && p.inv && p.inv.find(function (x) { return x.uid === uid; });
      if (item && USELESS[item.id]) {
        count = Math.floor(Number(count));
        if (!Number.isFinite(count) || count <= 0 || !Number.isFinite(item.cnt) || item.cnt <= 0) return;
        return oldSell.call(this, uid, count, SUPER_SALE_PRICE);
      }
      return oldSell.apply(this, arguments);
    };
  }
  var CUT = 0.2, GOLD_LV = 30, TRACK_MIN = 2000, TRACK_MAX = 100000;
  var cut = 0;
  try {
    if (typeof MOB_DROPS !== 'undefined') Object.keys(MOB_DROPS).forEach(function (n) { (MOB_DROPS[n] || []).forEach(function (e) { if (USELESS[e[0]] && !e._afkCut) { e[1] = e[1] * CUT; e._afkCut = true; cut++; } }); });
  } catch (e) {}
  var oRate = W.__afkGoldRate;
  W.__afkGoldRate = function (mob) {
    var r = typeof oRate === 'function' ? oRate.apply(this, arguments) : 0.7;
    try { if (mob && !mob.boss && (Number(mob.lv) || 1) <= GOLD_LV) return 1; } catch (e) {}
    return r;
  };
  W.__afkTrackCost = function (p) { var lv = Math.max(1, Number(p && p.lv) || 1); return Math.max(TRACK_MIN, Math.min(TRACK_MAX, lv * lv * 10)); };
  W.__afkNoviceEcon = { USELESS: USELESS, SUPER_SALE_PRICE: SUPER_SALE_PRICE, CUT: CUT, GOLD_LV: GOLD_LV, cut: cut,
    trackCostText: function () { return 'Lv²×10\uff08\u6700\u4f4e ' + TRACK_MIN.toLocaleString() + '\u3001\u6700\u9ad8 ' + TRACK_MAX.toLocaleString() + '\uff09'; } };
  
  if (typeof W.renderObelNPC === 'function') {
    var oR = W.renderObelNPC;
    W.renderObelNPC = function (div) {
      var r = oR.apply(this, arguments);
      try { var c = W.__afkTrackCost(player).toLocaleString(); div.querySelectorAll('button, div').forEach(function (x) { if (x.children.length === 0 && /100,000 \u91d1\u5e63/.test(x.textContent)) x.textContent = x.textContent.replace('100,000 \u91d1\u5e63', c + ' \u91d1\u5e63\uff08Lv' + player.lv + '\uff09'); }); } catch (e) {}
      return r;
    };
  }
})();

}catch(e){try{console.error("[pack] afk-novice-econ.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'rift2', name: '\u6642\u7a7a\u88c2\u75d5\u91cd\u505a\uff08\u5e2d\u7433\u4e09\u6a21\u5f0f\uff09', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6642\u7a7a\u88c2\u75d5\u6539\u7528\u904a\u6232\u6642\u9593\uff1b\u5e2d\u7433\u4e09\u6a21\u5f0f\u4e00\u8d9f 60 \u5206\u9418\u3001\u8d8a\u5f8c\u9762\u8d8a\u96e3\uff08\u982d\u76ee 60 \u79d2\u6c92\u5012\u6703\u66b4\u8d70\u3001\u7b2c 25\uff0f45 \u5206\u9418\u56db\u9f8d\u964d\u81e8\u300150 \u5206\u9418\u8d77\u5168\u5834\u6263\u8840\uff09\uff0c\u6389\u54c0\u77f3\u7cfb\u5217\u8207\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff0c\u6490\u6eff 60 \u5206\u9418\u7d66\u7634\u9ab8·\u7834\u6750\u6599' });
  var ON = !T || T.enabled('rift2');
  var RD = W.__afkRuneData;
  if (typeof W.enterRift !== 'function' || typeof W.spawnRiftMob !== 'function' || !RD) { console.warn('[AFK-rift2] \u627e\u4e0d\u5230\u6642\u7a7a\u88c2\u75d5\uff0c\u7565\u904e'); return; }
  var S = function () { return typeof state !== 'undefined' ? state : {}; };
  
  
  
  
  var DRAGON_RE = /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u5df4\u62c9\u5361\u65af|\u6797\u5fb7\u62dc\u723e/;
  var fixStages = function () {
    try {
      if (typeof DB === 'undefined' || !DB.mobs) return;
      var g = function (n) { try { return (0, eval)('typeof ' + n + ' !== "undefined" ? ' + n + ' : null'); } catch (e) { return null; } };
      var set = g('_TRANSFORM_STAGE_IDS'), ids = g('RIFT_DRAGONS'), names = g('RIFT_DRAGON_NAMES');
      var tgt = {};
      Object.keys(DB.mobs).forEach(function (id) { var t = DB.mobs[id] && DB.mobs[id].transformTo; if (t) tgt[t] = 1; });
      if (set && set.add) Object.keys(tgt).forEach(function (id) { set.add(id); });
      if (!ids || !names) return;
      Object.keys(DB.mobs).forEach(function (id) {
        var m = DB.mobs[id]; if (!m || tgt[id] || !m.transformTo) return;
        var chain = [], cur = id, guard = 0;
        while (cur && DB.mobs[cur] && guard++ < 20) { chain.push(DB.mobs[cur].n); cur = DB.mobs[cur].transformTo; }
        if (!chain.some(function (n) { return DRAGON_RE.test(n || ''); })) return;
        if (ids.indexOf(id) < 0) ids.push(id);
        chain.forEach(function (n) { if (n && names.indexOf(n) < 0) names.push(n); });
      });
    } catch (e) { console.warn('[AFK-rift2] stages', e); }
  };
  fixStages(); W.addEventListener('load', fixStages);
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  
  
  
  
  
  
  
  var CORE_DRAGONS = ['antaras', 'fafurion', 'valakas', 'lindvior'];
  var banCache = null;
  var g0 = function (n) { try { return (0, eval)('typeof ' + n + ' !== "undefined" ? ' + n + ' : null'); } catch (e) { return null; } };
  var openMap = function (id, cat) {
    if (!id || /^afk_|^dom_tower|^town_/.test(id) || id === 'rift_battle' || id === 'training' || id === 'dream_island') return false;
    var PB = g0('PURE_BOSS_MAPS') || [], KR = g0('KING_ROOMS') || {}, AA = g0('ANTHARAS_AREA_BOSS') || {};
    if (PB.indexOf(id) >= 0 || KR[id] || AA[id] || (W.__afkNoOfflineMaps || []).indexOf(id) >= 0) return false;
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(id)) return false; } catch (e) {}
    return !!cat[id];
  };
  var riftBan = function () {
    if (banCache) return banCache;
    var ban = {}, ok = {}, cat = {};
    try {
      var MC = g0('MAP_CATEGORIES') || {};
      ['wild', 'dungeon', 'tower', 'pirate_island', 'rift'].forEach(function (c) { (MC[c] || []).forEach(function (m) { if (m && m.v) cat[m.v] = 1; }); });
      (g0('CASTLE_EXTRA') || []).forEach(function (id) { cat[id] = 1; });
      var HP = g0('HIDDEN_AREA_PARENT') || {}; Object.keys(HP).forEach(function (k) { cat[HP[k]] = 1; });
      cat.oblivion_island = 1;
      Object.keys(DB.maps || {}).forEach(function (mid) { if (openMap(mid, cat)) (DB.maps[mid] || []).forEach(function (id) { ok[id] = 1; }); });
      Object.keys(DB.mobs).forEach(function (id) { var m = DB.mobs[id]; if (m && m.boss && !ok[id] && CORE_DRAGONS.indexOf(id) < 0) ban[id] = 1; });
    } catch (e) { console.warn('[AFK-rift2] ban', e); }
    if (document.readyState === 'complete') banCache = ban;   
    return ban;
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  
  var TUNE_GD = {
    hpFrom: 20, hpRate: { sherine: 0.035, mad: 0.0525, dream: 0.0525 },   
    hpBase: { sherine: 1, mad: 1, dream: 0.15 },   
    enrageSec: 60, enrageMulti: 90, enragePct: 0.05, enrageStep: 0.05, enrageEvery: 10,   
    wallFrom: 60, wallBase: 0.004, wallStep: 0.0025,   
    clearMin: 80,
    
    
    lvFull: 60, bossHalf: 20,
    
    
    
    dmgCurve: [[0, 0.2], [63, 0.5], [70, 12], [74, 30], [80, 40]],
    
    enrageLateFrom: 0, enrageStepLate: 0.05,
    
    erodeFrom: 180, erodeStep: 0.15
  };
  
  
  var TUNE = W.__afkRift2Tune = W.__afkRift2Tune || {
    hpFrom: 15, hpRate: { sherine: 0.0533, mad: 0.0767, dream: 0.0767 },   
    hpBase: { sherine: 1, mad: 1, dream: 0.15 },
    enrageSec: 60, enrageMulti: 90, enragePct: 0.05, enrageStep: 0.05, enrageEvery: 10,
    wallFrom: 50, wallBase: 0.004, wallStep: 0.003,   
    clearMin: 60,
    lvFull: 45, bossHalf: 15,
    dmgCurve: [[0, 0.27], [40, 0.6], [47, 0.675], [50, 2], [52, 4], [55, 8], [58, 15], [60, 25]],   
    enrageCap: 0.5,   
    allyHitCap: 0.35, reviveInv: 30,   
    enrageLateFrom: 0, enrageStepLate: 0.05,
    erodeFrom: 180, erodeStep: 0.15,
    dragonWaves: [25, 45]   
  };
  var DROP = { mob: 0.01, bossLow: 0.10, bossHigh: 0.25, bossFrom: 35, box: 0.00001, relicX: 10,
    legend: 0.01, legendPct: 0.15, legendId: 'afk_rune_po_l' };   
  var SEG = { mad: [[9, 'box1'], [55, 'box2'], [1e9, 'box3']], dream: [[9, 'box1'], [35, 'box2'], [55, 'box3'], [1e9, 'fate']] };   
  
  var RELIC = { min: 9, day: 3, lv: { mad: 5, dream: 10 } };   
  
  var EARLY = { day: 3, lv: { mad: 0, dream: 0 } };   
  
  
  var GD = W.__afkGdTune = W.__afkGdTune || {
    from: 60,                      
    lvStart: 40, lvPerMin: 2.5, lvSpan: 10,   
    dropX: 10, rollN: 2,           
    p5: 0.01, p10: 0.000001,       
    s2: 0.00005, s3: 0.000001, dim: 0.0000001,   
    resEvery: 5, resStep: 50,      
    healFrom: 10, healEvery: 10, healStep: 0.1, healMax: 0.8,   
    dmgFrom: 20, dmgEvery: 20, dmgStep: 0.1, dmgMax: 0.8         
  };
  var gdOn = function () { return !!(ON && S().riftRun && S()._r2Mode === 'gd' && mapState && mapState.current === 'rift_battle'); };
  
  var gdElite = function () { try { var D = W.__afkDimRift, p = P(); return !!(D && D.canOpen && p && D.canOpen(p) === ''); } catch (e) { return false; } };
  var gdStep = function (m, from, every, step, max) { return m < from ? 0 : Math.min(max, step * (1 + Math.floor((m - from) / every))); };
  var relicDay = function () { return Math.floor((Date.now() + 8 * 3600000) / 86400000); };
  var relicUsed = function (p) { var r = p && p.afkRift2RelicDay; return r && r.d === relicDay() ? (Number(r.n) || 0) : 0; };
  var earlyUsed = function (p) { var r = p && p.afkRift2EarlyDay; return r && r.d === relicDay() ? (Number(r.n) || 0) : 0; };
  var segTxt = function (mode) {
    var sg = SEG[mode]; if (!sg) return '\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08\u968e\u6bb5\u4e00\uff09';
    var nm = { box1: '\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08\u968e\u6bb5\u4e00\uff09', box2: '\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08\u968e\u6bb5\u4e8c\uff09', box3: '\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08\u968e\u6bb5\u4e09\uff09', fate: '\u7634\u9ab8·\u7834\u6750\u6599\uff08\u96a8\u6a5f\u4e00\u7a2e\uff09' };
    var out = [], from = 0;
    sg.forEach(function (x, i) { out.push((i === sg.length - 1 ? from + ' \u5206\u4ee5\u4e0a\u6216\u5b8c\u5168\u901a\u95dc' : from + '\uff5e' + x[0] + ' \u5206') + '\uff1a' + nm[x[1]]); from = x[0]; });
    var lv = RELIC.lv[mode];
    var ev = EARLY.lv[mode];
    return out.join('\uff1b') + (ev != null ? '\uff1b\u672a\u6eff ' + RELIC.min + ' \u5206\u9418\uff08\u64a4\u96e2\u6216\u6230\u6b7b\uff09\u6539\u7d66\u96a8\u6a5f\u907a\u7269 +' + ev + '\uff08\u98fe\u54c1\u3001\u738b\u8005\u907a\u7269\u3001\u6b21\u5143\u907a\u7269\u7b49\u4e0d\u6703\u51fa\u73fe\uff1b\u6bcf\u500b\u89d2\u8272\u6bcf\u5929\u6700\u591a ' + EARLY.day + ' \u4ef6\uff0c\u760b\u72c2\u8207\u5922\u57df\u93e1\u5408\u8a08\uff1b\u8d85\u904e\u7167\u820a\u7d66\u968e\u6bb5\u4e00\uff09' : '') + (lv ? '\uff1b\u6490\u904e ' + RELIC.min + ' \u5206\u9418\u53e6\u7d66\u96a8\u6a5f\u907a\u7269 +' + lv + '\uff08\u98fe\u54c1\u3001\u738b\u8005\u907a\u7269\u3001\u6b21\u5143\u907a\u7269\u7b49\u4e0d\u6703\u51fa\u73fe\uff1b\u6bcf\u500b\u89d2\u8272\u6bcf\u5929\u6700\u591a ' + RELIC.day + ' \u4ef6\uff0c\u760b\u72c2\u8207\u5922\u57df\u93e1\u5408\u8a08\uff1b\u8d85\u904e\u6539\u7d66\u5931\u53bb\u5149\u8292\u7684\u7b26\u6587\u77f3\uff08\u968e\u6bb5\u4e00\uff09\uff09' : '');
  };
  
  var onceAt = {};
  W.__afkRiftOnce = function (key) {
    if (!rule()) return true;
    var t = S().ticks || 0, last = onceAt[key];
    if (last != null && t >= last && t - last < 10) return false;
    onceAt[key] = t; return true;
  };

  
  var modeNow = function () { var p = P(); if (!p || p.classicMode) return 'plain'; if (p.sherineMad && p.sherineDream) return 'dream'; if (p.sherineMad) return 'mad'; if (p.sherineWorld) return 'sherine'; return 'plain'; };
  var inRift = function () { return !!(S().riftRun && !S().dreamStar && mapState && mapState.current === 'rift_battle'); };   
  var rule = function () { return ON && inRift() && S()._r2Mode && S()._r2Mode !== 'plain'; };
  var minutes = function () { var s = S(); return s._r2Start == null ? 0 : Math.max(0, ((s.ticks || 0) - s._r2Start) / 600); };
  var sync = function () {
    var s = S(); if (!s.riftRun || s._r2Start == null) return;
    var now = Date.now();
    s.riftStartMs = now - ((s.ticks || 0) - s._r2Start) * 100;
    if (s._r2BossDue != null) s.riftBossDue = now + (s._r2BossDue - (s.ticks || 0)) * 100;
  };
  var oEnter = W.enterRift;
  W.enterRift = function () {
    try {
      var p0 = P();
      if (ON && p0 && !S().dreamStar && modeNow() === 'dream' && !(Number(p0.rebirth) >= 1)) {   
        logSys('<span class="text-rose-300">\u5922\u57df\u93e1\u7684\u6642\u7a7a\u88c2\u75d5\u8981\u4e00\u8f49\u4ee5\u4e0a\u624d\u80fd\u9032\u5165\u3002</span>'); return;
      }
    } catch (e) {}
    var r = oEnter.apply(this, arguments);
    afterEnter(false);
    return r;
  };
  var afterEnter = function (gd) {
    var s = S();
    if (s.riftRun) { s._riftRunKey = s.riftStartMs; s._r2Start = s.ticks || 0; s._r2BossDue = s._r2Start + 3000; s._r2World = modeNow(); s._r2Mode = gd ? 'gd' : modeNow(); s._r2Clear = false; s._r2Wall = 0; s._r2DwN = 0; s._r2Dq = null; s._r2Legend = false; s._r2GdRes = 0; s._r2GdElite = !!(gd && gdElite()); sync();
      if (gd) { try { logSys('<span class="font-bold" style="color:#f0abfc;">\ud83c\udf00 GD\u4e4b\u5b50\u7684\u671f\u5f85\uff1a\u88c2\u75d5\u5f9e\u7b2c ' + GD.from + ' \u5206\u9418\u7684\u5f37\u5ea6\u958b\u59cb\uff0c\u800c\u4e14\u4e0d\u6703\u505c\u4e0b\u4f86\u3002\u53ea\u6703\u51fa\u73fe\u982d\u76ee\uff1b\u6490\u5f97\u8d8a\u4e45\uff0c\u6389\u843d\u8d8a\u597d\u3002</span>'); } catch (e) {} try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} } }
  };
  
  W.afkGdEnter = function () {
    if (!ON) return;
    var p = P(), s = S(); if (!p || s.riftRun) return;
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked('rift_battle')) return;
    var st = p.statuses || {};
    if (st.stone > 0 || st.paralyze > 0 || st.freeze > 0 || st.stun > 0 || st.sleep > 0) { logSys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\uff08\u77f3\u5316\uff0f\u9ebb\u75fa\uff0f\u51b0\u51cd\uff0f\u6688\u7729\uff09\uff0c\u7121\u6cd5\u9032\u5165\u6642\u7a7a\u88c2\u75d5\u3002'); return; }
    var keep = { ms: p.riftRewardMs, info: p.afkRift2Reward || null };
    try { keep.rank = JSON.stringify([p.riftRank || null, p.riftRankSherine || null]); } catch (e) {}
    p._gdKeep = keep;
    s.riftRun = true; s.riftStartMs = Date.now(); s.riftBossDue = Date.now() + 300000;
    enterRiftMap();
    afterEnter(true);
    try { saveGame(); } catch (e) {}
  };
  var oSpawn = W.spawnRiftMob;
  
  var pickOk = function (boss, minLv, maxLv, ks) {
    var ban = riftBan();
    for (var k = 0; k < 40; k++) { var id = pickRiftMob(boss, minLv, maxLv, ks); if (!id) return null; if (!ban[id]) return id; }
    return null;
  };
  
  var DRAGON_NM = { antaras: '\u5b89\u5854\u745e\u65af', fafurion: '\u6cd5\u5229\u6602', lindvior: '\u6797\u5fb7\u62dc\u723e', valakas: '\u5df4\u62c9\u5361\u65af' };
  var dragonAlive = function () {
    var names = g0('RIFT_DRAGON_NAMES') || [];
    return (mapState.mobs || []).some(function (x) { return x && !x._dead && x.curHp > 0 && (CORE_DRAGONS.indexOf(x.mobId || x.id) >= 0 || names.indexOf(x.n) >= 0 || /\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u5df4\u62c9\u5361\u65af|\u6797\u5fb7\u62dc\u723e/.test(x.n || '')); });
  };
  var dragonWall = function (idx, m) {
    var s = S(), W2 = TUNE.dragonWaves || [];
    var n = Number(s._r2DwN) || 0;
    if (n < W2.length && m >= W2[n]) {
      s._r2DwN = n + 1;
      s._r2Dq = CORE_DRAGONS.filter(function (id) { return DB.mobs[id]; }).sort(function () { return Math.random() - 0.5; });
      try { logC('<span class="font-bold" style="color:#fb7185;">\u3010\u56db\u9f8d\u964d\u81e8\u3011</span>\u7b2c ' + W2[n] + ' \u5206\u9418\uff0c\u6642\u7a7a\u88c2\u958b\u4e86\u4e00\u9053\u66f4\u6df1\u7684\u53e3\u5b50\u2014\u2014\u56db\u5927\u9f8d\u8981\u4e00\u689d\u63a5\u4e00\u689d\u5730\u4f86\u4e86\u3002'); } catch (e) {}
    }
    if (!s._r2Dq || !s._r2Dq.length || dragonAlive()) return false;
    var id = s._r2Dq.shift(), base = DB.mobs[id]; if (!base) return false;
    mapState.mobs[idx] = Object.assign({}, base, { mobId: id, curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus() });
    applySherineBuff(idx);
    if (mapState.mobs[idx].hard) initHardSkin(mapState.mobs[idx]);
    applySherineGrace(idx);
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }
    if (!s.ff && typeof renderMobs === 'function') renderMobs();
    return true;
  };
  
  var spawnMine = function (idx) {
    var s = S(), t = s.ticks || 0, m = minutes(), gd = s._r2Mode === 'gd';
    var ks = gd ? (m + GD.from) * 60 * (30 / TUNE_GD.lvFull) : m * 60 * (30 / TUNE.lvFull);   
    var inc = Math.floor(ks / 30), minLv = Math.min(40, 1 + inc), maxLv = Math.min(100, 40 + inc);
    if (gd) { var L = Math.min(100, Math.floor(GD.lvStart + GD.lvPerMin * m)); minLv = Math.max(1, Math.min(L, 100 - GD.lvSpan)); maxLv = Math.min(200, L + GD.lvSpan); }
    if (!gd && dragonWall(idx, m)) return;
    var isBoss;
    if (gd) isBoss = true;   
    else if (m >= TUNE.bossHalf) isBoss = Math.random() < 0.5;
    else if (s._r2BossDue != null && t >= s._r2BossDue) { isBoss = true; s._r2BossDue = t + 3000; }
    else isBoss = false;
    var id = pickOk(isBoss, minLv, maxLv, ks) || (gd ? (pickOk(true, 1, maxLv + 20, ks) || pickOk(true, 1, 999, ks)) : pickOk(!isBoss, minLv, maxLv, ks));
    if (!id) return;
    var base = DB.mobs[id];
    mapState.mobs[idx] = Object.assign({}, base, { mobId: id, curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _magCd: {}, justHit: false, st: newMobStatus() });
    applySherineBuff(idx);
    if (mapState.mobs[idx].hard) initHardSkin(mapState.mobs[idx]);
    applySherineGrace(idx);
    if (base.boss && typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(mapState.mobs[idx]); } catch (e) {} }
    if (!s.ff && typeof renderMobs === 'function') renderMobs();
  };
  
  var dmgMult = function (m, gd) {
    var c = (gd ? TUNE_GD : TUNE).dmgCurve || []; if (!c.length) return 1;
    if (m <= c[0][0]) return c[0][1];
    for (var i = 1; i < c.length; i++) if (m <= c[i][0]) { var a = c[i - 1], b = c[i]; return a[1] + (b[1] - a[1]) * (m - a[0]) / (b[0] - a[0]); }
    var y = c[c.length - 2], z = c[c.length - 1]; return z[1] + (z[1] - y[1]) / (z[0] - y[0]) * (m - z[0]);
  };
  if (typeof W.riftDamageMult === 'function') {
    var oRDM = W.riftDamageMult;
    W.riftDamageMult = function () { try { if (rule()) { var g = S()._r2Mode === 'gd'; return dmgMult(minutes() + (g ? GD.from : 0), g); } } catch (e) {} return oRDM.apply(this, arguments); };
    try { (0, eval)('riftDamageMult = window.riftDamageMult'); } catch (e) {}
  }
  W.spawnRiftMob = function (idx) {
    sync();
    try { if (rule() && typeof pickRiftMob === 'function') { spawnMine(idx); sync(); return; } } catch (e) { console.warn('[AFK-rift2] spawn', e); }
    var s = S(), due0 = s.riftBossDue;
    var r = oSpawn.apply(this, arguments);
    if (s.riftBossDue !== due0 && s._r2Start != null) s._r2BossDue = (s.ticks || 0) + Math.round((s.riftBossDue - Date.now()) / 100);
    return r;
  };
  
  var oEnd = W.riftEndRun;
  W.riftEndRun = function () {
    var s = S(), p = P();
    if (!s.riftRun) return oEnd.apply(this, arguments);
    sync();
    var info = { mode: s.dreamStar ? 'plain' : (s._r2Mode || 'plain'), min: minutes(), clear: !!s._r2Clear, dim: (function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } })() };   
    var r = oEnd.apply(this, arguments);
    try { if (ON && p && info.mode !== 'plain' && info.mode !== 'gd') p.afkRift2Reward = info; } catch (e) {}
    if (info.mode === 'gd') {   
      try { if (p) { var kp = p._gdKeep || {}; p.riftRewardMs = kp.ms != null ? kp.ms : null; p.afkRift2Reward = kp.info || null; if (kp.rank) { try { var rk = JSON.parse(kp.rank); p.riftRank = rk[0] || undefined; p.riftRankSherine = rk[1] || undefined; } catch (e2) {} } delete p._gdKeep; var best = Number(p.afkGdBest) || 0; if (info.min > best) p.afkGdBest = Math.floor(info.min * 10) / 10; logSys('<span class="font-bold" style="color:#f0abfc;">\ud83c\udf00 GD\u4e4b\u5b50\u7684\u671f\u5f85\uff1a\u6490\u4e86 ' + Math.floor(info.min) + ' \u5206\u9418' + (info.min > best ? '\uff08\u65b0\u7d00\u9304\uff09' : '\uff08\u6700\u4e45 ' + Math.floor(best) + ' \u5206\u9418\uff09') + '\u3002\u9019\u500b\u96e3\u5ea6\u6c92\u6709\u7d50\u7b97\u734e\u52f5\u3002</span>'); } } catch (e) {}
      s._r2Mode = null; try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    }
    s._r2Start = null; s._r2BossDue = null;
    try { if (p) delete p.afkRiftLive; } catch (e) {}
    return r;
  };

  
  
  
  
  var liveOf = function () {
    var s = S(); if (!s.riftRun || s.dreamStar) return null;
    sync();
    return { v: 1, mode: s._r2Mode || 'plain', min: minutes(), clear: !!s._r2Clear, ms: Math.max(0, Date.now() - (s.riftStartMs || Date.now())), t: Date.now() };
  };
  if (typeof W.saveGame === 'function' && !W.saveGame.__afkRiftLive) {
    var oSave = W.saveGame;
    W.saveGame = function () {
      try { var p = P(), lv = liveOf(); if (p && lv) p.afkRiftLive = lv; } catch (e) {}   
      return oSave.apply(this, arguments);
    };
    W.saveGame.__afkRiftLive = true;
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }
  setInterval(function () { try { if (S().riftRun && !S().dreamStar && typeof W.saveGame === 'function') W.saveGame(); } catch (e) {} }, 60000);
  var resume = function () {
    var p = P(), s = S(); if (!p || !p.afkRiftLive || s.riftRun) return;
    var lv = p.afkRiftLive; delete p.afkRiftLive;
    if (!lv || typeof lv !== 'object' || !(lv.min >= 0)) return;
    try {
      
      s.riftRun = true; s.dreamStar = false;
      s.riftStartMs = Date.now() - Math.max(0, Number(lv.min) * 60000);
      s._r2Start = (s.ticks || 0) - Math.round(Number(lv.min) * 600);
      s._r2Mode = lv.mode || 'plain'; s._r2Clear = !!lv.clear; s._riftRunKey = s.riftStartMs;
      W.riftEndRun();
      if (typeof logSys === 'function') logSys('<span class="font-bold" style="color:#c4b5fd;">\ud83c\udf00 \u4e0a\u6b21\u5728\u6642\u7a7a\u88c2\u75d5\u88e1\u65b7\u7dda\u4e86\uff08\u6490\u4e86 ' + Math.floor(lv.min) + ' \u5206\u9418\uff09\uff0c\u5df2\u7d93\u7167\u65b7\u7dda\u524d\u7684\u6642\u9593\u7d50\u7b97\u3002\u8acb\u5230\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u300c\u9818\u53d6\u734e\u52f5\u300d\u3002</span>');
      try { setMapSelectors('town_rift'); changeMap(true); } catch (e) {}
      if (typeof W.saveGame === 'function') W.saveGame();
    } catch (e) { console.warn('[AFK-rift2] resume', e); s.riftRun = false; s._r2Start = null; }
  };
  if (typeof W.loadGame === 'function') {
    var oLoadR = W.loadGame;
    W.loadGame = function () { var r = oLoadR.apply(this, arguments); setTimeout(resume, 1500); return r; };
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  W.addEventListener('load', function () { setTimeout(resume, 4000); });
  W.__afkRiftResume = resume;

  
  var hpMult = function (mode, m, gd) { var TT = gd ? TUNE_GD : TUNE, rate = (TT.hpRate || {})[mode] || 0, base = (TT.hpBase || {})[mode] || 1; return base * (m > TT.hpFrom ? Math.exp(rate * (m - TT.hpFrom)) : 1); };
  var members = function () { var out = []; if (!player.dead) out.push(player); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) out.push(x); }); return out; };
  
  var allyInv = function (a) { return !!(a && a._r2Inv && (S().ticks || 0) < a._r2Inv); };
  W.__afkRiftAllyInv = allyInv;
  
  var shield = function (a) {
    var v = a.curHp;
    try {
      Object.defineProperty(a, 'curHp', { configurable: true, enumerable: true,
        get: function () { return v; },
        set: function (n) {
          if (allyInv(a)) { if (n < v) return; v = n; return; }
          delete a.curHp; a.curHp = n;
        } });
    } catch (e) {}
  };
  var guardAlly = function () {
    var R = W.AFK_RELIC_RUNTIME;
    if (R && typeof R.incoming === 'function' && !R.incoming.__r2Ally) {
      var oInc = R.incoming;
      R.incoming = function (actor, amount, attacker) {
        var d = oInc.apply(this, arguments);
        try {
          if (actor && actor !== player && actor._allyName != null && inRift()) {
            if (allyInv(actor)) d = 0;
            else if (attacker && attacker.boss && TUNE.allyHitCap) d = Math.min(d, Math.max(1, Math.floor((actor.mhp || 1) * TUNE.allyHitCap)));
            var st = actor._incoming || null; if (st && st.pending) st.pending.damage = d;
          }
        } catch (e) {}
        return d;
      };
      R.incoming.__r2Ally = true;
    }
    if (typeof W._reviveAllyDone === 'function' && !W._reviveAllyDone.__r2Ally) {
      var oRev = W._reviveAllyDone;
      W._reviveAllyDone = function (ally, via) {
        if (!inRift()) return oRev.apply(this, arguments);
        var oLog = W.logSys, r;
        if (typeof oLog === 'function') W.logSys = function (h) { return oLog.call(this, String(h).replace('\uff08HP 50%\uff09', '\uff08\u6eff\u8840\u30013 \u79d2\u7121\u6575\uff09')); };
        try { r = oRev.apply(this, arguments); } finally { if (typeof oLog === 'function') W.logSys = oLog; }
        if (ally && !ally._downed) { ally._r2Inv = 0; ally.curHp = ally.mhp || ally.curHp; ally._r2Inv = (S().ticks || 0) + (TUNE.reviveInv || 30); shield(ally); }
        return r;
      };
      W._reviveAllyDone.__r2Ally = true;
      try { (0, eval)('_reviveAllyDone = window._reviveAllyDone'); } catch (e) {}
    }
  };
  guardAlly(); W.addEventListener('load', function () { setTimeout(guardAlly, 3000); });
  var hurtAll = function (pct, why) {
    var dead = false;
    members().forEach(function (t) {
      if (dead) return;
      if (t !== player && allyInv(t)) return;
      var dmg = Math.max(1, Math.floor((t.mhp || 1) * pct));
      if (typeof W.__afkTrueCut === 'function') dmg = W.__afkTrueCut(t, dmg);   
      if (t === player) { player.hp -= dmg; if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); dead = true; } }
      else { t.curHp -= dmg; if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; } }
    });
    return dead;
  };
  
  
  var liveBosses = function () { return (mapState.mobs || []).filter(function (x) { return x && x.boss && !x._dead && x.curHp > 0 && x._r2; }); };
  var enrageNow = function () {
    var t = S().ticks || 0, worst = 0, who = null, stacks = 0;
    var bosses = liveBosses();
    var sec = bosses.length >= 2 ? TUNE.enrageMulti : TUNE.enrageSec;   
    bosses.forEach(function (x) {
      var age = (t - x._r2.born) / 10;
      if (age >= sec) {
        var from = Math.max(sec, x._r2.calm != null ? (x._r2.calm - x._r2.born) / 10 : 0);
        var k = Math.floor(Math.max(0, age - from) / TUNE.enrageEvery), e = TUNE.enragePct + (minutes() >= (TUNE.enrageLateFrom || 1e9) ? (TUNE.enrageStepLate || TUNE.enrageStep) : TUNE.enrageStep) * k;
        if (TUNE.enrageCap) e = Math.min(e, TUNE.enrageCap);
        if (TUNE.erodeFrom && age >= TUNE.erodeFrom) e += (TUNE.erodeStep || 0) * (1 + Math.floor((age - TUNE.erodeFrom) / TUNE.enrageEvery));
        if (e > worst) { worst = e; who = x; stacks = k; }
      }
    });
    return { pct: worst, who: who, stacks: stacks };
  };
  var calm = function () {
    if (!rule()) return 0;
    var t = S().ticks || 0, n = 0;
    liveBosses().forEach(function (x) { x._r2.calm = t; n++; });
    lastLog.enrage = null;
    return n;
  };
  var logC = function (h) { try { if (!S().ff) logCombat(h, 'enemy'); } catch (e) {} };
  var lastLog = {};
  var step = function () {
    var s = S(); if (!rule()) return;
    var m = minutes(), mode = s._r2Mode, t = s.ticks || 0, gd = mode === 'gd';
    if (gd) { mode = s._r2World && s._r2World !== 'plain' ? s._r2World : 'sherine'; m += GD.from; }   
    
    if (gd) { var rs = Math.floor((m - GD.from) / GD.resEvery); if (rs !== s._r2GdRes) { s._r2GdRes = rs; try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {} if (rs > 0) logC('<span class="font-bold" style="color:#f0abfc;">\u3010\u6642\u7a7a\u8150\u8755\u3011</span>\u4e94\u5c6c\u6027\u6297\u6027 \u2212' + (rs * GD.resStep) + '\u3002'); } }
    
    if (!gd && m >= TUNE.clearMin) {
      s._r2Clear = true;
      try { logSys('<span class="font-bold" style="color:#fde68a;">\ud83c\udf00 \u4f60\u5728\u6642\u7a7a\u88c2\u75d5\u6490\u6eff\u4e86 ' + TUNE.clearMin + ' \u5206\u9418\u2014\u2014\u88c2\u75d5\u5728\u4f60\u9762\u524d\u9589\u5408\uff08\u5b8c\u5168\u901a\u95dc\uff09\u3002</span>'); } catch (e) {}
      try { W.riftEndRun(); setMapSelectors('town_rift'); changeMap(true); saveGame(); } catch (e) { console.warn('[AFK-rift2] clear', e); }
      return;
    }
    
    var k = hpMult(mode, m, gd);
    (mapState.mobs || []).forEach(function (x) {
      if (!x || x._r2 || x._dead) return;
      x._r2 = { born: t };
      if (k !== 1) { x.hp = Math.max(1, Math.floor(x.hp * k)); x.curHp = Math.max(1, Math.floor((x.curHp || x.hp) * k)); if (x.curHp > x.hp) x.curHp = x.hp; }
    });
    if (t % 10) return;
    
    var en = enrageNow(), worst = en.pct, who = en.who;
    if (worst > 0) {
      if (lastLog.enrage !== who) { lastLog.enrage = who; logC('<span class="font-bold" style="color:#f472b6;">\u3010\u6642\u7a7a\u66b4\u8d70\u3011</span>' + esc(who.n) + ' \u62d6\u5f97\u592a\u4e45\uff0c\u626d\u66f2\u7684\u6642\u7a7a\u958b\u59cb\u6495\u88c2\u5168\u968a\uff08\u6bcf\u79d2\u6700\u5927 HP ' + Math.round(worst * 100) + '%\uff0c\u8d8a\u62d6\u8d8a\u91cd\uff09\u3002'); }
      if (hurtAll(worst, '\u6642\u7a7a\u66b4\u8d70')) return;
    }
    
    var TW = gd ? TUNE_GD : TUNE;
    if (m >= TW.wallFrom) {
      var w = TW.wallBase + TW.wallStep * Math.floor(m - TW.wallFrom);
      if (s._r2Wall !== Math.floor(m)) { s._r2Wall = Math.floor(m); logC('<span class="font-bold" style="color:#c084fc;">\u3010\u88c2\u75d5\u5d29\u584c\u3011</span>\u6642\u7a7a\u6b63\u5728\u5d29\u843d\uff0c\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP ' + (Math.round(w * 1000) / 10) + '%\u3002'); }
      if (hurtAll(w, '\u88c2\u75d5\u5d29\u584c')) return;
    }
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      sync();
      var r = oTick.apply(this, arguments);
      try { step(); } catch (e) { console.warn('[AFK-rift2] tick', e); }
      return r;
    };
  }

  
  
  
  
  
  var oldestBoss = function () { var b = null; liveBosses().forEach(function (x) { if (!b || x._r2.born < b._r2.born) b = x; }); return b; };
  if (typeof W.getTarget === 'function') {
    var oGT = W.getTarget;
    W.getTarget = function () {
      var t = oGT.apply(this, arguments);
      try {
        if (rule()) {
          var f = oldestBoss();
          if (f && f !== t) { var i = mapState.mobs.indexOf(f); if (i >= 0) { mapState.targetIdx = i; if (!S().ff && typeof renderMobs === 'function') renderMobs(); return f; } }
        }
      } catch (e) {}
      return t;
    };
    try { (0, eval)('getTarget = window.getTarget'); } catch (e) {}
  }

  
  W.__afkRiftDrop = function (itemId, pct, mob) {
    if (!rule()) return null;
    var d = DB.items[itemId], gd = S()._r2Mode === 'gd', x = gd && S()._r2GdElite ? GD.dropX : 1;   
    var q = (d && d.relic ? pct * DROP.relicX : pct) * x;
    if (gd && d && d.relic) {   
      for (var i = 0; i < GD.rollN; i++) if (Math.random() < q / 100) gdRelic(itemId, mob);
      return 0;
    }
    return q;   
  };
  ['partyDropRate', '__afkRelicDropMult'].forEach(function (fn) {
    if (typeof W[fn] !== 'function') return;
    var o = W[fn];
    W[fn] = function (x) { if (rule()) return fn === 'partyDropRate' ? x : 1; return o.apply(this, arguments); };
  });
  
  var gdRelic = function (itemId, mob) {
    var R = W.__afkRelicPlus, r = Math.random(), n = r < GD.p10 ? 10 : (r < GD.p10 + GD.p5 ? 5 : 0), id = itemId;
    try { if (DB.items[itemId] && DB.items[itemId].type === 'acc') n = 0; } catch (e) {}   
    if (n && R && R.makeId) {
      try { var d = DB.items[itemId]; n = Math.min(n, d && d.type === 'acc' ? 10 : 15); var fx = null;
        if (n >= R.fxAt(itemId)) { var ds = R.donorsFor(itemId); fx = ds.length ? ds[Math.floor(Math.random() * ds.length)] : null; }
        var nid = R.makeId(itemId, n, fx); if (R.ensure(nid)) { R.remember && R.remember(nid); id = nid; } } catch (e) { id = itemId; }
    }
    gainItem(id, 1, true, true);
    try { logSys('<span class="text-amber-300 font-bold">\u2726 \u6975\u7a00\u6709\uff01' + esc(mob && mob.n || '\u982d\u76ee') + ' \u7559\u4e0b\u4e86 ' + DB.items[id].n + '\u3002</span>'); } catch (e) {}
  };
  
  var gdRune = function (star) {
    var pool = (RD.list || []).filter(function (r) { return RD.starOk(r) && DB.items[RD.starId(r.id, star)]; });
    if (!pool.length) return null;
    return RD.starId(pool[Math.floor(Math.random() * pool.length)].id, star);
  };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = mapState.mobs ? mapState.mobs[idx] : null, on = rule(), mode = S()._r2Mode, mm = minutes(), gd = mode === 'gd';
      if (gd) { mode = S()._r2World && S()._r2World !== 'plain' ? S()._r2World : 'sherine'; mm += GD.from; }
      var r = oKill.apply(this, arguments);
      try {
        if (on && m && m._dead && !m._r2Paid) {
          m._r2Paid = true;
          
          var stage = { sherine: 1, mad: 2, dream: 3 }[mode] || 0, tiers = ['sherine', 'mad', 'dream'].slice(0, stage), lv = m.lv || 0;
          var rate = !m.boss ? DROP.mob : (mm >= DROP.bossFrom ? 1 : (lv >= 60 ? DROP.bossHigh : DROP.bossLow));
          tiers.forEach(function (k) { if (RD.DUST[k] && Math.random() < rate) gainItem(RD.DUST[k], 1, true, true); });
          var S0 = S();
          if (!gd && mode === 'sherine' && mm < TUNE.clearMin * DROP.legendPct && !S0._r2Legend && DB.items[DROP.legendId] && Math.random() < DROP.legend) {
            S0._r2Legend = true; gainItem(DROP.legendId, 1, true, true);
            try { logSys('<span class="text-amber-300 font-bold">\u2726 \u50b3\u8aaa\uff01' + esc(m.n) + ' \u7684\u6b98\u5f71\u88e1\u6389\u51fa\u4e86 ' + DB.items[DROP.legendId].n + '\u3002</span>'); } catch (e) {}
          }
          for (var bi = 0; bi < (gd ? GD.rollN : 1); bi++)   
            for (var bs = stage; m.boss && bs > 0; bs--) if (Math.random() < DROP.box * (gd && S()._r2GdElite ? GD.dropX : 1)) { gainItem(RD.BOX[bs], 1, true, true); try { logSys('<span class="text-amber-300 font-bold">\u2726 \u6975\u7a00\u6709\uff01' + esc(m.n) + ' \u7559\u4e0b\u4e86 ' + DB.items[RD.BOX[bs]].n + '\u3002</span>'); } catch (e) {} }
          if (gd && m.boss) {   
            var gx = [[GD.s2, function () { return gdRune(2); }], [GD.s3, function () { return gdRune(3); }], [GD.dim, function () { return DB.items.afk_rune_dim ? 'afk_rune_dim' : null; }]];
            gx.forEach(function (g) { if (Math.random() < g[0]) { var gid = g[1](); if (gid && DB.items[gid]) { gainItem(gid, 1, true, true); try { logSys('<span class="font-bold" style="color:#f0abfc;">\u2726 \u50b3\u8aaa\uff01' + esc(m.n) + ' \u7684\u6b98\u5f71\u88e1\u6389\u51fa\u4e86 ' + DB.items[gid].n + '\u3002</span>'); } catch (e) {} } } });
          }
        }
      } catch (e) { console.warn('[AFK-rift2] drop', e); }
      return r;
    };
  }

  
  
  
  
  var ORIG_RELIC = 'relic_amp_staff relic_ancient_spider_claw relic_ant_incubessence relic_ant_pincer relic_apprentice_wand relic_armadillo_helm relic_armor_spareblade relic_arrowfur_cloak relic_aruba_haste relic_ash_fist relic_ashwarrior_flamesword relic_avenger_crossbow relic_axetaurus_brutalaxe relic_bara_eye relic_bara_wing relic_bat_wing relic_bear_fur relic_beheading_scythe relic_beholder_gaze relic_bk_lance relic_black_gale relic_blackmage_pants relic_blackmane_coat relic_blacktiger_whip relic_blood_ritual_dagger relic_bloodknight_dual relic_bombflower_core relic_bone_bow relic_broken_halfhelm relic_burden_gauntlet relic_burning_love relic_cat_paw relic_caveman_webbing relic_cerberus_horn relic_cerberus_pin relic_cerberus_wand relic_charm_heart relic_cockatrice_gaze relic_cold_blueflame relic_collie_fur relic_corpse_needle relic_corrosive_jelly_skin relic_crab_claw relic_croc_fang relic_croc_leather relic_croc_soul relic_croc_tshirt relic_cross_tombshield relic_crusher_hammer relic_cyclops_dollsuit relic_dark_manaball relic_dark_metal_club relic_darkelf_chainsword relic_darkelf_grindblade relic_darkelf_shootglove relic_darkremnant_boots relic_darkscorpion_pincers relic_darkspirit_shroud relic_darkthief_claw relic_deadgeneral_greatsword relic_death_leaf relic_deepfish_skin relic_doberman_fang relic_doro_vitality relic_dragonturtle_shell relic_drake_pawprint relic_dream_flamesoul relic_dream_mushroom_soul relic_dullahan_ember relic_dwarf_chainmail relic_dwarf_sheet relic_earth_barrier relic_earthfang_core relic_earthking_resist relic_earthshatter_sword relic_elastic_rib relic_elder_obsidian_orb relic_elder_thunder relic_elmo_spear relic_elmore_greatsword relic_endless_nightmare relic_ent_bark relic_eto_wand relic_eto_whip relic_evillizard_eye relic_executor_axe relic_executor_skewer relic_eye_crystal relic_fearless_charge relic_fighter_armor relic_fighter_axe relic_fire_barrier relic_fire_hide relic_fireegg_orb relic_firefang_ember relic_fireking_blast relic_flame_avatar relic_flame_baphomet_armor relic_flame_dk_sword relic_flamearcher_bracer relic_flamemage_robe relic_follower_cloak relic_forgotten_sniperbow relic_forgotten_spear relic_frost_avatar relic_frost_stone_shield relic_frostdeath_breath relic_gale_fistblade relic_gatekeeper_boots relic_general_swordguard relic_ghoul_fang relic_ghoul_visage relic_giant_clubfrag relic_giant_throwstone relic_giant_toothpick relic_giantant_antenna relic_giantant_eye relic_gladiator_scimitar relic_gnomeearth_tshirt relic_goat_demon_feet relic_goblin_blade relic_golem_fist relic_golem_lifemark relic_green_imp_nail relic_gremlin_club relic_griffin_claw relic_griffin_feather relic_guard_pike relic_guard_roughgloves relic_guard_spear relic_guard_towershield relic_guardian_greatsword relic_guardian_riddle relic_handy_quiver relic_harvey_claw relic_healer_wand relic_hellfire_hammer relic_hermitcrab_shell relic_high_lizard_armguard relic_hobgoblin_grinder relic_husky_bone relic_icefang_armguard relic_icefield_pick relic_icestone_maul relic_iron_stone_shield relic_jack_sling relic_kaira_fang relic_kaira_hood relic_kangaroo_gloves relic_kasta_hump relic_killerbee_sting relic_kurt_shield relic_lamia_tailscale relic_lava_fists relic_lava_nozzle relic_lightbeam_wand relic_lining_chainshirt relic_lizard_scale relic_lizard_shield relic_lizard_tongue relic_lizardlord_crown relic_lizardman_cleaver relic_lycan_swiftlegs relic_mage_dagger relic_mageblade_knife relic_magic_resist_shirt relic_maid_gift relic_mana_array_boots relic_mana_spring_boots relic_mandra_spirit relic_marksman_corset relic_maze_demon_glare relic_medusa_stinger relic_metalshell_shin relic_militia_armor relic_mini_darkelf relic_minotaur_flail relic_modded_crossbow relic_monia_sandals relic_monkey_staff relic_monsterhand_skin relic_moonhowl_helm relic_morph_blade relic_mud_idol relic_mud_jar relic_mushroom_cap relic_mutant_lamia_scale relic_myriad_avatar relic_necro_book relic_ocean_orb relic_ogi_greataxe relic_ogre_mawashi relic_ohm_heavyarmor relic_ohm_hidepants relic_ohm_maul relic_orc_butcher relic_orc_cleaver relic_orc_gloves relic_orc_lid relic_orc_loincloth relic_orc_nail relic_orc_pole relic_orcarcher_bow relic_orcmage_cloth relic_pan_staff relic_panda_eyes relic_paper_cloak relic_parrot_beak relic_petrify_essence relic_pirate_bandana relic_pirate_dual relic_pirate_scimitar relic_poison_vial relic_powder_arrow relic_priest_gloves relic_priest_hood relic_priest_robe relic_priest_sandals relic_raccoon_leaf relic_ratman_skewer relic_reaper_scythe relic_red_wraith relic_redimp_nail relic_remnant_barrier relic_roach_shell relic_rockmage_secret relic_scarab_nest relic_scarab_shin relic_scorch_greatsword relic_scorpion_sting relic_scout_scope relic_seawater_shirt relic_serpent_fang relic_serrated_fangs relic_shadow_stinger relic_shapeshifter_underwear relic_shark_teeth relic_sharpshooter_bow relic_shepherd_boots relic_silent_venom relic_ska_armguard relic_ska_soul relic_sky_god_avatar relic_slave_shirt relic_soldier_medal relic_soldierant_carapace relic_soulreaper_dual relic_sparta_grudge relic_sparto_shard relic_sphinx_black_wing relic_spider_claw relic_spider_queen_footprints relic_sr_akaoni_pants relic_sr_aooni_shirt relic_sr_asura_arm relic_sr_gasha_skull relic_sr_kama_blade relic_sr_kappa_plate relic_sr_kettle_lid relic_sr_kettle_maul relic_sr_kyuubi_wand relic_sr_nue_tail relic_sr_old_umbrella relic_sr_tengu_fan relic_sr_ushioni_horn relic_stalker_chest relic_starfish_arm relic_steel_bulwark relic_steelmonk_staff relic_strong_femur relic_succubus_queen_kiss relic_succubus_temptation relic_succubus_wand relic_summon_cloth relic_summoner_whip relic_swordsman_underwear relic_tamer_dogclub relic_tamer_petarm relic_teo_footprint relic_teo_hammer relic_thorn_curse relic_thorn_needle relic_thunder_crown relic_tiger_fur relic_treasured_carrot relic_troll_belly relic_true_dragonslayer relic_ungoliant_plate relic_unsealed_baphomet_wand relic_venom_avatar relic_venom_fang relic_veteran_greatsword relic_veteran_lizard_gauntlet relic_warlock_grimoire relic_warrior_blackblade relic_water_barrier relic_water_orb relic_waterfang_tear relic_waterking_caress relic_watersprite_string relic_weathered_obelisk relic_weathered_skull relic_werewolf_mace relic_whirlwind_xbow relic_whiteant_shell relic_whitetiger_coat relic_wild_mane_coat relic_wind_barrier relic_windfang_breeze relic_windking_roar relic_wing_chaos_blades relic_wisp_remnant relic_wolf_shawl relic_wornout_underwear relic_yeti_fist relic_yeti_foot relic_yuka_blowdart relic_yuka_quiver relic_zombie_shin wpn_uncursed_emperor_blade'.split(' ');
  var randomRelic = function (lv) {
    var R = W.__afkRelicPlus; if (!R) return null;
    var pool = ORIG_RELIC.filter(function (id) { var d = DB.items[id]; return d && d.relic && !d.wbRelic && !d.gxRelic && !d.bossRelicKey && !d.gmOnly && (d.type === 'wpn' || d.type === 'arm') && R.kindOk && R.kindOk(d); });       
    if (!pool.length) return null;
    var base = pool[Math.floor(Math.random() * pool.length)], d = DB.items[base];
    var n = Math.min(lv, d.type === 'acc' ? 10 : 15), fx = null;
    if (n >= R.fxAt(base)) { var ds = R.donorsFor(base); fx = ds.length ? ds[Math.floor(Math.random() * ds.length)] : null; }
    var id = R.makeId(base, n, fx); if (!R.ensure(id)) return null; R.remember(id);
    return id;
  };
  var giveFate = function () { var k = ['sherine', 'mad', 'dream'][Math.floor(Math.random() * 3)], c = RD.CLEAR[k]; gainItem(c[0], c[1], true, true); return DB.items[c[0]].n + ' ×' + c[1]; };
  var reward = function (info) {
    var got = [], add = function (id, n) { if (!id || !DB.items[id]) return; gainItem(id, n || 1, true, true); got.push('<span class="' + (DB.items[id].c || '') + '">' + DB.items[id].n + '</span>' + ((n || 1) > 1 ? ' ×' + n : '')); };
    var m = info.min, mode = info.mode, kind = 'box1';
    if (mode === 'mad' || mode === 'dream') { var seg = SEG[mode], k = info.clear ? 1e9 - 1 : m; for (var i = 0; i < seg.length; i++) if (k < seg[i][0]) { kind = seg[i][1]; break; } }
    var early = EARLY.lv[mode] != null && !info.clear && m < RELIC.min, pe = P(), eid = null;
    if (early && pe && earlyUsed(pe) < EARLY.day) { eid = randomRelic(EARLY.lv[mode]); if (eid) pe.afkRift2EarlyDay = { d: relicDay(), n: earlyUsed(pe) + 1 }; }
    if (eid) add(eid);
    else if (kind === 'fate') got.push(giveFate());
    else add(RD.BOX[Number(kind.slice(3))]);
    if (RELIC.lv[mode] && (info.clear || m >= RELIC.min)) {
      var p = P();
      if (p && relicUsed(p) < RELIC.day) {
        var rid = randomRelic(RELIC.lv[mode]);
        if (rid) { add(rid); p.afkRift2RelicDay = { d: relicDay(), n: relicUsed(p) + 1 }; }
      } else add(RD.BOX[1]);
    }
    if (info.clear && RD.CLEAR[mode]) { var ks = ['sherine', 'mad', 'dream']; ks.slice(0, ks.indexOf(mode) + 1).reverse().forEach(function (k) { add(RD.CLEAR[k][0], RD.CLEAR[k][1]); }); }   
    return got;
  };
  if (typeof W.claimRiftReward === 'function') {
    var oClaim = W.claimRiftReward;
    W.claimRiftReward = function () {
      var p = P(), info = p && p.afkRift2Reward;
      if (!ON || !info || p.riftRewardMs == null) return oClaim.apply(this, arguments);
      var got = reward(info);
      p.riftRewardMs = null; p.afkRift2Reward = null;
      var MN = { sherine: '\u5e2d\u7433', mad: '\u760b\u72c2\u5e2d\u7433', dream: '\u5922\u57df\u93e1\u5e2d\u7433' };
      try { logSys('<span class="text-amber-300 font-bold">\ud83c\udf81 \u6642\u7a7a\u88c2\u75d5\u734e\u52f5\uff08' + (info.dim ? '\u6b21\u5143\u88c2\u7e2b' : MN[info.mode]) + '\u6a21\u5f0f\uff0c\u505c\u7559 ' + Math.floor(info.min) + ' \u5206' + (info.clear ? '\uff0c\u5b8c\u5168\u901a\u95dc' : '') + '\uff09\uff1a</span>' + (got.length ? got.join('\u3001') : '\u9019\u6b21\u4ec0\u9ebc\u4e5f\u6c92\u6709\u51dd\u805a\u51fa\u4f86') + '\u3002'); } catch (e) {}
      try { saveGame(); } catch (e) {}
      var c = document.getElementById('interaction-content'); if (c && typeof W.renderRiftEntrance === 'function') { c.innerHTML = ''; W.renderRiftEntrance(c); }
      try { updateUI(); } catch (e) {}
    };
  }
  if (typeof W.renderRiftEntrance === 'function') {
    var oRender = W.renderRiftEntrance;
    W.renderRiftEntrance = function (container) {
      var r = oRender.apply(this, arguments);
      try {
        if (!ON || !container) return r;
        var mode = modeNow(); if (mode === 'plain') return r;
        var MN = { sherine: '\u5e2d\u7433', mad: '\u760b\u72c2\u5e2d\u7433', dream: '\u5922\u57df\u93e1\u5e2d\u7433' };
        var rw = segTxt(mode);
        var cl = RD.CLEAR[mode];
        var div = document.createElement('div');
        div.className = 'bg-slate-900/70 border border-violet-700 rounded-lg p-3 text-sm leading-relaxed text-slate-200';
        var dimNow = false; try { dimNow = !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) {}   
        div.innerHTML = '<div class="font-bold text-violet-300 mb-1">\u76ee\u524d\uff1a' + (dimNow ? '\u6b21\u5143\u88c2\u7e2b' : MN[mode]) + '\u6a21\u5f0f</div>'
          + '<div class="text-xs text-slate-400">\u898f\u5247\u3001\u96e3\u5ea6\u3001\u6389\u843d\u8207\u7d50\u7b97\u8acb\u770b <a href="javascript:void(0)" class="underline text-sky-300" onclick="window.AFK_WIKI_API&&AFK_WIKI_API.goto({tab:\'rift\'})">\ud83d\udcda \u5c0f\u767e\u79d1\u300c\u6642\u7a7a\u88c2\u75d5\u300d</a></div>';   
        (container.firstElementChild || container).appendChild(div);
      } catch (e) {}
      return r;
    };
  }
  W.__afkRift2 = { segTxt: segTxt, RELIC: RELIC, relicUsed: relicUsed, EARLY: EARLY, earlyUsed: earlyUsed, TUNE: TUNE, DROP: DROP, SEG: SEG, minutes: minutes, modeNow: modeNow, rule: rule, reward: reward, hpMult: hpMult, dmgMult: dmgMult, fixStages: fixStages, riftBan: riftBan, enrage: enrageNow, calm: calm, oldestBoss: oldestBoss };
  console.log('[AFK-rift2] \u5df2\u555f\u7528\uff1a\u6642\u7a7a\u88c2\u75d5\u6539\u7528\u904a\u6232\u6642\u9593' + (ON ? '\uff0b\u5e2d\u7433\u4e09\u6a21\u5f0f\u65b0\u898f\u5247' : ''));
})();

}catch(e){try{console.error("[pack] afk-rift2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
