 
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
    AFK_SETTINGS.add({ label: '\ud83d\udd0b \u7701\u96fb\u6a21\u5f0f', onClick: openPanel });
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
        full: { label: '\u5b8c\u6574\u6548\u679c', noanim: false, nofx: false, norage: false, vfx: true, vfxnum: true, fps: 0 },
        smooth: { label: '\u6d41\u66a2\u986f\u793a', noanim: false, nofx: true, norage: true, vfx: false, vfxnum: true, fps: 60 },   
        low: { label: '\u6975\u7701\u96fb', noanim: true, nofx: true, norage: true, vfx: false, vfxnum: false, fps: 15 }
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
            { k: 'noanim', name: '\u95dc\u9589\u6230\u9b25\u52d5\u756b', desc: '\u602a\u7269/\u73a9\u5bb6/\u50ad\u5175/\u5bf5\u7269/\u53ec\u559a\u7684\u9010\u5e40\u52d5\u756b\u505c\u6b62\uff08\u50b7\u5bb3/\u6230\u9b25\u6578\u503c\u4e0d\u8b8a\uff09' },
            { k: 'nofx', name: '\u95dc\u9589\u5149\u6688\u8207\u6ffe\u93e1', desc: '\u88dd\u5099\u8207\u602a\u7269\u7684\u767c\u5149\u3001\u756b\u9762\u6ffe\u93e1\u7b49\u88dd\u98fe\u6548\u679c\u95dc\u9589' },
            { k: 'norage', name: '\u95dc\u9589\u982d\u76ee\u72c2\u66b4\u7d05\u5149', desc: '\u72c2\u66b4\u602a\u7269\u8eab\u4e0a\u6301\u7e8c\u7684\u7d05\u5149\u3001\u6c23\u7130\u8207\u5730\u9762\u7d05\u74b0\u95dc\u9589\uff08\u9032\u5165\u72c2\u66b4\u7684\u9583\u5149\u8207\u8a0a\u606f\u7167\u820a\uff09\uff1b\u5922\u57df\u93e1\u5361\u9813\u6642\u5efa\u8b70\u52fe\u9078' },
            { core: 'vfx', name: '\u95dc\u9589\u6230\u9b25\u7279\u6548', desc: '\u4e0d\u518d\u64ad\u653e\u6280\u80fd\u8207\u653b\u64ca\u7684\u7279\u6548\u52d5\u756b' },
            { core: 'vfxnum', name: '\u95dc\u9589\u50b7\u5bb3\u6578\u5b57', desc: '\u4e0d\u518d\u8df3\u51fa\u50b7\u5bb3/\u6cbb\u7642\u7684\u6d6e\u52d5\u6578\u5b57' },
            { core: 'bgm', name: '\u95dc\u9589\u80cc\u666f\u97f3\u6a02', desc: '\u540c\u904a\u6232\u4e2d\u97f3\u91cf\u5217\u7684\u97f3\u6a02\u958b\u95dc' },
            { core: 'sfx', name: '\u95dc\u9589\u97f3\u6548', desc: '\u540c\u904a\u6232\u4e2d\u97f3\u91cf\u5217\u7684\u97f3\u6548\u958b\u95dc' }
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
                + '<div style="font-weight:600;">\u756b\u9762\u5e40\u7387\u4e0a\u9650\uff08FPS\uff09</div>'
                + '<div style="font-size:13px;line-height:1.6;color:#94a3b8;margin:2px 0 8px;">\u52d5\u756b\u8207\u7279\u6548\u6bcf\u79d2\u53ea\u66f4\u65b0\u9019\u9ebc\u591a\u6b21\uff0c\u8d8a\u4f4e\u8d8a\u7701\u96fb\u3001\u52d5\u4f5c\u8d8a\u4e0d\u9023\u8cab\uff1b\u6230\u9b25\u8a08\u7b97\u3001\u639b\u6a5f\u901f\u5ea6\u4e0d\u53d7\u5f71\u97ff\u3002'
                + '\u9019\u53f0\u88dd\u7f6e\u7684\u87a2\u5e55\u7d04 ' + hzN + 'Hz' + (hzN <= 66 ? '\uff0c\u9078 60 \u4e0d\u6703\u6709\u5dee\u5225' : '') + '\u3002</div>'
                + '<div style="display:flex;gap:6px;">' + AFK_FPS.CAPS.map(function (c) {
                    var sel = c === curF;
                    return '<button type="button" data-psfps="' + c + '" class="btn" style="flex:1;min-height:38px;white-space:nowrap;padding:4px 6px;' + (sel ? 'background:#166534;border-color:#22c55e;color:#dcfce7;font-weight:700;' : '') + '">' + (c ? String(c) : '\u4e0d\u9650\u5236') + '</button>';
                }).join('') + '</div></div>';
        }
        var card = document.createElement('div');
        
        
        card.style.cssText = 'background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:14px;max-width:460px;width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6);';
        card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-labelledby', 'afk-ps-title');
        card.innerHTML = '<div style="padding:16px 18px;border-bottom:1px solid #1e293b;flex:0 0 auto;"><div id="afk-ps-title" style="font-size:18px;font-weight:700;">\ud83d\udd0b \u7701\u96fb\u6a21\u5f0f</div>'
            + '<div style="font-size:13px;line-height:1.6;color:#94a3b8;margin-top:5px;">\u5361\u9813\u6642\u5148\u9078\u300c\u6d41\u66a2\u986f\u793a\u300d\uff0c\u4ecd\u4e0d\u9806\u518d\u9078\u300c\u6975\u7701\u96fb\u300d\uff1b\u6230\u9b25\u6578\u503c\u7167\u5e38\u8a08\u7b97\u3002</div></div>'
            + '<div style="padding:12px 14px;flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;"><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">'
            + Object.keys(PRESETS).map(function (k) { return '<button class="btn" type="button" data-preset="' + k + '" style="flex:1;min-height:40px;">' + PRESETS[k].label + '</button>'; }).join('') + '</div>' + fpsRow + rows + '</div>'
            + '<div style="padding:12px 16px;border-top:1px solid #1e293b;text-align:right;flex:0 0 auto;"><button id="afk-ps-close" style="background:#0ea5e9;border:none;color:#04263a;font-weight:700;border-radius:8px;padding:8px 16px;cursor:pointer;">\u5b8c\u6210</button></div>';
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

    try { console.log('[AFK-powersave] hooks OK \u2014 \u7701\u96fb\u6a21\u5f0f\uff08\u95dc\u52d5\u756b/\u95dc\u5149\u6688\u6ffe\u93e1\uff09\u5df2\u5c31\u7dd2\u3002'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-powersave.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'lowend', name: '\u4f4e\u968e\u96fb\u8166\u81ea\u52d5\u7701\u96fb', desc: '\u5075\u6e2c\u5230 4 \u6838\u4ee5\u4e0b\uff0f4G \u4ee5\u4e0b\uff0f\u7121 GPU \u52a0\u901f\u6642\uff0c\u7b2c\u4e00\u6b21\u81ea\u52d5\u5957\u7528\u300c\u6d41\u66a2\u986f\u793a\u300d', group: '\u6548\u80fd' });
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
    var msg = '\u5075\u6e2c\u5230\u9019\u53f0\u88dd\u7f6e\u6bd4\u8f03\u5403\u529b\uff08' + (d.cores ? d.cores + ' \u6838' : '') + (d.mem ? '\uff0f' + d.mem + 'G' : '') + '\uff09\uff0c\u5df2\u81ea\u52d5\u6539\u7528\u300c\u6d41\u66a2\u986f\u793a\u300d\uff08\u95dc\u9589\u5149\u6688\u6ffe\u93e1\u8207\u6230\u9b25\u7279\u6548\uff09\u3002\u60f3\u6539\u56de\u4f86\uff1a\u9996\u9801 \u2699 \u5176\u4ed6\u529f\u80fd \u2192 \ud83d\udd0b \u7701\u96fb\u6a21\u5f0f\u3002';
    try { if (typeof logSys === 'function') logSys('<span class="text-amber-300">\ud83d\udd0b ' + msg + '</span>'); } catch (e) {}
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
    var LBL = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
    var html = '<div class="afk-stpts-hd">\u9ede\u6578\u4f86\u6e90\uff08\u59cb\u51fa\u751f\uff0f\u5347\u5347\u7d1a\uff0f\u85e5\u842c\u80fd\u85e5\uff0f\u7e3d\uff1d\u4e0d\u542b\u88dd\u5099 buff\uff09</div>';
    STATS.forEach(function (s) {
      var bi = n(player.base, s), al = n(player.alloc, s), pa = n(player.panacea, s);
      html += '<div class="afk-stpts-row"><b>' + LBL[s] + '</b><span>\u59cb ' + bi + '</span><span>\u5347 ' + al + '</span><span>\u85e5 ' + pa + '</span><span class="afk-stpts-tot">\u7e3d ' + (bi + al + pa) + '</span></div>';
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
      console.log('[AFK-statpts] hooks OK \u2014 \u80fd\u529b\u503c\u5206\u89e3\uff08\u59cb/\u5347/\u85e5/\u7e3d\uff0c\u4e0d\u542b\u88dd\u5099\uff09\u5df2\u639b\u4e0a\u3002');
      return;
    }
    if (++tries < 40) setTimeout(tryHook, 250);
    else console.warn('[AFK-statpts] \u627e\u4e0d\u5230 updateUI,\u80fd\u529b\u503c\u5206\u89e3\u505c\u7528\u3002');
  })();
})();

}catch(e){try{console.error("[pack] afk-statpts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';

  if (window.AFK_TOGGLES) {
    AFK_TOGGLES.register({
      id: 'statlist', name: '\u80fd\u529b\u9762\u677f\u689d\u5217\u5f0f', group: '\u904a\u6232\u4ecb\u9762', def: true,
      desc: '\u300c\u80fd\u529b\u300d\u5206\u9801\u6539\u6210\u5927\u5b57\u5361\u7247\uff0c\u6578\u5b57\u770b\u5f97\u6bd4\u8f03\u6e05\u695a'
    });
    if (!AFK_TOGGLES.enabled('statlist')) return;
  }

  var CARD = 'background:#0f172a;border:1px solid #334155;border-radius:8px;';
  var css = [
    '#tab-stats.afk-sl{align-items:stretch !important;}',
    '#tab-stats.afk-sl .ability-window-shell{background:none;aspect-ratio:auto;height:auto;max-width:560px;width:100%;margin:0 auto;overflow:visible;container-type:normal;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 6px;padding:8px 8px 14px;box-sizing:border-box;}',

    

    '#tab-stats.afk-sl .ability-primary-control{position:static;width:auto;height:auto;min-height:44px;box-sizing:border-box;min-width:0;grid-template-columns:auto auto minmax(0,1fr) auto;gap:4px;' + CARD + 'padding:6px 8px;font:600 16px/1 Arial,"Microsoft JhengHei",sans-serif;text-shadow:none;white-space:nowrap;}',
    '#tab-stats.afk-sl .ability-primary-control::before{grid-column:1;grid-row:1;font:700 14px/1 "Microsoft JhengHei",Arial,sans-serif;white-space:nowrap;}',
    '#tab-stats.afk-sl .ability-primary-str::before{content:"\u529b\u91cf"}',
    '#tab-stats.afk-sl .ability-primary-dex::before{content:"\u654f\u6377"}',
    '#tab-stats.afk-sl .ability-primary-con::before{content:"\u9ad4\u8cea"}',
    '#tab-stats.afk-sl .ability-primary-int::before{content:"\u667a\u529b"}',
    '#tab-stats.afk-sl .ability-primary-wis::before{content:"\u7cbe\u795e"}',
    '#tab-stats.afk-sl .ability-primary-cha::before{content:"\u9b45\u529b"}',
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
    '#tab-stats.afk-sl .ability-respec-points::before{content:"\u5269\u9918\u9ede\u6578\uff1a";font:600 14px/1 "Microsoft JhengHei",Arial,sans-serif;color:#cfc7b7;margin-right:4px;}',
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
  var NAME = { str: '\u529b\u91cf', dex: '\u654f\u6377', con: '\u9ad4\u8cea', int: '\u667a\u529b', wis: '\u7cbe\u795e', cha: '\u9b45\u529b' };
  
  var OVER_USE = { str: '\u8fd1\u8ddd\u96e2\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u7206\u64ca', dex: '\u9060\u8ddd\u96e2\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u7206\u64ca', int: '\u9b54\u6cd5\u50b7\u5bb3\u3001\u547d\u4e2d\u3001\u7206\u64ca\u3001\u984d\u5916\u9b54\u6cd5\u9ede\u6578' };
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
  function capText(s, cap, respecOn) { return NAME[s] + (respecOn ? '\u5df2\u9054\u4e0a\u9650 ' : '\u7684\u57fa\u672c\u503c\uff08\u51fa\u751f\uff0b\u914d\u9ede\uff0b\u842c\u80fd\u85e5\uff09\u5df2\u9054\u4e0a\u9650 ') + cap; }
  function valueText(s, nat, tot, aCap) {
    var add = tot - nat, t = '\u57fa\u672c\u503c ' + nat + (add >= 0 ? '\uff0b\u5176\u4ed6\u52a0\u6210 ' + add : '\uff0d' + (-add)) + '\uff1d' + tot;
    if (tot > aCap) {
      
      var over = tot - aCap, lost = Math.min(over, tot - Math.max(aCap, n0(player.d, s))), reb = !!(player.rebirth > 0);
      t += '\uff0c\u80fd\u529b\u503c\u4e0a\u9650 ' + aCap + '\uff1a\u8d85\u904e\u7684 ' + over + ' \u9ede' + (reb && OVER_USE[s] ? '\u4ecd\u7b97\u9032' + OVER_USE[s]
        : (lost < over ? '\u4e2d ' + lost + ' \u9ede' : '') + '\u6c92\u6709\u6548\u679c');
    }
    if (s === 'int') { var nx = intNext(tot, aCap); if (nx) t += '\u3002' + nx; }
    return t;
  }
  
  
  
  var INT_FX = [['getIntMagicDmg', '\u9b54\u6cd5\u50b7\u5bb3'], ['getIntExtraMp', '\u984d\u5916\u9b54\u6cd5\u9ede\u6578']];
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
    if (parts.length === 2 && parts[0][0] === parts[1][0]) return '\u518d ' + parts[0][0] + ' \u9ede\u667a\u529b\uff1a' + parts[0][1] + '\u3001' + parts[1][1];
    return parts.map(function (x) { return '\u518d ' + x[0] + ' \u9ede\u667a\u529b\uff1a' + x[1]; }).join('\uff1b');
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
            logSys('<span class="text-amber-300">' + capText(s, allocCap(), false) + (allocCap() >= 200 ? '' : '\uff08\u8f49\u751f\u5f8c\u4e0a\u9650 200\uff09') + '\uff0c\u914d\u4e0d\u4e0a\u53bb\uff1b\u5269\u4e0b\u7684 ' + player.bonus + ' \u9ede\u53ef\u4ee5\u914d\u5230\u5176\u4ed6\u80fd\u529b\u3002</span>'); }
        }
      } catch (e) {}
      return oAdj.apply(this, arguments);
    };
    fAdj.__afkCapMsg = true; window.adjAlloc = fAdj;
  }
  
  function onCapClick(e) {
    var b = e.target && e.target.closest && e.target.closest('.alloc-plus.afk-sl-cap');
    if (!b || !b.title || typeof logSys !== 'function' || (window.adjAlloc && window.adjAlloc.__afkCapMsg)) return;   
    try { logSys('<span class="text-amber-300">' + b.title + '\u3002</span>'); } catch (err) {}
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
      console.warn('[AFK-statlist] \u627e\u4e0d\u5230\u80fd\u529b\u5206\u9801\u7684 DOM(#tab-stats/.ability-window-shell),\u689d\u5217\u5f0f\u505c\u7528\u3002');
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
      else console.warn('[AFK-statlist] \u627e\u4e0d\u5230 updateUI,\u914d\u9ede\u4e0a\u9650\u7070\u5316\u505c\u7528(\u7248\u9762\u7167\u5e38)\u3002');
    })();

    console.log('[AFK-statlist] hooks OK \u2014 \u80fd\u529b\u5206\u9801\u5df2\u6539\u70ba\u689d\u5217\u5f0f\u7248\u9762\u3002');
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
    console.warn('[AFK-autobuy] \u7f3a\u5c11\u6838\u5fc3\u5168\u57df(tick/shopPrice/gainItem),\u5916\u639b\u81ea\u52d5\u8cfc\u8cb7\u505c\u7528\u3002');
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
          buyLog('\u81ea\u52d5\u82b1\u8cbb ' + sCost + ' \u91d1\u5e63\u88dc\u5145\u4e86 ' + SCROLL_REFILL + ' \u5f35\u9b54\u6cd5\u5377\u8ef8(\u9b54\u6cd5\u5c4f\u969c)\u3002');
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
      '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
      '<div class="flex flex-col gap-2 text-sm">' +
        '<label class="cursor-pointer flex items-center gap-2"><input type="checkbox" id="set-auto-buy-magicbarrier" class="w-4 h-4"><span class="text-cyan-300">\u81ea\u52d5\u8cfc\u8cb7\u9b54\u6cd5\u5377\u8ef8(\u9b54\u6cd5\u5c4f\u969c)\uff08' + SCROLL_REFILL + '\uff09</span></label>' +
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
    if (!injectUI()) console.warn('[AFK-autobuy] \u627e\u4e0d\u5230\u8a2d\u5b9a\u9762\u677f\u7684\u300c\u81ea\u52d5\u8cb7\u9280\u7bad\u300d(#set-auto-buy-arrow),UI \u672a\u6ce8\u5165(\u81ea\u52d5\u8cfc\u8cb7\u908f\u8f2f\u4ecd\u6703\u904b\u4f5c)\u3002');
    console.log('[AFK-autobuy] hooks OK \u2014 \u5916\u639b\u81ea\u52d5\u8cfc\u8cb7(\u9b54\u6cd5\u5377\u8ef8)\u5df2\u555f\u7528(\u8a2d\u5b9a\u4f9d\u5b58\u6a94\u4f4d\u5206\u958b)\u3002');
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
  var TRAIN_BG = 'assets/area/1920x1080/\u65b0\u5175\u4fee\u7df4\u5834.jpg';   
  
  
  
  
  
  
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
    for (i = 0; i < mobs.length; i++) { if (mobs[i] && mobs[i]._train && mobs[i].race !== '\u5efa\u7bc9') { m = mobs[i]; break; } }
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

  
  
  function petRowName(p) { return '\u5925\u4f34·' + (p.name || p.form || '\u5bf5\u7269') + ' Lv.' + (p.lv || 1); }
  function creditEnt(ent, amt) {
    if (!entTick || !ent || !(amt > 0)) return;
    var key, row;
    if (ent.uid != null && petUids && petUids[ent.uid]) {
      key = 'pet:' + ent.uid;
      row = entTick[key] || (entTick[key] = { name: petRowName(ent), kind: 'pet', dmg: 0 });
    } else {
      var form = ent.form || ent.n || '\u53ec\u559a\u7269';
      key = 'sum:' + form;
      row = entTick[key] || (entTick[key] = { name: '\u53ec\u559a·' + form, kind: 'summon', dmg: 0 });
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
      put('player', '\u73a9\u5bb6', 'player', grow(c.player, srcSnap.player));
      for (k in c.allies) {
        var rec = c.allies[k]; if (!rec) continue;
        put('ally:' + k, '\u50ad\u5175·' + (rec.name || '\u50ad\u5175'), 'ally', grow(rec.dmg, srcSnap.allies[k]));
      }
      minion = grow(c.pet, srcSnap.pet) + grow(c.summon, srcSnap.summon);
    }
    var entSum = 0;
    for (k in entTick) { entSum += entTick[k].dmg; put(k, entTick[k].name, entTick[k].kind, entTick[k].dmg); }
    put('other', '\u5176\u4ed6', 'other', minion - entSum);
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
          if (typeof window.logSys === 'function') window.logSys('<span class="text-amber-300">\u6728\u4eba\u5834\u5167\u7121\u6cd5\u4f7f\u7528\u8ff7\u9b45\u8853\uff08\u6703\u628a\u8a13\u7df4\u7528\u7684\u602a\u5e36\u8d70\uff09\u3002</span>');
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
    if (!player || !player.cls) { alert('\u8acb\u5148\u8f09\u5165\u89d2\u8272\uff0c\u518d\u9032\u6728\u4eba\u5834\u3002'); return; }
    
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
    if (typeof window.logSys === 'function') window.logSys('<span class="text-amber-300 font-bold">--- \ud83e\udd4a \u6728\u4eba\u5834\uff08\u602a\u6253\u4e0d\u6b7b\uff0c\u91cf DPS\uff09---</span>');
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
    if (!e || e === player) return '\u4f60';
    return String(e._allyName || e.n || e.name || e.nick || '\u50ad\u5175');   
  }
  function petLabel(pet) { var n = ''; try { n = typeof petDisplayName === 'function' ? petDisplayName(pet) : (pet && (pet.name || pet.n)) || ''; } catch (e) { n = ''; } return '\u5bf5\u7269' + (n ? '\uff1a' + String(n).replace(/<[^>]+>/g, '') : ''); }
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
    var who = c ? c.who : '\u5176\u4ed6', what = c ? c.what : '\u5176\u4ed6\uff08\u5468\u570d\u6548\u679c\u3001\u7121\u6cd5\u5206\u985e\uff09';
    if (window.__afkChasing && c && c.who === '\u4f60' && c.what === '\u666e\u901a\u653b\u64ca') what = '\u8ffd\u64ca';   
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
  function skN(id) { var sk = id && typeof id === 'object' ? id : (DB.skills && DB.skills[id]); return (sk && sk.n) || String(id || '\u6280\u80fd'); }
  function P_(what, extra) { return function () { var c = { who: '\u4f60', what: typeof what === 'function' ? what.apply(null, arguments) : what }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }; }
  function A_(what, extra) { return function (a) { var args = arguments, c = { who: whoOf(a), what: typeof what === 'function' ? what.apply(null, args) : what }; if (extra) for (var k in extra) c[k] = extra[k]; return c; }; }
  function brkHook() {
    
    ctxWrap('playerAttack', P_('\u666e\u901a\u653b\u64ca', { generic: true }));
    ctxWrap('dualWieldOffhandAttack', P_('\u526f\u624b\u653b\u64ca', { generic: true }));
    ctxWrap('qiguPlayerAttack', P_('\u5947\u53e4\u7378\u653b\u64ca', { generic: true }));
    ctxWrap('castSkillInner', P_(function (id) { return '\u6280\u80fd\uff1a' + skN(id); }));
    ctxWrap('wandLightArrowProc', P_('\u5171\u9cf4\uff08\u5149\u7bad\uff09'));
    ctxWrap('procMoonburst', P_('\u6708\u5149\u7206\u88c2'));
    ctxWrap('stormBuffTick', function (sk, free) { return { who: '\u4f60', what: free ? '\u5957\u88dd\uff1a\u9b54\u5973\u51b0\u96ea\u66b4' : '\u6301\u7e8c\u50b7\u5bb3\uff1a' + skN(sk) }; });   
    ctxWrap('procMagicStrike', P_('\u9b54\u64ca'));
    ctxWrap('rapidfireProc', P_('\u9023\u5c04'));
    ctxWrap('procCounter', P_('\u53cd\u64ca'));
    ctxWrap('procIai', P_('\u5c45\u5408'));
    ctxWrap('procCombo', P_('\u9023\u64ca'));
    ctxWrap('dragonExtraAttackProc', P_('\u9f8d\u9a0e\u58eb\u8ffd\u52a0\u653b\u64ca'));
    ctxWrap('dragonStrikeProc', P_('\u9f8d\u7684\u4e00\u64ca'));
    ctxWrap('dragonSlayStrikeProc', P_('\u5c60\u9f8d\u7684\u4e00\u64ca'));
    ctxWrap('reboundExtraAttack', P_('\u53cd\u5f48\u8ffd\u52a0\u653b\u64ca'));
    ctxWrap('witchIceLance', P_('\u9b54\u5973\u51b0\u77db'));
    ctxWrap('bombFlowerExplode', P_('\u7206\u708e\u82b1'));
    ctxWrap('weaponSpellProc', P_('\u6b66\u5668\u7279\u6548\u9b54\u6cd5'));
    ctxWrap('procWeaponSpell', P_('\u6b66\u5668\u7279\u6548\u9b54\u6cd5'));
    ctxWrap('laiaWandHitProc', P_('\u6b66\u5668\u7279\u6548\uff08\u840a\u5a6d\u9b54\u6756\uff09'));
    ctxWrap('playerAttrMagicProc', P_('\u5c6c\u6027\u9644\u52a0\u9b54\u6cd5'));
    ctxWrap('procFreeMagicSkill', P_(function (t, id) { return '\u89f8\u767c\u9b54\u6cd5\uff1a' + skN(id); }));
    ctxWrap('cubeTick', P_('\u7acb\u65b9'));
    ctxWrap('relicAuraTick', P_('\u907a\u7269\u5149\u74b0'));
    ctxWrap('relicCharmOnHit', P_('\u907a\u7269\u7279\u6548'));
    ctxWrap('relicFlywingDouble', P_('\u907a\u7269\u7279\u6548\uff08\u98db\u7ffc\u9023\u64ca\uff09'));
    ctxWrap('illuSummonTick', A_('\u5e7b\u8853\u53ec\u559a'));   
    ctxWrap('__afkAttr5', P_(function (t, inst, w, proc) { var N = { fire: '\u7206\u708e\u6d41\u661f\u96e8', water: '\u5bd2\u51ac\u51b0\u96ea\u66b4', wind: '\u9748\u9b42\u98a8\u66b4', earth: '\u9677\u9663\u5ca9\u5d29' }; return '5 \u661f\u5c6c\u6027\u5927\u62db\uff1a' + (N[proc && proc.ele] || '\u5927\u62db'); }, { sticky: true }));
    
    ctxWrap('allyAttackOnce', A_('\u666e\u901a\u653b\u64ca', { generic: true }));
    ctxWrap('allyComboAttack', A_('\u9023\u64ca', { generic: true }));
    ctxWrap('allyDualWieldOffhandAttack', A_('\u526f\u624b\u653b\u64ca', { generic: true }));
    ctxWrap('allyQiguAttack', A_('\u5947\u53e4\u7378\u653b\u64ca', { generic: true }));
    ctxWrap('allyCastMagic', A_(function (a, sk) { return '\u6280\u80fd\uff1a' + skN(sk); }));
    ctxWrap('allyCastPhysicalSkill', A_(function (a, sk) { return '\u6280\u80fd\uff1a' + skN(sk); }));
    ctxWrap('allyCastCrush', A_('\u6280\u80fd\uff1a\u7c89\u788e'));
    ctxWrap('allyCastSlaughter', A_('\u6280\u80fd\uff1a\u5c60\u6bba'));
    ctxWrap('allyCastMpDmg', A_('\u6280\u80fd\uff08MP \u50b7\u5bb3\uff09'));
    ctxWrap('allyProcLightArrow', A_('\u5171\u9cf4\uff08\u5149\u7bad\uff09'));
    ctxWrap('allyStormTick', A_(function (a, sk, free) { return free ? '\u5957\u88dd\uff1a\u9b54\u5973\u51b0\u96ea\u66b4' : '\u6301\u7e8c\u50b7\u5bb3\uff1a' + skN(sk); }));
    ctxWrap('allyProcMoonburst', A_('\u6708\u5149\u7206\u88c2'));
    ctxWrap('_allyMagicStrikeHit', A_('\u9b54\u64ca'));
    ctxWrap('allyRapidfire', A_('\u9023\u5c04'));
    ctxWrap('allyTripleShot', A_('\u4e09\u91cd\u77e2'));
    ctxWrap('allyWitchIceLance', A_('\u9b54\u5973\u51b0\u77db'));
    ctxWrap('allyFlywingDouble', A_('\u907a\u7269\u7279\u6548\uff08\u98db\u7ffc\u9023\u64ca\uff09'));
    ctxWrap('allyReactCounter', A_('\u53cd\u64ca'));
    ctxWrap('allyReactIai', A_('\u5c45\u5408'));
    ctxWrap('allyDarkCrit', A_('\u6697\u6bba\u7206\u64ca'));
    ctxWrap('allyProcWeaponSpell', A_('\u6b66\u5668\u7279\u6548\u9b54\u6cd5'));
    ctxWrap('allyLaiaWandHitProc', A_('\u6b66\u5668\u7279\u6548\uff08\u840a\u5a6d\u9b54\u6756\uff09'));
    ctxWrap('allyAttrMagicProc', A_('\u5c6c\u6027\u9644\u52a0\u9b54\u6cd5'));
    ctxWrap('allyProcFreeMagicSkill', A_(function (a, t, id) { return '\u89f8\u767c\u9b54\u6cd5\uff1a' + skN(typeof t === 'string' ? t : id); }));
    ctxWrap('allyCubeTick', A_('\u7acb\u65b9'));
    ctxWrap('allyStormTick', A_('\u66b4\u98a8'));
    
    var petN = function (pet) { var n = ''; try { n = typeof petDisplayName === 'function' ? petDisplayName(pet) : (pet && (pet.name || pet.n)) || ''; } catch (e) { n = ''; } return '\u5bf5\u7269' + (n ? '\uff1a' + String(n).replace(/<[^>]+>/g, '') : ''); };
    ctxWrap('petAttackOnce', function (pet) { return { who: petN(pet), what: '\u5bf5\u7269\u653b\u64ca', generic: true }; });
    ctxWrap('petCastSkill', function (pet) { return { who: petN(pet), what: '\u5bf5\u7269\u6280\u80fd' }; });
    ['summonAttack', 'summonV2AttackOnce', 'spiritAttackOnce', 'necroSkeletonTick'].forEach(function (n) { ctxWrap(n, function (sm) { return { who: '\u53ec\u559a\u7269' + (sm && sm.n ? '\uff1a' + sm.n : ''), what: '\u53ec\u559a\u7269\u653b\u64ca', generic: true }; }); });
    ctxWrap('processMobStatusTick', function () { return { who: '\u5168\u968a', what: '\u6301\u7e8c\u50b7\u5bb3\uff08\u6bd2\u3001\u707c\u71d2\u3001\u6d41\u8840\u3001DoT\uff09' }; });
    
    var X = window.__afkProc;
    if (X && typeof X.hitMob === 'function' && !X.hitMob.__brk) {
      var oh = X.hitMob;
      X.hitMob = function () { if (!brkOn() || !brk) return oh.apply(this, arguments); var top = CTX[CTX.length - 1]; CTX.push({ who: top ? top.who : '\u4f60', what: '\u88dd\u5099\u8ffd\u52a0\u50b7\u5bb3' + (top ? '\uff08' + top.what + '\uff09' : '') }); try { return oh.apply(this, arguments); } finally { CTX.pop(); } };
      X.hitMob.__brk = true;
    }
    
    var B = window.AFK_RELIC_WEAPON_BRIDGE;
    if (B && !B.__brk) {
      B.__brk = true;
      var BN = { allySpellHit: '\u6b66\u5668\u7279\u6548\u9b54\u6cd5', boneBurst: '\u907a\u7269\u7279\u6548\uff1a\u9aa8\u7206', pierceHit: '\u907a\u7269\u7279\u6548\uff1a\u7a7f\u900f', magicBurst: '\u9b54\u7206', dualSpell: '\u907a\u7269\u7279\u6548\uff1a\u96d9\u91cd\u65bd\u6cd5', nativeSpellHit: '\u6b66\u5668\u7279\u6548\u9b54\u6cd5' };
      Object.keys(BN).forEach(function (k) {
        if (typeof B[k] !== 'function') return;
        var o = B[k];
        B[k] = function () { if (!brkOn() || !brk) return o.apply(this, arguments); var top = CTX[CTX.length - 1]; CTX.push({ who: top ? top.who : '\u4f60', what: BN[k] }); try { return o.apply(this, arguments); } finally { CTX.pop(); } };
      });
    }
    
    var oL = window.logCombat;
    if (typeof oL === 'function' && !oL.__brk) {
      var fL = function (h) {
        try {
          if (brkOn() && brk && brk.recent.length) {
            var txt = String(h).replace(/<[^>]+>/g, '');
            var lab = (txt.match(/\u3010([^\u3011]{1,16})\u3011/) || [])[1];
            if (lab) {
              lab = lab.replace(/^\u5354\u529b·[^·]*·?/, '');
              var nums = (txt.match(/\d[\d,]*/g) || []).map(function (x) { return Number(x.replace(/,/g, '')); });
              if (lab && nums.length) brk.recent.forEach(function (ev) {
                if (ev.moved || lab === ev.who) return;
                if (nums.some(function (n) { return Math.abs(n - ev.d) <= 1; })) {
                  var r = brk.rows[ev.who + '\u0001' + ev.what]; if (r) { r.dmg -= ev.d; r.hits--; }
                  brkAdd(ev.who, ev.what + '\u30fb' + lab, ev.d); ev.moved = true;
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
    if (!brk) return '<div class="m-train-empty">\u5c1a\u7121\u8f38\u51fa</div>';
    var tot = 0, by = {}, k, r;
    for (k in brk.rows) { r = brk.rows[k]; if (!(r.dmg > 0)) continue; tot += r.dmg; (by[r.who] = by[r.who] || { dmg: 0, list: [] }); by[r.who].dmg += r.dmg; by[r.who].list.push(r); }
    if (!(tot > 0)) return '<div class="m-train-empty">\u5c1a\u7121\u8f38\u51fa</div>';
    var whos = Object.keys(by).sort(function (a, b) { return (a === '\u4f60' ? -1 : b === '\u4f60' ? 1 : 0) || by[b].dmg - by[a].dmg; });
    var html = '';
    whos.forEach(function (w) {
      var g = by[w];
      html += '<div class="m-train-brk-who"><span>' + esc(w) + '</span><span>' + fmt(elapsedSec > 0 ? g.dmg / elapsedSec : 0) + ' /\u79d2\u30fb' + (g.dmg / tot * 100).toFixed(1) + '%</span></div>';
      g.list.sort(function (a, b) { return b.dmg - a.dmg; }).forEach(function (x) {
        var pc = x.dmg / tot * 100;
        html += '<div class="m-train-brk-row" title="' + esc(x.what) + '\uff1a\u5171 ' + fmt(x.dmg) + '\u3001' + x.hits + ' \u4e0b\uff0c\u5e73\u5747\u6bcf\u4e0b ' + fmt(x.hits ? x.dmg / x.hits : 0) + '">'
          + '<span class="m-train-brk-n">' + esc(x.what) + '</span>'
          + '<span class="m-train-brk-v">' + fmt(elapsedSec > 0 ? x.dmg / elapsedSec : 0) + '<small>' + pc.toFixed(1) + '%</small></span>'
          + '<span class="m-train-brk-t"><i style="width:' + Math.max(1, Math.round(pc)) + '%"></i></span></div>';
      });
    });
    return html + '<div class="m-train-brk-note">\u5404\u5217\u76f8\u52a0\uff1d\u6728\u4eba\u5be6\u969b\u6389\u7684\u8840\uff08\u5e73\u5747\u6bcf\u79d2\uff09\u3002\u6ed1\u904e\u770b\u7e3d\u91cf\u3001\u4e0b\u6578\u3001\u5e73\u5747\u6bcf\u4e0b\u3002</div>' + (inTrain() ? sealHtml(elapsedSec, tot) : '');   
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
      var add = function (e, nm, pet) { var v = SI(e); if (v) infos.push(nm + '\u8eab\u4e0a ' + v.n + ' \u4ef6\u5c01\u5370\u4e2d\u7684\u9053\u5177\uff1a\u9020\u6210\u50b7\u5bb3 \u2212' + Math.round(v.out * 100) + '%' + (pet ? '' : '\u3001\u53d7\u5230\u50b7\u5bb3 +' + Math.round(v.inn * 100) + '%')); };
      add(player, '\u4f60');
      (player.allies || []).forEach(function (a) { if (a) add(a, whoOf(a)); });
      (typeof petsOutList === 'function' ? petsOutList() : []).forEach(function (pt) { if (pt) add(pt, petLabel(pt), true); });
    } catch (e) {   }
    var S = (brk && brk.seal) || {}, ws = Object.keys(S).filter(function (w) { return S[w] > 0; });
    if (!infos.length && !ws.length) return '<div class="m-train-brk-seal ok">\u7570\u5e38\u9053\u5177\u5c01\u5370\uff1a\u7121\uff08\u8f38\u51fa\u6c92\u6709\u88ab\u6253\u6298\uff09</div>';
    var h = '<div class="m-train-brk-who seal"><span>\u26a0 \u7570\u5e38\u9053\u5177\u5c01\u5370\u5c11\u6389\u7684\u50b7\u5bb3</span><span></span></div>';
    infos.forEach(function (t) { h += '<div class="m-train-brk-seal">' + esc(t) + '</div>'; });
    ws.sort(function (a, b) { return (a === '\u4f60' ? -1 : b === '\u4f60' ? 1 : 0) || S[b] - S[a]; }).forEach(function (w) {
      h += '<div class="m-train-brk-row seal" title="' + esc(w) + ' \u88ab\u5c01\u5370\u6253\u6389\u7684\u50b7\u5bb3\uff1a\u5171 ' + fmt(S[w]) + '">'
        + '<span class="m-train-brk-n">' + esc(w) + '\uff08\u5c11\u6389\uff09</span>'
        + '<span class="m-train-brk-v">\u2212' + fmt(elapsedSec > 0 ? S[w] / elapsedSec : 0) + '<small>' + (tot > 0 ? (S[w] / tot * 100).toFixed(1) : '0') + '%</small></span>'
        + '<span class="m-train-brk-t"><i style="width:' + Math.max(1, Math.min(100, Math.round(tot > 0 ? S[w] / tot * 100 : 0))) + '%"></i></span></div>';
    });
    return h + '<div class="m-train-brk-note">\u300c\u5c11\u6389\u300d\u4e0d\u7b97\u5728\u4e0a\u9762\u7684\u5408\u8a08\u88e1\uff1b\u767e\u5206\u6bd4\u662f\u8ddf\u6728\u4eba\u5be6\u969b\u6389\u7684\u8840\u76f8\u6bd4\u3002</div>';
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
        '<div class="m-train-hud-head">\ud83e\udd4a \u6728\u4eba\u5834 DPS' +
        '<button id="m-train-hud-min" type="button" title="\u6536\u5408/\u5c55\u958b">\uff0d</button></div>' +
        '<div id="m-train-hud-body">' +
        '<div id="m-train-total" class="m-train-total"></div>' +
        '<div class="m-train-tabs">' +
        '<button id="m-train-tab-src" type="button" class="m-train-tab" data-view="src">\ud83d\udc65 \u4f86\u6e90</button>' +
        '<button id="m-train-tab-mob" type="button" class="m-train-tab" data-view="mob">\ud83c\udfaf \u76ee\u6a19</button>' +
        '<button id="m-train-tab-brk" type="button" class="m-train-tab" data-view="brk">\ud83d\udccb \u7d30\u9805</button>' +
        '</div>' +
        '<div id="m-train-list" class="m-train-list"></div>' +
        '<div class="m-train-hud-btns">' +
        '<button id="m-train-pick" type="button" class="m-train-btn">\u2699 \u9078\u602a</button>' +
        '<button id="m-train-recalc" type="button" class="m-train-btn m-train-btn-amber" title="\u91cd\u7b97\u89d2\u8272\u6578\u503c\u3001\u5168\u968a\u88dc\u6eff HP/MP\u3001DPS \u6b78\u96f6\uff1d\u4e7e\u6de8\u5730\u91cd\u6e2c\u4e00\u8f2a\uff08\u4e0d\u7528\u56de\u57ce\uff09">\ud83d\udd04 \u91cd\u65b0\u8a08\u7b97</button>' +
        '<button id="m-train-exit" type="button" class="m-train-btn m-train-btn-red">\u2716 \u96e2\u958b</button>' +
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
        btn.textContent = hidden ? '\uff0d' : '\uff0b';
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
    if (n >= 1e8) return (n / 1e8).toFixed(2) + '\u5104';
    if (n >= 1e4) return (n / 1e4).toFixed(2) + '\u842c';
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

    var modeTag = (worldMode === 'dim') ? '<div class="m-train-mode-tag m-train-mode-mad">\ud83c\udf00 \u6b21\u5143\u88c2\u7e2b</div>' : (worldMode === 'dream') ? '<div class="m-train-mode-tag">\ud83c\udf19 \u5e2d\u7433\u5922\u57df\u93e1</div>' : (worldMode === 'mad') ? '<div class="m-train-mode-tag m-train-mode-mad">\ud83d\udd25 \u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c</div>'
      : (worldMode === 'sherine') ? '<div class="m-train-mode-tag">\ud83d\udd2e \u5e2d\u7433\u7684\u4e16\u754c</div>' : '';
    if (noMp) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">\ud83d\udca7 MP \u4e0d\u6d88\u8017</div>';
    if (solo) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">\ud83e\uddcd \u55ae\u4eba\uff08\u50ad\u5175\u4e0d\u9032\u5834\uff09</div>';
    if (hpDrop) modeTag += '<div class="m-train-mode-tag m-train-mode-nomp">\ud83e\ude78 \u602a\u7269\u6703\u6389\u8840\uff08\u6700\u4f4e 1 HP\uff09</div>';   
    totalEl.innerHTML = modeTag +
      '<div class="m-train-total-inst">\u5373\u6642 <b>' + fmt(instTotal) + '</b> <span>/\u79d2</span></div>' +
      '<div class="m-train-total-avg">\u5e73\u5747 ' + fmt(avgTotal) + ' /\u79d2\u3000·\u3000' + elapsedSec.toFixed(0) + ' \u79d2</div>';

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
    return rows || '<div class="m-train-empty">\u6c92\u6709\u602a</div>';
  }

  
  function srcRowsHtml(elapsedSec) {
    if (!src) return '<div class="m-train-empty">\u5c1a\u7121\u8f38\u51fa</div>';
    var win = {}, i, k;
    for (i = 0; i < src.window.length; i++) { var w = src.window[i]; for (k in w) win[k] = (win[k] || 0) + w[k]; }
    var winSec = src.window.length * tickMs() / 1000;
    var rows = [];
    for (k in src.cum) {
      var r = src.cum[k];
      rows.push({ name: r.name, kind: r.kind, inst: winSec > 0 ? (win[k] || 0) / winSec : 0, avg: elapsedSec > 0 ? r.dmg / elapsedSec : 0 });
    }
    if (!rows.length) return '<div class="m-train-empty">\u5c1a\u7121\u8f38\u51fa</div>';
    rows.sort(function (a, b) { return (SRC_ORD[a.kind] - SRC_ORD[b.kind]) || (b.avg - a.avg); });
    var max = 1;
    for (i = 0; i < rows.length; i++) max = Math.max(max, rows[i].inst);
    var html = '';
    for (i = 0; i < rows.length; i++) {
      var row = rows[i], c = SRC_COLOR[row.kind] || SRC_COLOR.other;
      var pct = Math.max(2, Math.round(row.inst / max * 100));
      html += '<div class="m-train-bar" title="' + esc(row.name) + '\uff1a\u5373\u6642 ' + fmt(row.inst) + ' /\u79d2\u30fb\u5e73\u5747 ' + fmt(row.avg) + ' /\u79d2">' +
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
    var html = '<option value="">\uff08\u7a7a\uff09</option>';
    var seen = false;
    for (var i = 0; i < list.length && i < 400; i++) {
      var o = list[i];
      if (o.id === selectedId) seen = true;
      html += '<option value="' + o.id + '"' + (o.id === selectedId ? ' selected' : '') + '>' + esc(o.n) + '\uff08Lv.' + o.lv + '\uff09</option>';
    }
    
    if (selectedId && !seen && DB.mobs[selectedId]) {
      html += '<option value="' + selectedId + '" selected>' + esc(DB.mobs[selectedId].n) + '\uff08Lv.' + (DB.mobs[selectedId].lv || 0) + '\uff09</option>';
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
        '<div class="m-train-modal-head">\ud83e\udd4a \u6728\u4eba\u5834 \u2014 \u9078\u64c7\u602a\u7269' +
        '<button id="m-train-modal-x" type="button">\u2715</button></div>' +
        '<div class="m-train-modal-note">\u9078 1~5 \u96bb\u602a\uff08\u6bcf\u96bb\u53ef\u4e0d\u540c\uff09\u3002\u602a\u6253\u4e0d\u6b7b\u3001\u4f60\u4e5f\u6253\u4e0d\u6b7b\uff0c\u65c1\u908a\u5373\u6642\u986f\u793a DPS\u3002\u53ef\u4ee5\u9078\u55ae\u4eba\u9032\u5834\u3001\u8b93\u602a\u7269\u6703\u6389\u8840\uff08\u6700\u4f4e 1 HP\uff09\u3002<br>\u6bcf\u683c\u5148\u5728\u5de6\u908a\u8f38\u5165\u95dc\u9375\u5b57\u7be9\u9078\uff0c\u518d\u5f9e\u53f3\u908a\u4e0b\u62c9\u9078\u602a\u3002</div>' +
        '<div class="m-train-mode-row"><span>\u4e16\u754c\u6a21\u5f0f</span><select id="m-train-mode">' +
        '<option value="normal">\u4e00\u822c\uff08\u7121\u5f37\u5316\uff09</option>' +
        '<option value="sherine">\ud83d\udd2e \u5e2d\u7433\u7684\u4e16\u754c</option>' +
        '<option value="mad">\ud83d\udd25 \u760b\u72c2\u7684\u5e2d\u7433\u4e16\u754c</option>' +
        '<option value="dream">\ud83c\udf19 \u5e2d\u7433\u5922\u57df\u93e1</option>' +
        '<option value="dim">\ud83c\udf00 \u6b21\u5143\u88c2\u7e2b</option>' +
        '</select></div>' +
        '<label class="m-train-opt-row" title="\u5922\u57df\u93e1\u3001\u6b21\u5143\u88c2\u7e2b\u624d\u6709\uff1a\u4e00\u822c\u602a\u51fa\u751f\u6642\u96a8\u6a5f\u514d\u75ab\u7269\u7406\u6216\u9b54\u6cd5 10 \u79d2\u3002\u4e0d\u52fe\uff1d\u4e0d\u5957\uff0c\u6578\u5b57\u6bd4\u8f03\u7a69\u3002">' +
        '<input type="checkbox" id="m-train-dreamimm"><span>\u7167\u5be6\u6230\uff08\u5922\u57df\u93e1\u4e00\u822c\u602a\u51fa\u751f 10 \u79d2\u96a8\u6a5f\u514d\u75ab\uff09</span></label>' +
        '<label class="m-train-opt-row" title="\u52fe\u8d77\u4f86\uff1a\u73a9\u5bb6\uff0f\u50ad\u5175\uff0f\u5bf5\u7269\u7684 MP \u90fd\u4e0d\u6703\u898b\u5e95\uff0c\u91cf\u7684\u662f\u7121\u9650\u85cd\u7684\u7206\u767c\u4e0a\u9650\u3002\u4e0d\u52fe\uff1d\u771f\u5be6\u6d88\u8017\uff08\u60f3\u91cd\u4f86\u4e00\u8f2a\u6309\u300c\u91cd\u65b0\u8a08\u7b97\u300d\u5c31\u6703\u88dc\u6eff\uff09\u3002">' +
        '<input type="checkbox" id="m-train-nomp"><span>MP \u4e0d\u6d88\u8017</span></label>' +
        '<label class="m-train-opt-row" title="\u6728\u4eba\u5834\u7684\u602a\u4e0d\u6703\u6b7b\uff1d\u6c92\u6709\u64ca\u6bba\uff0c\u9ab7\u9acf\u5e73\u5e38\u9760\u64ca\u6bba\u559a\u8d77\u3002\u52fe\u8d77\u4f86\u5c31\u76f4\u63a5\u88dc\u5230\u6eff\uff0c\u96e2\u958b\u6728\u4eba\u5834\u6642\u6536\u56de\u3002">' +
        '<input type="checkbox" id="m-train-skele"><span>\u53ec\u559a\u9ab7\u9acf\uff08\u6b7b\u9748\u4e4b\u66f8\uff09</span></label>' +
        '<div id="m-train-skele-hint" class="m-train-opt-hint"></div>' +
        '<label class="m-train-opt-row" title="\u52fe\u8d77\u4f86\uff1a\u50ad\u5175\u4e0d\u9032\u5834\uff08\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u8b77\u885b\u7167\u5e38\uff09\uff0c\u53ea\u91cf\u4f60\u81ea\u5df1\u7684\u8f38\u51fa\u3002\u96e2\u958b\u6728\u4eba\u5834\u5f8c\u50ad\u5175\u7167\u5e38\u56de\u5230\u968a\u4f0d\u3002">' +
        '<input type="checkbox" id="m-train-solo"><span>\u55ae\u4eba\u9032\u5834\uff08\u50ad\u5175\u4e0d\u9032\u5834\uff09</span></label>' +
        '<label class="m-train-opt-row" title="\u52fe\u8d77\u4f86\uff1a\u602a\u7269\u7528\u7260\u771f\u5be6\u7684 HP\uff0c\u6703\u88ab\u6253\u5230\u6389\u8840\uff08\u770b\u5f97\u5230\u65ac\u6bba\u3001\u4f4e\u8840\u91cf\u89f8\u767c\u7684\u6548\u679c\uff09\uff0c\u4f46\u6700\u4f4e\u9396\u5728 1 HP\u3001\u4e0d\u6703\u6b7b\u3002\u6309\u300c\u91cd\u65b0\u8a08\u7b97\u300d\u88dc\u6eff\u3002DPS \u7167\u6a23\u6e96\u78ba\u3002">' +
        '<input type="checkbox" id="m-train-hpdrop"><span>\u602a\u7269\u6703\u6389\u8840\uff08\u6700\u4f4e 1 HP\uff09</span></label>' +
        '<div id="m-train-rows"></div>' +
        '<div class="m-train-modal-btns">' +
        '<button id="m-train-go" type="button" class="m-train-btn m-train-btn-amber">\u9032\u5165\u6728\u4eba\u5834</button>' +
        '<button id="m-train-close" type="button" class="m-train-btn">\u95dc\u9589</button>' +
        '</div></div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) { if (e.target === modal) closePicker(); });
      document.getElementById('m-train-modal-x').addEventListener('click', closePicker);
      document.getElementById('m-train-close').addEventListener('click', closePicker);
      document.getElementById('m-train-go').addEventListener('click', function () {
        readSlotsFromUI();
        if (!slots.some(Boolean)) { alert('\u81f3\u5c11\u9078 1 \u96bb\u602a\u3002'); return; }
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
      shint.textContent = necroOk ? '' : '\u8981\u88dd\u4e0a\u6b7b\u9748\u4e4b\u66f8\u3001\u4e26\u5728\u6280\u80fd\u6b04\u52fe\u9078\u9020\u5c4d\u8853\u7684\u81ea\u52d5\u65bd\u653e\uff0c\u9ab7\u9acf\u624d\u6703\u51fa\u73fe\u3002';
      shint.style.display = necroOk ? 'none' : '';
    }
    document.getElementById('m-train-go').textContent = inTrain() ? '\u5957\u7528\u8b8a\u66f4' : '\u9032\u5165\u6728\u4eba\u5834';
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
        '<input class="m-train-pfilter" type="text" placeholder="\u641c\u5c0b\u602a\u540d\u2026" data-idx="' + i + '">' +
        '<select class="m-train-pselect" data-idx="' + i + '">' + buildSelectOptions('', slots[i]) + '</select>' +
        '<button type="button" class="m-train-pclear" data-idx="' + i + '" title="\u6e05\u9664\u9019\u683c">\u2716</button>' +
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
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var hdr = row.querySelector('.text-amber-400');   
    if (hdr) hdr.textContent = '\ud83d\udd0c \u5916\u639b';
    var b = document.createElement('button');
    b.id = 'm-afk-nav-train'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%';
    b.style.marginTop = '8px';
    b.textContent = '\ud83e\udd4a \u6728\u4eba\u5834';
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
    if (!ready()) { console.warn('[AFK-training] \u7f3a\u5fc5\u8981\u5168\u57df\uff0c\u505c\u7528'); return; }
    loadHudView();
    buildMobOpts();
    injectCss();
    
    console.log('[AFK-training] hooks OK');
    
    var tries = 0;
    (function tryInject() {
      if (injectAutoNav()) return;
      if (++tries < 40) setTimeout(tryInject, 500);
      else console.warn('[AFK-training] \u627e\u4e0d\u5230 tab-automation\uff0c\u5165\u53e3\u672a\u6ce8\u5165\uff08\u5176\u9918\u529f\u80fd\u4ecd\u53ef\u7528\uff09');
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
      html = '<span class="m-junk-unknown">\u672a\u77e5\u7684\u7269\u54c1\uff08' + esc(it.id) + '\uff09</span>';
      plain = '\u672a\u77e5\u7684\u7269\u54c1 ' + it.id;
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
      list.innerHTML = '<div class="m-junk-empty">' + (rows.length ? '\u6c92\u6709\u7b26\u5408\u641c\u5c0b\u7684\u6a19\u8a18\u3002' : '\u76ee\u524d\u6c92\u6709\u4efb\u4f55\u5ee2\u54c1\u6a19\u8a18\u3002') + '</div>';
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
    if (sub) sub.textContent = '\u5171 ' + rows.length + ' \u7a2e\u6a19\u8a18' + (view.length !== rows.length ? '\uff08\u986f\u793a ' + view.length + ' \u7a2e\uff09' : '') + '\u30fb\u5df2\u9078 ' + selCount() + ' \u7a2e';
    var del = document.getElementById('m-junk-del');
    if (del) { var n = selCount(); del.disabled = !n; del.textContent = n ? ('\ud83d\uddd1\ufe0f \u522a\u9664\u9078\u53d6\uff08' + n + '\uff09') : '\ud83d\uddd1\ufe0f \u522a\u9664\u9078\u53d6'; }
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
    commit('\u5df2\u522a\u9664 ' + n + ' \u7a2e\u5ee2\u54c1\u6a19\u8a18\uff08\u542b\u80cc\u5305\u5167\u540c\u6b3e\u7269\u54c1\u7684\u6a19\u8a18\uff09\u3002');
  }

  function clearAll() {
    if (!rows.length) { alert('\u76ee\u524d\u6c92\u6709\u4efb\u4f55\u5ee2\u54c1\u6a19\u8a18\u3002'); return; }
    var n = rows.length;
    AFK_UI.confirm({
      title: '\u6e05\u9664\u5168\u90e8\u5ee2\u54c1\u6a19\u8a18',
      message: '\u5c07\u53d6\u6d88\u5168\u90e8 ' + n + ' \u7a2e\u5ee2\u54c1\u6a19\u8a18\uff0c\u4ee5\u5f8c\u6389\u5230\u9019\u4e9b\u6771\u897f\u4e0d\u6703\u518d\u81ea\u52d5\u6a19\u6210\u5ee2\u54c1\uff1b\u80cc\u5305\u88e1\u540c\u6b3e\u7684\u5ee2\u54c1\u6a19\u8a18\u4e5f\u6703\u4e00\u8d77\u53d6\u6d88\u3002\n\n\u6b64\u52d5\u4f5c\u7121\u6cd5\u5fa9\u539f\uff0c\u8981\u7e7c\u7e8c\u55ce\uff1f',
      okText: '\u5168\u90e8\u6e05\u9664', danger: true,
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
        commit('\u5df2\u6e05\u9664\u5168\u90e8 ' + n + ' \u7a2e\u5ee2\u54c1\u6a19\u8a18\u3002');
      }
    });
  }

  
  function build() {
    var m = document.createElement('div');
    m.id = 'm-junk-modal';
    m.innerHTML =
      '<div class="m-junk-box">' +
        '<div class="m-junk-head">\ud83d\uddd1\ufe0f \u5ee2\u54c1\u6a19\u8a18\u7ba1\u7406<button id="m-junk-x" type="button">\u2715</button></div>' +
        '<div class="m-junk-tools">' +
          '<input id="m-junk-search" type="search" placeholder="\u641c\u5c0b\u540d\u7a31\u2026" autocomplete="off">' +
          '<button id="m-junk-selall" class="m-junk-btn" type="button">\u5168\u9078</button>' +
          '<button id="m-junk-selnone" class="m-junk-btn" type="button">\u53d6\u6d88\u9078\u53d6</button>' +
        '</div>' +
        '<div id="m-junk-sub" class="m-junk-sub"></div>' +
        '<div id="m-junk-view"><div id="m-junk-list"></div></div>' +
        '<div class="m-junk-foot">' +
          '<button id="m-junk-clearall" class="m-junk-btn m-junk-btn-red" type="button">\ud83e\uddf9 \u6e05\u9664\u5168\u90e8\u6a19\u8a18</button>' +
          '<button id="m-junk-del" class="m-junk-btn m-junk-btn-red" type="button" disabled>\ud83d\uddd1\ufe0f \u522a\u9664\u9078\u53d6</button>' +
          '<button id="m-junk-close" class="m-junk-btn" type="button">\u95dc\u9589</button>' +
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
    if (!loaded()) { alert('\u8acb\u5148\u8f09\u5165\u89d2\u8272\uff0c\u518d\u7ba1\u7406\u5ee2\u54c1\u6a19\u8a18\u3002'); return; }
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
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-junkmgr'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%';
    b.style.marginTop = '8px';
    b.textContent = '\ud83d\uddd1\ufe0f \u5ee2\u54c1\u6a19\u8a18\u7ba1\u7406';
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
      '.m-junk-row.on .m-junk-cb::after{content:"\u2713";position:absolute;left:2px;top:-2px;font-size:14px;color:#fff;font-weight:bold;}',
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
    if (!ready()) { console.warn('[AFK-junkmgr] \u7f3a\u5fc5\u8981\u6838\u5fc3\u51fd\u5f0f\uff0c\u505c\u7528'); return; }
    injectCss();
    console.log('[AFK-junkmgr] hooks OK');
    var tries = 0;
    (function tryInject() {
      if (injectAutoNav()) return;
      if (++tries < 40) setTimeout(tryInject, 500);
      else console.warn('[AFK-junkmgr] \u627e\u4e0d\u5230 tab-automation\uff0c\u5165\u53e3\u672a\u6ce8\u5165');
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
      id: 'mercguard', name: '\u50ad\u5175\u62db\u52df\u64cb\u4e0b\u63d0\u793a', def: true, group: '\u904a\u6232\u4ecb\u9762',
      desc: '\u50ad\u5175\u53ec\u559a\u9ede\u4e86\u6c92\u53cd\u61c9\u6642\uff0c\u8df3\u8996\u7a97\u8aaa\u660e\u539f\u56e0'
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
      console.warn('[AFK-mercguard] \u7f3a toggleAlly\uff0c\u505c\u7528');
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
        id: 'squadsync', name: '\u50ad\u5175\u6280\u80fd\u6e05\u55ae\u5373\u6642\u66f4\u65b0', group: '\u904a\u6232\u4ecb\u9762', def: true,
        desc: '\u50ad\u5175\u63db\u4e86\u88dd\u5099\u6216\u5b78\u4e86\u65b0\u9b54\u6cd5\uff0c\u968a\u4f0d\u9762\u677f\u7684\u6280\u80fd\u4e0b\u62c9\u624d\u6703\u8ddf\u8457\u66f4\u65b0'
    });

    if (typeof window.renderSquadPanel !== 'function') {
        console.warn('[AFK-squadsync] \u627e\u4e0d\u5230 renderSquadPanel\uff0c\u505c\u7528\uff08\u904a\u6232\u7167\u5e38\u904b\u4f5c\uff09\u3002');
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

    console.log('[AFK-squadsync] hooks OK \u2014 \u50ad\u5175\u6280\u80fd\u6e05\u55ae\u8b8a\u52d5\u6703\u5373\u6642\u53cd\u6620\u5230\u968a\u4f0d\u9762\u677f\u3002');
})();

}catch(e){try{console.error("[pack] afk-squadsync.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
    'use strict';

    
    var TIER_WEIGHTS = [[true, 25], ['eternal', 25], ['immortal', 25], ['primordial', 25]];

    if (window.AFK_TOGGLES) AFK_TOGGLES.register({
        id: 'ancdrop', name: '\u9060\u53e4\u7cfb\u88dd\u5099', group: '\u904a\u6232\u73a9\u6cd5', def: true,
        desc: '\u91d1\u5361\u602a\u6389\u843d\u7684\u907a\u7269\u3001\u50b3\u8aaa\u88dd\u5099\u6709\u6a5f\u6703\u5e36\u9060\u53e4\u7cfb\u8a5e\u7db4\uff08\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff1b\u4e00\u822c\u88dd\u5099\u6253\u602a\u53ea\u6703\u5e36\u795d\u798f\uff09\uff1b\u62ff\u5e36\u8a5e\u7db4\u7684\u88dd\u5099\u53bb\u88fd\u4f5c\u6216\u7cbe\u7149\u4e5f\u6703\u4fdd\u7559'
    });

    if (typeof window.rollAffixesNew !== 'function') {
        console.warn('[AFK-ancdrop] \u627e\u4e0d\u5230 rollAffixesNew\uff0c\u9060\u53e4\u6389\u843d\u505c\u7528\uff08\u904a\u6232\u7167\u5e38\u904b\u4f5c\uff09\u3002');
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
                            '<div class="afk-ancdrop-note c-ancient text-sm mb-3">\u6536\u96c6\u5230\u91d1\u5361\u7684\u602a\uff0c\u6389\u843d\u7684\u907a\u7269\u3001\u50b3\u8aaa\u88dd\u5099\u6709\u6a5f\u6703\u5e36\u9060\u53e4\u7cfb\u8a5e\u7db4\uff08\u4e00\u822c\u88dd\u5099\u6253\u602a\u53ea\u6703\u5e36\u795d\u798f\uff09\u3002</div>');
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
                            + (done ? '\u5df2\u6536\u96c6\u5b8c\u6210\uff1a\u88fd\u4f5c\u6216\u514c\u63db\u5230\u7684\u9019\u985e\u88dd\u5099\uff0c\u6709\u6a5f\u6703\u662f\u9060\u53e4\u7cfb\u3002' : '\u6536\u96c6\u5b8c\u6210\u5f8c\uff0c\u88fd\u4f5c\u6216\u514c\u63db\u5230\u7684\u9019\u985e\u88dd\u5099\u6709\u6a5f\u6703\u662f\u9060\u53e4\u7cfb\u3002') + '</div>');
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
                        '$1<span class="c-ancient text-xs font-bold self-center" title="\u9019\u500b\u5206\u985e\u5df2\u6536\u96c6\u5b8c\u6210\uff0c\u505a\u51fa\u4f86\u6709\u6a5f\u6703\u5e36\u9060\u53e4\u7cfb\u8a5e\u7db4">\u2726\u9060\u53e4</span>');
                }
            } catch (e) {   }
            return html;
        };
        window.craftActionHtml.__afkAncDrop = true;
    }

    
    
    
    
    var ANC_TAG = '<span class="c-ancient text-xs font-bold" title="\u9019\u500b\u5206\u985e\u5df2\u6536\u96c6\u5b8c\u6210\uff0c\u514c\u63db\u5230\u7684\u6709\u6a5f\u6703\u5e36\u9060\u53e4\u7cfb\u8a5e\u7db4">\u2726\u9060\u53e4</span>';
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
            html = html.replace(/(\u734e\u52f5\uff1a)([^<]+)(<\/div>)/g, function (m, head, list, tail) {
                return head + list.split('\u3001').map(function (s) { return names[s] ? s + ANC_TAG : s; }).join('\u3001') + tail;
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

    console.log('[AFK-ancdrop] hooks OK \u2014 \u91d1\u5361\u602a\u6389\u843d\u53ef\u5e36\u9060\u53e4\u7cfb\u8a5e\u7db4\uff08\u53ea\u80fd\u6253\u602a\u53d6\u5f97\uff09\u3002');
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
        id: 'relicaffix', name: '\u91cd\u8907\u907a\u7269\u5e36\u8a5e\u7db4', group: '\u904a\u6232\u73a9\u6cd5', def: true,
        desc: '\u5df2\u7d93\u6536\u9304\u9032\u907a\u7269\u6536\u96c6\u518a\u7684\u907a\u7269\uff0c\u4e4b\u5f8c\u518d\u6253\u5230\u7684\u6bcf\u4e00\u4ef6\u90fd\u6709\u6a5f\u6703\u5e36\u795d\u798f\u3001\u9060\u53e4\u7cfb\u6216\u5c6c\u6027\uff08\u5c6c\u6027\u53ea\u51fa\u73fe\u5728\u6b66\u5668\u907a\u7269\uff09'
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
        console.warn('[AFK-relicaffix] \u7f3a\u5c11\u6838\u5fc3\u51fd\u5f0f\uff08' + missing.join(',') + '\uff09\uff0c\u91cd\u8907\u907a\u7269\u8a5e\u7db4\u505c\u7528\uff08\u904a\u6232\u7167\u5e38\u904b\u4f5c\uff09\u3002');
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
                            '<div class="afk-relicaffix-note c-relic text-sm mb-3">\u5df2\u6536\u9304\u7684\u907a\u7269\u518d\u6253\u5230\uff0c\u6709\u6a5f\u6703\u5e36\u795d\u798f\u3001\u9060\u53e4\u7cfb\u6216\u5c6c\u6027\u3002</div>');
                    }
                } catch (e) {   }
            }
            return ret;
        };
        window.renderRelicBook.__afkRelicAffix = true;
    }

    console.log('[AFK-relicaffix] hooks OK \u2014 \u5df2\u6536\u9304\u7684\u907a\u7269\u518d\u53d6\u5f97\u6642\u53ef\u5e36\u795d\u798f\uff0f\u9060\u53e4\u7cfb\uff0f\u5c6c\u6027\u8a5e\u7db4\u3002');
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
      id: 'relicbatch', name: '\u907a\u7269\u6574\u7406', group: '\u904a\u6232\u4ecb\u9762', def: true,
      desc: '\u91cd\u8907\u7684\u907a\u7269\u4e00\u6b21\u6e05\u6389\uff0c\u53ef\u4ee5\u8ce3\u91d1\u5e63\u6216\u56de\u6536\u63db\u9f8d\u947d\uff1b\u6bcf\u500b\u907a\u7269\u4e00\u5b9a\u6703\u7559\u6700\u597d\u7684\u4e00\u4ef6'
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
    if (it.bless === true) out += '<i class="rb-pill rb-pill-bless">\u795d\u798f</i>';
    if (it.anc) out += '<i class="rb-pill rb-pill-anc">\u9060\u53e4\u7cfb</i>';
    if (it.attr) out += '<i class="rb-pill rb-pill-attr">\u5c6c\u6027</i>';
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
    if (!diaReady()) return { ok: false, error: '\u9f8d\u4e4b\u947d\u77f3\u7cfb\u7d71\u672a\u5c31\u7dd2\u3002' };
    var r = window.pandoraAdjustSharedDiamonds(delta) || {};
    if (r.ok) return { ok: true };
    return { ok: false, error: r.error || (r.busy ? '\u5171\u7528\u8cc7\u6599\u5fd9\u788c\u4e2d\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002' : '\u9f8d\u4e4b\u947d\u77f3\u7570\u52d5\u5931\u6557\u3002') };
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
          '<div class="rb-title">\ud83c\udffa \u907a\u7269\u6574\u7406</div>' +
          '<div class="rb-bal" id="rb-bal"></div>' +
          '<button id="rb-x" class="rb-x" type="button" aria-label="\u95dc\u9589">\u2715</button>' +
        '</div>' +
        '<div class="rb-tools">' +
          '<input id="rb-search" class="rb-search" type="search" placeholder="\u641c\u5c0b\u907a\u7269\u540d\u7a31\u2026" autocomplete="off">' +
          '<div class="rb-chips" id="rb-chips">' +
            '<button class="rb-chip is-on" data-f="avail" type="button">\u53ef\u6574\u7406</button>' +
            '<button class="rb-chip" data-f="plain" type="button">\u767d\u677f</button>' +
            '<button class="rb-chip" data-f="affix" type="button">\u6709\u8a5e\u7db4</button>' +
            '<button class="rb-chip" data-f="all" type="button">\u5168\u90e8</button>' +
          '</div>' +
        '</div>' +
        '<div class="rb-note">\u6bcf\u500b\u907a\u7269\u6703\u81ea\u52d5\u7559\u6700\u597d\u7684 1 \u4ef6\uff08\u672a\u5f37\u5316\u7684\uff09\uff0c\u6a19\u300c\u4fdd\u7559\u300d\u7684\u90a3\u5217\u4e0d\u6703\u88ab\u6e05\u6389\u3002\u5f37\u5316\u904e\u7684\uff08+N\u3001\u6607\u83ef\uff09\u53ef\u4ee5\u8ce3\uff0c\u4f46\u300c\u5168\u9078\u300d\u4e0d\u6703\u52fe\u5230\uff0c\u8981\u81ea\u5df1\u9ede\u3002\u9078\u53d6\u5f8c\u53ef\u4ee5\u7528 \uff0d\uff0f\uff0b \u8abf\u6574\u9019\u4e00\u5217\u8981\u6574\u7406\u5e7e\u4ef6\u3002</div>' +
        '<div class="rb-acts">' +
          '<button id="rb-all" class="rb-mini" type="button">\u5168\u9078</button>' +
          '<button id="rb-plain" class="rb-mini" type="button">\u53ea\u9078\u767d\u677f</button>' +
          '<button id="rb-none" class="rb-mini" type="button">\u53d6\u6d88\u9078\u53d6</button>' +
          '<label class="rb-keepn" title="\u6309\u300c\u5168\u9078\u300d\u300c\u53ea\u9078\u767d\u677f\u300d\u6642\uff0c\u6bcf\u7a2e\u907a\u7269\u9664\u4e86\u81ea\u52d5\u4fdd\u7559\u7684\u90a3 1 \u4ef6\uff0c\u518d\u5f9e\u6700\u597d\u7684\u958b\u59cb\u591a\u7559\u9019\u9ebc\u591a\u4ef6">' +
            '\u6bcf\u7a2e\u591a\u7559 <input id="rb-keepn" class="rb-num" type="number" min="0" max="999" step="1" inputmode="numeric" value="' + keepN + '"> \u4ef6' +
          '</label>' +
        '</div>' +
        '<div id="rb-list" class="rb-list"></div>' +
        '<div class="rb-foot">' +
          '<div class="rb-sum" id="rb-sum"></div>' +
          '<div class="rb-btns">' +
            '<button id="rb-sell" class="rb-go rb-go-gold" type="button" disabled>\u8ce3\u51fa\u63db\u91d1\u5e63</button>' +
            '<button id="rb-dia" class="rb-go rb-go-dia" type="button" disabled>\u56de\u6536\u63db\u9f8d\u947d</button>' +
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
        (groups.length ? '\u6c92\u6709\u7b26\u5408\u7684\u907a\u7269\u3002' : '\u80cc\u5305\u548c\u5009\u5eab\u88e1\u6c92\u6709\u53ef\u6574\u7406\u7684\u907a\u7269\u3002') + '</div>';
    } else {
      host.innerHTML = vis.map(renderGroup).join('');
    }

    var t = selTotals();
    var sum = document.getElementById('rb-sum');
    if (sum) {
      sum.innerHTML = t.n
        ? '\u5df2\u9078 <b>' + t.n + '</b> \u4ef6\u3000<span class="rb-gold">\ud83d\udcb0 ' + t.gold.toLocaleString() + '</span>\u3000<span class="rb-dia">\ud83d\udd37 ' + t.dia + '</span>'
        : '<span class="rb-dim">\u9ede\u4e00\u5217\u4f86\u9078\u53d6</span>';
    }
    var bd = document.getElementById('rb-dia'), bs = document.getElementById('rb-sell');
    if (bs) bs.disabled = !t.n;
    if (bd) { bd.disabled = !t.n; bd.style.display = diaReady() ? '' : 'none'; }
    var bal = document.getElementById('rb-bal');
    if (bal) bal.innerHTML = diaReady() ? '\ud83d\udd37 <b>' + diaBalance().toLocaleString() + '</b>' : '';
  }

  function renderGroup(g) {
    var picked = selectableRows(g).reduce(function (s, v) { return s + qtyOf(g, v); }, 0);
    var head =
      '<div class="rb-g-head' + (g.expanded ? ' is-open' : '') + '" data-id="' + esc(g.id) + '">' +
        '<img class="rb-ico" src="' + esc(g.icon) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="rb-g-main">' +
          '<div class="rb-g-name">' + esc(g.name) + '</div>' +
          '<div class="rb-g-sub">\u5171 ' + g.total + ' \u4ef6' +
            (g.availTotal ? '\u3000\u53ef\u6574\u7406 <b>' + g.availTotal + '</b>' : '\u3000<span class="rb-dim">\u53ea\u6709\u4fdd\u7559\u7684\u90a3\u4ef6</span>') +
            (g.locked ? '\u3000<span class="rb-lockdim">\ud83d\udd12 ' + g.locked + '</span>' : '') +
          '</div>' +
        '</div>' +
        (picked ? '<span class="rb-count">\u5df2\u9078 ' + picked + '</span>' : '') +
        '<span class="rb-caret">' + (g.expanded ? '\u25be' : '\u25b8') + '</span>' +
      '</div>';
    if (!g.expanded) return '<div class="rb-g">' + head + '</div>';

    var rows = g.variants.map(function (v) {
      var keep = (v.key === g.keepKey);
      var k = rowKey(g.id, v.key);
      var q = qtyOf(g, v);
      var isSel = q > 0;
      var srcTxt = [];
      if (v.inv) srcTxt.push('\u80cc\u5305 ' + v.inv);
      if (v.wh) srcTxt.push('\u5009\u5eab ' + v.wh);
      return '<div class="rb-v' + (isSel ? ' is-sel' : '') + (v.avail > 0 ? '' : ' is-keep') + '"' +
             (v.avail > 0 ? ' data-k="' + esc(k) + '" data-av="' + v.avail + '"' : '') + '>' +
        '<span class="rb-ck' + (isSel ? ' on' : '') + '">' + (v.avail > 0 ? (isSel ? '\u2713' : '') : '\ud83d\udd12') + '</span>' +
        '<span class="rb-v-name">' + fullNameHtml(v.sample) + affixPills(v.sample) + '</span>' +
        '<span class="rb-v-src">' + esc(srcTxt.join('\u30fb')) + '</span>' +
        (isSel && v.avail > 1
          ? '<span class="rb-q">' +
              '<button class="rb-qb" type="button" data-q="-"' + (q <= 1 ? ' disabled' : '') + '>\uff0d</button>' +
              '<input class="rb-qin rb-num" type="number" min="1" max="' + v.avail + '" step="1" inputmode="numeric" value="' + q + '">' +
              '<button class="rb-qb" type="button" data-q="+"' + (q >= v.avail ? ' disabled' : '') + '>\uff0b</button>' +
              '<button class="rb-qb rb-qall" type="button" data-q="all"' + (q >= v.avail ? ' disabled' : '') + '>\u5168\u90e8</button>' +
            '</span>'
          : '') +
        '<span class="rb-v-n">' +
          (keep && v.cnt > v.avail ? '<i class="rb-pill rb-pill-keep">\u4fdd\u7559 1</i>' : '') +
          (v.avail > 0 ? (isSel && v.avail > 1 ? '/ ' : '') + '<b>' + v.avail + '</b> \u4ef6' : '') +
        '</span>' +
        
        (v.avail > 0
          ? '<span class="rb-v-price"><i class="rb-gold">\ud83d\udcb0 ' + (v.gold * (q || v.avail)).toLocaleString() + '</i>' +
            (diaReady() ? '<i class="rb-dia">\ud83d\udd37 ' + ((q || v.avail) * diaOf(v.sample && v.sample.id)) + '</i>' : '') + '</span>'
          : '<span class="rb-v-price"></span>') +
      '</div>';
    }).join('');
    return '<div class="rb-g is-open">' + head + '<div class="rb-vs">' + rows + '</div></div>';
  }

  
  
  function consumeSelected() {
    var p = P();
    if (!p || !Array.isArray(p.inv)) return { ok: false, error: '\u89d2\u8272\u8cc7\u6599\u5c1a\u672a\u5c31\u7dd2\u3002' };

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
      if (!w || !Array.isArray(w.items)) { restoreInv(); return { ok: false, error: '\u8b80\u4e0d\u5230\u5009\u5eab\u8cc7\u6599\uff0c\u8acb\u91cd\u958b\u8996\u7a97\u518d\u8a66\u3002' }; }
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
      if (!okw) { restoreInv(); return { ok: false, error: '\u5009\u5eab\u5beb\u5165\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u8b8a\u52d5\u3002' }; }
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
      ? '\u56de\u6536 ' + t.n + ' \u4ef6\u907a\u7269\uff0c\u63db ' + t.dia + ' \u9846\u9f8d\u4e4b\u947d\u77f3\uff1f'
      : '\u8ce3\u51fa ' + t.n + ' \u4ef6\u907a\u7269\uff0c\u63db ' + t.gold.toLocaleString() + ' \u91d1\u5e63\uff1f';
    if (t.plus) msg += '\n\u5176\u4e2d ' + t.plus + ' \u4ef6\u662f\u5f37\u5316\u904e\u7684\u907a\u7269\uff08+N\uff0f\u7b2c\u4e8c\u8a5e\u7db4\uff0f\u6607\u83ef\uff09\u3002';
    var go = function () { doAction(mode); };
    if (window.AFK_UI && typeof AFK_UI.confirm === 'function') {
      AFK_UI.confirm({ title: mode === 'dia' ? '\u56de\u6536\u63db\u9f8d\u947d' : '\u8ce3\u51fa\u63db\u91d1\u5e63', message: msg + '\n\u4ea4\u51fa\u53bb\u5c31\u62ff\u4e0d\u56de\u4f86\u3002', okText: '\u78ba\u5b9a', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    } else if (typeof confirm === 'function') {
      if (confirm(msg + ' \u4ea4\u51fa\u53bb\u5c31\u62ff\u4e0d\u56de\u4f86\u3002')) go();
    } else { go(); }
  }

  function doAction(mode) {
    var t = selTotals();
    var p = P();
    if (!p || !t.n) return;

    
    var diaGiven = 0;
    if (mode === 'dia') {
      var r = diaAdjust(t.dia);
      if (!r.ok) { toast(r.error || '\u9f8d\u4e4b\u947d\u77f3\u7570\u52d5\u5931\u6557\u3002', true); return; }
      diaGiven = t.dia;
    }

    var res = consumeSelected();
    if (!res.ok) {
      if (diaGiven) diaAdjust(-diaGiven);
      toast(res.error || '\u6574\u7406\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u8b8a\u52d5\u3002', true);
      return;
    }

    var goldBefore = Math.max(0, Math.floor(Number(p.gold) || 0));
    if (mode === 'gold') p.gold = goldBefore + res.gold;

    if (!persistOk()) {   
      if (mode === 'gold') p.gold = goldBefore;
      res.restore();
      if (diaGiven) diaAdjust(-diaGiven);
      toast('\u5b58\u6a94\u5931\u6557\uff0c\u4ec0\u9ebc\u90fd\u6c92\u6709\u8b8a\u52d5\u3002', true);
      return;
    }

    sel = Object.create(null);
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    toast(mode === 'dia'
      ? '\u6574\u7406\u4e86 ' + res.taken + ' \u4ef6\u907a\u7269\uff0c\u7372\u5f97\u9f8d\u4e4b\u947d\u77f3 × ' + diaGiven + '\u3002'
      : '\u6574\u7406\u4e86 ' + res.taken + ' \u4ef6\u907a\u7269\uff0c\u7372\u5f97 ' + res.gold.toLocaleString() + ' \u91d1\u5e63\u3002');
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
            b.innerHTML = '\ud83e\uddf9 \u6574\u7406\u91cd\u8907\u907a\u7269';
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
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div>' +
        '<div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      panel.appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-relicbatch'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px';
    b.textContent = '\ud83c\udffa \u907a\u7269\u6574\u7406';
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
      console.warn('[AFK-relicbatch] \u7f3a\u5c11 isRelic / getSellPrice / DB\uff0c\u907a\u7269\u6574\u7406\u505c\u7528\uff08\u904a\u6232\u7167\u5e38\u904b\u4f5c\uff09\u3002');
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
    console.log('[AFK-relicbatch] hooks OK \u2014 \u907a\u7269\u6574\u7406\uff08\u8ce3\u91d1\u5e63\uff0f\u56de\u6536\u63db\u9f8d\u947d ' + DIA_PER_RELIC + ' \u9846\u30fb\u6bcf\u500b\u907a\u7269\u81ea\u52d5\u7559 ' + KEEP_PER_ID + ' \u4ef6\uff09'
      + (okBook ? '' : '\u30fb\u6536\u96c6\u518a\u5165\u53e3\u672a\u639b\u4e0a'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

}catch(e){try{console.error("[pack] afk-relicbatch.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var MAX = 20;
  var NAME = { poison: '\u4e2d\u6bd2', burn: '\u707c\u71d2' };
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
          try { if (!state.ff) logCombat('<span class="' + getMobColor(m.lv) + '">' + m.n + '</span> \u53d7\u5230' + NAME[kind] + '\u50b7\u5bb3 ' + sum + ' \u9ede\uff08' + (arr.length || 1) + ' \u5c64\uff09\u3002', 'dot'); } catch (e) {}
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
  console.log('[AFK-stackdot] \u5df2\u555f\u7528\uff1a\u53ef\u758a\u5c64\u4e2d\u6bd2\uff0f\u707c\u71d2\uff08\u4e0a\u9650 20 \u5c64\uff09');
})();

}catch(e){try{console.error("[pack] afk-stackdot.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
