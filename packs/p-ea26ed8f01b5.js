 
;try{ 


(function () {
    'use strict';
    if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('powersave')) return;   

    
    
    var _ps = {};
    function on(k) {
        if (k in _ps) return _ps[k];
        try { return (_ps[k] = localStorage.getItem('afk_ps_' + k) === '1'); } catch (e) { return false; }
    }
    function set(k, v) { if (k !== 'noanim' && k !== 'nofx' && k !== 'norage') return; try { localStorage.setItem('afk_ps_' + k, v ? '1' : '0'); } catch (e) {} _ps[k] = !!v; applyVisualState(); }

    
    
    var staticKeys = Object.create(null);
    function actorState(actor, group) {
        if (!actor || !actor.cls || typeof _actorBattleForm !== 'function') return null;
        var form = _actorBattleForm(actor, group), cache = form && typeof _morphBattleCache !== 'undefined' && _morphBattleCache[form.key];
        return { actor: actor, form: form, cache: cache, down: !!(actor.dead || actor._downed || (actor.curHp == null ? actor.hp : actor.curHp) <= 0) };
    }
    function cacheKey(a) { return a === 'probing' ? 'probing' : a ? ((a.idle && a.idle.length) || 0) + ':' + ((a.death && a.death.length) || 0) : 'empty'; }
    function petStates() {
        var out = typeof player !== 'undefined' && player && player.cls && typeof petsOutList === 'function' ? petsOutList() : [];
        if (typeof summonRenderList === 'function') out = out.concat(summonRenderList());
        if (typeof guardRenderList === 'function') out = out.concat(guardRenderList());
        return out;
    }
    function snapshotKey(fn) {
        var bv = document.getElementById('battle-view'), base = (bv && !bv.classList.contains('hidden') && bv.classList.contains('area-fit') ? 'visible' : 'hidden') + '|' + (typeof mapState !== 'undefined' ? mapState.current : '');
        if (fn === '_playerMorphApply') {
            var a = actorState(typeof player !== 'undefined' ? player : null, false), el = typeof _pmState !== 'undefined' && _pmState.el;
            return base + '|' + (a && a.form ? a.form.key + ':' + cacheKey(a.cache) + ':' + a.down : 'none') + ':' + !!(el && el.isConnected);
        }
        if (fn === '_allySpritesApply') return base + '|' + GiranPartyView.visibleAllies().map(function (actor, i) {
            var a = actorState(actor, i > 0), st = typeof _allySpriteStates !== 'undefined' && _allySpriteStates[String(actor._slot)];
            return actor._slot + ':' + (a && a.form ? a.form.key + ':' + cacheKey(a.cache) + ':' + a.down : 'none') + ':' + !!(st && st.el && st.el.isConnected);
        }).join('|');
        if (fn === '_petAnimApply') return base + '|' + petStates().map(function (p) {
            var key = (p.formGfx || p.form) + '#' + (p._dir == null ? 6 : p._dir), a = typeof _pet8Cache !== 'undefined' && _pet8Cache[key];
            return p.uid + ':' + key + ':' + cacheKey(a) + ':' + !!p._downed;
        }).join('|');
        return null;
    }
    function fixedImage(img, seq, last) {
        if (!img) return;
        var f = seq && seq.length ? seq[last ? seq.length - 1 : 0] : null;
        if (!f) { img.style.visibility = 'hidden'; return; }
        img.style.visibility = ''; if (img.src !== f.src) img.src = f.src;
    }
    function freezeActor(a, st) {
        if (!a || !st || !st.imgs || !a.cache || a.cache === 'probing') return;
        var act = a.down && a.cache.death ? 'death' : 'idle', cache = a.cache;
        fixedImage(st.imgs.bd, cache[act], a.down); fixedImage(st.imgs.sh, cache.shadow && cache.shadow[act], a.down); fixedImage(st.imgs.wp, cache.weapon && cache.weapon[act], a.down);
    }
    function freezeSnapshot(fn) {
        if (fn === '_playerMorphApply' && typeof _pmState !== 'undefined') freezeActor(actorState(player, false), _pmState);
        if (fn === '_allySpritesApply' && typeof _allySpriteStates !== 'undefined') GiranPartyView.visibleAllies().forEach(function (a, i) { freezeActor(actorState(a, i > 0), _allySpriteStates[String(a._slot)]); });
        if (fn === '_petAnimApply' && typeof _petLayerEl === 'function' && typeof _pet8Cache !== 'undefined') {
            var layer = _petLayerEl(); if (!layer) return;
            var els = Array.from(layer.querySelectorAll('[data-pet]'));
            petStates().forEach(function (p) {
                var key = (p.formGfx || p.form) + '#' + (p._dirLoaded == null ? 6 : p._dirLoaded), a = _pet8Cache[key], el = els.find(function (e) { return e.getAttribute('data-pet') === String(p.uid); });
                if (!a || a === 'probing' || !el) return;
                var act = p._downed && a.death ? 'death' : 'idle';
                fixedImage(el.querySelector('.pet-body'), a[act], p._downed); fixedImage(el.querySelector('.pet-shadow'), a.shadow && a.shadow[act], p._downed);
            });
        }
    }
    window.addEventListener('resize', function () { staticKeys = Object.create(null); });

    
    
    ['_mobAnimApply', '_allySpritesApply', '_playerMorphApply', '_petAnimApply'].forEach(function (fn) {
        if (typeof window[fn] === 'function' && !window[fn].__afkPs) {
            var o = window[fn];
            window[fn] = function () {
                if (!on('noanim')) { delete staticKeys[fn]; return o.apply(this, arguments); }
                if (fn === '_mobAnimApply') return;
                var key = snapshotKey(fn); if (staticKeys[fn] === key) return;
                var value = o.apply(this, arguments); freezeSnapshot(fn); staticKeys[fn] = key; return value;
            };
            window[fn].__afkPs = true;
        }
    });

    
    
    
    
    
    
    
    if (typeof window.mobStillImg === 'function' && !window.mobStillImg.__afkPs) {
        var _origStill = window.mobStillImg;
        window.mobStillImg = function (name, staticUrl, preferSpawn) {
            return _origStill.call(this, name, staticUrl, on('noanim') ? false : preferSpawn);
        };
        window.mobStillImg.__afkPs = true;
    }

    
    
    var NOFX_CSS = [
         
        '#game-screen img, #creation-screen img, #battle-view img { filter: none; }',
        

        '#battle-view.has-bg .mob-target.active .mob-img-inner { filter: none; }',
        '#battle-view.has-bg .mob-target.active .mob-img-inner.mob-shadow-tint { filter: brightness(0); }',
         
        '.legend-glow, .mana-glow, .relic-glow, .bless-glow, .curse-glow, .ancient-glow,',
        '.anc-bless-glow, .ancient-glow-strong, .bless-glow-strong, .tri-glow,',
        '.attr-glow-fr5, .attr-glow-wa5, .attr-glow-wi5, .attr-glow-ea5,',
        '.sherine-glow-icon, .rem-slot-dim .sherine-glow-icon, .grace-glow { animation: none; filter: none; }',
        '.c-sherine { animation: none; }',
        '.attr-glow-fr1, .attr-glow-fr2, .attr-glow-fr3, .attr-glow-fr4,',
        '.attr-glow-wa1, .attr-glow-wa2, .attr-glow-wa3, .attr-glow-wa4,',
        '.attr-glow-wi1, .attr-glow-wi2, .attr-glow-wi3, .attr-glow-wi4,',
        '.attr-glow-ea1, .attr-glow-ea2, .attr-glow-ea3, .attr-glow-ea4 { filter: none; }',
         
        '.classic-icon-box:has(.relic-glow)::before, .classic-icon-box:has(.relic-glow)::after,',
        '.equipment-visual-slot:has(.relic-glow)::before, .equipment-visual-slot:has(.relic-glow)::after,',
        '.relic-glow-wrap::before, .relic-glow-wrap::after { animation: none; }',
        '.rem-slot-lit::after, .set-slot-lit::after { animation: none; transform: none; opacity: .18; width: 100%; }',
        '#sys-log .sys-item-gain .sys-drop-rare { animation: none; }',
         
        '#combat-log [style*="color:"], #sys-log [style*="color:"] { filter: none; }',
         
        '#battle-view .mob-target.mob-raging .mob-img-wrap { animation: none; }',
        '#battle-view .mob-target.mob-raging .mob-img-inner::before { display: none; }',
         
        ':is(#autosell-rule-modal, #autosell-preview-modal, #poly-modal, #osiris-box-modal,',
        '    #summon-select-overlay, #pet-evo-overlay, #pet-gear-overlay,',
        '    #pvp-arena-modal, #pvp-result-modal,',
        '    #card-book, #equip-book, #misc-book, #relic-book, #collection-panel) { backdrop-filter: none; }',
        '.backdrop-blur-sm { backdrop-filter: none; -webkit-backdrop-filter: none; }',
        'body.afk-no-glow .afk-trans-aura { display: none; }',
        'body.afk-no-glow [data-card-aura] { filter: none; }'
    ].join('\n');
    function applyNofx() {
        var el = document.getElementById('afk-ps-nofx');
        if (on('nofx')) {
            if (!el) {
                el = document.createElement('style'); el.id = 'afk-ps-nofx'; el.textContent = NOFX_CSS;
                (document.head || document.documentElement).appendChild(el);
            }
        } else if (el && el.parentNode) el.parentNode.removeChild(el);
    }
    function applyVisualState() {
        if (document.body) {
            document.body.classList.toggle('afk-no-animation', on('noanim'));
            document.body.classList.toggle('afk-no-glow', on('nofx'));
            document.body.classList.toggle('afk-visual-paused', document.hidden);
        }
        applyNofx();
        applyNorage();
    }
    
    
    var NORAGE_CSS = '#battle-view .mob-target.mob-raging .mob-img-wrap { animation: none; filter: none; }\n'
        + '#battle-view .mob-target.mob-raging .mob-img-inner { isolation: auto; }\n'
        + '#battle-view .mob-target.mob-raging .mob-img-inner::before, #battle-view .mob-target.mob-raging .mob-img-inner::after { display: none; animation: none; }';
    function applyNorage() {
        var el = document.getElementById('afk-ps-norage');
        if (on('norage')) {
            if (!el) { el = document.createElement('style'); el.id = 'afk-ps-norage'; el.textContent = NORAGE_CSS; (document.head || document.documentElement).appendChild(el); }
        } else if (el && el.parentNode) el.parentNode.removeChild(el);
    }
    applyVisualState();
    document.addEventListener('visibilitychange', applyVisualState);

    
    window.AFK_SETTINGS = window.AFK_SETTINGS || { _items: [], add: function (it) { this._items.push(it); } };
    AFK_SETTINGS.add({ label: '🔋 省電模式', onClick: openPanel });
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    
    
    
    
    
    var CORE = {
        vfx:    { get: function () { return !window.__vfxOff; },
                  set: function (want) { if (!!window.__vfxOff === !want) return; toggleVfxPref(); } },
        vfxnum: { get: function () { return !window.__vfxNumOff; },
                  set: function (want) { if (!!window.__vfxNumOff === !want) return; toggleVfxNumPref(); } },
        bgm:    { get: function () { return !!(window._bgmCfg && _bgmCfg.on); },
                  set: function (want) { setBgmOn(want); try { _bgmSyncUI(); } catch (e) {} } },
        sfx:    { get: function () { return !!(window._sfxCfg && _sfxCfg.on); },
                  set: function (want) { setSfxOn(want); try { _sfxSyncUI(); } catch (e) {} } }
    };
    
    function coreReady(k) {
        try {
            if (k === 'vfx') return typeof toggleVfxPref === 'function';
            if (k === 'vfxnum') return typeof toggleVfxNumPref === 'function';
            if (k === 'bgm') return typeof setBgmOn === 'function' && typeof _bgmCfg === 'object';
            if (k === 'sfx') return typeof setSfxOn === 'function' && typeof _sfxCfg === 'object';
        } catch (e) {}
        return false;
    }
    var PRESETS = {
        full: { label: '完整效果', noanim: false, nofx: false, norage: false, vfx: true, vfxnum: true, fps: 0 },
        smooth: { label: '流暢顯示', noanim: false, nofx: true, norage: true, vfx: false, vfxnum: true, fps: 60 },   
        low: { label: '極省電', noanim: true, nofx: true, norage: true, vfx: false, vfxnum: false, fps: 15 }
    };
    function preset(key) {
        var p = PRESETS[key]; if (!p) return false;
        set('noanim', p.noanim); set('nofx', p.nofx); set('norage', !!p.norage);
        ['vfx', 'vfxnum'].forEach(function (k) { if (coreReady(k)) CORE[k].set(p[k]); });
        if (window.AFK_FPS) AFK_FPS.set(p.fps || 0);
        return true;
    }
    function snapshot() {
        var r = { noanim: on('noanim'), nofx: on('nofx'), norage: on('norage') };
        if (window.AFK_FPS) r.fps = AFK_FPS.get();
        Object.keys(CORE).forEach(function (k) { if (coreReady(k)) r[k] = CORE[k].get(); });
        return r;
    }
    window.AFK_POWERSAVE = { on: on, set: set, preset: preset, snapshot: snapshot, open: openPanel };

    function openPanel() {
        if (document.getElementById('afk-ps-overlay')) return;
        var ov = document.createElement('div');
        ov.id = 'afk-ps-overlay';
        ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.66);display:flex;align-items:flex-start;justify-content:center;padding:calc(var(--orig-bar-h,0px) + 14px) 12px calc(12px + env(safe-area-inset-bottom, 0px));';
        if (window.AFK_TOGGLES && AFK_TOGGLES.applyBannerPad) AFK_TOGGLES.applyBannerPad(ov);   
        
        
        
        
        
        var opts = [
            { k: 'noanim', name: '關閉戰鬥動畫', desc: '怪物/玩家/傭兵/寵物/召喚的逐幀動畫停止（傷害/戰鬥數值不變）' },
            { k: 'nofx', name: '關閉光暈與濾鏡', desc: '裝備與怪物的發光、畫面濾鏡等裝飾效果關閉' },
            { k: 'norage', name: '關閉頭目狂暴紅光', desc: '狂暴怪物身上持續的紅光、氣焰與地面紅環關閉（進入狂暴的閃光與訊息照舊）；夢域鏡卡頓時建議勾選' },
            { core: 'vfx', name: '關閉戰鬥特效', desc: '不再播放技能與攻擊的特效動畫' },
            { core: 'vfxnum', name: '關閉傷害數字', desc: '不再跳出傷害/治療的浮動數字' },
            { core: 'bgm', name: '關閉背景音樂', desc: '同遊戲中音量列的音樂開關' },
            { core: 'sfx', name: '關閉音效', desc: '同遊戲中音量列的音效開關' }
        ].filter(function (o) { return !o.core || coreReady(o.core); });
        var rows = opts.map(function (o) {
            var checked = o.core ? !CORE[o.core].get() : on(o.k);   
            var attr = o.core ? ('data-pscore="' + o.core + '"') : ('data-ps="' + o.k + '"');
            return '<label style="display:flex;align-items:center;gap:12px;padding:10px;border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;cursor:pointer;background:#0b1222;">'
                + '<input type="checkbox" ' + attr + ' ' + (checked ? 'checked' : '') + ' style="width:18px;height:18px;flex:none;accent-color:#22c55e;">'
                + '<span><span style="font-weight:600;">' + esc(o.name) + '</span><span style="display:block;font-size:13px;line-height:1.6;color:#94a3b8;margin-top:2px;">' + esc(o.desc) + '</span></span></label>';
        }).join('');
        var fpsRow = '';
        if (window.AFK_FPS) {
            var curF = AFK_FPS.get(), hzN = AFK_FPS.hz ? AFK_FPS.hz() : 60;
            fpsRow = '<div style="padding:10px;border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;background:#0b1222;">'
                + '<div style="font-weight:600;">畫面幀率上限（FPS）</div>'
                + '<div style="font-size:13px;line-height:1.6;color:#94a3b8;margin:2px 0 8px;">動畫與特效每秒只更新這麼多次，越低越省電、動作越不連貫；戰鬥計算、掛機速度不受影響。'
                + '這台裝置的螢幕約 ' + hzN + 'Hz' + (hzN <= 66 ? '，選 60 不會有差別' : '') + '。</div>'
                + '<div style="display:flex;gap:6px;">' + AFK_FPS.CAPS.map(function (c) {
                    var sel = c === curF;
                    return '<button type="button" data-psfps="' + c + '" class="btn" style="flex:1;min-height:38px;white-space:nowrap;padding:4px 6px;' + (sel ? 'background:#166534;border-color:#22c55e;color:#dcfce7;font-weight:700;' : '') + '">' + (c ? String(c) : '不限制') + '</button>';
                }).join('') + '</div></div>';
        }
        var card = document.createElement('div');
        
        
        card.style.cssText = 'background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:14px;max-width:460px;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6);';
        card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-labelledby', 'afk-ps-title');
        card.innerHTML = '<div style="padding:16px 18px;border-bottom:1px solid #1e293b;flex:0 0 auto;"><div id="afk-ps-title" style="font-size:18px;font-weight:700;">🔋 省電模式</div>'
            + '<div style="font-size:13px;line-height:1.6;color:#94a3b8;margin-top:5px;">卡頓時先選「流暢顯示」，仍不順再選「極省電」；戰鬥數值照常計算。</div></div>'
            + '<div style="padding:12px 14px;flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;"><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">'
            + Object.keys(PRESETS).map(function (k) { return '<button class="btn" type="button" data-preset="' + k + '" style="flex:1;min-height:40px;">' + PRESETS[k].label + '</button>'; }).join('') + '</div>' + fpsRow + rows + '</div>'
            + '<div style="padding:12px 16px;border-top:1px solid #1e293b;text-align:right;flex:0 0 auto;"><button id="afk-ps-close" style="background:#0ea5e9;border:none;color:#04263a;font-weight:700;border-radius:8px;padding:8px 16px;cursor:pointer;">完成</button></div>';
        ov.appendChild(card); document.body.appendChild(ov);
        var previousFocus = document.activeElement, layer = null;
        function dismiss() { layer = null; if (ov.parentNode) ov.parentNode.removeChild(ov); if (previousFocus && previousFocus.isConnected && previousFocus.focus) previousFocus.focus(); }
        function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else dismiss(); }
        if (window.AFK_UI && AFK_UI.openLayer) layer = AFK_UI.openLayer(dismiss);
        ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
        card.querySelector('#afk-ps-close').addEventListener('click', close);
        card.querySelectorAll('input[data-ps]').forEach(function (cb) {
            cb.addEventListener('change', function () { set(cb.getAttribute('data-ps'), cb.checked); });
        });
        card.querySelectorAll('input[data-pscore]').forEach(function (cb) {
            
            cb.addEventListener('change', function () {
                try { CORE[cb.getAttribute('data-pscore')].set(!cb.checked); } catch (e) {}
            });
        });
        var paintFps = function () {
            if (!window.AFK_FPS) return; var c = AFK_FPS.get();
            card.querySelectorAll('[data-psfps]').forEach(function (b) {
                var sel = Number(b.getAttribute('data-psfps')) === c;
                b.style.background = sel ? '#166534' : ''; b.style.borderColor = sel ? '#22c55e' : ''; b.style.color = sel ? '#dcfce7' : ''; b.style.fontWeight = sel ? '700' : '';
            });
        };
        card.querySelectorAll('[data-psfps]').forEach(function (b) {
            b.addEventListener('click', function () { try { AFK_FPS.set(Number(b.getAttribute('data-psfps'))); } catch (e) {} paintFps(); });
        });
        card.querySelectorAll('[data-preset]').forEach(function (button) {
            button.addEventListener('click', function () {
                preset(button.getAttribute('data-preset')); paintFps();
                card.querySelectorAll('input[data-ps]').forEach(function (cb) { cb.checked = on(cb.getAttribute('data-ps')); });
                card.querySelectorAll('input[data-pscore]').forEach(function (cb) { cb.checked = !CORE[cb.getAttribute('data-pscore')].get(); });
            });
        });
        card.querySelector('#afk-ps-close').focus();
    }

    try { console.log('[AFK-powersave] hooks OK — 省電模式（關動畫/關光暈濾鏡）已就緒。'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-powersave.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'lowend', name: '低階電腦自動省電', desc: '偵測到 4 核以下／4G 以下／無 GPU 加速時，第一次自動套用「流暢顯示」', group: '效能' });
  var on = function () { return !T || T.enabled('lowend'); };
  var KEY = 'afk_lowend_done';
  var gpuOk = function () {
    try {
      var c = document.createElement('canvas'), gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) return false;
      var dbg = gl.getExtension('WEBGL_debug_renderer_info');
      var r = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
      if (/swiftshader|llvmpipe|software/i.test(r)) return false;
      return true;
    } catch (e) { return true; }
  };
  var detect = function () {
    var cores = Number(navigator.hardwareConcurrency) || 0, mem = Number(navigator.deviceMemory) || 0;
    var low = (cores > 0 && cores <= 4) || (mem > 0 && mem <= 4) || (cores > 0 && cores <= 6 && !gpuOk());   
    return { low: low, cores: cores, mem: mem };
  };
  var apply = function () {
    if (!on()) return;
    if (navigator.webdriver) return;   
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    var d = detect();
    try { localStorage.setItem(KEY, d.low ? '1' : '0'); } catch (e) {}
    if (!d.low) return;
    try { if (W.AFK_POWERSAVE && AFK_POWERSAVE.preset) AFK_POWERSAVE.preset('smooth'); } catch (e) {}
    try { if (W.AFK_PERF_MEM && AFK_PERF_MEM.setBudget) AFK_PERF_MEM.setBudget(96 * 1048576); } catch (e) {}
    var msg = '偵測到這台裝置比較吃力（' + (d.cores ? d.cores + ' 核' : '') + (d.mem ? '／' + d.mem + 'G' : '') + '），已自動改用「流暢顯示」（關閉光暈濾鏡與戰鬥特效）。想改回來：首頁 ⚙ 其他功能 → 🔋 省電模式。';
    try { if (typeof logSys === 'function') logSys('<span class="text-amber-300">🔋 ' + msg + '</span>'); } catch (e) {}
    try { if (W.AFK_TOAST && AFK_TOAST.show) AFK_TOAST.show(msg); } catch (e) {}
  };
  if (document.readyState === 'complete') setTimeout(apply, 1500); else W.addEventListener('load', function () { setTimeout(apply, 1500); });
  W.AFK_LOWEND = { detect: detect, apply: apply };
})();

}catch(e){try{console.error("[pack] afk-lowend.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('statpts')) return;   
  var STATS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  function n(o, s) { return (o && o[s]) || 0; }

  
  
  
  
  var lines = {};       
  var lastSig = null;   

  function buildBreakdown() {
    if (typeof player === 'undefined' || !player || !player.base) return;
    var sig = '';
    for (var i = 0; i < STATS.length; i++) {
      var s0 = STATS[i];
      sig += n(player.base, s0) + ',' + n(player.alloc, s0) + ',' + n(player.panacea, s0) + ';';
    }
    
    
    
    
    var block = document.getElementById('afk-stpts-block');
    if (sig === lastSig && block && block.isConnected) return;
    lastSig = sig;

    var shell = document.querySelector('.ability-window-shell');
    if (!shell || !shell.parentElement) return;
    if (!block || !block.isConnected) {
      block = document.createElement('div');
      block.id = 'afk-stpts-block';
      block.className = 'afk-stpts';
      shell.parentElement.insertBefore(block, shell.nextSibling);
    }
    var LBL = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力' };
    var html = '<div class="afk-stpts-hd">點數來源（始出生／升升級／藥萬能藥／總＝不含裝備 buff）</div>';
    STATS.forEach(function (s) {
      var bi = n(player.base, s), al = n(player.alloc, s), pa = n(player.panacea, s);
      html += '<div class="afk-stpts-row"><b>' + LBL[s] + '</b><span>始 ' + bi + '</span><span>升 ' + al + '</span><span>藥 ' + pa + '</span><span class="afk-stpts-tot">總 ' + (bi + al + pa) + '</span></div>';
    });
    if (block._h !== html) { block.innerHTML = html; block._h = html; }
  }

  function hook() {
    if (typeof window.updateUI !== 'function') return false;
    if (window.updateUI.__afkStpts) return true;
    var orig = window.updateUI;
    window.updateUI = function () {
      var r = orig.apply(this, arguments);
      
      
      
      if (typeof catchupActive === 'function' && catchupActive()) return r;
      try { buildBreakdown(); } catch (e) {}
      return r;
    };
    window.updateUI.__afkStpts = true;
    return true;
  }

  var st = document.createElement('style');
  st.textContent =
    '.afk-stpts{margin:8px auto 0;max-width:400px;padding:8px 10px;background:rgba(15,23,42,.55);border:1px solid #334155;border-radius:8px;font-size:12px;color:#cbd5e1;line-height:1.4;}' +
    '.afk-stpts-hd{font-size:12px;color:#94a3b8;margin-bottom:5px;}' +
    '.afk-stpts-row{display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline;padding:3px 0;border-top:1px solid rgba(51,65,85,.5);}' +
    '.afk-stpts-row:first-of-type{border-top:none;}' +
    '.afk-stpts-row b{min-width:2.6em;color:#e2e8f0;font-weight:700;}' +
    '.afk-stpts-tot{color:#fbbf24;font-weight:700;margin-left:auto;}';
  (document.head || document.documentElement).appendChild(st);

  
  var tries = 0;
  (function tryHook() {
    if (hook()) {
      buildBreakdown();
      console.log('[AFK-statpts] hooks OK — 能力值分解（始/升/藥/總，不含裝備）已掛上。');
      return;
    }
    if (++tries < 40) setTimeout(tryHook, 250);
    else console.warn('[AFK-statpts] 找不到 updateUI,能力值分解停用。');
  })();
})();

}catch(e){try{console.error("[pack] afk-statpts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'statlist', name: '能力面板條列式', group: '遊戲介面', def: true,
      desc: '「能力」分頁改成大字卡片，數字看得比較清楚'
    });
    if (!AFK_TOGGLES.enabled('statlist')) return;
  }

  var CARD = 'background:#0f172a;border:1px solid #334155;border-radius:8px;';
  var css = [
    '#tab-stats.afk-sl{align-items:stretch !important;}',
    '#tab-stats.afk-sl .ability-window-shell{background:none;aspect-ratio:auto;height:auto;max-width:560px;width:100%;margin:0 auto;overflow:visible;container-type:normal;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 6px;padding:8px 8px 14px;box-sizing:border-box;}',

    

    '#tab-stats.afk-sl .ability-primary-control{position:static;width:auto;height:auto;min-height:44px;box-sizing:border-box;min-width:0;grid-template-columns:auto auto minmax(0,1fr) auto;gap:4px;' + CARD + 'padding:6px 8px;font:600 16px/1 Arial,"Microsoft JhengHei",sans-serif;text-shadow:none;white-space:nowrap;}',
    '#tab-stats.afk-sl .ability-primary-control::before{grid-column:1;grid-row:1;font:700 14px/1 "Microsoft JhengHei",Arial,sans-serif;white-space:nowrap;}',
    '#tab-stats.afk-sl .ability-primary-str::before{content:"力量"}',
    '#tab-stats.afk-sl .ability-primary-dex::before{content:"敏捷"}',
    '#tab-stats.afk-sl .ability-primary-con::before{content:"體質"}',
    '#tab-stats.afk-sl .ability-primary-int::before{content:"智力"}',
    '#tab-stats.afk-sl .ability-primary-wis::before{content:"精神"}',
    '#tab-stats.afk-sl .ability-primary-cha::before{content:"魅力"}',
    '#tab-stats.afk-sl .ability-primary-control > span{grid-column:3;}',
    '#tab-stats.afk-sl .ability-primary-control .alloc-minus{grid-column:2;grid-row:1;}',
    '#tab-stats.afk-sl .ability-primary-control .alloc-plus{grid-column:4;grid-row:1;}',
    '#tab-stats.afk-sl .ability-primary-control button{width:32px;height:30px;font:700 17px/1 Arial,sans-serif;border-radius:6px;}',
     
    '#tab-stats.afk-sl .ability-primary-control button.afk-sl-cap{filter:grayscale(1);opacity:.4;cursor:not-allowed;}',
    '#tab-stats.afk-sl .ability-primary-control button.afk-sl-cap:hover{border-color:#71644d;filter:grayscale(1);}',
    '#tab-stats.afk-sl .ability-primary-str{grid-column:1;grid-row:1}',
    '#tab-stats.afk-sl .ability-primary-dex{grid-column:1;grid-row:2}',
    '#tab-stats.afk-sl .ability-primary-con{grid-column:1;grid-row:3}',
    '#tab-stats.afk-sl .ability-primary-int{grid-column:2;grid-row:1}',
    '#tab-stats.afk-sl .ability-primary-wis{grid-column:2;grid-row:2}',
    '#tab-stats.afk-sl .ability-primary-cha{grid-column:2;grid-row:3}',

     
    '#tab-stats.afk-sl .ability-detail-column{position:static;left:auto;top:auto;width:auto;height:auto;display:block;' + CARD + 'padding:8px 12px;font:500 14px/1.4 "Microsoft JhengHei",Arial,sans-serif;text-shadow:none;}',
    '#tab-stats.afk-sl .ability-detail-left{grid-column:1/-1;grid-row:4}',
    '#tab-stats.afk-sl .ability-detail-right{grid-column:1/-1;grid-row:5}',
    '#tab-stats.afk-sl .ability-detail-column > div{grid-template-columns:1fr auto;min-height:auto;padding:3px 0;}',
    '#tab-stats.afk-sl .ability-detail-column span{padding-left:0;overflow:visible;}',
    '#tab-stats.afk-sl .ability-detail-column strong{height:auto;padding-right:0;font:600 14px/1.2 Arial,sans-serif;}',
    '#tab-stats.afk-sl .ability-detail-column .ability-magic-crit-dmg span{top:0;}',
    '#tab-stats.afk-sl .ability-detail-column > .ability-detail-spacer{height:10px;}',

     
    '#tab-stats.afk-sl .ability-buffs{position:static;left:auto;top:auto;width:auto;height:auto;grid-column:1/-1;' + CARD + 'padding:8px 12px;overflow:visible;font:600 13.5px/1.6 "Microsoft JhengHei",Arial,sans-serif;text-shadow:none;}',
    '#tab-stats.afk-sl .ability-buffs:empty{display:none;}',

    

    '#tab-stats.afk-sl.is-respec .ability-window-shell{grid-template-columns:1fr;}',
    '#tab-stats.afk-sl.is-respec .ability-primary-control{grid-column:1 !important;grid-row:auto !important;}',
    '#tab-stats.afk-sl.is-respec .ability-detail-left,#tab-stats.afk-sl.is-respec .ability-detail-right{grid-column:1;grid-row:auto;}',
    '#tab-stats.afk-sl .ability-respec-overlay{grid-column:1/-1;}',
    '#tab-stats.afk-sl .ability-respec-overlay:not(.hidden){position:static;inset:auto;pointer-events:auto;grid-row:1;display:flex;flex-direction:column;gap:8px;background:#1b1610;border:1px solid #8b7446;border-radius:8px;padding:10px 12px;}',
    '#tab-stats.afk-sl .ability-respec-points{position:static;left:auto;top:auto;width:auto;height:auto;justify-content:flex-start;font:700 18px/1 Arial,sans-serif;}',
    '#tab-stats.afk-sl .ability-respec-points::before{content:"剩餘點數：";font:600 14px/1 "Microsoft JhengHei",Arial,sans-serif;color:#cfc7b7;margin-right:4px;}',
    '#tab-stats.afk-sl .ability-respec-actions{position:static;left:auto;top:auto;width:auto;min-height:0;padding:0;border:none;background:none;box-shadow:none;font:500 13.5px/1.5 "Microsoft JhengHei",Arial,sans-serif;gap:8px;}',
    '#tab-stats.afk-sl .ability-respec-actions > div{gap:12px;}',
    '#tab-stats.afk-sl .ability-respec-actions button{min-width:96px;padding:9px 16px;font:700 15px/1 "Microsoft JhengHei",Arial,sans-serif;border-radius:6px;}',

     
    '@media (max-width:339px){',
    '#tab-stats.afk-sl .ability-window-shell{grid-template-columns:1fr;}',
    '#tab-stats.afk-sl .ability-primary-str,#tab-stats.afk-sl .ability-primary-dex,#tab-stats.afk-sl .ability-primary-con,#tab-stats.afk-sl .ability-primary-int,#tab-stats.afk-sl .ability-primary-wis,#tab-stats.afk-sl .ability-primary-cha{grid-column:1;grid-row:auto;}',
    '#tab-stats.afk-sl .ability-detail-left,#tab-stats.afk-sl .ability-detail-right{grid-column:1;grid-row:auto;}',
    '}'
  ].join('\n');

  

  var STATS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  var NAME = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '精神', cha: '魅力' };
  
  var OVER_USE = { str: '近距離傷害、命中、爆擊', dex: '遠距離傷害、命中、爆擊', int: '魔法傷害、命中、爆擊、額外魔法點數' };
  var btns = null;      
  var lastSig = null;

  function n0(o, s) { return (o && Number(o[s])) || 0; }
  function naturalOf(s) {
    if (typeof naturalStat === 'function') return naturalStat(s);
    return n0(player.base, s) + n0(player.alloc, s) + n0(player.panacea, s);
  }
  function allocCap() { try { if (typeof window.__afkAllocCap === 'function') return window.__afkAllocCap(); } catch (e) {} return 60; }
  function attrCap() { try { if (typeof window.__afkAttrCap === 'function') return window.__afkAttrCap(); } catch (e) {} return 100; }
  function totalOf(s) {   
    try { if (typeof window.__afkStatTotal === 'function') return window.__afkStatTotal(s); } catch (e) {}
    return n0(player.d, s);
  }
  function capText(s, cap, respecOn) { return NAME[s] + (respecOn ? '已達上限 ' : '的基本值（出生＋配點＋萬能藥）已達上限 ') + cap; }
  function valueText(s, nat, tot, aCap) {
    var add = tot - nat, t = '基本值 ' + nat + (add >= 0 ? '＋其他加成 ' + add : '－' + (-add)) + '＝' + tot;
    if (tot > aCap) {
      
      var over = tot - aCap, lost = Math.min(over, tot - Math.max(aCap, n0(player.d, s))), reb = !!(player.rebirth > 0);
      t += '，能力值上限 ' + aCap + '：超過的 ' + over + ' 點' + (reb && OVER_USE[s] ? '仍算進' + OVER_USE[s]
        : (lost < over ? '中 ' + lost + ' 點' : '') + '沒有效果');
    }
    if (s === 'int') { var nx = intNext(tot, aCap); if (nx) t += '。' + nx; }
    return t;
  }
  
  
  
  var INT_FX = [['getIntMagicDmg', '魔法傷害'], ['getIntExtraMp', '額外魔法點數']];
  function intNext(tot, aCap) {
    var reb = !!(player.rebirth > 0), cur = reb ? tot : Math.min(tot, aCap), parts = [], same = null;
    INT_FX.forEach(function (f) {
      var fn = window[f[0]]; if (typeof fn !== 'function') return;
      var v0 = fn(cur);
      for (var n = 1; n <= 30; n++) {
        if (!reb && cur + n > aCap) return;   
        var dv = fn(cur + n) - v0;
        if (dv > 0) { parts.push([n, f[1] + ' +' + dv]); return; }
      }
    });
    if (!parts.length) return '';
    if (parts.length === 2 && parts[0][0] === parts[1][0]) return '再 ' + parts[0][0] + ' 點智力：' + parts[0][1] + '、' + parts[1][1];
    return parts.map(function (x) { return '再 ' + x[0] + ' 點智力：' + x[1]; }).join('；');
  }

  
  function syncCaps(tab) {
    if (typeof player === 'undefined' || !player || !player.base || !player.d) return;
    var respecOn = tab.classList.contains('is-respec');
    
    var floors = null;
    if (respecOn && typeof createBase !== 'undefined' && player.cls) floors = createBase[player.cls] || null;
    var cap = allocCap(), aCap = attrCap();
    var vals = [], nats = [], tots = [], sig = (respecOn ? 'r' : 'n') + (floors ? player.cls : '') + '|' + cap + '|' + aCap + '|' + (player.rebirth > 0 ? 1 : 0) + (player.classicMode ? 'c' : '');
    for (var i = 0; i < STATS.length; i++) {
      var k = STATS[i], el = respecOn ? document.getElementById('dt-' + k) : null;
      var nat = naturalOf(k), tot = respecOn ? 0 : totalOf(k);
      var v = respecOn ? (parseInt(el && el.textContent, 10) || 0) : nat;
      vals.push(v); nats.push(nat); tots.push(tot); sig += '|' + v + ',' + tot;
    }
    if (sig === lastSig) return;
    lastSig = sig;
    if (!btns) {
      btns = {};
      STATS.forEach(function (s) {
        var ctl = tab.querySelector('.ability-primary-' + s);
        btns[s] = { ctl: ctl, plus: ctl && ctl.querySelector('.alloc-plus'), minus: ctl && ctl.querySelector('.alloc-minus') };
      });
    }
    STATS.forEach(function (s, i) {
      var b = btns[s], capped = vals[i] >= cap;
      if (b.plus) {
        b.plus.classList.toggle('afk-sl-cap', capped);
        var pt = capped ? capText(s, cap, respecOn) : '';
        if (pt) b.plus.title = pt; else b.plus.removeAttribute('title');
      }
      if (b.minus) b.minus.classList.toggle('afk-sl-cap', !!floors && vals[i] <= (floors[s] || 0));
      if (b.ctl) {
        var vt = (respecOn || player.classicMode) ? '' : valueText(s, nats[i], tots[i], aCap);   
        if (vt) b.ctl.title = vt; else b.ctl.removeAttribute('title');
      }
    });
  }

  
  if (typeof window.adjAlloc === 'function' && !window.adjAlloc.__afkCapMsg) {
    var oAdj = window.adjAlloc;
    var fAdj = function (s, dir) {
      try {
        var resp = false; try { resp = !!_respec; } catch (e) {}
        if (!resp && dir > 0 && (player.bonus || 0) > 0 && !player.classicMode && naturalOf(s) >= allocCap() && typeof logSys === 'function') {
          var now = Date.now(); if (!fAdj._t || now - fAdj._t > 800) { fAdj._t = now;
            logSys('<span class="text-amber-300">' + capText(s, allocCap(), false) + (allocCap() >= 200 ? '' : '（轉生後上限 200）') + '，配不上去；剩下的 ' + player.bonus + ' 點可以配到其他能力。</span>'); }
        }
      } catch (e) {}
      return oAdj.apply(this, arguments);
    };
    fAdj.__afkCapMsg = true; window.adjAlloc = fAdj;
  }
  
  function onCapClick(e) {
    var b = e.target && e.target.closest && e.target.closest('.alloc-plus.afk-sl-cap');
    if (!b || !b.title || typeof logSys !== 'function' || (window.adjAlloc && window.adjAlloc.__afkCapMsg)) return;   
    try { logSys('<span class="text-amber-300">' + b.title + '。</span>'); } catch (err) {}
  }

  function hookUpdateUI(tab) {
    if (typeof window.updateUI !== 'function') return false;
    if (window.updateUI.__afkStatlist) return true;
    var orig = window.updateUI;
    window.updateUI = function () {
      var r = orig.apply(this, arguments);
      if (typeof catchupActive === 'function' && catchupActive()) return r;   
      try { syncCaps(tab); } catch (e) {}
      return r;
    };
    window.updateUI.__afkStatlist = true;
    return true;
  }

  function init() {
    var tab = document.getElementById('tab-stats');
    if (!tab || !tab.querySelector('.ability-window-shell')) {
      console.warn('[AFK-statlist] 找不到能力分頁的 DOM(#tab-stats/.ability-window-shell),條列式停用。');
      return;
    }
    var st = document.createElement('style');
    st.id = 'afk-statlist-css';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    tab.classList.add('afk-sl');
    tab.addEventListener('click', onCapClick, true);

    var tries = 0;
    (function tryHook() {
      if (hookUpdateUI(tab)) { try { syncCaps(tab); } catch (e) {} return; }
      if (++tries < 40) setTimeout(tryHook, 250);
      else console.warn('[AFK-statlist] 找不到 updateUI,配點上限灰化停用(版面照常)。');
    })();

    console.log('[AFK-statlist] hooks OK — 能力分頁已改為條列式版面。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-statlist.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('autobuy')) return;   


  var SCROLL_ID = 'scroll_magicbarrier';  
  var SCROLL_MIN = 3;                      
  var SCROLL_REFILL = 5;                   

  var CHECK_EVERY = 10;                    

  var LS_PREFIX = 'afk_autobuy_';          

  
  if (typeof window.tick !== 'function' ||
      typeof window.shopPrice !== 'function' ||
      typeof window.gainItem !== 'function') {
    console.warn('[AFK-autobuy] 缺少核心全域(tick/shopPrice/gainItem),外掛自動購買停用。');
    return;
  }

  
  function validSlot() { var n = +currentSlot; return Number.isInteger(n) && n >= 1; }
  function prefKey(base) { return LS_PREFIX + base + '_' + currentSlot; }
  
  
  
  var _prefCache = {};
  function prefOn(base) {
    if (!validSlot()) return false;
    var k = base + '_' + currentSlot;
    if (k in _prefCache) return _prefCache[k];
    var v; try { v = localStorage.getItem(prefKey(base)) === '1'; } catch (e) { v = false; }
    _prefCache[k] = v;
    return v;
  }
  function prefSet(base, on) { try { if (validSlot()) { localStorage.setItem(prefKey(base), on ? '1' : '0'); _prefCache[base + '_' + currentSlot] = !!on; } } catch (e) {} }

  function invCount(id) {
    var c = 0, inv = (typeof player !== 'undefined' && player && player.inv) ? player.inv : [];
    for (var i = 0; i < inv.length; i++) if (inv[i] && inv[i].id === id) c += (inv[i].cnt || 1);
    return c;
  }

  
  function buyLog(msg) {
    try { if (typeof state !== 'undefined' && state && state.ff) return; if (typeof logSys === 'function') logSys(msg); } catch (e) {}
  }

  function autoBuyCheck() {
    if (typeof player === 'undefined' || !player) return;


    if (prefOn('magicbarrier') && invCount(SCROLL_ID) < SCROLL_MIN) {
      var def = (typeof DB !== 'undefined' && DB.items) ? DB.items[SCROLL_ID] : null;
      if (def) {
        var sCost = shopPrice(def.p) * SCROLL_REFILL;
        if (player.gold >= sCost) {
          player.gold -= sCost;
          gainItem(SCROLL_ID, SCROLL_REFILL, true, true);
          buyLog('自動花費 ' + sCost + ' 金幣補充了 ' + SCROLL_REFILL + ' 張魔法卷軸(魔法屏障)。');
        }
      }
    }
  }

  
  
  
  var _tick = window.tick;
  window.tick = function () {
    var r = _tick.apply(this, arguments);
    try {
      var every = (state.ff ? CHECK_EVERY * 10 : CHECK_EVERY);
      if (typeof state !== 'undefined' && state && (state.ticks % every === 0)) autoBuyCheck();
    } catch (e) {}
    return r;
  };
  
  window.__afkAutobuyCheck = autoBuyCheck;

  
  function injectUI() {
    if (document.getElementById('afk-autobuy-box')) return true;
    var anchor = document.getElementById('set-auto-buy-arrow');
    if (!anchor) return false;
    var card = anchor.closest('.bg-slate-800');
    if (!card || !card.parentNode) return false;

    var box = document.createElement('div');
    box.id = 'afk-autobuy-box';
    box.className = 'bg-slate-800 p-3 rounded-lg border border-amber-600';
    box.innerHTML =
      '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
      '<div class="flex flex-col gap-2 text-sm">' +
        '<label class="cursor-pointer flex items-center gap-2"><input type="checkbox" id="set-auto-buy-magicbarrier" class="w-4 h-4"><span class="text-cyan-300">自動購買魔法卷軸(魔法屏障)（' + SCROLL_REFILL + '）</span></label>' +
      '</div>';
    card.parentNode.insertBefore(box, card.nextSibling);

    bindChange('set-auto-buy-magicbarrier', 'magicbarrier');
    restoreForSlot();   
    return true;
  }

  
  function bindChange(id, base) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', function () { prefSet(base, el.checked); });
  }

  
  function restoreForSlot() {
    var s = document.getElementById('set-auto-buy-magicbarrier');
    if (s) s.checked = prefOn('magicbarrier');
  }

  
  ['loadGame', 'startGame'].forEach(function (fn) {
    if (typeof window[fn] === 'function') {
      var orig = window[fn];
      window[fn] = function () {
        var r = orig.apply(this, arguments);
        try { restoreForSlot(); } catch (e) {}
        return r;
      };
    }
  });

  function init() {
    if (!injectUI()) console.warn('[AFK-autobuy] 找不到設定面板的「自動買銀箭」(#set-auto-buy-arrow),UI 未注入(自動購買邏輯仍會運作)。');
    console.log('[AFK-autobuy] hooks OK — 外掛自動購買(魔法卷軸)已啟用(設定依存檔位分開)。');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-autobuy.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('training')) return;   

  
  
  
  function ready() {
    return typeof mapState !== 'undefined' && typeof DB !== 'undefined' && DB.mobs &&
      typeof uid === 'function' && typeof newMobStatus === 'function' &&
      typeof renderMobs === 'function' && typeof tick === 'function' &&
      typeof killMob === 'function' && typeof killPlayer === 'function' &&
      typeof calcStats === 'function';
  }

  var TRAIN_MAP = 'afk_dummy';       
  var TRAIN_BG = 'assets/area/1920x1080/新兵修練場.jpg';   
  
  
  
  
  
  
  var TRAIN_HP = 1e9;
  var DEFAULT_MOB = 'orc';           
  var WINDOW_TICKS = 100;            
  var HUD_W = 268;                   
  var SLOTS_KEY = 'afk_training_slots';
  var POS_KEY = 'afk_training_hudpos';   
  var MODE_KEY = 'afk_training_mode';    
  var NOMP_KEY = 'afk_training_nomp';    
  var SKELE_KEY = 'afk_training_skele';  
  var VIEW_KEY = 'afk_training_hudview'; 
  
  var SRC_ORD = { player: 0, ally: 1, pet: 2, summon: 3, other: 4 };
  var SRC_COLOR = { player: '#38bdf8', ally: '#fbbf24', pet: '#4ade80', summon: '#c084fc', other: '#94a3b8' };

  var slots = [DEFAULT_MOB, null, null, null, null];   
  var worldMode = 'normal';              
  var dreamImm = false;                  
  var DIMM_KEY = 'afk_training_dreamimm';
  var okMode = function (v) { return (v === 'sherine' || v === 'mad' || v === 'dream' || v === 'dim'); };
  
  
  
  
  
  var noMp = false;
  
  
  
  
  var skele = false;
  
  var solo = false, hpDrop = false;
  var SOLO_KEY = 'afk_training_solo', HPDROP_KEY = 'afk_training_hpdrop';
  var benched = null;   
  function topOf(m) { return hpDrop ? Math.max(1, Number(m.hp) || 1) : TRAIN_HP; }
  var skeleBefore = null;            
  var backup = null;                 
  var dps = null;                    
  var src = null;                    
  var srcSnap = null;                
  var entTick = null;                
  var petUids = null;                
  var midDrain = null;               
  var hudView = 'src';               
  var hudTickAcc = 0;                
  var MOB_OPTS = null;               

  function tickMs() { return (typeof TICK_MS !== 'undefined') ? TICK_MS : 100; }

  
  function buildMobOpts() {
    MOB_OPTS = Object.keys(DB.mobs).map(function (id) {
      var d = DB.mobs[id];
      return { id: id, n: d.n || id, lv: d.lv || 0 };
    }).sort(function (a, b) { return (a.lv - b.lv) || a.n.localeCompare(b.n, 'zh-Hant'); });
  }

  
  
  
  function inTrain() { return typeof mapState !== 'undefined' && mapState && mapState.current === TRAIN_MAP; }
  function hudShown() { var h = document.getElementById('m-train-hud'); return !!h && h.style.display !== 'none'; }   

  
  function deactivate() {
    worldRestore();
    if (typeof mapState !== 'undefined' && mapState.mobs) {
      for (var i = 0; i < mapState.mobs.length; i++) { if (mapState.mobs[i] && mapState.mobs[i]._train) mapState.mobs[i] = null; }
    }
    dismissExtraSkeletons();
    skeleBefore = null;
    unbench();
    closeHud();
  }

  
  function applySolo() {
    if (!player) return;
    if (solo && !benched) { benched = player.allies || []; player.allies = []; }
    else if (!solo && benched) unbench();
    try { if (typeof window.calcStats === 'function') window.calcStats(); } catch (e) {}
    try { if (typeof window.updateUI === 'function') window.updateUI(); } catch (e) {}
  }
  function unbench() {
    if (!benched) return;
    if (player && (!player.allies || !player.allies.length)) player.allies = benched;
    benched = null;
    try { if (typeof window.calcStats === 'function') window.calcStats(); } catch (e) {}
  }
  if (typeof window.saveGame === 'function') {
    var _origSaveTrain = window.saveGame;
    window.saveGame = function () {
      if (!benched || !player) return _origSaveTrain.apply(this, arguments);
      var cur = player.allies; player.allies = benched;
      try { return _origSaveTrain.apply(this, arguments); } finally { player.allies = cur; }
    };
    try { (0, eval)('saveGame = window.saveGame'); } catch (e) {}
  }

  
  var _origTick = window.tick;
  window.tick = function () {
    
    if (!inTrain() && hudShown()) deactivate();
    if (!inTrain() && player && player.afkTrainWorld) worldRestore();
    if (!inTrain()) { if ((brkExt || brkField) && brk) brkTick(); return _origTick.apply(this, arguments); }
    
    var before = {};
    var i, m, mobs = mapState.mobs;
    for (i = 0; i < mobs.length; i++) {
      m = mobs[i];
      if (m && m._train) { if (!hpDrop) m.curHp = TRAIN_HP; else if (!(m.curHp >= 1)) m.curHp = 1; m._dead = false; before[m.uid] = m.curHp; }
    }
    var allies = (player && player.allies) || [];
    srcTickBegin();
    brkTick();
    for (i = 0; i < mobs.length; i++) { m = mobs[i]; if (m && m._train && m.__brkHp) m.__brkDec = 0; }
    midDrain = {};
    _origTick.apply(this, arguments);
    
    var tickTotal = 0;
    mobs = mapState.mobs;
    for (i = 0; i < mobs.length; i++) {
      m = mobs[i];
      if (m && m._train) {
        var base = (before[m.uid] != null) ? before[m.uid] : topOf(m);
        var drain = (base - m.curHp) + (midDrain[m.uid] || 0);   
        
        if (m.__brkHp) drain = m.__brkDec;
        if (drain > 0) { dps.perUid[m.uid] = (dps.perUid[m.uid] || 0) + drain; tickTotal += drain; }
        if (hpDrop) m.curHp = Math.max(1, Math.min(topOf(m), Number(m.curHp) || 0)); else m.curHp = TRAIN_HP;
        m._dead = false;
        
        
        
        m._vfxHp = m.curHp + drain;
      }
    }
    dps.window.push(tickTotal);
    if (dps.window.length > WINDOW_TICKS) dps.window.shift();
    
    if (player.hp < player.mhp) player.hp = player.mhp;
    player.dead = false;
    if (noMp && player.mp < player.mmp) player.mp = player.mmp;   
    if (skele) keepSkeletons();
    
    for (i = 0; i < allies.length; i++) { var _a = allies[i]; if (!_a) continue; _a.curHp = _a.mhp; if (noMp && _a.mp < _a.mmp) _a.mp = _a.mmp; if (_a._downed) { _a._downed = false; _a._reviveCd = 0; } }
    topUpMinions();
    srcTickCommit();
    if ((++hudTickAcc % 3) === 0) refreshHud();   
  };

  
  
  
  
  
  
  
  
  
  function petMax(p) { return (typeof window.petMhpEff === 'function') ? window.petMhpEff(p) : (p.mhp || 1); }
  function petMmp(p) { return (p.mmp || 0) + (((typeof window.petDerive === 'function' && window.petDerive(p)) || {}).mmpBonus || 0); }   
  function ownMax(e) { return e.mhp || 0; }
  
  var HP_GUARDS = [
    ['enemyAttackPet', 1, 'hp', petMax], ['applyMobMagicToPet', 2, 'hp', petMax],
    ['enemyAttackSummon', 1, 'hp', ownMax], ['applyMobMagicToSummon', 2, 'hp', ownMax],
    ['enemyAttackAlly', 1, 'curHp', ownMax], ['applyMobMagicToAlly', 2, 'curHp', ownMax],
    ['processAllyStatusTick', 0, 'curHp', ownMax], ['reflectWallOnDamage', 3, 'curHp', ownMax],
    ['enemyAttackGuard', 1, 'hp', ownMax], ['applyMobMagicToGuard', 2, 'hp', ownMax]   
  ];
  HP_GUARDS.forEach(function (g) {
    var name = g[0], at = g[1], hpKey = g[2], maxOf = g[3];
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      var e = arguments[at], mx;
      if (!inTrain() || !e || typeof e !== 'object') return orig.apply(this, arguments);   
      mx = maxOf(e);
      if (!(mx > 0)) return orig.apply(this, arguments);
      e[hpKey] = mx;
      
      
      
      
      var r, prevLog = window.logCombat;
      if (typeof prevLog === 'function') window.logCombat = function () { if (e._downed) return; return prevLog.apply(this, arguments); };
      try { r = orig.apply(this, arguments); } finally { window.logCombat = prevLog; }
      if (e._downed) {
        e._downed = false; e._reviveCd = 0; e._diedAt = 0; e._animAct = null; e[hpKey] = mx;
        if (typeof window.renderSummonPanel === 'function') window.renderSummonPanel(true);   
        if (typeof window.renderGuardPanel === 'function') window.renderGuardPanel(true);
        if (typeof window.renderSquadPanel === 'function') window.renderSquadPanel();
      }
      return r;
    };
  });
  
  if (typeof window._petDown === 'function') {
    var _origPetDown = window._petDown;
    window._petDown = function (p) {
      if (inTrain() && p) { p.hp = petMax(p); return; }
      return _origPetDown.apply(this, arguments);
    };
  }
  
  
  if (typeof window._guardDown === 'function') {
    var _origGuardDown = window._guardDown;
    window._guardDown = function (s) {
      if (inTrain() && s) { s.hp = s.mhp || 1; return; }
      return _origGuardDown.apply(this, arguments);
    };
  }

  function petsOut() { return (typeof window.petsOutList === 'function') ? (window.petsOutList() || []) : []; }
  function eachSummon(fn) {
    var lists = [], i, j;
    if (typeof window.summonV2List === 'function') lists.push(window.summonV2List());          
    if (typeof window.necroSkeletonList === 'function') lists.push(window.necroSkeletonList()); 
    var allies = (player && player.allies) || [];                                              
    for (i = 0; i < allies.length; i++) { if (allies[i] && allies[i].summon) lists.push([allies[i].summon]); }
    
    for (i = 0; i < lists.length; i++) { var L = lists[i] || []; for (j = 0; j < L.length; j++) { if (L[j]) fn(L[j]); } }
  }
  
  
  function topUpMinions() {
    var outs = petsOut(), i, p, mx;
    for (i = 0; i < outs.length; i++) {
      p = outs[i]; if (!p) continue;
      if (p._downed) { p._downed = false; p._reviveCd = 0; p._animAct = null; p._statuses = window.newMobStatus(); }
      mx = petMax(p);
      if (p.hp < mx) p.hp = mx;
      if (noMp && p.mp < petMmp(p)) p.mp = petMmp(p);   
    }
    eachSummon(function (s) {
      if (s._downed) { s._downed = false; s._diedAt = 0; s._animAct = null; }
      if ((s.mhp || 0) > 0 && s.hp < s.mhp) s.hp = s.mhp;
    });
    
    var guards = (player && player.guardsV2) || [];
    for (i = 0; i < guards.length; i++) {
      var g = guards[i]; if (!g) continue;
      if (g._downed) { g._downed = false; g._diedAt = 0; g._reviveAt = 0; g._animAct = null; }
      if ((g.mhp || 0) > 0 && g.hp < g.mhp) g.hp = g.mhp;
    }
  }

  
  
  
  function necroMax() { return (typeof NECRO_SKELETON_MAX !== 'undefined') ? NECRO_SKELETON_MAX : 6; }   
  function necroLive() {
    if (typeof window.necroSkeletonList !== 'function') return null;
    return window.necroSkeletonList().filter(function (s) { return s && !s._downed && (s.hp || 0) > 0; });
  }
  
  function necroReady() {
    if (typeof window.necroBookPassiveEnabled !== 'function' || typeof player === 'undefined' || !player) return false;
    if (window.necroBookPassiveEnabled(player)) return true;
    var allies = player.allies || [], i;
    for (i = 0; i < allies.length; i++) { if (allies[i] && window.necroBookPassiveEnabled(allies[i])) return true; }
    return false;
  }
  function keepSkeletons() {
    if (typeof window.necroBookOnKill !== 'function') return;
    var live = necroLive();
    if (!live || live.length >= necroMax()) return;
    if (!necroReady()) return;   
    var m = null, mobs = mapState.mobs, i;
    for (i = 0; i < mobs.length; i++) { if (mobs[i] && mobs[i]._train && mobs[i].race !== '建築') { m = mobs[i]; break; } }
    if (!m) return;   
    window.necroBookOnKill(m);
  }
  
  function dismissExtraSkeletons() {
    
    
    if (!skeleBefore || typeof window.necroSkeletonList !== 'function') return;
    var list = window.necroSkeletonList(), removed = 0, i, s;
    for (i = list.length - 1; i >= 0; i--) {
      s = list[i];
      if (!s || !skeleBefore[s.uid]) { list.splice(i, 1); removed++; }
    }
    if (removed && typeof window.renderSummonPanel === 'function') window.renderSummonPanel(true);
  }

  
  
  
  
  
  
  
  function coreDps() { return (typeof _dps !== 'undefined' && _dps) ? _dps : null; }
  function grow(now, before) { var d = (now || 0) - (before || 0); return d > 0 ? d : 0; }   
  function resetSrc() { src = { cum: {}, window: [] }; srcSnap = null; entTick = null; }

  function srcTickBegin() {
    entTick = {}; petUids = {};
    var outs = petsOut(), i;
    for (i = 0; i < outs.length; i++) { if (outs[i] && outs[i].uid != null) petUids[outs[i].uid] = 1; }
    var c = coreDps();
    if (!c) { srcSnap = null; return; }
    var a = {}; for (var k in c.allies) a[k] = (c.allies[k] && c.allies[k].dmg) || 0;
    srcSnap = { player: c.player || 0, pet: c.pet || 0, summon: c.summon || 0, allies: a };
  }

  
  
  function petRowName(p) { return '夥伴·' + (p.name || p.form || '寵物') + ' Lv.' + (p.lv || 1); }
  function creditEnt(ent, amt) {
    if (!entTick || !ent || !(amt > 0)) return;
    var key, row;
    if (ent.uid != null && petUids && petUids[ent.uid]) {
      key = 'pet:' + ent.uid;
      row = entTick[key] || (entTick[key] = { name: petRowName(ent), kind: 'pet', dmg: 0 });
    } else {
      var form = ent.form || ent.n || '召喚物';
      key = 'sum:' + form;
      row = entTick[key] || (entTick[key] = { name: '召喚·' + form, kind: 'summon', dmg: 0 });
    }
    row.dmg += amt;
  }

  function srcTickCommit() {
    if (!src) return;
    var row = {};
    function seat(key, name, kind) {   
      var r = src.cum[key] || (src.cum[key] = { name: name, kind: kind, dmg: 0 });
      r.name = name;   
      return r;
    }
    function put(key, name, kind, amt) {
      if (!(amt > 0)) return;
      row[key] = (row[key] || 0) + amt;
      seat(key, name, kind).dmg += amt;
    }
    var c = coreDps(), minion = 0, k, i;
    
    var outs = petsOut();
    for (i = 0; i < outs.length; i++) { if (outs[i] && outs[i].uid != null) seat('pet:' + outs[i].uid, petRowName(outs[i]), 'pet'); }
    if (c && srcSnap) {
      put('player', '玩家', 'player', grow(c.player, srcSnap.player));
      for (k in c.allies) {
        var rec = c.allies[k]; if (!rec) continue;
        put('ally:' + k, '傭兵·' + (rec.name || '傭兵'), 'ally', grow(rec.dmg, srcSnap.allies[k]));
      }
      minion = grow(c.pet, srcSnap.pet) + grow(c.summon, srcSnap.summon);
    }
    var entSum = 0;
    for (k in entTick) { entSum += entTick[k].dmg; put(k, entTick[k].name, entTick[k].kind, entTick[k].dmg); }
    put('other', '其他', 'other', minion - entSum);
    src.window.push(row);
    if (src.window.length > WINDOW_TICKS) src.window.shift();
  }

  
  if (typeof window.threatWrap === 'function') {
    var _origThreatWrap = window.threatWrap;
    window.threatWrap = function (ent, fn) {
      if (!inTrain() || !entTick || typeof window._dpsSnap !== 'function') return _origThreatWrap.apply(this, arguments);
      var snap = window._dpsSnap();
      var r = _origThreatWrap.apply(this, arguments);
      creditEnt(ent, window._dpsDealt(snap));
      return r;
    };
  }
  
  if (typeof window.summonTick === 'function') {
    var _origSummonTick = window.summonTick;
    window.summonTick = function (sm) {
      if (!inTrain() || !entTick || typeof window._dpsSnap !== 'function') return _origSummonTick.apply(this, arguments);
      var snap = window._dpsSnap();
      var r = _origSummonTick.apply(this, arguments);
      creditEnt(sm, window._dpsDealt(snap));
      return r;
    };
  }
  
  
  
  
  
  
  if (typeof window.processMobStatusTick === 'function') {
    var _origProcessMobStatusTick = window.processMobStatusTick;
    window.processMobStatusTick = function (m) {
      var pre = (m && m._train) ? (Number(m.curHp) || 0) : 0;
      var r = _origProcessMobStatusTick.apply(this, arguments);
      if (midDrain && m && m._train && hpDrop) {   
        var g = (Number(m.curHp) || 0) - pre;
        if (g > 0) midDrain[m.uid] = (midDrain[m.uid] || 0) + g;
      } else if (midDrain && m && m._train) {
        var d = TRAIN_HP - m.curHp;
        if (d > 0) { midDrain[m.uid] = (midDrain[m.uid] || 0) + d; m.curHp = TRAIN_HP; }
      }
      return r;
    };
  }

  
  var _origKillMob = window.killMob;
  window.killMob = function (idx) {
    if (inTrain()) {
      var m = mapState.mobs[idx];
      if (m && m._train) { if (hpDrop && midDrain && (Number(m.curHp) || 0) < 1) midDrain[m.uid] = (midDrain[m.uid] || 0) + (1 - (Number(m.curHp) || 0)); m.curHp = hpDrop ? 1 : TRAIN_HP; m._dead = false; return; }   
    }
    return _origKillMob.apply(this, arguments);
  };

  
  
  
  if (typeof window.enforceMercenarySafeArea === 'function') {
    var _oEMS = window.enforceMercenarySafeArea;
    window.enforceMercenarySafeArea = function () { if (inTrain()) return false; return _oEMS.apply(this, arguments); };
  }
  if (typeof window.tryInstakill === 'function') {
    var _oIK = window.tryInstakill;
    window.tryInstakill = function (m) { if (inTrain() && m && m._train) return false; return _oIK.apply(this, arguments); };
  }

  
  if (typeof window.spawnMob === 'function') {
    var _origSpawnMob = window.spawnMob;
    window.spawnMob = function () {
      if (inTrain()) return;
      return _origSpawnMob.apply(this, arguments);
    };
  }

  
  
  
  
  
  if (typeof window.doTeleport === 'function') {
    var _origDoTeleport = window.doTeleport;
    window.doTeleport = function () {
      if (inTrain()) return;
      return _origDoTeleport.apply(this, arguments);
    };
  }
  if (typeof window.useItem === 'function') {
    var _origUseItem = window.useItem;
    window.useItem = function (uidv) {
      if (inTrain() && player && player.inv) {
        var it = player.inv.find(function (i) { return i && i.uid === uidv; });
        if (it && it.id === 'scroll_teleport') return;   
      }
      return _origUseItem.apply(this, arguments);
    };
  }
  
  
  
  if (typeof window.manualCast === 'function') {
    var _origManualCast = window.manualCast;
    window.manualCast = function (skId) {
      if (inTrain()) {
        var sk = (typeof DB !== 'undefined' && DB.skills) ? DB.skills[skId] : null;
        if (sk && sk.mEff === 'charm') {
          if (typeof window.logSys === 'function') window.logSys('<span class="text-amber-300">木人場內無法使用迷魅術（會把訓練用的怪帶走）。</span>');
          return;
        }
      }
      return _origManualCast.apply(this, arguments);
    };
  }

  
  
  var _origKillPlayer = window.killPlayer;
  window.killPlayer = function () {
    if (typeof mapState !== 'undefined' && mapState && mapState.current === TRAIN_MAP) {
      player.dead = false;
      player.hp = player.mhp;
      if (player.statuses) { player.statuses.poison = 0; player.statuses.burn = 0; player.statuses.scald = 0; player.statuses.bleed = 0; }
      return;
    }
    return _origKillPlayer.apply(this, arguments);
  };

  
  
  
  if (typeof window.applyAreaBackground === 'function') {
    var _origApplyBg = window.applyAreaBackground;
    window.applyAreaBackground = function () {
      if (inTrain()) {
        var bv = document.getElementById('battle-view');
        if (bv) { bv.style.backgroundImage = 'url("' + TRAIN_BG + '")'; bv.style.backgroundSize = 'contain'; bv.classList.add('area-fit'); bv.classList.add('has-bg'); }   
        return;
      }
      return _origApplyBg.apply(this, arguments);
    };
  }

  
  
  
  
  var SAFE_MS = { current: 'town_kent', mobs: [null, null, null, null, null], targetIdx: -1, spawnAt: [null, null, null, null, null], forceBoss: false, suppressSiegeBoss: false };
  function swapAllKeys(target, src) {            
    var k;
    for (k in target) { if (!(k in src)) delete target[k]; }
    for (k in src) target[k] = src[k];
  }

  
  
  
  function nextBorn() {
    try { if (typeof _mobBornSeq !== 'undefined') return ++_mobBornSeq; } catch (e) {   }
    return ++bornFallback;
  }
  var bornFallback = 0;

  
  function spawnTrainingMobs() {
    mapState.mobs = [null, null, null, null, null];
    
    
    var RENDER_ORDER = [0, 3, 1, 4, 2];
    for (var i = 0; i < slots.length; i++) {
      var id = slots[i];
      if (!id || !DB.mobs[id]) continue;
      var base = DB.mobs[id];
      var inst = Object.assign({}, base, {
        hp: hpDrop ? Math.max(1, Number(base.hp) || 1) : TRAIN_HP, curHp: hpDrop ? Math.max(1, Number(base.hp) || 1) : TRAIN_HP, uid: window.uid(),
        _magCd: {}, justHit: false, st: window.newMobStatus(),
        _born: nextBorn(), _bornMs: Date.now(),   
        _train: true, _slotLabel: i
      });
      if (base.hard && typeof window.initHardSkin === 'function') window.initHardSkin(inst);
      mapState.mobs[RENDER_ORDER[i]] = inst;
    }
    applyWorldMode();
    mapState.targetIdx = -1;   
    if (typeof window.renderMobs === 'function') window.renderMobs();
  }

  
  
  
  
  
  
  
  function worldSet() {
    if (!player || (worldMode !== 'dream' && worldMode !== 'dim')) return;
    if (!player.afkTrainWorld) player.afkTrainWorld = { sw: !!player.sherineWorld, sm: !!player.sherineMad, sd: !!player.sherineDream, dim: !!(player.afkDimRift && player.afkDimRift.on), hadDim: !!player.afkDimRift };
    player.sherineWorld = true; player.sherineMad = true; player.sherineDream = true;
    if (worldMode === 'dim') { if (!player.afkDimRift || typeof player.afkDimRift !== 'object') player.afkDimRift = { on: false }; player.afkDimRift.on = true; }
    else if (player.afkDimRift) player.afkDimRift.on = false;
    try { if (typeof window.calcStats === 'function') window.calcStats(); } catch (e) {   }
  }
  function worldRestore() {
    var o = player && player.afkTrainWorld; if (!o) return;
    delete player.afkTrainWorld;
    player.sherineWorld = o.sw; player.sherineMad = o.sm; player.sherineDream = o.sd;
    if (player.afkDimRift) { if (o.hadDim) player.afkDimRift.on = o.dim; else player.afkDimRift = { on: false }; }
    try { if (typeof window.calcStats === 'function') window.calcStats(); } catch (e) {   }
  }
  window.__afkTrainIn = function () { return inTrain(); };
  function applyWorldMode() {
    if (worldMode === 'normal') return;
    if (worldMode === 'dream' || worldMode === 'dim') {
      if (typeof window.applySherineBuff !== 'function') return;
      worldSet();
      for (var j = 0; j < mapState.mobs.length; j++) {
        var mm = mapState.mobs[j];
        if (!mm || !mm._train) continue;
        window.applySherineBuff(j);
        mm = mapState.mobs[j];
        if (!dreamImm) delete mm._reflectWall;   
        if (!hpDrop) { mm.hp = TRAIN_HP; mm.curHp = TRAIN_HP; } else mm.curHp = mm.hp;
      }
      return;
    }
    if (typeof window.applySherineBuff !== 'function' || typeof player === 'undefined' || !player) return;
    var sw = player.sherineWorld, sm = player.sherineMad;
    player.sherineWorld = (worldMode === 'sherine');
    player.sherineMad = (worldMode === 'mad');
    try {
      for (var i = 0; i < mapState.mobs.length; i++) {
        var m = mapState.mobs[i];
        if (!m || !m._train) continue;
        window.applySherineBuff(i);
        if (!hpDrop) { m.hp = TRAIN_HP; m.curHp = TRAIN_HP; } else m.curHp = m.hp;   
      }
    } finally {
      player.sherineWorld = sw; player.sherineMad = sm;
    }
  }

  
  function enterTraining() {
    try { brkHook(); } catch (e) {   }
    if (!player || !player.cls) { alert('請先載入角色，再進木人場。'); return; }
    
    if (inTrain()) { if (worldMode !== 'dream' && worldMode !== 'dim') worldRestore(); applySolo(); if (!skele) dismissExtraSkeletons(); refillTeam(); spawnTrainingMobs(); resetDps(); closePicker(); openHud(); refreshHud(); return; }
    
    var msSnap = {}; for (var bk in mapState) msSnap[bk] = mapState[bk];
    backup = { ms: msSnap };
    skeleBefore = {};   
    if (typeof window.necroSkeletonList === 'function') {
      window.necroSkeletonList().forEach(function (s) { if (s && s.uid != null) skeleBefore[s.uid] = 1; });
    }
    if (player.dead) { player.dead = false; player.hp = player.mhp; }
    mapState.current = TRAIN_MAP;   
    applySolo();
    mapState.mobs = [null, null, null, null, null];
    mapState.spawnAt = [null, null, null, null, null];
    mapState.forceBoss = false;
    mapState.suppressSiegeBoss = true;
    mapState.targetIdx = 0;
    spawnTrainingMobs();
    if (typeof window.calcStats === 'function') window.calcStats();
    refillTeam();   
    resetDps();
    showBattleView();
    if (typeof window.logSys === 'function') window.logSys('<span class="text-amber-300 font-bold">--- 🥊 木人場（怪打不死，量 DPS）---</span>');
    closePicker();
    openHud();
    refreshHud();
  }

  function exitTraining() {
    if (!inTrain()) return;
    
    swapAllKeys(mapState, (backup && backup.ms) ? backup.ms : SAFE_MS);
    unbench();
    deactivate();   
    player.dead = false;
    if (player.hp < player.mhp) player.hp = player.mhp;
    
    if (typeof window.returnToTown === 'function') {
      try { window.returnToTown(); } catch (e) {   }
    }
    if (mapState.current === TRAIN_MAP) {   
      if (typeof window.setMapSelectors === 'function') window.setMapSelectors('town_kent');
      if (typeof window.changeMap === 'function') window.changeMap(true);
    }
    if (typeof window.calcStats === 'function') window.calcStats();
    if (typeof window.updateUI === 'function') window.updateUI();
  }

  function recalc() {
    if (!inTrain()) return;
    if (typeof window.calcStats === 'function') window.calcStats();
    refillTeam();
    spawnTrainingMobs();
    resetDps();
    refreshHud();
  }

  
  
  function refillTeam() {
    var i;
    if (player) { player.hp = player.mhp; if (player.mp < player.mmp) player.mp = player.mmp; }
    var allies = (player && player.allies) || [];
    for (i = 0; i < allies.length; i++) { var a = allies[i]; if (!a) continue; a.curHp = a.mhp; if (a.mp < a.mmp) a.mp = a.mmp; }
    var outs = petsOut();
    for (i = 0; i < outs.length; i++) { var p = outs[i]; if (!p) continue; p.hp = petMax(p); if (p.mp < petMmp(p)) p.mp = petMmp(p); }
  }

  function resetDps() { dps = { startTick: (typeof state !== 'undefined' ? state.ticks : 0), perUid: {}, window: [] }; resetSrc(); brkReset(); }

  
  
  
  
  
  var brk = null, CTX = [], brkExt = false;   
  var brkField = false, brkFieldT0 = 0;   
  function brkOn() { return inTrain() || brkExt || brkField; }
  function brkReset() { brk = { rows: {}, recent: [] }; }
  function whoOf(e) {
    if (!e || e === player) return '你';
    return String(e._allyName || e.n || e.name || e.nick || '傭兵');   
  }
  function petLabel(pet) { var n = ''; try { n = typeof petDisplayName === 'function' ? petDisplayName(pet) : (pet && (pet.name || pet.n)) || ''; } catch (e) { n = ''; } return '寵物' + (n ? '：' + String(n).replace(/<[^>]+>/g, '') : ''); }
  function brkAdd(who, what, d, n) {
    var k = who + '\u0001' + what, r = brk.rows[k] || (brk.rows[k] = { who: who, what: what, dmg: 0, hits: 0 });
    r.dmg += d; r.hits += (n == null ? 1 : n);
    return r;
  }
  function brkHit(d) {
    if (!brk || !(d > 0) || !brkOn()) return;
    var c = null;
    for (var i = CTX.length - 1; i >= 0; i--) { if (CTX[i].sticky) { c = CTX[i]; break; } }
    if (!c) c = CTX[CTX.length - 1] || null;
    var who = c ? c.who : '其他', what = c ? c.what : '其他（周圍效果、無法分類）';
    if (window.__afkChasing && c && c.who === '你' && c.what === '普通攻擊') what = '追擊';   
    brkAdd(who, what, d);
    if (c && c.generic) brk.recent.push({ who: who, what: what, d: d });
  }
  function hookHp(m) {
    if (!m || m.__brkHp) return;
    var v = m.curHp;
    try {
      Object.defineProperty(m, 'curHp', { configurable: true, enumerable: true,
        get: function () { return v; },
        set: function (x) { var o = Number(v), n = Number(x); if (o > n && isFinite(o) && isFinite(n)) { m.__brkDec += o - n; brkHit(o - n); } v = x; } });
      Object.defineProperty(m, '__brkHp', { value: true, enumerable: false });
      Object.defineProperty(m, '__brkDec', { value: 0, writable: true, enumerable: false });
    } catch (e) {   }
  }
  
  function ctxWrap(name, fn) {
    var o = window[name]; if (typeof o !== 'function' || o.__brk) return;
    var f = function () {
      if (!brkOn() || !brk) return o.apply(this, arguments);
      var c = fn.apply(null, arguments); if (!c) return o.apply(this, arguments);
      CTX.push(c);
      try { return o.apply(this, arguments); } finally { CTX.pop(); }
    };
    f.__brk = true; window[name] = f;
    try { (0, eval)(name + ' = window.' + name); } catch (e) {   }
  }
  function skN(id) { var sk = id && typeof id === 'object' ? id : (DB.skills && DB.skills[id]); return (sk && sk.n) || String(id || '技能'); }
  function P_(what, extra) { return function () { var c = { who: '你', what: typeof what === 'function' ? what.apply(null, arguments) : what }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }; }
  function A_(what, extra) { return function (a) { var args = arguments, c = { who: whoOf(a), what: typeof what === 'function' ? what.apply(null, args) : what }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }; }
  function brkHook() {
    
    ctxWrap('playerAttack', P_('普通攻擊', { generic: true }));
    ctxWrap('dualWieldOffhandAttack', P_('副手攻擊', { generic: true }));
    ctxWrap('qiguPlayerAttack', P_('奇古獸攻擊', { generic: true }));
    ctxWrap('castSkillInner', P_(function (id) { return '技能：' + skN(id); }));
    ctxWrap('wandLightArrowProc', P_('共鳴（光箭）'));
    ctxWrap('procMoonburst', P_('月光爆裂'));
    ctxWrap('stormBuffTick', function (sk, free) { return { who: '你', what: free ? '套裝：魔女冰雪暴' : '持續傷害：' + skN(sk) }; });   
    ctxWrap('procMagicStrike', P_('魔擊'));
    ctxWrap('rapidfireProc', P_('連射'));
    ctxWrap('procCounter', P_('反擊'));
    ctxWrap('procIai', P_('居合'));
    ctxWrap('procCombo', P_('連擊'));
    ctxWrap('dragonExtraAttackProc', P_('龍騎士追加攻擊'));
    ctxWrap('dragonStrikeProc', P_('龍的一擊'));
    ctxWrap('dragonSlayStrikeProc', P_('屠龍的一擊'));
    ctxWrap('reboundExtraAttack', P_('反彈追加攻擊'));
    ctxWrap('witchIceLance', P_('魔女冰矛'));
    ctxWrap('bombFlowerExplode', P_('爆炎花'));
    ctxWrap('weaponSpellProc', P_('武器特效魔法'));
    ctxWrap('procWeaponSpell', P_('武器特效魔法'));
    ctxWrap('laiaWandHitProc', P_('武器特效（萊婭魔杖）'));
    ctxWrap('playerAttrMagicProc', P_('屬性附加魔法'));
    ctxWrap('procFreeMagicSkill', P_(function (t, id) { return '觸發魔法：' + skN(id); }));
    ctxWrap('cubeTick', P_('立方'));
    ctxWrap('relicAuraTick', P_('遺物光環'));
    ctxWrap('relicCharmOnHit', P_('遺物特效'));
    ctxWrap('relicFlywingDouble', P_('遺物特效（飛翼連擊）'));
    ctxWrap('illuSummonTick', A_('幻術召喚'));   
    ctxWrap('__afkAttr5', P_(function (t, inst, w, proc) { var N = { fire: '爆炎流星雨', water: '寒冬冰雪暴', wind: '靈魂風暴', earth: '陷陣岩崩' }; return '5 星屬性大招：' + (N[proc && proc.ele] || '大招'); }, { sticky: true }));
    
    ctxWrap('allyAttackOnce', A_('普通攻擊', { generic: true }));
    ctxWrap('allyComboAttack', A_('連擊', { generic: true }));
    ctxWrap('allyDualWieldOffhandAttack', A_('副手攻擊', { generic: true }));
    ctxWrap('allyQiguAttack', A_('奇古獸攻擊', { generic: true }));
    ctxWrap('allyCastMagic', A_(function (a, sk) { return '技能：' + skN(sk); }));
    ctxWrap('allyCastPhysicalSkill', A_(function (a, sk) { return '技能：' + skN(sk); }));
    ctxWrap('allyCastCrush', A_('技能：粉碎'));
    ctxWrap('allyCastSlaughter', A_('技能：屠殺'));
    ctxWrap('allyCastMpDmg', A_('技能（MP 傷害）'));
    ctxWrap('allyProcLightArrow', A_('共鳴（光箭）'));
    ctxWrap('allyStormTick', A_(function (a, sk, free) { return free ? '套裝：魔女冰雪暴' : '持續傷害：' + skN(sk); }));
    ctxWrap('allyProcMoonburst', A_('月光爆裂'));
    ctxWrap('_allyMagicStrikeHit', A_('魔擊'));
    ctxWrap('allyRapidfire', A_('連射'));
    ctxWrap('allyTripleShot', A_('三重矢'));
    ctxWrap('allyWitchIceLance', A_('魔女冰矛'));
    ctxWrap('allyFlywingDouble', A_('遺物特效（飛翼連擊）'));
    ctxWrap('allyReactCounter', A_('反擊'));
    ctxWrap('allyReactIai', A_('居合'));
    ctxWrap('allyDarkCrit', A_('暗殺爆擊'));
    ctxWrap('allyProcWeaponSpell', A_('武器特效魔法'));
    ctxWrap('allyLaiaWandHitProc', A_('武器特效（萊婭魔杖）'));
    ctxWrap('allyAttrMagicProc', A_('屬性附加魔法'));
    ctxWrap('allyProcFreeMagicSkill', A_(function (a, t, id) { return '觸發魔法：' + skN(typeof t === 'string' ? t : id); }));
    ctxWrap('allyCubeTick', A_('立方'));
    ctxWrap('allyStormTick', A_('暴風'));
    
    var petN = function (pet) { var n = ''; try { n = typeof petDisplayName === 'function' ? petDisplayName(pet) : (pet && (pet.name || pet.n)) || ''; } catch (e) { n = ''; } return '寵物' + (n ? '：' + String(n).replace(/<[^>]+>/g, '') : ''); };
    ctxWrap('petAttackOnce', function (pet) { return { who: petN(pet), what: '寵物攻擊', generic: true }; });
    ctxWrap('petCastSkill', function (pet) { return { who: petN(pet), what: '寵物技能' }; });
    ['summonAttack', 'summonV2AttackOnce', 'spiritAttackOnce', 'necroSkeletonTick'].forEach(function (n) { ctxWrap(n, function (sm) { return { who: '召喚物' + (sm && sm.n ? '：' + sm.n : ''), what: '召喚物攻擊', generic: true }; }); });
    ctxWrap('processMobStatusTick', function () { return { who: '全隊', what: '持續傷害（毒、灼燒、流血、DoT）' }; });
    
    var X = window.__afkProc;
    if (X && typeof X.hitMob === 'function' && !X.hitMob.__brk) {
      var oh = X.hitMob;
      X.hitMob = function () { if (!brkOn() || !brk) return oh.apply(this, arguments); var top = CTX[CTX.length - 1]; CTX.push({ who: top ? top.who : '你', what: '裝備追加傷害' + (top ? '（' + top.what + '）' : '') }); try { return oh.apply(this, arguments); } finally { CTX.pop(); } };
      X.hitMob.__brk = true;
    }
    
    var B = window.AFK_RELIC_WEAPON_BRIDGE;
    if (B && !B.__brk) {
      B.__brk = true;
      var BN = { allySpellHit: '武器特效魔法', boneBurst: '遺物特效：骨爆', pierceHit: '遺物特效：穿透', magicBurst: '魔爆', dualSpell: '遺物特效：雙重施法', nativeSpellHit: '武器特效魔法' };
      Object.keys(BN).forEach(function (k) {
        if (typeof B[k] !== 'function') return;
        var o = B[k];
        B[k] = function () { if (!brkOn() || !brk) return o.apply(this, arguments); var top = CTX[CTX.length - 1]; CTX.push({ who: top ? top.who : '你', what: BN[k] }); try { return o.apply(this, arguments); } finally { CTX.pop(); } };
      });
    }
    
    var oL = window.logCombat;
    if (typeof oL === 'function' && !oL.__brk) {
      var fL = function (h) {
        try {
          if (brkOn() && brk && brk.recent.length) {
            var txt = String(h).replace(/<[^>]+>/g, '');
            var lab = (txt.match(/【([^】]{1,16})】/) || [])[1];
            if (lab) {
              lab = lab.replace(/^協力·[^·]*·?/, '');
              var nums = (txt.match(/\d[\d,]*/g) || []).map(function (x) { return Number(x.replace(/,/g, '')); });
              if (lab && nums.length) brk.recent.forEach(function (ev) {
                if (ev.moved || lab === ev.who) return;
                if (nums.some(function (n) { return Math.abs(n - ev.d) <= 1; })) {
                  var r = brk.rows[ev.who + '\u0001' + ev.what]; if (r) { r.dmg -= ev.d; r.hits--; }
                  brkAdd(ev.who, ev.what + '・' + lab, ev.d); ev.moved = true;
                }
              });
            }
            brk.recent = [];
          }
        } catch (e) {   }
        return oL.apply(this, arguments);
      };
      fL.__brk = true; window.logCombat = fL;
      try { (0, eval)('logCombat = window.logCombat'); } catch (e) {   }
    }
  }
  function brkTick() {
    if (!brk) return;
    brk.recent = [];
    var mobs = mapState.mobs || [];
    for (var i = 0; i < mobs.length; i++) if (mobs[i] && (mobs[i]._train || (brkExt && mobs[i]._afkBrk) || (brkField && !mobs[i]._dead && !(mobs[i].curHp <= 0)))) hookHp(mobs[i]);
  }
  function brkRowsHtml(elapsedSec) {
    if (!brk) return '<div class="m-train-empty">尚無輸出</div>';
    var tot = 0, by = {}, k, r;
    for (k in brk.rows) { r = brk.rows[k]; if (!(r.dmg > 0)) continue; tot += r.dmg; (by[r.who] = by[r.who] || { dmg: 0, list: [] }); by[r.who].dmg += r.dmg; by[r.who].list.push(r); }
    if (!(tot > 0)) return '<div class="m-train-empty">尚無輸出</div>';
    var whos = Object.keys(by).sort(function (a, b) { return (a === '你' ? -1 : b === '你' ? 1 : 0) || by[b].dmg - by[a].dmg; });
    var html = '';
    whos.forEach(function (w) {
      var g = by[w];
      html += '<div class="m-train-brk-who"><span>' + esc(w) + '</span><span>' + fmt(elapsedSec > 0 ? g.dmg / elapsedSec : 0) + ' /秒・' + (g.dmg / tot * 100).toFixed(1) + '%</span></div>';
      g.list.sort(function (a, b) { return b.dmg - a.dmg; }).forEach(function (x) {
        var pc = x.dmg / tot * 100;
        html += '<div class="m-train-brk-row" title="' + esc(x.what) + '：共 ' + fmt(x.dmg) + '、' + x.hits + ' 下，平均每下 ' + fmt(x.hits ? x.dmg / x.hits : 0) + '">'
          + '<span class="m-train-brk-n">' + esc(x.what) + '</span>'
          + '<span class="m-train-brk-v">' + fmt(elapsedSec > 0 ? x.dmg / elapsedSec : 0) + '<small>' + pc.toFixed(1) + '%</small></span>'
          + '<span class="m-train-brk-t"><i style="width:' + Math.max(1, Math.round(pc)) + '%"></i></span></div>';
      });
    });
    return html + '<div class="m-train-brk-note">各列相加＝木人實際掉的血（平均每秒）。滑過看總量、下數、平均每下。</div>' + (inTrain() ? sealHtml(elapsedSec, tot) : '');   
  }
  
  window.__afkSealTap = function (a, lost, t) {
    if (!brk || !(lost > 0) || !t || !(t._train || t._afkBrk) || !brkOn()) return;
    var c = null, i; for (i = CTX.length - 1; i >= 0; i--) { if (CTX[i].sticky) { c = CTX[i]; break; } } if (!c) c = CTX[CTX.length - 1] || null;
    var w = (a && !a.cls && a.eq) ? petLabel(a) : (c ? c.who : whoOf(a));   
    brk.seal = brk.seal || {}; brk.seal[w] = (brk.seal[w] || 0) + lost;
  };
  function sealHtml(elapsedSec, tot) {
    var infos = [], SI = window.__afkAcSealInfo;
    if (typeof SI === 'function') try {
      var add = function (e, nm, pet) { var v = SI(e); if (v) infos.push(nm + '身上 ' + v.n + ' 件封印中的道具：造成傷害 −' + Math.round(v.out * 100) + '%' + (pet ? '' : '、受到傷害 +' + Math.round(v.inn * 100) + '%')); };
      add(player, '你');
      (player.allies || []).forEach(function (a) { if (a) add(a, whoOf(a)); });
      (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (pt) add(pt, petLabel(pt), true); });
    } catch (e) {   }
    var S = (brk && brk.seal) || {}, ws = Object.keys(S).filter(function (w) { return S[w] > 0; });
    if (!infos.length && !ws.length) return '<div class="m-train-brk-seal ok">異常道具封印：無（輸出沒有被打折）</div>';
    var h = '<div class="m-train-brk-who seal"><span>⚠ 異常道具封印少掉的傷害</span><span></span></div>';
    infos.forEach(function (t) { h += '<div class="m-train-brk-seal">' + esc(t) + '</div>'; });
    ws.sort(function (a, b) { return (a === '你' ? -1 : b === '你' ? 1 : 0) || S[b] - S[a]; }).forEach(function (w) {
      h += '<div class="m-train-brk-row seal" title="' + esc(w) + ' 被封印打掉的傷害：共 ' + fmt(S[w]) + '">'
        + '<span class="m-train-brk-n">' + esc(w) + '（少掉）</span>'
        + '<span class="m-train-brk-v">−' + fmt(elapsedSec > 0 ? S[w] / elapsedSec : 0) + '<small>' + (tot > 0 ? (S[w] / tot * 100).toFixed(1) : '0') + '%</small></span>'
        + '<span class="m-train-brk-t"><i style="width:' + Math.max(1, Math.min(100, Math.round(tot > 0 ? S[w] / tot * 100 : 0))) + '%"></i></span></div>';
    });
    return h + '<div class="m-train-brk-note">「少掉」不算在上面的合計裡；百分比是跟木人實際掉的血相比。</div>';
  }
  window.__afkTrainBreakdown = function () { return brk; };
  
  window.__afkBrkField = {
    on: function () { return brkField; },
    start: function () { if (brkField) return; try { brkHook(); } catch (e) {   } if (!brkExt && !inTrain()) brkReset(); brkField = true; brkFieldT0 = Date.now(); },
    stop: function () { brkField = false; },
    reset: function () { if (brkField && !brkExt && !inTrain()) { brkReset(); brkFieldT0 = Date.now(); } },
    since: function () { return brkFieldT0; },
    rows: function () { return brk ? brk.rows : {}; }
  };
  
  window.__afkBrkExt = {
    start: function () { try { brkHook(); } catch (e) {   } brkReset(); brkExt = true; },
    stop: function () { brkExt = false; },
    total: function () { var t = 0; if (brk) for (var k in brk.rows) if (brk.rows[k].dmg > 0) t += brk.rows[k].dmg; return t; },
    html: function (sec) { return brkRowsHtml(sec); }
  };

  function showBattleView() {
    var tv = document.getElementById('town-view');
    var bv = document.getElementById('battle-view');
    if (tv && bv) {
      var mapPanel = tv.parentElement;
      bv.classList.remove('hidden');
      var clp = document.getElementById('combat-log-panel'); if (clp) clp.classList.remove('hidden');
      tv.classList.add('hidden'); tv.classList.remove('flex');
      if (mapPanel) mapPanel.classList.remove('flex-1', 'overflow-hidden');
    }
    if (typeof window.applyAreaBackground === 'function') window.applyAreaBackground();   
    if (typeof window.renderMobs === 'function') window.renderMobs();
    if (typeof window.updateUI === 'function') window.updateUI();
    var mbtn = document.querySelector('#m-nav [data-view="center"]'); if (mbtn) mbtn.click();   
  }

  
  function openHud() {
    var hud = document.getElementById('m-train-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'm-train-hud';
      hud.innerHTML =
        '<div class="m-train-hud-head">🥊 木人場 DPS' +
        '<button id="m-train-hud-min" type="button" title="收合/展開">－</button></div>' +
        '<div id="m-train-hud-body">' +
        '<div id="m-train-total" class="m-train-total"></div>' +
        '<div class="m-train-tabs">' +
        '<button id="m-train-tab-src" type="button" class="m-train-tab" data-view="src">👥 來源</button>' +
        '<button id="m-train-tab-mob" type="button" class="m-train-tab" data-view="mob">🎯 目標</button>' +
        '<button id="m-train-tab-brk" type="button" class="m-train-tab" data-view="brk">📋 細項</button>' +
        '</div>' +
        '<div id="m-train-list" class="m-train-list"></div>' +
        '<div class="m-train-hud-btns">' +
        '<button id="m-train-pick" type="button" class="m-train-btn">⚙ 選怪</button>' +
        '<button id="m-train-recalc" type="button" class="m-train-btn m-train-btn-amber" title="重算角色數值、全隊補滿 HP/MP、DPS 歸零＝乾淨地重測一輪（不用回城）">🔄 重新計算</button>' +
        '<button id="m-train-exit" type="button" class="m-train-btn m-train-btn-red">✖ 離開</button>' +
        '</div></div>';
      document.body.appendChild(hud);
      hud.querySelectorAll('.m-train-tab').forEach(function (b) {
        b.addEventListener('click', function () { hudView = b.getAttribute('data-view'); saveHudView(); refreshHud(); });
      });
      document.getElementById('m-train-pick').addEventListener('click', openPicker);
      document.getElementById('m-train-recalc').addEventListener('click', recalc);
      document.getElementById('m-train-exit').addEventListener('click', exitTraining);
      document.getElementById('m-train-hud-min').addEventListener('click', function () {
        var body = document.getElementById('m-train-hud-body');
        var btn = document.getElementById('m-train-hud-min');
        var hidden = body.style.display === 'none';
        body.style.display = hidden ? '' : 'none';
        btn.textContent = hidden ? '－' : '＋';
      });
      makeHudDraggable(hud);
      restoreHudPos(hud);
      
      if (typeof MutationObserver === 'function' && !hud._viewObs) {
        hud._viewObs = new MutationObserver(updateHudVisibility);
        hud._viewObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
    }
    updateHudVisibility();
  }
  function closeHud() { var hud = document.getElementById('m-train-hud'); if (hud) hud.style.display = 'none'; }

  
  
  
  
  
  
  function isMobileHidden() {
    var b = document.body;
    if (!b.classList.contains('m-mobile') || b.classList.contains('m-unified')) return false;   
    return !b.classList.contains('mview-center') || b.classList.contains('mlog-open');
  }
  function updateHudVisibility() {
    var hud = document.getElementById('m-train-hud');
    if (!hud) return;
    hud.style.display = (inTrain() && !isMobileHidden()) ? '' : 'none';
  }

  
  function makeHudDraggable(hud) {
    var head = hud.querySelector('.m-train-hud-head');
    if (!head) return;
    head.style.cursor = 'move';
    var dragging = false, sx, sy, ox, oy;
    head.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.id === 'm-train-hud-min') return;
      dragging = true;
      var r = hud.getBoundingClientRect();
      ox = r.left; oy = r.top; sx = e.clientX; sy = e.clientY;
      hud.style.left = ox + 'px'; hud.style.top = oy + 'px';
      hud.style.right = 'auto'; hud.style.bottom = 'auto'; hud.style.width = r.width + 'px';
      try { head.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    head.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var w = hud.offsetWidth, h = hud.offsetHeight;
      var nx = Math.max(0, Math.min(window.innerWidth - w, ox + (e.clientX - sx)));
      var ny = Math.max(0, Math.min(window.innerHeight - h, oy + (e.clientY - sy)));
      hud.style.left = nx + 'px'; hud.style.top = ny + 'px';
    });
    function end(e) { if (!dragging) return; dragging = false; try { head.releasePointerCapture(e.pointerId); } catch (_) {} saveHudPos(hud); }
    head.addEventListener('pointerup', end);
    head.addEventListener('pointercancel', end);
  }
  function saveHudPos(hud) {
    try { localStorage.setItem(POS_KEY, JSON.stringify({ left: parseInt(hud.style.left, 10), top: parseInt(hud.style.top, 10) })); } catch (e) {   }
  }
  function saveHudView() { try { localStorage.setItem(VIEW_KEY, hudView); } catch (e) {   } }
  function loadHudView() { try { var v = localStorage.getItem(VIEW_KEY); if (v === 'src' || v === 'mob' || v === 'brk') hudView = v; } catch (e) {   } }
  function restoreHudPos(hud) {
    try {
      var raw = localStorage.getItem(POS_KEY); if (!raw) return;
      var p = JSON.parse(raw); if (!p || typeof p.left !== 'number') return;
      var w = HUD_W;   
      hud.style.width = w + 'px';
      hud.style.left = Math.max(0, Math.min(window.innerWidth - w, p.left)) + 'px';
      hud.style.top = Math.max(0, Math.min(window.innerHeight - 60, p.top)) + 'px';
      hud.style.right = 'auto'; hud.style.bottom = 'auto';
    } catch (e) {   }
  }

  function fmt(n) {
    n = Math.round(n);
    if (n >= 1e8) return (n / 1e8).toFixed(2) + '億';
    if (n >= 1e4) return (n / 1e4).toFixed(2) + '萬';
    return String(n);
  }

  function refreshHud() {
    if (!inTrain() || !dps) return;
    updateHudVisibility();
    var totalEl = document.getElementById('m-train-total');
    var listEl = document.getElementById('m-train-list');
    if (!totalEl || !listEl) return;

    var elapsedSec = Math.max(0, (state.ticks - dps.startTick)) * tickMs() / 1000;
    var totalDmg = 0; for (var k in dps.perUid) totalDmg += dps.perUid[k];
    var avgTotal = elapsedSec > 0 ? totalDmg / elapsedSec : 0;
    var winSec = dps.window.length * tickMs() / 1000;
    var winDmg = 0; for (var w = 0; w < dps.window.length; w++) winDmg += dps.window[w];
    var instTotal = winSec > 0 ? winDmg / winSec : 0;

    var modeTag = (worldMode === 'dim') ? '<div class="m-train-mode-tag m-train-mode-mad">🌀 次元裂縫</div>' : (worldMode === 'dream') ? '<div class="m-train-mode-tag">🌙 席琳夢域鏡</div>' : (worldMode === 'mad') ? '<div class="m-train-mode-tag m-train-mode-mad">🔥 瘋狂的席琳世界</div>'
      : (worldMode === 'sherine') ? '<div class="m-train-mode-tag">🔮 席琳的世界</div>' : '';
    if (noMp) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">💧 MP 不消耗</div>';
    if (solo) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">🧍 單人（傭兵不進場）</div>';
    if (hpDrop) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">🩸 怪物會掉血（最低 1 HP）</div>';   
    totalEl.innerHTML = modeTag +
      '<div class="m-train-total-inst">即時 <b>' + fmt(instTotal) + '</b> <span>/秒</span></div>' +
      '<div class="m-train-total-avg">平均 ' + fmt(avgTotal) + ' /秒　·　' + elapsedSec.toFixed(0) + ' 秒</div>';

    var tabs = document.querySelectorAll('.m-train-tab');
    for (var t = 0; t < tabs.length; t++) tabs[t].classList.toggle('on', tabs[t].getAttribute('data-view') === hudView);
    listEl.classList.toggle('brk', hudView === 'brk');
    listEl.innerHTML = (hudView === 'mob') ? mobRowsHtml(elapsedSec) : (hudView === 'brk') ? brkRowsHtml(elapsedSec) : srcRowsHtml(elapsedSec);
  }

  
  function mobRowsHtml(elapsedSec) {
    var rows = '', list = [], i;
    for (i = 0; i < mapState.mobs.length; i++) { if (mapState.mobs[i] && mapState.mobs[i]._train) list.push(mapState.mobs[i]); }
    list.sort(function (a, b) { return (a._slotLabel || 0) - (b._slotLabel || 0); });
    for (i = 0; i < list.length; i++) {
      var m = list[i];
      var avg = elapsedSec > 0 ? (dps.perUid[m.uid] || 0) / elapsedSec : 0;
      rows += '<div class="m-train-row"><span class="m-train-row-name">' + esc(m.n) + ' <span class="m-train-lv">Lv.' + (m.lv || 0) + '</span></span>' +
        '<span class="m-train-row-dps">' + fmt(avg) + '</span></div>';
    }
    return rows || '<div class="m-train-empty">沒有怪</div>';
  }

  
  function srcRowsHtml(elapsedSec) {
    if (!src) return '<div class="m-train-empty">尚無輸出</div>';
    var win = {}, i, k;
    for (i = 0; i < src.window.length; i++) { var w = src.window[i]; for (k in w) win[k] = (win[k] || 0) + w[k]; }
    var winSec = src.window.length * tickMs() / 1000;
    var rows = [];
    for (k in src.cum) {
      var r = src.cum[k];
      rows.push({ name: r.name, kind: r.kind, inst: winSec > 0 ? (win[k] || 0) / winSec : 0, avg: elapsedSec > 0 ? r.dmg / elapsedSec : 0 });
    }
    if (!rows.length) return '<div class="m-train-empty">尚無輸出</div>';
    rows.sort(function (a, b) { return (SRC_ORD[a.kind] - SRC_ORD[b.kind]) || (b.avg - a.avg); });
    var max = 1;
    for (i = 0; i < rows.length; i++) max = Math.max(max, rows[i].inst);
    var html = '';
    for (i = 0; i < rows.length; i++) {
      var row = rows[i], c = SRC_COLOR[row.kind] || SRC_COLOR.other;
      var pct = Math.max(2, Math.round(row.inst / max * 100));
      html += '<div class="m-train-bar" title="' + esc(row.name) + '：即時 ' + fmt(row.inst) + ' /秒・平均 ' + fmt(row.avg) + ' /秒">' +
        '<span class="m-train-bar-n">' + esc(row.name) + '</span>' +
        '<span class="m-train-bar-t"><i class="m-train-bar-f" style="width:' + pct + '%;background:' + c + ';"></i></span>' +
        '<span class="m-train-bar-v" style="color:' + c + ';">' + fmt(row.inst) + '</span></div>';
    }
    return html;
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  
  function buildSelectOptions(filter, selectedId) {
    filter = (filter || '').trim().toLowerCase();
    var list = MOB_OPTS;
    if (filter) list = list.filter(function (o) { return o.n.toLowerCase().indexOf(filter) >= 0 || o.id.toLowerCase().indexOf(filter) >= 0; });
    var html = '<option value="">（空）</option>';
    var seen = false;
    for (var i = 0; i < list.length && i < 400; i++) {
      var o = list[i];
      if (o.id === selectedId) seen = true;
      html += '<option value="' + o.id + '"' + (o.id === selectedId ? ' selected' : '') + '>' + esc(o.n) + '（Lv.' + o.lv + '）</option>';
    }
    
    if (selectedId && !seen && DB.mobs[selectedId]) {
      html += '<option value="' + selectedId + '" selected>' + esc(DB.mobs[selectedId].n) + '（Lv.' + (DB.mobs[selectedId].lv || 0) + '）</option>';
    }
    return html;
  }

  function openPicker() {
    loadSlots();   
    var modal = document.getElementById('m-train-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'm-train-modal';
      modal.innerHTML =
        '<div class="m-train-modal-box">' +
        '<div class="m-train-modal-head">🥊 木人場 — 選擇怪物' +
        '<button id="m-train-modal-x" type="button">✕</button></div>' +
        '<div class="m-train-modal-note">選 1~5 隻怪（每隻可不同）。怪打不死、你也打不死，旁邊即時顯示 DPS。可以選單人進場、讓怪物會掉血（最低 1 HP）。<br>每格先在左邊輸入關鍵字篩選，再從右邊下拉選怪。</div>' +
        '<div class="m-train-mode-row"><span>世界模式</span><select id="m-train-mode">' +
        '<option value="normal">一般（無強化）</option>' +
        '<option value="sherine">🔮 席琳的世界</option>' +
        '<option value="mad">🔥 瘋狂的席琳世界</option>' +
        '<option value="dream">🌙 席琳夢域鏡</option>' +
        '<option value="dim">🌀 次元裂縫</option>' +
        '</select></div>' +
        '<label class="m-train-opt-row" title="夢域鏡、次元裂縫才有：一般怪出生時隨機免疫物理或魔法 10 秒。不勾＝不套，數字比較穩。">' +
        '<input type="checkbox" id="m-train-dreamimm"><span>照實戰（夢域鏡一般怪出生 10 秒隨機免疫）</span></label>' +
        '<label class="m-train-opt-row" title="勾起來：玩家／傭兵／寵物的 MP 都不會見底，量的是無限藍的爆發上限。不勾＝真實消耗（想重來一輪按「重新計算」就會補滿）。">' +
        '<input type="checkbox" id="m-train-nomp"><span>MP 不消耗</span></label>' +
        '<label class="m-train-opt-row" title="木人場的怪不會死＝沒有擊殺，骷髏平常靠擊殺喚起。勾起來就直接補到滿，離開木人場時收回。">' +
        '<input type="checkbox" id="m-train-skele"><span>召喚骷髏（死靈之書）</span></label>' +
        '<div id="m-train-skele-hint" class="m-train-opt-hint"></div>' +
        '<label class="m-train-opt-row" title="勾起來：傭兵不進場（寵物、召喚物、城堡護衛照常），只量你自己的輸出。離開木人場後傭兵照常回到隊伍。">' +
        '<input type="checkbox" id="m-train-solo"><span>單人進場（傭兵不進場）</span></label>' +
        '<label class="m-train-opt-row" title="勾起來：怪物用牠真實的 HP，會被打到掉血（看得到斬殺、低血量觸發的效果），但最低鎖在 1 HP、不會死。按「重新計算」補滿。DPS 照樣準確。">' +
        '<input type="checkbox" id="m-train-hpdrop"><span>怪物會掉血（最低 1 HP）</span></label>' +
        '<div id="m-train-rows"></div>' +
        '<div class="m-train-modal-btns">' +
        '<button id="m-train-go" type="button" class="m-train-btn m-train-btn-amber">進入木人場</button>' +
        '<button id="m-train-close" type="button" class="m-train-btn">關閉</button>' +
        '</div></div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) { if (e.target === modal) closePicker(); });
      document.getElementById('m-train-modal-x').addEventListener('click', closePicker);
      document.getElementById('m-train-close').addEventListener('click', closePicker);
      document.getElementById('m-train-go').addEventListener('click', function () {
        readSlotsFromUI();
        if (!slots.some(Boolean)) { alert('至少選 1 隻怪。'); return; }
        var msel = document.getElementById('m-train-mode');
        if (msel) worldMode = okMode(msel.value) ? msel.value : 'normal';
        var dik = document.getElementById('m-train-dreamimm'); if (dik) dreamImm = !!dik.checked;
        var nchk = document.getElementById('m-train-nomp');
        if (nchk) noMp = !!nchk.checked;
        var schk = document.getElementById('m-train-skele');
        if (schk) skele = !!schk.checked;
        var solk = document.getElementById('m-train-solo'); if (solk) solo = !!solk.checked;
        var hdk = document.getElementById('m-train-hpdrop'); if (hdk) hpDrop = !!hdk.checked;
        saveSlots();
        enterTraining();
      });
    }
    renderPickerRows();
    var msel0 = document.getElementById('m-train-mode');
    if (msel0) msel0.value = worldMode;
    var nchk0 = document.getElementById('m-train-nomp');
    if (nchk0) nchk0.checked = noMp;
    var schk0 = document.getElementById('m-train-skele');
    if (schk0) schk0.checked = skele;
    var solk0 = document.getElementById('m-train-solo'); if (solk0) solk0.checked = solo;
    var hdk0 = document.getElementById('m-train-hpdrop'); if (hdk0) hdk0.checked = hpDrop;
    var dik0 = document.getElementById('m-train-dreamimm'); if (dik0) dik0.checked = dreamImm;
    
    var shint = document.getElementById('m-train-skele-hint');
    if (shint) {
      var necroOk = necroReady();
      shint.textContent = necroOk ? '' : '要裝上死靈之書、並在技能欄勾選造屍術的自動施放，骷髏才會出現。';
      shint.style.display = necroOk ? 'none' : '';
    }
    document.getElementById('m-train-go').textContent = inTrain() ? '套用變更' : '進入木人場';
    modal.style.display = 'flex';
  }
  function closePicker() { var m = document.getElementById('m-train-modal'); if (m) m.style.display = 'none'; }

  function renderPickerRows() {
    var box = document.getElementById('m-train-rows');
    if (!box) return;
    var html = '';
    for (var i = 0; i < 5; i++) {
      html += '<div class="m-train-prow" data-idx="' + i + '">' +
        '<span class="m-train-pnum">#' + (i + 1) + '</span>' +
        '<input class="m-train-pfilter" type="text" placeholder="搜尋怪名…" data-idx="' + i + '">' +
        '<select class="m-train-pselect" data-idx="' + i + '">' + buildSelectOptions('', slots[i]) + '</select>' +
        '<button type="button" class="m-train-pclear" data-idx="' + i + '" title="清除這格">✖</button>' +
        '</div>';
    }
    box.innerHTML = html;
    var filters = box.querySelectorAll('.m-train-pfilter');
    filters.forEach(function (inp) {
      inp.addEventListener('input', function () {
        var idx = +inp.getAttribute('data-idx');
        var sel = box.querySelector('.m-train-pselect[data-idx="' + idx + '"]');
        sel.innerHTML = buildSelectOptions(inp.value, slots[idx]);
      });
    });
    var sels = box.querySelectorAll('.m-train-pselect');
    sels.forEach(function (sel) {
      sel.addEventListener('change', function () {
        var idx = +sel.getAttribute('data-idx');
        slots[idx] = sel.value || null;
      });
    });
    
    box.querySelectorAll('.m-train-pclear').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = +btn.getAttribute('data-idx');
        slots[idx] = null;
        var inp = box.querySelector('.m-train-pfilter[data-idx="' + idx + '"]');
        var sel = box.querySelector('.m-train-pselect[data-idx="' + idx + '"]');
        if (inp) inp.value = '';
        if (sel) sel.innerHTML = buildSelectOptions('', null);
      });
    });
  }

  function readSlotsFromUI() {
    var box = document.getElementById('m-train-rows'); if (!box) return;
    box.querySelectorAll('.m-train-pselect').forEach(function (sel) {
      var idx = +sel.getAttribute('data-idx');
      slots[idx] = sel.value || null;
    });
  }

  
  function slotsKey() { return SLOTS_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1); }
  function modeKey() { return MODE_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1); }
  function nompKey() { return NOMP_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1); }
  function skeleKey() { return SKELE_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1); }
  function loadSlots() {
    slots = [DEFAULT_MOB, null, null, null, null];
    try {
      var raw = localStorage.getItem(slotsKey());
      if (raw) { var arr = JSON.parse(raw); if (Array.isArray(arr) && arr.length === 5) slots = arr.map(function (x) { return (x && DB.mobs[x]) ? x : null; }); }
    } catch (e) {   }
    if (!slots.some(Boolean)) slots = [DEFAULT_MOB, null, null, null, null];
    worldMode = 'normal';
    try { var m = localStorage.getItem(modeKey()); if (okMode(m)) worldMode = m; dreamImm = localStorage.getItem(DIMM_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1)) === '1'; } catch (e) {   }
    noMp = false;
    try { noMp = localStorage.getItem(nompKey()) === '1'; } catch (e) {   }
    skele = false;
    try { skele = localStorage.getItem(skeleKey()) === '1'; } catch (e) {   }
    var sn = (typeof currentSlot !== 'undefined') ? currentSlot : 1;
    solo = false; hpDrop = false;
    try { solo = localStorage.getItem(SOLO_KEY + '_' + sn) === '1'; hpDrop = localStorage.getItem(HPDROP_KEY + '_' + sn) === '1'; } catch (e) {   }
  }
  function saveSlots() { try { localStorage.setItem(DIMM_KEY + '_' + ((typeof currentSlot !== 'undefined') ? currentSlot : 1), dreamImm ? '1' : '0'); } catch (e) {   } try { localStorage.setItem(slotsKey(), JSON.stringify(slots)); localStorage.setItem(modeKey(), worldMode); localStorage.setItem(nompKey(), noMp ? '1' : '0'); localStorage.setItem(skeleKey(), skele ? '1' : '0'); var sn = (typeof currentSlot !== 'undefined') ? currentSlot : 1; localStorage.setItem(SOLO_KEY + '_' + sn, solo ? '1' : '0'); localStorage.setItem(HPDROP_KEY + '_' + sn, hpDrop ? '1' : '0'); } catch (e) {   } }

  
  function injectAutoNav() {
    var panel = document.getElementById('tab-automation');   
    if (!panel) return false;
    if (document.getElementById('m-afk-nav-train')) return true;
    var row = document.getElementById('m-afk-navrow');
    if (!row) {
      row = document.createElement('div');
      row.id = 'm-afk-navrow';
      row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var hdr = row.querySelector('.text-amber-400');   
    if (hdr) hdr.textContent = '🔌 外掛';
    var b = document.createElement('button');
    b.id = 'm-afk-nav-train'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%';
    b.style.marginTop = '8px';
    b.textContent = '🥊 木人場';
    b.addEventListener('click', openPicker);
    row.appendChild(b);   
    return true;
  }

  
  function injectCss() {
    if (document.getElementById('m-train-css')) return;
    var st = document.createElement('style');
    st.id = 'm-train-css';
    st.textContent = [
      '#m-train-hud{position:fixed;bottom:12px;left:10px;z-index:9000;width:' + HUD_W + 'px;background:rgba(15,23,42,.96);border:1px solid #475569;border-radius:10px;color:#e2e8f0;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.5);}',
      '.m-train-hud-head{display:flex;align-items:center;justify-content:space-between;padding:7px 10px;font-weight:bold;color:#fbbf24;border-bottom:1px solid #334155;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;}',    
      '.m-train-hud-head button{background:none;border:none;color:#94a3b8;font-size:16px;line-height:1;cursor:pointer;padding:0 4px;}',
      '#m-train-hud-body{padding:8px 10px;}',
      '.m-train-total{text-align:center;margin-bottom:8px;}',
      '.m-train-total-inst{font-size:15px;color:#fde68a;}.m-train-total-inst b{font-size:20px;color:#facc15;}.m-train-total-inst span{font-size:12px;color:#94a3b8;}',
      '.m-train-total-avg{font-size:11px;color:#94a3b8;margin-top:2px;}',
      '.m-train-mode-tag{font-size:12px;font-weight:bold;color:#a78bfa;margin-bottom:2px;}',
      '.m-train-mode-mad{color:#f87171;}',
      '.m-train-mode-nomp{color:#7dd3fc;}',
      '.m-train-mode-row{display:flex;align-items:center;gap:8px;padding:0 14px 10px;font-size:13px;color:#cbd5e1;}',
      '.m-train-mode-row span{flex:none;}',
      '.m-train-mode-row select{flex:1;min-width:0;background:#1e293b;border:1px solid #475569;border-radius:6px;color:#e2e8f0;padding:6px 4px;font-size:13px;outline:none;}',
      '.m-train-opt-row{display:flex;align-items:center;gap:8px;padding:0 14px 10px;font-size:13px;color:#cbd5e1;cursor:pointer;user-select:none;}',
      '.m-train-opt-row input{width:16px;height:16px;accent-color:#d97706;flex:none;}',
      '.m-train-opt-hint{padding:0 14px 10px 38px;margin-top:-8px;font-size:12px;color:#fca5a5;line-height:1.4;}',
      '.m-train-tabs{display:flex;gap:4px;margin-bottom:6px;}',
      '.m-train-tab{flex:1;cursor:pointer;border-radius:6px;padding:4px 2px;font-size:11px;background:#1e293b;border:1px solid #334155;color:#94a3b8;white-space:nowrap;}',
      '.m-train-tab.on{background:#334155;border-color:#64748b;color:#e2e8f0;font-weight:bold;}',
      '.m-train-list{display:flex;flex-direction:column;gap:3px;margin-bottom:8px;max-height:186px;overflow-y:auto;}',
      '.m-train-bar{display:flex;align-items:center;gap:5px;}',
      '.m-train-bar-n{flex:none;width:96px;font-size:11px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.m-train-bar-t{flex:1;min-width:0;height:10px;background:#0b1220;border-radius:5px;overflow:hidden;}',
      '.m-train-bar-f{display:block;height:100%;transition:width .3s;}',
      '.m-train-bar-v{flex:none;width:54px;text-align:right;font-size:11px;font-weight:bold;}',
      '.m-train-list.brk{max-height:340px;}',
      '.m-train-brk-who{display:flex;justify-content:space-between;gap:6px;margin-top:4px;padding:2px 6px;border-radius:5px;background:#334155;color:#fde68a;font-size:12px;font-weight:bold;}',
      '.m-train-brk-row{display:grid;grid-template-columns:1fr auto;column-gap:6px;row-gap:1px;padding:1px 2px 2px 8px;}',
      '.m-train-brk-n{font-size:11px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}',
      '.m-train-brk-v{text-align:right;font-size:11px;font-weight:bold;color:#fde68a;white-space:nowrap;}',
      '.m-train-brk-v small{margin-left:4px;color:#94a3b8;font-weight:normal;}',
      '.m-train-brk-t{grid-column:1 / -1;height:5px;background:#0b1220;border-radius:3px;overflow:hidden;}',
      '.m-train-brk-t i{display:block;height:100%;background:#f59e0b;}',
      '.m-train-brk-note{margin-top:6px;font-size:10px;color:#94a3b8;}',
      '.m-train-brk-who.seal{color:#fca5a5;margin-top:8px;}.m-train-brk-row.seal .m-train-brk-v{color:#fca5a5;}.m-train-brk-row.seal .m-train-brk-t i{background:#ef4444;}.m-train-brk-seal{font-size:11px;color:#fcd34d;margin-top:4px;}.m-train-brk-seal.ok{color:#86efac;margin-top:8px;}',
      '.m-train-row{display:flex;justify-content:space-between;align-items:center;gap:6px;background:#1e293b;border:1px solid #334155;border-radius:6px;padding:3px 7px;}',
      '.m-train-row-name{color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.m-train-lv{color:#64748b;font-size:11px;}',
      '.m-train-row-dps{color:#86efac;font-weight:bold;white-space:nowrap;}',
      '.m-train-empty{color:#64748b;text-align:center;padding:4px;}',
      '.m-train-hud-btns{display:flex;gap:5px;}',
      '.m-train-btn{flex:1;cursor:pointer;border-radius:6px;padding:6px 4px;font-size:12px;background:#334155;border:1px solid #475569;color:#e2e8f0;white-space:nowrap;}',
      '.m-train-btn:hover{background:#475569;}',
      '.m-train-btn-amber{background:#b45309;border-color:#d97706;}.m-train-btn-amber:hover{background:#d97706;}',
      '.m-train-btn-red{background:#991b1b;border-color:#dc2626;}.m-train-btn-red:hover{background:#dc2626;}',
      
      
      
      
      '#m-train-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9800;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:14px 14px calc(14px + var(--m-nav-h,0px));}',
      
      
      '.m-train-modal-box{display:flex;flex-direction:column;width:100%;max-width:460px;max-height:100%;overflow:hidden;background:#0f172a;border:1px solid #475569;border-radius:12px;color:#e2e8f0;}',
      '.m-train-modal-box>*{flex:none;}',
      '.m-train-modal-box>#m-train-rows{flex:1 1 auto;min-height:0;overflow-y:auto;}',
      '.m-train-modal-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;font-size:16px;font-weight:bold;color:#fbbf24;border-bottom:1px solid #334155;}',
      '.m-train-modal-head button{background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;}',
      '.m-train-modal-note{padding:10px 14px;font-size:12px;color:#94a3b8;line-height:1.5;}',
      '#m-train-rows{padding:0 14px 6px;display:flex;flex-direction:column;gap:8px;}',
      '.m-train-prow{display:flex;align-items:center;gap:6px;}',
      '.m-train-pnum{color:#64748b;font-size:13px;width:24px;flex:none;}',
      '.m-train-pfilter{flex:1;min-width:0;background:#1e293b;border:1px solid #475569;border-radius:6px;color:#e2e8f0;padding:6px 8px;font-size:13px;outline:none;}',
      '.m-train-pselect{flex:1.4;min-width:0;background:#1e293b;border:1px solid #475569;border-radius:6px;color:#e2e8f0;padding:6px 4px;font-size:13px;outline:none;}',
      '.m-train-pclear{flex:none;width:30px;height:30px;border-radius:6px;background:#3f1d1d;border:1px solid #7f1d1d;color:#fca5a5;font-size:13px;line-height:1;cursor:pointer;padding:0;touch-action:manipulation;}.m-train-pclear:hover{background:#7f1d1d;color:#fee2e2;}',
      '.m-train-modal-btns{display:flex;gap:8px;padding:12px 14px;}',
      
      
      '@media (max-width:640px){#m-train-hud{top:auto;bottom:calc(10px + var(--m-nav-h,0px));right:6px;left:6px;width:auto;}.m-train-list{max-height:120px;}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  
  function init() {
    if (!ready()) { console.warn('[AFK-training] 缺必要全域，停用'); return; }
    loadHudView();
    buildMobOpts();
    injectCss();
    
    console.log('[AFK-training] hooks OK');
    
    var tries = 0;
    (function tryInject() {
      if (injectAutoNav()) return;
      if (++tries < 40) setTimeout(tryInject, 500);
      else console.warn('[AFK-training] 找不到 tab-automation，入口未注入（其餘功能仍可用）');
    })();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-training.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES && !AFK_TOGGLES.enabled('junkmgr')) return;

  var ROW_H = 46;      
  var OVERSCAN = 6;    
  var TYPE_ORDER = { wpn: 0, arm: 1, acc: 2 };

  var rows = [];       
  var view = [];       
  var sel = Object.create(null);   
  var nameCache = Object.create(null);   
  var lastStart = -1, lastEnd = -1, rafPend = false, searchTimer = 0, layer = null;

  
  function ready() {
    return ['itemSig', 'getItemFullName', 'getIconUrl', 'renderTabs'].every(function (n) { return typeof window[n] === 'function'; })
      && typeof DB !== 'undefined' && !!DB.items;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function loaded() { try { return !!(player && player.cls); } catch (e) { return false; } }   

  
  
  function sigToItem(sig) {
    var p = String(sig).split('|');
    var it = { id: p[0], en: Number(p[1]) || 0, cnt: 1 };
    if (p[2] === 'B') it.bless = true; else if (p[2] === 'C') it.bless = 'cursed';
    if (p[3] === 'A') it.anc = true; else if (p[3] && p[3] !== '0') it.anc = p[3];
    if (p[4]) it.attr = p[4];
    if (p[5]) it.seteff = p[5];
    if (p[6]) {
      var am = p[6].split('@');
      it.attrMagic = am[0];
      it.attrMagicStar = Number(am[1]) || 1;
    }
    return it;
  }

  function infoOf(sig) {
    var c = nameCache[sig];
    if (c) return c;
    var it = sigToItem(sig);
    var d = DB.items[it.id];
    var html, plain;
    try { html = getItemFullName(it); } catch (e) { html = ''; }
    if (!d || !html) {   
      html = '<span class="m-junk-unknown">未知的物品（' + esc(it.id) + '）</span>';
      plain = '未知的物品 ' + it.id;
    } else {
      plain = html.replace(/<[^>]*>/g, '');
    }
    var icon = '';
    try { icon = d ? getIconUrl(d) : ''; } catch (e) {}
    c = nameCache[sig] = {
      html: html,
      plain: (plain + ' ' + it.id).toLowerCase(),
      icon: icon,
      order: [(d && TYPE_ORDER[d.type] != null) ? TYPE_ORDER[d.type] : 3, (d && d.n) || it.id, it.en]
    };
    return c;
  }

  
  function rebuild() {
    var prefs = (player.junkPrefs = player.junkPrefs || {});
    var seen = Object.create(null);
    rows = [];
    Object.keys(prefs).forEach(function (s) {
      if (!prefs[s] || seen[s]) return;
      seen[s] = 1;
      rows.push({ sig: s });
    });
    rows.forEach(function (r) {
      var c = infoOf(r.sig);
      r.html = c.html; r.plain = c.plain; r.icon = c.icon; r.order = c.order;
    });
    rows.sort(function (a, b) {
      if (a.order[0] !== b.order[0]) return a.order[0] - b.order[0];
      if (a.order[1] !== b.order[1]) return String(a.order[1]).localeCompare(String(b.order[1]), 'zh-Hant');
      return a.order[2] - b.order[2];
    });
    for (var k in sel) if (!seen[k]) delete sel[k];   
    applyFilter();
  }

  function applyFilter() {
    var q = (document.getElementById('m-junk-search') || {}).value || '';
    q = q.trim().toLowerCase();
    view = q ? rows.filter(function (r) { return r.plain.indexOf(q) >= 0; }) : rows.slice();
  }

  
  function renderWindow(force) {
    var list = document.getElementById('m-junk-list');
    var vp = document.getElementById('m-junk-view');
    if (!list || !vp) return;
    var total = view.length;
    if (!total) {
      list.style.height = 'auto';
      list.innerHTML = '<div class="m-junk-empty">' + (rows.length ? '沒有符合搜尋的標記。' : '目前沒有任何廢品標記。') + '</div>';
      lastStart = lastEnd = -1;
      return;
    }
    list.style.height = (total * ROW_H) + 'px';
    var start = Math.max(0, Math.floor(vp.scrollTop / ROW_H) - OVERSCAN);
    var end = Math.min(total, Math.ceil((vp.scrollTop + vp.clientHeight) / ROW_H) + OVERSCAN);
    if (!force && start === lastStart && end === lastEnd) return;
    lastStart = start; lastEnd = end;
    var h = '';
    for (var i = start; i < end; i++) {
      var r = view[i];
      h += '<div class="m-junk-row' + (sel[r.sig] ? ' on' : '') + '" data-i="' + i + '" style="top:' + (i * ROW_H) + 'px">'
        + '<span class="m-junk-cb"></span>'
        + (r.icon ? '<img class="m-junk-ic" src="' + esc(r.icon) + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="m-junk-ic"></span>')
        + '<span class="m-junk-nm">' + r.html + '</span>'
        + '</div>';
    }
    list.innerHTML = h;
  }

  function selCount() { var n = 0; for (var k in sel) n++; return n; }

  function refreshCounts() {
    var sub = document.getElementById('m-junk-sub');
    if (sub) sub.textContent = '共 ' + rows.length + ' 種標記' + (view.length !== rows.length ? '（顯示 ' + view.length + ' 種）' : '') + '・已選 ' + selCount() + ' 種';
    var del = document.getElementById('m-junk-del');
    if (del) { var n = selCount(); del.disabled = !n; del.textContent = n ? ('🗑️ 刪除選取（' + n + '）') : '🗑️ 刪除選取'; }
  }

  
  
  
  function unmarkSigs(sigMap) {
    var prefs = (player.junkPrefs = player.junkPrefs || {});
    for (var k in sigMap) delete prefs[k];
    (player.inv || []).forEach(function (i) {
      if (!i.junk || !sigMap[itemSig(i)]) return;
      i.junk = false;
      if (i._ruleJunk) { i._userKeep = true; i._ruleJunk = false; delete i.junkSince; delete i._autoSellQty; }
    });
  }

  function commit(msg) {
    try { if (typeof saveGame === 'function' && loaded()) saveGame(); } catch (e) {}
    try { renderTabs(true); } catch (e) {}
    if (msg && typeof logSys === 'function') logSys('<span class="text-amber-300">' + msg + '</span>');
  }

  
  function deleteSelected() {
    var n = selCount();
    if (!n) return;
    var vp = document.getElementById('m-junk-view');
    var top = vp ? vp.scrollTop : 0;
    var firstIdx = Math.floor(top / ROW_H), delta = top - firstIdx * ROW_H, anchor = null;
    for (var i = firstIdx; i < view.length; i++) { if (!sel[view[i].sig]) { anchor = view[i].sig; break; } }
    var doomed = sel;
    sel = Object.create(null);
    unmarkSigs(doomed);
    rebuild();
    if (vp) {
      var ni = -1;
      if (anchor) for (var j = 0; j < view.length; j++) if (view[j].sig === anchor) { ni = j; break; }
      var want = (ni >= 0) ? (ni * ROW_H + delta) : top;
      vp.scrollTop = Math.max(0, Math.min(want, Math.max(0, view.length * ROW_H - vp.clientHeight)));
    }
    renderWindow(true);
    refreshCounts();
    commit('已刪除 ' + n + ' 種廢品標記（含背包內同款物品的標記）。');
  }

  function clearAll() {
    if (!rows.length) { alert('目前沒有任何廢品標記。'); return; }
    var n = rows.length;
    AFK_UI.confirm({
      title: '清除全部廢品標記',
      message: '將取消全部 ' + n + ' 種廢品標記，以後掉到這些東西不會再自動標成廢品；背包裡同款的廢品標記也會一起取消。\n\n此動作無法復原，要繼續嗎？',
      okText: '全部清除', danger: true,
      onOk: function () {
        var all = Object.create(null);
        rows.forEach(function (r) { all[r.sig] = 1; });
        sel = Object.create(null);
        unmarkSigs(all);
        var vp = document.getElementById('m-junk-view');
        if (vp) vp.scrollTop = 0;
        rebuild();
        renderWindow(true);
        refreshCounts();
        commit('已清除全部 ' + n + ' 種廢品標記。');
      }
    });
  }

  
  function build() {
    var m = document.createElement('div');
    m.id = 'm-junk-modal';
    m.innerHTML =
      '<div class="m-junk-box">' +
        '<div class="m-junk-head">🗑️ 廢品標記管理<button id="m-junk-x" type="button">✕</button></div>' +
        '<div class="m-junk-tools">' +
          '<input id="m-junk-search" type="search" placeholder="搜尋名稱…" autocomplete="off">' +
          '<button id="m-junk-selall" class="m-junk-btn" type="button">全選</button>' +
          '<button id="m-junk-selnone" class="m-junk-btn" type="button">取消選取</button>' +
        '</div>' +
        '<div id="m-junk-sub" class="m-junk-sub"></div>' +
        '<div id="m-junk-view"><div id="m-junk-list"></div></div>' +
        '<div class="m-junk-foot">' +
          '<button id="m-junk-clearall" class="m-junk-btn m-junk-btn-red" type="button">🧹 清除全部標記</button>' +
          '<button id="m-junk-del" class="m-junk-btn m-junk-btn-red" type="button" disabled>🗑️ 刪除選取</button>' +
          '<button id="m-junk-close" class="m-junk-btn" type="button">關閉</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    m.addEventListener('click', function (e) { if (e.target === m) close(); });   
    document.getElementById('m-junk-x').addEventListener('click', close);
    document.getElementById('m-junk-close').addEventListener('click', close);
    document.getElementById('m-junk-del').addEventListener('click', deleteSelected);
    document.getElementById('m-junk-clearall').addEventListener('click', clearAll);

    document.getElementById('m-junk-selall').addEventListener('click', function () {
      view.forEach(function (r) { sel[r.sig] = 1; });
      renderWindow(true); refreshCounts();
    });
    document.getElementById('m-junk-selnone').addEventListener('click', function () {
      sel = Object.create(null);
      renderWindow(true); refreshCounts();
    });

    var s = document.getElementById('m-junk-search');
    s.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        var vp = document.getElementById('m-junk-view');
        if (vp) vp.scrollTop = 0;   
        applyFilter();
        renderWindow(true);
        refreshCounts();
      }, 150);
    });

    
    var listEl = document.getElementById('m-junk-list');
    listEl.addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.m-junk-row') : null;
      if (!row) return;
      var r = view[+row.dataset.i];
      if (!r) return;
      if (sel[r.sig]) { delete sel[r.sig]; row.classList.remove('on'); }
      else { sel[r.sig] = 1; row.classList.add('on'); }
      refreshCounts();
    });

    document.getElementById('m-junk-view').addEventListener('scroll', function () {
      if (rafPend) return;
      rafPend = true;
      requestAnimationFrame(function () { rafPend = false; renderWindow(false); });
    }, { passive: true });

    window.addEventListener('resize', function () { if (isOpen()) renderWindow(true); });
  }

  function isOpen() { var m = document.getElementById('m-junk-modal'); return !!m && m.style.display === 'flex'; }

  function open() {
    if (!loaded()) { alert('請先載入角色，再管理廢品標記。'); return; }
    if (!document.getElementById('m-junk-modal')) build();
    try { if (window.AFK_BANNER) AFK_BANNER.remeasure(); } catch (e) {}   
    sel = Object.create(null);
    var s = document.getElementById('m-junk-search'); if (s) s.value = '';
    var vp = document.getElementById('m-junk-view'); if (vp) vp.scrollTop = 0;
    rebuild();
    document.getElementById('m-junk-modal').style.display = 'flex';
    lastStart = lastEnd = -1;
    renderWindow(true);
    refreshCounts();
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;   
  }
  function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose(); }
  function doClose() {
    layer = null;
    var m = document.getElementById('m-junk-modal');
    if (m) m.style.display = 'none';
  }

  
  function injectAutoNav() {
    var panel = document.getElementById('tab-automation');
    if (!panel) return false;
    if (document.getElementById('m-afk-nav-junkmgr')) return true;
    var row = document.getElementById('m-afk-navrow');
    if (!row) {   
      row = document.createElement('div');
      row.id = 'm-afk-navrow';
      row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-junkmgr'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%';
    b.style.marginTop = '8px';
    b.textContent = '🗑️ 廢品標記管理';
    b.addEventListener('click', open);
    var train = document.getElementById('m-afk-nav-train');
    if (train) train.insertAdjacentElement('afterend', b);   
    else row.appendChild(b);
    return true;
  }

  function injectCss() {
    if (document.getElementById('m-junk-css')) return;
    var st = document.createElement('style');
    st.id = 'm-junk-css';
    st.textContent = [
       
      

      '#m-junk-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9800;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:14px;}',
      '.m-junk-box{width:100%;max-width:560px;max-height:calc((100dvh - var(--orig-bar-h,0px)) * .9);display:flex;flex-direction:column;overflow:hidden;background:#0f172a;border:1px solid #475569;border-radius:12px;color:#e2e8f0;box-shadow:0 20px 60px rgba(0,0,0,.6);}',
      '.m-junk-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 14px;font-size:16px;font-weight:bold;color:#fbbf24;border-bottom:1px solid #334155;}',
      '.m-junk-head button{background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;padding:0 4px;}',
      '.m-junk-tools{flex:none;display:flex;gap:6px;padding:10px 14px 6px;}',
      '#m-junk-search{flex:1;min-width:0;background:#1e293b;border:1px solid #475569;border-radius:6px;color:#e2e8f0;padding:7px 9px;font-size:13px;outline:none;font-family:inherit;}',
      '#m-junk-search:focus{border-color:#d97706;}',
      '.m-junk-sub{flex:none;padding:4px 14px 8px;font-size:12px;color:#64748b;}',
      '#m-junk-view{flex:1;min-height:120px;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;border-top:1px solid #1e293b;border-bottom:1px solid #1e293b;background:#0b1220;}',
      '#m-junk-list{position:relative;width:100%;}',
      '.m-junk-row{position:absolute;left:0;right:0;height:' + ROW_H + 'px;display:flex;align-items:center;gap:8px;padding:0 12px;box-sizing:border-box;border-bottom:1px solid #1e293b;cursor:pointer;user-select:none;-webkit-user-select:none;}',
      '.m-junk-row:hover{background:#152034;}',
      '.m-junk-row.on{background:#3b2a08;}',
      '.m-junk-cb{flex:none;width:17px;height:17px;border:1px solid #64748b;border-radius:4px;background:#0f172a;position:relative;}',
      '.m-junk-row.on .m-junk-cb{background:#b45309;border-color:#d97706;}',
      '.m-junk-row.on .m-junk-cb::after{content:"✓";position:absolute;left:2px;top:-2px;font-size:14px;color:#fff;font-weight:bold;}',
      '.m-junk-ic{flex:none;width:24px;height:24px;object-fit:contain;}',
      '.m-junk-nm{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.m-junk-unknown{color:#94a3b8;font-style:italic;}',
      '.m-junk-empty{padding:26px 14px;text-align:center;color:#64748b;font-size:13px;}',
      '.m-junk-foot{flex:none;display:flex;gap:8px;padding:10px 14px;}',
      '.m-junk-btn{flex:1;cursor:pointer;border-radius:6px;padding:8px 6px;font-size:13px;background:#334155;border:1px solid #475569;color:#e2e8f0;white-space:nowrap;font-family:inherit;}',
      '.m-junk-btn:hover{background:#475569;}',
      '.m-junk-tools .m-junk-btn{flex:none;padding:7px 10px;font-size:12px;}',
      '.m-junk-btn-red{background:#991b1b;border-color:#dc2626;}.m-junk-btn-red:hover{background:#dc2626;}',
      '.m-junk-btn:disabled{opacity:.45;cursor:default;background:#334155;}',
      '@media (max-width:640px){.m-junk-box{max-width:none;max-height:calc((100dvh - var(--orig-bar-h,0px)) * .94);}.m-junk-tools,.m-junk-foot{padding-left:10px;padding-right:10px;}.m-junk-btn{padding:9px 4px;}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function init() {
    if (!ready()) { console.warn('[AFK-junkmgr] 缺必要核心函式，停用'); return; }
    injectCss();
    console.log('[AFK-junkmgr] hooks OK');
    var tries = 0;
    (function tryInject() {
      if (injectAutoNav()) return;
      if (++tries < 40) setTimeout(tryInject, 500);
      else console.warn('[AFK-junkmgr] 找不到 tab-automation，入口未注入');
    })();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-junkmgr.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  function enabled() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('mercguard'); }

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'mercguard', name: '傭兵招募擋下提示', def: true, group: '遊戲介面',
      desc: '傭兵召喚點了沒反應時，跳視窗說明原因'
    });
  }

  function strip(html) {
    return String(html == null ? '' : html).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').trim();
  }
  
  
  function popup(msg) { try { alert(msg); } catch (e) {} }

  function wrapToggle() {
    var orig = window.toggleAlly;
    window.toggleAlly = function (slotN) {
      if (!enabled() || typeof isAllyActive !== 'function') return orig.apply(this, arguments);
      var wasActive = false;
      try { wasActive = isAllyActive(slotN); } catch (e) {}
      if (wasActive) return orig.apply(this, arguments);   
      var before = (player && player.allies) ? player.allies.length : 0;
      var caught = [];
      var _log = window.logSys;
      if (typeof _log === 'function') {
        window.logSys = function (msg) { caught.push(msg); return _log.apply(this, arguments); };
      }
      try {
        return orig.apply(this, arguments);
      } finally {
        if (typeof _log === 'function') window.logSys = _log;
        var after = (player && player.allies) ? player.allies.length : 0;
        if (after === before) {   
          var reason = '';
          for (var i = caught.length - 1; i >= 0; i--) {
            if (/text-red-400/.test(String(caught[i]))) { reason = strip(caught[i]); break; }
          }
          if (reason) popup(reason);
        }
      }
    };
  }

  function init() {
    if (typeof window.toggleAlly !== 'function') {
      console.warn('[AFK-mercguard] 缺 toggleAlly，停用');
      return;
    }
    wrapToggle();
    console.log('[AFK-mercguard] hooks OK');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-mercguard.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    if (window.AFK_TOGGLES) AFK_TOGGLES.register({
        id: 'squadsync', name: '傭兵技能清單即時更新', group: '遊戲介面', def: true,
        desc: '傭兵換了裝備或學了新魔法，隊伍面板的技能下拉才會跟著更新'
    });

    if (typeof window.renderSquadPanel !== 'function') {
        console.warn('[AFK-squadsync] 找不到 renderSquadPanel，停用（遊戲照常運作）。');
        return;
    }
    if (window.renderSquadPanel.__afkSquadSync) { console.log('[AFK-squadsync] hooks OK'); return; }   

    function skillSig() {
        var list = (typeof player !== 'undefined' && player && player.allies) || [];
        var out = '';
        for (var i = 0; i < list.length; i++) {
            var a = list[i];
            if (!a) continue;
            out += a._slot + ':' + ((a.skills && a.skills.length) || 0) + ':' + ((a.grantedSkills || []).join('.')) + '|';
        }
        return out;
    }

    var _lastSig = null;
    var _orig = window.renderSquadPanel;
    window.renderSquadPanel = function () {
        if (!window.AFK_TOGGLES || AFK_TOGGLES.enabled('squadsync')) {
            try {
                var sig = skillSig();
                if (_lastSig !== null && sig !== _lastSig) _squadSigSkill = '';
                _lastSig = sig;
            } catch (e) {   }
        }
        return _orig.apply(this, arguments);
    };
    window.renderSquadPanel.__afkSquadSync = true;

    console.log('[AFK-squadsync] hooks OK — 傭兵技能清單變動會即時反映到隊伍面板。');
})();

}catch(e){try{console.error("[pack] afk-squadsync.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    
    var TIER_WEIGHTS = [[true, 25], ['eternal', 25], ['immortal', 25], ['primordial', 25]];

    if (window.AFK_TOGGLES) AFK_TOGGLES.register({
        id: 'ancdrop', name: '遠古系裝備', group: '遊戲玩法', def: true,
        desc: '金卡怪掉落的遺物、傳說裝備有機會帶遠古系詞綴（只能打怪取得；一般裝備打怪只會帶祝福）；拿帶詞綴的裝備去製作或精煉也會保留'
    });

    if (typeof window.rollAffixesNew !== 'function') {
        console.warn('[AFK-ancdrop] 找不到 rollAffixesNew，遠古掉落停用（遊戲照常運作）。');
        return;
    }
    if (window.rollAffixesNew.__afkAncDrop) { console.log('[AFK-ancdrop] hooks OK'); return; }   

    function enabled() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('ancdrop'); }

    function pickTier(r) {
        var acc = 0, total = 0, i;
        for (i = 0; i < TIER_WEIGHTS.length; i++) total += TIER_WEIGHTS[i][1];
        var x = r * total;
        for (i = 0; i < TIER_WEIGHTS.length; i++) { acc += TIER_WEIGHTS[i][1]; if (x < acc) return TIER_WEIGHTS[i][0]; }
        return true;
    }

    
    function goldCardMob() {
        var mi = (typeof _lootMobInfo !== 'undefined') ? _lootMobInfo : null;
        if (!mi || !mi.n || typeof cardDexTier !== 'function') return null;
        var nm = (typeof CARD_DROP_ALIAS !== 'undefined' && CARD_DROP_ALIAS[mi.n]) || mi.n;
        return cardDexTier(nm) >= 3 ? mi : null;
    }

    
    
    function catDone(id) {
        if (!id || typeof EQUIP_ITEM_CAT === 'undefined' || typeof equipCatComplete !== 'function') return false;
        var ck = EQUIP_ITEM_CAT[id];
        try { return !!ck && equipCatComplete(ck); } catch (e) { return false; }
    }
    var _gainId = null;   

    
    
    
    
    
    
    
    var NON_KILL_OK = false;   
    function nonKillAncOk() {
        if (!NON_KILL_OK) return false;
        if (typeof _lootMobInfo !== 'undefined' && _lootMobInfo) return false;
        return catDone(_gainId);
    }

    if (typeof window.gainItem === 'function' && !window.gainItem.__afkAncDrop) {
        var _origGain = window.gainItem;
        window.gainItem = function (id) {
            var prev = _gainId;
            _gainId = id;
            try { return _origGain.apply(this, arguments); } finally { _gainId = prev; }
        };
        window.gainItem.__afkAncDrop = true;
    }

    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    var _watch = null;   
    var _carry = [];     

    function isGear(id) {
        if (typeof DB === 'undefined' || !DB.items) return false;
        var d = DB.items[id];
        return !!d && (d.type === 'wpn' || d.type === 'arm' || d.type === 'acc');
    }
    
    function snapStacks(id) {
        var m = {}, i, it;
        try {
            var inv = (typeof player !== 'undefined' && player && player.inv) || [];
            for (i = 0; i < inv.length; i++) { it = inv[i]; if (it && it.id === id && it.uid != null) m[it.uid] = { cnt: it.cnt || 1, anc: it.anc || false }; }
        } catch (e) {}
        try {
            var w = (typeof loadWarehouse === 'function') ? loadWarehouse() : null;
            var wi = (w && w.items) || [];
            
            for (i = 0; i < wi.length; i++) { it = wi[i]; if (it && it.id === id && it.uid != null) m['w:' + it.uid] = { cnt: it.cnt || 1, anc: it.anc || false }; }
        } catch (e) {}
        return m;
    }
    
    
    
    if (typeof window.consumeMaterialById === 'function' && !window.consumeMaterialById.__afkAncDrop) {
        var _origConsume = window.consumeMaterialById;
        window.consumeMaterialById = function (id) {
            if (!_watch || !enabled() || _watch.indexOf(id) < 0) return _origConsume.apply(this, arguments);
            var before = snapStacks(id);
            var ret = _origConsume.apply(this, arguments);
            try {
                var after = snapStacks(id);
                for (var k in before) {
                    var b = before[k], a = after[k];
                    var gone = b.cnt - (a ? a.cnt : 0);
                    if (gone <= 0 || !b.anc) continue;
                    for (var i = 0; i < gone; i++) _carry.push(b.anc);
                }
            } catch (e) {}
            return ret;
        };
        window.consumeMaterialById.__afkAncDrop = true;
    }
    
    function collectWatch(rc, out, depth) {
        if (!rc || !rc.req || depth > 24) return;   
        for (var i = 0; i < rc.req.length; i++) {
            var q = rc.req[i];
            if (!q || !q.id) continue;
            if (q.cnt === 1 && isGear(q.id) && out.indexOf(q.id) < 0) out.push(q.id);   
            var sub = (typeof RECIPE_BY_RESULT !== 'undefined' && RECIPE_BY_RESULT) ? RECIPE_BY_RESULT[q.id] : null;
            if (sub) collectWatch(sub, out, depth + 1);   
        }
    }
    if (typeof window.doCraft === 'function' && !window.doCraft.__afkAncDrop) {
        var _origCraft = window.doCraft;
        window.doCraft = function (npcId, recipeIdx) {
            if (!enabled() || typeof CRAFT_RECIPES === 'undefined') return _origCraft.apply(this, arguments);
            var prevW = _watch, prevC = _carry;
            try {
                var rc = CRAFT_RECIPES[npcId] && CRAFT_RECIPES[npcId][recipeIdx];
                var ids = [];
                try { if (typeof RECIPE_BY_RESULT === 'undefined' || !RECIPE_BY_RESULT) buildRecipeIndex(); } catch (e) {}
                collectWatch(rc, ids, 0);
                _watch = ids; _carry = [];
                return _origCraft.apply(this, arguments);
            } finally { _watch = prevW; _carry = prevC; }
        };
        window.doCraft.__afkAncDrop = true;
    }

    var _origRoll = window.rollAffixesNew;
    window.rollAffixesNew = function (baseChance) {
        var r = _origRoll.apply(this, arguments);
        try {
            
            
            
            
            if (enabled() && r && _watch && _carry.length) { r.anc = _carry.shift(); return r; }
            
            var _gd = _gainId && DB.items[_gainId];
            if (r && typeof _lootMobInfo !== 'undefined' && _lootMobInfo && !(_gd && (_gd.relic || _gd.legend))) { r.anc = false; r.attr = false; return r; }
            if (enabled() && r && !r.anc && (goldCardMob() || nonKillAncOk())) {   
                var p = Number(baseChance);
                if (!Number.isFinite(p)) p = 0.01;             
                p = Math.max(0, Math.min(1, p));
                if (p > 0 && lootRng('ancq') < p) r.anc = pickTier(lootRng('anct'));
            }
        } catch (e) {   }
        return r;
    };
    window.rollAffixesNew.__afkAncDrop = true;

    
    if (typeof window.renderCardBook === 'function') {
        var _origBook = window.renderCardBook;
        window.renderCardBook = function () {
            var ret = _origBook.apply(this, arguments);
            if (enabled()) {
                try {
                    var host = document.getElementById('card-book-body');
                    var head = host && host.firstElementChild;
                    if (head && !host.querySelector('.afk-ancdrop-note')) {
                        head.insertAdjacentHTML('afterend',
                            '<div class="afk-ancdrop-note c-ancient text-sm mb-3">收集到金卡的怪，掉落的遺物、傳說裝備有機會帶遠古系詞綴（一般裝備打怪只會帶祝福）。</div>');
                    }
                } catch (e) {   }
            }
            return ret;
        };
    }

    
    if (typeof window.renderEquipBook === 'function') {
        var _origEqBook = window.renderEquipBook;
        window.renderEquipBook = function () {
            var ret = _origEqBook.apply(this, arguments);
            if (enabled()) {
                try {
                    var host = document.getElementById('equip-book-body');
                    var head = host && host.firstElementChild;
                    var done = typeof _equipBookCat !== 'undefined' && typeof equipCatComplete === 'function' && equipCatComplete(_equipBookCat);
                    if (head && !host.querySelector('.afk-ancdrop-eqnote')) {
                        head.insertAdjacentHTML('afterend', '<div class="afk-ancdrop-eqnote c-ancient text-sm mb-3">'
                            + (done ? '已收集完成：製作或兌換到的這類裝備，有機會是遠古系。' : '收集完成後，製作或兌換到的這類裝備有機會是遠古系。') + '</div>');
                    }
                } catch (e) {   }
            }
            return ret;
        };
    }

    
    if (typeof window.craftActionHtml === 'function' && !window.craftActionHtml.__afkAncDrop) {
        var _origAct = window.craftActionHtml;
        window.craftActionHtml = function (npcId, idx) {
            var html = _origAct.apply(this, arguments);
            try {
                if (!enabled() || !NON_KILL_OK) return html;
                var rc = (typeof CRAFT_RECIPES !== 'undefined' && CRAFT_RECIPES[npcId]) ? CRAFT_RECIPES[npcId][idx] : null;
                if (rc && catDone(rc.result)) {
                    
                    html = html.replace(/^(\s*<div\b[^>]*>)/,
                        '$1<span class="c-ancient text-xs font-bold self-center" title="這個分類已收集完成，做出來有機會帶遠古系詞綴">✦遠古</span>');
                }
            } catch (e) {   }
            return html;
        };
        window.craftActionHtml.__afkAncDrop = true;
    }

    
    
    
    
    var ANC_TAG = '<span class="c-ancient text-xs font-bold" title="這個分類已收集完成，兌換到的有機會帶遠古系詞綴">✦遠古</span>';
    var _trialIds = null;
    function trialRewardIds() {   
        if (_trialIds) return _trialIds;
        var out = [];
        try { for (var k in TRIAL_Q) (TRIAL_Q[k].rewards || []).forEach(function (id) { out.push(id); }); } catch (e) {}
        try { for (var c in TRIAL_50_CFG) (TRIAL_50_CFG[c].rewards || []).forEach(function (r) { out.push(r.id || r); }); } catch (e) {}
        return (_trialIds = out);
    }
    function markTrialRewards(html) {
        if (!enabled() || !NON_KILL_OK || typeof html !== 'string' || !html) return html;
        try {
            var names = {}, any = false;
            trialRewardIds().forEach(function (id) {
                var d = DB.items[id];
                if (d && d.n && !names[d.n] && catDone(id)) { names[d.n] = 1; any = true; }
            });
            if (!any) return html;
            for (var nm in names) {
                var b = '<b class="text-sky-300">' + nm + '</b>';
                if (html.indexOf(b) >= 0) html = html.split(b).join(b + ANC_TAG);
            }
            html = html.replace(/(獎勵：)([^<]+)(<\/div>)/g, function (m, head, list, tail) {
                return head + list.split('、').map(function (s) { return names[s] ? s + ANC_TAG : s; }).join('、') + tail;
            });
        } catch (e) {   }
        return html;
    }
    ['trialQHTML', 'build50TrialHTML'].forEach(function (fn) {
        if (typeof window[fn] !== 'function' || window[fn].__afkAncDrop) return;
        var o = window[fn];
        window[fn] = function () { return markTrialRewards(o.apply(this, arguments)); };
        window[fn].__afkAncDrop = true;
    });
    
    
    if (typeof window.renderAllyQuestManager === 'function' && !window.renderAllyQuestManager.__afkAncDrop) {
        var _origAllyQ = window.renderAllyQuestManager;
        window.renderAllyQuestManager = function (div) {
            var ret = _origAllyQ.apply(this, arguments);
            try {
                if (div && div.innerHTML) {
                    var next = markTrialRewards(div.innerHTML);
                    if (next !== div.innerHTML) div.innerHTML = next;
                }
            } catch (e) {   }
            return ret;
        };
        window.renderAllyQuestManager.__afkAncDrop = true;
    }

    console.log('[AFK-ancdrop] hooks OK — 金卡怪掉落可帶遠古系詞綴（只能打怪取得）。');
})();

}catch(e){try{console.error("[pack] afk-ancdrop.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    var AFFIX_CHANCE = 0.5;   
    var ANC_TIERS = [true, 'eternal', 'immortal', 'primordial'];   
    var ATTR_ELES = ['fr', 'wa', 'wi', 'ea'];   
    var ATTR_TIERS = 5;

    if (window.AFK_TOGGLES) AFK_TOGGLES.register({
        id: 'relicaffix', name: '重複遺物帶詞綴', group: '遊戲玩法', def: true,
        desc: '已經收錄進遺物收集冊的遺物，之後再打到的每一件都有機會帶祝福、遠古系或屬性（屬性只出現在武器遺物）'
    });

    function enabled() { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicaffix'); }

    
    var _dupRelic = false;

    function pick(arr, r) { return arr[Math.min(arr.length - 1, Math.floor(r * arr.length))]; }

    window.__afkRelicAffix = function (d, id) {
        if (!enabled() || !_dupRelic) return null;
        if (typeof window.__afkKillLoot === 'function' && !window.__afkKillLoot()) return null;   
        if (!d || !d.relic) return null;
        if (d.type !== 'wpn' && d.type !== 'arm' && d.type !== 'acc') return null;   
        if (d.isArrow) return null;   
        try {
            var out = { bless: false, anc: false, attr: false };
            if (lootRng('relicb') < AFFIX_CHANCE) out.bless = true;
            if (lootRng('relica') < AFFIX_CHANCE) out.anc = pick(ANC_TIERS, lootRng('relicat'));
            
            if (d.type === 'wpn' && lootRng('relicx') < AFFIX_CHANCE) {
                out.attr = pick(ATTR_ELES, lootRng('relicxe')) + (1 + Math.min(ATTR_TIERS - 1, Math.floor(lootRng('relicxt') * ATTR_TIERS)));
            }
            return out;
        } catch (e) { return null; }   
    };

    
    
    
    var missing = ['gainItem', 'relicDexHas', 'lootRng'].filter(function (n) { return typeof window[n] !== 'function'; });
    if (missing.length) {
        console.warn('[AFK-relicaffix] 缺少核心函式（' + missing.join(',') + '），重複遺物詞綴停用（遊戲照常運作）。');
        delete window.__afkRelicAffix;
        return;
    }

    
    
    if (!window.gainItem.__afkRelicAffix) {
        var _origGain = window.gainItem;
        window.gainItem = function (id) {
            var prev = _dupRelic;
            try {
                var d = DB.items[id];
                _dupRelic = !!(d && d.relic && relicDexHas(id));
            } catch (e) { _dupRelic = false; }
            try { return _origGain.apply(this, arguments); } finally { _dupRelic = prev; }
        };
        window.gainItem.__afkRelicAffix = true;
    }

    
    if (typeof window.renderRelicBook === 'function' && !window.renderRelicBook.__afkRelicAffix) {
        var _origBook = window.renderRelicBook;
        window.renderRelicBook = function () {
            var ret = _origBook.apply(this, arguments);
            if (enabled()) {
                try {
                    var host = document.getElementById('relic-book-body');
                    var head = host && host.firstElementChild;
                    if (head && !host.querySelector('.afk-relicaffix-note')) {
                        head.insertAdjacentHTML('afterend',
                            '<div class="afk-relicaffix-note c-relic text-sm mb-3">已收錄的遺物再打到，有機會帶祝福、遠古系或屬性。</div>');
                    }
                } catch (e) {   }
            }
            return ret;
        };
        window.renderRelicBook.__afkRelicAffix = true;
    }

    console.log('[AFK-relicaffix] hooks OK — 已收錄的遺物再取得時可帶祝福／遠古系／屬性詞綴。');
})();

}catch(e){try{console.error("[pack] afk-relicaffix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  var DIA_PER_RELIC = 3;   
  var diaOf = function (id) { try { return window.__afkRelicSell ? window.__afkRelicSell.price(id) : DIA_PER_RELIC; } catch (e) { return DIA_PER_RELIC; } };
  var KEEP_PER_ID = 1;     

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'relicbatch', name: '遺物整理', group: '遊戲介面', def: true,
      desc: '重複的遺物一次清掉，可以賣金幣或回收換龍鑽；每個遺物一定會留最好的一件'
    });
  }
  function on() {
    try { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled('relicbatch'); } catch (e) { return true; }
  }

  
  
  function P() { return (typeof player !== 'undefined') ? player : null; }
  function ITEMS() { try { return DB.items; } catch (e) { return null; } }
  function loaded() { var p = P(); return !!(p && p.cls); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  
  
  function baseIdOf(id) { return String(id || '').split('~')[0]; }
  function isRelicId(id) {
    try { var d = ITEMS()[id], b = ITEMS()[baseIdOf(id)]; if (d && b && (d.noSell || b.noSell)) return false; return !!(d && b && typeof isRelic === 'function' && isRelic(b)); } catch (e) { return false; }   
  }
  function plusInfo(id) {
    var m = /~r(\d{1,2})(?:~((?:relic_|wpn_)[a-z0-9_]+))?(?:~a(\d))?(?:~e(\d))?/.exec(String(id || ''));
    return m ? { n: +m[1], fx: !!m[2], asc: m[3] != null ? +m[3] : null, evo: m[4] != null ? +m[4] : null } : null;
  }
  function fullNameHtml(it) {
    try {
      var h = getItemFullName(it);
      return String(h).replace(/\s*\(\d+\)\s*(<\/[^>]+>)?\s*$/, '$1');   
    } catch (e) {}
    try { return esc(ITEMS()[it.id].n); } catch (e) { return esc(it.id); }
  }
  function iconOf(d) { try { return getIconUrl(d); } catch (e) { return (d && d.img) || ''; } }

  
  function affixScore(it) {
    var s = 0;
    if (it.bless === true) s++;
    if (it.anc) s++;
    if (it.attr) s++;
    var pi = plusInfo(it.id);   
    if (pi) s += 10 * pi.n + (pi.fx ? 5 : 0) + (pi.asc != null ? 200 + 20 * pi.asc : 0) + (pi.evo != null ? 300 : 0);
    return s;
  }
  function variantKey(it) {
    return (it.id && it.id.indexOf('~') > 0 ? it.id + '#' : '') + (it.bless === true ? 'B' : '') + '|' + (it.anc || '') + '|' + (it.attr || '') + '|' + (Math.floor(Number(it.en) || 0));
  }
  function affixPills(it) {
    var out = '';
    if (it.bless === true) out += '<i class="rb-pill rb-pill-bless">祝福</i>';
    if (it.anc) out += '<i class="rb-pill rb-pill-anc">遠古系</i>';
    if (it.attr) out += '<i class="rb-pill rb-pill-attr">屬性</i>';
    return out;
  }
  function sellPriceOf(it) { try { return Math.max(0, Math.floor(getSellPrice(it) || 0)); } catch (e) { return 0; } }
  function entryCnt(it) {
    var n = Math.floor(Number(it && it.cnt));
    return (isFinite(n) && n >= 1) ? n : 1;
  }

  function warehouseItems() {
    try {
      if (typeof loadWarehouse !== 'function') return [];
      var w = loadWarehouse();
      return (w && Array.isArray(w.items)) ? w.items : [];
    } catch (e) { return []; }
  }

  
  function diaReady() {
    return typeof window.pandoraGetSharedDiamonds === 'function' && typeof window.pandoraAdjustSharedDiamonds === 'function';
  }
  function diaBalance() {
    if (!diaReady()) return 0;
    var n = Number(window.pandoraGetSharedDiamonds());
    return isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  }
  function diaAdjust(delta) {
    if (!diaReady()) return { ok: false, error: '龍之鑽石系統未就緒。' };
    var r = window.pandoraAdjustSharedDiamonds(delta) || {};
    if (r.ok) return { ok: true };
    return { ok: false, error: r.error || (r.busy ? '共用資料忙碌中，請稍後再試。' : '龍之鑽石異動失敗。') };
  }
  
  function persistOk() {
    try { return typeof saveGame === 'function' && saveGame() === true; }
    catch (e) { console.warn('[AFK-relicbatch] saveGame failed', e); return false; }
  }

  
  var groups = [];      
  var sel = Object.create(null);   
  
  var KEEPN_KEY = 'afk.relicbatch.keepN';
  var keepN = 0;
  try { keepN = Math.max(0, Math.min(999, parseInt(localStorage.getItem(KEEPN_KEY), 10) || 0)); } catch (e) {}
  var filter = 'avail';
  var search = '';

  function scan() {
    var p = P(), items = ITEMS();
    groups = [];
    if (!p || !items) return;
    var byId = Object.create(null);

    function add(it, source) {
      if (!it || !it.id || !isRelicId(it.id)) return;
      if (it.lock) { (byId[baseIdOf(it.id)] = byId[baseIdOf(it.id)] || newGroup(baseIdOf(it.id))).locked += entryCnt(it); return; }   
      var gid = baseIdOf(it.id), g = byId[gid] = byId[gid] || newGroup(gid);
      var k = variantKey(it);
      var v = g.vmap[k];
      if (!v) {
        v = g.vmap[k] = { key: k, sample: it, cnt: 0, inv: 0, wh: 0, score: affixScore(it), gold: sellPriceOf(it), plus: String(it.id).indexOf('~') > 0 };
        g.variants.push(v);
      }
      var n = entryCnt(it);
      v.cnt += n;
      if (source === 'warehouse') v.wh += n; else v.inv += n;
      g.total += n;
    }
    function newGroup(id) {
      var d = items[id];
      return { id: id, def: d, name: (d && d.n) || id, icon: iconOf(d), total: 0, locked: 0, vmap: Object.create(null), variants: [], keepKey: null, expanded: false };
    }

    (Array.isArray(p.inv) ? p.inv : []).forEach(function (it) { add(it, 'inventory'); });
    warehouseItems().forEach(function (it) { add(it, 'warehouse'); });

    for (var id in byId) {
      var g = byId[id];
      if (!g.total) continue;                         
      g.variants.sort(function (a, b) {               
        return (b.score - a.score) || (b.gold - a.gold) || (a.key < b.key ? -1 : 1);
      });
      
      var baseV = g.variants.filter(function (v) { return !v.plus; });
      g.keepKey = baseV.length ? baseV[0].key : null;
      g.variants.forEach(function (v) { v.avail = v.cnt - (v.key === g.keepKey ? KEEP_PER_ID : 0); });
      g.availTotal = g.variants.reduce(function (s, v) { return s + Math.max(0, v.avail); }, 0);
      delete g.vmap;
      groups.push(g);
    }
    groups.sort(function (a, b) { return (b.availTotal - a.availTotal) || (a.name < b.name ? -1 : 1); });
  }

  function rowKey(gid, vkey) { return gid + '::' + vkey; }
  function visibleGroups() {
    var q = search.trim();
    return groups.filter(function (g) {
      if (q && String(g.name).indexOf(q) < 0) return false;
      if (filter === 'all') return true;
      if (filter === 'avail') return g.availTotal > 0;
      if (filter === 'plain') return g.variants.some(function (v) { return v.score === 0 && v.avail > 0; });
      if (filter === 'affix') return g.variants.some(function (v) { return v.score > 0 && v.avail > 0; });
      return true;
    });
  }
  function selectableRows(g) {
    return g.variants.filter(function (v) { return v.avail > 0; });
  }
  
  function qtyOf(g, v) {
    if (!(v.avail > 0)) return 0;
    var q = sel[rowKey(g.id, v.key)];
    if (!q) return 0;
    if (q === true) return v.avail;
    q = Math.floor(Number(q) || 0);
    return Math.max(0, Math.min(v.avail, q));
  }
  
  function pickRows(pick) {
    visibleGroups().forEach(function (g) {
      var left = keepN;
      selectableRows(g).forEach(function (v) {   
        if (!pick(v)) return;
        var skip = Math.min(left, v.avail);
        left -= skip;
        var q = v.avail - skip;
        var k = rowKey(g.id, v.key);
        if (q > 0) sel[k] = q; else delete sel[k];
      });
    });
  }
  function selTotals() {
    var n = 0, gold = 0, dia = 0, plus = 0;
    groups.forEach(function (g) {
      g.variants.forEach(function (v) {
        var q = qtyOf(g, v);
        if (q > 0) { n += q; gold += q * v.gold; dia += q * diaOf(v.sample && v.sample.id); if (v.plus) plus += q; }
      });
    });
    return { n: n, gold: gold, dia: dia, plus: plus };
  }

  
  var layer = null, searchTimer = null;

  function build() {
    var m = document.createElement('div');
    m.id = 'rb-modal';
    m.innerHTML =
      '<div class="rb-box">' +
        '<div class="rb-head">' +
          '<div class="rb-title">🏺 遺物整理</div>' +
          '<div class="rb-bal" id="rb-bal"></div>' +
          '<button id="rb-x" class="rb-x" type="button" aria-label="關閉">✕</button>' +
        '</div>' +
        '<div class="rb-tools">' +
          '<input id="rb-search" class="rb-search" type="search" placeholder="搜尋遺物名稱…" autocomplete="off">' +
          '<div class="rb-chips" id="rb-chips">' +
            '<button class="rb-chip is-on" data-f="avail" type="button">可整理</button>' +
            '<button class="rb-chip" data-f="plain" type="button">白板</button>' +
            '<button class="rb-chip" data-f="affix" type="button">有詞綴</button>' +
            '<button class="rb-chip" data-f="all" type="button">全部</button>' +
          '</div>' +
        '</div>' +
        '<div class="rb-note">每個遺物會自動留最好的 1 件（未強化的），標「保留」的那列不會被清掉。強化過的（+N、昇華）可以賣，但「全選」不會勾到，要自己點。選取後可以用 －／＋ 調整這一列要整理幾件。</div>' +
        '<div class="rb-acts">' +
          '<button id="rb-all" class="rb-mini" type="button">全選</button>' +
          '<button id="rb-plain" class="rb-mini" type="button">只選白板</button>' +
          '<button id="rb-none" class="rb-mini" type="button">取消選取</button>' +
          '<label class="rb-keepn" title="按「全選」「只選白板」時，每種遺物除了自動保留的那 1 件，再從最好的開始多留這麼多件">' +
            '每種多留 <input id="rb-keepn" class="rb-num" type="number" min="0" max="999" step="1" inputmode="numeric" value="' + keepN + '"> 件' +
          '</label>' +
        '</div>' +
        '<div id="rb-list" class="rb-list"></div>' +
        '<div class="rb-foot">' +
          '<div class="rb-sum" id="rb-sum"></div>' +
          '<div class="rb-btns">' +
            '<button id="rb-sell" class="rb-go rb-go-gold" type="button" disabled>賣出換金幣</button>' +
            '<button id="rb-dia" class="rb-go rb-go-dia" type="button" disabled>回收換龍鑽</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    document.getElementById('rb-x').addEventListener('click', close);
    document.getElementById('rb-sell').addEventListener('click', function () { runAction('gold'); });
    document.getElementById('rb-dia').addEventListener('click', function () { runAction('dia'); });

    document.getElementById('rb-all').addEventListener('click', function () {
      pickRows(function (v) { return !v.plus; });   
      render();
    });
    document.getElementById('rb-plain').addEventListener('click', function () {
      sel = Object.create(null);
      pickRows(function (v) { return v.score === 0 && !v.plus; });
      render();
    });
    var kn = document.getElementById('rb-keepn');
    kn.addEventListener('change', function () {
      keepN = Math.max(0, Math.min(999, Math.floor(Number(kn.value) || 0)));
      kn.value = keepN;
      try { localStorage.setItem(KEEPN_KEY, String(keepN)); } catch (e) {}
    });
    document.getElementById('rb-none').addEventListener('click', function () { sel = Object.create(null); render(); });

    document.getElementById('rb-chips').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.rb-chip') : null;
      if (!b) return;
      filter = b.dataset.f;
      render();
    });

    var s = document.getElementById('rb-search');
    s.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        search = s.value || '';
        var lv = document.getElementById('rb-list'); if (lv) lv.scrollTop = 0;
        render();
      }, 150);
    });

    
    document.getElementById('rb-list').addEventListener('click', function (e) {
      var head = e.target.closest ? e.target.closest('.rb-g-head') : null;
      if (head) {
        var g0 = groups.filter(function (x) { return x.id === head.dataset.id; })[0];
        if (g0) { g0.expanded = !g0.expanded; render(); }
        return;
      }
      var row = e.target.closest ? e.target.closest('.rb-v[data-k]') : null;
      if (!row) return;
      var k = row.dataset.k;
      var qb = e.target.closest('[data-q]');
      if (qb || e.target.closest('.rb-q')) {   
        if (!qb) return;
        var av = Number(row.dataset.av) || 0;
        var cur = sel[k] === true ? av : Math.floor(Number(sel[k]) || 0);
        var op = qb.dataset.q;
        var nq = op === 'all' ? av : op === '+' ? cur + 1 : cur - 1;
        nq = Math.max(1, Math.min(av, nq));
        sel[k] = nq;
        render();
        return;
      }
      if (sel[k]) delete sel[k]; else sel[k] = true;
      render();
    });
    
    document.getElementById('rb-list').addEventListener('change', function (e) {
      var inp = e.target;
      if (!inp || !inp.classList || !inp.classList.contains('rb-qin')) return;
      var row = inp.closest('.rb-v[data-k]');
      if (!row) return;
      var av = Number(row.dataset.av) || 0;
      var nq = Math.floor(Number(inp.value) || 0);
      if (nq <= 0) delete sel[row.dataset.k];
      else sel[row.dataset.k] = Math.min(av, nq);
      render();
    });
    document.getElementById('rb-list').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target && e.target.classList && e.target.classList.contains('rb-qin')) e.target.blur();
    });
  }

  function render() {
    var host = document.getElementById('rb-list');
    if (!host) return;
    var chips = document.querySelectorAll('#rb-chips .rb-chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('is-on', chips[i].dataset.f === filter);

    var vis = visibleGroups();
    if (!vis.length) {
      host.innerHTML = '<div class="rb-empty">' +
        (groups.length ? '沒有符合的遺物。' : '背包和倉庫裡沒有可整理的遺物。') + '</div>';
    } else {
      host.innerHTML = vis.map(renderGroup).join('');
    }

    var t = selTotals();
    var sum = document.getElementById('rb-sum');
    if (sum) {
      sum.innerHTML = t.n
        ? '已選 <b>' + t.n + '</b> 件　<span class="rb-gold">💰 ' + t.gold.toLocaleString() + '</span>　<span class="rb-dia">🔷 ' + t.dia + '</span>'
        : '<span class="rb-dim">點一列來選取</span>';
    }
    var bd = document.getElementById('rb-dia'), bs = document.getElementById('rb-sell');
    if (bs) bs.disabled = !t.n;
    if (bd) { bd.disabled = !t.n; bd.style.display = diaReady() ? '' : 'none'; }
    var bal = document.getElementById('rb-bal');
    if (bal) bal.innerHTML = diaReady() ? '🔷 <b>' + diaBalance().toLocaleString() + '</b>' : '';
  }

  function renderGroup(g) {
    var picked = selectableRows(g).reduce(function (s, v) { return s + qtyOf(g, v); }, 0);
    var head =
      '<div class="rb-g-head' + (g.expanded ? ' is-open' : '') + '" data-id="' + esc(g.id) + '">' +
        '<img class="rb-ico" src="' + esc(g.icon) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="rb-g-main">' +
          '<div class="rb-g-name">' + esc(g.name) + '</div>' +
          '<div class="rb-g-sub">共 ' + g.total + ' 件' +
            (g.availTotal ? '　可整理 <b>' + g.availTotal + '</b>' : '　<span class="rb-dim">只有保留的那件</span>') +
            (g.locked ? '　<span class="rb-lockdim">🔒 ' + g.locked + '</span>' : '') +
          '</div>' +
        '</div>' +
        (picked ? '<span class="rb-count">已選 ' + picked + '</span>' : '') +
        '<span class="rb-caret">' + (g.expanded ? '▾' : '▸') + '</span>' +
      '</div>';
    if (!g.expanded) return '<div class="rb-g">' + head + '</div>';

    var rows = g.variants.map(function (v) {
      var keep = (v.key === g.keepKey);
      var k = rowKey(g.id, v.key);
      var q = qtyOf(g, v);
      var isSel = q > 0;
      var srcTxt = [];
      if (v.inv) srcTxt.push('背包 ' + v.inv);
      if (v.wh) srcTxt.push('倉庫 ' + v.wh);
      return '<div class="rb-v' + (isSel ? ' is-sel' : '') + (v.avail > 0 ? '' : ' is-keep') + '"' +
             (v.avail > 0 ? ' data-k="' + esc(k) + '" data-av="' + v.avail + '"' : '') + '>' +
        '<span class="rb-ck' + (isSel ? ' on' : '') + '">' + (v.avail > 0 ? (isSel ? '✓' : '') : '🔒') + '</span>' +
        '<span class="rb-v-name">' + fullNameHtml(v.sample) + affixPills(v.sample) + '</span>' +
        '<span class="rb-v-src">' + esc(srcTxt.join('・')) + '</span>' +
        (isSel && v.avail > 1
          ? '<span class="rb-q">' +
              '<button class="rb-qb" type="button" data-q="-"' + (q <= 1 ? ' disabled' : '') + '>－</button>' +
              '<input class="rb-qin rb-num" type="number" min="1" max="' + v.avail + '" step="1" inputmode="numeric" value="' + q + '">' +
              '<button class="rb-qb" type="button" data-q="+"' + (q >= v.avail ? ' disabled' : '') + '>＋</button>' +
              '<button class="rb-qb rb-qall" type="button" data-q="all"' + (q >= v.avail ? ' disabled' : '') + '>全部</button>' +
            '</span>'
          : '') +
        '<span class="rb-v-n">' +
          (keep && v.cnt > v.avail ? '<i class="rb-pill rb-pill-keep">保留 1</i>' : '') +
          (v.avail > 0 ? (isSel && v.avail > 1 ? '/ ' : '') + '<b>' + v.avail + '</b> 件' : '') +
        '</span>' +
        
        (v.avail > 0
          ? '<span class="rb-v-price"><i class="rb-gold">💰 ' + (v.gold * (q || v.avail)).toLocaleString() + '</i>' +
            (diaReady() ? '<i class="rb-dia">🔷 ' + ((q || v.avail) * diaOf(v.sample && v.sample.id)) + '</i>' : '') + '</span>'
          : '<span class="rb-v-price"></span>') +
      '</div>';
    }).join('');
    return '<div class="rb-g is-open">' + head + '<div class="rb-vs">' + rows + '</div></div>';
  }

  
  
  function consumeSelected() {
    var p = P();
    if (!p || !Array.isArray(p.inv)) return { ok: false, error: '角色資料尚未就緒。' };

    var want = Object.create(null);   
    var goldSum = 0, takenTotal = 0;
    groups.forEach(function (g) {
      g.variants.forEach(function (v) {
        var q = qtyOf(g, v);
        if (q > 0) want[rowKey(g.id, v.key)] = q;
      });
    });

    var invSnap = p.inv.map(function (it) { return it; });
    var invCnt = p.inv.map(entryCnt);
    var whBefore = null;

    
    var removeInv = [];
    for (var i = 0; i < p.inv.length; i++) {
      var it = p.inv[i];
      if (!it || it.lock || !isRelicId(it.id)) continue;
      var k = rowKey(baseIdOf(it.id), variantKey(it));
      if (!want[k]) continue;
      var take = Math.min(entryCnt(it), want[k]);
      if (take <= 0) continue;
      want[k] -= take; takenTotal += take; goldSum += take * sellPriceOf(it);
      var left = entryCnt(it) - take;
      if (left <= 0) removeInv.push(it); else it.cnt = left;
    }
    if (removeInv.length) p.inv = p.inv.filter(function (x) { return removeInv.indexOf(x) < 0; });

    
    var needWh = false;
    for (var kk in want) { if (want[kk] > 0) { needWh = true; break; } }
    if (needWh) {
      var w = null;
      try { w = (typeof loadWarehouse === 'function') ? loadWarehouse() : null; } catch (e) {}
      if (!w || !Array.isArray(w.items)) { restoreInv(); return { ok: false, error: '讀不到倉庫資料，請重開視窗再試。' }; }
      whBefore = JSON.parse(JSON.stringify(w));
      var removeWh = [];
      for (var j = 0; j < w.items.length; j++) {
        var wi = w.items[j];
        if (!wi || wi.lock || !isRelicId(wi.id)) continue;
        var wk = rowKey(baseIdOf(wi.id), variantKey(wi));
        if (!want[wk]) continue;
        var wtake = Math.min(entryCnt(wi), want[wk]);
        if (wtake <= 0) continue;
        want[wk] -= wtake; takenTotal += wtake; goldSum += wtake * sellPriceOf(wi);
        var wleft = entryCnt(wi) - wtake;
        if (wleft <= 0) removeWh.push(wi); else wi.cnt = wleft;
      }
      if (removeWh.length) w.items = w.items.filter(function (x) { return removeWh.indexOf(x) < 0; });
      var okw = false;
      try { okw = (typeof saveWarehouse === 'function') && saveWarehouse(w) !== false; } catch (e) { okw = false; }
      if (!okw) { restoreInv(); return { ok: false, error: '倉庫寫入失敗，什麼都沒有變動。' }; }
    }

    function restoreInv() {
      p.inv = invSnap;
      for (var z = 0; z < invSnap.length; z++) invSnap[z].cnt = invCnt[z];
    }
    function restoreAll() {
      restoreInv();
      if (whBefore) {
        try { if (typeof loadWarehouse === 'function') loadWarehouse(); } catch (e) {}   
        try { if (typeof saveWarehouse === 'function') saveWarehouse(whBefore); } catch (e) {}
      }
    }
    return { ok: true, taken: takenTotal, gold: goldSum, restore: restoreAll };
  }

  function runAction(mode) {
    if (!loaded()) return;
    var t = selTotals();
    if (!t.n) return;
    if (mode === 'dia' && !diaReady()) return;

    var msg = mode === 'dia'
      ? '回收 ' + t.n + ' 件遺物，換 ' + t.dia + ' 顆龍之鑽石？'
      : '賣出 ' + t.n + ' 件遺物，換 ' + t.gold.toLocaleString() + ' 金幣？';
    if (t.plus) msg += '\n其中 ' + t.plus + ' 件是強化過的遺物（+N／第二詞綴／昇華）。';
    var go = function () { doAction(mode); };
    if (window.AFK_UI && typeof AFK_UI.confirm === 'function') {
      AFK_UI.confirm({ title: mode === 'dia' ? '回收換龍鑽' : '賣出換金幣', message: msg + '\n交出去就拿不回來。', okText: '確定', cancelText: '取消', danger: true, onOk: go });
    } else if (typeof confirm === 'function') {
      if (confirm(msg + ' 交出去就拿不回來。')) go();
    } else { go(); }
  }

  function doAction(mode) {
    var t = selTotals();
    var p = P();
    if (!p || !t.n) return;

    
    var diaGiven = 0;
    if (mode === 'dia') {
      var r = diaAdjust(t.dia);
      if (!r.ok) { toast(r.error || '龍之鑽石異動失敗。', true); return; }
      diaGiven = t.dia;
    }

    var res = consumeSelected();
    if (!res.ok) {
      if (diaGiven) diaAdjust(-diaGiven);
      toast(res.error || '整理失敗，什麼都沒有變動。', true);
      return;
    }

    var goldBefore = Math.max(0, Math.floor(Number(p.gold) || 0));
    if (mode === 'gold') p.gold = goldBefore + res.gold;

    if (!persistOk()) {   
      if (mode === 'gold') p.gold = goldBefore;
      res.restore();
      if (diaGiven) diaAdjust(-diaGiven);
      toast('存檔失敗，什麼都沒有變動。', true);
      return;
    }

    sel = Object.create(null);
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    toast(mode === 'dia'
      ? '整理了 ' + res.taken + ' 件遺物，獲得龍之鑽石 × ' + diaGiven + '。'
      : '整理了 ' + res.taken + ' 件遺物，獲得 ' + res.gold.toLocaleString() + ' 金幣。');
    scan();
    render();
  }

  function toast(text, bad) {
    try {
      if (typeof logSys === 'function') {
        logSys('<span class="' + (bad ? 'text-red-400' : 'text-amber-300') + '">' + esc(text) + '</span>');
        return;
      }
    } catch (e) {}
    try { console.log('[AFK-relicbatch] ' + text); } catch (e) {}
  }

  
  function open() {
    if (!on()) return;
    if (!loaded()) return;
    if (!document.getElementById('rb-modal')) { injectCss(); build(); }
    try { if (window.AFK_BANNER) AFK_BANNER.remeasure(); } catch (e) {}
    sel = Object.create(null); filter = 'avail'; search = '';
    var s = document.getElementById('rb-search'); if (s) s.value = '';
    var lv = document.getElementById('rb-list'); if (lv) lv.scrollTop = 0;
    scan();
    document.getElementById('rb-modal').style.display = 'flex';
    render();
    layer = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(doClose) : null;   
  }
  function close() { if (layer && window.AFK_UI) AFK_UI.closeLayer(layer); else doClose(); }
  function doClose() {
    layer = null;
    var m = document.getElementById('rb-modal');
    if (m) m.style.display = 'none';
  }

  
  function hookRelicBook() {
    if (typeof window.renderRelicBook !== 'function' || window.renderRelicBook.__afkRelicBatch) return false;
    var orig = window.renderRelicBook;
    window.renderRelicBook = function () {
      var ret = orig.apply(this, arguments);
      if (on()) {
        try {
          var host = document.getElementById('relic-book-body');
          if (host && !host.querySelector('#rb-open')) {
            var b = document.createElement('button');
            b.id = 'rb-open'; b.type = 'button'; b.className = 'rb-open';
            b.innerHTML = '🧹 整理重複遺物';
            b.addEventListener('click', open);
            host.insertBefore(b, host.firstChild);
          }
        } catch (e) {   }
      }
      return ret;
    };
    window.renderRelicBook.__afkRelicBatch = true;
    return true;
  }

  
  function injectAutoNav() {
    var panel = document.getElementById('tab-automation');
    if (!panel) return false;
    if (document.getElementById('m-afk-nav-relicbatch')) return true;
    var row = document.getElementById('m-afk-navrow');
    if (!row) {
      row = document.createElement('div');
      row.id = 'm-afk-navrow';
      row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">🔌 外掛</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-relicbatch'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px';
    b.textContent = '🏺 遺物整理';
    b.addEventListener('click', open);
    row.appendChild(b);
    return true;
  }

  
  function injectCss() {
    if (document.getElementById('rb-css')) return;
    var st = document.createElement('style');
    st.id = 'rb-css';
    st.textContent = [
       
      '.rb-open{display:block;width:100%;margin:0 0 12px;padding:9px 12px;border:1px solid #0e7490;border-radius:9px;',
      '  background:linear-gradient(135deg,#0b3b4f,#0e5a70);color:#a5f3fc;font-weight:800;font-size:14px;cursor:pointer;',
      '  font-family:inherit;transition:filter .12s;}',
      '.rb-open:hover{filter:brightness(1.18)}',
       
      '#rb-modal{position:fixed;inset:0;top:var(--orig-bar-h,0px);z-index:9700;background:rgba(2,6,23,.72);',
      '  display:none;align-items:center;justify-content:center;padding:14px;}',
      '.rb-box{width:min(720px,96vw);display:flex;flex-direction:column;',
      '  height:min(calc((100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .92),820px);',
      '  height:min(calc((100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px)) * .92),820px);',
      '  background:#0b1220;border:2px solid #0e7490;border-radius:14px;overflow:hidden;',
      '  box-shadow:0 22px 60px rgba(0,0,0,.75);color:#e2e8f0;font-family:inherit;}',
       
      '.rb-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:11px 14px;',
      '  border-bottom:1px solid #155e75;background:linear-gradient(to bottom,#0b2e40,#08222e);}',
      '.rb-title{flex:1;min-width:0;font-size:17px;font-weight:900;color:#38bdf8;',
      '  text-shadow:0 0 6px rgba(56,189,248,.55);letter-spacing:.02em;}',
      '.rb-bal{flex:0 0 auto;font-size:13px;color:#a5f3fc;}',
      '.rb-x{flex:0 0 auto;width:30px;height:30px;border:1px solid #475569;border-radius:7px;background:#1e293b;',
      '  color:#cbd5e1;font-size:14px;line-height:1;cursor:pointer;padding:0;font-family:inherit;}',
      '.rb-x:hover{background:#334155}',
       
      '.rb-tools{flex:0 0 auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px 8px;}',
      '.rb-search{flex:1;min-width:150px;box-sizing:border-box;background:#0f172a;border:1px solid #334155;',
      '  color:#e2e8f0;border-radius:8px;padding:8px 11px;font-size:15px;font-family:inherit;}',
      '.rb-search:focus{outline:none;border-color:#0e7490}',
      '.rb-chips{display:flex;gap:5px;flex-wrap:wrap}',
      '.rb-chip{padding:6px 11px;border:1px solid #334155;border-radius:999px;background:#0f172a;color:#94a3b8;',
      '  font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .12s;}',
      '.rb-chip:hover{border-color:#475569;color:#cbd5e1}',
      '.rb-chip.is-on{background:#0e7490;border-color:#22d3ee;color:#ecfeff}',
      '.rb-note{flex:0 0 auto;padding:0 14px 8px;font-size:12px;color:#7dd3fc;}',
      '.rb-acts{flex:0 0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 14px 9px;border-bottom:1px solid #1e293b;}',
      '.rb-mini{padding:5px 10px;border:1px solid #475569;border-radius:7px;background:#1e293b;color:#cbd5e1;',
      '  font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;}',
      '.rb-mini:hover{background:#334155}',
       
      '.rb-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:9px 10px;}',
      '.rb-empty{padding:44px 16px;text-align:center;color:#64748b;font-size:13px;}',
      '.rb-g{margin-bottom:6px;border:1px solid #1e293b;border-radius:10px;background:#0f172a;overflow:hidden;}',
      '.rb-g.is-open{border-color:#155e75}',
      '.rb-g-head{display:flex;align-items:center;gap:10px;padding:8px 10px;cursor:pointer;transition:background .12s;}',
      '.rb-g-head:hover{background:#14203a}',
      '.rb-ico{flex:0 0 auto;width:38px;height:38px;object-fit:contain;}',
      '.rb-g-main{flex:1;min-width:0}',
      '.rb-g-name{font-size:14px;font-weight:800;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.rb-g-sub{font-size:11.5px;color:#94a3b8;margin-top:1px}',
      '.rb-g-sub b{color:#e2e8f0}',
      '.rb-count{flex:0 0 auto;font-size:11px;font-weight:800;color:#0b1220;background:#22d3ee;border-radius:999px;padding:2px 8px;}',
      '.rb-caret{flex:0 0 auto;color:#64748b;font-size:13px;width:12px;text-align:center}',
      '.rb-vs{border-top:1px solid #1e293b;background:#0b1220;padding:4px}',
       
      '.rb-v{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:8px;cursor:pointer;',
      '  border:1px solid transparent;transition:background .1s,border-color .1s;}',
      '.rb-v:hover{background:#14203a}',
      '.rb-v.is-sel{background:#0c3a45;border-color:#22d3ee}',
      '.rb-v.is-keep{cursor:default;opacity:.62}',
      '.rb-v.is-keep:hover{background:transparent}',
      '.rb-ck{flex:0 0 auto;width:19px;height:19px;border:1px solid #475569;border-radius:5px;background:#0f172a;',
      '  display:flex;align-items:center;justify-content:center;font-size:12px;color:#0b1220;font-weight:900;}',
      '.rb-ck.on{background:#22d3ee;border-color:#22d3ee}',
      '.rb-v-name{flex:1;min-width:0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.rb-v-src{flex:0 0 auto;font-size:10.5px;color:#64748b;white-space:nowrap}',
      '.rb-v-n{flex:0 0 auto;font-size:11.5px;color:#94a3b8;white-space:nowrap}',
      '.rb-v-n b{color:#e2e8f0;font-size:12.5px}',
      '.rb-v-price{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:1px;font-size:10.5px;font-style:normal;min-width:66px}',
      '.rb-v-price i{font-style:normal}',
       
      '.rb-q{flex:0 0 auto;display:inline-flex;align-items:center;gap:3px;cursor:default}',
      '.rb-qb{min-width:24px;height:24px;padding:0 6px;border-radius:6px;border:1px solid #155e75;background:#0f2a36;',
      '  color:#a5f3fc;font-size:12px;font-weight:800;cursor:pointer;font-family:inherit;}',
      '.rb-qb:disabled{opacity:.35;cursor:default}',
      '.rb-qb:not(:disabled):hover{background:#164e63}',
      '.rb-num{width:46px;height:24px;padding:0 4px;border-radius:6px;border:1px solid #334155;background:#0b1220;',
      '  color:#f8fafc;font-size:12px;text-align:center;font-family:inherit;-moz-appearance:textfield;}',
      '.rb-num::-webkit-inner-spin-button,.rb-num::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}',
      '.rb-keepn{display:inline-flex;align-items:center;gap:4px;margin-left:auto;font-size:11.5px;color:#94a3b8;white-space:nowrap}',
      '.rb-gold{color:#fbbf24;font-style:normal}',
      '.rb-dia{color:#67e8f9;font-style:normal}',
      '.rb-dim{color:#64748b}',
      '.rb-lockdim{color:#94a3b8}',
       
      '.rb-pill{display:inline-block;margin-left:4px;padding:0 5px;border-radius:4px;font-size:9.5px;font-style:normal;',
      '  font-weight:800;line-height:15px;vertical-align:middle;}',
      '.rb-pill-bless{background:#1e3a8a;color:#bfdbfe}',
      '.rb-pill-anc{background:#4c1d95;color:#ddd6fe}',
      '.rb-pill-attr{background:#065f46;color:#a7f3d0}',
      '.rb-pill-keep{background:#334155;color:#e2e8f0;margin:0 5px 0 0}',
       
      '.rb-foot{flex:0 0 auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;',
      '  border-top:1px solid #155e75;background:#0a1729;}',
      '.rb-sum{flex:1;min-width:130px;font-size:13px;color:#cbd5e1}',
      '.rb-sum b{color:#f8fafc;font-size:15px}',
      '.rb-btns{display:flex;gap:8px}',
      '.rb-go{padding:9px 15px;border-radius:9px;border:1px solid;font-size:13.5px;font-weight:800;',
      '  cursor:pointer;font-family:inherit;transition:filter .12s;}',
      '.rb-go:disabled{opacity:.38;cursor:not-allowed}',
      '.rb-go:not(:disabled):hover{filter:brightness(1.16)}',
      '.rb-go-gold{border-color:#b45309;background:linear-gradient(135deg,#78350f,#b45309);color:#fef3c7}',
      '.rb-go-dia{border-color:#0891b2;background:linear-gradient(135deg,#0e5a70,#0891b2);color:#ecfeff}',
       
      '@media(max-width:760px){',
      '  #rb-modal{padding:0}',
      '  .rb-box{width:100vw;border-radius:0;border-left:0;border-right:0;',
      '    height:calc(100vh - var(--orig-bar-h,0px) - var(--m-nav-h,0px));',
      '    height:calc(100dvh - var(--orig-bar-h,0px) - var(--m-nav-h,0px));}',
      '  .rb-v-src{display:none}',
      '  .rb-v{flex-wrap:wrap}',
      '  .rb-q{order:9;flex-basis:100%;justify-content:flex-end;margin-top:2px}',
      '  .rb-title{font-size:16px}',
      '  .rb-go{flex:1;padding:11px 10px}',
      '  .rb-btns{width:100%}',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  
  function init() {
    if (typeof isRelic !== 'function' || typeof getSellPrice !== 'function' || !ITEMS()) {
      console.warn('[AFK-relicbatch] 缺少 isRelic / getSellPrice / DB，遺物整理停用（遊戲照常運作）。');
      return;
    }
    injectCss();
    var okBook = hookRelicBook();
    var tries = 0;
    var t = setInterval(function () {
      var okNav = injectAutoNav();
      if (okNav || ++tries > 40) clearInterval(t);
    }, 250);
    injectAutoNav();
    window.AFK_RELICBATCH = { open: open, close: close, groups: function () { scan(); return groups; } };
    console.log('[AFK-relicbatch] hooks OK — 遺物整理（賣金幣／回收換龍鑽 ' + DIA_PER_RELIC + ' 顆・每個遺物自動留 ' + KEEP_PER_ID + ' 件）'
      + (okBook ? '' : '・收集冊入口未掛上'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-relicbatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var MAX = 20;
  var NAME = { poison: '中毒', burn: '灼燒' };
  var apply = function (m, kind, dps, durSec, maxLayers, src) {
    if (!m || m._dead || !NAME[kind] || !(dps > 0)) return 0;
    var cap = Math.max(1, Math.min(MAX, Math.floor(Number(maxLayers) || 1)));
    var st = m._afkStack || (m._afkStack = {});
    var arr = st[kind] || (st[kind] = []);
    st[kind + 'Cap'] = Math.max(cap, st[kind + 'Cap'] || 0);   
    while (arr.length >= st[kind + 'Cap']) arr.shift();
    arr.push({ dps: Math.max(1, Math.floor(dps)), ticksLeft: Math.max(1, Math.round((Number(durSec) || 8) * 10)) });
    st[kind + 'Src'] = src || 'player';
    return arr.length;
  };
  var layers = function (m, kind) { return (m && m._afkStack && m._afkStack[kind]) ? m._afkStack[kind].length : 0; };
  var process = function (m, i) {
    var st = m && m._afkStack; if (!st) return false;
    var t = (typeof state !== 'undefined' && state) ? state.ticks : 0;
    for (var kind in NAME) {
      var arr = st[kind]; if (!arr || !arr.length) continue;
      var sum = 0;
      for (var k = arr.length - 1; k >= 0; k--) { arr[k].ticksLeft--; if (t % 10 === 0) sum += arr[k].dps; if (arr[k].ticksLeft <= 0) arr.splice(k, 1); }
      if (!arr.length) st[kind + 'Cap'] = 0;
      if (sum > 0) {
        if (typeof window.__afkDotCap === 'function') sum = window.__afkDotCap(m, sum);
        if (sum > 0) {
          if(window.AFK_CARD_COMBAT)sum=window.AFK_CARD_COMBAT.damage(window.AFK_CARD_COMBAT.sourceActor(st[kind + 'Src']),m,sum,{kind:'dot',dotCapped:true}); window.__dmgDot&&window.__dmgDot(m); m.curHp -= sum; m.justHit   = kind === 'burn' ? 'fire' : 'magic'; window.__dmgDot&&window.__dmgDot(m, kind, sum);  
          try { mobWake(m); } catch (e) {}
          try { if (typeof _dpsCreditDot === 'function') _dpsCreditDot(st[kind + 'Src'], sum); } catch (e) {}
          try { if (!state.ff) logCombat('<span class="' + getMobColor(m.lv) + '">' + m.n + '</span> 受到' + NAME[kind] + '傷害 ' + sum + ' 點（' + (arr.length || 1) + ' 層）。', 'dot'); } catch (e) {}
          if (m.curHp <= 0) { killMob(i); return true; }
        }
      }
    }
    return false;
  };
  if (typeof window.processMobStatusTick === 'function') {
    var oProc = window.processMobStatusTick;
    window.processMobStatusTick = function (m, i) {
      var dead = oProc.apply(this, arguments);
      if (dead) return dead;
      try { return process(m, i) || false; } catch (e) { return false; }
    };
  }
  window.__afkStackDot = { apply: apply, layers: layers, MAX: MAX };
  console.log('[AFK-stackdot] 已啟用：可疊層中毒／灼燒（上限 20 層）');
})();

}catch(e){try{console.error("[pack] afk-stackdot.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
