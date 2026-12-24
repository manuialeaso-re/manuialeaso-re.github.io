 
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined' || !DB.items) return;
  var on = function () { return true; };
  var P = function () { return (typeof player !== 'undefined' && player) ? player : null; };
  var inv = function (id) { var p = P(); if (!p) return 0; return (p.inv || []).reduce(function (s, it) { return s + (it && (it.id === id || it.id === id + '_b') ? (Number(it.cnt) || 1) : 0); }, 0); };
  var num = function (v) { v = Number(v); return Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0; };
  var obj = function (k) { var p = P(); return p && p[k] && typeof p[k] === 'object' ? p[k] : {}; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  
  var G = [
    ['基本', [
      ['金幣', function () { var p = P(); return p ? p.gold : 0; }, '打怪、賣東西', '商店、強化、製作、各種服務費'],
      ['龍之鑽石', function () { return W.pandoraGetSharedDiamonds ? W.pandoraGetSharedDiamonds() : 0; }, '頭目與世界事件的戰利品、回收遺物（全角色共用）', '潘朵拉黑市、換血龍鑽、各種強化費'],
      ['血龍鑽', 'afk_blood_dia', '潘朵拉黑市用龍之鑽石 50 換 1（全角色共用）', '裂縫之門入場、黑市遺物、血龍鑽遺物自選']
    ]],
    ['次元裂縫與遠征', [
      ['遠征點數', function () { return obj('afkExped').pts; }, '四龍副本、哈汀的時空、闇龍的低語最後頭目（每天第一次）', '遠征隊長升遠征位階；次元探險者 1,000 點'],
      ['裂縫點數', function () { return obj('afkDimRift').pts; }, '通關裂縫副本（每天最多 60 點）', '升裂縫階級（遠征星途者以上）'],
      ['次元獵殺證明', 'dimensional_hunt_proof', '次元模式時光屋擊殺 1%', '裂縫之門加場'],
      ['次元結晶', 'afk_dim_crystal', '次元裂縫的怪物', '守護者之戒、席琳遺骸淬鍊、次元遺物'],
      ['異化星塵', 'afk_alien_dust', '次元裂縫', '強化次元遺物與次元支配'],
      ['次元精華', 'afk_dim_essence', '藝能的守門人：地獄精華 100 換 1', '解放、升星次元藝能'],
      ['次元至暗星塵', 'afk_dim_stardust', '藝能的守門人：至暗星塵 50 換 1', '解放、升星次元藝能'],
      ['破碎詞綴的精華', 'afk_affix_shard_ess', '目前不掉落（伺服器版開放）', '次元的鍛造師：解放次元遺物第二詞綴'],
      ['詞綴期望精華', 'afk_affix_hope_ess', 'GD之子的期待頭目 0.1%', '次元的鍛造師：解放次元遺物第三詞綴']
    ]],
    ['席琳與昇華支配', [
      ['席琳結晶', 'sherine_crystal', '席琳的世界', '伊奧兌換席琳遺骸'],
      ['夢艷結晶', 'afk_dream_crystal', '席琳夢域鏡（頭目必掉）', '昇華支配'],
      ['地獄精華', 'afk_hell_essence', '席琳夢域鏡頭目必掉', '昇華支配；20 個合成至暗星塵'],
      ['至暗星塵', 'afk_dark_stardust', '哈瑪大師用地獄精華合成', '昇華支配升級'],
      ['昇華支配碎片', 'afk_asc_shard', '白金卡收集全滿後，席琳夢域鏡 0.1%', '哈瑪大師 100 個換自選昇華支配強化石'],
      ['安塔瑞斯積分', function () { return typeof W.antPointsGet === 'function' ? W.antPointsGet() : 0; }, '四龍材料交給萊利的輔佐官', '萊利的輔佐官換遺物、昇華支配強化石']
    ]],
    ['符文（哀石）', [
      ['哀石塵埃', 'afk_lament_dust', '時空裂痕（席琳模式）', '佐爾頓 150 換 1 哀石水晶'],
      ['哀石碎片', 'afk_lament_shard', '時空裂痕（瘋狂席琳模式）', '佐爾頓 150 換 1 哀石精華'],
      ['哀石', 'afk_lament_stone', '時空裂痕（夢域鏡席琳模式）', '佐爾頓 150 換 1 哀石結晶；500 個拆符文'],
      ['哀石水晶', 'afk_lament_crystal', '佐爾頓兌換', '鑲入第一階段符文'],
      ['哀石精華', 'afk_lament_essence', '佐爾頓兌換', '鑲入第二階段符文'],
      ['哀石結晶', 'afk_lament_gem', '佐爾頓兌換', '鑲入第三階段符文、飾品開孔']
    ]],
    ['收藏與卡片', [
      ['王之徽章', 'afk_mb_badge', '打倒地圖王、副本王', '王者卡冊換卡；1,000 個換七階娃娃'],
      ['天上自選碎片', 'afk_card_celestial_fragment', '卡片合成', '10 枚換 1 張天上卡自選'],
      ['鑽石卡碎片', 'afk_card_diamond_shard', '天上卡合成失敗', '5 枚合成 1 張未收藏鑽石卡'],
      ['時空變身碎片', 'afk_card_spacetime_shard', '時空／聖衣卡合成失敗', '指定或解封時空變身'],
      ['聖衣光輝碎片', 'afk_cloth_shard', '多餘的怪物鑽石卡合成', '聖衣升星'],
      ['密奧碎片', 'afk_mio_shard', '席琳夢域鏡', '點亮、升級密奧之卡']
    ]],
    ['其他', [
      ['狩獵徽章', function () { return obj('afkHunter').badges; }, '冒險者公會委託', '冒險者套裝、強化、S 級自選遺物'],
      ['冒險點數', function () { return obj('afkHunter').pts; }, '冒險者公會委託', '冒險者等級、強化冒險者套裝'],
      ['寵物魂晶', 'afk_pet_soul', '寵物相關玩法', '寵物保管處替寵物升星'],
      ['意志抵抗精華', 'afk_will_essence', '靈魂石訓練所的王 1%', '升 3 階手環'],
      ['靈魂石碎片', 'mat_soulstone_shard', '怪物掉落', '扎爾 150 個換隨機靈魂石'],
      ['龍印碎片', 'afk_dmark_shard', '龍紋師艾格尼絲用一套龍材料換', '20 個壓成龍的印記石；至高的祝福'],
      ['時空裂痕碎片', 'mat_rift_shard', '時空裂痕的怪物', '龜裂之核、職業試煉']
    ]]
  ];
  
  G.forEach(function (g) { g[1] = g[1].filter(function (r) { return typeof r[1] !== 'string' || DB.items[r[1]]; }); });

  var showAll = false;
  var count = function (r) { try { return typeof r[1] === 'string' ? inv(r[1]) : num(r[1]()); } catch (e) { return 0; } };
  var css = function () {
    if (document.getElementById('afk-wallet-css')) return;
    var s = document.createElement('style'); s.id = 'afk-wallet-css';
    s.textContent = '#tab-wallet,.aw-box{}'
      + '.aw-box .aw-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:14px;color:#cbd5e1}'
      + '.aw-box .aw-top button{margin-left:auto;padding:4px 10px;border:1px solid #a16207;border-radius:6px;background:#422006;color:#fde68a;font-size:14px}'
      + '.aw-box h4{margin:12px 0 4px;font-size:15px;color:#fcd34d;letter-spacing:.06em}.aw-box .aw-row{padding:7px 8px;border-bottom:1px solid rgba(148,163,184,.18)}.aw-box .aw-row.zero{opacity:.45}'
      + '.aw-box .aw-name{display:flex;justify-content:space-between;gap:8px;font-size:15px;color:#f1f5f9}.aw-box .aw-name b{color:#fde68a;font-variant-numeric:tabular-nums}'
      + '.aw-box .aw-sub{font-size:12.5px;line-height:1.5;color:#94a3b8;margin-top:2px}.aw-box .aw-sub i{font-style:normal;color:#86efac;margin-right:4px}.aw-box .aw-sub i.u{color:#7dd3fc}.aw-box .aw-empty{color:#64748b;font-size:13px;padding:4px 8px}'
      + '#tab-wallet .aw-top{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:14px;color:#cbd5e1}'
      + '#tab-wallet .aw-top button{margin-left:auto;padding:4px 10px;border:1px solid #a16207;border-radius:6px;background:#422006;color:#fde68a;font-size:14px}'
      + '#tab-wallet h4{margin:12px 0 4px;font-size:15px;color:#fcd34d;letter-spacing:.06em}'
      + '#tab-wallet .aw-row{padding:7px 8px;border-bottom:1px solid rgba(148,163,184,.18)}'
      + '#tab-wallet .aw-row.zero{opacity:.45}'
      + '#tab-wallet .aw-name{display:flex;justify-content:space-between;gap:8px;font-size:15px;color:#f1f5f9}'
      + '#tab-wallet .aw-name b{color:#fde68a;font-variant-numeric:tabular-nums}'
      + '#tab-wallet .aw-sub{font-size:12.5px;line-height:1.5;color:#94a3b8;margin-top:2px}'
      + '#tab-wallet .aw-sub i{font-style:normal;color:#86efac;margin-right:4px}#tab-wallet .aw-sub i.u{color:#7dd3fc}'
      + '#tab-wallet .aw-empty{color:#64748b;font-size:13px;padding:4px 8px}';
    document.head.appendChild(s);
  };
  var render = function (box) {
    var el = box || document.getElementById('tab-wallet'); if (!el) return;
    var html = '<div class="aw-top"><span>' + (showAll ? '全部貨幣（灰色＝目前沒有）' : '身上有的貨幣') + '</span><button type="button" data-aw-all>' + (showAll ? '只看有的' : '顯示全部') + '</button></div>';
    G.forEach(function (g) {
      var rows = g[1].map(function (r) { return { r: r, n: count(r) }; }).filter(function (x) { return showAll || x.n > 0; });
      if (!rows.length) return;
      html += '<h4>' + esc(g[0]) + '</h4>' + rows.map(function (x) {
        return '<div class="aw-row' + (x.n ? '' : ' zero') + '"><div class="aw-name"><span>' + esc(x.r[0]) + '</span><b>' + x.n.toLocaleString() + '</b></div>'
          + '<div class="aw-sub"><i>拿</i>' + esc(x.r[2]) + '</div><div class="aw-sub"><i class="u">用</i>' + esc(x.r[3]) + '</div></div>';
      }).join('');
    });
    if (html.indexOf('<h4>') < 0) html += '<div class="aw-empty">目前身上沒有任何貨幣。按「顯示全部」看有哪些。</div>';
    el.innerHTML = html;
    var b = el.querySelector('[data-aw-all]'); if (b) b.onclick = function () { showAll = !showAll; if (box) W.renderPvpTab(); else render(); };
  };
  var mount = function () {
    if (!on()) return false;
    css();
    if (!document.getElementById('tab-wallet')) {
      var ref = document.getElementById('tab-armors'); if (!ref) return false;
      var d = document.createElement('div'); d.id = 'tab-wallet'; d.className = 'p-3 overflow-y-auto h-full hidden flex-col gap-2';
      ref.parentNode.insertBefore(d, ref.nextSibling);
    }
    var bar = document.querySelector('#col-right > .tab-bar');
    if (bar && !bar.querySelector('[data-afk-wallet]')) {
      var after = [].slice.call(bar.children).find(function (b) { return (b.getAttribute('onclick') || '').indexOf("switchTab('items'") >= 0; });
      var btn = document.createElement('button'); btn.className = 'btn text-base py-2 font-bold px-0'; btn.dataset.afkWallet = '1';
      btn.setAttribute('onclick', "switchTab('wallet', this)"); btn.textContent = '貨幣';
      if (after) after.parentNode.insertBefore(btn, after.nextSibling); else bar.appendChild(btn);
    }
    
    var desk = !document.body.classList.contains('m-unified');
    var wb = bar && bar.querySelector('[data-afk-wallet]'); if (wb) wb.style.display = desk ? 'none' : '';
    var pvp = document.getElementById('btn-pvp'); if (pvp && desk && pvp.textContent !== '社交/貨幣') pvp.textContent = '社交/貨幣';
    hookPvp();
    return true;
  };
  var socialWallet = false, hooked = false;
  var hookPvp = function () {
    if (hooked || typeof W.renderPvpTab !== 'function') return; hooked = true;
    var o = W.renderPvpTab;
    W.renderPvpTab = function () {
      var desk = !document.body.classList.contains('m-unified');
      if (!on() || !desk) return o.apply(this, arguments);
      var div = document.getElementById('tab-pvp');
      if (socialWallet && div) {
        try { if (typeof updatePvpButtonTone === 'function') updatePvpButtonTone(); } catch (e) {}
        div.innerHTML = '<div class="grid grid-cols-3 gap-2 mb-3"><button class="btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400" data-aw-soc="pvp">PVP</button>'
          + '<button class="btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400" data-aw-soc="private">私訊</button>'
          + '<button class="btn py-2 font-bold bg-amber-950 border-amber-600 text-amber-100" data-aw-soc="wallet">貨幣</button></div><div class="aw-box"></div>';
        render(div.querySelector('.aw-box'));
      } else {
        var r = o.apply(this, arguments);
        var nav = div && div.querySelector('.grid.grid-cols-2');
        if (nav && !nav.querySelector('[data-aw-soc]')) {
          nav.classList.remove('grid-cols-2'); nav.classList.add('grid-cols-3');
          var b = document.createElement('button'); b.className = 'btn py-2 font-bold bg-slate-900 border-slate-700 text-slate-400'; b.textContent = '貨幣'; b.dataset.awSoc = 'wallet';
          nav.appendChild(b);
        }
      }
      if (div) div.querySelectorAll('[data-aw-soc]').forEach(function (b) {
        b.onclick = function () { var k = b.dataset.awSoc; socialWallet = k === 'wallet'; if (!socialWallet && typeof setSocialPanelMode === 'function') return setSocialPanelMode(k); W.renderPvpTab(); };
      });
      return r;
    };
  };
  W.__afkWallet = { on: on, render: render, mount: mount, groups: G };
  var tries = 0, t = setInterval(function () { if (mount() || ++tries > 60) clearInterval(t); }, 500);
})();

}catch(e){try{console.error("[pack] afk-wallet.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var on = function () { return true; };
  
  
  var TUNE = {
    v3_mage_fusion_illusion:   { out: 0.85 },   
    v3_knight_fusion_dark:     { out: 0.85 },   
    v3_dragon_fusion_illusion: { out: 0.85 },   
    v3_knight_fusion_illusion: { out: 0.85 },   
    v3_dark_fusion_illusion:   { out: 0.85 },   
    v3_royal_7:    { out: 1.15, in: 0.85 },     
    v3_dragon_24:  { out: 1.15, in: 0.85 },     
    v3_warrior_23: { out: 1.15, in: 0.9 },      
    
    v3_mage_14:     { out: 1.2, in: 0.8, team: true },   
    v3_illusion_30: { out: 1.15, team: true },           
    v3_elf_10:      { out: 1.15, team: true }            
  };
  Object.keys(TUNE).forEach(function (k) { Object.freeze(TUNE[k]); }); Object.freeze(TUNE);   
  var route = function () { try { return player && player.classPath && player.classPath.route; } catch (e) { return null; } };
  var isComp = function (x) { try { var K = W.LineageClassCombat && W.LineageClassCombat.__cores; return !!(K && K.comps && K.comps().indexOf(x) >= 0); } catch (e) { return false; } };
  var tune = function () { var r = route(); return r && TUNE[r] ? TUNE[r] : null; };
  
  
  function wrap() {
    var C = W.AFK_CARD_COMBAT, R = W.AFK_RELIC_RUNTIME, ok = true;
    if (C && typeof C.damage === 'function' && !C.damage.__afkTune) {
      var od = C.damage;
      C.damage = function (actor, target, amount, opt) {
        var r = od.apply(this, arguments);
        try { if (on() && Number(r) > 0 && actor) { var t = tune(); if (t && t.out && (actor === player || (t.team && isComp(actor)))) r = Math.max(1, Math.floor(r * t.out)); } } catch (e) {}
        return r;
      };
      C.damage.__afkTune = true;
    } else if (!C) ok = false;
    if (R && typeof R.incoming === 'function' && !R.incoming.__afkTune) {
      var oi = R.incoming;
      R.incoming = function (actor, amount) {
        var r = oi.apply(this, arguments);
        try { if (on() && actor === player && Number(r) > 0) { var t = tune(); if (t && t.in) r = Math.max(0, Math.floor(r * t.in)); } } catch (e) {}
        return r;
      };
      R.incoming.__afkTune = true;
    } else if (!R) ok = false;
    return ok;
  }
  W.__afkClassTune = { on: on, TUNE: TUNE, tune: tune };
  (function boot(n) { if (!wrap() && n < 120) setTimeout(function () { boot(n + 1); }, 500); })(0);
})();

}catch(e){try{console.error("[pack] afk-classtune.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var on = function () { return true; };
  var GROUPS = [
    ['新手', ['mode', 'versionrules', 'stats', 'load', 'combat', 'quest', 'story', 'map', 'mapguide', 'npc', 'lore', 'adventurer']],
    ['成長', ['magic', 'mastery', 'skillupgrade', 'classevolution', 'classtransfer', 'awaken', 'goddess', 'reborn', 'rebirtharts', 'growthguide', 'charactersouls', 'titles',
      'equip', 'enhance', 'set', 'craft', 'weapon', 'doll', 'tagcard', 'cardforms', 'poly']],
    ['終局', ['worldboss', 'dimrift', 'rift', 'antharas', 'newzones', 'kingroom', 'tower', 'oblivion', 'sunrise', 'worldev', 'starroad', 'autoexped',
      'sherine', 'relicforge', 'relicstages', 'runes', 'guardring', 'miosigil', 'soulstone', 'engrave']],
    ['收藏', ['equipbook', 'miscbook', 'card', 'relicbook']],
    ['其他', ['ally', 'mercskill', 'pets', 'pledge', 'relicmarket', 'pvp', 'arena', 'gamehall']]
  ];
  var groupOf = function (k) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][1].indexOf(k) >= 0) return i; return 4; };
  var cur = -1;

  var css = function () {
    if (document.getElementById('afk-wg-css')) return;
    var s = document.createElement('style'); s.id = 'afk-wg-css';
    s.textContent = '#afk-wg-row{display:flex;gap:6px;padding:6px 8px 2px;flex-wrap:nowrap}'
      + '#afk-wg-row button{flex:1;padding:7px 0;border:1px solid #57534e;border-radius:8px;background:#1c1917;color:#d6d3d1;font-size:15px;font-weight:700;letter-spacing:.08em}'
      + '#afk-wg-row button.on{background:#713f12;border-color:#f59e0b;color:#fde68a}'
      + '#m-wiki-tabs .m-wiki-tab.afk-wg-off{display:none!important}'
      + '.afk-wg-flow{margin:4px 0 12px;padding:10px;border:1px solid #a16207;border-radius:10px;background:rgba(66,32,6,.35)}'
      + '.afk-wg-flow h4{margin:0 0 8px;color:#fcd34d;font-size:15px}'
      + '.afk-wg-main{display:flex;flex-direction:column;align-items:stretch;gap:0}'
      + '.afk-wg-step{padding:8px 10px;border:1px solid #78716c;border-radius:8px;background:#1c1917;color:#f5f5f4;font-size:14px;line-height:1.45}'
      + '.afk-wg-step b{color:#fde68a}.afk-wg-step small{display:block;color:#a8a29e;font-size:12.5px}'
      + '.afk-wg-arrow{text-align:center;color:#f59e0b;font-size:16px;line-height:1.2}'
      + '.afk-wg-side{margin-top:10px;display:grid;grid-template-columns:1fr;gap:6px}'
      + '.afk-wg-side div{padding:7px 10px;border-left:3px solid #38bdf8;background:rgba(15,23,42,.6);color:#e2e8f0;font-size:13px;line-height:1.5}'
      + '.afk-wg-side div.wb{border-left-color:#e879f9}.afk-wg-side div.dim{border-left-color:#a78bfa}';
    document.head.appendChild(s);
  };

  var apply = function (g) {
    var tabs = document.getElementById('m-wiki-tabs'); if (!tabs) return;
    cur = g;
    tabs.querySelectorAll('.m-wiki-tab').forEach(function (b) { b.classList.toggle('afk-wg-off', groupOf(b.getAttribute('data-tab')) !== g); });
    var row = document.getElementById('afk-wg-row');
    if (row) row.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i === g); });
  };
  var activeTab = function () { var a = document.querySelector('#m-wiki-tabs .m-wiki-tab.on'); return a ? a.getAttribute('data-tab') : ''; };

  var FLOW = '<div class="afk-wg-flow" id="afk-wg-flow"><h4>遺物升級路線</h4><div class="afk-wg-main">'
    + '<div class="afk-wg-step"><b>拿到遺物</b><small>怪物掉落、黑市、自選、遺物市場</small></div><div class="afk-wg-arrow">▼</div>'
    + '<div class="afk-wg-step"><b>① 合成</b>（燃柳村 哈瑪大師）<small>武器、防具 +1～+15；飾品 +1～+10。+10（飾品 +5）會抽第二詞綴</small></div><div class="afk-wg-arrow">▼</div>'
    + '<div class="afk-wg-step"><b>② 昇華支配</b> +0～+5<small>材料有夢艷結晶、地獄精華、至暗星塵等</small></div><div class="afk-wg-arrow">▼</div>'
    + '<div class="afk-wg-step"><b>③ 至高的支配</b>（進化）</div><div class="afk-wg-arrow">▼</div>'
    + '<div class="afk-wg-step"><b>④ 第三詞綴</b></div>'
    + '</div><div class="afk-wg-side">'
    + '<div>第二詞綴抽到不喜歡：到<b>銀騎士村 艾彼迪爾</b>重洗（不算升級）。</div>'
    + '<div class="dim">次元遺物：一般強化卷軸不適用；用異化星塵強化，第二、第三詞綴在<b>次元的鍛造師</b>解放。</div>'
    + '<div class="wb">世界王遺物：不能合成、昇華；這一版沒有升級的地方。</div>'
    + '</div></div>';

  var tick = function () {
    if (!on()) return;
    var tabs = document.getElementById('m-wiki-tabs'); if (!tabs) return;
    css();
    if (!document.getElementById('afk-wg-row')) {
      var row = document.createElement('div'); row.id = 'afk-wg-row';
      GROUPS.forEach(function (g, i) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = g[0];
        b.addEventListener('click', function () {
          apply(i);
          var at = activeTab();
          if (groupOf(at) !== i) { var first = tabs.querySelector('.m-wiki-tab:not(.afk-wg-off)'); if (first) first.click(); }
        });
        row.appendChild(b);
      });
      tabs.parentNode.insertBefore(row, tabs);
      cur = -1;
    }
    var at = activeTab(), g = at ? groupOf(at) : 0;
    if (g !== cur || tabs.querySelector('.m-wiki-tab:not(.afk-wg-off)') && [].some.call(tabs.querySelectorAll('.m-wiki-tab'), function (b) { return !b.classList.contains('afk-wg-off') !== (groupOf(b.getAttribute('data-tab')) === cur); })) apply(g);
    if (at === 'relicforge') {
      var body = document.getElementById('m-wiki-body');
      if (body && !document.getElementById('afk-wg-flow') && body.firstChild) body.insertAdjacentHTML('afterbegin', FLOW);
    }
  };
  W.__afkWikiGroups = { on: on, GROUPS: GROUPS, groupOf: groupOf, tick: tick };
  setInterval(function () { if (!document.hidden && document.getElementById('m-wiki-modal')) tick(); }, 300);
})();

}catch(e){try{console.error("[pack] afk-wikigroups.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'clothhub', name: '聖衣系列總覽', group: '遊戲介面', desc: '把聖衣的階級、星數、光輝，和「神聖衣」「匣之」兩棵天賦集中在同一處看；天賦視窗合成一個「聖衣」分頁' });
  if (T && !T.enabled('clothhub')) return;
  var A = W.AFK_CARD_ASCENSION, XT = W.LineageGrowthExtraTabs || {};
  if (!A || !A.catalog || !A.catalog.samsara) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rows = function () { return A.catalog.samsara.filter(function (r) { return !r.unique; }); };
  var SC = function () { return W.__afkSaintCloth || null; };
  var CP = function () { return W.LineageClothProgression || null; };

  
  var T4 = XT.t4, T3 = XT.t3;
  var vis = function (X) { try { return !!(X && X.visible()); } catch (e) { return false; } };
  var o4 = T4 && T4.visible, o3 = T3 && T3.visible;
  var t4Open = function () { try { return !!(o4 && o4.call(T4)); } catch (e) { return false; } };
  var t3Open = function () { try { return !!(o3 && o3.call(T3)); } catch (e) { return false; } };
  if (T4) T4.visible = function () { return false; };
  if (T3) T3.visible = function () { return false; };
  var anyCloth = function (p) { return !!p && !p.classicMode && rows().some(function (r) { try { return A.owned(r.id, p); } catch (e) { return false; } }); };

  
  var stars = function (p, id) { var s = p && p.cardAscension && p.cardAscension.clothStars; return Math.max(0, Math.min(4, N(s && s[id]))); };
  var rec = function (p, id) { var s = p && p.cardAscension && p.cardAscension.cloth; return (s && s[id]) || {}; };
  var tierOf = function (p, id) {
    var cp = CP(), lb = '解除封印', st = 'gold';
    try { if (cp) { st = cp.stage(p, id); lb = cp.label(p, id); } } catch (e) {}
    if (rec(p, id).ex && t3Open()) lb = lb === '神聖衣' ? '匣之聖衣' : '匣之聖衣（' + lb.replace(/聖衣$/, '') + '）';
    return { stage: st, label: lb };
  };
  var clothRow = function (p, r) {
    var own = false; try { own = A.owned(r.id, p); } catch (e) {}
    var sc = SC(), dm = own && sc && sc.dim ? sc.dim(r.id, p) : false, sealed = false;
    try { sealed = own && A.sealed(r.id, p) && !dm; } catch (e) {}
    var t = own ? tierOf(p, r.id) : { stage: '', label: '' }, ex = !!rec(p, r.id).ex, st = stars(p, r.id);
    var glow, next;
    if (!own) { glow = '—'; next = '未取得（至幻者合成）'; }
    else if (sealed) { glow = '封印'; next = '再取得一次解除封印（至幻者合成）'; }
    else if (t.stage === 'broken') { glow = '碎裂'; next = '星鑄師回收'; }
    else {
      glow = ex ? '不耗光輝' : dm ? '失去光輝' : '光輝 ' + Math.max(0, 5 - (sc && sc.usesOf ? sc.usesOf(r.id, p) : 0)) + '／5';
      if (!ex) next = '星鑄師升階' + (st < 3 ? '・至幻者升星' : '') + (dm ? '・雅典娜祝福' : '');
      else if (st < 3) next = '至幻者升星';
      else if (st < 4) next = '星鑄師升 ★4';
      else next = '已滿';
    }
    return { id: r.id, name: String(r.n || '').replace(/^[^・]+・/, '').replace(/聖衣$/, ''), own: own, sealed: sealed, dim: dm, ex: ex, stars: st, max: ex ? 4 : 3, tier: t, glow: glow, next: next };
  };
  
  var talSum = function (X, open) {
    if (!X || !open) return null;
    var h = ''; try { h = X.view() || ''; } catch (e) { return null; }
    var m = /<b>(\d+)<\/b><span>可用[^<]*<small>已配置 (\d+) \/ (\d+)/.exec(h), f = /<b>融會(・[^<★☆]*)?\s*([★☆]*)<\/b>/.exec(h);
    return { free: m ? +m[1] : 0, used: m ? +m[2] : 0, pts: m ? +m[3] : 0, fuse: f && f[1] ? f[1].slice(1).trim() : '', fstar: f ? f[2] : '', off: /效果不生效/.test(h) };
  };
  var worn = function (p) { try { var r = A.active(p); return r && r.tier === 'samsara' ? r : null; } catch (e) { return null; } };

  
  var CSS_ID = 'afk-clothhub-css';
  var css = function () {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style'); s.id = CSS_ID;
    s.textContent = '.ch-box{font-size:13px;line-height:1.45;color:#e8dcc0}'
      + '.ch-box h4{margin:10px 0 4px;font-size:14px;color:#f5d98a;font-weight:700}'
      + '.ch-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin:6px 0}'
      + '.ch-card{border:1px solid #6b5537;border-radius:6px;padding:6px 8px;background:rgba(40,32,24,.6)}'
      + '.ch-card b{display:block;color:#fde68a;font-size:14px}.ch-card small{display:block;color:#b9a888;font-size:12px}'
      + '.ch-card.off{opacity:.65}.ch-card .ch-go{margin-top:4px}'
      + '.ch-tbl{width:100%;border-collapse:collapse;font-size:12.5px}'
      + '.ch-tbl th{color:#b9a888;font-weight:600;text-align:left;padding:3px 4px;border-bottom:1px solid #6b5537}'
      + '.ch-tbl td{padding:3px 4px;border-bottom:1px solid #3a302255;vertical-align:top}'
      + '.ch-tbl td.s{color:#fbbf24;letter-spacing:1px;white-space:nowrap}.ch-tbl td.nx{color:#9fb6c8;font-size:12px}'
      + '.ch-tbl tr.off td{color:#7a7168}.ch-tbl .tg{white-space:nowrap}'
      + '.ch-where{margin:6px 0 0;padding-left:18px;color:#c9b998;font-size:12px}.ch-where li{margin:2px 0}'
      + '.ch-go{display:inline-block;padding:3px 10px;border:1px solid #a67c52;border-radius:5px;background:linear-gradient(180deg,#5a4028,#33241a);color:#fff1cf;font-size:12.5px;cursor:pointer}'
      + '.ch-go:hover{border-color:#e0ad62}'
      + '.ch-sub{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}'
      + '#growth-overlay .ch-sub button{padding:5px 12px!important;border:1px solid #5b4632!important;border-radius:6px!important;background:#1d1a1f!important;color:#a8936c!important;font-weight:700;cursor:pointer;box-shadow:none!important}'
      + '#growth-overlay .ch-sub button[aria-pressed="true"]{background:linear-gradient(180deg,#8a5f32,#4a3220)!important;border-color:#e0ad62!important;color:#fff4d6!important;box-shadow:0 0 0 1px #e0ad62 inset,0 0 10px rgba(224,173,98,.45)!important}'
      + '.ch-sub button:disabled{opacity:.45;cursor:default}'
      + '@media (max-width:640px){.ch-tbl{font-size:12px}.ch-tbl td.nx{display:none}.ch-tbl th.nx{display:none}}';
    document.head.appendChild(s);
  };
  var tierColor = function (r) { if (!r.own) return '#7a7168'; if (r.sealed) return '#fca5a5'; if (r.tier.stage === 'broken') return '#d89488'; if (r.ex) return '#e7d497'; return { bronze: '#c8a173', silver: '#bdcbd8' }[r.tier.stage] || '#d9bc7d'; };
  var starStr = function (r) { var t = ''; for (var i = 0; i < r.max; i++) t += i < r.stars ? '★' : '☆'; return t; };
  
  var overview = function (p, where) {
    p = p || P(); if (!p) return '';
    css();
    var list = rows().map(function (r) { return clothRow(p, r); }), own = list.filter(function (r) { return r.own; });
    var ex = own.filter(function (r) { return r.ex; }).length, st = own.reduce(function (a, r) { return a + r.stars; }, 0), maxSt = list.reduce(function (a, r) { return a + r.max; }, 0);
    var t4 = talSum(T4, t4Open()), t3 = talSum(T3, t3Open()), w = worn(p);
    var h = '<div class="ch-box">';
    h += '<div class="ch-sum">';
    h += '<div class="ch-card"><b>聖衣 ' + own.length + '／' + list.length + '</b><small>神聖衣以上 ' + ex + ' 件・星數合計 ' + st + '／' + maxSt + '</small><small>穿著：' + (w ? esc(String(w.n || '').replace(/^[^・]+・/, '')) + '（' + esc(tierOf(p, w.id).label) + '）' : '沒有穿聖衣') + '</small></div>';
    var tc = function (nm, s, lock, key) {
      if (!s) return '<div class="ch-card off"><b>' + nm + '天賦</b><small>' + lock + '</small></div>';
      return '<div class="ch-card"><b>' + nm + '天賦 ' + s.used + '／' + s.pts + ' 點</b><small>可用 ' + s.free + ' 點・融會' + (s.fuse ? '「' + esc(s.fuse) + '」' + (s.fstar || '') : '：未選滿三系') + '</small>'
        + (s.off ? '<small style="color:#fca5a5">' + (key === 't3' ? '沒有穿聖衣，現在不生效' : '沒有變身，現在不生效') + '</small>' : '')
        + (where === 'growth' ? '<button type="button" class="ch-go" data-growth="ext:cloth|sub|' + key + '">去配點</button>' : '') + '</div>';
    };
    h += tc('神聖衣', t4, '巔峰 1000 等開放（變身中生效，任何變身卡都算）', 't4');
    h += tc('匣之', t3, '極意融會 ★3＋巔峰 1500 等開放（穿著聖衣時生效）', 't3');
    h += '</div>';
    h += '<table class="ch-tbl"><thead><tr><th>聖衣</th><th>階級</th><th>星數</th><th>光輝</th><th class="nx">下一步</th></tr></thead><tbody>';
    list.forEach(function (r) {
      h += '<tr' + (r.own ? '' : ' class="off"') + '><td>' + esc(r.name) + '</td><td class="tg" style="color:' + tierColor(r) + '">' + esc(r.own ? (r.sealed ? '封印中' : r.tier.label) : '未取得') + '</td><td class="s">' + (r.own && !r.sealed ? starStr(r) : '') + '</td><td class="tg">' + esc(r.glow) + '</td><td class="nx">' + esc(r.next) + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<ul class="ch-where"><li>合成、解除封印、光輝、升 ★1～3：燃柳村 至幻者</li><li>回收碎裂、青銅→白銀→黃金→神聖衣、升 ★4、血魔／鐵聖衣：席琳神殿 星鑄師 艾琳娜（每日黃道十二宮掉材料）</li><li>神聖衣天賦、匣之天賦：「天賦・巔峰」視窗的「聖衣」分頁</li></ul>';
    if (where === 'npc' && (t4 || t3) && W.LineageGrowthUI) h += '<div style="margin-top:6px"><button type="button" class="ch-go" data-clothhub-open="1">打開聖衣天賦（神聖衣／匣之）</button></div>';
    h += '</div>';
    return h;
  };

  
  var view = { sub: 'ov' };
  var subOf = function () { if (view.sub === 't4' && !t4Open()) view.sub = 'ov'; if (view.sub === 't3' && !t3Open()) view.sub = 'ov'; return view.sub; };
  var tabView = function () {
    var p = P(); if (!p) return ''; css();
    var s = subOf(), b = function (k, n, ok) { return '<button type="button" data-growth="ext:cloth|sub|' + k + '" aria-pressed="' + (s === k) + '"' + (ok ? '' : ' disabled title="尚未開放"') + '>' + n + '</button>'; };
    var h = '<div class="ch-sub">' + b('ov', '總覽', true) + b('t4', '神聖衣天賦', t4Open()) + b('t3', '匣之天賦', t3Open()) + '</div>';
    if (s === 't4') return h + T4.view();
    if (s === 't3') return h + T3.view();
    return h + '<div class="growth-heading"><div><span class="growth-eyebrow">SAINT CLOTH</span><h3>聖衣總覽</h3></div></div>' + overview(p, 'growth');
  };
  XT.cloth = {
    name: '聖衣', order: 3,
    visible: function () { var p = P(); return !!p && (t4Open() || t3Open() || anyCloth(p)); },
    view: tabView,
    click: function (cmd, arg) { if (cmd === 'sub') { view.sub = arg; return; } var X = view.sub === 't3' ? T3 : view.sub === 't4' ? T4 : null; if (X) return X.click(cmd, arg); },
    inspect: function (id) { var X = subOf() === 't3' ? T3 : subOf() === 't4' ? T4 : null; return X && X.inspect ? X.inspect(id) : ''; }
  };
  W.LineageGrowthExtraTabs = XT;
  var openGrowth = function () { try { if (typeof W.closeNpcInteraction === 'function') W.closeNpcInteraction(); } catch (e) {} view.sub = t4Open() ? 't4' : t3Open() ? 't3' : 'ov'; try { W.LineageGrowthUI.open('cloth'); } catch (e) {} };

  
  var decorate = function () {
    try {
      var pn = document.getElementById('afk-cloth-panel'); if (!pn) return;
      var old = pn.querySelector('.ch-npc'); if (old) old.remove();
      var d = document.createElement('div'); d.className = 'ch-npc'; d.style.margin = '4px 0 10px';
      d.innerHTML = '<h3 style="margin:0 0 2px">聖衣強化進度</h3>' + overview(P(), 'npc');
      var h3 = pn.querySelector('h3'); if (h3) h3.insertAdjacentElement('beforebegin', d); else pn.prepend(d);
      
      var dup = pn.querySelector(':scope > div[style*="font-size:12px"]'); if (dup) dup.style.display = 'none';
    } catch (e) { console.warn('[AFK-clothhub] 至幻者', e); }
  };
  var oSynth = A.renderSynth;
  if (typeof oSynth === 'function') A.renderSynth = function () { var r = oSynth.apply(this, arguments); decorate(); return r; };
  var sc0 = SC();
  if (sc0) ['craftShard', 'lightStar', 'craftBless', 'bless'].forEach(function (k) { var f = sc0[k]; if (typeof f === 'function') sc0[k] = function () { var r = f.apply(this, arguments); decorate(); return r; }; });

  
  var cp0 = CP();
  if (cp0 && typeof cp0.renderNpc === 'function') {
    var oNpc = cp0.renderNpc;
    cp0.renderNpc = function (actor) { var h = oNpc.apply(this, arguments); try { return '<div class="ax-h">聖衣強化進度</div>' + overview(actor || P(), 'npc') + h; } catch (e) { return h; } };
  }
  document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-clothhub-open]'); if (b) { e.preventDefault(); openGrowth(); } }, true);

  W.AFK_CLOTH_HUB = { overview: overview, rows: function () { var p = P(); return p ? rows().map(function (r) { return clothRow(p, r); }) : []; }, open: openGrowth };
  try { console.log('[AFK-clothhub] 已載入：聖衣系列總覽'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-clothhub.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'relicprog', name: '遺物說明框：強化進度', group: '遊戲介面', desc: '遺物說明框多一塊「強化進度」：強化、昇華、詞綴、符文孔、刻印、次元強化、魂晶升級各到哪裡，下一步找誰' });
  if (T && !T.enabled('relicprog')) return;
  var N = function (x) { return Number(x) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var NPC = {
    hama: '燃柳村 哈瑪大師', epi: '銀騎士村 艾彼迪爾', rune: '燃柳村 佐爾頓', carve: '歐瑞村 邪迪克爾',
    dim: '席琳神殿 次元的鍛造師', raid: ''
  };
  var USTAGE = ['未解放', '已解放 +0', '+5', '+10', '昇華支配', '昇華支配 +5'];
  var CARVE_SLOT = { armor: 1, helm: 1, gloves: 1, boots: 1, cloak: 1 };

  var kindOf = function (id, d) {
    var base = String(id).split('~')[0];
    if (d.wbRelic) return 'wb';
    if (/^dimr_/.test(base)) return 'dim';
    if (d.relic || d.relicBase || /^relic_/.test(base)) return 'relic';
    return '';
  };
  var parse = function (id) { try { var R = W.__afkRelicData; return R && R.parseId ? R.parseId(id) : null; } catch (e) { return null; } };
  var maxOf = function (d) { var cap = 15; try { cap = typeof enhanceCap === 'function' ? enhanceCap(d) : (d.type === 'acc' ? 5 : 15); } catch (e) { cap = d.type === 'acc' ? 5 : 15; } return cap <= 5 ? 10 : 15; };

  
  var rowsOf = function (it, d) {
    var k = kindOf(it.id, d); if (!k || !(d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')) return null;
    var base = String(it.id).split('~')[0], bd = (typeof DB !== 'undefined' && DB.items[base]) || d, out = [];
    var isDim = k === 'dim' || !!it.dimV;
    if (k === 'wb') {
      var lv = Math.max(0, Math.min(5, Math.floor(N(it.wbLv))));
      out.push(['魂晶升級', '+' + lv + '／5', lv >= 5, NPC.raid]);
    } else if (isDim) {
      var en = Math.max(0, Math.min(5, N(it.dimEn)));
      out.push(['次元強化', '+' + en + '／5', en >= 5, NPC.dim]);
      var p0 = parse(it.id);
      if (p0 && p0.fx) out.push(['第二詞綴', USTAGE[p0.u2 || 0], (p0.u2 || 0) >= 5, NPC.dim]);
      if (p0 && p0.fx3) out.push(['第三詞綴', USTAGE[p0.u3 || 0], (p0.u3 || 0) >= 5, NPC.dim]);
      if (d.type === 'wpn' && it.dimLib) { var le = Math.max(0, Math.min(5, N(it.dimLibEn))); out.push(['次元支配', '+' + le + '／5', le >= 5, NPC.dim]); }
    } else {
      var p = parse(it.id) || { n: 0, fx: null, asc: null, evo: null, fx3: null }, mx = maxOf(bd), n = Math.min(mx, N(p.n));
      out.push(['強化', '+' + n + '／' + mx, n >= mx, NPC.hama]);
      if (n >= mx) {
        out.push(['昇華支配', p.asc == null ? '還沒昇華' : '+' + p.asc + '／5', p.asc != null && p.asc >= 5, NPC.hama]);
        if (p.asc === 5) out.push(['至高的支配', p.evo != null ? '已進化' : '還沒進化', p.evo != null, NPC.hama]);
      }
      var fxAt = d.type === 'acc' ? 5 : 10;
      out.push(['第二詞綴', p.fx ? '有（可重洗）' : '強化到 +' + fxAt + ' 時取得', p.fx ? null : false, p.fx ? NPC.epi : NPC.hama]);
      if (p.fx3) out.push(['第三詞綴', '有', null, '']);
    }
    
    try {
      var RN = W.__afkRunes, kd = RN && RN.kindOf ? RN.kindOf(d) : null, K = kd && RN.KINDS && RN.KINDS[kd];
      if (K) { var open = Array.isArray(it.sockets) ? it.sockets.length : (kd === 'weapon' ? (it.etch ? 1 : 0) + (it.etchD ? 1 : 0) : 0), fill = Array.isArray(it.sockets) ? it.sockets.filter(Boolean).length : 0;
        out.push(['符文孔', '開 ' + Math.min(open, K.max) + '／' + K.max + (open ? '・鑲 ' + fill : ''), open >= K.max, NPC.rune]); }
    } catch (e) {}
    
    if ((d.type === 'wpn' && !d.isArrow || d.type === 'arm' && CARVE_SLOT[d.slot])) {
      var c = it.afkCarve;
      out.push(['刻印', c && c.k ? (c.s ? '印記 Lv' + c.s + '／5' + (N(c.p) > 0 ? '・' + Math.min(5, Math.floor(N(c.p))) + ' 階' : '') : '刻印 Lv' + N(c.lv) + '／5') : '還沒刻', !!(c && c.s >= 5), NPC.carve]);
    }
    return out;
  };
  var block = function (it, d) {
    var rows = rowsOf(it, d); if (!rows || !rows.length) return '';
    var nx = rows.filter(function (r) { return r[2] === false && r[3]; })[0];
    var h = '<div class="afk-rp"><div class="afk-rp-h">強化進度</div>';
    rows.forEach(function (r) {
      h += '<div class="afk-rp-r' + (r[2] ? ' ok' : '') + '"><span>' + esc(r[0]) + '</span><b>' + (r[2] ? '✓ ' : '') + esc(r[1]) + '</b><i>' + esc(r[3]) + '</i></div>';
    });
    h += '<div class="afk-rp-n">' + (nx ? '下一步：' + esc(nx[0]) + ' → ' + esc(nx[3]) : '這件的強化都做滿了') + '</div></div>';
    return h;
  };
  var insert = function (html, it) {
    var d = it && it.id != null && typeof DB !== 'undefined' && DB.items[it.id];
    if (!d || it.id === '__afk_fx_peek' || html.indexOf('afk-rp') >= 0) return html;
    var b = block(it, d); if (!b) return html;
    var m = /<div class="afk-if-kind">[\s\S]*?<\/div>/.exec(html);
    
    if (!m && W.__afkInfoFix && !(T && T.enabled && !T.enabled('infofix'))) return html;
    return m ? html.slice(0, m.index + m[0].length) + b + html.slice(m.index + m[0].length) : b + html;
  };
  
  var mine = null;
  function hook() {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o === mine) return;
    var f = function (it) { var r = o.apply(this, arguments); if (typeof r !== 'string') return r; try { return insert(r, it); } catch (e) { return r; } };
    for (var k in o) { try { if (/^__afk/.test(k)) f[k] = o[k]; } catch (e) {} }
    f.__afkRelicProg = true; mine = f;
    W.buildItemDescHTML = f;
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  }
  hook();
  W.addEventListener('load', function () { setTimeout(hook, 0); setTimeout(hook, 2000); });
  var s = document.createElement('style'); s.id = 'afk-relicprog-style';
  s.textContent = '.afk-rp{margin:4px 0 6px;padding:4px 8px;border:1px solid #4b5563;background:#151a20;border-radius:3px;font-size:12px;line-height:1.55}'
    + '.afk-rp-h{color:#93c5fd;font-weight:700;margin-bottom:1px}'
    + '.afk-rp-r{display:grid;grid-template-columns:5.2em 1fr auto;gap:6px;align-items:baseline}'
    + '.afk-rp-r span{color:#cbd5e1}.afk-rp-r b{color:#fde68a;font-weight:600}.afk-rp-r i{font-style:normal;color:#8b9bb0;font-size:11px;text-align:right}'
    + '.afk-rp-r.ok b{color:#86efac}.afk-rp-n{margin-top:2px;color:#fcd34d}';
  (document.head || document.documentElement).appendChild(s);
  W.__afkRelicProg = { rows: function (it) { var d = it && DB.items[it.id]; return d ? rowsOf(it, d) : null; }, hook: hook };
})();

}catch(e){try{console.error("[pack] afk-relicprog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'itemrule', name: '物品視窗設永遠販賣／保留', group: '遊戲介面', def: true,
    desc: '點開背包物品，可以直接把這種物品（同名全部）設成自動販賣的「永遠販賣」或「永遠保留」' });
  var on = function () { try { return !T || !T.enabled || T.enabled('itemrule'); } catch (e) { return true; } };
  if (typeof W.openModal !== 'function' || typeof W.getAutoSellRules !== 'function' || typeof DB === 'undefined') { console.warn('[AFK-itemrule] 缺核心函式，停用'); return; }

  var P = function () { return (typeof player !== 'undefined' && player && Array.isArray(player.inv)) ? player : null; };
  var say = function (h) { try { logSys(h); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var rules = function () { try { return getAutoSellRules(); } catch (e) { return null; } };
  var ov = function (id) { var r = rules(); return (r && r.overrides && r.overrides[id]) || ''; };

  
  var noSellWhy = function (item) {
    var d = item && DB.items[item.id]; if (!d) return '找不到物品';
    if (d.wbRelic) return '世界王遺物不能販賣';
    if (d.noSell || d.noJunk || (W.__afkUnsellable && W.__afkUnsellable(item))) return '不能販賣的物品';
    if (d.doll || d.slot === 'doll') return '娃娃不能販賣';
    return '';
  };
  
  var census = function (id) {
    var p = P(), n = 0, good = 0, lock = 0;
    if (p) p.inv.forEach(function (i) {
      if (!i || i.id !== id) return;
      var c = Number(i.cnt) || 1; n += c;
      if (i.lock) { lock += c; return; }
      if ((Number(i.en) || 0) > 0 || i.bless || i.anc || i.attr || i.seteff) good += c;
    });
    return { n: n, good: good, lock: lock };
  };

  var persist = function () {
    var p = P(); if (!p) return;
    try { if (p.autoSellGlobal && typeof _saveGlobalAutoSellSettings === 'function') _saveGlobalAutoSellSettings(true); } catch (e) {}
    try { if (typeof applyAutoSellRules === 'function') applyAutoSellRules(); } catch (e) {}
    try { if (typeof _renderAutoSellBtn === 'function') _renderAutoSellBtn(); } catch (e) {}
    try { saveGame(); } catch (e) {}
    try { renderTabs(); } catch (e) {}
  };
  
  var clearJunkOf = function (id) {
    var p = P(); if (!p) return 0; var n = 0;
    if (p.junkPrefs) Object.keys(p.junkPrefs).forEach(function (k) { if (k.split('|')[0] === id) { delete p.junkPrefs[k]; n++; } });
    p.inv.forEach(function (i) { if (i && i.id === id && (i.junk || i._ruleJunk)) { i.junk = false; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; n++; } });
    return n;
  };

  var setRule = function (id, v) {
    var p = P(), r = rules(); if (!p || !r || !DB.items[id]) return false;
    if (typeof _asBackup !== 'undefined' && _asBackup) { say('<span class="text-amber-300">自動販賣規則視窗還開著，請先儲存或關掉再設定。</span>'); return false; }
    if (!r.overrides) r.overrides = {};
    var name = esc(DB.items[id].n || id);
    if (!v) { delete r.overrides[id]; say('<span class="text-slate-300">已取消「' + name + '」的自動販賣例外，改回照一般規則。</span>'); }
    else if (v === 'keep') { r.overrides[id] = 'keep'; clearJunkOf(id); say('<span class="text-emerald-300">「' + name + '」設成<b>永遠保留</b>：同名的都不會被自動賣出，原本的廢品標記也取消了。</span>'); }
    else { r.overrides[id] = 'sell'; say('<span class="text-amber-300">「' + name + '」設成<b>永遠販賣</b>：同名的（不論強化值、詞綴）都會在 ' + (Number(r.delaySec) || 60) + ' 秒後自動賣出，上鎖的不賣。</span>'); }
    persist();
    return true;
  };
  W.__afkItemRule = { set: setRule, get: ov, noSellWhy: noSellWhy, census: census };

  
  var BTN = 'flex:1;padding:7px 4px;border-radius:6px;font-weight:bold;font-size:14px;border:1px solid ';
  var draw = function (box, item) {
    var id = item.id, cur = ov(id), why = noSellWhy(item), p = P(), r = rules();
    var sellOn = cur === 'sell', keepOn = cur === 'keep';
    var h = '<div style="font-size:13px;color:#cbd5e1;margin-bottom:4px">自動販賣（同名全部）：'
      + (sellOn ? '<b style="color:#fca5a5">永遠販賣</b>' : keepOn ? '<b style="color:#86efac">永遠保留</b>' : '<span style="color:#94a3b8">照一般規則</span>') + '</div>'
      + '<div style="display:flex;gap:6px">'
      + '<button type="button" data-ir="sell"' + (why && !sellOn ? ' disabled title="' + esc(why) + '"' : '') + ' style="' + BTN + (sellOn ? '#f87171;background:#7f1d1d;color:#fee2e2' : '#9a3412;background:#431407;color:#fed7aa') + (why && !sellOn ? ';opacity:.45;cursor:not-allowed' : '') + '">' + (sellOn ? '✓ 永遠販賣（點取消）' : '永遠販賣') + '</button>'
      + '<button type="button" data-ir="keep" style="' + BTN + (keepOn ? '#4ade80;background:#14532d;color:#dcfce7' : '#166534;background:#052e16;color:#bbf7d0') + '">' + (keepOn ? '✓ 永遠保留（點取消）' : '永遠保留') + '</button>'
      + '</div>';
    if (why && !sellOn) h += '<div style="font-size:12px;color:#94a3b8;margin-top:3px">' + esc(why) + '。</div>';
    if (p && p.autoSellOn === false && sellOn) h += '<div style="font-size:12px;color:#fbbf24;margin-top:3px">自動販賣目前關著，要打開才會自動賣。<button type="button" data-ir="open" style="text-decoration:underline;color:#fde68a">自動販賣規則</button></div>';
    box.innerHTML = h;
    box._armed = 0;
    
    box.querySelectorAll('[data-ir=sell],[data-ir=keep]').forEach(function (b) {
      var k = b.getAttribute('data-ir'), sel = (k === 'sell' && sellOn) || (k === 'keep' && keepOn);
      var bg = k === 'sell' ? (sel ? '#7f1d1d' : '#431407') : (sel ? '#14532d' : '#052e16'), bd = k === 'sell' ? (sel ? '#f87171' : '#9a3412') : (sel ? '#4ade80' : '#166534');
      b.style.setProperty('background', bg, 'important'); b.style.setProperty('border-color', bd, 'important'); b.style.setProperty('color', k === 'sell' ? '#fee2e2' : '#dcfce7', 'important');
    });
  };
  var confirmSell = function (btn, item) {
    var c = census(item.id), r = rules(), sec = (r && Number(r.delaySec)) || 60;
    var dd = DB.items[item.id] || {}, kind = dd.relic ? '遺物' : dd.legend ? '傳說裝備' : item.bnd ? '綁定物品' : '';
    var t = (kind ? '這是' + kind + '！' : '') + '再按一次確認：背包 ' + c.n + ' 個' + (c.good ? '（其中 ' + c.good + ' 個有強化／祝福／屬性／遠古／套裝，也會賣）' : '') + (c.lock ? '，上鎖 ' + c.lock + ' 個不賣' : '') + '，' + sec + ' 秒後賣出';
    btn.textContent = t; btn.style.fontSize = '12px'; btn.style.setProperty('background', '#b91c1c', 'important'); btn.style.setProperty('color', '#fff', 'important');
  };

  var install = function () {
    var o = W.openModal; if (o.__afkItemRule) return;
    var f = function (item, isEq) {
      var res = o.apply(this, arguments);
      try {
        if (!on() || isEq || !item || !DB.items[item.id]) return res;
        var p = P(); if (!p || !p.inv.some(function (x) { return x && x.uid === item.uid; })) return res;
        var act = document.getElementById('modal-actions'); if (!act || act.querySelector('#afk-itemrule')) return res;
        var box = document.createElement('div'); box.id = 'afk-itemrule'; box.className = 'col-span-2 w-full mt-2';
        box.style.cssText = 'border:1px solid #475569;border-radius:8px;padding:6px 8px;background:#0f172acc';
        act.appendChild(box); draw(box, item);
        box.addEventListener('click', function (ev) {
          var b = ev.target.closest('[data-ir]'); if (!b || b.disabled) return;
          ev.stopPropagation();
          var k = b.getAttribute('data-ir'), cur = ov(item.id);
          if (k === 'open') { try { closeModal(); } catch (e) {} try { openAutoSellRules(); } catch (e) {} return; }
          if (k === 'keep') { setRule(item.id, cur === 'keep' ? '' : 'keep'); }
          else if (cur === 'sell') setRule(item.id, '');
          else if (box._armed && Date.now() - box._armed < 6000) setRule(item.id, 'sell');
          else { box._armed = Date.now(); confirmSell(b, item); return; }
          draw(box, item);
          
          try { var dsc = document.getElementById('modal-item-desc'), tg = dsc && dsc.querySelector('[data-afk-ir]'), v2 = ov(item.id);
            if (tg && !v2) tg.remove(); else if (tg) tg.innerHTML = TAGS[v2]; else if (dsc && v2) dsc.insertAdjacentHTML('afterbegin', '<div data-afk-ir style="margin-bottom:2px">' + TAGS[v2] + '</div>'); } catch (e) {}
          
          try { var cb = act.querySelector('input[type=checkbox][onchange^="toggleJunk"]'), it = P().inv.find(function (x) { return x.uid === item.uid; }); if (cb && it) cb.checked = !!(it.junk && !it.lock); } catch (e) {}
        });
      } catch (e) { console.warn('[AFK-itemrule] modal', e); }
      return res;
    };
    Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    f.__afkItemRule = true; W.openModal = f;
  };
  install();

  
  var keepClear = function () {
    var p = P(), r = rules(); if (!p || !r || !r.overrides || !on()) return;
    p.inv.forEach(function (i) { if (i && i.junk && r.overrides[i.id] === 'keep') { i.junk = false; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; } });
  };
  if (typeof W.autoSellJunk === 'function') {
    var oASJ = W.autoSellJunk;
    W.autoSellJunk = function () { try { keepClear(); } catch (e) {} return oASJ.apply(this, arguments); };
  }
  if (typeof W.toggleJunk === 'function') {
    var oTJ = W.toggleJunk;
    W.toggleJunk = function (uid) {
      try {
        var p = P(), it = p && p.inv.find(function (x) { return x && x.uid === uid; });
        if (on() && it && !it.junk && ov(it.id) === 'keep') {
          say('<span class="text-emerald-300">「' + esc(DB.items[it.id].n || it.id) + '」設了永遠保留，不能標成廢品（要賣請先取消永遠保留）。</span>');
          var cb = document.querySelector('#modal-actions input[type=checkbox][onchange^="toggleJunk"]'); if (cb) cb.checked = false;
          return;
        }
      } catch (e) {}
      return oTJ.apply(this, arguments);
    };
  }

  
  var TAGS = { sell: '<span style="color:#fca5a5;border:1px solid #f87171;border-radius:4px;padding:0 5px;font-size:12px;font-weight:bold">永遠販賣</span>',
    keep: '<span style="color:#86efac;border:1px solid #4ade80;border-radius:4px;padding:0 5px;font-size:12px;font-weight:bold">永遠保留</span>' };
  var tagHook = function () {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkItemRuleTag) return;
    var f = function (item) {
      var s = o.apply(this, arguments);
      try { var v = on() && item && item.id && ov(item.id); if (v && TAGS[v] && typeof s === 'string' && s.indexOf('data-afk-ir') < 0) s = '<div data-afk-ir style="margin-bottom:2px">' + TAGS[v] + '</div>' + s; } catch (e) {}
      return s;
    };
    Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; });
    f.__afkItemRuleTag = true; W.buildItemDescHTML = f; try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  };
  tagHook();
  try { W.addEventListener('load', function () { setTimeout(function () { tagHook(); install(); }, 4500); }); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-itemrule.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES, ID = 'noviceguide';
  if (T && T.register) T.register({ id: ID, name: '新手指引（下一步＋地圖等級）', group: '資訊顯示',
    desc: 'Lv60 以下或還沒轉生時，冒險頁顯示「📍 下一步」（任務、一轉之路、藥水）；地圖選單標出怪物平均等級，太難的圖加 ⚠' });
  var on = function () { return !T || !T.enabled || T.enabled(ID); };
  var LV_MAX = 60, HARD = 10;
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var N = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var curMap = function () { try { return mapState.current; } catch (e) { return ''; } };

  
  var avgCache = {}, maxCache = {};
  var mapMax = function (v) {   
    if (v in maxCache) return maxCache[v];
    var r = 0;
    try { (DB.maps[v] || []).forEach(function (id) { var m = DB.mobs[id]; if (m && typeof m.lv === 'number' && !m.boss && !m.noAttack && !m.afkWe && m.lv > r) r = m.lv; }); } catch (e) {}
    return (maxCache[v] = r);
  };
  var mapAvg = function (v) {
    if (v in avgCache) return avgCache[v];
    var r = 0;
    try {
      var L = DB.maps[v];
      if (Array.isArray(L) && !/^town_/.test(v)) {
        var lv = L.map(function (id) { return DB.mobs[id]; }).filter(function (m) { return m && typeof m.lv === 'number' && !m.boss && !m.noAttack && !m.afkWe; }).map(function (m) { return m.lv; });
        if (lv.length) r = Math.round(lv.reduce(function (a, b) { return a + b; }, 0) / lv.length);
      }
    } catch (e) {}
    return (avgCache[v] = r);
  };
  var tooHard = function (p, a) { return p && a && N(p.lv) < LV_MAX && a - N(p.lv) >= HARD; };

  var labelOptions = function () {
    var sel = document.getElementById('map-select'); if (!sel) return;
    var p = P(), show = on();
    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i], a = show ? mapAvg(o.value) : 0;
      if (!a) { if (o.hasAttribute('label')) o.removeAttribute('label'); continue; }
      var t = (tooHard(p, a) ? '⚠ ' : '') + o.textContent.trim() + ' · Lv' + a;
      if (o.label !== t) o.label = t;
    }
  };
  if (typeof W.populateMapSelect === 'function' && !W.populateMapSelect.__afkNov) {
    var oPop = W.populateMapSelect;
    W.populateMapSelect = function () { var r = oPop.apply(this, arguments); try { labelOptions(); } catch (e) {} return r; };
    W.populateMapSelect.__afkNov = true;
    try { (0, eval)('populateMapSelect = window.populateMapSelect'); } catch (e) {}
  }

  
  var regionOf = function (v) { try { return mapRegionOf(v); } catch (e) { return ''; } };
  var suggestMap = function (p) {
    if (typeof MAP_REGIONS === 'undefined' || typeof regionMapList !== 'function') return null;
    
    var lim = Math.max(3, N(p.lv) - 8), here = regionOf(curMap()), best = null;
    MAP_REGIONS.forEach(function (reg) {
      var list; try { list = regionMapList(reg.key); } catch (e) { return; }
      (list || []).forEach(function (m) {
        if (!m || !m.v || /^town_/.test(m.v) || (m.classicHide && p.classicMode)) return;
        try { if (typeof mapOptDisabled === 'function' && mapOptDisabled(m)) return; } catch (e) { return; }
        var a = mapAvg(m.v); if (!a || a > lim || mapMax(m.v) > N(p.lv) + 8) return;
        var score = a * 10 + (reg.key === here ? 5 : 0);
        if (!best || score > best.score) best = { v: m.v, t: m.t || m.v, a: a, score: score, reg: reg.label };
      });
    });
    return best;
  };

  
  var findNpc = function (giver) {
    if (!giver) return null;
    var name = String(giver).split(/\s+/).pop(), hit = null;
    try {
      Object.keys(DB.towns || {}).forEach(function (t) {
        if (hit) return;
        (DB.towns[t].npcs || []).forEach(function (n) { if (!hit && n && n.n === name) hit = { id: n.id, town: t }; });
      });
    } catch (e) {}
    return hit;
  };
  
  var mapIdOf = function (txt) {
    if (!txt || typeof MAP_REGIONS === 'undefined') return null;
    var names = String(txt).split(/[、，,；;（）()]/).map(function (x) { return x.trim(); }).filter(Boolean), hit = null;
    names.some(function (nm) {
      MAP_REGIONS.some(function (reg) {
        var list; try { list = regionMapList(reg.key); } catch (e) { list = reg.maps || []; }
        return (list || []).some(function (m) {
          if (!m || m.t !== nm || /^town_/.test(m.v)) return false;
          try { if (typeof mapOptDisabled === 'function' && mapOptDisabled(m)) return false; } catch (e) { return false; }
          hit = m.v; return true;
        });
      });
      return !!hit;
    });
    return hit;
  };
  
  var leftOf = function (c) {
    var pr = c.prog || [], per = c.per || [];
    if (per.length && per.length === pr.length) return per.filter(function (x, i) { return pr[i] && N(pr[i].h) < N(pr[i].need); });
    return null;
  };
  var targetOf = function (p, c) {
    if (c.s === 'active') {
      var lf = leftOf(c);
      var m = mapIdOf(lf ? lf.map(function (x) { return x.map; }).filter(Boolean).join('、') : c.map || ((c.per || []).map(function (x) { return x.map; }).filter(Boolean)[0]));
      if (m) return { id: '', town: m };
      if (c.kind === 'nov') return null;   
    }
    if (c.kind === 'nov') return { id: 'npc_afk_novice', town: 'town_talking' };
    var g = findNpc(c.giver);
    if (g) return g;
    return p.classicMode ? null : { id: 'npc_afk_storyteller', town: 'town_sherine' };
  };
  var goTo = function (v, npc) {
    var p = P(); if (!p) return;
    if (p.dead) { try { if (typeof revive === 'function') revive(); } catch (e) {} if (p.dead) return; }   
    try {
      if (curMap() !== v) {
        if (typeof setMapSelectors === 'function') setMapSelectors(v);
        var sel = document.getElementById('map-select'); if (sel) sel.value = v;
        if (typeof changeMap === 'function') changeMap();
      }
      if (npc && curMap() === v && typeof interactNPC === 'function') setTimeout(function () { try { interactNPC(npc, v); } catch (e) {} }, 50);
    } catch (e) { console.warn('[AFK-novice-guide]', e); }
  };

  
  var CSS = '#afk-nov{margin:6px 10px 0;padding:6px 10px;border:1px solid #b08a4a;border-radius:8px;background:rgba(60,42,18,.55);color:#f4e3bf;font-size:13px;line-height:1.5}'
    + '#afk-nov .nv-r{display:flex;align-items:center;gap:8px}#afk-nov .nv-t{flex:1;min-width:0}'
    + '#afk-nov b{color:#ffd88a}#afk-nov .nv-w{color:#fca5a5}'
    + '#afk-nov button{flex:none;padding:2px 10px;border:1px solid #e0ad62;border-radius:6px;background:linear-gradient(180deg,#8a5f32,#4a3220);color:#fff4d6;font-weight:700;font-size:12px;cursor:pointer}'
    + '#afk-nov .nv-x{background:none;border:none;color:#a8936c;padding:0 2px;font-size:14px}';
  var hidden = false, lastKey = '';
  var stepText = function (p, c) {
    var w = c.kind === 'nov' ? '說話之島 新手指導員 莉娜' : (c.giver || '');
    if (c.s === 'ready') return '✅ 交任務「<b>' + esc(c.title) + '</b>」：' + esc(w);
    if (c.s === 'active' && leftOf(c)) {
      var lf = leftOf(c);
      return '📍 進行中「<b>' + esc(c.title) + '</b>」還缺：' + lf.map(function (x) { return esc(x.n) + (x.map ? '（' + esc(x.map) + '）' : ''); }).join('、');
    }
    if (c.s === 'active') { var m = c.map || ((c.per || []).map(function (x) { return x.map; }).filter(Boolean)[0]) || ''; var pg = (c.prog || []).filter(function (x) { return x && x.need; }).map(function (x) { return Math.min(N(x.h), N(x.need)) + '/' + x.need; }).join('、'); return '📍 進行中「<b>' + esc(c.title) + '</b>」' + (pg ? ' ' + pg : '') + (m ? '：' + esc(m) : ''); }
    if (c.s === 'new') return '📍 接任務「<b>' + esc(c.title) + '</b>」：' + esc(w);
    return '📍 Lv' + c.lv + ' 可以接「<b>' + esc(c.title) + '</b>」（' + esc(w) + '）';
  };
  
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var tipKey = function () { try { return 'afk_novtip_sw_' + (typeof currentSlot !== 'undefined' ? currentSlot : ''); } catch (e) { return 'afk_novtip_sw_'; } };
  var rebirthStep = function (p) {
    if (p.classicMode || N(p.rebirth) > 0) return null;
    if (N(p.lv) >= 40 && N(p.lv) < 80 && !p.sherineWorld && !p.sherineMad && !p.sherineDream) {
      var off = false; try { off = localStorage.getItem(tipKey()) === '1'; } catch (e) {}
      if (!off) return { t: '🙏 Lv40 可以開「席琳的世界」：經驗、金幣 ×5，怪物也變強（席琳神殿 席琳祈禱）', go: 'town_sherine', npc: 'npc_sherine', tip: 1 };
    }
    if (N(p.lv) < 80) return null;
    if (!(p.sherineDream && p.sherineMad)) return { t: '🌙 Lv80 可以開「席琳夢域鏡」（一轉要在這裡挑戰席琳）：席琳神殿 席琳祈禱', go: 'town_sherine', npc: 'npc_sherine' };
    if (N(p.lv) < 100) return null;
    if (!(p.afkFinal && !p.afkFinal.pending)) return { t: '⚰️ 一轉：挑戰死亡女神 席琳（勝負都算）：席琳神殿', go: 'town_sherine', npc: 'npc_afk_goddess' };
    var mw = W.__afkMatWh, got = TS.filter(function (id) {
      if ((p.inv || []).some(function (i) { return i && i.id === id; })) return true;
      try { return !!(mw && mw.on && mw.on() && mw.wh(id) > 0); } catch (e) { return false; }
    }).length;
    if (got < TS.length) return { t: '⚰️ 一轉：時空材料 ' + got + '/' + TS.length + '，時空裂痕入口「暗夢星迴」頭目必掉一種', go: 'town_rift' };
    return { t: '⚰️ 一轉：條件都齊了，去時空裂痕入口進「冥王域」', go: 'town_rift' };
  };

  var render = function () {
    var bv = document.getElementById('battle-view'); if (!bv || !bv.parentNode) return;
    var el = document.getElementById('afk-nov'), p = P();
    var want = p && on() && !hidden && (N(p.lv) < LV_MAX || N(p.rebirth) === 0);
    var html = '', step = null, sug = null;
    if (want) {
      try { step = (W.__afkQuestHub && W.__afkQuestHub.nextSteps(p) || [])[0] || null; } catch (e) { step = null; }
      var a = mapAvg(curMap());
      var easy = a && !/^town_/.test(curMap()) && N(p.lv) - a >= HARD && N(p.lv) < LV_MAX;
      if (tooHard(p, a) || easy) sug = suggestMap(p);
      if (easy && sug && sug.a - a < 5) sug = null;   
      if (step) {
        var tg = step.s === 'lv' ? null : targetOf(p, step);
        html += '<div class="nv-r"><span class="nv-t">' + stepText(p, step) + '</span>'
          + (tg ? '<button type="button" data-go="' + esc(tg.town) + '" data-npc="' + esc(tg.id) + '">前往</button>' : '')
          + '<button type="button" class="nv-x" data-x="1" title="這次先不顯示（🎚️ 介面可整個關掉）">✕</button></div>';
      }
      var rb = null; try { rb = rebirthStep(p); } catch (e) {}
      if (rb) html += '<div class="nv-r"><span class="nv-t">' + esc(rb.t) + '</span><button type="button" data-go="' + esc(rb.go) + '" data-npc="' + esc(rb.npc || '') + '">前往</button>'
        + (rb.tip ? '<button type="button" class="nv-x" data-tip="1" title="不再提醒">✕</button>' : '') + '</div>';
      var dh = deathsHere();
      if (dh >= 2 && !tooHard(p, a)) {
        var sg2 = suggestMap(p); if (sg2 && sg2.v === curMap()) sg2 = null;
        html += '<div class="nv-r"><span class="nv-t nv-w">⚠ 10 分鐘內在這裡倒下 ' + dh + ' 次' + (sg2 ? '，建議先去 <b>' + esc(sg2.reg) + ' ' + esc(sg2.t) + '</b>（Lv' + sg2.a + '）' : '，先換低一點的圖或補裝備') + '</span>'
          + (sg2 ? '<button type="button" data-go="' + esc(sg2.v) + '">前往</button>' : '') + '</div>';
      }
      if (tooHard(p, a)) {
        html += '<div class="nv-r"><span class="nv-t nv-w">⚠ 這裡怪物平均 Lv' + a + (sug ? '，建議先去 <b>' + esc(sug.reg) + ' ' + esc(sug.t) + '</b>（Lv' + sug.a + '）' : '') + '</span>'
          + (sug ? '<button type="button" data-go="' + esc(sug.v) + '">前往</button>' : '') + '</div>';
      }
      
      var potId = (p.config && p.config.setPot) || 'potion_heal', potN = 0, autoBuy = false;
      try { (p.inv || []).forEach(function (i) { if (i && i.id === potId) potN += N(i.cnt || 1); }); } catch (e) {}
      try { var cb = document.getElementById('set-auto-buy-pot'); autoBuy = cb ? cb.checked : !!(p.config && p.config.setAutoBuyPot); } catch (e) {}
      if (!autoBuy && potN < 30 && DB.items[potId]) {
        html += '<div class="nv-r"><span class="nv-t nv-w">⚠ ' + esc(DB.items[potId].n) + '剩 ' + potN + ' 瓶，用完會一直倒下</span>'
          + '<button type="button" data-pot="1" title="技能設定裡的「藥水不足自動買至100」">自動補到 100</button></div>';
      }
      if (easy && sug) {
        html += '<div class="nv-r"><span class="nv-t">💡 這裡怪物平均 Lv' + a + '，去 <b>' + esc(sug.reg) + ' ' + esc(sug.t) + '</b>（Lv' + sug.a + '）升得更快</span>'
          + '<button type="button" data-go="' + esc(sug.v) + '">前往</button></div>';
      }
    }
    if (!html) { if (el) el.remove(); lastKey = ''; return; }
    if (!document.getElementById('afk-nov-css')) { var st = document.createElement('style'); st.id = 'afk-nov-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!el) {
      el = document.createElement('div'); el.id = 'afk-nov';
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.x) { hidden = true; render(); return; }
        if (b.dataset.tip) { try { localStorage.setItem(tipKey(), '1'); } catch (e) {} render(); return; }
        if (b.dataset.pot) {
          try {
            var cb = document.getElementById('set-auto-buy-pot'); if (cb) { cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); }
            var pp = P(); if (pp && pp.config) pp.config.setAutoBuyPot = true;
            if (typeof logSys === 'function') logSys('<span class="text-amber-300">已開啟「藥水不足自動買至100」（技能設定可以關）。</span>');
            if (typeof saveGame === 'function') saveGame();
          } catch (e) {}
          render(); return;
        }
        if (b.dataset.go) goTo(b.dataset.go, b.dataset.npc || null);
        setTimeout(render, 300);
      });
    }
    if (el.parentNode !== bv.parentNode || el.nextSibling !== bv) bv.parentNode.insertBefore(el, bv);
    if (html !== lastKey) { el.innerHTML = html; lastKey = html; }
  };

  
  
  var seenUid = { p: null, set: null };
  var autoEquip = function (p) {
    var inv = p.inv || [], cur = {};
    inv.forEach(function (i) { if (i && i.uid != null && (i.id === 'afk_scarab' || /^afk_qw(40|60)_/.test(i.id))) cur[i.uid] = i; });
    if (seenUid.p !== p) { seenUid.p = p; seenUid.set = cur; return; }
    var fresh = Object.keys(cur).filter(function (u) { return !seenUid.set[u]; });
    seenUid.set = cur;
    fresh.forEach(function (u) {
      var it = cur[u], d = DB.items[it.id]; if (!d || typeof equipItem !== 'function') return;
      var eq = p.eq || {}, ok = false;
      if (it.id === 'afk_scarab') ok = !eq.holy;
      else { var w = eq.wpn, cap = /^afk_qw60_/.test(it.id) ? 60 : 40; ok = N(p.lv) <= cap && (!w || (!/^afk_qw60_/.test(w.id) && N(w.en) < 7)); }
      if (!ok) return;
      try { equipItem(it); } catch (e) {}   
    });
  };

  
  var deaths = [], wasDead = false;
  var trackDeath = function (p) {
    var d = !!(p.dead || N(p.hp) <= 0);
    if (d && !wasDead) deaths.push({ t: Date.now(), m: curMap() });
    wasDead = d;
    var now = Date.now(); deaths = deaths.filter(function (x) { return now - x.t < 600000; });
  };
  var deathsHere = function () { var m = curMap(); return deaths.filter(function (x) { return x.m === m; }).length; };

  
  var lastP = null;
  setInterval(function () {
    try {
      var p = P();
      if (p !== lastP) { lastP = p; hidden = false; deaths = []; wasDead = false; }
      if (p) trackDeath(p);
      if (typeof state !== 'undefined' && state && state.ff) return;
      if (p && on() && N(p.lv) < LV_MAX) autoEquip(p);
      render(); labelOptions();
    } catch (e) {}
  }, 2000);

  
  if (typeof W.updateCreateUI === 'function' && !W.updateCreateUI.__afkNov) {
    var oUp = W.updateCreateUI;
    W.updateCreateUI = function () {
      var r = oUp.apply(this, arguments);
      try {
        var hint = document.getElementById('creation-name-hint'), pts = document.getElementById('creation-pts');
        var left = pts ? parseInt(pts.innerText, 10) : 0;
        if (pts) pts.title = '剩餘能力點數';
        if (hint && !hint.textContent && left > 0) hint.textContent = '還有 ' + left + ' 點能力值沒分配（每項最高 20）';
      } catch (e) {}
      return r;
    };
    W.updateCreateUI.__afkNov = true;
    try { (0, eval)('updateCreateUI = window.updateCreateUI'); } catch (e) {}
  }

  W.__afkNoviceGuide = { render: render, mapAvg: mapAvg, suggestMap: suggestMap, labelOptions: labelOptions };
  console.log('[AFK-novice-guide] 已啟用：新手下一步＋地圖等級');
})();

}catch(e){try{console.error("[pack] afk-novice-guide.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, BAN = { '旅人': 1 };
  var clean = function (v) { return typeof W.cleanRoleName === 'function' ? W.cleanRoleName(String(v || '')) : String(v || '').replace(/[<>&"']/g, '').trim(); };
  var bad = function (n) { n = clean(n).replace(/\s+/g, ''); return !n || !!BAN[n]; };
  var why = function (raw) { var n = clean(raw); if (!n) return '請輸入角色名稱'; if (n.length > 12) return '角色名稱最多 12 個字'; if (bad(n)) return '不能使用「旅人」當角色名稱'; return ''; };

  
  var r0 = W.readCreationName;
  if (typeof r0 === 'function') W.readCreationName = function () {
    var out = r0.apply(this, arguments), input = document.getElementById('creation-name');
    if (out && bad(out)) { var m = '不能使用「旅人」當角色名稱'; if (input) input.setCustomValidity(m); var h = document.getElementById('creation-name-hint'); if (h) h.textContent = m; return ''; }
    return out;
  };
  
  var c0 = W.confirmEditName;
  if (typeof c0 === 'function') W.confirmEditName = function () {
    var input = document.getElementById('name-edit-input');
    if (input && bad(input.value) && clean(input.value)) { input.setCustomValidity('不能使用「旅人」當角色名稱'); input.reportValidity(); return false; }
    return c0.apply(this, arguments);
  };

  
  var box = null;
  var P = function () { try { return (typeof player !== 'undefined' && player && player.cls) ? player : null; } catch (e) { return null; } };
  var inGame = function () { var g = document.getElementById('game-screen'); return !!(g && !g.classList.contains('hidden')); };
  function open() {
    if (box) return;
    box = document.createElement('div');
    box.id = 'afk-namegate';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(6,4,10,.82);display:flex;align-items:center;justify-content:center;padding:16px';
    box.innerHTML = '<form style="background:#1c1824;border:1px solid #6b5a3a;border-radius:10px;padding:18px 20px;width:min(360px,100%);color:#e8e2d4;box-shadow:0 10px 40px rgba(0,0,0,.6)">'
      + '<div style="font-size:17px;font-weight:700;color:#fcd34d;margin-bottom:6px">請為角色取名</div>'
      + '<div style="font-size:13px;color:#a8a0b4;margin-bottom:12px">排行、旅人頻道、寄賣攤都會顯示這個名字。最多 12 個字，不能使用「旅人」。</div>'
      + '<input id="afk-namegate-in" maxlength="12" autocomplete="off" style="width:100%;box-sizing:border-box;padding:8px 10px;font-size:15px;background:#2c2836;color:#fff;border:1px solid #6b5a3a;border-radius:6px">'
      + '<div id="afk-namegate-msg" aria-live="polite" style="min-height:18px;font-size:12.5px;color:#fca5a5;margin-top:6px"></div>'
      + '<button type="submit" style="margin-top:8px;width:100%;padding:8px;font-size:15px;font-weight:700;background:#7c5a1e;color:#fff;border:0;border-radius:6px;cursor:pointer">確定</button></form>';
    document.body.appendChild(box);
    var inp = box.querySelector('input'), msg = box.querySelector('#afk-namegate-msg');
    var cur = P(); if (cur && cur.name && !bad(cur.name)) inp.value = cur.name;
    inp.oninput = function () { msg.textContent = ''; };
    box.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      var p = P(), m = why(inp.value); if (m) { msg.textContent = m; inp.focus(); return; }
      if (!p) return;
      p.name = clean(inp.value);
      try { if (typeof W.updateUI === 'function') W.updateUI(); } catch (x) {}
      try { if (typeof W.saveGame === 'function') W.saveGame(); } catch (x) {}
      close();
    };
    setTimeout(function () { try { inp.focus(); } catch (x) {} }, 50);
  }
  function close() { if (box) { box.remove(); box = null; } }
  function check() {
    var p = P();
    if (p && inGame() && bad(p.name)) open();
    else if (box && (!p || !inGame() || !bad(p.name))) close();
  }
  setInterval(check, 1500);
  W.__afkNameGate = { bad: bad, check: check };
})();

}catch(e){try{console.error("[pack] afk-namegate.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var depth = 0, buf = null, blocked = null;
  var DROP = /掉|獲得|得到|留下|拿到|撿到|給你/;
  var rebind = function (n) { try { (0, eval)(n + ' = window.' + n); } catch (e) {} };
  var wrapLog = function () {
    var o = W.logSys; if (typeof o !== 'function' || o.__dlg) return;
    var f = function () { if (depth > 0 && buf) { buf.push([this, arguments, o]); return; } return o.apply(this, arguments); };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.logSys = f; rebind('logSys');
  };
  var wrapGain = function () {
    var o = W.gainItem; if (typeof o !== 'function' || o.__dlg) return;
    var f = function (id) {
      var r = o.apply(this, arguments);
      try { if (depth > 0 && blocked && !r && typeof id === 'string' && DB.items[id] && DB.items[id].n) blocked[DB.items[id].n] = 1; } catch (e) {}
      return r;
    };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.gainItem = f; rebind('gainItem');
  };
  var flush = function (list, bl) {
    var names = Object.keys(bl).filter(function (n) { return n.length >= 2; });
    list.forEach(function (e) {
      try {
        if (names.length) { var t = String(e[1][0] == null ? '' : e[1][0]); if (DROP.test(t) && names.some(function (n) { return t.indexOf(n) >= 0; })) { if (W.__afkDropLogTap) try { W.__afkDropLogTap(t, false); } catch (x3) {} return; } }
        if (W.__afkDropLogTap) try { W.__afkDropLogTap(e[1][0], true); } catch (x2) {}   
        e[2].apply(e[0], e[1]);
      } catch (x) {}
    });
  };
  var wrapKill = function () {
    var o = W.killMob; if (typeof o !== 'function' || o.__dlg) return;
    var f = function () {
      if (depth > 0) return o.apply(this, arguments);
      depth = 1; buf = []; blocked = {};
      try { return o.apply(this, arguments); }
      finally { var l = buf, b = blocked; depth = 0; buf = null; blocked = null; flush(l, b); }
    };
    f.__dlg = 1; Object.keys(o).forEach(function (k) { if (!(k in f)) f[k] = o[k]; }); W.killMob = f; rebind('killMob');
  };
  var all = function () { wrapLog(); wrapGain(); wrapKill(); };
  var start = function () { setTimeout(all, 500); setInterval(all, 3000); };
  if (document.readyState === 'complete') start(); else W.addEventListener('load', start);
})();

}catch(e){try{console.error("[pack] afk-droplog-guard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'infofix', name: '遺物說明整理', desc: '遺物說明最上面標出種類與階段；世界王遺物顯示魄魂等級與隨機附加效果；重複的特效只列一次。只改文字，不改數值。', group: '遊戲介面' });
  var on = function () { return !T || !T.enabled || T.enabled('infofix'); };
  var N = function (v) { return Number(v) || 0; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SLOT = { wpn: '武器', arm: '防具', acc: '飾品' };

  function kindOf(id, d) {
    var base = String(id).split('~')[0];
    if (d.wbRelic) return d.gxRelic || /^relic_wbx_/.test(base) ? '世界王遺物（異界）' : '世界王遺物';
    if (/^dimr_/.test(base)) return '次元遺物';
    if (/^relic_boss_/.test(base)) return '王者遺物';
    if (/^relic_echo_/.test(base)) return '回響遺物';
    if (/^relic_fill_/.test(base)) return '補齊遺物';
    if (d.relic || d.relicBase || /^relic_/.test(base)) return '遺物';
    return '';
  }
  function badge(it, d) {
    var k = kindOf(it.id, d); if (!k) return '';
    var bits = [k];
    if (SLOT[d.type]) bits.push(SLOT[d.type]);
    var RD = W.__afkRelicData, p = null;
    try { p = RD && RD.parseId ? RD.parseId(it.id) : null; } catch (e) {}
    if (p && p.n > 0) bits.push('合成 +' + p.n);
    if (p && p.asc != null) bits.push('昇華支配 +' + p.asc);
    if (p && p.evo != null && p.asc === 5) bits.push('至高的支配');
    if (d.wbRelic) bits.push('魄魂 +' + Math.max(0, Math.min(5, Math.floor(N(it.wbLv)))));
    var tags = [];
    if (it.bnd) tags.push('綁定');
    if (d.noTrade) tags.push('不能交易');
    return '<div class="afk-if-kind"><b>' + esc(bits.join(' · ')) + '</b>' + (tags.length ? '<span>' + esc(tags.join('・')) + '</span>' : '') + '</div>';
  }
  function wbBlock(it) {
    var WB = W.__afkWbRelic; if (!WB) return '';
    var lv = Math.max(0, Math.min(5, Math.floor(N(it.wbLv))));
    var rows = [];
    rows.push(lv > 0 ? '目前魄魂 +' + lv + '：所有傷害 +' + (lv * 6) + '%，帶 ★ 的數字 ×' + (1 + 0.08 * lv).toFixed(2) + (lv >= 5 ? '；〔+5〕效果已解開' : '') : '目前魄魂 +0：還沒升級');
    var rnd = (it.wbRand || []).map(function (i) { return WB.RAND && WB.RAND[i]; }).filter(Boolean);
    rows.push(rnd.length ? '隨機附加效果：' + rnd.join('、') : '隨機附加效果：第一次裝備時抽 3 個');
    return '<div class="afk-if-wb">' + rows.map(function (r) { return '<div>' + esc(r) + '</div>'; }).join('') + '</div>';
  }
  var ROUTE = '請至燃柳村找哈瑪大師強化；一般強化卷軸不適用。';
  function fix(html, it) {
    var d = it && it.id != null && typeof DB !== 'undefined' && DB.items[it.id];
    if (!d || it.id === '__afk_fx_peek' || html.indexOf('afk-if-') >= 0) return html;   
    var relicish = !!kindOf(it.id, d);
    
    html = html.replace(/<span class="text-blue-300">防禦：\s*-0<\/span>\s*\/\s*/g, '').replace(/<span class="text-blue-300">防禦：\s*-0<\/span>(<br>)?/g, '').replace(/防禦：\s*-0\s*\/\s*/g, '');
    
    html = html.replace(/(<span class="text-slate-400">適用職業：<\/span>)((?:<img [^>]*class="class-eq-icon"[^>]*>)+)/, function (all, lab, imgs) {
      var names = []; imgs.replace(/alt="([^"]+)"/g, function (_, n) { names.push(n); return _; });
      if (names.length >= 8) return lab + '<span class="afk-if-cls">全職業</span>';
      return lab + '<span class="afk-if-cls">' + esc(names.join('、')) + '</span>';   
    });
    if (!relicish) return html;
    
    html = html.replace(/^(<span class="text-slate-300">)?【(?:世界王)?遺物】/, '$1');
    
    var red = /<span class="text-rose-300 font-bold">特效：([\s\S]*?)<\/span>/.exec(html);
    if (red && d.relicBase) {
      var redTxt = red[1].replace(/<[^>]+>/g, '');
      html = html.replace(/<span class="text-amber-200">・([^<]*)<\/span><br>/g, function (all, t) {
        var key = (/^[^\s0-9（(：:%〔]{2,}/.exec(t) || [''])[0];
        return key && redTxt.indexOf(key) >= 0 ? '' : all;
      });
    }
    if (d.wbRelic) {
      
      html = html.replace(/[　\s]*([①②③④⑤⑥⑦⑧])/g, '<br>$1').replace(/[　\s]*(〔\+5〕)/g, '<br>$1').replace(/(用(?:魄魂|[^。　]{1,12}的魂晶)升級)/, '<br>$1');
      var cut = html.indexOf('<span class="text-orange-300">');
      var block = wbBlock(it);
      html = cut > 0 ? html.slice(0, cut) + block + html.slice(cut) : html + block;
      html = html.split(ROUTE).join('世界王遺物不能合成、昇華，也不能用強化卷軸；這一版沒有升級的地方，會保留現在的階級。');
    }
    if (/^dimr_/.test(String(it.id))) html = html.replace('<span class="text-rose-300 font-bold">無法強化</span>', '<span class="text-amber-300">一般強化卷軸不適用（強化方式見下方）。</span>');
    return badge(it, d) + html;
  }
  function hook() {
    var o = W.buildItemDescHTML; if (typeof o !== 'function' || o.__afkInfoFix) return;
    var f = function (it) {
      var r = o.apply(this, arguments);
      if (typeof r !== 'string' || !on()) return r;
      try { return fix(r, it); } catch (e) { return r; }
    };
    for (var k in o) { try { if (/^__afk/.test(k)) f[k] = o[k]; } catch (e) {} }
    f.__afkInfoFix = true;
    W.buildItemDescHTML = f;
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  }
  hook();
  
  W.addEventListener('load', function () { setTimeout(hook, 0); setTimeout(hook, 1500); });
  var s = document.createElement('style'); s.id = 'afk-infofix-style';
  s.textContent = '.afk-if-kind{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin:0 0 4px;padding:3px 8px;border-left:3px solid #c9a45c;background:#2a2217;border-radius:2px;font-size:12px;line-height:1.6}.afk-if-kind b{color:#f0d48f}.afk-if-kind span{color:#fca5a5;font-size:11px}'
    + '.afk-if-wb{margin:4px 0;padding:4px 8px;border:1px solid #5b4a2c;background:#1b160f;border-radius:3px;color:#fde68a;font-size:12px;line-height:1.6}'
    + '.afk-if-cls{margin-left:4px;color:#cbd5e1;font-size:12px}';
  (document.head || document.documentElement).appendChild(s);
  W.__afkInfoFix = { fix: fix, hook: hook };
})(window);

}catch(e){try{console.error("[pack] afk-infofix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
