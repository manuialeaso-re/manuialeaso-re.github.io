'use strict';


window.TwistedSpace = (() => {
  const proof = 'dimensional_hunt_proof';
  
  const gdHere = () => !!(state.riftRun && state._r2Mode === 'gd' && mapState.current === 'rift_battle');
  DB.items[proof] = {n:'次元獵殺證明', type:'etc', p:0, weight:0, gachaWeight:0,
    noUse:true, noSell:true, c:'text-cyan-300', img:'assets/icons/items/法令軍王徽印.png',
    d:'次元模式的時光屋每次擊殺有 1% 機會掉落 1 張。在席琳神殿的裂縫之門，用證明和血龍鑽可兌換每日次元副本的額外入場。'};
  function rebuild() {
    const existing = new Set(Object.values(DB.mobs).filter(m => m?.boss).map(m => m.n));
    const register = (key, name, base, art) => {
      if (!name || !base || existing.has(name)) return;
      existing.add(name);
      const def = {...base,n:name,boss:true,questOnly:true};
      if (def.race === '建築' || def.race === '血盟') def.race = '其他';
      for (const tag of ['afkWe','afkRb','afkMb','transformTo','transformHpPct','siegeEnemy','pledgeEnemy','trollPlayer']) delete def[tag];
      DB.mobs['twisted_boss_'+key] = def;
      if (art && art !== name) window.__afkLore?.aliasAnim(name,art);
    };
    const dungeons = window.__afkRiftDg;
    for (const dungeon of dungeons?.D || []) {
      for (const [i,stage] of (dungeon.stages || []).entries()) {
        const b = stage.boss;
        if (!b?.n || existing.has(b.n)) continue;
        const base = DB.mobs[dungeons.findBase(b.re || b.n)];
        const hp = b.hp || dungeons.R.bossRef*(b.hpX || 10);
        if (base) register(dungeon.id+'_'+i,b.n,{...base,hp},base.n);
      }
    }
    const guard = window.__afkGuardRing;
    for (const [id, knight] of Object.entries(guard?.DGK || {})) {
      const base = guard.fieldBoss(id,85);
      if (base) register('guard_'+id,knight.boss,{...base,hp:base.hp*guard.DG.bossHp},knight.anim);
    }
  }
  rebuild();
  window.addEventListener('load', rebuild);
  
  
  
  const R3 = Object.freeze({stunHit:0.05, stunHitSec:2, stunBossSec:3, stunGuardSec:5, entryPct:0.10, gdEntryFloor:0.5});
  
  const stunGuard = new WeakMap();
  const standardStun = Object.freeze({respectImmunity:true});
  function stunOne(ent, sec, mob) {
    if (!ent || (ent === player ? player.dead : (ent._downed || !(ent.curHp > 0)))) return false;
    const now = state.ticks || 0;
    if ((stunGuard.get(ent) || -1) > now) return false;
    const resisted = ent === player ? (typeof playerStatusResisted === 'function' && playerStatusResisted('stun',mob,standardStun))
      : (typeof allyStatusResisted === 'function' && allyStatusResisted(ent,'stun',mob,standardStun));
    if (resisted) return false;
    const t = Math.round(sec * 10);
    const existing = Number(ent.statuses?.stun) || 0;
    if (existing >= t) return false;
    if (window.AFK_RELIC_DEFENSE_BRIDGE) {
      const applied = AFK_RELIC_DEFENSE_BRIDGE.setStatus(ent,'stun',t,mob,standardStun);
      if (applied <= existing) return false;
    } else {
      (ent.statuses ||= {}).stun = t;
    }
    stunGuard.set(ent, now + R3.stunGuardSec * 10);
    return true;
  }
  function onHit(ent, mob, kind) {
    if (!gdHere() || !mob || kind === 'dot' || Math.random() >= R3.stunHit) return;   
    if (stunOne(ent, R3.stunHitSec, mob)) try { if (!state.ff) logCombat('<span class="text-yellow-300">' + (ent === player ? '你' : (ent._allyName || '傭兵')) + '被' + mob.n + '打暈了（' + R3.stunHitSec + ' 秒）。</span>', 'enemy'); } catch (e) {}
  }
  function bossEntryStun(mob) {
    if (!gdHere()) return 0;
    let n = 0;
    [player].concat(GiranPartyView.combatAllies(player)).forEach(e => { if (stunOne(e, R3.stunBossSec, mob)) n++; });
    if (n) try { if (!state.ff) logCombat('<span class="text-yellow-300 font-bold">' + (mob && mob.n || '王') + '出場的威壓讓 ' + n + ' 人暈眩（' + R3.stunBossSec + ' 秒）。</span>', 'enemy'); } catch (e) {}
    return n;
  }
  return {proof,gdHere,R3,onHit,bossEntryStun};
})();



(() => {
  const W = window, WIN = 700, LIM = {spell:5, kill:4, num:8, numBig:6, blood:3, proj:6}, win = {spell:[], kill:[], num:[], numBig:[], blood:[], proj:[]};
  const allow = k => { const t = performance.now(), a = win[k]; while (a.length && t - a[0] > WIN) a.shift(); if (a.length >= LIM[k]) return false; a.push(t); return true; };
  const rebind = n => { try { (0, eval)(n + ' = window.' + n); } catch (e) {} };
  const wrap = (n, f) => { const o = W[n]; if (typeof o !== 'function' || o.__fxCap) return; const g = f(o); g.__fxCap = true; W[n] = g; rebind(n); };
  wrap('playSpellFx', o => function () { if (!allow('spell')) return; return o.apply(this, arguments); });
  wrap('playSelfFx', o => function () { if (!allow('spell')) return; return o.apply(this, arguments); });
  wrap('vfxKill', o => function (mob) { if (!allow('kill')) { try { W.__dimMapHit?.(mob, mob && mob.justHit); } catch (e) {} return; } return o.apply(this, arguments); });
  
  wrap('_vfxNumber', o => function (x, y, dmg, ele, big) { if (!allow(big === 'crit' || big === 'heavy' ? 'numBig' : 'num')) return; return o.apply(this, arguments); });
  wrap('_vfxBlood', o => function () { if (!allow('blood')) return; return o.apply(this, arguments); });
  wrap('_vfxProjectile', o => function () { if (!allow('proj')) return; return o.apply(this, arguments); });   
})();
