'use strict';
window.GiranPartyView = (() => {
  const layout = matchMedia('(max-width: 820px), (max-width: 1024px) and (max-height: 520px) and (pointer: coarse)');
  const phonePreview = new URLSearchParams(location.search).get('display') === 'phone';
  const handset = navigator.userAgentData?.mobile === true || /iPhone|iPod|Android.+Mobile/i.test(navigator.userAgent);
  let narrow = layout.matches;
  layout.addEventListener('change', event => {
    narrow = event.matches;
    window.dispatchEvent(new Event('giran-party-layout'));
  });
  function mobile() {
    return handset || phonePreview || (narrow && (!window.AFK_TOGGLES || AFK_TOGGLES.enabled('mobile')));
  }
  const empty = [];
  let lastSource = null, lastDeployed = empty;

  function allyCap(leader) {
    return Number(leader?.rebirth) >= 1 ? 15 : 7;
  }
  function combatCap(leader) {
    if (fusion) return FUSION_CAP;
    
    return allyCap(leader);
  }
  
  const fusion = document.documentElement.dataset.playMode === 'fusion';
  const FUSION_CAP = 3;
  let deployOwner = null, deploySig = '', deployList = empty;
  function deployed(leader) {
    const roster = leader?.allies || empty, pick = Array.isArray(leader?.giranDeploy) ? leader.giranDeploy : null;
    let sig = pick ? pick.join(',') : '-';
    for (const ally of roster) if (ally) sig += '|' + ally._slot;
    if (leader === deployOwner && sig === deploySig) return deployList;
    const live = roster.filter(Boolean);
    deployOwner = leader; deploySig = sig;
    deployList = (pick ? live.filter(a => pick.includes(String(a._slot))) : live).slice(0, FUSION_CAP);
    return deployList;
  }
  function setDeployed(slot, on) {
    if (!fusion || !player?.cls) return false;
    const now = deployed(player).map(a => String(a._slot)), key = String(slot);
    const next = on ? (now.includes(key) || now.length >= FUSION_CAP ? null : now.concat(key)) : now.filter(s => s !== key);
    if (!next) return false;
    player.giranDeploy = next;
    try { saveGame(); } catch (e) {}
    return true;
  }

  
  function combatAllies(leader = player) {
    if (fusion) return deployed(leader);
    const roster = leader?.allies || empty;
    const cap = combatCap(leader);
    if (roster.length <= cap) return roster;
    
    
    let count = 0, same = roster === lastSource;
    for (const ally of roster) {
      if (!ally) continue;
      if (lastDeployed[count++] !== ally) same = false;
      if (count === cap) break;
    }
    if (!same || count !== lastDeployed.length) {
      lastSource = roster;
      lastDeployed = roster.filter(Boolean).slice(0, cap);
    }
    return lastDeployed;
  }
  function visibleAllies() {
    if (fusion) return deployed(player);
    return (player?.allies || empty).filter(Boolean).slice(0, (mobile() ? 4 : 8) - 1);
  }
  function within(who, limit, leader) {
    if (!who || who === leader) return true;
    if (fusion && leader?.allies?.includes(who)) return deployed(leader).includes(who);
    let rank = 1;
    for (const ally of leader?.allies || empty) {
      if (!ally) continue;
      if (ally === who) return rank < limit;
      rank++;
    }
    return true; 
  }
  if (fusion) {
    
    const style = document.createElement('style');
    style.textContent = '#squad-tab-team .ga-reserve{opacity:.55}#squad-tab-team [data-giran-deploy]{margin-left:4px}#squad-tab-team [data-giran-deploy]:disabled{opacity:.45;cursor:not-allowed}';
    document.head.append(style);
    const decorate = () => {
      const box = document.getElementById('squad-tab-team'); if (!box || typeof player === 'undefined') return;
      const on = deployed(player).map(a => String(a._slot)), full = on.length >= FUSION_CAP;
      for (const card of box.querySelectorAll('[data-squad-slot]')) {
        const slot = card.dataset.squadSlot, active = on.includes(slot);
        let b = card.querySelector('[data-giran-deploy]');
        if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.dataset.giranDeploy = slot; b.className = 'ga-mini-action';
          (card.querySelector('[data-member-buffs]')?.parentElement || card).append(b);
        }
        const text = active ? '\u6539\u70ba\u5f85\u547d' : '\u4e0a\u5834';
        if (b.textContent !== text) b.textContent = text;
        b.disabled = !active && full;
        b.title = b.disabled ? '\u4e0a\u5834\u5df2\u6eff ' + (FUSION_CAP + 1) + ' \u4eba\uff0c\u5148\u8b93\u4e00\u4f4d\u6539\u70ba\u5f85\u547d' : '';
        card.classList.toggle('ga-reserve', !active);
      }
    };
    document.addEventListener('click', e => {
      const b = e.target.closest?.('[data-giran-deploy]'); if (!b) return;
      e.stopPropagation(); e.preventDefault();
      const slot = b.dataset.giranDeploy, active = deployed(player).some(a => String(a._slot) === slot);
      if (setDeployed(slot, !active)) { decorate(); try { renderSquadPanel(); } catch (err) {} }
    }, true);
    const hook = () => {
      const original = window.renderSquadPanel;
      if (typeof original !== 'function' || original.__giranDeploy) return;
      const wrapped = function () { const r = original.apply(this, arguments); try { decorate(); } catch (err) {} return r; };
      wrapped.__giranDeploy = true; window.renderSquadPanel = wrapped;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook, { once: true }); else hook();
    window.addEventListener('load', hook);
  }
  if (!fusion) {
    
    
    const inkTop = new Map();
    const topOf = im => {
      const key = im.currentSrc || im.src;
      if (inkTop.has(key)) return inkTop.get(key);
      let top = 0;
      try {
        const w = im.naturalWidth, h = im.naturalHeight, c = document.createElement('canvas');
        c.width = w; c.height = h; const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(im, 0, 0); const a = ctx.getImageData(0, 0, w, h).data;
        for (top = 0; top < h; top++) { let n = 0; for (let x = 0; x < w; x++) if (a[(top * w + x) * 4 + 3] > 120 && ++n >= 3) break; if (n >= 3) break; }
        if (top >= h) top = 0;
      } catch (e) { top = 0; }
      if (inkTop.size > 512) inkTop.delete(inkTop.keys().next().value);
      inkTop.set(key, top); return top;
    };
    let queued = 0;
    const lift = () => {
      queued = 0;
      const field = document.getElementById('battle-view');
      if (!mobile() || !field || field.classList.contains('dm-map')) return;
      for (const card of field.querySelectorAll('#mob-list > .mob-target[data-uid]')) {
        const im = card.querySelector('.mob-img-inner img:not(.mob-anim-shadow):not(.mob-anim-weapon):not(.mob-anim-weapon2)');
        const parts = [card.querySelector('.mob-name'), card.querySelector('.mob-badge-row')].filter(Boolean);
        if (!im || !im.naturalHeight || !parts.length) continue;
        
        const tag = card.dataset.uid + '|' + parts.length;
        if (card.__giranLiftTag === tag) { if (parts[0].style.transform !== card.__giranLift) for (const el of parts) el.style.transform = card.__giranLift; continue; }
        const r = im.getBoundingClientRect(); if (!r.height) continue;
        const head = r.top + topOf(im) * r.height / im.naturalHeight;
        for (const el of parts) el.style.transform = '';
        const bottom = parts[parts.length - 1].getBoundingClientRect().bottom;
        const dy = Math.max(0, Math.round(head - 4 - bottom));
        card.__giranLiftTag = tag; card.__giranLift = dy ? 'translateY(' + dy + 'px)' : '';
        for (const el of parts) el.style.transform = card.__giranLift;
      }
    };
    const hookMobs = () => {
      const original = window.renderMobs;
      if (typeof original !== 'function' || original.__giranLift) return;
      const wrapped = function () { const r = original.apply(this, arguments); if (!queued) queued = requestAnimationFrame(lift); return r; };
      wrapped.__giranLift = true; window.renderMobs = wrapped;
      try { (0, eval)('renderMobs = window.renderMobs'); } catch (e) {}
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hookMobs, { once: true }); else hookMobs();
    window.addEventListener('load', hookMobs);
    setInterval(() => { if (!queued && mobile()) queued = requestAnimationFrame(lift); }, 700);
  }
  return {
    phonePreview, mobile, allyCap, fusionCap: fusion ? FUSION_CAP : 0, deployed: () => deployed(player), setDeployed,
    get limit() { return fusion ? FUSION_CAP + 1 : mobile() ? 4 : 8; },
    get combatLimit() { return combatCap(player) + 1; },
    visibleAllies, combatAllies,
    shows(who) { return within(who, mobile() ? 4 : 8, player); },
    canFight(who, leader = player) {
      return !who || who === leader || (who._slot == null && !who.cls) || within(who, combatCap(leader) + 1, leader);
    }
  };
})();
