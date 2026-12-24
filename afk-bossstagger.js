

(function () {
  'use strict';
  var W = window;
  if (W.__afkBossStagger) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return S().ticks || 0; };
  var CFG = { pct: 0.08, ticks: 5, poisePer: 25, immune: 30, reset: 50 };
  var poise = { v: 0, until: 0, last: 0 };
  var stagger = function (t) {
    var s = S(), p = P(); if (!p || p.dead) return false;
    var now = tk();
    if (poise.until > now) return false;
    if (now - poise.last > CFG.reset) poise.v = 0;
    poise.last = now;
    s.pDmgTick = (Number(s.pDmgTick) || 0) - t;
    s.pOffDmgTick = (Number(s.pOffDmgTick) || 0) - t;
    if (p.cds) p.cds.atkSk = Math.max(0, Number(p.cds.atkSk) || 0) + t;
    poise.v += CFG.poisePer;
    if (poise.v >= 100) {
      poise.v = 0; poise.until = now + CFG.immune;
      try { if (!s.ff && typeof logCombat === 'function') logCombat('<span class="text-amber-200 font-bold">\u3010\u4e0d\u52d5\u3011</span>\u7a69\u4f4f\u4e86\u8173\u6b65\uff0c3 \u79d2\u5167\u4e0d\u6703\u518d\u88ab\u982d\u76ee\u7684\u91cd\u64ca\u6253\u65b7\u3002', 'player'); } catch (e) {}
    }
    return true;
  };
  var hooked = false;   
  var hook = function () {
    var R = W.AFK_RELIC_RUNTIME; if (hooked || !R || typeof R.incoming !== 'function') return;
    hooked = true;
    var o = R.incoming;
    var f = function (actor, amount, attacker) {
      var d = o.apply(this, arguments);
      try {
        var p = P();
        if (p && actor === p && attacker && attacker.boss && !attacker._ss && d > (p.mhp || 1) * CFG.pct) stagger(CFG.ticks);
      } catch (e) {}
      return d;
    };
    f.__bossStagger = true; R.incoming = f;
  };
  hook(); W.addEventListener('load', function () { setTimeout(hook, 2000); });
  W.__afkBossStagger = { stagger: stagger, poise: poise, CFG: CFG };
})();
