
















'use strict';

let THREAT_ENABLED = true;                 
const THREAT_K = 20;                       
const THREAT_HALFLIFE_TICKS = 100;         
const THREAT_MIN = 0.5;                    


function threatClassMult(ent) {
    let c = ent && ent.cls;
    if (c === 'knight' || c === 'warrior' || c === 'dragon' || c === 'royal') return 2.0;   
    if (c === 'elf' || c === 'dark') return 1.5;                                            
    if (c === 'mage' || c === 'illusion') return 1.0;                                       
    return 1.0;
}

function weaponSourceMult(ent) {
    let wRef = (ent && ent.eq && ent.eq.wpn) ? ent.eq.wpn : null;
    if (!wRef) return 1.0;                                              
    let w = DB.items[wRef.id];
    if (!w) return 1.0;
    if (w.isBow || w.ranged) return 0.5;                               
    if (w.qigu) return 0.8;                                            
    if (w.isWand) return 1.0;                                          
    if (w.chainsword) return 1.2;                                      
    let tags = (typeof getWeaponTags === 'function') ? getWeaponTags(wRef.id) : [];
    if (ent.eq.offwpn && tags.indexOf('\u55ae\u624b\u920d\u5668') !== -1) return 1.2;  
    if (tags.indexOf('\u6b66\u58eb\u5200') !== -1) return 1.2;                     
    if (tags.indexOf('\u96d9\u624b\u528d') !== -1 || tags.indexOf('\u96d9\u624b\u920d\u5668') !== -1) return 1.2;
    if (tags.indexOf('\u77db') !== -1) return w.w2h ? 1.2 : 1.5;           
    if (tags.indexOf('\u55ae\u624b\u528d') !== -1 || tags.indexOf('\u55ae\u624b\u920d\u5668') !== -1) return 1.5;
    if (tags.indexOf('\u5315\u9996') !== -1 || tags.indexOf('\u96d9\u5200') !== -1 || tags.indexOf('\u92fc\u722a') !== -1) return 1.0;
    return 1.0;                                                        
}

function computeThreatMult(ent) {
    if (!ent) return 1.0;
    if (ent.eq) for (let k in ent.eq) { let e = ent.eq[k]; if (e) { let d = DB.items[e.id]; if (d && d.aggroMin) return 0; } }   
    if (!ent.cls) return 1.0;   
    return threatClassMult(ent) * weaponSourceMult(ent);
}


function threatKey(ent) {
    if (!ent) return 'P';
    if (typeof player !== 'undefined' && ent === player) return 'P';
    if (ent._slot != null && ent.cls) return 'A:' + ent._slot;   
    if (ent.uid != null) return 'U:' + ent.uid;                  
    return 'P';                                                  
}


function _threatNow() { return (typeof state !== 'undefined' && state) ? (state.ticks || 0) : 0; }
function _threatDecayMob(m, now) {
    if (!m || !m._threat) return;
    if (now == null) now = _threatNow();
    let last = m._threatT != null ? m._threatT : now;
    let dt = now - last;
    if (dt <= 0) return;
    let f = Math.pow(0.5, dt / THREAT_HALFLIFE_TICKS);
    for (let k in m._threat) { let v = m._threat[k] * f; if (v < THREAT_MIN) delete m._threat[k]; else m._threat[k] = v; }
    m._threatT = now;
}
function _threatAdd(m, key, amt, now) {
    if (!m || !(amt > 0)) return;
    if (now == null) now = _threatNow();
    if (!m._threat) { m._threat = Object.create(null); m._threatT = now; }
    else _threatDecayMob(m, now);
    m._threat[key] = (m._threat[key] || 0) + amt;
}
function threatOf(m, key) {
    if (!THREAT_ENABLED || !m || !m._threat) return 0;
    _threatDecayMob(m);
    return m._threat[key] || 0;
}


const IRON_GUARD_TAUNT_TICKS = 30;
function _ironGuardTauntState(m) {
    let taunt = m && m._ironGuardTaunt;
    if (!taunt) return null;
    if ((taunt.until || 0) <= _threatNow()) { delete m._ironGuardTaunt; return null; }
    return taunt;
}
function ironGuardTaunt(m, ent) {
    if (!m || m._dead || (m.curHp || 0) <= 0 || !ent) return false;
    let now = _threatNow(), key = threatKey(ent), old = _ironGuardTauntState(m);
    let firstApply = !old || old.key !== key;
    m._ironGuardTaunt = { key:key, until:now + IRON_GUARD_TAUNT_TICKS };
    if (THREAT_ENABLED) {
        if (!m._threat) { m._threat = Object.create(null); m._threatT = now; }
        else _threatDecayMob(m, now);
        let highest = 0;
        for (let k in m._threat) highest = Math.max(highest, Number(m._threat[k]) || 0);
        m._threat[key] = Math.max(Number(m._threat[key]) || 0, highest + THREAT_K);
    }
    return firstApply;
}
function ironGuardTauntTarget(m) {
    let taunt = _ironGuardTauntState(m);
    if (!taunt || typeof player === 'undefined' || !player) return null;
    if (taunt.key === 'P') return !player.dead && (player.hp || 0) > 0 ? player : null;
    return GiranPartyView.combatAllies().find(a => a && !a._downed && (a.curHp || 0) > 0 && threatKey(a) === taunt.key) || null;
}
function ironGuardTauntWeakensAttack(m) { return !!_ironGuardTauntState(m); }



function threatCommitDiff(snap, ent) {
    if (!THREAT_ENABLED || !snap || !ent) return;
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return;
    let mult;
    
    let key, now, mobs = mapState.mobs;
    for (let i = 0; i < snap.length; i++) {
        if (snap[i] == null) continue;
        let m = mobs[i];
        if (!m || m._dead) continue;
        let lost = snap[i] - Math.max(0, m.curHp || 0);
        if (lost <= 0) continue;
        if(mult===undefined){mult=computeThreatMult(ent);if(!(mult>0))return;key=threatKey(ent);now=_threatNow();}
        let amt = lost * mult;
        if (m.boss) amt *= 0.5;   
        _threatAdd(m, key, amt, now);
    }
}

function threatWrap(ent, fn) {
    if (!THREAT_ENABLED || typeof _dpsSnap !== 'function') { fn(); return; }
    let snap = _dpsSnap();
    fn();
    threatCommitDiff(snap, ent);
}


function threatHeal(caster, actualAmt) {
    if (!THREAT_ENABLED || !(actualAmt > 0)) return;
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return;
    let alive = mapState.mobs.filter(m => m && !m._dead && (m.curHp || 0) > 0);
    if (!alive.length) return;
    let key = threatKey(caster), per = (actualAmt * 0.5) / alive.length, now = _threatNow();
    for (let m of alive) _threatAdd(m, key, per, now);
}



function victimThreatWeight(m, ent, baseWeight) {
    if (!THREAT_ENABLED || !(baseWeight > 0)) return baseWeight;
    let taunt = _ironGuardTauntState(m);
    if (taunt && taunt.key === threatKey(ent)) return 1000000000;   
    return baseWeight * THREAT_K + threatOf(m, threatKey(ent));
}


function stripThreatForSave() {
    if (typeof mapState === 'undefined' || !mapState || !mapState.mobs) return;
    for (let m of mapState.mobs) { if (m) { if (m._threat) delete m._threat; if (m._threatT != null) delete m._threatT; if (m._ironGuardTaunt) delete m._ironGuardTaunt; } }
}
