

(function () {
  'use strict';
  var W = window; if (typeof DB === 'undefined' || !DB.items) return;
  var API = '', KEY = 'afk_wbs_cache', MODES = { solo: 1, team: 1, raid: 1 };
  var MODE_N = { solo: '\u4e16\u754c\u738b\u55ae\u4eba', team: '\u4e16\u754c\u738b', raid: '\u591a\u4eba\u8a0e\u4f10' };
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };

  
  var K0 = { solo: 500 / 60, team: 5, raid: 25 };   
  var cache = { stages: { solo: 1, team: 1, raid: 1 }, k: {}, at: 0 };
  try { var c0 = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c0 && c0.stages) cache = c0; } catch (e) {}
  var clamp = function (n) { n = Math.floor(Number(n) || 1); return Math.max(1, Math.min(5, n)); };
  var keep = function (st, k) { if (!st) return; cache.k = cache.k || {}; Object.keys(MODES).forEach(function (m) { if (st[m]) cache.stages[m] = clamp(st[m]); if (k && Number(k[m]) >= 1) cache.k[m] = Number(k[m]); }); cache.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {} };
  
  var legacyHp = function (mode, s) { s = clamp(s); if (mode === 'solo') return Math.pow(1.5, s - 1); return s === 1 ? 1 : s <= 4 ? 3 : 20; };
  var stageOfK = function (mode, k) { k = Number(k) || 1; if (mode === 'solo') return clamp(1 + Math.floor(Math.log(k) / Math.log(1.5) + 1e-9)); return k >= 20 ? 5 : k >= 10 ? 4 : k >= 5 ? 3 : k >= 3 ? 2 : 1; };
  var kOf = function (mode) {
    if (LOCAL && W.__wbsTestK && W.__wbsTestK[mode]) return Math.max(1, Number(W.__wbsTestK[mode]));   
    var k = cache.k && Number(cache.k[mode]);
    return k >= 1 ? k : K0[mode] || 1;
  };
  
  var OPEN = [0, Date.parse('2027-01-08T00:00:00+08:00'), Date.parse('2027-02-18T00:00:00+08:00'), Date.parse('2027-03-28T00:00:00+08:00'), Date.parse('2027-05-08T00:00:00+08:00')];
  var openMax = function () { var t = Date.now(), n = 1; for (var i = 1; i < OPEN.length; i++) if (t >= OPEN[i]) n = i + 1; return n; };
  var openText = function () { var n = openMax(); if (n >= 5) return ''; var d = new Date(OPEN[n]); return '\u7b2c ' + (n + 1) + ' \u968e ' + (d.getMonth() + 1) + '/' + d.getDate() + ' \u958b\u653e'; };
  var get = function (mode) {
    if (LOCAL && W.__wbsTest && W.__wbsTest[mode]) return clamp(W.__wbsTest[mode]);   
    return openMax();   
  };
  
  
  var PH = [0, 0.1, 0.3, 1, 3, 10, 30], PH_PCT = [0, 30, 60, 100, 150, 200, 300], PH_MAX = 7;
  var phaseOf = function (dmg, p4) { dmg = Number(dmg) || 0; p4 = Number(p4) || 0; if (!(p4 > 0)) return 1; var n = 1; for (var i = 1; i < PH.length; i++) if (dmg >= p4 * PH[i] * (1 - 1e-9)) n = i + 1; return n; };
  var phasePct = function (ph) { return PH_PCT[Math.max(1, Math.min(PH_MAX, Math.floor(Number(ph) || 1))) - 1]; };
  var pctOf = function (dmg, p4) { return phasePct(phaseOf(dmg, p4)); };
  var nextAt = function (ph, p4) { ph = Math.max(1, Math.min(PH_MAX, ph)); return ph >= PH_MAX ? null : p4 * PH[ph]; };   
  var phAtk = function (ph) { return 1 + 0.2 * (Math.max(1, ph) - 1); };   
  var phCd = function (ph) { ph = Math.max(1, ph); return Math.pow(0.9, ph - 1) * (ph >= PH_MAX ? 0.5 : 1); };   
  var busy = false;
  var refresh = function () {
    if (busy) return; busy = true;
    try { fetch(API + '/stage').then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) keep(j.stages, j.k); }).catch(function () {}).then(function () { busy = false; }); } catch (e) { busy = false; }
  };
  if (!W.__afkOnlineClosed) { refresh(); setInterval(refresh, 10 * 60000); }   
  var uidOf = function () { try { var k = 'afk_wbr_uid', v = localStorage.getItem(k); if (!v || !/^[a-z0-9]{16,40}$/.test(v)) { v = ''; var a = new Uint8Array(12); crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) v += ('0' + a[i].toString(16)).slice(-2); localStorage.setItem(k, v); } return v; } catch (e) { return ''; } };
  
  var report = function (mode, pct, stage, k) {
    if (W.__afkOnlineClosed || !MODES[mode] || !(pct > 0) || LOCAL || !uidOf()) return;
    var p = P(), before = get(mode), kb = kOf(mode);
    try {
      fetch(API + '/stage/report', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: uidOf(), hb: (function () { try { return (JSON.parse(localStorage.getItem('afk_hb_id') || 'null') || {}).uid || ''; } catch (x) { return ''; } })(), hbt: (function () { try { return (JSON.parse(localStorage.getItem('afk_hb_id') || 'null') || {}).token || ''; } catch (x) { return ''; } })(),     name: (p && p.name) || '', mode: mode, pct: Math.min(100000, Math.floor(pct * 10) / 10), stage: clamp(stage), k: Math.max(1, Number(k) || kb) }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.ok) return; keep(j.stages, j.k);
        }).catch(function () {});
    } catch (e) {}
  };

  
  var fmtK = function (k) { k = Number(k) || 1; return k >= 100 ? String(Math.round(k)) : String(+k.toFixed(k >= 10 ? 1 : 2)); };
  
  var hp = function (mode) { return kOf(mode); };
  var sup = function () { return 1; };
  var rewardMul = function (s) { return 1 + 0.5 * (clamp(s) - 1); };   
  var matMul = function (s) { return [1, 1.5, 2, 2.5, 3][clamp(s) - 1]; };   
  var boxes = function (s, pct) {
    s = clamp(s); if (s < 2) return 0;
    var n = (pct >= 150 ? 1 : 0) + (pct >= 200 ? 1 : 0) + (pct >= 300 ? 1 : 0);
    if (s >= 3 && pct >= 30) n++;
    return n;
  };
  var rule = function (mode, s) {
    s = clamp(s);
    if (mode === 'solo') return s === 1 ? '\u734e\u52f5\u7167\u539f\u672c' : '\u734e\u52f5 ×' + rewardMul(s);
    return ['\u734e\u52f5\u7167\u539f\u672c', '150%\uff0f200%\uff0f300% \u5404\u591a 1 \u500b\u6750\u6599\u7bb1', '30% \u8d77\u518d\u591a 1 \u500b\u6750\u6599\u7bb1', '\u6750\u6599\u7bb1\u6539\u6210\u81ea\u9078\u7bb1', '100% \u8d77\u7d66\u7576\u5929\u90a3\u96bb\u738b\u7684\u4e16\u754c\u738b\u907a\u7269\uff0c300% \u7d66 +5 \u7684'][s - 1];
  };

  
  var L = W.__afkLore, ICON = 'world/art/wb/icons/mat_box_rift.png';
  var add = function (id, def) { if (!DB.items[id]) DB.items[id] = Object.assign({ type: 'misc', p: 0, gachaWeight: 0, weight: 0, img: ICON }, def); };
  var BOX = 'afk_wbs_box', PICK = 'afk_wbs_pick', RELIC = 'afk_wbs_relic', RELIC5 = 'afk_wbs_relic5', SOUL = 'afk_wb_soul', BLOOD = 'afk_blood_dia';
  var BOX_SOUL = 50, BOX_BLOOD = 250000;
  add(BOX, { n: '\u4e16\u754c\u738b\u907a\u7269\u6750\u6599\u7bb1', c: 'text-fuchsia-300', eff: 'afk_wbs_box', d: '\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u5347\u968e\u4e4b\u5f8c\u7684\u984d\u5916\u734e\u52f5\u3002\u6253\u958b\u5f97\u5230\u96a8\u6a5f\u4e00\u7a2e\u9b42\u6676 ×5\u3001\u8840\u9f8d\u947d ' + BOX_BLOOD.toLocaleString() + '\uff08\u4e16\u754c\u738b\u907a\u7269\u5347\u7d1a\u7528\uff09\u3002' });
  try { DB.items[BOX].d = '\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u5347\u968e\u4e4b\u5f8c\u7684\u984d\u5916\u734e\u52f5\u3002\u6253\u958b\u5f97\u5230\u96a8\u6a5f\u4e00\u7a2e\u9b42\u6676 ×5\u3001\u8840\u9f8d\u947d ' + BOX_BLOOD.toLocaleString() + '\uff08\u4e16\u754c\u738b\u907a\u7269\u5347\u7d1a\u7528\uff09\u3002'; } catch (e) {}   
  add(PICK, { img: 'world/art/wb/icons/mat_box_dream.png', n: '\u4e16\u754c\u738b\u81ea\u9078\u6750\u6599\u7bb1', c: 'text-fuchsia-200', eff: 'afk_wbs_pick', d: '\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u7b2c 4 \u968e\u4ee5\u5f8c\u7684\u734e\u52f5\u3002\u6253\u958b\u6642\u5f9e\u6e05\u55ae\u88e1\u9078\u4e00\u6a23\uff1a\u7576\u5929\u90a3\u96bb\u738b\u7684\u9b42\u6676\u3001\u9b44\u9b42\uff0c\u6216\u662f\u96e3\u53d6\u5f97\u7684\u5f37\u5316\u6750\u6599\u3002' });
  add(RELIC, { img: 'world/art/wb/icons/afk_wb_bag.png', n: '\u81ea\u9078\u4e16\u754c\u738b\u907a\u7269', c: 'text-fuchsia-300', eff: 'afk_wbs_relic', d: '\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u7b2c 5 \u968e\u7684\u734e\u52f5\u3002\u6253\u958b\u6642\u5f9e 16 \u628a\u4e16\u754c\u738b\u907a\u7269\u88e1\u9078\u4e00\u628a\uff08+0\uff09\u3002' });
  add(RELIC5, { img: 'world/art/wb/icons/afk_wb_bag.png', n: '\u81ea\u9078 +5 \u4e16\u754c\u738b\u907a\u7269', c: 'text-fuchsia-200', eff: 'afk_wbs_relic5', d: '\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u7b2c 5 \u968e\u6253\u5230 300% \u7684\u734e\u52f5\u3002\u6253\u958b\u6642\u5f9e 16 \u628a\u4e16\u754c\u738b\u907a\u7269\u88e1\u9078\u4e00\u628a\uff0c\u76f4\u63a5\u662f +5\u3002' });
  
  var PICKS = [[SOUL, 100], ['afk_alien_dust', 5], ['afk_time_mirror', 1], ['afk_dim_essence', 3], ['afk_dim_stardust', 3], ['afk_rd_dfrag', 3], ['afk_rd_pick', 1],
    ['afk_myth_codex', 1], ['afk_legend_codex', 2], ['afk_rd_sand', 10], ['afk_rd_mirror', 5], ['afk_rd_eclipse', 1], ['afk_merge_dust', 5], ['afk_dimlib_stone', 3]];
  
  var BIND = { afk_paragon_potion: 'afk_paragon_potion_b', afk_pet_pack: 'afk_pet_pack_b' };
  var defBound = function () {
    Object.keys(BIND).forEach(function (src) {
      var d = DB.items[src], id = BIND[src]; if (!d || DB.items[id]) return;
      DB.items[id] = Object.assign({}, d, { n: d.n + '\uff08\u7d81\u5b9a\uff09', noTrade: true, noSell: true, gachaWeight: 0, d: String(d.d || '') + '\n\u4e16\u754c\u738b\u55ae\u4eba\u6311\u6230\u76f4\u63a5\u62ff\u5230\u7684\u7d81\u5b9a\u7248\uff1a\u4e0d\u80fd\u5b58\u5009\u5eab\u3001\u4e0d\u80fd\u4ea4\u6613\uff0c\u6548\u679c\u76f8\u540c\u3002' });
      try { if (typeof WH_NO_STORE !== 'undefined' && WH_NO_STORE.indexOf(id) < 0) WH_NO_STORE.push(id); } catch (e) {}
    });
  };
  defBound(); W.addEventListener('load', defBound);
  var bound = function (id) { return BIND[id] && DB.items[BIND[id]] ? BIND[id] : id; };

  var give = function (id, n) { if (!(n > 0) || !DB.items[id]) return 0; try { gainItem(id, n, true, true); return n; } catch (e) { return 0; } };
  var take = function (id, n) { try { return !!(W.__afkNpcKit && W.__afkNpcKit.take(id, n)); } catch (e) { return false; } };
  var nameOf = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
  var openBox = function () {
    if (!take(BOX, 1)) return '\u8eab\u4e0a\u6c92\u6709\u4e16\u754c\u738b\u907a\u7269\u6750\u6599\u7bb1';
    var MM = W.__afkWbMonth, sid = MM ? MM.soulId(MM.randSoul()) : SOUL, sn = MM ? 5 : BOX_SOUL;
    give(sid, sn); give(BLOOD, BOX_BLOOD);
    sys('<span class="text-fuchsia-300">\u6253\u958b\u4e16\u754c\u738b\u907a\u7269\u6750\u6599\u7bb1\uff1a' + esc(nameOf(sid)) + ' ×' + sn + '\u3001\u8840\u9f8d\u947d ×' + BOX_BLOOD.toLocaleString() + '\u3002</span>');
    try { saveGame(); } catch (e) {} return '';
  };
  var newRelic = function (id, lv) {
    var p = P(); if (!p || !DB.items[id]) return false;
    try { if (typeof registerEquipObtained === 'function') registerEquipObtained(id); } catch (e) {}
    try { if (typeof registerRelicObtained === 'function') registerRelicObtained(id); } catch (e) {}
    if (!lv) { give(id, 1); return true; }
    p.inv.push({ id: id, uid: uid(), cnt: 1, en: 0, bless: false, anc: false, attr: false, seteff: false, lock: false, junk: false, wbLv: lv });   
    return true;
  };
  
  var chooser = function (title, rows) {
    try { var old = document.getElementById('afk-wbs-pick'); if (old) old.remove(); } catch (e) {}
    var ov = document.createElement('div'); ov.id = 'afk-wbs-pick';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:12px';
    ov.innerHTML = '<div style="background:#0f172a;border:1px solid #a21caf;border-radius:10px;max-width:420px;width:100%;max-height:82vh;overflow:auto;padding:12px;color:#e2e8f0;font-size:14px">'
      + '<div style="font-weight:bold;color:#f0abfc;margin-bottom:8px">' + esc(title) + '</div>'
      + rows.map(function (r, i) { return '<button type="button" data-i="' + i + '" class="btn" style="display:block;width:100%;text-align:left;margin:4px 0;padding:6px 10px;white-space:normal">' + esc(r.label) + '</button>'; }).join('')
      + '<button type="button" data-x="1" class="btn" style="display:block;width:100%;margin-top:8px;padding:6px 10px;opacity:.8">\u53d6\u6d88</button></div>';
    ov.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (ev.target === ov || (b && b.dataset.x)) { ov.remove(); return; }
      if (!b || b.dataset.i == null) return; var r = rows[Number(b.dataset.i)]; ov.remove();
      var w = r && r.act(); if (w) sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>');
      try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    });
    document.body.appendChild(ov);
  };
  var openPick = function () {
    var MM = W.__afkWbMonth, list = PICKS.slice(); if (MM) list.unshift([MM.soulId(MM.slotOf()), 3]);   
    var rows = list.filter(function (x) { return DB.items[x[0]]; }).map(function (x) {
      return { label: nameOf(x[0]) + ' ×' + x[1], act: function () { if (!take(PICK, 1)) return '\u8eab\u4e0a\u6c92\u6709\u4e16\u754c\u738b\u81ea\u9078\u6750\u6599\u7bb1'; give(x[0], x[1]); sys('<span class="text-fuchsia-300">\u6253\u958b\u4e16\u754c\u738b\u81ea\u9078\u6750\u6599\u7bb1\uff1a' + esc(nameOf(x[0])) + ' ×' + x[1] + '\u3002</span>'); return ''; } };
    });
    chooser('\u4e16\u754c\u738b\u81ea\u9078\u6750\u6599\u7bb1\uff1a\u9078\u4e00\u6a23', rows);
  };
  var openRelic = function (plus5) {
    var R = W.__afkWbRelic, list = (R && R.rows) || [];
    if (!list.length) return '\u4e16\u754c\u738b\u907a\u7269\u9084\u6c92\u6709\u6e96\u5099\u597d';
    var src = plus5 ? RELIC5 : RELIC;
    chooser(plus5 ? '\u81ea\u9078 +5 \u4e16\u754c\u738b\u907a\u7269\uff1a\u9078\u4e00\u628a' : '\u81ea\u9078\u4e16\u754c\u738b\u907a\u7269\uff1a\u9078\u4e00\u628a', list.map(function (r) {
      return { label: nameOf(r.id) + (plus5 ? '\uff08+5\uff09' : ''), act: function () { if (!take(src, 1)) return '\u8eab\u4e0a\u6c92\u6709' + nameOf(src); var wbPre = null; try { if (W.__afkWbSrc) wbPre = W.__afkWbSrc.pre(r.id); } catch (e) {} newRelic(r.id, plus5 ? 5 : 0); try { if (wbPre) W.__afkWbSrc.post(wbPre, 's'); } catch (e) {} sys('<span class="font-bold text-fuchsia-300">\u5f97\u5230 ' + esc(nameOf(r.id)) + (plus5 ? ' +5' : '') + '\uff01</span>'); try { calcStats(); } catch (e) {} return ''; } };
    }));
    return '';
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid0) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid0; }), d = it && DB.items[it.id], w = null;
      if (d && d.eff === 'afk_wbs_box') w = openBox();
      else if (d && d.eff === 'afk_wbs_pick') { if (!it.lock) openPick(); w = ''; }
      else if (d && d.eff === 'afk_wbs_relic') w = openRelic(false);
      else if (d && d.eff === 'afk_wbs_relic5') w = openRelic(true);
      if (w == null) return oUse.apply(this, arguments);
      if (w) sys('<span class="text-rose-300">' + esc(w) + '\u3002</span>');
      try { if (typeof closeModal === 'function') closeModal(); } catch (e) {}
    };
    Object.keys(oUse).forEach(function (k) { if (!(k in W.useItem)) W.useItem[k] = oUse[k]; });
    try { (0, eval)('useItem = window.useItem'); } catch (e) {}
  }

  
  
  var dayRelic = function (slot) { var R = W.__afkWbRelic, l = R && R.todayRows ? R.todayRows(slot) : []; return l.length ? l[Math.floor(Math.random() * l.length)].id : null; };
  var stageRewards = function (s, pct, slot) {
    var out = [], n = boxes(s, pct), id = clamp(s) >= 4 ? PICK : BOX;
    if (give(id, n)) out.push(nameOf(id) + ' ×' + n);
    if (clamp(s) >= 5) {
      if (pct >= 300) { var r5 = dayRelic(slot); if (r5 && newRelic(r5, 5)) out.push(nameOf(r5) + ' +5'); }
      else { var r = pct >= 200 ? 3 : pct >= 150 ? 2 : pct >= 100 ? 1 : 0; for (var i = 0; i < r; i++) { var r0 = dayRelic(slot); if (r0 && newRelic(r0, 0)) out.push(nameOf(r0)); } }
    }
    return out;
  };
  var stageLine = function (mode) { var s = get(mode), o = openText(); return '\u734e\u52f5\u7b2c ' + s + ' \u968e\uff08' + rule(mode, s) + (o ? '\uff1b' + o : '') + '\uff09'; };

  W.__afkWbStage = { PH: PH, PH_PCT: PH_PCT, PH_MAX: PH_MAX, phaseOf: phaseOf, phasePct: phasePct, pctOf: pctOf, nextAt: nextAt, phAtk: phAtk, phCd: phCd, get: get, k: kOf, kOf: kOf, stageOfK: stageOfK, openMax: openMax, OPEN: OPEN, legacyHp: legacyHp, fmtK: fmtK, CAP_PCT: 300, refresh: refresh, report: report, hp: hp, sup: sup, rewardMul: rewardMul, matMul: matMul, boxes: boxes, rule: rule, stageRewards: stageRewards, stageLine: stageLine, bound: bound, BIND: BIND, PICKS: PICKS, BOX: BOX, PICK: PICK, RELIC: RELIC, RELIC5: RELIC5, openPick: openPick, openRelic: openRelic };
  try { console.log('[AFK-wbstage] \u5df2\u8f09\u5165\uff1a\u4e16\u754c\u738b\u3001\u591a\u4eba\u8a0e\u4f10\u52d5\u614b\u968e\u6bb5'); } catch (e) {}
})();
