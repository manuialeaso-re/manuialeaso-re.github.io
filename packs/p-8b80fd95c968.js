 
;try{ 


(function () {
  'use strict';
  if (typeof DB === 'undefined' || typeof window.recomputeStats !== 'function' || typeof window.getItemFullName !== 'function') { console.warn('[AFK-affix-plus] 缺少核心函式，略過'); return; }
  var W = window, T = W.AFK_TOGGLES;
  
  if (T && T.register) T.register({ id: 'affixplus', name: '祝福／遠古三階與龍紋師', desc: '祝福與遠古系各分三階（打到時 5% 第二階、1% 第三階）、祝福／遠古只能打怪產生；燃柳村龍紋師艾格尼絲賦予不屈者意志、龍的印記／傷痕、神樹者的讚禮、闇龍的抵抗者與祝福賦予卷軸', group: '遊戲玩法' });
  var ON = !T || T.enabled('affixplus');
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var cnt = function (it) { return it && it.cnt == null ? 1 : Math.max(0, Math.floor(Number(it && it.cnt) || 0)); };

  
  var BLESS = { 2: { n: '昇華的祝福', c: '#fbbf24' }, 3: { n: '至高的祝福', c: '#fde047' } };
  
  var ANC_T = { 1: { p: '' }, 2: { p: '覺醒的', st: 'font-weight:700;' }, 3: { p: '創世的', st: 'font-weight:800;text-shadow:0 0 6px currentColor,0 0 10px currentColor;' } };
  var ANC_ST = {
    wpn: { ancient: [['額外傷害', 2], ['魔法傷害', 1]], eternal: [['額外傷害', 4]], immortal: [['額外命中', 4]], primordial: [['魔法傷害', 2]] },
    arm: { ancient: [['傷害減免', 2]], eternal: [['防禦(AC)', -2]], immortal: [['迴避(ER)', 2]], primordial: [['魔防(MR)', 4]] },
    acc: { ancient: [['傷害減免', 1], ['魔防(MR)', 1]], eternal: [['額外傷害', 1], ['防禦(AC)', -1]], immortal: [['額外傷害', 1], ['額外命中', 1]], primordial: [['魔防(MR)', 2], ['額外魔法點數', 2]] }
  };
  var ancTxt = function (slot, v, L) { return ((ANC_ST[slot] || {})[v] || []).map(function (x) { var n = x[1] * L; return x[0] + (n < 0 ? '' : '+') + n; }).join('，'); };
  var ancCls = function (a) { try { return typeof ancColorClass === 'function' ? ancColorClass(a) : 'c-ancient'; } catch (e) { return 'c-ancient'; } };
  var WILL = {
    royal: { n: '不屈者意志(王族)', s: '不屈・王族', d: 'AC −3、魔防 +5、額外命中 +2、HP 自然恢復 +5', lore: '「王冠可以被奪走，王者的背影不會。」——被反王肯恩奪去王座、仍舉起旗幟的亞丁王子', st: { ac: -3, mr: 5, extraHit: 2, hpR: 5 } },
    knight: { n: '不屈者意志(騎士)', s: '不屈・騎士', d: '近距離傷害 +3、AC −2、傷害減免 +2', lore: '「斷了的劍還能握，斷了的誓言就什麼都不剩。」——肯特城最後一名守城騎士', st: { meleeDmg: 3, ac: -2, dr: 2 } },
    elf: { n: '不屈者意志(妖精)', s: '不屈・妖精', d: '遠距離傷害 +3、遠距離命中 +3、MP 自然恢復 +3', lore: '「只要世界樹還有一片葉子，妖精的弓弦就不會鬆。」——妖精森林的守望者', st: { rangedDmg: 3, rangedHit: 3, mpR: 3 } },
    mage: { n: '不屈者意志(法師)', s: '不屈・法師', d: '魔法傷害 +3、額外魔法點數 +3、MP 自然恢復 +5', lore: '「咒文會被打斷，意志不會。」——象牙塔最後一位沒有逃走的魔法師', st: { magicDmg: 3, extraMp: 3, mpR: 5 } },
    dark: { n: '不屈者意志(黑暗妖精)', s: '不屈・黑妖', d: '近距離爆擊 +2%、額外傷害 +2、迴避 +2', lore: '「被放逐到黑暗裡的人，最懂得怎麼在黑暗裡活下去。」——沉默洞穴的暗殺者', st: { meleeCrit: 2, extraDmg: 2, er: 2 } },
    dragon: { n: '不屈者意志(龍騎士)', s: '不屈・龍騎', d: '額外傷害 +2、傷害減免 +2、火／水／風／地屬性抗性各 +5', lore: '「我們的血裡流著龍。龍不會跪。」——貝希摩斯的龍騎士', st: { extraDmg: 2, dr: 2, resFire: 5, resWater: 5, resWind: 5, resEarth: 5 } },
    illusion: { n: '不屈者意志(幻術士)', s: '不屈・幻術', d: '魔法傷害 +2、魔法命中 +3、額外魔法點數 +2', lore: '「幻象會碎，看穿幻象的眼睛不會。」——希培利亞的幻術師', st: { magicDmg: 2, magicHit: 3, extraMp: 2 } },
    warrior: { n: '不屈者意志(戰士)', s: '不屈・戰士', d: '額外傷害 +3、額外命中 +3、傷害減免 +3', lore: '「倒下的次數，只要比站起來的次數少一次就夠了。」——在說話之島的沙灘上醒來無數次的戰士', st: { extraDmg: 3, extraHit: 3, dr: 3 } }
  };
  var DRAGON = {
    earth: { n: '地龍', dn: '安塔瑞斯', re: /安塔瑞斯/, c: '#fcd34d', key: 'antharas' },
    water: { n: '水龍', dn: '法利昂', re: /法利昂/, c: '#7dd3fc', key: 'fafurion' },
    fire: { n: '火龍', dn: '巴拉卡斯', re: /巴拉卡斯/, c: '#fb923c', key: 'valakas' },
    wind: { n: '風龍', dn: '林德拜爾', re: /林德拜爾/, c: '#86efac', key: 'lindvior' }
  };
  var ELES = ['earth', 'water', 'fire', 'wind'];
  var RES = { resFire: '火', resWater: '水', resWind: '風', resEarth: '地', resNone: '無' };
  var RES_KEYS = Object.keys(RES);
  var SHARD = 'afk_dmark_shard', STONE = 'afk_dmark_stone', DRES = 'afk_dres_shard';
  var PARTS = ['heart', 'claw', 'eye', 'fang', 'flesh', 'bone', 'blood', 'scale'];
  var partIds = function (e) { return PARTS.map(function (x) { return 'mat_' + DRAGON[e].key + '_' + x; }); };
  var COST = { stone: 20, mark: 1, scar: 1, star: 20, starMax: 3, starPct: 5, tree: 5, dres: 100, will: 1, asc: 5, supreme: 10, supremeShard: 5, hidden: 100 };
  W.__afkAffixPlus = { on: ON, BLESS: BLESS, ANC_T: ANC_T, WILL: WILL, DRAGON: DRAGON, COST: COST, ancTxt: ancTxt };

  
  var ITEMS = {
    afk_dmark_stone: { n: '龍的印記石', c: 'text-amber-200', img: 'assets/icons/items/受封印 地龍之魔眼.png', d: '二十個龍印碎片壓成的石頭，裡面四條龍的氣息還在互相撕咬。在燃柳村龍紋師艾格尼絲那裡為武器刻上「龍的印記」或為盾牌／盔甲留下「龍的傷痕」，每次 1 顆、龍是隨機的，可以一直洗到想要的那條。' },
    afk_dmark_shard: { n: '龍印碎片', c: 'text-yellow-300', img: 'assets/icons/items/龍之鑽石.png', d: '同一條龍的心、爪、眼、牙、肉、骨、血、鱗湊成一套，在燃柳村龍紋師艾格尼絲那裡換成 1 個碎片。20 個壓成 1 顆龍的印記石；也是至高的祝福的材料。' },
    afk_dres_shard: { n: '闇龍的抵抗者意志傳承碎片', c: 'text-violet-300', img: 'assets/icons/items/黑暗妖精的靈魂水晶.png', d: '曾經對抗闇龍哈爾巴斯、最後在夢中死去的人們留下的意志。只在席琳夢域鏡掉落（一般怪 0.1%、頭目必掉 1 個）。100 個可在燃柳村龍紋師艾格尼絲那裡為防具賦予「闇龍的抵抗者」（無屬性抗性 +10）。' }
  };
  
  
  var BSCR = { wpn: { src: 'scroll_weapon_b', n: '武器', img: 'assets/icons/items/祝福的 對武器施法的卷軸.png' }, arm: { src: 'scroll_armor_b', n: '防具', img: 'assets/icons/items/祝福的 對盔甲施法的卷軸.png' } };
  var BCOST = { 1: 100, 2: 500, 3: 800 }, BTIER = { 1: '一階', 2: '二階', 3: '三階' }, BNAME = { 1: '祝福的', 2: '昇華的祝福', 3: '至高的祝福' };
  var bsId = function (k, lv) { return 'afk_bless_' + k + '_' + lv; };
  ['wpn', 'arm'].forEach(function (k) {
    [1, 2, 3].forEach(function (lv) {
      ITEMS[bsId(k, lv)] = { n: BSCR[k].n + '祝福賦予卷軸（' + BTIER[lv] + '）', c: lv === 3 ? 'text-yellow-200' : lv === 2 ? 'text-amber-300' : 'text-yellow-400', img: BSCR[k].img,
        d: '龍紋師艾格尼絲把 ' + BCOST[lv] + ' 張「祝福的 對' + (k === 'wpn' ? '武器' : '盔甲') + '施法的卷軸」重新抄寫成的卷軸。交給她，可以讓一件' + BSCR[k].n + '帶上「' + BNAME[lv] + '」（祝福效果 ×' + lv + '）；只能往上升。' };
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
      W.logSys = function (h) { if (String(h).indexOf('寶物受到祝福') >= 0) return; return oLog.apply(this, arguments); };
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
  var ancBase = function (a) { return ({ eternal: '永恆', immortal: '不朽', primordial: '太初' })[ancKey(a)] || '遠古'; };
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
              if (bl > 1) { it.blessLv = bl; info.blessLv = bl; sys('<span class="c-sherine font-bold">✦✦ ' + esc(nm) + ' 帶著「' + BLESS[bl].n + '」！（祝福效果 ×' + bl + '）✦✦</span>'); }
              if (al > 1) { it.ancLv = al; info.ancLv = al; sys('<span class="c-sherine font-bold">✦✦ ' + esc(nm) + ' 帶著「' + ancTierName(it.anc, al) + '」！（遠古效果 ×' + al + '）✦✦</span>'); }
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
          if (dream && !(typeof state !== 'undefined' && state._afkFinal) && !(m.race === '建築' && m.noAutoTeleport) && !m._dreamStar) {   
            var k = m.boss ? 1 : (Math.random() < 0.001 ? 1 : 0);
            if (k) { gainItem(DRES, k, true); if (m.boss) sys('<span class="text-violet-300">' + esc(m.n) + ' 身上飄出 1 個闇龍的抵抗者意志傳承碎片。</span>'); }
          }
        }
      } catch (e) { console.warn('[AFK-affix-plus] drop', e); }
      return r;
    };
  }

  
  var tags = function (it) {
    var t = [];
    if (it.will && WILL[it.will]) t.push('<span style="color:#fca5a5;">〔' + WILL[it.will].s + '〕</span>');
    var sv = function (n) { n = stars(n); return n ? '★'.repeat(n) : ''; };
    if (it.dmark && DRAGON[it.dmark]) t.push('<span style="color:' + DRAGON[it.dmark].c + ';">〔' + DRAGON[it.dmark].n + '印記' + sv(it.dmarkStar) + '〕</span>');
    if (it.dscar) t.push('<span style="color:' + (DRAGON[it.dscar] ? DRAGON[it.dscar].c : '#e2e8f0') + ';">〔' + (DRAGON[it.dscar] ? DRAGON[it.dscar].n : '龍') + '傷痕' + sv(it.dscarStar) + '〕</span>');
    if (it.tree && it.tree.length) t.push('<span style="color:#86efac;">〔神樹・' + it.tree.map(function (k) { return RES[k]; }).join('') + '〕</span>');
    if (it.dres) t.push('<span style="color:#c4b5fd;">〔闇龍抵抗〕</span>');
    return t.join('');
  };
  var oName = W.getItemFullName;
  W.getItemFullName = function (item) {
    var h = oName.apply(this, arguments);
    try {
      if (!item || !ON) return h;
      if (item.bless === true && BLESS[item.blessLv]) h = h.replace('祝福的 </span>', BLESS[item.blessLv].n + ' </span>').replace('class="c-blessed">' + BLESS[item.blessLv].n, 'class="c-blessed" style="color:' + BLESS[item.blessLv].c + ';text-shadow:0 0 6px #b45309;">' + BLESS[item.blessLv].n);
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
          var bt = d.type === 'wpn' ? '額外傷害+' + L + '，額外魔法點數+' + (2 * L) + '，額外命中+' + L : (acc ? '防禦(AC)-' + L + '，魔防(MR)+' + L : '防禦(AC)-' + L + '，傷害減免+' + L);
          h = h.replace(/<span class="text-yellow-400">祝福的：[^<]*<\/span>/, '<span style="color:' + BLESS[L].c + ';font-weight:bold;">' + BLESS[L].n + '（祝福效果 ×' + L + '）：' + bt + '</span>');
        }
        if (item.anc && item.ancLv > 1 && ANC_T[item.ancLv]) {
          var AL = item.ancLv, ak = d.type === 'wpn' ? 'wpn' : (isAccSlot(d) ? 'acc' : 'arm'), acl = ancCls(item.anc), anm = ancBase(item.anc);
          var at0 = '<span class="' + acl + '">' + anm + '：', i0 = h.indexOf(at0);
          if (i0 >= 0) { var i1 = h.indexOf('</span>', i0); if (i1 > i0) h = h.slice(0, i0) + '<span class="' + acl + '" style="' + ANC_T[AL].st + '">' + ancTierName(item.anc, AL) + '（遠古效果 ×' + AL + '）：' + ancTxt(ak, ancKey(item.anc), AL) + '</span>' + h.slice(i1 + 7); }
        }
        var add = [];
        if (item.will && WILL[item.will]) add.push('<span style="color:#fca5a5;font-weight:bold;">' + WILL[item.will].n + '：' + WILL[item.will].d + '</span><br><span class="afk-lore">' + WILL[item.will].lore + '</span>');
        if (item.dmark && DRAGON[item.dmark]) add.push('<span style="color:' + DRAGON[item.dmark].c + ';font-weight:bold;">龍的印記（' + DRAGON[item.dmark].n + (stars(item.dmarkStar) ? '・' + stars(item.dmarkStar) + ' 星' : '') + '）：對' + DRAGON[item.dmark].dn + '（含各階型態）傷害 +' + (50 + COST.starPct * stars(item.dmarkStar)) + '%（左右手只有一把生效，主手優先）</span>');
        if (item.dscar) add.push('<span style="color:#e2e8f0;font-weight:bold;">龍的傷痕（' + (DRAGON[item.dscar] ? DRAGON[item.dscar].n : '四龍') + (stars(item.dscarStar) ? '・' + stars(item.dscarStar) + ' 星' : '') + '）：受到' + (DRAGON[item.dscar] ? DRAGON[item.dscar].dn + '（含各階型態）' : '四龍') + '的傷害 −' + (50 + COST.starPct * stars(item.dscarStar)) + '%</span>');
        if (item.dmarkHidden) add.push('<span style="color:#f472b6;font-weight:bold;">龍印的執念：副本頭目傷害 +50%</span>');
        if (item.dscarHidden) add.push('<span style="color:#f472b6;font-weight:bold;">龍痕的執念：受到四龍的傷害再 −50%</span>');
        if (item.tree && item.tree.length) add.push('<span style="color:#86efac;font-weight:bold;">神樹者的讚禮：' + item.tree.map(function (k) { return RES[k] + '屬性抗性 +10'; }).join('、') + '</span>');
        if (item.dres) add.push('<span style="color:#c4b5fd;font-weight:bold;">闇龍的抵抗者：無屬性抗性 +10</span>');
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

  
  var SLOT_N = { wpn: '主手', offwpn: '副手', shield: '盾牌', armor: '盔甲', helm: '頭盔', cloak: '斗篷', tshirt: 'T恤', gloves: '手套', boots: '長靴', shin: '脛甲', amulet: '項鍊', belt: '腰帶', ring1: '戒指1', ring2: '戒指2', ring3: '戒指3', ring4: '戒指4', ear1: '耳環1', ear2: '耳環2' };
  var candidates = function (kind) {
    var p = P(), out = [], f = KIND[kind]; if (!p || !f) return out;
    eqList(p).forEach(function (x) { var d = DB.items[x[1].id]; if (f(d, x[1])) out.push({ ref: 'eq:' + x[0], it: x[1], d: d, where: '裝備中' + (SLOT_N[x[0]] ? '・' + SLOT_N[x[0]] : '') }); });
    p.inv.forEach(function (it) { var d = it && DB.items[it.id]; if (f(d, it) && !it.lock) out.push({ ref: 'inv:' + it.uid, it: it, d: d, where: '背包' }); });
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
      if (total < 1) return '需要同一條龍的心、爪、眼、牙、肉、骨、血、鱗各 1 個。';
      var got = 0;
      sets.forEach(function (x) { var k = all ? x.n : Math.min(x.n, 1 - got); if (k > 0) { partIds(x.e).forEach(function (id) { takeId(id, k); }); got += k; } });
      gainItem(SHARD, got, true);
      done('<span class="text-yellow-300 font-bold">八樣龍的遺骸在艾格尼絲手中化成 ' + got + ' 個龍印碎片。</span>'); return null;
    },
    stone: function (all) {
      var n = Math.floor(have(SHARD) / COST.stone); if (!all) n = Math.min(n, 1);
      if (n < 1) return '需要 ' + COST.stone + ' 個龍印碎片。';
      takeId(SHARD, n * COST.stone); gainItem(STONE, n, true);
      done('<span class="text-amber-200 font-bold">' + (n * COST.stone) + ' 個龍印碎片壓成了 ' + n + ' 顆龍的印記石。</span>'); return null;
    },
    mark: function (ref) {
      if (have(STONE) < COST.mark) return '需要 1 顆龍的印記石。';
      var DC = window.__afkDiaCost, dm = DC && DC.check(DC.COST.dmark); if (dm) return '賦予要' + DC.txt(DC.COST.dmark) + '：' + dm + '。';   
      var p = P(), probe = ref && ref.indexOf('eq:') === 0 ? ref.slice(3) : null;
      if (probe === 'wpn' && p.eq.offwpn && p.eq.offwpn.dmark) return '副手武器已經有龍的印記；左右手只能有一把。';
      if (probe === 'offwpn' && p.eq.wpn && p.eq.wpn.dmark) return '主手武器已經有龍的印記；左右手只能有一把。';
      if (!refKind(ref, 'weapon')) return '只能賦予武器。';
      var x = resolveRef(ref); if (!x) return '找不到這件武器。';
      takeId(STONE, COST.mark); if (DC) DC.pay(DC.COST.dmark);
      var ele = ELES[Math.floor(Math.random() * ELES.length)];
      x.it.dmark = ele; x.it.dmarkN = (Number(x.it.dmarkN) || 0) + 1;
      var msg = '<span class="font-bold" style="color:' + DRAGON[ele].c + ';">「' + esc(plain(x.it)) + '」刻上了' + DRAGON[ele].n + '的印記：對' + DRAGON[ele].dn + '傷害 +50%。</span>';
      if (x.it.dmarkN > COST.hidden && !x.it.dmarkHidden) { x.it.dmarkHidden = true; msg += '<span class="font-bold" style="color:#f472b6;">印記被刻了太多次，四條龍的執念滲進了刀身——副本頭目傷害 +50%。</span>'; }
      done(msg); return null;
    },
    scar: function (ref) {
      if (have(STONE) < COST.scar) return '需要 1 顆龍的印記石。';
      var DC = window.__afkDiaCost, dm = DC && DC.check(DC.COST.dmark); if (dm) return '賦予要' + DC.txt(DC.COST.dmark) + '：' + dm + '。';   
      if (!refKind(ref, 'scar')) return '只能賦予盾牌、盔甲。';
      var x = resolveRef(ref); if (!x) return '找不到這件裝備。';
      takeId(STONE, COST.scar); if (DC) DC.pay(DC.COST.dmark);
      var ele = ELES[Math.floor(Math.random() * ELES.length)];
      x.it.dscar = ele; x.it.dscarN = (Number(x.it.dscarN) || 0) + 1;
      var msg = '<span class="font-bold" style="color:' + DRAGON[ele].c + ';">「' + esc(plain(x.it)) + '」留下了' + DRAGON[ele].n + '的傷痕：受到' + DRAGON[ele].dn + '的傷害 −50%。</span>';
      if (x.it.dscarN > COST.hidden && !x.it.dscarHidden) { x.it.dscarHidden = true; msg += '<span class="font-bold" style="color:#f472b6;">傷痕疊了太多層，這件防具記住了四條龍的爪痕——受到四龍的傷害再 −50%。</span>'; }
      done(msg); return null;
    },
    star: function (ref, kind) {
      var p = P(), x0 = ref && ref.indexOf('eq:') === 0 ? p.eq[ref.slice(3)] : p.inv.find(function (z) { return z && z.uid === String(ref || '').slice(4); });
      var key = kind === 'scar' ? 'dscar' : 'dmark', sk = key + 'Star', nm = kind === 'scar' ? '龍的傷痕' : '龍的印記';
      if (!x0 || !x0[key]) return '這件裝備還沒有' + nm + '。';
      if (stars(x0[sk]) >= COST.starMax) return nm + '已經是 ' + COST.starMax + ' 星。';
      if (have(STONE) < COST.star) return '升星需要 ' + COST.star + ' 顆龍的印記石。';
      var x = resolveRef(ref); if (!x) return '找不到這件裝備。';
      takeId(STONE, COST.star); x.it[sk] = stars(x.it[sk]) + 1;
      done('<span class="font-bold text-amber-200">「' + esc(plain(x.it)) + '」的' + nm + '升到 ' + x.it[sk] + ' 星（效果 ' + (kind === 'scar' ? '−' : '+') + (50 + COST.starPct * x.it[sk]) + '%）。</span>'); return null;
    },
    tree: function (ref) {
      if (diaHave() < COST.tree) return '需要 ' + COST.tree + ' 張怪物鑽石卡（已登錄鑽石卡的怪物卡、未上鎖）。';
      if (!refKind(ref, 'any')) return '這件不能賦予。';
      var x = resolveRef(ref); if (!x) return '找不到這件裝備。';
      takeDia(COST.tree);
      var pool = RES_KEYS.slice(), a = pool.splice(Math.floor(Math.random() * pool.length), 1)[0], b = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      x.it.tree = [a, b];
      done('<span class="font-bold" style="color:#86efac;">神樹的葉子落在「' + esc(plain(x.it)) + '」上：' + RES[a] + '、' + RES[b] + '屬性抗性各 +10。</span>'); return null;
    },
    dres: function (ref) {
      if (have(DRES) < COST.dres) return '需要 ' + COST.dres + ' 個闇龍的抵抗者意志傳承碎片。';
      if (!refKind(ref, 'armor')) return '只能賦予防具。';
      var x = resolveRef(ref); if (!x) return '找不到這件防具。';
      if (x.it.dres) return '這件已經有闇龍的抵抗者了。';
      takeId(DRES, COST.dres); x.it.dres = true;
      done('<span class="font-bold" style="color:#c4b5fd;">一百個抵抗者的意志沉進「' + esc(plain(x.it)) + '」：無屬性抗性 +10。</span>'); return null;
    },
    will: function (ref, kind) {
      var p = P();
      if (!Object.prototype.hasOwnProperty.call(WILL, kind)) return '請選擇意志。';   
      if (!refKind(ref, 'weapon')) return '只能賦予武器。';
      if (!willOk(p)) return sealed(p) ? '封印輪迴光環封住了你的意志，無法賦予。' : '需要已經轉生，或能進入席琳夢域鏡（Lv80）。';
      var x = resolveRef(ref); if (!x) return '找不到這件武器。';
      var f = fates(); if (!f.length && fatePull()) f = fates(); if (!f.length) return '需要 1 顆不屈的命運（任何職業都可以；背包或倉庫）。';
      var it = f[0]; it.cnt = cnt(it) - 1; p.inv = p.inv.filter(function (z) { return cnt(z) > 0; });
      x.it.will = kind;
      done('<span class="font-bold" style="color:#fca5a5;">不屈的命運碎裂，「' + esc(plain(x.it)) + '」承接了' + WILL[kind].n + '：' + WILL[kind].d + '。</span>'); return null;
    },
    blessEx: function (k, lv) {
      var c = BSCR[k], need = BCOST[lv]; if (!c || !need) return '請選擇卷軸。';
      if (have(c.src) < need) return '需要 ' + need + ' 張「' + DB.items[c.src].n + '」（未上鎖、放在背包）。';
      takeId(c.src, need); gainItem(bsId(k, lv), 1, true, true);
      done('<span class="font-bold" style="color:#fde68a;">' + need + ' 張祝福的卷軸在艾格尼絲筆下合成一張「' + DB.items[bsId(k, lv)].n + '」。</span>'); return null;
    },
    bless: function (ref, lv) {
      var p = P(), x0 = ref && ref.indexOf('eq:') === 0 ? p.eq[ref.slice(3)] : p.inv.find(function (z) { return z && z.uid === String(ref || '').slice(4); });
      var d = x0 && DB.items[x0.id]; if (!d) return '先選一件裝備。';
      var k = d.type === 'wpn' ? 'wpn' : (d.type === 'arm' && !isAccSlot(d) ? 'arm' : null);
      if (!k || !KIND.any(d)) return '飾品不能用卷軸賦予祝福（只能打怪取得）。';
      if (x0.bless === 'cursed') return '詛咒的裝備要先到象牙塔找碧恩解除詛咒。';
      var cur = x0.bless === true ? (x0.blessLv > 1 ? x0.blessLv : 1) : 0;
      if (lv <= cur) return '這件已經是「' + BNAME[cur] + '」，只能用更高階的卷軸。';
      if (have(bsId(k, lv)) < 1) return '需要 1 張「' + DB.items[bsId(k, lv)].n + '」。';
      var x = resolveRef(ref); if (!x) return '找不到這件裝備。';
      takeId(bsId(k, lv), 1);
      x.it.bless = true; if (lv > 1) x.it.blessLv = lv; else delete x.it.blessLv;
      done('<span class="font-bold" style="color:' + (BLESS[lv] ? BLESS[lv].c : '#facc15') + ';">祝福的光落在「' + esc(plain(x.it)) + '」上——' + BNAME[lv] + '（祝福效果 ×' + lv + '）。</span>'); return null;
    }
  };
  W.__afkAffixPlus.act = ACT;
  W.__afkAffixPlus.blessScroll = { id: bsId, cost: BCOST, src: BSCR };
  W.__afkAffixPlus.markOf = markOf; W.__afkAffixPlus.hasScar = hasScar; W.__afkAffixPlus.partIds = partIds; W.__afkAffixPlus.dragonOf = dragonOf; W.__afkAffixPlus.willOk = willOk;

  
  
  var NPC_ID = 'npc_dragon_engraver', NPC_N = '艾格尼絲';
  try {
    var town = DB.towns && DB.towns.town_gludio;
    if (ON && town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; })) {
      town.npcs.push({ id: NPC_ID, n: NPC_N, title: '龍紋賦予', type: 'dragonaffix', d: '光龍奧拉奇里亞的龍人族後裔，龍紋師。她能把龍的力量、神樹的祝福與不屈者的意志刻進裝備裡。' });
      if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '920';
    }
  } catch (e) {}
  var ICON = { shard: DB.items[SHARD] && DB.items[SHARD].img, stone: DB.items[STONE] && DB.items[STONE].img, dres: DB.items[DRES] && DB.items[DRES].img, dia: 'assets/icons/items/鑽石卡.png', tree: 'assets/icons/items/精靈水晶(世界樹的呼喚).png', fate: 'assets/icons/items/不屈的命運.png' };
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
  var feeTxt = function () { var DC = window.__afkDiaCost; if (!DC) return ''; var d = DC.COST.dmark, h = DC.have(), ok = h.dia >= d && h.gold >= DC.goldOf(d); return '<span class="ax-req"><span class="' + (ok ? 'ok' : 'no') + '">💎 ' + d.toLocaleString() + '＋金幣 ' + DC.goldOf(d).toLocaleString() + '</span></span>'; };
  var feeOk = function () { var DC = window.__afkDiaCost; return !DC || !DC.check(DC.COST.dmark); };
  var reqTxt = function (have, need, label) { return '<span class="ax-req"><span class="' + (have >= need ? 'ok' : 'no') + '">' + have.toLocaleString() + '</span>/' + need.toLocaleString() + ' ' + label + '</span>'; };
  var SLOT_KIND = { all: '全部', weapon: '武器', armor: '防具', acc: '飾品' };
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
    if (it.bless === true) { var bl = it.blessLv > 1 ? it.blessLv : 1; L.push('<span style="color:' + (BLESS[bl] ? BLESS[bl].c : '#facc15') + ';">' + (BLESS[bl] ? BLESS[bl].n : '祝福的') + '（×' + bl + '）</span>'); }
    else if (it.bless === 'cursed') L.push('<span class="c-cursed">詛咒的</span>');
    if (it.anc) { var al = it.ancLv > 1 ? it.ancLv : 1; L.push('<span class="' + ancCls(it.anc) + '">' + ancTierName(it.anc, al) + '（×' + al + '）：' + ancTxt(k, ancKey(it.anc), al) + '</span>'); }
    if (it.will && WILL[it.will]) L.push('<span style="color:#fca5a5;">' + WILL[it.will].n + '：' + WILL[it.will].d + '</span>');
    if (it.dmark && DRAGON[it.dmark]) L.push('<span style="color:' + DRAGON[it.dmark].c + ';">龍的印記（' + DRAGON[it.dmark].n + (stars(it.dmarkStar) ? '・' + stars(it.dmarkStar) + ' 星' : '') + '）：對' + DRAGON[it.dmark].dn + '傷害 +' + (50 + COST.starPct * stars(it.dmarkStar)) + '%</span>');
    if (it.dscar) L.push('<span style="color:' + (DRAGON[it.dscar] ? DRAGON[it.dscar].c : '#e2e8f0') + ';">龍的傷痕（' + (DRAGON[it.dscar] ? DRAGON[it.dscar].n : '四龍') + (stars(it.dscarStar) ? '・' + stars(it.dscarStar) + ' 星' : '') + '）：受到的傷害 −' + (50 + COST.starPct * stars(it.dscarStar)) + '%</span>');
    if (it.tree && it.tree.length) L.push('<span style="color:#86efac;">神樹者的讚禮：' + it.tree.map(function (r) { return RES[r] + '抗 +10'; }).join('、') + '</span>');
    if (it.dres) L.push('<span style="color:#c4b5fd;">闇龍的抵抗者：無屬性抗性 +10</span>');
    (W.__afkAxLines || []).forEach(function (f) { try { var r = f(it, d); if (r) L.push(r); } catch (e) {} });
    return L;
  };
  
  var services = function (p, x) {
    var sh = have(SHARD), st = have(STONE), dc = diaHave(), dr = have(DRES), fc = fateTotal();
    var d = x && x.d, it = x && x.it;
    var isW = !!(d && KIND.weapon(d)), isScar = !!(d && KIND.scar(d)), isArm = !!(d && KIND.armor(d)), any = !!(d && KIND.any(d));
    var noSel = '先在上面選一件裝備';
    var setN = ELES.map(function (e) { return { e: e, n: Math.min.apply(Math, partIds(e).map(have)) }; });
    var sets = setN.reduce(function (n, z) { return n + z.n; }, 0);
    var otherMark = function () { if (!x || x.ref.indexOf('eq:') !== 0) return ''; var k = x.ref.slice(3); if (k === 'wpn' && p.eq.offwpn && p.eq.offwpn.dmark) return '副手已經有龍的印記（左右手只能有一把）'; if (k === 'offwpn' && p.eq.wpn && p.eq.wpn.dmark) return '主手已經有龍的印記（左右手只能有一把）'; return ''; };
    return [
      { key: 'exchange', ico: icoTag(ICON.shard, ' data-tip-id="' + SHARD + '"'), name: '龍印碎片', color: '#fde047',
        desc: '同一條龍的心、爪、眼、牙、肉、骨、血、鱗各 1 個湊成一套，換 1 個龍印碎片（四大龍副本掉落）。',
        note: '可湊成的整套：' + setN.map(function (z) { return '<span style="color:' + DRAGON[z.e].c + ';">' + DRAGON[z.e].dn + ' ' + z.n + '</span>'; }).join('、'),
        req: reqTxt(sets, 1, '套龍的材料'), btns: [['exchange', '換 1 個', sets >= 1], ['exchangeAll', '全部換', sets >= 1]] },
      { key: 'stone', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '龍的印記石', color: '#fde68a',
        desc: COST.stone + ' 個龍印碎片壓成 1 顆。刻印記、留傷痕、升星都用它。',
        req: reqTxt(sh, COST.stone, '龍印碎片'), btns: [['stone', '壓 1 顆', sh >= COST.stone], ['stoneAll', '全部壓', sh >= COST.stone]] },
      { key: 'mark', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '龍的印記（武器）', color: '#fbbf24',
        desc: '隨機四龍之一：對地龍安塔瑞斯／水龍法利昂／火龍巴拉卡斯／風龍林德拜爾（含各階型態）傷害 +50%。可以一直洗到想要的龍；左右手只能有一把生效。',
        req: reqTxt(st, COST.mark, '龍的印記石') + feeTxt(), why: !x ? noSel : !isW ? '只能刻在武器上' : otherMark(), btns: [['mark', it && it.dmark ? '重洗印記' : '刻上印記', st >= COST.mark && feeOk()]] },
      { key: 'markStar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '印記升星', color: '#fbbf24',
        desc: COST.star + ' 顆印記石升 1 星，最高 ' + COST.starMax + ' 星，每星再 +' + COST.starPct + '%（+55／60／65%）；洗龍不影響星數。',
        req: reqTxt(st, COST.star, '龍的印記石'), why: !x ? noSel : !(it && it.dmark) ? '這件還沒有龍的印記' : stars(it.dmarkStar) >= COST.starMax ? '已經 ' + COST.starMax + ' 星' : '', btns: [['markStar', '升 1 星', st >= COST.star]] },
      { key: 'scar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '龍的傷痕（盾牌、盔甲）', color: '#e2e8f0',
        desc: '隨機四龍之一：受到該龍（含各階型態）的傷害 −50%，玩家、傭兵都有效。可以一直洗。',
        req: reqTxt(st, COST.scar, '龍的印記石') + feeTxt(), why: !x ? noSel : !isScar ? '只能留在盾牌或盔甲上' : '', btns: [['scar', it && it.dscar ? '重洗傷痕' : '留下傷痕', st >= COST.scar && feeOk()]] },
      { key: 'scarStar', ico: icoTag(ICON.stone, ' data-tip-id="' + STONE + '"'), name: '傷痕升星', color: '#e2e8f0',
        desc: COST.star + ' 顆印記石升 1 星，最高 ' + COST.starMax + ' 星，每星再 −' + COST.starPct + '%（−55／60／65%）；洗龍不影響星數。',
        req: reqTxt(st, COST.star, '龍的印記石'), why: !x ? noSel : !(it && it.dscar) ? '這件還沒有龍的傷痕' : stars(it.dscarStar) >= COST.starMax ? '已經 ' + COST.starMax + ' 星' : '', btns: [['scarStar', '升 1 星', st >= COST.star]] },
      { key: 'tree', ico: icoTag(ICON.tree), name: '神樹者的讚禮（全身）', color: '#86efac',
        desc: '五種抗性（火、水、風、地、無）隨機兩種各 +10；再次賦予會重洗。',
        req: reqTxt(dc, COST.tree, '怪物鑽石卡'), note: '已登錄鑽石卡、未上鎖的怪物卡都能用。', why: !x ? noSel : !any ? '這件不能賦予' : '', btns: [['tree', it && it.tree ? '重洗讚禮' : '賦予讚禮', dc >= COST.tree]] },
      { key: 'dres', ico: icoTag(ICON.dres, ' data-tip-id="' + DRES + '"'), name: '闇龍的抵抗者（防具）', color: '#c4b5fd',
        desc: '無屬性抗性 +10。碎片只在席琳夢域鏡掉落：一般怪 0.1%、頭目必掉 1 個。',
        req: reqTxt(dr, COST.dres, '闇龍的抵抗者意志傳承碎片'), why: !x ? noSel : !isArm ? '只能賦予防具（不含飾品）' : it.dres ? '這件已經有了' : '', btns: [['dres', '傳承意志', dr >= COST.dres]] },
      { key: 'blessExW', ico: icoTag(BSCR.wpn.img, ' data-tip-id="' + BSCR.wpn.src + '"'), name: '武器祝福賦予卷軸', color: '#fde047',
        desc: '用「祝福的 對武器施法的卷軸」兌換：一階 ' + BCOST[1] + ' 張、二階 ' + BCOST[2] + ' 張、三階 ' + BCOST[3] + ' 張。',
        note: '持有：' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + have(bsId('wpn', l)); }).join('、'),
        req: reqTxt(have(BSCR.wpn.src), BCOST[1], '祝福的 對武器施法的卷軸'), btns: [1, 2, 3].map(function (l) { return ['blessEx:wpn:' + l, '換' + BTIER[l], have(BSCR.wpn.src) >= BCOST[l]]; }) },
      { key: 'blessExA', ico: icoTag(BSCR.arm.img, ' data-tip-id="' + BSCR.arm.src + '"'), name: '防具祝福賦予卷軸', color: '#fde047',
        desc: '用「祝福的 對盔甲施法的卷軸」兌換：一階 ' + BCOST[1] + ' 張、二階 ' + BCOST[2] + ' 張、三階 ' + BCOST[3] + ' 張。',
        note: '持有：' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + have(bsId('arm', l)); }).join('、'),
        req: reqTxt(have(BSCR.arm.src), BCOST[1], '祝福的 對盔甲施法的卷軸'), btns: [1, 2, 3].map(function (l) { return ['blessEx:arm:' + l, '換' + BTIER[l], have(BSCR.arm.src) >= BCOST[l]]; }) },
      (function () {
        var bk = d ? (d.type === 'wpn' ? 'wpn' : (d.type === 'arm' && !isAccSlot(d) ? 'arm' : null)) : null;
        var cur = it && it.bless === true ? (it.blessLv > 1 ? it.blessLv : 1) : 0;
        var hv = function (l) { return bk ? have(bsId(bk, l)) : 0; };
        return { key: 'blessApply', ico: icoTag(BSCR[bk || 'wpn'].img), name: '賦予祝福（武器、防具）', color: '#facc15',
          desc: '用祝福賦予卷軸讓選中的裝備帶上祝福：一階＝祝福的（×1）、二階＝昇華的祝福（×2）、三階＝至高的祝福（×3）。只能往上升；武器用武器卷軸、防具用防具卷軸。',
          note: bk ? '你有' + BSCR[bk].n + '卷軸：' + [1, 2, 3].map(function (l) { return BTIER[l] + ' ' + hv(l); }).join('、') : '',
          req: bk ? reqTxt(hv(1) + hv(2) + hv(3), 1, BSCR[bk].n + '祝福賦予卷軸') : '<span class="ax-req">需要祝福賦予卷軸</span>',
          why: !x ? noSel : !bk ? '飾品不能用卷軸賦予祝福（只能打怪取得）' : it.bless === 'cursed' ? '詛咒的裝備要先到象牙塔找碧恩解除詛咒' : cur >= 3 ? '已經是至高的祝福' : '',
          btns: [1, 2, 3].map(function (l) { return ['bless:' + l, '用' + BTIER[l], hv(l) >= 1 && l > cur]; }) };
      })(),
      { key: 'will', ico: icoTag(ICON.fate), name: '不屈者意志（武器）', color: '#fca5a5',
        desc: '八職業八種，可選任一種；再次賦予會換掉舊的。限一轉以上、或能進入席琳夢域鏡（Lv80）的角色。',
        note: Object.keys(WILL).map(function (k) { return '<span style="color:#fca5a5;">' + WILL[k].s + '</span>：' + WILL[k].d; }).join('<br>'),
        req: reqTxt(fc, COST.will, '不屈的命運（任何職業）'), why: !willOk(p) ? (sealed(p) ? '封印輪迴光環封住了你的意志' : '需要已經轉生，或能進入席琳夢域鏡（Lv80）') : !x ? noSel : !isW ? '只能賦予武器' : '',
        pick: '<select id="afk-ax-will-kind" aria-label="選擇意志">' + Object.keys(WILL).map(function (k) { return '<option value="' + k + '"' + (k === (it && it.will) || (!(it && it.will) && k === p.cls) ? ' selected' : '') + '>' + WILL[k].s + '</option>'; }).join('') + '</select>',
        btns: [['will', '賦予意志', fc >= COST.will]] }
    ].concat((W.__afkAxExtra || []).map(function (f) { try { return f(p, x, AXH); } catch (e) { return null; } }).filter(Boolean));
  };
  var NEED_ITEM = { mark: 1, markStar: 1, scar: 1, scarStar: 1, tree: 1, dres: 1, will: 1, blessApply: 1 };
  var renderPanel = function (box) {
    var p = P(); if (!box || !p) return;
    var x = selOf(); if (!x) ui.sel = '';
    var mats = [[SHARD, have(SHARD)], [STONE, have(STONE)], [DRES, have(DRES)]];
    var h = '<p class="ax-lore">「龍留下的每一道痕跡都還記得牠們的力量。把裝備交給我，我替你把它刻進去。」——龍紋師 ' + NPC_N + '</p>'
      + '<div class="ax-mats">'
      + mats.map(function (m) { return '<div class="ax-mat">' + itemIco(m[0], true) + '<span>' + esc(DB.items[m[0]].n) + ' <b>' + m[1].toLocaleString() + '</b></span></div>'; }).join('')
      + '<div class="ax-mat">' + icoTag(ICON.dia, '', true) + '<span>怪物鑽石卡 <b>' + diaHave().toLocaleString() + '</b></span></div>'
      + '<div class="ax-mat">' + icoTag(ICON.fate, '', true) + '<span>不屈的命運 <b>' + fateTotal().toLocaleString() + '</b></span></div>'
      + '</div>'
      + '<div class="ax-h">① 選擇裝備</div>'
      + '<div class="ax-filter">' + Object.keys(SLOT_KIND).map(function (k) { return '<button type="button" data-axf="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + SLOT_KIND[k] + '</button>'; }).join('')
      + '<input id="afk-ax-q" type="search" placeholder="搜尋裝備名稱" aria-label="搜尋裝備名稱" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    var all = listAll(), lim = PAGE * (1 + ui.more), list = all.slice(0, lim);
    h += '<div class="ax-list">' + (list.length ? list.map(function (c) {
      var tags = affixLines(c.it, c.d).length;
      return '<div class="ax-eq' + (c.ref === ui.sel ? ' on' : '') + '" data-axsel="' + esc(c.ref) + '">' + eqIco(c)
        + '<div style="min-width:0"><div>' + fullName(c.it) + '</div><div class="ax-where">' + esc(c.where) + (tags ? '　・已有 ' + tags + ' 種詞綴' : '') + '</div></div></div>';
    }).join('') + (all.length > lim ? '<div class="ax-eq ax-where" data-axmore="1" style="justify-content:center;color:#fde68a">還有 ' + (all.length - lim).toLocaleString() + ' 件，點這裡多顯示 ' + PAGE + ' 件，或用搜尋縮小範圍</div>' : '') : '<div class="ax-eq ax-where">沒有符合的裝備（上鎖的物品不會列出）。</div>') + '</div>';
    if (x) {
      var L = affixLines(x.it, x.d);
      h += '<div class="ax-h">已選擇</div><div class="ax-sel">' + eqIco(x) + '<div style="min-width:0"><div>' + fullName(x.it) + '</div><div class="ax-where">' + esc(x.where) + '</div>'
        + (L.length ? '<ul>' + L.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '<div class="ax-note">目前沒有詞綴。</div>') + '</div></div>';
    }
    h += '<div class="ax-err" id="afk-ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + ui.msg + '</div>';
    h += '<div class="ax-h">② 賦予與升級</div>';
    services(p, x).forEach(function (s) {
      var blocked = !!s.why;
      h += '<div class="ax-row' + (blocked && NEED_ITEM[s.key] ? ' off' : '') + '"><div class="ax-main">' + s.ico
        + '<div style="min-width:0"><div class="ax-name" style="color:' + s.color + ';">' + s.name + '</div>'
        + '<div class="ax-desc">' + s.desc + '</div>'
        + (s.note ? '<div class="ax-note">' + s.note + '</div>' : '')
        + '<div>' + s.req + (s.why ? '　<span class="no" style="font-size:12px">' + esc(s.why) + '</span>' : '') + '</div></div></div>'
        + '<div class="ax-act">' + (s.pick || '') + s.btns.map(function (b) { return '<button type="button" data-ax="' + b[0] + '"' + (b[2] && !blocked ? '' : ' disabled') + '>' + b[1] + '</button>'; }).join('') + '</div></div>';
    });
    h += '<div class="ax-note">賦予成功率都是 100%。武器、防具的祝福可以用祝福賦予卷軸在這裡賦予；飾品的祝福只能打怪取得。遠古系的三個階段（原名／' + ANC_T[2].p + '／' + ANC_T[3].p + '）只能打怪取得（席琳夢域鏡中萊利的輔佐官換到的裝備也必帶遠古系），不能在這裡升級。</div>';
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
      else if (a.indexOf('ext:') === 0) { var ep = a.split(':'), fn = (W.__afkAxAct || {})[ep[1]]; err = fn ? fn(before, ep.slice(2).join(':'), AXH, v) : '找不到這個項目。'; }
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
        try { W.openTownFloatWindow(NPC_N, '龍紋賦予', function (div) { embed(div); }); return; } catch (e) { console.warn('[AFK-affix-plus] npc', e); }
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
  console.log('[AFK-affix-plus] 已啟用：祝福／遠古三階（只能打怪取得）、龍紋師艾格尼絲：不屈者意志、龍的印記／傷痕、神樹者的讚禮、闇龍的抵抗者');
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
    DB.items[id] = { n: '失去光輝的' + d.n + '碎片', type: 'etc', p: 0, c: 'text-slate-400', img: img, noUse: true, gachaWeight: 0,
      d: '光輝早已褪去的' + d.n + '殘片，只在席琳夢域鏡的深處找得到。收集 ' + PER + ' 個，帶著龍之鑽石 ' + DIA + ' 與席琳結晶 ' + CRY.toLocaleString() + ' 顆，請燃柳村的哈瑪大師重新熔鑄成 1 個' + d.n + '。' };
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
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (MATS.indexOf(mat) < 0) return { ok: false, msg: '這種材料不能兌換。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    var id = sid(mat), nm = DB.items[mat].n;
    times = Math.max(1, Math.floor(Number(times) || 1));
    times = Math.min(times, Math.floor(cnt(id) / PER), Math.floor(diamonds() / DIA), Math.floor(cnt(CRYSTAL) / CRY));
    if (times < 1) {
      var miss = [];
      if (cnt(id) < PER) miss.push(DB.items[id].n + ' ' + cnt(id) + '/' + PER);
      if (diamonds() < DIA) miss.push('龍之鑽石 ' + DIA);
      if (cnt(CRYSTAL) < CRY) miss.push('席琳結晶 ' + cnt(CRYSTAL) + '/' + CRY);
      return { ok: false, msg: '材料不足：' + miss.join('、') };
    }
    var snap = p.inv.slice(), cs = p.inv.map(function (x) { return x && x.cnt; });
    var undo = function () { p.inv = snap; snap.forEach(function (x, j) { if (x) x.cnt = cs[j]; }); };
    if (!adjustDia(-DIA * times)) return { ok: false, msg: '龍之鑽石不足。' };
    if (!take(id, PER * times) || !take(CRYSTAL, CRY * times)) { undo(); adjustDia(DIA * times); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    gainItem(mat, times, true, true);
    if (!saveOk()) { undo(); adjustDia(DIA * times); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變。' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    var msg = '哈瑪大師把 ' + (PER * times) + ' 個失去光輝的碎片重新熔鑄，得到 ' + nm + ' × ' + times + '。';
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
          if (dream && !(typeof state !== 'undefined' && state._afkFinal) && !(m.race === '建築' && m.noAutoTeleport) && !m._dreamStar) {   
            var k = m.boss ? BOSS_N : (Math.random() < NORMAL_RATE ? 1 : 0), got = {};
            for (var i = 0; i < k; i++) { var id = rollOne(); got[id] = (got[id] || 0) + 1; }
            Object.keys(got).forEach(function (id) { gainItem(id, got[id], true); });
            if (m.boss && k) sys('<span class="text-slate-300">' + esc(m.n) + ' 的殘骸裡散落著 ' + k + ' 片失去光輝的碎片。</span>');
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
      + '<h3><span>失去光輝的碎片・重新熔鑄</span>' + (ready ? '<em class="afk-lost-ready">可熔鑄 ' + ready + ' 種</em>' : '') + '<button type="button" class="afk-lost-toggle" data-lost-toggle="1" aria-expanded="' + (open ? 'true' : 'false') + '">' + (open ? '收起 ▴' : '展開 ▾') + '</button></h3>'
      + '<div class="afk-lost-body">'
      + '<p class="afk-lost-rule">每次熔鑄：碎片 <b>' + PER + '</b> 個＋龍之鑽石 <b>' + DIA + '</b>＋席琳結晶 <b>' + CRY.toLocaleString() + '</b> 顆 → 該材料 1 個。碎片只在席琳夢域鏡掉落（一般怪物 1%、頭目必掉 ' + BOSS_N + ' 個）。</p>'
      + '<div class="afk-lost-bal"><span>龍之鑽石 <b' + (dia >= DIA ? '' : ' class="afk-lost-low"') + '>' + dia.toLocaleString() + '</b></span><span>席琳結晶 <b' + (cry >= CRY ? '' : ' class="afk-lost-low"') + '>' + cry.toLocaleString() + '</b></span></div>'
      + '<div class="afk-lost-grid">';
    MATS.forEach(function (m) {
      var n = cnt(sid(m)), can = n >= PER && payOk, pct = Math.min(100, Math.round(n / PER * 100)), times = Math.floor(n / PER);
      var all = Math.min(times, Math.floor(dia / DIA), Math.floor(cry / CRY));   
      h += '<div class="afk-lost-card' + (n >= PER ? ' ready' : '') + '">'
        + '<div class="afk-lost-nm">' + esc(DB.items[m].n) + '</div>'
        + '<div class="afk-lost-bar"><i style="width:' + pct + '%"></i></div>'
        + '<div class="afk-lost-cnt">碎片 <b>' + n.toLocaleString() + '</b> / ' + PER + (times ? '<em>可熔鑄 ' + times.toLocaleString() + ' 次</em>' : '') + '</div>'
        + '<div class="afk-lost-btns"><button type="button" class="btn" data-lost="' + m + '" data-n="1"' + (can ? '' : ' disabled') + '>熔鑄 1</button>'
        + '<button type="button" class="btn" data-lost="' + m + '" data-n="' + Math.max(2, all) + '"' + (all >= 2 ? '' : ' disabled') + '>全部熔鑄' + (all >= 2 ? ' ×' + all.toLocaleString() : '') + '</button></div></div>';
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
      if (n > 1 && W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '全部熔鑄', message: '熔鑄 ' + DB.items[mat].n + ' × ' + n + '\n消耗：碎片 ' + (PER * n).toLocaleString() + '、龍之鑽石 ' + (DIA * n).toLocaleString() + '、席琳結晶 ' + (CRY * n).toLocaleString() + '。', okText: '熔鑄', cancelText: '取消', onOk: go });
      else go();
    };
  }
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId) { var r = oNpc.apply(this, arguments); if (npcId === 'npc_hama') { try { draw(); } catch (e) { console.warn('[AFK-lostshard] ui', e); } } return r; };
  }
  W.AFK_LOSTSHARD = { mats: MATS, shardId: sid, exchange: exchange, per: PER, dia: DIA, crystal: CRY, normalRate: NORMAL_RATE, bossN: BOSS_N, draw: draw };
  console.log('[AFK-lostshard] 已啟用：失去光輝的碎片 ' + MATS.length + ' 種（席琳夢域鏡掉落，哈瑪大師熔鑄）');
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
    valakas: { id: 'npc_dragon_valakas', town: 'town_witon', n: '深淵守望者 伊格尼', pos: [56, 66], d: '守在火山口邊緣的守望者伊格尼，身上的鎧甲被熔岩烤得通紅。由此進入「深淵的巴拉卡斯巢穴」（每個角色每日通關 1 次）。' },
    fafurion: { id: 'npc_dragon_fafurion', town: 'town_heine', n: '破滅守望者 瑪琳', pos: [40, 60], d: '海音港口的守望者瑪琳，夜夜聽著海底傳來的龍吟。由此進入「破滅的法利昂巢穴」（每個角色每日通關 1 次）。' },
    lindvior: { id: 'npc_dragon_lindvior', town: 'town_aden', n: '災厄守望者 希爾芙', pos: [54, 58], d: '從風之谷來到王都的守望者希爾芙，衣角總被看不見的風拉扯著。由此進入「災厄的林德拜爾巢穴」（每個角色每日通關 1 次）。' }
  };
  var moveNpc = function (id, from, to, pos, d) {
    var a = DB.towns[from], b = DB.towns[to]; if (!a || !b) return;
    var i = (a.npcs || []).findIndex(function (x) { return x.id === id; }); if (i < 0) return;
    var npc = a.npcs.splice(i, 1)[0]; if (d) npc.d = d;
    b.npcs = b.npcs || []; if (!b.npcs.some(function (x) { return x.id === id; })) b.npcs.push(npc);
    if (pos && typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[to] = TOWN_NPC_POS_OVERRIDE[to] || {})[id] = pos;
  };
  moveNpc('npc_doruga_bell', 'town_witon', 'town_silent', [47, 68], '多魯嘉家族的守望者，世代看守著被侵蝕的地龍巢穴。可由此進入「侵蝕的安塔瑞斯巢穴」（每個角色每日通關 1 次）；助戰者設定四座龍之巢穴共用。');
  moveNpc('npc_riley_aide', 'town_witon', 'town_silent', [80, 84]);
  Object.keys(GUARD).forEach(function (k) {
    var g = GUARD[k], t = DB.towns[g.town]; if (!t) return;
    t.npcs = t.npcs || [];
    if (!t.npcs.some(function (x) { return x.id === g.id; })) t.npcs.push({ id: g.id, n: g.n, title: '副本', type: 'dungeon', d: g.d });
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
          var C = { valakas: ['深淵', '巴拉卡斯', '火'], fafurion: ['破滅', '法利昂', '水'], lindvior: ['災厄', '林德拜爾', '風'] }[key];
          if (intro && C) intro.innerHTML = C[0] + '的' + C[1] + '巢穴（' + C[2] + '屬性）就在這片土地的深處。每個角色每天可擔任主戰或傭兵通關一次；成功時主戰與所有出戰傭兵都會消耗次數（每天 00:00（台灣時間）重置）。區內無法選擇地圖與傳送，擊敗各區頭目將自動深入。';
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
  
  var TOWN_N = { town_silent: '沉默洞穴', town_witon: '威頓村', town_heine: '海音', town_aden: '亞丁' };
  if (typeof W.logSys === 'function') {
    var oLogSys = W.logSys;
    W.logSys = function (h) { if (retTown && retTown !== 'town_witon' && typeof h === 'string' && h.indexOf('威頓村') >= 0) arguments[0] = h.replace(/威頓村/g, TOWN_N[retTown] || '村莊'); return oLogSys.apply(this, arguments); };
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
  var PIECE_N = { power: '力量', charm: '魅惑', spring: '泉源', majesty: '霸氣' };
  var FAF_HPMP = { power: [50, 0], charm: [0, 50], spring: [20, 30], majesty: [30, 20] };
  var VAL_ID = { power: 'ttmi_9657', charm: 'ttmi_9658', spring: 'ttmi_9659', majesty: 'ttmi_9660' };
  var VAL_STAT = { power: ['str', 'con'], charm: ['int', 'wis'], spring: ['dex', 'str'], majesty: ['str', 'cha'] };
  var STAT_N = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力' };
  var tmpl = function (piece) { var a = DB.items[ANT[piece]]; return a ? JSON.parse(JSON.stringify(a)) : null; };
  var statTxt = function (d) { return ['str', 'dex', 'con', 'int', 'wis', 'cha'].filter(function (k) { return d[k]; }).map(function (k) { return STAT_N[k] + ' +' + d[k]; }).join('；'); };
  var regenTxt = function (d) { return 'HP 自然恢復量 +' + (d.hpR || 0) + (d.mpR ? '；MP 自然恢復量 +' + d.mpR : ''); };
  var DR_TXT = '傷害減免 +3（強化 +7 起每 +1 再增加 1，最高 +6）';
  Object.keys(ANT).forEach(function (piece) {
    var a = tmpl(piece); if (!a) return;
    var base = function () { var d = tmpl(piece); delete d.resEarth; delete d.immPoison; d.legend = true; d.gachaWeight = 0; return d; };
    
    var f = base(), hm = FAF_HPMP[piece]; f.n = '法利昂的' + PIECE_N[piece]; f.resWater = 50; if (hm[0]) f.mhp = hm[0]; if (hm[1]) f.mmp = hm[1]; f.afkDragonGuard = 'fafurion';
    try { f.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    f.d = '以法利昂的水之力鍛成的' + (piece === 'charm' ? '長袍' : '盔甲') + '，潮聲在甲片間低迴。水屬性抗性 +50；' + (hm[0] ? 'HP 上限 +' + hm[0] + '；' : '') + (hm[1] ? 'MP 上限 +' + hm[1] + '；' : '') + regenTxt(f) + '；' + statTxt(f) + '；' + DR_TXT + '。受到攻擊時 5% 施展「法利昂的治癒守護」：恢復 3% 最大 HP＋30（強化 +7～+9 每 +1 再 +1%）。';
    DB.items['arm_fafurion_' + piece] = f;
    
    var l = base(); l.n = '林德拜爾的' + PIECE_N[piece]; l.resWind = 50; l.afkDragonGuard = 'lindvior';
    try { l.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    l.d = '以林德拜爾的風之力鍛成的' + (piece === 'charm' ? '長袍' : '盔甲') + '，穿上後連呼吸都輕盈起來。風屬性抗性 +50；' + regenTxt(l) + '；' + statTxt(l) + '；' + DR_TXT + '。受到攻擊時 5% 施展「林德拜爾的魔力守護」：恢復 3% 最大 MP＋20（強化 +7～+9 每 +1 再 +1%）。';
    DB.items['arm_lindvior_' + piece] = l;
    
    var vid = DB.items[VAL_ID[piece]] ? VAL_ID[piece] : 'arm_valakas_' + piece, old = DB.items[vid] || {};
    var v = base(); ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { delete v[k]; }); VAL_STAT[piece].forEach(function (k) { v[k] = (v[k] || 0) + 1; });
    v.n = '巴拉卡斯的' + PIECE_N[piece]; v.resFire = 50; v.immBurn = true;
    ['ttmiSourceId', 'ttmiWeight', 'ttmiMinLevel', 'img', 'c'].forEach(function (k) { if (old[k] != null) v[k] = old[k]; });
    if (!v.img) try { v.img = getIconUrl(DB.items[ANT[piece]]); } catch (e) {}
    v.d = '以巴拉卡斯的烈焰鍛成的' + (piece === 'charm' ? '長袍' : '盔甲') + '，餘溫久久不散。火屬性抗性 +50；免疫灼燒；' + regenTxt(v) + '；' + statTxt(v) + '；' + DR_TXT + '。';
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
      try { if (!S().ff && isP) logCombat('<span class="font-bold" style="color:#38bdf8;">【法利昂的治癒守護】</span>潮水般的治癒之力湧上，恢復 ' + v + ' HP。', 'heal'); } catch (e) {}
    } else if (g.kind === 'lindvior') {
      var mm = isP ? player.mmp : ent.mmp, w = Math.floor(mm * (0.03 + bonus)) + 20;
      if (isP) player.mp = Math.min(player.mmp, player.mp + w); else ent.mp = Math.min(ent.mmp, (ent.mp || 0) + w);
      try { if (!S().ff && isP) logCombat('<span class="font-bold" style="color:#4ade80;">【林德拜爾的魔力守護】</span>疾風捲起魔力，恢復 ' + w + ' MP。', 'heal'); } catch (e) {}
    }
  };
  if (typeof W.__afkTaken === 'function') {
    var oTaken = W.__afkTaken;
    W.__afkTaken = function (ent, dmg) { var v = oTaken.apply(this, arguments); try { if (v > 0) guardProc(ent); } catch (e) {} return v; };
  }

  
  
  
  var EYES = {
    water: { dragon: 'fafurion', n: '水龍之魔眼', kind: 'freeze', kindN: '冰凍', c: '#38bdf8', bonus: { mr: 10, magicHit: 5, extraMp: 3 }, bonusTxt: '魔防 +10、魔法命中 +5、額外魔法點數 +3', lore: '封印著水龍魔力的魔眼，深處像有海潮在翻湧。' },
    fire: { dragon: 'valakas', n: '火龍之魔眼', kind: 'burn', kindN: '灼燒', c: '#f97316', bonus: { extraDmg: 5, dr: 3 }, bonusTxt: '額外傷害 +5、傷害減免 +3', lore: '封印著火龍魔力的魔眼，摸上去還是燙的。' },
    wind: { dragon: 'lindvior', n: '風龍之魔眼', kind: 'stun', kindN: '暈眩', c: '#4ade80', bonus: { er: 10, extraHit: 5 }, bonusTxt: '遠距離迴避 +10、額外命中 +5', lore: '封印著風龍魔力的魔眼，裡頭的風從未停過。' }
  };
  var eyeImg = (function () { try { return getIconUrl(DB.items.acc_earth_dragon_eye); } catch (e) { return ''; } })();
  var sealImg = (function () { try { return getIconUrl(DB.items.item_sealed_earth_eye); } catch (e) { return ''; } })();
  Object.keys(EYES).forEach(function (k) {
    var E = EYES[k], sid = 'item_sealed_' + k + '_eye', aid = 'acc_' + k + '_dragon_eye';
    if (!DB.items[sid]) DB.items[sid] = { n: '受封印 ' + E.n, type: 'etc', p: 1000, c: 'text-purple-300', noUse: true, gachaWeight: 0, img: sealImg, d: E.lore + '帶去威頓村找「米米」，支付 100 萬金幣便能解開封印。' };
    if (!DB.items[aid]) DB.items[aid] = { n: E.n, type: 'acc', slot: 'eye', relic: false, noEnhance: true, req: 'all', safe: 0, p: 100000, gachaWeight: 0, img: eyeImg, afkDragonEye: k,
      d: '解開封印的' + E.n + '，裝備於魔眼欄。裝備者陷入' + E.kindN + '時觸發：立即解除' + E.kindN + '，接下來 10 分鐘內免疫' + E.kindN + '，並且' + E.bonusTxt + '。每 1 小時最多觸發 1 次。' };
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
      try { if (!S().ff) logCombat('<span class="font-bold" style="color:' + X.c + ';text-shadow:0 0 6px ' + X.c + ';">【' + X.n + '】</span>魔眼睜開，' + X.kindN + '瞬間崩解！10 分鐘內免疫' + X.kindN + '，' + X.bonusTxt + '。', 'player-special'); } catch (e) {}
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
          try { if (!S().ff) { logCombat('<span class="font-bold" style="color:#f472b6;">' + m.n + ' 的咆哮震碎了整座巢穴——' + (n ? '其餘的魔物全數退散，' : '') + '只剩牠與你們對峙。</span>', 'enemy'); renderMobs(); } } catch (e) {}
        }
      } catch (e) {}
      return r;
    };
  }
  if (typeof W.spawnMob === 'function') {
    var oSpawnF = W.spawnMob;
    W.spawnMob = function (idx) { if (finalDragonUp()) { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; return; } return oSpawnF.apply(this, arguments); };
  }

  
  var DRAGON_ORDER = [['antharas', '安塔瑞斯（地）', 'earth', ANT], ['fafurion', '法利昂（水）', 'water', null], ['valakas', '巴拉卡斯（火）', 'fire', null], ['lindvior', '林德拜爾（風）', 'wind', null]];
  
  
  
  
  var EYE4 = {
    earth: { n: '地龍之魔眼', base: 'acc_earth_dragon_eye', kind: 'stone', kindN: '石化', res: 'resEarth', bonus: { extraDmg: 5, extraHit: 5, er: 5 }, bonusTxt: '額外傷害 +5、額外命中 +5、迴避 +5' },
    water: { n: '水龍之魔眼', base: 'acc_water_dragon_eye', kind: 'freeze', kindN: '冰凍', res: 'resWater', bonus: EYES.water.bonus, bonusTxt: EYES.water.bonusTxt },
    fire: { n: '火龍之魔眼', base: 'acc_fire_dragon_eye', kind: 'burn', kindN: '灼燒', res: 'resFire', bonus: EYES.fire.bonus, bonusTxt: EYES.fire.bonusTxt },
    wind: { n: '風龍之魔眼', base: 'acc_wind_dragon_eye', kind: 'stun', kindN: '暈眩', res: 'resWind', bonus: EYES.wind.bonus, bonusTxt: EYES.wind.bonusTxt }
  };
  var EYE_TIER = { 2: { p: '夢域', perm: 1, trig: 2, cd: 18000, resist: 30 }, 3: { p: '次元', perm: 2, trig: 3, cd: 9000, resist: 30, rift: 0.5, floor: 100 } };
  var FOUR = { id: 'afk_eye_four', n: '四龍之瞳', mult: 1.2, rift: 1, floor: 100 };
  var tierId = function (k, lv) { return EYE4[k].base + (lv === 2 ? '_dream' : '_dim'); };
  Object.keys(EYE4).forEach(function (k) {
    var E = EYE4[k], bd = DB.items[E.base]; if (!bd) return;
    [2, 3].forEach(function (lv) {
      var T = EYE_TIER[lv], id = tierId(k, lv); if (DB.items[id]) return;
      var it = Object.assign({}, bd, { n: T.p + ' ' + E.n, c: lv === 2 ? 'text-fuchsia-300' : 'text-cyan-300', afkDragonEye: (k === 'earth' || lv === 3) ? undefined : k, eyeLv: lv, eyeKey: k, p: 0, noSell: true });
      if (k === 'earth' && lv === 2) it.eyePetrify = true;   
      it.d = '升級過的' + E.n + '，裝備於魔眼欄。常駐：' + E.bonusTxt.replace(/\+(\d+)/g, function (m0, v) { return '+' + (Number(v) * T.perm); }) + '。'
        + (lv === 2 ? '受到' + E.kindN + '的抵抗 +30%；陷入' + E.kindN + '時觸發：立即解除，10 分鐘內免疫並再得到一倍的增益（共 ×2），每 30 分鐘最多觸發 1 次。'
          : '受到' + E.kindN + '的抵抗 +30%；怪物想讓你' + E.kindN + '時擋下一次，同時 10 分鐘內增益 ×3（每 15 分鐘一次）。次元裂縫裡：地圖侵蝕的扣血每秒少 0.5%，' + { earth: '地', water: '水', fire: '火', wind: '風' }[k] + '屬性抗性被侵蝕時最低保留多 100。');
      DB.items[id] = it;
    });
  });
  if (!DB.items[FOUR.id] && DB.items.acc_earth_dragon_eye) DB.items[FOUR.id] = Object.assign({}, DB.items.acc_earth_dragon_eye, { n: FOUR.n, c: 'text-amber-300', eyePetrify: undefined, eyeFour: true, eyeLv: 3, p: 0, noSell: true, noTrade: true,
    d: '四種次元魔眼合而為一的龍瞳，裝備於魔眼欄。每個角色只能擁有一個。石化、冰凍、灼燒、暈眩各擋下一次（各自每 15 分鐘一次）；常駐四種魔眼的增益加總 ×1.2。次元裂縫裡：地圖侵蝕的扣血每秒少 1%，四屬性抗性被侵蝕時最低保留各多 100。' });
  
  var EYE_MAP = { earth: { th: 'guard', set: 'belief' }, water: { th: 'holy', set: 'tide' }, fire: { th: 'smash', set: 'ember' }, wind: { th: 'range', set: 'rift' } };
  var EYE_EN = {
    one: [null, '侵蝕扣血每秒 −0.5% → −0.75%', '對應屬性抗性最低保留 +100 → +200', '對應流派標籤的次元遺物主題共鳴 +0.1', '對應套裝的 6 件效果 +10%', '常駐增益 ×2 → ×3；擋下一次的冷卻 15 → 10 分鐘'],
    four: [null, '侵蝕扣血每秒 −1% → −1.5%', '四屬性抗性最低保留各 +100 → +200', '所有主題共鳴 +0.1', '所有套裝的 6 件、9 件效果各 +10%', '四種常駐增益加總 ×1.2 → ×1.5'],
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
      try { if (!S().ff) logCombat('<span class="font-bold" style="color:#67e8f9;">【' + (d.eyeFour ? '四龍之瞳' : d.n) + '】</span>魔眼擋下了這一次' + (E ? E.kindN + '！10 分鐘內增益 ×3' : '') + '（15 分鐘後才能再擋）。', 'player-special'); } catch (e) {}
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
    DR.REDUCE.push(['次元魔眼', function (p) { return eyeAt(p, 1) ? 0.75 : 0.5; }, function (p) { var d = eyeEq(p); return !!(d && !d.eyeFour && d.eyeLv === 3); }]);
    DR.REDUCE.push(['四龍之瞳', function (p) { return eyeAt(p, 1) ? 1.5 : 1; }, function (p) { var d = eyeEq(p); return !!(d && d.eyeFour); }]);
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
      try { var rc = CRAFT_RECIPES[npcId] && CRAFT_RECIPES[npcId][idx]; if (rc && rc.result === FOUR.id && fourOwned() > 0) { if (typeof logSys === 'function') logSys('<span class="text-amber-300">四龍之瞳每個角色只能擁有一個。</span>'); return; } } catch (e) {}
      return oDoCraft.apply(this, arguments);
    };
    try { (0, eval)('doCraft = window.doCraft'); } catch (e) {}
  }
  var SECTIONS = [];
  if (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES.npc_mimi) {
    var old = CRAFT_RECIPES.npc_mimi, keep = old.filter(function (r) { return r.result === 'acc_earth_dragon_eye' || /^arm_ancient_dragonscale_/.test(r.result); });
    var eye = keep.filter(function (r) { return r.result === 'acc_earth_dragon_eye'; }), scales = keep.filter(function (r) { return r.result !== 'acc_earth_dragon_eye'; });
    var list = [];
    SECTIONS.push([list.length, '魔眼解封']); list.push.apply(list, eye);
    Object.keys(EYES).forEach(function (k) { var E = EYES[k]; list.push({ result: E.item, req: [{ id: E.sealed, cnt: 1 }, { id: 'gold', cnt: 1000000 }] }); });
    SECTIONS.push([list.length, '魔眼升級：夢域 → 次元 → 四龍之瞳']);
    Object.keys(EYE4).forEach(function (k) {
      if (!DB.items[tierId(k, 2)]) return;
      list.push({ result: tierId(k, 2), req: [{ id: EYE4[k].base, cnt: 1 }, { id: 'afk_dream_crystal', cnt: 200 }, { id: 'afk_hell_essence', cnt: 20 }, { id: 'afk_contempt_' + k, cnt: 1 }, { id: 'gold', cnt: 100000000 }] });
    });
    Object.keys(EYE4).forEach(function (k) {
      if (!DB.items[tierId(k, 3)]) return;
      list.push({ result: tierId(k, 3), req: [{ id: tierId(k, 2), cnt: 1 }, { id: 'afk_guard_dimcrystal', cnt: 3000 }, { id: 'afk_guard_rift_glim', cnt: 500 }, { id: 'afk_guard_oath_' + k, cnt: 3 }, { id: 'afk_blood_dia', cnt: 500 }] });
    });
    if (DB.items[FOUR.id]) list.push({ result: FOUR.id, req: Object.keys(EYE4).map(function (k) { return { id: tierId(k, 3), cnt: 1 }; }) });
    SECTIONS.push([list.length, '古代龍鱗盔甲（四龍盔甲的底材）']); list.push.apply(list, scales);
    DRAGON_ORDER.forEach(function (x) {
      var key = x[0];
      SECTIONS.push([list.length, x[1] + '的盔甲']);
      Object.keys(PIECE_N).forEach(function (piece) {
        var id = key === 'antharas' ? ANT[piece] : key === 'valakas' ? VAL_ID[piece] : 'arm_' + key + '_' + piece;
        if (!DB.items[id]) return;
        list.push({ result: id, req: [{ id: 'arm_ancient_dragonscale_' + x[2], cnt: 1 }, { id: 'mat_' + key + '_heart', cnt: 2 }, { id: 'mat_' + key + '_scale', cnt: 5 }, { id: 'mat_' + key + '_bone', cnt: 5 }, { id: 'mat_' + key + '_blood', cnt: 5 }, { id: 'gold', cnt: 10000000 }] });
      });
    });
    CRAFT_RECIPES.npc_mimi = list;
    try { if (typeof RECIPE_BY_RESULT !== 'undefined') RECIPE_BY_RESULT = null; } catch (e) {}
    var mimi = (DB.towns.town_witon.npcs || []).find(function (x) { return x.id === 'npc_mimi'; });
    if (mimi) mimi.d = '精通龍鱗鍛造的工匠米米。能解開四大龍魔眼（地、水、火、風）的封印、重鑄四種古代龍鱗盔甲，再以四大龍的心、鱗、骨、血鍛出安塔瑞斯、法利昂、巴拉卡斯、林德拜爾的盔甲（各 4 件）。';
  }
  if (typeof W.renderUniversalCraft === 'function') {
    var oCraft = W.renderUniversalCraft;
    W.renderUniversalCraft = function (div, npcId) {
      var r = oCraft.apply(this, arguments);
      if (npcId === 'npc_mimi') try {
        var rows = div.querySelectorAll('.list-item');
        SECTIONS.slice().reverse().forEach(function (s) { var row = rows[s[0]]; if (!row) return; var h = document.createElement('div'); h.className = 'afk-mimi-sec'; h.style.cssText = 'font-weight:800;color:#fcd34d;margin:12px 0 6px;border-bottom:1px solid #78350f;padding-bottom:3px'; h.textContent = s[1]; row.before(h); });
        var tip = document.createElement('div'); tip.className = 'afk-mimi-sec'; tip.style.cssText = 'font-size:12px;color:#a8a29e;margin-bottom:6px';
        tip.textContent = '四龍盔甲統一配方：該屬性的古代龍鱗盔甲＋該龍之心 2、之鱗 5、之骨 5、之血 5＋金幣 1,000 萬。四龍素材在各龍的巢穴副本掉落。';
        if (rows[0]) rows[0].parentElement.insertBefore(tip, rows[0].parentElement.firstChild);
      } catch (e) {}
      return r;
    };
  }

  W.AFK_DRAGON_NPCS = { eyes: EYES, eyeActive: eyeActive, eyeTick: eyeTick, village: VILLAGE, guards: GUARD, valakasIds: VAL_ID, sections: SECTIONS, guardRate: GUARD_RATE, guardProc: guardProc };
  console.log('[AFK-dragon-npcs] 已啟用：四龍入口分村（沉默洞穴／威頓村／海音／亞丁）、米米四龍盔甲');
})();

}catch(e){try{console.error("[pack] afk-dragon-npcs.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var __T = window.AFK_TOGGLES;
  if (__T && __T.register) __T.register({ id: 'traitor', name: '謀叛者的低語', desc: '亞丁的副本（冥皇丹特斯、反王肯恩、魔女賽尼斯）：完成 80 級的亞丁的陰影或職業專屬劇情、或持有亞丁城＋統一七城後，找伊菈進入；各模式都開放，一般／席琳／瘋狂席琳模式依序弱化', group: '遊戲玩法' });
  if (__T && !__T.enabled('traitor')) { console.log('[AFK] 外掛開關「謀叛者的低語」已關閉'); return; }
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.maps || typeof MAP_REGIONS === 'undefined') return;
  var MAP = 'afk_traitor_whisper', NAME = '謀叛者的低語';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  
  var sd = DB.mobs.sanct_dantes;
  var dantes = sd ? clone(sd) : { s: 'S', beh: '主動', race: '不死', un: true, boss: true, hard: true, e: 'none', atkSpd: 0.3, dmg: [2, 40] };
  Object.assign(dantes, { n: '冥皇丹特斯', lv: 95, hp: 110000, ac: -100, mr: 150, hit: 120, db: 30, atkSpd: 0.3, exp: 9000, goldMin: 50000, goldMax: 150000,
    rageHpPct: 0.3, rageHitMult: 1.15, rageDmgMult: 1.15, afkTraitor: true });
  dantes.mag = { skn: '冥皇之吻', cd: 80, chance: 0.25, dmg: [5, 100], db: 80, ele: 'none', alwaysHit: true, vampFull: true };
  dantes.mag2 = { skn: '冥界震裂', cd: 160, dmg: [5, 100], db: 300, ele: 'none', alwaysHit: true };
  dantes.mag3 = { skn: '死亡騎士的威壓', cd: 150, dmg: [3, 80], db: 150, ele: 'none', alwaysHit: true, sec: { type: 'stun', pbase: 200 } };
  delete dantes.mag4; delete dantes.mag5;

  var ken = { n: '反王肯恩(謀叛)', lv: 96, s: 'S', beh: '主動', race: '人形', boss: true, hard: true, e: 'none', hp: 300000, ac: -110, mr: 150, exp: 20000, goldMin: 100000, goldMax: 200000,
    atkSpd: 0.8, dmg: [5, 60], db: 120, hit: 145, regenHp: 1500, regenEvery: 50, seeInsight: true, rageHpPct: 0.3, rageHitMult: 1.2, rageDmgMult: 1.2, afkTraitor: true,
    mag: { skn: '叛王劍氣', cd: 50, chance: 0.5, dmg: [8, 60], db: 250, ele: 'none', alwaysHit: true, sec: { type: 'stun', pbase: 120 } },
    mag2: { skn: '謀叛者的號令', cd: 140, dmg: [6, 60], db: 300, ele: 'none', alwaysHit: true },
    mag3: { skn: '王權崩毀', type: 'armor_break', cd: 160, dur: 10, pct: 50 },
    mag4: { skn: '不屈的王氣', type: 'self_buff', buffKind: 'guard', cd: 200, drBase: 15, dr50: 15, drStep: 3 } };
  var senis = { n: '魔女賽尼斯(謀叛)', lv: 96, s: 'S', beh: '主動', race: '人形', boss: true, hard: true, e: 'none', hp: 260000, ac: -100, mr: 200, exp: 20000, goldMin: 100000, goldMax: 200000,
    atkSpd: 1.0, dmg: [4, 45], db: 80, hit: 140, rageHpPct: 0.3, rageHitMult: 1.2, rageDmgMult: 1.2, afkTraitor: true,
    mag: { skn: '魔女的黑暗雷擊', cd: 40, chance: 0.6, dmg: [8, 70], db: 200, ele: 'wind', alwaysHit: true },
    mag2: { skn: '墮落流星', cd: 120, dmg: [8, 60], db: 350, ele: 'fire', alwaysHit: true },
    mag3: { skn: '沉默詛咒', type: 'silence', cd: 150, pbase: 200 },
    mag4: { skn: '冰獄颶風', cd: 180, dmg: [6, 60], db: 250, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 150 } },
    mag5: { skn: '魔女的再生', type: 'self_heal', cd: 300, healDice: [8000, 12000] } };
  var MAIN = { afk_traitor_dantes: dantes, afk_traitor_ken: ken, afk_traitor_senis: senis };
  Object.keys(MAIN).forEach(function (id) { if (!DB.mobs[id]) DB.mobs[id] = MAIN[id]; });
  try { if (typeof MOB_PARTY_AOE_SKILLS !== 'undefined' && MOB_PARTY_AOE_SKILLS.add) ['冥界震裂', '死亡騎士的威壓', '謀叛者的號令', '墮落流星', '冰獄颶風'].forEach(function (n) { MOB_PARTY_AOE_SKILLS.add(n); }); } catch (e) {}

  
  try {
    var ALIAS = { '冥皇丹特斯': '真‧死亡騎士 冥皇丹特斯', '反王肯恩(謀叛)': '反王肯恩', '魔女賽尼斯(謀叛)': '魔女賽尼斯' };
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
    var icon = { '冥皇丹特斯': 'assets/icons/monsters/真‧死亡騎士 冥皇丹特斯.png', '魔女賽尼斯(謀叛)': 'assets/icons/monsters/魔女賽尼斯.png' };
    Object.keys(MAIN).forEach(function (id) { var m = DB.mobs[id]; if (m && !m.img && icon[m.n]) m.img = icon[m.n]; });
  } catch (e) { console.warn('[AFK-traitor] 動畫', e); }

  
  var FOLLOW = ['de_king_slayer', 'de_king_baranka', 'de_king_laia', 'de_king_heruby',
    'de_elder_kina', 'de_elder_adiel', 'de_elder_batas', 'de_elder_balos', 'de_elder_taimas', 'de_elder_andis', 'de_elder_ramas', 'de_elder_balud'].filter(function (id) { return !!DB.mobs[id]; });
  var pool = FOLLOW.concat(Object.keys(MAIN));
  DB.maps[MAP] = pool;
  var KINGS = FOLLOW.filter(function (id) { return /^de_king_/.test(id); }), ELDERS = FOLLOW.filter(function (id) { return /^de_elder_/.test(id); });
  var LAYERS = [
    { n: '第一層・長老們的密議', ids: ELDERS, conc: 2, msg: '八位長老在燭光下低聲交談，察覺到你的瞬間同時轉過頭來。' },
    { n: '第二層・四大軍王的誓約', ids: KINGS, conc: 2, msg: '四大軍王拔出兵刃，誓言為冥皇守住這扇門。' },
    { n: '第三層・謀叛者的王座', ids: ['afk_traitor_dantes', 'afk_traitor_ken', 'afk_traitor_senis'], conc: 3, msg: '反王肯恩從王座上站起，魔女賽尼斯的低語與冥皇丹特斯的笑聲在密室裡迴盪。' }
  ];
  try { window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  var entry = { v: MAP, t: NAME, c: '#c084fc', afkTraitor: true };
  try { if (MAP_CATEGORIES && MAP_CATEGORIES.dungeon && !MAP_CATEGORIES.dungeon.some(function (m) { return m.v === MAP; })) MAP_CATEGORIES.dungeon.push(entry); } catch (e) {}
  var reg = MAP_REGIONS.filter(function (r) { return r.key === 'aden'; })[0];
  if (reg && !reg.maps.some(function (m) { return m.v === MAP; })) reg.maps.push({ v: MAP, t: NAME });
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/崩壞的長老會議廳.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '亞丁城地底的密室裡，反王肯恩、魔女賽尼斯與冥皇丹特斯正低聲謀劃奪回王座。'; } catch (e) {}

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
  
  var WEAK = { normal: { hp: 0.25, dmg: 0.4, n: '一般' }, sherine: { hp: 0.3, dmg: 0.5, n: '席琳的世界' }, mad: { hp: 0.5, dmg: 0.6, n: '瘋狂席琳' }, dream: { hp: 1, dmg: 1, n: '席琳夢域鏡' } };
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
      if (!ct.npcs.some(function (n) { return n.id === NPC_ID; })) ct.npcs.push({ id: NPC_ID, n: '伊菈', title: '告密者', type: 'craft', d: '總是躲在城堡廊柱陰影裡的女子。她自稱曾是魔女賽尼斯的侍女，知道通往亞丁城地底密室的路。她說自己是為了亞丁才背叛主人。' });
      if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '914';   
      if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE[CASTLE_TOWN] = TOWN_NPC_POS_OVERRIDE[CASTLE_TOWN] || {})[NPC_ID] = [72, 58];
    }
    
    var at = DB.towns && DB.towns.town_aden;
    if (at && !(at.npcs || []).some(function (n) { return n.id === NPC_ID2; })) {
      at.npcs = at.npcs || [];
      at.npcs.push({ id: NPC_ID2, n: '伊菈', title: '告密者', type: 'craft', d: '總是躲在廊柱陰影裡的女子。她自稱曾是魔女賽尼斯的侍女，知道亞丁地底密室的入口。' });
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
    var row = function (t, done) { return '<div>' + (done ? '<span class="text-emerald-300">✔</span>' : '<span class="text-slate-500">✘</span>') + ' ' + t + '</div>'; };
    div.innerHTML = '<div class="text-sm space-y-2">'
      + '<div class="text-slate-300">「噓……小聲點。反王肯恩還活著，他和賽尼斯大人、冥皇丹特斯就躲在這座城的地底下。'
      + (ok ? '你查到的已經夠多了，我帶你去密室的入口。」' : '等你查清楚亞丁的陰影，我再把密室的路告訴你。」') + '</div>'
      + '<div class="text-xs text-slate-400">進入條件（符合其中一項）</div>'
      + row('完成 80 級的「亞丁的陰影」或本職業 80 級專屬劇情', q)
      + row('持有亞丁城＋統一七座城堡（目前 ' + n + '／7' + (a ? '、持有亞丁城' : '') + '）', a && n >= 7)
      + '<div class="text-xs text-slate-400">目前模式：' + w.n + (w.hp < 1 ? '（敵人 HP ×' + w.hp + '、傷害 ×' + w.dmg + '；席琳夢域鏡是完整版）' : '（完整版）') + '</div>'
      + '<div class="text-xs text-slate-400">三層：八位長老 → 四大軍王 → 冥皇丹特斯＋反王肯恩(謀叛)＋魔女賽尼斯(謀叛)。中途離開要重來，禁止離線掛機。</div>'
      + '<button type="button" class="btn w-full mt-2" data-ira-enter="1"' + (ok ? '' : ' disabled') + '>潛入「' + NAME + '」</button></div>';
    div.onclick = function (e) {
      var b = e.target.closest('[data-ira-enter]'); if (!b || b.disabled) return;
      if (!enterDungeon()) sysMsg('<span class="text-amber-300">伊菈搖了搖頭：「條件還不夠。」</span>');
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
          if (!unlocked()) { setMapSelectors('town_aden'); changeMap(true); if (typeof logSys === 'function') logSys('<span class="text-amber-300">' + (ownsAden() ? '天下不再歸一，' : '亞丁城易主，') + '密室的門在你身後關上了。你回到了亞丁。</span>'); }
        }
      } catch (e) {}
      return r;
    };
  }

  
  var run = null;   
  var sysMsg = function (h) { try { if (typeof logSys === 'function' && !S().ff) logSys(h); } catch (e) {} };
  var startLayer = function (i) {
    var L = LAYERS[i]; run = { layer: i, queue: L.ids.slice(), killed: 0, need: L.ids.length, live: [] };
    sysMsg('<span class="font-bold" style="color:#c084fc">【謀叛者的低語】' + L.n + '</span>　' + L.msg + '（' + L.ids.length + ' 名，全部擊倒才能深入）');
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
    if (run.layer + 1 < LAYERS.length) { var nx = run.layer + 1; sysMsg('<span class="text-emerald-300">' + LAYERS[run.layer].n.split('・')[0] + '肅清完畢，你推開通往更深處的門。</span>'); startLayer(nx); return; }
    run = { done: true, layer: LAYERS.length - 1, queue: [], killed: 0, need: 0, live: [] };
    doneAt = Number(S().ticks) || 0;
    var backTo = clearDest();   
    sysMsg('<span class="text-yellow-300 font-bold">🏆 謀叛者全數伏誅！亞丁的王座保住了。</span>你帶著戰果回到' + (backTo === CASTLE_TOWN ? '亞丁城堡' : '亞丁') + '。');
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
      else if (m._afkTrId) { run.queue.unshift(m._afkTrId); m._afkTrCounted = true; try { console.warn('[AFK-traitor] ' + m.n + ' 沒倒下就離開了場上，重新排入這一層'); } catch (e) {} }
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
          if (modeKey() === 'dream' && DB.items.afk_asc_shard && Math.random() < 0.3) { var k = 1 + Math.floor(Math.random() * 3); gainItem('afk_asc_shard', k, true); extra = '、昇華支配碎片 × ' + k; }
          if (typeof logSys === 'function') logSys('<span class="text-fuchsia-300">' + m.n + ' 倒下了，留下席琳結晶 × ' + c + extra + '。</span>');
        }
      } catch (e) { console.warn('[AFK-traitor] drop', e); }
      try { if (m && m._dead) countKill(m); } catch (e) { console.warn('[AFK-traitor] layer', e); }
      return r;
    };
  }

  W.AFK_TRAITOR = { weak: WEAK, modeHp: MODE_HP, modeKey: modeKey, map: MAP, name: NAME, ownsAden: ownsAden, clearDest: clearDest, castleTown: CASTLE_TOWN, unlocked: unlocked, npc: NPC_ID, enter: enterDungeon, renderIra: renderIra, main: Object.keys(MAIN), followers: FOLLOW, pool: pool, layers: LAYERS, run: function () { return run; }, startLayer: startLayer };
  console.log('[AFK-traitor] 已啟用：亞丁城副本「謀叛者的低語」（持有亞丁城＋統一七城，經由亞丁城的伊菈進入）');
})();

}catch(e){try{console.error("[pack] afk-traitor.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'hiddenbonus', name: '隱藏規則', group: '隱藏規則',
    desc: '隊伍的組成、職業與性別、帶進副本的部隊……都可能左右戰局（內容不公開）。' });
  if (T && !T.enabled('hiddenbonus')) return;
  var KNIGHT_LOAD = 0.05, KNIGHT_CD = 100;
  var TRAITOR_MAP = 'afk_traitor_whisper', TRIO = ['royal', 'knight', 'mage'], FOES = { '反王肯恩': 1, '賽尼斯(首領)': 1 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var male = function (a) { var v = String(a && a.avatar || ''); return v === '王子' || v.charAt(0) === '男'; };
  var trio = function () {
    var p = P(); if (!p) return false;
    var party = [p].concat(GiranPartyView.combatAllies(p)).filter(Boolean);
    if (party.length !== 3 || !party.every(male)) return false;
    var cls = party.map(function (a) { return a.cls; }).sort();
    return cls.join(',') === TRIO.slice().sort().join(',');
  };
  
  var TRAITOR_FOE = /反王|魔女|冥皇|賽尼斯/;   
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
  
  var WRATH = { '反王肯恩(謀叛)': 1, '魔女賽尼斯(謀叛)': 1 }, WRATH_T = 50;
  var tk = function () { return (typeof state !== 'undefined' && state) ? Number(state.ticks) || 0 : 0; };
  function wrath(m) { return !!(m && m._afkWrathUntil && tk() <= m._afkWrathUntil); }
  var shakeLog = false;
  var step = function () {
    if (!inTraitor()) { shakeLog = false; return; }
    var p = P(); if (!p) return;
    if (!shakeLog && (p.guardsV2 || []).some(function (g) { return g && g.city === 'aden_elite'; })) {
      shakeLog = true;
      try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#94a3b8">【撼動】</span>亞丁禁衛軍望著謀叛者的旗幟，遲遲沒有舉起武器……', 'magic'); } catch (e) {}
    }
    (mapState.mobs || []).forEach(function (m) {
      if (!m || m._dead || !WRATH[m.n] || m._afkWrathDone || !(m.curHp > 0) || m.curHp > (m.hp || 0) * 0.5) return;
      m._afkWrathDone = true; m._afkWrathUntil = tk() + WRATH_T;
      try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#f97316">【不動怒威】</span>' + m.n + ' 的怒氣化成了鎧甲——5 秒內造成的傷害 +50%、受到的傷害 −50%！', 'enemy'); } catch (e) {}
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
      try { if (typeof logCombat === 'function' && !state.ff) logCombat('<span class="font-bold" style="color:#e879f9">【觸發者】</span>十六門技藝在隊伍裡共鳴，光環展開。', 'magic'); } catch (e) {}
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

  
  var isDagger = function (id) { try { return !!id && getWeaponTags(id).indexOf('匕首') >= 0; } catch (e) { return false; } };
  var darkDual = function (a) { return !!(a && a.cls === 'dark' && a.rebirth > 0 && !a.classicMode && (!T || T.enabled('hiddenbonus'))); };
  var wrapG = function (name, mk) { if (typeof W[name] !== 'function') return; var o = W[name]; W[name] = mk(o); try { (0, eval)(name + ' = window.' + name); } catch (e) {} };
  wrapG('warriorDualWieldWpnOk', function (o) { return function (id) { var p = P(); if (p && p.cls === 'dark') return darkDual(p) && isDagger(id) && !(DB.items[id] && DB.items[id].relicMandatoryTwoHand); return o.apply(this, arguments); }; });
  wrapG('dualWieldOffhandOk', function (o) { return function () { var p = P(); if (p && p.cls === 'dark') return !!(darkDual(p) && p.eq && p.eq.wpn && isDagger(p.eq.wpn.id)); return o.apply(this, arguments); }; });
  wrapG('allyWarriorDualWieldWpnOk', function (o) { return function (a, id) { if (a && a.cls === 'dark') return darkDual(a) && isDagger(id) && !(DB.items[id] && DB.items[id].relicMandatoryTwoHand); return o.apply(this, arguments); }; });
  wrapG('allyDualWieldOffhandOk', function (o) { return function (a) { if (a && a.cls === 'dark') return !!(darkDual(a) && a.eq && a.eq.wpn && isDagger(a.eq.wpn.id)); return o.apply(this, arguments); }; });
  
  ['dualWieldOffhandAttack', 'allyDualWieldOffhandAttack'].forEach(function (fn, i) {
    wrapG(fn, function (o) { return function () {
      var a = i ? arguments[0] : P(); if (!(a && a.cls === 'dark') || typeof W.logCombat !== 'function') return o.apply(this, arguments);
      var oL = W.logCombat, sw = function (msg) { if (typeof msg === 'string') arguments[0] = msg.replace(/迅猛雙斧/g, '暗影雙刃'); return oL.apply(this, arguments); };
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
  var runeCrit = function (a) { var R = W.__afkRuneFx; try { return !!(R && R.N(a, '雷') > 0 && R.N(a, '裂') > 0); } catch (e) { return false; } };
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
    
    
    if (sk && (sk._afkSuId === 'sk_meteor' || sk.n === '流星雨')) {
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
      if (pain >= pMax && !t._afkMagicRift) { t._afkMagicRift = riftN(); t.mr = Math.max(0, (Number(t.mr) || 0) - t._afkMagicRift); try { if (typeof logCombat === 'function') logCombat('<span class="font-bold" style="color:#c084fc">【魔裂】</span>' + (t.n || '') + ' 的魔力護壁裂開了。', 'magic'); } catch (e) {} }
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
    knight:   { forms: ['死亡騎士', '烈焰的死亡騎士', '騎士范德', '銀光騎士', '黃金騎士', '白金騎士'], cloth: ['金牛座聖衣', '巨蟹座聖衣'], f: { taken: 0.90, atk: 1.10 }, c: { taken: 0.85, atk: 1.15 } },
    royal:    { forms: ['反王肯恩'], cloth: ['獅子座聖衣'], f: { merc: 1.10, foe: 1.10 }, c: { merc: 1.15, foe: 1.15 } },
    elf:      { forms: ['夏納', '真夏納', '銀光巡守', '黃金巡守', '白金巡守'], cloth: ['射手座聖衣'], f: { bow: 1.15 }, c: { bow: 1.25 } },
    mage:     { forms: ['黑長者', '巴風特', '銀光法師', '黃金法師', '白金法師'], cloth: ['水瓶座聖衣', '處女座聖衣'], f: { spell: 1.10, mp: 0.80 }, c: { spell: 1.15, mp: 0.70 } },
    dark:     { forms: ['黑暗精靈', '黑暗妖精刺客', '黑暗巡守'], cloth: ['天蠍座聖衣'], f: { crit: 1.30 }, c: { crit: 1.50 } },
    warrior:  { forms: ['巨人', '獨眼巨人', '重裝歐姆'], cloth: ['摩羯座聖衣'], f: { two: 1.15, hp: 1.10 }, c: { two: 1.25, hp: 1.15 } },
    dragon:   { forms: ['炎魔', '格利芬'], cloth: ['白羊座聖衣'], f: { dragon: 1.15 }, c: { dragon: 1.25 } },
    illusion: { forms: ['賽尼斯', '艾莉絲', '莉絲安'], cloth: ['雙子座聖衣', '雙魚座聖衣'], f: { illu: 1.15, taken: 0.95 }, c: { illu: 1.25, taken: 0.90 } }
  };
  var LIBRA = { name: '天秤座聖衣', dealt: 1.05, taken: 0.95 };
  var polyName = function (a) { try { var f = a && (a._setPoly || ((a.buffs && a.buffs.poly > 0) ? a.poly : null)); return f && f.n ? String(f.n) : ''; } catch (e) { return ''; } };
  var pfOf = function (a) {
    if (!a || !a.cls || a.classicMode || !hOn(a)) return null;
    var n = polyName(a); if (!n) return null;
    if (n === LIBRA.name) return { libra: 1 };
    var row = PF[a.cls]; if (!row) return null;
    if (row.cloth.indexOf(n) >= 0) return row.c;
    for (var i = 0; i < row.forms.length; i++) { var fm = row.forms[i]; if (n === fm || (fm === '夏納' && n.indexOf('夏納') >= 0)) return row.f; }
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
      try { var a = opt && opt.actor; if (a && amount > 0 && opt.origin === 'class' && isMember(a)) { var x = pfOf(a); if (x && x.dragon) { var s = W.LineageClassCore && W.LineageClassCore.skills && W.LineageClassCore.skills.get(String(opt.source || '')); if (s && s.type === '龍魔法') arguments[1] = amount * x.dragon; } } } catch (e) {}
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
  if (T && T.register) T.register({ id: 'dropcap', name: '掉落種類下修 30%', group: '遊戲玩法',
    desc: '每次擊殺從怪物掉落表擲中的物品種類下修 30%（擲中 10 種只給 7 種、3 種給 2 種），席琳夢域鏡下修 40%；掉落表上本來就 100% 的必掉物品不算' });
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
  if (__T && __T.register) __T.register({ id: 'giltas', name: '異界祭壇（吉爾塔斯副本）', desc: '只在席琳夢域鏡：長老會議廳的次元裂隙，用次元時空鑰匙進入異界祭壇挑戰吉爾塔斯', group: '遊戲玩法' });
  if (__T && !__T.enabled('giltas')) { console.log('[AFK] 外掛開關「異界祭壇」已關閉'); return; }
  var W = window;
  if (typeof DB === 'undefined' || !DB.mobs || !DB.items || !DB.maps) return;
  var MAP = 'afk_giltas_altar', NAME = '異界祭壇', TOWN = 'town_elder_council', NPC_ID = 'npc_afk_gt_rift';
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
    afk_gt_frag_up: { n: '次元時空鑰匙碎片(上)', c: 'text-cyan-300', img: 'assets/icons/items/時空裂痕碎片.png', d: '從上半身的吉爾塔斯身上剝落的鑰匙上半截。和碎片(下)一起帶到長老會議廳的「次元裂隙」，就能組成次元時空鑰匙。' },
    afk_gt_frag_down: { n: '次元時空鑰匙碎片(下)', c: 'text-cyan-300', img: 'assets/icons/items/時空裂痕碎片.png', d: '冥皇丹特斯在謀叛的密室裡藏著的鑰匙下半截。和碎片(上)一起帶到長老會議廳的「次元裂隙」，就能組成次元時空鑰匙。' },
    afk_gt_key: { n: '次元時空鑰匙', c: 'text-fuchsia-300', img: 'assets/icons/items/古代鑰匙.png', d: '兩截碎片合而為一的鑰匙，能打開通往異界祭壇的門。在長老會議廳的「次元裂隙」使用。' },
    afk_gt_orb: { n: '信仰的寶珠', c: 'text-yellow-200', img: 'assets/icons/items/神秘水晶球.png', d: '真‧死亡騎士冥皇丹特斯至死緊握的寶珠，裡面封著一縷不滅的信仰。帶在身上，真‧吉爾塔斯的致死圓形結界就傷不了你和你的隊伍。' }
  };
  Object.keys(ITEMS).forEach(function (id) {
    if (DB.items[id]) return;
    var x = ITEMS[id];
    DB.items[id] = { n: x.n, type: 'etc', c: x.c, img: x.img, d: x.d, p: 0, gachaWeight: 0, noUse: true, weight: 0 };
    try { if (typeof MISC_BOOK_EXCLUDED !== 'undefined') MISC_BOOK_EXCLUDED[id] = true; } catch (e) {}
  });

  
  var sg = DB.mobs.sanct_giltas || { n: '吉爾塔斯', lv: 99, s: 'L', beh: '主動', race: '異界生物', boss: true, hard: true, e: 'none', hp: 440000, ac: -99, mr: 300, atkSpd: 2, dmg: [5, 158], db: 403, hit: 132 };
  var half = clone(sg);
  Object.assign(half, { n: '半身吉爾塔斯', lv: 99, hp: 300000, exp: 9000, goldMin: 50000, goldMax: 150000, afkGt: 2 });
  delete half.mag2; delete half.mag3; delete half.mag4;
  var trueG = clone(sg);
  Object.assign(trueG, { n: '真‧吉爾塔斯', lv: 100, hp: 632000, ac: -110, mr: 300, dmg: [5, 170], db: 440, hit: 140, exp: 30000, goldMin: 200000, goldMax: 500000, afkGt: 3 });
  delete trueG.mag2; delete trueG.mag3; delete trueG.mag4;
  DB.mobs.afk_gt_half = half; DB.mobs.afk_gt_true = trueG;
  var FOLLOW = ['thebes_horus', 'thebes_anubis', 'tikal_boss_m', 'tikal_boss_f'].filter(function (id) { return !!DB.mobs[id]; });
  DB.maps[MAP] = FOLLOW.concat(['afk_gt_half', 'afk_gt_true']);
  var LAYERS = [
    { n: '第一層・異界的守門者', ids: FOLLOW, conc: 2, msg: '時空的裂縫裡走出四道身影——底比斯與提卡爾的守護者擋在祭壇前。' },
    { n: '第二層・半身吉爾塔斯', ids: ['afk_gt_half'], conc: 1, msg: '祭壇上浮現吉爾塔斯的上半身，牠的眼睛在裂縫的另一頭盯著你。' },
    { n: '第三層・真‧吉爾塔斯', ids: ['afk_gt_true'], conc: 1, msg: '裂縫徹底撕開。奪回全部力量的吉爾塔斯，以完整的身軀踏上了祭壇。' }
  ];
  
  try {
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
    var names = get('MOB_ANIM_NAMES');
    ['半身吉爾塔斯', '真‧吉爾塔斯'].forEach(function (n) {
      var src = '吉爾塔斯', target = (typeof MOB_ANIM_ALIAS !== 'undefined' && MOB_ANIM_ALIAS[src]) || src;
      if (!names || !names.has(src)) return;
      if (typeof MOB_ANIM_ALIAS !== 'undefined') MOB_ANIM_ALIAS[n] = target;
      SETS.forEach(function (s) { if (s && s.has && s.has(src)) s.add(n); });
      OBJS.forEach(function (o) { if (o && o[src] != null && o[n] == null) o[n] = o[src]; });
    });
    [half, trueG].forEach(function (m) { if (!m.img) m.img = sg.img || 'assets/icons/monsters/吉爾塔斯.png'; });
  } catch (e) { console.warn('[AFK-giltas] 動畫', e); }
  
  var SPELL = {
    red: { skn: '火紅流星雨', dmg: [10, 160], db: 600, ele: 'fire', alwaysHit: true },
    green: { skn: '綠色毒氣', dmg: [10, 140], db: 500, ele: 'wind', alwaysHit: true, sec: { type: 'poison', pbase: 400, d: 400, tick: 2, dur: 10 } },
    gold: { skn: '金色沙塵暴', dmg: [10, 160], db: 600, ele: 'earth', alwaysHit: true }
  };
  try { if (typeof MOB_PARTY_AOE_SKILLS !== 'undefined' && MOB_PARTY_AOE_SKILLS.add) Object.keys(SPELL).forEach(function (k) { MOB_PARTY_AOE_SKILLS.add(SPELL[k].skn); }); } catch (e) {}
  var COLOR = { black: { n: '黑', kind: null, css: '#a3a3a3' }, red: { n: '紅', kind: 'melee', css: '#f87171' }, green: { n: '綠', kind: 'ranged', css: '#4ade80' }, gold: { n: '金', kind: 'magic', css: '#facc15' } };
  var BAR_EVERY = 100, BAR_DUR = 50, DEATH_EVERY = 450, DEATH_DELAY = 40;   

  
  try { window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat([MAP]); } catch (e) {}
  try { SPECIAL_AREA_BG[MAP] = 'assets/area/1920x1080/時空裂痕戰場.jpg'; } catch (e) {}
  try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[MAP]) MAP_DESC[MAP] = '時空裂縫盡頭的祭壇，吉爾塔斯在此奪回全部的力量。'; } catch (e) {}
  try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[MAP] = NAME; } catch (e) {}

  var clearedToday = function () { var p = P(); return !!(p && p._afkGtDay === dayKey()); };
  var hasOrb = function () { return cntOf('afk_gt_orb') > 0; };
  var run = null;
  var enter = function () {
    var p = P(); if (!p) return false;
    if (!dreamOn()) { sys('<span class="text-amber-300">裂隙另一頭一片死寂——異界祭壇只在席琳夢域鏡開啟。</span>'); return false; }
    if (clearedToday()) { sys('<span class="text-amber-300">今天已經打倒過真‧吉爾塔斯了，裂隙要到明天（每天 00:00（台灣時間））才會再次張開。</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(MAP)) return false;
    if (!take('afk_gt_key', 1)) { sys('<span class="text-red-400">沒有次元時空鑰匙。</span>'); return false; }
    sys('<span class="text-fuchsia-300 font-bold">你把次元時空鑰匙插進裂隙，門的另一頭是' + NAME + '。</span>');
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
    if (cntOf('afk_gt_frag_up') < 1 || cntOf('afk_gt_frag_down') < 1) { sys('<span class="text-red-400">需要次元時空鑰匙碎片(上)與(下)各 1 個。</span>'); return false; }
    take('afk_gt_frag_up', 1); take('afk_gt_frag_down', 1);
    gainItem('afk_gt_key', 1, true);
    sys('<span class="text-fuchsia-300">兩截碎片在裂隙的光裡接合——你得到了次元時空鑰匙。</span>');
    try { renderTabs(true); saveGame(); } catch (e) {}
    return true;
  };

  
  try {
    var town = DB.towns && DB.towns[TOWN];
    if (town && Array.isArray(town.npcs) && !town.npcs.some(function (x) { return x.id === NPC_ID; }))
      town.npcs.push({ id: NPC_ID, n: '次元裂隙', title: '異界祭壇', type: 'craft', d: '長老會議廳角落裂開的一道時空縫隙，另一頭隱約傳來吉爾塔斯的低吼。湊齊次元時空鑰匙，就能穿過它前往異界祭壇。「裂痕的另一頭，有人在往這邊看。」' });
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED[NPC_ID]) NPC_SPR_FIXED[NPC_ID] = '6690';
  } catch (e) {}
  var render = function (div) {
    var up = cntOf('afk_gt_frag_up'), dn = cntOf('afk_gt_frag_down'), key = cntOf('afk_gt_key'), orb = hasOrb(), done = clearedToday();
    var row = function (t, ok) { return '<div>' + (ok ? '<span class="text-emerald-300">✔</span>' : '<span class="text-slate-500">✘</span>') + ' ' + t + '</div>'; };
    div.innerHTML = '<div class="text-sm space-y-2">'
      + '<div class="text-slate-300">裂縫的另一頭，吉爾塔斯正一點一點奪回失去的身軀。要阻止牠，就得用兩截鑰匙打開這道門。</div>'
      + row('次元時空鑰匙碎片(上) ×' + up + '（受詛咒的黑暗妖精聖地・吉爾塔斯）', up > 0)
      + row('次元時空鑰匙碎片(下) ×' + dn + '（謀叛者的低語・冥皇丹特斯）', dn > 0)
      + row('次元時空鑰匙 ×' + key, key > 0)
      + row('信仰的寶珠（崩壞的長老會議廳・真‧死亡騎士 冥皇丹特斯）：' + (orb ? '持有，全隊免疫致死圓形結界' : '沒有——致死圓形結界會讓全隊陣亡'), orb)
      + row('身在席琳夢域鏡（異界祭壇只在席琳夢域鏡開啟）', dreamOn())
      + row('今日' + (done ? '已通關（明天再來）' : '尚未通關'), !done)
      + '<div class="text-xs text-slate-400">三層：異界的守門者 → 半身吉爾塔斯 → 真‧吉爾塔斯。反擊屏障每 10 秒張開 5 秒：紅＝彈近距離、綠＝彈遠距離、金＝彈魔法、黑＝不彈，結束後放對應的全體魔法。中途離開要重來，鑰匙不退。</div>'
      + '<button type="button" class="btn w-full" data-gt="combine"' + (up > 0 && dn > 0 ? '' : ' disabled') + '>組成次元時空鑰匙</button>'
      + '<button type="button" class="btn w-full mt-1" data-gt="enter"' + (key > 0 && !done && dreamOn() ? '' : ' disabled') + '>進入' + NAME + '（消耗 1 把鑰匙）</button></div>';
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
    sys('<span class="font-bold" style="color:#c084fc">【' + NAME + '】' + L.n + '</span>　' + L.msg);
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
    if (hasOrb()) { clog('<span class="font-bold" style="color:#fde68a">【信仰的寶珠】</span>寶珠綻放出溫暖的光，致死圓形結界在光裡碎成灰燼。', 'player'); return; }
    clog('<span class="font-bold" style="color:#ef4444;text-shadow:0 0 8px #7f1d1d">【致死圓形結界】</span>' + m.n + ' 的結界收攏——沒有信仰庇護的人全數倒下。');
    var p = P();
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) { a.curHp = 0; a._downed = true; a._reviveCd = 150; } });
    if (!p.dead) { p.hp = 0; try { if (typeof killPlayer === 'function') killPlayer(); } catch (e) {} }
  };
  var gtTick = function () {
    if (typeof mapState === 'undefined' || mapState.current !== MAP || !P() || P().dead) return;
    if (!dreamOn()) { sys('<span class="text-amber-300">離開了席琳夢域鏡，異界祭壇的裂縫在你身後闔上。</span>'); setMapSelectors(TOWN); changeMap(true); return; }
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
        clog('<span class="font-bold" style="color:' + C.css + '">【' + C.n + '色反擊屏障】</span>' + m.n + (C.kind ? ' 張開屏障（5 秒）：' + { melee: '近距離', ranged: '遠距離', magic: '魔法' }[C.kind] + '攻擊會被反彈，結束時施放' + SPELL[c].skn + '。' : ' 張開黑色屏障（5 秒）：不反彈，放心攻擊。'));
      }
      if (m.afkGt === 3) {
        if (m._gtDeathPend && t >= m._gtDeathPend) { m._gtDeathPend = 0; deathCircle(m); }
        else if (!m._gtDeathPend && t - m._gtDeathAt >= DEATH_EVERY) {
          m._gtDeathAt = t; m._gtDeathPend = t + DEATH_DELAY;
          clog('<span class="font-bold" style="color:#ef4444">【致死圓形結界】</span>' + m.n + ' 腳下展開血紅的圓陣——4 秒後，圓陣裡的一切都會死去。' + (hasOrb() ? '（信仰的寶珠微微發燙）' : ''));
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
      W.logCombat = function (h) { if (typeof h === 'string') arguments[0] = h.replace('【血壁空間】', '【反擊屏障】'); return oLog.apply(this, arguments); };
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
          if (m.n === '吉爾塔斯' && cur === 'cursed_dark_elf_sanctuary') { m._afkGtPaid = true; gainItem('afk_gt_frag_up', 1, true); sys('<span class="text-cyan-300">吉爾塔斯消散時掉下了半截鑰匙——次元時空鑰匙碎片(上)。</span>'); }
          else if (m.n === '冥皇丹特斯' && m.afkTraitor) { m._afkGtPaid = true; gainItem('afk_gt_frag_down', 1, true); sys('<span class="text-cyan-300">冥皇丹特斯的懷裡滾出半截鑰匙——次元時空鑰匙碎片(下)。</span>'); }
          else if (cur === 'collapsed_elder_council_hall' && /冥皇丹特斯/.test(m.n || '') && !m.afkTraitor && !hasOrb()) { m._afkGtPaid = true; gainItem('afk_gt_orb', 1, true); sys('<span class="text-yellow-200 font-bold">真‧死亡騎士冥皇丹特斯鬆開了手，一顆發著微光的寶珠滾到你腳邊——信仰的寶珠。</span>'); }
        }
      } catch (e) { console.warn('[AFK-giltas] drop', e); }
      try {
        if (m && m._dead && m._afkGtLayer && !m._afkGtCounted && run && !run.done && cur === MAP) {
          m._afkGtCounted = true; run.killed++;
          if (run.killed >= run.need) {
            if (run.layer + 1 < LAYERS.length) { sys('<span class="text-emerald-300">' + LAYERS[run.layer].n.split('・')[0] + '肅清完畢，裂縫又撕開了一些。</span>'); startLayer(run.layer + 1); }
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
    var c = 50 + Math.floor(Math.random() * 51); if (DB.items.sherine_crystal) { gainItem('sherine_crystal', c, true); got.push('席琳結晶 ×' + c); }
    if (DB.items.afk_asc_shard) { var k = 2 + Math.floor(Math.random() * 4); gainItem('afk_asc_shard', k, true); got.push('昇華支配碎片 ×' + k); }
    if (Math.random() < REWARD_RATE.sword) { var sid = rollSword(); if (sid) { gainItem(sid, 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items[sid].n + '</span>'); } }
    
    if (DB.items.ttmi_5413 && Math.random() < 0.001) { gainItem('ttmi_5413', 1, true); got.push('<span class="text-yellow-300 font-bold">' + DB.items.ttmi_5413.n + '</span>'); }
    var card = cardRow && cardRow.itemId;
    if (card && DB.items[card] && Math.random() < REWARD_RATE.card) { gainItem(card, 1, true); got.push('<span class="text-cyan-200 font-bold">' + DB.items[card].n + '</span>'); }
    sys('<span class="text-yellow-300 font-bold">🏆 真‧吉爾塔斯倒在祭壇上，時空的裂縫緩緩闔起。裂縫闔起前，你聽見夢的深處傳來四聲龍吟——被喚醒的四龍，正替她們的母親守著最後一道門。</span>你得到了：' + got.join('、') + '。今天的異界祭壇已通關。');
    setTimeout(function () { try { if (mapState.current === MAP) { setMapSelectors(TOWN); changeMap(true); try { saveGame(); } catch (e) {} } } catch (e) {} }, 1500);
  };

  
  
  
  
  
  var SWORD = 'wpn_gt_sword';
  var NOT_FX = new Set(['n', 'type', 'slot', 'relic', 'noEnhance', 'dmgS', 'dmgL', 'hit', 'dmgBonus', 'req', 'p', 'gachaWeight', 'd', 'c', 'img',
    'isBow', 'ranged', 'rapidfire', 'rapidMax', 'isWand', 'qigu', 'chainsword', 'oneHand', 'w2h', 'isArrow', 'noConsume', 'eff', 'comboRate', 'ele',
    'extraMp', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'mr', 'mdmg', 'mpR', 'hpR', 'mhp', 'mmp', 'dr', 'magicHit', 'relicRole', 'h', 'classicOk',
    'maxLv', 'noBleed', 'tag', 'bowHit', 'bowDmg', 'extraDmg', 'relicBase', 'relicPlus', 'relicFx', 'relicBleedBonus', 'safe', 'maxEn',
    'ac', 'er', 'resFire', 'resWater', 'resWind', 'resEarth', 'weight', 'fireNullifyTicks', 'armguard', 'cls',
    'relicCatalogId', 'relicStage', 'relicRuntime', 'relicLore', 'relicAsc', 'relicEvo', 'relicFxRes', 'noAscUp', 'gmOnly', 'heavyMult', 'legend', 'spd']);
  var BASE = { n: '真‧吉爾塔斯之劍', type: 'wpn', w2h: true, dmgS: 60, dmgL: 66, hit: 15, dmgBonus: 15, spd: 1, req: 'royal,knight,mage,elf,dark,illusion,dragon,warrior', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true,
    eff: 'cleave', heavyMult: 2, ignHardSkin: true, afkGtSword: true, c: 'text-yellow-300', img: 'assets/icons/weapons/吉爾塔斯之劍.png',
    d: '真‧吉爾塔斯奪回全身時握在手中的劍——世上只有這一把（唯一，昇華支配等級，無法強化）。持有者造成的傷害 −50%。每次攻擊 65% 施放一種全體魔法：火紅流星雨（吃近距離傷害）、金色沙塵暴（吃魔法傷害）、綠色毒霧（吃遠距離傷害）；重擊率 80%、重擊傷害 ×2；命中時暈眩 3 秒、切割必定觸發，並疊加流血、灼熱、中毒各一層（最多 5 層）。' };
  if (!DB.items[SWORD]) DB.items[SWORD] = clone(BASE);
  var TAGS = ['雙手劍'];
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
      names.push(src.n + (copied ? '' : '（無新特效→四抗 +3）'));
    });
    if (res) ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (f) { d[f] = (Number(d[f]) || 0) + res; });
    d.afkGtFx = fx.slice();
    d.d = BASE.d + ' 〔遺物詞條：' + names.join('、') + '〕';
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
    { n: '火紅流星雨', css: '#f87171', stat: 'meleeDmg', mr: false },
    { n: '金色沙塵暴', css: '#facc15', stat: 'magicDmg', mr: true },
    { n: '綠色毒霧', css: '#4ade80', stat: 'rangedDmg', mr: false, poison: true }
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
    if (n) clog('<span class="font-bold" style="color:' + sp.css + '">【' + sp.n + '】</span>' + (actor === P() ? '你' : (actor._allyName || '傭兵')) + '的' + esc0(((DB.items[actor.eq.wpn.id] || {}).n) || '真‧吉爾塔斯之劍') + '迸發異界之力，' + n + ' 個敵人共受到 ' + Math.floor(tot).toLocaleString() + ' 點傷害。', 'player');
  };
  var after = function (actor, t, hp0) {
    var w = actor && actor.eq && actor.eq.wpn && DB.items[actor.eq.wpn.id]; if (!w || !w.afkGtSword) return;
    var lost = t ? hp0 - Math.max(0, t.curHp) : 0;
    if (t && lost > 0 && !t._dead && t.curHp > 0) {
      var sv = player; if (actor !== P()) player = actor;
      try { if (typeof applyMobStatus === 'function') applyMobStatus(t, { kind: 'stun', dur: 3 }, '真‧吉爾塔斯之劍'); } catch (e) {}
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
      delete form.classMorph; form.n = '時空・支配者吉爾塔斯'; form.c = 'afk-card-spacetime'; form.cardMonster = '吉爾塔斯'; form.cardVisualBase = '吉爾塔斯';
      var lore = '奪回全身的異界霸主。卡裡封著的不只是牠的形貌，還有牠握劍時的那份支配。';
      var sp = '異界霸主（必須裝備真‧吉爾塔斯之劍）：六項能力各 +75、五屬性抗性各 +300、最終減傷 +300';
      A.registerCatalog({ spacetime: [{ id: CARD_ID, n: '時空・支配者吉爾塔斯', form: form, prototype: '吉爾塔斯', role: '異界霸主', lore: lore, unique: true, bonus: {}, special: sp,
        desc: lore + ' ' + (F.description ? F.description('spacetime') : '') + ' 唯一卡：只在異界祭壇掉落，不會從時空合成或碎片指定取得。特殊能力「' + sp + '」。' }] });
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
  console.log('[AFK-giltas] 已啟用：吉爾塔斯副本「異界祭壇」（長老會議廳・次元裂隙）');
})();

}catch(e){try{console.error("[pack] afk-giltas.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items || !DB.towns || !DB.towns.town_aden || typeof TRIAL_Q === 'undefined') { console.warn('[AFK-aden-quests] 缺少任務系統，略過'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var CLASSES = ['knight', 'mage', 'elf', 'dark', 'illusion', 'warrior', 'dragon', 'royal'];

  
  var QI = {
    afk_aq_letter: { n: '凍結的密函', img: 'assets/icons/items/古老的交易文件.png', d: '被冰封在禁衛兵鎧甲夾層裡的密函，封蠟上壓著反王肯恩的紋章。' },
    afk_aq_shard: { n: '被污染的元素碎片', img: 'assets/icons/items/原石碎片.png', d: '元素守護者體內被黑魔法染黑的碎片，散發著與魔女賽尼斯相同的氣息。' },
    afk_aq_mask: { n: '妖怪的盟約面具', img: 'assets/icons/armors/影子面具.png', d: '日出之國妖怪們戴著的面具，內側刻著與亞丁叛黨締結的盟約。' },
    afk_aq_core: { n: '變異的魔族核心', img: 'assets/icons/items/炎魔之心.png', d: '魔族實驗室培養的變異核心，這是魔女賽尼斯拿來跟魔族交換的貨物。' },
    afk_aq_contract: { n: '地獄的契約書殘頁', img: 'assets/icons/items/妖魔搜索文件.png', d: '冥皇丹特斯與地獄簽下的契約書殘頁，字跡用黑色的血寫成。' },
    afk_aq_order: { n: '風龍的密令', img: 'assets/icons/items/古老的交易文件.png', d: '風龍棲息地的魔物隨身帶著的密令，蓋著風龍林德拜爾的爪印——叛黨連龍都借來了。' }
  };
  Object.keys(QI).forEach(function (id) { var x = QI[id]; if (!DB.items[id]) DB.items[id] = { n: x.n, type: 'etc', p: 0, c: 'text-sky-300', img: x.img, noUse: true, gachaWeight: 0, questItem: true, d: x.d + '（亞丁的陰影任務道具）' }; });

  
  var ZOMG_TXT = '安定值 +9、最高 +9；只能在亞丁的佐姆格用祝福的強化卷軸強化。';
  var SET_TXT = '【亞丁近衛】五件套：最大 HP +100、額外傷害 +1、額外命中 +1、魔防 +5；六件套（含王室勳章）：最大 HP 再 +100、五屬性抗性 +10、額外傷害／命中再 +1。';
  var base = function (o) { return Object.assign({ type: 'arm', safe: 9, maxEn: 9, req: 'all', p: 50000, gachaWeight: 0, afkZomg: true, afkAdenSet: true, c: 'text-amber-200' }, o); };
  var ARMS = {
    arm_aden_helm: base({ n: '亞丁近衛頭盔', slot: 'helm', ac: 4, mr: 6, hpR: 3, img: 'assets/icons/armors/鋼鐵頭盔.png', d: '亞丁王室近衛的制式頭盔。AC 4、魔防 +6、HP 自然恢復 +3。' }),
    arm_aden_gloves: base({ n: '亞丁近衛手套', slot: 'gloves', ac: 3, extraHit: 2, img: 'assets/icons/armors/鋼鐵手套.png', d: '亞丁王室近衛的鋼鐵手套。AC 3、額外命中 +2。' }),
    arm_aden_boots: base({ n: '亞丁近衛長靴', slot: 'boots', ac: 3, er: 2, img: 'assets/icons/armors/鋼鐵長靴.png', d: '亞丁王室近衛的長靴。AC 3、遠距離迴避 +2。' }),
    arm_aden_cloak: base({ n: '亞丁近衛斗篷', slot: 'cloak', ac: 3, mr: 6, img: 'assets/icons/armors/龍騎士斗篷.png', d: '繡著亞丁王室徽章的斗篷。AC 3、魔防 +6。' }),
    arm_aden_armor: base({ n: '亞丁近衛盔甲', slot: 'armor', ac: 10, dr: 2, hpR: 4, img: 'assets/icons/armors/鋼鐵金屬盔甲.png', d: '亞丁王室近衛的全身鎧。AC 10、傷害減免 +2、HP 自然恢復 +4。' })
  };
  ARMS.acc_aden_medal = Object.assign({ type: 'acc', slot: 'amulet', safe: 9, maxEn: 9, req: 'all', p: 120000, gachaWeight: 0, afkZomg: true, afkAdenSet: true, c: 'text-amber-200', ac: 2, mr: 5, mhp: 50, img: 'assets/icons/accessories/守護項鍊.png', n: '亞丁王室勳章', d: '亞丁王室頒給近衛隊長的勳章，背面刻著「守護王座者」。AC 2、魔防 +5、最大 HP +50。' });
  var SET_IDS = Object.keys(ARMS);
  Object.keys(ARMS).forEach(function (id) { var d = ARMS[id]; d.d += ZOMG_TXT + SET_TXT; if (!DB.items[id]) DB.items[id] = d; });
  
  var WPN = {
    wpn_aden_sword: { src: 'wpn_longsword', n: '亞丁近衛長劍', req: 'knight,royal,dragon', dmgS: 14, dmgL: 16, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/拉斯塔巴德長劍.png', txt: '小／大傷 14／16、命中 +3、額外傷害 +3' },
    wpn_aden_axe: { src: 'wpn_battleaxe', n: '亞丁近衛戰斧', req: 'warrior', dmgS: 22, dmgL: 22, hit: 2, dmgBonus: 3, img: 'assets/icons/weapons/戰斧.png', txt: '小／大傷 22／22、命中 +2、額外傷害 +3' },
    wpn_aden_bow: { src: 'wpn_elfbow', n: '亞丁近衛長弓', req: 'elf', dmgS: 4, dmgL: 4, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/拉斯塔巴德弓.png', txt: '小／大傷 4／4、命中 +3、額外傷害 +3' },
    wpn_aden_wand: { src: 'wpn_crystalwand', n: '亞丁近衛魔杖', req: 'mage,illusion', dmgS: 3, dmgL: 3, hit: 0, mdmg: 3, magicHit: 2, mpR: 5, img: 'assets/icons/weapons/光束強化魔杖.png', txt: '魔法傷害 +3、魔法命中 +2、MP 自然恢復 +5' },
    wpn_aden_dual: { src: 'wpn_dual_silver', n: '亞丁近衛雙刀', req: 'dark', dmgS: 15, dmgL: 12, hit: 3, dmgBonus: 3, img: 'assets/icons/weapons/幽暗雙刀.png', txt: '小／大傷 15／12、命中 +3、額外傷害 +3' }
  };
  var CLS_WPN = { knight: 'wpn_aden_sword', royal: 'wpn_aden_sword', dragon: 'wpn_aden_sword', warrior: 'wpn_aden_axe', elf: 'wpn_aden_bow', mage: 'wpn_aden_wand', illusion: 'wpn_aden_wand', dark: 'wpn_aden_dual' };
  Object.keys(WPN).forEach(function (id) {
    var w = WPN[id], s = DB.items[w.src]; if (DB.items[id] || !s) return;
    var d = JSON.parse(JSON.stringify(s));
    ['legend', 'relic', 'procSkill', 'procRate', 'p', 'd', 'mpR', 'mdmg', 'int', 'str', 'dex', 'con', 'wis', 'cha'].forEach(function (k) { delete d[k]; });
    Object.assign(d, { n: w.n, req: w.req, dmgS: w.dmgS, dmgL: w.dmgL, hit: w.hit, safe: 9, maxEn: 9, p: 80000, gachaWeight: 0, afkZomg: true, img: w.img, c: 'text-amber-200',
      d: '亞丁王室近衛的制式武器。' + w.txt + '。' + ZOMG_TXT });
    if (w.dmgBonus) d.dmgBonus = w.dmgBonus; if (w.mdmg) d.mdmg = w.mdmg; if (w.magicHit) d.magicHit = w.magicHit; if (w.mpR) d.mpR = w.mpR;
    DB.items[id] = d;
    try { if (typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[w.src] && !WEAPON_TAGS[id]) WEAPON_TAGS[id] = WEAPON_TAGS[w.src].slice ? WEAPON_TAGS[w.src].slice() : WEAPON_TAGS[w.src]; } catch (e) {}
  });

  
  var QUESTS = [
    { lv: 55, key: 'aden55', title: '冰封的密函', item: 'afk_aq_letter', need: 5, map: '冰之女王的宮殿', mobs: ['冰之女王禁衛兵(弓)', '冰之女王禁衛兵(矛)'], reward: ['arm_aden_helm'], scrolls: [['scroll_armor_b', 2]],
      story: '自從反王肯恩被逐出亞丁，城裡就不斷有人收到不署名的冰封密函。追查下來，送信的是冰之女王宮殿的禁衛兵——叛黨把信藏在他們的鎧甲夾層裡。去把那些密函帶回來。' },
    { lv: 60, key: 'aden60', title: '元素的背叛', item: 'afk_aq_shard', need: 6, map: '慾望洞穴（水／火／風之領域）', mobs: ['水之守護者', '火之守護者', '風之守護者'], reward: ['arm_aden_gloves'], scrolls: [['scroll_armor_b', 2]],
      story: '密函裡提到「元素已經聽命於魔女」。慾望洞穴的守護者向來中立，現在卻開始攻擊路過的冒險者。取回牠們體內被染黑的元素碎片，我要確認那是不是賽尼斯的黑魔法。' },
    { lv: 65, key: 'aden65', title: '日出之國的盟約', item: 'afk_aq_mask', need: 5, map: '日出之國城墎', mobs: ['嗚釜', '鎌鼬', '轆轤首', '唐傘小僧'], reward: ['arm_aden_boots'], scrolls: [['scroll_armor_b', 2]],
      story: '碎片上的黑魔法確實是賽尼斯的手筆。更糟的是，她還派使者渡海去了日出之國，向那裡的妖怪借兵。妖怪們戴著的面具，就是盟約的信物——把面具帶回來。' },
    { lv: 70, key: 'aden70', title: '魔族實驗室的交易', item: 'afk_aq_core', need: 5, map: '魔族實驗室2樓', mobs: ['實驗變異怪(咆哮翼魔)', '實驗變異怪(水晶惡魔)', '實驗變異怪(蝦蟹異魔)'], reward: ['arm_aden_cloak'], scrolls: [['scroll_weapon_b', 3]], clsWeapon: true,
      story: '日出之國的盟約只是開始。叛黨的軍資來自魔族——賽尼斯用魔族實驗室培養的變異核心換取黃金與傭兵。毀掉那些實驗變異怪，把核心帶回來當證據。這把近衛武器，你拿去用吧。' },
    { lv: 75, key: 'aden75', title: '地獄的契約', item: 'afk_aq_contract', need: 5, map: '支配者傲慢之塔5樓', mobs: ['地獄的魔法師', '地獄的鋼鐵高崙'], reward: ['arm_aden_armor'], scrolls: [['scroll_armor_b', 3], ['scroll_weapon_b', 2]],
      story: '下一條線索指向冥皇丹特斯：他在支配者傲慢之塔與地獄締約，要用死者的軍隊替肯恩打開王座。燒掉那些契約書，帶回殘頁。' },
    { lv: 80, key: 'aden80', title: '風龍的密使', item: 'afk_aq_order', need: 6, map: '風龍棲息地', mobs: ['佩利克', '菲爾菲爾', '瑪依奴'], reward: ['acc_aden_medal'], scrolls: [['scroll_armor_b', 3], ['scroll_weapon_b', 3]],
      story: '契約書燒掉了，但肯恩沒有停手。災厄守望者希爾芙帶來消息：風龍棲息地的魔物開始替叛黨送信——他們要向風龍林德拜爾借風暴的力量，從天上攻進亞丁。去把那些密令搶回來。這枚王室勳章是王座對你的承諾：等你查完這條線，亞丁的告密者伊菈會告訴你叛黨最後藏身的地方（謀叛者的低語）。' }
  ];
  QUESTS.forEach(function (q) {
    CLASSES.forEach(function (cls) {
      var k = q.key + '_' + cls; if (TRIAL_Q[k]) return;
      var rw = q.reward.slice(); if (q.clsWeapon && CLS_WPN[cls]) rw.push(CLS_WPN[cls]);
      TRIAL_Q[k] = { cls: cls, lv: q.lv, npc: '近衛隊長 雷歐', reqs: [[q.item, q.need]], rewards: rw, afkAden: q.key };
      try { (TRIAL_ITEM_Q[q.item] = TRIAL_ITEM_Q[q.item] || []).push(k); } catch (e) {}
    });
    try { if (typeof MOB_DROPS !== 'undefined') q.mobs.forEach(function (mn) { MOB_DROPS[mn] = MOB_DROPS[mn] || []; if (!MOB_DROPS[mn].some(function (x) { return x[0] === q.item; })) MOB_DROPS[mn].push([q.item, 1]); }); } catch (e) {}
    try { if (typeof WH_NO_STORE !== 'undefined' && WH_NO_STORE.indexOf(q.item) < 0) WH_NO_STORE.push(q.item); } catch (e) {}
    try { if (typeof TRIAL_ITEM_CLASS !== 'undefined') TRIAL_ITEM_CLASS[q.item] = CLASSES.slice(); } catch (e) {}   
  });
  var keyOf = function (q, p) { return q.key + '_' + (QC(p || P() || {}) || ''); };
  var prevDone = function (i, p) { return i === 0 || trialQStateFor(p || P(), keyOf(QUESTS[i - 1], p)) === 2; };
  
  (W.__afkQGates = W.__afkQGates || []).push(function (key, p) { var i = QUESTS.findIndex(function (q) { return String(key || '').indexOf(q.key + '_') === 0; }); return i > 0 && !prevDone(i, p) ? '近衛隊長 雷歐：先把「' + QUESTS[i - 1].title + '」的事辦完再說。' : ''; });
  if (typeof W.trialQAccept === 'function') {
    var oAcc = W.trialQAccept;
    W.trialQAccept = function (key) {
      var i = QUESTS.findIndex(function (q) { return String(key || '').indexOf(q.key + '_') === 0; });
      if (i > 0 && !prevDone(i)) { sys('<span class="text-amber-300">近衛隊長 雷歐：先把「' + QUESTS[i - 1].title + '」的事辦完再說。</span>'); return; }
      return oAcc.apply(this, arguments);
    };
  }

  
  if (typeof W.trialQComplete === 'function') {
    var oDone = W.trialQComplete;
    W.trialQComplete = function (key) {
      var q = QUESTS.filter(function (x) { return String(key || '').indexOf(x.key + '_') === 0; })[0], before = q ? trialQState(key) : 0;
      var r = oDone.apply(this, arguments);
      try { if (q && before === 1 && trialQState(key) === 2) { q.scrolls.forEach(function (x) { gainItem(x[0], x[1], true, true); }); sys('<span class="text-amber-200">近衛隊長 雷歐另外交給你：' + q.scrolls.map(function (x) { return DB.items[x[0]].n + ' ×' + x[1]; }).join('、') + '。</span>'); saveGame(); } } catch (e) {}
      return r;
    };
  }
  
  var aden = DB.towns.town_aden; aden.npcs = aden.npcs || [];
  var NPCS = [
    { id: 'npc_aden_leo', n: '近衛隊長 雷歐', title: '任務', type: 'quest', pos: [26, 52], d: '亞丁王室近衛的隊長雷歐，正暗中追查反王肯恩復辟的陰謀。55～80 級的冒險者可以向他接取「亞丁的陰影」任務。' },
    { id: 'npc_zomg', n: '佐姆格', title: '強化', type: 'craft', pos: [58, 70], spr: '1768', d: '亞丁王室的老鐵匠佐姆格，近衛的裝備都出自他的手。只有他能用祝福的強化卷軸替亞丁近衛裝備強化（最高 +9，不會失敗）。' }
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
    var h = '<div class="alq" style="margin-top:0"><div class="alq-head"><span class="alq-title">📜 劇情「亞丁的陰影」</span><span class="alq-sum">已完成 ' + done + '／' + n + ' 章</span></div>'
      + '<div class="alq-intro">「反王肯恩還沒死心。他和魔女賽尼斯、冥皇丹特斯勾結，想奪回亞丁的王座。我需要能打的人替我追查線索。」</div>';
    QUESTS.forEach(function (q, i) {
      var k = keyOf(q, p), st = trialQStateFor(p, k), c = TRIAL_Q[k] || { reqs: [], rewards: [] }, reqs = c.reqs || [];
      var ok = reqs.every(function (r) { return have(r[0]) >= r[1]; });
      var s = st === 2 ? 'done' : !prevDone(i, p) ? 'lock' : (p.lv || 1) < q.lv ? 'lv' : st === 0 ? 'new' : ok ? 'ready' : 'active';
      var ext = (s === 'done' || s === 'ready' || s === 'active') ? U.extOf(k, rr) : { blocks: '', anc: {} };
      var reqH = reqs.map(function (r) { var d = DB.items[r[0]] || {}, hv = have(r[0]); return U.chip(r[0], d.n || r[0], 'text-sky-300', '<span class="' + (hv >= r[1] ? 'ok' : 'no') + '">' + Math.min(hv, r[1]) + '</span>/' + r[1]); }).join('');
      var rwH = (c.rewards || []).map(function (id) { var d = DB.items[id] || {}; return U.chip(id, d.n || id, U.colorOf(id), '', '', ext.anc[d.n] || ''); }).join('');
      var firstH = q.scrolls.map(function (x) { return U.chip(x[0], (DB.items[x[0]] || {}).n || x[0], U.colorOf(x[0]), '×' + x[1]); }).join('');
      var body = '<div class="alq-story">' + esc(q.story) + '</div><div class="alq-meta">地點：<b>' + esc(q.map) + '</b>（' + q.mobs.map(esc).join('、') + '）</div>'
        + U.row('需求：', reqH) + U.row('獎勵：', rwH) + U.row('首次另送：', firstH);
      h += '<div class="alq-ch s-' + s + '"><div class="alq-chh"><span class="alq-no">亞丁的陰影 ' + (i + 1) + '／' + n + '</span><span class="alq-cht">' + esc(q.title) + '</span><span class="alq-lv">Lv' + q.lv + '</span><span class="alq-badge s-' + (s === 'new' ? 'new' : s) + '">' + U.STN[s] + '</span></div>';
      if (s === 'done') h += '<details class="alq-more"><summary>回顧這一章</summary>' + body + '</details>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      else {
        h += body + '<div class="alq-act">';
        if (s === 'lock') h += '<span class="alq-note">完成「' + esc(QUESTS[i - 1].title) + '」後才能接取。</span>';
        else if (s === 'lv') h += '<span class="alq-warn">需要等級 ' + q.lv + ' 以上才能接取此任務。</span>';
        else if (s === 'new') h += '<button class="btn bg-amber-800 hover:bg-amber-700 py-2 px-4 font-bold" onclick="trialQAccept(\'' + k + '\',\'' + rr + '\')">接取任務</button><span class="alq-note">接取後擊殺指定怪物 100% 掉落・無法存入倉庫</span>';
        else if (s === 'ready') h += '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-2 px-4 font-bold" onclick="trialQComplete(\'' + k + '\',\'' + rr + '\')">交付任務（獲得全部獎勵）</button>';
        else h += '<span class="alq-warn">尚未備齊。</span><span class="alq-note">擊殺指定怪物必定掉落，集滿為止。</span>';
        h += '</div>' + (ext.blocks ? '<div class="alq-ext">' + ext.blocks + '</div>' : '');
      }
      h += '</div>';
    });
    if (done === n) h += '<div class="alq-outro">「謝謝你。亞丁有個叫伊菈的告密者，她知道肯恩藏身的密室（謀叛者的低語）入口——去找她吧。」</div>';
    div.innerHTML = h + '</div>';
  }
  function renderLeo(div) {
    var p = P(); if (!p || !div) return;
    var U = W.__afkLore && W.__afkLore.questUI;
    if (U) { try { renderLeoNew(div, p, U); return; } catch (e) { console.warn('[AFK-aden-quests] ui', e); } }
    var h = '<div class="text-sm space-y-2"><div class="text-slate-300">「反王肯恩還沒死心。他和魔女賽尼斯、冥皇丹特斯勾結，想奪回亞丁的王座。我需要能打的人替我追查線索。」</div>';
    QUESTS.forEach(function (q, i) {
      var k = keyOf(q, p), st = trialQStateFor(p, k);
      h += '<div class="p-2 rounded border border-slate-700 bg-slate-900/40"><div class="font-bold text-amber-300">亞丁的陰影 ' + (i + 1) + '／' + QUESTS.length + '・' + esc(q.title) + '（Lv' + q.lv + '）</div>';
      h += '<div class="text-xs text-slate-400 my-1">' + esc(q.story) + '</div><div class="text-xs text-slate-400 mb-1">首次完成另送：' + q.scrolls.map(function (x) { return (DB.items[x[0]] || {}).n + ' ×' + x[1]; }).join('、') + '</div><div class="text-xs text-slate-400 mb-1">地點：' + esc(q.map) + '（' + q.mobs.map(esc).join('、') + '）</div>';
      if (st !== 2 && !prevDone(i, p)) h += '<div class="text-xs text-slate-500">完成「' + esc(QUESTS[i - 1].title) + '」後才能接取。</div></div>';
      else h += (typeof trialQHTML === 'function' ? trialQHTML(k, 'afkRenderLeo').replace(/⚔️ \d+ 級試煉/, '任務進度').replace(/接取試煉任務/g, '接取任務').replace(/完成試煉（獲得全部獎勵）/g, '交付任務（獲得全部獎勵）').replace(/試煉/g, '任務') : '') + '</div>';
    });
    if (QUESTS.every(function (q) { return trialQStateFor(p, keyOf(q, p)) === 2; })) h += '<div class="text-xs text-fuchsia-300">「謝謝你。亞丁有個叫伊菈的告密者，她知道肯恩藏身的密室（謀叛者的低語）入口——去找她吧。」</div>';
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
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    var g = listGear().filter(function (x) { return x.it.uid === uid; })[0]; if (!g) return { ok: false, msg: '找不到這件裝備。' };
    var en = Number(g.it.en) || 0; if (en >= MAXEN) return { ok: false, msg: '已經是 +' + MAXEN + '（最高）。' };
    var sid = scrollFor(g.d); if (cntOf(sid) < 1) return { ok: false, msg: '沒有' + (DB.items[sid] || {}).n + '。' };
    questConsumeId(sid, 1);
    var add = 1;   
    g.it.en = Math.min(MAXEN, en + Math.max(1, add));
    try { if (g.eq && typeof calcStats === 'function') calcStats(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = '佐姆格用祝福的卷軸敲了幾下：' + g.d.n + ' +' + en + ' → +' + g.it.en + '。';
    sys('<span class="text-amber-200">' + esc(msg) + '</span>');
    return { ok: true, msg: msg, en: g.it.en };
  }
  function renderZomg(div) {
    var p = P(); if (!p || !div) return;
    var gs = listGear();
    var h = '<div class="text-sm space-y-2"><div class="text-slate-300">「近衛的裝備是我打的，別拿外面那些來路不明的卷軸亂敲。拿祝福的卷軸來，我保證不會壞。」</div>'
      + '<div class="text-xs text-slate-400">亞丁近衛裝備安定值 +9、最高 +9；每次消耗 1 張祝福的強化卷軸（武器用祝福武捲、防具用祝福防捲），每次固定 +1、不會失敗。持有：祝福的 對武器施法的卷軸 <b>' + cntOf('scroll_weapon_b') + '</b>｜祝福的 對盔甲施法的卷軸 <b>' + cntOf('scroll_armor_b') + '</b></div>';
    if (!gs.length) h += '<div class="text-xs text-slate-500">你身上沒有亞丁近衛裝備（向近衛隊長 雷歐接「亞丁的陰影」任務取得）。</div>';
    gs.forEach(function (g) {
      var en = Number(g.it.en) || 0, sid = scrollFor(g.d), can = en < MAXEN && cntOf(sid) > 0;
      h += '<div class="flex items-center gap-2 p-2 rounded border border-slate-700 bg-slate-900/40"><span class="flex-1"><b class="text-amber-200">+' + en + ' ' + esc(g.d.n) + '</b>' + (g.eq ? ' <small class="text-emerald-300">（裝備中）</small>' : '') + '</span>'
        + '<button class="btn py-1 px-3 font-bold" data-zomg="' + esc(g.it.uid) + '"' + (can ? '' : ' disabled') + '>' + (en >= MAXEN ? '已達 +9' : (g.d.type === 'wpn' ? '用祝福武捲強化' : '用祝福防捲強化')) + '</button></div>';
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
  var deny = function () { sys('<span class="text-amber-300">亞丁近衛裝備只能在亞丁的「佐姆格」用祝福的強化卷軸強化。</span>'); };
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
  console.log('[AFK-aden-quests] 已啟用：亞丁的陰影 55～80 級任務、佐姆格祝福強化');
})();

}catch(e){try{console.error("[pack] afk-aden-quests.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
