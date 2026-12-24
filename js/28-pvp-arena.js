










(function () {
    'use strict';

    const PVP_CARD_PREFIX = 'FB5PVP1:';
    const PVP_ARENA_MAP = 'arena_pvp';
    const PVP_HOME_MAP = 'town_gludin';         
    const PVP_RESULT_DELAY_MS = 900;            
    const PVP_HISTORY_MAX = 20;
    
    const PVP_ATK_MULT_MIN = 0.5;
    const PVP_ATK_MULT_MAX = 2.2;

    
    
    const PVP_CARD_FIELDS = [
        'cls', 'avatar', 'name', 'lv', 'base', 'alloc', 'panacea',
        'eq', 'skills', 'mastery', 'poly', 'buffs', 'classicMode', 'alignmentValue', 'enSeed'
    ];
    
    
    const PVP_SNAPSHOT_D_LIMITS = {
        str: [0, 300], dex: [0, 300], con: [0, 300], int: [0, 300], wis: [0, 300], cha: [0, 300],
        ac: [-2000, 500], mr: [0, 5000], er: [0, 5000], dr: [0, 5000],
        meleeDmg: [-1000, 10000], meleeHit: [-1000, 10000], meleeCrit: [0, 1000], meleeCritDmg: [0, 5000],
        rangedDmg: [-1000, 10000], rangedHit: [-1000, 10000], rangedCrit: [0, 1000], rangedCritDmg: [0, 5000],
        magicDmg: [-1000, 10000], magicHit: [-1000, 10000], magicCrit: [0, 1000], magicCritDmg: [0, 5000],
        extraDmg: [-1000, 10000], extraHit: [-1000, 10000],
        aspd: [0.1, 20], aspdOff: [0, 20], castLock: [1, 1000], supportCastLock: [1, 1000],
        resFire: [-1000, 1000], resWater: [-1000, 1000], resEarth: [-1000, 1000], resWind: [-1000, 1000]
    };

    function _pvpClampFinite(v, lo, hi) {
        v = Number(v);
        return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : null;
    }
    function _pvpCardSnapshot(src) {
        if (!src || !src.d || typeof src.d !== 'object') return null;
        let mhp = _pvpClampFinite(src.mhp, 1, 1000000);
        let mmp = _pvpClampFinite(src.mmp, 0, 1000000);
        if (mhp == null || mmp == null) return null;
        let d = {};
        Object.keys(PVP_SNAPSHOT_D_LIMITS).forEach(function (k) {
            let lim = PVP_SNAPSHOT_D_LIMITS[k], v = _pvpClampFinite(src.d[k], lim[0], lim[1]);
            if (v != null) d[k] = v;
        });
        return { mhp: mhp, mmp: mmp, d: d };
    }
    function _pvpSanitizeSnapshot(raw) {
        if (!raw || typeof raw !== 'object' || !raw.d || typeof raw.d !== 'object') return null;
        let mhp = _pvpClampFinite(raw.mhp, 1, 1000000);
        let mmp = _pvpClampFinite(raw.mmp, 0, 1000000);
        if (mhp == null || mmp == null) return null;
        let d = {};
        Object.keys(PVP_SNAPSHOT_D_LIMITS).forEach(function (k) {
            let lim = PVP_SNAPSHOT_D_LIMITS[k], v = _pvpClampFinite(raw.d[k], lim[0], lim[1]);
            if (v != null) d[k] = v;
        });
        return { mhp: mhp, mmp: mmp, d: d };
    }

    
    const _PVP_B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    function _pvpCompressB64(s) {
        if (s == null) return '';
        let res = LZString._compress(s, 6, function (a) { return _PVP_B64.charAt(a); });
        switch (res.length % 4) {
            case 0: return res;
            case 1: return res + '===';
            case 2: return res + '==';
            default: return res + '=';
        }
    }
    function _pvpDecompressB64(s) {
        if (s == null || s === '') return null;
        return LZString._decompress(s.length, 32, function (i) { return _PVP_B64.indexOf(s.charAt(i)); });
    }

    
    
    function pvpCardBuild(src) {
        let p = src || (typeof player !== 'undefined' ? player : null);
        if (!p || !p.cls) return null;
        let body = {};
        try {
            PVP_CARD_FIELDS.forEach(function (k) {
                if (p[k] !== undefined) body[k] = JSON.parse(JSON.stringify(p[k]));
            });
        } catch (e) { return null; }
        body.inv = [];            
        body.allies = [];         
        body.statuses = {};       
        body.d = {};              
        return {
            v: 2,
            n: String(p.name || '\u7121\u540d'),
            cls: String(p.cls || ''),
            avatar: String(p.avatar || ''),
            lv: Math.max(1, Math.min(100, Math.floor(Number(p.lv) || 1))),
            classic: !!p.classicMode,
            clan: (typeof clanNameForPlayer === 'function' ? (clanNameForPlayer(p) || '') : ''),
            align: (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(p.alignmentValue) : 0,
            stats: _pvpCardSnapshot(p),
            p: body
        };
    }

    
    
    
    function pvpCardSanitize(card) {
        if (!card || typeof card !== 'object' || !card.p || typeof card.p !== 'object') return null;
        let p = card.p;
        if (!p.cls || typeof p.cls !== 'string') return null;
        p.lv = Math.max(1, Math.min(100, Math.floor(Number(p.lv) || 1)));
        card.lv = p.lv;
        
        let clampStats = function (o) {
            if (!o || typeof o !== 'object') return;
            ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) {
                if (o[k] == null) return;
                let v = Math.floor(Number(o[k]) || 0);
                o[k] = Math.max(0, Math.min(100, v));
            });
        };
        clampStats(p.base); clampStats(p.alloc); clampStats(p.panacea);
        
        if (p.eq && typeof p.eq === 'object') {
            Object.keys(p.eq).forEach(function (slot) {
                let it = p.eq[slot];
                if (!it || typeof it !== 'object' || !it.id || !DB.items[it.id]) { delete p.eq[slot]; return; }
                let dd = DB.items[it.id];
                if (dd.type === 'wpn' || dd.type === 'arm' || dd.type === 'acc') {
                    let cap = (typeof enhanceCap === 'function') ? enhanceCap(dd) : 15;
                    it.en = Math.max(-1, Math.min(cap, Math.floor(Number(it.en) || 0)));
                } else { it.en = 0; }
                it.cnt = 1;
                delete it.lock; delete it.gw; delete it.junk;
            });
        } else { p.eq = {}; }
        
        if (Array.isArray(p.skills) && typeof DB !== 'undefined' && DB.skills) {
            p.skills = p.skills.filter(function (sid) { return typeof sid === 'string' && DB.skills[sid]; });
        } else if (!Array.isArray(p.skills)) { p.skills = []; }
        
        if (typeof p.mastery !== 'string') delete p.mastery;
        p.buffs = (p.buffs && typeof p.buffs === 'object') ? p.buffs : {};
        p.statuses = {};
        p.inv = []; p.allies = []; p.d = {};
        
        Object.keys(p).forEach(function (k) {
            if (PVP_CARD_FIELDS.indexOf(k) < 0 && ['inv', 'allies', 'statuses', 'd'].indexOf(k) < 0) delete p[k];
        });
        p.alignmentValue = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(p.alignmentValue) : 0;
        card.align = p.alignmentValue;
        card.n = String(card.n || p.name || '\u7121\u540d').slice(0, 24);
        card.avatar = (typeof TROLL_CLASS_BY_AVATAR !== 'undefined' && TROLL_CLASS_BY_AVATAR[card.avatar]) ? card.avatar : _pvpFallbackAvatar(p.cls);
        card.clan = String(card.clan || '').slice(0, 16);
        card.stats = _pvpSanitizeSnapshot(card.stats);
        if (!card.stats) delete card.stats;   
        return card;
    }
    function _pvpFallbackAvatar(cls) {
        let m = { royal: '\u738b\u5b50', knight: '\u7537\u9a0e\u58eb', mage: '\u7537\u6cd5\u5e2b', elf: '\u7537\u5996\u7cbe', dark: '\u7537\u9ed1\u6697\u5996\u7cbe', illusion: '\u7537\u5e7b\u8853\u58eb', dragon: '\u7537\u9f8d\u9a0e\u58eb', warrior: '\u7537\u6230\u58eb' };
        return m[cls] || '\u7537\u6230\u58eb';
    }

    
    function pvpCardEncode(card) {
        if (!card) return '';
        let json;
        try { json = JSON.stringify(card); } catch (e) { return ''; }
        return PVP_CARD_PREFIX + _pvpCompressB64(_saveWrapPortable(json));   
    }
    
    function pvpCardDecode(str) {
        str = String(str || '').trim();
        if (!str) return null;
        if (str.slice(0, PVP_CARD_PREFIX.length) !== PVP_CARD_PREFIX) return null;
        let packed = str.slice(PVP_CARD_PREFIX.length).replace(/\s+/g, '');
        let raw = null;
        try { raw = _pvpDecompressB64(packed); } catch (e) { return null; }
        if (!raw) return null;
        let u = _saveUnwrap(raw);
        let card = null;
        try { card = JSON.parse(u.payload); } catch (e) { return null; }
        card = pvpCardSanitize(card);
        if (!card) return null;
        return { card: card, signed: !!u.signed, ok: !!u.ok };
    }
    
    function pvpCardFromSlot(slotN) {
        let raw = _saveUnwrap(_lzGet('lineage_idle_save_' + String(slotN))).payload;
        if (!raw) return null;
        let p; try { p = JSON.parse(raw).p; } catch (e) { return null; }
        if (!p || !p.cls) return null;
        return pvpCardSanitize(pvpCardBuild(p));
    }

    
    
    function pvpCardDerive(card) {
        if (!card || !card.p) return null;
        let foe;
        try { foe = JSON.parse(JSON.stringify(card.p)); } catch (e) { return null; }
        foe.buffs = foe.buffs || {}; foe.statuses = {}; foe.eq = foe.eq || {}; foe.skills = foe.skills || [];
        foe.alloc = foe.alloc || { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
        foe.panacea = foe.panacea || { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
        foe.inv = []; foe.allies = []; foe.summon = null; foe.charmed = null; foe.partners = [];
        foe.d = {};   
        delete foe.blessings; delete foe.summonsV2;
        let _save = player, ok = true;
        let _prevRecomputing = (typeof _recomputingAlly !== 'undefined') ? _recomputingAlly : false;
        player = foe;
        if (typeof _recomputingAlly !== 'undefined') _recomputingAlly = true;   
        try { recomputeStats(); } catch (e) { ok = false; }
        if (typeof _recomputingAlly !== 'undefined') _recomputingAlly = _prevRecomputing;
        player = _save;
        try { calcStats(); } catch (e) {}   
        
        let snap = _pvpSanitizeSnapshot(card.stats);
        if (ok && snap) {
            foe.mhp = snap.mhp; foe.mmp = snap.mmp;
            Object.keys(snap.d).forEach(function (k) { foe.d[k] = snap.d[k]; });
        }
        return ok ? foe : null;
    }

    
    
    function _pvpAtkScore(d) {
        d = d || {};
        let dmg = Math.max(Number(d.meleeDmg) || 0, Number(d.rangedDmg) || 0, Number(d.magicDmg) || 0) + (Number(d.extraDmg) || 0);
        let hit = Math.max(Number(d.meleeHit) || 0, Number(d.rangedHit) || 0, Number(d.magicHit) || 0) + (Number(d.extraHit) || 0);
        return { dmg: Math.max(0, dmg), hit: Math.max(0, hit) };
    }
    
    function _pvpEffectiveAspd(derived) {
        let d = (derived && derived.d) || {};
        let main = Math.max(0.1, Number(d.aspd) || 0.67);
        let hasOffhand = !!(derived && derived.eq && derived.eq.offwpn);
        let off = hasOffhand ? Number(d.aspdOff) : 0;
        if (Number.isFinite(off) && off > 0) return Math.max(0.1, 1 / ((1 / main) + (1 / off)));
        return main;
    }
    
    function pvpCardPower(derived) {
        if (!derived || !derived.d) return 0;
        let d = derived.d, atk = _pvpAtkScore(d);
        let hp = Math.max(1, Number(derived.mhp) || 1);
        let acPart = Math.max(0, 10 - (Number(d.ac) || 10)) * 40;        
        let mrPart = Math.max(0, Number(d.mr) || 0) * 25;
        let speedPart = Math.max(0.25, Math.min(6, 0.67 / _pvpEffectiveAspd(derived)));
        let dmgPart = (atk.dmg + atk.hit * 2) * 60 * speedPart;
        return Math.round(hp + acPart + mrPart + dmgPart);
    }

    
    function pvpCardToMob(card) {
        let derived = pvpCardDerive(card);
        if (!derived) return null;
        let d = derived.d || {};
        let mobId = (typeof TROLL_CLASS_BY_AVATAR !== 'undefined' && TROLL_CLASS_BY_AVATAR[card.avatar]) || 'troll_warrior';
        let base = DB.mobs[mobId];
        if (!base) return null;
        let mob = JSON.parse(JSON.stringify(base));
        applyTrollScaling(mob, card.lv);   
        
        let atk = _pvpAtkScore(d);
        let atkRef = 3 + card.lv * 0.6;
        let atkMult = Math.max(PVP_ATK_MULT_MIN, Math.min(PVP_ATK_MULT_MAX, (atk.dmg + atk.hit * 0.5) / atkRef));
        mob.db = Math.max(0, Math.round((Number(mob.db) || 0) * atkMult));
        if (Array.isArray(mob.dmg)) mob.dmg = [mob.dmg[0], Math.max(mob.dmg[0] + 1, Math.round(mob.dmg[1] * atkMult))];
        mob.hit = Math.round((Number(mob.hit) || 0) + atk.hit * 0.5);
        mob._pvpAtkMult = Math.round(atkMult * 100) / 100;
        
        if (Number.isFinite(Number(d.aspd))) mob.atkSpd = Math.max(0.1, Math.min(20, _pvpEffectiveAspd(derived)));
        if (Number.isFinite(Number(d.castLock)) && typeof castLockTicks === 'function') {
            let baseCast = Math.max(1, Number(castLockTicks({ cls: card.cls, avatar: card.avatar })) || 12);
            let castRatio = Math.max(0.25, Math.min(4, Number(d.castLock) / baseCast));
            ['mag', 'mag2', 'mag3', 'mag4', 'mag5'].forEach(function (k) {
                if (mob[k] && Number.isFinite(Number(mob[k].cd))) mob[k].cd = Math.max(1, Math.round(Number(mob[k].cd) * castRatio));
            });
        }
        
        mob.hp = Math.max(1, Math.round(Number(derived.mhp) || mob.hp));
        mob.curHp = mob.hp;
        if (Number.isFinite(Number(d.ac))) mob.ac = Math.round(Number(d.ac));
        if (Number.isFinite(Number(d.mr))) mob.mr = Math.max(0, Math.round(Number(d.mr)));
        if (Number.isFinite(Number(d.er))) mob.er = Math.max(0, Math.round(Number(d.er)));
        if (Number.isFinite(Number(d.dr))) {
            
            let acGap = Math.max(0, 10 - (Number(d.ac) || 10));
            let div = card.cls === 'knight' ? 2 : (['elf', 'dark', 'dragon', 'warrior'].indexOf(card.cls) >= 0 ? 3 : (card.cls === 'illusion' ? 4 : 5));
            let rndMax = Math.floor(acGap / div), rndMin = Math.floor(rndMax / 3);
            mob.dr = Math.max(0, Math.round(Number(d.dr) + (rndMin + rndMax) / 2));
        }
        
        mob.n = card.n;
        mob.race = '\u73a9\u5bb6';
        mob.exp = 0; mob.goldMin = 0; mob.goldMax = 0;
        mob.trollPlayer = true;
        mob._pvpDuelFoe = true;                       
        mob._pvpCls = String(card.cls || '');         
        mob._pvpAvatar = card.avatar;
        mob._pvpAlignment = Number(card.align) || 0;
        mob._npcClanName = card.clan || '';
        mob.img = 'assets/classanim/' + (card.avatar || '\u7537\u6230\u58eb') + 'F/unarmed_idle_0.png';
        if (typeof MOB_ANIM_NAMES !== 'undefined' && typeof MOB_ANIM_ALIAS !== 'undefined') {
            let _dir = '\u73a9\u5bb6' + (card.avatar || '\u7537\u6230\u58eb');
            if (MOB_ANIM_ALIAS[card.n] !== _dir) {
                MOB_ANIM_ALIAS[card.n] = _dir;
                if (typeof _mobAnimCache !== 'undefined') delete _mobAnimCache[card.n];
            }
            MOB_ANIM_NAMES.add(card.n);
            if (typeof MOB_ANIM_SPRITE_SHADOW !== 'undefined') MOB_ANIM_SPRITE_SHADOW.add(card.n);
        }
        mob._pvpPower = pvpCardPower(derived);
        return mob;
    }

    
    
    
    
    
    function pvpArenaPotionBlocked() {
        return !!(_duel && typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
    }

    
    
    
    
    
    function pvpDuelBestSpellKey(m) {
        if (!m || !m._pvpDuelFoe || m._pvpCls !== 'mage' || !m._magCd) return null;
        let best = null, bestAvg = -1;
        ['mag', 'mag2', 'mag3', 'mag4', 'mag5'].forEach(function (k) {
            let sk = m[k];
            if (!sk || !Array.isArray(sk.dmg)) return;
            let _al = (typeof pvpClampAlignment === 'function') ? pvpClampAlignment(m._pvpAlignment || 0) : 0;
            if (sk.reqAlign != null && _al < sk.reqAlign) return;   
            let cd = m._magCd[k];
            if (cd === undefined || cd - 1 > 0) return;             
            let avg = sk.dmg[0] * (sk.dmg[1] + 1) / 2 + (sk.db || 0) + (sk.dbLv ? (m.lv || 0) * (sk.dbLvMult || 1) : 0);
            if (avg > bestAvg) { bestAvg = avg; best = k; }
        });
        return best;
    }

    
    let _duel = null;   

    function pvpArenaActive() { return !!_duel; }
    function pvpArenaTravelLocked() {
        return !!(_duel && typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
    }

    
    
    function _pvpSyncTravelButtons() {
        let locked = pvpArenaTravelLocked();
        let inArena = (typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
        let tp = document.getElementById('btn-teleport');
        if (tp) {
            tp.disabled = locked;
            tp.classList.toggle('opacity-50', locked);
            tp.classList.toggle('cursor-not-allowed', locked);
            tp.title = locked ? '\u6c7a\u9b25\u9032\u884c\u4e2d\u7121\u6cd5\u4f7f\u7528\u77ac\u9593\u79fb\u52d5' : '\u512a\u5148\u4f7f\u7528\u5377\u8ef8\uff0c\u5728\u672c\u5716\u96a8\u6a5f\u79fb\u52d5';
        }
        let rt = document.getElementById('btn-return-town');
        if (!rt) return;
        if (locked) rt.textContent = '\u6295\u964d';
        else if (inArena) rt.textContent = '\u56de\u6751';
        rt.title = locked ? '\u6295\u964d\u4e26\u8a18\u9304\u672c\u5834\u6557\u5317' : '';
        ['bg-emerald-800', 'hover:bg-emerald-700', 'border-emerald-500'].forEach(function (c) { rt.classList.toggle(c, !locked); });
        ['bg-red-800', 'hover:bg-red-700', 'border-red-500'].forEach(function (c) { rt.classList.toggle(c, locked); });
    }

    
    
    
    
    
    let _duelBench = null;
    let _duelBenchOwner = '';   

    function _pvpOwnerKey() { return (player && (String(player.name || '') + '|' + String(player.enSeed || ''))) || ''; }

    function _pvpBenchAllies() {
        if (_duelBench) return;
        if (!player || !Array.isArray(player.allies) || !player.allies.filter(Boolean).length) return;
        _duelBenchOwner = _pvpOwnerKey();
        _duelBench = player.allies;
        player.allies = [];
        try { calcStats(); } catch (e) {}
        try { renderTabs(true); } catch (e) {}
        try { updateUI(); } catch (e) {}
        try { logSys('<span class="text-slate-300">\u2694\ufe0f \u6c7a\u9b25\u662f\u4e00\u5c0d\u4e00\u7684\u8f03\u91cf\uff0c\u4f60\u7684\u5354\u529b\u50ad\u5175\u5728\u5834\u908a\u7b49\u5019\uff08\u4e0d\u6703\u88ab\u89e3\u6563\uff0c\u7d50\u675f\u5f8c\u81ea\u52d5\u6b78\u968a\uff09\u3002</span>'); } catch (e) {}
    }

    function _pvpUnbenchAllies() {
        if (!_duelBench) return;
        let benched = _duelBench, owner = _duelBenchOwner;
        _duelBench = null; _duelBenchOwner = '';
        if (owner !== _pvpOwnerKey()) return;   
        
        
        if (player) {
            let cur = Array.isArray(player.allies) ? player.allies.filter(Boolean) : [];
            if (!cur.length) player.allies = benched;
        }
        try { calcStats(); } catch (e) {}
        try { renderTabs(true); } catch (e) {}
        try { updateUI(); } catch (e) {}
    }

    
    
    
    const _pvpOrigSaveGame = window.saveGame;
    if (typeof _pvpOrigSaveGame === 'function') {
        window.saveGame = function () {
            if (_duelBench && player && Array.isArray(player.allies) && !player.allies.length) {
                let benched = _duelBench;
                player.allies = benched;
                try { return _pvpOrigSaveGame.apply(this, arguments); }
                finally { if (_duelBench === benched) player.allies = []; }
            }
            return _pvpOrigSaveGame.apply(this, arguments);
        };
    }

    
    
    
    function pvpArenaDeathExempt() {
        return !!(_duel && typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
    }

    
    
    function _pvpHidePanels() {
        let m = document.getElementById('pvp-arena-modal'); if (m) m.remove();
        let b = document.getElementById('pvp-arena-entry'); if (b) b.remove();
        try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    }

    
    function pvpArenaEnter() {
        if (typeof mapState === 'undefined' || !mapState) return false;
        if (mapState.current === PVP_ARENA_MAP) return true;
        let sel = document.getElementById('map-select');
        if (sel && !Array.prototype.some.call(sel.options, function (o) { return o.value === PVP_ARENA_MAP; })) {
            let o = document.createElement('option');
            o.value = PVP_ARENA_MAP; o.textContent = '\u6c7a\u9b25\u7af6\u6280\u5834';
            sel.appendChild(o);
        }
        if (sel) sel.value = PVP_ARENA_MAP;
        try { changeMap(true); } catch (e) { return false; }
        return mapState.current === PVP_ARENA_MAP;
    }

    function pvpArenaStart(card) {
        if (!card) return false;
        if (player.dead) { alert('\u4f60\u5df2\u5012\u4e0b\uff0c\u7121\u6cd5\u958b\u59cb\u6c7a\u9b25\u3002'); return false; }
        if (_duel) { alert('\u76ee\u524d\u5df2\u6709\u4e00\u5834\u6c7a\u9b25\u9032\u884c\u4e2d\u3002'); return false; }
        if (typeof mapState === 'undefined' || !mapState) return false;
        if (mapState.current !== PVP_ARENA_MAP) {           
            try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
            if (!pvpArenaEnter()) { alert('\u7121\u6cd5\u9032\u5165\u6c7a\u9b25\u7af6\u6280\u5834\u3002'); return false; }
        }
        let mob = pvpCardToMob(card);
        if (!mob) { alert('\u7121\u6cd5\u89e3\u6790\u9019\u5f35\u540d\u7247\u7684\u89d2\u8272\u8cc7\u6599\uff0c\u8acb\u78ba\u8a8d\u540d\u7247\u5b8c\u6574\u3002'); return false; }
        mapState.mobs = [null, null, null, null, null];
        mob.uid = (typeof uid === 'function') ? uid() : ('pvp' + Date.now());
        mob._born = (typeof _mobBornSeq !== 'undefined') ? ++_mobBornSeq : 1;
        mob._bornMs = Date.now();
        mob._magCd = {};
        mob.justHit = false;
        mob.st = (typeof newMobStatus === 'function') ? newMobStatus() : {};
        if (mob.hard && typeof initHardSkin === 'function') { try { initHardSkin(mob); } catch (e) {} }
        mapState.mobs[0] = mob;
        _duel = { name: card.n, uid: mob.uid, power: mob._pvpPower || 0, startedAt: Date.now() };
        _pvpSyncTravelButtons();
        _pvpBenchAllies();   
        _pvpHidePanels();    
        try { renderMobs(); updateUI(); } catch (e) {}
        _pvpSyncTravelButtons();
        try { logSys('<span class="text-rose-300 font-bold">\u2694\ufe0f \u6c7a\u9b25\u958b\u59cb\uff1a</span>\u5c0d\u624b <span class="text-amber-300 font-bold">' + _pvpEsc(card.n) + '</span>\uff08Lv.' + card.lv + '\u30fb\u6230\u529b ' + (mob._pvpPower || 0).toLocaleString() + '\uff09'); } catch (e) {}
        _pvpRenderPanel();
        return true;
    }

    
    
    
    
    
    
    
    function _pvpClearFoe() {
        try {
            if (typeof mapState === 'undefined' || !mapState || !Array.isArray(mapState.mobs)) return;
            if (!mapState.mobs.some(function (m) { return m && m._pvpDuelFoe; })) return;
            mapState.mobs = [null, null, null, null, null];
            try { renderMobs(); updateUI(); } catch (e) {}
        } catch (e) {}
    }

    function _pvpRecord(win, foeName) {
        if (!player || !player.cls) return;
        if (!win) _pvpClearFoe();   
        _pvpUnbenchAllies();   
        if (!player.pvpArena || typeof player.pvpArena !== 'object') player.pvpArena = { wins: 0, losses: 0, streak: 0, best: 0, history: [] };
        let a = player.pvpArena;
        a.wins = Math.max(0, Number(a.wins) || 0);
        a.losses = Math.max(0, Number(a.losses) || 0);
        a.streak = Number(a.streak) || 0;
        a.best = Math.max(0, Number(a.best) || 0);
        if (!Array.isArray(a.history)) a.history = [];
        if (win) { a.wins++; a.streak = Math.max(0, a.streak) + 1; if (a.streak > a.best) a.best = a.streak; }
        else { a.losses++; a.streak = 0; }
        a.history.unshift({ n: String(foeName || '').slice(0, 24), w: !!win, t: Date.now() });
        if (a.history.length > PVP_HISTORY_MAX) a.history.length = PVP_HISTORY_MAX;
        try {
            logSys(win
                ? '<span class="text-emerald-300 font-bold">\ud83c\udfc6 \u6c7a\u9b25\u52dd\u5229\uff1a</span>\u64ca\u6557 ' + _pvpEsc(foeName) + '\uff01\uff08' + a.wins + ' \u52dd ' + a.losses + ' \u6557\u30fb\u9023\u52dd ' + a.streak + '\uff09'
                : '<span class="text-rose-400 font-bold">\ud83d\udc80 \u6c7a\u9b25\u843d\u6557\uff1a</span>\u6557\u7d66 ' + _pvpEsc(foeName) + '\u3002\uff08' + a.wins + ' \u52dd ' + a.losses + ' \u6557\uff09');
        } catch (e) {}
        _duel = null;
        _pvpSyncTravelButtons();
        try { saveGame(); } catch (e) {}
        _pvpRenderPanel();
        setTimeout(function () { _pvpShowResult(win, foeName); }, PVP_RESULT_DELAY_MS);   
    }

    
    
    
    function _pvpShowResult(win, foeName) {
        if (typeof mapState === 'undefined' || !mapState || mapState.current !== PVP_ARENA_MAP) return;   
        let old = document.getElementById('pvp-result-modal');
        if (old) old.remove();
        let a = (player && player.pvpArena) || { wins: 0, losses: 0, streak: 0 };
        let title = win ? '\u73a9\u5bb6\u7372\u52dd' : '\u6311\u6230\u8005\u7372\u52dd';
        let color = win ? 'text-emerald-300' : 'text-rose-300';
        let icon = win ? '\ud83c\udfc6' : '\ud83d\udc80';
        let overlay = document.createElement('div');
        overlay.id = 'pvp-result-modal';
        
        
        overlay.style.cssText = 'position:fixed;inset:0;z-index:10095;display:flex;align-items:center;justify-content:center;padding:16px;';
        overlay.innerHTML =
            '<div class="text-center" style="width:min(420px,100%);padding:24px;">' +
                '<div class="mb-2" style="font-size:40px;line-height:1;">' + icon + '</div>' +
                '<div class="text-2xl font-bold mb-2 ' + color + '">' + title + '</div>' +
                '<div class="text-sm text-slate-200">\u5c0d\u624b\uff1a' + _pvpEsc(foeName || '') + '</div>' +
                '<div class="text-xs text-slate-400 mb-4">\u76ee\u524d\u6230\u7e3e ' + (a.wins || 0) + ' \u52dd ' + (a.losses || 0) + ' \u6557\u30fb\u9023\u52dd ' + (a.streak || 0) + '</div>' +
                '<div class="flex gap-3">' +
                    '<button type="button" class="btn flex-1 py-2 font-bold" onclick="pvpResultContinue()">\u7e7c\u7e8c</button>' +
                    '<button type="button" class="btn flex-1 py-2 font-bold" onclick="pvpResultReturn()">\u56de\u6751\u838a</button>' +
                '</div>' +
                '<div class="text-xs text-slate-400 leading-relaxed mt-3">\u300c\u7e7c\u7e8c\u300d\u7559\u5728\u7af6\u6280\u5834\u4e26\u88dc\u6eff\u72c0\u614b\uff0c\u53ef\u76f4\u63a5\u958b\u4e0b\u4e00\u5834\uff1b\u300c\u56de\u6751\u838a\u300d\u56de\u5230\u53e4\u9b6f\u4e01\u3002</div>' +
            '</div>';
        document.body.appendChild(overlay);
    }

    
    
    function _pvpRestoreInArena() {
        if (typeof player === 'undefined' || !player || !player.cls) return;
        player.dead = false;
        player.statuses = { stun: 0, freeze: 0, stone: 0, poison: 0, poisonDmg: 0, poisonTick: 0, burn: 0, burnDmg: 0, burnTick: 0, scald: 0, scaldDmg: 0, scaldTick: 0, bleed: 0, bleedDmg: 0, bleedTick: 0, sleep: 0, silence: 0, paralyze: 0, magicseal: 0, armorBreak: 0, slowAtk: 0, cleave: 0, evilAura: 0 };
        let b1 = document.getElementById('btn-revive'); if (b1) b1.classList.add('hidden');
        let b2 = document.getElementById('btn-revive-inplace'); if (b2) b2.classList.add('hidden');
        try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
        player.hp = player.mhp;
        player.mp = player.mmp;
        try { if (typeof reviveDownedMercsAtTown === 'function') reviveDownedMercsAtTown(); } catch (e) {}
        try { if (typeof petsReviveAtTown === 'function') petsReviveAtTown(); } catch (e) {}
        try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
    }

    function pvpResultContinue() {
        let m = document.getElementById('pvp-result-modal'); if (m) m.remove();
        if (!_duel) _pvpClearFoe();   
        _pvpRestoreInArena();
        try { logSys('<span class="text-slate-300">\u2694\ufe0f \u4f60\u7559\u5728\u7af6\u6280\u5834\u6574\u5099\uff0c\u6e96\u5099\u4e0b\u4e00\u5834\u6c7a\u9b25\u3002</span>'); } catch (e) {}
        try { saveGame(); } catch (e) {}
        openPvpArena();   
        _pvpSyncEntryButton();
    }

    function pvpResultReturn() {
        let m = document.getElementById('pvp-result-modal'); if (m) m.remove();
        _pvpReturnHome();
    }

    
    
    
    
    function _pvpReturnHome() {
        try {
            if (typeof player === 'undefined' || !player || !player.cls) return;
            if (_duel) return;                                                        
            if (typeof mapState === 'undefined' || !mapState) return;
            if (mapState.current !== PVP_ARENA_MAP) return;                           
            if (player.dead) {
                player.dead = false;
                let b1 = document.getElementById('btn-revive'); if (b1) b1.classList.add('hidden');
                let b2 = document.getElementById('btn-revive-inplace'); if (b2) b2.classList.add('hidden');
            }
            if (typeof setMapSelectors === 'function') setMapSelectors(PVP_HOME_MAP);
            if (typeof changeMap === 'function') changeMap(true);
            try { logSys('<span class="text-slate-300">\u2694\ufe0f \u6c7a\u9b25\u7d50\u675f\uff0c\u5df4\u9b6f\u7279\u628a\u4f60\u9001\u56de\u4e86\u53e4\u9b6f\u4e01\u6751\u838a\u3002</span>'); } catch (e) {}
            try { saveGame(); } catch (e) {}
        } catch (e) {}
    }

    
    function pvpArenaAbort(reason) {
        _pvpUnbenchAllies();   
        if (!_duel) return;
        _duel = null;
        _pvpSyncTravelButtons();
        if (reason) { try { logSys('<span class="text-slate-400">\u2694\ufe0f \u6c7a\u9b25\u4e2d\u6b62\uff1a' + _pvpEsc(reason) + '</span>'); } catch (e) {} }
        _pvpRenderPanel();
    }

    function pvpArenaSurrender() {
        if (!pvpArenaTravelLocked()) return false;
        let foeName = _duel.name;
        
        mapState.mobs = [null, null, null, null, null];
        try { logSys('<span class="text-rose-300 font-bold">\u2694\ufe0f \u4f60\u5411 ' + _pvpEsc(foeName) + ' \u6295\u964d\u4e86\u3002</span>'); } catch (e) {}
        _pvpRecord(false, foeName);
        try { renderMobs(); updateUI(); } catch (e) {}
        return true;
    }

    
    const _pvpOrigKillMob = window.killMob;
    if (typeof _pvpOrigKillMob === 'function') {
        window.killMob = function (idx) {
            let mob = (typeof mapState !== 'undefined' && mapState && mapState.mobs) ? mapState.mobs[idx] : null;
            let isFoe = !!(mob && mob._pvpDuelFoe && _duel && mob.uid === _duel.uid && !mob._dead);
            if (!isFoe) return _pvpOrigKillMob.apply(this, arguments);

            
            
            let foeName = mob.n || _duel.name;
            mob._dead = true;
            try { vfxKill(mob); } catch (e) {}
            try { playMobKill(mob); } catch (e) {}
            if (mob.curHp > 0) mob.curHp = 0;
            try { logCombat('\u64ca\u6557\u4e86 <span class="' + getMobColor(mob.lv) + '">' + _pvpEsc(foeName) + '</span>\uff01', 'player-heavy'); } catch (e) {}
            try { renderMobs(); updateUI(); } catch (e) {}
            if (typeof state !== 'undefined' && state && !state.inTick && typeof settleDeadMobs === 'function') {
                try { settleDeadMobs(); } catch (e) {}
            }
            _pvpRecord(true, foeName);
        };
    }

    
    const _pvpOrigManualCast = window.manualCast;
    if (typeof _pvpOrigManualCast === 'function') {
        window.manualCast = function (skId) {
            let sk = (typeof DB !== 'undefined' && DB.skills) ? DB.skills[skId] : null;
            if (pvpArenaTravelLocked() && sk && sk.mEff === 'teleport') {
                try { logSys('<span class="text-red-400">\u6c7a\u9b25\u9032\u884c\u4e2d\u7121\u6cd5\u4f7f\u7528\u50b3\u9001\u8853\uff1b\u53ef\u6309\u300c\u6295\u964d\u300d\u7d50\u675f\u672c\u5834\u3002</span>'); } catch (e) {}
                return false;
            }
            return _pvpOrigManualCast.apply(this, arguments);
        };
    }
    const _pvpOrigUseItem = window.useItem;
    if (typeof _pvpOrigUseItem === 'function') {
        window.useItem = function (itemUid) {
            let it = (typeof player !== 'undefined' && player && Array.isArray(player.inv)) ? player.inv.find(function (x) { return x && x.uid === itemUid; }) : null;
            let dd = it && typeof DB !== 'undefined' && DB.items ? DB.items[it.id] : null;
            if (pvpArenaTravelLocked() && dd && dd.eff === 'teleport_scroll') {
                try { logSys('<span class="text-red-400">\u6c7a\u9b25\u9032\u884c\u4e2d\u7121\u6cd5\u4f7f\u7528\u77ac\u9593\u79fb\u52d5\u5377\u8ef8\uff1b\u53ef\u6309\u300c\u6295\u964d\u300d\u7d50\u675f\u672c\u5834\u3002</span>'); } catch (e) {}
                return false;
            }
            return _pvpOrigUseItem.apply(this, arguments);
        };
    }
    const _pvpOrigDoTeleport = window.doTeleport;
    if (typeof _pvpOrigDoTeleport === 'function') {
        window.doTeleport = function () {
            if (pvpArenaTravelLocked()) return false;
            return _pvpOrigDoTeleport.apply(this, arguments);
        };
    }
    const _pvpOrigReturnToTown = window.returnToTown;
    if (typeof _pvpOrigReturnToTown === 'function') {
        window.returnToTown = function () {
            if (pvpArenaTravelLocked()) return pvpArenaSurrender();
            return _pvpOrigReturnToTown.apply(this, arguments);
        };
    }
    const _pvpOrigReturnToPledgeBase = window.returnToPledgeBase;
    if (typeof _pvpOrigReturnToPledgeBase === 'function') {
        window.returnToPledgeBase = function () {
            if (pvpArenaTravelLocked()) return pvpArenaSurrender();
            return _pvpOrigReturnToPledgeBase.apply(this, arguments);
        };
    }
    const _pvpOrigUpdateUI = window.updateUI;
    if (typeof _pvpOrigUpdateUI === 'function') {
        window.updateUI = function () {
            let result = _pvpOrigUpdateUI.apply(this, arguments);
            _pvpSyncTravelButtons();
            return result;
        };
    }

    
    setInterval(function () {
        if (!_duel) return;
        if (typeof player === 'undefined' || !player || !player.cls) { _duel = null; return; }
        if (player.dead) { _pvpRecord(false, _duel.name); return; }
        if (typeof mapState !== 'undefined' && mapState && mapState.current !== PVP_ARENA_MAP) { pvpArenaAbort('\u5df2\u96e2\u958b\u7af6\u6280\u5834'); return; }
        
        let alive = (mapState.mobs || []).some(function (m) { return m && m.uid === _duel.uid && !m._dead; });
        if (!alive) pvpArenaAbort('\u5c0d\u624b\u5df2\u96e2\u5834');
    }, 1000);

    
    function _pvpEsc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function openPvpArena() {
        if (typeof player === 'undefined' || !player || !player.cls) return;
        let old = document.getElementById('pvp-arena-modal');
        if (old) old.remove();
        let overlay = document.createElement('div');
        overlay.id = 'pvp-arena-modal';
        
        
        overlay.style.cssText = 'position:fixed;inset:0;z-index:10090;display:flex;align-items:center;justify-content:center;padding:16px;';
        overlay.innerHTML =
            '<div style="width:min(620px,100%);max-height:92vh;overflow:auto;padding:18px;">' +
                '<div class="flex items-center justify-between mb-3" style="border-bottom:1px solid #594638;padding-bottom:10px;">' +
                    '<h3 class="font-bold" style="font-size:20px;">\u2694\ufe0f \u6c7a\u9b25\u7af6\u6280\u5834</h3>' +
                    '<button type="button" class="btn py-1 px-4" onclick="document.getElementById(\'pvp-arena-modal\').remove()">\u95dc\u9589</button>' +
                '</div>' +
                '<div id="pvp-arena-body-modal"></div>' +
            '</div>';
        document.body.appendChild(overlay);
        _pvpRenderPanel();
    }

    
    
    
    function _pvpPanelBody() {
        return document.getElementById('pvp-arena-body-modal') || document.getElementById('pvp-arena-body');
    }
    
    
    function _pvpField(id) {
        let b = _pvpPanelBody();
        return b ? b.querySelector('#' + id) : null;
    }

    function _pvpRenderPanel() {
        let body = _pvpPanelBody();
        if (!body) return;
        let a = (player && player.pvpArena) || { wins: 0, losses: 0, streak: 0, best: 0, history: [] };
        let inArena = (typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
        let slots = [];
        for (let n = 1; n <= SAVE_SLOT_MAX; n++) {
            if (String(n) === String(currentSlot)) continue;
            let sum = (typeof slotSummary === 'function') ? slotSummary(n) : null;
            if (sum) slots.push({ n: n, label: '\u5b58\u6a94' + n + '\u3000' + (sum.name || '\u672a\u547d\u540d') + '\uff08' + sum.cls + ' Lv.' + sum.lv + '\uff09' });
        }
        
        
        
        
        
        let CARD = 'bg-slate-800/60 border border-slate-600 rounded p-3 mb-3';
        let HEAD = 'text-amber-300 font-bold mb-2';
        let NOTE = 'text-xs text-slate-400 leading-relaxed';
        let FIELD = 'w-full text-xs';
        let FIELD_S = 'resize:vertical;height:70px;padding:8px;word-break:break-all;border-radius:4px;';
        let html = '';
        
        html += '<div class="' + CARD + ' text-center" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">' +
            '<div><div class="text-xs text-slate-400">\u52dd</div><b class="text-emerald-300 text-lg">' + (a.wins || 0) + '</b></div>' +
            '<div><div class="text-xs text-slate-400">\u6557</div><b class="text-rose-300 text-lg">' + (a.losses || 0) + '</b></div>' +
            '<div><div class="text-xs text-slate-400">\u9023\u52dd</div><b class="text-amber-300 text-lg">' + (a.streak || 0) + '</b></div>' +
            '<div><div class="text-xs text-slate-400">\u6700\u9ad8\u9023\u52dd</div><b class="text-violet-300 text-lg">' + (a.best || 0) + '</b></div>' +
            '</div>';
        
        if (_duel) {
            html += '<div class="' + CARD + '">' +
                '<b class="text-rose-300">\u6c7a\u9b25\u9032\u884c\u4e2d\uff1a</b><span class="text-sm text-slate-200">' + _pvpEsc(_duel.name) + '\uff08\u6230\u529b ' + (_duel.power || 0).toLocaleString() + '\uff09</span>' +
                '<div class="' + NOTE + ' mt-2">\u95dc\u9589\u672c\u8996\u7a97\u5373\u53ef\u89c0\u6230\u3002\u64ca\u6557\u5c0d\u624b\uff1d\u52dd\uff1b\u81ea\u5df1\u5012\u4e0b\uff1d\u6557\u3002</div>' +
                '</div>';
        }
        
        html += '<div class="' + CARD + '">' +
            '<div class="' + HEAD + '">\u2460 \u6211\u7684\u5c0d\u6230\u540d\u7247</div>' +
            '<div class="' + NOTE + ' mb-2">\u628a\u4e0b\u9762\u9019\u4e32\u5b57\u7d66\u5c0d\u624b\uff0c\u4ed6\u5c31\u80fd\u6311\u6230\u4f60\u3002\u540d\u7247\u53ea\u542b\u6230\u9b25\u8cc7\u6599\uff08\u8077\u696d\uff0f\u7b49\u7d1a\uff0f\u516d\u7dad\uff0f\u88dd\u5099\uff0f\u6280\u80fd\uff0f\u7cbe\u901a\uff09\uff0c\u4e0d\u542b\u80cc\u5305\u3001\u5009\u5eab\u8207\u91d1\u5e63\u3002</div>' +
            '<textarea id="pvp-my-card" readonly class="' + FIELD + ' text-sky-300" style="' + FIELD_S + '"></textarea>' +
            '<div class="flex gap-2 mt-2">' +
                '<button type="button" class="btn flex-1 py-2 font-bold" onclick="pvpCopyMyCard()">\u8907\u88fd\u540d\u7247</button>' +
                '<button type="button" class="btn flex-1 py-2" onclick="pvpDownloadMyCard()">\u5b58\u6210\u6a94\u6848</button>' +
            '</div></div>';
        
        html += '<div class="' + CARD + '">' +
            '<div class="' + HEAD + '">\u2461 \u9078\u64c7\u5c0d\u624b</div>';
        if (slots.length) {
            html += '<div class="' + NOTE + ' mb-2">\u672c\u6a5f\u5176\u4ed6\u5b58\u6a94\u4f4d\uff08\u514d\u4ea4\u63db\u540d\u7247\uff09\uff1a</div>' +
                '<div class="flex gap-2 mb-3">' +
                '<select id="pvp-slot-sel" class="flex-1 text-sm" style="padding:6px;border-radius:4px;">' +
                slots.map(function (s) { return '<option value="' + s.n + '">' + _pvpEsc(s.label) + '</option>'; }).join('') +
                '</select>' +
                '<button type="button" class="btn py-2 px-4 font-bold shrink-0" onclick="pvpChallengeSlot()">\u6311\u6230</button>' +
                '</div>';
        }
        html += '<div class="' + NOTE + ' mb-2">\u8cbc\u4e0a\u5c0d\u624b\u540d\u7247\uff1a</div>' +
            '<textarea id="pvp-foe-card" placeholder="\u8cbc\u4e0a FB5PVP1: \u958b\u982d\u7684\u540d\u7247\u5b57\u4e32" class="' + FIELD + ' text-slate-200" style="' + FIELD_S + '"></textarea>' +
            '<button type="button" class="btn w-full py-2 mt-2 font-bold" onclick="pvpChallengePasted()">\u89e3\u6790\u540d\u7247\u4e26\u6311\u6230</button>' +
            '</div>';
        if (!inArena) {
            html += '<div class="' + CARD + ' text-sm text-sky-300">\ud83d\udeaa \u6309\u4e0b\u6311\u6230\u5f8c\uff0c\u7ba1\u7406\u8005\u6703\u76f4\u63a5\u628a\u4f60\u9001\u9032\u6c7a\u9b25\u7af6\u6280\u5834\u3002</div>';
        }
        
        if (a.history && a.history.length) {
            html += '<div class="' + CARD + '">' +
                '<div class="' + HEAD + '">\u8fd1\u671f\u6230\u7e3e</div>' +
                '<div class="text-sm" style="max-height:150px;overflow:auto;line-height:1.9;">' +
                a.history.map(function (h) {
                    return '<div><span class="' + (h.w ? 'text-emerald-300' : 'text-rose-300') + ' font-bold">' + (h.w ? '\u52dd' : '\u6557') + '</span>\u3000<span class="text-slate-300">' + _pvpEsc(h.n) + '</span></div>';
                }).join('') + '</div></div>';
        }
        html += '<div class="' + NOTE + ' mt-3">\u6c7a\u9b25\u4e0d\u7d66\u7d93\u9a57\u8207\u91d1\u5e63\uff0c\u53ea\u8a18\u9304\u52dd\u8ca0\u6230\u7e3e\uff1b\u843d\u6557\u5b8c\u5168\u7121\u640d\u5931\uff08\u4e0d\u6263\u7d93\u9a57\u3001\u4e0d\u6389\u88dd\u5099\u3001\u4e0d\u5f71\u97ff\u6027\u5411\u503c\uff09\u3002\u4efb\u4e00\u65b9\u5012\u4e0b\u5373\u5206\u51fa\u52dd\u8ca0\uff0c\u63a5\u8457\u53ef\u9078\u64c7\u7559\u5728\u7af6\u6280\u5834\u518d\u6230\u6216\u56de\u53e4\u9b6f\u4e01\u6751\u838a\u3002\u5c0d\u624b\u6703\u9084\u539f\u540d\u7247\u532f\u51fa\u6642\u7684\u6838\u5fc3\u653b\u9632\u3001\u8840\u91cf\u3001\u653b\u901f\u8207\u65bd\u6cd5\u901f\u5ea6\uff1b\u8077\u696d\u653b\u64ca\u8207\u6280\u80fd\u4ecd\u4f9d\u6c7a\u9b25\u66f2\u7dda\u5e73\u8861\u3002</div>';
        body.innerHTML = html;
        let ta = body.querySelector('#pvp-my-card');   
        if (ta) ta.value = pvpCardEncode(pvpCardBuild());
    }

    
    function renderPvpArenaNPC(contentDiv) {
        if (!contentDiv) return;
        
        contentDiv.innerHTML =
            '<div class="text-slate-300 text-sm leading-relaxed mb-3">' +
                '\u5df4\u9b6f\u7279\uff1a\u60f3\u77e5\u9053\u81ea\u5df1\u7684\u672c\u4e8b\u5230\u54ea\uff1f\u628a\u4f60\u7684<b class="text-amber-300">\u5c0d\u6230\u540d\u7247</b>\u4ea4\u7d66\u5c0d\u624b\uff0c\u6216\u662f\u62ff\u4ed6\u7684\u540d\u7247\u4f86\u2014\u2014\u6211\u5b89\u6392\u5834\u5730\uff0c\u5269\u4e0b\u7684\u9760\u4f60\u81ea\u5df1\u3002' +
                '<div class="text-xs text-slate-400 mt-2">\u6c7a\u9b25\u4e0d\u7d66\u7d93\u9a57\u8207\u91d1\u5e63\uff0c\u53ea\u7559\u4e0b\u52dd\u8ca0\uff1b\u843d\u6557\u5b8c\u5168\u7121\u640d\u5931\u3002</div>' +
            '</div>' +
            '<div id="pvp-arena-body"></div>';
        _pvpRenderPanel();
    }

    
    function pvpCopyMyCard() {
        let ta = _pvpField('pvp-my-card');
        if (!ta) return;
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        if (!ok && navigator.clipboard) { try { navigator.clipboard.writeText(ta.value); ok = true; } catch (e) {} }
        alert(ok ? '\u540d\u7247\u5df2\u8907\u88fd\uff0c\u8cbc\u7d66\u5c0d\u624b\u5373\u53ef\u3002' : '\u8907\u88fd\u5931\u6557\uff0c\u8acb\u624b\u52d5\u5168\u9078\u8907\u88fd\u3002');
    }
    function pvpDownloadMyCard() {
        let card = pvpCardBuild();
        if (!card) return;
        let blob = new Blob([pvpCardEncode(card)], { type: 'text/plain' });
        let url = URL.createObjectURL(blob);
        let a = document.createElement('a');
        a.href = url; a.download = '\u5c0d\u6230\u540d\u7247_' + (card.n || '\u89d2\u8272') + '_Lv' + card.lv + '.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }
    function pvpChallengeSlot() {
        let sel = _pvpField('pvp-slot-sel');
        if (!sel) return;
        let card = pvpCardFromSlot(sel.value);
        if (!card) { alert('\u8b80\u53d6\u8a72\u5b58\u6a94\u4f4d\u5931\u6557\u3002'); return; }
        pvpArenaStart(card);   
    }
    function pvpChallengePasted() {
        let ta = _pvpField('pvp-foe-card');
        if (!ta) return;
        let res = pvpCardDecode(ta.value);
        if (!res) { alert('\u540d\u7247\u683c\u5f0f\u7121\u6cd5\u8fa8\u8b58\u3002\u8acb\u78ba\u8a8d\u5b8c\u6574\u8907\u88fd\u4e86 FB5PVP1: \u958b\u982d\u7684\u5b57\u4e32\u3002'); return; }
        if (!res.ok && !confirm('\u9019\u5f35\u540d\u7247\u7684\u7c3d\u7ae0\u4e0d\u7b26\uff08\u53ef\u80fd\u88ab\u7de8\u8f2f\u904e\uff09\u3002\u4ecd\u8981\u6311\u6230\u55ce\uff1f')) return;
        pvpArenaStart(res.card);   
    }

    
    const _pvpOrigChangeMap = window.changeMap;
    if (typeof _pvpOrigChangeMap === 'function') {
        window.changeMap = function () {
            let before = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
            let result = _pvpOrigChangeMap.apply(this, arguments);
            let after = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
            if (after !== before) {
                if (before === PVP_ARENA_MAP && _duel) pvpArenaAbort('\u5df2\u96e2\u958b\u7af6\u6280\u5834');
                if (after === PVP_ARENA_MAP && !_duel) { try { openPvpArena(); } catch (e) {} }   
            }
            _pvpSyncEntryButton();
            return result;
        };
    }
    
    function _pvpSyncEntryButton() {
        _pvpSyncTravelButtons();
        let inArena = (typeof mapState !== 'undefined' && mapState && mapState.current === PVP_ARENA_MAP);
        let btn = document.getElementById('pvp-arena-entry');
        if (!inArena || _duel || document.getElementById('pvp-result-modal')) { if (btn) btn.remove(); return; }   
        if (btn) return;
        btn = document.createElement('button');
        btn.id = 'pvp-arena-entry';
        btn.type = 'button';
        btn.textContent = '\u2694\ufe0f \u6c7a\u9b25\u9762\u677f';
        btn.style.cssText = 'position:fixed;top:12px;right:12px;z-index:10050;border:1px solid #b91c1c;border-radius:8px;background:#7f1d1d;color:#fee2e2;font-weight:700;padding:8px 14px;cursor:pointer;box-shadow:0 4px 16px #000a;';
        btn.onclick = function () { openPvpArena(); };
        document.body.appendChild(btn);
    }
    setInterval(_pvpSyncEntryButton, 2000);

    
    window.pvpCardBuild = pvpCardBuild;
    window.pvpCardEncode = pvpCardEncode;
    window.pvpCardDecode = pvpCardDecode;
    window.pvpCardSanitize = pvpCardSanitize;
    window.pvpCardFromSlot = pvpCardFromSlot;
    window.pvpCardDerive = pvpCardDerive;
    window.pvpCardPower = pvpCardPower;
    window.pvpCardToMob = pvpCardToMob;
    window.pvpDuelBestSpellKey = pvpDuelBestSpellKey;   
    window.pvpArenaPotionBlocked = pvpArenaPotionBlocked;   
    window.pvpArenaStart = pvpArenaStart;
    window.pvpArenaEnter = pvpArenaEnter;
    window.renderPvpArenaNPC = renderPvpArenaNPC;
    window.pvpArenaActive = pvpArenaActive;
    window.pvpArenaTravelLocked = pvpArenaTravelLocked;
    window.pvpArenaDeathExempt = pvpArenaDeathExempt;   
    window.pvpArenaSurrender = pvpArenaSurrender;
    window.pvpResultContinue = pvpResultContinue;       
    window.pvpResultReturn = pvpResultReturn;
    window.pvpArenaAbort = pvpArenaAbort;
    window.openPvpArena = openPvpArena;
    window.pvpCopyMyCard = pvpCopyMyCard;
    window.pvpDownloadMyCard = pvpDownloadMyCard;
    window.pvpChallengeSlot = pvpChallengeSlot;
    window.pvpChallengePasted = pvpChallengePasted;
})();
