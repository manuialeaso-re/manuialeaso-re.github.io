

(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, K = W.__afkNpcKit, L = W.__afkLore;
  if (T && T.register) T.register({ id: 'dimrelic', name: '次元遺物', group: '遊戲內容', desc: '180 件次元遺物（+3 套裝、+5 遺物絕技）與四龍專屬的次元時空武器' });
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
    ['次元裂隙', 'rift', '「現在，她在看你。」'], ['縫口', 'rift', '「……還差一針。」'], ['無盡的守門者', 'rift', '「再往下，就沒有門了。」'], ['象牙塔的喬', 'rift', '「這扇門只能從外面開。」'],
    ['星蝕者 艾斯崔亞', 'crit', '「星星連成線的時候，就有人要分開。」'], ['墜星', 'crit', '「我們曾經也是光。」'], ['搜尋之光', 'crit', '「找到你了。」'], ['監視之眼', 'crit', '「看見了，就要裁決。」'],
    ['水之精靈 賽尼斯', 'heal', '「水會記得。」'], ['水龍 法利昂', 'heal', '「母親……被光切開了。」'], ['最早的那一點光', 'heal', '「我原本只是想照亮一點點地方。」'], ['八歲的阿斯泰', 'heal', '「這顆石頭是藍色的。」'],
    ['殷海薩', 'true', '「我需要。」'], ['反王 肯恩', 'true', '「我答應過要作證。」'], ['冥皇丹特斯', 'true', '「信仰是最後一縷光。」'], ['第二世的你', 'true', '「你又回來了。」'],
    ['墮光天使 阿納金', 'boss', '「號角吹了幾千年，我也累了。」'], ['天梯守衛', 'boss', '「天梯只往上。」'], ['地龍 安塔瑞斯', 'boss', '「大地不會忘記。」'], ['火龍 巴拉卡斯', 'boss', '「火會說真話。」'],
    ['時之蛀蟲', 'stack', '「咔嚓、咔嚓、咔嚓。」'], ['第一世的你', 'stack', '「……別回頭看天上的光。」'], ['長老會議', 'stack', '「我們投票決定了你的死。」'], ['呼喊者', 'stack', '「再大聲一點。」'],
    ['映照者 米菈', 'mirror', '「鏡子裡的你比較誠實。」'], ['你的倒影', 'mirror', '「我才是先站在這裡的那個。」'], ['守門影', 'mirror', '「窗外是冬至的夜。」'], ['風龍 林德拜爾', 'mirror', '「風從不停留。」'],
    ['熔岩挖掘者 博格', 'fire', '「再深一點，就是心臟。」'], ['燃燼的礦工', 'fire', '「鑽機不能停。」'], ['四大軍王', 'fire', '「王冠是燒紅的鐵。」'], ['黑暗大法師 哈汀', 'fire', '「你身上的時間是倒著流的。」'],
    ['深淵的大王烏賊', 'ink', '「（墨在水裡散開了）」'], ['斷掉的觸手', 'ink', '「（還在動）」'], ['亡靈船長', 'ink', '「這艘船不靠岸。」'], ['裂痕的窺視者', 'ink', '「我從縫裡看了你很久。」'],
    ['停擺之主 克羅諾斯塔', 'speed', '「時間是我停下來的。」'], ['鏽蝕的鐘匠', 'speed', '「這座鐘慢了一千年。」'], ['鐘擺守衛', 'speed', '「左、右、左、右。」'], ['伊娃的鎖鏈', 'speed', '「這不是我的水。」']
  ];
  
  
  var TH_N = { cmd: '指揮', guard: '守護', holy: '聖光', range: '遠射', spell: '法術', venom: '毒影', smash: '重擊', weak: '弱點', phantom: '幻象', blood: '血咒', pet: '同伴', rift: '裂隙' };
  var THEMES = ['cmd', 'guard', 'holy', 'range', 'spell', 'venom', 'smash', 'weak', 'phantom', 'blood', 'pet', 'rift'];
  var TH = {
    cmd: [[['傭兵造成的傷害 +4%', ['mercOut', 0.04]], ['你打的目標被「集火」5 秒：全隊對牠的傷害 +10%', ['focusMark', 5, 0.10]]],
      [['傭兵受到的傷害 −4%', ['mercTaken', 0.04]], ['全隊受到的傷害 −6%', ['partyTaken', 0.06]]],
      [['全隊造成的傷害 +2%', ['partyOut', 0.02]], ['每 30 秒，全隊 8 秒內造成的傷害 +15%', ['rally', 30, 8, 0.15]]]],
    guard: [[['傷害減免 +6', ['stat', 'dr', 6]], ['被攻擊時 8% 機率反擊，造成該次傷害的 150%', ['counter', 0.08, 1.5]]],
      [['受到的傷害 −2%', ['taken', 0.02, '']], ['單次受到超過最大 HP 20% 的傷害時，該次 −30%（20 秒冷卻）', ['bigHit', 0.2, 0.3, 20]]],
      [['最大 HP +3%', ['stat', 'mhpPct', 3]], ['HP 低於 30% 時受到的傷害 −15%', ['taken', 0.15, 'low30']]]],
    holy: [[['吸血 2%', ['leech', 0.02]], ['全隊（含傭兵）每 10 秒回復 2% HP', ['regenParty', 0.02, 10]]],
      [['受到的治療 +5%', ['healIn', 0.05]], ['每 10 秒回復 3% HP', ['regen', 0.03, 10]]],
      [['打倒怪物回復 2% HP', ['killHeal', 0.02]], ['全隊受到的治療 +10%', ['partyHealIn', 0.10]]]],
    range: [[['遠距離傷害 +5%', ['out', 0.05, 'ranged']], ['命中時 5% 機率再射一次，再射出的那一發 50% 機率再射一次', ['copy', 0.05], ['copyChain', 0.5]]],
      [['受到的近距離傷害 −4%', ['mDR', 0.04]], ['迴避 +5、受到的近距離傷害再 −6%', ['stat', 'er', 5], ['mDR', 0.06]]],
      [['命中 +4', ['stat', 'hit', 4]], ['爆擊傷害 +20%', ['stat', 'critDmg', 20]]]],
    spell: [[['魔法傷害 +5%', ['out', 0.05, 'magic']], ['施法間隔 −8%、魔法爆擊傷害 +20%', ['cast', 0.08], ['stat', 'magicCritDmg', 20]]],
      [['魔防 +10', ['stat', 'mr', 10]], ['受到的魔法傷害 −8%', ['magTaken', 0.08]]],
      [['每 30 秒回復 5% MP', ['mp', 0.05, 30]], ['每 30 秒再回復 10% MP、施法間隔 −3%', ['mp', 0.10, 30], ['cast', 0.03]]]],
    venom: [[['命中時 5% 機率中毒（每秒該次傷害 20%，5 秒）', ['poison', 0.05, 0.2, 5]], ['中毒最多疊 3 層', ['poisonStack', 3]]],
      [['迴避 +3', ['stat', 'er', 3]], ['受到攻擊時 8% 機率完全迴避', ['dodge', 0.08]]],
      [['對有減益的目標傷害 +4%', ['out', 0.04, 'debuff']], ['對有減益的目標傷害 +10%', ['out', 0.10, 'debuff']]]],
    smash: [[['爆擊傷害 +10%', ['stat', 'critDmg', 10]], ['每第 5 次攻擊傷害 ×2.5', ['everyN', 5, 2.5]]],
      [['HP 低於 30% 時受到的傷害 −6%', ['taken', 0.06, 'low30']], ['HP 低於 30% 時造成的傷害 +20%', ['out', 0.20, 'selfLow30']]],
      [['造成的傷害 +2%', ['out', 0.02, '']], ['對 HP 低於 30% 的目標傷害 +15%', ['out', 0.15, 'low30']]]],
    weak: [[['對頭目傷害 +4%', ['out', 0.04, 'boss']], ['頭目 HP 低於 50% 時對它傷害 +15%', ['out', 0.15, 'bossLow']]],
      [['受到頭目的傷害 −3%', ['taken', 0.03, 'boss']], ['受到頭目的傷害 −8%、魔防 +15', ['taken', 0.08, 'boss'], ['stat', 'mr', 15]]],
      [['同一隻目標每打 10 下傷害 +1%（最多 +10%）', ['same', 0.10]], ['同一目標的加成上限 +10%', ['same', 0.10]]]],
    phantom: [[['命中時 3% 機率複製該次傷害一次', ['copy', 0.03]], ['複製出的那一擊 50% 機率再複製一次', ['copyChain', 0.5]]],
      [['受到的傷害反彈 3%（真實傷害）', ['reflect', 0.03]], ['受到的傷害反彈 8%；「猜忌」受到攻擊時 2% 機率，攻擊者 2 秒內無法攻擊（頭目 0.5 秒）', ['reflect', 0.08], ['doubt', 0.02]]],
      [['暈眩、凍結的時間 −15%', ['cc', 0.15]], ['每 30 秒讓全體敵人暈眩 1.5 秒（頭目 0.3 秒）', ['massStun', 30, 1.5, 0.3]]]],
    blood: [[['吸血 3%', ['leech', 0.03]], ['HP 低於 50% 時造成的傷害 +12%', ['out', 0.12, 'selfLow50']]],
      [['最大 HP +4%', ['stat', 'mhpPct', 4]], ['受到的傷害有 5% 存起來，加在你下一次攻擊上', ['bank', 0.05]]],
      [['每 10 秒回復 1.5% HP', ['regen', 0.015, 10]], ['HP 每少 10%，造成的傷害 +2%（最多 +18%）', ['rage', 0.02, 0.18]]]],
    pet: [[['寵物、召喚物的傷害 +8%', ['petOut', 0.08]], ['寵物、召喚物的傷害再 +12%', ['petOut', 0.12]]],
      [['寵物受到的傷害 −8%', ['petTaken', 0.08]], ['寵物受到的傷害再 −12%', ['petTaken', 0.12]]],
      [['寵物命中 +10%', ['petHit', 0.10]], ['寵物、召喚物每次攻擊回復你 0.2% HP', ['petLeech', 0.002]]]],
    rift: [[['對裂縫敵人傷害 +5%', ['out', 0.05, 'rift']], ['命中時 4% 機率「裂隙斬」：對全體敵人造成該次傷害 80%', ['aoe', 0.04, 0.8]]],
      [['侵蝕扣血每秒少 0.1%', ['erode', 0.1]], ['侵蝕扣血每秒再少 0.2%、侵蝕最低保留 +20', ['erode', 0.2], ['floor', 20]]],
      [['侵蝕最低保留 +10', ['floor', 10]], ['侵蝕最低保留 +30、對裂縫敵人傷害 +5%', ['floor', 30], ['out', 0.05, 'rift']]]]
  };
  
  var WT_TH = {
    '匕首': ['venom', 'smash', 'phantom', 'cmd', 'blood', 'rift'], '單手劍': ['guard', 'holy', 'cmd', 'spell', 'blood', 'weak'], '雙手劍': ['smash', 'guard', 'blood', 'weak', 'cmd', 'rift'],
    '武士刀': ['smash', 'venom', 'weak', 'blood', 'phantom', 'rift'], '單手鈍器': ['holy', 'guard', 'spell', 'cmd', 'pet', 'rift'], '雙手鈍器': ['smash', 'guard', 'holy', 'weak', 'blood', 'rift'],
    '矛': ['weak', 'smash', 'guard', 'cmd', 'blood', 'rift'], '弓': ['range', 'range', 'pet', 'holy', 'venom', 'cmd'], '魔杖': ['spell', 'spell', 'holy', 'pet', 'phantom', 'blood'],
    '奇古獸': ['phantom', 'phantom', 'spell', 'pet', 'holy', 'blood'], '十字弓': ['range', 'venom', 'weak', 'pet', 'cmd'], '鋼爪': ['venom', 'smash', 'blood', 'phantom', 'weak'],
    '雙刀': ['venom', 'smash', 'phantom', 'blood', 'weak'], '鎖鏈劍': ['weak', 'weak', 'blood', 'guard', 'spell']
  };
  
  var FLAV = { royal: 'cmd', knight: 'guard', elf: 'range', mage: 'spell', dark: 'venom', warrior: 'smash', dragon: 'weak', illusion: 'phantom', berserker: 'smash', thunder: 'spell', paladin: 'guard', darkknight: 'venom', runeblade: 'weak' };
  var ROLE = { '魔法騎士': 'spell', '聖騎士': 'holy', '守誓君主': 'guard', '光輝君主': 'holy', '四季詠者': 'holy', '靈契使': 'pet', '星輝導師': 'holy', '亡靈召喚師': 'pet',
    '影刃刺客': 'smash', '夜幕守望': 'guard', '不屈戰衛': 'guard', '戰吼統領': 'cmd', '龍鱗守護者': 'guard', '龍語祭司': 'holy', '幻刃術士': 'spell', '夢靈塑師': 'pet',
    '獸靈鬥士': 'pet', '元素共鳴者': 'pet', '森夢使': 'pet', '翡翠龍使': 'pet' };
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
        else if (t.category === '血咒派') add('blood');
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
  
  var WT = [['匕首', 6, '牙', ['對 HP 低於 30% 的目標傷害 +10%', ['out', 0.10, 'low30']]], ['單手劍', 6, '劍', ['傷害減免 +8', ['stat', 'dr', 8]]], ['雙手劍', 6, '大劍', ['造成的傷害 +4%', ['out', 0.04, '']]],
    ['武士刀', 6, '刃', ['爆擊傷害 +12%', ['stat', 'critDmg', 12]]], ['單手鈍器', 6, '錘', ['命中時 3% 機率暈眩目標 1 秒（頭目無效）、昏迷命中 +3', ['stun', 0.03, 1], ['stunHit', 3]]], ['雙手鈍器', 6, '巨錘', ['對頭目傷害 +5%', ['out', 0.05, 'boss']]],
    ['矛', 6, '長矛', ['一般攻擊波及另一個目標 30%', ['splash', 0.3]]], ['弓', 6, '弓', ['遠距離傷害 +6%', ['out', 0.06, 'ranged']]], ['魔杖', 6, '杖', ['魔法傷害 +6%、施法間隔 −5%', ['out', 0.06, 'magic'], ['cast', 0.05]]],
    ['奇古獸', 6, '靈', ['魔法爆擊傷害 +15%、施法間隔 −5%', ['stat', 'magicCritDmg', 15], ['cast', 0.05]]], ['十字弓', 5, '弩', ['命中時 5% 機率再射一次', ['copy', 0.05]]], ['鋼爪', 5, '爪', ['吸血 2%', ['leech', 0.02]]],
    ['雙刀', 5, '雙刃', ['命中時 5% 機率追加一擊', ['copy', 0.05]]], ['鎖鏈劍', 5, '鎖鏈劍', ['對有減益的目標傷害 +6%', ['out', 0.06, 'debuff']]]];
  var AS = [['頭盔', 'helm', '面具', ['魔防 +10', ['stat', 'mr', 10]]], ['盔甲', 'armor', '甲殼', ['最大 HP +4%', ['stat', 'mhpPct', 4]]], ['內衣', 'tshirt', '內襯', ['五屬性抗性 +20', ['stat', 'res5', 20]]], ['斗篷', 'cloak', '羽翼', ['迴避 +2、受到的遠距離傷害 −5%', ['stat', 'er', 2], ['rDR', 0.05]]],
    ['手套', 'gloves', '手', ['命中 +4', ['stat', 'hit', 4]]], ['長靴', 'boots', '足', ['暈眩、凍結的時間 −10%', ['cc', 0.1]]], ['脛甲', 'shin', '脛骨', ['傷害減免 +6、受到的近距離傷害 −5%', ['stat', 'dr', 6], ['mDR', 0.05]]], ['盾牌', 'shield', '鱗盾', ['受到的傷害 −3%；「信念」受到攻擊時 2% 機率，3 秒內受到的傷害 −30%', ['taken', 0.03, ''], ['faith', 0.02, 0.3]]]];
  var CS = [['戒指', 'ring', 6, '指環', ['造成的傷害 +2%', ['out', 0.02, '']]], ['項鍊', 'amulet', 5, '核心', ['最大 HP +3%', ['stat', 'mhpPct', 3]]], ['耳環', 'ear', 4, '耳語', ['魔防 +8；「嫉妒」命中時 3% 機率，目標 5 秒內受到的傷害 +10%', ['stat', 'mr', 8], ['envy', 0.03, 0.10]]], ['腰帶', 'belt', 5, '束帶', ['受到的傷害 −2%', ['taken', 0.02, '']]]];
  var CATALOG_SLOT = { '匕首': '匕首', '單手劍': '單手劍', '雙手劍': '雙手劍', '武士刀': '武士刀', '單手鈍器': '單手鈍器', '雙手鈍器': '雙手鈍器', '矛': '矛', '弓': '弓', '魔杖': '魔杖', '奇古獸': '奇古獸', '十字弓': '十字弓', '鋼爪': '鋼爪', '雙刀': '雙刀', '鎖鏈劍': '鎖鏈劍', '頭盔': '頭盔', '盔甲': '盔甲', '內衣': '內衣', '斗篷': '斗篷', '手套': '手套', '長靴': '長靴', '脛甲': '脛甲', '盾牌': '盾牌|臂甲', '戒指': '戒指', '項鍊': '項鍊', '耳環': '耳環', '腰帶': '腰帶' };

  
  var SETS = [
    { k: 'rift', n: '裂隙行者', piece: ['對裂縫敵人傷害 +2%', ['out', 0.02, 'rift']], core: { n: '裂隙步', cd: 30, d: '每 30 秒侵蝕的 AC、魔防、抗性扣減 −150' }, six: ['侵蝕扣血每秒少 0.3%', ['erode', 0.3]], nine: ['取回力量 +5%', ['recover', 5]] },
    { k: 'eclipse', n: '星蝕', piece: ['爆擊傷害 +4%', ['stat', 'critDmg', 4]], core: { n: '星蝕', cd: 30, d: '每 30 秒下一次一般攻擊必定 ×2' }, six: ['爆擊率 +2%、爆擊傷害 +20%', ['stat', 'crit', 2], ['stat', 'critDmg', 20]], nine: ['爆擊打頭目時再 +15%', ['out', 0.15, 'bossCrit']] },
    { k: 'tide', n: '潮汐記憶', piece: ['受到的治療 +2%', ['healIn', 0.02]], core: { n: '潮汐', cd: 20, d: '每 20 秒回復 6% HP' }, six: ['每 5 秒回復 2% HP', ['regen', 0.02, 5]], nine: ['全隊受到的傷害 −8%', ['partyTaken', 0.08]] },
    { k: 'seam', n: '縫天', piece: ['命中時追加 20 真實傷害', ['flat', 20]], core: { n: '縫合', cd: 25, d: '每 25 秒對目標造成等於你最大 HP 100% 的真實傷害' }, six: ['每第 4 次攻擊傷害 ×2', ['everyN', 4, 2]], nine: ['受到的傷害 −8%', ['taken', 0.08, '']] },
    { k: 'fallen', n: '墜光', piece: ['對頭目傷害 +2%', ['out', 0.02, 'boss']], core: { n: '墜光', cd: 30, d: '每 30 秒光蝕 −2 層' }, six: ['對頭目傷害 +10%', ['out', 0.10, 'boss']], nine: ['受到頭目的傷害 −10%', ['taken', 0.10, 'boss']] },
    { k: 'endless', n: '無盡', piece: ['戰鬥中每分鐘造成的傷害 +0.5%（最多 +5%）', ['timeOut', 0.05]], core: { n: '無盡', cd: 60, d: '每 60 秒 15 秒內造成的傷害 +20%' }, six: ['戰鬥超過 2 分鐘後造成的傷害 +8%', ['long', 0.08]], nine: ['倒下時以 30% HP 站起（每 10 分鐘一次）', ['revive', 0.3, 600]] },
    { k: 'mirror', n: '倒影', piece: ['迴避 +1', ['stat', 'er', 1]], core: { n: '鏡返', cd: 20, d: '每 20 秒 3 秒內反彈 50% 受到的傷害' }, six: ['命中時 5% 機率複製該次傷害一次', ['copy', 0.05]], nine: ['受到傷害時 10% 機率完全迴避', ['dodge', 0.10]] },
    { k: 'ember', n: '燃燼', piece: ['火屬性抗性 +10', ['stat', 'resFire', 10]], core: { n: '燎原', cd: 15, d: '每 15 秒點燃全體敵人 5 秒（每秒你最近一擊 30%）' }, six: ['對燃燒中的目標傷害 +10%', ['out', 0.10, 'burn']], nine: ['燃燒傷害 ×2', ['burnX', 2]] },
    { k: 'ink', n: '深淵墨', piece: ['命中 +2', ['stat', 'hit', 2]], core: { n: '墨潮', cd: 20, d: '每 20 秒讓全體敵人中墨汁 5 秒（造成的傷害 −30%）' }, six: ['對有減益的目標傷害 +10%', ['out', 0.10, 'debuff']], nine: ['墨汁改為造成的傷害 −50%', ['inkX', 0.2]] },
    { k: 'pendulum', n: '鐘擺', piece: ['暈眩、凍結的時間 −5%', ['cc', 0.05]], core: { n: '停擺', cd: 30, d: '每 30 秒讓全體敵人暈眩 2 秒（頭目 0.5 秒）' }, six: ['每 20 秒下一擊傷害 ×3', ['cdHit', 20, 3]], nine: ['不會被暈眩、凍結（含時間停止）', ['cc', 1]] }
  ];
  SETS.push({ k: 'belief', n: '信念之塔', piece: ['受到的近距離、遠距離傷害各 −1%', ['rDR', 0.01], ['mDR', 0.01]], core: { n: '信念之盾', cd: 30, d: '每 30 秒，6 秒內受到的傷害 −40%' },
    six: ['「嫉妒」命中時 4% 機率，目標 5 秒內受到的傷害 +15%；「猜忌」受到攻擊時 3% 機率，攻擊者 2 秒內無法攻擊', ['envy', 0.04, 0.15], ['doubt', 0.03]],
    nine: ['受到的傷害超過最大 HP 15% 時，接下來 3 秒受到的傷害 −30%（10 秒冷卻）', ['faithBig', 0.15, 0.3, 3, 10]] });   
  
  var PG_N = { cBase: ['職業底效果 +', '%'], cCore: ['流派核心效果 +', '%'], cSkill: ['流派技能傷害 +', '%'], cChain: ['連打 2 下的機率 +', ' 百分點'], cCombo: ['雙核共振冷卻 −', ' 秒'], cBlood: ['血脈效果 +', '%'], cVein: ['命脈・星脈效果 +', '%'], cVeinTeam: ['命脈效果（走命脈時）+', '%'], cVeinSolo: ['星脈效果（走星脈時）+', '%'] };
  var pgTxt = function (k, v) { return PG_N[k][0] + v + PG_N[k][1]; };
  var SET_PG = { rift: [['cBase', 5], ['cCore', 8]], eclipse: [['cChain', 2], ['cVeinSolo', 10]], tide: [['cBlood', 10], ['cVeinTeam', 10]], seam: [['cSkill', 6], ['cCore', 10]],
    fallen: [['cSkill', 8], ['cVeinSolo', 10]], endless: [['cBase', 6], ['cBlood', 10]], mirror: [['cChain', 2], ['cCore', 8]], ember: [['cCore', 6], ['cBlood', 8]],
    ink: [['cCore', 8], ['cVeinTeam', 8]], pendulum: [['cCombo', 2], ['cSkill', 8]], belief: [['cBlood', 8], ['cVeinTeam', 10]] };
  SETS.forEach(function (st) { var g = SET_PG[st.k]; if (!g) return; st.six = st.six.slice(); st.nine = st.nine.slice(); st.six[0] += '；' + pgTxt(g[0][0], g[0][1]); st.six.push(['pg', g[0][0], g[0][1]]); st.nine[0] += '；' + pgTxt(g[1][0], g[1][1]); st.nine.push(['pg', g[1][0], g[1][1]]); });
  var PIECE_PG = ['pg', 'cSkill', 1];   
  
  var seamPg = function (n) { var l = []; if (n > 0) l.push(['pg', 'cSkill', 2 * n]); if (n >= 3) l.push(['pg', 'cCore', 10]); if (n >= 5) { l.push(['pg', 'cBlood', 15]); l.push(['pg', 'cVein', 15]); } return l; };
  var SETK = {}; SETS.forEach(function (s) { SETK[s.k] = s; });
  
  var ULT = {
    w: [{ k: 'collapse', n: '次元崩落', cd: 60, off: true, d: '每 60 秒，下一擊 ×12，同時對其他敵人造成那一擊的 50%' },
      { k: 'ladder', n: '斷羽天梯', cd: 45, off: true, d: '每 45 秒，接下來 5 擊各 ×3' },
      { k: 'stop', n: '時停', cd: 90, off: true, d: '每 90 秒讓全體敵人暈眩 3 秒（頭目 1 秒），8 秒內造成的傷害 +50%' },
      { k: 'tentacle', n: '深淵觸腕', cd: 40, off: true, d: '每 40 秒放出 8 道真實傷害，每道＝你最近一擊，隨機打在敵人身上' },
      { k: 'meteor', n: '星墜', cd: 75, off: true, d: '每 75 秒對全體敵人造成你最大 HP ×3 的真實傷害（頭目 ×1）' },
      { k: 'drill', n: '熔岩鑽頭', cd: 50, off: true, d: '每 50 秒讓目標燃燒 10 秒，每秒＝你最近一擊' },
      { k: 'envyblade', n: '嫉妒之刃', cd: 45, off: true, d: '每 45 秒，全體敵人 8 秒內受到的傷害 +25%' }],
    a: [{ k: 'mirrorwall', n: '鏡面', cd: 60, d: '每 60 秒（有敵人時）4 秒內受到的傷害 −100%' },
      { k: 'song', n: '潮汐之歌', cd: 45, d: '每 45 秒（HP 低於 70% 時）全隊回復 40% HP' },
      { k: 'stitch', n: '縫合', cd: 120, d: 'HP 低於 30% 時自動回到 70%（120 秒冷卻）' },
      { k: 'nolight', n: '無光', cd: 60, d: '每 60 秒（有光蝕時）清除光蝕，6 秒內受到的傷害 −50%' },
      { k: 'death', n: '借來的死亡', cd: 300, d: '受到致命傷害時留下 1 HP、3 秒無敵（300 秒冷卻）' },
      { k: 'scale', n: '龍鱗', cd: 50, d: '每 50 秒（有敵人時）8 秒內受到的傷害 −40%、反彈 20%' },
      { k: 'faithwall', n: '不屈信念', cd: 40, d: '每 40 秒（有敵人時）6 秒內受到的近距離、遠距離傷害 −60%' }],
    c: [{ k: 'agent', n: '代理之人', cd: 120, off: true, d: '每 120 秒，15 秒內造成的傷害 +40%' },
      { k: 'horn', n: '號角', cd: 60, off: true, d: '每 60 秒，10 秒內全隊造成的傷害 +30%' },
      { k: 'stars', n: '群星', cd: 90, off: true, d: '每 90 秒，12 秒內爆擊的傷害再 ×1.5' },
      { k: 'sand', n: '時之沙', cd: 120, d: '每 120 秒（侵蝕超過 100 時）清除侵蝕的 AC、魔防、抗性扣減' },
      { k: 'quickcast', n: '疾詠', cd: 60, off: true, d: '每 60 秒，10 秒內施法間隔 −30%、昏迷命中 +10' }]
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
    d.n = ch[0] + '的' + part; d.p = 0; d.gachaWeight = 0; d.noEnhance = true; d.noSell = true; d.dimRelic = true; d.c = 'text-cyan-300'; d.weight = 0;
    d.img = (base && base.img) || IMG + '原石碎片.png';
    var row = { id: id, cat: cat, slotName: slotName, ch: ch, th: thk, fx: [th[0], p2, null, th[1], null], tpl: tpl };
    d.d = '【次元遺物・' + TH_N[thk] + '】' + ch[2] + '　' + ch[0] + '留在裂縫裡的' + part + '。\n+1：' + th[0][0] + '\n+2：' + p2[0] + '\n+3：隨機套裝\n+4：' + th[1][0] + '\n+5：隨機遺物絕技';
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

  
  var DRG = ['破', '斬', '解', '序'], DRG_FX = [
    '對四大龍造成的傷害 +50%；無視龍之護甲',
    '對四大龍造成的傷害 +100%；無視龍之護甲；四龍房間傷害 −30%',
    '對四大龍造成的傷害 +150%；無視龍之護甲；四龍房間傷害 −50%；龍怒不會疊加',
    '對四大龍造成的傷害 +250%；無視龍之護甲；四龍房間傷害 −75%；龍怒不會疊加；每 30 秒對龍造成最大 HP 1% 的真實傷害'];
  var DRG_EVO = [null, { mirror: 10, frag: 30 }, { mirror: 15, frag: 60 }, { mirror: 20, frag: 100 }];
  var addMat = function (id, n, c, d) { if (!DB.items[id]) DB.items[id] = { n: n, type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: c, img: IMG + '原石碎片.png', d: d }; };
  addMat(XCRY, '異化次元結晶', 'text-cyan-200', '被裂縫扭過的次元結晶。次元遺物製作（500）、覺醒神話技能書要用。次元裂縫副本的頭目 1% 掉落（隊伍人數加成，最多 ×8）。');
  addMat(MERGE, '聚合的蔑視塵埃', 'text-violet-300', '一千份分裂的蔑視塵埃被壓回一起。幻聖紋要用。次元的鍛造師：分裂的蔑視塵埃 1,000＋血龍鑽 5,000 合成。');
  addMat(LSTONE, '次元支配強化石', 'text-yellow-200', '昇華支配強化石在裂縫裡熔成的一顆。阿納金的號角強化要用。次元的鍛造師：昇華支配強化石 100 顆（三種都算）換 1 顆。');
  var dragonTpl = templateOf('單手劍');
  DRG.forEach(function (x, i) {
    var id = 'dimr_dragon_' + i, b = dragonTpl ? DB.items[dragonTpl] : {}, d = { type: 'wpn', dmgS: 5, dmgL: 5, hit: 0, dmgBonus: 0, req: 'all', n: '次元時空・' + x, p: 0, gachaWeight: 0, noEnhance: true, noSell: true, dimRelic: true, dimDragon: i, c: 'text-fuchsia-300', weight: 0, img: b.img || IMG + '原石碎片.png' };
    d.d = '【次元遺物・四龍專屬】「龍的同意，是用時間換的。」只在四龍副本裡有效果：' + DRG_FX[i] + '。' + (i < 3 ? '\n用倒影之鏡 ×' + DRG_EVO[i + 1].mirror + '＋四龍的時空碎片 ×' + DRG_EVO[i + 1].frag + ' 進化成「次元時空・' + DRG[i + 1] + '」（次元的鍛造師）。' : '');
    DB.items[id] = d;
    try { if (dragonTpl && typeof WEAPON_TAGS !== 'undefined' && WEAPON_TAGS[dragonTpl]) WEAPON_TAGS[id] = WEAPON_TAGS[dragonTpl].slice(); } catch (e) {}
  });
  if (!DB.items[FRAG]) DB.items[FRAG] = { n: '四龍的時空碎片', type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: 'text-fuchsia-300', img: IMG + '原石碎片.png', d: '四龍副本・裂縫的龍留下的時空碎片。用來把「次元時空」武器進化。（次元裂縫限定）' };

  
  var PHANTOM = { merge: 100, blood: 1000 };   
  var PH = {
    A: ['Ascend', '遠距離傷害 +6%', ['out', 0.06, 'ranged']], B: ['Bloom', '每 10 秒回復 2% HP', ['regen', 0.02, 10]], C: ['Crown', '對頭目傷害 +5%', ['out', 0.05, 'boss']],
    D: ['Doom', '對 HP 低於 30% 的目標傷害 +10%', ['out', 0.10, 'low30']], E: ['Eclipse', '爆擊傷害 +10%', ['stat', 'critDmg', 10]], F: ['Flame', '命中時 5% 機率點燃（每秒該次 20%，5 秒）', ['burn', 0.05, 0.2, 5]],
    G: ['Gate', '侵蝕扣血每秒少 0.1%', ['erode', 0.1]], H: ['Halo', '受到的治療 +8%', ['healIn', 0.08]], I: ['Ink', '命中時 4% 機率墨汁（目標傷害 −30%、5 秒）', ['ink', 0.04, 5]],
    J: ['Jade', '侵蝕最低保留 +15', ['floor', 15]], K: ['Keep', '受到的傷害 −3%', ['taken', 0.03, '']], L: ['Lumen', '對裂縫敵人傷害 +5%', ['out', 0.05, 'rift']],
    M: ['Mirage', '命中時 3% 機率複製該次傷害', ['copy', 0.03]], N: ['Night', '迴避 +3', ['stat', 'er', 3]], O: ['Oath', '全隊受到的傷害 −3%', ['partyTaken', 0.03]],
    P: ['Pierce', '命中時追加 40 真實傷害', ['flat', 40]], Q: ['Quake', '命中時 4% 機率對其他敵人造成該次 50%', ['aoe', 0.04, 0.5]], R: ['Rift', '對裂縫敵人傷害 +6%', ['out', 0.06, 'rift']],
    S: ['Star', '爆擊率 +1%', ['stat', 'crit', 1]], T: ['Tide', '吸血 1.5%', ['leech', 0.015]], U: ['Umbra', '受到頭目的傷害 −4%', ['taken', 0.04, 'boss']],
    V: ['Vow', '打倒怪物回復 2% HP', ['killHeal', 0.02]], W: ['Wing', '每第 6 次攻擊傷害 ×2', ['everyN', 6, 2]], X: ['Xeno', '每次攻擊追加目標最大 HP 0.2% 真實傷害（頭目 0.02%）', ['pctTrue', 0.002, 0.0002]],
    Y: ['Yield', '每 30 秒回復 8% MP', ['mp', 0.08, 30]], Z: ['Zenith', '每 20 秒下一擊傷害 ×2', ['cdHit', 20, 2]]
  };
  var sigilOf = function (p) { var e = p && p.eq && p.eq.sigil, m = e && /^afk_sigil_([A-Z])$/.exec(e.id); return m ? { it: e, L: m[1] } : null; };
  function phantomUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), sg = sigilOf(p); if (!sg) { sys('<span class="text-amber-300">要先裝備聖紋。</span>'); return; } if (sg.it.phantom) return;
    if (!(W.__afkDimRiftOn && W.__afkDimRiftOn())) { sys('<span class="text-amber-300">要在次元裂縫裡才能升成幻聖紋。</span>'); return; }
    if (cnt(MERGE) < PHANTOM.merge || cnt(BLOOD) < PHANTOM.blood) { sys('<span class="text-amber-300">要聚合的蔑視塵埃 ' + PHANTOM.merge + '＋血龍鑽 ' + PHANTOM.blood + '。</span>'); return; }
    take(MERGE, PHANTOM.merge); take(BLOOD, PHANTOM.blood); sg.it.phantom = 1;
    sys('<span class="font-bold" style="color:#c4b5fd">✦ 聖紋「' + sg.L + '」成了幻聖紋：多了「' + PH[sg.L][0] + '」——' + esc(PH[sg.L][1]) + '。</span>'); try { calcStats(); saveGame(); } catch (e) {}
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
    eDR = ['次元遺物', 0, function (p) { return p === P(); }]; DRm.REDUCE.push(eDR);
    eFL = ['次元遺物', 0, function (p) { return p === P(); }]; DRm.FLOOR.push(eFL);
    DRm.RECOVER.push(['次元遺物套裝效果 裂隙行者（9 件）',   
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
  var isDragon = function (m) { return !!(m && /安塔瑞斯|法利昂|林德拜爾|巴拉卡斯/.test(m.n || '')); };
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
            if (hasUlt('death') && ready('death')) { use('death'); out = Math.max(0, p.hp - 1); B.buffs.invuln = t + 30; clog(tag('借來的死亡') + '死亡被推遲了。'); }
            else if (f.sum('revive').length && t >= B.reviveCd) { var rv = f.sum('revive')[0]; B.reviveCd = t + rv[2] * 10; out = Math.max(0, p.hp - 1); setTimeout(function () { try { p.hp = Math.max(p.hp, Math.floor(p.mhp * rv[1])); } catch (e) {} }, 0); clog(tag('無盡') + '你又站了起來。'); }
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

  
  var tag = function (s) { return '<span class="font-bold" style="color:#67e8f9">【' + s + '】</span>'; };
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
      case '裂隙步': var r = drec(); if (r && r.ero > 0) { r.ero = Math.max(0, r.ero - 150);   try { calcStats(); } catch (e) {} } else ok = false; break;
      case '星蝕': if (tg) B.next.push(2); else ok = false; break;
      case '潮汐': if (p.hp < p.mhp) heal(p, 0.06); else ok = false; break;
      case '縫合': if (tg) hurtMob(tg, p.mhp); else ok = false; break;
      case '墜光': var r3 = drec(); if (r3 && r3.light > 0) { r3.light = Math.max(0, r3.light - 2); try { calcStats(); } catch (e) {} } else ok = false; break;
      case '無盡': if (ms.length) B.buffs.endless = t + 150; else ok = false; break;
      case '鏡返': if (ms.length) B.buffs.mirrorback = t + 30; else ok = false; break;
      case '燎原': if (ms.length) ms.forEach(function (m) { m._dimBurn = { n: 1, per: last * 0.3, until: t + 50 }; }); else ok = false; break;
      case '墨潮': if (ms.length) ms.forEach(function (m) { m._dimInk = t + 50; m._dimInkK = 0.3 + fx().v('inkX'); }); else ok = false; break;
      case '信念之盾': if (ms.length) B.buffs.beliefShield = t + 60; else ok = false; break;
      case '停擺': if (ms.length) ms.forEach(function (m) { stunMob(m, m.boss ? 0.5 : 2); }); else ok = false; break;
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
      var got = '四龍的時空碎片 ×' + n;
      if (Math.random() < 0.1) { gainItem('dimr_dragon_0', 1, true, true); got += '、<b>' + esc(DB.items.dimr_dragon_0.n) + '</b>'; }
      sys('<span class="text-fuchsia-300">' + esc(m.n) + ' 留下了 ' + got + '。</span>');
    } catch (e) {}
  }

  
  var LIB = { en: [100, 150, 200, 250, 500], rate: [100, 80, 60, 40, 100] };
  var WTYPES = WT.map(function (w) { return w[0]; });
  var wpnOf = function (p) { var w = p && p.eq && p.eq.wpn; return w && DB.items[w.id] ? w : null; };
  var isSup = function (it) { var d = it && DB.items[it.id]; return !!(d && d.type === 'wpn' && d.relicEvo != null); };
  var libMats = function () {
    var used = {}, out = {};
    
    
    
    var REL_WT = {
      '單手劍': 'relic_goblin_blade relic_gladiator_scimitar relic_orc_cleaver relic_hobgoblin_grinder relic_orc_butcher relic_pirate_scimitar relic_boss_odi relic_boss_crypt18 relic_fill_m12 relic_fill_m69 relic_fill_b01 relic_echo_sanct_cursed_knight relic_echo_iv_deathsword relic_echo_iv_hatin relic_echo_de_elder_andis relic_echo_sanct_giltas relic_true_dk_flameblade relic_nemesis_runesword',
      '魔杖': 'relic_zombie_shin relic_beholder_gaze relic_boss_melo relic_boss_orcelder relic_boss_pan relic_boss_naga relic_boss_bast relic_boss_desire relic_fill_m14 relic_fill_m31 relic_fill_m42 relic_fill_m47 relic_fill_m70 relic_fill_b09 relic_fill_b19 relic_fill_b34 relic_fill_b40 relic_fill_b48 relic_fill_b74 relic_echo_flame_baless relic_echo_iv_blackelder relic_echo_iv_baless relic_echo_iv_baphomet relic_echo_de_elder_balos relic_echo_de_elder_balud',
      '匕首': 'relic_doberman_fang relic_orc_nail relic_boss_kajie relic_boss_sadtio relic_boss_rat relic_fill_m18 relic_fill_m29 relic_fill_m64 relic_fill_b37 relic_fill_b61 relic_echo_demon_assassin relic_echo_pride_phantom_boss relic_echo_ice_demon relic_echo_chaos_boss',
      '弓': 'relic_giantant_antenna relic_boss_red relic_boss_griffin relic_fill_m13 relic_fill_b33 relic_fill_b69 relic_fill_b76 relic_echo_phoenix',
      '雙手劍': 'relic_venom_fang relic_parrot_beak relic_elmore_greatsword relic_boss_skelwar relic_fill_m25 relic_fill_m43 relic_fill_b17 relic_fill_b22 relic_fill_b42 relic_fill_b66 relic_fill_b75 relic_echo_giant_ancient relic_echo_nm_034 relic_echo_de_elder_taimas',
      '奇古獸': 'relic_croc_soul relic_dream_mushroom_soul relic_dream_flamesoul relic_mini_darkelf relic_echo_ant_kama_king relic_echo_valakas',
      '十字弓': 'relic_whirlwind_xbow relic_modded_crossbow relic_echo_ant_queen',
      '矛': 'relic_bk_lance relic_boss_saka relic_boss_reaper relic_boss_necro relic_fill_m04 relic_fill_m24 relic_fill_m55 relic_fill_b07 relic_fill_b36 relic_fill_b56 relic_fill_b78 relic_echo_skel_spear',
      '鎖鏈劍': 'relic_boss_dela relic_boss_tamer relic_boss_warden relic_fill_b57 relic_echo_pride_marcus_vampire',
      '雙刀': 'relic_boss_scar relic_fill_m19 relic_fill_b15 relic_fill_b71 relic_echo_sanct_cursed_fighter relic_echo_de_elder_captain relic_echo_de_king_slayer relic_echo_iv_demonshadow relic_echo_pride_reaper_boss relic_echo_de_elder_batas',
      '鋼爪': 'relic_boss_wag relic_boss_ghoulking relic_fill_m16 relic_fill_m59 relic_fill_b18 relic_fill_b59 relic_echo_sanct_scavenger relic_echo_chaos_priest_beast relic_echo_flame_demon relic_echo_de_king_baranka relic_echo_pride_panther_boss relic_echo_de_elder_ramas relic_echo_ant_antharas_mad',
      '單手劍/武士刀': 'relic_boss_ronin relic_fill_m20 relic_fill_b77 relic_echo_pride_vander_mob relic_echo_pride_vander_boss',
      '雙手鈍器': 'relic_boss_dwarfgen relic_boss_dudama relic_boss_aruba relic_fill_m48 relic_fill_m71 relic_fill_b04 relic_fill_b30 relic_fill_b73 relic_echo_flame_avatar relic_echo_iv_imp',
      '單手鈍器': 'relic_echo_death_boss'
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
      if (fam === '單手矛' || fam === '雙手矛') fam = '矛';
      if (fam && WTYPES.indexOf(fam) >= 0) out.push(fam);
      if (tg.indexOf('武士刀') >= 0 && out.indexOf('武士刀') < 0) out.push('武士刀');
      return out;
    };
    var qiguRank = function (x) { var bid = libBase(x), d = bid && DB.items[bid]; if (!d || !d.qigu) return 0; return (catalogSlot(bid) === '奇古獸' ? 1 : /^relic_echo_/.test(bid) ? 3 : 2) * 1000 + libRank(x); };
    WTYPES.forEach(function (t) {
      var c = inv().filter(function (x) { return x && !x.lock && !used[x.uid] && (libSlots(x).indexOf(t) >= 0 || (t === '奇古獸' && qiguRank(x) > 0)); });
      if (t === '奇古獸') c.sort(function (a, b) { return qiguRank(a) - qiguRank(b); });
      else c.sort(function (a, b) { return libRank(a) - libRank(b); });
      out[t] = c[0] || null; if (out[t]) used[out[t].uid] = 1;
    });
    return out;
  };
  function liberate() {
    var p = P(), w = wpnOf(p); if (!w || !isSup(w)) { sys('<span class="text-amber-300">要先裝備「至高支配・封」的武器。</span>'); return; }
    if (w.dimLib) { sys('<span class="text-amber-300">已經是次元支配了。</span>'); return; }
    var m = libMats(), miss = WTYPES.filter(function (t) { return !m[t]; }); if (miss.length) { sys('<span class="text-amber-300">還缺這些種類的遺物武器（背包裡、沒上鎖）：' + esc(miss.join('、')) + '。</span>'); return; }
    WTYPES.forEach(function (t) { var x = m[t], i = p.inv.indexOf(x); if (i >= 0) { if ((x.cnt || 1) > 1) x.cnt--; else p.inv.splice(i, 1); } });
    w.dimLib = 1; w.dimLibEn = 0; try { libUnseal(w); } catch (e) {}
    sys('<span class="font-bold" style="color:#67e8f9">✦ ' + esc(DB.items[w.id].n) + ' 掙開了封印——它成了「次元支配」。</span>'); syncFlags(); try { calcStats(); saveGame(); } catch (e) {}
  }
  function libEnhance() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), w = wpnOf(p); if (!w || !w.dimLib) return; var n = w.dimLibEn || 0; if (n >= 5) return;
    var need = LIB.en[n]; if (cnt(DUST) < need) { sys('<span class="text-amber-300">異化星塵不夠（要 ' + need + '）。</span>'); return; }
    if (Math.random() * 100 >= LIB.rate[n]) { sys('<span class="text-amber-300">強化失敗了。（不降級、材料沒有被扣）</span>'); return; }
    take(DUST, need); w.dimLibEn = n + 1;
    sys('<span class="font-bold" style="color:#67e8f9">✦ 次元支配。縫天' + '★'.repeat(w.dimLibEn) + '</span>'); syncFlags(); try { calcStats(); saveGame(); } catch (e) {}
  }
  
  var HORN = { stone: 100, blood: 5000, max: 10, block: [30, 40, 45, 50],
    cost: [null, [100, 5000, 0, 0], [100, 5000, 0, 0], [100, 5000, 0, 0], [200, 10000, 50, 0], [200, 10000, 50, 0], [200, 10000, 50, 0], [300, 20000, 100, 0], [300, 20000, 100, 0], [300, 20000, 100, 0], [500, 50000, 0, 1000]],
    txt: [null, '聖十字之盾擋侵蝕 40%', '聖十字之盾擋侵蝕 45%', '聖十字之盾擋侵蝕 50%', '面板再取回 5%（取回上限 +5%）', '光蝕每層效果 −20%、侵蝕扣血 −20%',
      '次元遺物的主題共鳴 ×1.5 → ×1.6', '流派技能傷害 +10%、流派光環效果 +10%', '次元遺物套裝的 6 件效果 +20%', '套裝的 9 件效果 +20%、縫天的流派能力 +10%',
      '號角之音：每 60 秒全隊 10 秒內造成的傷害 +20%；大絕冷卻 −10%'] };
  var hornOf = function (p) { try { p = p || P(); if (!p || p.classicMode || !(p.eq && p.eq.horn)) return 0; var r = DRm && DRm.rec(p); return Math.max(0, Math.min(HORN.max, Number(r && r.hornLv) || 0)); } catch (e) { return 0; } };
  var hornRift = function (n, p) { return hornOf(p) >= n && inRift(); };
  
  var eyeReso = function (p, th) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.reso(p, th)) || 0 : 0; } catch (e) { return 0; } };
  var eyeSix = function (p, k) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.six(p, k)) || 1 : 1; } catch (e) { return 1; } };
  var eyeNine = function (p) { try { return W.__afkEyeDim ? Number(W.__afkEyeDim.nine(p)) || 1 : 1; } catch (e) { return 1; } };
  var eyeItem = function (p) { var e = p && p.eq && p.eq.eye, d = e && DB.items[e.id]; return d && d.eyeLv === 3 ? e : null; };
  var eyeCost = function (it, n) { var ED = W.__afkEyeDim, d = DB.items[it.id]; return ED ? (d.eyeFour ? ED.EN.costFour : ED.EN.costOne)[n] : null; };
  var eyeNeed = function (c) { return ['異化次元結晶 ×' + c[0]].concat(c[1] ? ['血龍鑽 ' + c[1].toLocaleString()] : []).concat(c[2] ? ['次元支配強化石 ×' + c[2]] : []).concat(c[3] ? ['異界龍鑽 ' + c[3].toLocaleString()] : []).join('＋'); };
  var eyeOk = function (c) { var xd = 0; try { xd = Number(W.__afkWbMonth.xdia.get()) || 0; } catch (e) {} return !!c && cnt(XCRY) >= c[0] && cnt(BLOOD) >= c[1] && cnt(LSTONE) >= c[2] && xd >= c[3]; };
  function eyeUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    var p = P(), it = eyeItem(p); if (!it) { sys('<span class="text-amber-300">要先在魔眼欄裝上次元魔眼或四龍之瞳。</span>'); return; }
    var n = Math.max(0, Number(it.eyeEn) || 0); if (n >= 5) return;
    var c = eyeCost(it, n + 1); if (!eyeOk(c)) { sys('<span class="text-amber-300">要 ' + eyeNeed(c) + '。</span>'); return; }
    take(XCRY, c[0]); if (c[1]) take(BLOOD, c[1]); if (c[2]) take(LSTONE, c[2]); if (c[3]) W.__afkWbMonth.xdia.adjust(-c[3]);
    it.eyeEn = n + 1; var d = DB.items[it.id], L = d.eyeFour ? W.__afkEyeDim.EN.four : W.__afkEyeDim.EN.one;
    sys('<span class="font-bold" style="color:#67e8f9">✦ ' + esc(d.n) + ' 次元強化 +' + it.eyeEn + '（次元裂縫裡）：' + esc(L[it.eyeEn]) + '。</span>'); try { calcStats(); saveGame(); } catch (e) {}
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
      try { if (typeof logCombat === 'function' && !state.ff) logCombat('<span class="font-bold" style="color:#fde047">【號角之音】</span>阿納金的號角響起，全隊 10 秒內造成的傷害 +20%。', 'magic'); } catch (e) {}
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
    var f = function (p, s) { var m = typeof o === 'function' ? o.apply(this, arguments) : 1; try { if (s && s.type === '大絕' && p === P() && hornRift(10)) m *= 0.9; } catch (e) {} return m; };
    f.__afkHorn = 1; W.__afkCdrMult = f;
  };
  W.addEventListener('load', function () { setTimeout(hornCdr, 0); });
  var STONES = ['afk_asc_stone_wpn', 'afk_asc_stone_arm', 'afk_asc_stone_acc'];
  var stoneCnt = function () { return STONES.reduce(function (s, id) { return s + cnt(id); }, 0); };
  var takeStones = function (n) { STONES.forEach(function (id) { var c = Math.min(n, cnt(id)); if (c > 0) { take(id, c); n -= c; } }); };
  var hornNeed = function (n) { var c = HORN.cost[n]; if (!c) return ''; return ['次元支配強化石 ×' + c[0], '血龍鑽 ' + c[1].toLocaleString()].concat(c[2] ? ['異化次元結晶 ×' + c[2]] : []).concat(c[3] ? ['異界龍鑽 ' + c[3].toLocaleString()] : []).join('＋'); };
  var hornXd = function () { try { var X = W.__afkWbMonth; return X && X.xdia ? Number(X.xdia.get()) || 0 : 0; } catch (e) { return 0; } };
  var hornOk = function (n) { var c = HORN.cost[n]; return !!c && cnt(LSTONE) >= c[0] && cnt(BLOOD) >= c[1] && cnt(XCRY) >= c[2] && hornXd() >= c[3]; };
  var hornReq = function (n) { var c = HORN.cost[n], K = W.__afkNpcKit; if (!c || !K) return ''; var l = [K.reqTxt(cnt(LSTONE), c[0], '次元支配強化石'), K.reqTxt(cnt(BLOOD), c[1], '血龍鑽')]; if (c[2]) l.push(K.reqTxt(cnt(XCRY), c[2], '異化次元結晶')); if (c[3]) l.push(K.reqTxt(hornXd(), c[3], '異界龍鑽')); return l.join('　'); };
  function hornUp() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var p = P(), r = drec(); if (!p || !r) return; if (cnt('afk_anakin_horn') < 1 && !(p.eq && p.eq.horn)) { sys('<span class="text-amber-300">你還沒有阿納金的號角。</span>'); return; }
    var lvh = r.hornLv || 0; if (lvh >= HORN.max) return;
    var c = HORN.cost[lvh + 1], X = W.__afkWbMonth, xd = 0; try { xd = X && X.xdia ? Number(X.xdia.get()) || 0 : 0; } catch (e) {}
    if (cnt(LSTONE) < c[0] || cnt(BLOOD) < c[1] || cnt(XCRY) < c[2] || xd < c[3]) { sys('<span class="text-amber-300">要 ' + hornNeed(lvh + 1) + '。</span>'); return; }
    take(LSTONE, c[0]); take(BLOOD, c[1]); if (c[2]) take(XCRY, c[2]); if (c[3]) X.xdia.adjust(-c[3]); r.hornLv = lvh + 1;
    sys('<span class="font-bold" style="color:#fde047">✦ 阿納金的號角 ' + r.hornLv + ' 級（次元裂縫裡）：' + HORN.txt[r.hornLv] + '。</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  function pickStone(k) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;  if (cnt('afk_rd_pick') < 1 || STONES.indexOf(k) < 0) return; take('afk_rd_pick', 1); gainItem(k, 1, true, true); sys('<span style="color:#67e8f9">換到了 ' + esc(DB.items[k].n) + '。</span>'); }
  
  var libUnseal = function (w) { if (w && w.dimLib && W.__afkAcSealedItem && W.__afkAcStampFree && W.__afkAcSealedItem(w)) W.__afkAcStampFree(w); };
  function syncFlags() { var p = P(), r = drec(); if (!p || !r) return; var w = wpnOf(p); r.dimWpn = !!(w && w.dimLib); r.athena = r.dimWpn; r.dimWpn5 = !!(w && w.dimLib && (w.dimLibEn || 0) >= 5); r.supWpn = !!(w && isSup(w) && !w.dimLib); r.libEn = w && w.dimLib ? (w.dimLibEn || 0) : 0; }

  
  var SAND = 'afk_rd_sand', WATER = 'afk_rd_water';
  var REF = { remain: { water: 0, sand: 0, crystal: 100 }, soul: { sand: 30, water: 30 } };
  var SD = function () { return W.__afkSherineDream; };
  var remainsList = function () { var p = P(), sd = SD(); if (!p || !sd) return []; var out = []; Object.keys(p.eq || {}).forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (d && d.remains && e.id !== sd.SOUL && sd.isDream(e)) out.push({ it: e, eq: true }); }); (p.inv || []).forEach(function (e) { var d = e && DB.items[e.id]; if (d && d.remains && e.id !== sd.SOUL && sd.isDream(e) && !e.lock) out.push({ it: e, eq: false }); }); return out; };
  async function riftRefine(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    if(W.LineageSherineForge){try{return await W.LineageSherineForge.refine(uid);}catch(e){alert(e.message);return false;}}
    var x = remainsList().filter(function (r) { return r.it.uid === uid; })[0], c = REF.remain; if (!x || x.it.riftRef) return;
    if (cnt(WATER) < c.water || cnt(SAND) < c.sand || cnt(CRYSTAL) < c.crystal) { sys('<span class="text-amber-300">要席琳的水之記憶 ' + c.water + '、凝結的時之沙 ' + c.sand + '、次元結晶 ' + c.crystal + '。</span>'); return; }
    take(WATER, c.water); take(SAND, c.sand); take(CRYSTAL, c.crystal); x.it.riftRef = 1;
    sys('<span class="font-bold" style="color:#f87171">✦ ' + esc(DB.items[x.it.id].n) + ' 在裂縫裡被重新淬鍊了。</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  var soulItem = function () { var p = P(), sd = SD(); var e = p && sd && p.eq && p.eq[sd.SOUL]; return e && sd.soulRefined && sd.soulRefined(p) ? e : null; };
  function soulMem() { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var e = soulItem(), c = REF.soul; if (!e) { sys('<span class="text-amber-300">要裝著粹煉過的之魂。</span>'); return; } if (e.soulMem) return;
    if (cnt(SAND) < c.sand || cnt(WATER) < c.water) { sys('<span class="text-amber-300">要凝結的時之沙 ' + c.sand + '、席琳的水之記憶 ' + c.water + '。</span>'); return; }
    take(SAND, c.sand); take(WATER, c.water); e.soulMem = 1;
    sys('<span class="font-bold" style="color:#f87171">✦ 之魂想起來了。</span>'); syncSoul(); try { calcStats(); saveGame(); } catch (e2) {}
  }
  function syncSoul() { var r = drec(); if (!r) return; var e = soulItem(); r.soulMem = !!(e && e.soulMem); }

  
  (function () {
    var HID = 'afk_anakin_horn', d = DB.items[HID]; if (!d) return;
    d.type = 'acc'; d.slot = 'horn'; d.req = 'all'; d.ac = 0; d.noEnhance = true; d.noSell = true; d.noTrade = true; d.safe = 0;
    d.d = '墮光天使 阿納金第一次被擊倒第五形態時留下的號角。裝在裝備視窗第二頁「聖紋下面、之鱗上面」那一格。在「次元的鍛造師」強化（最多 3 級）：次元裂縫裡聖十字之盾擋下的侵蝕 30% → 40／45／50%。';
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
      } else { var lb = document.createElement('span'); lb.className = 'equipment-slot-lbl'; lb.textContent = '號角'; b.appendChild(lb); b.title = '阿納金的號角'; }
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
  var mySlot = function (row) { return row.slotName === '盾牌' ? /^(盾牌|臂甲)$/ : new RegExp('^' + row.slotName + '$'); };
  
  
  var relWtBy = null;
  var ARM_SLOT = { helm: '頭盔', armor: '盔甲', tshirt: '內衣', cloak: '斗篷', gloves: '手套', boots: '長靴', shin: '脛甲', amulet: '項鍊', ring: '戒指', ear: '耳環', belt: '腰帶' };
  var srcSlot = function (it) {
    var d = it && DB.items[it.id]; if (!d) return null;
    var bid = d.relicBase || String(it.id).split('~')[0], cs = catalogSlot(bid); if (cs) return cs;
    var bd = DB.items[bid] || d;
    if (bd.type === 'arm' || bd.type === 'acc') { if (bd.slot === 'shield') return bd.armguard || /臂甲/.test(bd.n || '') ? '臂甲' : '盾牌'; return ARM_SLOT[bd.slot] || null; }
    if (bd.type !== 'wpn') return null;
    try { if (!relWtBy) libMats(); } catch (e) {}
    if (relWtBy && relWtBy[bid]) return relWtBy[bid][0];
    var fam = null, tg = [];
    try { fam = typeof atkSpdFamily === 'function' ? atkSpdFamily(bid) : null; } catch (e) {}
    try { tg = typeof getWeaponTags === 'function' ? getWeaponTags(bid) : []; } catch (e) {}
    if (fam === '單手矛' || fam === '雙手矛') fam = '矛';
    if (fam && WTYPES.indexOf(fam) >= 0) return fam;
    if (tg.indexOf('武士刀') >= 0) return '武士刀';
    return null;
  };
  var srcOk = function (it) { var d = it && DB.items[it.id]; if (!d || it.lock || it.dimV || BY[it.id] || d.relicEvo == null || !srcSlot(it)) return false; return d.type !== 'wpn' || !!it.dimLib; };
  var mats = function (uid) { var p = P(), all = inv().concat(p && p.eq ? Object.keys(p.eq).map(function (k) { return p.eq[k]; }) : []); var a = all.filter(srcOk); return uid ? a.filter(function (x) { return x.uid === uid; })[0] : a; };
  var supWpnNotLib = function () { var p = P(), all = inv().concat(p && p.eq ? Object.keys(p.eq).map(function (k) { return p.eq[k]; }) : []); return all.filter(function (x) { var d = x && DB.items[x.id]; return d && d.type === 'wpn' && d.relicEvo != null && !x.dimLib && !x.dimV; }); };
  var newInst = function (id) { var p = P(), before = inv().length; gainItem(id, 1, true, true); var it = inv()[inv().length - 1]; if (!it || it.id !== id) it = inv().filter(function (x) { return x && x.id === id && !x.dimEn && !x._dimNew; }).pop(); return it; };
  function craft(srcUid, dimId) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var src = mats(srcUid), row = BY[dimId]; if (!src || !row) return;
    var sl = srcSlot(src); if (!mySlot(row).test(sl)) { sys('<span class="text-amber-300">部位不同，不能用這個主題。</span>'); return; }
    if (cnt(XCRY) < COST.craft) { sys('<span class="text-amber-300">異化次元結晶不夠（要 ' + COST.craft + '）。</span>'); return; }
    take(XCRY, COST.craft);
    
    if ((src.cnt || 1) > 1) { var p0 = P(), cp = JSON.parse(JSON.stringify(src)); src.cnt--; cp.cnt = 1; cp.uid = 'dv' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); p0.inv.push(cp); src = cp; }
    src.dimV = dimId; src.dimEn = 0; delete src.dimSet; delete src.dimUlt;
    try { if (W.__afkAcStampFree) W.__afkAcStampFree(src); } catch (e) {}   
    sys('<span class="font-bold" style="color:#67e8f9">✦ ' + esc(DB.items[src.id].n) + ' 被裂縫的光照過——「至高的支配」成了「次元」（' + esc(row.ch[0]) + '）。</span>');
    try { calcStats(); saveGame(); } catch (e) {}
  }
  var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  function enhance(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid); if (!it || !rowOf(it)) return; var n = lv(it); if (n >= 5) return;
    var need = COST.en[n], nm = COST.mir[n] || 0; if (cnt(DUST) < need) { sys('<span class="text-amber-300">異化星塵不夠（要 ' + need + '）。</span>'); return; }
    if (nm && cnt(TMIR) < nm) { sys('<span class="text-amber-300">強化到 +' + (n + 1) + ' 還要時光之鏡 ' + nm + ' 個。</span>'); return; }
    if (Math.random() * 100 >= COST.rate[n]) { sys('<span class="text-amber-300">強化失敗了。（不降級、材料沒有被扣）</span>'); return; }
    take(DUST, need); if (nm) take(TMIR, nm); it.dimEn = n + 1; try { if (W.__afkAcStampFree) W.__afkAcStampFree(it); else if (W.__afkAcStamp) W.__afkAcStamp(it); } catch (e) {}
    var msg = '「' + esc(DB.items[it.id].n) + '」強化到 +' + it.dimEn + '。';
    if (it.dimEn === 3 && !it.dimSet) { it.dimSet = pick(SETS).k; msg += '套裝：<b>' + esc(SETK[it.dimSet].n) + '</b>。'; }
    if (it.dimEn === 5 && !it.dimUlt) { it.dimUlt = pick(ULT[rowOf(it).cat]).k; msg += '遺物絕技：<b>' + esc(ULTK[it.dimUlt].n) + '</b>。'; }
    sys('<span class="font-bold" style="color:#67e8f9">✦ ' + msg + '</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  function reroll(uid, what) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid); if (!it || !rowOf(it)) return;
    if (cnt(TMIR) < COST.reroll) { sys('<span class="text-amber-300">時光之鏡不夠。</span>'); return; }
    if (what === 'set' && lv(it) >= 3) { take(TMIR, COST.reroll); var o = it.dimSet; it.dimSet = pick(SETS.filter(function (s) { return s.k !== o; })).k; sys('<span style="color:#67e8f9">套裝重抽：<b>' + esc(SETK[it.dimSet].n) + '</b>。</span>'); }
    else if (false && what === 'ult' && lv(it) >= 5) { take(TMIR, 1); var o2 = it.dimUlt; it.dimUlt = pick(ULT[rowOf(it).cat].filter(function (u) { return u.k !== o2; })).k; sys('<span style="color:#67e8f9">遺物絕技重抽：<b>' + esc(ULTK[it.dimUlt].n) + '</b>。</span>'); }
    try { calcStats(); saveGame(); } catch (e) {}
  }
  
  function swapTheme(uid, rowId) {
    var it = findUid(uid), cur = it && rowOf(it), row = BY[rowId]; if (!cur || !row || it.dimSwap) return;
    if (row.cat !== cur.cat || !mySlot(row).test(cur.slotName)) { sys('<span class="text-amber-300">部位不同，不能換成這個主題。</span>'); return; }
    if (it.dimV) it.dimV = rowId; else it.id = rowId;
    it.dimSwap = 1; VIEW.swap = '';
    sys('<span class="font-bold" style="color:#67e8f9">✦ 次元遺物換成「' + esc(TH_N[row.th]) + '」主題（' + esc(row.ch[0]) + '）。</span>');
    try { calcStats(); saveGame(); } catch (e) {}
  }
  function synth(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    n = Math.max(1, n | 0); var s = COST.synth;
    var can = Math.min(n, Math.floor(cnt(STARDUST) / s.star), Math.floor(cnt(BLOOD) / s.blood)); if (can < 1) { sys('<span class="text-amber-300">要破碎星光塵埃 ' + s.star + '＋血龍鑽 ' + s.blood + '。</span>'); return; }
    take(STARDUST, s.star * can); take(BLOOD, s.blood * can); gainItem(DUST, can, true, true);
    sys('<span style="color:#67e8f9">合成了異化星塵 ×' + can + '。</span>');
  }
  function mergeSynth(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    n = Math.max(1, n | 0); var c = COST.merge, can = Math.min(n, Math.floor(cnt('afk_split_dust') / c.split), Math.floor(cnt(BLOOD) / c.blood));
    if (can < 1) { sys('<span class="text-amber-300">要分裂的蔑視塵埃 ' + c.split + '＋血龍鑽 ' + c.blood + '。</span>'); return; }
    take('afk_split_dust', c.split * can); take(BLOOD, c.blood * can); gainItem(MERGE, can, true, true); sys('<span style="color:#c4b5fd">合成了聚合的蔑視塵埃 ×' + can + '。</span>');
  }
  function lstoneSwap(n) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    n = Math.max(1, n | 0); var can = Math.min(n, Math.floor(stoneCnt() / COST.lstone));
    if (can < 1) { sys('<span class="text-amber-300">要昇華支配強化石 ' + COST.lstone + ' 顆（三種都算）。</span>'); return; }
    takeStones(COST.lstone * can); gainItem(LSTONE, can, true, true); sys('<span style="color:#fde047">換到了次元支配強化石 ×' + can + '。</span>');
  }
  function evolveDragon(uid) { if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;   
    var it = findUid(uid), d = it && DB.items[it.id]; if (!d || d.dimDragon == null || d.dimDragon >= 3) return;
    var need = DRG_EVO[d.dimDragon + 1]; if (cnt(MIRROR) < need.mirror || cnt(FRAG) < need.frag) { sys('<span class="text-amber-300">要倒影之鏡 ×' + need.mirror + '＋四龍的時空碎片 ×' + need.frag + '。</span>'); return; }
    take(MIRROR, need.mirror); take(FRAG, need.frag); it.id = 'dimr_dragon_' + (d.dimDragon + 1); try { if (W.__afkAcStampFree) W.__afkAcStampFree(it); else if (W.__afkAcStamp) W.__afkAcStamp(it); } catch (e) {}
    sys('<span class="font-bold" style="color:#f0abfc">✦ 次元時空進化成「' + esc(DB.items[it.id].n) + '」。</span>'); try { calcStats(); saveGame(); } catch (e) {}
  }
  var thLabel = function (row, p) { var on = !!tagsOf(p || P())[row.th]; return '<span style="color:' + (on ? '#fde047' : '#67e8f9') + '">【' + esc(TH_N[row.th] || '') + '】</span>' + (on ? '<span style="color:#fde047;font-size:12px">共鳴 ×' + RESO + '</span>' : ''); };
  var tagLine = function () { var n = tagNames(P()); return '<div class="ax-note" style="margin-bottom:8px">你的流派標籤：' + (n.length ? '<b style="color:#fde047">' + esc(n.join('、')) + '</b>（主題相同的次元遺物 +1、+2、+4 效果 ×' + RESO + '）' : '還沒有（選了流派之後，主題對上的次元遺物 +1、+2、+4 效果 ×' + RESO + '）') + '</div>'; };
  var fxText = function (row, it) {
    var n = it ? lv(it) : 0, lines = [];
    [['+1', row.fx[0]], ['+2', row.fx[1]], ['+3', null], ['+4', row.fx[3]], ['+5', null]].forEach(function (x, i) {
      var on = n >= i + 1, txt;
      if (i === 2) txt = it && it.dimSet ? '套裝「' + SETK[it.dimSet].n + '」：' + SETK[it.dimSet].piece[0] : '隨機套裝';
      else if (i === 4) txt = it && it.dimUlt ? '遺物絕技「' + ULTK[it.dimUlt].n + '」：' + ULTK[it.dimUlt].d : '隨機遺物絕技';
      else txt = x[1][0];
      lines.push('<span style="color:' + (on ? '#a5f3fc' : '#64748b') + '">' + x[0] + '　' + esc(txt) + '</span>');
    });
    return lines.join('<br>');
  };
  var VIEW = { tab: 'mine', slot: '' };
  
  var TABS = [
    ['次元遺物', [['mine', '我的次元遺物'], ['craft', '製作'], ['sets', '套裝與遺物絕技'], ['synth', '材料合成'], ['affix', '詞綴提升']]],
    ['裂縫裝備', [['lib', '次元支配'], ['ref', '裂縫淬鍊'], ['phantom', '幻聖紋'], ['horn', '阿納金的號角'], ['eye', '魔眼'], ['dragon', '次元時空'], ['sherine', '席琳共鳴']]]
  ];
  var TAB_INFO = {
    affix: ['解放、提升次元遺物的第二詞綴與第三詞綴。', '解放：第二詞綴要破碎詞綴的精華 100、第三詞綴要詞綴期望精華 100。之後一步步提升到 +5、+10、昇華支配、昇華支配 +5，詞綴繼承的特效改用原遺物在那個階段的版本。', ['afk_affix_shard_ess', 'afk_affix_hope_ess', 'afk_affix_shard', 'afk_affix_hope', BLOOD, XCRY, MERGE]],
    mine: ['強化、重抽你身上與背包裡的次元遺物。', '強化用異化星塵，失敗不降級、不扣材料；強化到 +3 另外要時光之鏡 1 個、+5 要 5 個。+3 隨機得到一種套裝，+5 隨機得到一招遺物絕技；+3 的套裝不喜歡可以用時光之鏡 1 個重抽（遺物絕技不能重抽）。', [DUST, TMIR]],
    craft: ['把一件「至高的支配」遺物做成次元遺物：同一件遺物，強化、昇華、詞綴、屬性、符文孔、縫天★全部保留，「至高的支配」換成「次元」。', '① 選一件至高的支配遺物（武器要先在「次元支配」分頁解放）　② 選一個主題（決定 +1、+2、+4 的特效與台詞）。每件異化次元結晶 ' + COST.craft + '。舊版（大小傷 5／5）的次元遺物保留，但不能再做新的。', [XCRY]],
    sets: ['次元遺物 +3 與 +5 會抽到的效果一覽。', '套裝看同一套的件數生效；遺物絕技每個部位類別各有一組可以抽。', []],
    synth: ['合成裂縫用的材料：異化星塵、聚合的蔑視塵埃、次元支配強化石。', '', [STARDUST, 'afk_split_dust', BLOOD, DUST, MERGE, LSTONE]],
    lib: ['把裝備中的「至高支配・封」武器解放成次元支配，再用縫天★強化。', '', [DUST]],
    ref: ['讓之魂在次元裂縫裡更好用。夢域遺骸的裂縫淬鍊在「席琳共鳴」分頁。', '', [SAND, WATER, CRYSTAL]],
    phantom: ['在次元裂縫裡，把裝備中的聖紋升成幻聖紋。', '', [MERGE, BLOOD]],
    horn: ['強化阿納金的號角，換自選的昇華支配強化石。', '', ['afk_anakin_horn', LSTONE, 'afk_rd_pick', BLOOD]],
    eye: ['次元魔眼、四龍之瞳的次元強化 +1～+5（效果只在次元裂縫裡）。', '', [XCRY, LSTONE, BLOOD]],
    dragon: ['四龍副本・裂縫掉落的次元時空，在這裡進化。', '', [MIRROR, FRAG]],
    sherine: ['席琳共鳴：穿兩套以上席琳套裝的額外效果；遺骸的裂縫淬鍊。新系遺骸在伊奧那裡抽。', '共鳴規則可以展開下面的說明。', [CRYSTAL]]
  };
  var tabName = function (k) { var n = ''; TABS.forEach(function (g) { g[1].forEach(function (t) { if (t[0] === k) n = t[1]; }); }); return n; };
  var reqBtn = function (have, need, label) { return K.reqTxt(have, need, label); };
  var paint = function (div) {
    var box = div.querySelector('#afk-dimr'); if (!box) return; var p = P(); if (!p) return;
    var info = TAB_INFO[VIEW.tab] || TAB_INFO.mine;
    var h = '<p class="ax-lore">「裂縫裡的東西都記得自己是誰。」鍛造師的爐子裡沒有火，只有一道一直在呼吸的縫。</p>';
    h += TABS.map(function (g) { return '<div class="ax-filter" style="align-items:center"><span class="ax-where" style="min-width:4.5em">' + g[0] + '</span>' + g[1].map(function (t) { return '<button type="button" data-dr="tab:' + t[0] + '"' + (VIEW.tab === t[0] ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>'; }).join('');
    h += '<div class="ax-h">' + esc(tabName(VIEW.tab)) + '</div><div class="ax-desc" style="margin-bottom:4px">' + esc(info[0]) + '</div>' + (info[1] ? '<div class="ax-note" style="margin-bottom:8px">' + esc(info[1]) + '</div>' : '');
    var ml = info[2].filter(function (id) { return DB.items[id]; });
    if (ml.length) h += '<div style="margin-bottom:10px">' + K.matBar(ml) + '</div>';
    if (VIEW.tab === 'sherine') { K.repaint(box,h);if(W.LineageSherineForge)W.LineageSherineForge.mount(box);return; }
    if (VIEW.tab === 'affix') { h += W.__afkAffixUp ? W.__afkAffixUp.html() : '<div class="ax-desc">詞綴提升目前關閉。</div>'; K.repaint(box, h); return; }
    if (VIEW.tab === 'mine' || VIEW.tab === 'craft') h += tagLine();
    if (VIEW.tab === 'mine') {
      var eqd = equipped(p), mine = eqd.concat(inv().filter(function (x) { return x && rowOf(x); }));
      if (!mine.length) h += '<div class="ax-row off"><div class="ax-main"><div class="ax-desc">你還沒有次元遺物。到「製作」分頁，用一件 +0 遺物＋異化次元結晶 ' + COST.craft + ' 做第一件。</div></div><div class="ax-act"><button type="button" data-dr="tab:craft">去製作</button></div></div>';
      mine.forEach(function (it) {
        var row = rowOf(it), n = lv(it), on = eqd.indexOf(it) >= 0, btns = [], req = '';
        if (n < 5) { var nm0 = COST.mir[n] || 0; btns.push(['en:' + it.uid, '強化 +' + (n + 1) + '（' + COST.rate[n] + '%）', cnt(DUST) >= COST.en[n] && cnt(TMIR) >= nm0]); req = reqBtn(cnt(DUST), COST.en[n], '異化星塵') + (nm0 ? '　' + reqBtn(cnt(TMIR), nm0, '時光之鏡') : ''); }
        if (n >= 3) btns.push(['rs:' + it.uid, '重抽套裝', cnt(TMIR) >= COST.reroll]);
        if (!it.dimSwap) btns.push(['sw:' + it.uid, VIEW.swap === it.uid ? '收起主題' : '換主題（免費一次）', true]);
        h += K.rowHtml({ key: it.uid, ico: K.invIco(it, on ? 'eq' : 'inv'), name: esc(DB.items[it.id].n) + '　<span style="color:#fde68a">+' + n + '</span>' + (on ? '　<span style="color:#86efac;font-size:13px">裝備中</span>' : '') + '　' + thLabel(row), color: '#67e8f9', desc: esc(row.slotName) + '・' + esc(row.ch[0]) + esc(row.ch[2]), note: fxText(row, it), req: req, btns: btns }, 'data-dr');
        if (VIEW.swap === it.uid && !it.dimSwap) {
          h += '<div class="ax-note" style="margin:0 0 6px 12px">換成同部位的另一個主題：強化等級、套裝、遺物絕技都保留，每件只能換一次。</div>';
          LIST.filter(function (r) { return r.id !== row.id && r.cat === row.cat && mySlot(r).test(row.slotName); }).forEach(function (r) { h += K.rowHtml({ key: 'sx' + r.id, name: thLabel(r) + '　' + esc(r.ch[0]), color: '#67e8f9', desc: esc(r.ch[2]), note: fxText(r, null), btns: [['sx:' + it.uid + ':' + r.id, '換成這個', true]] }, 'data-dr'); });
        }
      });
      var f = fx(), sets = Object.keys(f.setN);
      if (sets.length || f.ults.length) h += '<div class="ax-h">現在生效</div><div class="ax-sel" style="display:block">' + (sets.length ? '<ul>' + sets.map(function (k) { var s = SETK[k], c = f.setN[k], c9 = f.set9[k] || 0; return '<li><b style="color:#67e8f9">' + esc(s.n) + '</b> ' + c + ' 件' + (c >= 3 ? '・核心「' + esc(s.core.n) + '」' : '') + (c >= 6 ? '・六件' : '') + (c9 >= 9 ? '・九件' : '') + '</li>'; }).join('') + '</ul>' : '') + (f.ults.length ? '<div class="ax-desc" style="margin-top:4px">遺物絕技：' + f.ults.map(function (u) { return esc(u.n); }).join('、') + '</div>' : '') + '</div>';
    } else if (VIEW.tab === 'craft') {
      var ms = mats();
      h += '<div class="ax-h" style="margin-top:4px">① 選一件至高的支配遺物</div><div class="ax-list">';
      if (!ms.length) h += '<div class="ax-eq ax-where">背包和身上沒有可以用的至高的支配遺物（上鎖的不算）。</div>';
      var nl = supWpnNotLib(); if (nl.length) h += '<div class="ax-eq ax-where">' + nl.length + ' 把至高支配・封的武器還沒解放，先到「次元支配」分頁。</div>';
      ms.slice(0, 80).forEach(function (x) { var onEq = P() && P().eq && Object.keys(P().eq).some(function (k) { return P().eq[k] === x; }); h += '<div class="ax-eq' + (VIEW.src === x.uid ? ' on' : '') + '" data-dr="src:' + esc(x.uid) + '">' + K.invIco(x, onEq ? 'eq' : 'inv', true) + '<div style="min-width:0"><div>' + K.fullName(x) + '</div><div class="ax-where">' + esc(srcSlot(x)) + (onEq ? '・裝備中' : '') + '</div></div></div>'; });
      if (ms.length > 80) h += '<div class="ax-eq ax-where">還有 ' + (ms.length - 80) + ' 件沒列出（先用掉或上鎖不用的）。</div>';
      h += '</div>';
      var s0 = VIEW.src && mats(VIEW.src);
      if (s0) {
        var sl0 = srcSlot(s0);
        h += '<div class="ax-h">已選擇</div><div class="ax-sel">' + K.invIco(s0, 'inv') + '<div style="min-width:0"><div>' + K.fullName(s0) + '</div><div class="ax-where">' + esc(sl0) + '・做完還是這一件，「至高的支配」換成「次元」</div></div></div>';
        h += '<div class="ax-h">② 選一個主題</div>';
        LIST.filter(function (r) { return mySlot(r).test(sl0); }).forEach(function (r) { h += K.rowHtml({ key: r.id, ico: K.itemIco(r.id), name: thLabel(r) + '　' + esc(r.ch[0]), color: '#67e8f9', desc: esc(r.slotName) + '・' + esc(r.ch[2]), note: fxText(r, null), req: reqBtn(cnt(XCRY), COST.craft, '異化次元結晶'), btns: [['mk:' + s0.uid + ':' + r.id, '製作', cnt(XCRY) >= COST.craft]] }, 'data-dr'); });
      }
    } else if (VIEW.tab === 'sets') {
      h += '<div class="ax-h" style="margin-top:4px">套裝（+3 隨機一種）</div>';
      h += '<div class="ax-note" style="margin-bottom:6px">每件 +3 以上的次元遺物另外：流派技能傷害 +1%。</div>';
      SETS.forEach(function (st) { h += K.rowHtml({ key: st.k, name: esc(st.n), color: '#67e8f9', desc: '每件：' + esc(st.piece[0]), note: '3 件・核心「' + esc(st.core.n) + '」：' + esc(st.core.d) + '<br>6 件：' + esc(st.six[0]) + '<br>9 件（都 +5）：' + esc(st.nine[0]), btns: [] }, 'data-dr'); });
      [['w', '武器'], ['a', '防具'], ['c', '飾品']].forEach(function (c) { h += '<div class="ax-h">遺物絕技・' + c[1] + '（+5 隨機一招）</div>' + ULT[c[0]].map(function (u) { return K.rowHtml({ key: u.k, name: esc(u.n), color: '#f0abfc', desc: esc(u.d), btns: [] }, 'data-dr'); }).join(''); });
    } else if (VIEW.tab === 'lib') {
      var w = wpnOf(p), mt = libMats();
      h += '<ul class="ax-note dr-ul"><li><b>解放材料</b>：14 種武器遺物各 1 件（符合該武器種類就可以，強化過、昇華過的也算，會先用強化值最低的；背包裡沒上鎖的才算，不想被用掉請上鎖）；不用龍鑽、金幣，100% 成功；保留強化值、星數、雅典娜的祝福。</li><li><b>次元裂縫裡</b>：次元支配武器效果完整、對裂縫敵人傷害 +30%，並得到雅典娜的祝福（抵銷裂縫傷害懲罰 15%）；沒解放的至高支配・封武器效果打折（造成的傷害 −10%）。</li><li><b>縫天★</b>：異化星塵 ' + LIB.en.join('／') + '，成功率 ' + LIB.rate.join('／') + '%（失敗不降級、不扣材料）；每一顆星打倒怪物恢復 5 點五屬性抗性，★5 侵蝕最低保留 +100。</li></ul>';
      if (!w) h += K.rowHtml({ key: 'lib', name: '沒有裝備武器', color: '#94a3b8', desc: '先裝上「至高支配・封」武器再來。', off: true, btns: [] }, 'data-dr');
      else if (!isSup(w)) h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), desc: '裝備中的這把不是「至高支配・封」，不能解放。', off: true, btns: [] }, 'data-dr');
      else if (!w.dimLib) {
        h += '<div class="ax-h">解放材料（14 種武器遺物）</div><div class="ax-socks" style="margin-bottom:10px">' + WTYPES.map(function (t) { return '<span class="ax-sock ' + (mt[t] ? 'filled' : '') + '"' + (mt[t] ? ' title="會用掉：' + esc((DB.items[mt[t].id] || {}).n || '') + '"' : '') + '>' + (mt[t] ? '✓ ' : '✗ ') + esc(t) + '</span>'; }).join('') + '</div>';
        var nOk = WTYPES.filter(function (t) { return mt[t]; }).length;
        h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), color: '#fde047', desc: '至高支配・封 → 次元支配', req: K.reqTxt(nOk, WTYPES.length, '種武器遺物'), btns: [['lib:', '解放', nOk === WTYPES.length]] }, 'data-dr');
      } else {
        var ln = w.dimLibEn || 0;
        h += K.rowHtml({ key: 'lib', ico: K.invIco(w, 'eq'), name: K.fullName(w), color: '#67e8f9', desc: '次元支配　縫天 ' + ('★'.repeat(ln) || '（無星）') + ('☆'.repeat(5 - ln)), req: ln < 5 ? K.reqTxt(cnt(DUST), LIB.en[ln], '異化星塵') : '', note: ln < 5 ? '下一顆星成功率 ' + LIB.rate[ln] + '%' : '已經是 ★5', btns: ln < 5 ? [['len:', '縫天 ★' + (ln + 1), cnt(DUST) >= LIB.en[ln]]] : [] }, 'data-dr');
      }
    } else if (VIEW.tab === 'ref') {
      var c1 = REF.remain, c2 = REF.soul, se = soulItem();
      h += '<div class="ax-h" style="margin-top:4px">之魂憶起</div>' + K.rowHtml({ key: 'soul', ico: se ? K.invIco(se, 'eq') : '', name: se ? esc(DB.items[se.id].n) + (se.soulMem ? '　<span style="color:#86efac;font-size:13px">已憶起</span>' : '') : '要裝著粹煉過的之魂', color: '#f87171', desc: '次元裂縫裡：裁決之光的門檻 −5%（HP 低於 45% 才會被打到剩 1）、侵蝕扣血每秒少 0.5%；跟太陽神凱布利一起有時，取回力量 +5%。', req: se && !se.soulMem ? K.reqTxt(cnt(SAND), c2.sand, '時之沙') + '　' + K.reqTxt(cnt(WATER), c2.water, '水之記憶') : '', off: !se, btns: se && !se.soulMem ? [['soul:', '憶起', cnt(SAND) >= c2.sand && cnt(WATER) >= c2.water]] : [] }, 'data-dr');
      
      h += '<div class="ax-h">席琳遺骸</div>' + K.rowHtml({ key: 'gosh', name: '遺骸的裂縫淬鍊', color: '#f0abfc', desc: '夢域遺骸的裂縫淬鍊在「席琳共鳴」分頁；新系遺骸在席琳神殿的伊奧那裡抽。', btns: [['tab:sherine', '前往', true]] }, 'data-dr');
    } else if (VIEW.tab === 'phantom') {
      var sg = sigilOf(p);
      h += K.rowHtml({ key: 'ph', ico: sg ? K.invIco(sg.it, 'eq') : '', name: sg ? '聖紋「' + sg.L + '」' + (sg.it.phantom ? '　<span style="color:#86efac;font-size:13px">已是幻聖紋</span>' : '') : '沒有裝備聖紋', color: '#c4b5fd', desc: sg ? '升成幻聖紋「' + PH[sg.L][0] + '」：' + esc(PH[sg.L][1]) : '先在裝備視窗第二頁裝上聖紋。', note: '原本的特效保留，再多一條新效果；只在次元裂縫裡生效。', req: sg && !sg.it.phantom ? K.reqTxt(cnt(MERGE), PHANTOM.merge, '聚合的蔑視塵埃') + '　' + K.reqTxt(cnt(BLOOD), PHANTOM.blood, '血龍鑽') : '', off: !sg, btns: sg && !sg.it.phantom ? [['ph:', '升成幻聖紋', cnt(MERGE) >= PHANTOM.merge && cnt(BLOOD) >= PHANTOM.blood]] : [] }, 'data-dr');
      h += '<div class="ax-h">各聖紋的幻聖紋效果</div><div class="dr-grid">' + Object.keys(PH).map(function (L) { return '<div class="dr-cell' + (sg && sg.L === L ? ' on' : '') + '"><b>' + L + '</b><span><i>' + esc(PH[L][0]) + '</i>' + esc(PH[L][1]) + '</span></div>'; }).join('') + '</div>';
    } else if (VIEW.tab === 'eye') {
      var ei = eyeItem(p), ED = W.__afkEyeDim;
      if (!ei || !ED) h += '<ul class="ax-note dr-ul"><li>在魔眼欄裝上次元魔眼或四龍之瞳才能強化。</li><li>效果都只在次元裂縫裡。</li></ul>';
      else {
        var ed = DB.items[ei.id], en = Math.max(0, Number(ei.eyeEn) || 0), EL = ed.eyeFour ? ED.EN.four : ED.EN.one, ec = en < 5 ? eyeCost(ei, en + 1) : null;
        h += '<ul class="ax-note dr-ul"><li>效果都只在次元裂縫裡。強化記在這顆魔眼上；合成四龍之瞳後要另外從 +0 強化。</li>' + EL.map(function (t, i) { return i ? '<li style="color:' + (en >= i ? '#67e8f9' : '#94a3b8') + '">+' + i + '：' + esc(t) + '</li>' : ''; }).join('') + (ed.eyeFour ? '' : '<li>對應：地＝守護／信念之塔、水＝聖光／潮汐記憶、火＝重擊／燃燼、風＝遠射／裂隙行者。</li>') + '</ul>';
        h += K.rowHtml({ key: 'eye', ico: K.itemIco(ei.id), name: esc(ed.n) + '　+' + en + '／+5', color: '#67e8f9', desc: '裝備中', req: ec ? eyeNeed(ec) : '', btns: ec ? [['eye:', '強化', eyeOk(ec)]] : [] }, 'data-dr');
      }
    } else if (VIEW.tab === 'horn') {
      var hr = drec(), hl = (hr && hr.hornLv) || 0, hornHave = cnt('afk_anakin_horn') > 0 || !!(p.eq && p.eq.horn);
      h += '<ul class="ax-note dr-ul"><li>裝在裝備視窗第二頁「聖紋下面、之鱗上面」那一格才生效。</li><li>效果都只在次元裂縫裡；聖十字之盾平常擋侵蝕 30%。</li>' + HORN.txt.map(function (t, i) { return i ? '<li style="color:' + (hl >= i ? '#fde047' : '#94a3b8') + '">' + i + ' 級：' + esc(t) + '</li>' : ''; }).join('') + '<li>還沒有的話：墮光天使 阿納金第 5 形態第一次打倒時給。</li></ul>';
      h += K.rowHtml({ key: 'horn', ico: K.itemIco('afk_anakin_horn'), name: '阿納金的號角　' + hl + '／' + HORN.max + ' 級', color: '#fde047', desc: (p.eq && p.eq.horn) ? '裝備中' : cnt('afk_anakin_horn') ? '在背包裡（要裝上才生效）' : '還沒有', req: hl < HORN.max ? hornReq(hl + 1) : '', off: !hornHave, btns: hl < HORN.max ? [['horn:', '強化', hornHave && hornOk(hl + 1)]] : [] }, 'data-dr');
      h += '<div class="ax-h">自選至高昇華支配強化石</div>';
      h += K.rowHtml({ key: 'pick', ico: K.itemIco('afk_rd_pick'), name: '換成一顆昇華支配強化石', color: '#67e8f9', desc: '持有 ' + cnt('afk_rd_pick') + ' 顆，選要換成哪一種。', btns: STONES.map(function (id) { return ['pk:' + id, ((DB.items[id] || {}).n || id).replace(/^.*強化石/, '強化石'), cnt('afk_rd_pick') > 0, (DB.items[id] || {}).n]; }) }, 'data-dr');
    } else if (VIEW.tab === 'dragon') {
      h += '<div class="ax-note" style="margin-bottom:8px">四龍副本・裂縫的龍會掉「' + esc(DB.items.dimr_dragon_0.n) + '」（10%）與四龍的時空碎片。只在四龍副本裡有效果。</div>';
      var mineD = inv().concat(equipped(p)).filter(function (x) { return x && DB.items[x.id] && DB.items[x.id].dimDragon != null; });
      h += '<div class="ax-h">我的四龍盟約</div>';
      if (!mineD.length) h += K.rowHtml({ key: 'nd', name: '還沒有', color: '#94a3b8', desc: '去四龍副本・裂縫打龍。', off: true, btns: [] }, 'data-dr');
      mineD.forEach(function (it) {
        var d = DB.items[it.id], nx = d.dimDragon < 3 ? DRG_EVO[d.dimDragon + 1] : null;
        h += K.rowHtml({ key: it.uid, ico: K.invIco(it, equipped(p).indexOf(it) >= 0 ? 'eq' : 'inv'), name: esc(d.n), color: '#f0abfc', desc: esc(DRG_FX[d.dimDragon]), req: nx ? K.reqTxt(cnt(MIRROR), nx.mirror, '倒影之鏡') + '　' + K.reqTxt(cnt(FRAG), nx.frag, '時空碎片') : '', note: nx ? '進化成「' + esc(DB.items['dimr_dragon_' + (d.dimDragon + 1)].n) + '」' : '已經是最高階', btns: nx ? [['dv:' + it.uid, '進化', cnt(MIRROR) >= nx.mirror && cnt(FRAG) >= nx.frag]] : [] }, 'data-dr');
      });
      h += '<div class="ax-h">四階一覽</div>';
      DRG.forEach(function (x, i) { h += K.rowHtml({ key: 'dg' + i, ico: K.itemIco('dimr_dragon_' + i, true), name: esc(DB.items['dimr_dragon_' + i].n), color: '#f0abfc', desc: esc(DRG_FX[i]), note: i ? '進化材料：倒影之鏡 ×' + DRG_EVO[i].mirror + '、四龍的時空碎片 ×' + DRG_EVO[i].frag : '四龍副本・裂縫的龍 10% 掉落', btns: [] }, 'data-dr'); });
    } else {
      var sy = COST.synth;
      h += K.rowHtml({ key: 'syn', ico: K.itemIco(DUST), name: '異化星塵', color: '#67e8f9', desc: '破碎星光塵埃 ' + sy.star + '＋血龍鑽 ' + sy.blood + ' → 異化星塵 1', req: reqBtn(cnt(STARDUST), sy.star, '破碎星光塵埃') + '　' + reqBtn(cnt(BLOOD), sy.blood, '血龍鑽'), btns: [['sy:1', '合成 1', cnt(STARDUST) >= sy.star && cnt(BLOOD) >= sy.blood], ['sy:10', '合成 10', cnt(STARDUST) >= sy.star * 10 && cnt(BLOOD) >= sy.blood * 10]] }, 'data-dr');
      var mg = COST.merge;
      h += K.rowHtml({ key: 'mg', ico: K.itemIco(MERGE), name: '聚合的蔑視塵埃', color: '#c4b5fd', desc: '分裂的蔑視塵埃 ' + mg.split.toLocaleString() + '＋血龍鑽 ' + mg.blood.toLocaleString() + ' → 聚合的蔑視塵埃 1（幻聖紋要用）', req: reqBtn(cnt('afk_split_dust'), mg.split, '分裂的蔑視塵埃') + '　' + reqBtn(cnt(BLOOD), mg.blood, '血龍鑽'), btns: [['mg:1', '合成 1', cnt('afk_split_dust') >= mg.split && cnt(BLOOD) >= mg.blood], ['mg:10', '合成 10', cnt('afk_split_dust') >= mg.split * 10 && cnt(BLOOD) >= mg.blood * 10]] }, 'data-dr');
      h += K.rowHtml({ key: 'ls', ico: K.itemIco(LSTONE), name: '次元支配強化石', color: '#fde047', desc: '昇華支配強化石 ' + COST.lstone + ' 顆（武器／防具／飾品都算）→ 次元支配強化石 1（阿納金的號角強化要用）', req: reqBtn(stoneCnt(), COST.lstone, '昇華支配強化石'), btns: [['ls:1', '換 1', stoneCnt() >= COST.lstone], ['ls:10', '換 10', stoneCnt() >= COST.lstone * 10]] }, 'data-dr');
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
          if (Math.random() < 0.01 * pt) { gainItem(XCRY, 1, true, true); sys('<span class="font-bold" style="color:#a5f3fc">🌀 ' + esc(m.n) + ' 留下了異化次元結晶。</span>'); }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  
  
  var seamTxt = function (item) {
    if (!item || !item.dimLib) return '';
    var n = item.dimLibEn || 0;
    return '<div style="margin-top:6px;color:#fde047;font-weight:bold">次元支配　縫天' + ('★'.repeat(n) || '（無星）') + '☆'.repeat(5 - n) + '</div>'
      + '<span style="color:#a5f3fc">次元裂縫裡：對裂縫敵人傷害 +30%、雅典娜的祝福（抵銷裂縫傷害懲罰 15%）</span>'
      + (n ? '<br><span style="color:#a5f3fc">縫天★' + n + '：打倒怪物時取回被侵蝕的抗性 ' + (5 * n) + ' 點</span>' : '')
      + '<br><span style="color:' + (n >= 5 ? '#a5f3fc' : '#64748b') + '">縫天★5：侵蝕最低保留 +100</span>'
      + '<br><span style="color:' + (n >= 1 ? '#a5f3fc' : '#64748b') + '">每顆★（裂縫內外）：流派技能傷害 +2%' + (n ? '（目前 +' + (2 * n) + '%）' : '') + '</span>'
      + '<br><span style="color:' + (n >= 3 ? '#a5f3fc' : '#64748b') + '">縫天★3：流派核心效果 +10%</span>'
      + '<br><span style="color:' + (n >= 5 ? '#a5f3fc' : '#64748b') + '">縫天★5：血脈效果 +15%、命脈・星脈效果 +15%</span>';
  };
  var descHook = function () {
    var oD = W.buildItemDescHTML; if (typeof oD === 'function' && !oD.__afkDimD) {
      var f = function (item) {
        var row = rowOf(item), d = item && DB.items[item.id];
        if (descHook.busy || !d) return oD.apply(this, arguments);
        if (!row) { var r1; descHook.busy = true; try { r1 = oD.apply(this, arguments); } finally { descHook.busy = false; } return r1 + seamTxt(item); }
        var full = String(d.d || ''), head = item.dimV ? full : full.split('\n')[0], r;
        d.d = head; descHook.busy = true; try { r = oD.apply(this, arguments); } finally { d.d = full; descHook.busy = false; }
        if (item.dimV) r = String(r).replace(/〔至高的支配〕/g, '〔次元〕');
        if (item.dimV) r += '<div style="margin-top:6px;color:#67e8f9">主題 ' + thLabel(row) + '「' + esc(row.ch[0]) + '」' + esc(row.ch[2]) + '</div>';
        var n = lv(item), h = '<div style="margin:6px 0 2px;color:#67e8f9;font-weight:bold">次元遺物　+' + n + '／+5</div>' + fxText(row, item);
        if (item.dimSet && SETK[item.dimSet]) {
          var st = SETK[item.dimSet], f0 = fx(), cN = (f0.setN || {})[st.k] || 0, c9 = (f0.set9 || {})[st.k] || 0, on3 = n >= 3;
          h += '<div style="margin-top:6px;color:#67e8f9">套裝「' + esc(st.n) + '」' + (on3 ? '（身上 ' + cN + ' 件）' : '（+3 才生效）') + '</div>'
            + '<span style="color:' + (cN >= 3 ? '#a5f3fc' : '#64748b') + '">3 件・核心「' + esc(st.core.n) + '」：' + esc(st.core.d) + '</span><br>'
            + '<span style="color:' + (cN >= 6 - (f0.cut || 0) ? '#a5f3fc' : '#64748b') + '">' + (6 - (f0.cut || 0)) + ' 件：' + esc(st.six[0]) + '</span><br>'
            + '<span style="color:' + (c9 >= 9 - (f0.cut || 0) ? '#a5f3fc' : '#64748b') + '">' + (9 - (f0.cut || 0)) + ' 件（都 +5）：' + esc(st.nine[0]) + '</span>';
        }
        h += '<div style="margin-top:6px;color:#94a3b8;font-size:12px">在席琳神殿「次元的鍛造師」強化：異化星塵，+3 另要時光之鏡 1、+5 要 5；+3 的套裝可以用時光之鏡重抽。</div>';
        return r + h + seamTxt(item);
      };
      f.__afkDimD = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
    }
    var oN = W.getItemFullName; if (typeof oN === 'function' && !oN.__afkDimN) {
      var g = function (item) { var r = oN.apply(this, arguments); try {
        if (item && item.dimV) r = String(r).replace(/至高的支配(【[^】]*】)?/, '<span style="color:#67e8f9">次元</span>');
        else if (item && item.dimLib) r = String(r).replace(/至高的支配/, '<span style="color:#67e8f9">次元支配</span>');
        if (item && rowOf(item)) { var n = lv(item); if (n > 0 && String(r).indexOf('+' + n + '<') < 0) r = r + ' <span style="color:#fde68a">+' + n + '</span>'; }
        if (item && item.dimLib && (item.dimLibEn || 0) > 0) r = r + ' <span style="color:#fde047">縫天' + '★'.repeat(item.dimLibEn) + '</span>';
      } catch (e) {} return r; };
      g.__afkDimN = true; W.getItemFullName = g; try { (0, eval)('getItemFullName = window.getItemFullName'); } catch (e) {}
    }
  };
  descHook(); W.addEventListener('load', function () { setTimeout(descHook, 0); setTimeout(descHook, 3000); });
  K.addNpc('town_sherine', { id: 'npc_afk_dimsmith', n: '次元的鍛造師', title: '次元遺物', type: 'quest', classicHide: true, d: '把遺物丟進裂縫裡重新鍛造的鍛造師。次元遺物的製作、強化、重抽都在這裡。' });
  K.hookNpc('npc_afk_dimsmith', '次元的鍛造師', '次元遺物', render);

  W.__afkDimRelic.libMats = libMats;  W.__afkDimRelic.srcSlot = srcSlot; W.__afkDimRelic.mats = mats; W.__afkDimRelic.craft = craft; W.__afkDimRelic.enhance = enhance; W.__afkDimRelic.reroll = reroll; W.__afkDimRelic.synth = synth; W.__afkDimRelic.evolveDragon = evolveDragon; W.__afkDimRelic.B = B; W.__afkDimRelic.build = build; W.__afkDimRelic.COST = COST; W.__afkDimRelic.liberate = liberate; W.__afkDimRelic.libEnhance = libEnhance; W.__afkDimRelic.hornUp = hornUp; W.__afkDimRelic.libMats = libMats;
  try { console.log('[AFK-dimrelic] 已載入：次元遺物 ' + LIST.length + ' 件'); } catch (e) {}
})();
