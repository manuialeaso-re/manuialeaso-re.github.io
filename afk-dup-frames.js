

(function () {
  'use strict';
  var W = window, M = W.AFK_DUP_FRAMES || { F: [], D: {} }, WEBP = !!(W.AFK_WEBP_FRAMES && W.AFK_WEBP_FRAMES.on);
  if (typeof HTMLImageElement === 'undefined') return;
  var F = M.F, D = M.D, fIdx = null, cache = Object.create(null), hits = 0;
  var folderMap = function (dir) {
    if (!fIdx) { fIdx = Object.create(null); for (var i = 0; i < F.length; i++) fIdx[F[i]] = i; }
    var i2 = fIdx[dir]; if (i2 === undefined) return null;
    var m = cache[i2];
    if (!m) {
      m = cache[i2] = Object.create(null);
      var s = D[i2]; if (s) s.split(';').forEach(function (e) { var k = e.indexOf('>'); m[e.slice(0, k)] = e.slice(k + 1); });
    }
    return m;
  };
  var RE_TREE = /(?:^|\/)(assets\/(?:anim|classanim|morphanim)\/|art-v3\/frames\/)/;
  
  var RE_WEBP = /_[1-9]\d*\.png(?=[?#]|$)/;
  var toWebp = function (v) {
    if (!WEBP || typeof v !== 'string' || !RE_WEBP.test(v)) return v;
    try { var mb = W.LineageMedia && W.LineageMedia.mediaBase; if (mb && v.indexOf(mb) === 0) return v; } catch (e) {}   
    var p = v; try { if (v.indexOf('%') >= 0) p = decodeURIComponent(v); } catch (e) {}
    if (!RE_TREE.test(p)) return v;
    var out = v.replace(RE_WEBP, function (x) { return x.slice(0, -4) + '.webp'; });
    return webpMiss[out] ? v : out;   
  };
  var webpMiss = Object.create(null), webpMissN = 0;
  
  
  
  var SH = W.AFK_ANIM_SHEETS && W.AFK_ANIM_SHEETS.on && W.AFK_ANIM_SHEETS.data ? W.AFK_ANIM_SHEETS.data : null;
  var shIdx = null, shState = Object.create(null);
  var hold = new Map(), cellOwners = new Map(), desired = new WeakMap(), waitForCell = {};
  var canRelease = typeof WeakRef === 'function' && typeof FinalizationRegistry === 'function';
  var release = canRelease && new FinalizationRegistry(function (entry) {
    entry.urls.forEach(function (url) { cellOwners.delete(url);URL.revokeObjectURL(url); });
    if (shState[entry.key] === entry.ref) delete shState[entry.key];
  });
  var workerUrl = new URL('world/sheet-worker.js', document.currentScript.src).href;
  var worker, workerId = 0, jobs = new Map();
  function splitInWorker(url, group, finish) {
    if (worker === false || typeof Worker !== 'function' || typeof OffscreenCanvas !== 'function') return false;
    try {
      if (!worker) {
        worker = new Worker(workerUrl);
        worker.onmessage = function (ev) {
          var complete = jobs.get(ev.data.id);
          jobs.delete(ev.data.id);
          if (complete) complete(ev.data.blobs);
        };
        worker.onerror = function () {
          worker.terminate(); worker = false;
          var retry = Array.from(jobs.values()); jobs.clear(); retry.forEach(function (fn) { fn(); });
        };
      }
      var id=++workerId;
      jobs.set(id, finish); worker.postMessage({id:id,url:new URL(url,document.baseURI).href,group:group});
      return true;
    } catch (_) { jobs.delete(id); return false; }
  }
  function sourceURL(value) {
    if(typeof value!=='string'||!value.startsWith('blob:'))return value;
    var pos=value.indexOf('#giran-frame=');
    if(pos===-1)return value;
    var path=value.slice(pos+13);
    return /^(assets\/(anim|classanim|morphanim)\/|art-v3\/frames\/)/.test(path)?new URL(path,document.baseURI).href:value;
  }
  W.__afkFrameSource=sourceURL;
  var shGroup = function (dir, act) {
    if (!shIdx) { shIdx = Object.create(null); var D0 = SH.d, G = SH.g; for (var i = 0; i < G.length; i++) shIdx[D0[G[i][0]] + '/' + G[i][1]] = G[i]; }
    return shIdx[dir + '/' + act] || null;
  };
  var origSet = null;   
  var shLoad = function (key, g, head, enc) {
    var st = canRelease ? shState[key]?.deref() : shState[key];
    if (st) return st;
    st = { cells: [], wait: Object.create(null), ok: false };
    if(canRelease){
      var ref=shState[key]=new WeakRef(st);
      release.register(st,{key:key,ref:ref,urls:st.cells});
      hold.set(key,st);
      if(hold.size>192)hold.delete(hold.keys().next().value); 
    } else shState[key]=st;
    var dir = key.slice(0, key.lastIndexOf('/')), act = g[1];
    var url = dir + '/' + act + '.sheet.webp'; if (enc) url = url.split('/').map(encodeURIComponent).join('/');
    var apply = function(failed) {
      st.ok=!failed;st.bad=failed;
      st.cells.forEach(function(url){if(url)cellOwners.set(url,shState[key]);});
      for(var n in st.wait) {
        var cu=frameURL(st,g,+n,dir,act);
        st.wait[n].forEach(function(img){
          var request=desired.get(img);
          if(!request||request.st!==st||request.n!==+n)return;
          desired.delete(img);
          origSet.call(img,cu||toWebp(dupMap(request.url)));
        });
      }
      st.wait=null;
    };
    var onMain = function(){
    var im = new Image();
    im.onload = function () {
      var cols = g[3], cw = g[4], ch = g[5], sizes = g[7] || null, nCells = 0, c = g[6], k;
      if (c && c.length) { for (k = 0; k < c.length; k++) if (c[k] + 1 > nCells) nCells = c[k] + 1; } else nCells = g[2];
      var left = nCells;
      for (k = 0; k < nCells; k++) (function (i) {
        var w = sizes ? sizes[i][0] : cw, h = sizes ? sizes[i][1] : ch;
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(im, (i % cols) * cw, Math.floor(i / cols) * ch, w, h, 0, 0, w, h);
        cv.toBlob(function (bl) {
          st.cells[i] = bl ? URL.createObjectURL(bl) : '';
          cv.width=cv.height=0;
          if (--left === 0) apply(false);
        }, 'image/png');
      })(k);
    };
    im.onerror = function () { apply(true); };
    try { if (origSet) origSet.call(im, (head || '') + url); else im.src = (head || '') + url; } catch (e) {}
    };
    if(!splitInWorker((head || '') + url,g,function(blobs){
      if(!blobs){onMain();return;}
      blobs.forEach(function(bl){st.cells.push(URL.createObjectURL(bl));}); apply(false);
    }))onMain();
    return st;
  };
  var cellOf = function (g, n) { var c = g[6]; return c && c.length ? c[n - 1] : n - 1; };
  function frameURL(st,g,n,dir,act) {
    var cell=st.cells[cellOf(g,n)];
    return cell?cell+'#giran-frame='+encodeURI(dir+'/'+act+'_'+n+'.png'):'';
  }
  
  
  
  
  function keep(frame, u) {
    if (frame._u !== u) { frame._u = u; frame._im = new Image(); origSet.call(frame._im, u); frame._im.__giranSheet = desiredOwner(u); }
    return u;
  }
  function desiredOwner(u) { var ref = cellOwners.get(u.slice(0, u.indexOf('#'))); return ref && (canRelease ? ref.deref() : ref) || null; }
  W.__afkSheetFrameSources = function (first, count) {
    if (!SH || count < 2) return null;
    var absolute = new URL(first, document.baseURI);
    var rel = decodeURIComponent(absolute.pathname), tree = RE_TREE.exec(rel);
    if (!tree || !rel.endsWith('_0.png')) return null;
    rel = rel.slice(tree.index + (tree[0][0] === '/' ? 1 : 0));
    var slash = rel.lastIndexOf('/'), dir = rel.slice(0, slash), act = rel.slice(slash + 1, -6);
    var group = shGroup(dir, act);
    if (!group || group[2] !== count - 1 || group[6]?.some(cell => cell < 0)) return null;
    var key = dir + '/' + act, firstURL = absolute.href;
    return Array.from({length:count}, function (_, n) {
      var url = n ? firstURL.replace(/_0\.png(?=[?#]|$)/, '_' + n + '.png') : firstURL;
      if (!n) return {src:url};
      
      
      return Object.defineProperty({}, 'src', {get:function () {
        var state = canRelease ? shState[key]?.deref() : shState[key];
        var u = state?.ok ? frameURL(state, group, n, dir, act) : '';
        return u ? keep(this, u) : url;
      }});
    });
  };
  var RE_SH = /^(.*)_([1-9]\d*)$/;
  var sheetMap = function (v, img) {
    if (!SH || typeof v !== 'string' || v.indexOf('.png') < 0 || (v.indexOf('anim') < 0 && v.indexOf('art-v3') < 0)) return null;
    var q = '', qi = v.search(/[?#]/), u = v; if (qi >= 0) { q = v.slice(qi); u = v.slice(0, qi); }
    if (!/_[1-9]\d*\.png$/.test(u)) return null;
    var enc = u.indexOf('%') >= 0, p; try { p = enc ? decodeURIComponent(u) : u; } catch (e) { return null; }
    var m = RE_TREE.exec(p); if (!m) return null;
    var at = m.index + (m[0].charAt(0) === '/' ? 1 : 0), head = p.slice(0, at), rel = p.slice(at);
    var slash = rel.lastIndexOf('/'), dir = rel.slice(0, slash), mm = RE_SH.exec(rel.slice(slash + 1, -4)); if (!mm) return null;
    var g = shGroup(dir, mm[1]); if (!g) return null;
    var n = +mm[2]; if (n > g[2]) return v;   
    var ci = cellOf(g, n); if (ci < 0) return v;
    var st = shLoad(dir + '/' + mm[1], g, enc ? encodeURI(head) : head, enc);
    if(img)img.__giranSheet=st;
    if (st.ok && st.cells[ci]) return frameURL(st,g,n,dir,mm[1]);
    if (st.bad) return v;
    if (img && st.wait) {
      desired.set(img,{st:st,n:n,url:v});
      var wl = st.wait[n] || (st.wait[n] = []); if (wl.indexOf(img) < 0) wl.push(img);
      if(img.__giranProbeFrame)return waitForCell;
    }
    var f0 = dir + '/' + mm[1] + '_0.png'; if (enc) f0 = f0.split('/').map(encodeURIComponent).join('/');
    return (enc ? encodeURI(head) : head) + f0 + q;   
  };
  var map = function (v, img) {
    if(typeof v==='string'&&v.startsWith('blob:')){
      var mark=v.indexOf('#giran-frame='),ref=mark>=0&&cellOwners.get(v.slice(0,mark));
      var owner=ref&&(canRelease?ref.deref():ref);
      if(owner){if(img){desired.delete(img);img.__giranSheet=owner;}return v;}
    }
    v=sourceURL(v);
    if(img){desired.delete(img);if(img.__giranSheet)img.__giranSheet=null;}
    var s = sheetMap(v, img); if (s !== null) return s;
    var d = dupMap(v); if (d !== v) { s = sheetMap(d, img); if (s !== null) return s; }   
    return toWebp(d);
  };
  var dupMap = function (v) {
    if (typeof v !== 'string' || v.length < 12) return v;
    if (v.indexOf('anim') < 0 && v.indexOf('art-v3') < 0) return v;
    if (!/_[1-9]\d*\.png(?:[?#]|$)/.test(v)) return v;   
    var q = '', qi = v.search(/[?#]/); if (qi >= 0) { q = v.slice(qi); v = v.slice(0, qi); }
    var raw = v, enc = v.indexOf('%') >= 0, p;
    try { p = enc ? decodeURIComponent(v) : v; } catch (e) { return raw + q; }
    var m = RE_TREE.exec(p); if (!m) return raw + q;
    var at = m.index + (m[0].charAt(0) === '/' ? 1 : 0), head = p.slice(0, at), rel = p.slice(at);
    var slash = rel.lastIndexOf('/'), dir = rel.slice(0, slash), name = rel.slice(slash + 1, -4);
    var fm = folderMap(dir); if (!fm) return raw + q;
    var t = fm[name]; if (!t) return raw + q;
    var out;
    if (t.charAt(0) === '=') out = dir + '/' + t.slice(1);
    else if (t.indexOf('/') > 0) { var k = t.indexOf('/'); out = F[+t.slice(0, k)] + '/' + t.slice(k + 1); }
    else out = dir + '/' + name.replace(/\d+$/, '') + t;
    out += '.png'; hits++;
    if (enc) out = out.split('/').map(encodeURIComponent).join('/');
    return (enc ? encodeURI(head) : head) + out + q;
  };
  
  var d = null;
  try {
    d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    if (d && d.set && d.configurable) Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true, enumerable: d.enumerable, get: d.get,
      
      set: function (v) { var nv = map(v, this); if(nv===waitForCell)return; if (typeof nv === 'string' && this.complete && this.naturalWidth > 0 && this.getAttribute('src') === nv) return; d.set.call(this, nv); }
    });
  } catch (e) {}
  try { origSet = d && d.set ? d.set : null; } catch (e) {}
  
  try {
    var oSA = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (n, v) {
      if ((n === 'src' || n === 'SRC') && this instanceof HTMLImageElement) {v = map(v, this);if(v===waitForCell)return;}
      return oSA.call(this, n, v);
    };
  } catch (e) {}
  
  
  document.addEventListener('error', function (e) {
    var t = e.target; if (!t || t.tagName !== 'IMG') return;
    var s = t.getAttribute('src');
    if (WEBP && typeof s === 'string' && /_[1-9]\d*\.webp(?=[?#]|$)/.test(s) && !t.__afkPngBack) {
      t.__afkPngBack = true; var back = s.replace(/\.webp(?=[?#]|$)/, '.png');
      if (!webpMiss[s]) { if (++webpMissN > 4000) { webpMiss = Object.create(null); webpMissN = 0; } webpMiss[s] = 1; }
      if (d && d.set) d.set.call(t, back); else t.setAttribute('data-afk', '1');
      return;
    }
    var m2 = map(s); if (m2 && m2 !== s) t.src = m2;
  }, true);
  W.__afkAnimSheets = { on: !!SH, state: function () {
    if(!canRelease)return shState;
    var state=Object.create(null);
    for(var key in shState){var entry=shState[key].deref();if(entry)state[key]=entry;}
    return state;
  } };
  W.__afkDupSrc = map; W.__afkWebpOn = function () { return WEBP; };
  W.__afkDupStats = function () { return { folders: F.length, hits: hits }; };
})();
