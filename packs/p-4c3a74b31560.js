 
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('itemsearch')) return;   

  var q = '';   
  var TAB_IDS = ['tab-weapons', 'tab-armors', 'tab-items'];

  function injectCss() {
    if (document.getElementById('afk-isearch-css')) return;
    var st = document.createElement('style');
    st.id = 'afk-isearch-css';
    st.textContent = [
      '#afk-isearch{flex:none;padding:6px 10px 4px;background:#1e293b;display:none;}',
      '#afk-isearch.is-on{display:block;}',
      '#afk-isearch input{width:100%;box-sizing:border-box;background:#0f172a;border:1px solid #475569;border-radius:8px;color:#e2e8f0;padding:6px 10px;font-size:16px;font-family:inherit;outline:none;}',    
      '#afk-isearch input:focus{border-color:#b89243;}',
      '#afk-isearch input::placeholder{color:#64748b;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function norm(s) { return (s || '').toLowerCase(); }

  
  function filterTab(tabId) {
    var tabDiv = document.getElementById(tabId);
    if (!tabDiv) return;
    var container = tabDiv.querySelector('.classic-inventory-viewport') || tabDiv;
    var kw = norm(q.trim());
    for (var i = 0; i < container.children.length; i++) {
      var el = container.children[i];
      if (el.id === 'afk-isearch') continue;
      if (el.classList.contains('classic-list-toolbar')) continue;   
      if (!kw || norm(el.textContent).indexOf(kw) >= 0) el.style.removeProperty('display');
      else el.style.setProperty('display', 'none', 'important');     
    }
  }
  function filterAll() { TAB_IDS.forEach(filterTab); }

  
  function syncVisible() {
    var box = document.getElementById('afk-isearch');
    if (!box) return;
    var on = TAB_IDS.some(function (id) {
      var d = document.getElementById(id);
      return d && !d.classList.contains('hidden');
    });
    box.classList.toggle('is-on', on);
  }

  function ensureBox() {
    if (document.getElementById('afk-isearch')) return true;
    var panel = document.getElementById('tab-content-panel');
    var anchor = document.getElementById(TAB_IDS[0]);
    if (!panel || !anchor) return false;
    var box = document.createElement('div');
    box.id = 'afk-isearch';
    var inp = document.createElement('input');
    inp.id = 'afk-isearch-input'; inp.type = 'search'; inp.autocomplete = 'off';
    inp.placeholder = '🔍 搜尋名稱…(武/防/道具共用)';
    inp.addEventListener('input', function () { q = inp.value; filterAll(); });
    box.appendChild(inp);
    panel.insertBefore(box, panel.firstElementChild);   
    syncVisible();
    return true;
  }

  if (typeof window.renderTabs === 'function' && !window.renderTabs.__afkISearch) {
    var _origTabs = window.renderTabs;
    var wrapped = function () {
      var r = _origTabs.apply(this, arguments);
      
      
      try { ensureBox(); if (norm(q.trim())) filterAll(); } catch (e) {}
      return r;
    };
    wrapped.__afkISearch = true;
    window.renderTabs = wrapped;
  }

  if (typeof window.switchTab === 'function' && !window.switchTab.__afkISearch) {
    var _origSwitch = window.switchTab;
    var wrappedSwitch = function () {
      var r = _origSwitch.apply(this, arguments);
      try { ensureBox(); syncVisible(); } catch (e) {}
      return r;
    };
    wrappedSwitch.__afkISearch = true;
    window.switchTab = wrappedSwitch;
  }

  injectCss();
  ensureBox();
  if (typeof window.renderTabs === 'function') {
    console.log('[AFK-itemsearch] hooks OK — 背包(武/防/道)分頁支援名稱搜尋。');
  } else {
    console.warn('[AFK-itemsearch] 找不到 renderTabs,名稱搜尋停用。');
  }
})();

}catch(e){try{console.error("[pack] afk-itemsearch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('invlist')) return;   

    
    
    var ROW_BOX = 38, ROW_PADDING_Y = 5 * 2, ROW_BORDER_Y = 1 * 2;
    var ROW_CONTENT_H = ROW_BOX - ROW_PADDING_Y - ROW_BORDER_Y;

    var CSS = [
        
        
        
        
        'body.afk-invlist .classic-inventory-shell{aspect-ratio:auto !important;background:none !important;flex:1 1 auto !important;height:auto !important;min-height:0 !important;max-width:100% !important;}',
        
        
        
        'body.afk-invlist .classic-inventory-viewport{position:static !important;inset:auto !important;left:auto !important;top:auto !important;width:100% !important;height:100% !important;display:flex !important;flex-direction:column !important;gap:3px !important;padding:4px !important;grid-template-columns:none !important;grid-auto-rows:auto !important;background:transparent !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch !important;touch-action:pan-y !important;overscroll-behavior:contain !important;}',
        
        
        
        
        'body.afk-invlist .classic-inventory-viewport > .list-item{flex:0 0 auto !important;width:100% !important;height:auto !important;min-height:34px;aspect-ratio:auto !important;display:flex !important;align-items:center !important;justify-content:space-between !important;padding:5px 9px !important;border:1px solid #334155 !important;border-radius:6px !important;background:rgba(15,23,42,.55) !important;box-shadow:none !important;overflow:visible !important;}',
        
        
        
        
        
        
        
        
        
        
        
        
        'body.afk-invlist .classic-inventory-viewport > .list-item{content-visibility:auto;contain-intrinsic-size:auto ' + ROW_CONTENT_H + 'px;}',
        'body.afk-invlist .classic-inventory-viewport > .list-item:hover{border-color:#7dd3fc !important;filter:none;background:rgba(30,41,59,.75) !important;}',
        
        
        
        
        
        'body.afk-invlist .classic-inventory-viewport > .list-item.bg-red-950\\/40{background:rgba(80,12,22,.55) !important;border-color:#9f1239 !important;border-left-width:4px !important;}',
        'body.afk-invlist .classic-inventory-viewport > .list-item:has(.classic-item-flags .text-red-500){background:rgba(80,12,22,.55) !important;border-color:#9f1239 !important;border-left-width:4px !important;}',
        'body.afk-invlist .classic-inventory-viewport > .list-item.bg-red-950\\/40:hover{background:rgba(110,18,30,.7) !important;}',
        'body.afk-invlist .classic-inventory-viewport > .list-item:has(.classic-item-flags .text-red-500):hover{background:rgba(110,18,30,.7) !important;}',
        'body.afk-invlist .classic-item-main{justify-content:flex-start !important;gap:8px !important;width:auto !important;height:auto !important;flex:1 1 auto;min-width:0;}',
        'body.afk-invlist .classic-icon-box{width:26px !important;height:26px !important;flex:0 0 26px !important;}',
        'body.afk-invlist .classic-icon-box img,body.afk-invlist .classic-item-main .classic-icon-box img{width:100% !important;height:100% !important;}',
        'body.afk-invlist .classic-name-box{display:flex !important;flex-flow:row wrap !important;align-items:baseline !important;gap:0 8px !important;justify-content:flex-start !important;text-align:left !important;min-width:0;width:auto !important;height:auto !important;}',
        'body.afk-invlist .classic-item-flags{white-space:normal !important;}',
        
        
        
        'body.afk-invlist .classic-inventory-viewport > .list-item .classic-icon-corner-value{display:none !important;}',
        'body.afk-invlist .classic-inventory-viewport > .list-item .classic-item-lock-badge,body.afk-invlist .classic-inventory-viewport > .list-item .classic-item-junk-label{position:static !important;left:auto !important;right:auto !important;top:auto !important;bottom:auto !important;flex:0 0 auto !important;width:auto !important;height:auto !important;max-width:none !important;max-height:none !important;margin-left:6px !important;background:transparent !important;}',
        
        
        
        
        'body.afk-invlist .classic-sort-wrap.classic-sort-wrap--bar:not(#_){position:relative !important;inset:auto !important;left:auto !important;top:auto !important;right:auto !important;bottom:auto !important;flex:0 0 auto !important;width:38px !important;height:auto !important;min-height:30px;align-self:stretch;z-index:25;}',
        'body.afk-invlist .classic-sort-wrap--bar:not(#_) > .classic-sort-button{width:100% !important;height:100% !important;min-height:30px;font-size:16px;}',
        'body.afk-invlist .classic-sort-wrap--bar:not(#_) > .classic-sort-menu{left:auto !important;right:0 !important;top:calc(100% + 4px) !important;bottom:auto !important;z-index:30;}',
        'body.afk-invlist.m-unified .classic-sort-wrap.classic-sort-wrap--bar:not(#_){width:44px !important;min-height:44px;}',
        
        'body.afk-invlist .classic-list-toolbar > .classic-sort-row{flex:1 1 100% !important;width:100% !important;min-width:0;}',
        
        'body.afk-invlist #tab-equip .classic-sort-wrap{display:none !important;}',
        
        'body.afk-invlist .classic-inventory-scroll{display:none !important;}',
        
        
        
        'body.afk-invlist:not(.m-unified) .classic-inventory-viewport .classic-name-box{flex-wrap:nowrap !important;overflow:hidden !important;}',
        'body.afk-invlist:not(.m-unified) .classic-inventory-viewport .classic-name-box > span:not(.classic-slot-name):not(.classic-item-flags){display:block !important;min-width:0 !important;flex:0 1 auto !important;white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;}',
        'body.afk-invlist:not(.m-unified) .classic-inventory-viewport .classic-item-flags{flex:0 0 auto !important;white-space:nowrap !important;}',
        
        'body.afk-invlist .classic-inventory-viewport{overflow-anchor:none !important;}',
        'body.afk-invlist .classic-grid-empty{display:none !important;}',
        
        
        
        '@media (hover:hover) and (pointer:fine){',
        'body.afk-invlist .classic-inventory-viewport{scrollbar-width:thin !important;scrollbar-color:#8a6547 #17161b !important;}',
        'body.afk-invlist .classic-inventory-viewport::-webkit-scrollbar{width:8px !important;height:8px !important;}',
        'body.afk-invlist .classic-inventory-viewport::-webkit-scrollbar-track{background:#17161b;border-radius:2px;}',
        'body.afk-invlist .classic-inventory-viewport::-webkit-scrollbar-thumb{background:#5c4739;border:1px solid #8a6547;border-radius:2px;}',
        '}'
    ].join('\n');

    var st = document.createElement('style'); st.id = 'afk-invlist-style'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);

    function on() { if (document.body) document.body.classList.add('afk-invlist'); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', on);
    else on();
    
    setInterval(function () { if (!document.hidden) on(); }, 3000);

    try { console.log('[AFK-invlist] hooks OK — 背包條列式已套用（可於外掛開關關閉回原版格狀）。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-invlist.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('eqlist')) return;   
    if (typeof window.setEquipmentPanelEmbedded !== 'function') {
        try { console.warn('[AFK-eqlist] 缺核心函式(setEquipmentPanelEmbedded),裝備條列式停用。'); } catch (e) {}
        return;
    }

    var _orig = window.setEquipmentPanelEmbedded;
    
    
    
    window.setEquipmentPanelEmbedded = function (visible) { return _orig.call(this, false); };

    try { console.log('[AFK-eqlist] hooks OK — 裝備分頁條列式已啟用(外掛開關可關回圖形視窗)。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-eqlist.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('npclist')) return;   
    if (typeof window.renderTownNPCMap !== 'function' || !document.getElementById('town-npc-map')) {
        try { console.warn('[AFK-npclist] 缺核心掛點(renderTownNPCMap/#town-npc-map),村莊 NPC 條列式停用。'); } catch (e) {}
        return;
    }

    var st = document.createElement('style');
    st.id = 'afk-npclist-css';
    st.textContent = [
        'body.afk-npclist #town-npc-map{display:none!important;}',
        '#afk-npclist{width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:5px;padding-bottom:12px;}',
        
        
        '.afk-npcl-row{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-height:46px;padding:9px 12px;border:1px solid #334155;border-radius:8px;background:rgba(15,23,42,.55);color:#e2e8f0;text-align:left;cursor:pointer;width:100%;font-size:14px;}',
        '.afk-npcl-row:hover{background:rgba(30,41,59,.85);}',
        '.afk-npcl-ico{flex:0 0 40px;width:40px;height:40px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;}',
        '.afk-npcl-ico img{max-width:100%;max-height:100%;object-fit:contain;}',
        '.afk-npcl-main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px;}',
        '.afk-npcl-name{font-weight:700;}',
        '.afk-npcl-title{color:#94a3b8;font-size:12px;font-weight:400;margin-left:6px;}',
        '.afk-npcl-desc{color:#94a3b8;font-size:12.5px;line-height:1.55;overflow-wrap:anywhere;}',
        
        
        
        '@media (max-width: 768px), (max-height: 520px) and (pointer: coarse){',
        'body.afk-npclist #game-screen.afk-town-visible #col-center{flex:1 1 auto !important;min-height:0;}',
        'body.afk-npclist #col-center.afk-town-column #map-view-panel{flex:1 1 auto !important;min-height:0;}',
        'body.afk-npclist #town-view:not(.hidden){aspect-ratio:auto !important;height:auto !important;flex:1 1 auto !important;min-height:200px;}',
        '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
    document.body.classList.add('afk-npclist');
    const townView = document.getElementById('town-view'), gameScreen = document.getElementById('game-screen');
    if (townView && gameScreen) {
        const syncTown = () => gameScreen.classList.toggle('afk-town-visible', !townView.classList.contains('hidden'));
        syncTown();
        new MutationObserver(syncTown).observe(townView, {attributes: true, attributeFilter: ['class']});
    }

    function buildList(townId) {
        var map = document.getElementById('town-npc-map'); if (!map) return;
        var host = document.getElementById('afk-npclist');
        if (!host) { host = document.createElement('div'); host.id = 'afk-npclist'; map.insertAdjacentElement('afterend', host); }
        host.innerHTML = '';
        var npcs = (typeof DB !== 'undefined' && DB.towns && DB.towns[townId] && DB.towns[townId].npcs) || [];   
        map.querySelectorAll('.town-npc').forEach(function (el) {
            var nameEl = el.querySelector('.tn-name'), titleEl = el.querySelector('.tn-title'), bodyImg = el.querySelector('.tn-body');
            var name = nameEl ? nameEl.textContent : '';
            var data = null;
            for (var i = 0; i < npcs.length; i++) if (npcs[i].n === name) { data = npcs[i]; break; }

            var row = document.createElement('button');
            row.type = 'button'; row.className = 'afk-npcl-row';
            var ico = document.createElement('span'); ico.className = 'afk-npcl-ico';
            if (bodyImg && bodyImg.getAttribute('src')) {
                var img = document.createElement('img');
                img.src = bodyImg.getAttribute('src'); img.alt = ''; img.draggable = false;
                var tint = bodyImg.style && bodyImg.style.filter; if (tint) img.style.filter = tint;
                img.onerror = function () { this.remove(); };
                ico.appendChild(img);
            }
            var main = document.createElement('span'); main.className = 'afk-npcl-main';
            var line1 = document.createElement('span');
            var nm = document.createElement('span'); nm.className = 'afk-npcl-name'; nm.textContent = name;
            var tt = document.createElement('span'); tt.className = 'afk-npcl-title'; tt.textContent = titleEl ? titleEl.textContent : '';
            line1.appendChild(nm); line1.appendChild(tt);
            main.appendChild(line1);
            if (data && data.d) {
                var de = document.createElement('span'); de.className = 'afk-npcl-desc'; de.textContent = data.d;
                main.appendChild(de);
            }
            row.appendChild(ico); row.appendChild(main);
            row.addEventListener('click', function () { el.click(); });   
            host.appendChild(row);
        });
    }

    
    
    
    
    function freezeMapAnim() {
        if (typeof _townNpcSprites === 'undefined' || !Array.isArray(_townNpcSprites)) return;
        _townNpcSprites.length = 0;
    }

    var _orig = window.renderTownNPCMap;
    window.renderTownNPCMap = function (townId) {
        var r = _orig.apply(this, arguments);
        try { buildList(townId); } catch (e) {}
        freezeMapAnim();   
        return r;
    };

    try { console.log('[AFK-npclist] hooks OK — 村莊 NPC 條列式已啟用(外掛開關可關回地圖站位)。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-npclist.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var itemN = function (id) { try { var d = DB.items[id]; return d && d.n ? d.n : null; } catch (e) { return null; } };
  var recipeNames = function (key) {
    try {
      var rs = (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES[key]) || [], out = [];
      rs.forEach(function (r) { var n = r && itemN(r.result); if (n && out.indexOf(n) < 0) out.push(n); });
      return out;
    } catch (e) { return []; }
  };
  var CRAFT = {
    npc_finn: ['芬在工坊裡敲打不停，', 'npc_finn'],
    npc_joel: ['喬爾是個沉默而可靠的老匠人，', 'npc_joel'],
    npc_ryan: ['萊恩在爐火旁默默打磨成品，', 'npc_ryan'],
    npc_ladal: ['拉達爾揉皮裁料樣樣精通，', 'npc_moli']
  };
  var WH_TAIL = '所有存檔角色共用（經典模式的角色另外共用一個倉庫）。';
  var apply = function () {
    if (typeof DB === 'undefined' || !DB.towns) return;
    Object.keys(DB.towns).forEach(function (t) {
      ((DB.towns[t] && DB.towns[t].npcs) || []).forEach(function (npc) {
        if (!npc || !npc.id) return;
        var c = CRAFT[npc.id];
        if (c) {
          var names = recipeNames(c[1]);
          if (names.length) npc.d = c[0] + '能用材料製作：' + names.join('、') + '。';
          return;
        }
        if (npc.type === 'warehouse' && typeof npc.d === 'string') {
          npc.d = npc.d.replace(/(四個|所有)存檔角色共用。?$/, WH_TAIL);
          return;
        }
        if (npc.id === 'npc_doll_merchant') {
          npc.d = '蒐羅怪物卡片的魔法娃娃商人。卡片合成：已開通圖鑑的同階卡片（普卡或銀卡）任意湊滿 10 張，就換 1 張高一階的卡片——不同怪物的卡可以混著湊，換出來的是你持有最多張的那隻怪物（上鎖的卡不會被拿去用）。'
            + '圖鑑已開到金階的怪物，多出來的銀卡 1 張換 1 個魔法娃娃的袋子、金卡 1 張換 1 個高級魔法娃娃的盒子。這裡也能合成魔法娃娃。';
          return;
        }
        if (npc.id === 'npc_shimizhe') {
          var rw = []; try { rw = (typeof SHIMIZHE_REWARDS !== 'undefined' ? SHIMIZHE_REWARDS : []).map(itemN).filter(Boolean); } catch (e) {}
          if (rw.length) npc.d = '希米哲在岸邊久候，盼著尋回亡子的遺物。帶來 兒子的信、兒子的遺骸、兒子的肖像畫 各一，可從 ' + rw.join('、') + ' 中任選一件兌換。';
        }
      });
    });
    ['new_item_bless_wpn', 'new_item_bless_arm', 'new_item_bless_acc'].forEach(function (id) {
      try { if (DB.items && DB.items[id]) DB.items[id].d = '很久以前的祝福卷軸，現在已經沒有任何用途。'; } catch (e) {}
    });
  };
  apply();
  try { W.addEventListener('load', apply); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-npctext.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'npclabel', name: '村莊名牌不出界', group: '遊戲介面', def: true,
      desc: '村莊裡站得高或靠邊的 NPC，名字不會跑到畫面外'
    });
    if (!AFK_TOGGLES.enabled('npclabel')) return;
  }

  var PAD = 4;   

  function clamp() {
    var map = document.getElementById('town-npc-map');
    if (!map || map.classList.contains('hidden')) return;
    var mr = map.getBoundingClientRect();
    
    
    if (!mr.width || mr.height < 60) return;
    
    var minX = Math.max(mr.left, 0) + PAD;
    var maxX = Math.min(mr.right, window.innerWidth || mr.right) - PAD;
    var minY = Math.max(mr.top, 0) + PAD;
    
    var scale = (mr.width / (map.offsetWidth || mr.width)) || 1;

    var npcs = map.querySelectorAll('.town-npc');
    var i, el, l, r;

    
    
    for (i = 0; i < npcs.length; i++) {
      el = npcs[i]; l = el.querySelector('.tn-label');
      if (!l) continue;
      
      
      
      el.style.marginTop = '';                        
      r = l.getBoundingClientRect();
      if (!r.height || r.top >= minY) continue;
      var need = (minY - r.top) / scale;
      var er = el.getBoundingClientRect();
      var room = (Math.min(mr.bottom, window.innerHeight || mr.bottom) - PAD - er.bottom) / scale;
      var dy = Math.max(0, Math.min(need, room));     
      if (dy > 0.5) el.style.marginTop = Math.round(dy) + 'px';
    }

    
    for (i = 0; i < npcs.length; i++) { l = npcs[i].querySelector('.tn-label'); if (l) l.style.transform = ''; }
  }

  function init() {
    if (typeof window._resolveTownLabelOverlap !== 'function') {
      console.warn('[AFK-npclabel] 找不到核心的名牌排版函式，名牌防出界停用（遊戲照常運作）。');
      return;
    }
    if (window._resolveTownLabelOverlap.__afkNpcLabel) return;
    var orig = window._resolveTownLabelOverlap;
    var burst = [];
    function clampSoon() {   
      burst.forEach(clearTimeout); burst = [];
      try { clamp(); } catch (e) {}   
      [120, 400, 900].forEach(function (ms) {
        burst.push(setTimeout(function () { try { clamp(); } catch (e) {} }, ms));
      });
    }
    
    var run = function () { try { clamp(); } catch (e) {} return orig.apply(this, arguments); };
    clampSoon = function () {
      burst.forEach(clearTimeout); burst = [];
      [120, 400, 900].forEach(function (ms) { burst.push(setTimeout(function () { try { run(); } catch (e) {} }, ms)); });
    };
    window._resolveTownLabelOverlap = function () {
      var r = run.apply(this, arguments);
      clampSoon();
      return r;
    };
    window._resolveTownLabelOverlap.__afkNpcLabel = true;

    var t = null;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(function () { try { run(); } catch (e) {} }, 120);
    });

    console.log('[AFK-npclabel] hooks OK — 村莊 NPC 名牌會夾在畫面內。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-npclabel.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('mobname')) return;   

  var STORAGE_KEY = 'afk_mobname_mode';
  var DEFAULT_MODE = 'locked';
  var MODES = [
    { k: 'all',     label: '全部常駐顯示',   desc: '場上所有怪物的名字一直顯示，不用移游標' },
    { k: 'locked',  label: '鎖定中常駐顯示', desc: '預設顯示攻擊目標的名字，其他怪物移入游標時顯示' },
    { k: 'vanilla', label: '原版行為',       desc: '名字平常隱藏，滑鼠移到怪物圖片上才顯示' }
  ];

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function readMode() {
    try { var v = localStorage.getItem(STORAGE_KEY); return (v && MODES.some(function (m) { return m.k === v; })) ? v : DEFAULT_MODE; }
    catch (e) { return DEFAULT_MODE; }
  }
  function saveMode(mode) { try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {} }
  function applyMode(mode) { if (document.body) document.body.setAttribute('data-afk-mobname', mode); }

  function injectCSS() {
    if (document.getElementById('afk-mobname-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-mobname-style';
    
    s.textContent = [
      'body[data-afk-mobname="all"] #battle-view .mob-name{opacity:1 !important;}',
      'body[data-afk-mobname="locked"] #battle-view .mob-target.active .mob-name{opacity:1 !important;}',
      

      'body.m-mobile[data-afk-mobname="all"] #battle-view .mob-name,body.m-mobile[data-afk-mobname="locked"] #battle-view .mob-target.active .mob-name{white-space:nowrap !important;overflow:visible !important;}',
      'body.m-mobile[data-afk-mobname="all"] #battle-view .mob-name>span,body.m-mobile[data-afk-mobname="locked"] #battle-view .mob-target.active .mob-name>span{white-space:nowrap !important;overflow:visible !important;text-overflow:clip !important;max-width:none !important;-webkit-line-clamp:unset !important;}',
       
      '#m-mobname-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:1000;background:rgba(2,6,23,0.82);align-items:flex-start;justify-content:center;padding:24px 12px;font-family:system-ui,"Segoe UI",sans-serif;}',
      '#m-mobname-modal.open{display:flex;}',
      '#m-mobname-card{width:min(460px,96vw);max-height:calc(100dvh - var(--orig-bar-h,0px) - 48px);display:flex;flex-direction:column;background:#0f172a;border:1px solid #334155;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;}',
      '#m-mobname-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #1e293b;flex:0 0 auto;}',
      '#m-mobname-title{font-size:16px;font-weight:bold;color:#fff;}',
      '#m-mobname-close{width:34px;height:34px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:8px;font-size:15px;cursor:pointer;line-height:1;}',
      '#m-mobname-close:active{background:#334155;}',
      '#m-mobname-body{flex:1 1 auto;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;}',
      '.m-mobname-opt{display:flex;gap:10px;align-items:flex-start;background:#111c30;border:1px solid #1e293b;border-radius:9px;padding:11px 12px;cursor:pointer;transition:border-color .12s,background .12s;}',
      '.m-mobname-opt:hover{background:#16233b;}',
      '.m-mobname-opt.on{border-color:#38bdf8;background:#16273f;}',
      '.m-mobname-opt input{margin-top:2px;flex:0 0 auto;width:16px;height:16px;accent-color:#38bdf8;cursor:pointer;}',
      '.m-mobname-opt-txt{display:flex;flex-direction:column;gap:3px;}',
      '.m-mobname-opt-label{font-size:14.5px;font-weight:bold;color:#e2e8f0;}',
      '.m-mobname-opt-desc{font-size:12.5px;color:#94a3b8;line-height:1.5;}',
      '.m-mobname-foot{color:#64748b;font-size:12px;text-align:center;margin-top:4px;line-height:1.6;}'
    ].join('');
    document.head.appendChild(s);
  }

  var _layer = null;
  function renderBody() {
    var cur = readMode();
    var body = document.getElementById('m-mobname-body');
    if (!body) return;
    body.innerHTML = '';
    MODES.forEach(function (m) {
      var lab = document.createElement('label');
      lab.className = 'm-mobname-opt' + (m.k === cur ? ' on' : '');
      lab.innerHTML =
        '<input type="radio" name="afk-mobname" value="' + m.k + '"' + (m.k === cur ? ' checked' : '') + '>' +
        '<span class="m-mobname-opt-txt">' +
          '<span class="m-mobname-opt-label">' + m.label + '</span>' +
          '<span class="m-mobname-opt-desc">' + m.desc + '</span>' +
        '</span>';
      lab.querySelector('input').addEventListener('change', function () {
        saveMode(m.k); applyMode(m.k); renderBody();   
      });
      body.appendChild(lab);
    });
    var foot = document.createElement('div');
    foot.className = 'm-mobname-foot';
    foot.textContent = '選好即時生效，設定會記住。';
    body.appendChild(foot);
  }
  function openModal() {
    var m = document.getElementById('m-mobname-modal'); if (!m) return;
    renderBody();
    m.classList.add('open');
    _layer = window.AFK_UI ? AFK_UI.openLayer(hideModal) : null;   
  }
  function hideModal() { var m = document.getElementById('m-mobname-modal'); if (m) m.classList.remove('open'); _layer = null; }
  function closeModal() { if (_layer && window.AFK_UI) AFK_UI.closeLayer(_layer); else hideModal(); }

  function buildModal() {
    if (document.getElementById('m-mobname-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'm-mobname-modal';
    modal.innerHTML =
      '<div id="m-mobname-card">' +
        '<div id="m-mobname-head">' +
          '<span id="m-mobname-title">🏷️ 顯示怪物名稱</span>' +
          '<button id="m-mobname-close" title="關閉">✕</button>' +
        '</div>' +
        '<div id="m-mobname-body"></div>' +
      '</div>';
    document.body.appendChild(modal);
    document.getElementById('m-mobname-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  function init() {
    injectCSS();
    applyMode(readMode());   

    var menu = document.getElementById('main-menu');
    if (!menu) { console.warn('[AFK-mobname] 找不到 #main-menu,顯示模式仍已套用,但少了設定入口。'); return; }
    buildModal();
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '🏷️ 顯示怪物名稱', onClick: openModal });
    console.log('[AFK-mobname] hooks OK — 顯示怪物名稱設定已加入首頁設定選單。');
  }

  ready(init);
})();

}catch(e){try{console.error("[pack] afk-mobname.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('trackinfo'); }

  
  
  

  
  function buildSpan() {
    var tr = (typeof player !== 'undefined') && player.tracking;
    if (!tr || !tr.until || !(tr.until > Date.now())) return null;

    var left = tr.until - Date.now();
    var h = Math.floor(left / 3600000), m = Math.floor((left % 3600000) / 60000);
    var mobName = (typeof DB !== 'undefined' && DB.mobs[tr.mob] && DB.mobs[tr.mob].n);
    if (!mobName) return null;   
    var here = (typeof mapState !== 'undefined') && tr.map === mapState.current;
    var mapName = (window.AFK_EXTRA && AFK_EXTRA.mapName) ? AFK_EXTRA.mapName(tr.map) : tr.map;

    var span = document.createElement('span');
    span.className = 'afk-statusadd afk-trackinfo font-bold ' + (here ? 'text-cyan-300' : 'text-slate-500');
    span.title = here ? '追蹤中：這張圖該怪的出現率提高' : '追蹤的地圖不是這裡（要到「' + mapName + '」才生效）';
    span.textContent = '🔍 追蹤:' + mobName + ' ' + (h > 0 ? h + '時' : '') + m + '分';
    return span;
  }

  
  var _clanOn = null;   
  function hookClanBuff() {
    if (typeof getClanBuffStats !== 'function') return;
    var orig = getClanBuffStats;
    window.getClanBuffStats = function (p) {
      var r = orig.apply(this, arguments);
      
      if (p == null || (typeof player !== 'undefined' && p === player)) _clanOn = !!r;
      return r;
    };
  }
  function clanActive() {
    if (_clanOn === null) { try { _clanOn = !!getClanBuffStats(); } catch (e) { _clanOn = false; } }
    return _clanOn;
  }

  
  var _thr = null;
  function thresholds() {
    if (_thr) return _thr;
    _thr = {};
    try {
      var re = /setCheck\[['"]([A-Za-z_0-9]+)['"]\]\s*>=\s*(\d+)/g, src = (window.__afkCoreSrc && window.__afkCoreSrc.recomputeStats) || String(recomputeStats), m;   
      while ((m = re.exec(src))) { var n = +m[2]; if (!_thr[m[1]] || n < _thr[m[1]]) _thr[m[1]] = n; }   
    } catch (e) {}
    if (!Object.keys(_thr).length) console.warn('[AFK-trackinfo] 讀不到核心的套裝件數門檻（上游可能改了 recomputeStats 的寫法），狀態欄不顯示套裝。');
    return _thr;
  }
  
  
  var SET_CN_EXTRA = {
    orin: '歐林西瑪套裝', icequeen_charm: '冰之女王魅力套裝', frost: '寒冰套裝',
    bluepirate: '藍海賊套裝', emperor: '真．冥皇套裝', priest: '遺物・司祭苦行套裝'
  };
  var _cn = null;
  function setName(code) {
    if (!_cn) {
      _cn = {};
      try {
        for (var k in DB.sets) {
          var s = DB.sets[k]; if (!s || !s.items) continue;
          for (var i = 0; i < s.items.length; i++) { var d = DB.items[s.items[i]]; if (d && d.set && !_cn[d.set]) _cn[d.set] = s.n; }
        }
      } catch (e) {}
      for (var e2 in SET_CN_EXTRA) if (!_cn[e2]) _cn[e2] = SET_CN_EXTRA[e2];
    }
    if (_cn[code]) return _cn[code];
    try { for (var id in DB.items) if (DB.items[id].set === code) return '套裝：' + DB.items[id].n; } catch (e3) {}
    return code;
  }
  
  var _sets = [], _setsAt = 0;
  function activeSets() {
    var now = Date.now();
    if (now - _setsAt < 1000) return _sets;
    _setsAt = now;
    _sets = [];
    var thr = thresholds(); if (!Object.keys(thr).length) return _sets;
    var cnt = {}, seen = {};
    for (var k in player.eq) {
      var e = player.eq[k]; if (!e || seen[e.id]) continue;
      var d = DB.items[e.id]; if (!d || !d.set) continue;
      seen[e.id] = 1;                                        
      cnt[d.set] = (cnt[d.set] || 0) + 1;
    }
    for (var s in cnt) if (thr[s] && cnt[s] >= thr[s]) _sets.push(setName(s));
    return _sets;
  }

  
  function buffRows() {
    var out = [];
    if (typeof player === 'undefined' || !player || !player.cls) return out;
    if (player.buffs && (player.buffs.sk_set_dragonscion || 0) > 0) {
      out.push({ t: (typeof BUFF_NAMES !== 'undefined' && BUFF_NAMES.sk_set_dragonscion) || '龍裔', c: 'text-orange-300' });
    }
    if (clanActive()) out.push({ t: '血盟Buff', c: 'text-emerald-300' });
    var s = activeSets();
    for (var i = 0; i < s.length; i++) out.push({ t: s[i], c: 'text-amber-400' });   
    
    try { (window.__afkStatusExtra || []).forEach(function (f) { var r = f(); if (r && r.t) out.push(r); }); } catch (e) {}

    
    
    
    
    
    
    var br = window.AFK_BOSSRING, ba = window.AFK_BOSSAVOID;
    var hunting = false;
    try { hunting = !!(br && typeof br.huntEnabled === 'function' && br.huntEnabled()); } catch (e) {}
    if (hunting) out.push({ t: '找王', c: 'text-sky-300', ti: '傳送控制戒指自動找 BOSS：場上沒王就用瞬移卷軸召一隻來' });
    var tchk = document.getElementById('set-teleport');
    if (tchk && tchk.checked) {
      var ids = null;
      try { ids = (ba && typeof ba.picked === 'function') ? ba.picked(mapState.current) : null; } catch (e2) {}
      var who = (!ids || !ids.length) ? '全部'
        : (ids.length === 1 && DB.mobs[ids[0]] ? DB.mobs[ids[0]].n : ids.length + ' 隻');
      var muted = hunting && (!ids || !ids.length);   
      out.push({
        t: '迴避王:' + who,
        c: muted ? 'text-slate-500' : 'text-rose-300',
        strike: muted,   
        ti: muted ? '自動找 BOSS 進行中，這張圖暫時不迴避。到「迴避對象」指定要躲哪幾隻，那幾隻就會照樣躲。'
          : '這張圖遇到這些頭目會用瞬移卷軸離開'
      });
    }
    return out;
  }

  
  function addRebirth(el, tag) {
    if (!tag) return;
    var head = el.firstChild;
    if (!head || head.nodeType !== 3 || !/^狀態:/.test(head.nodeValue)) { el.insertBefore(tag, el.firstChild); return; }
    var rest = head.nodeValue.replace(/^狀態:\s*/, '');
    head.nodeValue = '狀態: ';
    var after = head.nextSibling;
    el.insertBefore(tag, after);
    var sepTxt = rest ? ' / ' + rest : (after && !(after.nodeType === 1 && after.tagName === 'DIV') ? ' / ' : '');
    if (sepTxt) el.insertBefore(document.createTextNode(sepTxt), tag.nextSibling);
  }

  function append() {
    var el = (window.__afkBuffTextTarget || document.getElementById('dt-buffs'));
    if (!el || el.querySelector('.afk-statusadd')) return;   

    var spans = buffRows().map(function (r) {
      var sp = document.createElement('span');
      sp.className = 'afk-statusadd font-bold ' + r.c;
      sp.textContent = r.t;
      if (r.ti) sp.title = r.ti;
      
      
      if (r.strike) sp.style.textDecoration = 'line-through';
      return sp;
    });
    var track = buildSpan(); if (track) spans.push(track);   
    
    var rebirthTag = null;
    try {
      if (typeof player !== 'undefined' && player && !player.classicMode) {
        var rb = Math.max(0, Math.floor(Number(player.rebirth) || 0)), RB_N = ['未轉生', '一轉', '二轉', '三轉', '四轉', '五轉'];
        var rs = document.createElement('span');
        rs.className = 'afk-statusadd afk-rebirth-tag font-bold'; rs.id = 'afk-rebirth-tag'; rs.style.cursor = 'pointer';
        
        
        var ttl = [], ttlTip = ''; try { var TB = window.__afkTitleBook; if (TB) { ttl = TB.owned(player).map(function (t) { return t.n; }); ttlTip = TB.tip(player); } } catch (e) {}
        
        try { var FBo = window.__afkFinalBoss; if (FBo && FBo.won && FBo.won(player)) ttl.push('勝者的榮耀'); } catch (e) {}
        var lbTip = ''; try { var LBk = window.__afkLimitBreak, ld = LBk && LBk.describe && LBk.describe(); if (ld && ld.active) { ttl.push('限界解放'); lbTip = '\n限界解放・' + ld.cls + '：' + ld.rule + '\n目前：' + ld.now; } } catch (e) {}   
        rs.textContent = '🔄 ' + (rb === 1 ? '轉生者' : rb >= 2 ? '轉生者（' + (RB_N[rb] || (rb + ' 轉')) + '）' : RB_N[0]) + (ttl.length ? '・' + ttl.join('・') : '');
        
        rs.style.color = rb >= 2 ? '#f0abfc' : (rb === 1 || ttl.indexOf('勝者的榮耀') >= 0) ? '#fcd34d' : '#94a3b8';
        rs.title = rb ? '已轉生 ' + rb + ' 次' : '還沒轉生';
        if (lbTip) rs.title += lbTip;
        if (ttlTip) rs.title += '\n' + ttlTip;
        if (ttl.indexOf('勝者的榮耀') >= 0) rs.title += '\n勝者的榮耀：全能力 +50、五屬性抗性 +100、AC −50、魔防 +50、傷害減免 +10、受到一般攻擊 10% 閃避';
        rebirthTag = rs;
      }
    } catch (e) {}
    if (!spans.length) { addRebirth(el, rebirthTag); return; }

    
    var first = el.firstChild, sep = ' / ';
    if (first && first.nodeType === 3 && /正常\s*$/.test(first.nodeValue)) {
      first.nodeValue = first.nodeValue.replace(/正常\s*$/, '');
      sep = '';
    }
    var abnormal = el.querySelector('div');   
    for (var i = 0; i < spans.length; i++) {
      if (sep) el.insertBefore(document.createTextNode(sep), abnormal || null);
      sep = ' / ';
      el.insertBefore(spans[i], abnormal || null);
    }
    addRebirth(el, rebirthTag);
  }

  function init() {
    if (typeof window.renderStatusEffects !== 'function') {
      console.warn('[AFK-trackinfo] 找不到 renderStatusEffects（上游可能改名），狀態欄補充停用。');
      return;
    }
    hookClanBuff();
    var orig = window.renderStatusEffects;
    window.renderStatusEffects = function () {
      var r = orig.apply(this, arguments);
      if (typeof state !== 'undefined' && state.ff) return r;   
      if (on()) { try { append(); } catch (e) {} }
      return r;
    };
    console.log('[AFK-trackinfo] hooks OK — 狀態欄補上魔物追蹤時間／龍裔／血盟 Buff／生效中套裝／找王／迴避王。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-trackinfo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var classic = function (p) { return !!(p && p.classicMode); };
  var mio = function (p) { try { var M = W.__afkMio; return M && M.compute ? M.compute(p) : null; } catch (e) { return null; } };
  var awkName = function (p) { try { var A = W.__afkAwaken; return A && A.CLS && A.CLS[p.cls] ? A.CLS[p.cls].n : ''; } catch (e) { return ''; } };
  var hiddenOn = function () { return !W.AFK_TOGGLES || W.AFK_TOGGLES.enabled('hiddenbonus'); };
  
  var BOOK = [
    { id: 'awaken', n: function (p) { return '醒來的' + (awkName(p) || '〇〇'); }, list: '醒來的〇〇（〇〇＝你的覺醒職業）',
      how: '覺醒職業完成「覺醒之路」第 5 章：單人打倒「本職的殘影」。',
      fx: '造成的傷害 +3%、受到的傷害 −3%（覺醒職業才有效）。',
      has: function (p) { var q = p.awkRoad; return !!(q && q.t && q.cls === p.cls); } },
    { id: 'agent', n: '代理之人',
      how: '第一次打通封印戰「裂縫之中」（次元裂縫副本第三階，每週一次；要先打過墮光天使 阿納金第 5 形態，入場要 1 把境滅亡域鑰匙）。',
      fx: '次元裂縫的侵蝕每秒少扣 1% 最大 HP；最低保留點數 +50。',
      has: function (p) { return !!(p.afkDimRift && p.afkDimRift.agent); } },
    { id: 'astro', n: '占星者',
      how: '密奧之卡 22 張全部升到「馬賽」以上。',
      fx: '次元裂縫取回力量 +5%（22 張全部馬賽的套裝加成另計：造成的傷害 +10%、受到的傷害 −10%）。',
      has: function (p) { var o = mio(p); return !!(o && o.title === '占星者'); } },
    { id: 'astro2', n: '創世占星者',
      how: '密奧之卡 22 張全部升到「創世」。',
      fx: '包含占星者的效果（取回力量 +5%）；次元裂縫最低保留點數 +25。',
      has: function (p) { var o = mio(p); return !!(o && o.title === '創世占星者'); } },
    { id: 'unify', n: function () { try { return W.__afkCastleWar.unifyTitle() || '統一天下'; } catch (e) { return '統一天下'; } }, list: '統一天下（還有反賊沒投降時是「統一天下 肅清反賊中」）',
      how: '血盟同時持有七座城堡。七座城的反賊全部投降後，從「統一天下 肅清反賊中」變成「統一天下」。',
      fx: '顯示在城堡徽章；七城的血盟福利照持有城堡計算。',
      has: function () { try { return !!W.__afkCastleWar.unifyTitle(); } catch (e) { return false; } } },
    { id: 'lord', n: function () { try { return (typeof W.__afkCastleBadge === 'function' && W.__afkCastleBadge()) || ''; } catch (e) { return ''; } }, list: '〇〇城主（王族）／〇〇城（其他職業）',
      how: '血盟攻下並持有城堡。王族顯示「〇〇城主」，其他職業顯示城名。',
      fx: '顯示在城堡徽章；血盟福利照持有城堡計算。',
      has: function () { try { return typeof W.__afkCastleBadge === 'function' && !!W.__afkCastleBadge() && !(W.__afkCastleWar && W.__afkCastleWar.unifyTitle()); } catch (e) { return false; } } },
    
    { id: 'politics', n: '政治手腕', hidden: true, has: function (p) { var T = W.__afkTitles; return hiddenOn() && !!(T && T.has && T.has('politics', p)); } },
    { id: 'history', n: '知曉歷史', hidden: true, has: function (p) { var T = W.__afkTitles; return hiddenOn() && !!(T && T.has && T.has('history', p)); } },
    { id: 'starweaver', n: '織星者', hidden: true, has: function (p) { var S = W.__afkStarWeaver; return !!(S && S.has && S.has(p)); } },
    { id: 'legacy', n: '守護傳承', hidden: true, has: function (p) { var G = W.__afkGuardRing; return !!(G && G.legacy && G.legacy(p)); } }
  ];
  var nameOf = function (t, p) { return typeof t.n === 'function' ? t.n(p) : t.n; };
  var owned = function (p) {
    p = p || P(); if (!p || classic(p)) return [];
    return BOOK.filter(function (t) { try { return !!t.has(p); } catch (e) { return false; } }).map(function (t) { return { id: t.id, n: nameOf(t, p), how: t.how || '', fx: t.fx || '', hidden: !!t.hidden }; }).filter(function (x) { return !!x.n; });
  };
  
  var tip = function (p) {
    return owned(p).map(function (t) { return t.hidden ? '稱號「' + t.n + '」：隱藏稱號' : '稱號「' + t.n + '」\n　取得：' + t.how + '\n　效果：' + t.fx; }).join('\n');
  };
  
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wiki = function () {
    var p = P(), mine = {}; owned(p).forEach(function (t) { mine[t.id] = 1; });
    var rows = BOOK.filter(function (t) { return !t.hidden; }).map(function (t) {
      return '<tr><td style="padding:6px;border-bottom:1px solid #334155;white-space:nowrap;color:#fde68a;font-weight:700">' + esc(t.list || nameOf(t, p) || '') + (mine[t.id] ? '<div style="color:#86efac;font-size:12px;font-weight:400">已取得</div>' : '') + '</td>'
        + '<td style="padding:6px;border-bottom:1px solid #334155">' + esc(t.how) + '</td><td style="padding:6px;border-bottom:1px solid #334155">' + esc(t.fx) + '</td></tr>';
    }).join('');
    return '<div class="m-wiki-card"><div style="color:#cbd5e1;margin-bottom:8px">身上有的稱號會接在狀態列「轉生者」那一格後面；點一下那一格可以看每個稱號的取得方式與效果。另外還有幾個隱藏稱號，取得方式不公開。</div>'
      + '<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="text-align:left;padding:6px;color:#fde68a">稱號</th><th style="text-align:left;padding:6px;color:#fde68a">取得方式</th><th style="text-align:left;padding:6px;color:#fde68a">效果</th></tr>' + rows + '</table></div>';
  };
  
  var pop = function () {
    var p = P(); if (!p) return; var old = document.getElementById('afk-title-pop'); if (old) { old.remove(); return; }
    var L = owned(p), box = document.createElement('div'); box.id = 'afk-title-pop';
    box.style.cssText = 'position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:9999;max-width:92vw;width:440px;max-height:70vh;overflow:auto;background:#0f172a;border:1px solid #a78bfa;border-radius:10px;padding:12px 14px;color:#e2e8f0;font-size:14px;line-height:1.6;box-shadow:0 8px 30px rgba(0,0,0,.6)';
    var rb = Math.max(0, Math.floor(Number(p.rebirth) || 0));
    var h = '<div style="font-weight:700;color:#f0abfc;margin-bottom:6px">' + (rb ? '轉生者（已轉生 ' + rb + ' 次）' : '還沒轉生') + '</div>';
    if (!L.length) h += '<div style="color:#94a3b8">目前沒有稱號。全部稱號的取得方式見小百科「稱號」。</div>';
    L.forEach(function (t) { h += '<div style="margin:6px 0;padding-top:6px;border-top:1px solid #334155"><b style="color:#fde68a">' + esc(t.n) + '</b>' + (t.hidden ? '<div style="color:#94a3b8">隱藏稱號</div>' : '<div><span style="color:#93c5fd">取得：</span>' + esc(t.how) + '</div><div><span style="color:#86efac">效果：</span>' + esc(t.fx) + '</div>') + '</div>'; });
    h += '<div style="text-align:right;margin-top:8px"><span role="button" tabindex="0" id="afk-title-pop-x" style="display:inline-block;padding:4px 14px;border:1px solid #64748b;border-radius:6px;cursor:pointer">關閉</span></div>';
    box.innerHTML = h; document.body.appendChild(box);
    var x = document.getElementById('afk-title-pop-x'); if (x) x.onclick = function () { box.remove(); };
  };
  document.addEventListener('click', function (e) { try { var t = e.target && e.target.closest && e.target.closest('#afk-rebirth-tag'); if (t) { e.stopPropagation(); pop(); } } catch (x) {} }, true);
  W.__afkTitleBook = { BOOK: BOOK, owned: owned, tip: tip, wiki: wiki };
})();

}catch(e){try{console.error("[pack] afk-titles.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  var FIXED_MAPS = [
    { v: 'dark_elf_sanctuary', t: '黑暗妖精聖地' },
    { v: 'pride_2_10', t: '傲慢之塔2~10樓' }
  ];

  function enabled() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('trackmaps'); }

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'trackmaps', name: '追蹤可選的地圖變多', def: true, group: '遊戲玩法',
      desc: '可以追蹤黑暗妖精聖地、傲慢之塔2~10樓與象牙塔密室等隱藏區域'
    });
  }

  
  
  function hiddenMaps() {
    var out = [];
    if (typeof HIDDEN_AREA_PARENT === 'undefined' || typeof HIDDEN_AREA_NAMES === 'undefined') return out;
    for (var parent in HIDDEN_AREA_PARENT) {
      var v = HIDDEN_AREA_PARENT[parent], name = HIDDEN_AREA_NAMES[v];
      if (!name) continue;
      var pe = (typeof mapEntryOf === 'function') ? mapEntryOf(parent) : null;
      out.push({ v: v, t: name + (pe && pe.t ? '（' + pe.t + '）' : '') });
    }
    return out;
  }

  
  
  
  
  function floorClosed(v) {
    try {
      if (!window.AFK_EXTRA || typeof AFK_EXTRA.floorHidden !== 'function' || !AFK_EXTRA.floorHidden(v)) return false;
      var P = (typeof player !== 'undefined') ? player : null, now = Date.now();
      if (P && P.tracking && P.tracking.map === v && P.tracking.until > now) return false;
      if (P && P.bossTracking && P.bossTracking.map === v && P.bossTracking.until > now) return false;
      return true;
    } catch (e) { return false; }
  }

  function init() {
    var orig = window.obelMapList;
    if (typeof orig !== 'function') { console.warn('[AFK-trackmaps] 缺 obelMapList，停用'); return; }
    window.obelMapList = function () {
      var out = orig.apply(this, arguments);
      if (Array.isArray(out)) out = out.filter(function (x) { return !x || !floorClosed(x.v); });   
      if (!enabled() || !Array.isArray(out)) return out;
      if (typeof DB === 'undefined' || !DB.maps) return out;   
      FIXED_MAPS.concat(hiddenMaps()).forEach(function (e) {
        if (!DB.maps[e.v]) return;
        if (out.some(function (x) { return x && x.v === e.v; })) return;   
        out.push({ v: e.v, t: e.t });
      });
      return out;
    };
    console.log('[AFK-trackmaps] hooks OK — 追蹤選單補上 ' + (FIXED_MAPS.length + hiddenMaps().length) + ' 張圖。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-trackmaps.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  function on(type) {
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('relicguard')) return false;
    
    try { var f = player.qjFilter && type && player.qjFilter[type]; if (f && f.relic === false) return false; } catch (e) {}
    return true;
  }

  
  function selectable(type) {
    return _qjEligibleItems(type).filter(function (i) { return !isRelic(DB.items[i.id]); });
  }

  function init() {
    var missing = ['quickJunkSelectAll', 'buildQuickHeader', '_qjEligibleItems', 'isRelic', 'renderTabs']
      .filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length || typeof quickJunk === 'undefined') {
      console.warn('[AFK-relicguard] 缺少核心函式/狀態（' + (missing.join(',') || 'quickJunk') + '），遺物保護停用。');
      return;
    }

    var origSelectAll = window.quickJunkSelectAll;
    window.quickJunkSelectAll = function (type, checked) {
      if (!on(type)) return origSelectAll.apply(this, arguments);
      var st = quickJunk[type];
      selectable(type).forEach(function (i) { if (checked) st.sel[i.uid] = true; else delete st.sel[i.uid]; });
      renderTabs(true);
    };

    var origHeader = window.buildQuickHeader;
    window.buildQuickHeader = function (type) {
      var hdr = origHeader.apply(this, arguments);
      if (!on(type) || !quickJunk[type] || !quickJunk[type].active) return hdr;
      try {
        var cb = hdr.querySelector('label input[type="checkbox"]');
        if (!cb) return hdr;
        var list = selectable(type), sel = quickJunk[type].sel;
        var all = list.length > 0 && list.every(function (i) { return sel[i.uid]; });
        cb.checked = all;
        cb.indeterminate = !all && list.some(function (i) { return sel[i.uid]; });
      } catch (e) {}
      return hdr;
    };

    console.log('[AFK-relicguard] hooks OK — 快速廢品的「全選」不再包含遺物。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-relicguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  
  var MISSING_TAGS = {
    relic_wing_chaos_blades: ['雙刀'],      
    relic_monkey_staff: ['單手鈍器']        
  };
  
  var MISSING_FIELDS = {
    relic_scorch_greatsword: { eff: 'cleave' },   
    relic_cold_blueflame: { weakExpose: true },   
    relic_lava_nozzle: { weakExpose: true }
  };
  
  

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'wpnfix', name: '補武器漏掉的特效', group: '遊戲玩法', def: true,
      desc: '幾把武器的說明有寫、原版卻沒生效的特效（切割、弱點曝光、鈍擊、出血精通、內建魔法沒吃到幻覺套裝…）補回來'
    });
  }
  function on() { try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('wpnfix'); } catch (e) { return true; } }

  
  
  window.__afkIlluWpnFix = on;

  
  if (typeof window.getWeaponTags === 'function') {
    var _orig = window.getWeaponTags;
    window.getWeaponTags = function (id) {
      var tags = _orig.apply(this, arguments);
      if (tags && tags.length) return tags;   
      var fix = on() ? MISSING_TAGS[id] : null;
      return fix || tags;                     
    };
  } else {
    console.warn('[AFK-wpnfix] 找不到 getWeaponTags，武器分類補丁停用（其餘照常）。');
  }

  
  
  var patched = 0;
  try {
    if (on() && typeof DB !== 'undefined' && DB.items) {
      for (var id in MISSING_FIELDS) {
        var d = DB.items[id]; if (!d) continue;
        var f = MISSING_FIELDS[id];
        for (var k in f) { if (!d[k]) { d[k] = f[k]; patched++; } }   
      }
    }
    
    
    if (typeof DB !== 'undefined' && DB.items) {
      for (var tid in MISSING_TAGS) { if (DB.items[tid]) delete DB.items[tid]._spdFam; }
    }
  } catch (e) {}

  console.log('[AFK-wpnfix] hooks OK — 補了 ' + Object.keys(MISSING_TAGS).length + ' 件武器的分類、' + patched + ' 個漏填欄位，幻覺套裝鉤子已就位。');
})();

}catch(e){try{console.error("[pack] afk-wpnfix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'enhtarget', name: '快速強化可衝到 +15', group: '遊戲介面', def: true,
      desc: '「⚡ 快速強化」的目標可以選到 +15（原本只到 +12）'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('enhtarget'); }

  var MAX_TARGET = 15;   

  function init() {
    if (typeof window.buildQuickEnhanceHeader !== 'function' || typeof quickEnh === 'undefined') {
      console.warn('[AFK-enhtarget] 缺少核心函式/狀態(buildQuickEnhanceHeader/quickEnh),快速強化上限擴充停用。');
      return;
    }
    var orig = window.buildQuickEnhanceHeader;
    window.buildQuickEnhanceHeader = function (type) {
      var hdr = orig.apply(this, arguments);
      try {
        if (!on()) return hdr;
        var st = quickEnh[type];
        var sel = hdr && hdr.querySelector ? hdr.querySelector('select[id^="qe-target-"]') : null;
        if (!st || !st.active || !sel) return hdr;
        for (var t = 13; t <= MAX_TARGET; t++) {
          var op = document.createElement('option');
          op.value = t; op.textContent = '+' + t;
          if ((st.target || 0) === t) op.selected = true;
          sel.appendChild(op);
        }
      } catch (e) {}
      return hdr;
    };
    console.log('[AFK-enhtarget] hooks OK — 快速強化目標值可選到 +' + MAX_TARGET + '。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-enhtarget.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var QCP = function () { return (typeof questCls === 'function') ? questCls(player) : player.cls; };   

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'retrial', name: '試煉批次兌換', group: '遊戲玩法', def: true,
      desc: '試煉面板可一次兌換多份獎勵（12-07 起試煉道具達到需求數量就停止掉落，試煉完成後多的會收走）'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('retrial'); }

  var MAX_EX = 100;   

  
  function inject(html, extraHtml) {
    var i = html.lastIndexOf('</div>');
    if (i < 0) return html;
    return html.slice(0, i) + extraHtml + html.slice(i);
  }

  function rerender(rr) {
    if (typeof window._trialRerender === 'function') _trialRerender(rr);
    else if (typeof closeNpcInteraction === 'function') closeNpcInteraction();
  }

  
  function setsOfQ(c) {
    var n = Infinity;
    c.reqs.forEach(function (p) { n = Math.min(n, Math.floor(questCountId(p[0]) / (p[1] || 1))); });
    return isFinite(n) ? n : 0;
  }
  function qtyVal(id, max) {
    var el = document.getElementById(id), v = el ? parseInt(el.value) : 1;
    if (!v || v < 1) v = 1;
    return Math.min(v, max);
  }
  
  function grant(rewardIds, times) {
    var _sv = _tradLootCtx; _tradLootCtx = true;
    try {
      for (var i = 0; i < times; i++) rewardIds.forEach(function (id) { gainItem(id, 1, false, false); });
    } finally { _tradLootCtx = _sv; }
  }

  
  function blockHTML(matsHtml, sets, qk, exCall, rewardNote) {
    var h = '<div class="mt-2 p-2 rounded border border-slate-600">'
      + '<div class="text-sky-300 font-bold text-xs mb-1">多出來的材料可以再換</div>'
      + '<div class="text-xs text-slate-400 mb-1">目前持有：' + matsHtml + (rewardNote || '') + '</div>';
    if (sets >= 1) {
      var cap = Math.min(sets, MAX_EX);
      h += '<div class="flex items-center gap-2 flex-wrap">'
        + '<input id="' + qk + '" type="number" min="1" max="' + cap + '" value="1" onclick="event.stopPropagation()"'
        + ' class="w-16 bg-slate-900 border border-slate-600 text-white text-center rounded py-1">'
        + '<button class="btn px-3 py-1 text-sm font-bold bg-slate-700 border-slate-500" onclick="document.getElementById(\'' + qk + '\').value=' + cap + '">全部</button>'
        + '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-1 px-4 font-bold text-sm" onclick="' + exCall + '">兌換（最多 ×' + cap + '）</button>'
        + (sets > MAX_EX ? '<span class="text-xs text-slate-500">單次上限 ' + MAX_EX + '，可分多次兌換</span>' : '')
        + '</div>';
    } else {
      h += '<div class="text-xs text-slate-500">材料不足 1 份，無法兌換。</div>';
    }
    return h + '</div>';
  }

  window.AFK_RETRIAL = {
    exQ: function (key, rr) {
      if (!on()) return;
      var c = TRIAL_Q[key];
      if (!c || !player || !player.cls || QCP() !== c.cls || trialQState(key) !== 2) return;
      var sets = setsOfQ(c);
      if (sets < 1) { logSys('<span class="text-red-400 font-bold">材料不足，無法兌換。</span>'); return; }
      var n = qtyVal('afk-rt-qty-' + key, Math.min(sets, MAX_EX));
      c.reqs.forEach(function (p) { questConsumeId(p[0], (p[1] || 1) * n); });
      grant(c.rewards, n);
      logSys('<span class="c-legend font-bold">多餘材料兌換 ×' + n + '：</span><span class="text-amber-200">獲得 '
        + c.rewards.map(function (id) { return DB.items[id].n + '×' + n; }).join('、') + '。</span>');
      saveGame(); if (typeof renderTabs === 'function') renderTabs(); rerender(rr);
    },
    ex50: function () {
      if (!on() || !player || !player.cls) return;
      var cfg = TRIAL_50_CFG[QCP()];
      if (!cfg) return;
      var need = cfg.exMatCnt || 1, sets = Math.floor(questCountId(cfg.exMat) / need);
      if (sets < 1) { logSys('<span class="text-red-400 font-bold">材料不足，無法兌換。</span>'); return; }
      var n = qtyVal('afk-rt-qty-t50', Math.min(sets, MAX_EX));
      questConsumeId(cfg.exMat, need * n);
      grant(cfg.rewards.map(function (r) { return r.id; }), n);
      logSys('<span class="c-legend font-bold">多餘材料兌換 ×' + n + '：</span><span class="text-amber-200">獲得 '
        + cfg.rewards.map(function (r) { return r.nm + '×' + n; }).join('、') + '。</span>');
      saveGame(); if (typeof renderTabs === 'function') renderTabs();
      var f = window['AFK_RETRIAL_R50_' + cfg.npc];   
      if (typeof f === 'function') { var _c = document.getElementById('interaction-content'); if (_c) { f(_c); return; } }
      if (typeof closeNpcInteraction === 'function') closeNpcInteraction();
    }
  };

  function init() {
    var missing = ['trialQHTML', 'build50TrialHTML', 'trialQState', 'trialItemActive', 'questCountId', 'questConsumeId', 'gainItem', 'saveGame', 'logSys']
      .filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length || typeof TRIAL_Q === 'undefined' || typeof TRIAL_50_CFG === 'undefined'
      || typeof TRIAL_ITEM_Q === 'undefined' || typeof TRIAL50_ITEM === 'undefined') {
      console.warn('[AFK-retrial] 缺少核心函式/資料（' + (missing.join(',') || 'TRIAL_*') + '），試煉批次兌換停用。');
      return;
    }

    
    
    
    
    var origActive = window.trialItemActive;
    window.trialItemActive = function (id) {
      var r = origActive.apply(this, arguments);
      return r;   
      if (r || !on()) return r;
      try {
        if (!player || !player.cls) return r;
        var ks = TRIAL_ITEM_Q[id];
        if (ks) return ks.some(function (k) { return TRIAL_Q[k].cls === QCP() && trialQState(k) >= 1; });
        var t = TRIAL50_ITEM[id];
        if (t && t.ex && QCP() === t.cls) {
          var cfg = TRIAL_50_CFG[QCP()];
          return !!cfg && (player.trialStage || 0) >= cfg.stages.length + 1;
        }
      } catch (e) {}
      return r;
    };

    
    var sweep = function () {
      try {
        var p = player; if (!p || !p.cls || !Array.isArray(p.inv) || p.classicMode) return;
        var gone = {}, keep = function (id) {
          var ks = TRIAL_ITEM_Q[id];
          if (ks) { var mine = ks.filter(function (k) { return TRIAL_Q[k] && TRIAL_Q[k].cls === QCP(); }); if (!mine.length) return true; return !mine.every(function (k) { return trialQState(k) === 2; }); }
          var t = TRIAL50_ITEM[id];
          if (t && !t.ex && t.cls === QCP()) return !((p.trialStage || 0) > t.stage);
          return true;
        };
        for (var i = p.inv.length - 1; i >= 0; i--) {
          var it = p.inv[i]; if (!it || it.lock || !(TRIAL_ITEM_Q[it.id] || TRIAL50_ITEM[it.id]) || keep(it.id)) continue;
          gone[it.id] = (gone[it.id] || 0) + Math.max(1, Number(it.cnt) || 1); p.inv.splice(i, 1);
        }
        var ks2 = Object.keys(gone); if (!ks2.length) return;
        logSys('<span class="text-slate-300">試煉已經完成，用不到的試煉道具收走了：' + ks2.map(function (id) { return ((DB.items[id] || {}).n || id) + ' ×' + gone[id].toLocaleString(); }).join('、') + '。</span>');
        try { if (typeof renderTabs === 'function') renderTabs(true); saveGame(); } catch (e) {}
      } catch (e) {}
    };
    setInterval(sweep, 30000); setTimeout(sweep, 5000);
    window.AFK_RETRIAL_SWEEP = sweep;

    var origQ = window.trialQHTML;
    window.trialQHTML = function (key, rr) {
      var out = origQ.apply(this, arguments);
      try {
        var c = TRIAL_Q[key];
        
        
        
        if (!on() || !out || !c || trialQState(key) !== 2 || !(c.rewards || []).length || setsOfQ(c) < 1) return out;
        var matsHtml = c.reqs.map(function (p) { return DB.items[p[0]].n + '×' + questCountId(p[0]); }).join('、');
        var rw = '　→ 每份獎勵：' + c.rewards.map(function (id) { return DB.items[id].n; }).join('＋');
        return inject(out, blockHTML(matsHtml, setsOfQ(c), 'afk-rt-qty-' + key,
          'AFK_RETRIAL.exQ(\'' + key + '\',\'' + rr + '\')', rw));
      } catch (e) {}
      return out;
    };

    var orig50 = window.build50TrialHTML;
    window.build50TrialHTML = function (npcName) {
      var out = orig50.apply(this, arguments);
      try {
        if (!on() || !player || !player.cls) return out;
        var cfg = TRIAL_50_CFG[QCP()];
        if (!cfg || cfg.npc !== npcName) return out;
        var st = player.trialStage || 0, nStages = cfg.stages.length;
        if (st < nStages + 1) return out;   
        
        var R50 = { '迪嘉勒廷': 'renderDigallatin', '希蓮恩': 'renderShenien', '多文': 'renderDuwen', '普洛凱爾': 'renderProcel' };
        window['AFK_RETRIAL_R50_' + npcName] = R50[npcName] ? window[R50[npcName]] : null;
        var need = cfg.exMatCnt || 1;
        if (Math.floor(questCountId(cfg.exMat) / need) < 1) return out;   
        var matsHtml = cfg.exMatNm + '×' + questCountId(cfg.exMat) + '（每份需 ' + need + ' 個）';
        var rw = '　→ 每份獎勵：' + cfg.rewards.map(function (r) { return r.nm; }).join('＋');
        var block = '<div class="px-4 pb-4">'
          + blockHTML(matsHtml, Math.floor(questCountId(cfg.exMat) / need), 'afk-rt-qty-t50', 'AFK_RETRIAL.ex50()', rw)
          + '</div>';
        return out + block;   
      } catch (e) {}
      return out;
    };

    console.log('[AFK-retrial] hooks OK — 試煉批次兌換/持續掉落就緒。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-retrial.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'attrbatch', name: '一鍵附魔（碧恩）', group: '遊戲玩法', def: true,
      desc: '象牙塔碧恩的「賦予屬性」可以選目標階段／星數，一次把卷軸燒到定位'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('attrbatch'); }

  
  var MUTE = ['logSys', 'calcStats', 'updateUI', 'renderTabs', 'saveGame', 'renderBianAttr'];
  var ELE_NAMES = { fire: '🔥 火', water: '💧 水', wind: '🌪 風', earth: '⛰ 地' };   
  var ELE_PLAIN = { fire: '火', water: '水', wind: '風', earth: '地' };
  var TARGETS = ['t1', 't2', 't3', 't4', 't5', 's1', 's2', 's3'];

  var S = { slot: 'wpn', ele: '', target: 't5' };   

  function tgtLabel(v) { return v.charAt(0) === 't' ? ('第' + v.slice(1) + '階') : ('★' + v.slice(1)); }
  function stars(n) { var s = ''; for (var i = 0; i < n; i++) s += '★'; return s; }
  function plain(html) { return String(html == null ? '' : html).replace(/<[^>]*>/g, '').trim(); }
  function scrollCnt(id) { var it = player.inv.find(function (i) { return i.id === id; }); return it ? (it.cnt || 0) : 0; }
  function skName(id) { return (DB.skills[id] && DB.skills[id].n) || id; }

  function slotList() {
    var out = [{ k: 'wpn', n: '武器' }];
    if (player && player.eq && player.eq.offwpn) out.push({ k: 'offwpn', n: '副手武器' });
    return out;
  }
  
  function attrText(it) {
    if (!it) return '（未裝備）';
    var a = getAttrAffix(it.attr), m = getAttrMagicProc(it);
    var s = a ? (a.n + ' 第' + a.tier + '階') : '無屬性';
    if (m) s += '　' + stars(m.star) + ' ' + skName(m.skId) + ' ' + m.rate + '%';
    return s;
  }
  
  function reached(it, ele, target) {
    var a = getAttrAffix(it.attr);
    if (!a || a.ele !== ele) return false;
    if (target.charAt(0) === 't') return a.tier >= Number(target.slice(1));
    if (a.tier < 5) return false;
    var m = getAttrMagicProc(it);
    return !!m && m.star >= Number(target.slice(1));
  }

  function blockHTML() {
    var slots = slotList();
    if (!slots.some(function (s) { return s.k === S.slot; })) S.slot = 'wpn';
    var it = player.eq[S.slot];
    var cur = it ? getAttrAffix(it.attr) : null;
    if (!S.ele || !ATTR_SCROLLS[S.ele]) S.ele = cur ? cur.ele : 'fire';

    var h = '<div class="mt-1 p-2 rounded border border-slate-600">'
      + '<div class="text-sky-300 font-bold text-xs mb-1">🔌 外掛一鍵附魔</div>';

    if (!it) return h + '<div class="text-xs text-slate-500">請先裝備武器。</div></div>';

    var cfg = ATTR_SCROLLS[S.ele], have = scrollCnt(cfg.id);
    h += '<div class="text-xs text-slate-400 mb-2">目前：<span class="text-slate-200">' + attrText(it) + '</span></div>';

    var slotSel = '';
    if (slots.length > 1) {
      slotSel = '<select onchange="AFK_ATTRBATCH.pick(\'slot\',this.value)" class="bg-slate-800 border border-slate-600 text-slate-200 text-xs font-bold rounded px-1 py-1">'
        + slots.map(function (s) { return '<option value="' + s.k + '"' + (s.k === S.slot ? ' selected' : '') + '>' + s.n + '</option>'; }).join('')
        + '</select>';
    }
    var eleSel = '<select onchange="AFK_ATTRBATCH.pick(\'ele\',this.value)" class="bg-slate-800 border border-slate-600 text-slate-200 text-xs font-bold rounded px-1 py-1">'
      + Object.keys(ATTR_SCROLLS).map(function (e) { return '<option value="' + e + '"' + (e === S.ele ? ' selected' : '') + '>' + ELE_NAMES[e] + '</option>'; }).join('')
      + '</select>';
    var tgtSel = '<select onchange="AFK_ATTRBATCH.pick(\'target\',this.value)" class="bg-slate-800 border border-slate-600 text-slate-200 text-xs font-bold rounded px-1 py-1">'
      + TARGETS.map(function (t) { return '<option value="' + t + '"' + (t === S.target ? ' selected' : '') + '>' + tgtLabel(t) + '</option>'; }).join('')
      + '</select>';

    h += '<div class="flex items-center gap-1 flex-wrap text-xs text-slate-400 mb-1">'
      + (slotSel ? '部位 ' + slotSel + '　' : '') + '屬性 ' + eleSel + '　目標 ' + tgtSel + '</div>'
      + '<div class="flex items-center gap-2 flex-wrap text-xs text-slate-400">最多消耗'
      + '<input id="afk-ab-qty" type="number" min="1" max="' + have + '" value="' + have + '" onclick="event.stopPropagation()"'
      + ' class="w-20 bg-slate-900 border border-slate-600 text-white text-center rounded py-1">張'
      + '<button class="btn px-2 py-1 text-xs font-bold bg-slate-700 border-slate-500" onclick="document.getElementById(\'afk-ab-qty\').value=' + have + '">全部</button>'
      + '<span class="' + (have > 0 ? 'text-slate-400' : 'text-red-400') + '">持有 ' + have + ' 張</span>'
      + '<button class="btn bg-emerald-800 hover:bg-emerald-700 py-1 px-4 font-bold text-sm ml-auto"'
      + (have > 0 ? ' onclick="AFK_ATTRBATCH.run()"' : ' disabled') + '>一鍵附魔</button>'
      + '</div>';

    if (reached(it, S.ele, S.target)) h += '<div class="text-xs text-emerald-300 mt-1">已達成此目標。</div>';
    else if (cur && cur.ele !== S.ele) h += '<div class="text-xs text-red-300 mt-1">⚠ 與目前屬性不同：一旦成功會變成 ' + ELE_PLAIN[S.ele] + ' 第1階，原本的 ' + cur.n + ' 與附加魔法會消失。</div>';
    return h + '</div>';
  }

  function repaint() {
    var el = document.getElementById('interaction-content');
    if (el && typeof renderBianAttr === 'function') renderBianAttr(el);
  }

  
  function doRun(slotKey, ele, target, limit) {
    var cfg = ATTR_SCROLLS[ele];
    var it0 = player.eq[slotKey];
    var before = attrText(it0);
    var used = 0, attrWin = 0, magicWin = 0, stop = '';
    var msgs = [];
    var saved = {};

    MUTE.forEach(function (k) { saved[k] = window[k]; });
    window.logSys = function (m) { msgs.push(m); };
    window.calcStats = window.updateUI = window.renderTabs = window.saveGame = window.renderBianAttr = function () {};
    try {
      while (used < limit) {
        var it = player.eq[slotKey];
        if (!it) { stop = '武器已不在該欄位。'; break; }
        if (reached(it, ele, target)) break;
        var c0 = scrollCnt(cfg.id);
        if (c0 <= 0) { stop = '卷軸用完了。'; break; }
        var a0 = getAttrAffix(it.attr), m0 = getAttrMagicProc(it);
        msgs.length = 0;
        doBianAttr(slotKey, ele);
        var c1 = scrollCnt(cfg.id);
        if (c1 >= c0) { stop = plain(msgs[msgs.length - 1]) || '被擋下了。'; break; }   
        used += c0 - c1;
        var a1 = getAttrAffix(it.attr), m1 = getAttrMagicProc(it);
        if ((a1 ? a1.ele + a1.tier : '') !== (a0 ? a0.ele + a0.tier : '')) attrWin++;
        if ((m1 ? m1.skId + m1.star : '') !== (m0 ? m0.skId + m0.star : '')) magicWin++;
      }
    } finally {
      MUTE.forEach(function (k) { window[k] = saved[k]; });
    }

    calcStats(); updateUI(); renderTabs(true); saveGame();
    var itN = player.eq[slotKey];
    var parts = [];
    if (attrWin) parts.push('屬性成功 ' + attrWin + ' 次');
    if (magicWin) parts.push('魔法成功 ' + magicWin + ' 次');
    logSys('<span class="c-legend font-bold">🔌 一鍵附魔（目標 ' + tgtLabel(target) + '）：</span>消耗 ' + used + ' 張 '
      + cfg.n + '，<span class="text-slate-400">' + before + '</span> ⇒ <span class="text-amber-200">' + attrText(itN) + '</span>'
      + (parts.length ? '（' + parts.join('、') + '）' : '') + '。'
      + (stop ? '<span class="text-amber-300"> 中止：' + stop + '</span>' : ''));
    repaint();
  }

  window.AFK_ATTRBATCH = {
    pick: function (k, v) { S[k] = v; repaint(); },
    run: function () {
      if (!on()) return;
      var slotKey = S.slot, ele = S.ele, target = S.target;
      var it = player.eq[slotKey];
      if (!it) { logSys('<span class="text-red-400">該欄位沒有裝備武器。</span>'); return; }
      if (reached(it, ele, target)) { logSys('<span class="text-amber-300">已達成 ' + tgtLabel(target) + '，不需要再燒卷軸。</span>'); return; }
      var cfg = ATTR_SCROLLS[ele], have = scrollCnt(cfg.id);
      if (have < 1) { logSys('<span class="text-red-400">缺少 ' + cfg.n + '。</span>'); return; }
      var el = document.getElementById('afk-ab-qty');
      var qty = el ? parseInt(el.value, 10) : have;
      if (!qty || qty < 1) qty = have;
      var limit = Math.min(qty, have);

      var cur = getAttrAffix(it.attr);
      var msg = '對 ' + plain(getItemFullName(it)) + ' 使用 ' + cfg.n + '，衝到「' + tgtLabel(target) + '」。\n'   
        + '本次最多消耗 ' + limit + ' 張（持有 ' + have + ' 張）。\n目前：' + attrText(it);
      if (cur && cur.ele !== ele) msg += '\n⚠ 屬性不同：一旦成功會變成 ' + ELE_PLAIN[ele] + ' 第1階，原本的 ' + cur.n + ' 與附加魔法會消失。';
      if (target.charAt(0) === 's') msg += '\n⚠ 衝星會硬衝：抽到不同技能會掉回 ★1，批次不會因此停手。';

      var go = function () { doRun(slotKey, ele, target, limit); };
      if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '一鍵附魔', message: msg, okText: '開始', danger: true, onOk: go });
      else if (confirm(msg)) go();
    }
  };

  function init() {
    var missing = ['renderBianAttr', 'doBianAttr', 'getAttrAffix', 'getAttrMagicProc', 'getItemFullName', 'logSys', 'saveGame', 'calcStats', 'updateUI', 'renderTabs']
      .filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length || typeof ATTR_SCROLLS === 'undefined') {
      console.warn('[AFK-attrbatch] 缺少核心函式/資料（' + (missing.join(',') || 'ATTR_SCROLLS') + '），一鍵附魔停用。');
      return;
    }
    var orig = window.renderBianAttr;
    window.renderBianAttr = function (el) {
      var r = orig.apply(this, arguments);
      try {
        if (on() && el && player && player.eq) {
          var host = el.firstElementChild || el;   
          host.insertAdjacentHTML('beforeend', blockHTML());
        }
      } catch (e) {}
      return r;
    };
    console.log('[AFK-attrbatch] hooks OK — 碧恩一鍵附魔就緒。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-attrbatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dualele', name: '雙屬性武器', group: '遊戲玩法', seal: true, def: true,
    desc: '本身有屬性的武器再賦予不同屬性時，兩種屬性同時有效' });
  function on() { return !T || T.enabled('dualele'); }

  var ELES = { fire: '火', water: '水', wind: '風', earth: '地' };
  var P = function () { return typeof player !== 'undefined' ? player : null; };

  
  function pairOf(owner, inst, def) {
    if (!on()) return null;
    var p = P(); if (p && p.classicMode) return null;
    if (!inst) { var o = owner || p; inst = o && o.eq && o.eq.wpn; }
    if (!inst || typeof DB === 'undefined') return null;
    var d = DB.items[inst.id]; if (!d || d.type !== 'wpn') return null;
    if (def && def !== d) return null;   
    var a = d.ele;
    if (!ELES[a] || typeof getAttrAffix !== 'function') return null;
    var aff = getAttrAffix(inst.attr), b = aff && aff.ele;
    if (!ELES[b] || a === b) return null;
    return { a: a, b: b };
  }
  
  
  function eleSet(owner, inst, noGuard) {
    if (!on()) return null;
    var p = P(); if (p && p.classicMode) return null;
    var o = owner || p; if (!o || !o.eq || typeof DB === 'undefined') return null;
    var out = [], add = function (e) { if (ELES[e] && out.indexOf(e) < 0) out.push(e); };
    try {
      var w = inst || o.eq.wpn, wd = w && DB.items[w.id];
      if (w && wd) { add(typeof getWpnEle === 'function' ? getWpnEle(w, wd, o) : wd.ele); var pr = pairOf(o, w); if (pr) { add(pr.a); add(pr.b); } }
      var off = o.eq.offwpn, od = off && typeof off === 'object' && DB.items[off.id];
      if (od && od.type === 'wpn') { add(od.ele); try { var af = typeof getAttrAffix === 'function' && getAttrAffix(off.attr); if (af) add(af.ele); } catch (e) {} }
      var sh = o.eq.shield, sd = sh && typeof sh === 'object' && DB.items[sh.id];
      if (!noGuard && sd && sd.eleWpnMult) add(sd.eleWpnMult.ele);
      if (!noGuard && o.d && o.d.eleWpnMult) add(o.d.eleWpnMult.ele);
    } catch (e) {}
    return out.length ? out : null;
  }
  W.__afkEleSet = function (owner, inst) { return eleSet(owner, inst); };
  W.__afkElIs = function (c, x) { return !!c && (c.element === x || c.element2 === x || !!(c.elements && c.elements.indexOf(x) >= 0)); };
  function ecm(e, te) { return typeof elementCounterMult === 'function' ? elementCounterMult(e, te) : 1; }

  
  W.__afkDualEleMult = function (m, owner, inst, defEle) {
    var set = eleSet(owner, inst);
    if (set) { var best = m; set.forEach(function (e) { best = Math.max(best, ecm(e, defEle)); }); return best; }
    var pr = pairOf(owner, inst); if (!pr) return m;
    return Math.max(m, ecm(pr.a, defEle), ecm(pr.b, defEle));
  };
  
  W.__afkDualEleHas = function (ele, want, owner, inst) {
    if (ele === want) return true;
    
    var o2 = owner || P(), guardAsk = !!(o2 && o2.d && o2.d.eleWpnMult && o2.d.eleWpnMult.ele === want);
    var set = eleSet(owner, inst, guardAsk); if (set && set.indexOf(want) >= 0) return true;
    var pr = pairOf(owner, inst); if (!pr) return false;
    return (ele === pr.a || ele === pr.b) && (want === pr.a || want === pr.b);
  };
  
  W.__afkDualElePartner = function (ele, owner, inst, def) {
    var pr = pairOf(owner, inst, def);
    if (!pr) { var set = eleSet(owner); if (set) { for (var i = 0; i < set.length; i++) if (set[i] !== ele) return set[i]; } return null; }
    return ele === pr.a ? pr.b : ele === pr.b ? pr.a : null;
  };
  W.__afkDualElePair = function (inst) { return pairOf(null, inst); };

  
  if (typeof W.getWpnEle === 'function') {
    var oEle = W.getWpnEle;
    W.getWpnEle = function (wpnInst, wpnBase, owner) {
      var r = oEle.apply(this, arguments);
      try { var pr = wpnInst && pairOf(owner, wpnInst, wpnBase); if (pr && r === pr.b) return pr.a; } catch (e) {}
      return r;
    };
  } else console.warn('[afk-dualele] 找不到 getWpnEle，停用');

  
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (item) {
      var h = oDesc.apply(this, arguments);
      try {
        var pr = item && pairOf(null, item);
        if (pr && typeof h === 'string') {
          h = h.replace('一般攻擊轉為' + ELES[pr.b] + '屬性', '一般攻擊再加上' + ELES[pr.b] + '屬性');
          h += '<br><span class="text-amber-200 font-bold">【屬性：' + ELES[pr.a] + '＋' + ELES[pr.b] + '】</span>'
            + '<span class="text-amber-100">兩種屬性同時有效：打怪的屬性剋制取對你較有利的一種，兩種屬性的弱點加成都吃得到。</span>';
        }
      } catch (e) {}
      return h;
    };
  }
})();

}catch(e){try{console.error("[pack] afk-dualele.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'batchenh', name: '同款批次強化', group: '遊戲介面', def: true,
      desc: '物品視窗可把背包裡同款裝備一次強化多件'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('batchenh'); }

  var MUTE = ['logSys', 'calcStats', 'renderTabs', 'saveGame', 'closeModal'];
  var EDGE = '#765036', GOLD = '#e8c48a', INK = '#ddd8d2', SUB = '#b3aa9e';

  
  function plain(html) { return String(html == null ? '' : html).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function enOf(it) { return Number(it && it.en) || 0; }
  function fmtEn(en) { return en < 0 ? String(en) : '+' + en; }
  function busy() { return typeof state !== 'undefined' && state && state.ff; }

  
  function scrollIds(d) {
    if (d.type === 'wpn') return { norm: 'scroll_weapon', bless: 'scroll_weapon_b' };
    if (d.type === 'arm') return { norm: 'scroll_armor', bless: 'scroll_armor_b' };
    if (d.type === 'acc') return { norm: 'scroll_acc', bless: null };
    return null;
  }
  function scrollCnt(id) {
    if (!id) return 0;
    var n = 0;
    player.inv.forEach(function (i) { if (i.id === id) n += (i.cnt || 0); });
    return n;
  }
  function scrollStack(id) { return player.inv.find(function (i) { return i.id === id && (i.cnt || 0) > 0; }) || null; }

  
  function enhanceable(it, d) {
    if (!it || !d) return false;
    if (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc') return false;
    if (d.isArrow || d.noEnhance || d.afkZomg) return false;
    if (typeof isRelic === 'function' && isRelic(d)) return false;   
    if (typeof _qeCanSelect === 'function') {   
      var t = d.type === 'wpn' ? 'wpn' : 'arm';
      if (!_qeCanSelect(d, Object.assign({}, it, { lock: false }), t)) return false;
    }
    return true;
  }
  function groupKey(it) {
    var nm = '';
    try { nm = getItemFullName(Object.assign({}, it, { cnt: 1 })); } catch (e) { nm = ''; }   
    return it.id + '|' + enOf(it) + '|' + nm;
  }
  
  function groupOf(uidOrItem) {
    var it = typeof uidOrItem === 'object' ? uidOrItem : player.inv.find(function (i) { return i.uid === uidOrItem; });
    if (!it || player.inv.indexOf(it) < 0) return null;   
    var d = DB.items[it.id];
    if (!enhanceable(it, d)) return null;
    var key = groupKey(it);
    var entries = player.inv.filter(function (i) { return !i.lock && i.id === it.id && enhanceable(i, d) && groupKey(i) === key; });
    var count = 0;
    entries.forEach(function (e) { count += (e.cnt || 1); });
    return { item: it, d: d, key: key, entries: entries, count: count, en: enOf(it),
             cap: enhanceCap(d), safe: d.safe || 0, ids: scrollIds(d) };
  }

  
  function plan(g, opt) {
    opt = opt || {};
    var n = Math.max(1, Math.min(g.count, Math.floor(Number(opt.n) || g.count)));
    var bless = !!(opt.bless && g.ids.bless && DB.items[g.ids.bless]);
    var sid = bless ? g.ids.bless : g.ids.norm;
    var mode = opt.mode === 'target' ? 'target' : 'one';
    var target = Math.min(g.cap, Math.max(g.en + 1, Math.floor(Number(opt.target) || 0) || Math.max(g.safe, g.en + 1)));
    var steps = mode === 'one' ? 1 : (target - g.en);
    var need = n * steps;                       
    var have = scrollCnt(sid);
    var risky = (mode === 'one' ? g.en : target - 1) >= g.safe;   
    var extra = g.d.type === 'wpn' && (mode === 'one' ? g.en : target - 1) >= 9;   
    return { n: n, bless: bless, sid: sid, mode: mode, target: target, need: need, have: have, risky: risky, extra: extra,
             atCap: g.en >= g.cap };
  }

  
  function run(uidOrItem, opt) {
    var res = { ok: false };
    if (!on()) { res.error = '同款批次強化已關閉。'; return res; }
    if (typeof player === 'undefined' || !player || !player.cls || !Array.isArray(player.inv)) { res.error = '尚未載入角色。'; return res; }
    if (busy()) { res.error = '離線補跑中，請等補跑結束再強化。'; return res; }
    var g = groupOf(uidOrItem);
    if (!g) { res.error = '這件裝備不能批次強化。'; return res; }
    var p = plan(g, opt);
    if (p.atCap) { res.error = '已達強化上限。'; return res; }
    if (p.have <= 0) { res.error = (DB.items[p.sid] ? DB.items[p.sid].n : '強化卷軸') + ' 不足。'; return res; }

    var name0 = plain(getItemFullName(Object.assign({}, g.item, { cnt: 1 })));
    var d = g.d, sid = p.sid, startEn = g.en;
    var queue = g.entries.slice();   
    var done = [];                   
    var touched = {};                
    var stats = { success: 0, same: 0, gone: 0, reached: 0, used: 0, untouched: 0 };
    var stop = '', msgs = [];
    var saved = {};
    MUTE.forEach(function (k) { saved[k] = window[k]; });
    window.logSys = function (m) { msgs.push(m); };
    window.calcStats = window.renderTabs = window.saveGame = window.closeModal = function () {};
    var processed = 0;
    try {
      for (var k = 0; k < p.n; k++) {
        
        var src = null;
        while (queue.length) {
          var q = queue[0];
          if (player.inv.indexOf(q) >= 0 && (q.cnt || 1) > 0 && !q.lock) { src = q; break; }
          queue.shift();
        }
        if (!src) { stop = '同款裝備不夠了。'; break; }
        var unit;
        if ((src.cnt || 1) > 1) {
          src.cnt -= 1;
          unit = Object.assign({}, src, { cnt: 1, uid: uid() });
          player.inv.push(unit);
        } else { unit = src; queue.shift(); }
        done.push(unit.uid);
        processed++;

        var tid = unit.uid, tries = 0, gone = false, blocked = false;
        while (true) {
          var t = player.inv.find(function (i) { return i.uid === tid; });
          if (!t) { gone = true; break; }
          if (p.mode === 'one' ? tries >= 1 : enOf(t) >= p.target) break;
          if (enOf(t) >= g.cap) break;
          var sc = scrollStack(sid);
          if (!sc) { stop = DB.items[sid].n + ' 用完了。'; break; }
          var c0 = sc.cnt;
          msgs.length = 0;
          activeScroll = sc;
          window.doEnhance(tid, false);   
          activeScroll = null;
          if (sc.cnt >= c0) { blocked = true; stop = plain(msgs[msgs.length - 1]) || '被擋下了。'; break; }
          tries++; stats.used += c0 - sc.cnt; touched[tid] = true;
        }
        var tN = player.inv.find(function (i) { return i.uid === tid; });
        if (!tN) stats.gone++;
        else if (enOf(tN) > startEn) { stats.success++; if (p.mode === 'target' && enOf(tN) >= p.target) stats.reached++; }
        else if (tries > 0) stats.same++;
        else { stats.untouched++; processed--; }   
        if (blocked || (stop && !gone)) break;
      }
    } catch (e) {
      console.warn('[AFK-batchenh] 執行中斷', e);
      stop = '執行中斷。';
    } finally {
      activeScroll = null;
      MUTE.forEach(function (k2) { window[k2] = saved[k2]; });
    }
    stats.untouched += Math.max(0, p.n - processed - stats.untouched);

    
    var dist = {};
    var survivors = [];
    done.forEach(function (u) {
      var it = player.inv.find(function (i) { return i.uid === u; });
      if (!it) return;
      var en = enOf(it);
      if (en !== startEn) { it.junk = false; delete it.junkSince; delete it._autoSellQty; delete it._ruleJunk; }
      if (touched[u]) dist[en] = (dist[en] || 0) + 1;
      survivors.push(it);
    });
    survivors.forEach(function (it) {
      var idx = player.inv.indexOf(it);
      if (idx < 0) return;
      player.inv.splice(idx, 1);
      try { if (!invMergeBack(it)) player.inv.push(it); } catch (e) { player.inv.push(it); }
    });

    try { calcStats(); } catch (e) {}
    try { renderTabs(true); } catch (e) {}
    try { if (player && player.cls) saveGame(); } catch (e) { console.warn('[AFK-batchenh] 存檔失敗', e); }

    var distArr = Object.keys(dist).map(Number).sort(function (a, b) { return a - b; })
      .map(function (en) { return { en: en, cnt: dist[en] }; });
    res = {
      ok: true, name: name0, id: g.item.id, startEn: startEn, mode: p.mode, target: p.mode === 'target' ? p.target : startEn + 1,
      bless: p.bless, scroll: DB.items[sid].n, requested: p.n, processed: processed,
      success: stats.success, reached: stats.reached, same: stats.same, gone: stats.gone, untouched: stats.untouched,
      used: stats.used, left: scrollCnt(sid), dist: distArr,
      distText: distArr.map(function (x) { return fmtEn(x.en) + ' ×' + x.cnt; }).join('、'), stop: stop
    };
    try {
      logSys('<span class="text-amber-300 font-bold">同款批次強化：</span>' + esc(name0) + ' ×' + processed
        + '　成功 ' + res.success + '、沒變化 ' + res.same + '、<span class="text-red-400">消失 ' + res.gone + '</span>'
        + (res.distText ? '　⇒ ' + res.distText : '') + '，用了 ' + res.used + ' 張' + res.scroll + '。'
        + (stop ? '<span class="text-amber-300"> 中止：' + esc(stop) + '</span>' : ''));
    } catch (e) {}
    return res;
  }

  
  var modal = null, card = null, layer = null, CUR = null;

  function injectCss() {
    if (document.getElementById('afk-be-css')) return;
    var PANEL = 'linear-gradient(180deg,var(--lineage-panel,#302f39) 0%,#2a2933 55%,var(--lineage-panel-deep,#24232b) 100%)';
    var BTN = 'linear-gradient(180deg,#332c2c 0%,#211e22 55%,#17161a 100%)';
    var BTN_H = 'linear-gradient(180deg,#493a34 0%,#2c2527 58%,#1b181c 100%)';
    var BTN_ON = 'linear-gradient(180deg,#704b34 0%,#3f2c26 58%,#231b1c 100%)';
    var s = document.createElement('style');
    s.id = 'afk-be-css';
    s.textContent = [
      '#afk-be-modal{display:none;position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9000;background:rgba(8,6,8,.78);align-items:center;justify-content:center;padding:16px;}',
      '#afk-be-modal.open{display:flex;}',
      '#afk-be-card{width:min(400px,100%);max-height:100%;display:flex;flex-direction:column;background:' + PANEL + ';border:2px solid ' + EDGE + ';border-radius:.35rem;color:' + INK + ';font-size:14px;line-height:1.6;box-shadow:inset 0 0 0 1px rgba(12,10,12,.78),inset 0 1px rgba(220,177,116,.14),0 10px 26px rgba(0,0,0,.7);padding:14px 16px;}',
      '#afk-be-card h3{flex:none;margin:0 0 10px;color:' + GOLD + ';font-size:16px;font-weight:bold;letter-spacing:.06em;text-shadow:1px 1px 0 #000;border-bottom:1px solid #5a3b29;padding-bottom:6px;}',
      '#afk-be-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;}',
      '.afk-be-item{display:flex;align-items:center;gap:8px;background:linear-gradient(180deg,#2b2830 0%,#211f26 100%);border:1px solid #4e3526;border-radius:.25rem;padding:6px 8px;margin-bottom:10px;}',
      '.afk-be-item img{width:28px;height:28px;object-fit:contain;flex:none;}',
      '.afk-be-item .nm{font-weight:bold;flex:1;min-width:0;}',
      '.afk-be-item .ct{color:' + SUB + ';white-space:nowrap;}',
      '.afk-be-row{display:flex;align-items:center;gap:8px;margin-bottom:9px;flex-wrap:wrap;}',
      '.afk-be-row > label.k{width:44px;flex:none;color:' + SUB + ';}',
      '.afk-be-seg{display:flex;flex:1;gap:6px;min-width:0;}',
      '.afk-be-seg button,.afk-be-btn,.afk-be-row select,.afk-be-row input[type=number]{background:' + BTN + ';border:1px solid ' + EDGE + ';border-radius:.25rem;color:#f1ede8;font-size:14px;font-family:inherit;padding:6px 8px;}',
      '.afk-be-seg button{flex:1;min-width:0;cursor:pointer;white-space:nowrap;}',
      '.afk-be-seg button:hover:not([disabled]),.afk-be-btn:hover:not([disabled]){background:' + BTN_H + ';border-color:#a97a50;}',
      '.afk-be-seg button.on{background:' + BTN_ON + ';border-color:#c0935d;color:#fff3df;font-weight:bold;}',
      '.afk-be-seg button[disabled]{opacity:.4;cursor:not-allowed;}',
      '.afk-be-row input[type=number]{width:72px;font-size:16px;padding:4px 6px;}',
      '.afk-be-row input[type=range]{flex:1;min-width:90px;accent-color:#c0935d;}',
      '.afk-be-row select{padding:4px 6px;}',
      '.afk-be-sum{background:#17161b;border:1px solid #4e3526;border-radius:.25rem;padding:8px 10px;margin:4px 0 12px;}',
      '.afk-be-sum b{color:' + GOLD + ';font-variant-numeric:tabular-nums;}',
      '.afk-be-sum .bad{color:#f87171;}.afk-be-sum .good{color:#86efac;}.afk-be-sum .warn{color:#fbbf24;}',
      '.afk-be-btns{flex:none;display:flex;gap:8px;margin-top:4px;}',
      '.afk-be-btn{flex:1;padding:9px;font-weight:bold;cursor:pointer;}',
      '.afk-be-btn.go{background:' + BTN_ON + ';border-color:#c0935d;color:#fff3df;}',
      '.afk-be-btn.danger{background:linear-gradient(180deg,#6b2a26 0%,#43201d 58%,#251515 100%);border-color:#b2504a;color:#ffe2dc;}',
      '.afk-be-btn[disabled]{opacity:.4;cursor:not-allowed;}',
      '.afk-be-res{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;text-align:center;}',
      '.afk-be-res div{background:#17161b;border:1px solid #4e3526;border-radius:.25rem;padding:6px 2px;}',
      '.afk-be-res b{display:block;font-size:20px;color:' + GOLD + ';font-variant-numeric:tabular-nums;}',
      '.afk-be-res .g b{color:#86efac;}.afk-be-res .r b{color:#f87171;}',
      '.afk-be-res span{color:' + SUB + ';font-size:13px;}',
      
      '.afk-be-open{border-color:' + EDGE + '!important;background:linear-gradient(180deg,#493a34 0%,#2c2527 58%,#1b181c 100%)!important;color:' + GOLD + '!important;}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }
  function build() {
    injectCss();
    modal = document.createElement('div');
    modal.id = 'afk-be-modal';
    modal.innerHTML = '<div id="afk-be-card"></div>';
    document.body.appendChild(modal);
    card = modal.querySelector('#afk-be-card');
    modal.addEventListener('click', function (e) { if (e.target === modal && CUR && CUR.view !== 'running') close(); });
  }
  function show() {
    if (!modal) build();
    if (!modal.classList.contains('open')) {
      modal.classList.add('open');
      layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(hide) : null;   
    }
  }
  function hide() { if (modal) modal.classList.remove('open'); layer = null; CUR = null; }
  function close() { if (layer && window.AFK_UI && AFK_UI.closeLayer) AFK_UI.closeLayer(layer); else hide(); }

  function itemHead(g, cntText) {
    var icon = '';
    try { icon = '<img src="' + getIconUrl(g.d) + '" onerror="this.style.display=\'none\'">'; } catch (e) {}
    var nm = getItemFullName(Object.assign({}, g.item, { cnt: 1 }));
    return '<div class="afk-be-item">' + icon + '<span class="nm">' + nm + '</span><span class="ct">' + cntText + '</span></div>';
  }

  function renderSetup() {
    var g = groupOf(CUR.uid);
    if (!g) { close(); return; }
    var o = CUR.opt;
    var p = plan(g, o);
    o.n = p.n; o.bless = p.bless; o.target = p.target;
    var normN = scrollCnt(g.ids.norm), blessN = g.ids.bless ? scrollCnt(g.ids.bless) : 0;
    var tOpts = '';
    for (var t = g.en + 1; t <= g.cap; t++) tOpts += '<option value="' + t + '"' + (t === p.target ? ' selected' : '') + '>' + fmtEn(t) + (t <= g.safe ? '（安定）' : '') + '</option>';

    var h = '<h3>同款批次強化</h3><div id="afk-be-body">' + itemHead(g, '背包 ' + g.count + ' 件');
    h += '<div class="afk-be-row"><label class="k">數量</label>'
      + '<input type="range" id="afk-be-n-r" min="1" max="' + g.count + '" value="' + p.n + '">'
      + '<input type="number" id="afk-be-n" min="1" max="' + g.count + '" value="' + p.n + '"></div>';
    h += '<div class="afk-be-row"><label class="k">卷軸</label><div class="afk-be-seg">'
      + '<button type="button" data-bless="0" class="' + (!p.bless ? 'on' : '') + '">一般（' + normN + '）</button>'
      + (g.ids.bless ? '<button type="button" data-bless="1" class="' + (p.bless ? 'on' : '') + '"' + (blessN > 0 ? '' : ' disabled') + '>祝福（' + blessN + '）</button>' : '')
      + '</div></div>';
    h += '<div class="afk-be-row"><label class="k">方式</label><div class="afk-be-seg">'
      + '<button type="button" data-mode="one" class="' + (p.mode === 'one' ? 'on' : '') + '">每件一張</button>'
      + '<button type="button" data-mode="target" class="' + (p.mode === 'target' ? 'on' : '') + '">逐件衝到</button>'
      + '</div><select id="afk-be-t"' + (p.mode === 'target' ? '' : ' disabled style="opacity:.4"') + '>' + tOpts + '</select></div>';
    h += '<div class="afk-be-sum">' + sumHTML(g, p) + '</div>';
    h += '</div><div class="afk-be-btns"><button type="button" class="afk-be-btn" data-act="cancel">取消</button>'
      + '<button type="button" class="afk-be-btn go" data-act="next"' + (p.have > 0 ? '' : ' disabled') + '>下一步</button></div>';
    card.innerHTML = h;

    var nR = card.querySelector('#afk-be-n-r'), nI = card.querySelector('#afk-be-n');
    var setN = function (v, from) {
      v = Math.max(1, Math.min(g.count, Math.floor(Number(v) || 1)));
      o.n = v; if (from !== nR) nR.value = v; if (from !== nI) nI.value = v;
      card.querySelector('.afk-be-sum').innerHTML = sumHTML(g, plan(g, o));
    };
    nR.addEventListener('input', function () { setN(nR.value, nR); });
    nI.addEventListener('change', function () { setN(nI.value, nI); });
    card.querySelectorAll('[data-bless]').forEach(function (b) { b.addEventListener('click', function () { o.bless = b.getAttribute('data-bless') === '1'; renderSetup(); }); });
    card.querySelectorAll('[data-mode]').forEach(function (b) { b.addEventListener('click', function () { o.mode = b.getAttribute('data-mode'); renderSetup(); }); });
    card.querySelector('#afk-be-t').addEventListener('change', function () { o.target = Number(this.value); renderSetup(); });
    card.querySelector('[data-act="cancel"]').addEventListener('click', close);
    card.querySelector('[data-act="next"]').addEventListener('click', function () { CUR.view = 'confirm'; renderConfirm(); });
  }

  function sumHTML(g, p) {
    var sn = DB.items[p.sid].n;
    var s = '強化 <b>' + p.n + '</b> 件，' + (p.mode === 'one' ? '每件一張 → ' + fmtEn(g.en + 1) + (p.bless ? ' 起' : '') : '逐件衝到 <b>' + fmtEn(p.target) + '</b>') + '<br>'
      + sn + '：需要' + (p.mode === 'one' ? ' ' : '最多 ') + '<b>' + p.need + '</b> 張，持有 <b' + (p.have < p.need ? ' class="bad"' : '') + '>' + p.have + '</b> 張';
    if (p.have <= 0) s += '<br><span class="bad">沒有' + sn + '。</span>';
    else if (p.have < p.need) s += '<br><span class="warn">卷軸不夠，用完就停。</span>';
    if (p.extra) s += '<br><span class="warn">武器 +9 起可能「沒變化」，卷軸照扣。</span>';
    s += '<br>' + (p.risky
      ? '<span class="bad">超過安定值 ' + fmtEn(g.safe) + '，失敗的裝備會消失。</span>'
      : '<span class="good">都在安定值 ' + fmtEn(g.safe) + ' 內，必定成功。</span>');
    return s;
  }

  function renderConfirm() {
    var g = groupOf(CUR.uid);
    if (!g) { close(); return; }
    var p = plan(g, CUR.opt);
    var h = '<h3>確認強化</h3><div id="afk-be-body">' + itemHead(g, '× ' + p.n)
      + '<div class="afk-be-sum">' + sumHTML(g, p) + '</div></div>'
      + '<div class="afk-be-btns"><button type="button" class="afk-be-btn" data-act="back">返回</button>'
      + '<button type="button" class="afk-be-btn ' + (p.risky ? 'danger' : 'go') + '" data-act="go">開始強化</button></div>';
    card.innerHTML = h;
    card.querySelector('[data-act="back"]').addEventListener('click', function () { CUR.view = 'setup'; renderSetup(); });
    card.querySelector('[data-act="go"]').addEventListener('click', function () {
      if (busy()) { renderError('離線補跑中，請等補跑結束再強化。'); return; }
      CUR.view = 'running';
      var r = run(CUR.uid, CUR.opt);
      if (!r.ok) { renderError(r.error); return; }
      CUR.view = 'result';
      renderResult(r);
    });
  }

  function renderResult(r) {
    var h = '<h3>強化結果</h3><div id="afk-be-body">'
      + '<div class="afk-be-item"><span class="nm">' + esc(r.name) + '</span><span class="ct">× ' + r.processed + '</span></div>'
      + '<div class="afk-be-res">'
      + (r.mode === 'target'
        ? '<div class="g"><b>' + r.reached + '</b><span>達標 ' + fmtEn(r.target) + '</span></div>'
          + '<div><b>' + (r.success - r.reached + r.same) + '</b><span>沒到目標</span></div>'
        : '<div class="g"><b>' + r.success + '</b><span>成功</span></div>'
          + '<div><b>' + r.same + '</b><span>沒變化</span></div>')
      + '<div class="r"><b>' + r.gone + '</b><span>消失</span></div></div>'
      + '<div class="afk-be-sum">'
      + (r.distText ? '現在：<b>' + esc(r.distText) + '</b><br>' : '全部消失了。<br>')
      + '用了 <b>' + r.used + '</b> 張' + esc(r.scroll) + '，剩 <b>' + r.left + '</b> 張'
      + (r.untouched ? '<br><span class="warn">' + r.untouched + ' 件沒強化到' + (r.stop ? '：' + esc(r.stop) : '。') + '</span>'
                     : (r.stop ? '<br><span class="warn">' + esc(r.stop) + '</span>' : ''))
      + '</div></div>'
      + '<div class="afk-be-btns"><button type="button" class="afk-be-btn go" data-act="ok">關閉</button></div>';
    card.innerHTML = h;
    card.querySelector('[data-act="ok"]').addEventListener('click', close);
  }
  function renderError(msg) {
    card.innerHTML = '<h3>同款批次強化</h3><div id="afk-be-body"><div class="afk-be-sum"><span class="bad">' + esc(msg) + '</span></div></div>'
      + '<div class="afk-be-btns"><button type="button" class="afk-be-btn" data-act="ok">關閉</button></div>';
    card.querySelector('[data-act="ok"]').addEventListener('click', close);
  }

  function open(uid0, opt) {
    if (!on()) return false;
    if (busy()) { try { logSys('<span class="text-amber-300">離線補跑中，請等補跑結束再強化。</span>'); } catch (e) {} return false; }
    var g = groupOf(uid0);
    if (!g) return false;
    try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
    CUR = { uid: g.item.uid, view: 'setup', opt: Object.assign({ n: g.count, bless: false, mode: 'one', target: Math.max(g.safe, g.en + 1) }, opt || {}) };
    
    var cur0 = CUR;
    setTimeout(function () { if (CUR !== cur0) return; show(); renderSetup(); }, 30);
    return true;
  }

  window.AFK_BATCHENH = {
    group: function (u) { var g = groupOf(u); return g ? { key: g.key, count: g.count, en: g.en, safe: g.safe, cap: g.cap, uids: g.entries.map(function (e) { return e.uid; }) } : null; },
    plan: function (u, opt) { var g = groupOf(u); return g ? plan(g, opt) : null; },
    run: run,     
    open: open,
    close: close
  };

  
  function init() {
    var missing = ['openModal', 'doEnhance', 'getItemFullName', 'enhanceCap', 'invMergeBack', 'logSys', 'saveGame', 'calcStats', 'renderTabs', 'closeModal', 'uid']
      .filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length) {
      console.warn('[AFK-batchenh] 缺少核心函式（' + missing.join(',') + '），同款批次強化停用。');
      return;
    }
    var orig = window.openModal;
    window.openModal = function (item, isEq, slot) {
      var r = orig.apply(this, arguments);
      try {
        if (!on() || isEq || !item || busy()) return r;
        var g = groupOf(item.uid);
        if (!g || g.count < 2 || g.en >= g.cap) return r;
        var act = document.getElementById('modal-actions');
        if (!act) return r;
        injectCss();
        var html = '<button class="col-span-2 w-full btn afk-be-open py-3 text-lg font-bold mt-2" onclick="AFK_BATCHENH.open(\'' + g.item.uid + '\')">同款批次強化（' + g.count + ' 件）</button>';
        var enhBtn = act.querySelector('button[onclick^="showEnhanceOptions"]');   
        if (enhBtn) enhBtn.insertAdjacentHTML('afterend', html);
        else act.insertAdjacentHTML('beforeend', html);
      } catch (e) {}
      return r;
    };
    console.log('[AFK-batchenh] hooks OK — 同款批次強化就緒。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-batchenh.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'cursebatch', name: '一鍵弱化（詛咒卷軸）', group: '遊戲玩法', def: true,
      desc: '詛咒卷軸可一次降到指定強化值；已強化到上限的裝備也點得到'
    });
  }
  function on() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('cursebatch'); }

  var MUTE = ['logSys', 'calcStats', 'renderTabs', 'saveGame', 'closeModal'];
  var MIN_EN = -1;   

  function plain(html) { return String(html == null ? '' : html).replace(/<[^>]*>/g, '').trim(); }
  function scrollIdOf(d) { return d.type === 'wpn' ? 'scroll_weapon_c' : (d.type === 'arm' ? 'scroll_armor_c' : ''); }
  function scrollCnt(id) { var it = player.inv.find(function (i) { return i.id === id; }); return it ? (it.cnt || 0) : 0; }
  function findItem(uid, isEq) {
    return isEq ? Object.values(player.eq).find(function (e) { return e && e.uid === uid; })
                : player.inv.find(function (i) { return i.uid === uid; });
  }
  
  function eligible(item, d) {
    if (!d || !item) return false;
    if (d.type !== 'wpn' && d.type !== 'arm') return false;
    if (d.isArrow || d.noEnhance || isRelic(d)) return false;
    return (Number(item.en) || 0) > MIN_EN;
  }

  function panelHTML(item, d, goal) {
    var en = Number(item.en) || 0;
    var sid = scrollIdOf(d), have = scrollCnt(sid), need = en - goal;
    var opts = '';
    for (var t = en - 1; t >= MIN_EN; t--) opts += '<option value="' + t + '"' + (t === goal ? ' selected' : '') + '>' + t + '</option>';
    var enough = have >= need;
    var stopAt = enough ? goal : en - have;
    return '<select id="afk-cb-goal" onchange="AFK_CURSEBATCH.reopen(Number(this.value))"'
      + ' class="col-span-2 w-full bg-slate-800 border border-slate-600 text-slate-200 font-bold rounded px-2 py-2 mb-1">' + opts + '</select>'
      + '<div class="col-span-2 text-sm ' + (enough ? 'text-slate-400' : 'text-red-300') + ' mb-1">需要 ' + need + ' 張 · 持有 ' + have + ' 張'
      + (enough ? '' : ' → 卷軸不足，會停在 ' + stopAt) + '</div>'
      + '<button class="col-span-2 w-full btn border-red-800 bg-red-950 hover:bg-red-900 py-3 text-base font-bold c-cursed shadow"'
      + (have > 0 ? ' onclick="AFK_CURSEBATCH.run()"' : ' disabled') + '>'
      + (have > 0 ? '一鍵降到 ' + stopAt + '（消耗 ' + Math.min(need, have) + ' 張）' : '沒有詛咒卷軸') + '</button>';
  }

  var CUR = null;   

  
  function doRun(startUid, isEq, goal) {
    var item = findItem(startUid, isEq);
    if (!item) return;
    var d = DB.items[item.id], sid = scrollIdOf(d);
    var fn0 = getItemFullName(item);

    
    if (!isEq && (item.cnt || 1) > 1) {
      item.cnt -= 1;
      var single = Object.assign({}, item, { cnt: 1, uid: uid() });
      player.inv.push(single);
      item = single;
    }
    var tid = item.uid, used = 0, stop = '', msgs = [];
    var saved = {};
    MUTE.forEach(function (k) { saved[k] = window[k]; });
    window.logSys = function (m) { msgs.push(m); };
    window.calcStats = window.renderTabs = window.saveGame = window.closeModal = function () {};
    try {
      while (true) {
        var t = findItem(tid, isEq);
        if (!t || (Number(t.en) || 0) <= goal) break;
        var c0 = scrollCnt(sid);
        if (c0 <= 0) { stop = '詛咒卷軸用完了。'; break; }
        msgs.length = 0;
        executeCurseDeEnhance(tid, isEq, sid);
        var c1 = scrollCnt(sid);
        if (c1 >= c0) { stop = plain(msgs[msgs.length - 1]) || '被擋下了。'; break; }
        used += c0 - c1;
      }
    } finally {
      MUTE.forEach(function (k) { window[k] = saved[k]; });
    }

    calcStats(); renderTabs(true); saveGame();
    var itN = findItem(tid, isEq);
    var enN = itN ? (Number(itN.en) || 0) : goal;
    logSys('<span class="c-legend font-bold">🔌 一鍵弱化：</span>消耗 ' + used + ' 張 <span class="c-cursed">'
      + DB.items[sid].n + '</span>，' + fn0 + ' ⇒ <span class="text-red-300 font-bold">' + (enN < 0 ? enN : '+' + enN) + ' ' + d.n + '</span>。'
      + (stop ? '<span class="text-amber-300"> 中止：' + stop + '</span>' : ''));

    if (itN && typeof openModal === 'function') {
      var slot = isEq ? Object.keys(player.eq).find(function (k) { return player.eq[k] === itN; }) : undefined;
      openModal(itN, isEq, slot);
    } else if (typeof closeModal === 'function') closeModal();
  }

  window.AFK_CURSEBATCH = {
    
    open: function (uid, isEq, goal) {
      if (!on()) return;
      var item = findItem(uid, isEq);
      if (!item) return;
      var d = DB.items[item.id];
      if (!eligible(item, d)) return;
      var en = Number(item.en) || 0;
      if (goal == null || goal >= en || goal < MIN_EN) goal = MIN_EN;
      CUR = { uid: uid, isEq: isEq, goal: goal };

      var nm = document.getElementById('modal-item-name');
      nm.innerHTML = '弱化 ' + getItemFullName(item);
      nm.className = 'text-xl font-bold mb-3 border-b border-slate-600 pb-3 c-cursed';
      document.getElementById('modal-item-desc').innerHTML =
        '使用「' + DB.items[scrollIdOf(d)].n + '」降低強化值：<b>100% 成功、不會爆裝</b>，最低到 ' + MIN_EN + '。<br>目標強化值：';
      document.getElementById('modal-actions').innerHTML = panelHTML(item, d, goal)
        + '<button class="col-span-2 w-full btn py-3 bg-slate-700 text-lg font-bold mt-2" onclick="returnToItemModal(\'' + uid + '\', ' + isEq + ')">返回</button>';
    },
    reopen: function (goal) { if (CUR) window.AFK_CURSEBATCH.open(CUR.uid, CUR.isEq, goal); },
    run: function () {
      if (!on() || !CUR) return;
      var item = findItem(CUR.uid, CUR.isEq);
      if (!item) return;
      var d = DB.items[item.id], sid = scrollIdOf(d);
      var el = document.getElementById('afk-cb-goal');
      var goal = el ? Number(el.value) : CUR.goal;
      var en = Number(item.en) || 0, have = scrollCnt(sid);
      if (have < 1) { logSys('<span class="text-red-400">缺少 ' + DB.items[sid].n + '。</span>'); return; }
      var willUse = Math.min(en - goal, have), stopAt = en - willUse;
      var msg = '對 ' + plain(getItemFullName(item)) + ' 使用 ' + DB.items[sid].n + '。\n'   
        + '消耗 ' + willUse + ' 張（持有 ' + have + ' 張），強化值 ' + (en < 0 ? en : '+' + en) + ' ⇒ ' + stopAt + '。\n弱化不可逆，卷軸不會退還。';
      var go = function () { doRun(CUR.uid, CUR.isEq, goal); };
      if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '一鍵弱化', message: msg, okText: '開始', danger: true, onOk: go });
      else if (confirm(msg)) go();
    }
  };

  function init() {
    var missing = ['openModal', 'executeCurseDeEnhance', 'returnToItemModal', 'getItemFullName', 'isRelic', 'logSys', 'saveGame', 'calcStats', 'renderTabs', 'closeModal']
      .filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length) {
      console.warn('[AFK-cursebatch] 缺少核心函式（' + missing.join(',') + '），一鍵弱化停用。');
      return;
    }
    var orig = window.openModal;
    window.openModal = function (item, isEq, slot) {
      var r = orig.apply(this, arguments);
      try {
        if (!on() || !item) return r;
        var d = DB.items[item.id];
        if (!eligible(item, d)) return r;
        var sid = scrollIdOf(d), have = scrollCnt(sid);
        if (have < 1) return r;   
        var act = document.getElementById('modal-actions');
        if (!act) return r;
        act.insertAdjacentHTML('beforeend',
          '<button class="col-span-2 w-full btn border-red-800 bg-red-950 hover:bg-red-900 c-cursed py-3 text-lg font-bold mt-2"'
          + ' onclick="AFK_CURSEBATCH.open(\'' + item.uid + '\', ' + !!isEq + ')">🔻 弱化（詛咒卷軸 ×' + have + '）</button>');
      } catch (e) {}
      return r;
    };
    console.log('[AFK-cursebatch] hooks OK — 詛咒卷軸一鍵弱化就緒。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-cursebatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    
    if (window.AFK_TOGGLES) {
        AFK_TOGGLES.register({
            id: 'modalguard', name: '物品視窗防誤觸', group: '遊戲介面', def: true,
            desc: '物品視窗剛跳出來的瞬間不吃點擊；雙擊裝備沒被判定成雙擊時，第二下不會打在販賣上'
        });
        AFK_TOGGLES.register({
            id: 'sellconfirm', name: '賣掉好裝備前先問', group: '遊戲介面', def: true,
            desc: '有強化值、詞綴、傳說或遺物的裝備，按販賣會先跳一次確認'
        });
    }
    function on(id) { try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled(id); } catch (e) { return true; } }

    var NEED = ['openModal', 'sellItem'];
    for (var i = 0; i < NEED.length; i++) {
        if (typeof window[NEED[i]] !== 'function') {
            try { console.warn('[AFK-sellguard] 缺核心函式 ' + NEED[i] + '，防誤觸停用。'); } catch (e) {}
            return;
        }
    }

    
    
    
    var GUARD_MS = 450;
    var _armUntil = 0;

    var _openModal = window.openModal;
    window.openModal = function () {
        var r = _openModal.apply(this, arguments);
        try {
            var m = document.getElementById('item-modal');
            if (m && !m.classList.contains('hidden')) _armUntil = Date.now() + GUARD_MS;
        } catch (e) {}
        return r;
    };

    
    
    document.addEventListener('click', function (ev) {
        if (!on('modalguard') || Date.now() >= _armUntil) return;
        var m = document.getElementById('item-modal');
        if (!m || m.classList.contains('hidden')) return;
        if (!ev.target || !m.contains(ev.target)) return;
        
        try { var b = ev.target.closest && ev.target.closest('button'); if (b && /closeModal\(/.test(b.getAttribute('onclick') || '')) return; } catch (e) {}
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    }, true);

    
    
    
    function worthAsking(it) {
        var d = DB.items[it.id];
        if (!d) return false;
        if (d.legend) return true;
        try { if (typeof isRelic === 'function' && isRelic(d)) return true; } catch (e) {}
        return !!((it.en || 0) > 0 || it.anc || it.bless === true || it.attr || it.seteff);
    }
    
    function plainName(it) {
        var n = '';
        try { if (typeof _autoSellPlainItemName === 'function') n = _autoSellPlainItemName(it); } catch (e) {}
        if (!n) { try { n = (DB.items[it.id] && DB.items[it.id].n) || it.id; } catch (e) { n = String(it.id); } }
        return String(n).replace(/\s*\(\d+\)\s*$/, '');
    }

    var _sellItem = window.sellItem;
    window.sellItem = function (uidv, count, unitPrice) {
        if (!on('sellconfirm') || typeof confirm !== 'function') return _sellItem.apply(this, arguments);
        var it = null;
        try { it = (player.inv || []).filter(function (x) { return x && x.uid === uidv; })[0]; } catch (e) {}
        if (!it || !worthAsking(it)) return _sellItem.apply(this, arguments);   
        var n = Math.min(Number(count) || 1, it.cnt || 1);
        var got = n * (Number(unitPrice) || 0);
        var unit = ' 金幣';
        try { var dd = DB.items[it.id]; if (dd && dd.relic && window.__afkRelicSell) { got = n * window.__afkRelicSell.price(it.id); unit = ' 龍之鑽石'; } } catch (e) {}   
        var msg = '賣掉' + (n > 1 ? ' ' + n + ' 個' : '') + '「' + plainName(it) + '」換 ' + got.toLocaleString() + unit + '？賣掉就拿不回來。';
        if (!confirm(msg)) return;
        return _sellItem.apply(this, arguments);
    };

    try { console.log('[AFK-sellguard] hooks OK — 物品視窗防誤觸 + 賣掉好裝備前先問。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-sellguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('battlebuffs')) return;   

  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var host = null, lastHTML = '', mq = null;

  
  function tabletGap() {
    try {
      if (!document.body.classList.contains('m-mobile')) return false;
      if (!mq) mq = matchMedia(MOBILE_MQ);
      return !mq.matches;
    } catch (e) { return false; }
  }

  function injectCSS() {
    if (document.getElementById('afk-battlebuffs-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-battlebuffs-style';
    s.textContent = [
       
      '#m-battle-buffs{display:none;flex:0 0 auto;margin:2px 12px 8px;padding:8px 12px;max-height:22vh;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y pinch-zoom;overscroll-behavior:contain;background:#0f172a;border:1px solid #334155;border-radius:10px;color:#e2e8f0;font-size:13px;line-height:1.5;}',
       
      '@media ' + MOBILE_MQ + '{',
      '#m-battle-buffs.on{display:block;}',
      '}',
      'body.afk-buffs-tab #m-battle-buffs.on{display:block;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  
  function applyTab() {
    var tab = tabletGap();
    if (document.body.classList.contains('afk-buffs-tab') !== tab) document.body.classList.toggle('afk-buffs-tab', tab);
  }

  function inBattle() {
    var bv = document.getElementById('battle-view');
    return !!(bv && !bv.classList.contains('hidden'));
  }

  function sync() {
    var src = (window.__afkBuffTextTarget || document.getElementById('dt-buffs'));
    if (!host || !src) return;
    var show = inBattle();
    applyTab();
    if (host.classList.contains('on') !== show) host.classList.toggle('on', show);
    if (!show) return;                       
    var html = src.innerHTML;
    if (html === lastHTML) return;           
    host.innerHTML = html;
    lastHTML = html;
  }

  function init() {
    var bv = document.getElementById('battle-view');
    if (!bv || !bv.parentNode || typeof window.renderStatusEffects !== 'function') {
      console.warn('[AFK-battlebuffs] 找不到 #battle-view 或 renderStatusEffects（上游可能改了結構），戰鬥狀態欄停用。');
      return;
    }
    injectCSS();
    host = document.createElement('div');
    host.id = 'm-battle-buffs';
    bv.parentNode.insertBefore(host, bv.nextSibling);   
    applyTab();
    addEventListener('resize', applyTab);
    addEventListener('orientationchange', applyTab);

    var orig = window.renderStatusEffects;
    window.renderStatusEffects = function () {
      var r = orig.apply(this, arguments);
      if (typeof state !== 'undefined' && state.ff) return r;   
      try { sync(); } catch (e) {}
      return r;
    };
    console.log('[AFK-battlebuffs] hooks OK — 手機戰鬥畫面下方已鏡射狀態欄。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-battlebuffs.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  
  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'skillbar', name: '手機主動技能列', group: '遊戲介面', def: true,
      desc: '戰鬥框下方多一列已學會的手動技能按鈕（絕對屏障、迷魅術…），不用切到技能分頁'
    });
    if (!AFK_TOGGLES.enabled('skillbar')) return;
  }

  
  var MOBILE_MQ = '(max-width: 768px), (max-height: 520px) and (pointer: coarse)';
  var TICKS_PER_SEC = 10;   
  var COLS = 5;             
  var ICON_MAX = 44;        

  var host = null, mq = null, lastIds = '', lastSig = '';
  var btns = {};   

  
  function tabletGap() {
    try {
      if (!document.body.classList.contains('m-mobile')) return false;
      if (!mq) mq = matchMedia(MOBILE_MQ);
      return !mq.matches;
    } catch (e) { return false; }
  }

  function injectCSS() {
    if (document.getElementById('afk-skillbar-style')) return;
    var s = document.createElement('style');
    s.id = 'afk-skillbar-style';
    s.textContent = [
      

      '#m-skillbar{display:none;grid-template-columns:repeat(' + COLS + ',1fr);gap:6px;flex:0 0 auto;margin:2px 12px 0;padding:6px;background:#0f172a;border:1px solid #334155;border-radius:10px;}',
       
      '@media ' + MOBILE_MQ + '{',
      '#m-skillbar.on{display:grid;}',
      '}',
      'body.afk-skillbar-tab #m-skillbar.on{display:grid;}',
      '.mskb-btn{display:flex;align-items:center;justify-content:center;padding:4px;background:#1e293b;border:1px solid #475569;border-radius:8px;cursor:pointer;touch-action:manipulation;}',
      

      '.mskb-btn.is-off{opacity:.45;}',
       
      '.mskb-ico{position:relative;display:block;width:100%;max-width:' + ICON_MAX + 'px;aspect-ratio:1;}',
      '.mskb-ico img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 1px 2px #000);}',
      '.mskb-cd{position:absolute;inset:0;display:none;align-items:center;justify-content:center;border-radius:5px;background:rgba(2,6,23,.74);color:#fca5a5;font-size:15px;font-weight:700;font-family:inherit;}',
      '.mskb-btn.is-cd .mskb-cd{display:flex;}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  function applyTab() {
    var tab = tabletGap();
    if (document.body.classList.contains('afk-skillbar-tab') !== tab) document.body.classList.toggle('afk-skillbar-tab', tab);
  }

  function inBattle() {
    var bv = document.getElementById('battle-view');
    return !!(bv && !bv.classList.contains('hidden'));
  }

   
  function manualIds() {
    if (typeof DB === 'undefined' || !DB.skills) return [];
    if (typeof player === 'undefined' || !player || !player.skills) return [];
    var out = [];
    for (var id in DB.skills) {
      var sk = DB.skills[id];
      if (sk && sk.type === 'manual' && player.skills.indexOf(id) !== -1) out.push(id);
    }
    out.sort(function (a, b) { return (+DB.skills[a].tier || 0) - (+DB.skills[b].tier || 0); });
    return out;
  }

   
  function mpCost(sk) {
    try { return player.d && player.d.getMpCost ? player.d.getMpCost(sk.mp || 0, sk.tier) : (sk.mp || 0); }
    catch (e) { return sk.mp || 0; }
  }

  function rebuild(ids) {
    host.innerHTML = '';
    btns = {};
    ids.forEach(function (id) {
      var sk = DB.skills[id];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mskb-btn tip-host';
      b.setAttribute('data-tip-skill', id);   
      b.setAttribute('aria-label', sk.n);
      b.onclick = function () { try { manualCast(id); } catch (e) {} };

      var ico = document.createElement('span');
      ico.className = 'mskb-ico';
      var img = document.createElement('img');
      img.src = (typeof getIconUrl === 'function') ? getIconUrl(sk, true) : '';
      img.alt = '';
      img.onerror = function () { this.style.display = 'none'; };
      var cd = document.createElement('span');
      cd.className = 'mskb-cd';
      ico.appendChild(img); ico.appendChild(cd);

      b.appendChild(ico);
      host.appendChild(b);
      btns[id] = { el: b, cd: cd };
    });
  }

  function sync() {
    if (!host) return;
    applyTab();
    var ids = inBattle() ? manualIds() : [];
    var show = ids.length > 0;
    if (host.classList.contains('on') !== show) host.classList.toggle('on', show);
    if (!show) return;

    var key = ids.join(',');
    if (key !== lastIds) { rebuild(ids); lastIds = key; lastSig = ''; }

    
    var barrier = false;
    try { barrier = typeof inAbsBarrier === 'function' && inAbsBarrier(); } catch (e) {}
    var sig = barrier ? 'B' : '-', st = [];
    ids.forEach(function (id) {
      var sk = DB.skills[id];
      var cdSec = Math.ceil(Math.max(0, (player.manualCd && player.manualCd[id]) || 0) / TICKS_PER_SEC);
      var cost = mpCost(sk);
      st.push({ id: id, cdSec: cdSec, cost: cost, noMp: player.mp < cost });
      sig += '|' + id + ':' + cdSec + ':' + cost + ':' + (player.mp < cost ? 1 : 0);
    });
    if (sig === lastSig) return;
    lastSig = sig;

    st.forEach(function (s) {
      var b = btns[s.id];
      if (!b) return;
      var off = barrier || s.cdSec > 0 || s.noMp;
      b.el.classList.toggle('is-cd', s.cdSec > 0);
      b.el.classList.toggle('is-off', off);
      b.el.setAttribute('aria-disabled', off ? 'true' : 'false');
      var cdTxt = s.cdSec > 0 ? String(s.cdSec) : '';
      if (b.cd.textContent !== cdTxt) b.cd.textContent = cdTxt;
    });
  }

  function init() {
    var bv = document.getElementById('battle-view');
    if (!bv || !bv.parentNode || typeof window.renderStatusEffects !== 'function' || typeof window.manualCast !== 'function') {
      console.warn('[AFK-skillbar] 找不到 #battle-view / renderStatusEffects / manualCast（上游可能改了結構），主動技能列停用。');
      return;
    }
    injectCSS();
    host = document.createElement('div');
    host.id = 'm-skillbar';
    
    var buffs = document.getElementById('m-battle-buffs');
    bv.parentNode.insertBefore(host, (buffs && buffs.parentNode === bv.parentNode) ? buffs : bv.nextSibling);
    applyTab();
    addEventListener('resize', applyTab);
    addEventListener('orientationchange', applyTab);

    var orig = window.renderStatusEffects;
    window.renderStatusEffects = function () {
      var r = orig.apply(this, arguments);
      if (typeof state !== 'undefined' && state.ff) return r;   
      try { sync(); } catch (e) {}
      return r;
    };
    console.log('[AFK-skillbar] hooks OK — 手機戰鬥框下方已加上主動技能列。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-skillbar.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('mobile')) return;   

  var TOAST_MS = 3500;          
  var MAX_TOASTS = 1;           
  var MAX_LINES_PER_CLICK = 4;  
  var FLOOD_CAP = 6;            

  function init() {
    if (typeof window.logSys !== 'function') {
      console.warn('[AFK-toast] 找不到 logSys,toast 停用。');
      return;
    }

    injectCSS();

    
    
    
    var container = null;
    function ensureContainer() {
      if (!container) {
        container = document.createElement('div');
        container.id = 'm-toast-wrap';
      }
      if (container !== document.body.lastElementChild) document.body.appendChild(container);
      return container;
    }

    
    
    
    
    var inClick = false;
    var buf = [];
    var flooded = false;
    document.addEventListener('click', function () {
      inClick = true;
      buf = [];
      flooded = false;
      setTimeout(function () {
        var msgs = buf;
        var wasFlood = flooded;
        buf = [];
        inClick = false;
        flooded = false;
        if (wasFlood || !msgs.length) return;                        
        if (!document.body.classList.contains('m-mobile')) return;   
        showToast(msgs);
      }, 0);
    }, true);

    
    
    var orig = window.logSys;
    window.logSys = function (msg) {
      var r = orig.apply(this, arguments);
      if (inClick && typeof msg === 'string' && !(window.state && window.state.ff)) {
        if (buf.length >= FLOOD_CAP) flooded = true;   
        else buf.push(msg);
      }
      return r;
    };

    function showToast(msgs) {
      var wrap = ensureContainer();
      var card = document.createElement('div');
      card.className = 'm-toast';
      var shown = msgs.slice(-MAX_LINES_PER_CLICK);
      
      card.innerHTML = shown.map(function (m) {
        return '<div class="m-toast-line">' + m + '</div>';
      }).join('');
      if (msgs.length > shown.length) {
        card.insertAdjacentHTML('afterbegin',
          '<div class="m-toast-more">…(共 ' + msgs.length + ' 則,顯示最後 ' + shown.length + ' 則)</div>');
      }
      wrap.appendChild(card);
      while (wrap.children.length > MAX_TOASTS) wrap.removeChild(wrap.firstChild);

      requestAnimationFrame(function () { card.classList.add('m-toast-in'); });

      var killed = false;
      function kill() {
        if (killed) return;
        killed = true;
        card.classList.remove('m-toast-in');
        card.addEventListener('transitionend', function () {
          if (card.parentNode) card.parentNode.removeChild(card);
        });
        setTimeout(function () { if (card.parentNode) card.parentNode.removeChild(card); }, 400);
      }
      
      setTimeout(kill, TOAST_MS);
    }

    function injectCSS() {
      var css = [
        

        '#m-toast-wrap{position:fixed;left:50%;transform:translateX(-50%);top:14px;z-index:2147483647;display:flex;flex-direction:column;gap:8px;width:min(92vw,420px);pointer-events:none;}',
        '#m-toast-wrap .m-toast{pointer-events:none;background:rgba(15,23,42,.96);border:1px solid #334155;border-left:3px solid #38bdf8;border-radius:10px;padding:10px 14px;box-shadow:0 6px 20px rgba(0,0,0,.5);color:#e2e8f0;font-size:14px;line-height:1.5;word-break:break-word;opacity:0;transform:translateY(-10px);transition:opacity .22s ease,transform .22s ease;}',
        '#m-toast-wrap .m-toast.m-toast-in{opacity:1;transform:translateY(0);}',
        '#m-toast-wrap .m-toast-line + .m-toast-line{margin-top:4px;}',
        '#m-toast-wrap .m-toast-more{color:#94a3b8;font-size:12px;margin-bottom:4px;}'
      ].join('\n');
      var st = document.createElement('style');
      st.id = 'm-toast-style';
      st.textContent = css;
      document.head.appendChild(st);
    }

    console.log('[AFK-toast] hooks OK');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-toast.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    
    
    
    
    (function () {
        var touchDev = false;
        try { touchDev = ('ontouchstart' in window) || (window.matchMedia && window.matchMedia('(pointer:coarse)').matches); } catch (e) {}
        if (!touchDev) return;
        var tapEndAt = 0, TAP_MOUSE_MS = 800;
        document.addEventListener('touchend', function () { tapEndAt = Date.now(); }, { passive: true, capture: true });
        window.addEventListener('mousemove', function (e) {
            if (!e.isTrusted || !tapEndAt) return;
            if (Date.now() - tapEndAt > TAP_MOUSE_MS) { tapEndAt = 0; return; }
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            e.stopPropagation();
        }, true);
    })();

    
    if (window.AFK_TOGGLES) {
        AFK_TOGGLES.register({
            id: 'touchtip', name: '手機長按看資料', group: '遊戲介面', def: true,
            desc: '手機長按技能、商品、背包物品就能看說明（僅手機）'
        });
        if (!AFK_TOGGLES.enabled('touchtip')) return;
    }

    var LP_MS = 400;              
    var LP_MOVE_TOL = 10;         
    var LP_GUARD_MS = 900;        
    var HOST_SEL = '.tip-host';
    var EXCLUDE_SEL = '#wh-inv-list,#wh-store-list';   
    var TIP_SEL = '.game-tooltip';

    var isTouch = (function () {
        try {
            return ('ontouchstart' in window)
                || (window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
        } catch (e) { return false; }
    })();
    if (!isTouch) return;   

    if (typeof window.MouseEvent !== 'function') {
        console.warn('[AFK-touchtip] 環境不支援合成 MouseEvent,長按看資料已停用。');
        return;
    }

    var timer = null, sx = 0, sy = 0, guardUntil = 0, pressEl = null;

    function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } pressEl = null; }

    function fireMouseMove(target, x, y) {
        try {
            target.dispatchEvent(new MouseEvent('mousemove', {
                bubbles: true, cancelable: true, view: window, clientX: x, clientY: y
            }));
        } catch (e) {}
    }

    
    
    var shown = false;
    var _tipEl = null;
    function tipVisible() {
        try {
            if (!_tipEl || !_tipEl.isConnected) _tipEl = document.querySelector(TIP_SEL);
            var el = _tipEl;
            return !!(el && el.style.display !== 'none' && el.offsetWidth > 0);
        } catch (e) { return false; }
    }

    function hideTip() {
        shown = false;
        if (!document.body) return;
        fireMouseMove(document.body, 0, 0);   
    }

    var shownHost = null, titleEl = null;
    function show(host, x, y) {
        timer = null; shownHost = host;
        fireMouseMove(host, x, y);
        
        if (tipVisible()) { shown = true; guardUntil = Date.now() + LP_GUARD_MS; }
    }

    
    var titleBox = null;
    function ensureTitleBox() {
        if (titleBox && titleBox.isConnected) return titleBox;
        titleBox = document.createElement('div');
        titleBox.id = 'afk-tt-title';
        
        titleBox.style.cssText = 'position:fixed;z-index:100500;max-width:min(280px,86vw);display:none;pointer-events:none;'
            + 'background:#26252d;color:#e5e1dc;border:1px solid #8d6846;border-radius:8px;padding:10px 12px;'
            + 'font-size:13px;line-height:1.5;box-shadow:0 12px 30px rgba(0,0,0,.78),inset 0 0 0 1px #141318;';
        document.body.appendChild(titleBox);
        return titleBox;
    }
    
    function topLimit() {
        try {
            var bar = document.getElementById('_orig_pbar');
            if (bar) { var r = bar.getBoundingClientRect(); if (r.height > 0) return r.bottom + 4; }
        } catch (e) {}
        return 4;
    }
    function showTitle(el, text, x, y) {
        timer = null; titleEl = el;
        var box = ensureTitleBox();
        box.textContent = text;
        box.style.display = 'block';
        var w = box.offsetWidth, h = box.offsetHeight;
        var left = Math.max(4, Math.min(x - w / 2, window.innerWidth - w - 4));
        var top = y + 18;                                    
        if (top + h > window.innerHeight - 4) top = y - h - 18;   
        box.style.left = left + 'px';
        box.style.top = Math.max(topLimit(), top) + 'px';
        titleShown = true;
        guardUntil = Date.now() + LP_GUARD_MS;
    }
    var titleShown = false;
    function hideTitle() {
        titleShown = false;
        if (titleBox) titleBox.style.display = 'none';
    }

    function injectCSS() {
        if (document.getElementById('afk-touchtip-style')) return;
        var s = document.createElement('style');
        s.id = 'afk-touchtip-style';
        
        
        
        
        s.textContent = HOST_SEL + '{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;}'
            + '[title]{-webkit-touch-callout:none;}'
            + '[title] img{-webkit-touch-callout:none;-webkit-user-drag:none;user-select:none;}';
        (document.head || document.documentElement).appendChild(s);
    }

    document.addEventListener('touchstart', function (e) {
        clearTimer();
        
        
        guardUntil = 0;
        if (shown && tipVisible()) hideTip();   
        if (titleShown) hideTitle();
        var t = e.touches && e.touches[0];
        if (!t) return;
        if (!e.target || !e.target.closest) return;
        sx = t.clientX; sy = t.clientY;
        var host = e.target.closest(HOST_SEL);
        if (host && !host.closest(EXCLUDE_SEL)) {
            pressEl = host;
            timer = setTimeout(function () { show(host, sx, sy); }, LP_MS);
            return;
        }
        
        var tEl = e.target.closest('[title]');
        if (!tEl || tEl.closest(EXCLUDE_SEL)) return;
        var txt = (tEl.getAttribute('title') || '').trim();
        if (!txt) return;
        pressEl = tEl;
        timer = setTimeout(function () { showTitle(tEl, txt, sx, sy); }, LP_MS);
    }, { passive: true, capture: true });   

    document.addEventListener('touchmove', function (e) {
        if (!timer) return;
        var t = e.touches && e.touches[0];
        if (!t) return;
        if (Math.abs(t.clientX - sx) > LP_MOVE_TOL || Math.abs(t.clientY - sy) > LP_MOVE_TOL) clearTimer();
    }, { passive: true, capture: true });

    document.addEventListener('touchend', clearTimer, { passive: true, capture: true });
    document.addEventListener('touchcancel', clearTimer, { passive: true, capture: true });
    
    
    
    
    
    
    document.addEventListener('scroll', function (e) {
        if (timer && pressEl && e.target && e.target.contains && e.target.contains(pressEl)) clearTimer();
        
        
        if (shown && shownHost && !shownHost.isConnected) {
            try { var u = document.elementFromPoint(sx, sy); shownHost = (u && u.closest) ? u.closest(HOST_SEL) : null; } catch (er) { shownHost = null; }
        }
        var t = e.target, moved = function (el) { return !el || !el.isConnected || t === document || t === document.documentElement || t === document.body || (t && t.contains && t.contains(el)); };
        if (shown && moved(shownHost) && tipVisible()) hideTip();
        if (titleShown && moved(titleEl)) hideTitle();
    }, { passive: true, capture: true });

    
    
    function guard(e) {
        if (!guardUntil) return;
        if (Date.now() > guardUntil) { guardUntil = 0; return; }
        if (e.type === 'click') guardUntil = 0;   
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    
    window.__afkTipGuardActive = function () { return !!(guardUntil && Date.now() <= guardUntil && (shown || titleShown)); };
    document.addEventListener('mousedown', guard, true);
    document.addEventListener('mouseup', guard, true);
    document.addEventListener('click', guard, true);

    
    
    
    
    document.addEventListener('contextmenu', function (e) {
        if (!e.target || !e.target.closest) return;
        if (e.target.closest(HOST_SEL + ',[title]')) e.preventDefault();
    }, true);

    injectCSS();
    console.log('[AFK-touchtip] hooks OK — 長按 .tip-host 顯示原版資料框、長按帶 title 的元素顯示其說明(倉庫清單除外,由 afk-warehouse 自理)。');
})();

}catch(e){try{console.error("[pack] afk-touchtip.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'notip', name: '關閉物品懸停資訊框', group: '遊戲介面', def: false,
      desc: '滑鼠移到物品上不再彈出說明框（技能說明照常）'
    });
    if (!AFK_TOGGLES.enabled('notip')) return;
  } else {
    return;   
  }

  var mouseEnv = false;
  try { mouseEnv = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) {}
  if (!mouseEnv) { console.log('[AFK-notip] 非滑鼠環境(觸控),不動任何資訊框。'); return; }

  document.addEventListener('mousemove', function () {
    var el = document.querySelector('.game-tooltip');
    if (!el || el.style.display === 'none') return;
    if (el._id && String(el._id).indexOf('SK:') === 0) return;   
    el.style.display = 'none';
  });

  console.log('[AFK-notip] hooks OK — 物品懸停資訊框已關閉(技能說明保留)。');
})();

}catch(e){try{console.error("[pack] afk-notip.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) AFK_TOGGLES.register({
    id: 'dollcursor', name: '關閉魔法娃娃游標', group: '系統與其他', def: true,
    desc: '裝魔法娃娃時不要把滑鼠游標換成娃娃圖；手機點下去也不會留一顆光點'
  });
  
  function on() { try { return !!(window.AFK_TOGGLES && AFK_TOGGLES.enabled('dollcursor')); } catch (e) { return false; } }

  if (typeof window.applyDollCursor !== 'function') {
    try { console.warn('[AFK-dollcursor] 找不到 applyDollCursor，關閉娃娃游標停用。'); } catch (e) {}
    return;
  }
  if (window.applyDollCursor.__afkNoDoll) { try { console.log('[AFK-dollcursor] hooks OK'); } catch (e) {} return; }   

  var orig = window.applyDollCursor;

  function clearDollCursor() {
    try {
      if (document.body.style.cursor) document.body.style.cursor = '';
      if (document.body.classList.contains('has-doll-cursor')) document.body.classList.remove('has-doll-cursor');   
      var g = document.getElementById('doll-cursor-glow');
      if (g && g.classList.contains('active')) g.classList.remove('active');                 
    } catch (e) {}
  }

  window.applyDollCursor = function () {
    if (!on()) return orig.apply(this, arguments);
    clearDollCursor();
  };
  window.applyDollCursor.__afkNoDoll = true;

  
  
  if (on()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clearDollCursor);
    else clearDollCursor();
  }

  try { console.log('[AFK-dollcursor] hooks OK'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-dollcursor.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  
  
  function on() { return !!(window.AFK_TOGGLES && AFK_TOGGLES.enabled('anyclass')) || !!(typeof player !== 'undefined' && player && player.rebirth > 0); }   

  
  var CLASS_GATES = ['reqAllowsClass', 'darkEquipOk', 'illusionEquipOk', 'dragonEquipOk', 'warriorEquipOk', 'royalEquipOk'];
  function pass() { return true; }

  function init() {
    if (typeof window.checkCanEquip !== 'function') {
      console.warn('[AFK-anyclass] 找不到核心 checkCanEquip,裝備職業限制解除停用。');
      return;
    }
    var origCheck = window.checkCanEquip;
    window.checkCanEquip = function (item) {
      if (!on()) return origCheck.apply(this, arguments);
      var saved = [];
      CLASS_GATES.forEach(function (n) {
        if (typeof window[n] !== 'function') return;
        saved.push([n, window[n]]);
        window[n] = pass;
      });
      
      
      
      var d = null, avatarReq;
      try { d = (item && typeof DB !== 'undefined' && DB.items) ? DB.items[item.id] : null; } catch (e) {}
      if (d && d.reqAvatar) { avatarReq = d.reqAvatar; d.reqAvatar = ''; }
      try { return origCheck.apply(this, arguments); }
      finally {   
        saved.forEach(function (kv) { window[kv[0]] = kv[1]; });
        if (avatarReq !== undefined) d.reqAvatar = avatarReq;
      }
    };

    patchTrueShanna();
    patchNecroBook();
    console.log('[AFK-anyclass] hooks OK — 裝備職業/性別限制解除（預設關，於外掛開關面板開啟）。');
  }

  
  
  
  
  
  
  
  
  
  
  
  
  function patchTrueShanna() {
    if (typeof window.trueShannaSpeedForActor !== 'function' || window.trueShannaSpeedForActor.__afkAnyClass) return;
    if (typeof TRUE_SHANNA_APM === 'undefined') {
      console.warn('[AFK-anyclass] 找不到真夏納速度表，跨職業武器的變身速度維持原版（其餘功能不受影響）。');
      return;
    }
    var origTS = window.trueShannaSpeedForActor;
    window.trueShannaSpeedForActor = function () {
      var r = origTS.apply(this, arguments);
      if (!on() || !r || r.apm != null) return r;          
      var fam = r.family;
      if (!fam || TRUE_SHANNA_APM[fam] == null) return r;   
      r.apm = TRUE_SHANNA_APM[fam];
      var longStun = (typeof SHANNA_DAGGER_LONG_HITSTUN !== 'undefined') && SHANNA_DAGGER_LONG_HITSTUN.has(r.avatar);
      r.hitstun = (fam === '匕首' && longStun) ? 2.6 : 2.1;   
      r.wlk = (fam === '單手劍') ? 15 : 16;                   
      return r;
    };
    window.trueShannaSpeedForActor.__afkAnyClass = true;
  }

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  var NECRO_GATES = ['_necroKnows', '_necroAutoEnabled'];

  function patchNecroBook() {
    if (typeof window.necroBookPassiveEnabled !== 'function' || window.necroBookPassiveEnabled.__afkAnyClass) return;
    var missing = NECRO_GATES.filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length) {
      console.warn('[AFK-anyclass] 找不到核心 ' + missing.join('／') + '，跨職業的骷髏復生停用（其餘功能不受影響）。');
      return;
    }
    var origPassive = window.necroBookPassiveEnabled;
    var origKnows = window._necroKnows;   
    window.necroBookPassiveEnabled = function (owner) {
      var r = origPassive.apply(this, arguments);
      if (r || !on() || origKnows(owner)) return r;   
      var saved = [];
      NECRO_GATES.forEach(function (n) { saved.push([n, window[n]]); window[n] = pass; });
      try { return origPassive.apply(this, arguments); }
      finally { saved.forEach(function (kv) { window[kv[0]] = kv[1]; }); }
    };
    window.necroBookPassiveEnabled.__afkAnyClass = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-anyclass.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'locksafe', name: '上鎖裝備不被收購', group: '遊戲介面', def: true,
      desc: '潘朵拉的收購與遺物布告欄不會拿走你上鎖的裝備'
    });
    if (!AFK_TOGGLES.enabled('locksafe')) return;
  }

  
  var TARGETS = ['performWanderingBuyerTrade', 'pandoraExchangeRelic', 'renderWanderingBuyerDialog', 'pandoraRelicBoardHTML'];

  function withLockedHidden(fn, thisArg, args) {
    
    
    
    var p = (typeof player !== 'undefined') ? player : null;
    var orig = p && p.inv;
    if (!Array.isArray(orig)) return fn.apply(thisArg, args);

    var hidden = [], visible = [], i, it;
    for (i = 0; i < orig.length; i++) { it = orig[i]; if (it && it.lock) hidden.push(it); else visible.push(it); }
    if (!hidden.length) return fn.apply(thisArg, args);   

    p.inv = visible;
    try {
      return fn.apply(thisArg, args);
    } finally {
      var after = Array.isArray(p.inv) ? p.inv : visible;
      var keep = [];
      for (i = 0; i < orig.length; i++) {                 
        it = orig[i];
        if (it && it.lock) keep.push(it);                 
        else if (after.indexOf(it) >= 0) keep.push(it);   
      }
      for (i = 0; i < after.length; i++) {                
        if (orig.indexOf(after[i]) < 0) keep.push(after[i]);
      }
      p.inv = keep;
    }
  }

  var wrapped = [];
  TARGETS.forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__afkLockSafe) return;
    window[name] = function () { return withLockedHidden(orig, this, arguments); };
    window[name].__afkLockSafe = true;
    wrapped.push(name);
  });

  if (!wrapped.length) {
    console.warn('[AFK-locksafe] 找不到潘朵拉收購/布告欄的入口函式，上鎖保護停用（遊戲照常運作）。');
    return;
  }
  console.log('[AFK-locksafe] hooks OK — 上鎖物品不會被收購/布告欄拿走（已包住 ' + wrapped.join('、') + '）。');
})();

}catch(e){try{console.error("[pack] afk-locksafe.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    if (window.AFK_TOGGLES) {
        AFK_TOGGLES.register({
            id: 'buyercompat', name: '收購向下兼容', group: '遊戲介面', def: true,
            desc: '收 +6 的收購單，手上只有更高強化的也能交；交出去之前會先問一次'
        });
    }
    function on() {
        try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('buyercompat'); } catch (e) { return true; }
    }

    var _origTrade = window.performWanderingBuyerTrade;
    var _origDialog = window.renderWanderingBuyerDialog;
    if (typeof _origTrade !== 'function' || typeof _origDialog !== 'function') {
        console.warn('[AFK-buyercompat] 找不到收購 NPC 的入口函式，向下兼容停用（收購維持原版）。');
        return;
    }

    
    
    
    var _sess = null;   

    function _withSession(fn, thisArg, args, seedKey, seedPick) {
        var prev = _sess;
        _sess = { picks: {}, wh: null };
        if (seedKey) _sess.picks[seedKey] = seedPick;
        try { return fn.apply(thisArg, args); } finally { _sess = prev; }
    }

    function _reqKey(req) { return String(req && req.id) + '|' + String(req && req.en); }

    function _warehouseItems() {
        if (_sess && _sess.wh) return _sess.wh;
        var arr = [];
        try {
            if (typeof loadWarehouse === 'function') {
                var w = loadWarehouse();
                if (w && Array.isArray(w.items)) arr = w.items;
            }
        } catch (e) {}
        if (_sess) _sess.wh = arr;
        return arr;
    }

    
    
    function _fancy(it) {
        var d = null;
        try { d = DB.items[it.id]; } catch (e) {}
        if (d && d.legend) return true;
        try { if (d && typeof isRelic === 'function' && isRelic(d)) return true; } catch (e) {}
        return !!(it.anc || it.bless === true || it.attr || it.seteff);
    }

    
    function _computePick(req) {
        var wantEn = Math.floor(Number(req && req.en) || 0);
        var p = (typeof player !== 'undefined') ? player : null;   
        var inv = (p && Array.isArray(p.inv)) ? p.inv : [];
        var hasExact = false, cands = [];

        function scan(list, source) {
            for (var i = 0; i < list.length; i++) {
                var it = list[i];
                if (!it || it.id !== req.id) continue;
                var cnt = Math.floor(Number(it.cnt));
                if (!isFinite(cnt) || cnt < 1) cnt = 1;
                if (cnt < 1) continue;
                if (it.lock) continue;                     
                var en = Math.floor(Number(it.en) || 0);
                if (en === wantEn) { hasExact = true; continue; }
                if (en < wantEn) continue;
                
                if (source === 'warehouse' && it.uid == null) continue;
                cands.push({ source: source, item: it, en: en, fancy: _fancy(it) });
            }
        }
        scan(inv, 'inventory');
        scan(_warehouseItems(), 'warehouse');

        if (hasExact || !cands.length) return null;
        cands.sort(function (a, b) {
            if (a.fancy !== b.fancy) return a.fancy ? 1 : -1;                       
            if (a.en !== b.en) return a.en - b.en;                                  
            return (a.source === b.source) ? 0 : (a.source === 'inventory' ? -1 : 1); 
        });
        return cands[0];
    }

    function _isPick(it, sourceName, pick) {
        if (!pick || sourceName !== pick.source) return false;
        if (it === pick.item) return true;
        return !!(it && pick.item && it.uid != null && it.uid === pick.item.uid);
    }

    
    
    window.__afkBuyerEnMatch = function (it, req, sourceName) {
        if (!_sess || !on()) return null;
        var key = _reqKey(req);
        if (!(key in _sess.picks)) _sess.picks[key] = _computePick(req);
        var pick = _sess.picks[key];
        if (!pick) return null;
        return _isPick(it, sourceName, pick);
    };

    
    function _plainName(it) {
        var n = '';
        try { if (typeof _autoSellPlainItemName === 'function') n = _autoSellPlainItemName(it); } catch (e) {}
        if (!n) { try { n = (DB.items[it.id] && DB.items[it.id].n) || it.id; } catch (e) { n = String(it.id); } }
        return String(n).replace(/\s*\(\d+\)\s*$/, '');   
    }
    function _pickText(pick) {
        return _plainName(pick.item) + '（' + (pick.source === 'warehouse' ? '倉庫' : '背包') + '）';
    }
    function _esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    
    function _reqOf(wandererId) {
        try {
            if (typeof getWanderingBuyersForTown !== 'function') return null;
            var town = (typeof mapState !== 'undefined' && mapState) ? mapState.current : null;
            var list = getWanderingBuyersForTown(town) || [];
            for (var i = 0; i < list.length; i++) {
                var w = list[i];
                if (!w) continue;
                if (!wandererId || w.id === wandererId) return { id: w.itemId, en: w.en, w: w };
            }
        } catch (e) {}
        return null;
    }

    
    window.renderWanderingBuyerDialog = function (div, wandererId) {
        if (!on()) return _origDialog.apply(this, arguments);
        var self = this, args = arguments;
        var req = _reqOf(wandererId);
        if (!req || req.en == null) return _origDialog.apply(self, args);
        var pick = _computePick(req);
        var r = _withSession(_origDialog, self, args, _reqKey(req), pick);
        if (pick && div) {
            try {
                var main = div.querySelector('.wandering-buyer-offer-main');
                if (main) {
                    main.insertAdjacentHTML('beforeend',
                        '<div class="afk-buyercompat-donor" style="margin-top:4px;color:#fbbf24;font-size:12px;">' +
                        '將交出：' + _esc(_pickText(pick)) + '</div>');
                }
            } catch (e) {}
        }
        return r;
    };

    
    window.performWanderingBuyerTrade = function (wandererId) {
        if (!on()) return _origTrade.apply(this, arguments);
        var self = this, args = arguments;
        var req = _reqOf(wandererId);
        if (!req || req.en == null) return _origTrade.apply(self, args);
        var pick = _computePick(req);
        var key = _reqKey(req);
        if (!pick) return _withSession(_origTrade, self, args, key, null);   

        var msg = '將交出：' + _pickText(pick);
        try {   
            var have = Math.floor(Number(pick.item.en) || 0);
            var w = req.w || {};
            var pay = w.currency === 'gold'
                ? (Math.max(1, Math.floor(Number(w.price) || 1))).toLocaleString() + ' 金幣'
                : '龍之鑽石 × ' + Math.max(1, Math.floor(Number(w.reward) || 1));
            msg += '\n\n你的 +' + have + ' 會用 +' + req.en + ' 的價格賣出，只拿到 ' + pay + '。\n高出的強化值不會多算錢，確定要賣嗎？';
        } catch (e) {}
        var go = function () { _withSession(_origTrade, self, args, key, pick); };
        if (window.AFK_UI && typeof AFK_UI.confirm === 'function') {
            AFK_UI.confirm({ title: '交出更高強化的裝備', message: msg, okText: '確定', cancelText: '取消', danger: true, onOk: go });
        } else if (typeof confirm === 'function') {
            if (confirm(msg)) go();
        } else {
            go();
        }
    };

    console.log('[AFK-buyercompat] hooks OK — 收購向下兼容（挑最不心疼的一件、上鎖不列入、交付前確認）。');
})();

}catch(e){try{console.error("[pack] afk-buyercompat.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('traditional')) return;   

    
    var TRAD_EN_TABLES = {
        wpn6: [[20,1],[19,3],[18,5],[17,7],[16,8],[15,10],[14,12],[13,13],[12,15],[11,17],[10,18],[9,20],[8,22],[7,23],[6,25],[5,27],[4,28],[3,30],[2,32],[1,33],[0,151]],
        wpn0: [[20,1],[19,3],[18,5],[17,7],[16,8],[15,10],[14,12],[13,13],[12,15],[11,17],[10,18],[9,20],[8,22],[7,23],[6,25],[5,27],[4,28],[3,30],[2,32],[1,33],[0,151]],
        arm6: [[15,1],[14,3],[13,5],[12,7],[11,8],[10,10],[9,12],[8,13],[7,15],[6,30],[5,30],[4,30],[3,30],[2,30],[1,30],[0,246]],
        arm4: [[15,1],[14,3],[13,5],[12,7],[11,8],[10,10],[9,12],[8,13],[7,15],[6,17],[5,18],[4,37],[3,37],[2,37],[1,37],[0,243]],
        arm0: [[15,1],[14,3],[13,5],[12,7],[11,8],[10,10],[9,12],[8,13],[7,15],[6,17],[5,18],[4,20],[3,22],[2,23],[1,25],[0,301]],
        acc0: [[5,1],[4,3],[3,5],[2,7],[1,8],[0,476]]
    };
    function tableFor(d) {
        if (!d) return null;
        var safe = d.safe || 0;
        if (d.type === 'wpn') return safe >= 6 ? TRAD_EN_TABLES.wpn6 : TRAD_EN_TABLES.wpn0;
        if (d.type === 'arm') return safe >= 6 ? TRAD_EN_TABLES.arm6 : (safe >= 4 ? TRAD_EN_TABLES.arm4 : TRAD_EN_TABLES.arm0);
        if (d.type === 'acc') return TRAD_EN_TABLES.acc0;
        return null;
    }
    function rnd() { return (typeof lootRng === 'function') ? lootRng('afktraden') : Math.random(); }   
    function rollEnhance(d) {
        var tbl = tableFor(d);
        if (!tbl) return 0;
        var total = 0, i;
        for (i = 0; i < tbl.length; i++) total += tbl[i][1];
        var r = rnd() * total, acc = 0, lvl = 0;
        for (i = 0; i < tbl.length; i++) { acc += tbl[i][1]; if (r < acc) { lvl = tbl[i][0]; break; } }
        
        return (typeof capEn === 'function') ? capEn(lvl, d) : Math.min(lvl, 15);
    }

    
    var RELIC_EN = [[5, 3], [4, 5], [3, 9], [2, 13], [1, 20], [0, 50]];
    function rollRelic() {
        var total = 0, i; for (i = 0; i < RELIC_EN.length; i++) total += RELIC_EN[i][1];
        var r = rnd() * total, acc = 0;
        for (i = 0; i < RELIC_EN.length; i++) { acc += RELIC_EN[i][1]; if (r < acc) return RELIC_EN[i][0]; }
        return 0;
    }

    
    function slotOf() { return (typeof currentSlot !== 'undefined' && currentSlot != null) ? currentSlot : null; }
    function key(slot) { return 'afk_trad_' + slot; }
    
    var _onCache = {};
    function isOn(slot) {
        if (slot == null) slot = slotOf();
        if (slot == null) return false;
        if (slot in _onCache) return _onCache[slot];
        try { return (_onCache[slot] = localStorage.getItem(key(slot)) === '1'); } catch (e) { return false; }
    }
    function setOn(slot, on) { try { localStorage.setItem(key(slot), on ? '1' : '0'); } catch (e) {} _onCache[slot] = !!on; }

    
    
    window.__afkTradRollEn = function (d, forceNormal, noAffix) {
        if (forceNormal) return 0;                                  
        if (!isOn()) return 0;                                      
        if (!d) return 0;
        var isEquip = (d.type === 'wpn' && !d.isArrow) || d.type === 'arm' || d.type === 'acc';
        if (!isEquip) return 0;                                     
        
        if ((typeof isRelic === 'function' && isRelic(d)) || d.relic) return (window.__afkRelicData && window.__afkRelicData.enabled && window.__afkRelicData.enabled()) ? rollRelic() : 0;
        if (d.noEnhance) return 0;                                  
        return rollEnhance(d);
    };

    
    
    
    
    
    var TRAD_RELIC_LAZY = 0.5;
    function partyNow() {
        try {
            var p = (typeof player !== 'undefined') ? player : null; if (!p) return 1;
            var have = Math.max(1, Number(typeof partyRewardMult === 'function' ? partyRewardMult() : 1) || 1);
            if (p.sherineDream && p.sherineMad) return Math.min(8, 1 + (p.allies || []).filter(function (a) { return a && !a._downed; }).length);   
            return have;
        } catch (e) { return 1; }
    }
    var inRelicMult = false;
    function wrapRelicMult() {
        var o = window.__afkRelicDropMult;
        if (o && o.__afkTrad) return true;
        var base = (typeof o === 'function') ? o : function () { return (typeof mainPlayerHasEquippedEffect === 'function' && mainPlayerHasEquippedEffect('relicDropX2')) ? 2 : 1; };
        var w = function () {
            if (inRelicMult) return base.apply(this, arguments);   
            inRelicMult = true;
            var m;
            try { m = base.apply(this, arguments); } finally { inRelicMult = false; }
            try {
                var p = (typeof player !== 'undefined') ? player : null;
                if (p && !p._allyName && isOn()) m = m / partyNow() * TRAD_RELIC_LAZY;
            } catch (e) {}
            return m;
        };
        w.__afkTrad = true;
        window.__afkRelicDropMult = w;
        return true;
    }
    wrapRelicMult();
    window.addEventListener('load', wrapRelicMult);   

    
    window.AFK_TRAD = { isOn: isOn, setOn: setOn, roll: rollEnhance, relicLazy: TRAD_RELIC_LAZY, partyNow: partyNow };

    
    
    
    function decorateCards() {
        var grid = document.getElementById('load-slot-grid');
        if (!grid) return;
        var cards = grid.querySelectorAll('.load-slot-card.filled');
        for (var i = 0; i < cards.length; i++) {
            (function (card) {
                var old = card.querySelector('.afk-trad-cb'); if (old) old.remove();
                var slot = parseInt(card.getAttribute('data-slot'), 10);
                if (!slot) return;
                try { if (getComputedStyle(card).position === 'static') card.style.position = 'relative'; } catch (e) {}
                var lab = document.createElement('span');
                lab.className = 'afk-trad-cb';
                lab.title = '傳統模式(偽)：開啟的角色，打到／製作／潘朵拉來的裝備自帶隨機強化值（商店買的維持 +0）。隨時可改，只影響之後拿到的裝備。';
                
                lab.style.cssText = 'position:absolute;top:9%;right:10%;z-index:4;display:flex;align-items:center;gap:3px;padding:2px 5px;border-radius:7px;background:rgba(2,6,23,.78);font-size:.62rem;font-weight:700;color:#e2e8f0;cursor:pointer;text-shadow:0 1px 2px #000;';
                var cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.checked = isOn(slot);
                cb.style.cssText = 'width:13px;height:13px;flex:none;accent-color:#a78bfa;cursor:pointer;margin:0;';
                var txt = document.createElement('span');
                txt.textContent = '傳統';
                lab.appendChild(cb); lab.appendChild(txt);
                
                lab.addEventListener('click', function (e) {
                    e.stopPropagation();
                    if (e.target !== cb) { cb.checked = !cb.checked; }
                    setOn(slot, cb.checked);
                });
                lab.addEventListener('dblclick', function (e) { e.stopPropagation(); });
                card.appendChild(lab);
            })(cards[i]);
        }
    }
    function wrapRenderLoad() {
        if (typeof window.renderLoadSelect !== 'function' || window.renderLoadSelect.__afkTrad) return false;
        var orig = window.renderLoadSelect;
        var wrapped = function () { orig.apply(this, arguments); try { decorateCards(); } catch (e) {} };
        wrapped.__afkTrad = true;
        window.renderLoadSelect = wrapped;
        return true;
    }
    var okUi = wrapRenderLoad();

    try { console.log('[AFK-traditional] hooks OK — 傳統模式(偽)/自動衝裝已就緒（核心鉤子 __afkTradRollEn；選角卡 checkbox ' + (okUi ? '✓' : '✗') + '）。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-traditional.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('warehouse')) return;   
    if (typeof window.renderWarehouseNPC !== 'function' || typeof window.whGold !== 'function'
        || typeof window.loadWarehouse !== 'function' || typeof window.whSubCatOptions !== 'function'
        || typeof window.whMatchFilter !== 'function' || typeof window.whMatchSearch !== 'function'
        || typeof window.checkCanEquip !== 'function') {
        try { console.warn('[AFK-warehouse] 缺核心倉庫函式,倉庫擴充停用。'); } catch (e) {}
        return;
    }

    
    
    
    var _wearOnly = false;
    
    function _isPlayerGear(d) {
        return !!d && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc')
            && d.slot !== 'petwpn' && d.slot !== 'petarm';
    }
    function _cannotWear(id) {
        var d = DB.items[id];
        if (!_isPlayerGear(d)) return false;   
        try { return !checkCanEquip({ id: id }); } catch (e) { return false; }
    }
    
    
    
    
    
    function _bookState(id) {
        var d = DB.items[id];
        if (!d || d.type !== 'skillbk') return '';
        try {
            if (player && player.skills && player.skills.indexOf(d.sk) >= 0) return 'learned';
            if (typeof skillReqLv === 'function' && skillReqLv(DB.skills[d.sk], d.sk) === undefined) return 'cant';
        } catch (e) {}
        return '';
    }
    window.__afkWhWearOnly = function (on) {
        _wearOnly = !!on;
        renderWarehouseNPC(document.getElementById('interaction-content'));
    };

    
    var _subOpts = window.whSubCatOptions, _relicSubs = null;
    window.whSubCatOptions = function () {
        try {
            
            if (_whFilter === 'relic') {
                if (_relicSubs) return _relicSubs;
                var cats = (typeof EQUIP_CATEGORIES !== 'undefined' ? EQUIP_CATEGORIES : []), has = {};
                Object.keys(DB.items).forEach(function (k) { var d = DB.items[k]; if (d && !/~/.test(k) && typeof isRelic === 'function' && isRelic(d)) { var c = typeof equipCatKey === 'function' ? equipCatKey(k, d) : null; if (c) has[c] = 1; } });
                var out = cats.filter(function (c) { return has[c.key]; }).map(function (c) { return { key: c.key, name: (c.group === '武器' ? '武器・' : c.group === '飾品' ? '飾品・' : '防具・') + c.name }; });
                Object.keys(has).forEach(function (k) { if (!out.some(function (o) { return o.key === k; })) out.push({ key: k, name: k === 'tshirt' ? '防具・內衣' : k === 'quiver' ? '武器・箭筒' : k }); });
                return (_relicSubs = out);
            }
            if (_whFilter === 'remains') return (typeof SHERINE_EFFECTS !== 'undefined' ? SHERINE_EFFECTS : []).map(function (n) { return { key: n, name: n }; });
        } catch (e) {}
        return _subOpts.apply(this, arguments);
    };
    var _match = window.whMatchFilter;
    window.whMatchFilter = function (id) {
        try {
            if (_wearOnly && _cannotWear(id)) return false;
            if (_whFilter === 'relic') {
                var d = DB.items[id];
                if (!d || typeof isRelic !== 'function' || !isRelic(d)) return false;
                return !_whSubFilter || (typeof equipCatKey === 'function' ? equipCatKey(id, d) : d.type) === _whSubFilter;
            }
            if (_whFilter === 'remains') {
                var d2 = DB.items[id];
                return !!(d2 && d2.remains);   
            }
            
            if (_whFilter === 'weapon' || _whFilter === 'armor') {
                var d3 = DB.items[id];
                if (d3 && (d3.remains || (typeof isRelic === 'function' && isRelic(d3)))) return false;
            }
        } catch (e) {}
        return _match.apply(this, arguments);
    };
    
    var _search = window.whMatchSearch;
    window.whMatchSearch = function (it) {
        try { if (_wearOnly && it && _cannotWear(it.id)) return false; } catch (e) {}
        return _search.apply(this, arguments);
    };

    
    window.__afkWhGoldAll = function (dir) {
        try {
            var w = loadWarehouse();
            var amt = dir === 'in' ? (player.gold || 0) : ((w && w.gold) || 0);
            if (amt <= 0) return;
            var inp = document.getElementById('wh-gold-amt');
            if (inp) inp.value = amt;
            whGold(dir);
        } catch (e) {}
    };

    
    
    
    var LP_MS = 450;          
    var LP_MOVE_TOL = 10;     
    var LP_CLICK_GUARD_MS = 900;   
    var LP_Z = 2147483000;    

    var _isTouch = (function () {
        try {
            return ('ontouchstart' in window)
                || (window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
        } catch (e) { return false; }
    })();

    var _lpTimer = null, _lpX = 0, _lpY = 0, _lpGuardUntil = 0, _lpTip = null;

    function _lpGetTip() {
        if (_lpTip && _lpTip.parentNode) return _lpTip;
        
        var el = document.createElement('div');
        el.id = 'afk-wh-tip';
        el.setAttribute('style', 'position:fixed;left:0;top:0;display:none;z-index:' + LP_Z + ';'
            + 'max-width:min(84vw,340px);max-height:60vh;overflow-y:auto;'
            + 'background:rgba(15,23,42,0.98);border:1px solid #475569;border-radius:6px;'
            + 'padding:8px 10px;box-shadow:0 6px 24px rgba(0,0,0,0.6);'
            + 'pointer-events:none;-webkit-user-select:none;user-select:none;');
        document.body.appendChild(el);
        _lpTip = el;
        return el;
    }
    function _lpHide() {
        try { if (_lpTip) _lpTip.style.display = 'none'; } catch (e) {}
        try { document.body.classList.remove('afk-wh-lp'); } catch (e) {}
    }

    function _lpInjectCSS() {
        if (!_isTouch || document.getElementById('afk-wh-lp-style')) return;
        var s = document.createElement('style'); s.id = 'afk-wh-lp-style';
        s.textContent = [
            
            '#wh-inv-list [data-tip-uid],#wh-store-list [data-tip-uid]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;}',
            
            
            
            
            'body.afk-wh-lp .game-tooltip{display:none !important;}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(s);
    }

    
    function _lpFindItem(src, uidv) {
        try {
            if (src === 'wh') {
                var w = loadWarehouse();
                return ((w && w.items) || []).find(function (x) { return x && String(x.uid) === String(uidv); }) || null;
            }
            return ((player && player.inv) || []).find(function (x) { return x && String(x.uid) === String(uidv); }) || null;
        } catch (e) { return null; }
    }

    function _lpShow(host, x, y) {
        if (typeof getItemFullName !== 'function' || typeof buildItemDescHTML !== 'function') return;
        var it = _lpFindItem(host.getAttribute('data-tip-src') || 'inv', host.getAttribute('data-tip-uid'));
        if (!it) return;
        var el = _lpGetTip();
        var color = typeof getItemColor === 'function' ? getItemColor(it) : 'text-white';
        el.innerHTML = '<div class="font-bold text-base ' + color + '" style="margin-bottom:4px;">' + getItemFullName(it) + '</div>'
            + '<div class="text-slate-300" style="font-size:12px;line-height:1.5;">' + buildItemDescHTML(it) + '</div>';
        el.style.display = 'block';
        
        var pad = 14, w = el.offsetWidth, h = el.offsetHeight;
        var left = x + pad, top = y - h - pad;
        if (left + w > window.innerWidth - 6) left = x - pad - w;
        if (top < 6) top = y + pad;
        if (top + h > window.innerHeight - 6) top = window.innerHeight - 6 - h;
        el.style.left = Math.max(4, left) + 'px';
        el.style.top = Math.max(4, top) + 'px';
        try { document.body.classList.add('afk-wh-lp'); } catch (e) {}   
        _lpGuardUntil = Date.now() + LP_CLICK_GUARD_MS;
    }

    function _lpClear() { if (_lpTimer) { clearTimeout(_lpTimer); _lpTimer = null; } }

    function bindLongPress(host) {
        if (!_isTouch || !host || host.dataset.afkLp) return;
        _lpInjectCSS();
        host.dataset.afkLp = '1';   

        host.addEventListener('touchstart', function (e) {
            _lpClear(); _lpHide();
            var t = e.touches && e.touches[0]; if (!t) return;
            var cell = e.target && e.target.closest ? e.target.closest('[data-tip-uid]') : null;
            if (!cell) return;
            _lpX = t.clientX; _lpY = t.clientY;
            _lpTimer = setTimeout(function () {
                _lpTimer = null;
                try { _lpShow(cell, _lpX, _lpY); } catch (err) {}
            }, LP_MS);
        }, { passive: true });

        
        host.addEventListener('touchmove', function (e) {
            if (!_lpTimer) return;
            var t = e.touches && e.touches[0]; if (!t) return;
            if (Math.abs(t.clientX - _lpX) > LP_MOVE_TOL || Math.abs(t.clientY - _lpY) > LP_MOVE_TOL) _lpClear();
        }, { passive: true });

        host.addEventListener('touchend', _lpClear, { passive: true });
        host.addEventListener('touchcancel', function () { _lpClear(); }, { passive: true });
        host.addEventListener('scroll', function () { _lpClear(); _lpHide(); }, { passive: true });

        
        
        host.addEventListener('click', function (e) {
            if (!_lpGuardUntil || Date.now() > _lpGuardUntil) { _lpGuardUntil = 0; return; }
            _lpGuardUntil = 0;
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        }, true);
    }

    if (_isTouch) {
        
        document.addEventListener('touchstart', function (e) {
            if (!_lpTip || _lpTip.style.display === 'none') return;
            var inList = e.target && e.target.closest ? e.target.closest('#wh-inv-list,#wh-store-list') : null;
            if (!inList) _lpHide();
        }, true);
        
        document.addEventListener('scroll', function () {
            if (!_lpTip || _lpTip.style.display === 'none') return;
            _lpHide();
        }, { capture: true, passive: true });
    }

    
    function _wearCSS() {
        if (document.getElementById('afk-wh-wear-style')) return;
        var s = document.createElement('style'); s.id = 'afk-wh-wear-style';
        s.textContent = [
            
            
            
            
            
            
            '#wh-inv-list .afk-wh-noeq.afk-wh-noeq,#wh-store-list .afk-wh-noeq.afk-wh-noeq{background:rgba(80,12,22,.55) !important;border-color:#9f1239 !important;border-left-width:4px !important;}',
            '#wh-inv-list .afk-wh-noeq.afk-wh-noeq:hover,#wh-store-list .afk-wh-noeq.afk-wh-noeq:hover{background:rgba(110,18,30,.7) !important;}',
            
            '#wh-inv-list .afk-wh-noeq::after,#wh-store-list .afk-wh-noeq::after{content:"　[無法裝備]";font-size:10px;font-weight:bold;color:#ef4444;}',
            
            
            '#wh-inv-list .afk-wh-nolearn.afk-wh-nolearn,#wh-store-list .afk-wh-nolearn.afk-wh-nolearn{background:rgba(80,12,22,.55) !important;border-color:#9f1239 !important;border-left-width:4px !important;}',
            '#wh-inv-list .afk-wh-nolearn.afk-wh-nolearn:hover,#wh-store-list .afk-wh-nolearn.afk-wh-nolearn:hover{background:rgba(110,18,30,.7) !important;}',
            '#wh-inv-list .afk-wh-nolearn::after,#wh-store-list .afk-wh-nolearn::after{content:"　[無法學習]";font-size:10px;font-weight:bold;color:#ef4444;}',
            '#wh-inv-list .afk-wh-learned.afk-wh-learned,#wh-store-list .afk-wh-learned.afk-wh-learned{background:rgba(15,23,42,.85) !important;border-color:#475569 !important;border-left-width:4px !important;}',
            '#wh-inv-list .afk-wh-learned.afk-wh-learned:hover,#wh-store-list .afk-wh-learned.afk-wh-learned:hover{background:rgba(30,41,59,.9) !important;}',
            '#wh-inv-list .afk-wh-learned::after,#wh-store-list .afk-wh-learned::after{content:"　[已學習]";font-size:10px;font-weight:bold;color:#94a3b8;}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(s);
    }
    
    
    function _markNoEquip() {
        var w = loadWarehouse();
        [['wh-inv-list', (player && player.inv) || []], ['wh-store-list', (w && w.items) || []]].forEach(function (pair) {
            var host = document.getElementById(pair[0]); if (!host) return;
            host.querySelectorAll('[data-tip-uid]').forEach(function (el) {
                var uidv = el.getAttribute('data-tip-uid');
                var it = pair[1].find(function (i) { return i && String(i.uid) === String(uidv); });
                if (!it) return;
                if (_cannotWear(it.id)) el.classList.add('afk-wh-noeq');
                var st = _bookState(it.id);
                if (st === 'cant') el.classList.add('afk-wh-nolearn');
                else if (st === 'learned') el.classList.add('afk-wh-learned');
            });
        });
    }
    
    
    
    
    
    
    
    
    
    var LS_FOLD = 'afk_wh_invfold';
    function _foldRead() { try { return localStorage.getItem(LS_FOLD) === '1'; } catch (e) { return false; } }
    function _foldWrite(v) { try { localStorage.setItem(LS_FOLD, v ? '1' : '0'); } catch (e) {} }

    function _foldCSS() {
        if (document.getElementById('afk-wh-fold-style')) return;
        var s = document.createElement('style'); s.id = 'afk-wh-fold-style';
        
        
        s.textContent = '.afk-wh-invfold > *:not(:first-child){display:none !important;}';
        (document.head || document.documentElement).appendChild(s);
    }

    
    
    
    
    
    
    function _foldLabel(head, folded) {
        var lab = head.querySelector('.afk-wh-lab'); if (!lab) return;
        var orig = head.dataset.afkLabel || '';
        lab.textContent = '';
        if (!folded) { lab.textContent = orig; return; }
        var i = orig.indexOf('（');
        lab.appendChild(document.createTextNode(i > 0 ? orig.slice(0, i) : orig));
        var tag = document.createElement('span');
        tag.textContent = '（已收起，點擊展開）';
        tag.setAttribute('style', 'color:#94a3b8;font-weight:400;');
        lab.appendChild(tag);
    }

    function _foldApply(col, head, folded) {
        col.classList.toggle('afk-wh-invfold', folded);
        head.dataset.afkFold = folded ? '1' : '0';
        head.setAttribute('aria-expanded', folded ? 'false' : 'true');
        var caret = head.querySelector('.afk-wh-caret');
        if (caret) caret.textContent = folded ? '▶' : '▼';
        _foldLabel(head, folded);
    }

    function _injectInvFold() {
        var list = document.getElementById('wh-inv-list'); if (!list) return;
        if (getComputedStyle(list).maxHeight !== 'none') return;   
        var col = list.parentElement; if (!col) return;
        var head = col.firstElementChild;
        if (!head || head === list || head.querySelector('.afk-wh-caret')) return;
        _foldCSS();
        var caret = document.createElement('span');
        caret.className = 'afk-wh-caret';
        caret.style.cssText = 'display:inline-block;width:1em;';
        
        if (!head.children.length) {
            head.dataset.afkLabel = (head.textContent || '').trim();
            head.textContent = '';
            var lab = document.createElement('span');
            lab.className = 'afk-wh-lab';
            head.appendChild(lab);
        }
        head.insertBefore(caret, head.firstChild);
        head.setAttribute('style', 'cursor:pointer;-webkit-user-select:none;user-select:none;padding:4px 0;');
        head.setAttribute('role', 'button');
        head.setAttribute('tabindex', '0');
        head.title = '摺疊／展開背包';
        head.addEventListener('click', function () {
            var next = head.dataset.afkFold !== '1';
            _foldWrite(next);
            _foldApply(col, head, next);
        });
        _foldApply(col, head, _foldRead());
    }

    
    function _injectWearToggle() {
        var sel = document.querySelector('select[onchange*="whSetFilter"]');
        if (!sel || document.getElementById('afk-wh-wearonly')) return;
        var searching = false;
        try { searching = (typeof _whSearchActive === 'function') && _whSearchActive(); } catch (e) {}
        if (!searching && _whFilter === 'item') return;   
        var lab = document.createElement('label');
        lab.className = 'flex items-center gap-1 text-sm cursor-pointer select-none whitespace-nowrap ' + (_wearOnly ? 'text-emerald-300' : 'text-slate-300');
        lab.title = '只列出本職業穿得上的裝備（判定同背包的「無法裝備」；道具、材料、寵物裝備不受影響）';
        lab.innerHTML = '<input type="checkbox" id="afk-wh-wearonly" class="w-4 h-4"' + (_wearOnly ? ' checked' : '') + '> 只列可穿';
        lab.querySelector('input').addEventListener('change', function () { window.__afkWhWearOnly(this.checked); });
        var sub = document.querySelector('select[onchange*="whSetSubFilter"]');
        var anchor = sub || sel;
        anchor.parentNode.insertBefore(lab, anchor.nextSibling);
    }

    
    function afterRender() {
        try {
            bindLongPress(document.getElementById('wh-inv-list'));
            bindLongPress(document.getElementById('wh-store-list'));
        } catch (e) {}
        var inp = document.getElementById('wh-gold-amt');
        if (!inp) return;   
        try { _wearCSS(); _injectWearToggle(); _markNoEquip(); _injectInvFold(); } catch (e) {}
        var goldRow = inp.parentElement;
        if (goldRow && !document.getElementById('afk-wh-allin')) {
            var mk = function (id, txt, tip, dir, style) {
                var b = document.createElement('button');
                b.id = id; b.type = 'button'; b.textContent = txt;
                b.title = tip; b.setAttribute('aria-label', tip);
                b.className = 'btn px-2 text-sm font-bold h-8 inline-flex items-center justify-center';
                b.setAttribute('style', style);
                b.addEventListener('click', function () { window.__afkWhGoldAll(dir); });
                return b;
            };
            
            goldRow.appendChild(mk('afk-wh-allin', '📥', '金幣全部存入', 'in', 'background: linear-gradient(135deg, #0c4a5e 0%, #0e7490 28%, #0a3d4d 52%, #11657e 76%, #093440 100%); color: #a5f3fc; border-color: #0891b2;'));
            goldRow.appendChild(mk('afk-wh-allout', '📤', '金幣全部取出', 'out', 'background: linear-gradient(135deg, #6b2a10 0%, #b3490e 28%, #5a230e 52%, #9a3e0c 76%, #4a1d0c 100%); color: #fed7aa; border-color: #c2410c;'));
        }
        
        var sel = document.querySelector('select[onchange*="whSetFilter"]');
        if (sel && !sel.querySelector('option[value="relic"]')) {
            [['relic', '遺物'], ['remains', '席琳遺骸']].forEach(function (o) {
                var op = document.createElement('option');
                op.value = o[0]; op.textContent = o[1];
                sel.appendChild(op);
            });
        }
        if (sel && (_whFilter === 'relic' || _whFilter === 'remains')) sel.value = _whFilter;
        
        if (_whFilter === 'remains' && _whSubFilter) {
            var w = loadWarehouse();
            var lists = [['wh-inv-list', (player && player.inv) || []], ['wh-store-list', (w && w.items) || []]];
            lists.forEach(function (pair) {
                var host = document.getElementById(pair[0]); if (!host) return;
                host.querySelectorAll('[data-tip-uid]').forEach(function (el) {
                    var uidv = el.getAttribute('data-tip-uid');
                    var it = pair[1].find(function (i) { return i && String(i.uid) === String(uidv); });
                    var g = it && it.seteff ? String(it.seteff).slice(0, 2) : '';
                    if (g !== String(_whSubFilter).slice(0, 2)) el.style.display = 'none';
                });
            });
        }
    }
    var _render = window.renderWarehouseNPC;
    window.renderWarehouseNPC = function () {
        
        
        
        
        var c0 = document.getElementById('warehouse-window-content');
        var s0 = c0 ? c0.scrollTop : 0;
        var r = _render.apply(this, arguments);
        try { afterRender(); } catch (e) {}
        try {
            var c1 = document.getElementById('warehouse-window-content');
            if (c1 && s0 > 0) { c1.scrollTop = s0; requestAnimationFrame(function () { c1.scrollTop = s0; }); }
        } catch (e) {}
        return r;
    };

    try { console.log('[AFK-warehouse] hooks OK — 倉庫擴充(金幣全存取/遺物/席琳遺骸分類/只列可穿)已啟用。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-warehouse.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
