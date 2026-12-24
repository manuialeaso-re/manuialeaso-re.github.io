

(function (global) {
    'use strict';

    const DATA = global.SIEGE_GUARD_DATA || { units:{}, skills:{}, stages:{}, pools:{} };
    const VERSION = 2;
    const ENTRY_GOLD = 1000000;
    const MIN_LEVEL = 40;
    const MIN_MERCS = 3;
    const COOLDOWN_MS = 72 * 60 * 60 * 1000;
    const DURATION_MS = 30 * 60 * 1000;

    
    
    
    const CASTLES = [
        { id:'kent', name:'\u80af\u7279\u57ce', icon:'\ud83c\udff0', enabled:true, legacy:true, row:1, col:2, palette:['#4a1519','#1f0b0d','#c15b5f','#fde7a3','#ef5b61','rgba(239,91,97,.24)'] },
        { id:'windwood', name:'\u98a8\u6728\u57ce', icon:'\ud83c\udf32', enabled:true, legacy:true, row:1, col:4, palette:['#143b2d','#091d16','#4f9b76','#c7f9d8','#42d392','rgba(66,211,146,.22)'] },
        { id:'heine', name:'\u6d77\u97f3\u57ce', icon:'\ud83c\udf0a', enabled:true, legacy:true, row:2, col:1, palette:['#123851','#091c29','#4d9ac2','#c9efff','#45bfe8','rgba(69,191,232,.22)'] },
        { id:'orc_fortress', name:'\u5996\u9b54\u5821', icon:'\ud83e\ude93', enabled:false, row:3, col:2, palette:['#3b3215','#1d180a','#8f7e35','#f2e7a5','#a6c957','rgba(166,201,87,.18)'] },
        { id:'giran', name:'\u5947\u5ca9\u57ce', icon:'\ud83d\udcb0', enabled:false, row:2, col:5, palette:['#4b300d','#241704','#bd8330','#ffefad','#efa83b','rgba(239,168,59,.22)'] },
        { id:'dwarf_castle', name:'\u4f8f\u5112\u57ce', icon:'\u2692', enabled:false, row:3, col:4, palette:['#303941','#151a1f','#82909b','#e4edf2','#c98a5d','rgba(201,138,93,.18)'] },
        { id:'aden', name:'\u4e9e\u4e01\u57ce', icon:'\ud83d\udc51', enabled:false, row:2, col:3, palette:['#3a2457','#190e2a','#c5a64f','#fff0a8','#ad8df2','rgba(197,166,79,.28)'] }
    ];
    const LEGACY_CASTLES = new Set(CASTLES.filter(c => c.legacy).map(c => c.id));

    const STAGES = [
        { id:'kent_outer_line', name:'\u57ce\u5916\u6230\u7dda', map:'siege_v2_kent_outer', mapName:'\u80af\u7279\u57ce\u5916\u6230\u7dda', type:'kill', target:50, poolId:'kent_standard_guards', slots:5, bg:'assets/area/siege-v2/\u80af\u7279\u6751.png' },
        { id:'kent_gate_battle', name:'\u6b63\u9580\u653b\u5805', map:'siege_v2_kent_gate', mapName:'\u80af\u7279\u57ce\u6b63\u9580', type:'target', target:1, unitId:'kent_gate_v2', slots:1, bg:'assets/area/siege-v2/\u80af\u7279\u57ce\u9580HD.png' },
        { id:'kent_tower_guard', name:'\u5b88\u8b77\u5854\u9632\u885b\u7dda', map:'siege_v2_kent_tower_guard', mapName:'\u80af\u7279\u5b88\u8b77\u5854\u9632\u885b\u7dda', type:'kill', target:50, poolId:'kent_standard_guards', slots:5, bg:'assets/area/siege-v2/\u80af\u7279\u5916\u57ce.png' },
        { id:'kent_tower_battle', name:'\u5b88\u8b77\u5854\u6c7a\u6230', map:'siege_v2_kent_tower', mapName:'\u80af\u7279\u5b88\u8b77\u5854', type:'target', target:1, unitId:'kent_tower_v2', slots:1, bg:'assets/area/siege-v2/\u80af\u7279\u57ce\u5167HD.png' },
        { id:'kent_lord_battle', name:'\u57ce\u4e3b\u6c7a\u6230', map:'siege_v2_kent_lord', mapName:'\u80af\u7279\u5167\u57ce', type:'target', target:1, unitId:'castle_lord_kent', slots:1, bg:'assets/area/siege-v2/\u80af\u7279\u57ce\u5167HD1.png' }
    ];
    const STAGE_BY_ID = Object.fromEntries(STAGES.map((s, i) => [s.id, Object.assign({ index:i }, s)]));
    const STAGE_BY_MAP = Object.fromEntries(STAGES.map(s => [s.map, s]));

    const UNIT_ASSET = {
        kent_blue_shark_patrol: 'assets/castle/\u80af\u7279\u57ce/\u80af\u7279\u5c08\u5c6c\u5b88\u8ecd/\u85cd\u8272\u9bca\u9b5a\u5de1\u5b88',
        kent_blue_shark_warrior: 'assets/castle/\u80af\u7279\u57ce/\u80af\u7279\u5c08\u5c6c\u5b88\u8ecd/\u85cd\u8272\u9bca\u9b5a\u6230\u58eb',
        kent_blue_shark_spearman: 'assets/castle/\u80af\u7279\u57ce/\u80af\u7279\u5c08\u5c6c\u5b88\u8ecd/\u85cd\u8272\u9bca\u9b5a\u69cd\u5175',
        kent_blue_shark_mage: 'assets/castle/\u80af\u7279\u57ce/\u80af\u7279\u5c08\u5c6c\u5b88\u8ecd/\u85cd\u8272\u9bca\u9b5a\u6cd5\u5e2b',
        castle_lord_kent: 'assets/castle/\u57ce\u4e3b/\u80af\u7279\u57ce\u4e3b'
    };

    const ANIM = {
        kent_blue_shark_patrol: profile(UNIT_ASSET.kent_blue_shark_patrol, { idle:10, attack:8, hurt:2, death:13 }, true),
        kent_blue_shark_warrior: profile(UNIT_ASSET.kent_blue_shark_warrior, { idle:12, attack:4, hurt:2, death:12 }, true),
        kent_blue_shark_spearman: profile(UNIT_ASSET.kent_blue_shark_spearman, { idle:12, attack:6, hurt:2, death:12 }, true),
        kent_blue_shark_mage: profile(UNIT_ASSET.kent_blue_shark_mage, { idle:7, attack:8, skill:9, hurt:2, death:13 }, true),
        castle_lord_kent: profile(UNIT_ASSET.castle_lord_kent, { idle:12, attack1:5, attack2:5, skill1:7, hurt:2, death:23 }, true),
        kent_gate_v2: profile('assets/castle/\u57ce\u9580/\u57ce\u9580\u5de6', { idle:{ count:1, file:'death' }, death:5 }, false, 'assets/castle/\u57ce\u9580/\u57ce\u9580\u53f3'),
        kent_tower_v2: profile('assets/castle/\u5b88\u8b77\u5854/\u5b88\u8b77\u5854', { idle:{ count:1, file:'death' }, death:20 }, false)
    };

    function profile(base, actions, shadow, rightBase) {
        let out = { base, shadow:!!shadow, rightBase:rightBase || '', fps:8, actions:{} };
        Object.keys(actions).forEach(k => {
            let v = actions[k];
            out.actions[k] = typeof v === 'number'
                ? { count:v, file:k, start:1, loop:k === 'idle' }
                : Object.assign({ start:1, loop:k === 'idle' }, v);
        });
        return out;
    }

    function num(v, fallback) {
        let n = Number(v);
        return Number.isFinite(n) ? n : (fallback || 0);
    }
    function optionalNum(v, fallback) {
        return v == null || v === '' ? fallback : num(v, fallback);
    }
    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
    function esc(v) {
        if (typeof clanEsc === 'function') return clanEsc(String(v == null ? '' : v));
        return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }
    function activeMercs() {
        return GiranPartyView.combatAllies().filter(a => a && !a._downed && num(a.curHp, 0) > 0);
    }
    function stageOf(s) { return STAGE_BY_ID[s && s.stageId] || STAGES[0]; }
    function isV2(s) { return !!(s && s.active && s.version === VERSION); }
    function log(msg) { try { logSys(msg); } catch (e) {} }
    function nextUid() { try { return uid(); } catch (e) { return 'siege-v2-' + Date.now() + '-' + Math.random().toString(36).slice(2); } }
    function nextBorn() { try { return ++_mobBornSeq; } catch (e) { return Date.now() + Math.random(); } }
    function statusBag() { try { return newMobStatus(); } catch (e) { return {}; } }

    function cooldownText(ms) {
        if (ms <= 0) return '\u53ef\u5ba3\u6230';
        let h = Math.floor(ms / 3600000), m = Math.ceil((ms % 3600000) / 60000);
        return `${h} \u5c0f\u6642 ${m} \u5206\u9418`;
    }
    function eligibility(city) {
        let clan = typeof clanGetModeInfo === 'function' ? clanGetModeInfo(player) : null;
        let held = clan ? clan.castle : null;
        let s = player.siege || {};
        let remain = Math.max(0, num(s.cooldownUntil, 0) - Date.now());
        if (!clan) return { ok:false, reason:'\u5c1a\u672a\u52a0\u5165\u8840\u76df' };
        if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) return { ok:false, reason:'\u6b64\u6a21\u5f0f\u6c92\u6709\u53ef\u5ba3\u6230\u7684\u738b\u65cf\u76df\u4e3b' };
        if (s.active) return { ok:false, reason:'\u653b\u57ce\u6230\u9032\u884c\u4e2d' };
        if ((player.lv || 1) < MIN_LEVEL) return { ok:false, reason:`\u9700\u8981 Lv.${MIN_LEVEL}` };
        if ((player.gold || 0) < ENTRY_GOLD) return { ok:false, reason:'\u9700\u8981 1,000,000 \u91d1\u5e63' };
        if (activeMercs().length < MIN_MERCS) return { ok:false, reason:`\u81f3\u5c11\u9700\u8981 ${MIN_MERCS} \u540d\u53ef\u6230\u9b25\u50ad\u5175` };
        if (held === city) return { ok:false, reason:'\u76ee\u524d\u6301\u6709' };
        if (remain > 0) return { ok:false, reason:'\u51b7\u537b ' + cooldownText(remain) };
        return { ok:true, reason:'\u53ef\u5ba3\u6230' };
    }

    function legacyEligibility(city, held) {
        let clan = typeof clanGetModeInfo === 'function' ? clanGetModeInfo(player) : null;
        let s = player.siege || {};
        if (!clan) return { ok:false, reason:'\u5c1a\u672a\u52a0\u5165\u8840\u76df' };
        if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) return { ok:false, reason:'\u6b64\u6a21\u5f0f\u6c92\u6709\u53ef\u5ba3\u6230\u7684\u738b\u65cf\u76df\u4e3b' };
        if (s.active) return { ok:false, reason:'\u653b\u57ce\u6230\u9032\u884c\u4e2d' };
        if ((held || clan.castle) === city) return { ok:false, reason:'\u76ee\u524d\u6301\u6709' };
        return { ok:true, reason:'\u820a\u5236\u653b\u57ce\u30fb\u7121\u7b49\u7d1a\u3001\u8cbb\u7528\u8207\u51b7\u537b\u9650\u5236' };
    }

    function castleChoiceStyle(c) {
        let p = c.palette;
        return [
            `grid-column:${c.col} / span 2`,   
            `grid-row:${c.row}`,
            `--siege-bg-a:${p[0]}`,
            `--siege-bg-b:${p[1]}`,
            `--siege-border:${p[2]}`,
            `--siege-text:${p[3]}`,
            `--siege-accent:${p[4]}`,
            `--siege-glow:${p[5]}`
        ].join(';');
    }

    function renderCastleChoice(c, held) {
        let rule = c.legacy
            ? legacyEligibility(c.id, held)
            : (c.enabled ? eligibility(c.id) : { ok:false, reason:'\u968e\u6bb5\u8207\u6578\u503c\u8cc7\u6599\u672a\u5b8c\u6210' });
        let defender = c.enabled && typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender(c.id, player) : null;
        let defenderText = defender ? `<span class="siege-castle-defender">\u5b88\u57ce\u8840\u76df\uff1a${esc(defender.name)}</span>` : '';
        let stateClass = rule.ok ? 'is-open' : 'is-locked';
        let capitalClass = c.id === 'aden' ? ' siege-castle-capital' : '';
        return `<button type="button" data-castle="${c.id}" class="btn siege-castle-choice ${stateClass}${capitalClass}" style="${castleChoiceStyle(c)}" ${rule.ok ? `onclick="startSiege('', '${c.id}')"` : 'disabled'}>
            <span class="siege-castle-title"><span class="siege-castle-icon" aria-hidden="true">${c.icon}</span>${esc(c.name)}</span>
            <span class="siege-castle-status">${held === c.id ? '\u76ee\u524d\u6301\u6709' : esc(rule.reason)}</span>${defenderText}
        </button>`;
    }

    function openV2SiegeSelect(faction, targetEl) {
        let clan = typeof clanGetModeInfo === 'function' ? clanGetModeInfo(player) : null;
        if (!clan) { alert('\u4f60\u5c1a\u672a\u52a0\u5165\u8840\u76df\uff0c\u7121\u6cd5\u5ba3\u5e03\u653b\u57ce\u6230\u3002'); return; }
        if (typeof clanCanSiege === 'function' && !clanCanSiege(player)) { alert('\u6b64\u6a21\u5f0f\u6c92\u6709\u5275\u7acb\u8840\u76df\u7684\u738b\u65cf\uff0c\u7121\u6cd5\u653b\u57ce\u3002'); return; }
        let held = typeof rememberCastleOwnerCity === 'function' ? rememberCastleOwnerCity(clan.castle) : clan.castle;
        let el = targetEl || document.getElementById('interaction-content'); if (!el) return;
        el.innerHTML = `<div class="flex flex-col gap-4 p-2">
            <div class="text-center text-amber-200 font-bold text-lg">\u5ba3\u5e03\u57ce\u6230</div>
            <div class="siege-castle-grid">${CASTLES.map(c => renderCastleChoice(c, held)).join('')}</div>
            <div class="text-xs leading-relaxed text-slate-400 border-t border-slate-700 pt-3">\u80af\u7279\u3001\u98a8\u6728\u3001\u6d77\u97f3\u4f7f\u7528\u539f\u6709\u653b\u57ce\u6d41\u7a0b\uff1b\u5176\u9918\u57ce\u6c60\u6703\u5728\u968e\u6bb5\u3001\u57ce\u4e3b\u80fd\u529b\u8207\u5730\u5716\u8cc7\u6599\u88dc\u9f4a\u5f8c\u958b\u653e\u3002</div>
        </div>`;
    }

    function openPreparation(city) {
        city = city || 'kent';
        let c = CASTLES.find(x => x.id === city);
        if (!c || !c.enabled) { alert('\u6b64\u57ce\u6c60\u7684\u57ce\u6230\u8cc7\u6599\u5c1a\u672a\u5b8c\u6210\u3002'); return; }
        let rule = eligibility(city);
        if (!rule.ok) { alert(rule.reason); return; }
        if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(STAGES[0].map)) return;
        let el = document.getElementById('interaction-content'); if (!el) return;
        let mercs = activeMercs();
        el.innerHTML = `<div class="flex flex-col gap-4 p-2">
            <div class="text-center text-amber-200 font-bold text-lg">\u80af\u7279\u57ce\u6230\u524d\u96c6\u7d50</div>
            <div class="grid grid-cols-3 gap-2 text-center text-sm">
                <div class="bg-slate-800/70 border border-slate-600 rounded p-2"><div class="text-slate-400 text-xs">\u7b49\u7d1a</div><div class="text-sky-200 font-bold">Lv.${player.lv || 1}</div></div>
                <div class="bg-slate-800/70 border border-slate-600 rounded p-2"><div class="text-slate-400 text-xs">\u9032\u5834\u8cbb</div><div class="text-yellow-300 font-bold">1,000,000</div></div>
                <div class="bg-slate-800/70 border border-slate-600 rounded p-2"><div class="text-slate-400 text-xs">\u50ad\u5175</div><div class="text-emerald-300 font-bold">${mercs.length} \u540d</div></div>
            </div>
            <div class="bg-slate-900/70 border border-amber-700/60 rounded p-3 text-sm text-slate-300 leading-relaxed">\u9650\u6642 30 \u5206\u9418\uff0c\u4f9d\u5e8f\u7a81\u7834\u57ce\u5916\u6230\u7dda\u3001\u6b63\u9580\u3001\u5b88\u8b77\u5854\u9632\u885b\u7dda\u3001\u5b88\u8b77\u5854\u8207\u80af\u7279\u57ce\u4e3b\u3002\u5b8c\u6210\u6216\u5931\u6557\u5f8c\u9032\u5165 72 \u5c0f\u6642\u51b7\u537b\u3002</div>
            <div class="grid grid-cols-2 gap-2">
                <button class="btn py-3 bg-slate-700 hover:bg-slate-600 border-slate-500" onclick="openSiegeSelect()">\u8fd4\u56de</button>
                <button class="btn py-3 bg-red-950 hover:bg-red-900 border-red-600 text-red-100 font-bold" onclick="siegeV2BeginKent()">\u958b\u59cb\u653b\u57ce</button>
            </div>
        </div>`;
    }

    function buildQueue(poolId, count) {
        let rows = (DATA.pools && DATA.pools[poolId] || []).filter(r => r && r.enabled !== false && DATA.units[r.unitId] && DATA.units[r.unitId].enabled !== false);
        let out = [];
        for (let i = 0; i < count && rows.length; i++) {
            let total = rows.reduce((sum, r) => sum + Math.max(1, num(r.weight, 1)), 0);
            let roll = Math.random() * total, pick = rows[rows.length - 1];
            for (let r of rows) { roll -= Math.max(1, num(r.weight, 1)); if (roll <= 0) { pick = r; break; } }
            out.push(pick.unitId);
        }
        return out;
    }

    function resolveLevel(u) {
        if (u.levelMode === 'fixed') return Math.max(1, num(u.fixedLevel, player.lv || 1));
        return clamp((player.lv || 1) + num(u.levelOffset, 0), num(u.minLevel, 1), num(u.maxLevel, 999));
    }
    function calcDr(u, lv) {
        if (u.fixedDrFormula === 'min_cap_floor_level') return Math.min(num(u.drCap, 0), num(u.drBase, 0) + Math.floor(lv / Math.max(1, num(u.drDiv, 9999)))) + num(u.extraDr, 0);
        return num(u.dr, num(u.extraDr, 0));
    }

    function damageMultiplier(mob) {
        let mult = 1;
        if (mob._siegeLineReduction) {
            let others = (mapState.mobs || []).filter(m => m && m !== mob && !m._dead && m.curHp > 0 && m._siegeKentGuard).length;
            mult *= 1 - Math.min(mob._siegeLineCap || 0, others * mob._siegeLineReduction);
        }
        if (mob._siegeLowHpReduction && mob.curHp < mob.hp * mob._siegeLowHpThreshold) mult *= 1 - mob._siegeLowHpReduction;
        if ((mob._siegeHolyUntil || 0) > Date.now()) mult *= 0.70;
        if (mob._siegeLastDefenseActive) mult *= 0.70;
        if ((mob._siegeFatigueUntil || 0) > Date.now()) mult *= 1.15;
        return Math.max(0.05, mult);
    }

    function installDamageGate(mob) {
        let hpValue = num(mob.curHp, mob.hp);
        Object.defineProperty(mob, 'curHp', {
            enumerable:true,
            configurable:true,
            get() { return hpValue; },
            set(v) {
                let next = Number(v);
                if (!Number.isFinite(next)) return;
                if (next < hpValue && !mob._siegeRawHpWrite) {
                    let incoming = hpValue - next;
                    next = hpValue - Math.max(1, Math.floor(incoming * damageMultiplier(mob)));
                    triggerAnim(mob, 'hurt');
                }
                hpValue = Math.max(0, Math.min(num(mob.hp, hpValue), next));
            }
        });
        mob._siegeSetHpRaw = function (v) {
            mob._siegeRawHpWrite = true;
            mob.curHp = v;
            mob._siegeRawHpWrite = false;
        };
    }

    function buildUnit(unitId) {
        let u = DATA.units && DATA.units[unitId]; if (!u) return null;
        let lv = resolveLevel(u);
        let hp = Math.max(1, Math.round(lv * num(u.hpCoef, 10) + num(u.hpFixed, 0)));
        let mp = u.mp != null ? Math.max(0, Math.round(num(u.mp, 0))) : Math.max(0, Math.round(lv * num(u.mpCoef, 0) + num(u.mpFixed, 0)));
        let asset = UNIT_ASSET[unitId] || '';
        let mob = {
            id:'siege_v2_' + unitId,
            n:u.name || unitId,
            lv,
            s:u.role === 'commander' ? 'L' : 'S',
            beh:'\u4e3b\u52d5',
            race:u.role === 'commander' ? '\u57ce\u4e3b' : '\u653b\u57ce\u5b88\u8ecd',
            siegeEnemy:true,
            siegeV2:true,
            siegeGenerated:true,
            siegeUnitId:unitId,
            _siegeKentGuard:unitId.indexOf('kent_blue_shark_') === 0,
            e:u.element || 'none',
            hp,
            curHp:hp,
            mp,
            mmp:mp,
            ac:-Math.abs(num(u.acBase, 0)) - Math.floor(lv / Math.max(1, num(u.acDiv, 9999))),
            mr:Math.round(num(u.mrBase, 0) + Math.floor(lv / Math.max(1, num(u.mrDiv, 9999)))),
            hit:num(u.hit, 0),
            dr:calcDr(u, lv),
            atkSpd:optionalNum(u.finalAtkSpd, num(u.atkSpd, 2)),
            dmg:[Math.max(1, num(u.diceCount, 1)), Math.max(1, num(u.diceSides, 1))],
            db:Math.round(num(u.dmgFixed, 0) + lv * num(u.dmgLevelMult, 0)),
            matk:num(u.matk, 0),
            exp:0,
            goldMin:0,
            goldMax:0,
            noGold:true,
            boss:u.role === 'commander',
            img:asset ? asset + '/idle_01.png' : 'assets/icons/monsters/default.png',
            siegeAnimId:unitId,
            uid:nextUid(),
            _born:nextBorn(),
            _bornMs:Date.now(),
            _magCd:{},
            justHit:false,
            st:statusBag(),
            _siegeLowHpThreshold:num(u.lowHpThreshold, 0.35),
            _siegeLowHpReduction:num(u.lowHpFinalReduction, 0),
            _siegeLineReduction:num(u.lineDrPerUnit, 0),
            _siegeLineCap:num(u.lineDrCap, 0)
        };
        if (unitId === 'castle_lord_kent') {
            mob.mag = {
                skn:'\u7834\u9663\u7a81\u523a', type:'extra_attack', cd:100, chance:1,
                atkDmg:[u.diceCount || 3, Math.max(1, Math.round((u.diceSides || 8) * 1.5))],
                atkDb:Math.round(mob.db * 1.5), _siegeHeavy:true
            };
        }
        installDamageGate(mob);
        return mob;
    }

    function buildBuilding(unitId) {
        let lv = clamp((player.lv || 1) + 5, 45, 105);
        let isGate = unitId === 'kent_gate_v2';
        let hp = isGate ? 60000 : Math.max(1, 500 * (player.lv || 1));
        let mob = {
            id:'siege_v2_' + unitId,
            n:isGate ? '\u80af\u7279\u57ce\u9580' : '\u80af\u7279\u5b88\u8b77\u5854',
            lv,
            s:'L',
            beh:'\u88ab\u52d5',
            race:'\u5efa\u7bc9',
            siegeEnemy:true,
            siegeV2:true,
            siegeGenerated:true,
            siegeUnitId:unitId,
            e:'none',
            hp,
            curHp:hp,
            ac:10,
            mr:0,
            
            dr:isGate ? 6 : 10,
            atkSpd:2,
            dmg:[0, 0],
            db:0,
            hit:0,
            exp:0,
            goldMin:0,
            goldMax:0,
            noGold:true,
            noAttack:true,
            boss:true,
            hard:false,
            img:(isGate ? 'assets/castle/\u57ce\u9580/\u57ce\u9580\u5de6' : 'assets/castle/\u5b88\u8b77\u5854/\u5b88\u8b77\u5854') + '/death_01.png',
            siegeAnimId:unitId,
            uid:nextUid(),
            _born:nextBorn(),
            _bornMs:Date.now(),
            _magCd:{},
            justHit:false,
            st:statusBag()
        };
        installDamageGate(mob);
        return mob;
    }

    function prepareStage(stageId, reset) {
        let s = player.siege, stage = STAGE_BY_ID[stageId]; if (!s || !stage) return false;
        s.stageId = stage.id;
        s.stageIndex = stage.index;
        if (reset || !Array.isArray(s.stageQueue)) s.stageQueue = stage.type === 'kill' ? buildQueue(stage.poolId, stage.target) : [stage.unitId];
        if (reset) {
            s.stageProgress = 0;
            s.stageSpawned = 0;
            s.stageMobHp = null;
        }
        return true;
    }

    function spawnForStage(idx) {
        let s = player.siege, stage = stageOf(s);
        if (!isV2(s) || mapState.current !== stage.map) return false;
        if (stage.type === 'target') {
            if (idx !== 1 || (mapState.mobs || []).some(m => m && !m._dead && m.siegeV2)) { mapState.mobs[idx] = null; return true; }
            let mob = stage.unitId === 'castle_lord_kent' ? buildUnit(stage.unitId) : buildBuilding(stage.unitId);
            if (!mob) { mapState.mobs[idx] = null; return true; }
            if (num(s.stageMobHp, 0) > 0 && num(s.stageMobHp, 0) < mob.hp) mob._siegeSetHpRaw(s.stageMobHp);
            mapState.mobs[idx] = mob;
            return true;
        }
        if (!Array.isArray(s.stageQueue)) prepareStage(stage.id, true);
        if (num(s.stageProgress, 0) >= stage.target || num(s.stageSpawned, 0) >= s.stageQueue.length) { mapState.mobs[idx] = null; return true; }
        let mob = buildUnit(s.stageQueue[s.stageSpawned++]);
        mapState.mobs[idx] = mob;
        return true;
    }

    function fillStage() {
        let s = player.siege, stage = stageOf(s);
        if (!isV2(s) || mapState.current !== stage.map) return;
        if (!Array.isArray(mapState.mobs)) mapState.mobs = [null, null, null, null, null];
        if (!Array.isArray(mapState.spawnAt)) mapState.spawnAt = [null, null, null, null, null];
        while (mapState.mobs.length < 5) mapState.mobs.push(null);
        while (mapState.spawnAt.length < 5) mapState.spawnAt.push(null);
        for (let i = 0; i < 5; i++) {
            mapState.spawnAt[i] = null;
            if (!mapState.mobs[i]) spawnForStage(i);
        }
        mapState.targetIdx = -1;
        renderMobs();
        updateUI();
    }

    function enterStage(stageId, reset) {
        let stage = STAGE_BY_ID[stageId]; if (!stage || !player.siege) return;
        prepareStage(stageId, reset !== false);
        log(`<span class="text-amber-200 font-bold">\u80af\u7279\u57ce\u6230\uff1a${stage.name}</span>${stage.type === 'kill' ? `\uff0c\u64ca\u7834\u5b88\u8ecd ${stage.target} \u540d\u3002` : `\uff0c\u6467\u6bc0\u3010${stage.unitId === 'kent_gate_v2' ? '\u80af\u7279\u57ce\u9580' : stage.unitId === 'kent_tower_v2' ? '\u80af\u7279\u5b88\u8b77\u5854' : '\u80af\u7279\u57ce\u4e3b'}\u3011\u3002`}`);
        setMapSelectors(stage.map);
        changeMap(true);
        fillStage();
        saveGame();
    }

    function beginKent() {
        let rule = eligibility('kent');
        if (!rule.ok) { alert(rule.reason); return; }
        if (!confirm('\u78ba\u5b9a\u63d0\u4ea4 1,000,000 \u91d1\u5e63\u4e26\u958b\u59cb\u80af\u7279\u57ce\u6230\u55ce\uff1f')) return;
        player.gold -= ENTRY_GOLD;
        let old = player.siege || {};
        let defender = typeof npcClanCastleDefender === 'function' ? npcClanCastleDefender('kent', player) : null;
        player.siege = {
            version:VERSION,
            active:true,
            city:'kent',
            stageId:STAGES[0].id,
            stageIndex:0,
            stageProgress:0,
            stageSpawned:0,
            stageQueue:[],
            stageMobHp:null,
            startedAt:Date.now(),
            endTime:Date.now() + DURATION_MS,
            kills:0,
            deaths:0,
            result:null,
            cooldownUntil:0,
            accCdUntil:num(old.accCdUntil, 0),
            npcDefenderClanId:defender ? defender.id : null,
            entryGold:ENTRY_GOLD
        };
        log('<span class="text-red-300 font-bold">\u80af\u7279\u57ce\u6230\u958b\u59cb\u3002</span>\u4e94\u9053\u9632\u7dda\u5df2\u5c55\u958b\uff0c\u65bc 30 \u5206\u9418\u5167\u64ca\u6557\u80af\u7279\u57ce\u4e3b\u5373\u53ef\u4f54\u9818\u57ce\u6c60\u3002');
        enterStage(STAGES[0].id, true);
    }

    function finish(result, reason) {
        let s = player.siege; if (!isV2(s)) return;
        let defenderId = s.npcDefenderClanId || null;
        s.active = false;
        s.result = result;
        s.endTime = Date.now();
        s.cooldownUntil = Date.now() + COOLDOWN_MS;
        s.stageMobHp = null;
        if ((player._siegeKentDefDownUntil || 0) > 0) {
            player._siegeKentDefDownUntil = 0;
            calcStats();
        }
        let won = result === 'win';
        if (won) {
            let setResult = typeof clanSetCastle === 'function' ? clanSetCastle('kent') : { ok:false };
            if (setResult && setResult.ok) {
                if (typeof rememberCastleOwnerCity === 'function') rememberCastleOwnerCity('kent');
                if (typeof npcClanOnSiegeResult === 'function') npcClanOnSiegeResult('kent', 'win', defenderId);
                log('<span class="text-yellow-300 font-bold">\u80af\u7279\u57ce\u6230\u7372\u52dd\u3002</span>\u8840\u76df\u5df2\u4f54\u9818\u80af\u7279\u57ce\u3002');
            } else {
                won = false;
                s.result = 'claim_failed';
                if (typeof rememberCastleOwnerCity === 'function') rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
                log('<span class="text-red-400 font-bold">\u57ce\u6230\u7372\u52dd\uff0c\u4f46\u8840\u76df\u57ce\u5821\u8cc7\u6599\u5beb\u5165\u5931\u6557\u3002</span>');
            }
        } else {
            if (typeof rememberCastleOwnerCity === 'function') rememberCastleOwnerCity(typeof clanGetCastleCity === 'function' ? clanGetCastleCity(player) : null);
            if (typeof npcClanOnSiegeResult === 'function') npcClanOnSiegeResult('kent', 'lose', defenderId);
            log(`<span class="text-slate-300 font-bold">\u80af\u7279\u57ce\u6230\u5931\u6557\u3002</span>${esc(reason || '\u672a\u80fd\u5728\u6642\u9650\u5167\u5b8c\u6210\u653b\u57ce\u3002')}`);
        }
        let timer = document.getElementById('siege-timer'); if (timer) timer.classList.add('hidden');
        let dest = won && typeof siegeVictoryActive === 'function' && siegeVictoryActive() ? 'town_kent_castle' : getHomeTown();
        setMapSelectors(dest);
        changeMap(true);
        updateUI();
        saveGame();
    }

    function handleV2Kill(mob) {
        let s = player.siege; if (!isV2(s) || !mob || !mob.siegeV2) return false;
        let stage = stageOf(s);
        s.kills = num(s.kills, 0) + 1;
        s.stageProgress = Math.min(stage.target, num(s.stageProgress, 0) + 1);
        s.stageMobHp = null;
        if (s.stageProgress < stage.target) {
            if (stage.type === 'kill' && (s.stageProgress % 5 === 0 || s.stageProgress === 1)) log(`<span class="text-amber-200">${stage.name}\uff1a${s.stageProgress}/${stage.target}</span>`);
            if (s.stageProgress % 5 === 0) saveGame();
            return true;
        }
        let next = STAGES[stage.index + 1];
        if (next) enterStage(next.id, true);
        else finish('win');
        return true;
    }

    function saveTargetHp() {
        let s = player.siege; if (!isV2(s)) return false;
        let stage = stageOf(s); if (stage.type !== 'target') return true;
        let mob = (mapState.mobs || []).find(m => m && m.siegeV2 && m.siegeUnitId === stage.unitId && !m._dead);
        if (mob) s.stageMobHp = mob.curHp;
        return true;
    }

    function mageSupportTick(now) {
        let live = (mapState.mobs || []).filter(m => m && m.siegeV2 && !m._dead && m.curHp > 0);
        let mages = live.filter(m => m.siegeUnitId === 'kent_blue_shark_mage');
        for (let mage of mages) {
            if ((mage._siegeSoulCd || 0) <= now && mage.mp >= 20) {
                let t = live.find(m => (m._siegeSoulUntil || 0) <= now);
                if (t) {
                    mage.mp -= 20; mage._siegeSoulCd = now + 2000;
                    t._siegeSoulUntil = now + 1200000;
                    t._siegeSoulBonusHp = Math.floor(t.hp * 0.20);
                    t._siegeSoulBonusMp = Math.floor((t.mmp || 0) * 0.20);
                    t.hp += t._siegeSoulBonusHp; t._siegeSetHpRaw(t.curHp + t._siegeSoulBonusHp);
                    t.mmp = (t.mmp || 0) + t._siegeSoulBonusMp; t.mp = Math.min(t.mmp, (t.mp || 0) + t._siegeSoulBonusMp);
                    triggerAnim(mage, 'skill');
                }
            }
            if ((mage._siegeHolyCd || 0) <= now && mage.mp >= 30) {
                let targets = live.filter(m => (m._siegeHolyUntil || 0) <= now).sort((a, b) => (a.curHp / a.hp) - (b.curHp / b.hp));
                if (targets.length) {
                    mage.mp -= 30; mage._siegeHolyCd = now + 8000; targets[0]._siegeHolyUntil = now + 32000;
                    triggerAnim(mage, 'skill');
                }
            }
            if ((mage._siegeFireCd || 0) <= now && mage.mp >= 16 && !player.dead) {
                mage.mp -= 16; mage._siegeFireCd = now + 5000;
                castMobMagic(mage, { skn:'\u71c3\u71d2\u7684\u706b\u7403', dmg:[5,9], db:num(mage.matk, 0), ele:'fire', alwaysHit:true });
            }
        }
        for (let m of live) {
            if (m._siegeSoulBonusHp && (m._siegeSoulUntil || 0) <= now) {
                let hpBonus = m._siegeSoulBonusHp, mpBonus = m._siegeSoulBonusMp || 0;
                m.hp = Math.max(1, m.hp - hpBonus); m._siegeSetHpRaw(Math.min(m.curHp, m.hp));
                m.mmp = Math.max(0, (m.mmp || 0) - mpBonus); m.mp = Math.min(m.mp || 0, m.mmp);
                m._siegeSoulBonusHp = 0; m._siegeSoulBonusMp = 0;
            }
        }
    }

    function lordTick(now) {
        let lord = (mapState.mobs || []).find(m => m && m.siegeUnitId === 'castle_lord_kent' && !m._dead && m.curHp > 0);
        if (!lord) return;
        if (!lord._siegeLastDefenseUsed && lord.curHp < lord.hp * 0.35) {
            lord._siegeLastDefenseUsed = true;
            lord._siegeLastDefenseActive = true;
            lord._siegeLastDefenseUntil = now + 8000;
            lord.ac -= 5; lord.mr += 30;
            triggerAnim(lord, 'skill1');
            log('<span class="text-red-300 font-bold">\u80af\u7279\u57ce\u4e3b\u65bd\u5c55\u300c\u80af\u7279\u6700\u5f8c\u9632\u7dda\u300d\uff01</span>');
        }
        if (lord._siegeLastDefenseActive && now >= lord._siegeLastDefenseUntil) {
            lord._siegeLastDefenseActive = false;
            lord.ac += 5; lord.mr -= 30;
            lord._siegeFatigueUntil = now + 4000;
            lord.atkSpd *= 1.25;
            log('<span class="text-emerald-300">\u80af\u7279\u57ce\u4e3b\u9032\u5165\u5b88\u5099\u75b2\u52de\u3002</span>');
        }
        if (lord._siegeFatigueUntil && now >= lord._siegeFatigueUntil && !lord._siegeFatigueRestored) {
            lord._siegeFatigueRestored = true;
            lord.atkSpd /= 1.25;
        }
    }

    function tickV2() {
        let s = player.siege, timer = document.getElementById('siege-timer');
        if (!isV2(s)) return false;
        let stage = stageOf(s), rem = Math.max(0, num(s.endTime, 0) - Date.now());
        if (timer) {
            let mm = Math.floor(rem / 60000), ss = Math.floor((rem % 60000) / 1000);
            let progress = stage.type === 'kill' ? `${s.stageProgress || 0}/${stage.target}` : (() => {
                let m = (mapState.mobs || []).find(x => x && x.siegeV2 && !x._dead);
                return m ? `${Math.max(0, Math.ceil(m.curHp / m.hp * 100))}%` : '\u6e96\u5099\u4e2d';
            })();
            timer.textContent = `\u80af\u7279\u57ce\u6230\uff5c${stage.name} ${progress}\uff5c${mm}:${String(ss).padStart(2, '0')}`;
            timer.classList.remove('hidden');
        }
        if (rem <= 0) { finish('lose', '\u653b\u57ce\u6642\u9593\u5df2\u7d50\u675f\u3002'); return true; }
        if ((player._siegeKentDefDownUntil || 0) > 0 && state.ticks >= player._siegeKentDefDownUntil) {
            player._siegeKentDefDownUntil = 0;
            calcStats();
        }
        if (mapState.current === stage.map) {
            mageSupportTick(Date.now());
            if (stage.id === 'kent_lord_battle') lordTick(Date.now());
        }
        return true;
    }

    function getV2Areas() {
        let s = player.siege;
        if (!isV2(s)) return null;
        let stage = stageOf(s);
        return [{ v:stage.map, t:`${stage.mapName}\uff08${stage.index + 1}/5\uff09` }];
    }

    function frameName(cfg, layer, frame) {
        let suffix = layer === 'shadow' ? '_s' : '';
        return `${cfg.file || 'idle'}${suffix}_${String(frame).padStart(2, '0')}.png`;
    }
    function actionFor(mob, requested) {
        let p = ANIM[mob.siegeAnimId]; if (!p) return 'idle';
        if (requested === 'attack') return p.actions.attack ? 'attack' : (p.actions.attack1 ? 'attack1' : 'idle');
        if (requested === 'skill') return p.actions.skill ? 'skill' : (p.actions.skill1 ? 'skill1' : actionFor(mob, 'attack'));
        return p.actions[requested] ? requested : 'idle';
    }
    function triggerAnim(mob, requested) {
        if (!mob || !mob.siegeV2 || typeof state !== 'undefined' && state.ff) return;
        let key = actionFor(mob, requested), p = ANIM[mob.siegeAnimId], cfg = p && p.actions[key]; if (!cfg) return;
        let now = Date.now(), cur = mob._siegeV2Anim;
        if (cur && cur.key === key && now - cur.at < 80) return;
        if (cur && cur.key !== 'idle') {
            let oldCfg = p.actions[cur.key];
            if (oldCfg && now - cur.at < oldCfg.count * (1000 / p.fps) && requested !== 'death' && requested !== 'hurt') return;
        }
        mob._siegeV2Anim = { key, at:now };
    }

    function ensureLayer(inner, cls, before) {
        let el = inner.querySelector('.' + cls);
        if (!el) {
            el = document.createElement('img'); el.className = cls; el.alt = ''; el.draggable = false;
            if (before) inner.insertBefore(el, before); else inner.appendChild(el);
        }
        return el;
    }
    function applyAnimations() {
        if (document.hidden || typeof state !== 'undefined' && state.ff || !mapState || !mapState.mobs) return;
        let ml = document.getElementById('mob-list'); if (!ml) return;
        let byUid = new Map(mapState.mobs.filter(Boolean).map(m => [String(m.uid), m]));
        let now = Date.now();
        ml.querySelectorAll('.mob-target[data-uid]').forEach(card => {
            let mob = byUid.get(String(card.getAttribute('data-uid'))); if (!mob || !mob.siegeV2) return;
            let p = ANIM[mob.siegeAnimId]; if (!p) return;
            let inner = card.querySelector('.mob-img-inner'), body = inner && inner.querySelector('img:not(.mob-anim-shadow):not(.mob-anim-weapon):not(.mob-anim-weapon2):not(.siege-v2-shadow):not(.siege-v2-right)');
            if (!inner || !body) return;
            inner.classList.add('siege-v2-anim');
            if (p.rightBase) inner.classList.add('siege-v2-gate');
            let act = mob._siegeV2Anim || { key:'idle', at:now };
            let cfg = p.actions[act.key] || p.actions.idle;
            let elapsed = Math.floor((now - act.at) / (1000 / p.fps));
            if (!cfg.loop && elapsed >= cfg.count) {
                act = mob._siegeV2Anim = { key:'idle', at:now };
                cfg = p.actions.idle; elapsed = 0;
            }
            let frame = cfg.start + (cfg.loop ? elapsed % cfg.count : Math.min(cfg.count - 1, elapsed));
            body.src = `${p.base}/${frameName(cfg, 'body', frame)}`;
            if (p.shadow) {
                let shadow = ensureLayer(inner, 'siege-v2-shadow', body);
                shadow.src = `${p.base}/${frameName(cfg, 'shadow', frame)}`;
            }
            if (p.rightBase) {
                let right = ensureLayer(inner, 'siege-v2-right');
                right.src = `${p.rightBase}/${frameName(cfg, 'body', frame)}`;
            }
        });
    }

    function playDeath(mob) {
        if (!mob || !mob.siegeV2 || document.hidden || typeof state !== 'undefined' && state.ff) return;
        let p = ANIM[mob.siegeAnimId], cfg = p && p.actions.death; if (!cfg) return;
        let ml = document.getElementById('mob-list'), card = ml && ml.querySelector(`.mob-target[data-uid="${mob.uid}"]`);
        let body = card && card.querySelector('.mob-img-inner img:not(.siege-v2-shadow):not(.siege-v2-right)');
        let layer = typeof _vfxLayer === 'function' ? _vfxLayer() : null; if (!body || !layer) return;
        let r = body.getBoundingClientRect(), ghost = document.createElement('img');
        ghost.className = 'vfx-ghost siege-v2-death'; ghost.style.left = (r.left + r.width / 2) + 'px'; ghost.style.top = (r.top + r.height / 2) + 'px'; ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
        layer.appendChild(ghost);
        let i = 0, draw = () => { ghost.src = `${p.base}/${frameName(cfg, 'body', cfg.start + i)}`; };
        draw();
        let iv = setInterval(() => { i++; if (i >= cfg.count || !ghost.isConnected) { clearInterval(iv); ghost.remove(); return; } draw(); }, 1000 / p.fps);
        setTimeout(() => { clearInterval(iv); if (ghost.isConnected) ghost.remove(); }, cfg.count * (1000 / p.fps) + 1500);
    }

    function installCss() {
        if (document.getElementById('siege-v2-style')) return;
        let style = document.createElement('style'); style.id = 'siege-v2-style';
        style.textContent = `
            .siege-castle-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:1fr;gap:.95rem .8rem;width:100%;align-items:stretch}
            .siege-castle-choice{position:relative;display:flex;width:100%;height:100%;min-width:0;min-height:92px;padding:.65rem .5rem;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;text-align:center;background:linear-gradient(145deg,var(--siege-bg-a),var(--siege-bg-b));border:1px solid var(--siege-border);color:var(--siege-text);box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 3px 10px var(--siege-glow);transition:filter .16s ease,transform .16s ease,box-shadow .16s ease}
            .siege-castle-choice::after{content:"";position:absolute;right:12%;bottom:0;left:12%;height:3px;background:var(--siege-accent);box-shadow:0 0 8px var(--siege-glow);opacity:.9}
            .siege-castle-choice.is-open:hover{filter:brightness(1.13);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 5px 14px var(--siege-glow)}
            .siege-castle-choice.is-locked{cursor:not-allowed;filter:saturate(.7) brightness(.74);opacity:.84}
            .siege-castle-choice.siege-castle-capital{box-shadow:inset 0 0 0 1px rgba(255,240,168,.14),inset 0 1px 0 rgba(255,255,255,.12),0 3px 12px var(--siege-glow)}
            .siege-castle-title{display:flex;min-width:0;align-items:center;justify-content:center;gap:.32rem;font-size:1rem;font-weight:800;line-height:1.2;color:var(--siege-text)}
            .siege-castle-icon{font-size:1.08rem;line-height:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.72))}
            .siege-castle-status,.siege-castle-defender{display:block;max-width:100%;margin-top:.35rem;font-size:.7rem;line-height:1.25;color:rgba(226,232,240,.88);overflow-wrap:anywhere}
            .siege-castle-defender{margin-top:.2rem;color:rgba(203,213,225,.82)}
            @media(max-width:480px){.siege-castle-grid{gap:.4rem}.siege-castle-choice{min-height:104px;padding:.55rem .3rem}.siege-castle-title{gap:.2rem;font-size:.86rem}.siege-castle-icon{font-size:.95rem}.siege-castle-status,.siege-castle-defender{font-size:.63rem}}
            .siege-v2-anim{position:relative;display:inline-block}.siege-v2-shadow,.siege-v2-right{position:absolute;inset:0;width:100%;height:100%;padding:.25rem;object-fit:contain;pointer-events:none}.siege-v2-shadow{z-index:0;mix-blend-mode:multiply}.siege-v2-anim>img:not(.siege-v2-shadow):not(.siege-v2-right){position:relative;z-index:1}.siege-v2-right{z-index:2;transform:translateX(34%)}.siege-v2-gate>img:not(.siege-v2-shadow):not(.siege-v2-right){transform:translateX(-34%)}`;
        document.head.appendChild(style);
    }

    const old = {
        openSiegeSelect:global.openSiegeSelect,
        startSiege:global.startSiege,
        endSiege:global.endSiege,
        siegeTick:global.siegeTick,
        saveSiegeBossHp:global.saveSiegeBossHp,
        handleSiegeKill:global.handleSiegeKill,
        getSiegeAreas:global.getSiegeAreas,
        spawnMob:global.spawnMob,
        changeMap:global.changeMap,
        mobAnimTrigger:global._mobAnimTrigger,
        mobAnimApply:global._mobAnimApply,
        castMobMagic:global.castMobMagic,
        vfxKill:global.vfxKill,
        calcStats:global.calcStats
    };

    global.openSiegeSelect = openV2SiegeSelect;
    global.startSiege = function (faction, city) {
        city = city || 'kent';
        if (LEGACY_CASTLES.has(city) || (global.__afkLegacyCastles && global.__afkLegacyCastles.has(city))) return old.startSiege ? old.startSiege(faction, city) : undefined;    
        return openPreparation(city);
    };
    global.endSiege = function (result) { if (isV2(player.siege)) finish(result === 'win' ? 'win' : 'lose'); else if (old.endSiege) old.endSiege(result); };
    global.siegeTick = function () { if (!tickV2() && old.siegeTick) old.siegeTick(); };
    global.saveSiegeBossHp = function () { if (!saveTargetHp() && old.saveSiegeBossHp) old.saveSiegeBossHp(); };
    global.handleSiegeKill = function (mob) { if (!handleV2Kill(mob) && old.handleSiegeKill) old.handleSiegeKill(mob); };
    global.getSiegeAreas = function () { return getV2Areas() || (old.getSiegeAreas ? old.getSiegeAreas() : []); };
    global.spawnMob = function (idx) { if (spawnForStage(idx)) return; return old.spawnMob ? old.spawnMob(idx) : undefined; };
    global.changeMap = function (force) {
        let before = mapState.current, r = old.changeMap ? old.changeMap(force) : undefined;
        let s = player.siege, stage = stageOf(s);
        if (isV2(s) && mapState.current === stage.map && before !== mapState.current) {
            s.stageSpawned = stage.type === 'kill' ? num(s.stageProgress, 0) : 0;
            fillStage();
        }
        return r;
    };
    global._mobAnimTrigger = function (mob, action) {
        if (mob && mob.siegeV2) triggerAnim(mob, action);
        if (old.mobAnimTrigger) return old.mobAnimTrigger(mob, action);
    };
    global._mobAnimApply = function () {
        if (old.mobAnimApply) old.mobAnimApply();
        applyAnimations();
    };
    global.castMobMagic = function (mob, sk) {
        if (mob && mob.siegeV2 && sk && sk._siegeHeavy) {
            mob._siegeV2Anim = { key:'attack2', at:Date.now() };
            let hpBefore = player.hp, hitBefore = mob.hit;
            mob.hit = num(mob.hit, 0) + 1;
            let result = old.castMobMagic ? old.castMobMagic(mob, sk) : undefined;
            mob.hit = hitBefore;
            if (!player.dead && player.hp < hpBefore) {
                player.statuses.stun = Math.max(num(player.statuses.stun, 0), 5);
                player._siegeKentDefDownUntil = state.ticks + 40;
                calcStats();
                logCombat('<span class="text-red-300">\u7834\u9663\u7a81\u523a\u4f7f\u4f60\u786c\u76f4 0.5 \u79d2\uff0c\u9632\u79a6\u964d\u4f4e 3\uff084 \u79d2\uff09\u3002</span>', 'enemy');
            }
            return result;
        }
        return old.castMobMagic ? old.castMobMagic(mob, sk) : undefined;
    };
    global.vfxKill = function (mob) {
        if (mob && mob.siegeV2) playDeath(mob);
        return old.vfxKill ? old.vfxKill(mob) : undefined;
    };
    global.calcStats = function () {
        let result = old.calcStats ? old.calcStats.apply(this, arguments) : undefined;
        if (player && player.d && typeof state !== 'undefined' && (player._siegeKentDefDownUntil || 0) > state.ticks) player.d.ac += 3;
        return result;
    };

    global.siegeV2BeginKent = beginKent;
    global.siegeV2Forfeit = function () { if (isV2(player.siege) && confirm('\u78ba\u5b9a\u653e\u68c4\u672c\u6b21\u80af\u7279\u57ce\u6230\u55ce\uff1f')) finish('lose', '\u4f60\u5df2\u653e\u68c4\u672c\u6b21\u653b\u57ce\u3002'); };
    global.SiegeV2 = Object.freeze({ version:VERSION, castles:CASTLES, stages:STAGES, eligibility, buildUnit, buildBuilding, beginKent, finish });

    try {
        STAGES.forEach(stage => {
            if (!SIEGE_OUTER_INNER.includes(stage.map)) SIEGE_OUTER_INNER.push(stage.map);
            DB.maps[stage.map] = DB.maps[stage.map] || [];
            SPECIAL_AREA_BG[stage.map] = stage.bg;
        });
    } catch (e) { console.error('Siege V2 map registration failed', e); }
    installCss();
})(window);
