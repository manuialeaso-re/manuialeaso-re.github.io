

(function () {
  'use strict';
  var W = window, A = W.__afkAwaken, E = W.__afkAwakenExt;
  if (!A || !A.api || !E || !E.TROUTES) return;
  var X = A.api, N = function (v) { return Number(v) || 0; }, esc = X.esc, P = X.P, st = E.st, now = X.now;
  var CLS = A.CLS;

  
  var area = function (t) { return X.near(t, 8); };
  var dealArea = function (p, t, sc, o) { var tot = 0; area(t).forEach(function (x, i) { tot += X.deal(p, x, sc, Object.assign({ src: 'transfer', show: i === 0 }, o || {})); }); return tot; };
  var dealOne = function (p, t, sc, o) { return X.deal(p, t, sc, Object.assign({ src: 'transfer' }, o || {})); };
  var B = function (p, k, sec, v) { st(p)['t_' + k] = { u: now() + sec, v: v == null ? 1 : v }; };
  var Bv = function (p, k) { var b = st(p)['t_' + k]; return b && b.u > now() ? b.v : 0; };
  var ranged = function (m) { return !!(m && /\u5f13|\u5c04\u624b|\u5f29|\u6295\u64f2|\u72d9\u64ca|\u69cd\u624b/.test(m.n || '')); };
  var meleeHit = function (m, kind) { return kind !== 'magic' && !ranged(m); };
  var isDragon = function (m) { return !!(m && (/\u5b89\u5854\u745e\u65af|\u6cd5\u5229\u6602|\u6797\u5fb7\u62dc\u723e|\u5df4\u62c9\u5361\u65af/.test(m.n || '') || /^(\u9f8d|\u98db\u9f8d|\u9f8d\u9f9c)$/.test(m.race || ''))); };
  var api = function () { return W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; };
  var WEAKS = ['fire', 'water', 'wind', 'earth'];
  var weak = function (m, ele, sec) { try { var a = api(); if (a && X.alive(m)) a.status(m, ele + 'Vulnerability', sec || 5, 0.2); } catch (e) {} };
  var hasWeak = function (m) { try { var a = api(); return !!(a && m && WEAKS.some(function (e) { return a.hasStatus(m, e + 'Vulnerability'); })); } catch (e) { return false; } };
  var shocked = function (t) { try { return !!(t && A.ms(t).shockUntil > now()); } catch (e) { return false; } };
  var THUNDER_SRC = /^(chain|bolt|shock|arrow|static|flash|tempest|ragnarok|potential|storm|transfer)$/;
  var party = function (p) { var me = P(); return me ? [me].concat((me.allies || []).filter(Boolean)) : [p]; };
  var healParty = function (p, frac) { party(p).forEach(function (a) { if (a && !a._downed && !a.dead) X.heal(a, N(a.mhp) * frac); }); };
  var counter = function (p, mob, sc) { if (X.alive(mob)) dealOne(p, mob, sc, { show: false }); };

  
  var S = function (p, u, ult, ex) { var o = { p: p, u: u, ult: ult }; if (ex) Object.keys(ex).forEach(function (k) { o[k] = ex[k]; }); return o; };

  var ROUTES = {
    berserker: {
      iron: { n: '\u9435\u8840\u7834\u57ce\u8005', donor: 'knight', d: '\u5766', s: [
        S('HP \u6bcf\u5c11 10%\uff0c\u53d7\u5230\u7684\u6bcf\u4e00\u4e0b\u50b7\u5bb3\u5c11 2 \u9ede\uff08\u6700\u591a 16\uff09', '\u57ce\u7246\u7c89\u788e\uff1a\u5168\u5834 400%\uff0c\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09',
          function (p, t) { area(t).forEach(function (x, i) { dealOne(p, x, 4, { show: i === 0 }); X.stun(p, x, 2); }); },
          { taken: function (p, dmg) { var k = Math.min(16, 2 * Math.floor((1 - N(p.hp) / Math.max(1, N(p.mhp))) * 10)); return Math.max(0, dmg - Math.max(0, k)); } }),
        S('\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u221210%', '\u9435\u8840\u58c1\u58d8\uff1a12 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%\uff0c\u88ab\u6253\u5c31\u53cd\u64ca 100%',
          function (p) { B(p, 'taken', 12, 0.4); B(p, 'counter', 12, 1); },
          { taken: function (p, dmg, mob, kind) { return meleeHit(mob, kind) ? dmg * 0.9 : dmg; } }),
        S('\u6700\u5927 HP +15%\uff1bHP \u4f4e\u65bc 30% \u6642\u6bcf\u4e00\u4e0b\u518d\u5c11 10 \u9ede', '\u7834\u57ce\u8005\uff1a\u55ae\u9ad4 800%\uff0c\u76ee\u6a19 10 \u79d2\u5167\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 +20%',
          function (p, t) { dealOne(p, t, 8); X.deb(t, 'drDown', 0.2, 10); },
          { stat: function (p) { return N(p.mhp) * 0.15; }, taken: function (p, dmg) { return N(p.hp) < N(p.mhp) * 0.3 ? Math.max(0, dmg - 10) : dmg; } })] },
      banner: { n: '\u8840\u6230\u65d7\u4e3b', donor: 'royal', d: '\u5168\u968a', s: [
        S('\u5168\u968a\u8fd1\u8ddd\u96e2\u653b\u64ca\u6bcf\u4e0b +5 \u50b7\u5bb3', '\u8840\u65d7\u885d\u92d2\uff1a\u5168\u5834 350%\uff0c\u5168\u968a 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 +15%',
          function (p, t) { dealArea(p, t, 3.5); B(p, 'pdmg', 10, 0.15); }, { party: { melee: 5 } }),
        S('\u6230\u9b25\u4e2d\u6bcf 10 \u79d2\uff0cHP \u6c92\u6eff\u5c31\u758a 1 \u5c64\uff1a\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +3%\uff08\u6700\u591a 5 \u5c64\uff0c\u96e2\u958b\u6230\u9b25\u6b78\u96f6\uff09', '\u6230\u65d7\u9ad8\u8209\uff1a15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +25%',
          function (p) { B(p, 'pdmg2', 15, 0.25); }, { party: { banner: 1 } }),
        S('\u5168\u968a\u5438\u8840 3%', '\u738b\u7684\u8840\u8a93\uff1a\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 30%\uff0c10 \u79d2\u5167\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%',
          function (p) { healParty(p, 0.3); B(p, 'ptaken', 10, 0.2); }, { party: { leech: 0.03 } })] },
      dragon: { n: '\u9f8d\u8840\u72c2\u65a7', donor: 'dragon', d: '\u5438\u8840\u7206\u767c', s: [
        S('\u4e00\u822c\u653b\u64ca\u5438\u8840 5%', '\u9f8d\u8840\u65cb\u98a8\uff1a\u5168\u5834 400%\uff0c\u50b7\u5bb3\u7684 20% \u8f49\u6210 HP',
          function (p, t) { X.heal(p, dealArea(p, t, 4) * 0.2); }, { hit: function (p, t, v) { X.heal(p, v * 0.05); } }),
        S('\u5c0d\u9f8d\u7cfb +20%', '\u9f8d\u8840\u6cb8\u9a30\uff1a10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.6\uff0c\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP 3%',
          function (p) { B(p, 'dmg', 10, 0.6); B(p, 'drain', 10, 0.03); }, { dealt: function (p, t) { return isDragon(t) ? 1.2 : 1; } }),
        S('\u8fd1\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +30%', '\u5c60\u9f8d\u65a7\uff1a\u55ae\u9ad4 800%\uff0c\u5c0d\u9f8d\u7cfb\u518d ×1.5',
          function (p, t) { dealOne(p, t, isDragon(t) ? 12 : 8); }, { stat: function (p, d) { d.meleeCritDmg = N(d.meleeCritDmg) + 30; } })] }
    },
    thunder: {
      wind: { n: '\u98a8\u96f7\u5c04\u624b', donor: 'elf', d: '\u98a8\u96f7\u9023\u9396', s: [
        S('\u62ff\u77db\u6642\u8fd1\u8ddd\u96e2\u50b7\u5bb3 +10', '\u5929\u96f7\u4e4b\u77e2\uff1a\u55ae\u9ad4 600% \u98a8\u5c6c\u6027',
          function (p, t) { dealOne(p, t, 6, { magic: true, ele: 'wind' }); }, { stat: function (p, d) { if (/\u77db/.test(X.wpnFam(p) || '')) d.meleeDmg += 10; } }),
        S('\u9396\u93c8\u9583\u5149\u591a\u6253 1 \u96bb', '\u75be\u98a8\u9023\u5c04\uff1a5 \u79d2\u5167\u6bcf\u79d2\u5c0d\u96a8\u6a5f 3 \u96bb 150%',
          function (p) { B(p, 'volley', 5, 1); }, { chain: 1 }),
        S('\u8fd1\u8ddd\u96e2\u7206\u64ca +10%', '\u98a8\u795e\u4e4b\u6012\uff1a\u5168\u5834 500%\uff0c\u6253\u4e2d\u7684\u76ee\u6a19\u98a8\u5c6c\u6027\u5f31\u9ede 5 \u79d2',
          function (p, t) { area(t).forEach(function (x, i) { dealOne(p, x, 5, { magic: true, ele: 'wind', show: i === 0 }); weak(x, 'wind', 5); }); }, { stat: function (p, d) { d.meleeCrit += 10; } })] },
      sage: { n: '\u96f7\u9706\u8ce2\u8005', donor: 'mage', d: '\u9b54\u6cd5', s: [
        S('\u96f7\u7cfb\u6280\u80fd\u50b7\u5bb3 +20%', '\u842c\u96f7\u5be9\u5224\uff1a\u5168\u5834 400% \u96f7\u64ca 2 \u6b21',
          function (p, t) { for (var i = 0; i < 2; i++) dealArea(p, t, 4, { magic: true, ele: 'wind' }); }, { skillf: function (p, src) { return THUNDER_SRC.test(src) ? 1.2 : 1; } }),
        S('\u9b54\u6cd5\u7206\u64ca +10%', '\u96f7\u4e4b\u9b54\u5c0e\uff1a12 \u79d2\u5167\u6280\u80fd\u51b7\u537b \u221250%',
          function (p) { B(p, 'cdhalf', 12, 1); }, { stat: function (p, d) { d.magicCrit = N(d.magicCrit) + 10; } }),
        S('\u65bd\u6cd5\u9593\u9694 \u221210%', '\u5929\u8b74\uff1a\u5168\u5834 800%\uff0c\u89f8\u96fb\u7684\u76ee\u6a19\u518d ×1.5',
          function (p, t) { area(t).forEach(function (x, i) { dealOne(p, x, shocked(x) ? 12 : 8, { magic: true, ele: 'wind', show: i === 0 }); }); }, { cast: 0.10 })] },
      phantom: { n: '\u5e7b\u96f7\u8853\u58eb', donor: 'illusion', d: '\u5e7b\u5f71\u8ffd\u64ca', s: [
        S('\u6253\u89f8\u96fb\u7684\u76ee\u6a19\u6642 20% \u6a5f\u7387\u5e7b\u5f71\u8ffd\u64ca 100%', '\u96f7\u5e7b\u5206\u8eab\uff1a\u53ec\u559a 2 \u500b\u5206\u8eab 15 \u79d2\uff0c\u5404\u8907\u88fd\u4f60\u4e00\u822c\u653b\u64ca\u7684 50%',
          function (p) { B(p, 'clone', 15, 0.5); },
          { hit: function (p, t) { var lv = stageN(p); if (shocked(t) && Math.random() < (lv >= 3 ? 0.35 : 0.2)) dealOne(p, t, lv >= 3 ? 1.5 : 1, { magic: true, ele: 'wind', show: false }); } }),
        S('\u89f8\u96fb\u6301\u7e8c\u6642\u9593 +2 \u79d2', '\u5e7b\u96f7\u8ff4\u97ff\uff1a\u5168\u5834 350%\uff0c3 \u79d2\u5f8c\u518d\u6253\u4e00\u6b21',
          function (p, t) { dealArea(p, t, 3.5, { magic: true, ele: 'wind' }); st(p).t_echoAt = now() + 3; }, { shock: 2 }),
        S('\u5e7b\u5f71\u8ffd\u64ca\u6539\u6210 35% \u6a5f\u7387\u3001150% \u50b7\u5bb3', '\u93e1\u96f7\uff1a12 \u79d2\u5167\u96f7\u7cfb\u6280\u80fd\u50b7\u5bb3 ×1.5',
          function (p) { B(p, 'mirror', 12, 0.5); })] }
    },
    paladin: {
      oath: { n: '\u8056\u8a93\u7d71\u5e25', donor: 'royal', d: '\u968a\u4f0d\u5149\u74b0', s: [
        S('\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u22125%', '\u8056\u8a93\u4e4b\u9663\uff1a12 \u79d2\u5167\u5168\u968a\u53d7\u5230\u7684\u50b7\u5bb3 \u221235%',
          function (p) { B(p, 'ptaken', 12, 0.35); }, { party: { taken: 0.05 } }),
        S('\u4f60\u7684\u7570\u5e38\u72c0\u614b\u62b5\u6297 +10%', '\u8056\u5149\u865f\u4ee4\uff1a\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 25%\uff0c\u89e3\u9664\u8ca0\u9762\u72c0\u614b',
          function (p) { healParty(p, 0.25); party(p).forEach(cleanse); }, { abn: 10 }),
        S('\u5718\u7d50\u7684\u7d93\u9a57\u52a0\u6210 +3%', '\u5929\u4f7f\u964d\u81e8\uff1a15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +20%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%',
          function (p) { B(p, 'pdmg', 15, 0.2); B(p, 'ptaken', 15, 0.2); }, { unity: 0.03 })] },
      spirit: { n: '\u7cbe\u9748\u8056\u9a0e', donor: 'elf', d: '\u5c6c\u6027\u528d', s: [
        S('\u4e00\u822c\u653b\u64ca\u9644\u52a0\u8a72\u4e0b 30% \u7684\u5c6c\u6027\u50b7\u5bb3\uff08\u7167\u6b66\u5668\u5c6c\u6027\uff09', '\u56db\u5143\u8056\u528d\uff1a\u55ae\u9ad4\u56db\u5c6c\u6027\u5404 200%',
          function (p, t) { WEAKS.forEach(function (e, i) { dealOne(p, t, 2, { magic: true, ele: e, show: i === 0 }); }); },
          { hit: function (p, t, v) { try { var a = api(), e = (typeof getWpnEle === 'function' && p.eq && p.eq.wpn) ? getWpnEle(p.eq.wpn, DB.items[p.eq.wpn.id], p) : 'none'; if (a && X.alive(t)) a.damage(t, Math.floor(v * 0.3), { actor: p, source: 'awk:transfer', type: 'magic', element: e || 'none', origin: 'class', generated: true, direct: true, settle: true }); } catch (er) {} } }),
        S('\u5c0d\u5c6c\u6027\u5f31\u9ede\u7684\u76ee\u6a19 +15%', '\u5143\u7d20\u5be9\u5224\uff1a\u5168\u5834 400%\uff0c\u6bcf\u96bb\u96a8\u6a5f\u9677\u5165\u4e00\u7a2e\u5c6c\u6027\u5f31\u9ede 5 \u79d2',
          function (p, t) { area(t).forEach(function (x, i) { dealOne(p, x, 4, { magic: true, show: i === 0 }); weak(x, WEAKS[Math.floor(Math.random() * 4)], 5); }); }, { dealt: function (p, t) { return hasWeak(t) ? 1.15 : 1; } }),
        S('\u56db\u5c6c\u6027\u6297\u6027 +50', '\u7cbe\u9748\u738b\u4e4b\u528d\uff1a15 \u79d2\u5167\u4e00\u822c\u653b\u64ca\u5168\u90e8\u7b97\u5c6c\u6027\u5f31\u9ede',
          function (p) { B(p, 'elem', 15, 1); }, { stat: function (p, d) { ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { d[k] = N(d[k]) + 50; }); } })] },
      radiant: { n: '\u5149\u8f1d\u8853\u528d', donor: 'mage', d: '\u8056\u5149\u9b54\u6cd5', s: [
        S('\u5be9\u5224\u50b7\u5bb3 +30%', '\u5929\u5149\u5be9\u5224\uff1a\u5168\u5834 450% \u9b54\u6cd5',
          function (p, t) { dealArea(p, t, 4.5, { magic: true }); }, { skillf: function (p, src) { return src === 'judge' ? 1.3 : 1; } }),
        S('\u9b54\u6cd5\u50b7\u5bb3 +10%', '\u8056\u5149\u4e4b\u96e8\uff1a8 \u79d2\u5167\u6bcf\u79d2\u5168\u5834 120% \u9b54\u6cd5',
          function (p) { B(p, 'rain', 8, 1.2); }, { dealt: function (p, t, v, o) { return o && o.kind === 'magic' ? 1.1 : 1; } }),
        S('\u5c0d\u4e0d\u6b7b\u3001\u60e1\u9b54 +30%', '\u795e\u7f70\uff1a\u55ae\u9ad4 900% \u9b54\u6cd5\uff0c\u660f\u8ff7 2 \u79d2\uff08\u738b\u6539\u6210\u6613\u50b7\uff09',
          function (p, t) { dealOne(p, t, 9, { magic: true }); X.stun(p, t, 2); }, { dealt: function (p, t) { return t && /\u4e0d\u6b7b|\u60e1\u9b54/.test(String(t.race || '')) ? 1.3 : 1; } })] }
    },
    darkknight: {
      steel: { n: '\u9ed1\u92fc\u5b88\u885b', donor: 'knight', d: '\u53cd\u64ca', s: [
        S('\u8ff4\u907f\u6210\u529f\u6642\u53cd\u64ca 150%', '\u9ed1\u92fc\u53cd\u64ca\uff1a10 \u79d2\u5167\u88ab\u6253\u5c31\u53cd\u64ca 200%',
          function (p) { B(p, 'counter', 10, 2); }, { evade: 1.5 }),
        S('\u53d7\u5230\u7684\u8fd1\u8ddd\u96e2\u50b7\u5bb3 \u221210%', '\u92fc\u4e4b\u610f\u5fd7\uff1a12 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221240%',
          function (p) { B(p, 'taken', 12, 0.4); }, { taken: function (p, dmg, mob, kind) { return meleeHit(mob, kind) ? dmg * 0.9 : dmg; } }),
        S('\u53cd\u64ca\u7684\u50b7\u5bb3 ×1.5', '\u9ed1\u92fc\u65b7\u7f6a\uff1a\u55ae\u9ad4 700%\uff0c\u5c0d\u525b\u6253\u904e\u4f60\u7684\u76ee\u6a19\u518d ×1.5',
          function (p, t) { dealOne(p, t, st(p).t_lastMob === t ? 10.5 : 7); })] },
      curse: { n: '\u95c7\u5492\u528d\u58eb', donor: 'mage', d: '\u95c7\u9b54\u6cd5\u528d\u6c23', s: [
        S('\u6697\u9ed1\u4e4b\u528d\u7684\u528d\u6c23\u50b7\u5bb3 +30%', '\u6df1\u6df5\u528d\u96e8\uff1a\u5168\u5834 400% \u9b54\u6cd5',
          function (p, t) { dealArea(p, t, 4, { magic: true }); }, { skillf: function (p, src) { return /^(swordwave|revsword)$/.test(src) ? 1.3 : 1; } }),
        S('\u9b54\u6cd5\u547d\u4e2d +10', '\u95c7\u4e4b\u8a5b\u5492\uff1a\u5168\u5834 10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%',
          function (p, t) { area(t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); }); }, { stat: function (p, d) { d.magicHit = N(d.magicHit) + 10; } }),
        S('\u4e00\u822c\u653b\u64ca\u6642\u528d\u6c23\u591a\u6253 1 \u96bb\uff0845%\uff09', '\u7d42\u7109\u528d\uff1a\u5168\u5834 700% \u9b54\u6cd5',
          function (p, t) { dealArea(p, t, 7, { magic: true }); }, { hit: function (p, t) { var o = X.near(t, 2)[1]; if (o) X.deal(p, o, 0.45, { src: 'swordwave', show: false }); } })] },
      drake: { n: '\u95c7\u9f8d\u528d\u9b42', donor: 'dragon', d: '\u5438\u8840\u9f8d\u9b54\u6cd5', s: [
        S('\u5438\u8840 4%', '\u95c7\u9f8d\u5410\u606f\uff1a\u5168\u5834 400%\uff0c\u50b7\u5bb3 15% \u8f49\u6210 HP',
          function (p, t) { X.heal(p, dealArea(p, t, 4, { magic: true }) * 0.15); }, { hit: function (p, t, v) { X.heal(p, v * 0.04 * (Bv(p, 'leech2') ? 2 : 1)); } }),
        S('\u5c0d\u9f8d\u7cfb +20%', '\u9f8d\u9b42\u9644\u8eab\uff1a12 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 ×1.5\u3001\u5438\u8840 ×2',
          function (p) { B(p, 'dmg', 12, 0.5); B(p, 'leech2', 12, 1); }, { dealt: function (p, t) { return isDragon(t) ? 1.2 : 1; } }),
        S('HP \u4f4e\u65bc 50% \u6642\u9020\u6210\u7684\u50b7\u5bb3 +20%', '\u95c7\u9f8d\u5929\u964d\uff1a\u55ae\u9ad4 900%',
          function (p, t) { dealOne(p, t, 9); }, { dealt: function (p) { return N(p.hp) < N(p.mhp) * 0.5 ? 1.2 : 1; } })] }
    },
    runeblade: {
      rune: { n: '\u7b26\u6587\u5927\u5e2b', donor: 'mage', d: '\u7b26\u77f3\u9b54\u6cd5', s: [
        S('\u7b26\u77f3\u7206\u88c2\u50b7\u5bb3 +30%', '\u7b26\u6587\u98a8\u66b4\uff1a\u5168\u5834 400% \u9b54\u6cd5',
          function (p, t) { dealArea(p, t, 4, { magic: true }); }, { skillf: function (p, src) { return src === 'rburst' ? 1.3 : 1; } }),
        S('\u7b26\u77f3\u7206\u88c2\u591a\u653e 1 \u6b21\uff08\u50b7\u5bb3 ×2\uff09', '\u7b26\u6587\u523b\u5370\uff1a\u5168\u5834 10 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +20%',
          function (p, t) { area(t).forEach(function (x) { X.deb(x, 'vuln', 0.2, 10); }); }, { skillf: function (p, src) { return src === 'rburst' ? 2 : 1; } }),
        S('\u65bd\u6cd5\u9593\u9694 \u221210%', '\u53e4\u7b26\u89e3\u653e\uff1a\u7b26\u77f3\u7206\u88c2\u7acb\u523b\u9023\u653e 5 \u6b21',
          function (p, t) { var sc = 1 + X.LFE(p) * 3 / Math.max(1, X.base(p)); for (var i = 0; i < 5; i++) X.deal(p, t, sc, { magic: true, src: 'rburst', show: i === 0 }); }, { cast: 0.10 })] },
      shadow: { n: '\u5f71\u5203\u821e\u8005', donor: 'dark', d: '\u8ff4\u907f\u9023\u64ca', s: [
        S('\u8ff4\u907f +5', '\u5f71\u5203\u5343\u65ac\uff1a\u55ae\u9ad4 10 \u6bb5\u5404 70%',
          function (p, t) { for (var i = 0; i < 10; i++) dealOne(p, t, 0.7, { show: i === 0 }); }, { stat: function (p, d) { d.er = N(d.er) + 5; } }),
        S('\u8ff4\u907f\u6210\u529f\u5f8c\u4e0b\u4e00\u64ca +50%', '\u5f71\u9041\uff1a5 \u79d2\u5167\u5fc5\u5b9a\u8ff4\u907f\u4e00\u822c\u653b\u64ca',
          function (p) { B(p, 'dodge', 5, 1); }, { evadeNext: 0.5 }),
        S('\u8fd1\u8ddd\u96e2\u7206\u64ca +10%', '\u5f71\u821e\uff1a\u5168\u5834 500%\uff0c\u6bcf\u96bb 30% \u6a5f\u7387\u518d\u6253\u4e00\u6b21',
          function (p, t) { area(t).forEach(function (x, i) { dealOne(p, x, 5, { show: i === 0 }); if (Math.random() < 0.3) dealOne(p, x, 5, { show: false }); }); }, { stat: function (p, d) { d.meleeCrit += 10; } })] },
      mirror: { n: '\u5e7b\u528d\u5e2b', donor: 'illusion', d: '\u5e7b\u5f71\u5206\u8eab', s: [
        S('\u5e7b\u89ba\u53cd\u64ca\u50b7\u5bb3 +50%', '\u93e1\u82b1\u528d\u821e\uff1a\u53ec\u559a 2 \u500b\u5e7b\u5f71 15 \u79d2\uff0c\u5404\u6253\u4f60\u4e00\u822c\u653b\u64ca\u7684 40%',
          function (p) { B(p, 'clone', 15, 0.4); }, { skillf: function (p, src) { return src === 'illusion' ? 1.5 : 1; } }),
        S('\u5e7b\u89ba\u53cd\u64ca\u9700\u8981\u7684\u9023\u7e8c\u8ff4\u907f\u6b21\u6578 \u22121', '\u5e7b\u5883\uff1a\u5168\u5834 10 \u79d2\u5167\u9020\u6210\u7684\u50b7\u5bb3 \u221230%',
          function (p, t) { area(t).forEach(function (x) { X.deb(x, 'weak', 0.3, 10); }); }, { ill: 1 }),
        S('\u5e7b\u5f71\u5b58\u5728\u6642\u4f60\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%', '\u5343\u5f71\u528d\uff1a\u5168\u5834 600%',
          function (p, t) { dealArea(p, t, 6); }, { taken: function (p, dmg) { return Bv(p, 'clone') ? dmg * 0.85 : dmg; } })] }
    }
  };
  
  Object.keys(ROUTES).forEach(function (c) { E.TROUTES[c] = ROUTES[c]; });

  var own = function (o, k) { return !!o && typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); };   
  var trOf = function (p) { var e = p && p.awkTransfer, r = e && own(ROUTES[p.cls], e.route) && ROUTES[p.cls][e.route]; return r && N(e.stage) > 0 ? { r: r, n: Math.min(3, N(e.stage)) } : null; };
  var stageN = function (p) { var x = trOf(p); return x ? x.n : 0; };
  var stagesOf = function (p) { var x = trOf(p); return x ? x.r.s.slice(0, x.n) : []; };
  var sumKey = function (p, k) { return stagesOf(p).reduce(function (v, s) { return v + N(s[k]); }, 0); };
  var cleanse = function (a) { try { var z = a === P() ? a.statuses : (a.statuses || a._statuses); if (!z) return; ['stun', 'freeze', 'stone', 'sleep', 'paralyze', 'poison', 'blind', 'curse', 'slow', 'silence', 'magicseal', 'burn'].forEach(function (k) { if (N(z[k]) > 0) z[k] = 0; }); } catch (e) {} };

  
  Object.keys(ROUTES).forEach(function (c) {
    Object.keys(ROUTES[c]).forEach(function (k) {
      var s0 = ROUTES[c][k].s[0], o = s0.taken;
      s0.taken = function (p, dmg, mob, kind) {
        if (o) dmg = o(p, dmg, mob, kind);
        if (X.alive(mob)) st(p).t_lastMob = mob;
        if (Bv(p, 'dodge') && kind !== 'magic') return 0;
        var tk = Bv(p, 'taken'); if (tk) dmg *= 1 - tk;
        var ct = Bv(p, 'counter'); if (ct && X.alive(mob)) counter(p, mob, ct * (sumKey(p, 'counterX') || 1) * (stageN(p) >= 3 && ROUTES[c][k].n === '\u9ed1\u92fc\u5b88\u885b' ? 1.5 : 1));
        return dmg;
      };
      
    });
  });

  
  A.MODS.push({
    skillMult: function (p, src) {
      var m = 1; stagesOf(p).forEach(function (s) { if (s.skillf) m *= s.skillf(p, src) || 1; });
      if (Bv(p, 'mirror') && THUNDER_SRC.test(src)) m *= 1.5;
      return m;
    },
    lfeMult: function () { return 1; },
    dealt: function (p, t, v, o) {
      var m = 1 + N(Bv(p, 'dmg'));
      if (Bv(p, 'elem') && o && o.kind === 'melee' && typeof ELEM_COUNTER_UP !== 'undefined') m *= N(ELEM_COUNTER_UP) || 1;
      var S0 = st(p); if (S0.t_next && o && o.kind !== 'magic') { m *= 1 + S0.t_next; S0.t_next = 0; }
      return m;
    },
    tick: function (p) {
      var x = trOf(p); if (!x) return;
      var S0 = st(p), t = X.target(), n = now();
      var inFight = W.__afkProc && W.__afkProc.inCombat ? W.__afkProc.inCombat() : true;
      if (!inFight) { S0.t_banner = 0; return; }
      if (!t) return;
      if (N(S0.t_sec) > n) return; S0.t_sec = n + 1;   
      var cl = Bv(p, 'clone'); if (cl) for (var i = 0; i < 2; i++) X.deal(p, t, cl, { src: 'transfer', show: false });
      if (Bv(p, 'volley')) for (var j = 0; j < 3; j++) { var xs = X.near(t, 8); var m = xs[Math.floor(Math.random() * xs.length)]; if (m) dealOne(p, m, 1.5, { magic: true, ele: 'wind', show: false }); }
      var rn = Bv(p, 'rain'); if (rn) dealArea(p, t, rn, { magic: true });
      var dr = Bv(p, 'drain'); if (dr) p.hp = Math.max(1, N(p.hp) - Math.floor(N(p.mhp) * dr));
      if (S0.t_echoAt && S0.t_echoAt <= n) { S0.t_echoAt = 0; dealArea(p, t, 3.5, { magic: true, ele: 'wind' }); }
      if (sumKey(p, 'banner') && N(S0.t_bannerAt) <= n) { S0.t_bannerAt = n + 10; if (N(p.hp) < N(p.mhp)) S0.t_banner = Math.min(5, N(S0.t_banner) + 1); }
    }
  });
  
  var oCdr = W.__afkCdrMult;
  W.__afkCdrMult = function (p, s) { var m = typeof oCdr === 'function' ? oCdr.apply(this, arguments) : 1; try { if (p && Bv(p, 'cdhalf')) m *= 0.5; } catch (e) {} return m; };
  
  if (typeof W.getAutoCastInterval === 'function') {
    var oAci = W.getAutoCastInterval;
    W.getAutoCastInterval = function (actor) { var v = oAci.apply(this, arguments); try { var c = sumKey(actor || P(), 'cast'); if (c > 0 && v > 0) v = v * (1 - c); } catch (e) {} return v; };
  }
  
  W.__awkChainAdd = function (p) { return sumKey(p, 'chain'); };
  W.__awkShockAdd = function (p) { return sumKey(p, 'shock'); };
  W.__awkIllMinus = function (p) { return sumKey(p, 'ill'); };
  
  if (typeof W.playerStatusResisted === 'function') {
    var oPsr = W.playerStatusResisted;
    W.playerStatusResisted = function (kind) { if (oPsr.apply(this, arguments)) return true; try { var a = sumKey(P(), 'abn'); return a > 0 && Math.random() * 100 < a; } catch (e) { return false; } };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }
  
  var hookProc = function () {
    var H = W.__afkProc; if (!H || hookProc.done) return; hookProc.done = true;
    H.on('evade', function (mob) { var p = P(); if (!trOf(p)) return; var c = sumKey(p, 'evade'); if (c && X.alive(mob)) counter(p, mob, c * (stageN(p) >= 3 ? 1.5 : 1)); var nx = sumKey(p, 'evadeNext'); if (nx) st(p).t_next = nx; });
    
    var owners = function () { var me = P(); if (!me) return []; return [me].concat(GiranPartyView.combatAllies(me)).filter(function (a) { return a && !a._downed && trOf(a); }); };
    var pv = function (k) { return owners().reduce(function (v, a) { return v + stagesOf(a).reduce(function (w, s) { return w + N(s.party && s.party[k]); }, 0); }, 0); };
    var bv = function (k) { return owners().reduce(function (v, a) { return Math.max(v, N(Bv(a, k))); }, 0); };
    var bannerV = function () { return owners().reduce(function (v, a) { return Math.max(v, stagesOf(a).some(function (s) { return s.party && s.party.banner; }) ? N(st(a).t_banner) * 0.03 : 0); }, 0); };
    H.on('dealt', function (actor, t, v, o) {
      if (!(v > 0) || !X.mine(actor)) return v;
      var add = (o && o.kind === 'melee') ? pv('melee') : 0;
      var m = 1 + bv('pdmg') + bv('pdmg2') + bannerV();
      var out = (v + add) * m;
      var lc = pv('leech'); if (lc > 0 && o && (o.kind === 'melee' || o.kind === 'ranged')) X.heal(actor, out * lc);
      return out;
    });
    H.on('taken', function (ent, v) { if (!(v > 0) || !X.mine(ent)) return v; var r = Math.min(0.8, pv('taken') + bv('ptaken')); return r > 0 ? v * (1 - r) : v; });
  };
  hookProc(); W.addEventListener('load', hookProc);

  
  var REQ = [{ lv: 50, rb: 0 }, { lv: 1, rb: 1 }, { lv: 1, rb: 2 }];
  var gate = function (p, id) {
    if (!p || !own(ROUTES, p.cls) || p.classicMode) return '\u8981\u5148\u6210\u70ba\u89ba\u9192\u8077\u696d\u3002';
    if (!own(ROUTES[p.cls], id)) return '\u627e\u4e0d\u5230\u6d41\u6d3e\u3002';
    if (p.awkEvo && N(p.awkEvo.stage) > 0) return '\u5df2\u9078\u64c7\u89ba\u9192\u9032\u5316\uff0c\u4e0d\u80fd\u8f49\u8077\uff08\u53ea\u80fd\u4e8c\u9078\u4e00\uff09\u3002';
    var e = p.awkTransfer || {}, i = N(e.stage);
    if (i >= 3) return '\u4e09\u6bb5\u90fd\u5b8c\u6210\u4e86\u3002';
    if (i && e.route !== id) return '\u8f49\u8077\u6d41\u6d3e\u5df2\u7d93\u9078\u5b9a\u3002';
    var q = REQ[i]; if (N(p.rebirth) < q.rb || (q.rb === 0 && N(p.lv) < q.lv)) return '\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\u9700\u8981 ' + (i === 0 ? 'Lv50' : i + ' \u8f49') + '\u3002';
    return '';
  };
  var souls = function (p, v, i) {
    var base = CLS[p.cls].base, used = {}, cl = !!p.classicMode;
    var pick = function (cls, rb) { var s = (v.souls || []).find(function (x) { return !used[x.id] && x.cls === cls && N(x.rebirth) === rb && N(x.level) >= 100 && !!x.classic === cl; }); if (s) used[s.id] = 1; return s || null; };
    return [pick(base, 0), pick(base, 1), pick(base, 2), pick(p.cls, i)];
  };
  var advance = function (id) {
    var p = P(), why = gate(p, id), r = !why && ROUTES[p.cls][id];
    if (!r || why) return Promise.reject(Error(why || '\u627e\u4e0d\u5230\u6d41\u6d3e\u3002'));
    var LC = W.LineageClasses; if (!LC || !LC.commit) return Promise.reject(Error('\u9b42\u9b44\u7c3f\u9084\u6c92\u6e96\u5099\u597d\u3002'));
    var i = N((p.awkTransfer || {}).stage);
    return LC.commit('\u89ba\u9192\u8f49\u8077\uff1a' + r.n + ' \u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5', function (q, v) {
      var g = gate(q, id); if (g) throw Error(g);
      var ss = souls(q, v, i); if (!ss.every(Boolean)) throw Error('\u9b42\u9b44\u4e0d\u5920\uff1a\u9019\u4e00\u6bb5\u8981' + X.BASE_N[CLS[q.cls].base] + ' 0 \u8f49\u30011 \u8f49\u30012 \u8f49 Lv100 \u5404\u4e00\u9846\uff0c\u52a0\u4e0a' + CLS[q.cls].n + ' ' + i + ' \u8f49 Lv100 \u4e00\u9846\uff08\u5171 4 \u9846\uff09\u3002');
      var ids = ss.map(function (s) { return s.id; });
      v.souls = v.souls.filter(function (s) { return ids.indexOf(s.id) < 0; }); ids.forEach(function (sid) { v.spent[sid] = Date.now(); }); v.revision = N(v.revision) + 1;
      q.awkTransfer = { route: id, stage: i + 1 };
      return { player: q, vault: v };
    }).then(function () { try { loadGame(currentSlot); } catch (e) {} return '\u89ba\u9192\u8f49\u8077\uff1a' + r.n + ' \u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(i) + '\u6bb5\u5b8c\u6210\u3002'; });
  };
  A.tabs.push({ id: 'transfer', label: '\u89ba\u9192\u8f49\u8077', show: function (p) { return !!(p && ROUTES[p.cls]); },
    render: function (p) {
      var e = p.awkTransfer || {}, i = N(e.stage), base = X.BASE_N[CLS[p.cls].base];
      var h = '<div class="ax-h">\u89ba\u9192\u8f49\u8077\uff08\u4e09\u689d\u878d\u5408\u6d41\u6d3e\u9078\u4e00\u689d\uff0c\u5171\u4e09\u6bb5\uff09</div><div class="ax-note">\u6bcf\u6bb5\u8981 4 \u9846 Lv100 \u9b42\u9b44\uff1a\u89ba\u9192\u524d\u7684\u539f\u8077\u696d\u300c' + esc(base) + '\u300d0 \u8f49\u30011 \u8f49\u30012 \u8f49\u5404 1 \u9846\uff0c\u518d\u52a0\u89ba\u9192\u8077\u696d\u300c' + esc(CLS[p.cls].n) + '\u300d1 \u9846\uff08\u7b2c\u4e00\u6bb5\u4ea4' + esc(CLS[p.cls].n) + ' 0 \u8f49\u3001\u7b2c\u4e8c\u6bb5\u4ea4 1 \u8f49\u3001\u7b2c\u4e09\u6bb5\u4ea4 2 \u8f49\uff09\u3002\u4e09\u6bb5\u5171 12 \u9846\u3002\u689d\u4ef6\uff1a\u7b2c\u4e00\u6bb5 Lv50\u3001\u7b2c\u4e8c\u6bb5 1 \u8f49\u3001\u7b2c\u4e09\u6bb5 2 \u8f49\u3002\u6bcf\u6bb5\u7d66\u4e00\u500b\u88ab\u52d5\uff0c\u4e26\u5b78\u6703\u4e00\u62db\u5927\u7d55\uff08\u6230\u9b25\u4e2d\u81ea\u52d5\u65bd\u653e\uff0c\u51b7\u537b 60 \u79d2\uff09\u3002\u8ddf\u89ba\u9192\u9032\u5316\u53ea\u80fd\u4e8c\u9078\u4e00\uff0c\u9078\u5b9a\u5f8c\u4e0d\u80fd\u63db\u3002</div>';
      var v = null, ss = null; try { v = W.LineageClasses.vault(); if (i < 3) ss = souls(p, v, i); } catch (er) {}
      if (ss) h += '<div class="ax-desc">\u9019\u4e00\u6bb5\u8981\u7684\u9b42\u9b44\uff1a' + ['0 \u8f49', '1 \u8f49', '2 \u8f49'].map(function (t, k) { return esc(base) + ' ' + t + (ss[k] ? ' <span class="ok">\u2714</span>' : ' <span class="no">\u2718</span>'); }).join('\u3001') + '\u3001' + esc(CLS[p.cls].n) + ' ' + i + ' \u8f49' + (ss[3] ? ' <span class="ok">\u2714</span>' : ' <span class="no">\u2718</span>') + '</div>';
      var ready = ss && ss.every(Boolean);
      Object.keys(ROUTES[p.cls]).forEach(function (id) {
        var r = ROUTES[p.cls][id], why = gate(p, id), mine = e.route === id;
        h += '<div class="ax-row' + (why && /\u9078\u5b9a|\u4e8c\u9078\u4e00/.test(why) ? ' off' : '') + '"><div class="ax-main"><div class="ax-ico"><img src="assets/icons/awaken/' + encodeURIComponent('\u8f49\u8077_' + r.n) + '.webp" alt=""></div><div><div class="ax-name">' + esc(r.n) + '\uff08' + esc(r.d) + '\uff09' + (mine ? ' <span class="ok">\u7b2c ' + i + ' \u6bb5</span>' : '') + '</div><div class="ax-note">\u878d\u5408\u5c0d\u8c61\uff1a' + esc(X.BASE_N[r.donor]) + '</div>';
        r.s.forEach(function (s, k) { h += '<div class="ax-desc">' + (mine && i > k ? '\u2714 ' : '') + '\u7b2c' + '\u4e00\u4e8c\u4e09'.charAt(k) + '\u6bb5\uff1a' + esc(s.p) + '\uff1b\u5927\u7d55\u300c' + esc(s.u) + '\u300d</div>'; });
        h += '</div></div><div class="ax-act">' + (why ? '<span class="ax-note">' + esc(why) + '</span>' : '<button type="button" data-aw-x="transfer" data-aw-arg="' + id + '"' + (ready ? '' : ' disabled') + '>' + (ready ? '\u8f49\u8077\uff08\u7528\u56db\u9846\u9b42\u9b44\uff09' : '\u9b42\u9b44\u4e0d\u5920') + '</button>') + '</div></div>';
      });
      return h;
    },
    click: function (act, id) { if (act === 'transfer') return advance(id); }
  });
  W.__afkAwakenTransfer = { ROUTES: ROUTES, gate: gate, souls: souls, advance: advance, stageN: stageN, trOf: trOf };
})();
