 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var IMG = function (n) { return 'assets/icons/items/' + n + '.png'; };
  var STAGE_C = { 1: 'text-slate-200', 2: 'text-sky-300', 3: 'text-rose-400', 4: 'text-amber-300' };
  var STAGE_N = { 1: '階段一', 2: '階段二', 3: '階段三', 4: '傳說' };
  
  var RUNES = [
    ['hui', '穗', 1, 'aid', '材料掉落 +15%（全身最多算 2 顆）'],
    ['feng', '豐', 1, 'aid', '金幣 +25%、經驗 +10%（最多 2 顆）'],
    ['xun', '尋', 1, 'aid', '遺物掉落判定 +25%（最多 2 顆，跟幸運暴走兔腳相乘；時空裂痕裡不算）'],
    ['shi', '拾', 1, 'aid', '夢域專屬材料 +25%：夢域塵、回夢香塵、闇龍的抵抗者碎片、之魂（最多 2 顆）'],
    ['quan', '泉', 1, 'potion', '藥水回復量 +25%（最多 2 顆）'],
    ['shun', '瞬', 1, 'potion', '每次喝藥水 25% 機率不進冷卻（最多 2 顆）'],
    ['ni', '逆', 1, 'potion', '不受「死亡藥水」影響：喝治癒藥水照樣補血'],
    ['yin', '飲', 1, 'potion', '一次喝三罐：扣 3 瓶、回復 ×3，冷卻不變'],
    ['dun', '盾', 2, 'guard', '受到的物理傷害 −6%（最多 2 顆）'],
    ['zhao', '罩', 2, 'guard', '受到的魔法傷害 −6%（最多 2 顆）'],
    ['jing', '淨', 2, 'guard', '受到的屬性傷害 −8%（最多 2 顆）'],
    ['hai', '骸', 2, 'guard', '受到的真實傷害 −10%（最多 2 顆）'],
    ['zong', '鬃', 2, 'pet', '寵物基本屬性 +15%（最多 2 顆）'],
    ['ya', '牙', 2, 'pet', '寵物多學 1 個技能（其他寵物的攻擊魔法，每隻寵物固定；最多 2 顆）'],
    ['qi', '契', 2, 'pet', '寵物繼承主人面板 30% → 40%（兩顆 50%）'],
    ['meng', '夢', 3, 'set', '夢域席琳套裝的百分比效果 +20%（只放大多出來的部分）'],
    ['yan', '魘', 3, 'set', '夢域席琳套裝的能力加成（力量、命中、魔防這類固定數值）×1.5'],
    ['hun', '魂', 3, 'set', '席琳套裝需要的件數 −1，可以跟之魂疊加（最少 1 件）'],
    ['ming', '冥', 3, 'set', '夢域套裝的吸血 ×1.5，受到的傷害 −5%'],
    ['lei', '雷', 3, 'attack', '魔法二次傷害：魔法命中後 20% 機率再打 50%；配上「裂」時，迴響精通的連發、魔法精通的追加施放也能爆擊'],
    ['lie', '裂', 3, 'attack', '符文的二次傷害（雷、極意）可以爆擊，照魔法爆擊率與爆擊傷害算（沒有這顆時二次傷害一律不爆擊）'],
    ['jian', '濺', 3, 'attack', '近距離或遠距離攻擊爆擊時，把這一擊 20% 的傷害濺給場上其他每一個敵人，主目標少受同樣的 20%（旁邊沒有其他敵人就不扣）；爆擊率還沒到 80% 也會發動（爆擊率 80% 以上時，本來就會濺射 50%，這顆不另外加）'],
    ['po', '破', 3, 'attack', '無視目標 20% 的減傷，造成的傷害 +5%'],
    ['zhan', '斬', 3, 'attack', '對頭目傷害 +15%'],
    ['shi_k', '誓', 3, 'class', '騎士：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['ye', '葉', 3, 'class', '妖精：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['zhi', '識', 3, 'class', '法師：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['ying', '影', 3, 'class', '黑暗妖精：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['guan', '冠', 3, 'class', '王族：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['lin', '鱗', 3, 'class', '龍騎士：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['huan', '幻', 3, 'class', '幻術士：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    ['nu', '怒', 3, 'class', '戰士：在佐爾頓「職業符文：指定技能」的「傷害格」選一個技能（要鑲在主手武器）——增益技能到期就自動重放（常駐），攻擊技能每 8 秒自動施放一次（照常扣 MP）；職業不符沒有效果'],
    
    ['po_l', '汲', 4, 'aid', '吸收 MP：一般攻擊或攻擊魔法命中時，回復 MP＝面板的近距離傷害／遠距離傷害／魔法傷害（看這一擊是哪一種）×100%，冷卻 3 秒；鑲著時造成的傷害 +5%。全身只能裝一顆']
  ];
  var UNIQUE = { po_l: true };
  var CLASS_OF = { shi_k: 'knight', ye: 'elf', zhi: 'mage', ying: 'dark', guan: 'royal', lin: 'dragon', huan: 'illusion', nu: 'warrior' };
  var CAT_N = { aid: '補助', potion: '藥水', guard: '減傷', pet: '寵物', set: '套裝', attack: '攻擊', 'class': '職業' };
  var SLOT_CATS = { weapon: ['attack', 'set', 'class'], armor: ['guard', 'potion', 'pet'], acc: ['aid'] };
  var IMG_CH = { po_l: '破' };   
  var list = RUNES.map(function (r) { return { id: 'afk_rune_' + r[0], key: r[0], ch: r[1], stage: r[2], cat: r[3], d: r[4], cls: CLASS_OF[r[0]] || null, unique: !!UNIQUE[r[0]], nk: UNIQUE[r[0]] ? r[0] : r[1] }; });   
  var byId = {}; list.forEach(function (r) { byId[r.id] = r; });
  
  
  var WORDS = [
    ['bulwark', '壁壘', 'armor', '盾罩', '物理、魔法傷害再各 −3%'],
    ['pure', '無垢', 'armor', '淨骸', '屬性、真實傷害再各 −5%'],
    ['sanct', '聖域', 'armor', '罩逆', '「減少治療」的效果減半'],
    ['uncurse', '解咒', 'armor', '逆淨', '也不受「死亡治療」影響'],
    ['nectar', '甘露', 'armor', '泉飲', '一次喝三罐只扣 2 瓶'],
    ['spring', '湧泉', 'armor', '瞬泉', '每次喝藥水 20% 機率不進冷卻'],
    ['beastking', '獸王', 'armor', '鬃牙', '寵物技能觸發率 +30%'],
    ['bond', '同心', 'armor', '契鬃', '寵物受到的傷害 −30%'],
    ['shatter', '碎陣', 'weapon', '濺破', '爆擊率未滿 80% 時，近距離或遠距離攻擊爆擊會把 35% 的傷害濺給其他每一個敵人（取代「濺」的比例），主目標少受同樣的量'],
    ['thunder', '雷裂', 'weapon', '雷裂', '魔法二次傷害的機率 20% → 35%'],
    ['regicide', '弒王', 'weapon', '斬破', '對頭目傷害再 +10%'],
    ['nightmare', '夢魘', 'weapon', '夢魘', '夢域套裝百分比效果再 +10%'],
    ['pact', '冥契', 'weapon', '魂冥', '夢域套裝的吸血再 ×1.3'],
    ['dreamhunt', '獵夢', 'weapon', '夢斬', '對夢域的敵人傷害 +15%'],
    ['mastery', '專精', 'weapon', '職斬', '在佐爾頓「傷害格」選的技能，傷害 +30%'],
    ['awaken', '覺醒', 'weapon', '職裂', '在佐爾頓「冷卻格」選的技能，冷卻時間 −30%'],
    ['skyfall', '天崩', 'weapon', '濺破裂', '爆擊率 80% 以上時，爆擊濺給其他敵人的 50% 傷害不會從主目標扣掉'],
    ['judgment', '雷霆審判', 'weapon', '雷裂斬', '魔法二次傷害改成 100% 傷害'],
    ['eternal', '永夢', 'weapon', '夢魘魂', '夢域套裝效果再 +15%'],
    ['grace', '席琳的眷顧', 'weapon', '魂冥夢', '夢域套裝吸血 ×2，受到的傷害再 −5%'],
    ['dragonslay', '屠龍', 'weapon', '斬破濺', '對四龍（含各階型態）傷害 +25%'],
    ['zenith', '極意', 'weapon', '職雷裂', '「傷害格」選的技能命中時，35% 機率追加一次二次傷害（傷害照「雷」的二次傷害算）'],
    ['kingsway', '王道', 'weapon', '職斬破', '「傷害格」選的技能傷害 +50%，並無視目標 20% 的減傷'],
    ['styx', '冥河', 'weapon', '冥斬裂', '擊殺時回復 3% 最大 HP'],
    
    
    ['harvest', '豐饒', 'accline', '穗豐尋', '材料、金幣、遺物掉落再各 +10%'],
    ['gleaner', '拾光', 'accline', '尋拾豐', '夢域專屬材料再 +20%、經驗再 +10%'],
    ['lifespring', '生生不息', 'armorline', '泉瞬飲', '藥水回復量再 +25%'],
    ['phoenix', '不死藥', 'armorline', '逆泉瞬', '喝治癒藥水時另外回復最大 HP 3%'],
    ['vajra', '金剛', 'armorline', '盾罩淨', '物理、魔法、屬性傷害再各 −4%'],
    ['adamant', '不壞', 'armorline', '骸淨盾', '真實傷害再 −8%'],
    ['menagerie', '萬獸', 'armorline', '鬃契牙', '寵物能力再 +15%、繼承主人面板再 +5%'],
    ['soulreturn', '魂歸', 'weapon', '魂冥魘', '夢域套裝吸血再 ×1.3、受到的傷害再 −5%']
  ].map(function (w) { return { id: w[0], n: w[1], where: w[2], seq: w[3].split(''), d: w[4] }; });
  
  var wordsOf = function (r) { return WORDS.filter(function (w) { return w.seq.indexOf(r.ch) >= 0 || (r.cls && w.seq.indexOf('職') >= 0); }).map(function (w) { return '「' + w.n + '」'; }); };
  var wordTxt = function (r) { var a = wordsOf(r); return a.length ? '可組成的符文之語：' + a.join('、') + '。' : ''; };
  var ITEMS = {};
  list.forEach(function (r) {
    ITEMS[r.id] = { n: r.ch + '之符文' + (r.stage === 4 ? '（傳說）' : ''), c: STAGE_C[r.stage], img: IMG('符文(' + (IMG_CH[r.key] || r.ch) + ')'),
      d: '【符文石・' + STAGE_N[r.stage] + '・' + CAT_N[r.cat] + '】' + r.d + '。在燃柳村的符文師佐爾頓那裡鑲進' + (r.cat === 'aid' ? '飾品或腰帶' : (SLOT_CATS.armor.indexOf(r.cat) >= 0 ? '防具' : '武器')) + '的星蝕·解孔。' + wordTxt(r) };
  });
  list.forEach(function (r) { if (r.stage === 4) ITEMS[r.id].d += '取得：燃柳村的符文師佐爾頓用解命石 1＋哀石結晶 30 換取；或在時空裂痕（席琳模式）前 9 分鐘，每次擊殺 1% 掉落（一趟最多一顆）。鑲嵌費哀石結晶 40。'; });
  
  
  
  
  var NO_STAR = { hun: 1, po_l: 1 }, WIP_STAR = {};   
  var STAR_TXT = {
    hui: ['材料掉落 +20%', '材料掉落 +25%', '材料掉落 +30%'],
    feng: ['金幣 +30%、經驗 +15%', '金幣 +35%、經驗 +20%', '金幣 +40%、經驗 +25%'],
    xun: ['遺物掉落判定 +30%', '遺物掉落判定 +35%', '遺物掉落判定 +40%'],
    shi: ['夢域專屬材料 +30%', '夢域專屬材料 +35%', '夢域專屬材料 +40%'],
    quan: ['藥水回復量 +30%', '藥水回復量 +35%', '藥水回復量 +40%'],
    shun: ['每次喝藥水 30% 不進冷卻', '每次喝藥水 35% 不進冷卻', '每次喝藥水 40% 不進冷卻'],
    ni: ['另外「減少治療」的效果 −5%', '「減少治療」的效果 −10%', '「減少治療」的效果 −15%'],
    yin: ['5% 機率一次喝四罐', '10% 機率一次喝四罐', '15% 機率一次喝五罐，另有 1% 機率一次喝十罐'],
    dun: ['受到的物理傷害 −9%', '受到的物理傷害 −12%', '受到的物理傷害 −15%'], zhao: ['受到的魔法傷害 −9%', '受到的魔法傷害 −12%', '受到的魔法傷害 −15%'],
    jing: ['受到的屬性傷害 −11%', '受到的屬性傷害 −14%', '受到的屬性傷害 −17%'], hai: ['受到的真實傷害 −13%', '受到的真實傷害 −16%', '受到的真實傷害 −19%'],
    zong: ['寵物基本屬性 +18%', '寵物基本屬性 +21%', '寵物基本屬性 +24%'], qi: ['寵物繼承主人面板再 +3%', '寵物繼承主人面板再 +6%', '寵物繼承主人面板再 +9%'],
    meng: ['夢域套裝百分比效果 +25%', '夢域套裝百分比效果 +30%', '夢域套裝百分比效果 +40%'], yan: ['夢域套裝的固定數值 ×1.6', '夢域套裝的固定數值 ×1.7', '夢域套裝的固定數值 ×1.8'],
    ming: ['夢域套裝吸血 ×1.6、受到的傷害 −6%', '夢域套裝吸血 ×1.7、受到的傷害 −7%', '夢域套裝吸血 ×2.0、受到的傷害 −8%'],
    lei: ['魔法二次傷害機率 25%', '魔法二次傷害機率 30%', '魔法二次傷害機率 30%，二次傷害改成 60%'],
    jian: ['濺射 25%', '濺射 30%', '濺射 35%，主目標只扣一半'],
    po: ['無視目標 25% 的減傷，造成的傷害 +5%', '無視目標 30% 的減傷，造成的傷害 +5%', '無視目標 35% 的減傷，造成的傷害 +5%，另外再 +5%'],
    zhan: ['對頭目傷害 +18%', '對頭目傷害 +21%', '對頭目傷害 +25%，頭目 HP 50% 以下再 +5%'],
    lie: ['二次傷害的爆擊傷害 +10%', '二次傷害的爆擊傷害 +20%', '二次傷害的爆擊傷害 +30%，二次傷害的爆擊率 +10%'],
    ya: ['寵物技能觸發率 +3%', '寵物技能觸發率 +6%', '寵物技能觸發率 +9%'],
    shi_k: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    ye: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    zhi: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    ying: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    guan: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    lin: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    huan: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵'],
    nu: ['攻擊型每 7 秒施放；增益型重放的 MP −30%', '攻擊型每 6 秒施放；增益型重放的 MP −60%', '攻擊型每 5 秒施放、指定技能傷害 +20%；增益型重放不耗 MP，而且也套用到全部傭兵']
  };
  
  
  
  
  var STAR_COST = { 1: { afk_rune_dim: 2 }, 2: { afk_rune_dim2: 5 }, 3: { afk_rune_dim3: 8 } };   
  var STAR_COST_N = { 1: { afk_lament_gem: 50 }, 2: { afk_fate_unlock: 10 }, 3: {} };            
  var starOk = function (r) { return !!(r && !r.star && !r.unique && !NO_STAR[r.key] && !WIP_STAR[r.key] && STAR_TXT[r.key]); };
  var starId = function (baseId, n, normal) { return n > 0 ? baseId + (normal ? '_n' : '_s') + n : baseId; };
  var STARS = ['', '★1', '★2', '★3'];
  var COST_TXT_D = '次元升星：★1 次元符文石★1 ×2、★2 次元符文石★2 ×5、★3 次元符文石★3 ×8（燃柳村的符文師佐爾頓）。', COST_TXT_N = '一般升星：★1 哀石結晶 50、★2 解命石 10、★3 兩顆同名 ★2 合成（燃柳村的符文師佐爾頓）。';
  list.forEach(function (r) {
    if (!starOk(r)) return;
    for (var n = 1; n <= 3; n++) {
      var id = starId(r.id, n), idn = starId(r.id, n, true);
      byId[id] = Object.assign({}, r, { id: id, star: n, base: r.id, dim: true });
      byId[idn] = Object.assign({}, r, { id: idn, star: n, base: r.id });
      ITEMS[id] = { n: '次元 ' + r.ch + '之符文 ' + STARS[n], c: STAGE_C[r.stage], img: IMG('符文(' + r.ch + ')'),
        d: '【次元符文石・' + STAGE_N[r.stage] + '・' + CAT_N[r.cat] + '・' + STARS[n] + '】' + STAR_TXT[r.key][n - 1] + '。原本效果：' + r.d + '。' + wordTxt(r) + '符文之語跟著星數加成（每星 +10%）。' + COST_TXT_D };
      ITEMS[idn] = { n: r.ch + '之符文 ' + STARS[n], c: STAGE_C[r.stage], img: IMG('符文(' + r.ch + ')'),
        d: '【符文石・' + STAGE_N[r.stage] + '・' + CAT_N[r.cat] + '・' + STARS[n] + '】' + STAR_TXT[r.key][n - 1] + '。原本效果：' + r.d + '。' + wordTxt(r) + '符文之語不跟星數（開了符文次元模式才跟）。' + COST_TXT_N };
    }
  });
  var BOX = { 1: 'afk_runebox_1', 2: 'afk_runebox_2', 3: 'afk_runebox_3' };
  var SRC = { 1: '時空裂痕（席琳模式）', 2: '時空裂痕（瘋狂席琳模式）', 3: '時空裂痕（夢域鏡席琳模式）' };
  [1, 2, 3].forEach(function (s) {
    ITEMS[BOX[s]] = { n: '失去光芒的符文石（' + STAGE_N[s] + '）', c: STAGE_C[s], img: IMG('失去光芒的符文石(階段' + s + ')'), eff: 'afk_runebox', stage: s,
      d: '黯淡無光的符文石，握在手裡才微微發熱。使用後' + ({ 1: '（消耗魔法結晶體 100 個）', 2: '（消耗魔法結晶體 150 個）', 3: '' })[s] + '隨機變成一顆' + STAGE_N[s] + '的符文（' + list.filter(function (r) { return r.stage === s; }).map(function (r) { return r.ch; }).join('、') + '）。' + SRC[s] + '的結算獎勵。' };
  });
  var LAMENT = {
    afk_lament_dust: ['哀石塵埃', 'text-slate-300', '席琳的嘆息落進時空裂縫後凝成的細砂。時空裂痕（席琳模式）：一般怪 1%、60 等以下頭目 10%、60 等以上頭目 25%、第 35 分鐘起頭目必掉。'],
    afk_lament_shard: ['哀石碎片', 'text-violet-300', '瘋狂中的席琳咬碎的悲傷，邊緣還帶著尖銳的怒意。時空裂痕（瘋狂席琳模式）：一般怪 1%、60 等以下頭目 10%、60 等以上頭目 25%、第 35 分鐘起頭目必掉。'],
    afk_lament_stone: ['哀石', 'text-teal-300', '在夢域深處完整成形的悲傷，握久了會聽見遠方的潮聲。時空裂痕（夢域鏡席琳模式）：一般怪 1%、60 等以下頭目 10%、60 等以上頭目 25%、第 35 分鐘起頭目必掉。500 個可以請佐爾頓把一顆符文完整拆下來。'],
    afk_lament_crystal: ['哀石水晶', 'text-sky-200', '一百五十粒塵埃壓成的透明結晶，能讓第一階段的符文安穩嵌進孔裡。佐爾頓：哀石塵埃 150 個換 1 個。鑲入階段一符文每次 5 個。'],
    afk_lament_essence: ['哀石精華', 'text-violet-300', '從碎片裡淬出的精華，第二階段的符文要靠它才肯停留。佐爾頓：哀石碎片 150 個換 1 個。鑲入階段二符文每次 10 個。'],
    afk_lament_gem: ['哀石結晶', 'text-rose-300', '悲傷凝到極致的結晶，連第三階段的符文也鎖得住。佐爾頓：哀石 150 個換 1 個。鑲入階段三符文每次 20 個；戒指、項鍊、耳環開孔 5 個。'],
    afk_miasma_stone: ['瘴氣魔石', 'text-lime-300', '裂痕崩塌時噴出的瘴氣，被時間壓成了石頭。時空裂痕（席琳模式）撐滿 60 分鐘完全通關的獎勵。解命石的材料。'],
    afk_bone_stone: ['骸骨魔石', 'text-stone-200', '被時空碾碎的骸骨，在瘋狂的裂痕裡重新凝結而成。時空裂痕（瘋狂席琳模式）撐滿 60 分鐘完全通關的獎勵。解命石的材料。'],
    afk_void_stone: ['破空石', 'text-cyan-300', '只有撐過夢域崩塌的人，才撿得到這塊能劃開空間的石頭。時空裂痕（夢域鏡席琳模式）撐滿 60 分鐘完全通關的獎勵。解命石的材料。'],
    afk_fate_unlock: ['解命石', 'text-yellow-300', '三種魔石熔成的鑰匙，能解開被命運鎖住的最後一個孔。佐爾頓：瘴氣魔石 1,000、骸骨魔石 500、破空石 100 換 1 個。用來打開瘴骸·破等級的符文孔（武器第三孔、腰帶三孔）。']
  };
  var LIMG = { afk_lament_dust: '哀石塵埃', afk_lament_shard: '哀石碎片', afk_lament_stone: '哀石', afk_lament_crystal: '哀石水晶', afk_lament_essence: '哀石精華', afk_lament_gem: '哀石結晶', afk_miasma_stone: '瘴氣魔石', afk_bone_stone: '骸骨魔石', afk_void_stone: '破空石', afk_fate_unlock: '解命石' };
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
  var crystalId = function () { var X = W.AFK_TTMI_ITEMS, id = X && X.resolve ? X.resolve(7102) : null; if (id && DB.items[id]) return id; return Object.keys(DB.items).find(function (k) { return DB.items[k] && DB.items[k].n === '魔法結晶體'; }) || null; };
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
          try { logSys('<span class="text-red-400">解開' + d.n + '需要魔法結晶體 ' + cost + ' 個（背包＋倉庫未上鎖的有 ' + have + ' 個'
            + (pl.got ? '，用背包＋倉庫的材料最多還能提煉 ' + pl.got + ' 個' : '，背包＋倉庫也沒有能提煉的材料') + '）。</span>'); } catch (e) {}
          return null;
        }
        pl.plan.forEach(function (x) { takeAll(p, x.mat, x.n); });
        p.gold = (Number(p.gold) || 0) - pl.gold;
        gainItem(cid, pl.got, true, true);
        made = pl;
      }
      takeAll(p, cid, cost);
      if (made) { try { logSys('<span class="text-cyan-300">魔法結晶體不夠，先自動提煉了 ' + made.got + ' 個：' + made.plan.map(function (x) { return (DB.items[x.mat] || {}).n + ' ×' + x.n.toLocaleString(); }).join('、') + (made.gold ? '，金幣 ' + made.gold.toLocaleString() : '') + '（背包優先，再用倉庫）。</span>'); } catch (e) {} }
    }
    var pool = list.filter(function (r) { return r.stage === s; });
    var r = pool[Math.floor(Math.random() * pool.length)];
    if ((Number(it.cnt) || 1) > 1) it.cnt = (Number(it.cnt) || 1) - 1; else p.inv.splice(p.inv.indexOf(it), 1);
    gainItem(r.id, 1, true, true);
    try { logSys('<span class="' + STAGE_C[s] + ' font-bold">符文石重新亮了起來：' + DB.items[r.id].n + '。</span>'); } catch (e) {}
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
    BAL: { po_l: 5, '破': 5   }, OPEN_COST: OPEN_COST, REMOVE: ['afk_lament_stone', 500], openBox: openBox, refinePlan: refinePlan };
})();

}catch(e){try{console.error("[pack] afk-runedata.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  var enabled = function () { return !T || T.enabled('relicplus'); };
  var disabled = function () { return { ok: false, msg: '遺物強化功能已關閉。' }; };
  if (typeof DB === 'undefined' || !DB.items || typeof isRelic !== 'function') { try { console.warn('[AFK-relicplus] 找不到物品資料，未啟用'); } catch (e) {} return; }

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
  try { ['relic_tamer_petarm', 'relic_imp_fang'].forEach(function (id) { var d = DB.items[id]; if (d && d.d) d.d = d.d.replace('寵物專用，無法強化。', '寵物專用，可以在哈瑪大師合成、昇華。'); }); } catch (e) {}
  var RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var ASC_RES = 2, FX_RES = 3, CHASE_FX = 2.5;
  
  var noFx = function (d) { if (d.type === 'wpn') d.relicChase = (Number(d.relicChase) || 0) + CHASE_FX; else RES4.forEach(function (f) { d[f] = (Number(d[f]) || 0) + FX_RES; }); };
  var mechTxt = function (k, st) { try { return W2().__afkRelicMechTxt(k, st) || ''; } catch (e) { return ''; } }; var W2 = function () { return window; };
  var noFxTxt = function (d) { return d && d.type === 'wpn' ? '追擊 2.5%' : '四屬性抗性 +3'; };   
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
  
  var EVO = [null, '克特套裝', '死亡騎士套裝', '惡魔套裝', '四大軍王套裝', '真．冥皇套裝', '全能力 +30', '面板能力 +50', '四屬性抗性 +100', '全部八種特效'];
  
  
  var EVO_WPN_NONE = 0;
  var evoTag = function (e) { return EVO[e] ? '【' + EVO[e] + '】' : ''; };
  var isWpnBase = function (base) { var d = DB.items[base]; return !!(d && d.type === 'wpn'); };
  var catOf = function (id) { try { return equipCatKey(id, DB.items[id]); } catch (e) { return null; } };

  
  
  
  var GROWTH = new Set(['dmgS', 'dmgL', 'ac', 'mr', 'er', 'dr', 'hpR', 'mpR', 'str', 'dex', 'con', 'int', 'wis', 'cha', 'resFire', 'resWater', 'resWind', 'resEarth', 'relicBleedBonus', 'petDmg', 'petHit', 'petAc', 'petMr', 'petDmgReduce']);
  var STAGE_N = ['+0', '+0', '+5', '+10', '昇華支配', '昇華支配 +5'];
  var stageArgs = function (fx, st) { var mx = maxOf(fx); return st <= 1 ? null : st === 2 ? [5, null] : st === 3 ? [10, null] : st === 4 ? [mx, 0] : [mx, 5]; };
  var tierDonor = function (fx, st, orig) {
    var a = stageArgs(fx, st); if (!a || !KIND_OK(DB.items[fx])) return { d: orig, txt: '' };
    var t; try { t = buildDef(fx, a[0], null, a[1], null, null); } catch (e) { return { d: orig, txt: '' }; }
    var out = {};
    Object.keys(t).forEach(function (k) { if (GROWTH.has(k) && !(k in orig)) return; out[k] = t[k]; });
    var bd = String(orig.d || ''), td = String(t.d || ''), txt = td.indexOf(bd) === 0 ? td.slice(bd.length).split(' 〔遺物強化')[0].trim() : '';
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
    d.d = (d.d || b.d || '') + ' 〔遺物強化 +' + n + '〕' + (asc != null ? '〔昇華支配 +' + asc + '〕' : '') + (fxName ? (d.relicFxMech ? '〔第二詞綴：繼承「' + fxName + '」：' + mechTxt(d.relicFxMech, d.relicFxMechS) + '〕' : d.relicFxRes ? '〔第二詞綴：抽到「' + fxName + '」（沒有新特效）→ ' + noFxTxt(d) + '〕' : '〔第二詞綴：繼承「' + fxName + '」的特效〕') : '') + (asc != null && asc >= 5 ? (d.relicEvo != null ? (EVO[d.relicEvo] ? '〔至高的支配：' + EVO[d.relicEvo] + '〕' : '〔至高的支配〕') : '〔可進化：至高的支配〕') : '');
    if (fx3Name) d.d += fx3Mech ? '〔第三詞綴：繼承「' + fx3Name + '」：' + mechTxt(d.relicFx3Mech, d.relicFx3MechS) + '〕' : fx3Res ? '〔第三詞綴：抽到「' + fx3Name + '」（沒有新特效）→ ' + noFxTxt(d) + '〕' : '〔第三詞綴：繼承「' + fx3Name + '」的特效〕';
    
    var stg = function (lab, st, tt) { if (!st) return; var nm = st === 1 ? '已解放（+0）' : '已提升到 ' + STAGE_N[st]; d.d = d.d.replace('〔' + lab + '：', '〔' + lab + '（' + nm + '）：'); if (tt) d.d += '〔' + lab + ' ' + STAGE_N[st] + ' 分段效果：' + tt + '〕'; };
    stg('第二詞綴', u2, d.relicFxTierTxt); stg('第三詞綴', u3, d.relicFx3TierTxt);
    if (d.fxResonance) d.d += '〔繼承：共鳴（機率減半）〕';
    if (d.fxMagicStrike) d.d += '〔繼承：魔擊（機率減半）〕';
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
    if (!on) def.d = (def.d || '').replace(/ 〔遺物強化 \+0〕$/, '');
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
          if (DB.items[wid]) { var oldNm = EVO[pp.evo]; it.id = wid; n++; try { logSys('<span class="text-amber-300">武器的至高的支配改為「第三詞綴」：' + esc(DB.items[pp.base].n) + ' 拿掉【' + oldNm + '】' + (pp.fx3 ? '，保留原本的第三詞綴' : '，改附第三詞綴「' + esc((DB.items[f3] || {}).n || '四屬性抗性 +3') + '」') + '。</span>'); } catch (e) {} }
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
      var fxm = /特效：([\s\S]*?)<\/span>/.exec(html);
      if (fxm) { var one = fxm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); if (one) return one; }
      var lines = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n').replace(/<[^>]+>/g, '').split('\n')
        .map(function (l) { return l.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().replace(/^特效：/, ''); })
        .filter(function (l) { return l && !/^(適用職業|重量|道具情報|標籤卡|◆|×|關閉|請至|已達|可進化|安定值|攻擊速度: 每分鐘|硬直|小型傷害)/.test(l) && l.indexOf('undefined') < 0; });
      return lines.join('；');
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
          if (!inh || !inh.length || r.indexOf('」的特效〕') < 0) return r;
          inh.forEach(function (x) {
            var nm = (DB.items[x.key] || {}).n; if (!nm || !x.fields || !x.fields.length) return;
            var txt = detail(it.id, d, x.key, x.fields), tail;
            if (txt) tail = '：' + txt + '〕';
            else {   
              var dd = String((DB.items[x.key] || {}).d || '').replace(/^【遺物】/, ''), cut = dd.indexOf('。');
              dd = (cut >= 0 && cut < dd.length - 1 ? dd.slice(cut + 1) : dd).trim();
              if (!dd) return;
              tail = '的特效（原遺物說明：' + esc(dd) + '）〕';
            }
            var nmRe = nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            ['第二詞綴', '第三詞綴'].forEach(function (lab) {
              r = r.replace(new RegExp('〔' + lab + '((?:（[^）]*）)?)：繼承「' + nmRe + '」的特效〕', 'g'), function (_, st) { return '〔' + lab + st + '：繼承「' + nm + '」' + tail; });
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
          s = s.replace(/^(<span[^>]*>)★+(<\/span>)/, '$1' + '★'.repeat(Math.min(5, Math.floor(item.attrMagicStar))) + '$2');
        if (d && level && level.n) {
          var i = s.lastIndexOf('>' + d.n);
          if (i >= 0) {
            if (level.evo != null) s = s.slice(0, i + 1) + d.n + '至高的支配' + evoTag(level.evo) + s.slice(i + 1 + d.n.length);
            else if (level.asc != null) s = s.slice(0, i + 1) + '+' + level.asc + ' ' + d.n + '昇華支配' + s.slice(i + 1 + d.n.length);   
            else s = s.slice(0, i + 1) + '+' + level.n + ' ' + s.slice(i + 1);
          }
        }
      } catch (e) {}
      return s;
    };
  }

  
  var CRYSTAL = 'sherine_crystal', DREAM = 'afk_dream_crystal';
  var GEM = { wpn: ['new_item_157', 'new_item_158'], arm: ['new_item_160', 'new_item_161'], acc: ['new_item_154', 'new_item_155'] };
  var BAND = [{ gem: [2, 3, 4, 5, 6], mat: 'new_item_150', cnt: [3, 4, 5, 6, 8], gold: 1e6 }, { gem: [4, 5, 6, 7, 8], mat: 'mat_black_mithril', cnt: [1, 2, 3, 4, 5], gold: 1e7 }];
  var ODDS = { gear: { 6: 0.8, 7: 0.7, 8: 0.6, 9: 0.5 }, acc: { 6: 0.5, 7: 0.5, 8: 0.5, 9: 0.5, 10: 0.5 } };
  
  var PITY = { step: 0.02, max: 0.50 };
  var pityOf = function (target) { var p = typeof P === 'function' ? P() : null; var m = p && p.afkRelicPity; return m && m[target] > 0 ? Math.floor(m[target]) : 0; };
  function costOf(target, base) {   
    var kd = (DB.items[base] || {}).type, acc = kd === 'acc', c = { dia: 0, blood: 0, gold: 0, items: {}, equip: [], rate: 1, gate: target % 5 === 0 };
    if (target > 10) { c.dia = 50000; c.items[CRYSTAL] = 10000; c.items[DREAM] = 5000; c.pity = true; c.rate = Math.min(PITY.max, 0.10 + PITY.step * pityOf(target)); return c; }
    var i = (target - 1) % 5, k = target > 5 ? 1 : 0, b = BAND[k];
    c.items[(GEM[kd] || GEM.arm)[k]] = b.gem[i]; c.items[b.mat] = b.cnt[i]; c.gold = b.gold * (i + 1);
    if (acc) c.items[CRYSTAL] = 500;
    if (acc && k) { c.items[DREAM] = 500; c.blood = 1000; }
    c.rate = ODDS[acc ? 'acc' : 'gear'][target] || 1;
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
  var adjustDia = function (delta) { try { var r = window.pandoraAdjustSharedDiamonds(delta) || {}; return r.ok ? { ok: true } : { ok: false, error: r.error || '龍之鑽石不足。' }; } catch (e) { return { ok: false, error: '龍之鑽石系統未就緒。' }; } };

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
    if (c.dia) out.push(['龍之鑽石', diamonds(), c.dia]);
    if (c.blood) out.push(['血龍鑽', bloods(), c.blood]);
    if (c.gold) out.push(['金幣', gold(), c.gold]);
    return out;
  }
  var lackOf = function (c) { return needs(c).filter(function (x) { return x[1] < x[2]; }).map(function (x) { return x[0] + ' ' + x[1].toLocaleString() + '/' + x[2].toLocaleString(); }); };
  
  function forge(key, opt) {
    if (!enabled()) return disabled();
    opt = opt || {};
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    var g = groups().filter(function (x) { return x.key === key; })[0];
    if (!g) return { ok: false, msg: '找不到這個遺物，可能已經被移動。' };
    if (g.asc != null && typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) return { ok: false, msg: '這件遺物昇華支配後無法再強化。' };
    var s = stepOf(g, opt.stone); if (!s) return { ok: false, msg: '已經是最高的強化。' };
    if (opt.kind && opt.kind !== s.kind) return { ok: false, msg: s.kind === 'up' ? '需要先強化到 +' + maxOf(g.base) + '。' : '這件遺物已經強化到頂，請使用昇華支配。' };
    var c = s.c, miss = lackOf(c), body = bodyOf(g), mate = null;
    if (miss.length) return { ok: false, msg: '材料不足：' + miss.join('、') + '。' };
    if (c.gate) {
      var ms = matesOf(g, body);
      mate = opt.mate ? ms.filter(function (m) { return m.uid === opt.mate; })[0] : ms.filter(function (m) { return m.same; })[0];
      if (!mate) return { ok: false, msg: ms.length ? '請先選擇要一起投入的遺物。' : '還要一件同部位的 ' + stageTxt(g) + ' 遺物（同品階）。' };
    }
    var fx = g.fx;
    if (s.kind === 'up' && s.to === fxAt(g.base) && !fx) { var ds = donorsFor(g.base); fx = ds.length ? ds[Math.floor(Math.random() * ds.length)] : null; }
    var newId = s.kind === 'up' ? makeId(g.base, s.to, fx) : makeId(g.base, g.n, fx, s.to);
    if (!ensure(newId)) return { ok: false, msg: '無法建立這一階的資料。' };
    var dust = s.kind === 'asc' && c.rate < 1 ? Math.max(0, Math.min(5, Math.floor(Number(opt.dust) || 0), invCnt(DUST))) : 0;
    var rate = Math.min(1, c.rate + 0.10 * dust), won = Math.random() < rate;
    var undoInv = snapInv(), gold0 = p.gold, pity0 = JSON.stringify(p.afkRelicPity || {}), paidB = 0, paidD = 0;
    var undo = function () { undoInv(); p.gold = gold0; p.afkRelicPity = JSON.parse(pity0); if (paidD) adjustDia(paidD); if (paidB) window.__afkBloodAcct.adjust(paidB); };
    if (c.dia) { var pay = adjustDia(-c.dia); if (!pay.ok) return { ok: false, msg: pay.error }; paidD = c.dia; }
    if (c.blood) { window.__afkBloodAcct.adjust(-c.blood); paidB = c.blood; }
    p.gold = gold0 - c.gold;
    var ok = Object.keys(c.items).every(function (id) { return takeId(id, c.items[id]); }) && c.equip.every(takeName) && (!dust || takeId(DUST, dust)), made = null;
    if (ok && won) {
      if (mate) { var mc = Math.max(1, Math.floor(Number(mate.it.cnt) || 1)); if (mc > 1) mate.it.cnt = mc - 1; else p.inv.splice(p.inv.indexOf(mate.it), 1); }
      var tk = take(g, 1);
      if (tk.got.length < 1) ok = false;
      else { if (mate && mate.it.bnd) tk.got[0].bnd = mate.it.bnd; made = pushResult(newId, tk.got[0]); remember(newId); }
    }
    if (!ok) { undo(); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    if (c.pity) { if (!p.afkRelicPity || typeof p.afkRelicPity !== 'object') p.afkRelicPity = {}; p.afkRelicPity[s.to] = won ? 0 : pityOf(s.to) + 1; }
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變（材料已退回）。' }; }
    try { if (window.__afkBloodSync) window.__afkBloodSync(); if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    var nm = (DB.items[g.base] || {}).n, asc = s.kind === 'asc';
    var msg = won ? (asc ? nm + '浸透了支配的黑光，昇華為 +' + s.to + '。' : '哈瑪大師的鐵鎚落下最後一擊——' + nm + ' +' + s.to + '。' + (s.to === fxAt(g.base) && fx && !g.fx ? '「' + DB.items[fx].n + '」的力量也一併烙進了遺物。' : ''))
      : (asc ? '黑光退散，' + nm + ' 拒絕了支配，材料用掉了。' : '火花熄滅，' + nm + ' 仍停在 +' + g.n + '，材料用掉了。') + (c.pity ? '下一次的成功率 ' + Math.round(costOf(s.to, g.base).rate * 100) + '%。' : '');
    try { logSys('<span class="' + (won ? 'text-amber-300 font-bold' : 'text-slate-300') + '">' + msg + '</span>'); } catch (e) {}
    return { ok: true, success: won, msg: msg, rate: rate, id: won ? newId : null, uid: made && made.uid };
  }
  var stageTxt = function (g) { return g.asc != null ? '昇華支配 +' + g.asc : '+' + g.n; };
  function upgrade(key, mate) { return forge(key, { kind: 'up', mate: mate }); }
  function ascend(key, dust, stone, mate) { return forge(key, { kind: 'asc', dust: dust, stone: stone, mate: mate }); }

  
  
  
  
  var CONTEMPT = ['afk_contempt_earth', 'afk_contempt_water', 'afk_contempt_wind', 'afk_contempt_fire'];
  var DRAGON_ARMORS = ['古代地龍鱗盔甲', '古代水龍鱗盔甲', '古代火龍鱗盔甲', '古代風龍鱗盔甲'];
  var mingNames = null;
  function mingSet() {
    if (mingNames) return mingNames;
    var seen = {};
    Object.keys(DB.items).forEach(function (id) { var d = DB.items[id]; if (d && /^真．冥皇/.test(d.n || '') && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc') && !d.relic) seen[d.n] = 1; });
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
  var dustUse = 0, stoneUse = false;
  var STONE = { wpn: 'afk_asc_stone_wpn', arm: 'afk_asc_stone_arm', acc: 'afk_asc_stone_acc' };
  var stoneOf = function (base) { var d = DB.items[base]; return d ? STONE[d.type] : null; };
  
  function craftStardust(times) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    times = Math.max(1, Math.floor(Number(times) || 1));
    times = Math.min(times, Math.floor(invCnt('afk_hell_essence') / 20));
    if (times < 1) return { ok: false, msg: '地獄精華不足 20 個。' };
    var undo = snapInv();
    if (!takeId('afk_hell_essence', 20 * times)) { undo(); return { ok: false, msg: '背包資料變動。' }; }
    var ok = 0; for (var i = 0; i < times; i++) if (Math.random() < 0.7) ok++;
    if (ok) gainItem('afk_dark_stardust', ok, true, true);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變。' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    var msg = '哈瑪大師熔煉了 ' + (20 * times) + ' 個地獄精華：成功 ' + ok + ' 次、失敗 ' + (times - ok) + ' 次，獲得至暗星塵 × ' + ok + '。';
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
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    var g = groups().filter(function (x) { return x.key === key; })[0];
    if (!g) return { ok: false, msg: '找不到這個遺物。' };
    if (g.asc !== 5 || g.evo != null) return { ok: false, msg: '只有「+5 昇華支配」才能進化。' };
    if (typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) return { ok: false, msg: '這件遺物無法進化。' };
    var miss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
    if (miss.length) return { ok: false, msg: '材料不足：' + miss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('、') };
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
    if (!ensure(newId)) return { ok: false, msg: '無法建立至高的支配資料。' };
    var undo = snapInv();
    if (!TS_MATS.every(function (id) { return takeId(id, 1); })) { undo(); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    var tk = take(g, 1);
    if (tk.got.length < 1) { undo(); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    pushResult(newId, tk.got[0]); remember(newId);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變。' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = bd.n + '褪去凡鐵之軀，成為至高的支配' + evoTag(evo) + (fx3w ? '，第三詞綴繼承了「' + DB.items[fx3w].n + '」' : '') + '。';
    try { logSys('<span class="text-yellow-300 font-bold">' + msg + '</span>'); } catch (e) {}
    
    if (bd && bd.type === 'wpn') try { logSys('<span class="text-sky-300">天空裂開一道細縫，有道目光嫉妒地落在' + esc(bd.n) + '上……冰冷的水之鎖從冥界垂下，席琳的封印纏上了它——它現在是「至高支配・封」。帶它去席琳神殿找「次元的鍛造師」，才能解開封印。</span>'); } catch (e) {}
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
        try { logSys('<span class="text-amber-300">至高的支配最多同時裝備 ' + EVO_MAX_EQUIP + ' 件，請先卸下一件。</span>'); } catch (e) {}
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
          try { logCombat('<span class="text-yellow-300 font-bold">【至暗支配・席琳的永生】</span>席琳的手攫住了你將逝的靈魂，將它推回人間。（30 秒後可再次觸發）', 'heal'); } catch (e) {}
          try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
          return;
        }
      } catch (e) {}
      return oKillP.apply(this, arguments);
    };
  }

  
  function exchange(kind, arg, times) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    times = Math.max(1, Math.floor(Number(times) || 1));
    var from, to, per, nmTo;
    
    if (kind === 'shard') { if (['earth', 'water', 'wind', 'fire'].indexOf(arg) < 0) return { ok: false, msg: '未知的兌換。' }; from = 'afk_contempt_shard'; per = 100; to = 'afk_contempt_' + arg; }
    else if (kind === 'ascshard') { if (!Object.prototype.hasOwnProperty.call(STONE, arg)) return { ok: false, msg: '未知的兌換。' }; from = 'afk_asc_shard'; per = 100; to = STONE[arg]; }
    else if (kind === 'cancel') {
      var cost = 10 * times;
      if (diamonds() < cost) return { ok: false, msg: '龍之鑽石不足 ' + cost + '。' };
      var pay = adjustDia(-cost); if (!pay.ok) return { ok: false, msg: pay.error };
      gainItem('afk_cancel_scroll', times, true, true);
      if (!saveOk()) { try { saveGame(); } catch (e) {} }
      try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
      var m0 = '向哈瑪大師買了相消術卷軸 × ' + times + '（' + cost + ' 龍鑽）。';
      try { logSys('<span class="text-emerald-300">' + m0 + '</span>'); } catch (e) {}
      return { ok: true, msg: m0 };
    } else return { ok: false, msg: '未知的兌換。' };
    if (!DB.items[to]) return { ok: false, msg: '找不到兌換目標。' };
    times = Math.min(times, Math.floor(invCnt(from) / per));
    if (times < 1) return { ok: false, msg: (DB.items[from] || {}).n + '不足 ' + per + ' 個。' };
    var undo = snapInv();
    if (!takeId(from, per * times)) { undo(); return { ok: false, msg: '背包資料變動。' }; }
    gainItem(to, times, true, true);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變。' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    nmTo = DB.items[to].n;
    var msg = '哈瑪大師用 ' + (per * times) + ' 個' + DB.items[from].n + '換成了 ' + nmTo + ' × ' + times + '。';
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
    var it = relicWpnForAttr(); if (!it) return { ok: false, msg: '請先在武器欄裝備 +15 以上的遺物武器。' };
    if (typeof doBianAttr !== 'function') return { ok: false, msg: '找不到屬性卷軸功能。' };
    var d = DB.items[it.id];
    
    try { var ca = getAttrAffix(it.attr), cm = getAttrMagicProc(it); if (ca && ca.ele === ele && ca.tier >= 5 && cm && cm.star >= 3) return cm.star >= starCap(it) ? { ok: false, msg: '屬性魔法已經是最高星數。' } : washOne(it, ele); } catch (e) {}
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
    if (!sc || !pool.length || !cm) return { ok: false, msg: '找不到屬性卷軸功能。' };
    if (cm.star >= starCap(it)) return { ok: false, msg: '屬性魔法已經是最高星數。' };
    if (!takeId(sc.id, 1)) return { ok: false, msg: '沒有' + sc.n + '。' };
    var r = washRoll(cm.star, cm.skId, pool), nm = function (id) { return (DB.skills[id] && DB.skills[id].n) || id; };
    it.attrMagic = r.mg; it.attrMagicStar = r.star;
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    saveOk();
    var msg = r.kind === 'up' ? nm(r.mg) + ' 升為 ' + '★'.repeat(r.star) + '！' : r.kind === 'change' ? '洗到別種：魔法換成 ★★★ ' + nm(r.mg) + '。' : r.kind === 'fall' ? '洗到別種：' + nm(r.mg) + ' 跌回 ★★★。' : '沒有反應（' + '★'.repeat(cm.star) + ' ' + nm(cm.skId) + ' 不變）。';
    try { logSys('<span class="' + (r.kind === 'up' ? 'text-yellow-300 font-bold' : r.kind ? 'text-amber-300' : 'text-slate-300') + '">碧恩用了 1 張' + esc(sc.n) + '：' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, msg: msg };
  }
  
  
  function autoAttr(target) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    var it = relicWpnForAttr(); if (!it) return { ok: false, msg: '請先在武器欄裝備 +15 以上的遺物武器。' };
    if (typeof getAttrAffix !== 'function' || typeof ATTR_MAGIC_SKILLS === 'undefined' || typeof ATTR_SCROLLS === 'undefined' || typeof ATTR_ELE_PREFIX === 'undefined') return { ok: false, msg: '找不到屬性卷軸功能。' };
    var cap = starCap(it); target = Math.max(1, Math.min(cap, Math.floor(Number(target) || cap)));
    var cur = getAttrAffix(it.attr); if (!cur) return { ok: false, msg: '這把武器還沒有屬性：先用任一種屬性卷軸賦予屬性，一鍵衝星會沿用那個屬性。' };
    var ele = cur.ele, sc = ATTR_SCROLLS[ele], pool = ATTR_MAGIC_SKILLS[ele] || [];
    if (!sc || !pool.length) return { ok: false, msg: '這個屬性沒有可附加的魔法。' };
    var mg0 = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(it) : null;
    if (cur.tier >= 5 && mg0 && mg0.star >= target) return { ok: false, msg: '已經是 ' + '★'.repeat(mg0.star) + '，不用再衝。' };
    var have = invCnt(sc.id); if (have < 1) return { ok: false, msg: '沒有' + sc.n + '。' };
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
    if (!used) return { ok: false, msg: '沒有' + sc.n + '。' };
    if (!takeId(sc.id, used)) return { ok: false, msg: '背包資料變動，什麼都沒有改變。' };
    it.attr = ATTR_ELE_PREFIX[ele] + tier;
    if (mg) { it.attrMagic = mg; it.attrMagicStar = star; }
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    saveOk();
    try { if (typeof renderTabs === 'function') renderTabs(true); if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    var skN = function (id) { return (DB.skills[id] && DB.skills[id].n) || id; };
    var done = tier >= 5 && mg && star >= target;
    var msg = '碧恩一口氣用了 ' + used.toLocaleString() + ' 張' + sc.n + '：'
      + (tierUps ? '屬性第 ' + tier0 + ' 階 → 第 ' + tier + ' 階；' : '屬性第 ' + tier + ' 階；')
      + (mg ? (mgStart === mg && star0 ? skN(mg) + ' ' + '★'.repeat(star0) + ' → ' + '★'.repeat(star) : '屬性魔法 ' + skN(mg) + ' ' + '★'.repeat(star)) : '還沒抽到屬性魔法')
      + (hits ? '（刻印回應 ' + hits + ' 次' + (resets ? '，其中 ' + resets + ' 次換成別種魔法、星數重來' : '') + '）' : '')
      + (ups || falls || changes ? '（3 星以上：升星 ' + ups + ' 次' + (changes ? '、3 星換魔法 ' + changes + ' 次' : '') + (falls ? '、4 星跌回 3 星 ' + falls + ' 次' : '') + '）' : '')
      + (done ? '。達成目標 ' + '★'.repeat(target) + '！' : '。卷軸用完了，目前 ' + '★'.repeat(star) + '。');
    try { logSys('<span class="' + (done ? 'text-yellow-300 font-bold' : 'text-slate-300') + '">' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, done: done, used: used, tier: tier, magic: mg, star: star, msg: msg };
  }
  function askAutoAttr(target) {
    var it = relicWpnForAttr(), cur = it && typeof getAttrAffix === 'function' ? getAttrAffix(it.attr) : null;
    if (!it || !cur) { var r0 = autoAttr(target); if (!r0.ok) { try { logSys('<span class="text-red-400">' + esc(r0.msg) + '</span>'); } catch (e) {} } return refreshAttr(); }
    var sc = ATTR_SCROLLS[cur.ele], have = invCnt(sc.id);
    var msg = '用' + sc.n + '一鍵衝到 ' + '★'.repeat(target) + '（' + DB.items[it.id].n + '）。\n'
      + (cur.tier < 5 ? '會先把屬性衝到第 5 階（每張 7%），' : '') + '1～3 星每張 1% 抽一種屬性魔法（抽到同一種 +1 星、抽到別種從 1 星重來）'
      + (target > 3 ? '；3 星以上改用洗的：★3 每張 1%、★4 每張 0.5% 抽一種，抽到同一種 +1 星；抽到別種時 ★3 會換魔法（維持 3 星）、★4 會跌回 3 星（魔法不換）' : '') + '。'
      + '\n到達目標或卷軸用完就停；最多用掉全部 ' + have.toLocaleString() + ' 張。';
    var go = function () { var r = autoAttr(target); refreshAttr(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '一鍵 ' + target + ' 星', message: msg, okText: '開始', cancelText: '取消', onOk: go });
    else if (confirm(msg)) go();
  }
  var ATTR5 = {
    fire: { n: '爆炎流星雨', sk: ['sk_meteor'] },
    water: { n: '寒冬冰雪暴', sk: ['sk_fire_storm', 'sk_blizzard'] },
    wind: { n: '靈魂風暴', sk: ['sk_thunder_storm', 'sk_tornado'] },
    earth: { n: '陷陣岩崩', sk: ['sk_earthquake', 'sk_blaze'] }   
  };
  window.__afkAttr5 = function (target, inst, wpn, proc) {
    if (!enabled()) return;
    if (Math.random() * 100 >= 25) return;   
    var cfg = ATTR5[proc.ele]; if (!cfg) return;
    try { logCombat('<span class="font-bold" style="color:#f0abfc;text-shadow:0 0 6px #a21caf">【' + cfg.n + '】</span>支配之力自遺物中奔湧而出。', 'player-special'); } catch (e) {}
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
    return '★★★★★ 屬性附加魔法：攻擊時 25% 機率發動【' + c.n + '】（' + c.sk.map(nm).join('＋') + '連放 3 輪、傷害 ×1.5；打到的敵人' + ({ fire: '火', water: '水', wind: '風', earth: '地' })[ele] + '屬性易傷 +8%，5 秒）';
  };
  
  (function () {
    var hook = function () {
      var o = window.buildItemDescHTML; if (typeof o !== 'function' || o.__afkAttr5) return;
      var f = function (it) {
        var r = o.apply(this, arguments);
        try {
          if (typeof r === 'string' && it && typeof it === 'object' && r.indexOf('★★★★★ 屬性附加魔法') >= 0) {
            var mg = typeof getAttrMagicProc === 'function' ? getAttrMagicProc(it) : null;
            if (mg && mg.star >= 5) r = r.replace(/★★★★★ 屬性附加魔法：[^<]*/, window.__afkAttr5Text(mg.ele));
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
    var b = DB.items[base], out = b.type === 'wpn' ? ['小型／大型傷害 ' + d.dmgS + '／' + d.dmgL] : ['防禦 ' + (-(d.ac || 0)) + '、魔法防禦 ' + (d.mr || 0)];
    ['er', 'dr', 'hpR', 'mpR'].forEach(function (f) { if ((d[f] || 0) !== (b[f] || 0)) out.push(f + ' ' + (b[f] || 0) + '→' + d[f]); });
    if ((d.resFire || 0) !== (b.resFire || 0) && !d.relicFxRes) out.push('四屬性抗性 +' + ((d.resFire || 0) - (b.resFire || 0)));
    if (d.highestAttrPlus && d.highestAttrPlus !== b.highestAttrPlus && d.highestAttrPlus !== true) out.push('主屬性強化 +' + d.highestAttrPlus);
    if (d.fireNullifyTicks) out.push(d.fireNullifyTicks <= 1 ? '火焰化解：完全免疫' : '火焰化解每 ' + d.fireNullifyTicks / 10 + ' 秒');
    if (b.type === 'wpn') WHITE.forEach(function (f) { if (typeof b[f] === 'number' && b[f] !== 0 && d[f] !== b[f]) out.push(f + ' ' + b[f] + '→' + d[f]); });
    Object.keys(b).forEach(function (f) {
      var v = b[f];
      if (typeof v === 'number' && RATE_TOP.test(f) && d[f] !== v) out.push(f + ' ' + v + '%→' + d[f] + '%');
      else if (v && typeof v === 'object' && /^proc/.test(f)) {
        if (d[f] && typeof v.rate === 'number' && d[f].rate !== v.rate) out.push(f + ' ' + v.rate + '%→' + d[f].rate + '%');
        else if (d[f] && typeof v.pct === 'number' && d[f].pct !== v.pct) out.push(f + ' ' + v.pct + '%→' + d[f].pct + '%');
      }
    });
    if (d.relicBleedBonus) out.push('出血 20%→' + (20 + d.relicBleedBonus) + '%');
    return out.join('、');
  }
  var LABEL = { er: '遠距迴避', dr: '傷害減免', hpR: '生命自然恢復', mpR: '魔力自然恢復', hit: '近距命中', dmgBonus: '近距傷害', bowHit: '遠距命中', bowDmg: '遠距傷害', magicHit: '魔法命中', mdmg: '魔法傷害', extraDmg: '額外傷害',
    str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力', mr: '魔法防禦', extraMp: '額外魔力',
    comboRate: '連擊率', pierceChance: '穿透率', procRateBase: '技能觸發率', procPoison: '中毒率', procStatusSkill: '異常觸發率', procBonusDmg: '追加傷害率', procBurn: '灼燒率', procPoisonPct: '劇毒率', dblStrikeRate: '雙重破壞率', missGrazeRate: '擦傷率', heavyRatePct: '重擊率', windSpellProcRate: '風系法術觸發率', procFireSkillRate: '火系法術觸發率', procPoisonRate: '中毒率' };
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
  var KIND_N = { all: '全部', wpn: '武器', arm: '防具', acc: '飾品' };
  function build() {
    css(); if (window.__afkNpcKit) window.__afkNpcKit.css();
    var m = document.createElement('div'); m.id = 'rp-modal';
    m.innerHTML = '<div class="rp-box" role="dialog" aria-modal="true" aria-label="哈瑪大師・遺物強化"><div class="rp-head">🔨 哈瑪大師・遺物強化<span class="rp-bal" id="rp-bal"></span><button class="rp-x" type="button" id="rp-x" aria-label="關閉遺物強化">✕</button></div>'
      + '<div class="rp-content afk-ax"><p class="ax-lore">「同源的遺物會互相呼喚。把它們交給爐火，讓沉睡的力量醒來吧。」——哈瑪</p><div id="rp-mats"></div><details class="rp-rule"><summary>強化與昇華說明</summary>'
      + '<div class="rp-doc">'
      + '<table class="rp-tbl"><thead><tr><th>目標</th><th>材料</th><th>成功率</th></tr></thead><tbody>'
      + '<tr><td>+1～+5</td><td>寶石、魔法寶石、金幣</td><td>100%</td></tr>'
      + '<tr><td>+6～+10</td><td>精緻寶石、黑色米索莉、金幣</td><td>武器、防具 80／70／60／50／100%<br>飾品 50%</td></tr>'
      + '<tr><td>+11～+15</td><td>龍之鑽石、席琳結晶、夢艷結晶</td><td>10% 起<small>同一級每失敗一次 +2%，最高 50%</small></td></tr>'
      + '</tbody></table>'
      + '<p class="rp-fee">+5、+10、+15 和昇華支配 +5，另外要一件同部位、同強化、同品階的遺物。失敗只扣材料，兩件遺物都留著。飾品最高 +10。</p>'
      + '<dl class="rp-dl">'
      + '<dt>能力成長</dt><dd>武器每 +1：小型／大型傷害各 +1，每 +3 原有能力各 +1。防具、飾品每 +1：防禦 −1、魔法防禦 +1；每 +3 遠距迴避 +1；每 +5 傷害減免 +1。各件的專屬階段數值優先，完整效果見小百科「遺物進階」。</dd>'
      + '<dt>第二詞綴</dt><dd>武器、防具 +10；飾品 +5。隨機抽同部位另一件遺物，繼承它原始特效中沒重複的欄位；沒有可繼承的效果時，改給四屬性抗性各 +3。</dd>'
      + '<dt>昇華支配</dt><dd>武器、防具 +15，飾品 +10 後開放。每 +1：武器大小型傷害各 +10、原有能力各 +5；防具、飾品六項能力各 +1、防禦 −1、魔法防禦／遠距迴避／減傷各 +1、四屬性抗性各 +2；防具另加生命、魔力自然恢復各 50。</dd>'
      + '<dt>注意</dt><dd>只用背包裡未鎖定的遺物與材料；穿戴中、倉庫內或上鎖的不列入。第 029 件昇華後即達終階；GM 測試道具不能合成。</dd>'
      + '</dl></div></details>'
      + '<p style="margin:6px 0 10px;padding:8px 10px;border:1px solid #f59e0b;border-radius:8px;background:rgba(120,53,15,.35);color:#fde68a;font-size:14px;line-height:1.5">⚠️ 請勿拿傭兵身上的裝備來強化。要強化傭兵的遺物，請先切換到那位傭兵的角色，再來找哈瑪大師。</p><div class="ax-h">① 選擇遺物</div><div class="rp-list" id="rp-list"></div>'
      + '<div class="ax-h">② 熔煉與兌換</div><div class="rp-svc" id="rp-tools"></div></div></div>';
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
    document.getElementById('rp-tools').addEventListener('change', function (e) { if (e.target.id === 'rp-dust') { dustUse = Number(e.target.value) || 0; render(); } if (e.target.id === 'rp-stone') { stoneUse = !!e.target.checked; render(); } });
  }
  
  function info(g) {
    var bd = DB.items[g.base], cur = DB.items[makeId(g.base, g.n, g.fx, g.asc)] || bd;
    var st = stepOf(g, stoneUse), btn, ascTxt = '', label = '', ready = false, nextTxt = '';
    var A = g.asc == null ? 0 : g.asc + 1;
    if (g.asc != null && typeof window.__afkRelicNoUp === 'function' && window.__afkRelicNoUp(makeId(g.base, g.n, g.fx, g.asc))) {
        btn = '<button class="rp-go" disabled>已達終階</button>'; label = '已達終階';
        ascTxt = '<div class="rp-sub">這件遺物昇華支配後即達終階，沒有後續強化。</div>';
      }
      else if (A > 5 && g.evo != null) {
        var lk = fx3Lock(g), f3m = TS_MATS.filter(function (id) { return invCnt(id) < 1; }).length || invCnt('afk_dark_stardust') < FX3_COST.stardust;
        ready = !lk && !f3m; label = lk ? '至高的支配' : (g.fx3 ? '重抽第三詞綴' : '抽第三詞綴');
        if (!lk && f3m) { var f3l = TS_MATS.filter(function (id) { return invCnt(id) < 1; }).map(function (id) { return (DB.items[id] || {}).n || id; }); if (invCnt('afk_dark_stardust') < FX3_COST.stardust) f3l.push('至暗星塵 ' + invCnt('afk_dark_stardust') + '/' + FX3_COST.stardust); label += '｜缺 ' + f3l.join('、'); }
        btn = lk ? '<button class="rp-go" disabled>至高的支配<br><span style="font-weight:600;font-size:13px">' + esc(EVO[g.evo] || '第三詞綴') + '</span></button>'
          : '<button class="rp-go rp-fx3" type="button" data-k="' + esc(g.key) + '"' + (f3m ? ' disabled' : '') + '>' + (g.fx3 ? '重抽' : '抽取') + '<br><span style="font-weight:600;font-size:13px">第三詞綴</span></button>';
        ascTxt = '<div class="rp-sub" style="color:#fde047">至高的支配' + esc(evoTag(g.evo)) + (g.fx3 ? '；第三詞綴：' + esc((DB.items[g.fx3] || {}).n || g.fx3) : '') + '</div>'
          + '<div class="rp-sub">' + (lk ? esc(lk) : '第三詞綴：消耗六種時空材料各 1、至暗星塵 ' + FX3_COST.stardust + '（至暗星塵 ' + invCnt('afk_dark_stardust') + '）') + '</div>';
      }
      else if (A > 5) {
        var evMiss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
        ready = !evMiss.length; label = '進化：至高的支配' + (evMiss.length ? '｜缺 ' + evMiss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('、') : '');
        btn = '<button class="rp-go rp-evo" type="button" data-k="' + esc(g.key) + '"' + (evMiss.length ? ' disabled' : '') + '>進化<br><span style="font-weight:600;font-size:13px">至高的支配 100%</span></button>';
        ascTxt = '<div class="rp-sub" style="color:#fde047">進化：隨機獲得一種至高的支配特效（' + (bd.type === 'wpn' ? '武器沒有八種特效，改成進化時直接附上「第三詞綴」：隨機繼承另一件遺物的能力，之後可在這裡重洗；進化後會被席琳封印成「至高支配・封」，要到席琳神殿「次元的鍛造師」解開' : '克特／死亡騎士／惡魔／四大軍王／真．冥皇套裝、全能力 +30、面板能力 +50、四屬性抗性 +100，不跟你已有的重複') + '）' + '</div>'
          + '<div class="rp-sub">需要：' + TS_MATS.map(function (id) { var h = invCnt(id); return '<span class="' + (h ? '' : 'rp-miss') + '">' + esc((DB.items[id] || {}).n || id) + ' ' + h + '/1</span>'; }).join('、') + '</div>';
      }
      else {
        var c = st.c, up = st.kind === 'up', rate = Math.min(1, c.rate + (!up && c.rate < 1 ? 0.1 * dustUse : 0)), mates = c.gate ? matesOf(g, bodyOf(g)) : [], miss = lackOf(c);
        var pickM = mates.filter(function (m) { return m.uid === ui.mate; })[0] || mates.filter(function (m) { return m.same; })[0] || null;
        if (c.gate && !mates.length) miss.unshift('同部位的 ' + stageTxt(g) + ' 遺物'); 
        ready = !miss.length; label = (up ? '強化 +' : '昇華支配 +') + st.to + (miss.length ? '｜缺 ' + miss.join('、') : '');
        btn = '<button class="rp-go' + (up ? '' : ' rp-asc') + '" type="button" data-k="' + esc(g.key) + '"' + (miss.length || c.gate && !pickM ? ' disabled' : '') + '>' + (up ? '強化 +' : '昇華支配 +') + st.to + '<br><span style="font-weight:600;font-size:13px">成功率 ' + Math.round(rate * 100) + '%</span></button>';
        var need = needs(c).map(function (x) { return '<span class="' + (x[1] >= x[2] ? '' : 'rp-miss') + '">' + esc(x[0]) + ' ' + x[1].toLocaleString() + '/' + x[2].toLocaleString() + '</span>'; });
        if (c.gate && !mates.length) need.push('<span class="rp-miss">同部位、同品階的 ' + stageTxt(g) + ' 遺物 0/1</span>');
        ascTxt = '<div class="rp-sub">需要：' + need.join('、') + '</div>';
        if (mates.length) ascTxt += '<div class="rp-sub"><label for="rp-mate">一起投入：</label><select id="rp-mate" class="rp-mate">' + (pickM ? '' : '<option value="">請選擇</option>') + mates.slice(0, 60).map(function (m) { return '<option value="' + esc(m.uid) + '"' + (m === pickM ? ' selected' : '') + '>' + esc(DB.items[m.base].n + ' ' + stageTxt(g) + (affixScore(m.it) ? '（有詞綴）' : '')) + '</option>'; }).join('') + '</select></div>';
        if (up) nextTxt = '下一級：' + pretty(statLine(DB.items[makeId(g.base, st.to, g.fx)] || buildDef(g.base, st.to, g.fx), g.base)) + (st.to === fxAt(g.base) && !g.fx ? '、獲得第二詞綴（隨機同部位遺物特效）' : '');
        else ascTxt = '<div class="rp-sub" style="color:#f0abfc">昇華支配 +' + A + '：' + esc(pretty(statLine(buildDef(g.base, g.n, g.fx, A), g.base))) + '</div>' + ascTxt;
      }
    return { bd: bd, cur: cur, btn: btn, ascTxt: ascTxt, nextTxt: nextTxt, label: label, ready: ready };
  }
  var gName = function (g, bd) { return g.asc != null ? '+' + g.asc + ' ' + esc(bd.n) + '昇華支配' : (g.n ? '+' + g.n + ' ' : '') + esc(bd.n); };
  var gImg = function (bd) { var img = ''; try { img = getIconUrl(bd); } catch (e) {} return img; };
  function render() {
    var K = window.__afkNpcKit;
    var bal = document.getElementById('rp-bal'); if (bal) bal.innerHTML = '';
    var mats = document.getElementById('rp-mats');
    if (mats && K) mats.innerHTML = K.matBar([{ img: 'assets/icons/items/龍之鑽石.png', n: '龍之鑽石', v: diamonds() }, { img: 'assets/icons/items/金幣.png', n: '金幣', v: gold() }, CRYSTAL, 'afk_dark_stardust', DUST, STONE.wpn, STONE.arm, STONE.acc]);
    var tools = document.getElementById('rp-tools');
    if (tools && K) {
      var ess = invCnt('afk_hell_essence'), dustHave = invCnt(DUST);
      if (dustUse > Math.min(5, dustHave)) dustUse = Math.min(5, dustHave);
      var opts = ''; for (var di = 0; di <= Math.min(5, dustHave); di++) opts += '<option value="' + di + '"' + (di === dustUse ? ' selected' : '') + '>夢域塵 ' + di + ' 顆</option>';
      var shard = invCnt('afk_contempt_shard'), ascS = invCnt('afk_asc_shard'), cancel = invCnt('afk_cancel_scroll');
      var ico = function (id) { return DB.items[id] ? K.itemIco(id) : K.icoTag('', '', false); };
      tools.innerHTML = [
        { ico: ico('afk_dark_stardust'), name: '熔煉至暗星塵', color: '#c4b5fd', desc: '20 個地獄精華熔成 1 個至暗星塵，成功率 70%（失敗精華照扣）。', note: '至暗星塵 ' + invCnt('afk_dark_stardust').toLocaleString(),
          req: K.reqTxt(ess, 20, '地獄精華'), btns: [['craft:1', '熔煉 ×1', ess >= 20], ['craft:10', '熔煉 ×10', ess >= 200]] },
        { ico: ico(DUST), name: '昇華支配的輔助', color: '#f0abfc', desc: '昇華支配時每顆夢域塵成功率 +10%（最多 5 顆）；勾選「改用昇華支配強化石」則每次只用 1 顆對應部位的強化石，必定成功。下面清單的昇華按鈕會照這裡的設定。',
          note: '強化石：武器 ' + invCnt(STONE.wpn) + '、防具 ' + invCnt(STONE.arm) + '、飾品 ' + invCnt(STONE.acc),
          pick: '<select id="rp-dust" aria-label="昇華支配使用夢域塵">' + opts + '</select><label class="rp-chk"><input type="checkbox" id="rp-stone"' + (stoneUse ? ' checked' : '') + '><span>改用昇華支配強化石</span></label>', btns: [] },
        { ico: ico('afk_contempt_shard'), name: '滅魔蔑視水晶', color: '#67e8f9', desc: '100 個滅魔蔑視水晶碎片換 1 個指定屬性的蔑視水晶。',
          req: K.reqTxt(shard, 100, '滅魔蔑視水晶碎片'), btns: [['earth', '地'], ['water', '水'], ['wind', '風'], ['fire', '火']].map(function (x) { return ['ex:shard:' + x[0] + ':1', x[1], shard >= 100]; }) },
        { ico: ico('afk_asc_shard'), name: '昇華支配強化石', color: '#f0abfc', desc: '100 個昇華支配碎片換 1 顆指定部位的昇華支配強化石。',
          req: K.reqTxt(ascS, 100, '昇華支配碎片'), btns: [['wpn', '武器'], ['arm', '防具'], ['acc', '飾品']].map(function (x) { return ['ex:ascshard:' + x[0] + ':1', x[1], ascS >= 100]; }) },
        { ico: ico('afk_cancel_scroll'), name: '相消術卷軸', color: '#fde68a', desc: '每張 10 龍之鑽石。帶在身上時，暗夢星迴頭目張開聖結界會自動用掉 1 張。', note: '持有 ' + cancel.toLocaleString(),
          btns: [1, 10, 100].map(function (n) { return ['ex:cancel::' + n, '買 ' + n, diamonds() >= 10 * n]; }) }
      ].map(function (sv) { return K.rowHtml(sv, 'data-rpsvc'); }).join('')
        + '<div class="ax-note">武器屬性卷軸（+15 以上遺物武器的屬性與屬性魔法星數）改到象牙塔的碧恩那裡。</div>';
    }
    var list = document.getElementById('rp-list'); if (!list) return;
    var gs = groups();
    if (!gs.length) { list.innerHTML = '<div class="rp-empty">背包和身上都沒有可合成的遺物。請從倉庫取出，並確認物品未鎖定。</div>'; return; }
    var q = String(ui.q || '').trim();
    var shown = gs.filter(function (g) { var bd = DB.items[g.base]; return (ui.filter === 'all' || bd.type === ui.filter) && (!q || String(bd.n).indexOf(q) >= 0 || gName(g, bd).indexOf(q) >= 0); });
    if (!gs.some(function (g) { return g.key === ui.sel; })) ui.sel = (shown[0] || gs[0]).key;
    var lim = PAGE * (1 + ui.more), part = shown.slice(0, lim);
    var lst = list.querySelector('.ax-list'), lt = lst ? lst.scrollTop : 0;
    var h = '<div class="ax-filter">' + Object.keys(KIND_N).map(function (k) { return '<button type="button" data-rpf="' + k + '"' + (ui.filter === k ? ' class="on"' : '') + '>' + KIND_N[k] + '</button>'; }).join('')
      + '<input id="rp-q" type="search" placeholder="搜尋遺物名稱" aria-label="搜尋遺物名稱" value="' + esc(ui.q) + '" style="flex:1 1 140px;min-width:120px;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 8px;font-size:13px"></div>';
    h += '<div class="ax-list">' + (part.length ? part.map(function (g) {
      var f = info(g);
      return '<div class="ax-eq' + (g.key === ui.sel ? ' on' : '') + '" data-rppick="' + esc(g.key) + '">' + (K ? K.icoTag(gImg(f.bd), '', false) : '')
        + '<div style="min-width:0"><div class="rp-nm">' + gName(g, f.bd) + ' <span style="color:#94a3b8;font-weight:600">× ' + g.cnt + '</span>' + (g.eqSlots && g.eqSlots.length ? ' <span class="rp-eqtag">裝備中</span>' : '') + '</div>'
        + '<div class="ax-where">' + (f.label ? '下一步：<span class="' + (f.ready ? 'ok' : 'no') + '">' + esc(f.label) + (f.label === '已達終階' ? '' : f.ready ? '（可以做）' : (/｜/.test(f.label) ? '' : '（材料不足）')) + '</span>' : '') + (g.fx && DB.items[g.fx] ? '　・第二詞綴：' + esc(DB.items[g.fx].n) : '') + '' + '</div></div></div>';
    }).join('') + (shown.length > lim ? '<div class="ax-eq ax-where" data-rpmore="1" style="justify-content:center;color:#fde68a">還有 ' + (shown.length - lim).toLocaleString() + ' 組，點這裡多顯示 ' + PAGE + ' 組，或用搜尋縮小範圍</div>' : '') : '<div class="ax-eq ax-where">沒有符合的遺物。</div>') + '</div>';
    var g = gs.filter(function (x) { return x.key === ui.sel; })[0];
    if (g) {
      var f = info(g);
      h += '<div class="ax-h">已選擇</div><div class="rp-row rp-selcard"><img src="' + esc(gImg(f.bd)) + '" alt="" onerror="this.style.visibility=\'hidden\'">'
        + '<div class="rp-mid"><div class="rp-nm">' + gName(g, f.bd) + ' <span style="color:#94a3b8;font-weight:600">× ' + g.cnt + '</span>' + (g.eqSlots && g.eqSlots.length ? ' <span class="rp-eqtag">裝備中</span>' : '') + '</div>'
        + '<div class="rp-sub">目前：' + pretty(statLine(f.cur, g.base)) + (g.fx && DB.items[g.fx] ? (f.cur.relicFxRes ? '、第二詞綴：' + noFxTxt(f.cur) : '、第二詞綴：「' + esc(DB.items[g.fx].n) + '」特效') : '') + '</div>'
        + (f.nextTxt ? '<div class="rp-sub" style="color:#fcd34d">' + esc(f.nextTxt) + '</div>' : '') + f.ascTxt + '</div>' + f.btn + '</div>';
    }
    list.innerHTML = h;
    var nl = list.querySelector('.ax-list'); if (nl) nl.scrollTop = lt;
  }
  function ask(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var s = stepOf(g, stoneUse); if (!s) return render();
    var c = s.c, up = s.kind === 'up', nm = DB.items[g.base].n, ms = c.gate ? matesOf(g, bodyOf(g)) : [], m = ms.filter(function (x) { return x.uid === ui.mate; })[0] || ms.filter(function (x) { return x.same; })[0] || null;
    var dust = !up && c.rate < 1 ? dustUse : 0, rate = Math.min(1, c.rate + 0.1 * dust);
    var msg = (up ? (g.n ? '+' + g.n + ' ' : '') + nm + ' 強化到 +' + s.to : nm + ' 昇華支配 +' + s.to) + '，成功率 ' + Math.round(rate * 100) + '%。\n用掉：' + needs(c).map(function (x) { return x[0] + ' ' + x[2].toLocaleString(); }).concat(dust ? ['夢域塵 ' + dust] : []).concat(m ? ['一件 ' + DB.items[m.base].n + ' ' + stageTxt(g)] : []).join('、') + '。' + (rate < 1 ? '\n失敗只扣材料，遺物不會消失。' : '');
    var go = function () { var r = up ? upgrade(key, m && m.uid) : ascend(key, dust, stoneUse, m && m.uid); ui.mate = ''; if (r.uid) { var it = (P().inv || []).concat(Object.values(P().eq || {})).filter(function (x) { return x && x.uid === r.uid; })[0]; if (it) ui.sel = keyOf(it); } render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: up ? '遺物強化' : '昇華支配', message: msg, okText: '確定', cancelText: '取消', onOk: go });
    else if (confirm(msg)) go();
  }
  function attrPanel() {
    var it = relicWpnForAttr();
    if (!it) return '';
    var cur = (typeof getAttrAffix === 'function') ? getAttrAffix(it.attr) : null, mg = (typeof getAttrMagicProc === 'function') ? getAttrMagicProc(it) : null;
    var cnt = function (id) { return invCnt(id); };
    var html = '<div class="rp-chips"><span>目前屬性 <b>' + (cur ? esc(cur.n) + '（第 ' + cur.tier + ' 階）' : '無') + '</b></span>'
      + (mg ? '<span>屬性魔法 <b>' + '★'.repeat(mg.star) + ' ' + esc(mg.star >= 5 && ATTR5[mg.ele] ? ATTR5[mg.ele].n : ((DB.skills[mg.skId] || {}).n || mg.skId)) + '</b></span>' : '') + '</div>';
    var cap = starCap(it), sc0 = cur ? ATTR_SCROLLS[cur.ele] : null, h0 = sc0 ? cnt(sc0.id) : 0, st0 = mg ? mg.star : 0;
    html += '<div class="rp-kv"><span>一鍵衝星（沿用目前屬性，到目標或卷軸用完就停）</span></div><div class="rp-btns">'
      + [[3, '一鍵 3 星'], [4, '洗到 4 星'], [5, '一鍵 5 星']].map(function (x) {
        var n = x[0], up = n === 4, at5 = cur && cur.tier >= 5;
        var why = !cur ? '先賦予屬性' : n > cap ? '要昇華支配' : (at5 && st0 >= n) ? '已達成' : !h0 ? '沒有卷軸' : '';
        var sub = up ? '★3 每張 1%' : (sc0 ? esc(sc0.n.replace('武器強化卷軸', '')) + ' ' + h0.toLocaleString() : '');
        return '<button type="button" data-autostar="' + n + '"' + (why ? ' disabled title="' + why + '"' : '') + '>' + x[1] + '<small>' + (why ? why + (up && sub ? '・' + sub : '') : sub) + '</small></button>';
      }).join('') + '</div>'
      + '<p class="rp-note">先衝到屬性第 5 階才開始加星。1～3 星每張 1% 抽（同一種 +1 星、別種從 1 星重來）；3 星以上改用洗的：★3 每張 1%、★4 每張 0.5% 抽一種，抽到同一種 +1 星；抽到別種時 ★3 會換成那種魔法（維持 3 星），★4 跌回 3 星（4 星起魔法鎖住不換）。5 星把魔法換成該屬性的大招，不能再洗。4、5 星只有昇華支配、至高的支配能升（+15 沒昇華最高 3 星）。昇華、進化時屬性階、星數與其他詞綴都會保留。</p>';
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
        box.innerHTML = '<section class="rp-sec rp-wide"><h4><span>⚔ 遺物武器的屬性</span><small>+15 以上遺物武器</small></h4>'
          + (it ? '<p class="rp-note">你的主手是 +15 以上的遺物武器：上面「武器」那一列的四顆屬性按鈕照樣能用（遺物不受強化值門檻限制、原本有觸發特效也能附加魔法）。下面可以一鍵衝星；昇華支配、至高的支配最高 5 星。</p>' + attrPanel()
            : '<p class="rp-note">遺物武器要先在哈瑪大師那裡強化到 +15，才能在這裡賦予屬性' + (wd && wd.relicPlus ? '（你的主手目前 +' + wd.relicPlus + '）' : '') + '。昇華支配、至高的支配的屬性魔法最高 5 星。</p>')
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
    if (!g || g.evo == null) return '只有至高的支配才能抽第三詞綴。';
    if (!d || d.type === 'acc') return '飾品（戒指、耳環、項鍊、腰帶）沒有第三詞綴，最高就是昇華支配。';
    if (d.type === 'arm' && !(p && p._afkImmortalSeen)) return '防具的第三詞綴：先湊滿 6 件至高的支配、發動過「席琳的永生」才會開放。';
    return null;
  };
  function rollFx3(key) {
    if (!enabled()) return disabled();
    var p = P(); if (!p) return { ok: false, msg: '請先進入遊戲。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return { ok: false, msg: '找不到這個遺物。' };
    var lock = fx3Lock(g); if (lock) return { ok: false, msg: lock };
    var miss = TS_MATS.filter(function (id) { return invCnt(id) < 1; });
    if (invCnt('afk_dark_stardust') < FX3_COST.stardust) miss.push('至暗星塵 ×' + FX3_COST.stardust);
    if (miss.length) return { ok: false, msg: '材料不足：' + miss.map(function (id) { return (DB.items[id] || {}).n || id; }).join('、') };
    var pool = donorsFor(g.base).filter(function (id) { return id !== g.fx && id !== g.fx3 && !/~/.test(id); });
    if (!pool.length) return { ok: false, msg: '沒有可以繼承的遺物。' };
    var fx3 = pool[Math.floor(Math.random() * pool.length)];
    var gu = /\|(\d)(\d)$/.exec(g.key || ''); var newId = makeId(g.base, g.n, g.fx, 5, g.evo, fx3, gu ? +gu[1] : 0, 0);   
    if (!ensure(newId)) return { ok: false, msg: '無法建立第三詞綴資料。' };
    var undo = snapInv();
    if (!TS_MATS.every(function (id) { return takeId(id, 1); }) || !takeId('afk_dark_stardust', FX3_COST.stardust)) { undo(); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    var tk = take(g, 1);
    if (tk.got.length < 1) { undo(); return { ok: false, msg: '背包資料變動，什麼都沒有改變。' }; }
    pushResult(newId, tk.got[0]); remember(newId);
    if (!saveOk()) { undo(); try { saveGame(); } catch (e) {} return { ok: false, msg: '存檔失敗，什麼都沒有改變。' }; }
    try { if (typeof renderTabs === 'function') renderTabs(true); updateUI(); } catch (e) {}
    var msg = DB.items[g.base].n + '的第三詞綴甦醒了：繼承「' + DB.items[fx3].n + '」' + (DB.items[newId] && DB.items[newId].relicFx3Mech ? '的新機制' : DB.items[newId] && DB.items[newId].d && DB.items[newId].d.indexOf('沒有新特效') >= 0 ? '（沒有新特效 → ' + noFxTxt(DB.items[newId]) + '）' : '的特效') + '。';
    try { logSys('<span class="text-yellow-300 font-bold">' + esc(msg) + '</span>'); } catch (e) {}
    return { ok: true, id: newId, fx3: fx3, msg: msg };
  }
  function askFx3(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var nm = DB.items[g.base].n;
    var msg = '為「' + nm + '至高的支配」抽第三詞綴：隨機繼承一件同部位遺物的特效（沒有新特效時改為四屬性抗性 +3）。\n消耗六種時空材料各 1 個、至暗星塵 ' + FX3_COST.stardust + ' 個。' + (g.fx3 ? '\n目前的第三詞綴「' + ((DB.items[g.fx3] || {}).n || g.fx3) + '」會被取代。' : '');
    var go = function () { var r = rollFx3(key); render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '第三詞綴', message: msg, okText: '抽取', cancelText: '取消', onOk: go });
    else if (confirm(msg)) go();
  }
  function askEvo(key) {
    var g = groups().filter(function (x) { return x.key === key; })[0]; if (!g) return render();
    var nm = DB.items[g.base].n;
    var msg = DB.items[g.base].type === 'wpn'
      ? '把「+5 ' + nm + '昇華支配」進化為「' + nm + '至高的支配」，成功率 100%。\n消耗六種時空材料各 1 個，進化時直接附上「第三詞綴」。\n\n⚠ 凡鐵褪去的那一刻，它的光芒會直達天上——有神祇嫉妒這股力量，沉睡在冥界的席琳也會察覺。武器一成為至高的支配，就會被纏上席琳的封印，成為「' + nm + '至高支配・封」：在次元裂縫裡造成的傷害 −10%。\n要解開封印，得帶著它去席琳神殿，找「次元的鍛造師」。'
      : '把「+5 ' + nm + '昇華支配」進化為「' + nm + '至高的支配」，成功率 100%。\n消耗六種時空材料各 1 個，隨機獲得一種至高的支配特效。\n裝滿 6 件至高的支配：發動「至暗支配・席琳的永生」（免疫死亡一次，冷卻 30 秒）。';
    var go = function () { var r = evolve(key); render(); if (!r.ok) { try { logSys('<span class="text-red-400">' + esc(r.msg) + '</span>'); } catch (e) {} } };
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '至高的支配', message: msg, okText: '進化', cancelText: '取消', onOk: go });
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
      town.npcs.push({ id: 'npc_hama', n: '哈瑪大師', title: '遺物強化', type: 'relicsmith',
        d: '爐火映著歲月，哈瑪將同源遺物熔鑄合一，喚醒其中沉睡的力量。武器與防具最高 +15，戒指、耳環等飾品最高 +10，滿階後可昇華支配。' });
    }
    if (typeof NPC_SPR_FIXED !== 'undefined' && !NPC_SPR_FIXED.npc_hama) NPC_SPR_FIXED.npc_hama = '1768';
    
    var bian = DB.towns && DB.towns.town_ivory_tower && (DB.towns.town_ivory_tower.npcs || []).filter(function (x) { return x.id === 'npc_bian'; })[0];
    if (enabled() && bian && String(bian.d).indexOf('遺物武器') < 0) bian.d += '+15 以上的遺物武器也能在這裡賦予屬性，昇華支配、至高的支配的屬性魔法最高 5 星。';   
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
    window.logCombat = function (h, kind) { if (kind === 'dot' && typeof h === 'string' && (/受到(出血|中毒)傷害 0 點/.test(h) || /受到出血傷害 1 點（(?:[2-9]|\d\d) 層）/.test(h))) return;     return oLogCombat.apply(this, arguments); };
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
    PIECES.forEach(function (id) { var d = DB.items[id]; if (d && typeof d.d === 'string' && d.d.indexOf('遺物・司祭苦行套裝') < 0) d.d = d.d.replace('司祭苦行套裝', '遺物・司祭苦行套裝'); });
    try {
      if (typeof MOB_DROPS === 'undefined') return;
      ['一', '二', '三', '四', '五'].forEach(function (k) {
        var key = '墮落的司祭(' + k + '階)', list = MOB_DROPS[key]; if (!list) return;
        var rate = 0;
        for (var i = list.length - 1; i >= 0; i--) { var e = list[i], id = Array.isArray(e) ? e[0] : e; if (PIECES.indexOf(id) >= 0) { rate = Math.max(rate, Number(e[1]) || 0); list.splice(i, 1); } }
        if (!rate) return;
        PIECES.forEach(function (id) { if (DB.items[id]) list.push([id, rate / PIECES.length]); });   
      });
    } catch (e) { console.warn('[AFK-relicplus] 司祭苦行掉落', e); }
  })();
  if (enabled()) console.log('[AFK-relicplus] 已啟用：遺物強化');
})();

}catch(e){try{console.error("[pack] afk-relicplus.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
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
  
  if (T && T.register) T.register({ id: 'hades', name: '冥王域（輪迴轉生入口）', desc: '時空裂痕入口的「時空裂痕-冥王域」：集齊六種時空材料、Lv100 進入就輪迴轉生；第二次轉生也從這裡進', group: '遊戲玩法' });
  var dsOn = !T || T.enabled('dreamstar'), hadesOn = !T || T.enabled('hades');
  if (!dsOn && !hadesOn) return;
  if (typeof DB === 'undefined' || typeof window.spawnRiftMob !== 'function' || typeof window.enterRift !== 'function' || typeof window.killMob !== 'function') {
    console.warn('[AFK-dreamstar] 找不到時空裂痕函式，略過'); return;
  }

  var NAME = '裂縫夢境者投影';
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var on = function () { var s = S(); return !!(s.dreamStar && s.riftRun); };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + (c || '#c084fc') + ';">【' + t + '】</span>'; };

  
  var bossPool = null;
  var pool = function () {
    if (bossPool) return bossPool;
    var stages = {};
    Object.keys(DB.mobs).forEach(function (k) { var t = DB.mobs[k] && DB.mobs[k].transformTo; if (t) stages[t] = 1; });
    bossPool = Object.keys(DB.mobs).filter(function (id) {
      var m = DB.mobs[id];
      return m && m.boss && typeof m.lv === 'number' && !m.siegeEnemy && !m.pledgeEnemy && m.race !== '建築' && id !== 'kari' && !stages[id] && !m.transformTo && !m.trollPlayer;   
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
    sys('<span class="font-bold" style="color:#c084fc;">夢境的裂縫無聲張開，' + NAME + '——' + base.n + '的投影——自星屑中走出。</span>');
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(m); } catch (e) {} }
    if (!S().ff) { try { renderMobs(); } catch (e) {} }
  };

  
  var members = function () {
    var a = [];
    if (!player.dead) a.push(player);
    GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) a.push(x); });
    return a;
  };
  var nameOf = function (t) { return t === player ? '你' : '協力·' + (t._allyName || '傭兵'); };
  var hurt = function (t, dmg, why) {
    dmg = Math.max(1, Math.floor(dmg));
    if (window.__afkPetTank && why !== '死亡藥水' && why !== '血壁空間') { dmg = window.__afkPetTank.split(t, dmg); if (!(dmg > 0)) return false; }   
    if (t === player) {
      player.hp -= dmg;
      if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; }
    } else {
      t.curHp -= dmg;
      if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; log('<span class="text-amber-400 font-bold">協力傭兵 ' + t._allyName + ' 被' + why + '擊倒。</span>'); }
    }
    return false;
  };
  var hpNow = function (t) { return t === player ? (player.hp || 0) : (t.curHp || 0); };
  var pctAll = function (pct, why) { var dead = false; members().forEach(function (x) { if (dead) return; dead = hurt(x, (x.mhp || 1) * pct, why); }); return dead; };
  var dispel = function (m, t) {
    if (t === player) { try { applyMobMagic(m, { type: 'dispel', skn: '魔法相消術' }); } catch (e) {} return; }
    var kept = {};
    for (var k in (t.buffs || {})) { var d = DB.skills[k]; if (k === 'poly' || (d && d.summon)) kept[k] = t.buffs[k]; }
    t.buffs = kept;
    log('<span class="text-fuchsia-300">' + NAME + '</span> 低誦相消之咒，' + nameOf(t) + ' 身上的祝福盡數剝落。');
  };
  var stun = function (m, t) {
    var sk = { type: 'stun', pbase: 250, skn: '衝擊之暈' };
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
        if (!mob._dsHolyLog || now - mob._dsHolyLog >= 1000) { mob._dsHolyLog = now; log(tag('聖結界', '#fde68a') + NAME + ' 的聖結界吞沒了一切攻擊。（唯有魔法相消術能破）'); }
        return;
      }
      
      try {
        var kind = arguments[2], mir = mob && mob._dsMirror, mirOn = !!(mir && mir.until >= (S().ticks || 0) && (mir.kind === kind || (mir.kind === 'phys' && (kind === 'melee' || kind === 'ranged'))));
        if (mob && mob._dreamStar && dmg > 0 && ((mob._dsWallUntil || 0) >= (S().ticks || 0) || mirOn) && !mob._dead) {
          var vv = arguments[3] || player, back = Math.max(1, Math.floor(dmg * DS.wallPct));
          if (vv === player ? !player.dead : !vv._downed) {
            hurt(vv, back, '血壁空間');
            var nw = Date.now(); if (!mob._dsWallLog || nw - mob._dsWallLog >= 1000) { mob._dsWallLog = nw; log(tag('血壁空間', '#f87171') + nameOf(vv) + ' 的攻擊撞上血壁，' + back + ' 點傷害折返。'); }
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
      log(tag('魔法相消術', '#86efac') + '聖結界應聲碎裂，' + NAME + ' 再度暴露於刀鋒之下。');
      return player;
    }
    return oClean.apply(this, arguments);
  };

  var useCancelScroll = function (m) {
    if (invCnt('afk_cancel_scroll') > 0 && takeN('afk_cancel_scroll', 1)) {
      m._dsHolyUntil = 0;
      log(tag('相消術卷軸', '#86efac') + '你撕開一張相消術卷軸，聖結界應聲碎裂。（剩 ' + invCnt('afk_cancel_scroll') + ' 張）');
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
      if (m._dsIllu && t > m._dsIllu) { m._dsIllu = 0; log(NAME + ' 的幻影褪去，回歸本相。'); }
      
      m.rageDmgMult = m._dsRage * rageOf(m) * (m._dsIllu ? 1.5 : 1) * (full(m) ? 1 : 0.5);
      if (!full(m)) {   
        if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '星蝕'); log(tag('星蝕', '#a78bfa') + '星光一暗，全隊失去最大 HP ' + Math.round(DS.eclipse * 100) + '% 的生命。'); }
        if (age >= 900 * SEC) { m.curHp = 0; m._dsBlast = true; sys('<span class="text-red-500 font-bold">' + NAME + ' 的身軀化為光焰炸裂，夢境隨之崩塌——無人生還。</span>'); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } }); player.hp = 0; forceDie(); return; }
        continue;
      }
      if (age > 0 && age % (60 * SEC) === 0) {
        log(tag('暴走', '#ef4444') + NAME + ' 的殺意又深了一層（傷害 +' + Math.round((rageOf(m) - 1) * 100) + '%）。' + (phaseOf(m) === 'phys' ? tag('星輝護甲', '#fde68a') + '刀劍之傷減三成。' : tag('夢紗', '#c4b5fd') + '咒文之傷減三成。'));
      }
      
      if (age === 240 * SEC || age === 480 * SEC) {
        log(tag('暴氣', '#dc2626') + NAME + ' 的殺意炸裂開來，全隊受到最大 HP ' + Math.round(DS.burst * 100) + '% 的衝擊。');
        if (pctAll(DS.burst, '暴氣')) return;
      }
      
      if (age >= 10 * SEC && every(age - 10 * SEC, 20)) { pctAll(DS.eclipse, '星蝕'); log(tag('星蝕', '#a78bfa') + '星光一暗，全隊失去最大 HP ' + Math.round(DS.eclipse * 100) + '% 的生命。'); }
      if (every(age, 35)) { var top = team.slice().sort(function (a, b) { return hpNow(b) - hpNow(a); })[0]; if (top) { hurt(top, hpNow(top) * DS.devour, '夢噬'); log(tag('夢噬', '#f0abfc') + NAME + ' 咬向生命最盛的 ' + nameOf(top) + '，奪走其現有生命的 ' + Math.round(DS.devour * 100) + '%。'); } }
      if (age >= 150 * SEC && every(age - 30 * SEC, 60)) { pctAll(DS.fall, '墜星'); log(tag('墜星', '#fb7185') + '夢境的星辰崩落，全隊受到最大 HP ' + Math.round(DS.fall * 100) + '% 的傷害。'); }
      if (every(age, 15)) dispel(m, pick());
      if (every(age, 30)) {
        stun(m, pick());
        if (!holy(m)) {
          m._dsHolyUntil = Infinity;
          log(tag('聖結界', '#fde68a') + NAME + ' 張開聖結界，刀劍與咒文皆不得近身。（唯有魔法相消術能破）');
          
          if (teamCanCancel()) m._dsScrollAt = t + 3 * SEC; else useCancelScroll(m);
        }
      }
      if (m._dsScrollAt && t >= m._dsScrollAt) { m._dsScrollAt = 0; if (holy(m)) useCancelScroll(m); }
      if (every(age, DS.wallEvery)) {
        m._dsWallUntil = t + 3 * SEC;
        log(tag('血壁空間', '#f87171') + NAME + ' 周身血壁湧動，3 秒內近距離、遠距離、魔法的傷害都有一成原路折返。');
      }
      if (every(age, 60)) { try { applyMobMagic(m, { type: 'self_buff', buffKind: 'guard', skn: '堅固防禦', drBase: 10, dr50: 12, drStep: 2 }); } catch (e) {} }
      if (age === 180 * SEC) { m._dsIllu = t + 30 * SEC; log(tag('幻術・全幻覺', '#a78bfa') + NAME + ' 化作千重幻影，30 秒內傷害 ×1.5。'); }
      if (age === 300 * SEC) { m._dsMirror = { kind: 'magic', until: t + 10 * SEC }; log(tag('鏡反射', '#93c5fd') + NAME + ' 立起鏡面，10 秒內咒文的一成將映回施術者。'); }
      if (age === 360 * SEC) { m._dsMirror = { kind: 'phys', until: t + 10 * SEC }; log(tag('疼痛歡愉', '#fca5a5') + NAME + ' 沉醉於痛楚之中，10 秒內刀劍之傷的一成將反噬其主。'); }
      if (age >= 420 * SEC && age % SEC === 0) {
        var dead = false;
        members().forEach(function (x) {
          if (dead) return;
          var dm = ['earth', 'water', 'fire', 'wind'].reduce(function (a, e) { return a + 100 * effRes(x, e); }, 0);
          if (dm >= 1) dead = hurt(x, dm, '四屬性風暴');
        });
        if (age % (10 * SEC) === 0) log(tag('四屬性風暴', '#fb923c') + '地、水、火、風四道洪流席捲全隊（每秒各 100，受屬性抗性減免）。');
        if (dead) return;
      }
      if (age >= 605 * SEC && age <= 611 * SEC && (age - 605 * SEC) % (2 * SEC) === 0) {
        var k4 = (age - 605 * SEC) / (2 * SEC), nm = ['流星雨', '冰雪颶風', '雷霆風暴', '大地崩裂'][k4], ele = ['fire', 'water', 'wind', 'earth'][k4];
        log(tag('究極魔法・' + nm, '#f472b6') + NAME + ' 詠唱禁忌的究極魔法，全隊受到最大 HP 12% 的傷害（受屬性抗性減免，至少 5%）。');
        var dd = false;
        members().forEach(function (x) { if (dd) return; var mh = x.mhp || x.hp || x.curHp || 1; dd = hurt(x, Math.max(mh * 0.05, mh * 0.12 * effRes(x, ele)), '究極魔法'); });
        if (dd) return;
      }
      if (age >= 900 * SEC) {
        sys('<span class="text-red-500 font-bold">' + NAME + ' 的身軀化為光焰炸裂，夢境隨之崩塌——無人生還。</span>');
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
      if (gain > 0) { var half = Math.floor(gain / 2); player.hp = h0 + (gain - half); hurt(player, half, '死亡藥水'); log(tag('死亡藥水', '#f87171') + '夢境扭曲了藥效：回復 ' + (gain - half) + '，同時灼傷 ' + half + '。'); }
      return r;
    };
  }
  if (typeof window.allyTryPotion === 'function') {
    var oAp = window.allyTryPotion;
    window.allyTryPotion = function (ally) {
      if (!trialFull()) return oAp.apply(this, arguments);
      var h0 = ally.curHp, r = oAp.apply(this, arguments), gain = (ally.curHp || 0) - h0;
      if (gain > 0) { var half = Math.floor(gain / 2); ally.curHp = h0 + (gain - half); hurt(ally, half, '死亡藥水'); }
      return r;
    };
  }

  
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var MATS = [['afk_dream_crystal', 30], ['afk_hell_essence', 20], ['afk_contempt_earth', 8], ['afk_contempt_water', 8], ['afk_contempt_wind', 8], ['afk_contempt_fire', 8], ['afk_dark_stardust', 8], ['afk_dream_dust', 4], ['afk_abyss_key', 2]];
  
  var FATE = [['royal', '王族', '王冠'], ['knight', '騎士', '斷劍'], ['elf', '妖精', '弓弦'], ['mage', '法師', '法典'], ['dark', '黑暗妖精', '暗刃'], ['dragon', '龍騎士', '龍鱗'], ['illusion', '幻術師', '幻晶'], ['warrior', '戰士', '戰斧']];
  var FATE_IDS = FATE.map(function (f) { return 'afk_fate_' + f[0]; });
  FATE.forEach(function (f) {
    var id = 'afk_fate_' + f[0]; if (DB.items[id]) return;
    DB.items[id] = { n: '不屈的命運(' + f[1] + ')', type: 'etc', p: 0, c: 'text-amber-200', noUse: true, noSell: true, gachaWeight: 0, img: 'assets/icons/items/不屈的命運.png',
      d: '一枚刻著' + f[2] + '紋樣的命運碎片——' + f[1] + '的靈魂一次次倒下，又一次次站起。暗夢星迴・星迴試煉的頭目必定掉落一顆（隨機職業）。八職業各一顆全部集齊，時空裂痕-冥王域會為走過輪迴的人再次開門（第二次轉生，內容暫無）。' };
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
        if (x[0] === 'dia') { if (addDia(x[1])) got.push('龍之鑽石 ' + x[1]); return; }
        if (DB.items[x[1]]) { gainItem(x[1], x[2]); got.push(DB.items[x[1]].n); }
      });
      sys('<span class="font-bold" style="color:#c084fc;">' + NAME + ' 化作星屑散去。</span>' + (got.length ? '<span class="text-fuchsia-200">它遺下了：' + got.join('、') + '</span>' : '<span class="text-slate-400">夢境什麼也沒有留下。</span>'));
    } catch (e) { console.warn('[AFK-dreamstar] 掉落', e); }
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
      } catch (e) { console.warn('[AFK-dreamstar] 離開', e); }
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
    if (ds) { player.riftRewardMs = keep; S().dreamStar = false; S()._dsOver = false; sys('<span class="text-fuchsia-300">你自夢境中醒轉，離開了暗夢星迴。</span>'); }
    return r;
  };

  
  var SOLO_CORES = 1000;
  window.enterDreamStar = function (mode) {
    if (!dsOn) return;
    if (mode === 'multi') { sys('<span class="text-amber-300">境滅亡域的門扉尚未開啟（多人模式尚未開放），目前只能獨自入夢。</span>'); return; }
    if ((player.lv || 1) < 40) { sys('<span class="text-red-400">你的力量尚淺（需 Lv40），夢境拒你於門外。</span>'); return; }
    if (!(player.sherineMad && player.sherineDream)) { sys('<span class="text-red-400">星迴試煉只在席琳夢域鏡的世界裡開啟——先到席琳神殿祈禱。</span>'); return; }
    if (player.riftRewardMs != null) { sys('<span class="text-amber-300">請先在時空裂痕入口領取獎勵，再踏入暗夢星迴。</span>'); return; }
    var have = coreCnt();
    if (have < SOLO_CORES) { sys('<span class="text-red-400">入夢需要 ' + SOLO_CORES + ' 顆龜裂之核（你只有 ' + have + ' 顆）。</span>'); return; }
    
    if (player.sherineDream && mode !== 'force' && invCnt('afk_cancel_scroll') < 1) {
      var canCancel = [player].concat(GiranPartyView.combatAllies()).some(function (a) { return a && !a._downed && (a.skills || []).indexOf('sk_cancel') >= 0; });
      if (!canCancel) {
        var msg = '你身上沒有「相消術卷軸」，隊伍裡也沒有人會「魔法相消術」。\n\n星迴試煉的頭目每 30 秒張開聖結界，只有魔法相消術能破——沒有的話它幾乎一直無敵，十五分鐘內打不倒。\n\n相消術卷軸：燃柳村「哈瑪大師」販售，每張 10 顆龍之鑽石，帶在身上會自動使用（一場約 30 張）。';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '星迴試煉：缺少魔法相消術', message: msg, okText: '仍要進入', cancelText: '先去準備', onOk: function () { window.enterDreamStar('force'); } });
        else if (confirm(msg + '\n\n仍要進入嗎？')) window.enterDreamStar('force');
        return;
      }
    }
    try { var MW = window.__afkMatWh; if (MW && MW.on() && !MW.pull('mat_crack_core', SOLO_CORES)) { sys('<span class="text-red-400">倉庫暫時無法取出龜裂之核。</span>'); return; } } catch (e) {}
    var p = player, snap = p.inv.slice(), cnts = p.inv.map(function (x) { return x && x.cnt; });
    takeN('mat_crack_core', SOLO_CORES - 1);   
    S().dreamStar = true; S()._dsOver = false;
    try { window.enterRift(); } finally {
      if (!S().riftRun) { S().dreamStar = false; p.inv = snap; snap.forEach(function (x, j2) { if (x) x.cnt = cnts[j2]; }); }
    }
    if (S().dreamStar) sys('<span class="font-bold" style="color:#c084fc;">' + SOLO_CORES + ' 顆龜裂之核在掌中碎裂，你沉入暗夢星迴。夢境者的投影已在等候——十五分鐘內未能擊倒，它將與夢境一同崩毀。</span>');
  };
  var hasAllTS = function () { return TS.every(function (id) { return invCnt(id) > 0; }); };
  
  window.enterHades = function () {
    if (!hadesOn) { sys('<span class="text-slate-300">冥王域（外掛開關）目前關閉。</span>'); return; }
    if (!hasAllTS()) { sys('<span class="text-red-400">六種時空材料未齊，冥王域的大門紋絲不動。</span>'); return; }
    if (player.rebirth > 0) {
      if (fateHave() >= FATE_IDS.length) sys('<span class="font-bold" style="color:#fda4af;">八顆不屈的命運在掌中共鳴，冥王域的門縫透出微光——第二次轉生的內容尚未開放（轉生資訊：暫無）。</span>');
      else sys('<span class="text-slate-300">你已走過一次輪迴。集齊八職業的「不屈的命運」（目前 ' + fateHave() + '／8），冥王域才會再次回應。</span>');
      return;
    }
    if ((player.lv || 1) < 100) { sys('<span class="text-red-400">冥王域只接納 Lv100 的靈魂（你目前 Lv' + (player.lv || 1) + '）。</span>'); return; }
    if (S().riftRun) { sys('<span class="text-amber-300">你仍身在時空裂痕之中，先離開才能走向冥王域。</span>'); return; }
    var go = function () {
      player.hadesUnlocked = true;
      var r = (typeof window.doRebirth === 'function') ? window.doRebirth(true) : { ok: false, msg: '輪迴轉生未啟用。' };
      if (!r || !r.ok) { sys('<span class="text-red-400">' + ((r && r.msg) || '輪迴失敗') + '</span>'); return; }
      sys('<span class="font-bold" style="color:#fda4af;">冥王域吞沒了你半生的修為。黑暗退去時，你在說話之島的海風中重新睜開雙眼。</span>');
      try { setMapSelectors('town_talking'); changeMap(true); } catch (e) {}
      try { saveGame(); } catch (e) {}
    };
    var msg = '⚰️ 輪迴開始\n\n進入冥王域就會輪迴轉生：等級回到 1、經驗歸零，並傳送回說話之島。\n屬性、技能、裝備、背包都保留（Lv50～100 的 51 點升級點數收回，練回來再拿）；換來屬性上限 200、裝備不限職業、面板能力 +50。\n每個角色只能輪迴一次，確定要進入嗎？';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '⚰️ 輪迴開始', message: msg, okText: '進入冥王域', cancelText: '取消', danger: true, onOk: go });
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
          var dsHtml = ('<button id="afk-ds-btn" onclick="enterDreamStar()" class="btn w-full py-4 text-xl font-bold ' + (cores >= SOLO_CORES ? 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-500' : 'bg-slate-700 border-slate-500 opacity-70') + ' border text-white shadow-lg">🌌 暗夢星迴・單人（龜裂之核 ' + cores.toLocaleString() + '／' + SOLO_CORES + '）</button>'
            + '<button id="afk-ds-multi" onclick="enterDreamStar(\'multi\')" class="btn w-full py-2 font-bold bg-slate-800 border border-slate-600 text-slate-300">👥 暗夢星迴・多人（境滅亡域鑰匙 ' + keys + '）— 尚未開放</button>'
            );   
          var hdHtml = (''
            + (player.rebirth > 0
              ? '<button id="afk-hades-btn" onclick="enterHades()" class="btn w-full py-3 font-bold bg-rose-950 border border-rose-700 text-rose-200 ' + (fateHave() >= 8 ? '' : 'opacity-80') + '">⚰️ 時空裂痕-冥王域・第二次轉生（不屈的命運 ' + fateHave() + '／8；轉生資訊：暫無）</button>'
              : '<button id="afk-hades-btn" onclick="enterHades()" ' + (tsHave >= 6 && fbOk ? '' : 'disabled ') + 'class="btn w-full py-3 font-bold ' + (tsHave >= 6 && fbOk ? 'bg-rose-900 hover:bg-rose-800 border-rose-500' : 'bg-slate-800 border-slate-600 opacity-60') + ' border text-white">⚰️ 進入時空裂痕-冥王域・輪迴轉生（時空材料 ' + tsHave + '／6 種，需 Lv100' + (fbOk ? '' : '，要先挑戰過最終頭目「席琳」') + '）</button>')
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
          tg.textContent = m._dsName + (holy(m) ? '【聖結界】' : '');
        });
      } catch (e) {}
      return r;
    };
  }

  window.__afkDreamStar = { coreCnt: coreCnt, FATE_IDS: FATE_IDS, fateHave: function () { return fateHave(); }, on: on, pool: pool, randomAscRelic: randomAscRelic, timeline: timeline, NAME: NAME };
  console.log('[AFK-dreamstar] 已啟用：暗夢星迴（單機版）');
})();

}catch(e){try{console.error("[pack] afk-dreamstar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('corrupt')) return;
  if (typeof DB === 'undefined' || typeof ANTHARAS_AREA_BOSS === 'undefined' || typeof window.antharasOnBossKill !== 'function' || typeof window.enterOblivionMap !== 'function') {
    console.warn('[AFK-corrupt] 找不到安塔瑞斯副本，略過'); return;
  }

  var PARTS = ['巢穴入口', '巢穴通道', '巢穴深處', '棲息地'];
  var DRAGONS = {
    fafurion: { pre: '破滅', dragon: '法利昂', ele: 'water', res: 'resWater', doll: 'doll_法利昂', color: '#38bdf8',
      minions: [['破滅的深淵水靈', '深淵水靈'], ['破滅的鯊魚', '鯊魚'], ['破滅的水元素守護者', '水元素守護者']],
      bosses: [['破滅的水精靈王', '水精靈王'], ['破滅的水靈之主', '水靈之主'], ['破滅的卡普', '冥法軍王海露拜']],
      skills: { breath: '寒冰噴吐', crack: '水龍漩渦', quake: '冰河衝擊' } },
    valakas: { pre: '深淵', dragon: '巴拉卡斯', ele: 'fire', res: 'resFire', doll: 'doll_巴拉卡斯', color: '#f97316',
      minions: [['深淵的火焰戰士', '暗黑火焰戰士'], ['深淵的火焰弓箭手', '暗黑火焰弓箭手'], ['深淵的熔岩高崙', '熔岩高崙']],
      bosses: [['深淵的阿西塔基奧', '火焰阿西塔基奧'], ['深淵的伊弗利特', '恐怖的伊弗利特'], ['深淵的火靈之主', '火靈之主']],
      skills: { breath: '烈焰噴吐', crack: '熔岩爆裂', quake: '火山震擊' } },
    lindvior: { pre: '災厄', dragon: '林德拜爾', ele: 'wind', res: 'resWind', doll: 'doll_林德拜爾', color: '#4ade80',
      minions: [['災厄的深淵風靈', '深淵風靈'], ['災厄的飛龍', '飛龍'], ['災厄的翼龍', '翼龍']],
      bosses: [['災厄的風精靈王', '風精靈王'], ['災厄的風靈之主', '風靈之主'], ['災厄的風之牙', '風之牙']],
      skills: { breath: '颶風噴吐', crack: '真空裂刃', quake: '龍捲衝擊' } }
  };
  var ELE_RES = { water: 'resWater', fire: 'resFire', wind: 'resWind', earth: 'resEarth' };
  var ELE_N = { water: '水', fire: '火', wind: '風', earth: '地' };

  
  var MAT = { scale: '鱗', bone: '骨', claw: '爪', blood: '血', flesh: '肉', fang: '牙', eye: '眼', heart: '心' };
  Object.keys(DRAGONS).forEach(function (key) {
    var C = DRAGONS[key];
    Object.keys(MAT).forEach(function (part) {
      var id = 'mat_' + key + '_' + part; if (DB.items[id]) return;
      var a = DB.items['mat_antharas_' + part] || {};
      DB.items[id] = { n: C.dragon + '之' + MAT[part], type: 'etc', p: a.p || 1000, c: 'text-amber-300', noUse: true, gachaWeight: 0,
        img: 'assets/icons/items/' + C.dragon + '之' + MAT[part] + '.png',
        d: '取自' + C.pre + '的' + C.dragon + '的龍之素材（' + MAT[part] + '），仍殘留古龍氣息。同一條龍的心、爪、眼、牙、肉、骨、血、鱗各 1 個，可以請艾格尼絲化成龍印碎片；心、鱗、骨也是龍之盔甲的材料。' };   
    });
  });

  
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var reSkill = function (m, sk, ele) {
    Object.keys(m).forEach(function (f) {
      if (!/^mag\d*$/.test(f) || !m[f] || typeof m[f] !== 'object') return;
      var g = m[f];
      if (g.ele === 'earth') g.ele = ele;
      if (g.skn === '劇毒噴吐') g.skn = sk.breath;
      else if (g.skn === '地裂術' || g.skn === '地面震裂') g.skn = sk.crack;
      else if (g.skn === '屬性噴吐') g.skn = sk.breath;
      else if (g.skn === '礦石投擲') g.skn = sk.quake;
    });
  };
  var aliasPairs = [], allMaps = [], finals = {}, areasOf = {}, keyOfMap = {};
  
  var STAGES = ['狂怒', '發瘋', '癲狂', '墮落', '滅塵', '時空'];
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
      if (i < ids.length - 1) { m.transformTo = ids[i + 1]; m.transformHpPct = 0.01; m.transformFxText = names[i] + '陷入' + STAGES[i]; m.transformLogText = '的力量再度暴走，化為「' + STAGES[i] + '」型態'; }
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
    var dn = [C.pre + '的' + C.dragon].concat(STAGES.map(function (st) { return C.pre + '的' + st + C.dragon; }));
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
      var nm = C.pre + '的' + C.dragon + PARTS[i];
      ANTHARAS_AREA_NAMES[mp] = nm;
      ANTHARAS_AREA_BOSS[mp] = [p + 'b1', p + 'b2', p + 'b3', p + 'd1'][i];
      DB.maps[mp] = i < 2 ? [p + 'm1', p + 'm2'] : (i === 2 ? [p + 'm1', p + 'm2', p + 'm3'] : [p + 'm3']);
      try { if (typeof AREA_1920 !== 'undefined') AREA_1920.add(nm); } catch (e) {}
      try { if (typeof HUNT_BGM !== 'undefined') HUNT_BGM[mp] = ['music128', 'music130', 'music130', 'music133'][i]; } catch (e) {}
    });
    
    if (typeof MOB_DROPS !== 'undefined') {
      var src = function (n) { return (MOB_DROPS[n] || []).map(function (x) { return x.slice(); }); };
      MOB_DROPS[C.minions[0][0]] = src('喀瑪南'); MOB_DROPS[C.minions[1][0]] = src('喀瑪焰'); MOB_DROPS[C.minions[2][0]] = src('大地荒龍');
      MOB_DROPS[C.bosses[0][0]] = src('喀瑪焰王'); MOB_DROPS[C.bosses[1][0]] = src('喀瑪南王'); MOB_DROPS[C.bosses[2][0]] = src('喀瑪王');
      
      var fin = src('被侵蝕的瘋狂安塔瑞斯').filter(function (x) { return x[0] !== 'item_sealed_earth_eye'; }).map(function (x) {
        var m = /^mat_antharas_(\w+)$/.exec(x[0]); return m ? ['mat_' + key + '_' + m[1], x[1]] : x;
      });
      if (DB.items[C.doll]) fin.push([C.doll, 1]);
      MOB_DROPS[n3] = fin;
    }
  });
  
  try {
    var AOLD = '被侵蝕的瘋狂安塔瑞斯';
    var an = ['被侵蝕的安塔瑞斯'].concat(STAGES.map(function (st) { return '被侵蝕的' + st + '安塔瑞斯'; }));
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
  } catch (e) { console.warn('[AFK-corrupt] 安塔瑞斯七階', e); }

  
  try {
    if (typeof CARD_REGIONS !== 'undefined' && typeof CARD_MOB_INFO !== 'undefined') {
      var RSTAT = { fafurion: 'resWater', valakas: 'resFire', lindvior: 'resWind' };
      Object.keys(DRAGONS).forEach(function (key) {
        var C = DRAGONS[key], rk = 'cr_' + key, maps = areasOf[key];
        if (!CARD_REGIONS.some(function (r) { return r.key === rk; })) CARD_REGIONS.push({ key: rk, name: C.pre + C.dragon + '巢穴', stat: RSTAT[key], vals: [1, 2, 3, 4, 5], maps: maps });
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
            DB.items[id] = { n: n + ' 的' + ct.sfx, type: 'misc', eff: 'card', cardTier: ct.t, cardMob: n, c: ct.col, img: ct.img, p: ct.price, gachaWeight: ct.weight,
              d: '封著「' + n + '」身影的怪物卡片，卡面隱約透著龍息侵蝕的痕跡。使用後在卡片收集冊登錄（' + ct.sfx + '效果）。' };
          });
        });
      });
    }
  } catch (e) { console.warn('[AFK-corrupt] 卡片', e); }

  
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
  } catch (e) { console.warn('[AFK-corrupt] 動畫 alias', e); }

  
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
    if (S().antharas) { logSys('你早已身在龍之巢穴。'); return; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(areasOf[key][0])) return;
    if (player.statuses && (player.statuses.stone > 0 || player.statuses.paralyze > 0 || player.statuses.freeze > 0 || player.statuses.stun > 0 || player.statuses.sleep > 0)) {
      logSys('你的身軀不聽使喚（石化／麻痺／冰凍／暈眩），踏不進巢穴。'); return;
    }
    var used = withCtx(key, function () { return antharasPartyUsedToday(); });
    if (used.length) { logSys('<span class="text-amber-300">隊伍中的 ' + used.map(function (r) { return r.name; }).join('、') + ' 今日已通關' + C.pre + '的' + C.dragon + '巢穴；請更換或解散已使用次數的傭兵後再進入（每天 00:00（台灣時間）重置）。</span>'); return; }
    var s = S(); s.antharas = 1; s._antAdvance = false; s._afkDragon = key;
    logSys('<span class="font-bold" style="color:' + C.color + '">你踏入了' + C.pre + '的' + C.dragon + '巢穴，空氣裡滿是龍息的灼熱。</span><span class="text-amber-200"> 區內無法選擇地圖，也無法使用傳送術與瞬間移動卷軸；擊敗各區頭目將自動深入。巢穴裡瀰漫著' + ELE_N[C.ele] + '屬性的侵蝕之力（每秒受到屬性傷害）。</span>');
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
  } catch (e) { console.warn('[AFK-corrupt] 安塔瑞斯三／七階', e); }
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
      logSys('<span class="font-bold" style="color:' + C.color + '">' + finals[key] + '轟然倒地，巢穴的瘴氣隨之散去。</span>你與同行的傭兵帶著今日的戰果，回到了威頓村。');
      setMapSelectors('town_witon'); changeMap(true);
      if (!s.ff) saveGame();
      return;
    }
    var next = Math.min(4, (s.antharas || 1) + 1); s.antharas = next;
    var mp = areasOf[key][next - 1];
    logSys('<span class="font-bold" style="color:' + C.color + '">守護者倒下了。你踏著龍血，走向更深處——' + ANTHARAS_AREA_NAMES[mp] + '。</span>');
    enterOblivionMap(mp);
    if (!s.ff) saveGame();
  };
  var oKill = window.killMob;
  window.killMob = function (idx) {
    var key = cur(), m = mapState.mobs[idx];
    if (key && m && !m._dead && m.n === finals[key] && !(m.transformTo) && mapState.current === areasOf[key][3]) {
      var res = withCtx(key, function () { return antharasClaimDailyClear(); });
      if (!res.ok) {
        if (res.storageError) { m.curHp = 1; logSys('<span class="text-red-400 font-bold">通關紀錄暫時無法寫入，頭目恢復 1 HP；請再次攻擊重試。</span>'); return; }
        m._dead = true; m.curHp = 0;
        var s = S(); s.antharas = 0; s._antAdvance = false; s._afkDragon = null;
        logSys('<span class="text-amber-300 font-bold">' + ((res.names || []).join('、') || '隊伍中的角色') + ' 今日已完成過這座副本，本次不重複結算通關與掉落。</span>');
        setMapSelectors('town_witon'); changeMap(true); try { saveGame(); } catch (e) {}
        return;
      }
    }
    var r = oKill.apply(this, arguments);
    try { if (m && m._dead && !m._afkCrCard && FINAL_ALL.indexOf(m.n) >= 0) { m._afkCrCard = true; finalBonus(m); } } catch (e) {}
    
    try { if (m && m._dead && !m._afkCrCry) { var fk = Object.keys(finals).find(function (k) { return finals[k] === m.n; }); if (fk) { m._afkCrCry = true; var cid = 'afk_contempt_' + DRAGONS[fk].ele; if (DB.items[cid] && !(typeof window.__afkDimRiftOn === 'function' && window.__afkDimRiftOn())) gainItem(cid, 1); } } } catch (e) {}    
    return r;
  };
  
  var FINAL_ALL = [FIN7.antharas || '被侵蝕的瘋狂安塔瑞斯', FIN3.antharas].concat(Object.keys(FIN7).map(function (k) { return FIN7[k]; }), Object.keys(FIN3).map(function (k) { return FIN3[k]; })).filter(Boolean);   
  var finalBonus = function (m) {
    var rx = (typeof window.__afkRelicDropMult === 'function') ? window.__afkRelicDropMult() : 1;
    var rate = (typeof partyDropRate === 'function') ? partyDropRate(0.00001 * rx) : 0.00001 * rx;
    if (typeof CARD_MOB_INFO !== 'undefined' && Math.random() < rate) {
      var names = Object.keys(CARD_MOB_INFO), nm = names[Math.floor(Math.random() * names.length)];
      if (typeof acquireCard === 'function') acquireCard(nm, 4, 1);
    }
    if (DB.items.afk_card_pick && Math.random() < 0.0001) {
      gainItem('afk_card_pick', 1);
      try { logSys('<span class="c-card-diamond font-bold">' + m.n + ' 的殘骸中，一張鑽白金幻化閃著冷光。</span>'); } catch (e) {}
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
  var DEB = [['pot', '死亡藥水', '喝治癒藥水會變成扣血'], ['heal', '死亡治療', '治癒魔法會變成扣血'], ['half', '減少治療', '受到的治癒效果減半']];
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
      if (v > 0 && has(target, 'heal')) { hurt(target, v); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">【死亡治療】</span>治癒之光化為腐蝕，反噬 ' + Math.floor(v) + ' 點。', 'enemy'); } catch (e) {} return 0; }
      return v;
    };
  }
  var HEAL_POT = function (id) { return !!id && (id.indexOf('potion_heal') >= 0 || id === 'potion_strong' || id === 'potion_ult' || id === 'new_item_141'); };
  var oUse = window.useItem;
  window.useItem = function (u) {
    var it = has(player, 'pot') ? player.inv.find(function (i) { return i.uid === u; }) : null;
    if (!it || !HEAL_POT(it.id)) return oUse.apply(this, arguments);
    var h0 = player.hp, r = oUse.apply(this, arguments), gain = player.hp - h0;
    if (gain > 0) { player.hp = h0; hurt(player, gain); try { if (!S().ff) logCombat('<span class="text-red-400 font-bold">【死亡藥水】</span>入喉的藥水化作毒液，你受到 ' + Math.floor(gain) + ' 點傷害。', 'enemy'); } catch (e) {} }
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
    dlog('<span class="font-bold" style="color:#c084fc">【龍魂吸取】</span>' + m.n + ' 臨死前張口一吸，全隊的 20% 生命與 80% 魔力被捲入龍喉。');
  };
  var startLock = function (m) {
    if (m._afkLockUntil) return;
    m._afkLockUntil = (S().ticks || 0) + 100; m.curHp = 1;
    dlog('<span class="font-bold" style="color:#f87171">【不滅龍心】</span>' + m.n + ' 的龍心仍在跳動——以 1 點 HP 撐住 10 秒。');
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
          dlog('<span class="font-bold" style="color:#4ade80">【龍之再生】</span>又一個六十秒過去，' + m.n + ' 的龍鱗下湧出新血，回復 ' + hv.toLocaleString() + ' 生命（最大 HP 5%）。');
        }
      }
      if (t - m._afkRefAt >= 50) {
        m._afkRefAt = t;
        var kind = Math.random() < 0.5 ? 'phys' : 'magic';
        m._reflectWall = { kind: kind, until: t + 10 };   
        dlog('<span class="font-bold" style="color:#fb7185">【龍鱗反射】</span>' + m.n + ' 的龍鱗泛起異光，1 秒內' + (kind === 'phys' ? '刀劍' : '咒文') + '將被彈回。');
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
      try { if (!s.ff) logCombat('<span class="font-bold" style="color:' + C.color + '">【' + pick[1] + '】</span>' + C.pre + '之龍的詛咒壓在全隊身上：' + pick[2] + '（10 秒）。', 'enemy'); } catch (e) {}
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
      try { (mapState.mobs || []).forEach(function (m) { if (!m || !(m.afkCorrupt || /^(被?侵蝕|破滅|深淵|災厄)的/.test(m.n || ''))) return; var el = document.querySelector('.mob-target[data-uid="' + m.uid + '"]'); if (el) el.setAttribute('data-afk-corrupt', '1'); }); } catch (e) {}
      return r;
    };
  }

  
  if (typeof window.renderDorugaBell === 'function') {
    var oNpc = window.renderDorugaBell;
    window.renderDorugaBell = function (div) {
      var r = oNpc.apply(this, arguments);
      try {
        var html = '<div class="border-t border-slate-700 pt-2 mt-2 space-y-2"><div class="font-bold text-fuchsia-300">其他龍之巢穴</div>'
          + '<div class="text-xs text-slate-400">每座副本每日可通關一次。席琳夢域鏡中：巢穴每秒造成 500 真實傷害與 500 龍屬性傷害（屬性部分可用抗性減免），頭目每 20 秒隨機施放死亡藥水、死亡治療或減少治療，最終龍會龍魂吸取、不滅龍心、龍之再生、龍鱗反射。</div>';
        Object.keys(DRAGONS).forEach(function (key) {
          var C = DRAGONS[key], used = withCtx(key, function () { return antharasPartyUsedToday(); });
          html += '<button onclick="afkCorruptEnter(\'' + key + '\')" ' + (used.length ? 'disabled ' : '') + 'class="btn w-full font-bold py-2 rounded ' + (used.length ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 border-slate-500') + '" style="color:' + C.color + '">'
            + (used.length ? '今日已通關：' + C.pre + '的' + C.dragon + '巢穴（' + used.map(function (x) { return x.name; }).join('、') + '）' : '🐉 進入' + C.pre + '的' + C.dragon + '巢穴（' + ELE_N[C.ele] + '屬性）') + '</button>';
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
  var ancTier = function (it) { if (window.__afkAffixPlus && window.__afkAffixPlus.on === false) return; var t = Math.random(), lv = t < 0.01 ? 3 : t < 0.06 ? 2 : 0; if (lv) { it.ancLv = lv; try { var A = window.__afkAffixPlus, nm = (A && A.ancTierName) ? A.ancTierName(it.anc, lv) : ''; logSys('<span class="c-sherine font-bold">✦✦ ' + ((DB.items[it.id] || {}).n || '') + ' 帶著「' + nm + '」！（遠古效果 ×' + lv + '）✦✦</span>'); } catch (e) {} } };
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
    if (pts < cost) { logSys('<span class="text-red-400">你的積分還不夠（需要 ' + cost + ' 分）。</span>'); return; }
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
    if (!got) { logSys('<span class="text-red-400">兌換沒有成功，積分分毫未動。</span>'); return; }
    ptsSet(pts - cost);
    logSys('<span class="text-yellow-300 font-bold">萊利的輔佐官</span>收下 ' + cost + ' 積分，遞給你 <span class="text-amber-200">' + ((DB.items[got] || {}).n || got) + '</span>。');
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
        box.innerHTML = '<div class="text-amber-300 font-bold">積分兌換</div>'
          + '<div class="grid grid-cols-1 gap-2">'
          + b(pts >= 1000, '🏺 1,000 積分：抽一件遺物', "afkRileyBuy('relic')")
          + '<div class="grid grid-cols-3 gap-2">' + b(pts >= 500, '500：強化石(武器)', "afkRileyBuy('stone','wpn')") + b(pts >= 500, '500：強化石(防具)', "afkRileyBuy('stone','arm')") + b(pts >= 500, '500：強化石(飾品)', "afkRileyBuy('stone','acc')") + '</div>'
          + b(pts >= 5000, '👑 5,000 積分：抽一件昇華支配遺物', "afkRileyBuy('asc')")
          + '</div>'
          + '<div class="text-xs text-slate-400">四大龍副本的龍材料（安塔瑞斯、法利昂、巴拉卡斯、林德拜爾）都能換積分，分數相同。'
          + (dreamOnR() ? '<span class="text-fuchsia-300">席琳夢域鏡中：傳家之寶與這裡換到的裝備一定帶遠古系詞條（5% 覺醒的、1% 創世的）。</span>' : '在席琳夢域鏡中換到的裝備一定帶遠古系詞條（5% 覺醒的、1% 創世的）。') + '</div>';
        (div.firstElementChild || div).appendChild(box);
      } catch (e) {}
      return r;
    };
  }

  window.__afkCorrupt = { DRAGONS: DRAGONS, areasOf: areasOf, finals: finals, cur: cur, debuff: function (t) { return debuff.get(t); }, pulse: pulse, withCtx: withCtx };
  
  window.__afkCorrupt.resumeHere = function () { try { resumeRun(); } catch (e) {} return !!S().antharas; };
  
  
  
  
  var resumeRun = function () {
    try {
      var s = S(), mp = mapState && mapState.current;
      if (!mp || s.antharas || typeof ANTHARAS_AREA_BOSS === 'undefined' || !ANTHARAS_AREA_BOSS[mp]) return;
      var key = keyOfMap[mp] || null, list = key ? areasOf[key] : (0, eval)('ANTHARAS_AREAS');
      var i = list ? list.indexOf(mp) : -1; if (i < 0) return;
      s.antharas = i + 1; s._antAdvance = false; s._afkDragon = key;
      var nm = key ? DRAGONS[key].pre + '的' + DRAGONS[key].dragon + '巢穴' : '侵蝕的安塔瑞斯巢穴';
      logSys('<span class="text-amber-200">你仍在' + nm + '（' + ((typeof ANTHARAS_AREA_NAMES !== 'undefined' && ANTHARAS_AREA_NAMES[mp]) || '') + '），挑戰繼續；擊敗這一區的頭目就會往更深處前進。</span>');
    } catch (e) { console.warn('[AFK-corrupt] 接回進度', e); }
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
            logSys('<span class="text-amber-200">你倒下時隊伍已擊敗這一區的頭目，站起來後繼續往前推進。</span>');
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

  console.log('[AFK-corrupt] 已啟用：破滅法利昂／深淵巴拉卡斯／災厄林德拜爾巢穴');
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
      if (!addDia(got)) { logSys('<span class="text-red-400">龍之鑽石帳戶暫時無法寫入，沒有賣出。</span>'); return; }
      var wasGrant = !!d.grantSkills;
      it.cnt = (it.cnt || 1) - n;
      if (it.cnt <= 0) { player.inv = player.inv.filter(function (i) { return i.uid !== uid; }); try { closeModal(); } catch (e) {} }
      else { try { openModal(it, false); } catch (e) {} }
      logSys('商人收下了 ' + n + ' 個' + d.n + '，付給你 <span class="text-cyan-300 font-bold">' + got + ' 龍之鑽石</span>。');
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
        if (addDia(dia)) logSys('<span class="text-cyan-300">' + (manual ? '一鍵賣出' : '系統自動賣出') + '的 ' + n + ' 個遺物改付龍之鑽石：<span class="font-bold">' + dia + '</span> 顆。</span>');
        else logSys('<span class="text-red-400">龍之鑽石帳戶暫時無法寫入，' + n + ' 個遺物的 ' + dia + ' 顆龍鑽沒有入帳。</span>');
      }
      return r;
    };
  }

  
  var STONES = [['afk_asc_stone_wpn', '武器'], ['afk_asc_stone_arm', '防具'], ['afk_asc_stone_acc', '飾品']];
  window.afkAscDecompose = function (uid, stone) {
    var it = player.inv.find(function (i) { return i.uid === uid; }), d = it && DB.items[it.id];
    if (!it || !d || d.relicAsc == null) return { ok: false, msg: '只有昇華支配遺物可以分解。' };
    if (it.lock) return { ok: false, msg: '鎖定的物品不能分解。' };
    if (!STONES.some(function (s) { return s[0] === stone; }) || !DB.items[stone]) return { ok: false, msg: '請選擇要換的強化石。' };
    if (typeof state !== 'undefined' && state && state.ff) return { ok: false, msg: '補跑中，請稍候再試。' };
    it.cnt = (it.cnt || 1) - 1;
    if (it.cnt <= 0) player.inv = player.inv.filter(function (i) { return i.uid !== uid; });
    gainItem(stone, 1, true, true);
    logSys('<span class="text-fuchsia-300 font-bold">' + (typeof getItemFullName === 'function' ? getItemFullName(it) : d.n) + ' 在熔爐中瓦解，凝成了一顆' + DB.items[stone].n + '。</span>');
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
            if (oc.indexOf('sellItem(') === 0) b.textContent = (b.textContent.indexOf('全部') >= 0 ? '全部賣出' : '販賣') + '（' + p + ' 龍鑽／個）';
          });
        }
        if (d.relicAsc != null) {
          STONES.forEach(function (s) {
            if (!DB.items[s[0]]) return;
            var b = document.createElement('button');
            b.className = 'btn border-fuchsia-700 bg-fuchsia-950 hover:bg-fuchsia-900 text-fuchsia-200 py-2 text-sm font-bold';
            b.textContent = '分解→強化石(' + s[1] + ')';
            b.addEventListener('click', function () { var res = window.afkAscDecompose(item.uid, s[0]); if (!res.ok) logSys('<span class="text-amber-300">' + res.msg + '</span>'); });
            box.appendChild(b);
          });
        }
      } catch (e) {}
      return r;
    };
  }
  window.__afkRelicSell = { price: function (id) { return relicPrice(DB.items[id]); } };
  console.log('[AFK-relicsell] 已啟用：席琳夢域鏡遺物詞條、商人收遺物、昇華支配分解');
})();

}catch(e){try{console.error("[pack] afk-relicsell.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('rebirth')) return;
  if (typeof window.recomputeStats !== 'function') { console.warn('[AFK-rebirth] 找不到 recomputeStats，略過'); return; }

  var reborn = function () { return !!(typeof player !== 'undefined' && player && player.rebirth > 0); };
  
  
  function potionMultiplier(actor) { return actor && actor.rebirth > 0 ? 3 : 1; }
  if (typeof window.potionHealBase === 'function') {
    var originalPotionHealBase = window.potionHealBase;
    window.potionHealBase = function (def, actor) {
      return originalPotionHealBase.call(this, def) * potionMultiplier(actor || (typeof player !== 'undefined' ? player : null));
    };
  }
  window.__afkAttrCap = function () { return reborn() ? 200 : 100; };
  window.__afkAllocCap = function () { return reborn() ? 200 : 60; };

  
  if (typeof window.lookupStep === 'function') {
    var oLook = window.lookupStep;
    window.lookupStep = function (val, table, def) {
      if (!(val > 100) || !reborn()) return oLook.apply(this, arguments);
      var v100 = oLook(100, table, def), v80 = oLook(80, table, def);
      if (typeof v100 !== 'number' || typeof v80 !== 'number') return v100;
      return v100 + Math.floor((v100 - v80) / 20 * (val - 100));
    };
  }

  
  ['getStrMeleeCrit', 'getDexRangedCrit', 'getIntMagicCrit', 'getConPotionPct'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      if (!(v > 100) || !reborn()) return o.apply(this, arguments);
      var a = o.call(this, 100), b = o.call(this, 80);
      return a + Math.floor((a - b) / 20 * (v - 100));
    };
  });

  
  
  
  
  var recRaw = function (oB) {
    return function (p, d) {
      var r; if (typeof oB === 'function') r = oB.apply(this, arguments);
      try { d._raw = { str: d.str, dex: d.dex, int: d.int, con: d.con, wis: d.wis, cha: d.cha }; } catch (e) {}
      return r;
    };
  };
  window.__afkAttrBoost = recRaw(window.__afkAttrBoost);
  var outerRaw = function () { window.__afkAttrBoost = recRaw(window.__afkAttrBoost); };
  if (document.readyState === 'complete') setTimeout(outerRaw, 0); else window.addEventListener('load', outerRaw);
  
  
  window.__afkStatTotal = function (k) {
    var d = player && player.d; if (!d) return 0;
    var raw = d._raw, cap = window.__afkAttrCap(), v = Number(d[k]) || 0;
    if (!raw || player.classicMode || typeof raw[k] !== 'number') return v;
    return raw[k] + (v - Math.min(cap, raw[k]));
  };
  var useRaw = function (fn, key) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function (v) {
      try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return o.call(this, raw); } catch (e) {}
      return o.apply(this, arguments);
    };
  };
  [['getStrMeleeDmg', 'str'], ['getStrMeleeHit', 'str'], ['getStrMeleeCrit', 'str'], ['getDexRangedDmg', 'dex'], ['getDexRangedHit', 'dex'], ['getDexRangedCrit', 'dex'],
   ['getIntMagicDmg', 'int'], ['getIntMagicHit', 'int'], ['getIntMagicCrit', 'int'], ['getIntExtraMp', 'int'],
   
   ['getDexAC', 'dex'], ['getIntMpReduce', 'int'], ['getConHpRegenMax', 'con'], ['getConPotionPct', 'con'],
   ['getWisMpRegen', 'wis'], ['getWisBlueBonus', 'wis'], ['getWisGrowth', 'wis'], ['wisMpRegenIntervalTicks', 'wis']].forEach(function (a) { useRaw(a[0], a[1]); });
  
  
  var rawOf = function (v, key) { try { var d = player && player.d, raw = d && d._raw && d._raw[key]; if (raw > v && v === d[key] && v >= window.__afkAttrCap()) return raw; } catch (e) {} return v; };
  var HALFK = 0.5;
  (function () {
    var oG = window.getConGrowth;
    if (typeof oG === 'function') window.getConGrowth = function (con, cls) {
      if (!reborn()) return oG.apply(this, arguments);
      var v = rawOf(con, 'con'); if (!(v > 100)) return oG.call(this, v, cls);
      var top = oG.call(this, 100, cls), rate = (top - oG.call(this, 96, cls)) / 4;   
      return top + (v - 100) * rate * HALFK;
    };
    var oM = window.getWisMR;
    if (typeof oM === 'function') window.getWisMR = function (wis) {
      if (!reborn()) return oM.apply(this, arguments);
      var v = rawOf(wis, 'wis'); if (!(v > 60)) return oM.call(this, v);
      return oM.call(this, 60) + Math.floor((v - 60) * 4 * 0.3);   
    };
    var oE = window.getDexER;
    if (typeof oE === 'function') window.getDexER = function (dex) {
      if (!reborn()) return oE.apply(this, arguments);
      var v = rawOf(dex, 'dex'); if (!(v > 60)) return oE.call(this, v);
      return oE.call(this, 60) + Math.floor((v - 60) * 0.5 * HALFK);   
    };
  })();
  
  window.__afkStatOf = function (a, k) { try { if (a && a === player && typeof window.__afkStatTotal === 'function') return window.__afkStatTotal(k); } catch (e) {} return (a && a.d && Number(a.d[k])) || 0; };

  
  if (typeof window._updateUIImpl === 'function') {
    var oUI = window._updateUIImpl;
    window._updateUIImpl = function () {
      var r = oUI.apply(this, arguments);
      try {
        var d = player && player.d, raw = d && d._raw, cap = window.__afkAttrCap();
        if (raw && reborn() && !(typeof _respec !== 'undefined' && _respec)) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) {
          var el = document.getElementById('dt-' + k); if (!el) return;
          var over = window.__afkStatTotal(k) - cap;
          if (over > 0 && d[k] >= cap) { var t = cap + '(+' + over + ')'; if (el.textContent !== t) el.textContent = t; }
        });
      } catch (e) {}
      return r;
    };
  }

  
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      if (reborn() && player.d) {
        var d = player.d;
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er']
          .forEach(function (k) { d[k] = (Number(d[k]) || 0) + 50; });
        d.ac = (Number(d.ac) || 0) - 50;
        if (player.devResist > 0) ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + player.devResist; });   
        
        
        d.itemSp = (Number(d.itemSp) || 0) + 50;
        try { var rawInt = Math.max(0, getIntExtraMp(d.int)); if (rawInt > 35) d.intSp = 33 + (rawInt - 35); } catch (e) {}
      }
    } catch (e) {}
    return r;
  };

  
  
  var maxAdds = [];
  window.__afkMaxAdd = function (p) { for (var i = 0; i < maxAdds.length; i++) maxAdds[i](p); };
  window.__afkMaxAdd.add = function (fn) { maxAdds.push(fn); };
  window.__afkMaxAdd.add(function (p) {
    if (!p || !(p.rebirth > 0)) return;
    if (p.rebirthHpKeep) p.mhp = (Number(p.mhp) || 0) + p.rebirthHpKeep;
    if (p.rebirthMpKeep) p.mmp = (Number(p.mmp) || 0) + p.rebirthMpKeep;
  });

  
  window._afkM = function (p, id) {
    if (!p) return false;
    if (p.mastery === id) return true;
    try { return !!(p.rebirth > 0 && typeof MASTERY_DATA !== 'undefined' && MASTERY_DATA[p.cls] && MASTERY_DATA[p.cls].list[id]); } catch (e) { return false; }
  };
  if (typeof window.hasMastery === 'function') window.hasMastery = function (id) { return window._afkM(player, id); };
  if (typeof window.allyHasMastery === 'function') window.allyHasMastery = function (ally, id) { return window._afkM(ally, id); };

  
  
  
  window.__afkLvCap = function (p) { var r = (p && Number(p.rebirth)) || 0; return r >= 2 ? 200 : r > 0 ? 150 : 100; };
  
  var fixLv2 = function () {
    try {
      var p = (typeof player !== 'undefined' && player && player.cls) ? player : null;
      if (!p || p.classicMode || !(Number(p.rebirth) >= 2) || p.lv !== 150) return;
      var g = p.growth, m = g && Math.floor(Number(g.maxLevel) || 0);
      if (!(m > 150)) return;
      p.lv = Math.min(200, m); p.exp = 0;
      try { recomputeStats(); } catch (e) {}
      try { logSys('<span class="text-amber-300">等級修正：二轉角色曾被誤壓回 Lv150，已補回 Lv' + p.lv + '。</span>'); } catch (e) {}
      try { saveGame(); } catch (e) {}
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadFx = window.loadGame; window.loadGame = function () { var r = oLoadFx.apply(this, arguments); setTimeout(fixLv2, 1500); return r; }; try { (0, eval)('loadGame = window.loadGame'); } catch (e) {} }
  window.addEventListener('load', function () { setTimeout(fixLv2, 4000); });
  window.__afkFixLv2 = fixLv2;
  
  if (typeof window.checkLvUp === 'function') {
    var oLvUp = window.checkLvUp;
    window.checkLvUp = function () {
      var r = oLvUp.apply(this, arguments);
      try { var p = player; if (p && p.cls && !p.classicMode && (p.lv || 1) >= window.__afkLvCap(p) && p.exp > 0) p.exp = 0; } catch (e) {}
      return r;
    };
  }
  if (typeof window.getExpReq === 'function') {
    var oReq = window.getExpReq;
    window.getExpReq = function (lv) {
      if (lv >= 100 && lv < 150) {   
        var b = oReq(99); return isFinite(b) ? Math.floor(b * (1 + 0.1 * (lv - 99))) : b; }
      return oReq.apply(this, arguments);
    };
  }
  if (typeof window.getExpGainMult === 'function') {
    var oGain = window.getExpGainMult;
    window.getExpGainMult = function (lv) { if (lv >= 100 && lv < 150) return 1; return oGain.apply(this, arguments); };   
  }

  
  
  var dropIllegalOff = function () {
    try {
      var p = player; if (!p || !p.eq || !p.eq.offwpn) return;
      var ok = typeof window.dualWieldOffhandOk === 'function' ? window.dualWieldOffhandOk() : false;
      var wOk = typeof window.warriorDualWieldWpnOk === 'function' ? window.warriorDualWieldWpnOk(p.eq.offwpn.id) : false;
      if (ok && wOk) return;
      if (typeof unequipItem === 'function') { unequipItem('offwpn'); logSys('<span class="text-amber-300">轉生不再能任意雙持：副手武器已卸下放回背包。</span>'); }
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function') { var oLoadDW = window.loadGame; window.loadGame = function () { var r = oLoadDW.apply(this, arguments); setTimeout(dropIllegalOff, 0); return r; }; }

  
  var LV_PTS = 51, ATTR6 = ['str', 'dex', 'con', 'int', 'wis', 'cha'], ATTR_N = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力' };
  
  var refundPts = function (p, n) {
    var out = { bonus: 0 }; p.alloc = p.alloc || {};
    var b = Math.min(n, Math.max(0, Math.floor(Number(p.bonus) || 0))); p.bonus = (Math.floor(Number(p.bonus) || 0)) - b; out.bonus = b; n -= b;
    var tot = ATTR6.reduce(function (t, k) { return t + Math.max(0, Number(p.alloc[k]) || 0); }, 0);
    if (n <= 0 || tot <= 0) return out;
    if (n >= tot) { ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0); if (v) { out[k] = v; p.alloc[k] = 0; } }); return out; }
    var cut = {}, rest = n, fr = [];
    ATTR6.forEach(function (k) { var v = Math.max(0, Number(p.alloc[k]) || 0), x = v * n / tot; cut[k] = Math.floor(x); rest -= cut[k]; fr.push([k, x - cut[k], v]); });
    fr.sort(function (a, b) { return (b[1] - a[1]) || (b[2] - a[2]); });
    for (var i = 0; i < fr.length && rest > 0; i++) { if (cut[fr[i][0]] < fr[i][2]) { cut[fr[i][0]]++; rest--; } }
    ATTR6.forEach(function (k) { if (cut[k]) { p.alloc[k] = (Number(p.alloc[k]) || 0) - cut[k]; out[k] = cut[k]; } });
    return out;
  };
  var rfText = function (rf) {
    var parts = []; if (rf.bonus) parts.push('未分配 ' + rf.bonus);
    ATTR6.forEach(function (k) { if (rf[k]) parts.push(ATTR_N[k] + ' −' + rf[k]); });
    return parts.length ? '（' + parts.join('、') + '）' : '';
  };
  var fixNeeded = function (p) { return !!(p && p.cls && p.rebirth > 0 && !p.classicMode && !p._afkRebirthPtsFix); };
  var respecced = function (p) { try { var b = createBase[p.cls]; return !!(b && p.base && ATTR6.every(function (k) { return (Number(p.base[k]) || 0) === (Number(b[k]) || 0); })); } catch (e) { return false; } };
  
  var fixPts = function (leveled) {
    var p = player; if (!fixNeeded(p)) return null;
    var res;
    if (!leveled) res = { kind: 'stay', msg: '等級沒有回到 1，Lv50～100 的點數只拿過一次，不用扣。之後升級照常拿點數。' };
    else if (respecced(p)) res = { kind: 'respec', msg: '轉生後用過回憶蠟燭重新配點（創角點數＋(等級−49)），點數已經正確，不用扣。' };
    else { var rf = refundPts(p, LV_PTS); p._afkRebirthRefund = rf; res = { kind: 'refund', rf: rf, msg: '收回轉生前 Lv50～100 的 ' + LV_PTS + ' 點升級點數' + rfText(rf) + '。' }; }
    p._afkRebirthPtsFix = 1;
    try { calcStats(); updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    try { logSys('<span class="text-amber-200">轉生點數校正：' + res.msg + '</span>'); } catch (e) {}
    return res;
  };
  var fixHtml = function () {
    var p = player;
    if (!fixNeeded(p)) return '';
    var held = ATTR6.reduce(function (t, k) { return t + (Number(p.alloc && p.alloc[k]) || 0); }, 0) + (Math.floor(Number(p.bonus) || 0));
    return '<div id="afk-rb-fix" style="margin-top:10px;border:1px solid #92400e;border-radius:8px;padding:10px;background:#1c140c;color:#fde68a;font-size:13px;line-height:1.7">'
      + '<div style="font-weight:700;font-size:14px;margin-bottom:4px">轉生點數校正</div>'
      + '<div style="color:#e7d3a8">轉生的規則改成：轉生時收回 Lv50～100 拿到的 ' + LV_PTS + ' 點升級點數，練回 Lv50 以後再拿回來（不重複拿）。這個角色是在改規則之前轉生的，請選一個符合的情況（每個角色只能校正一次）：</div>'
      + '<div style="color:#94a3b8;font-size:12px;margin:4px 0">目前：Lv' + (p.lv || 1) + '，配點＋未分配共 ' + held + ' 點。</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'
      + '<button type="button" class="btn" data-rbfix="1" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #f59e0b;background:#78350f;color:#fff;font-weight:700">轉生後回到 Lv1 重新練（收回 ' + LV_PTS + ' 點）</button>'
      + '<button type="button" class="btn" data-rbfix="0" style="flex:1 1 220px;padding:6px 10px;border-radius:6px;border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-weight:700">轉生後還是 Lv100（被雇用時轉生）</button>'
      + '</div></div>';
  };
  
  window.__afkRebirthFixMount = function (div) {
    try {
      if (!div || !fixNeeded(player) || div.querySelector('#afk-rb-fix')) return;
      var w = document.createElement('div'); w.innerHTML = fixHtml(); var box = w.firstChild; if (!box) return;
      div.appendChild(box);
      box.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-rbfix]'); if (!b) return;
        var leveled = b.getAttribute('data-rbfix') === '1';
        var go = function () { var res = fixPts(leveled); if (res) box.innerHTML = '<div style="font-weight:700">轉生點數校正完成</div><div>' + res.msg + '</div>'; };
        var msg = leveled ? '收回轉生前 Lv50～100 的 ' + LV_PTS + ' 點升級點數（先扣未分配的，再照各屬性配點的比例扣）。\n每個角色只能校正一次，確定嗎？' : '確認這個角色轉生後等級一直是 Lv100、沒有回到 Lv1？\n（不扣點數，只記錄已校正）';
        if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '轉生點數校正', message: msg, okText: '確定', cancelText: '取消', onOk: go }); else if (confirm(msg)) go();
      });
    } catch (e) { console.warn('[AFK-rebirth] 點數校正', e); }
  };

  
  window.doRebirth = function (force) {
    if (!player) return { ok: false, msg: '請先進入遊戲。' };
    if (reborn()) return { ok: false, msg: '這個角色已經輪迴轉生過了。' };
    if ((player.lv || 1) < 100) return { ok: false, msg: '需要 Lv100 才能輪迴轉生。' };
    var go = function () {
      
      var hp100 = 0, mp100 = 0, hp1 = 0, mp1 = 0;
      try { player.rebirthHpKeep = 0; player.rebirthMpKeep = 0; player.lv = 100; calcStats(); hp100 = player.mhp; mp100 = player.mmp; player.lv = 1; calcStats(); hp1 = player.mhp; mp1 = player.mmp; } catch (e) {}
      player.rebirth = 1;
      player.rebirthHpKeep = Math.max(0, Math.round(hp100 - hp1));
      player.rebirthMpKeep = Math.max(0, Math.round(mp100 - mp1));
      player.lv = 1; player.exp = 0;
      try { var rf = refundPts(player, LV_PTS); player._afkRebirthRefund = rf; player._afkRebirthPtsFix = 2;
        logSys('<span class="text-amber-200">Lv50～100 拿到的 ' + LV_PTS + ' 點升級點數收回了' + rfText(rf) + '——練回 Lv50 以後每升一級再拿回來。</span>'); } catch (e) {}
      try { calcStats(); } catch (e) {}
      player.hp = player.mhp; player.mp = player.mmp;
      try { logSys('<span class="c-sherine font-bold">輪迴已畢。</span><span class="text-fuchsia-200">你走過了死與生的邊界，再啟新生——回到 Lv1，保留屬性（Lv50～100 的升級點數收回，練回來再拿）；屬性上限提升至 200、裝備不限職業、面板能力 +50，治療藥水的基礎補量變為 3 倍。</span>'); } catch (e) {}
      try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    };
    if (force) { go(); return { ok: true }; }
    var msg = '輪迴轉生後等級回到 1、經驗歸零（屬性、技能、裝備、背包都保留；Lv50～100 拿到的 51 點升級點數收回，練回 Lv50 以後再拿回來）。\n獲得：屬性上限 200、裝備不限職業、面板能力 +50；治療藥水基礎補量變為 3 倍（例如 5～80 → 15～240）。\n每個角色只能轉生一次，確定嗎？';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '輪迴轉生', message: msg, okText: '轉生', cancelText: '取消', danger: true, onOk: go });
    else if (confirm(msg)) go();
    return { ok: true, pending: true };
  };
  
  var HEAL_SK = ['sk_heal1', 'sk_heal_mid', 'sk_heal2', 'sk_full_heal', 'sk_regen', 'sk_elf_lifespring', 'sk_elf_lifebless'];
  if (typeof window.rollHealingSpell === 'function') {
    var oRoll = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dS, caster, target) {
      var v = oRoll.apply(this, arguments);
      try {
        if (v > 0 && caster && caster.rebirth > 0 && sk && HEAL_SK.some(function (id) { return DB.skills[id] === sk; })) {
          var mx = (typeof healingSpellTargetMhp === 'function') ? healingSpellTargetMhp(target) : (target && target.mhp) || 0;
          v += Math.floor((Number(mx) || 0) * (sk.groupHeal ? 0.10 : 0.20));
        }
      } catch (e) {}
      return v;
    };
  }
  
  if (typeof window.renderHanNPC === 'function') {
    var oHan = window.renderHanNPC;
    window.renderHanNPC = function (div) {
      if (!reborn() || !div || typeof MASTERY_DATA === 'undefined' || !MASTERY_DATA[player.cls]) return oHan.apply(this, arguments);
      var md = MASTERY_DATA[player.cls];
      var cards = Object.keys(md.list).map(function (k) {
        var m = md.list[k];
        return '<div class="bg-slate-800/70 border-2 border-yellow-500/70 rounded p-3 text-left"><div class="font-bold text-yellow-300">★ ' + m.n + '</div><div class="text-xs text-slate-300 mt-1 leading-relaxed">' + (m.d || m.msg || '') + '</div></div>';
      }).join('');
      div.innerHTML = '<div class="flex flex-col gap-3 p-2 items-center">'
        + '<div class="text-amber-200 font-bold text-lg tracking-widest">—— 精 通 之 道 ——</div>'
        + '<div class="text-sm text-slate-300">目前精通：<span class="text-yellow-300 font-bold">刻苦修行完全精通</span></div>'
        + '<div class="text-slate-400 text-xs">漢：走過輪迴的人，已經把四條路都走完了。四種精通同時生效，不必再選。</div>'
        + '<div class="grid gap-2 w-full max-w-[560px]" style="grid-template-columns:1fr 1fr;">' + cards + '</div></div>';
    };
  }
  
  (function () {
    var tag = function () {
      try {
        var host = document.getElementById('equipment-window-slots'); if (!host || typeof player === 'undefined' || !player || !player.eq) return;
        var w = player.eq.wpn, o = player.eq.offwpn;
        [[w, '主手'], [o, '副手']].forEach(function (x) {
          if (!x[0] || !o) return;
          var el = host.querySelector('[data-tip-uid="' + x[0].uid + '"]'); if (!el || el.querySelector('.afk-hand-tag')) return;
          var t = document.createElement('span'); t.className = 'afk-hand-tag'; t.textContent = x[1]; el.appendChild(t);
          var d = DB.items[x[0].id]; if (d) el.setAttribute('aria-label', x[1] + '：' + d.n);
        });
      } catch (e) {}
    };
    var st = document.createElement('style');
    st.textContent = '.afk-hand-tag{position:absolute;z-index:10;left:50%;top:-1px;transform:translate(-50%,-60%);padding:0 4px;font-size:10px;line-height:14px;border-radius:3px;background:#211e22;border:1px solid #a97a50;color:#e8c48a;white-space:nowrap;pointer-events:none}';
    var root = document.head || document.documentElement; if (root && root.appendChild) root.appendChild(st);
    var hook = function () {
      var host = document.getElementById && document.getElementById('equipment-window-slots'); if (!host || typeof MutationObserver === 'undefined') return false;
      new MutationObserver(tag).observe(host, { childList: true }); tag(); return true;
    };
    try { if (!hook() && document.addEventListener) document.addEventListener('DOMContentLoaded', hook); } catch (e) {}
  })();
  
  var chaBase = function () { try { var p = player; if (!p || p.classicMode) return 0; return (Number(p.base && p.base.cha) || 0) + (Number(p.alloc && p.alloc.cha) || 0); } catch (e) { return 0; } };
  (function () {
    var o = window.shopPrice; if (typeof o !== 'function' || o.__afkCha) return;
    var f = function (base) { var v = o.apply(this, arguments); try { if (chaBase() >= 200 && v > 0) return Math.max(1, Math.floor(v * 0.1)); } catch (e) {} return v; };
    f.__afkCha = true; window.shopPrice = f; try { (0, eval)('shopPrice = window.shopPrice'); } catch (e) {}
  })();
  window.__afkRebirth = { reborn: reborn, potionMultiplier: potionMultiplier, LV_PTS: LV_PTS, refundPts: refundPts, fixPts: fixPts, fixNeeded: fixNeeded };
  console.log('[AFK-rebirth] 已啟用：輪迴轉生');
})();

}catch(e){try{console.error("[pack] afk-rebirth.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
