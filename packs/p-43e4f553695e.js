 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'affixup', name: '\u8a5e\u7db4\u89e3\u653e\u8207\u63d0\u5347', group: '\u904a\u6232\u5167\u5bb9', desc: '\u6b21\u5143\u907a\u7269\u7684\u7b2c\u4e8c\u3001\u7b2c\u4e09\u8a5e\u7db4\u53ef\u4ee5\u89e3\u653e\uff0c\u518d\u63d0\u5347\u5230 +5\u3001+10\u3001\u6607\u83ef\u652f\u914d\u3001\u6607\u83ef\u652f\u914d +5\uff08\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff09' });
  if (T && !T.enabled('affixup')) return;
  if (typeof DB === 'undefined' || !DB.items) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var cnt = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var classic = function () { var p = P(); return !!(p && p.classicMode); };

  
  var SHARD_ESS = 'afk_affix_shard_ess', HOPE_ESS = 'afk_affix_hope_ess', SHARD = 'afk_affix_shard', HOPE = 'afk_affix_hope';
  var PROOF = 'dimensional_hunt_proof', BLOOD = 'afk_blood_dia', MERGE = 'afk_merge_dust', XCRY = 'afk_dim_xcrystal';
  var TS_MATS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var FATES = ['royal', 'knight', 'elf', 'mage', 'dark', 'dragon', 'illusion', 'warrior'].map(function (c) { return 'afk_fate_' + c; });
  var imgOf = function (id, alt) { var d = DB.items[id]; return (d && d.img) || alt || 'assets/icons/items/\u9748\u9b42\u4e4b\u7403.png'; };
  var add = function (id, def) { if (!DB.items[id]) DB.items[id] = Object.assign({ type: 'etc', p: 0, weight: 0, gachaWeight: 0, noUse: true, noSell: true }, def); };
  add(SHARD_ESS, { n: '\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef', c: 'text-violet-300', img: imgOf('afk_rune_dim'),
    d: '\u88ab\u6642\u7a7a\u6495\u4e0b\u4f86\u7684\u8a5e\u7db4\u788e\u5c51\u3002\u76ee\u524d\u6c92\u6709\u5730\u65b9\u6703\u6389\u843d\uff0c\u4f3a\u670d\u5668\u7248\u958b\u653e\u3002\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a100 \u500b\u89e3\u653e\u6b21\u5143\u907a\u7269\u7684\u7b2c\u4e8c\u8a5e\u7db4\uff1b1,000 \u500b\u5408\u6210 1 \u500b\u7834\u788e\u8a5e\u7db4\u3002' });
  add(HOPE_ESS, { n: '\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef', c: 'text-sky-300', img: imgOf('afk_rune_dim2', imgOf('afk_rune_dim')),
    d: 'GD \u4e4b\u5b50\u7559\u5728\u88c2\u75d5\u88e1\u7684\u671f\u5f85\uff0c\u51dd\u6210\u4e86\u4e00\u9ede\u5fae\u5149\u3002GD\u4e4b\u5b50\u7684\u671f\u5f85\u6bcf\u96bb\u982d\u76ee 0.1% \u6389 1 \u500b\u3002\u6b21\u5143\u7684\u935b\u9020\u5e2b\uff1a100 \u500b\u89e3\u653e\u6b21\u5143\u907a\u7269\u7684\u7b2c\u4e09\u8a5e\u7db4\uff1b1,000 \u500b\u5408\u6210 1 \u500b\u8a5e\u7db4\u671f\u671b\u3002' });
  add(SHARD, { n: '\u7834\u788e\u8a5e\u7db4', c: 'text-fuchsia-300', img: imgOf('afk_rune_dim3', imgOf('afk_rune_dim')),
    d: '1,000 \u500b\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef\u58d3\u6210\u7684\u788e\u7247\u3002\u63d0\u5347\u6b21\u5143\u907a\u7269\u7b2c\u4e09\u8a5e\u7db4\u7684\u6750\u6599\u3002' });
  add(HOPE, { n: '\u8a5e\u7db4\u671f\u671b', c: 'text-cyan-200', img: imgOf('afk_time_mirror', imgOf('afk_rune_dim')),
    d: '1,000 \u500b\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef\u51dd\u6210\u7684\u7d50\u6676\u3002\u63d0\u5347\u6b21\u5143\u907a\u7269\u7b2c\u4e09\u8a5e\u7db4\u7684\u6750\u6599\u3002' });
  try { if (DB.items[PROOF]) DB.items[PROOF].d = '\u6b21\u5143\u6a21\u5f0f\u7684\u6642\u5149\u5c4b\u6bcf\u6b21\u64ca\u6bba\u6709 1% \u6a5f\u6703\u6389\u843d 1 \u5f35\u3002\u5728\u5e2d\u7433\u795e\u6bbf\u7684\u88c2\u7e2b\u4e4b\u9580\uff0c\u7528\u8b49\u660e\u548c\u8840\u9f8d\u947d\u53ef\u514c\u63db\u6bcf\u65e5\u6b21\u5143\u526f\u672c\u7684\u984d\u5916\u5165\u5834\u3002'; } catch (e) {}

  
  var C = {
    essUnlock: 100, essPer: 1000,
    mult: [1, 2, 3, 5], blood: [1000000, 2000000, 3000000, 4000000],
    ts: 50, fate: 5, merge: 100, xcry: 100, dim: 1,
    third: [10, 100, 300, 500],
    dropHope: 0.001, dropProof: 0.01
  };
  var STAGE = ['\u672a\u89e3\u653e', '\u5df2\u89e3\u653e\uff08+0\uff09', '+5', '+10', '\u6607\u83ef\u652f\u914d', '\u6607\u83ef\u652f\u914d +5'];

  
  var gdHere = function () { try { return !!(W.TwistedSpace && W.TwistedSpace.gdHere && W.TwistedSpace.gdHere()); } catch (e) { return false; } };
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = typeof mapState !== 'undefined' && mapState.mobs ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r = oKill.apply(this, arguments);
      try {
        if (m && !was && m._dead && !m._afxRolled && P() && !classic()) {
          m._afxRolled = true;
          if (m.boss && gdHere() && Math.random() < C.dropHope) {
            gainItem(HOPE_ESS, 1, true, true);
            if (!S().ff) sys('<span class="font-bold" style="color:#7dd3fc">\u2726 ' + esc(m.n) + ' \u7559\u4e0b\u4e86\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef\u3002</span>');
          }
          if (mapState.current === 'time_room' && document.documentElement.dataset.playMode === 'dimension') {
            if (DB.items[PROOF] && Math.random() < C.dropProof) gainItem(PROOF, 1, true, true);
          }
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }

  
  var RD = function () { return W.__afkRelicData; };
  var DR = function () { return W.__afkDimRelic; };
  var parse = function (it) { var R = RD(); return R && it ? R.parseId(it.id) : null; };
  var rowOf = function (it) { try { return DR().rowOf(it); } catch (e) { return null; } };
  var dimLv = function (it) { return Math.max(0, Math.min(5, Number(it && it.dimEn) || 0)); };
  var slotOf = function (it) { var r = rowOf(it); return r ? r.slotName : null; };
  var mineAll = function () {
    var p = P(); if (!p) return [];
    var eq = p.eq || {}, out = [];
    Object.keys(eq).forEach(function (k) { var it = eq[k]; if (it && rowOf(it) && out.indexOf(it) < 0) out.push(it); });
    (p.inv || []).forEach(function (it) { if (it && rowOf(it) && out.indexOf(it) < 0) out.push(it); });
    return out;
  };
  var equipped = function (it) { var p = P(), eq = (p && p.eq) || {}; return Object.keys(eq).some(function (k) { return eq[k] === it; }); };
  
  var fodder = function (target) {
    var p = P(), sl = slotOf(target); if (!p || !sl) return [];
    return (p.inv || []).filter(function (x) { return x && x !== target && !x.lock && rowOf(x) && slotOf(x) === sl && dimLv(x) === 0; });
  };
  
  var fodderWhy = function (target) {
    var p = P(), sl = slotOf(target), out = []; if (!p || !sl) return out;
    var DRo = DR(), src = DRo && DRo.srcSlot;
    (p.inv || []).forEach(function (x) {
      if (!x || x === target || !DB.items[x.id]) return;
      var nm = DB.items[x.id].n || x.id;
      if (rowOf(x)) { if (slotOf(x) !== sl) return; if (x.lock) out.push(nm + '\uff1a\u4e0a\u9396\u4e86'); else if (dimLv(x) > 0) out.push(nm + '\uff1a\u6b21\u5143\u5f37\u5316 +' + dimLv(x) + '\uff0c\u8981 +0'); }
      else if (x.dimLib) { var s0 = null; try { s0 = src ? src(x) : null; } catch (e) {} if (s0 === sl) out.push(nm + '\uff1a\u662f\u6b21\u5143\u652f\u914d\uff0c\u4f46\u9084\u6c92\u505a\u6210\u6b21\u5143\u907a\u7269'); }
    });
    return out.slice(0, 4);
  };
  var fodderCnt = function (target) { return fodder(target).reduce(function (s, x) { return s + Math.max(1, Number(x.cnt) || 1); }, 0); };
  var takeFodder = function (target, n) {
    var p = P(), list = fodder(target);
    for (var i = 0; i < list.length && n > 0; i++) {
      var x = list[i], c = Math.max(1, Number(x.cnt) || 1);
      if (c > n) { x.cnt = c - n; n = 0; } else { p.inv.splice(p.inv.indexOf(x), 1); n -= c; }
    }
    return n === 0;
  };
  var dimRunes = function () {
    var D = W.__afkRuneData; if (!D) return [];
    return (D.list || []).filter(function (r) { return D.starOk(r) && DB.items[D.starId(r.id, 3)]; }).map(function (r) { return D.starId(r.id, 3); });
  };

  
  var need = function (it, which) {
    var p = parse(it); if (!p) return null;
    var st = which === 2 ? p.u2 : p.u3;
    if (st >= 5) return null;
    if (st === 0) return [[which === 2 ? SHARD_ESS : HOPE_ESS, C.essUnlock]];
    var i = st - 1;
    if (which === 2) {
      var m = C.mult[i], L = [['dim', C.dim * m]];
      TS_MATS.forEach(function (id) { L.push([id, C.ts * m]); });
      FATES.forEach(function (id) { L.push([id, C.fate * m]); });
      L.push([MERGE, C.merge * m], [XCRY, C.xcry * m], [BLOOD, C.blood[i]]);
      return L;
    }
    var L3 = dimRunes().map(function (id) { return [id, 1]; });
    L3.push([SHARD, C.third[i]], [HOPE, C.third[i]]);
    return L3;
  };
  var haveOf = function (it, row) { return row[0] === 'dim' ? fodderCnt(it) : cnt(row[0]); };
  var nameOf = function (it, row) { return row[0] === 'dim' ? '\u540c\u7a2e\u985e\u7684\u6b21\u5143\u907a\u7269\uff08\u6b21\u5143\u5f37\u5316 +0\u3001\u6c92\u4e0a\u9396\u3001\u653e\u5728\u80cc\u5305\uff09' : ((DB.items[row[0]] || {}).n || row[0]); };
  var missing = function (it, L) { return L.filter(function (row) { return haveOf(it, row) < row[1]; }); };

  var apply = function (it, which) {
    var R = RD(), p = parse(it); if (!R || !p) return false;
    var u2 = p.u2, u3 = p.u3;
    if (which === 2) u2 = Math.min(5, (u2 || 0) + 1); else u3 = Math.min(5, (u3 || 0) + 1);
    var nid = R.makeId(p.base, p.n, p.fx, p.asc, p.evo, p.fx3, u2, u3);
    if (nid === it.id || !R.ensure(nid)) return false;
    try { if (W.__afkRelicPlus && W.__afkRelicPlus.remember) W.__afkRelicPlus.remember(nid); } catch (e) {}
    it.id = nid;
    return true;
  };
  var upgrade = function (uid, which) {
    if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    var it = mineAll().filter(function (x) { return x.uid === uid; })[0]; if (!it) return;
    var p = parse(it); if (!p || (which === 2 ? !p.fx : !p.fx3)) return;
    var L = need(it, which); if (!L) return;
    var miss = missing(it, L); if (miss.length) { sys('<span class="text-amber-300">\u6750\u6599\u4e0d\u5920\uff1a' + miss.map(function (r) { return esc(nameOf(it, r)) + ' ' + haveOf(it, r).toLocaleString() + '\uff0f' + r[1].toLocaleString(); }).join('\u3001') + '\u3002</span>'); return; }
    var st0 = which === 2 ? p.u2 : p.u3;
    L.forEach(function (row) { if (row[0] === 'dim') takeFodder(it, row[1]); else take(row[0], row[1]); });
    if (!apply(it, which)) { sys('<span class="text-rose-300">\u63d0\u5347\u5931\u6557\uff08\u907a\u7269\u8cc7\u6599\u4e0d\u5c0d\uff09\uff0c\u6750\u6599\u5df2\u7d93\u7528\u6389\uff0c\u8acb\u56de\u5831\u3002</span>'); return; }
    var lab = which === 2 ? '\u7b2c\u4e8c\u8a5e\u7db4' : '\u7b2c\u4e09\u8a5e\u7db4';
    sys('<span class="font-bold" style="color:#67e8f9">\u2726 \u300c' + esc(DB.items[it.id].n) + '\u300d\u7684' + lab + (st0 === 0 ? '\u89e3\u653e\u4e86\u3002' : '\u63d0\u5347\u5230 ' + STAGE[st0 + 1] + '\u3002') + '</span>');
    try { recomputeStats(); } catch (e) {} try { calcStats(); } catch (e) {}
    try { renderTabs(true); updateUI(); saveGame(); } catch (e) {}
  };
  var craft = function (ess, out, n) {
    if (W.__afkCraftLock && W.__afkCraftLock.stop()) return;
    n = Math.floor(Number(n)) || 0;   
    var can = Math.min(n, Math.floor(cnt(ess) / C.essPer)); if (can < 1) { sys('<span class="text-amber-300">\u8981 ' + DB.items[ess].n + ' ' + C.essPer.toLocaleString() + ' \u500b\u3002</span>'); return; }
    take(ess, C.essPer * can); gainItem(out, can, true, true);
    sys('<span style="color:#c4b5fd">\u5408\u6210\u4e86' + DB.items[out].n + ' ×' + can + '\u3002</span>');
    try { saveGame(); } catch (e) {}
  };

  
  var K = function () { return W.__afkNpcKit; };
  var reqLine = function (it, L) {
    return L.map(function (row) { var h = haveOf(it, row); return '<span class="ax-req"><span class="' + (h >= row[1] ? 'ok' : 'no') + '">' + h.toLocaleString() + '</span>/' + row[1].toLocaleString() + ' ' + esc(nameOf(it, row)) + '</span>'; }).join(' ');
  };
  var affixRow = function (it, which, p) {
    var key = which === 2 ? p.fx : p.fx3; if (!key) return '';
    var st = which === 2 ? p.u2 : p.u3, lab = which === 2 ? '\u7b2c\u4e8c\u8a5e\u7db4' : '\u7b2c\u4e09\u8a5e\u7db4', donor = (DB.items[key] || {}).n || key;
    var L = need(it, which), act = st === 0 ? '\u89e3\u653e' : '\u63d0\u5347\u5230 ' + (STAGE[st + 1] || '');
    var desc = lab + '\uff1a\u7e7c\u627f\u300c' + esc(donor) + '\u300d\u3000\u76ee\u524d\uff1a<b>' + STAGE[st] + '</b>';
    if (!L) return '<div class="ax-note">' + desc + '\uff08\u5df2\u7d93\u6eff\u4e86\uff09</div>';
    var ok = !missing(it, L).length;
    return '<div class="ax-note" style="margin-top:4px">' + desc + '</div><div style="font-size:12px;line-height:1.7">' + reqLine(it, L) + '</div>'
      + (L.some(function (row) { return row[0] === 'dim' && haveOf(it, row) < row[1]; }) && fodderWhy(it).length ? '<div style="font-size:12px;color:#fca5a5">\u4e0d\u80fd\u7576\u6750\u6599\uff1a' + fodderWhy(it).map(esc).join('\uff1b') + '</div>' : '')
      + '<div style="margin:4px 0 8px"><button type="button" data-dr="af:up:' + esc(it.uid) + ':' + which + '"' + (ok ? '' : ' disabled') + '>' + act + '</button></div>';
  };
  var html = function () {
    var k = K(); if (!k) return '';
    if (classic()) return '<div class="ax-desc">\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u9019\u500b\u529f\u80fd\u3002</div>';
    var h = '';
    h += k.rowHtml({ key: 'afs', ico: k.itemIco(SHARD), name: '\u7834\u788e\u8a5e\u7db4', color: '#f0abfc', desc: '\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef ' + C.essPer.toLocaleString() + ' \u500b \u2192 1 \u500b', req: k.reqTxt(cnt(SHARD_ESS), C.essPer, '\u7cbe\u83ef'), btns: [['af:cs:1', '\u505a 1 \u500b', cnt(SHARD_ESS) >= C.essPer], ['af:cs:10', '\u505a 10 \u500b', cnt(SHARD_ESS) >= C.essPer * 10]] }, 'data-dr');
    h += k.rowHtml({ key: 'afh', ico: k.itemIco(HOPE), name: '\u8a5e\u7db4\u671f\u671b', color: '#a5f3fc', desc: '\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef ' + C.essPer.toLocaleString() + ' \u500b \u2192 1 \u500b', req: k.reqTxt(cnt(HOPE_ESS), C.essPer, '\u7cbe\u83ef'), btns: [['af:ch:1', '\u505a 1 \u500b', cnt(HOPE_ESS) >= C.essPer], ['af:ch:10', '\u505a 10 \u500b', cnt(HOPE_ESS) >= C.essPer * 10]] }, 'data-dr');
    var list = mineAll().filter(function (it) { var p = parse(it); return p && (p.fx || p.fx3); });
    if (!list.length) return h + '<div class="ax-row off"><div class="ax-main"><div class="ax-desc">\u4f60\u9084\u6c92\u6709\u5e36\u7b2c\u4e8c\u6216\u7b2c\u4e09\u8a5e\u7db4\u7684\u6b21\u5143\u907a\u7269\u3002\u5148\u5230\u300c\u88fd\u4f5c\u300d\u5206\u9801\uff0c\u628a\u6709\u8a5e\u7db4\u7684\u81f3\u9ad8\u7684\u652f\u914d\u907a\u7269\u505a\u6210\u6b21\u5143\u907a\u7269\u3002</div></div></div>';
    list.forEach(function (it) {
      var p = parse(it), d = DB.items[it.id] || {};
      h += '<div class="ax-row"><div class="ax-main">' + k.itemIco(it.id) + '<div style="min-width:0"><div class="ax-name" style="color:#67e8f9">' + esc(d.n || it.id) + (equipped(it) ? '\uff08\u88dd\u5099\u4e2d\uff09' : '') + '</div>'
        + affixRow(it, 2, p) + affixRow(it, 3, p) + '</div></div></div>';
    });
    return h;
  };
  var act = function (parts) {
    if (parts[0] === 'cs') craft(SHARD_ESS, SHARD, +parts[1] || 1);
    else if (parts[0] === 'ch') craft(HOPE_ESS, HOPE, +parts[1] || 1);
    else if (parts[0] === 'up') upgrade(parts[1], +parts[2]);
  };
  var wiki = function (wCard, wTbl) {
    var rows = [
      ['\u5c0d\u8c61', '\u6b21\u5143\u907a\u7269\u3002\u6709\u7b2c\u4e8c\u8a5e\u7db4\u7684\u53ef\u4ee5\u89e3\u653e\u3001\u63d0\u5347\u7b2c\u4e8c\u8a5e\u7db4\uff1b\u6709\u7b2c\u4e09\u8a5e\u7db4\u7684\u53ef\u4ee5\u89e3\u653e\u3001\u63d0\u5347\u7b2c\u4e09\u8a5e\u7db4\u3002\u5728\u5e2d\u7433\u795e\u6bbf\u300c\u6b21\u5143\u7684\u935b\u9020\u5e2b\u300d\u7684\u300c\u8a5e\u7db4\u63d0\u5347\u300d\u5206\u9801'],
      ['\u968e\u6bb5', '\u672a\u89e3\u653e \u2192 \u5df2\u89e3\u653e\uff08+0\uff09\u2192 +5 \u2192 +10 \u2192 \u6607\u83ef\u652f\u914d \u2192 \u6607\u83ef\u652f\u914d +5\u3002\u8a5e\u7db4\u7e7c\u627f\u7684\u7279\u6548\u6539\u7528\u539f\u907a\u7269\u5728\u90a3\u500b\u968e\u6bb5\u7684\u7248\u672c\uff08\u65b0\u6a5f\u5236\u4e5f\u8ddf\u8457\u5347\u968e\uff09\uff1b\u5f37\u5316\u3001\u6607\u83ef\u7684\u57fa\u672c\u6210\u9577\u4e0d\u6703\u8ddf\u904e\u4f86'],
      ['\u89e3\u653e', '\u7b2c\u4e8c\u8a5e\u7db4\uff1a\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef ×' + C.essUnlock + '\uff1b\u7b2c\u4e09\u8a5e\u7db4\uff1a\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef ×' + C.essUnlock],
      ['\u7b2c\u4e8c\u8a5e\u7db4\u63d0\u5347', '\u6bcf\u4e00\u6b65\uff08+5\uff0f+10\uff0f\u6607\u83ef\u652f\u914d\uff0f\u6607\u83ef\u652f\u914d +5 \u7684\u500d\u6578\u662f 1\uff0f2\uff0f3\uff0f5\uff09\uff1a\u540c\u90e8\u4f4d\u3001\u6b21\u5143\u5f37\u5316 +0 \u7684\u6b21\u5143\u907a\u7269 ×\u500d\u6578\u3001\u516d\u7a2e\u6642\u7a7a\u6750\u6599\u5404 ' + C.ts + '×\u500d\u6578\u3001\u516b\u8077\u696d\u7684\u4e0d\u5c48\u7684\u547d\u904b\u5404 ' + C.fate + '×\u500d\u6578\u3001\u805a\u5408\u7684\u8511\u8996\u5875\u57c3 ' + C.merge + '×\u500d\u6578\u3001\u7570\u5316\u6b21\u5143\u7d50\u6676 ' + C.xcry + '×\u500d\u6578\uff1b\u8840\u9f8d\u947d 100 \u842c\uff0f200 \u842c\uff0f300 \u842c\uff0f400 \u842c'],
      ['\u7b2c\u4e09\u8a5e\u7db4\u63d0\u5347', '\u6bcf\u4e00\u6b65\uff1a\u6bcf\u7a2e\u6b21\u5143\u7b26\u6587 \u26053 \u5404 1 \u9846\uff0c\u7834\u788e\u8a5e\u7db4\u8207\u8a5e\u7db4\u671f\u671b\u5404 ' + C.third.join('\uff0f') + ' \u500b'],
      ['\u6750\u6599', '\u7834\u788e\u8a5e\u7db4\u7684\u7cbe\u83ef\uff1a\u76ee\u524d\u4e0d\u6389\u843d\uff0c\u4f3a\u670d\u5668\u7248\u958b\u653e\u3002\u8a5e\u7db4\u671f\u671b\u7cbe\u83ef\uff1aGD\u4e4b\u5b50\u7684\u671f\u5f85\u6bcf\u96bb\u982d\u76ee 0.1%\u3002\u5404 ' + C.essPer.toLocaleString() + ' \u500b\u5728\u6b21\u5143\u7684\u935b\u9020\u5e2b\u63db 1 \u500b\u7834\u788e\u8a5e\u7db4\uff0f\u8a5e\u7db4\u671f\u671b'],
      ['\u91cd\u62bd', '\u91cd\u62bd\u7b2c\u4e8c\u6216\u7b2c\u4e09\u8a5e\u7db4\u6642\uff0c\u90a3\u4e00\u689d\u8a5e\u7db4\u56de\u5230\u672a\u89e3\u653e']
    ];
    return wCard('\u2728 \u8a5e\u7db4\u89e3\u653e\u8207\u63d0\u5347', wTbl(['\u9805\u76ee', '\u8aaa\u660e'], rows));
  };
  W.__afkAffixUp = { C: C, STAGE: STAGE, html: html, act: act, wiki: wiki, need: need, upgrade: upgrade, mats: [SHARD_ESS, HOPE_ESS, SHARD, HOPE] };
})();

}catch(e){try{console.error("[pack] afk-affixup.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, DRX = W.__afkDimRelic;
  if (!DRX || !DRX.LIST || typeof DB === 'undefined') return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var live = function () { return mobs().filter(function (m) { return m && !m._dead && m.curHp > 0 && !m.isAlly && !m._isAlly; }); };
  var clog = function (h) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (t) { return '<span class="font-bold" style="color:#67e8f9;">\u3010' + t + '\u3011</span>'; };

  
  var NEW2 = {
    '\u5315\u9996': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u6697\u5f71\u885d\u64ca\u300d', ['dSpell', 0.08, 'sk_dark_shadowstun', 'hit']],
    '\u55ae\u624b\u528d': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u70c8\u708e\u8853\u300d', ['dSpell', 0.08, 'sk_blaze', 'hit']],
    '\u96d9\u624b\u528d': ['\u547d\u4e2d\u6642 6% \u65bd\u653e\u300c\u706b\u98a8\u66b4\u300d', ['dSpell', 0.06, 'sk_fire_storm', 'hit']],
    '\u6b66\u58eb\u5200': ['\u7206\u64ca\u6642 15% \u65bd\u653e\u300c\u6975\u9053\u843d\u96f7\u300d', ['dSpell', 0.15, 'sk_thunder', 'crit']],
    '\u55ae\u624b\u920d\u5668': ['\u547d\u4e2d\u6642 6% \u65bd\u653e\u300c\u885d\u64ca\u4e4b\u6688\u300d', ['dSpell', 0.06, 'sk_shock_stun', 'hit']],
    '\u96d9\u624b\u920d\u5668': ['\u547d\u4e2d\u6642 6% \u65bd\u653e\u300c\u5730\u88c2\u8853\u300d', ['dSpell', 0.06, 'sk_earthquake', 'hit']],
    '\u77db': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u51b0\u9310\u300d', ['dSpell', 0.08, 'sk_ice_spike', 'hit']],
    '\u5f13': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u4e09\u91cd\u77e2\u300d', ['dSpell', 0.08, 'sk_elf_triple', 'hit']],
    '\u9b54\u6756': ['\u5171\u9cf4\uff08\u540c\u5171\u9cf4\u9b54\u6756\uff0c\u6a5f\u7387\uff1d\u667a\u529b ÷ 60\uff09', ['dRes', 1]],
    '\u5947\u53e4\u7378': ['\u547d\u4e2d\u6642 10% \u300c\u5e7b\u5f71\u885d\u64ca\u300d\uff1a\u518d\u6253\u8a72\u6b21\u50b7\u5bb3\u7684 150%', ['dBurst', 0.10, 1.5, '\u5e7b\u5f71\u885d\u64ca']],
    '\u5341\u5b57\u5f13': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u5bd2\u51b0\u6c23\u606f\u300d', ['dSpell', 0.08, 'sk_chill', 'hit']],
    '\u92fc\u722a': ['\u547d\u4e2d\u6642 8% \u65bd\u653e\u300c\u5438\u8840\u9b3c\u4e4b\u543b\u300d', ['dSpell', 0.08, 'sk_vampire', 'hit']],
    '\u96d9\u5200': ['\u547d\u4e2d\u6642 10% \u300c\u96d9\u64ca\u300d\u518d\u6253\u4e00\u6b21', ['copy', 0.10]],
    '\u9396\u93c8\u528d': ['\u547d\u4e2d\u6642 8% \u300c\u9396\u93c8\u9583\u5149\u300d\uff1a\u53e6\u5916\u5169\u500b\u6575\u4eba\u5404\u53d7\u8a72\u6b21\u50b7\u5bb3 60%', ['dChain', 0.08, 0.6]],
    '\u982d\u76d4': ['\u53d7\u5230\u9b54\u6cd5\u50b7\u5bb3\u6642 6% \u300c\u8056\u7d50\u754c\u300d\uff1a8 \u79d2\u5167\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u221230%', ['dBuff', 0.06, 'holy', 'hurtMag']],
    '\u76d4\u7532': ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u300c\u92fc\u9435\u9632\u8b77\u300d\uff1a8 \u79d2\u5167\u50b7\u5bb3\u6e1b\u514d +30', ['dBuff', 0.05, 'steel', 'hurt']],
    '\u5167\u8863': ['\u9677\u5165\u7570\u5e38\u72c0\u614b\u6642 20% \u7acb\u523b\u89e3\u9664', ['dCleanse', 0.2]],
    '\u6597\u7bf7': ['\u8ff4\u907f\u6210\u529f\u6642 15% \u53cd\u64ca\uff08\u4f60\u4e00\u822c\u653b\u64ca\u7684 100%\uff09', ['dCounter', 0.15]],
    '\u624b\u5957': ['\u547d\u4e2d\u6642 6% \u65bd\u653e\u300c\u5149\u7bad\u300d', ['dSpell', 0.06, 'sk_lightarrow', 'hit']],
    '\u9577\u9774': ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u300c\u98a8\u4e4b\u75be\u8d70\uff0b\u795e\u8056\u75be\u8d70\u300d\uff1a8 \u79d2\u653b\u64ca\u901f\u5ea6 +50%', ['dBuff', 0.05, 'dash', 'hurt']],
    '\u811b\u7532': ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u300c\u5927\u5730\u5c4f\u969c\u300d\uff1a8 \u79d2\u5167\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 \u221230%', ['dBuff', 0.05, 'earth', 'hurt']],
    '\u76fe\u724c': ['\u53d7\u5230\u9b54\u6cd5\u50b7\u5bb3\u6642 8% \u53cd\u5f48\u8a72\u6b21\u50b7\u5bb3 50%', ['dReflMag', 0.08, 0.5]],
    '\u6212\u6307': ['\u547d\u4e2d\u6642 5% \u300c\u9b54\u64ca\u300d', ['dMs', 0.05]],
    '\u9805\u934a': ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u56de\u5fa9\u6700\u5927 HP 5%\uff0810 \u79d2\u51b7\u537b\uff09', ['dHpHeal', 0.05, 0.05, 10]],
    '\u8033\u74b0': ['\u65bd\u6cd5\u6642 8% \u4e0d\u6d88\u8017 MP', ['dNoMp', 0.08]],
    '\u8170\u5e36': ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u300c\u9b54\u529b\u8b77\u76fe\u300d\uff1a\u5438\u6536\u6700\u5927 MP 30% \u7684\u50b7\u5bb3\uff088 \u79d2\uff09', ['dMpShield', 0.05, 0.3]]
  };
  var NEW4 = {
    rift: ['\u547d\u4e2d\u6642 4% \u300c\u6b21\u5143\u5d29\u88c2\u300d\uff1a\u5168\u9ad4\u6575\u4eba\u53d7\u8a72\u6b21\u50b7\u5bb3 300%', ['dAoe', 0.04, 3]],
    crit: ['\u7206\u64ca\u6642 10% \u65bd\u653e\u300c\u6d41\u661f\u96e8\u300d', ['dSpell', 0.10, 'sk_meteor', 'crit']],
    heal: ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u300c\u5168\u90e8\u6cbb\u7652\u8853\u300d\uff1a\u5168\u968a\u56de\u5fa9\u6700\u5927 HP 20%\uff0810 \u79d2\u51b7\u537b\uff09', ['dPartyHeal', 0.05, 0.2, 10]],
    true: ['\u547d\u4e2d\u6642 3% \u300c\u5be9\u5224\u300d\uff1a\u76ee\u6a19\u6700\u5927 HP 1% \u7684\u771f\u5be6\u50b7\u5bb3\uff08\u982d\u76ee 0.1%\uff09', ['dJudge', 0.03, 0.01, 0.001]],
    boss: ['\u6253\u982d\u76ee\u6642 5% \u300c\u7834\u7532\u300d\uff1a\u982d\u76ee 5 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +10%', ['dBreak', 0.05, 0.10, 5]],
    stack: ['\u6253\u5012\u602a\u7269\u6642 30% \u8b93\u4e0b\u4e00\u64ca ×2', ['dKillNext', 0.30, 2]],
    mirror: ['\u53d7\u5230\u50b7\u5bb3\u6642 5% \u53ec\u559a\u300c\u93e1\u50cf\u5206\u8eab\u300d10 \u79d2\uff08\u6bcf\u79d2\u6253\u4e00\u6b21\u4f60\u4e00\u822c\u653b\u64ca\u7684 30%\uff09', ['dClone', 0.05, 10, 0.3]],
    fire: ['\u547d\u4e2d\u6642 5% \u65bd\u653e\u300c\u706b\u98a8\u66b4\u300d', ['dSpell', 0.05, 'sk_fire_storm', 'hit']],
    ink: ['\u547d\u4e2d\u6642 5% \u300c\u58a8\u6f6e\u300d\uff1a\u5168\u9ad4\u6575\u4eba\u4e2d\u58a8\u6c41 3 \u79d2', ['dInkAll', 0.05, 3]],
    speed: ['\u6bcf 60 \u79d2\u300c\u6642\u505c\u300d\uff1a\u5168\u9ad4\u6575\u4eba\u505c 1 \u79d2\uff08\u982d\u76ee\u7121\u6548\uff09', ['dTimeStop', 60, 1]]
  };
  
  var done = typeof WeakSet === 'function' ? new WeakSet() : null;
  var addTo = function (arr, nw) { if (!arr || !nw || (done && done.has(arr))) return; if (done) done.add(arr); arr[0] = arr[0] + '\uff1b' + nw[0]; arr.push(nw[1]); };
  DRX.LIST.forEach(function (row) {
    addTo(row.fx[1], NEW2[row.slotName]);
    addTo(row.fx[3], NEW4[row.ch && row.ch[1]]);
    var d = DB.items[row.id]; if (!d || !d.d) return;
    d.d = d.d.replace(/\n\+2\uff1a[^\n]*/, '\n+2\uff1a' + row.fx[1][0]).replace(/\n\+4\uff1a[^\n]*/, '\n+4\uff1a' + row.fx[3][0]);
  });

  
  var fx = function () { try { return DRX.fx(); } catch (e) { return null; } };
  var sum = function (k) { var f = fx(); return f && f.sum ? f.sum(k) : []; };
  var B = { cd: {}, buf: {}, nextMul: 0, shield: 0, clone: 0, cloneK: 0 };
  var on = function (k) { return (B.buf[k] || 0) > now(); };
  var C = function () { return W.AFK_CARD_COMBAT; };
  var hurt = function (m, v, kind) {
    if (!m || m._dead || !(m.curHp > 0) || !(v > 0)) return;
    var p = P(), d = v;
    try { var c = C(); if (c) d = c.damage(p, m, v, { kind: kind || 'magic', _dimNested: true }); } catch (e) {}
    d = Math.max(0, Math.floor(Number(d) || 0)); if (!d) return;
    m.curHp -= d; m.justHit = kind === 'phys' ? true : 'magic';
    if (m.curHp <= 0 && typeof killMob === 'function') { var i = mobs().indexOf(m); if (i >= 0) killMob(i); }
  };
  var icd = function (k, sec) { var t = now(); if ((B.cd[k] || 0) > t) return false; B.cd[k] = t + sec * 10; return true; };
  var castOn = function (m, skId) { if (!DB.skills || !DB.skills[skId] || typeof W.procFreeMagicSkill !== 'function') return; try { W.procFreeMagicSkill(m, skId, 5, false, null); } catch (e) {} };
  var buff = function (k, sec, txt) { B.buf[k] = now() + sec * 10; if (k === 'dash') { try { calcStats(); } catch (e) {} setTimeout(function () { try { calcStats(); } catch (e) {} }, sec * 1000 + 50); } if (txt) clog(tag(txt) + '\u767c\u52d5\u3002'); };

  
  var onHit = function (p, m, v, crit) {
    if (!m || m._dead) return;
    sum('dSpell').forEach(function (e) { if ((e[3] === 'crit' ? crit : true) && Math.random() < e[1] && icd('sp' + e[2], 0.5)) castOn(m, e[2]); });
    sum('dBurst').forEach(function (e) { if (Math.random() < e[1]) { hurt(m, v * e[2], 'magic'); clog(tag(e[3]) + '\u518d\u6253\u4e00\u6b21\u3002'); } });
    sum('dChain').forEach(function (e) { if (Math.random() < e[1]) live().filter(function (x) { return x !== m; }).slice(0, 2).forEach(function (x) { hurt(x, v * e[2], 'magic'); }); });
    sum('dMs').forEach(function (e) { if (Math.random() < e[1] && typeof W.procMagicStrike === 'function') { try { W.procMagicStrike(m); } catch (er) {} } });
    sum('dAoe').forEach(function (e) { if (Math.random() < e[1]) { live().forEach(function (x) { hurt(x, v * e[2], 'magic'); }); clog(tag('\u6b21\u5143\u5d29\u88c2') + '\u5168\u9ad4\u53d7\u5230 ' + Math.round(e[2] * 100) + '% \u50b7\u5bb3\u3002'); } });
    sum('dJudge').forEach(function (e) { if (Math.random() < e[1] && m.curHp > 0) { var d = Math.floor((m.hp || 0) * (m.boss ? e[3] : e[2])); if (d > 0) { m.curHp -= d; if (m.curHp <= 0 && typeof killMob === 'function') { var i = mobs().indexOf(m); if (i >= 0) killMob(i); } } } });
    if (m.boss) sum('dBreak').forEach(function (e) { if (Math.random() < e[1]) { m._dimBreak = now() + e[3] * 10; m._dimBreakK = e[2]; } });
    sum('dInkAll').forEach(function (e) { if (Math.random() < e[1]) { var t = now(); live().forEach(function (x) { x._dimInk = t + e[2] * 10; x._dimInkK = Math.max(x._dimInkK || 0, 0.3); }); clog(tag('\u58a8\u6f6e') + '\u5168\u9ad4\u6575\u4eba\u4e2d\u4e86\u58a8\u6c41\u3002'); } });
  };
  var hookOut = function () {
    var c = C(); if (!c || typeof c.damage !== 'function' || c.__afkDim24) return; c.__afkDim24 = true;
    var o = c.damage;
    c.damage = function (actor, target, amount, opt) {
      var p = P();
      try {
        if (p && actor === p && target && amount > 0 && !(opt && opt._dimNested) && target.curHp > 0) {
          if ((target._dimBreak || 0) > now()) amount *= 1 + (target._dimBreakK || 0);
          if (B.nextMul && opt && opt.packet) { amount *= B.nextMul; B.nextMul = 0; }
        }
      } catch (e) {}
      var r = o.call(this, actor, target, amount, opt);
      try {
        if (p && actor === p && target && r > 0 && !(opt && opt._dimNested) && !target._isAlly) {
          var crit = !!(opt && opt.packet && opt.packet.crit), v = r;
          if (sum('dSpell').length || sum('dBurst').length || sum('dChain').length || sum('dMs').length || sum('dAoe').length || sum('dJudge').length || sum('dBreak').length || sum('dInkAll').length)
            setTimeout(function () { try { onHit(p, target, v, crit); } catch (e) {} }, 0);
        }
      } catch (e) {}
      return r;
    };
  };
  
  var hookIn = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.incoming !== 'function' || R.__afkDim24) return; R.__afkDim24 = true;
    var o = R.incoming;
    R.incoming = function (target, damage, attacker, opts) {
      var out = o.apply(this, arguments);
      try {
        var p = P(); if (!p || target !== p || typeof out !== 'number' || !(out > 0)) return out;
        var mag = !!(opts && /mag/.test(String(opts.kind || opts.type || ''))), t = now();
        if (mag && on('holy')) out *= 0.7;
        if (!mag && on('earth')) out *= 0.7;
        if (on('steel')) out = Math.max(0, out - 30);
        if (B.shield > 0 && on('mpshield')) { var a = Math.min(B.shield, out); B.shield -= a; out -= a; }
        sum('dBuff').forEach(function (e) { if ((e[3] === 'hurtMag' ? mag : true) && !on(e[2]) && Math.random() < e[1]) buff(e[2], 8, { holy: '\u8056\u7d50\u754c', steel: '\u92fc\u9435\u9632\u8b77', dash: '\u98a8\u4e4b\u75be\u8d70\uff0b\u795e\u8056\u75be\u8d70', earth: '\u5927\u5730\u5c4f\u969c' }[e[2]]); });
        if (mag && attacker && attacker !== p && mobs().indexOf(attacker) >= 0) sum('dReflMag').forEach(function (e) { if (Math.random() < e[1]) hurt(attacker, out * e[2], 'magic'); });
        sum('dHpHeal').forEach(function (e) { if (Math.random() < e[1] && icd('hpheal', e[3])) p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * e[2])); });
        sum('dMpShield').forEach(function (e) { if (!on('mpshield') && Math.random() < e[1]) { B.shield = Math.floor((p.mmp || 0) * e[2]); buff('mpshield', 8, '\u9b54\u529b\u8b77\u76fe'); } });
        sum('dPartyHeal').forEach(function (e) { if (Math.random() < e[1] && icd('pheal', e[3])) { p.hp = Math.min(p.mhp, p.hp + Math.floor(p.mhp * e[2])); GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && a.curHp > 0) a.curHp = Math.min(a.mhp || a.curHp, a.curHp + Math.floor((a.mhp || 0) * e[2])); }); clog(tag('\u5168\u90e8\u6cbb\u7652\u8853') + '\u5168\u968a\u56de\u5fa9 ' + Math.round(e[2] * 100) + '% HP\u3002'); } });
        sum('dClone').forEach(function (e) { if (!on('clone') && Math.random() < e[1]) { B.cloneK = e[3]; buff('clone', e[2], '\u93e1\u50cf\u5206\u8eab'); } });
      } catch (e) {}
      return out;
    };
  };
  
  var hookRes = function () {
    if (typeof W.playerStatusResisted !== 'function' || W.__afkDim24Res) return; W.__afkDim24Res = true;
    var o = W.playerStatusResisted;
    W.playerStatusResisted = function () { try { var c = 0; sum('dCleanse').forEach(function (e) { c = Math.max(c, e[1]); }); if (c && Math.random() < c) return true; } catch (e) {} return o.apply(this, arguments); };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  };
  
  var hookProc = function () {
    var H = W.__afkProc; if (!H || !H.on || hookProc.done) return; hookProc.done = true;
    H.on('evade', function (mob) { var p = P(); if (!p || !mob || mob._dead) return; sum('dCounter').forEach(function (e) { if (Math.random() < e[1]) { var d = Number(p.d && (p.d.meleeDmg || p.d.dmg)) || 50; hurt(mob, d * 3, 'phys'); clog(tag('\u53cd\u64ca') + '\u9583\u958b\u4e4b\u5f8c\u9806\u52e2\u9084\u64ca\u3002'); } }); });
  };
  if (typeof W.killMob === 'function' && !W.__afkDim24Kill) {
    W.__afkDim24Kill = true;
    var oK = W.killMob;
    W.killMob = function (idx) { var m = mobs()[idx], was = !!(m && m._dead), r = oK.apply(this, arguments); try { if (m && !was && m._dead && P()) sum('dKillNext').forEach(function (e) { if (Math.random() < e[1]) B.nextMul = Math.max(B.nextMul, e[2]); }); } catch (e) {} return r; };
  }
  
  if (typeof W.castSkill === 'function' && !W.__afkDim24Cast) {
    W.__afkDim24Cast = true;
    var oC = W.castSkill;
    W.castSkill = function () { var p = P(), mp0 = p ? p.mp : 0, r = oC.apply(this, arguments); try { if (p && r && p.mp < mp0) { var c = 0; sum('dNoMp').forEach(function (e) { c = Math.max(c, e[1]); }); if (c && Math.random() < c) p.mp = mp0; } } catch (e) {} return r; };
    try { (0, eval)('castSkill = window.castSkill'); } catch (e) {}
  }
  
  if (typeof W.recomputeStats === 'function' && !W.__afkDim24Re) {
    W.__afkDim24Re = true;
    var oR = W.recomputeStats;
    W.recomputeStats = function () { var r = oR.apply(this, arguments); try { var p = P(); if (p && p.d && on('dash')) { var o0 = Number(p.d.atkSpdPct) || 0; p.d.atkSpdPct = o0 + 50; if (p.d.aspd > 0) p.d.aspd *= (1 + o0 / 100) / (1 + (o0 + 50) / 100); } } catch (e) {} return r; };
  }
  
  if (typeof W.tick === 'function' && !W.__afkDim24Tick) {
    W.__afkDim24Tick = true;
    var oT = W.tick;
    W.tick = function () {
      var t0 = now(), r = oT.apply(this, arguments);
      try {
        var t = now(), p = P(); if (!p || p.dead || t === t0 || t % 10) return r;
        if (on('clone')) { var m = live()[0]; if (m) hurt(m, (Number(p.d && (p.d.meleeDmg || p.d.dmg)) || 50) * 3 * B.cloneK, 'phys'); }
        sum('dTimeStop').forEach(function (e) { if (live().length && icd('tstop', e[1])) { live().forEach(function (x) { if (!x.boss) { var st = x.st || (x.st = {}); st.stun = Math.max(st.stun || 0, e[2] * 10); } }); clog(tag('\u6642\u505c') + '\u6575\u4eba\u7684\u6642\u9593\u505c\u4e86\u4e00\u79d2\u3002'); } });
      } catch (e) {}
      return r;
    };
  }
  
  W.__afkDimRes = function (id) { try { var p = P(), it = p && p.eq && p.eq.wpn; if (!it || it.id !== id || !(DRX.BY[id] || DRX.BY[it.dimV]) || (Number(it.dimEn) || 0) < 2) return false; return sum('dRes').length > 0; } catch (e) { return false; } };
  var hookAll = function () { hookOut(); hookIn(); hookRes(); hookProc(); };
  hookAll(); W.addEventListener('load', function () { hookAll(); setTimeout(hookAll, 3000); });
})();

}catch(e){try{console.error("[pack] afk-dimrelic24.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, K = W.__afkNpcKit;
  if (typeof DB === 'undefined' || !DB.items || !K) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };
  var esc = K.esc || function (s) { return String(s); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var clog = function (h) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, 'player-special'); } catch (e) {} };
  var cnt = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
  var take = function (id, n) { try { questConsumeId(id, n); return true; } catch (e) { return false; } };
  var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };

  var ART = {
    horn: { n: '\u865f\u89d2', perm: '\u9020\u6210\u7684\u50b7\u5bb3 +12%', act: '\u6bcf 45 \u79d2\u5439\u97ff\u865f\u89d2\uff1a15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +25%\u3001\u4f60\u7684\u653b\u64ca\u901f\u5ea6 +15%' },
    light: { n: '\u6b98\u5149', perm: '\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%\u3001\u53d7\u5230\u7684\u6cbb\u7642 +30%', act: '\u6bcf 45 \u79d2\u6e05\u9664\u5149\u8755 5 \u5c64\uff1b\u6b21\u5143\u88c2\u7e2b\u88e1\u4fb5\u8755\u6263\u8840\u6bcf\u79d2\u5c11 1.5%' },
    ember: { n: '\u71be\u71fc', perm: '\u5c0d\u71c3\u71d2\u4e2d\u7684\u76ee\u6a19\u50b7\u5bb3 +15%', act: '\u547d\u4e2d\u6642 20% \u9ede\u71c3\uff08\u6bcf\u79d2\u8a72\u6b21\u50b7\u5bb3 25%\uff0c6 \u79d2\uff0c\u6700\u591a\u758a 3 \u5c64\uff09' },
    ink: { n: '\u6df1\u6df5\u58a8', perm: '\u5c0d\u6709\u6e1b\u76ca\u7684\u76ee\u6a19\u50b7\u5bb3 +15%', act: '\u547d\u4e2d\u6642 15% \u8b93\u76ee\u6a19\u4e2d\u58a8\u6c41\uff08\u9020\u6210\u7684\u50b7\u5bb3 \u221240%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 +10%\uff0c6 \u79d2\uff09\uff1b\u53d7\u5230\u4e2d\u58a8\u6c41\u7684\u6575\u4eba\u50b7\u5bb3\u518d \u221220%' },
    sea: { n: '\u6d77\u795e', perm: '\u706b\u6c34\u98a8\u5730\u6297\u6027\u5404 +150\u3001\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3\u8207\u5c6c\u6027\u50b7\u5bb3 \u221220%', act: '\u6b66\u5668\u5c6c\u6027\u8a5e\u7db4\u7d66\u7684\u984d\u5916\u50b7\u5bb3 +60%\uff1b\u6b21\u5143\u88c2\u7e2b\u88e1\u6297\u6027\u88ab\u4fb5\u8755\u6642\u6700\u4f4e\u4fdd\u7559 +200' },
    hardin: { n: '\u54c8\u6c40', perm: '\u6280\u80fd\u50b7\u5bb3 +30%\u3001\u65bd\u6cd5\u9593\u9694 \u221215%', act: '\u6bcf 15 \u79d2\u4e0b\u4e00\u500b\u653b\u64ca\u6280\u80fd\u50b7\u5bb3 ×3' }
  };
  var KEYS = Object.keys(ART), MULT = [1, 1.3, 1.6, 2.2]    , STAR_NEED = [0, 3, 5, 8];
  var ESS = 'afk_dim_essence', STD = 'afk_dim_stardust', SLOT_COST = [['afk_fate_unlock', 5000], ['afk_void_stone', 5000]];
  
  var item = function (id, n, c, d) { if (!DB.items[id]) DB.items[id] = { n: n, type: 'etc', p: 0, gachaWeight: 0, weight: 0, noUse: true, noSell: true, c: c, img: 'assets/icons/items/\u539f\u77f3\u788e\u7247.png', d: d }; };
  item(ESS, '\u6b21\u5143\u7cbe\u83ef', 'text-fuchsia-300', '\u628a\u4e00\u767e\u4efd\u5730\u7344\u7cbe\u83ef\u71ac\u6210\u4e00\u6ef4\u7684\u6b21\u5143\u7cbe\u83ef\u3002\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd\u8981\u7528\uff08\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u7528\u5730\u7344\u7cbe\u83ef 100 \u63db 1\uff09\u3002');
  item(STD, '\u6b21\u5143\u81f3\u6697\u661f\u5875', 'text-violet-300', '\u6bd4\u81f3\u6697\u661f\u5875\u66f4\u6697\u7684\u5875\u3002\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd\u8981\u7528\uff08\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u7528\u81f3\u6697\u661f\u5875 50 \u63db 1\uff09\u3002');
  KEYS.forEach(function (k) { item('afk_art_' + k, '\u5931\u843d\u7684\u6b21\u5143\u85dd\u80fd\u30fb' + ART[k].n, 'text-cyan-200', '\u5728\u85dd\u80fd\u8ce6\u4e88\u526f\u672c\u88e1\u5f9e\u4f60\u7684\u5012\u5f71\u8eab\u4e0a\u53d6\u56de\u7684\u85dd\u80fd\u3002\u5e38\u99d0\uff1a' + ART[k].perm + '\uff1b' + ART[k].act + '\u3002\u4ea4\u7d66\u5e2d\u7433\u795e\u6bbf\u300c\u85dd\u80fd\u7684\u5b88\u9580\u4eba\u300d\u89e3\u653e\uff08\u518d\u52a0\u6b21\u5143\u7cbe\u83ef 10\u3001\u6b21\u5143\u81f3\u6697\u661f\u5875 5\uff09\uff1b\u540c\u540d\u7684\u53ef\u4ee5\u62ff\u4f86\u5347\u661f\u3002'); });

  
  var rec = function (p) { p = p || P(); if (!p) return null; var r = p.afkArts; if (!r || typeof r !== 'object') r = p.afkArts = { un: {}, slot: [null, null], open: 0 }; r.un = r.un || {}; r.slot = r.slot || [null, null]; return r; };
  var act = function (p, k) { var r = p && p.afkArts; if (!r || !r.slot) return 0; for (var i = 0; i < Math.min(2, r.open || 0); i++) if (r.slot[i] === k && r.un[k] != null) return MULT[r.un[k]] || 1; return 0; };   

  
  var A = {
    swap: function (kind) {
      if (kind === 'ess') { if (cnt('afk_hell_essence') < 100) return '\u5730\u7344\u7cbe\u83ef\u4e0d\u5920 100 \u500b\u3002'; take('afk_hell_essence', 100); gainItem(ESS, 1, true, true); return null; }
      if (cnt('afk_dark_stardust') < 50) return '\u81f3\u6697\u661f\u5875\u4e0d\u5920 50 \u500b\u3002'; take('afk_dark_stardust', 50); gainItem(STD, 1, true, true); return null;
    },
    unlock: function (k) {
      var r = rec(); if (!ART[k]) return '\u6c92\u6709\u9019\u500b\u85dd\u80fd\u3002'; if (r.un[k] != null) return '\u5df2\u7d93\u89e3\u653e\u4e86\u3002';
      if (cnt('afk_art_' + k) < 1 || cnt(ESS) < 10 || cnt(STD) < 5) return '\u9700\u8981\u5931\u843d\u7684\u6b21\u5143\u85dd\u80fd\u30fb' + ART[k].n + ' 1\u3001\u6b21\u5143\u7cbe\u83ef 10\u3001\u6b21\u5143\u81f3\u6697\u661f\u5875 5\u3002';
      take('afk_art_' + k, 1); take(ESS, 10); take(STD, 5); r.un[k] = 0; sys('<span class="text-cyan-200 font-bold">\u6b21\u5143\u85dd\u80fd\u300c' + ART[k].n + '\u300d\u89e3\u653e\u4e86\u3002</span>'); return null;
    },
    star: function (k) {
      if (!Object.prototype.hasOwnProperty.call(ART, k)) return '\u6c92\u6709\u9019\u500b\u85dd\u80fd\u3002';   
      var r = rec(), s = r.un[k]; if (s == null) return '\u5148\u89e3\u653e\u3002'; if (s >= 3) return '\u5df2\u7d93\u662f \u26053\u3002';
      var need = STAR_NEED[s + 1]; if (cnt('afk_art_' + k) < need || cnt(ESS) < 10 || cnt(STD) < 5) return '\u9700\u8981\u5931\u843d\u7684\u6b21\u5143\u85dd\u80fd\u30fb' + ART[k].n + ' ' + need + '\u3001\u6b21\u5143\u7cbe\u83ef 10\u3001\u6b21\u5143\u81f3\u6697\u661f\u5875 5\u3002';
      take('afk_art_' + k, need); take(ESS, 10); take(STD, 5); r.un[k] = s + 1; sys('<span class="text-cyan-200 font-bold">\u6b21\u5143\u85dd\u80fd\u300c' + ART[k].n + '\u300d\u5347\u5230 \u2605' + (s + 1) + '\u3002</span>'); try { calcStats(); } catch (e) {} return null;
    },
    open: function () {
      var r = rec(), i = r.open || 0; if (i >= 2) return '\u5df2\u7d93\u958b\u6eff\u5169\u683c\u3002'; var c = SLOT_COST[i];
      if (cnt(c[0]) < c[1]) return '\u9700\u8981' + nm(c[0]) + ' ' + c[1].toLocaleString() + '\u3002'; take(c[0], c[1]); r.open = i + 1; return null;
    },
    set: function (i, k) {
      var r = rec(); if (!(i >= 0 && i < (r.open || 0)) || i !== Math.floor(i)) return '\u9019\u4e00\u683c\u9084\u6c92\u958b\u3002';
      if (k && !Object.prototype.hasOwnProperty.call(ART, k)) return '\u6c92\u6709\u9019\u500b\u85dd\u80fd\u3002';   
      if (typeof mapState !== 'undefined' && !/^town_/.test(String(mapState.current || ''))) return '\u53ea\u80fd\u5728\u6751\u838a\u5207\u63db\u3002';
      if (k && r.un[k] == null) return '\u9084\u6c92\u89e3\u653e\u3002'; if (k && r.slot[1 - i] === k) return '\u5169\u683c\u4e0d\u80fd\u653e\u540c\u4e00\u500b\u3002';
      r.slot[i] = k || null; try { calcStats(); } catch (e) {} return null;
    }
  };

  
  var NPC = 'npc_afk_artgate', NPC_N = '\u85dd\u80fd\u7684\u5b88\u9580\u4eba';
  var render = function (div) {
    if (!div) return; var p = P(), r = rec(p); if (!r) return; var RD = W.__afkRiftDg, K = W.__afkNpcKit;
    if (!K) return;
    
    K.css();
    var h = '<div class="afk-ax" id="afk-artgate"><div class="ax-lore">\u300c\u4f60\u5728\u88c2\u7e2b\u88e1\u4e1f\u6389\u7684\u6771\u897f\uff0c\u6709\u4e9b\u6703\u8b8a\u6210\u4f60\u81ea\u5df1\u7684\u6a23\u5b50\uff0c\u5728\u9019\u88e1\u7b49\u4f60\u3002\u300d</div>';
    h += '<div class="ax-h">\u6b21\u5143\u7cbe\u901a\u6b04</div>';
    [0, 1].forEach(function (i) {
      var opened = i < (r.open || 0), c = SLOT_COST[i];
      h += K.rowHtml({ key: 'slot' + i, name: '\u7b2c ' + (i + 1) + ' \u683c' + (opened ? '\uff1a' + (r.slot[i] ? esc(ART[r.slot[i]].n) + '\u3000<span style="color:#86efac">\u2605' + (r.un[r.slot[i]] || 0) + '</span>' : '<span style="color:#94a3b8">\u7a7a</span>') : '\u3000<span style="color:#94a3b8">\u672a\u958b</span>'),
        color: '#fde68a', note: opened ? '\u53ea\u7b97\u4f60\u672c\u4eba\uff1b\u5728\u6751\u838a\u88e1\u514d\u8cbb\u5207\u63db\u3002' : '\u958b\u555f\uff1a' + nm(c[0]) + ' ' + c[1].toLocaleString() + '\uff08\u6301\u6709 ' + cnt(c[0]).toLocaleString() + '\uff09',
        why: !opened && i > (r.open || 0) ? '\u5148\u958b\u7b2c ' + i + ' \u683c' : '', btns: opened ? (r.slot[i] ? [['set:' + i + ':', '\u62ff\u4e0b', true]] : []) : [['open', '\u958b\u555f', cnt(c[0]) >= c[1]]] }, 'data-art');
    });
    h += '<div class="ax-h">\u6b21\u5143\u85dd\u80fd</div>';
    KEYS.forEach(function (k) {
      var a = ART[k], s = r.un[k], d = RD && RD.BYID['art_' + k], why = d && RD.canEnter ? RD.canEnter(d) : '';
      var res = (function () { var R2 = W.__afkArtRes, L = R2 ? R2.txt(p, k) : []; return L.map(function (x) { return '<br><span style="color:#67e8f9">\u8077\u696d\u5171\u9cf4\u30fb' + esc(x.cls) + '\u300c' + esc(x.n) + '\u300d' + (x.k !== 1 ? '\uff08×' + x.k + '\uff09' : '') + '\uff1a</span>' + esc(x.d); }).join(''); })();
      var btns = [['go:' + k, '\u9032\u5165', !why, why]];
      if (s == null) btns.push(['unlock:' + k, '\u89e3\u653e', true]); else if (s < 3) btns.push(['star:' + k, '\u5347\u5230 \u2605' + (s + 1), true]);
      if (s != null) [0, 1].filter(function (i) { return i < (r.open || 0); }).forEach(function (i) { btns.push(['set:' + i + ':' + (r.slot[i] === k ? '' : k), r.slot[i] === k ? '\u62ff\u4e0b\u7b2c ' + (i + 1) + ' \u683c' : '\u653e\u7b2c ' + (i + 1) + ' \u683c', true]); });
      h += K.rowHtml({ key: 'art' + k, name: esc(a.n) + (s != null ? '\u3000<span style="color:#86efac">\u2605' + s + '</span>' : '\u3000<span style="color:#94a3b8">\u672a\u89e3\u653e</span>'), color: '#67e8f9',
        desc: '\u5e38\u99d0\uff1a' + a.perm + '<br>\u4e3b\u52d5\uff1a' + a.act + res,
        note: '\u526f\u672c\u300c' + (d ? esc(d.n) : '') + '\u300d\u5165\u5834\uff1a' + (d ? nm(d.fee.items[0][0]) + ' ×' + d.fee.items[0][1] : '') + '\u3000\u5931\u843d\u7684\u6b21\u5143\u85dd\u80fd\u30fb' + a.n + '\uff1a' + cnt('afk_art_' + k) + (s == null ? '\uff08\u89e3\u653e\u8981 1\uff09' : s < 3 ? '\uff08\u2605' + (s + 1) + ' \u8981 ' + STAR_NEED[s + 1] + '\uff09' : ''),
        btns: btns }, 'data-art');
    });
    h += '<div class="ax-h">\u6750\u6599\u4ea4\u63db</div>';
    h += K.rowHtml({ key: 'swess', name: '\u6b21\u5143\u7cbe\u83ef', color: '#fde68a', note: '\u5730\u7344\u7cbe\u83ef 100 \u2192 \u6b21\u5143\u7cbe\u83ef 1\uff08\u6301\u6709 ' + cnt('afk_hell_essence').toLocaleString() + '\uff0f' + cnt(ESS).toLocaleString() + '\uff09', btns: [['swap:ess', '\u4ea4\u63db', true]] }, 'data-art');
    h += K.rowHtml({ key: 'swstd', name: '\u6b21\u5143\u81f3\u6697\u661f\u5875', color: '#fde68a', note: '\u81f3\u6697\u661f\u5875 50 \u2192 \u6b21\u5143\u81f3\u6697\u661f\u5875 1\uff08\u6301\u6709 ' + cnt('afk_dark_stardust').toLocaleString() + '\uff0f' + cnt(STD).toLocaleString() + '\uff09', btns: [['swap:std', '\u4ea4\u63db', true]] }, 'data-art');
    h += '</div>';
    var top = div.scrollTop; div.innerHTML = h; div.scrollTop = top;
  };
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-art]'); if (!b) return;
    
    if (!b.closest('#afk-artgate') || b.disabled) return;
    var a = String(b.dataset.art).split(':'), err = null;
    if (a[0] === 'go') { if (W.__afkRiftDg) W.__afkRiftDg.enter('art_' + a[1]); return; }
    if (a[0] === 'swap') err = A.swap(a[1]); else if (a[0] === 'unlock') err = A.unlock(a[1]); else if (a[0] === 'star') err = A.star(a[1]); else if (a[0] === 'open') err = A.open(); else if (a[0] === 'set') err = A.set(Number(a[1]), a[2] || null);
    if (err) sys('<span class="text-amber-300">' + esc(NPC_N) + '\uff1a' + esc(err) + '</span>');
    try { render(document.getElementById('interaction-content')); } catch (e2) {}
  }, true);
  var addNpc = function () { try { var tw = DB.towns && DB.towns.town_sherine; if (!tw || (tw.npcs || []).some(function (x) { return x && x.id === NPC; })) return; K.addNpc('town_sherine', { id: NPC, n: NPC_N, title: '\u6b21\u5143\u85dd\u80fd', type: 'quest', classicHide: true, d: '\u516d\u500b\u85dd\u80fd\u8ce6\u4e88\u526f\u672c\u7684\u5165\u53e3\uff1b\u89e3\u653e\u3001\u5347\u661f\u6b21\u5143\u85dd\u80fd\uff0c\u958b\u6b21\u5143\u7cbe\u901a\u6b04\u3002' }); if (K.hookNpc && !addNpc.h) { addNpc.h = 1; K.hookNpc(NPC, NPC_N, '\u6b21\u5143\u85dd\u80fd', render); } } catch (e) {} };
  addNpc(); W.addEventListener('load', function () { addNpc(); setTimeout(addNpc, 2000); });

  
  
  var CF = { dark: 1, darkknight: 1, illusion: 1 };
  var anyArt = function (p) { var r = p && p.afkArts; if (!r || !r.slot) return false; for (var i = 0; i < r.slot.length; i++) if (r.slot[i] && act(p, r.slot[i])) return true; return false; };
  var B = { horn: 0, hornCd: 0, lightCd: 0, hardinCd: 0, hardin: false };
  var debuffed = function (m) { if (!m) return false; var t = now(); if ((m._dimInk || 0) > t || (m._artBurn && m._artBurn.until > t) || (m._dimBurn && m._dimBurn.until > t)) return true; var st = m.st || {}; return Object.keys(st).some(function (k) { return Number(st[k]) > 0 && k !== 'mrhalf'; }); };
  var hookOut = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkArts) return; C.__afkArts = true;
    var o = C.damage, depth = 0;
    C.damage = function (actor, target, amount, opt) {
      if (depth > 0) return o.apply(this, arguments);   
      depth++; try { return outerD.apply(this, arguments); } finally { depth--; }
    };
    var outerD = function (actor, target, amount, opt) {
      var p = P();
      try {
        if (p && amount > 0 && target && !target._isAlly && target !== p && !(target.cls && target.eq)) {
          var t = now();
          if (actor === p) {
            var mul = 1, m;
            if ((m = act(p, 'horn'))) mul += 0.12 * m;
            if ((m = act(p, 'ember')) && ((target._artBurn && target._artBurn.until > t) || (target._dimBurn && target._dimBurn.until > t))) mul += 0.15 * m;
            if ((m = act(p, 'ink')) && debuffed(target)) mul += 0.15 * m;
            var skill = opt && !opt.packet && (opt.kind === 'magic' || opt.kind === 'mag' || opt.skillId);
            if ((m = act(p, 'hardin')) && skill) { mul += 0.30 * m; if (B.hardin) { B.hardin = false; mul *= 3; clog('<span class="font-bold" style="color:#a78bfa">\u3010\u54c8\u6c40\u3011</span>\u9019\u4e00\u62db ×3\u3002'); } }
            if ((target._artInk || 0) > t) mul += 0.10;
            var cf = CF[p.cls]; if (cf && cf !== 1 && anyArt(p)) mul *= cf;   
            amount *= mul;
          }
          if (B.horn > t && (actor === p || (p.allies || []).indexOf(actor) >= 0) && act(p, 'horn')) amount *= 1 + 0.25 * act(p, 'horn');
        }
      } catch (e) {}
      var r = o.call(this, actor, target, amount, opt);
      try {
        if (p && actor === p && r > 0 && target && !target._isAlly && !(opt && opt._dimNested)) {
          var t2 = now(), m2;
          if ((m2 = act(p, 'ember')) && Math.random() < 0.20) { var b = target._artBurn && target._artBurn.until > t2 ? target._artBurn : (target._artBurn = { n: 0, per: 0, until: 0 }); b.n = Math.min(3, b.n + 1); var cap = 0; try { cap = W.__afkArtRes && W.__afkArtRes.S.ema > 0 ? W.__afkArtRes.S.ema * 2 : 0; } catch (e8) {} b.per = Math.max(b.per, (cap > 0 ? Math.min(r, cap) : r) * 0.25 * m2);     b.until = t2 + 60; }
          if ((m2 = act(p, 'ink')) && Math.random() < 0.15) { target._dimInk = t2 + 60; target._dimInkK = Math.max(target._dimInkK || 0, 0.4); target._artInk = t2 + 60; }
        }
      } catch (e) {}
      return r;
    };
  };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    var p = P(); if (!p || ent !== p) return 1; var k = 1, m;
    if ((m = act(p, 'light'))) k -= 0.15 * m;
    if ((m = act(p, 'ink')) && mob && (mob._dimInk || 0) > now()) k -= 0.20 * m;
    return Math.max(0, k);
  });
  var hookIn = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.incoming !== 'function' || R.__afkArts) return; R.__afkArts = true;
    var o = R.incoming;
    R.incoming = function (target, damage, attacker, opts) { var out = o.apply(this, arguments); try { var p = P(), m; if (p && target === p && typeof out === 'number' && (m = act(p, 'sea')) && opts && /mag/.test(String(opts.kind || opts.type || ''))) out *= 1 - Math.min(0.9, 0.20 * m); } catch (e) {} return out; };
  };
  if (typeof W.foulWaterHealMult === 'function') {
    var oF = W.foulWaterHealMult;
    W.foulWaterHealMult = function (t) { var v = oF.apply(this, arguments); try { var m; if (t === P() && (m = act(t, 'light'))) v *= 1 + 0.30 * m; } catch (e) {} return v; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  if (typeof W.recomputeStats === 'function') {
    var oR = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oR.apply(this, arguments);
      try {
        var p = P(), m; if (!p || !p.d) return r;
        if ((m = act(p, 'sea'))) {
          ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { p.d[k] = (Number(p.d[k]) || 0) + Math.round(150 * m); });
          var ad = 0; try { ['wpn', 'offwpn'].forEach(function (sl) { var e = p.eq && p.eq[sl], a = e && typeof getAttrAffix === 'function' ? getAttrAffix(e.attr) : null; if (a) ad += Number(a.dmg) || 0; }); } catch (e3) {}
          if (ad > 0) p.d.extraDmg = (Number(p.d.extraDmg) || 0) + Math.round(ad * 0.6 * m);   
        }
        if ((m = act(p, 'horn')) && B.horn > now()) { var o0 = Number(p.d.atkSpdPct) || 0, add = 15 * m; p.d.atkSpdPct = o0 + add; if (p.d.aspd > 0) p.d.aspd *= (1 + o0 / 100) / (1 + (o0 + add) / 100); }
      } catch (e) {}
      return r;
    };
  }
  
  var regNew = function () { if (regNew.done || !W.__afkNewFx || !W.__afkNewFx.add) return; regNew.done = true; W.__afkNewFx.add(function (ent) { var m = act(ent, 'hardin'); return m && ent === P() ? [['cast', 0.15 * m]] : []; }); };
  regNew(); W.addEventListener('load', regNew);
  
  var riftHook = function () {
    var DR = W.__afkDimRift; if (!DR || !DR.REDUCE || DR.REDUCE.__afkArts) return; DR.REDUCE.__afkArts = true;
    var st = function (p) { var r = p && p.afkArts; return r && r.un ? r.un.light : null; };
    DR.REDUCE.push(['\u6b21\u5143\u85dd\u80fd\u30fb\u6b98\u5149', 1.5, function (p) { return act(p, 'light') > 0; }]);
    DR.REDUCE.push(['\u6b21\u5143\u85dd\u80fd\u30fb\u6b98\u5149\u26051', 0.45, function (p) { return act(p, 'light') > 0 && st(p) >= 1; }]);
    DR.REDUCE.push(['\u6b21\u5143\u85dd\u80fd\u30fb\u6b98\u5149\u26052', 0.45, function (p) { return act(p, 'light') > 0 && st(p) >= 2; }]);
    DR.REDUCE.push(['\u6b21\u5143\u85dd\u80fd\u30fb\u6b98\u5149\u26053', 0.9, function (p) { return act(p, 'light') > 0 && st(p) >= 3; }]);
  };
  W.addEventListener('load', riftHook); setTimeout(riftHook, 3000);
  var oFloor = W.__afkEroFloorEle;
  W.__afkSeaEleCut = function (ent) { try { var m = ent === P() ? act(ent, 'sea') : 0; return m ? Math.min(0.9, 0.20 * m) : 0; } catch (e) { return 0; } };   
  W.__afkEroFloorEle = function (p, k) { var v = 0; try { v = typeof oFloor === 'function' ? Number(oFloor(p, k)) || 0 : 0; var m = act(p, 'sea'); if (m && /^res(Fire|Water|Wind|Earth)$/.test(k)) v += 200 * m; } catch (e) {} return v; };
  
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () {
      var t0 = now(), r = oT.apply(this, arguments);
      try {
        var t = now(), p = P(); if (!p || p.dead || t === t0 || t % 10) return r;
        var fight = (typeof mapState !== 'undefined' && !/^town_/.test(String(mapState.current || ''))) && (mapState.mobs || []).some(function (m) { return m && !m._dead && m.curHp > 0; });
        if (act(p, 'horn') && fight && t >= B.hornCd) { B.hornCd = t + 450; B.horn = t + 150; try { if (W.__afkArtsHorn) W.__afkArtsHorn(p, t); } catch (e9) {} try { calcStats(); } catch (e) {} setTimeout(function () { try { calcStats(); } catch (e) {} }, 15100); clog('<span class="font-bold" style="color:#fbbf24">\u3010\u865f\u89d2\u3011</span>15 \u79d2\u5167\u5168\u968a\u9020\u6210\u7684\u50b7\u5bb3 +' + Math.round(25 * act(p, 'horn')) + '%\u3002'); }
        if (act(p, 'light') && t >= B.lightCd) { B.lightCd = t + 450; var dr = p.afkDimRift; if (dr && dr.light > 0) { dr.light = Math.max(0, dr.light - 5); try { calcStats(); } catch (e) {} } }
        if (act(p, 'hardin') && !B.hardin && t >= B.hardinCd) { B.hardin = true; B.hardinCd = t + 150; }
        (mapState.mobs || []).forEach(function (m, i) {
          var b = m && !m._dead && m.curHp > 0 && m._artBurn; if (!b || b.until <= t) return;
          var d = Math.floor(b.per * b.n); if (d <= 0) return;
          try { var C = W.AFK_CARD_COMBAT; if (C) d = Math.floor(C.damage(p, m, d, { kind: 'magic', _dimNested: true })) || d; } catch (e) {}
          m.curHp -= d; if (m.curHp <= 0 && typeof killMob === 'function') killMob(i);
        });
      } catch (e) {}
      return r;
    };
  }
  var hookAll = function () { hookOut(); hookIn(); };
  hookAll(); W.addEventListener('load', function () { hookAll(); setTimeout(hookAll, 3000); });
  W.__afkDimArts = { ART: ART, act: act, rec: rec, A: A, render: render, B: B, MULT: MULT, CF: CF };
})();

}catch(e){try{console.error("[pack] afk-dimarts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  if (typeof DB === 'undefined') return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S0 = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S0().ticks) || 0; };
  var rnd = function () { return Math.random(); };
  var mobs = function () { return ((typeof mapState !== 'undefined' && mapState.mobs) || []).filter(function (m) { return m && !m._dead && m.curHp > 0 && !m._isAlly && !m.isAlly; }); };
  var tgt = function () { var t = null; try { t = typeof getTarget === 'function' ? getTarget() : null; } catch (e) {} return t && !t._dead && t.curHp > 0 ? t : mobs()[0] || null; };
  var clog = function (h) { try { if (typeof logCombat === 'function' && !S0().ff) logCombat(h, 'player-special'); } catch (e) {} };
  var tag = function (n, t) { return '<span class="font-bold" style="color:#67e8f9">\u3010' + n + '\u3011</span>' + (t || ''); };
  var R = function () { return W.AFK_RELIC_RUNTIME && W.AFK_RELIC_RUNTIME.api; };
  var X = function () { return W.__afkProc; };
  var DA = function () { return W.__afkDimArts; };

  
  var CN = { '\u738b\u65cf': 'royal', '\u9a0e\u58eb': 'knight', '\u5996\u7cbe': 'elf', '\u6cd5\u5e2b': 'mage', '\u9ed1\u6697\u5996\u7cbe': 'dark', '\u9f8d\u9a0e\u58eb': 'dragon', '\u5e7b\u8853\u58eb': 'illusion', '\u6230\u58eb': 'warrior' };
  var AWK = { thunder: 1, berserker: 1, paladin: 1, darkknight: 1, runeblade: 1 };
  var routeOf = function (p) { try { var r = p.classPath && p.classPath.route, C = W.LineageClassCore; return r && C && C.trees ? C.trees.get(r) : null; } catch (e) { return null; } };
  var RK = null, RKp = null, RKt = -1;
  var resList = function (p) {   
    var t = now(); if (RK && RKp === p && RKt === t) return RK;
    var c = p.cls, out;
    if (AWK[c]) out = [[c, 1.15]];
    else {
      var tr = routeOf(p);
      if (tr && tr.requiresFusionTransfer && CN[tr.partner]) out = [[c, 0.9], [CN[tr.partner], 0.9]];
      else if (tr && (p.classPath.stage || 0) > 0) out = [[c, 1.25]];
      else out = [[c, 1]];
    }
    RK = out; RKp = p; RKt = t; return out;
  };
  
  var M = function (art, cls) {
    var p = P(), D = DA(); if (!p || !D || p.classicMode) return 0; var a = D.act(p, art); if (!a) return 0;
    var k = 0; resList(p).forEach(function (x) { if (x[0] === cls) k = x[1]; }); return a * k * RS * (CK[cls] || 1);
  };

  
  var CK = { dark: 1, darkknight: 1, illusion: 1 };
  var RS = 0.6;   
  
  var S = { ema: 0, mapAt: '', once: {}, cd: {}, horn: 0, hornEnd: 0 };
  var resetFight = function () { var cur = (typeof mapState !== 'undefined' && mapState.current) || ''; if (cur !== S.mapAt) { S.mapAt = cur; S.once = {}; } };
  var cdOk = function (k, ticks) { var t = now(); if ((S.cd[k] || 0) > t) return false; S.cd[k] = t + ticks; return true; };
  var atk = function (p) { var v = S.ema; if (!(v > 0)) { var d = p.d || {}; v = (Number(d.meleeDmg) || 0) + (Number(d.extraDmg) || 0) + 20; } return v; };
  var inner = 0;
  var hurt = function (m, amt, type) {   
    var p = P(), api = R(); if (!p || !m || m._dead || !(m.curHp > 0) || !(amt > 0)) return 0;
    inner++;
    try {
      
      var d = Math.floor(amt);
      if (type === 'magic') { try { d = Math.floor(d * ((W.mrMult || function () { return 1; })(Number(m.mr) || 0))); } catch (e) {} }
      else if (type !== 'true') d = Math.max(1, d - (Number(m.dr) || 0));
      return X() ? X().hitMob(m, d) : 0;
    } catch (e) { return 0; } finally { inner--; }
  };
  var stun = function (m, sec) { var api = R(); if (!api || !m || m.boss) return; try { api.status(m, 'stun', sec, 1); } catch (e) {} };
  var heal = function (e, n) { if (!e || !(n > 0)) return; var p = P(); if (e === p) p.hp = Math.min(p.mhp, (p.hp || 0) + Math.floor(n)); else if (!e._downed && e.curHp > 0) e.curHp = Math.min(e.mhp, e.curHp + Math.floor(n)); };
  var party = function (p) { return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && a.curHp > 0; })); };
  var allyOf = function (a) { var p = P(); return !!(p && a && (p.allies || []).indexOf(a) >= 0); };
  var burning = function (m) { var t = now(); return !!(m && ((m._artBurn && m._artBurn.until > t) || (m._dimBurn && m._dimBurn.until > t) || (m._art2Fire || 0) > t)); };
  var inked = function (m) { return !!(m && ((m._artInk || 0) > now() || (m._dimInk || 0) > now())); };
  var ignite = function (m, per) { var t = now(), b = m._artBurn && m._artBurn.until > t ? m._artBurn : (m._artBurn = { n: 0, per: 0, until: 0 }); b.n = Math.min(5, b.n + 1); b.per = Math.max(b.per, per); b.until = t + 60; };
  var ink = function (m) { m._artInk = now() + 60; m._dimInk = now() + 60; m._dimInkK = Math.max(m._dimInkK || 0, 0.4); };
  var isNight = function () { var h = new Date(Date.now() + 8 * 3600000).getUTCHours(); return h >= 18 || h < 6; };
  var moving = function (p) { try { var mv = W.AFK_RELIC_RUNTIME.state(p, '_movement'); return !!(mv && mv.moving); } catch (e) { return false; } };
  var skillHit = function (opt) { return !!(opt && !opt.packet && (opt.kind === 'magic' || opt.kind === 'mag' || opt.skillId || opt.kind === 'skill')); };
  var holyEnt = function (m) { return m && /\u4e0d\u6b7b|\u60e1\u9b54|\u9ed1\u6697/.test(String(m.race || '')) || (m && m.un); };
  var classSkill = function (opt, re) { var id = (opt && (opt.skillId || opt.skill)) || S.lastSk; var sk = id && DB.skills[id]; return !!(sk && re.test(String(sk.n || ''))); };

  
  W.__afkArtsHorn = function (p, t) {
    S.horn = t; S.hornEnd = t + 150; S.drum = 0; var ms = mobs(), x;
    if ((x = M('horn', 'royal'))) { S.guard = t + 150; clog(tag('\u738b\u8005\u51f1\u65cb', '\u4e09\u540d\u4ea1\u9748\u8fd1\u885b\u5f9e\u4f60\u7684\u50ad\u5175\u5f71\u5b50\u88e1\u7ad9\u8d77\u4f86\u3002')); }
    if ((x = M('horn', 'knight'))) { ms.forEach(function (m) { stun(m, 2); hurt(m, Math.min((m.boss || m._train ? 0.015 : 0.15) * (m.hp || m.curHp), atk(p) * 10) * x, 'physical'); }); clog(tag('\u885d\u92d2\u865f', '\u4e00\u8def\u885d\u904e\u6574\u500b\u6230\u5834\u3002')); }
    if ((x = M('horn', 'mage'))) S.chant = 3;
    if ((x = M('horn', 'dark'))) { S.assassin = x; clog(tag('\u6697\u6bba\u865f\u4ee4', '\u4f60\u6d88\u5931\u5728\u9670\u5f71\u88e1\u3002')); }
    if ((x = M('horn', 'illusion'))) { S.confuse = t + 50; ms.forEach(function (m) { if (!m.boss) stun(m, 5); }); clog(tag('\u5e7b\u807d', '\u6575\u4eba\u958b\u59cb\u4e92\u76f8\u653b\u64ca\u3002')); }
    if ((x = M('horn', 'thunder'))) { for (var i = 0; i < 10 && ms.length; i++) { var m0 = ms[Math.floor(rnd() * ms.length)]; hurt(m0, atk(p) * 2 * x, 'magic'); m0._art2Mark = (m0._art2Mark || 0) + 1; } clog(tag('\u96f7\u9cf4', '\u5341\u9053\u96f7\u843d\u4e0b\u3002')); }
    if ((x = M('horn', 'berserker'))) { if (p.hp > p.mhp * 0.3) p.hp = Math.floor(p.mhp * 0.3); S.howl = t + 150; clog(tag('\u72c2\u568e')); }
    if ((x = M('horn', 'paladin'))) { S.angel = t + 150; clog(tag('\u5929\u4f7f\u4e4b\u865f', '\u4e09\u540d\u5149\u4e4b\u5929\u4f7f\u964d\u4e0b\u3002')); }
    if ((x = M('horn', 'darkknight'))) { var n = (S.deaths || []).filter(function (d) { return d > t - 100; }).length; S.ghost = { n: Math.min(10, n), until: t + 150 }; if (n) clog(tag('\u4ea1\u8005\u865f\u89d2', n + ' \u96bb\u4ea1\u9748\u7ad9\u4e86\u8d77\u4f86\u3002')); }
    if ((x = M('horn', 'runeblade'))) { S.swords = t + 150; clog(tag('\u528d\u4e4b\u865f\u4ee4', '\u516d\u628a\u98db\u528d\u74b0\u7e5e\u5728\u4f60\u8eab\u908a\u3002')); }
    if (M('horn', 'dragon')) S.dragonForm = t + 150;
  };

  
  var hookOut = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function' || C.__afkArts2) return; C.__afkArts2 = true;
    var o = C.damage, depth = 0;
    C.damage = function (actor, target, amount, opt) {
      var p = P(); opt = opt || {};
      if (depth > 0) return o.apply(this, arguments);   
      depth++; try { return outer.apply(this, arguments); } finally { depth--; }
    };
    var outer = function (actor, target, amount, opt) {
      var p = P(); opt = opt || {};
      if (inner || opt._dimNested || !p || !(amount > 0) || !target || target === p || target._isAlly || (target.cls && target.eq)) {
        
        if (!inner && p && actor && allyOf(actor) && amount > 0 && target && !target._isAlly) {
          var t0 = now(), mm = 1;
          if ((S.crown || 0) > t0) mm *= 2;
          if ((S.scorch || 0) > t0 && M('ember', 'royal')) mm *= 1 + 0.3 * M('ember', 'royal');
          if (S.envoy && S.envoy.a === actor && S.envoy.until > t0) mm *= 1.6;
          amount *= mm;
        }
        var r0 = o.apply(this, [actor, target, amount, opt]);
        try { if (!inner && p && actor && allyOf(actor) && r0 > 0 && S.envoy && S.envoy.a === actor && S.envoy.until > now()) heal(p, r0 * 0.3 * (M('ink', 'royal') || 1)); } catch (e) {}
        return r0;
      }
      var t = now(), x, mul = 1, add = 0, normal = !!opt.packet, skill = skillHit(opt) || (!normal && (S.lastSkAt || -9) === t);
      try {
        if (actor === p) {
          if ((x = M('horn', 'dark')) && S.assassin && normal) { mul *= 1 + 3 * S.assassin; S.assassin = 0; clog(tag('\u6697\u6bba\u865f\u4ee4', '\u80cc\u5f8c\u4e00\u64ca\u3002')); }
          if ((x = M('ink', 'dark')) && S.inkHideEnd && t >= S.inkHideEnd && normal) { mul *= 1 + 2 * x; S.inkHideEnd = 0; }
          if ((x = M('hardin', 'berserker'))) { var lo = S.minHp == null ? 1 : S.minHp; mul *= 1 + Math.min(0.9, Math.max(0, 1 - lo)) * x; }
          if ((x = M('horn', 'berserker')) && (S.howl || 0) > t) mul *= 1 + 0.5 * x;    
          if ((x = M('ember', 'berserker')) && S.bloodStack) mul *= 1 + Math.min(0.6 * x, S.bloodStack * 0.03 * x);
          if ((x = M('hardin', 'warrior'))) mul *= 1 + Math.min(0.3, Math.floor((S.kills || 0) / 100) * 0.01) * x;
          if ((x = M('horn', 'warrior')) && (S.hornEnd || 0) > t && normal) { S.drum = Math.min(20, (S.drum || 0) + 1); mul *= 1 + S.drum * 0.02 * x; }
          if ((x = M('ink', 'warrior')) && (target._art2Armor || 0) > t && !skill) mul *= 1 + 0.3 * x;
          if ((x = M('ember', 'illusion')) && (target._art2Fire || 0) > t) mul *= 1 + 0.15 * x;
          if ((x = M('light', 'paladin'))) { var lt = (p.afkDimRift && p.afkDimRift.light) || 0; if (lt > 0) mul *= 1 + 0.03 * lt * x; }
          if ((x = M('hardin', 'paladin')) && (S.blessing || 0) > t) mul *= 1 + 0.3 * x;
          if ((x = M('hardin', 'darkknight')) && target._art2Grim && target._art2Grim.until > t) mul *= 1 + Math.min(0.5, target._art2Grim.n * 0.05) * x;
          if ((x = M('sea', 'runeblade')) && target.e && target.e !== 'none') mul *= 1 + 0.2 * x;
          if ((x = M('hardin', 'runeblade')) && normal) { var nm = (p.skills || []).filter(function (id) { var k = DB.skills[id]; return k && k.reqM != null && k.type === 'atk'; }).length; mul *= 1 + Math.min(0.4, nm * 0.01) * x; if (S.runeNext) { add += S.runeNext; S.runeNext = 0; } }
          if ((x = M('sea', 'mage')) && S.ebb && skill) { mul *= 1 + x; S.ebb = false; clog(tag('\u6f6e\u6c50\u9b54\u529b', '\u9000\u6f6e\u2014\u2014\u9019\u4e00\u62db ×' + (1 + x).toFixed(1) + '\u3002')); }
          if ((x = M('hardin', 'thunder'))) { S.tCount = (S.tCount || 0) + 1; if (S.tCount >= 10) { S.tCount = 0; mul *= 1 + 4 * x; clog(tag('\u5be9\u5224\u4e4b\u96f7')); } }
          if ((x = M('ink', 'mage')) && (target._art2Seal || 0) > t) mul *= 1 + (target.boss ? 0.25 : 0.5) * x;
          if ((x = M('ink', 'thunder')) && (target._art2Black || 0) > t) mul *= 1 + 0.3 * x;
          if ((x = M('ink', 'dragon')) && (target._art2DragonInk || 0) > t) mul *= 1 + 0.3 * x;
          if (target._art2Dream && target._art2Dream.until > t && M('ink', 'illusion')) target._art2Dream.acc += amount * 0.5 * M('ink', 'illusion');
        }
      } catch (e) {}
      var r = o.apply(this, [actor, target, amount * mul + add, opt]);
      if (!(r > 0) || actor !== p) return r;
      try {
        var mm2 = mobs().filter(function (m) { return m !== target; });
        if (normal || skill) S.ema = S.ema ? S.ema * 0.95 + r * 0.05 : r;
        if (skill) S.castAt = now();
        if (normal && opt.packet.crit) { S.crits = (S.crits || []).concat([r]).slice(-5); }
        
        if ((x = M('sea', 'knight')) && normal) { var w = r * 0.2 * x; mm2.slice(0, 3).forEach(function (m) { hurt(m, w); w *= 0.7; }); }
        
        if ((x = M('horn', 'elf')) && normal) { S.arrows = (S.arrows || 0) + 1; if (S.arrows >= 11) { S.arrows = 0; var all = mobs(); for (var i = 0; i < 10 && all.length; i++) hurt(all[Math.floor(rnd() * all.length)], r * 0.4 * x); clog(tag('\u68ee\u6797\u8ff4\u8072', '\u7b2c 11 \u7bad\u5206\u88c2\u6210 10 \u652f\u8ffd\u8e64\u7bad\u3002')); } }
        var skE = S.lastSk && DB.skills[S.lastSk] ? (DB.skills[S.lastSk].ele || DB.skills[S.lastSk].reqEle || '') : '';
        if ((x = M('hardin', 'elf')) && skill && (opt.element || skE)) { S.ele = S.ele || {}; S.ele[opt.element || skE] = 1; if (['fire', 'water', 'wind', 'earth'].every(function (e) { return S.ele[e]; })) { S.ele = {}; for (var j = 0; j < 4; j++) mobs().forEach(function (m) { hurt(m, atk(p) * 3 * x, 'magic'); }); clog(tag('\u56db\u5143\u7d20\u5408\u594f')); } }
        if ((x = M('ink', 'elf')) && isNight()) target._art2Blind = now() + 30;
        
        if ((x = M('horn', 'mage')) && S.chant > 0 && skill) { S.chant--; mm2.forEach(function (m) { hurt(m, r, 'magic'); }); }
        if ((x = M('light', 'mage')) && skill && (S.echoAt || 0) !== now()) { S.echoAt = now(); (S.echo = S.echo || []).push({ at: now() + 60, m: target, v: r * 0.4 * x }); }
        if ((x = M('ink', 'mage')) && skill && rnd() < 0.15) { target._art2Seal = now() + 30; stun(target, 3); }
        
        if ((x = M('light', 'dark')) && normal && S.shadows) { S.shadows = S.shadows.filter(function (u) { return u > now(); }); S.shadows.forEach(function () { hurt(target, r * 0.5 * x); }); }
        
        if ((x = M('horn', 'dragon')) && normal && (S.dragonForm || 0) > now()) mm2.slice(0, 2).forEach(function (m) { hurt(m, r * x); });
        if ((x = M('sea', 'dragon')) && (S.waterDragon || 0) > now()) hurt(target, r * 2 * x, 'magic');
        if ((x = M('hardin', 'dragon')) && skill && classSkill(opt, /\u9f8d|\u5c60\u5bb0|\u8840\u4e4b\u6e34\u671b|\u596a\u547d|\u5ca9\u6f3f|\u8b77\u885b\u6bc0\u6ec5|\u6050\u61fc|\u9a5a\u609a/)) { S.words = (S.words || 0) + 1; if (S.words >= 4) { S.words = 0; mobs().forEach(function (m) { stun(m, 2); m._art2DragonInk = now() + 100; }); clog(tag('\u771f\u9f8d\u8a9e', '\u5168\u5834\u6688\u7729 2 \u79d2\u3002')); } }
        
        if ((x = M('ember', 'illusion'))) target._art2Fire = now() + 60;
        
        if ((x = M('ember', 'warrior')) && normal && p.eq && p.eq.offwpn) { target._art2Alt = (target._art2Alt || 0) + 1; if (target._art2Alt >= 6) { target._art2Alt = 0; hurt(target, atk(p) * 6 * x, 'magic'); clog(tag('\u7194\u9435\u65a7')); } }
        if ((x = M('ink', 'warrior')) && normal && opt.packet.crit && rnd() < 0.3) target._art2Armor = now() + 100;
        if ((x = M('sea', 'warrior')) && normal && S.wave) { S.wave = false; mobs().forEach(function (m) { hurt(m, atk(p) * 3 * x); }); clog(tag('\u6012\u6fe4')); }
        
        if ((x = M('ember', 'thunder')) && skill && target._artBurn && target._artBurn.until > now() && (target._art2Boom || 0) <= now()) { target._art2Boom = now() + 100; var b = target._artBurn, left = Math.max(0, (b.until - now()) / 10); hurt(target, b.per * b.n * left, 'magic');     target._artBurn = null; clog(tag('\u96f7\u706b', '\u71c3\u71d2\u4e00\u6b21\u5f15\u7206\u3002')); }
        if ((x = M('ink', 'thunder'))) { target._art2Mark = (target._art2Mark || 0) + 1; if (target._art2Mark >= 5) { target._art2Mark = 0; target._art2Black = now() + 50; if (!target.boss) { try { R().status(target, 'silence', 3, 1); } catch (e) {} } } }
        if ((x = M('sea', 'thunder')) && (S.rain || 0) > now() && skill) mm2.slice(0, 2).forEach(function (m) { hurt(m, r * 0.5 * x, 'magic'); });
        
        if ((x = M('horn', 'berserker')) && (S.howl || 0) > now()) heal(p, r * 0.1 * x);
        if ((x = M('light', 'berserker')) && p.hp < p.mhp * 0.2) heal(p, r * 0.5 * x);
        if ((x = M('light', 'warrior')) && (S.unfall || 0) > now()) heal(p, r * 0.3 * x);
        
        if ((x = M('ember', 'paladin')) && holyEnt(target) && burning(target)) hurt(target, r * 0.5 * x, 'magic');
        if ((x = M('hardin', 'paladin')) && skill) { S.pages = (S.pages || 0) + 1; if (S.pages >= 7) { S.pages = 0; S.blessing = now() + 100; clog(tag('\u8056\u5178', '\u795e\u7684\u795d\u798f\u964d\u5728\u5168\u968a\u8eab\u4e0a\u3002')); } }
        
        if ((x = M('ink', 'darkknight')) && S.abyss && S.abyss.until > now() && normal && S.abyss.pool > 0) { var a1 = Math.min(S.abyss.pool, S.abyss.per); S.abyss.pool -= a1; hurt(target, a1, 'magic'); }
        
        if ((x = M('horn', 'runeblade')) && (S.swords || 0) > now() && normal) for (var s1 = 0; s1 < 6; s1++) hurt(target, r * 0.3 * x);
        if ((x = M('ember', 'runeblade')) && skill) (S.melt = S.melt || []).push({ at: now() + 30, m: target, v: atk(p) * 0.8 * x });
        if ((x = M('ink', 'runeblade')) && S.inkBlade > 0) { S.inkBlade--; ink(target); }
        if ((x = M('hardin', 'runeblade')) && skill) S.runeNext = Math.min(r, (S.ema || r) * 2) * 0.5 * x;    
        
        if ((x = M('horn', 'royal')) && (S.guard || 0) > now() && normal) for (var g = 0; g < 3; g++) hurt(target, r * 0.5 * x);
        
        if ((x = M('horn', 'darkknight')) && S.ghost && S.ghost.until > now() && normal) for (var g2 = 0; g2 < S.ghost.n; g2++) hurt(target, r * 0.3 * x);
      } catch (e) { console.warn('[AFK-dimarts2] out', e); }
      return r;
    };
  };

  
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) {
    var p = P(); if (!p || !ent) return 1; var t = now(), k = 1, x;
    try {
      if (ent === p) {
        if ((S.unfall || 0) > t) return 0;
        if ((S.waterDragon || 0) > t) return 0;
        if ((S.inkHide || 0) > t) return 0;
        if (mob && (mob._art2Mute || 0) > t) return 0;
        if (mob && (mob._art2Blind || 0) > t && isNight() && M('ink', 'elf')) return mob.boss ? 0.5 : 0;
        if (mob && (S.confuse || 0) > t && mob.boss && M('horn', 'illusion')) return 0;
        if ((x = M('sea', 'elf')) && (S.song || 0) > t && moving(p)) k *= 1 - 0.3 * x;
        if ((x = M('horn', 'dragon')) && (S.dragonForm || 0) > t) k *= 1 - Math.min(0.6, 0.2 * x);
        if ((x = M('light', 'dragon')) && S.scales) k *= 1 - Math.min(0.6, S.scales * 0.02 * x);
        if ((x = M('sea', 'darkknight'))) k *= 1 - Math.min(0.5, 0.2 * x);
        if ((x = M('hardin', 'knight')) && mob) { var key = (mob.n || '') + '|' + (mob._lastKind || ''); if (S.book && S.book[key]) k *= 0.5; }
        if ((x = M('hardin', 'paladin')) && (S.blessing || 0) > t) k *= 1 - Math.min(0.6, 0.3 * x);
      } else if (allyOf(ent)) {
        if ((S.crown || 0) > t) return 0;
        if ((x = M('hardin', 'paladin')) && (S.blessing || 0) > t) k *= 1 - Math.min(0.6, 0.3 * x);
      }
    } catch (e) {}
    return Math.max(0, k);
  });
  var hookX = function () {
    var x0 = X(); if (!x0 || hookX.done) return; hookX.done = true;
    x0.on('taken', function (ent, dmg, mob, kind) {
      var p = P(); if (!p || ent !== p || !(dmg > 0)) return dmg; var t = now(), x;
      try {
        if (mob) mob._lastKind = kind || '';
        if ((x = M('light', 'darkknight')) && mob && (mob.e === 'light' || /\u5149|\u795e\u8056|\u5929\u4f7f/.test(String(mob.n || '')))) { heal(p, dmg); return 0; }
        if ((x = M('hardin', 'knight')) && mob) { S.book = S.book || {}; var key = (mob.n || '') + '|' + (kind || ''); if (!S.book[key] && Object.keys(S.book).length < 5) S.book[key] = 1; }
        if ((x = M('ember', 'knight'))) { S.heat = (S.heat || 0) + dmg * 0.2; if (S.heat >= p.mhp * 0.5) { var h = S.heat; S.heat = 0; mobs().forEach(function (m) { hurt(m, h * 3 * x, 'magic'); }); clog(tag('\u7194\u7210\u76fe', '\u71b1\u91cf\u7206\u958b\u3002')); } }
        if ((x = M('ink', 'knight')) && mob && rnd() < 0.15) { mob._art2InkN = (mob._art2InkN || 0) + 1; if (mob._art2InkN >= 5) { mob._art2InkN = 0; mob._art2Mute = t + 50; clog(tag('\u9ed1\u76fe', esc0(mob.n) + ' 5 \u79d2\u5167\u6253\u4e0d\u51fa\u50b7\u5bb3\u3002')); } }
        if ((x = M('light', 'illusion')) && rnd() < 0.2) { S.shards = (S.shards || 0) + 1; if (S.shards >= 10) { S.shards = 0; S.phantom = t + 200; clog(tag('\u5922\u7684\u788e\u7247', '\u5e7b\u5f71\u7684\u4f60\u7ad9\u4e86\u8d77\u4f86\u3002')); } }
        if ((x = M('sea', 'illusion')) && mob && /mag/.test(String(kind || ''))) hurt(mob, dmg * 0.15 * x, 'magic');
        if ((x = M('light', 'dragon'))) S.scales = Math.min(10, (S.scales || 0) + 1);
        if ((x = M('light', 'thunder'))) { S.charge = (S.charge || 0) + dmg * 0.2; if (S.charge >= p.mhp * 0.5) { var c = S.charge; S.charge = 0; mobs().forEach(function (m) { hurt(m, c * 2 * x, 'magic'); }); clog(tag('\u5c0e\u96f7\u91dd', '\u96fb\u8377\u653e\u51fa\u3002')); } }
        if ((x = M('ink', 'berserker'))) mobs().slice(0, 4).forEach(function (m) { hurt(m, dmg * 0.5 * x); ink(m); });
        if ((x = M('sea', 'warrior'))) { S.waveAcc = (S.waveAcc || 0) + dmg; if (S.waveAcc >= p.mhp * 0.25) { S.waveAcc = 0; S.wave = true; } }
        if ((x = M('light', 'runeblade')) && mob && S.runeLight) { S.runeLight = false; hurt(mob, dmg * 2 * x, 'magic'); clog(tag('\u7b26\u6587\u4e4b\u5149', '\u53cd\u5f48\u3002')); }
        if ((S.oath || 0) > t) S.oathAcc = (S.oathAcc || 0) + dmg;
        S.tookAt = t; S.takenSum = (S.takenSum || 0) + dmg;
      } catch (e) {}
      return dmg;
    });
    x0.on('death', function () {
      var p = P(); if (!p) return false; resetFight(); var t = now(), x;
      if ((x = M('light', 'knight')) && !S.once.oath) { S.once.oath = 1; S.oath = t + 120; S.oathAcc = 0; p.hp = 1; clog(tag('\u4e0d\u6ec5\u8a93\u8a00', '\u4f60\u5316\u6210\u4e86\u5149\u4e4b\u9a0e\u58eb\u3002')); return true; }
      if ((S.oath || 0) > t) { p.hp = 1; return true; }
      if ((x = M('light', 'warrior')) && cdOk('unfall', 900)) { S.unfall = t + 50; p.hp = 1; clog(tag('\u4e0d\u5012\u8005')); return true; }
      if ((S.unfall || 0) > t) { p.hp = 1; return true; }
      if ((x = M('light', 'royal')) && !S.once.crown) { S.once.crown = 1; S.crown = t + 100; S.crownKills = 0; p.hp = 1; clog(tag('\u738b\u51a0\u7684\u9918\u6689', '\u738b\u51a0\u7559\u5728\u539f\u5730\u2014\u201410 \u79d2\u5167\u50ad\u5175\u6253\u5012 5 \u96bb\u602a\uff0c\u4f60\u5c31\u56de\u4f86\u3002')); return true; }
      if ((S.crown || 0) > t) { p.hp = 1; return true; }
      return false;
    });
    x0.on('evade', function (mob) {
      var p = P(); if (!p) return; var x;
      if ((x = M('light', 'dark'))) { S.shadows = (S.shadows || []).filter(function (u) { return u > now(); }); if (S.shadows.length < 3) S.shadows.push(now() + 50); }
      if ((x = M('hardin', 'darkknight')) && mob) { var g = mob._art2Grim && mob._art2Grim.until > now() ? mob._art2Grim : (mob._art2Grim = { n: 0, until: 0 }); g.n = Math.min(10, g.n + 1); g.until = now() + 100; }
    });
    x0.on('kill', function (m) {
      var p = P(); if (!p || !m) return; var t = now(), x;
      S.kills = (S.kills || 0) + 1; (S.deaths = S.deaths || []).push(t); if (S.deaths.length > 30) S.deaths.shift();
      if ((S.crown || 0) > t) { S.crownKills = (S.crownKills || 0) + 1; if (S.crownKills >= 5) { S.crown = 0; p.hp = Math.max(p.hp, Math.floor(p.mhp * 0.5)); clog(tag('\u738b\u51a0\u7684\u9918\u6689', '\u4f60\u91cd\u65b0\u6234\u4e0a\u738b\u51a0\u3002')); } }
      if ((x = M('ember', 'royal'))) S.scorch = t + 80;
      if ((x = M('ember', 'mage')) && m._artBurn && m._artBurn.until > t) { var b = m._artBurn; mobs().filter(function (y) { return y !== m; }).slice(0, 2).forEach(function (y) { y._artBurn = { n: b.n, per: b.per, until: t + 60 }; }); }
      if ((x = M('ember', 'dark')) && m.st && m.st.poison > 0) mobs().slice(0, 3).forEach(function (y) { try { R().status(y, 'poison', 5, 1); } catch (e) {} });
      if ((x = M('ink', 'paladin')) && inked(m)) party(p).forEach(function (e) { heal(e, e.mhp * 0.03 * x); });
      if ((x = M('ink', 'dragon')) && m.st && (m.st.expose || 0) > 0) { var y0 = mobs()[0]; if (y0) { y0.st = y0.st || {}; y0.st.expose = Math.min(3, (y0.st.expose || 0) + m.st.expose); } }
      if ((x = M('sea', 'berserker'))) { heal(p, p.mhp * 0.05 * x); S.streak = (S.lastKill && t - S.lastKill <= 50) ? (S.streak || 0) + 1 : 1; S.lastKill = t; if (S.streak >= 10) { S.streak = 0; party(p).forEach(function (e) { heal(e, e.mhp * 0.3 * x); }); clog(tag('\u8840\u6f6e')); } }
      if ((x = M('ember', 'paladin')) && holyEnt(m)) party(p).forEach(function (e) { heal(e, e.mhp * 0.02 * x); });
    });
  };

  
  var tickSec = function () {
    var p = P(); if (!p || p.dead || p.classicMode) return; resetFight(); var t = now(), x, ms = mobs(), fight = ms.length > 0, T = tgt();
    
    if (M('hardin', 'berserker')) { var r0 = p.hp / Math.max(1, p.mhp); S.minHp = S.minHp == null || !fight ? r0 : Math.min(S.minHp, r0); }
    if (!fight) return;
    
    if ((x = M('ember', 'royal')) && (S.scorch || 0) > t) ms.forEach(function (m) { hurt(m, p.mhp * 0.03 * x, 'magic'); });
    if ((x = M('ink', 'royal')) && cdOk('envoy', 300)) { var al = party(p).slice(1); if (al.length) { S.envoy = { a: al[Math.floor(rnd() * al.length)], until: t + 100 }; clog(tag('\u5bc6\u8a54', '\u5bc6\u4f7f\u51fa\u767c\u4e86\u3002')); } }
    if ((x = M('sea', 'royal')) && cdOk('tide', 600)) { party(p).forEach(function (e) { if (e !== p) { e.curHp = e.mhp; e.statuses = {}; } }); p.statuses = {}; S.immune = t + 50; clog(tag('\u6f6e\u6c50\u5fb5\u53ec', '\u6f32\u6f6e\u4e86\u3002')); }
    if ((x = M('hardin', 'royal')) && T && cdOk('library', 100)) { var sks = []; GiranPartyView.combatAllies(p).forEach(function (a) { (a.skills || []).forEach(function (id) { var k = DB.skills[id]; if (k && k.type === 'atk' && k.dmgDice) sks.push(k); }); }); if (sks.length) { var k0 = sks[Math.floor(rnd() * sks.length)]; hurt(T, atk(p) * 2 * x, 'magic'); clog(tag('\u738b\u5ba4\u85cf\u66f8', '\u4f60\u65bd\u653e\u4e86\u300c' + esc0(k0.n) + '\u300d\u3002')); } }
    if ((S.crown || 0) && S.crown <= t && S.crown > t - 10 && S.crownKills < 5) { S.crown = 0; p.hp = 0; try { if (typeof killPlayer === 'function') killPlayer(); } catch (e) {} }
    
    if (S.oath && S.oath <= t && S.oathAcc != null) { var acc = Math.min(S.oathAcc, p.mhp * 3) * (M('light', 'knight') || 1); S.oathAcc = null; S.oath = 0; if (T && acc > 0) { hurt(T, acc); clog(tag('\u4e0d\u6ec5\u8a93\u8a00', '\u5149\u4e4b\u9a0e\u58eb\u7684\u4e00\u64ca\u3002')); } }
    
    if ((x = M('light', 'elf')) && cdOk('sprout', 200)) { S.sprout = t + 100; var st0 = ms.find(function (m) { return !m.boss; }); if (st0) stun(st0, 2); }
    if ((x = M('light', 'elf')) && (S.sprout || 0) > t) party(p).forEach(function (e) { heal(e, e.mhp * 0.03 * x); });
    if ((x = M('ember', 'elf')) && cdOk('fireSpirit', 300)) { ms.forEach(function (m) { hurt(m, atk(p) * 3 * x, 'magic'); }); clog(tag('\u706b\u4e4b\u5951\u7d04', '\u7cbe\u9748\u7206\u958b\uff0c\u53c8\u4ee5\u706b\u7cbe\u9748\u91cd\u751f\u3002')); }
    if ((x = M('sea', 'elf')) && cdOk('song', 300)) S.song = t + 60;
    if ((x = M('sea', 'elf')) && (S.song || 0) > t) party(p).forEach(function (e) { heal(e, e.mhp * 0.02 * x); });
    
    if ((x = M('light', 'mage')) && S.echo && S.echo.length) S.echo = S.echo.filter(function (e) { if (e.at > t) return true; if (e.m && !e.m._dead) hurt(e.m, e.v, 'magic'); return false; });
    if ((x = M('sea', 'mage'))) { if (p.mp < p.mmp * 0.5) p.mp = Math.min(p.mmp, p.mp + Math.floor(p.mmp * 0.05 * x)); else if (p.mp >= p.mmp) S.ebb = true; }
    if ((x = M('hardin', 'mage')) && cdOk('forbid', 600)) { S.forbid = t + 300; clog(tag('\u7981\u66f8', '\u4f60\u7ffb\u958b\u4e86\u4e00\u9801\u7981\u66f8\u3002')); }
    if ((x = M('hardin', 'mage')) && (S.forbid || 0) > t && t % 30 === 0 && T) hurt(T, atk(p) * 2 * x, 'magic');
    
    if ((x = M('ember', 'dark'))) ms.forEach(function (m) { if (m.st && m.st.poison > 0) hurt(m, atk(p) * 0.3 * x, 'magic'); });
    if ((x = M('ink', 'dark')) && cdOk('inkHide', 200)) { S.inkHide = t + 40; S.inkHideEnd = t + 40; }
    if ((x = M('sea', 'dark')) && cdOk('undertow', 100)) ms.slice(0, 3).forEach(function (m) { hurt(m, atk(p) * x); });
    if ((x = M('hardin', 'dark')) && cdOk('shadowBook', 300) && S.crits && S.crits.length && T) { var avg = S.crits.reduce(function (a, b) { return a + b; }, 0) / S.crits.length; for (var i = 0; i < 5; i++) hurt(T, avg * x, 'true'); clog(tag('\u5f71\u4e4b\u66f8')); }
    
    if ((x = M('light', 'dragon')) && S.scales && cdOk('scales', 300) && T) { for (var j = 0; j < S.scales; j++) hurt(T, atk(p) * x); S.scales = 0; clog(tag('\u5149\u9f8d\u7684\u9c57', '\u5149\u9c57\u5168\u90e8\u5c04\u51fa\u3002')); }
    if ((x = M('ember', 'dragon')) && (S.castAt || -99) >= t - 10) { var drop = (S.lastHp != null ? S.lastHp - p.hp : 0) - (S.takenSum || 0); if (drop > 0) ms.forEach(function (m) { hurt(m, drop * 3 * x, 'magic'); }); }
    if ((x = M('sea', 'dragon')) && p.hp < p.mhp * 0.3 && cdOk('waterDragon', 600)) { S.waterDragon = t + 60; clog(tag('\u6c34\u9f8d\u7684\u8a18\u61b6', '\u6c34\u9f8d\u7684\u5e7b\u5f71\u64cb\u5728\u4f60\u524d\u9762\u3002')); }
    
    if ((x = M('light', 'illusion')) && (S.phantom || 0) > t && T) hurt(T, atk(p) * 0.6 * x);
    if ((x = M('ink', 'illusion')) && cdOk('inkDream', 50) && T) { if (T._art2Dream && T._art2Dream.until <= t) { hurt(T, T._art2Dream.acc, 'magic'); T._art2Dream = null; } else if (!T._art2Dream) T._art2Dream = { until: t + 30, acc: 0 }; }
    ms.forEach(function (m) { if (m._art2Dream && m._art2Dream.until <= t) { hurt(m, m._art2Dream.acc, 'magic'); m._art2Dream = null; } });
    if ((x = M('hardin', 'illusion')) && cdOk('fiction', 250)) {
      var pick = Math.floor(rnd() * 4);
      if (pick === 0) ms.forEach(function (m) { hurt(m, atk(p) * 4 * x, 'magic'); });
      else if (pick === 1) S.inkHide = t + 20;
      else if (pick === 2) ms.forEach(function (m) { stun(m, 3); });
      else { try { var cd = p.cds || {}; Object.keys(cd).forEach(function (k) { if (typeof cd[k] === 'number') cd[k] = 0; }); } catch (e) {} }
      clog(tag('\u865b\u69cb\u7684\u9b54\u6cd5', ['\u5168\u5834 400%', '\u5168\u968a\u7121\u6575 2 \u79d2', '\u5168\u5834\u5b9a\u8eab 3 \u79d2', '\u51b7\u537b\u5168\u90e8\u6b78\u96f6'][pick]));
    }
    
    if ((x = M('horn', 'warrior')) && S.drum && (S.hornEnd || 0) <= t) { var dn = S.drum; S.drum = 0; ms.forEach(function (m) { hurt(m, atk(p) * dn * 0.5 * x); }); clog(tag('\u6230\u9f13', '\u9707\u5730 ×' + dn + '\u3002')); }
    
    if ((x = M('sea', 'thunder')) && cdOk('rain', 600)) { S.rain = t + 200; clog(tag('\u96f7\u96e8', '\u4e0b\u96e8\u4e86\u3002')); }
    
    if ((x = M('ember', 'berserker'))) { if (p.hp >= p.mhp) S.bloodStack = 0; else { var c1 = Math.floor(p.mhp * 0.01); if (p.hp > c1 + 1) { p.hp -= c1; S.bloodStack = Math.min(20, (S.bloodStack || 0) + 1); } } }
    
    if ((x = M('horn', 'paladin')) && (S.angel || 0) > t && t % 30 === 0) for (var a2 = 0; a2 < 3; a2++) { var lowest = party(p).sort(function (a, b) { return a.curHp / a.mhp - b.curHp / b.mhp; })[0]; if (lowest) heal(lowest, lowest.mhp * 0.05 * x); if (T) hurt(T, atk(p) * 1.5 * x, 'magic'); }
    if ((x = M('sea', 'paladin')) && cdOk('baptism', 400)) { party(p).forEach(function (e) { e.statuses = {}; }); S.immune = t + 50; clog(tag('\u6d17\u79ae')); }
    
    if ((x = M('ink', 'darkknight')) && cdOk('abyss', 300)) { var sac = Math.floor(p.hp * 0.1); p.hp -= sac; S.abyss = { until: t + 100, pool: sac * 3 * x, per: sac * 3 * x / 10 }; clog(tag('\u6df1\u6df5\u5951\u7d04', '\u4f60\u737b\u796d\u4e86 ' + sac.toLocaleString() + ' HP\u3002')); }
    if ((x = M('ember', 'darkknight'))) ms.forEach(function (m) { if (burning(m)) { if (m._art2Hp != null && m.curHp > m._art2Hp) { var up = Math.min(m.curHp - m._art2Hp, atk(p) * 2 * x); m.curHp -= up; hurt(m, up, 'magic'); } m._art2Hp = m.curHp; } });
    
    if ((x = M('light', 'runeblade')) && cdOk('runeLight', 150)) S.runeLight = true;
    if ((x = M('ember', 'runeblade')) && S.melt && S.melt.length) S.melt = S.melt.filter(function (e) { if (e.at > t) return true; if (e.m && !e.m._dead) hurt(e.m, e.v, 'magic'); return false; });
    if ((x = M('ink', 'runeblade'))) { var ele = ''; try { ele = typeof getWpnEle === 'function' ? getWpnEle(p) : ''; } catch (e) {} if (S.lastEle != null && ele !== S.lastEle) S.inkBlade = 5; S.lastEle = ele; }
    S.lastHp = p.hp; S.takenSum = 0;
  };
  
  var hookResist = function () {
    var o = W.playerStatusResisted; if (typeof o !== 'function' || o.__afkArts2) return;
    var f = function () { if ((S.immune || 0) > now()) return true; return o.apply(this, arguments); };
    f.__afkArts2 = true; W.playerStatusResisted = f; try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  };
  
  if (typeof W.foulWaterHealMult === 'function') {
    var oF = W.foulWaterHealMult;
    W.foulWaterHealMult = function (t) { var v = oF.apply(this, arguments); try { var p = P(), x; if (t === p && (x = M('light', 'berserker')) && p.hp < p.mhp * 0.2) v *= 1 + 2 * x; } catch (e) {} return v; };
    try { (0, eval)('foulWaterHealMult = window.foulWaterHealMult'); } catch (e) {}
  }
  var esc0 = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () {
      var t0 = now(), r = oT.apply(this, arguments);
      try { var t = now(); if (t !== t0 && t % 10 === 0) tickSec(); } catch (e) { console.warn('[AFK-dimarts2] tick', e); }
      return r;
    };
  }
  
  var hookCast = function () {
    var o = W.castSkill; if (typeof o !== 'function' || o.__afkArts2) return;
    var f = function (id) { try { S.lastSk = id; S.lastSkAt = now(); var k = DB.skills[id]; if (k && k.type === 'atk') S.castAt = now(); } catch (e) {} return o.apply(this, arguments); };
    f.__afkArts2 = true; W.castSkill = f; try { (0, eval)('castSkill = window.castSkill'); } catch (e) {}
  };
  var hookAll = function () { hookOut(); hookX(); hookResist(); hookCast(); };
  hookAll(); W.addEventListener('load', function () { hookAll(); setTimeout(hookAll, 3000); });

  
  var CLS_N = { royal: '\u738b\u65cf', knight: '\u9a0e\u58eb', elf: '\u5996\u7cbe', mage: '\u6cd5\u5e2b', dark: '\u9ed1\u6697\u5996\u7cbe', dragon: '\u9f8d\u9a0e\u58eb', illusion: '\u5e7b\u8853\u58eb', warrior: '\u6230\u58eb', thunder: '\u96f7\u795e', berserker: '\u72c2\u6230\u58eb', paladin: '\u795e\u8056\u528d\u58eb', darkknight: '\u6697\u9ed1\u9a0e\u58eb', runeblade: '\u9b54\u528d\u58eb' };
  var TXT = {
    royal: { horn: ['\u738b\u8005\u51f1\u65cb', '\u865f\u89d2\u97ff\u8d77\u6642\uff0c\u4e09\u540d\u4ea1\u9748\u8fd1\u885b\u8ddf\u8457\u4f60\u51fa\u624b 15 \u79d2\uff08\u6bcf\u540d\u4f60\u90a3\u4e00\u64ca\u7684 50%\uff09'], light: ['\u738b\u51a0\u7684\u9918\u6689', '\u5012\u4e0b\u6642\u738b\u51a0\u7559\u5728\u539f\u5730 10 \u79d2\uff0c\u50ad\u5175\u5168\u54e1\u7121\u6575\u3001\u50b7\u5bb3 ×2\uff1b10 \u79d2\u5167\u50ad\u5175\u6253\u5012 5 \u96bb\u602a\u4f60\u5c31\u5fa9\u6d3b\uff08\u6bcf\u5834\u4e00\u6b21\uff09'], ember: ['\u7126\u571f\u8a54\u4ee4', '\u6253\u5012\u7684\u602a\u7559\u4e0b 8 \u79d2\u7126\u571f\uff1a\u50ad\u5175\u50b7\u5bb3 +30%\uff0c\u6575\u4eba\u6bcf\u79d2\u53d7\u5230\u4f60\u6700\u5927 HP 3% \u7684\u50b7\u5bb3'], ink: ['\u5bc6\u8a54', '\u6bcf 30 \u79d2\u6307\u5b9a\u4e00\u540d\u50ad\u5175\u7576\u5bc6\u4f7f 10 \u79d2\uff1a\u50b7\u5bb3 ×1.6\uff0c\u50b7\u5bb3\u7684 30% \u8f49\u6210\u4f60\u7684 HP'], sea: ['\u6f6e\u6c50\u5fb5\u53ec', '\u6bcf 60 \u79d2\u6f32\u6f6e\uff1a\u50ad\u5175 HP \u56de\u6eff\u3001\u6e1b\u76ca\u5168\u90e8\u6e05\u9664\uff0c\u4f60 5 \u79d2\u514d\u75ab\u7570\u5e38'], hardin: ['\u738b\u5ba4\u85cf\u66f8', '\u6bcf 10 \u79d2\u65bd\u653e\u4e00\u62db\u50ad\u5175\u6703\u7684\u653b\u64ca\u9b54\u6cd5\uff08\u653b\u64ca\u529b 200%\uff09'] },
    knight: { horn: ['\u885d\u92d2\u865f', '\u865f\u89d2\u97ff\u8d77\u6642\u5168\u5834\u6688\u7729 2 \u79d2\uff0c\u53d7\u5230\u6700\u5927 HP 15%\uff08\u982d\u76ee 1.5%\uff09\u7684\u50b7\u5bb3'], light: ['\u4e0d\u6ec5\u8a93\u8a00', '\u6bcf\u5834\u7b2c\u4e00\u6b21\u53d7\u5230\u81f4\u547d\u50b7\u6642\u5316\u6210\u5149\u4e4b\u9a0e\u58eb 12 \u79d2\uff1a\u4e0d\u6703\u5012\u4e0b\uff0c\u53d7\u5230\u7684\u50b7\u5bb3\u7d2f\u7a4d\u6210\u4e0b\u4e00\u64ca\uff08\u6700\u591a\u4f60\u6700\u5927 HP 300%\uff09'], ember: ['\u7194\u7210\u76fe', '\u53d7\u5230\u50b7\u5bb3\u7684 20% \u5b58\u6210\u71b1\u91cf\uff0c\u5b58\u6eff\u4f60\u6700\u5927 HP 50% \u6642\u7206\u70b8\uff0c\u5168\u5834\u53d7\u5230\u71b1\u91cf ×3'], ink: ['\u9ed1\u76fe', '\u88ab\u6253\u4e2d\u6642 15% \u7559\u58a8\u75d5\uff0c\u6eff 5 \u5c64\u6642\u90a3\u96bb\u602a 5 \u79d2\u6253\u4e0d\u51fa\u50b7\u5bb3'], sea: ['\u7834\u6d6a', '\u4e00\u822c\u653b\u64ca\u7684\u50b7\u5bb3 20% \u50b3\u7d66\u5f8c\u9762 3 \u96bb\u602a\uff08\u6bcf\u50b3\u4e00\u96bb \u221230%\uff09'], hardin: ['\u6230\u8853\u624b\u518a', '\u8a18\u4f4f\u6253\u4e2d\u4f60\u7684\u62db\u5f0f\uff08\u6bcf\u5834\u6700\u591a 5 \u62db\uff09\uff0c\u4e4b\u5f8c\u540c\u4e00\u62db\u50b7\u5bb3 \u221250%'] },
    elf: { horn: ['\u68ee\u6797\u8ff4\u8072', '\u6bcf\u7b2c 11 \u6b21\u4e00\u822c\u653b\u64ca\u5206\u88c2\u6210 10 \u652f\u8ffd\u8e64\u7bad\uff08\u5404 40%\uff09'], light: ['\u4e16\u754c\u6a39\u7684\u9732', '\u6bcf 20 \u79d2\u7a2e\u4e0b\u5149\u82bd 10 \u79d2\uff1a\u5168\u968a\u6bcf\u79d2\u56de 3% HP\uff0c\u4e00\u96bb\u602a\u6688\u7729 2 \u79d2'], ember: ['\u706b\u4e4b\u5951\u7d04', '\u6bcf 30 \u79d2\u7cbe\u9748\u7206\u958b\uff0c\u5168\u5834\u653b\u64ca\u529b 300%\uff0c\u518d\u4ee5\u706b\u7cbe\u9748\u91cd\u751f'], ink: ['\u591c\u5f71\u5f13', '\u591c\u665a\uff08\u53f0\u7063\u6642\u9593 18:00\uff5e06:00\uff09\u547d\u4e2d\u7684\u76ee\u6a19 3 \u79d2\u5167\u6253\u4e0d\u5230\u4f60\uff08\u982d\u76ee \u221250%\uff09'], sea: ['\u6c34\u7cbe\u9748\u4e4b\u6b4c', '\u6bcf 30 \u79d2\u5531 6 \u79d2\uff1a\u5168\u968a\u6bcf\u79d2\u56de 2% HP\uff0c\u79fb\u52d5\u4e2d\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%'], hardin: ['\u5143\u7d20\u8b5c\u7cfb', '\u653e\u904e\u706b\u6c34\u98a8\u5730\u56db\u7a2e\u9b54\u6cd5\u5f8c\uff0c\u5168\u5834 4 \u6bb5\u5404 300%'] },
    mage: { horn: ['\u8a60\u5531\u865f\u89d2', '\u865f\u89d2\u97ff\u8d77\u5f8c 3 \u500b\u653b\u64ca\u9b54\u6cd5\u540c\u6642\u6253\u5168\u5834'], light: ['\u5149\u4e4b\u6b98\u97ff', '\u65bd\u6cd5 6 \u79d2\u5f8c\u540c\u4e00\u500b\u9b54\u6cd5\u518d\u6253\u4e00\u6b21\uff0840%\uff09'], ember: ['\u9918\u71fc\u6cd5\u5178', '\u71c3\u71d2\u4e2d\u7684\u6575\u4eba\u6b7b\u4ea1\u6642\uff0c\u71c3\u71d2\u8df3\u5230\u6700\u8fd1 2 \u96bb\uff08\u5c64\u6578\u4fdd\u7559\uff09'], ink: ['\u9ed1\u58a8\u5c01\u5492', '\u653b\u64ca\u9b54\u6cd5 15% \u628a\u76ee\u6a19\u5c01\u9032\u58a8\u88e1 3 \u79d2\uff1a\u6688\u7729\u3001\u53d7\u5230\u7684\u50b7\u5bb3 +50%\uff08\u982d\u76ee\u53ea\u6709 +25%\uff09'], sea: ['\u6f6e\u6c50\u9b54\u529b', 'MP \u4f4e\u65bc 50% \u6bcf\u79d2\u56de 5% MP\uff1bMP \u6eff\u6642\u4e0b\u4e00\u500b\u9b54\u6cd5 ×2'], hardin: ['\u7981\u66f8', '\u6bcf 60 \u79d2\u7ffb\u958b\u7981\u66f8 30 \u79d2\uff1a\u6bcf 3 \u79d2\u591a\u653e\u4e00\u62db\u4ed6\u8077\u696d\u7684\u653b\u64ca\uff08\u653b\u64ca\u529b 200%\uff09'] },
    dark: { horn: ['\u6697\u6bba\u865f\u4ee4', '\u865f\u89d2\u97ff\u8d77\u6642\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca ×4'], light: ['\u6b98\u5f71', '\u8ff4\u907f\u6210\u529f\u7559\u4e0b\u6b98\u5f71\uff08\u6700\u591a 3 \u500b\uff0c5 \u79d2\uff09\uff0c\u8ddf\u8457\u4f60\u7684\u4e00\u822c\u653b\u64ca\uff0850%\uff09'], ember: ['\u71fc\u6bd2', '\u4e2d\u6bd2\u7684\u6575\u4eba\u6bcf\u79d2\u53d7\u5230\u653b\u64ca\u529b 30% \u706b\u50b7\uff0c\u6b7b\u4ea1\u6642\u628a\u6bd2\u50b3\u7d66\u5468\u570d 3 \u96bb'], ink: ['\u58a8\u96b1', '\u6bcf 20 \u79d2\u58a8\u96b1 4 \u79d2\uff1a\u4e0d\u53d7\u50b7\u5bb3\uff0c\u7d50\u675f\u5f8c\u7b2c\u4e00\u64ca ×3'], sea: ['\u6697\u6d41', '\u6bcf 10 \u79d2\u7a7f\u904e 3 \u96bb\u602a\uff0c\u5404\u6253\u4e00\u6b21\u653b\u64ca\u529b 100%'], hardin: ['\u5f71\u4e4b\u66f8', '\u6bcf 30 \u79d2\u7528\u6700\u8fd1 5 \u6b21\u7206\u64ca\u7684\u5e73\u5747\u6253 5 \u4e0b\u771f\u5be6\u50b7\u5bb3'] },
    dragon: { horn: ['\u9f8d\u543c', '\u865f\u89d2\u671f\u9593\u4e00\u822c\u653b\u64ca\u540c\u6642\u6253 2 \u96bb\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%'], light: ['\u5149\u9f8d\u7684\u9c57', '\u6bcf\u53d7\u5230\u4e00\u6b21\u50b7\u5bb3\u9577\u4e00\u7247\u5149\u9c57\uff08\u6700\u591a 10 \u7247\uff0c\u6bcf\u7247\u53d7\u50b7 \u22122%\uff09\uff0c\u6bcf 30 \u79d2\u5168\u90e8\u5c04\u51fa\uff08\u6bcf\u7247\u653b\u64ca\u529b 100%\uff09'], ember: ['\u7194\u5ca9\u4e4b\u8840', '\u6280\u80fd\u6d88\u8017\u7684 HP ×300% \u8b8a\u6210\u5168\u5834\u706b\u50b7'], ink: ['\u95c7\u9f8d\u4e4b\u5951', '\u6253\u5012\u6709\u5f31\u9ede\u7684\u602a\u6642\uff0c\u5f31\u9ede\u5c64\u6578\u8f49\u7d66\u4e0b\u4e00\u96bb'], sea: ['\u6c34\u9f8d\u7684\u8a18\u61b6', 'HP \u4f4e\u65bc 30% \u6642\u6c34\u9f8d\u66ff\u4f60\u64cb 6 \u79d2\uff08\u6bcf 60 \u79d2\u4e00\u6b21\uff09\uff0c\u671f\u9593\u6bcf\u64ca\u9644\u52a0 200% \u6c34\u50b7'], hardin: ['\u9f8d\u8a9e\u8fad\u5178', '\u6bcf 4 \u6b21\u9f8d\u8a9e\u6280\u80fd\u767c\u52d5\u771f\u9f8d\u8a9e\uff1a\u5168\u5834\u6688\u7729 2 \u79d2\u300110 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 +30%'] },
    illusion: { horn: ['\u5e7b\u807d', '\u865f\u89d2\u97ff\u8d77\u6642\u4e00\u822c\u602a\u6688\u7729 5 \u79d2\uff0c\u982d\u76ee 5 \u79d2\u6253\u4e0d\u4e2d\u4f60'], light: ['\u5922\u7684\u788e\u7247', '\u53d7\u5230\u50b7\u5bb3 20% \u6389\u788e\u7247\uff0c10 \u7247\u53ec\u51fa\u5e7b\u5f71\u7684\u4f60 20 \u79d2\uff08\u6bcf\u79d2\u653b\u64ca\u529b 60%\uff09'], ember: ['\u5e7b\u706b', '\u4f60\u6253\u904e\u7684\u6575\u4eba\u7b97\u71c3\u71d2\u4e2d 6 \u79d2\uff0c\u53d7\u5230\u7684\u50b7\u5bb3 +15%'], ink: ['\u58a8\u5922', '\u6bcf 5 \u79d2\u628a\u76ee\u6a19\u62c9\u9032\u58a8\u5922 3 \u79d2\uff0c\u671f\u9593\u53d7\u5230\u7684\u50b7\u5bb3\u9192\u4f86\u6642\u518d\u52a0 50% \u4e00\u6b21\u7d50\u7b97'], sea: ['\u93e1\u6e56', '\u53d7\u5230\u7684\u9b54\u6cd5 15% \u7167\u56de\u65bd\u6cd5\u8005'], hardin: ['\u865b\u69cb\u7684\u9b54\u6cd5', '\u6bcf 25 \u79d2\u96a8\u6a5f\u4e00\u7a2e\uff1a\u5168\u5834 400%\u3001\u7121\u6575 2 \u79d2\u3001\u5168\u5834\u5b9a\u8eab 3 \u79d2\u3001\u51b7\u537b\u5168\u90e8\u6b78\u96f6'] },
    warrior: { horn: ['\u6230\u9f13', '\u865f\u89d2\u671f\u9593\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u758a\u4e00\u5c64\uff08\u6700\u591a 20\uff0c\u6bcf\u5c64\u50b7\u5bb3 +2%\uff09\uff0c\u7d50\u675f\u6642\u9707\u5730\uff08\u6bcf\u5c64 50%\uff09'], light: ['\u4e0d\u5012\u8005', 'HP \u6b78\u96f6\u6642\u6539\u6210\u7559 1 \u9ede\u30015 \u79d2\u4e0d\u53d7\u50b7\u5bb3\uff0c\u671f\u9593\u50b7\u5bb3\u7684 30% \u56de\u6210 HP\uff08\u6bcf 90 \u79d2\u4e00\u6b21\uff09'], ember: ['\u7194\u9435\u65a7', '\u96d9\u6301\u6642\u5c0d\u540c\u4e00\u76ee\u6a19\u6bcf 6 \u6b21\u4e00\u822c\u653b\u64ca\u7206\u767c 600% \u706b\u50b7'], ink: ['\u58a8\u7532\u7834\u788e', '\u4e00\u822c\u653b\u64ca\u7206\u64ca\u6642 30% \u8b93\u76ee\u6a19 10 \u79d2\u53d7\u5230\u7684\u7269\u7406\u50b7\u5bb3 +30%'], sea: ['\u6012\u6fe4', '\u6bcf\u53d7\u5230\u6700\u5927 HP 25% \u7684\u50b7\u5bb3\uff0c\u4e0b\u4e00\u64ca\u8b8a\u6210\u5168\u5834 300%'], hardin: ['\u6230\u53f2', '\u6bcf\u6253\u5012 100 \u96bb\u602a\u50b7\u5bb3 +1%\uff08\u6700\u591a 30%\uff0c\u9019\u6b21\u767b\u5165\u671f\u9593\uff09'] },
    thunder: { horn: ['\u96f7\u9cf4', '\u865f\u89d2\u97ff\u8d77\u6642\u843d\u4e0b 10 \u9053\u96f7\uff08\u6bcf\u9053\u653b\u64ca\u529b 200%\uff09'], light: ['\u5c0e\u96f7\u91dd', '\u53d7\u5230\u50b7\u5bb3\u7684 20% \u5b58\u6210\u96fb\u8377\uff0c\u5b58\u6eff\u6700\u5927 HP 50% \u6642\u5168\u5834\u96f7\u64ca\uff08\u96fb\u8377 ×2\uff09'], ember: ['\u96f7\u706b', '\u6280\u80fd\u6253\u4e2d\u71c3\u71d2\u4e2d\u7684\u76ee\u6a19\u6642\uff0c\u5269\u4e0b\u7684\u71c3\u71d2\u4e00\u6b21\u6253\u5b8c\uff08\u540c\u4e00\u96bb\u6bcf 10 \u79d2\u4e00\u6b21\uff09'], ink: ['\u9ed1\u96f7', '\u540c\u4e00\u76ee\u6a19\u6253\u4e2d 5 \u6b21\u6642\u6c89\u9ed8 3 \u79d2\uff08\u982d\u76ee\u6539\u6210\u53d7\u5230\u7684\u50b7\u5bb3 +30%\uff09'], sea: ['\u96f7\u96e8', '\u6bcf 60 \u79d2\u4e0b\u96e8 20 \u79d2\uff1a\u6280\u80fd\u9023\u9396 2 \u96bb\uff0850%\uff09'], hardin: ['\u96f7\u9706\u7d93\u5178', '\u6bcf\u7b2c 10 \u6b21\u653b\u64ca ×5'] },
    berserker: { horn: ['\u72c2\u568e', '\u865f\u89d2\u97ff\u8d77\u6642 HP \u6263\u5230 30%\uff0c15 \u79d2\u50b7\u5bb3 ×1.5\u3001\u5438\u8840 10%'], light: ['\u7015\u6b7b\u4e4b\u5149', 'HP \u4f4e\u65bc 20% \u6642\u53d7\u5230\u7684\u6cbb\u7642 ×3\u3001\u50b7\u5bb3\u7684 50% \u56de\u6210 HP'], ember: ['\u71c3\u8840', '\u6c92\u6eff\u8840\u6642\u6bcf\u79d2\u6263 1% HP\uff0c\u63db\u50b7\u5bb3 +3%\uff08\u6700\u591a +60%\uff09'], ink: ['\u9ed1\u8840', '\u88ab\u6253\u4e2d\u6642\u5468\u570d 4 \u96bb\u53d7\u5230\u9019\u6b21\u50b7\u5bb3\u7684 50% \u4e26\u4e2d\u58a8\u6c41'], sea: ['\u8840\u6f6e', '\u6253\u5012\u602a\u56de 5% HP\uff0c\u9023\u7e8c 10 \u96bb\u6642\u5168\u968a\u56de 30%'], hardin: ['\u72c2\u6230\u58eb\u4e4b\u66f8', '\u9019\u5834\u6230\u9b25 HP \u6700\u4f4e\u5230\u591a\u5c11\uff0c\u50b7\u5bb3\u5c31\u52a0\u591a\u5c11\uff08\u6700\u591a +90%\uff09'] },
    paladin: { horn: ['\u5929\u4f7f\u4e4b\u865f', '\u865f\u89d2\u671f\u9593\u6bcf 3 \u79d2\u4e09\u540d\u5929\u4f7f\u5404\u6cbb\u7642 HP \u6700\u4f4e\u7684\u968a\u53cb 5%\u3001\u6253 150%'], light: ['\u6bb7\u6d77\u85a9\u7684\u6b98\u5149', '\u6bcf\u5c64\u5149\u8755\u50b7\u5bb3 +3%'], ember: ['\u8056\u706b', '\u5c0d\u71c3\u71d2\u4e2d\u7684\u4e0d\u6b7b\u3001\u60e1\u9b54\u518d\u6253 50%\uff1b\u71d2\u6b7b\u7260\u5011\u6642\u5168\u968a\u56de 2% HP'], ink: ['\u8d16\u7f6a', '\u4e2d\u58a8\u6c41\u7684\u6575\u4eba\u88ab\u6253\u5012\u6642\u5168\u968a\u56de 3% HP'], sea: ['\u6d17\u79ae', '\u6bcf 40 \u79d2\u5168\u968a\u6e05\u9664\u6e1b\u76ca\u3001\u4f60 5 \u79d2\u514d\u75ab\u7570\u5e38'], hardin: ['\u8056\u5178', '\u6bcf 7 \u6b21\u6280\u80fd\u5168\u968a\u300c\u795e\u7684\u795d\u798f\u300d10 \u79d2\uff1a\u50b7\u5bb3 +30%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%'] },
    darkknight: { horn: ['\u4ea1\u8005\u865f\u89d2', '\u865f\u89d2\u97ff\u8d77\u6642\uff0c\u6700\u8fd1 10 \u79d2\u6b7b\u6389\u7684\u602a\u5316\u6210\u4ea1\u9748\uff0c\u8ddf\u8457\u4f60\u4e00\u822c\u653b\u64ca 15 \u79d2\uff08\u6bcf\u96bb 30%\uff09'], light: ['\u58ae\u5149', '\u53d7\u5230\u5149\u5c6c\u6027\u3001\u795e\u8056\u7684\u50b7\u5bb3\u6539\u6210\u56de\u8840'], ember: ['\u9ed1\u7130', '\u71c3\u71d2\u4e2d\u7684\u6575\u4eba\u56de\u7684\u8840\u6539\u6210\u50b7\u5bb3'], ink: ['\u6df1\u6df5\u5951\u7d04', '\u6bcf 30 \u79d2\u737b\u796d 10% HP\uff0c10 \u79d2\u5167\u4e00\u822c\u653b\u64ca\u9644\u52a0\u737b\u796d\u91cf ×3'], sea: ['\u6b7b\u6d77', '\u53d7\u5230\u7684\u50b7\u5bb3 \u221220%'], hardin: ['\u9ed1\u9b54\u5c0e\u66f8', '\u8ff4\u907f\u4e00\u6b21\uff0c10 \u79d2\u5167\u5c0d\u90a3\u96bb\u602a\u50b7\u5bb3 +5%\uff08\u6700\u591a +50%\uff09'] },
    runeblade: { horn: ['\u528d\u4e4b\u865f\u4ee4', '\u865f\u89d2\u671f\u9593\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u516d\u628a\u98db\u528d\u4e00\u8d77\u6253\uff08\u5404 30%\uff09'], light: ['\u7b26\u6587\u4e4b\u5149', '\u6bcf 15 \u79d2\u4e0b\u4e00\u6b21\u53d7\u5230\u7684\u50b7\u5bb3\u53cd\u5f48 200%'], ember: ['\u7194\u528d', '\u6280\u80fd\u547d\u4e2d\u7559\u7194\u75d5\uff0c3 \u79d2\u5f8c\u7206\u70b8\uff08\u653b\u64ca\u529b 80%\uff09'], ink: ['\u58a8\u5203', '\u63db\u6b66\u5668\u5c6c\u6027\u6642\u63a5\u4e0b\u4f86 5 \u64ca\u9644\u5e36\u58a8\u6c41'], sea: ['\u6c34\u4e4b\u5203', '\u5c0d\u6709\u5c6c\u6027\u7684\u76ee\u6a19\u50b7\u5bb3 +20%'], hardin: ['\u9b54\u528d\u5178\u7c4d', '\u6bcf\u500b\u653b\u64ca\u9b54\u6cd5\u8b93\u4e00\u822c\u653b\u64ca +1%\uff08\u6700\u591a 40%\uff09\uff1b\u653e\u9b54\u6cd5\u5f8c\u4e0b\u4e00\u6b21\u4e00\u822c\u653b\u64ca\u9644\u5e36\u5b83\u7684 50%'] }
  };
  W.__afkArtRes = { CK: CK, M: M, resList: resList, TXT: TXT, CLS_N: CLS_N, S: S, txt: function (p, art) {
    p = p || P(); if (!p) return []; return resList(p).map(function (x) { var t = TXT[x[0]] && TXT[x[0]][art]; return t ? { cls: CLS_N[x[0]], k: x[1], n: t[0], d: t[1] } : null; }).filter(Boolean);
  } };
})();

}catch(e){try{console.error("[pack] afk-dimarts2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'mobmagic', name: '\u5922\u57df\u93e1\uff0f\u6b21\u5143\u88c2\u7e2b\u7684\u602a\u7269\u653e\u9b54\u6cd5', group: '\u904a\u6232\u73a9\u6cd5', desc: '\u5922\u57df\u93e1\u3001\u6b21\u5143\u88c2\u7e2b\u7684\u602a\u7269\u6bcf 15 \u79d2\u653e\u4e00\u6b21\u9b54\u6cd5\uff08\u4f9d\u7b49\u7d1a 1\uff5e10 \u968e\uff09\uff0c\u4e00\u822c\u653b\u64ca\u591a 30% \u5c6c\u6027\u50b7\u5bb3' });
  if (T && !T.enabled('mobmagic')) return;
  if (typeof DB === 'undefined' || !DB.skills) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };
  var CFG = { every: 150, lvSplit: 50, lvDiv: 10, ele: 0.30, resPer: 0.005, resMax: 0.85 };
  var ELE = ['fire', 'water', 'wind', 'earth'], RESK = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };
  
  var POOL = null;
  var pool = function () {
    if (POOL) return POOL; POOL = {};
    Object.keys(DB.skills).forEach(function (id) { var k = DB.skills[id]; if (!k || k.type !== 'atk' || k.reqM == null || !k.dmgDice || k.procOnly) return; var t = Number(k.tier) || 0; if (t >= 1 && t <= 10) (POOL[t] = POOL[t] || []).push(id); });
    return POOL;
  };
  var scope = function () {
    var p = P(); if (!p || p.classicMode) return false;
    var cur = (typeof mapState !== 'undefined' && mapState.current) || '';
    if (!cur || /^town_/.test(cur) || (DB.towns && DB.towns[cur]) || cur === 'afk_dummy') return false;
    try { if (W.__afkFinalBoss && cur === W.__afkFinalBoss.MAP) return false; } catch (e) {}
    var rift = false; try { rift = !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) {}
    return rift || !!(p.sherineDream && p.sherineMad);
  };
  var foe = function (m) { return !!(m && !m._dead && m.curHp > 0 && !m._isAlly && !m.isAlly && !m._train && m.race !== '\u5efa\u7bc9' && !m.siegeEnemy && !m.pledgeEnemy); };
  var tiersOf = function (m) { if (m.boss) return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; return (Number(m.lv) || 1) < CFG.lvSplit ? [1] : [1, 2, 3]; };
  var bag = function (m) {
    if (m._mmBag && m._mmBag.length) return m._mmBag;
    var P0 = pool(), a = []; tiersOf(m).forEach(function (t) { (P0[t] || []).forEach(function (id) { a.push(id); }); });
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return (m._mmBag = a);
  };
  var mods = function (ent, m) { var k = 1; (W.__afkTakenMods || []).forEach(function (f) { try { var v = Number(f(ent, m)); if (isFinite(v)) k *= v; } catch (e) {} }); return k; };
  var hurt = function (t, dmg) { try { if (W.__afkLore && W.__afkLore.boss) return W.__afkLore.boss.hurt(t, dmg, false); } catch (e) {} return 0; };
  var cast = function (m) {
    var b = bag(m), id = b.shift(); if (!id) return; var k = DB.skills[id], p = P(); if (!k || !p || p.dead) return;
    var avg = k.dmgDice[0] * (k.dmgDice[1] + 1) / 2 + (Number(k.dmgBase) || 0);
    var dmg = avg * (Number(m.lv) || 1) / CFG.lvDiv;
    var mrk = 1; try { mrk = (W.mrMultTaken || W.mrMult)(Number(p.d && p.d.mr) || 0); } catch (e) {}
    dmg = dmg * mrk * mods(p, m);
    var got = hurt(p, dmg);
    try { if (got && typeof logCombat === 'function' && !S().ff) logCombat('<span class="text-purple-300">' + m.n + ' \u65bd\u653e\u300c' + k.n + '\u300d\uff0c\u4f60\u53d7\u5230 ' + Math.floor(got).toLocaleString() + ' \u9ede\u9b54\u6cd5\u50b7\u5bb3\u3002</span>', 'enemy'); } catch (e) {}
  };
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () {
      var t0 = now(), r = oT.apply(this, arguments);
      try {
        var t = now(); if (t === t0 || t % 10 || !scope()) return r;
        ((typeof mapState !== 'undefined' && mapState.mobs) || []).forEach(function (m) {
          if (!foe(m)) return;
          if (!m._mmNext) { m._mmNext = t + Math.floor(Math.random() * CFG.every); return; }
          if (t >= m._mmNext) { m._mmNext = t + CFG.every; cast(m); }
        });
      } catch (e) {}
      return r;
    };
  }
  
  var eleOf = function (m) { if (ELE.indexOf(m.e) >= 0) return m.e; if (!m._mmEle) m._mmEle = ELE[Math.floor(Math.random() * 4)]; return m._mmEle; };
  var resOf = function (x, e) { var d = x === P() ? x.d : (x.d || x); return Number((d && d[RESK[e]]) || x[RESK[e]] || 0); };
  var hookIn = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.incoming !== 'function' || R.__afkMobMagic) return; R.__afkMobMagic = true;
    var o = R.incoming;
    R.incoming = function (target, damage, attacker, opts) {
      var out = o.apply(this, arguments);
      try {
        if (typeof out === 'number' && out > 0 && attacker && foe(attacker) && scope() && !(opts && (/mag/.test(String(opts.kind || opts.type || '')) || opts.origin === 'reflection'))) {
          var p = P(); if (target === p || (p && (p.allies || []).indexOf(target) >= 0)) {
            var e = eleOf(attacker), cut = Math.min(CFG.resMax, Math.max(0, resOf(target, e)) * CFG.resPer);
            var sc = 0; try { sc = W.__afkSeaEleCut ? Number(W.__afkSeaEleCut(target)) || 0 : 0; } catch (e3) {}
            var add = out * CFG.ele * (1 - cut) * (1 - sc); if (add >= 1) out += add;
          }
        }
      } catch (e2) {}
      return out;
    };
  };
  hookIn(); W.addEventListener('load', function () { hookIn(); setTimeout(hookIn, 3000); });
  W.__afkMobMagic = { CFG: CFG, pool: pool, scope: scope };
})();

}catch(e){try{console.error("[pack] afk-mobmagic.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'breakskills', name: '\u7834\u9632\u6280\u80fd\uff1a\u7c89\u788e\u80fd\u91cf\u3001\u6c61\u6fc1\u4e4b\u6c34', group: '\u904a\u6232\u5e73\u8861',
    desc: '\u7c89\u788e\u80fd\u91cf\u6253\u4e2d\u7684\u76ee\u6a19\u9b54\u9632 \u2212150\uff0830 \u79d2\uff09\uff1b\u6c61\u6fc1\u4e4b\u6c34\u7dad\u6301\u671f\u9593\u76ee\u6a19 AC +150\uff1b\u5169\u62db\u90fd\u4e00\u5b9a\u547d\u4e2d' });
  if (T && !T.enabled('breakskills')) return;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { return (typeof state !== 'undefined' && state && state.ticks) || 0; };
  var classic = function () { var p = P(); return !!(p && p.classicMode); };
  var CRUSH = { mr: 150, ticks: 300 }, MUDDY = { ac: 150 };
  W.__afkBreakSkills = { CRUSH: CRUSH, MUDDY: MUDDY };
  try { var c0 = DB.skills.sk_illu_crush; if (c0 && !/\u9b54\u9632 \u2212150/.test(c0.d || '')) c0.d = (c0.d || '') + '\u6253\u4e2d\u7684\u76ee\u6a19\u9b54\u9632 \u2212150\uff0830 \u79d2\uff09\u3002'; } catch (e) {}
  try { var m0 = DB.skills.sk_elf_muddywater; if (m0 && !/AC \+150/.test(m0.d || '')) m0.d = (m0.d || '') + '\u4e00\u5b9a\u547d\u4e2d\uff1b\u72c0\u614b\u7dad\u6301\u671f\u9593\u76ee\u6a19 AC +150\u3002'; } catch (e) {}

  var crushHit = function (t) {
    if (!t || t._dead || !(t.curHp > 0) || classic()) return;
    if (!(t._crushUntil > tk())) { var cut = Math.min(CRUSH.mr, Math.max(0, Number(t.mr) || 0)); t._crushMr = cut; t.mr = (Number(t.mr) || 0) - cut; }
    t._crushUntil = tk() + CRUSH.ticks;
  };
  var tgt = function () { try { return typeof getTarget === 'function' ? getTarget() : null; } catch (e) { return null; } };
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== 'sk_illu_crush') return oCast.apply(this, arguments);
      var p = P(), t = tgt(), mp0 = p ? p.mp : 0, hp0 = t ? t.curHp : 0;
      var r = oCast.apply(this, arguments);
      try { if (p && t && (p.mp < mp0 || t.curHp < hp0)) crushHit(t); } catch (e) {}
      return r;
    };
  }
  if (typeof W.allyCastCrush === 'function') {
    var oAlly = W.allyCastCrush;
    W.allyCastCrush = function (ally, sk) { var t = tgt(), r = oAlly.apply(this, arguments); try { if (r) crushHit(t); } catch (e) {} return r; };
    try { (0, eval)('allyCastCrush = window.allyCastCrush'); } catch (e) {}
  }
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try {
        var t = tk(); if (t % 5) return r;
        ((typeof mapState !== 'undefined' && mapState.mobs) || []).forEach(function (m) {
          if (!m) return;
          if (m._crushMr && !(m._crushUntil > t)) { m.mr = (Number(m.mr) || 0) + m._crushMr; m._crushMr = 0; }
          var mw = !!(m.st && (m.st.muddywater || 0) > 0 && !m._dead);
          if (mw && !m._mwAc && !classic()) { m.ac = (Number(m.ac) || 0) + MUDDY.ac; m._mwAc = true; }
          else if (!mw && m._mwAc) { m.ac = (Number(m.ac) || 0) - MUDDY.ac; m._mwAc = false; }
        });
      } catch (e) {}
      return r;
    };
  }
  try { console.log('[AFK-breakskills] \u5df2\u8f09\u5165\uff1a\u7c89\u788e\u80fd\u91cf\u9b54\u9632 \u2212150\u3001\u6c61\u6fc1\u4e4b\u6c34 AC +150'); } catch (e) {}
})();

}catch(e){try{console.error("[pack] afk-breakskills.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window;
  var LOCK = { npc_afk_riftgate: 1, npc_afk_dimsmith: 1, npc_afk_elena: 1 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var why = function (id) {
    var p = P(), DR = W.__afkDimRift;
    
    if(id==='npc_afk_elena')return !p||p.classicMode?'\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u8056\u8863\u4fee\u7df4\u3002':Math.floor(p.rebirth||0)<2?'\u8981\u5b8c\u6210\u4e8c\u6b21\u8f49\u751f\u3002':'';
    if (!p || !DR || typeof DR.canOpen !== 'function') return '';
    try { return DR.canOpen(p) || ''; } catch (e) { return ''; }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var npcDef = function (id) {
    try { var t = DB.towns || {}; for (var k in t) { var l = (t[k] && t[k].npcs) || []; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; } } catch (e) {}
    return null;
  };
  W.__afkRiftLocked = why;

  
  if (typeof W.interactNPC === 'function') {
    var oI = W.interactNPC;
    W.interactNPC = function (id) {
      var w = LOCK[id] ? why(id) : '';
      if (w) {
        var n = npcDef(id) || { n: '', title: '' };
        var html = '<div class="p-3 text-sm leading-relaxed text-slate-300">'
          + '<div class="font-bold text-slate-400 mb-2">\ud83d\udd12 \u5c1a\u672a\u958b\u653e</div>'
          + '<div>\u9054\u5230\u958b\u653e\u689d\u4ef6\u5f8c\u624d\u80fd\u4f7f\u7528\u3002</div>'
          + '<div class="mt-2 text-amber-300">\u958b\u653e\u689d\u4ef6\uff1a'+(id==='npc_afk_elena'?'\u5b8c\u6210\u4e8c\u6b21\u8f49\u751f\u3002':'\u5b8c\u6210\u4e8c\u6b21\u8f49\u751f\uff0c\u4e26\u6253\u8d0f\u7d42\u7109\u7b2c\u4e09\u968e\u5c64\u3002')+'</div>'
          + '<div class="mt-1 text-slate-400">\u76ee\u524d\uff1a' + esc(w) + '</div>'
          + '<div class="mt-2 text-slate-500 text-xs">\u8a73\u7d30\u5167\u5bb9\u53ef\u4ee5\u5148\u5728\u5c0f\u767e\u79d1\u67e5\u770b\u3002</div></div>';
        if (typeof W.openTownFloatWindow === 'function') { try { W.openTownFloatWindow(n.n, '\u5c1a\u672a\u958b\u653e', function (div) { if (div) div.innerHTML = html; }); return; } catch (e) {} }
        try { var box = document.getElementById('interaction-content'); if (box) box.innerHTML = html; } catch (e) {}
        return;
      }
      return oI.apply(this, arguments);
    };
    try { (0, eval)('interactNPC = window.interactNPC'); } catch (e) {}
  }

  
  if (typeof W.renderTownNPCMap === 'function') {
    var oT = W.renderTownNPCMap;
    W.renderTownNPCMap = function (townId) {
      var r = oT.apply(this, arguments);
      try {
        {
          var names = {};
          ((DB.towns[townId] && DB.towns[townId].npcs) || []).forEach(function (n) { if (LOCK[n.id]&&why(n.id)) names[n.n + '|' + n.title] = why(n.id); });
          document.querySelectorAll('#town-npc-map .town-npc').forEach(function (el) {
            var nm = el.querySelector('.tn-name'), tt = el.querySelector('.tn-title');
            if (nm && names[nm.textContent + '|' + (tt ? tt.textContent : '')]) { el.style.filter = 'grayscale(1)'; el.style.opacity = '.45'; el.title = '\u5c1a\u672a\u958b\u653e\uff1a'+names[nm.textContent + '|' + (tt ? tt.textContent : '')]; if (tt) tt.textContent = '\u5c1a\u672a\u958b\u653e'; }
          });
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('renderTownNPCMap = window.renderTownNPCMap'); } catch (e) {}
  }
})();

}catch(e){try{console.error("[pack] afk-riftlock.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'novel', name: '\u5c0f\u8aaa\u300a\u6b21\u5143\u88c2\u7e2b\u300b', desc: '\u8a2d\u5b9a\u5206\u9801\u300c\ud83d\udd0c \u5916\u639b\u300d\u5217\u591a\u4e00\u500b\u300c\ud83d\udcd6 \u5c0f\u8aaa\u300d\uff1a\u7dda\u4e0a\u95b1\u8b80\u9023\u8f09\u5c0f\u8aaa\uff0c\u8a18\u4f4f\u8b80\u5230\u54ea\u4e00\u7ae0', group: '\u67e5\u8a62\u8207\u8cc7\u8a0a', seal: true });
  if (T && !T.enabled('novel')) return;
  var SRC = 'assets/novel/novel.md?v=1107c', LS = 'afk_novel_pos';
  var el = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var inl = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); };
  var chapters = null, loading = null;

  function load() {
    if (chapters) return Promise.resolve(chapters);
    if (loading) return loading;
    loading = fetch(SRC).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) {
      t = t.replace(/^\ufeff/, '');
      var lines = t.split(/\r?\n/), out = [], cur = null;
      lines.forEach(function (ln, i) {
        if (/^# /.test(ln)) {
          if (i === 0) { cur = { t: '\u7c21\u4ecb', l: [] }; out.push(cur); return; }
          cur = { t: ln.slice(2).trim(), l: [] }; out.push(cur); return;
        }
        if (!cur) { cur = { t: '\u7c21\u4ecb', l: [] }; out.push(cur); }
        cur.l.push(ln);
      });
      chapters = out; return out;
    });
    loading.catch(function () { loading = null; });
    return loading;
  }

  function md(lines) {
    var h = '', para = [], i = 0;
    var flush = function () { if (para.length) { h += '<p>' + para.map(inl).join('<br>') + '</p>'; para = []; } };
    while (i < lines.length) {
      var ln = lines[i];
      if (/^\s*$/.test(ln)) { flush(); i++; continue; }
      if (/^---+\s*$/.test(ln)) { flush(); h += '<hr>'; i++; continue; }
      var m = ln.match(/^(#{2,4}) (.*)$/);
      if (m) { flush(); h += '<h' + (m[1].length + 1) + '>' + inl(m[2]) + '</h' + (m[1].length + 1) + '>'; i++; continue; }
      if (/^>/.test(ln)) {
        flush(); var q = [];
        while (i < lines.length && /^>/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
        h += '<blockquote>' + q.map(function (x) { return x ? inl(x) : ''; }).join('<br>') + '</blockquote>'; continue;
      }
      if (/^\|/.test(ln)) {
        flush(); var rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        h += '<table>' + rows.filter(function (r) { return !/^\|[\s:|-]+\|\s*$/.test(r); }).map(function (r, k) {
          var cells = r.replace(/^\||\|\s*$/g, '').split('|');
          return '<tr>' + cells.map(function (c) { return (k ? '<td>' : '<th>') + inl(c.trim()) + (k ? '</td>' : '</th>'); }).join('') + '</tr>';
        }).join('') + '</table>'; continue;
      }
      if (/^[-*] /.test(ln)) { flush(); var li = []; while (i < lines.length && /^[-*] /.test(lines[i])) { li.push('<li>' + inl(lines[i].slice(2)) + '</li>'); i++; } h += '<ul>' + li.join('') + '</ul>'; continue; }
      para.push(ln); i++;
    }
    flush(); return h;
  }

  function css() {
    if (el('afk-novel-css')) return;
    var s = document.createElement('style'); s.id = 'afk-novel-css';
    s.textContent = '#afk-novel{position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,.92);display:flex;flex-direction:column;color:#e2e8f0}'
      + '#afk-novel .nv-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #334155;background:#0f172a}'
      + '#afk-novel .nv-head b{flex:1;color:#fcd34d;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '#afk-novel button{background:#334155;border:1px solid #475569;color:#e2e8f0;border-radius:8px;padding:6px 10px;font-size:14px}'
      + '#afk-novel select{background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:8px;padding:6px;max-width:46vw;font-size:14px}'
      + '#afk-novel .nv-body{flex:1;overflow-y:auto;padding:16px 18px 40px;max-width:760px;width:100%;margin:0 auto;font-size:17px;line-height:1.95;-webkit-overflow-scrolling:touch}'
      + '#afk-novel .nv-body h1{font-size:22px;color:#fde68a;margin:4px 0 14px;font-weight:bold}'
      + '#afk-novel .nv-body h3,#afk-novel .nv-body h4,#afk-novel .nv-body h5{color:#fcd34d;margin:18px 0 8px;font-weight:bold}'
      + '#afk-novel .nv-body p{margin:0 0 14px;text-indent:2em}'
      + '#afk-novel .nv-body blockquote{border-left:3px solid #a78bfa;padding:4px 12px;color:#c4b5fd;margin:0 0 14px;font-size:15px}'
      + '#afk-novel .nv-body hr{border:0;border-top:1px solid #334155;margin:18px 0}'
      + '#afk-novel .nv-body table{border-collapse:collapse;font-size:14px;line-height:1.5;margin:0 0 14px;width:100%}'
      + '#afk-novel .nv-body td,#afk-novel .nv-body th{border:1px solid #334155;padding:4px 6px;text-align:left;vertical-align:top}'
      + '#afk-novel .nv-foot{display:flex;justify-content:space-between;gap:8px;max-width:760px;margin:10px auto 0}';
    document.head.appendChild(s);
  }

  var pos = function () { try { return JSON.parse(localStorage.getItem(LS)) || { c: 0, y: 0 }; } catch (e) { return { c: 0, y: 0 }; } };
  var savePos = function (c, y) { try { localStorage.setItem(LS, JSON.stringify({ c: c, y: y })); } catch (e) {} };

  function show(ci, y) {
    var box = el('afk-novel'); if (!box || !chapters) return;
    ci = Math.max(0, Math.min(chapters.length - 1, ci | 0));
    var ch = chapters[ci], body = box.querySelector('.nv-body');
    box.querySelector('select').value = String(ci);
    body.innerHTML = '<h1>' + esc(ch.t) + '</h1>' + md(ch.l)
      + '<div class="nv-foot">' + (ci > 0 ? '<button type="button" data-nv="prev">\u25c0 \u4e0a\u4e00\u7ae0</button>' : '<span></span>')
      + (ci < chapters.length - 1 ? '<button type="button" data-nv="next">\u4e0b\u4e00\u7ae0 \u25b6</button>' : '<span>\uff08\u5168\u66f8\u5b8c\uff09</span>') + '</div>';
    body.scrollTop = y || 0; box.dataset.ci = ci; savePos(ci, y || 0);
  }

  function open() {
    css();
    var box = el('afk-novel');
    if (!box) {
      box = document.createElement('div'); box.id = 'afk-novel';
      box.innerHTML = '<div class="nv-head"><b>\ud83d\udcd6 \u653e\u7f6e\u5929\u5802 - \u6b21\u5143\u88c2\u7e2b</b><select aria-label="\u7ae0\u7bc0"></select><button type="button" data-nv="close" aria-label="\u95dc\u9589">\u2715</button></div><div class="nv-body">\u8b80\u53d6\u4e2d\u2026</div>';
      document.body.appendChild(box);
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-nv]'); if (!b) return;
        var a = b.getAttribute('data-nv'), ci = +box.dataset.ci || 0;
        if (a === 'close') close(); else if (a === 'prev') show(ci - 1, 0); else if (a === 'next') show(ci + 1, 0);
      });
      box.querySelector('select').addEventListener('change', function (e) { show(+e.target.value, 0); });
      var t = 0; box.querySelector('.nv-body').addEventListener('scroll', function (e) { clearTimeout(t); var y = e.target.scrollTop; t = setTimeout(function () { savePos(+box.dataset.ci || 0, y); }, 300); });
    }
    box.style.display = 'flex';
    load().then(function (cs) {
      var sel = box.querySelector('select');
      if (!sel.options.length) sel.innerHTML = cs.map(function (c, i) { return '<option value="' + i + '">' + esc(c.t) + '</option>'; }).join('');
      var p = pos(); show(p.c, p.y);
    }).catch(function () { box.querySelector('.nv-body').textContent = '\u5c0f\u8aaa\u8b80\u53d6\u5931\u6557\uff0c\u8acb\u78ba\u8a8d\u7db2\u8def\u5f8c\u518d\u8a66\u4e00\u6b21\u3002'; });
  }
  function close() { var b = el('afk-novel'); if (b) b.style.display = 'none'; }

  var tries = 0;
  function injectNav() {
    if (!el('tab-automation')) return false;
    if (el('m-afk-nav-novel')) return true;
    var row = el('m-afk-navrow');
    if (!row) {
      row = document.createElement('div'); row.id = 'm-afk-navrow'; row.className = 'bg-slate-800 p-3 rounded-lg border border-slate-700';
      row.innerHTML = '<div class="text-sm text-amber-400 mb-2 border-b border-slate-700 pb-1 font-bold">\ud83d\udd0c \u5916\u639b</div><div id="m-afk-navrow-btns" style="display:flex;gap:8px;flex-wrap:wrap;"></div>';
      el('tab-automation').appendChild(row);
    }
    var b = document.createElement('button');
    b.id = 'm-afk-nav-novel'; b.type = 'button';
    b.className = 'btn py-2 text-sm bg-slate-700 hover:bg-slate-600 border-slate-500';
    b.style.width = '100%'; b.style.marginTop = '8px';
    b.textContent = '\ud83d\udcd6 \u5c0f\u8aaa\u300a\u6b21\u5143\u88c2\u7e2b\u300b';
    b.addEventListener('click', open);
    var gh = el('m-afk-nav-gamehall');
    if (gh && gh.parentNode === row) row.insertBefore(b, gh); else row.appendChild(b);
    return true;
  }
  (function tryNav() { if (injectNav() && tries > 6) return; if (++tries < 40) setTimeout(tryNav, 500); })();
  W.__afkNovel = { open: open, close: close, load: load };
})();

}catch(e){try{console.error("[pack] afk-novel.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
