'use strict';




(function (W) {
  var CLS = { knight: '\u9a0e\u58eb', royal: '\u738b\u65cf', elf: '\u5996\u7cbe', mage: '\u6cd5\u5e2b', dark: '\u9ed1\u6697\u5996\u7cbe', warrior: '\u6230\u58eb', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb' };
  var SLOT = { helm: '\u982d\u76d4', armor: '\u76d4\u7532', shin: '\u811b\u7532', tshirt: '\u5167\u8863', boots: '\u9577\u9774', gloves: '\u624b\u5957', shield: '\u76fe\u724c', cloak: '\u6597\u7bf7', belt: '\u8170\u5e36', ring: '\u6212\u6307', amulet: '\u9805\u934a', ear: '\u8033\u74b0', ear1: '\u8033\u74b0', ear2: '\u8033\u74b0', petarm: '\u5bf5\u7269\u88dd\u5099', doll: '\u9b54\u6cd5\u5a03\u5a03', guard: '\u81c2\u7532' };
  var RENAME = {
    ttmi_14314: '\u5805\u786c\u7684\u96ea\u7403\uff08\u5996\u7cbe\u7528\uff09',
    ttmi_14315: '\u5805\u786c\u7684\u96ea\u7403\uff08\u9a0e\u58eb\u3001\u738b\u65cf\u3001\u6230\u58eb\u3001\u9f8d\u9a0e\u58eb\u7528\uff09',
    ttmi_14316: '\u5805\u786c\u7684\u96ea\u7403\uff08\u6cd5\u5e2b\u3001\u9ed1\u6697\u5996\u7cbe\u3001\u5e7b\u8853\u58eb\u7528\uff09',
    afk_qw40_knight: '\u898b\u7fd2\u7684\u96d9\u624b\u528d\uff08\u9a0e\u58eb\u3001\u6697\u9ed1\u9a0e\u58eb\uff09', afk_qw40_dragon: '\u898b\u7fd2\u7684\u96d9\u624b\u528d\uff08\u9f8d\u9a0e\u58eb\uff09',
    afk_qw60_knight: '\u8a66\u7149\u7684\u96d9\u624b\u528d\uff08\u9a0e\u58eb\u3001\u6697\u9ed1\u9a0e\u58eb\uff09', afk_qw60_dragon: '\u8a66\u7149\u7684\u96d9\u624b\u528d\uff08\u9f8d\u9a0e\u58eb\uff09',
    afk_qw40_mage: '\u898b\u7fd2\u7684\u9b54\u6756\uff08\u6cd5\u5e2b\uff09', afk_qw40_illusion: '\u898b\u7fd2\u7684\u9b54\u6756\uff08\u5e7b\u8853\u58eb\uff09',
    afk_qw60_mage: '\u8a66\u7149\u7684\u9b54\u6756\uff08\u6cd5\u5e2b\uff09', afk_qw60_illusion: '\u8a66\u7149\u7684\u9b54\u6756\uff08\u5e7b\u8853\u58eb\uff09'
  };
  function reqText(req) {
    if (!req || req === 'all') return '\u6240\u6709\u8077\u696d';
    var a = String(req).split(',').map(function (k) { return CLS[k.trim()]; }).filter(Boolean);
    return a.length ? a.join('\u3001') : '';
  }
  function wpnKind(d) {
    var t = (d.ttmiTags && d.ttmiTags[0]) || '';
    if (t) return t;
    if (d.isBow) return '\u5f13';
    if (d.isWand) return '\u9b54\u6756';
    return '\u6b66\u5668';
  }
  function usesOf(id) {
    var out = [];
    try {
      if (typeof CRAFT_RECIPES === 'undefined') return out;
      Object.keys(CRAFT_RECIPES).forEach(function (k) {
        (CRAFT_RECIPES[k] || []).forEach(function (r) {
          var req = r.req || r.mats || [];
          if (req.some(function (q) { return (q.id || q[0]) === id; })) { var n = DB.items[r.result] && DB.items[r.result].n; if (n && out.indexOf(n) < 0) out.push(n); }
        });
      });
    } catch (e) {}
    return out;
  }
  function usedLine(id) {
    var u = usesOf(id); if (!u.length) return '';
    return '\u53ef\u7528\u4f86\u88fd\u4f5c\uff1a' + u.slice(0, 4).join('\u3001') + (u.length > 4 ? '\u7b49 ' + u.length + ' \u7a2e' : '') + '\u3002';
  }
  function make(id, d) {
    var who = reqText(d.req);
    if (d.type === 'skillbk') {
      var s = d.sk && DB.skills && DB.skills[d.sk];
      var nm = s && s.n || String(d.n || '').replace(/^\u9b54\u6cd5\u66f8\(|\)$/g, '');
      var t = '\u9b54\u6cd5\u66f8\u3002\u4f7f\u7528\u5f8c\u5b78\u6703\u9b54\u6cd5\u300c' + nm + '\u300d';
      t += who && who !== '\u6240\u6709\u8077\u696d' ? '\uff08' + who + '\u53ef\u5b78\uff09\u3002' : '\u3002';
      if (s && s.desc) t += String(s.desc).replace(/<[^>]*>/g, '');
      return t;
    }
    if (d.type === 'wpn') {
      var hand = (typeof isTwoHandedWpn === 'function' && isTwoHandedWpn(d)) ? '\u96d9\u624b' : '\u55ae\u624b';
      return (who ? who + '\u53ef\u7528\u7684' : '') + hand + wpnKind(d) + '\u3002' + (d.safe && !d.noEnhance ? '\u5b89\u5b9a\u503c +' + d.safe + '\uff0c\u8d85\u904e\u5f8c\u5f37\u5316\u53ef\u80fd\u5931\u6557\u3002' : '') + usedLine(id);
    }
    if (d.type === 'arm' || d.type === 'acc') {
      var part = (d.armguard ? '\u81c2\u7532' : SLOT[d.slot]) || (d.type === 'acc' ? '\u98fe\u54c1' : '\u9632\u5177');
      return (who ? who + '\u53ef\u7528\u7684' : '') + part + '\u3002' + (d.safe && !d.noEnhance ? '\u5b89\u5b9a\u503c +' + d.safe + '\uff0c\u8d85\u904e\u5f8c\u5f37\u5316\u53ef\u80fd\u5931\u6557\u3002' : '') + usedLine(id);
    }
    if (!d.type) {
      var u = usedLine(id);
      return u ? '\u88fd\u4f5c\u6750\u6599\u3002' + u : '\u53ef\u4ee5\u8ce3\u7d66\u5546\u5e97\u63db\u91d1\u5e63\u7684\u7d20\u6750\u3002';
    }
    return '';
  }
  function apply() {
    if (typeof DB === 'undefined' || !DB.items) return;
    Object.keys(RENAME).forEach(function (id) { if (DB.items[id]) DB.items[id].n = RENAME[id]; });
    Object.keys(DB.items).forEach(function (id) {
      var d = DB.items[id];
      if (!d || (d.d && String(d.d).trim())) return;
      try { var t = make(id, d); if (t) d.d = t; } catch (e) {}
    });
  }
  
  var TIERS = /\u3002(\u5049\u7279|\u6258\u7279|\u99ac\u8cfd|\u6df5\u6e90|\u8d77\u6e90|\u5275\u4e16)\uff1a/g;
  function lines(s) {
    s = String(s || '');
    if (!s || /^\u3010\u907a\u7269\u3011/.test(s) && s.indexOf('<') < 0) return s;   
    s = s.replace(/\n/g, '<br>');
    s = s.replace(/\s*(\u3010\+\d+\u3011)/g, function (m, t, off) { return off > 0 ? '<br>' + t : t; });
    s = s.replace(TIERS, '\u3002<br>$1\uff1a').replace(/\u3002(\u6c92\u88dd\u8457\u7684\u9ede\u4eae\u5361)/g, '\u3002<br>$1');
    s = s.replace(/\u3002(\u539f\u672c\u6548\u679c\uff1a|\u53ef\u7d44\u6210\u7684\u7b26\u6587\u4e4b\u8a9e\uff1a|\u7b26\u6587\u4e4b\u8a9e\u8ddf\u8457|\u7b26\u6587\u4e4b\u8a9e\u4e0d\u8ddf|\u6b21\u5143\u5347\u661f\uff1a|\u4e00\u822c\u5347\u661f\uff1a|\u53d6\u5f97\uff1a)/g, '\u3002<br>$1');
    return s;
  }
  function wrapTip() {
    var f = W.tooltipItemDescription;
    if (typeof f !== 'function' || f.__lines) return;
    var g = function () { return lines(f.apply(this, arguments)); };
    Object.keys(f).forEach(function (k) { g[k] = f[k]; });   
    g.__lines = true; W.tooltipItemDescription = g;
    try { (0, eval)('tooltipItemDescription = window.tooltipItemDescription'); } catch (e) {}
  }
  apply(); wrapTip();
  W.addEventListener('load', function () { setTimeout(function () { apply(); wrapTip(); }, 0); setTimeout(apply, 4000); });
})(window);
