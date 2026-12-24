 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dmgfont', name: '\u50b7\u5bb3\u5b57\u9ad4\uff08\u6f58\u6735\u62c9\u9ed1\u5e02\u30fb\u5b57\u9ad4\u8ca9\u8ce3\u6240\uff09', group: '\u4ecb\u9762', def: true, seal: true,
    desc: '\u6f58\u6735\u62c9\u9ed1\u5e02\u591a\u4e00\u500b\u300c\u5b57\u9ad4\u8ca9\u8ce3\u6240\u300d\u5206\u9801\uff0c\u7528\u9f8d\u4e4b\u947d\u77f3\u8cb7\u50b7\u5bb3\u6578\u5b57\u7684\u5b57\u9ad4\uff1b\u95dc\u6389\u4e00\u5f8b\u7528\u7d93\u5178\u5b57\u9ad4' });
  var on = function () { return !T || T.enabled('dmgfont'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var el = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  var DIR = 'assets/fonts/dmg/';
  var SEL = function (id) { return 'body.dmgf-' + id + ' #vfx-layer .vfx-dmg:not(.vfx-miss),.dmgf-pv.dmgf-' + id + ' .vfx-dmg'; };
  var CRIT = function (id) { return 'body.dmgf-' + id + ' #vfx-layer .vfx-dmg.vfx-crit .vfx-dmg-value,.dmgf-pv.dmgf-' + id + ' .vfx-dmg.vfx-crit .vfx-dmg-value'; };
  var CC = function (id) { return 'body.dmgf-' + id + ' #vfx-layer .vfx-dmg.vfx-critical .vfx-dmg-value,.dmgf-pv.dmgf-' + id + ' .vfx-dmg.vfx-critical .vfx-dmg-value'; };   
  var TAG = function (id, col) { return 'body.dmgf-' + id + ' #vfx-layer .vfx-dmg .vfx-dmg-tag,.dmgf-pv.dmgf-' + id + ' .vfx-dmg .vfx-dmg-tag{-webkit-text-fill-color:' + col + '!important;color:' + col + '!important}'; };
  
  
  var GRAD = function (g) { return '--dmgf-ink:' + g + ';-webkit-text-fill-color:transparent!important;color:transparent!important;'; };
  var INK = function (t) { return '<i class="vfx-dmg-glow">' + t + '</i><span class="vfx-dmg-ink">' + t + '</span>'; };
  
  var FONTS = [
    { id: 'honey', n: '\u871c\u7cd6\u5f48\u8df3', d: '\u5713\u80d6\u7684\u7cd6\u679c\u5b57\uff0c\u5976\u9ec3\u3001\u6a58\u3001\u871c\u6843\u7c89\u4e09\u8272\u6f38\u5c64\uff0c\u5f48\u51fa\u4f86\u518d\u5f80\u4e0a\u98c4\uff1b\u7206\u64ca\u8b8a\u7c89\u7d2b\u85cd\u6f38\u5c64\u3001\u6296\u4e00\u4e0b\u3002', price: 5000000, fam: 'honey', css: function (s, c) {
      return s + '{font-family:"afkdmg-honey",sans-serif!important;' + GRAD('linear-gradient(#fffbd1,#ffd54f 35%,#ff9a3c 65%,#ff6f91)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #4e2a0c,-1px 0 0 #4e2a0c,0 1px 0 #4e2a0c,0 -1px 0 #4e2a0c,0 2px 0 #4e2a0c,0 0 2px #000;animation-name:dmgfPop!important}'
        + c + '{' + GRAD('linear-gradient(#ffe4f7,#f472b6 35%,#c026d3 65%,#818cf8)') + 'animation:dmgfShake .35s ease-out}' + TAG('honey', '#fde68a'); } },
    { id: 'pixel', n: '\u53e4\u90fd\u50cf\u7d20', d: '\u50cf\u7d20\u5b57\u5206\u6210\u767d\u3001\u9752\u3001\u7c89\u3001\u9ec3\u56db\u6bb5\u8272\u5e36\uff0c\u7c97\u9ed1\u6846\uff0c\u76f4\u76f4\u5f80\u4e0a\u5347\uff1b\u7206\u64ca\u8b8a\u91d1\u6a58\u7d05\u8272\u5e36\u3002', price: 5000000, fam: 'pixel', css: function (s, c) {
      return s + '{font-family:"afkdmg-pixel",monospace!important;' + GRAD('linear-gradient(#ffffff 0 28%,#7df9ff 28% 52%,#ff7ad9 52% 76%,#ffe66b 76%)') + '-webkit-text-stroke:2px #000!important;text-shadow:none!important;--dmgf-glow:2px 2px 0 #000;-webkit-font-smoothing:none;animation-name:dmgfRise!important;animation-timing-function:linear!important}'
        + c + '{' + GRAD('linear-gradient(#fff8b0 0 28%,#ffd000 28% 52%,#ff8a00 52% 76%,#ff3d6e 76%)') + '}' + TAG('pixel', '#ffe600'); } },
    { id: 'crystal', n: '\u6c34\u6676\u4e4b\u7ae0', d: '\u51b0\u6676\u767d\u3001\u6de1\u85cd\u3001\u85b0\u8863\u8349\u7d2b\u3001\u7c89\u7d05\u7684\u6f38\u5c64\u5b57\uff0c\u5e36\u6de1\u85cd\u5149\uff0c\u5f80\u4e0b\u6389\u518d\u5c0f\u5f48\u5169\u4e0b\uff1b\u7206\u64ca\u662f\u91d1\u9ec3\u5230\u7c89\u7d05\u3002', price: 5000000, fam: 'crystal', css: function (s, c) {
      return s + '{font-family:"afkdmg-crystal",monospace!important;font-size:calc(15px + var(--vfx-font-bonus,0px))!important;' + GRAD('linear-gradient(170deg,#ffffff,#bae6fd 35%,#a5b4fc 65%,#f0abfc)') + '-webkit-text-stroke:1px #1e3a8a!important;text-shadow:none!important;--dmgf-glow:0 0 4px #7dd3fc,2px 2px 0 #10204a;animation:dmgfDrop 1.05s ease-out forwards!important}'
        + 'body.dmgf-crystal #vfx-layer .vfx-dmg.vfx-crit,.dmgf-pv.dmgf-crystal .vfx-dmg.vfx-crit{font-size:calc(22px + var(--vfx-font-bonus,0px))!important}'
        + c + '{' + GRAD('linear-gradient(170deg,#fffbe0,#fde68a 35%,#fbbf24 65%,#f472b6)') + '--dmgf-glow:0 0 6px #facc15}' + TAG('crystal', '#fde68a'); } },
    { id: 'horde', n: '\u90e8\u843d\u69ae\u5149', d: '\u91d1\u9ec3\u3001\u6a58\u3001\u73ca\u745a\u7d05\u6f38\u5c64\u7684\u5947\u5e7b\u896f\u7dda\u5b57\uff0c\u5f80\u4e0a\u98c4\u3001\u5fae\u5fae\u504f\u4e00\u908a\uff1b\u7206\u64ca\u8b8a\u6a58\u7d05\u7d2b\u6f38\u5c64\uff0c\u5148\u7206\u5927\u518d\u7e2e\u56de\u3002', price: 5000000, fam: 'horde', css: function (s, c) {
      return s + '{font-family:"afkdmg-horde",serif!important;' + GRAD('linear-gradient(#fff3b0,#ffd100 40%,#ff9f1c 70%,#ff5d73)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,0 2px 2px #000;animation-name:dmgfDrift!important}'   
        + 'body.dmgf-horde #vfx-layer .vfx-dmg.vfx-crit,.dmgf-pv.dmgf-horde .vfx-dmg.vfx-crit{animation:dmgfBurst 1.05s ease-out forwards!important}'
        + c + '{' + GRAD('linear-gradient(#ffe0a3,#ff8a00 40%,#ff3d7f 75%,#c026d3)') + '}' + TAG('horde', '#ffb020'); } },
    { id: 'inferno', n: '\u5730\u7344\u70c8\u7130', d: '\u7194\u5ca9\u91d1\u3001\u6a58\u3001\u6df1\u7d05\u3001\u6697\u7d2b\u6f38\u5c64\u7684\u7891\u6587\u5b57\uff0c\u6162\u6162\u5f80\u4e0a\u98c4\uff1b\u7206\u64ca\u5192\u51fa\u6a58\u8272\u706b\u5149\u3001\u6703\u9583\u3002', price: 5000000, fam: 'inferno', css: function (s, c) {
      return s + '{font-family:"afkdmg-inferno",serif!important;' + GRAD('linear-gradient(#ffe08a,#ff7b2e 35%,#e11d48 70%,#7e22ce)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,0 2px 3px #000;letter-spacing:1px}'
        + c + '{' + GRAD('linear-gradient(#fff4b8,#ffb020 35%,#ff4d00 65%,#ff2a6d)') + '--dmgf-glow:0 0 6px #ff4d00,0 0 12px #ff2200;animation:dmgfFlicker .18s steps(2) 5}' + TAG('inferno', '#ffb020'); } },
    { id: 'stellar', n: '\u6046\u661f', d: '\u767d\u3001\u6de1\u7d2b\u3001\u5929\u85cd\u3001\u7c89\u7d05\u6f38\u5c64\u7684\u896f\u7dda\u5b57\uff0c\u7f69\u8457\u7d2b\u8272\u5149\u6688\uff0c\u65c1\u908a\u9583\u8457\u661f\u5149\uff1b\u7206\u64ca\u5149\u6688\u66f4\u4eae\u3002', price: 5000000, fam: 'stellar', css: function (s, c) {
      return s + '{font-family:"afkdmg-stellar",serif!important;' + GRAD('linear-gradient(160deg,#ffffff,#e9d5ff 30%,#a5b4fc 60%,#f9a8d4)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:0 0 1px #fff,0 0 4px #a855f7,0 2px 2px #2e1065}'
        + s + '::before,' + s + '::after{content:"\u2726";position:absolute;font-family:sans-serif;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 0 6px #e9d5ff;pointer-events:none;animation:dmgfTwinkle .5s ease-in-out infinite alternate}'
        + s + '::before{left:-8px;top:-6px;font-size:.5em}' + s + '::after{right:-8px;bottom:-2px;font-size:.4em;animation-delay:.25s}'
        + c + '{' + GRAD('linear-gradient(160deg,#ffffff,#f5d0fe 25%,#e879f9 55%,#818cf8 85%)') + '--dmgf-glow:0 0 2px #fff,0 0 6px #e879f9,0 0 10px #9333ea}' + TAG('stellar', '#f5d0fe'); } },
    { id: 'nova', n: '\u65b0\u661f\u4e16\u754c', d: '\u7c89\u7d05\u5230\u6de1\u7d2b\u85cd\u7684\u6f38\u5c64\u5713\u9ad4\u5b57\uff0c\u767d\u8272\u63cf\u908a\u767c\u5149\u3002', price: 5000000, fam: 'nova', css: function (s, c) {
      return s + '{font-family:"afkdmg-nova",sans-serif!important;' + GRAD('linear-gradient(170deg,#ff5fd2 10%,#d18bff 50%,#9cc8ff 90%)') + '-webkit-text-stroke:1.5px #fff!important;text-shadow:none!important;--dmgf-glow:0 0 3px #f0abfc,0 1px 1px #4c1d95}'
        + c + '{' + GRAD('linear-gradient(170deg,#ff2fc1,#b26bff 50%,#6fb2ff)') + '--dmgf-glow:0 0 5px #fff}' + TAG('nova', '#fff0fb'); } },
    { id: 'starry', n: '\u7e41\u661f', d: '\u7d2b\u85cd\u6f38\u5c64\u7684\u7c97\u5b57\uff0c\u6578\u5b57\u7528\u4e2d\u6587\u55ae\u4f4d\uff081\u5104 2345\u842c\uff09\uff0c\u65c1\u908a\u9583\u8457\u91d1\u8272\u661f\u5149\u3002', price: 5000000, fam: 'starry', zh: true, css: function (s, c) {
      return s + '{font-family:"afkdmg-starry",sans-serif!important;' + GRAD('linear-gradient(100deg,#4338ca,#7c3aed 35%,#d946ef 65%,#3b82f6)') + '-webkit-text-stroke:1.5px #fff!important;text-shadow:none!important;--dmgf-glow:0 0 2px #c4b5fd,0 2px 1px #1e1b4b}'
        + s + '::before,' + s + '::after{content:"\u2726";position:absolute;font-family:sans-serif;color:#fde68a;-webkit-text-fill-color:#fde68a;-webkit-text-stroke:0;pointer-events:none;animation:dmgfTwinkle .45s ease-in-out infinite alternate}'
        + s + '::before{left:-4px;top:-6px;font-size:.5em}' + s + '::after{right:-6px;top:30%;font-size:.4em;animation-delay:.2s}'
        + c + '{' + GRAD('linear-gradient(100deg,#6d28d9,#c026d3 45%,#2563eb)') + '}' + TAG('starry', '#fde68a'); } },
    { id: 'rainbow', n: '\u6ce1\u6ce1\u5f69\u8679', d: '\u7c89\u5ae9\u7684\u5f69\u8679\u6f38\u5c64\u5713\u9ad4\u5b57\uff0c\u50cf\u80a5\u7682\u6ce1\u4e00\u6a23\u9583\u8457\u6d41\u5149\uff1b\u6578\u5b57\u7528\u4e2d\u6587\u55ae\u4f4d\uff081\u5104 2345\u842c\uff09\u3002', price: 5000000, fam: 'nova', zh: true, css: function (s, c) {
      return s + '{font-family:"afkdmg-nova",sans-serif!important;' + GRAD('linear-gradient(100deg,#ffb3d9,#fff3a8 20%,#b8ffd9 40%,#a8e8ff 60%,#d9b8ff 80%,#ffb3d9)') + '--dmgf-ink-size:200% 100%;-webkit-text-stroke:1.5px rgba(255,255,255,.95)!important;text-shadow:none!important;--dmgf-glow:0 0 3px #fff,0 0 6px #e9d5ff,0 1px 1px #6b21a8;animation-name:dmgfPop!important}'
        + s + '::before{content:"\u2726";position:absolute;left:-10px;top:-4px;font-size:.55em;font-family:sans-serif;color:#fff;-webkit-text-fill-color:#fff;-webkit-text-stroke:0;text-shadow:0 0 6px #fbcfe8;pointer-events:none;animation:dmgfTwinkle .4s ease-in-out infinite alternate}'
        + c + '{' + GRAD('linear-gradient(100deg,#ff8fc8,#ffe96b 20%,#7dffbf 40%,#7fd8ff 60%,#c49bff 80%,#ff8fc8)') + '--dmgf-ink-size:200% 100%}'
        
        
        + 'body.dmgf-rainbow #vfx-layer .vfx-dmg.vfx-crit .vfx-dmg-ink{will-change:filter;animation:dmgfHue 1s linear infinite}'
        + TAG('rainbow', '#fff0fb'); } },
    
    { id: 'comic', two: true, n: '\u6f2b\u756b\u7206\u64ca', d: '\u7f8e\u5f0f\u6f2b\u756b\u7684\u7c97\u9ad4\u5b57\uff0c\u6ab8\u6aac\u9ec3\u5230\u6a58\u7684\u6f38\u5c64\u3001\u7c97\u9ed1\u6846\u3001\u5fae\u5fae\u6b6a\u659c\uff0c\u7830\u4e00\u4e0b\u5f48\u51fa\uff1b\u7206\u64ca\u8b8a\u7c89\u7d05\u5230\u6d0b\u7d05\u3001\u5f8c\u9762\u7206\u51fa\u653e\u5c04\u72c0\u7684\u5c0d\u8a71\u6846\u3002', price: 5000000, fam: 'comic', css: function (s, c) {
      return s + '{font-family:"afkdmg-comic",sans-serif!important;' + GRAD('linear-gradient(#fffbb0,#ffe100 40%,#ffa600 75%,#ff6b35)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,1px 1px 0 #000,3px 3px 0 #000;letter-spacing:1px;animation-name:dmgfComic!important}'
        + 'body.dmgf-comic #vfx-layer .vfx-dmg.vfx-critical,.dmgf-pv.dmgf-comic .vfx-dmg.vfx-critical{padding:12px 26px;background:radial-gradient(ellipse closest-side,#fff 0 62%,#000 64% 70%,transparent 72%),repeating-conic-gradient(#ffd600cc 0 6deg,transparent 6deg 18deg)!important;background-size:100% 100%,100% 100%!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;border-radius:50%;--dmgf-glow:none}'
        + CC('comic') + '{' + GRAD('linear-gradient(#ffb3d1,#ff2d55 45%,#d6006b 75%,#8b5cf6)') + '-webkit-text-stroke:0!important;--dmgf-glow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,2px 2px 0 #000}' + TAG('comic', '#ff2d55'); } },
    { id: 'mecha', two: true, n: '\u6a5f\u7532\u7d42\u7aef', d: '\u767d\u5230\u51b0\u85cd\u6f38\u5c64\u7684\u79d1\u6280\u5b57\uff0c\u5f9e\u5074\u908a\u6ed1\u51fa\u3001\u5e36\u4e00\u9ede\u6b98\u5f71\uff1b\u5206\u4e09\u7d1a\u6f38\u5c64\uff1a\u91cd\u64ca\u9ec3\u6a58\u3001\u7206\u64ca\u6a58\u7c89\u3001\u8d85\u5927\u7206\u64ca\u7d05\u7d2b\u3002', price: 5000000, fam: 'mecha', css: function (s, c) {
      return s + '{font-family:"afkdmg-mecha",sans-serif!important;' + GRAD('linear-gradient(#ffffff,#e2e8f0 40%,#7dd3fc 75%,#a5b4fc)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 1px 0 #000,-3px 0 2px #38bdf855;letter-spacing:1px;animation-name:dmgfSlide!important}'
        + 'body.dmgf-mecha #vfx-layer .vfx-dmg.vfx-heavy .vfx-dmg-value,.dmgf-pv.dmgf-mecha .vfx-dmg.vfx-heavy .vfx-dmg-value' + '{' + GRAD('linear-gradient(#fef9c3,#facc15 45%,#f97316)') + '}'
        + CC('mecha') + '{' + GRAD('linear-gradient(#fed7aa,#fb923c 45%,#f43f5e 85%)') + '}'
        + 'body.dmgf-mecha #vfx-layer .vfx-dmg.vfx-critical.dmgf-t3 .vfx-dmg-value,.dmgf-pv.dmgf-mecha .vfx-dmg.vfx-critical.dmgf-t3 .vfx-dmg-value' + '{' + GRAD('linear-gradient(#fecaca,#ef4444 45%,#a21caf 85%)') + '--dmgf-glow:0 0 6px #ef4444}' + TAG('mecha', '#e2e8f0'); } },
    { id: 'ink', two: true, n: '\u58a8\u97fb\u6b66\u4fe0', d: '\u6bdb\u7b46\u5beb\u7684\u6578\u5b57\uff0c\u6de1\u7d2b\u3001\u7d2b\u85e4\u6688\u5230\u9752\u78a7\u7684\u5f69\u58a8\uff0c\u58a8\u908a\u63cf\u9ed1\uff0c\u6688\u958b\u5f8c\u6563\u53bb\uff1b\u7206\u64ca\u8b8a\u6731\u7d05\u5230\u6df1\u7d05\uff0c\u65c1\u908a\u84cb\u4e00\u500b\u300c\u7206\u300d\u5b57\u5370\u7ae0\u3002', price: 5000000, fam: 'ink', css: function (s, c) {
      return s + '{font-family:"afkdmg-ink",serif!important;' + GRAD('linear-gradient(160deg,#c4b5fd,#a78bfa 30%,#5eead4 70%,#e7e5e4)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #1c1917,-1px 0 0 #1c1917,0 1px 0 #1c1917,0 -1px 0 #1c1917,0 0 4px #000;animation-name:dmgfInk!important}'
        + CC('ink') + '{' + GRAD('linear-gradient(160deg,#f87171,#dc2626 40%,#991b1b 75%,#7c2d12)') + '}'
        + 'body.dmgf-ink #vfx-layer .vfx-dmg.vfx-critical::after,.dmgf-pv.dmgf-ink .vfx-dmg.vfx-critical::after{content:"\u7206";position:absolute;right:-24px;top:-6px;font-family:"afkdmg-ink",serif;font-size:.55em;line-height:1;color:#fff;-webkit-text-fill-color:#fff;background:#b91c1c;padding:3px;border-radius:3px;transform:rotate(12deg);text-shadow:none;box-shadow:0 0 0 2px #7f1d1d}'
        + 'body.dmgf-ink #vfx-layer .vfx-dmg.vfx-critical .vfx-dmg-tag,.dmgf-pv.dmgf-ink .vfx-dmg.vfx-critical .vfx-dmg-tag{display:none}' + TAG('ink', '#44403c'); } },
    { id: 'element', two: true, n: '\u5143\u7d20\u5171\u9cf4', d: '\u5713\u80d6\u7684\u7c97\u9ad4\u5b57\uff0c\u6f38\u5c64\u984f\u8272\u8ddf\u8457\u5c6c\u6027\u8d70\uff1a\u706b\uff08\u91d1\u6a58\u7d05\uff09\u3001\u6c34\uff08\u51b0\u85cd\u975b\uff09\u3001\u98a8\uff08\u5ae9\u7da0\u9752\uff09\u3001\u5730\uff08\u91d1\u9ec3\u7425\u73c0\uff09\u3001\u9b54\u6cd5\uff08\u7c89\u7d2b\u85cd\uff09\u3001\u7121\u5c6c\u6027\uff08\u767d\u9280\u7d2b\uff09\uff1b\u7206\u64ca\u5916\u5708\u767c\u767d\u5149\u3002', price: 5000000, fam: 'element', css: function (s, c) {
      var E = { fire: '#ffe08a,#ff8a3d 45%,#ff3d3d', water: '#e0f7ff,#38bdf8 45%,#6366f1', wind: '#eaffd0,#4ade80 45%,#14b8a6', earth: '#fff3b0,#facc15 45%,#d97706', magic: '#fbcfe8,#c084fc 45%,#6366f1', normal: '#ffffff,#e2e8f0 45%,#c4b5fd' };
      var t = s + '{font-family:"afkdmg-element",sans-serif!important;-webkit-text-stroke:2px #1e1b2e!important;text-shadow:none!important;--dmgf-glow:0 2px 0 #1e1b2e;animation-name:dmgfPop!important}';
      Object.keys(E).forEach(function (k) { t += 'body.dmgf-element #vfx-layer .vfx-dmg.dmgf-e-' + k + ',body.dmgf-element #vfx-layer .vfx-dmg.dmgf-e-' + k + ' .vfx-dmg-value,.dmgf-pv.dmgf-element .vfx-dmg.dmgf-e-' + k + ',.dmgf-pv.dmgf-element .vfx-dmg.dmgf-e-' + k + ' .vfx-dmg-value{' + GRAD('linear-gradient(' + E[k] + ')') + '}'; });
      return t + c + '{--dmgf-glow:0 0 4px #fff,0 0 8px #fff8}' + TAG('element', '#fff'); } },
    { id: 'royal', two: true, n: '\u738b\u8005\u91d1\u5b57', d: '\u8d85\u7c97\u7684\u91d1\u5c6c\u5b57\uff0c\u9999\u6ab3\u91d1\u3001\u7425\u73c0\u3001\u73ab\u7470\u7c89\u5230\u6de1\u7d2b\u7684\u6f38\u5c64\uff0c\u91cd\u91cd\u843d\u4e0b\u3001\u9707\u4e00\u4e0b\uff1b\u7206\u64ca\u8b8a\u5f97\u5de8\u5927\uff0c\u5f8c\u9762\u70b8\u958b\u4e00\u5708\u91d1\u5149\u3002', price: 5000000, fam: 'royal', css: function (s, c) {
      return s + '{font-family:"afkdmg-royal",sans-serif!important;' + GRAD('linear-gradient(#fffbea,#fde68a 25%,#f59e0b 50%,#f472b6 78%,#a78bfa)') + '-webkit-text-stroke:1.5px #3b2300!important;text-shadow:none!important;--dmgf-glow:0 2px 1px #000;animation-name:dmgfSlam!important}'
        + 'body.dmgf-royal #vfx-layer .vfx-dmg.vfx-critical,.dmgf-pv.dmgf-royal .vfx-dmg.vfx-critical{font-size:calc(40px + var(--vfx-font-bonus,0px))!important;--dmgf-glow:0 0 10px #fbbf24,0 0 3px #fff7}'
        + c + '{' + GRAD('linear-gradient(#ffffff,#fef08a 20%,#fb923c 45%,#f43f5e 70%,#8b5cf6)') + '}' + TAG('royal', '#fde68a'); } },
    { id: 'arcade', two: true, n: '\u8857\u6a5f\u9023\u6bb5', d: '\u65b9\u6b63\u7684\u8857\u6a5f\u5b57\uff0c\u767d\u3001\u9ec3\u3001\u6a58\u7d05\u5230\u6843\u7d05\u7684\u6f38\u5c64\uff0c\u7d05\u9ed1\u96d9\u5c64\u6846\uff1b\u9023\u7e8c\u6253\u4e2d\u6703\u5728\u4e0b\u9762\u6578\u300c12 HITS\u300d\uff1b\u7206\u64ca\u8b8a\u9ec3\u5230\u9752\u7684\u6f38\u5c64\u3002', price: 5000000, fam: 'arcade', css: function (s, c) {
      return s + '{font-family:"afkdmg-arcade",sans-serif!important;' + GRAD('linear-gradient(#ffffff,#ffe14d 40%,#ff6b6b 70%,#ff3cac)') + '-webkit-text-stroke:1.5px #b91c1c!important;text-shadow:none!important;--dmgf-glow:2px 2px 0 #000,-1px -1px 0 #000;animation-name:dmgfRise!important}'
        + c + '{' + GRAD('linear-gradient(#fff8b0,#ffe600 40%,#7cff6b 70%,#00e5ff)') + '}'
        + '.dmgf-hits{display:none}body.dmgf-arcade #vfx-layer .dmgf-hits,.dmgf-pv.dmgf-arcade .dmgf-hits{display:block;font-size:.5em;color:#ffe600;-webkit-text-fill-color:#ffe600;-webkit-text-stroke:1px #000;letter-spacing:1px;text-align:center}' + TAG('arcade', '#ffe600'); } },
    { id: 'neon', two: true, n: '\u9713\u8679\u8cfd\u535a', d: '\u9713\u8679\u71c8\u5b57\uff0c\u9752\u3001\u85cd\u7d2b\u5230\u7c89\u7d2b\u7684\u6f38\u5c64\uff0c\u6709\u4e00\u9ede\u6545\u969c\u822c\u7684\u6296\u52d5\uff1b\u7206\u64ca\u8b8a\u7c89\u7d2b\u5230\u9752\u7684\u6f38\u5c64\u3001\u6703\u9583\u3002', price: 5000000, fam: 'neon', css: function (s, c) {
      return s + '{font-family:"afkdmg-neon",sans-serif!important;' + GRAD('linear-gradient(100deg,#e0fbff,#67e8f9 35%,#a78bfa 70%,#f0abfc)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:0 0 2px #fff,0 0 6px #22d3ee,0 0 10px #a855f7;animation-name:dmgfGlitch!important}'
        + c + '{' + GRAD('linear-gradient(100deg,#ffffff,#f0abfc 30%,#e879f9 60%,#22d3ee)') + '--dmgf-glow:0 0 2px #fff,0 0 8px #e879f9,0 0 16px #d946ef;animation:dmgfFlicker .14s steps(2) 6}' + TAG('neon', '#a5f3fc'); } },
    { id: 'tier', two: true, n: '\u6697\u9ed1\u5206\u7d1a', d: '\u7891\u6587\u9ad4\u5b57\uff0c\u7528\u6f38\u5c64\u984f\u8272\u5206\u50b7\u5bb3\u7b49\u7d1a\uff1a\u4e00\u822c\u9280\u767d\u3001\u91cd\u64ca\u5929\u85cd\u5230\u975b\u3001\u7206\u64ca\u91d1\u9ec3\u5230\u7425\u73c0\u3001\u8d85\u5927\u7206\u64ca\u6a58\u5230\u7d05\u3002', price: 5000000, fam: 'inferno', css: function (s, c) {
      return s + '{font-family:"afkdmg-inferno",serif!important;' + GRAD('linear-gradient(#ffffff,#e0e7ff 50%,#c7d2fe)') + '-webkit-text-stroke:0!important;text-shadow:none!important;--dmgf-glow:1px 0 0 #000,-1px 0 0 #000,0 1px 0 #000,0 -1px 0 #000,0 2px 3px #000;letter-spacing:1px}'
        + 'body.dmgf-tier #vfx-layer .vfx-dmg.vfx-heavy .vfx-dmg-value,.dmgf-pv.dmgf-tier .vfx-dmg.vfx-heavy .vfx-dmg-value' + '{' + GRAD('linear-gradient(#dbeafe,#60a5fa 45%,#6366f1)') + '}'
        + CC('tier') + '{' + GRAD('linear-gradient(#fef9c3,#facc15 45%,#f59e0b)') + '}'
        + 'body.dmgf-tier #vfx-layer .vfx-dmg.vfx-critical.dmgf-t3 .vfx-dmg-value,.dmgf-pv.dmgf-tier .vfx-dmg.vfx-critical.dmgf-t3 .vfx-dmg-value' + '{' + GRAD('linear-gradient(#fed7aa,#fb923c 45%,#ef4444)') + '--dmgf-glow:0 0 8px #ea580c}' + TAG('tier', '#e7e5e4'); } }
  ];
  var FBY = {}; FONTS.forEach(function (f) { FBY[f.id] = f; });

  
  var K_OWN = 'afk_dmgfont_own', K_USE = 'afk_dmgfont_use';
  function owned() { try { var a = JSON.parse(LS(K_OWN) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function isOwned(id) { return owned().indexOf(id) >= 0; }
  function using() { var u = LS(K_USE) || ''; return FBY[u] && isOwned(u) ? u : ''; }
  function classic() { var p = P(); return !!(p && p.classicMode); }
  function apply() {
    var b = document.body; if (!b) return;
    FONTS.forEach(function (f) { b.classList.remove('dmgf-' + f.id); });
    var u = on() && !classic() ? using() : '';
    if (u) { css(); b.classList.add('dmgf-' + u); }
  }
  function diaReady() { return typeof W.pandoraGetSharedDiamonds === 'function' && typeof W.pandoraAdjustSharedDiamonds === 'function'; }
  function dia() { try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } }
  function buy(id) {
    var f = FBY[id]; if (!f || !Object.prototype.hasOwnProperty.call(FBY, id) || !(f.price > 0)) return '\u6c92\u6709\u9019\u6b3e\u5b57\u9ad4\u3002';   
    if (isOwned(id)) return '\u4f60\u5df2\u7d93\u6709\u9019\u6b3e\u4e86\u3002';
    if (!diaReady()) return '\u9f8d\u4e4b\u947d\u77f3\u5e33\u6236\u9084\u6c92\u6e96\u5099\u597d\uff0c\u7a0d\u5f8c\u518d\u8a66\u3002';
    if (dia() < f.price) return '\u9f8d\u4e4b\u947d\u77f3\u4e0d\u5920\uff08\u8981 ' + fmt(f.price) + ' \u9846\uff09\u3002';
    var r = null; try { r = W.pandoraAdjustSharedDiamonds(-f.price) || {}; } catch (e) { r = {}; }
    if (!r.ok) return '\u6263\u6b3e\u5931\u6557\uff0c\u6c92\u6709\u8cb7\u6210\u3002';
    var a = owned(); a.push(id); LS(K_OWN, JSON.stringify(a));
    LS(K_USE, id); apply();
    return '';
  }

  
  function css() {
    if (el('afk-dmgfont-css')) return;
    var s = document.createElement('style'); s.id = 'afk-dmgfont-css';
    var t = FONTS.map(function (f) { return '@font-face{font-family:"afkdmg-' + f.fam + '";src:url("' + DIR + f.fam + '.woff2?v=1") format("woff2");font-display:swap}'; }).join('');
    t += '@keyframes dmgfPop{0%{transform:translate(-50%,-50%) scale(.35);opacity:0}14%{transform:translate(-50%,-55%) scale(1.25);opacity:1}28%{transform:translate(-50%,-55%) scale(1)}100%{transform:translate(-50%,calc(-180% - 34px)) scale(1);opacity:0}}'
      + '@keyframes dmgfRise{0%{transform:translate(-50%,-50%);opacity:1}75%{opacity:1}100%{transform:translate(-50%,calc(-200% - 34px));opacity:0}}'
      + '@keyframes dmgfDrop{0%{transform:translate(-50%,-150%);opacity:0}18%{transform:translate(-50%,-50%);opacity:1}30%{transform:translate(-50%,-80%)}42%{transform:translate(-50%,-50%)}52%{transform:translate(-50%,-62%)}62%{transform:translate(-50%,-50%)}85%{opacity:1}100%{transform:translate(-50%,calc(-50% - 34px));opacity:0}}'
      + '@keyframes dmgfDrift{0%{transform:translate(-50%,-50%);opacity:1}70%{opacity:1}100%{transform:translate(-20%,calc(-190% - 34px));opacity:0}}'
      + '@keyframes dmgfBurst{0%{transform:translate(-50%,-50%) scale(2.2);opacity:.2}12%{transform:translate(-50%,-50%) scale(1);opacity:1}70%{opacity:1}100%{transform:translate(-30%,calc(-170% - 34px)) scale(1);opacity:0}}'
      + '@keyframes dmgfShake{0%,100%{transform:none}25%{transform:translateX(-3px) rotate(-4deg)}75%{transform:translateX(3px) rotate(4deg)}}'
      + '@keyframes dmgfComic{0%{transform:translate(-50%,-50%) scale(.2) rotate(-12deg);opacity:0}12%{transform:translate(-50%,-55%) scale(1.3) rotate(-6deg);opacity:1}24%{transform:translate(-50%,-55%) scale(1) rotate(-6deg)}100%{transform:translate(10%,calc(-170% - 34px)) scale(1) rotate(-6deg);opacity:0}}'
      + '@keyframes dmgfSlide{0%{transform:translate(-130%,-50%);opacity:0}14%{transform:translate(-50%,-50%);opacity:1}75%{opacity:1}100%{transform:translate(-50%,calc(-160% - 34px));opacity:0}}'
      + '@keyframes dmgfInk{0%{transform:translate(-50%,-50%) scale(1.25);opacity:0;filter:blur(3px)}18%{transform:translate(-50%,-50%) scale(1);opacity:1;filter:blur(0)}70%{opacity:1;filter:blur(0)}100%{transform:translate(-50%,calc(-110% - 34px)) scale(1.15);opacity:0;filter:blur(4px)}}'
      + '@keyframes dmgfSlam{0%{transform:translate(-50%,-190%) scale(1.6);opacity:0}16%{transform:translate(-50%,-50%) scale(1);opacity:1}22%{transform:translate(-46%,-50%)}28%{transform:translate(-54%,-50%)}34%{transform:translate(-50%,-50%)}75%{opacity:1}100%{transform:translate(-50%,calc(-130% - 34px));opacity:0}}'
      + '@keyframes dmgfGlitch{0%{transform:translate(-50%,-50%);opacity:0}8%{transform:translate(-46%,-50%) skewX(-12deg);opacity:1}14%{transform:translate(-54%,-52%) skewX(10deg)}20%{transform:translate(-50%,-55%) skewX(0)}80%{opacity:1}100%{transform:translate(-50%,calc(-170% - 34px));opacity:0}}'
      + '@keyframes dmgfFlicker{50%{opacity:.55}}@keyframes dmgfShimmer{from{background-position:0 0}to{background-position:200% 0}}@keyframes dmgfHue{from{filter:hue-rotate(0deg)}to{filter:hue-rotate(360deg)}}'
      + '@keyframes dmgfTwinkle{from{opacity:.25;transform:scale(.6)}to{opacity:1;transform:scale(1.15)}}'
      + '@media (prefers-reduced-motion:reduce){[class*="dmgf-"] .vfx-dmg::before,[class*="dmgf-"] .vfx-dmg::after{animation:none!important}}'
      
      + '.dmgf-pv{position:relative;height:64px;border-radius:8px;background:linear-gradient(#1e3a5f,#0f172a);display:flex;align-items:center;justify-content:center;gap:22px;overflow:hidden}'
      + '.dmgf-pv .vfx-dmg{position:relative!important;left:auto!important;top:auto!important;transform:none!important;animation:none!important;opacity:1!important}'
      + '.dmgf-pv .vfx-dmg.vfx-crit .vfx-dmg-value{animation:none!important}'
      + '[class*="dmgf-"] .vfx-dmg .vfx-dmg-value{position:relative}'
      + '[class*="dmgf-"] .vfx-dmg .vfx-dmg-ink{position:relative;display:inline-block;background-image:var(--dmgf-ink,none);background-size:var(--dmgf-ink-size,auto);-webkit-background-clip:text;background-clip:text}'   
      + '[class*="dmgf-"] .vfx-dmg .vfx-dmg-glow{display:block!important;position:absolute;left:0;top:0;font-style:normal;white-space:nowrap;pointer-events:none;background:none;-webkit-text-fill-color:transparent;color:transparent;-webkit-text-stroke:0;text-shadow:var(--dmgf-glow,none)}'
      + '[class*="dmgf-"] .vfx-dmg .vfx-dmg-tag,[class*="dmgf-"] .vfx-dmg .dmgf-hits{text-shadow:var(--dmgf-glow,none)}'
      + '.dmgf-shop{padding:4px 2px;display:flex;flex-direction:column;gap:8px}'
      + '.dmgf-card{border:1px solid #6b21a8;border-radius:10px;background:#0f0a1acc;padding:8px}'
      + '.dmgf-card.on{border-color:#facc15;box-shadow:0 0 0 1px #facc15}'
      + '.dmgf-row{display:flex;align-items:center;gap:8px;margin-top:6px}.dmgf-row .nm{flex:1;min-width:0}.dmgf-row .nm b{color:#f5d0fe;font-size:15px}.dmgf-row .nm span{display:block;font-size:12px;color:#cbd5e1;line-height:1.4}'
      + '.dmgf-row button{min-width:84px;min-height:36px;border-radius:7px;border:1px solid #a855f7;background:#581c87;color:#fdf4ff;font-weight:800;cursor:pointer;padding:0 8px}'
      + '.dmgf-row button.use{background:#14532d;border-color:#22c55e}.dmgf-row button[disabled]{opacity:.45;cursor:not-allowed}'
      + '.dmgf-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#e9d5ff}.dmgf-msg{min-height:18px;font-size:12.5px;color:#fde68a}'
      + '.afk-pd-tabs{display:flex;gap:6px;justify-content:center;margin:4px 0 6px;flex-shrink:0}.afk-pd-tabs button{padding:6px 14px;border-radius:6px;border:1px solid #6b21a8;background:#1e1b2e;color:#d8b4fe;font-weight:700;font-size:14px}'
      + '.afk-bd-tabs button[aria-pressed="true"]{background:#7e22ce;color:#fff;border-color:#c084fc}';
    FONTS.forEach(function (f) { t += f.css(SEL(f.id), CRIT(f.id)); });
    s.textContent = t; document.head.appendChild(s);
  }

  
  function zhNum(n) {
    n = Math.floor(Number(n) || 0);
    if (n >= 1e8) { var a = Math.floor(n / 1e8), b = Math.floor((n % 1e8) / 1e4); return a + '\u5104' + (b ? ' ' + b + '\u842c' : ''); }
    if (n >= 1e4) { var c = Math.floor(n / 1e4), d = n % 1e4; return c + '\u842c' + (d ? ' ' + d : ''); }
    return String(n);
  }
  var avg = 0, hits = 0, lastHit = 0;   
  function hookNumber() {
    if (typeof W._vfxNumber !== 'function' || W._vfxNumber._afkDmgf) return typeof W._vfxNumber === 'function';
    var o = W._vfxNumber;
    var nw = function (x, y, dmg, ele, big) {
      var r = o.apply(this, arguments);
      if (!r || ele === 'shield') return r;
      try {
        var cu = using(), u = !!(cu && FBY[cu].zh && document.body.classList.contains('dmgf-' + cu));
        if (cu && FBY[cu].two && ele !== 'miss' && typeof dmg === 'number') {   
          r.classList.add('dmgf-e-' + (ele && /^(fire|water|wind|earth|magic)$/.test(ele) ? ele : 'normal'));
          if (big === 'crit' && avg > 0 && dmg >= avg * 2.5) r.classList.add('dmgf-t3');
          avg = avg ? avg * 0.95 + dmg * 0.05 : dmg;
          if (cu === 'arcade') {
            var nowT = Date.now();
            hits = nowT - lastHit < 1500 ? hits + 1 : 1;
            lastHit = nowT;
            if (hits >= 2) {
              var hs = r.dmCombo || (r.dmCombo = document.createElement('span'));
              hs.className = 'dmgf-hits';
              hs.textContent = hits + ' HITS';
              r.appendChild(hs);
            }
          }
        }   
        if (u && ele !== 'miss' && typeof dmg === 'number' && dmg >= 1e4) {
          r.dmValue.data = zhNum(dmg);
        }
      } catch (e) {}
      return r;
    };
    nw._afkDmgf = true;
    W._vfxNumber = nw;
    try { (0, eval)('_vfxNumber = window._vfxNumber'); } catch (e) {}
    return true;
  }

  
  var tab = 'market', msg = '';
  function pv(id, extra) {
    var c = id ? ' dmgf-' + id : '';
    var zh = id && FBY[id] && FBY[id].zh, big = zh ? '1\u5104 2345\u842c' : '123456', nrm = zh ? '2\u842c 3456' : '23456';
    var two = id && FBY[id] && FBY[id].two;   
    if (two) return '<div class="dmgf-pv' + c + '"' + (extra || '') + '><div class="vfx-dmg dmgf-e-fire" style="font-size:20px;color:#ff7a45">' + INK(nrm) + (id === 'arcade' ? '<span class="dmgf-hits">7 HITS</span>' : '') + '</div><div class="vfx-dmg vfx-crit vfx-heavy dmgf-e-water" style="font-size:26px;color:#ffd54f"><span class="vfx-dmg-tag">\u91cd\u64ca</span><span class="vfx-dmg-value">' + INK('58210') + '</span></div><div class="vfx-dmg vfx-crit vfx-critical dmgf-t3 dmgf-e-wind" style="font-size:32px;color:#ff3b30"><span class="vfx-dmg-tag">\u7206\u64ca</span><span class="vfx-dmg-value">' + INK(big) + '</span></div></div>';
    return '<div class="dmgf-pv' + c + '"' + (extra || '') + '><div class="vfx-dmg" style="font-size:20px;color:#f1f5f9">' + INK(nrm) + '</div><div class="vfx-dmg vfx-crit vfx-critical" style="font-size:32px;color:#ff3b30"><span class="vfx-dmg-tag">\u7206\u64ca</span><span class="vfx-dmg-value">' + INK(big) + '</span></div></div>';
  }
  function shopHtml() {
    var u = using();
    var h = '<div class="dmgf-shop"><div class="dmgf-top"><span>\ud83d\udd24 \u5b57\u9ad4\u8ca9\u8ce3\u6240\u30fb\u53ea\u63db\u4f60\u6253\u51fa\u53bb\u7684\u50b7\u5bb3\u6578\u5b57</span><span>\ud83d\udc8e ' + (diaReady() ? fmt(dia()) : '\u2014') + '</span></div>';
    h += '<div class="dmgf-msg" id="dmgf-msg">' + esc(msg) + '</div>';
    h += '<div class="dmgf-card' + (u ? '' : ' on') + '">' + pv('') + '<div class="dmgf-row"><div class="nm"><b>\u7d93\u5178</b><span>\u904a\u6232\u539f\u672c\u7684\u50b7\u5bb3\u5b57\u9ad4\uff0c\u6c38\u9060\u514d\u8cbb\u3002</span></div><button type="button" class="use" data-dmgf="use:"' + (u ? '' : ' disabled') + '>' + (u ? '\u63db\u56de' : '\u4f7f\u7528\u4e2d') + '</button></div></div>';
    FONTS.forEach(function (f) {
      var own = isOwned(f.id), cur = u === f.id;
      h += '<div class="dmgf-card' + (cur ? ' on' : '') + '">' + pv(f.id) + '<div class="dmgf-row"><div class="nm"><b>' + esc(f.n) + '</b><span>' + esc(f.d) + '</span></div>'
        + (own ? '<button type="button" class="use" data-dmgf="use:' + f.id + '"' + (cur ? ' disabled' : '') + '>' + (cur ? '\u4f7f\u7528\u4e2d' : '\u4f7f\u7528') + '</button>'
          : '<button type="button" data-dmgf="buy:' + f.id + '"' + (diaReady() && dia() >= f.price ? '' : ' disabled') + '>\ud83d\udc8e ' + fmt(f.price) + '</button>') + '</div></div>';
    });
    return h + '<div class="gh-sm" style="font-size:11.5px;color:#94a3b8">\u8cb7\u4e00\u6b21\u5168\u5e33\u865f\u5171\u7528\uff08\u6240\u6709\u89d2\u8272\u90fd\u80fd\u7528\uff09\u3002\u300c\u672a\u547d\u4e2d\u300d\u7dad\u6301\u539f\u6a23\u3002</div></div>';
  }
  function decorate(div) {
    if (!div || !on() || classic()) return;
    var panel = div.querySelector('.pandora-market-panel'); if (!panel) return;
    css();
    var title = panel.querySelector('.pandora-market-title');
    var tabs = panel.querySelector('.afk-bd-tabs');
    if (!tabs) {
      tabs = document.createElement('div'); tabs.className = 'afk-bd-tabs afk-pd-tabs'; tabs.setAttribute('role', 'tablist');
      tabs.innerHTML = '<button type="button" role="tab" data-pdt="market" aria-pressed="' + (tab === 'market') + '">\u5546\u54c1</button>';
      if (title && title.nextSibling) panel.insertBefore(tabs, title.nextSibling); else panel.insertBefore(tabs, panel.firstChild);
    }
    
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('data-pdt', 'font'); b.textContent = '\u5b57\u9ad4\u8ca9\u8ce3\u6240';
    tabs.appendChild(b);
    tabs.addEventListener('click', function (ev) {   
      var t = ev.target.closest('[data-bdtab],[data-pdt]'); if (!t) return;
      if (t.hasAttribute('data-bdtab')) { tab = 'market'; return; }
      ev.stopPropagation(); tab = t.getAttribute('data-pdt'); msg = ''; rerender(div);
    }, true);
    if (tab === 'font') {
      Array.prototype.forEach.call(tabs.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      Array.prototype.forEach.call(panel.children, function (c) { if (c !== title && c !== tabs) c.style.display = 'none'; });
      var box = document.createElement('div'); box.innerHTML = shopHtml(); var pg = box.firstChild; panel.appendChild(pg);
      pg.addEventListener('click', function (ev) {
        var t = ev.target.closest('[data-dmgf]'); if (!t || t.disabled) return;
        var a = t.getAttribute('data-dmgf').split(':');
        if (a[0] === 'buy') {
          var f = FBY[a[1]];
          if (!t.hasAttribute('data-sure')) { t.setAttribute('data-sure', '1'); t.textContent = '\u78ba\u5b9a\u8cfc\u8cb7\uff1f'; msg = '\u518d\u6309\u4e00\u6b21\u78ba\u5b9a\uff0c\u82b1 ' + fmt(f.price) + ' \u9846\u9f8d\u4e4b\u947d\u77f3\u8cb7\u300c' + f.n + '\u300d\u3002'; var m = el('dmgf-msg'); if (m) m.textContent = msg; return; }
          var e = buy(a[1]); msg = e || ('\u8cb7\u597d\u4e86\u300c' + f.n + '\u300d\uff0c\u5df2\u7d93\u63db\u4e0a\u3002'); return rerender(div);
        }
        if (a[0] === 'use') { LS(K_USE, a[1] || ''); apply(); msg = a[1] ? '\u63db\u4e0a\u300c' + FBY[a[1]].n + '\u300d\u3002' : '\u63db\u56de\u7d93\u5178\u5b57\u9ad4\u3002'; rerender(div); }
      });
    } else { b.setAttribute('aria-pressed', 'false'); }
  }
  function rerender(div) { try { W.pandoraRenderMarket(div); } catch (e) { console.warn('[AFK-dmgfont]', e); } }
  function hookMarket() {
    if (typeof W.pandoraRenderMarket !== 'function') return false;
    if (W.pandoraRenderMarket._afkDmgf) return true;
    var o = W.pandoraRenderMarket;
    var nw = function (div) { var r = o.apply(this, arguments); try { decorate(div); } catch (e) { console.warn('[AFK-dmgfont] \u9ed1\u5e02\u5206\u9801', e); } return r; };
    nw._afkDmgf = true;
    W.pandoraRenderMarket = nw;
    try { (0, eval)('pandoraRenderMarket = window.pandoraRenderMarket'); } catch (e) {}
    return true;
  }

  W.__afkDmgFont = { FONTS: FONTS, owned: owned, using: using, buy: buy, apply: apply, zhNum: zhNum, on: on, pv: pv };
  if (!on()) return;
  var tries = 0;
  (function boot() {
    var a = hookNumber(), b = hookMarket();
    if (a && b) return;
    if (++tries < 40) setTimeout(boot, 500);
  })();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  if (typeof W.loadGame === 'function' && !W.loadGame._afkDmgf) {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); setTimeout(function () { try { apply(); } catch (e) {} }, 300); return r; };
    W.loadGame._afkDmgf = true;
  }
  setInterval(function () { try { var b = document.body, u = using(); if (u && !classic() && !b.classList.contains('dmgf-' + u)) apply(); } catch (e) {} }, 5000);
  console.log('[AFK-dmgfont] \u5df2\u555f\u7528\uff1a\u50b7\u5bb3\u5b57\u9ad4 ' + FONTS.length + ' \u6b3e');
})();

}catch(e){try{console.error("[pack] afk-dmgfont.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'matwh', name: '\u526f\u672c\u6750\u6599\u5f9e\u5009\u5eab\u88dc\u8db3', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u9032\u526f\u672c\u8981\u4ea4\u7684\u6750\u6599\uff08\u661f\u9014\u9060\u5f81\u3001\u6642\u7a7a\u88c2\u75d5\u3001\u6697\u5922\u661f\u8ff4\u3001\u8056\u5730\u3001\u8ecd\u738b\u4e4b\u5ba4\u8207\u796d\u58c7\u7684\u9470\u5319\uff09\u80cc\u5305\u4e0d\u5920\u6642\uff0c\u76f4\u63a5\u5f9e\u5009\u5eab\u88dc\u8db3' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('matwh'))); };
  var n1 = function (it) { return Math.max(1, Math.floor(Number(it && it.cnt) || 1)); };
  var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
  var sys = function (h) { try { if (typeof logSys === 'function' && !(typeof state !== 'undefined' && state && state.ff)) logSys(h); } catch (e) {} };

  var bag = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (a, i) { return a + (i && i.id === id && !i.lock ? n1(i) : 0); }, 0) : 0; };
  var cache = { at: 0, key: null, m: null };
  var whMap = function () {
    if (!on() || typeof _lzGet !== 'function' || typeof whKey !== 'function') return {};
    var k = whKey(), now = Date.now();
    if (cache.m && cache.key === k && now - cache.at < 1500) return cache.m;
    var m = {};
    try {
      var s = _lzGet(k);
      if (s) {
        var tombs = {}; try { tombs = typeof _whTombsRead === 'function' ? _whTombsRead() : {}; } catch (e) {}
        (JSON.parse(s).items || []).forEach(function (i) { if (i && i.id && !i.lock && !(i.uid != null && tombs[i.uid])) m[i.id] = (m[i.id] || 0) + n1(i); });
      }
    } catch (e) { m = {}; }
    cache = { at: now, key: k, m: m };
    return m;
  };
  var wh = function (id) { return whMap()[id] || 0; };
  var total = function (id) { return bag(id) + wh(id); };
  var flush = function () { cache.m = null; };

  
  var pull = function (id, need, extra) {
    var p = P(); if (!p || !id) return false;
    var have = bag(id); if (have >= need) return true;
    if (!on() || typeof loadWarehouse !== 'function' || typeof whTxnCommit !== 'function' || typeof whTxnSnapshot !== 'function') return false;
    var w = loadWarehouse(); if (!w || !Array.isArray(w.items)) return false;
    var avail = w.items.reduce(function (a, i) { return a + (i && i.id === id && !i.lock ? n1(i) : 0); }, 0);
    var want = need - have; if (avail < want) return false;
    var n = Math.min(avail, want + Math.max(0, Math.floor(extra || 0)));
    var snap = whTxnSnapshot(), left = n;
    for (var j = w.items.length - 1; j >= 0 && left > 0; j--) {
      var it = w.items[j]; if (!it || it.id !== id || it.lock) continue;
      var c = n1(it), u = Math.min(c, left); left -= u;
      if (c - u <= 0) w.items.splice(j, 1); else it.cnt = c - u;
    }
    try { gainItem(id, n, true, true); } catch (e) { if (typeof whTxnRestore === 'function') whTxnRestore(snap); return false; }
    if (bag(id) < have + n) { if (typeof whTxnRestore === 'function') whTxnRestore(snap); return false; }   
    var ok = false; try { ok = whTxnCommit(w, snap); } catch (e) { ok = false; }
    flush();
    if (!ok) return false;
    sys('<span class="text-cyan-300">\u5f9e\u5009\u5eab\u53d6\u51fa ' + nm(id) + ' ×' + n.toLocaleString() + '\u3002</span>');
    try { if (typeof renderTabs === 'function' && !(state && state.ff)) renderTabs(true); } catch (e) {}
    return true;
  };
  var txt = function (id) { var b = bag(id), w = wh(id); return w > 0 ? (b + w).toLocaleString() + '\uff08\u80cc\u5305 ' + b.toLocaleString() + '\uff0b\u5009\u5eab ' + w.toLocaleString() + '\uff09' : b.toLocaleString(); };
  W.__afkMatWh = { on: on, bag: bag, wh: wh, total: total, pull: pull, txt: txt, flush: flush };
  if (typeof W.saveWarehouse === 'function') {
    var oSave = W.saveWarehouse;
    W.saveWarehouse = function () { flush(); return oSave.apply(this, arguments); };
  }

  var wrap = function (name, fn) {
    var o = W[name]; if (typeof o !== 'function') { console.warn('[AFK-matwh] \u627e\u4e0d\u5230 ' + name); return; }
    W[name] = function () { try { if (on()) fn.apply(this, arguments); } catch (e) { console.warn('[AFK-matwh] ' + name, e); } return o.apply(this, arguments); };
    try { (0, eval)(name + ' = window.' + name); } catch (e) {}
  };
  var CORE = 'mat_crack_core';
  
  wrap('enterRift', function () { var p = P(); if (p.riftRewardMs == null && !(state && state.riftRun)) pull(CORE, 1); });
  if (typeof W.renderRiftEntrance === 'function') {
    var oEnt = W.renderRiftEntrance;
    W.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try {
        if (on() && container && wh(CORE) > 0) {
          container.querySelectorAll('div.text-xs').forEach(function (d) { if (/\u76ee\u524d\u6301\u6709 \d+/.test(d.innerHTML)) d.innerHTML = d.innerHTML.replace(/\u76ee\u524d\u6301\u6709 [\d,]+/, '\u76ee\u524d\u6301\u6709 ' + txt(CORE)); });
        }
      } catch (e) {}
      return r;
    };
  }
  
  wrap('sanctuaryEnter', function (mapKey, costId) { if (costId) pull(costId, 1); });
  if (typeof W._sanctItemCount === 'function') {
    var oSc = W._sanctItemCount;
    W._sanctItemCount = function (id) { var r = oSc.apply(this, arguments); try { if (on() && (id === 'item_dk_book' || id === 'item_giltas_seal')) r += wh(id); } catch (e) {} return r; };
    try { (0, eval)('_sanctItemCount = window._sanctItemCount'); } catch (e) {}
  }
  wrap('sanctBossRespawnCharge', function () {
    var cost = null; try { cost = SANCT_RESPAWN_COST[mapState.current]; } catch (e) {}
    if (cost) pull(cost, 1, 9);
  });
  
  var needKeyOf = function (v) {
    try { for (var c in MAP_CATEGORIES) { var e = (MAP_CATEGORIES[c] || []).find(function (m) { return m.v === v; }); if (e) return e.needKey || null; } } catch (e) {}
    return null;
  };
  var kingKey = function (v) { try { var kr = KING_ROOMS[v]; return kr ? (kr.key || 'item_king_key') : null; } catch (e) { return null; } };
  wrap('changeMap', function (force) {
    if (force) return;
    var el = document.getElementById('map-select'), tgt = el && el.value;
    if (!tgt || tgt === mapState.current) return;
    var k = needKeyOf(tgt); if (k) pull(k, 1);
  });
  wrap('departToLastBattle', function () { var p = P(), k = kingKey(p.lastBattleMap); if (k) pull(k, 1); });
  wrap('settleDeadMobs', function () { if (state && state._kbVictory) { var k = kingKey(mapState.current); if (k) pull(k, 1, 9); } });
  wrap('kbRoomRespawn', function () { var k = kingKey(mapState.current); if (k) pull(k, 1, 9); });
  if (typeof W.mapOptDisabled === 'function') {
    var oDis = W.mapOptDisabled;
    W.mapOptDisabled = function (m) {
      try { if (m && m.needKey && on() && bag(m.needKey) < 1 && wh(m.needKey) > 0) return oDis.call(this, Object.assign({}, m, { needKey: null })); } catch (e) {}
      return oDis.apply(this, arguments);
    };
    try { (0, eval)('mapOptDisabled = window.mapOptDisabled'); } catch (e) {}
  }
})();

}catch(e){try{console.error("[pack] afk-matwh.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('hades'))); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var DS = W.__afkDreamStarCfg || {};
  var TS = ['afk_ts_contempt_earth', 'afk_ts_contempt_water', 'afk_ts_contempt_wind', 'afk_ts_contempt_fire', 'afk_ts_dark_stardust', 'afk_ts_dream_dust'];
  var FATE = [['royal', '\u738b\u65cf'], ['knight', '\u9a0e\u58eb'], ['elf', '\u5996\u7cbe'], ['mage', '\u6cd5\u5e2b'], ['dark', '\u9ed1\u6697\u5996\u7cbe'], ['dragon', '\u9f8d\u9a0e\u58eb'], ['illusion', '\u5e7b\u8853\u5e2b'], ['warrior', '\u6230\u58eb']];
  var inBag = function (id) { var p = P(); return !!(p && (p.inv || []).some(function (x) { return x && x.id === id && (x.cnt == null || x.cnt > 0); })); };
  var MW = function () { var m = W.__afkMatWh; return m && m.on() ? m : null; };
  var has = function (id) { var m = MW(); return inBag(id) || !!(m && m.wh(id) > 0); };   
  var nm = function (id) { return (DB.items[id] && DB.items[id].n) || id; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var mark = function (ok) { return ok ? '<span class="text-emerald-300">\u2713</span>' : '<span class="text-red-400">\u2717</span>'; };
  var firstDone = function (p) { var r = p && p.afkFinal; return !!(r && !r.pending); };
  var R2 = function () { return W.__afkRebirth2 || null; };

  var info = function () {
    var p = P(); if (!p || !on()) return '';
    if (!(p.rebirth > 0)) {
      var got = TS.filter(has).length;
      return '<div id="afk-hades-info" class="text-xs leading-relaxed bg-slate-950/70 border border-rose-900 rounded p-2 text-slate-200">'
        + '<div class="font-bold text-rose-200">\u6536\u96c6\u6eff\u6750\u6599\uff08\u5171 ' + TS.length + ' \u7a2e\uff09\u5c31\u53ef\u8f49\u751f\uff08\u76ee\u524d ' + got + '\uff0f' + TS.length + '\uff09</div>'
        + TS.map(function (id) { return mark(has(id)) + ' ' + esc(nm(id)); }).join('\u3001')
        + '<div>\u53e6\u5916\u8981 ' + mark((p.lv || 1) >= 100) + ' Lv100\u3001' + mark(firstDone(p)) + ' \u5148\u6311\u6230\u904e\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\uff08\u5e2d\u7433\u795e\u6bbf\uff0c\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\uff09\u3002' + (MW() ? '' : '\u6750\u6599\u8981\u653e\u5728\u80cc\u5305\u88e1\u3002') + '</div></div>';
    }
    if (p.rebirth === 1) {
      var r = R2(), rec = r && r.rec2 ? r.rec2(p) : null, got2 = FATE.filter(function (f) { return has('afk_fate_' + f[0]); }).length;
      return '<div id="afk-hades-info" class="text-xs leading-relaxed bg-slate-950/70 border border-rose-900 rounded p-2 text-slate-200">'
        + '<div class="font-bold text-rose-200">\u7b2c\u4e8c\u6b21\u8f49\u751f\u8981\uff1a\u516b\u8077\u696d\u7684\u4e0d\u5c48\u7684\u547d\u904b\uff08\u76ee\u524d ' + got2 + '\uff0f8\uff09</div>'
        + FATE.map(function (f) { return mark(has('afk_fate_' + f[0])) + ' ' + f[1]; }).join('\u3001')
        + '<div>\u53e6\u5916\u8981 ' + mark(!!(r && r.breaker && r.breaker(p))) + ' \u6253\u8d0f\u4e8c\u8f49\u6c7a\u6230\uff08\u5e2d\u7433\u795e\u6bbf\uff0c\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\uff09\u3001' + mark((p.lv || 1) >= 150) + ' Lv150\u3002\u4e0d\u5c48\u7684\u547d\u904b\u5728\u6697\u5922\u661f\u8ff4\u6253\u982d\u76ee\u53d6\u5f97\u3002</div></div>';
    }
    return '';
  };
  if (typeof W.renderRiftEntrance === 'function') {
    var oEnt = W.renderRiftEntrance;
    W.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try { var b = container && container.querySelector('#afk-hades-btn'); if (b && !container.querySelector('#afk-hades-info')) { var h = info(); if (h) b.insertAdjacentHTML('afterend', h); } } catch (e) { console.warn('[AFK-hadesinfo]', e); }
      return r;
    };
  }
  
  var wrapHades = function () {
    if (typeof W.enterHades !== 'function' || W.enterHades.__afkHi) return;
    var o = W.enterHades;
    W.enterHades = function () {
      try {
        var p = P(), MW = W.__afkMatWh;
        
        if (p && !(p.rebirth > 0) && on() && MW && MW.on() && !(typeof state !== 'undefined' && state && state.riftRun)) {
          TS.forEach(function (id) { if (!inBag(id) && MW.wh(id) > 0) MW.pull(id, 1); });
        }
      } catch (e) {}
      return o.apply(this, arguments);
    };
    W.enterHades.__afkHi = true;
    W.unlockHades = W.enterHades;
  };
  wrapHades(); W.addEventListener('load', wrapHades);

  
  var hint = function () {
    var p = P(); if (!p || !on() || p.rebirth > 0) return;
    var r = p.afkFinal; if (!r || r.pending || r.hadesHint) return;
    r.hadesHint = true;
    var miss = TS.filter(function (id) { return !has(id); }).map(nm);
    try {
      logSys('<span class="font-bold" style="color:#fda4af;">\u26b0\ufe0f \u4e0d\u8ad6\u8f38\u8d0f\uff0c\u8f2a\u8ff4\u7684\u9580\u5df2\u7d93\u70ba\u4f60\u6253\u958b\u2014\u2014\u5230\u300c\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u300d\u6309\u300c\u51a5\u738b\u57df\u300d\u8f49\u751f\u3002</span>'
        + '<span class="text-amber-200">\u8981\u6536\u96c6\u6eff ' + TS.length + ' \u7a2e\u6642\u7a7a\u6750\u6599' + (miss.length ? '\uff08\u9084\u7f3a\uff1a' + esc(miss.join('\u3001')) + '\uff09' : '\uff08\u5df2\u7d93\u96c6\u9f4a\uff09') + '\uff0c\u4e26\u5230 Lv100\u3002</span>');
    } catch (e) {}
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick, n = 0;
    W.tick = function () {
      var res = oTick.apply(this, arguments);
      if (++n % 10 === 0) { try { hint(); } catch (e) {} }
      return res;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  W.__afkHadesInfo = { info: info, hint: hint, TS: TS };
})();

}catch(e){try{console.error("[pack] afk-hadesinfo.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'riftchain', name: '\u6642\u7a7a\u88c2\u75d5\u9023\u7e8c\u6311\u6230', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u6642\u7a7a\u88c2\u75d5\u5165\u53e3\u53ef\u4ee5\u8a2d\u5b9a\u9023\u7e8c\u6311\u6230 1\uff5e10 \u8d9f\uff1a\u6bcf\u8d9f\u7d50\u675f\u81ea\u52d5\u9818\u53d6\u734e\u52f5\uff0c\u518d\u81ea\u52d5\u9032\u4e0b\u4e00\u8d9f' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('riftchain'))); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var MAX = 10, ENTRY = 'town_rift';
  var chain = function () { return S()._afkRiftChain || null; };
  var stop = function (why) {
    var c = chain(); if (!c) return;
    S()._afkRiftChain = null;
    sys('<span class="text-violet-300">\u6642\u7a7a\u88c2\u75d5\u9023\u7e8c\u6311\u6230\u7d50\u675f\uff1a\u5b8c\u6210 ' + c.run + '\uff0f' + c.total + ' \u8d9f' + (why ? '\uff08' + why + '\uff09' : '') + '\u3002</span>');
    redraw();
  };
  var redraw = function () { try { var c = document.getElementById('interaction-content'); if (c && c.querySelector('#afk-rc-box') && typeof W.renderRiftEntrance === 'function') { c.innerHTML = ''; W.renderRiftEntrance(c); } } catch (e) {} };
  var claim = function () { var p = P(); if (p && p.riftRewardMs != null && typeof W.claimRiftReward === 'function') { try { W.claimRiftReward(); } catch (e) { console.warn('[AFK-riftchain] claim', e); } } };
  var enter = function () { try { W.enterRift(); } catch (e) { console.warn('[AFK-riftchain] enter', e); } return !!S().riftRun; };

  W.afkRiftChainStart = function () {
    var p = P(); if (!p || !on()) return;
    if (S().riftRun) { sys('<span class="text-amber-300">\u4f60\u5df2\u7d93\u5728\u6642\u7a7a\u88c2\u75d5\u88e1\u3002</span>'); return; }
    var sel = document.getElementById('afk-rc-n'), n = Math.max(1, Math.min(MAX, Math.floor(Number(sel && sel.value) || 1)));
    try { localStorage.setItem('afk_riftchain_n', String(n)); } catch (e) {}
    claim();
    S()._afkRiftChain = { total: n, run: 0, manual: false };
    if (!enter()) { S()._afkRiftChain = null; return; }
    chain().run = 1;
    sys('<span class="text-violet-300 font-bold">\u6642\u7a7a\u88c2\u75d5\u9023\u7e8c\u6311\u6230\u958b\u59cb\uff1a\u7b2c 1\uff0f' + n + ' \u8d9f\u3002</span>');
  };
  W.afkRiftChainStop = function () { stop('\u4f60\u6309\u4e86\u505c\u6b62'); };

  
  if (typeof W.changeMap === 'function') {
    var oCM = W.changeMap;
    W.changeMap = function (force) {
      try { var c = chain(); if (c && !force && S().riftRun) { var el = document.getElementById('map-select'); if (el && el.value !== mapState.current) c.manual = true; } } catch (e) {}
      return oCM.apply(this, arguments);
    };
    try { (0, eval)('changeMap = window.changeMap'); } catch (e) {}
  }
  if (typeof W.riftEvacuate === 'function') {
    var oEv = W.riftEvacuate;
    W.riftEvacuate = function () { try { var c = chain(); if (c && S().riftRun) c.manual = true; } catch (e) {} return oEv.apply(this, arguments); };
    try { (0, eval)('riftEvacuate = window.riftEvacuate'); } catch (e) {}
  }
  var next = function (tries) {
    var c = chain(); if (!c) return;
    var p = P(); if (!p) { S()._afkRiftChain = null; return; }
    if (S().riftRun) return;
    if (p.dead || (typeof mapState !== 'undefined' && mapState.current !== ENTRY)) {
      if (tries < 5) { setTimeout(function () { next(tries + 1); }, 1500); return; }
      stop('\u4f60\u4e0d\u5728\u6642\u7a7a\u88c2\u75d5\u5165\u53e3'); return;
    }
    claim();
    if (c.run >= c.total) { S()._afkRiftChain = null; sys('<span class="text-violet-300 font-bold">\u6642\u7a7a\u88c2\u75d5\u9023\u7e8c\u6311\u6230\u5b8c\u6210\uff1a\u5171 ' + c.total + ' \u8d9f\u3002</span>'); redraw(); return; }
    if (!enter()) { stop('\u6c92\u8fa6\u6cd5\u518d\u9032\u5165\uff0c\u9f9c\u88c2\u4e4b\u6838\u53ef\u80fd\u4e0d\u5920\u4e86'); return; }
    c.run++;
    sys('<span class="text-violet-300 font-bold">\u6642\u7a7a\u88c2\u75d5\u9023\u7e8c\u6311\u6230\uff1a\u7b2c ' + c.run + '\uff0f' + c.total + ' \u8d9f\u3002</span>');
  };
  if (typeof W.riftEndRun === 'function') {
    var oEnd = W.riftEndRun;
    W.riftEndRun = function () {
      var was = !!S().riftRun, ds = !!S().dreamStar;
      var r = oEnd.apply(this, arguments);
      try {
        var c = chain();
        if (c && was && !ds && !S().riftRun) {
          if (c.manual) stop('\u4f60\u81ea\u5df1\u96e2\u958b\u4e86\u6642\u7a7a\u88c2\u75d5');
          else setTimeout(function () { next(0); }, 1500);
        }
      } catch (e) { console.warn('[AFK-riftchain] end', e); }
      return r;
    };
    try { (0, eval)('riftEndRun = window.riftEndRun'); } catch (e) {}
  }

  
  if (typeof W.renderRiftEntrance === 'function') {
    var oEnt = W.renderRiftEntrance;
    W.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try {
        if (!on() || !container || container.querySelector('#afk-rc-box')) return r;
        var btn = container.querySelector('button[onclick="enterRift()"]'); if (!btn) return r;
        var c = chain(), def = 3; try { def = Math.max(1, Math.min(MAX, Number(localStorage.getItem('afk_riftchain_n')) || 3)); } catch (e) {}
        var opts = ''; for (var i = 1; i <= MAX; i++) opts += '<option value="' + i + '"' + (i === def ? ' selected' : '') + '>' + i + ' \u8d9f</option>';
        var h = '<div id="afk-rc-box" class="flex items-center gap-2 bg-slate-900/70 border border-violet-700 rounded-lg p-2 text-sm text-slate-200">'
          + (c ? '<span class="flex-1">\u9023\u7e8c\u6311\u6230\u4e2d\uff1a\u7b2c ' + c.run + '\uff0f' + c.total + ' \u8d9f</span><button type="button" class="btn py-1 px-3 font-bold bg-red-950 border border-red-700 text-red-200" onclick="afkRiftChainStop()">\u505c\u6b62</button>'
            : '<span class="flex-1">\u9023\u7e8c\u6311\u6230\uff08\u6bcf\u8d9f\u7d50\u675f\u81ea\u52d5\u9818\u734e\u3001\u518d\u9032\u4e0b\u4e00\u8d9f\uff09</span><select id="afk-rc-n" class="bg-slate-800 border border-slate-600 rounded px-1 py-1">' + opts + '</select>'
              + '<button type="button" class="btn py-1 px-3 font-bold bg-violet-800 border border-violet-400 text-white" onclick="afkRiftChainStart()">\u9023\u7e8c\u6311\u6230</button>')
          + '</div>';
        btn.insertAdjacentHTML('afterend', h);
      } catch (e) { console.warn('[AFK-riftchain] ui', e); }
      return r;
    };
  }
  W.__afkRiftChain = { chain: chain, stop: stop, next: next, MAX: MAX };
})();

}catch(e){try{console.error("[pack] afk-riftchain.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'partylead', name: '\u968a\u4f0d\u63db\u968a\u9577', group: '\u904a\u6232\u4ecb\u9762', seal: true,
    desc: '\u50ad\u5175\u7ba1\u7406\u756b\u9762\u53ef\u4ee5\u6307\u5b9a\u4efb\u4e00\u968a\u54e1\u7576\u968a\u9577\uff0c\u539f\u672c\u7684\u968a\u9577\u8b8a\u6210\u968a\u54e1\uff0c\u4e0d\u7528\u89e3\u6563\u91cd\u7d44' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('partylead'))); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var inTown = function () { return !!(typeof mapState !== 'undefined' && mapState && String(mapState.current || '').indexOf('town_') === 0); };
  var busy = function () {
    try { if (W.__afk && typeof W.__afk.busy === 'function' && W.__afk.busy()) return true; } catch (e) {}
    try { if (typeof catchupActive === 'function' && catchupActive()) return true; } catch (e) {}
    return false;
  };

  var swap = function (slotN) {
    var p = P(); slotN = String(slotN);
    if (!p || !on()) return { ok: false, msg: '\u76ee\u524d\u4e0d\u80fd\u63db\u968a\u9577\u3002' };
    if (!inTown()) return { ok: false, msg: '\u53ea\u80fd\u5728\u5b89\u5168\u5340\u63db\u968a\u9577\u3002' };
    if (busy()) return { ok: false, msg: '\u96e2\u7dda\u7d50\u7b97\u4e2d\uff0c\u7d50\u675f\u5f8c\u624d\u80fd\u63db\u968a\u9577\u3002' };
    if (typeof state !== 'undefined' && state && (state.riftRun || state.antharas || state._afkFinal)) return { ok: false, msg: '\u526f\u672c\u88e1\u4e0d\u80fd\u63db\u968a\u9577\u3002' };
    var allies = (p.allies || []).filter(Boolean), idx = -1;
    allies.forEach(function (a, i) { if (String(a._slot) === slotN) idx = i; });
    if (idx < 0) return { ok: false, msg: '\u9019\u500b\u89d2\u8272\u4e0d\u5728\u968a\u4f0d\u88e1\u3002' };
    if (typeof slotSummary === 'function' && !slotSummary(slotN)) return { ok: false, msg: '\u5b58\u6a94 ' + slotN + ' \u6c92\u6709\u89d2\u8272\u3002' };
    var oldSlot = String(currentSlot), oldName = p.name || ('\u5b58\u6a94 ' + oldSlot), newName = allies[idx]._allyName || ('\u5b58\u6a94 ' + slotN);
    var order = allies.map(function (a) { return String(a._slot); }); order[idx] = oldSlot;
    
    allies.forEach(function (a) {
      try { if (typeof snapshotMercPrefs === 'function') snapshotMercPrefs(a); } catch (e) {}
      try { if (typeof _settleAllyExp === 'function') _settleAllyExp(a, 'dismiss'); } catch (e) {}
    });
    
    
    var carry = {};
    try { allies.forEach(function (a) { var k = a && a.enSeed; if (k && p.mercPrefs && p.mercPrefs[k]) carry[k] = JSON.parse(JSON.stringify(p.mercPrefs[k])); }); } catch (e) {}
    p.allies = [];
    try { saveGame(); } catch (e) {}
    try { if (typeof syncMercenaryEmploymentRegistry === 'function') syncMercenaryEmploymentRegistry(true); } catch (e) {}
    
    try { if (W.__afk && W.__afk.stamp) W.__afk.stamp(); } catch (e) {}
    var left = false;
    try { left = (typeof returnToCharacterSelect === 'function') && returnToCharacterSelect(); } catch (e) {}
    if (!left) { try { saveGame(); } catch (e) {} }
    currentSlot = Number(slotN);
    W.loadGame();
    var np = P();
    if (!np || String(currentSlot) !== slotN) return { ok: false, msg: '\u63db\u968a\u9577\u5931\u6557\uff1a\u8b80\u4e0d\u5230\u5b58\u6a94 ' + slotN + '\u3002' };
    
    if ((np.allies || []).length) {
      np.allies.filter(Boolean).forEach(function (a) {
        try { if (typeof snapshotMercPrefs === 'function') snapshotMercPrefs(a); } catch (e) {}
        try { if (typeof _settleAllyExp === 'function') _settleAllyExp(a, 'dismiss'); } catch (e) {}
      });
      np.allies = [];
      try { saveGame(); } catch (e) {}
      try { if (typeof syncMercenaryEmploymentRegistry === 'function') syncMercenaryEmploymentRegistry(true); } catch (e) {}
    }
    try { if (Object.keys(carry).length) { if (!np.mercPrefs || typeof np.mercPrefs !== 'object') np.mercPrefs = {}; Object.keys(carry).forEach(function (k) { np.mercPrefs[k] = carry[k]; }); } } catch (e) {}
    
    var back = 0;
    order.forEach(function (s) {
      try { toggleAlly(s); } catch (e) { console.warn('[AFK-partylead] toggleAlly', e); }
      if ((np.allies || []).some(function (a) { return a && String(a._slot) === s; })) back++;
    });
    var msg = esc(newName) + ' \u6210\u70ba\u968a\u9577\uff0c' + esc(oldName) + ' \u56de\u5230\u968a\u54e1\u7684\u4f4d\u7f6e' + (back < order.length ? '\uff08' + (order.length - back) + ' \u540d\u968a\u54e1\u6c92\u6709\u56de\u5230\u968a\u4f0d\uff0c\u770b\u4e0a\u9762\u7684\u8a0a\u606f\uff09' : '') + '\u3002';
    sys('<span class="text-emerald-300 font-bold">' + msg + '</span>');
    try { updateUI(); renderTabs(true); } catch (e) {}
    return { ok: true, msg: msg, back: back, order: order };
  };
  W.afkPartyLeader = function (slotN) {
    var p = P(); if (!p) return;
    var a = (p.allies || []).find(function (x) { return x && String(x._slot) === String(slotN); });
    if (!a) return;
    var go = function () { var r = swap(slotN); if (!r.ok) sys('<span class="text-red-400">' + esc(r.msg) + '</span>'); };
    var m = '\u8b93 ' + (a._allyName || ('\u5b58\u6a94 ' + slotN)) + ' \u7576\u968a\u9577\uff1f\n\u4f60\u73fe\u5728\u7684\u89d2\u8272\u6703\u63db\u6210\u4ed6\uff0c\u539f\u672c\u7684\u4f60\u56de\u5230\u4ed6\u7684\u4f4d\u7f6e\u7576\u968a\u54e1\uff1b\u5176\u4ed6\u968a\u54e1\u4e0d\u8b8a\u3002';
    if (W.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u63db\u968a\u9577', message: m, okText: '\u63db\u968a\u9577', cancelText: '\u53d6\u6d88', onOk: go });
    else if (confirm(m)) go();
  };

  if (typeof W.renderAllyNPC === 'function') {
    var oR = W.renderAllyNPC;
    W.renderAllyNPC = function (div) {
      var r = oR.apply(this, arguments);
      try {
        if (!on() || !div) return r;
        div.querySelectorAll('button[onclick^="dismissAlly("]').forEach(function (b) {
          var m = /dismissAlly\('([^']+)'\)/.exec(b.getAttribute('onclick') || ''); if (!m || b.parentElement.querySelector('[data-afk-lead]')) return;
          var nb = document.createElement('button');
          nb.type = 'button'; nb.className = 'btn py-1 px-3 text-sm font-bold bg-violet-950 border-violet-700 text-violet-100';
          nb.setAttribute('data-afk-lead', m[1]); nb.textContent = '\u7576\u968a\u9577';
          nb.addEventListener('click', function (e) { e.stopPropagation(); W.afkPartyLeader(m[1]); });
          b.parentElement.insertBefore(nb, b);
        });
      } catch (e) { console.warn('[AFK-partylead] ui', e); }
      return r;
    };
    try { (0, eval)('renderAllyNPC = window.renderAllyNPC'); } catch (e) {}
  }
  W.__afkPartyLead = { swap: swap };
})();



(function () {
  'use strict';
  var W = window;
  var fix = function () { try { if (typeof state !== 'undefined' && state && state._junkSellAt != null && state._junkSellAt - (state.ticks || 0) > 6000) state._junkSellAt = null; } catch (e) {} };
  if (typeof W.loadGame === 'function' && !W.loadGame._afkJunkAt) {
    var oLoad = W.loadGame;
    W.loadGame = function () { var r = oLoad.apply(this, arguments); try { if (typeof state !== 'undefined' && state) state._junkSellAt = null; } catch (e) {} return r; };
    W.loadGame._afkJunkAt = true;
    Object.keys(oLoad).forEach(function (k) { if (!(k in W.loadGame)) W.loadGame[k] = oLoad[k]; });
  }
  setInterval(fix, 5000);
})();

}catch(e){try{console.error("[pack] afk-partylead.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bossdrain', name: '\u738b\u7684\u6b98\u97ff\uff08\u526f\u672c\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u526f\u672c\u8207\u6642\u7a7a\u88c2\u75d5\u88e1\u738b\u5012\u4e0b\u6642\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 MP 10%\uff08MP \u4e0d\u5230 10% \u7684\u4eba\u6539\u5931\u53bb\u6700\u5927 HP 10%\uff09' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var drainOn = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('bossdrain'))); };
  var hiddenOn = function () { if (W.__afkTestNoCorpse) return false; var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('hiddenbonus'))); };   
  var dreamOn = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) { return false; } };
  var CFG = { mp: 0.10, hp: 0.10, corpse: 0.03 };
  var SANCT = ['dark_elf_sanctuary', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'];
  var instance = function () {
    try {
      var st = S(), c = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
      if (!c || c.indexOf('town_') === 0) return false;
      if (st.riftRun || st.dreamStar || st._afkFinal || st.antharas) return true;
      if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[c]) return true;
      if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(c) >= 0) return true;
      if (SANCT.indexOf(c) >= 0) return true;
      return /^afk_/.test(c) && c !== 'afk_dummy';
    } catch (e) { return false; }
  };
  var members = function () {
    var p = P(), out = []; if (!p) return out;
    if (!p.dead && p.hp > 0) out.push(p);
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) out.push(a); });
    return out;
  };
  var clog = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };

  var drain = function () {
    var p = P(), n = 0;
    members().forEach(function (t) {
      var self = t === p, mmp = Math.max(0, Number(t.mmp) || 0), mp = Math.max(0, Number(t.mp) || 0);
      if (mmp > 0 && mp >= mmp * CFG.mp) { t.mp = Math.max(0, mp - Math.floor(mmp * CFG.mp)); n++; return; }
      var mhp = Math.max(1, Number(t.mhp) || 1), cut = Math.floor(mhp * CFG.hp);
      if (self) p.hp = Math.max(1, (Number(p.hp) || 1) - cut); else t.curHp = Math.max(1, (Number(t.curHp) || 1) - cut);
      n++;
    });
    if (n) clog('<span class="font-bold" style="color:#a78bfa">\u3010\u738b\u7684\u6b98\u97ff\u3011</span>\u738b\u5012\u4e0b\u7684\u9918\u6ce2\u6383\u904e\u5168\u968a\uff1a\u5931\u53bb\u6700\u5927 MP \u7684 ' + Math.round(CFG.mp * 100) + '%\uff08MP \u4e0d\u5920\u7684\u4eba\u6539\u5931\u53bb\u6700\u5927 HP \u7684 ' + Math.round(CFG.hp * 100) + '%\uff09\u3002');
  };
  var corpse = function (pct) {
    var p = P(), dead = false; pct = pct || CFG.corpse;
    members().forEach(function (t) {
      if (dead) return;
      var dmg = Math.max(1, Math.floor((Number(t.mhp) || 1) * pct));
      if (typeof W.__afkTrueCut === 'function') { try { dmg = W.__afkTrueCut(t, dmg); } catch (e) {} }
      if (typeof W.__afkShieldEat === 'function') dmg = W.__afkShieldEat(t, dmg);   
      if (!(dmg > 0)) return;
      if (t === p) { p.hp -= dmg; if (p.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); dead = true; } }
      else { t.curHp -= dmg; if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; } }
    });
  };

  
  
  var CB = { win: 20, dur: 50, first: 0.03, inc: 0.005, cap: 0.06, dps: 0.03, n: 0, until: 0, cur: [] };
  var cbTick = function () {
    var t = Number(S().ticks) || 0;
    if (!hiddenOn() || !dreamOn() || (typeof mapState !== 'undefined' && /^town_/.test(String(mapState.current || '')))) { CB.n = 0; CB.cur.length = 0; return; }
    if (CB.n && t >= CB.until) { var tot = Math.min(CB.cap, CB.first + CB.inc * (CB.n - 1)); CB.cur.push({ ps: tot * 10 / CB.dur, until: t + CB.dur }); CB.n = 0; }
    if (!CB.cur.length || t % 10) return;
    var sum = 0; CB.cur = CB.cur.filter(function (e) { if (e.until > t) { sum += e.ps; return true; } return false; });
    var d = Math.min(CB.dps, sum); if (d > 0 && P() && !P().dead) { corpse(d); CB.pct = (CB.pct || 0) + d; }
  };
  var bindCb = function () { var X = W.__afkProc; if (X && X.on && !bindCb.done) { X.on('tick', cbTick); bindCb.done = true; } };
  bindCb(); W.addEventListener('load', function () { setTimeout(bindCb, 200); });

  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null, was = !!(m && m._dead);
      var r = oKill.apply(this, arguments);
      try {
        if (m && m._dead && !was && !m._afkBd && P()) {
          m._afkBd = true;
          if (m.boss && drainOn() && instance()) {
            
            var tk0 = Number(S().ticks) || 0, inRift = !!(S().riftRun && mapState.current === 'rift_battle');
            if (!inRift || !(W.__afkDrainAt != null && tk0 - W.__afkDrainAt < 10 && tk0 >= W.__afkDrainAt)) { if (inRift) W.__afkDrainAt = tk0; drain(); }
          }
          if (m.race !== '\u5efa\u7bc9' && !m._dsBlast && hiddenOn() && dreamOn() && !P().dead) { if (!CB.n) CB.until = (Number(S().ticks) || 0) + CB.win; CB.n++; }   
        }
      } catch (e) { console.warn('[AFK-bossdrain]', e); }
      return r;
    };
  }
  W.__afkBossDrain = { CFG: CFG, CB: CB, instance: instance, drain: drain, corpse: corpse };
})();

}catch(e){try{console.error("[pack] afk-bossdrain.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'charmrework', name: '\u8ff7\u9b45\u8853\u6539\u7248', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u6240\u6709\u8077\u696d\u90fd\u80fd\u5b78\u8ff7\u9b45\u8853\uff1b\u6210\u529f\u7387\u770b\u9b45\u529b\u3001\u667a\u529b\u3001\u7cbe\u795e\u8207\u602a\u7269\u9b54\u9632\uff1b\u53ef\u4ee5\u8ff7\u9b45\u982d\u76ee\uff085%\uff09\uff0c\u4f46\u982d\u76ee\u6703\u53cd\u566c\u4f60\u7684\u968a\u4f0d' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };
  var on = function () { var p = P(); return (!T || T.enabled('charmrework')) && !!(p && !p.classicMode); };
  
  var ruleOn = function () { var p = P(); return (!T || T.enabled('charmrework')) && !(p && p.classicMode); };
  var SK = 'sk_charm';
  var CFG = { mp: 200, cdTicks: 50, durTicks: 9000, resist: 5, bossRate: 5, splash: 0.30, killEvery: 1800, killPct: 15,
    lvMain: 20, lvOther: 40, mainCls: { mage: 1, royal: 1 } };
  var clog = function (h, kind) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, kind || 'magic'); } catch (e) {} };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var mobName = function (m) { return '<span class="' + (typeof getMobColor === 'function' ? getMobColor(m.lv) : '') + '">' + m.n + '</span>'; };

  
  var charmValue = function (cha, int, wis, mr) {
    var v = Math.floor(Number(cha) || 0) + Math.floor((Number(int) || 0) / 3) + Math.floor((Number(wis) || 0) / 5) - Math.floor(Number(mr) || 0);
    if (v < 0) v = -v;
    while (v > 100) v = v % 100;
    return v;
  };
  var rateFor = function (p, t) {
    if (t && t.boss) return CFG.bossRate;
    var d = (p && p.d) || {};
    return charmValue(d.cha, d.int, d.wis, t ? t.mr : 0);
  };
  
  var rollCharm = function (p, t) {
    if (t.boss) return Math.random() * 100 < CFG.bossRate ? 'ok' : 'fail';
    if (Math.random() * 100 < CFG.resist) return 'resist';
    return Math.random() * 100 < rateFor(p, t) ? 'ok' : 'fail';
  };
  var blockedTarget = function (t) {
    if (!t) return '\u6c92\u6709\u76ee\u6a19\u3002';
    if (t.noCharm) return '\u9019\u500b\u76ee\u6a19\u7121\u6cd5\u88ab\u8ff7\u9b45\u3002';
    if (t.trollPlayer || t._pvpDuelFoe || t._afkFinal || t._afkApostle) return '\u9019\u500b\u76ee\u6a19\u7121\u6cd5\u88ab\u8ff7\u9b45\u3002';
    try { if (typeof isSiegeArea === 'function' && isSiegeArea(mapState.current)) return '\u653b\u57ce\u5340\u7121\u6cd5\u4f7f\u7528\u8ff7\u9b45\u8853\u3002'; } catch (e) {}
    return '';
  };

  
  var reqLv = function (cls) { return CFG.mainCls[cls] ? CFG.lvMain : CFG.lvOther; };
  if (typeof W.skillReqLv === 'function') {
    var oReq = W.skillReqLv;
    W.skillReqLv = function (sk, skId) {
      if ((skId === SK || (sk && DB.skills[SK] === sk)) && on()) return reqLv(P().cls);
      return oReq.apply(this, arguments);
    };
  }

  
  var DESC = '\u53ea\u80fd\u624b\u52d5\u65bd\u653e\uff1b\u51b7\u537b 5 \u79d2\u3001\u6301\u7e8c 15 \u5206\u9418\uff0c\u540c\u6642\u53ea\u80fd\u6709 1 \u96bb\u50d5\u4eba\u3002\u6210\u529f\u7387\u770b\u9b45\u529b\u3001\u667a\u529b\u3001\u7cbe\u795e\u8207\u76ee\u6a19\u7684\u9b54\u9632\uff08\u9b45\u529b\u5f71\u97ff\u6700\u5927\uff09\uff0c\u76ee\u6a19\u53e6\u6709 5% \u6a5f\u7387\u62b5\u6297\uff1b\u5c0d\u982d\u76ee\u56fa\u5b9a 5%\u3002\u88ab\u8ff7\u9b45\u7684\u982d\u76ee\u4e00\u822c\u653b\u64ca\u7167\u539f\u672c\u7684\u50b7\u5bb3\u3001\u540c\u6642\u6ce2\u53ca\u4f60\u65b9\u89d2\u8272 30%\u3001\u65bd\u653e\u6280\u80fd\u4e5f\u6703\u6253\u5230\u4f60\u65b9\u5168\u9ad4\uff0c\u800c\u4e14\u53ef\u80fd\u6bba\u6b7b\u968a\u4f0d\u4e2d\u7684\u4e00\u540d\u89d2\u8272\uff1b15 \u5206\u9418\u4e00\u5230\u8ff7\u9b45\u4e00\u5b9a\u89e3\u9664\u3002';
  try {
    var skd = DB.skills[SK];
    if (skd) {
      var baseMp = skd.mp;
      Object.defineProperty(skd, 'mp', { configurable: true, enumerable: true, get: function () { return ruleOn() ? CFG.mp : baseMp; }, set: function () {} });
      Object.defineProperty(skd, 'desc', { configurable: true, enumerable: true, get: function () { return ruleOn() ? DESC : undefined; }, set: function () {} });
    }
  } catch (e) { console.warn('[AFK-charm] skill data', e); }

  
  var snapMob = function (t) {
    var o = {};
    try {
      Object.keys(t).forEach(function (k) {
        if (k.charAt(0) === '_' || k === 'st') return;
        var v = t[k]; if (typeof v === 'function') return;
        o[k] = v;
      });
      o = JSON.parse(JSON.stringify(o));
    } catch (e) { o = { n: t.n, lv: t.lv, boss: true, hp: t.hp, mr: t.mr, dmg: t.dmg, db: t.db, e: t.e }; }
    o.curHp = o.hp || 1; o.uid = 'afk-charm-' + (t.uid || now()); o._afkCharmSnap = true;
    return o;
  };
  var cast = function () {
    var p = P(), sk = DB.skills[SK];
    if (!p || !sk || (p.skills || []).indexOf(SK) < 0) return;
    if (typeof inAbsBarrier === 'function' && inAbsBarrier()) { sys('\u7d55\u5c0d\u5c4f\u969c\u671f\u9593\u8207\u4e16\u754c\u9694\u7d55\uff0c\u7121\u6cd5\u884c\u52d5\u3002'); return; }
    var st = p.statuses || {};
    if (st.silence > 0 || st.magicseal > 0) { sys('\u4f60\u88ab\u6c89\u9ed8\uff0f\u9b54\u6cd5\u5c01\u5370\uff0c\u7121\u6cd5\u65bd\u653e\u9b54\u6cd5\u3002'); return; }
    if (st.stun > 0 || st.freeze > 0 || st.stone > 0 || st.paralyze > 0 || st.sleep > 0) { sys('\u4f60\u76ee\u524d\u7121\u6cd5\u884c\u52d5\u3002'); return; }
    var granted = p.grantedSkills && p.grantedSkills.indexOf(SK) >= 0;
    if (!granted && p.lv < reqLv(p.cls)) { sys('\u7b49\u7d1a\u4e0d\u8db3\uff0c\u7121\u6cd5\u4f7f\u7528\u6b64\u6280\u80fd\u3002'); return; }
    if ((p.manualCd[SK] || 0) > 0) { sys('\u6280\u80fd\u51b7\u537b\u4e2d\u3002'); return; }
    if (p.d && p.d.charmOnHit) { sys('\u88dd\u5099\u65af\u514b\u5df4\u5973\u7687\u7684\u9b45\u60d1\u4e4b\u543b\u6642\uff0c\u8ff7\u9b45\u8853\u6703\u6539\u70ba\u547d\u4e2d\u5f8c\u81ea\u52d5\u65bd\u5c55\u3002'); return; }
    if (p.charmed) { sys('\u4f60\u5df2\u7d93\u6709\u4e00\u96bb\u88ab\u8ff7\u9b45\u7684\u50d5\u4eba\u4e86\uff08\u540c\u6642\u53ea\u80fd\u6709 1 \u96bb\uff09\u3002'); return; }
    var t = (typeof getTarget === 'function') ? getTarget() : null;
    var why = blockedTarget(t); if (why) { sys(why); return; }
    if ((p.mp || 0) < CFG.mp) { sys('MP \u4e0d\u8db3\uff08\u9700\u8981 ' + CFG.mp + '\uff09\u3002'); return; }
    var mp0 = p.mp;
    p.mp -= CFG.mp;
    p.manualCd[SK] = CFG.cdTicks;
    var r = rollCharm(p, t);
    if (r === 'ok') {
      var idx = mapState.mobs.findIndex(function (m) { return m && m.uid === t.uid; });
      p.buffs = p.buffs || {};
      p.buffs[SK] = Math.ceil(CFG.durTicks / 10);
      p.charmed = {
        skId: SK, n: '\u8ff7\u9b45\uff1a' + t.n, dmgDice: t.dmg && t.dmg[1] ? t.dmg : [1, 4],
        interval: Math.max(10, Math.floor((t.atkSpd || 2) * 10)), ele: 'none', kind: 'melee',
        hitBonus: (t.hit || 0), proc: null, cd: 10, endTick: now() + CFG.durTicks + 10,
        _afkC: { boss: !!t.boss, el: 0, killed: 0, db: Number(t.db) || 0 }
      };
      if (t.boss) p.charmed._afkMob = snapMob(t);
      clog(mobName(t) + ' \u6210\u70ba\u4f60\u7684\u50d5\u4eba\u3002' + (t.boss ? '<span class="text-rose-400 font-bold">\u7260\u7684\u529b\u91cf\u4e5f\u5728\u4fb5\u8755\u4f60\u7684\u968a\u4f0d\u2026\u2026</span>' : ''));
      try { if (typeof playSpellFx === 'function') playSpellFx(sk.n, t); } catch (e) {}
      if (idx !== -1) { mapState.mobs[idx] = null; try { renderMobs(); } catch (e) {} }
    } else clog(r === 'resist' ? mobName(t) + ' \u62b5\u6297\u4e86\u8ff7\u9b45\u8853\u3002' : '\u8ff7\u9b45\u8853\u5931\u6557\u4e86\u3002', 'miss');
    try { if (typeof manaMasteryRefund === 'function' && (typeof _afkM === 'function' ? _afkM(p, 'i_mana') : p.mastery === 'i_mana')) manaMasteryRefund(mp0 - p.mp); } catch (e) {}
    try { calcStats(); updateUI(); } catch (e) {}
  };
  if (typeof W.manualCast === 'function') {
    var oMC = W.manualCast;
    W.manualCast = function (skId) {
      if (skId !== SK || !on()) return oMC.apply(this, arguments);
      try { if (mapState && mapState.current === 'afk_dummy') return oMC.apply(this, arguments); } catch (e) {}   
      return cast();
    };
  }

  
  var party = function () {
    var p = P(), out = []; if (!p) return out;
    if (!p.dead && p.hp > 0) out.push(p);
    GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed && (a.curHp || 0) > 0) out.push(a); });
    return out;
  };
  var who = function (x) { return x === P() ? '\u4f60' : '\u5354\u529b·' + (x._allyName || '\u50ad\u5175'); };

  
  if (typeof W.summonAttack === 'function') {
    var oSA = W.summonAttack;
    W.summonAttack = function (sm) {
      var p = P();
      if (!p || !sm || sm !== p.charmed || !sm._afkC || !sm._afkC.boss || !on()) return oSA.apply(this, arguments);
      var before = [];
      try { (mapState.mobs || []).forEach(function (m) { if (m && !m._dead && m.curHp > 0) before.push([m, m.curHp]); }); } catch (e) {}
      
      var db = Number(sm._afkC.db) || 0, adj = [];
      if (db) before.forEach(function (b) { adj.push([b[0], b[0].dr]); b[0].dr = (Number(b[0].dr) || 0) - db; });
      var r;
      try { r = oSA.apply(this, arguments); }
      finally { adj.forEach(function (a) { if (a[1] === undefined) delete a[0].dr; else a[0].dr = a[1]; }); }
      try {
        var dealt = 0;
        before.forEach(function (b) { dealt += Math.max(0, b[1] - Math.max(0, Number(b[0].curHp) || 0)); });
        if (dealt > 0) splash(Math.floor(dealt * CFG.splash), sm);
      } catch (e) { console.warn('[AFK-charm] splash', e); }
      return r;
    };
  }
  var splash = function (dmg, sm) {
    if (!(dmg > 0)) return;
    var p = P(), hit = [];
    party().forEach(function (x) {
      if (x === p) {
        p.hp -= dmg; hit.push('\u4f60');
        if (p.hp <= 0 && typeof killPlayer === 'function') killPlayer();
      } else {
        x.curHp -= dmg; hit.push(who(x));
        if (x.curHp <= 0) { x.curHp = 0; x._downed = true; x._reviveCd = 150; }
      }
    });
    if (hit.length) clog('<span class="text-rose-300">' + (sm.n || '\u50d5\u4eba') + ' \u7684\u653b\u64ca\u6ce2\u53ca\u4e86\u4f60\u7684\u968a\u4f0d\uff1a</span>' + hit.join('\u3001') + (hit.length > 1 ? ' \u5404' : ' ') + '\u53d7\u5230 ' + dmg + ' \u9ede\u50b7\u5bb3\u3002', 'enemy');
    try { updateUI(); } catch (e) {}
  };

  
  var MAGK = ['mag', 'mag2', 'mag3', 'mag4', 'mag5'];
  var HARM = ['stone', 'paralyze', 'silence', 'magicseal', 'freeze', 'sleep', 'scald', 'stun', 'slowatk', 'poison', 'burn', 'bleed', 'frost_breath', 'weaken', 'disease', 'potionfrost', 'foulwater'];
  var castBossSkill = function (sm, mob, sk) {
    var p = P(); if (!p || p.dead) return;
    if (!(sk.dmg || HARM.indexOf(sk.type) >= 0)) return;   
    
    if (sk.dmg && sk.dmg[1]) {
      var hit = 0;
      (mapState.mobs || []).forEach(function (m, i) {
        if (!m || m._dead || !(m.curHp > 0)) return;
        var d = Math.max(1, (typeof roll === 'function' ? roll(sk.dmg[0], sk.dmg[1]) : sk.dmg[0]) + (Number(sk.db) || 0));
        m.curHp -= d; hit++;
        try { if (typeof mobWake === 'function') mobWake(m); } catch (e) {}
        if (m.curHp <= 0 && typeof killMob === 'function') killMob(i);
      });
      if (hit) { try { renderMobs(); } catch (e) {} }
    }
    
    var skn = sk.skn || '\u6280\u80fd', set = (typeof MOB_PARTY_AOE_SKILLS !== 'undefined') ? MOB_PARTY_AOE_SKILLS : null;
    var had = set ? set.has(skn) : true, sk2 = sk.skn ? sk : Object.assign({}, sk, { skn: skn });
    if (set && !had) set.add(skn);
    mob.curHp = mob.hp || 1;
    if (!mob.st) mob.st = (typeof newMobStatus === 'function') ? newMobStatus() : {};
    clog('<span class="text-rose-400 font-bold">\u3010' + esc(mob.n) + '\u3011</span>\u88ab\u8ff7\u9b45\u7684\u982d\u76ee\u65bd\u653e ' + esc(skn) + '\uff0c\u529b\u91cf\u4e0d\u5206\u6575\u6211\u5730\u64f4\u6563\uff01', 'enemy');
    try { if (typeof castMobMagic === 'function') castMobMagic(mob, sk2); }
    catch (e) { console.warn('[AFK-charm] boss skill', e); }
    finally { if (set && !had) set.delete(skn); }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var bossSkillTick = function (sm) {
    var mob = sm._afkMob; if (!mob) return;
    var cd = mob._magCd || (mob._magCd = {});
    MAGK.forEach(function (mk) {
      var sk = mob[mk]; if (!sk || !(sk.cd > 0)) return;
      if (sk.reqAlign != null) return;
      if (cd[mk] == null) cd[mk] = sk.cd;
      if (--cd[mk] > 0) return;
      cd[mk] = sk.cd;
      if (sk.chance !== undefined && Math.random() > sk.chance) return;
      castBossSkill(sm, mob, sk);
    });
  };

  
  var doomKill = function (sm, reason) {
    var p = P(), list = party(); if (!p || !list.length) return null;
    var v = list[Math.floor(Math.random() * list.length)];
    var nm = (sm && sm.n ? sm.n.replace(/^\u8ff7\u9b45\uff1a/, '') : '\u982d\u76ee');
    if (sm && sm._afkC) sm._afkC.killed = (sm._afkC.killed || 0) + 1;
    if (v === p) {
      sys('<span class="text-red-500 font-bold">' + esc(nm) + (reason === 'end' ? ' \u5728\u8ff7\u9b45\u6d88\u6563\u7684\u77ac\u9593' : ' \u6399\u812b\u4e86\u7247\u523b\u7684\u675f\u7e1b\uff0c') + '\u596a\u8d70\u4e86\u4f60\u7684\u6027\u547d\uff01</span>\u4f60\u88ab\u9001\u56de\u6751\u838a\uff0c\u8ff7\u9b45\u4e5f\u96a8\u4e4b\u89e3\u9664\u3002');
      var rift = !!S().riftRun;
      p._afkCharmDoomed = true;
      try { if (typeof killPlayer === 'function') killPlayer(); } catch (e) { console.warn('[AFK-charm] kill', e); }
      p._afkCharmDoomed = false;
      p.charmed = null; if (p.buffs) p.buffs[SK] = 0;
      if (!rift && typeof revive === 'function') { try { revive(); } catch (e) { console.warn('[AFK-charm] revive', e); } }
    } else {
      v.curHp = 0; v._downed = true; v._reviveCd = 150; v._afkCharmDoom = true;
      sys('<span class="text-red-500 font-bold">' + esc(nm) + (reason === 'end' ? ' \u5728\u8ff7\u9b45\u6d88\u6563\u7684\u77ac\u9593' : ' \u6399\u812b\u4e86\u7247\u523b\u7684\u675f\u7e1b\uff0c') + '\u6bba\u6b7b\u4e86' + who(v) + '\uff01</span>\u9019\u5834\u6230\u9b25\u7121\u6cd5\u518d\u5fa9\u6d3b\u7260\uff0c\u8981\u56de\u5230\u6751\u838a\u624d\u6703\u6062\u5fa9\u3002');
      try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {}
    }
    try { updateUI(); } catch (e) {}
    return v;
  };
  var endCharm = function (p, sm) {
    p.charmed = null; if (p.buffs) p.buffs[SK] = 0;
    clog('<span class="text-purple-300">' + esc(sm.n) + '</span> \u7684\u8ff7\u9b45\u6548\u679c\u7d50\u675f\uff0c\u6d88\u5931\u4e86\u3002');
  };
  var charmTick = function () {
    var p = P(); if (!p || p.dead) return;
    var sm = p.charmed; if (!sm || !sm._afkC) return;
    var c = sm._afkC;
    c.el = (Number(c.el) || 0) + 1;
    var left = CFG.durTicks - c.el;
    if (left <= 0) {
      endCharm(p, sm);
      if (c.boss && !c.killed) doomKill(sm, 'end');
      return;
    }
    sm.endTick = now() + left + 10;
    if (p.buffs) p.buffs[SK] = Math.ceil(left / 10) + 1;
    if (!c.boss || !on()) return;
    bossSkillTick(sm);
    if (p.charmed !== sm || p.dead) return;
    if (c.el % CFG.killEvery === 0 && Math.random() * 100 < CFG.killPct) doomKill(sm, 'roll');
  };

  
  var doomed = function (a) { return !!(a && a._afkCharmDoom); };
  var inTown = function () { try { return String(mapState.current || '').indexOf('town_') === 0; } catch (e) { return false; } };
  if (typeof W.reviveMercenary === 'function') {
    var oRM = W.reviveMercenary;
    W.reviveMercenary = function (slotN) {
      var p = P(), a = p && (p.allies || []).find(function (x) { return x && String(x._slot) === String(slotN); });
      if (doomed(a) && !inTown()) { sys('<span class="text-slate-400">' + esc(a._allyName || '\u50ad\u5175') + ' \u88ab\u982d\u76ee\u596a\u8d70\u4e86\u6027\u547d\uff0c\u9019\u5834\u6230\u9b25\u7121\u6cd5\u5fa9\u6d3b\uff1b\u56de\u5230\u6751\u838a\u5c31\u6703\u6062\u5fa9\u3002</span>'); return; }
      return oRM.apply(this, arguments);
    };
  }
  if (typeof W.tryAutoReviveMercScroll === 'function') {
    var oTAR = W.tryAutoReviveMercScroll;
    W.tryAutoReviveMercScroll = function (a) { if (doomed(a) && !inTown()) return false; return oTAR.apply(this, arguments); };
  }
  if (typeof W._reviveAllyDone === 'function') {
    var oRAD = W._reviveAllyDone;
    W._reviveAllyDone = function (a) { if (doomed(a) && !inTown()) return; return oRAD.apply(this, arguments); };
  }
  if (typeof W.reviveDownedMercsAtTown === 'function') {
    var oRDT = W.reviveDownedMercsAtTown;
    W.reviveDownedMercsAtTown = function () {
      try { var p = P(); (p && p.allies || []).forEach(function (a) { if (a) delete a._afkCharmDoom; }); } catch (e) {}
      return oRDT.apply(this, arguments);
    };
  }
  if (typeof W.reviveInPlace === 'function') {
    var oRIP = W.reviveInPlace;
    W.reviveInPlace = function () { var p = P(); if (p && p._afkCharmDoomed) return; return oRIP.apply(this, arguments); };
  }

  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = now();
      try { return oTick.apply(this, arguments); }
      finally {
        try {
          if (now() !== t0) charmTick();
          var p = P();
          if (p && inTown()) (p.allies || []).forEach(function (a) { if (a && a._afkCharmDoom) { delete a._afkCharmDoom; } });
          if (p && !inTown()) (p.allies || []).forEach(function (a) { if (a && a._afkCharmDoom && !a._downed) { a.curHp = 0; a._downed = true; a._reviveCd = 150; } });
        } catch (e) { console.warn('[AFK-charm] tick', e); }
      }
    };
  }

  W.__afkCharm = { CFG: CFG, on: on, ruleOn: ruleOn, charmValue: charmValue, rateFor: rateFor, rollCharm: rollCharm, reqLv: reqLv, cast: cast, doomKill: doomKill, charmTick: charmTick, splash: splash, castBossSkill: castBossSkill, snapMob: snapMob };
  console.log('[AFK-charm] \u8ff7\u9b45\u8853\u6539\u7248\u5df2\u555f\u7528\uff08\u6240\u6709\u8077\u696d\u53ef\u5b78\u3001\u982d\u76ee 5%\u300115 \u5206\u9418\uff09');
})();

}catch(e){try{console.error("[pack] afk-charm.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'bossarts', name: '\u982d\u76ee\u79d8\u6280', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u526f\u672c\u3001\u5e2d\u7433\u5922\u57df\u93e1\u3001\u7d42\u7109\u7684\u982d\u76ee\u6bcf 45 \u79d2\u65bd\u653e\u4e00\u62db\uff1a\u80fd\u91cf\u7c89\u788e\u3001\u6c59\u6fc1\u4e4b\u6c34\u3001\u6c59\u6fc1\u4e4b\u6c34\uff08\u5168\u9ad4\uff09\u3001\u6050\u614c' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };
  var on = function () { var p = P(); return (!T || T.enabled('bossarts')) && !!(p && !p.classicMode); };
  var CFG = { every: 450, mr: 400, ac: 400, shortTicks: 50, allTicks: 30, panicTicks: 100 };
  var KEYS = ['stun', 'freeze', 'stone', 'paralyze', 'sleep', 'silence', 'magicseal', 'poison', 'burn', 'scald', 'evilAura',
    'weaken', 'disease', 'blind', 'potionFrost', 'foulWater', 'slowAtk', 'armorBreak'];
  var ARTS = [
    { k: 'crush', n: '\u80fd\u91cf\u7c89\u788e' },
    { k: 'foul', n: '\u6c59\u6fc1\u4e4b\u6c34' },
    { k: 'foulAll', n: '\u6c59\u6fc1\u4e4b\u6c34\uff08\u5168\u9ad4\uff09' },
    { k: 'panic', n: '\u6050\u614c' }
  ];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clog = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var mobName = function (m) { return '<span class="' + (typeof getMobColor === 'function' ? getMobColor(m.lv) : '') + '">' + esc(m.n) + '</span>'; };

  
  var SANCT = ['dark_elf_sanctuary', 'cursed_dark_elf_sanctuary', 'collapsed_elder_council_hall'];
  var instance = function () {
    try {
      var st = S(), c = (typeof mapState !== 'undefined' && mapState) ? String(mapState.current || '') : '';
      if (!c || c.indexOf('town_') === 0) return false;
      if (st.riftRun || st.dreamStar || st._afkFinal || st.antharas) return true;
      if (typeof KING_ROOMS !== 'undefined' && KING_ROOMS[c]) return true;
      if (typeof PURE_BOSS_MAPS !== 'undefined' && PURE_BOSS_MAPS.indexOf(c) >= 0) return true;
      if (SANCT.indexOf(c) >= 0) return true;
      return /^afk_/.test(c) && c !== 'afk_dummy';
    } catch (e) { return false; }
  };
  var dream = function () { try { return !!(W.__afkDreamHell && W.__afkDreamHell.on()); } catch (e) { return false; } };
  var inScope = function () {
    try { var c = String(mapState.current || ''); if (!c || c.indexOf('town_') === 0 || c === 'afk_dummy') return false; } catch (e) { return false; }
    return instance() || dream() || !!S()._afkFinal;
  };

  
  var isP = function (x) { return x === P(); };
  var alive = function (x) { return isP(x) ? (!x.dead && x.hp > 0) : (!!x && !x._downed && (x.curHp || 0) > 0); };
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p)).filter(function (x) { return x && alive(x); }); };
  var who = function (x) { return isP(x) ? '\u4f60' : '\u5354\u529b·' + esc(x._allyName || '\u50ad\u5175'); };
  var stOf = function (x) { return x.statuses || (x.statuses = {}); };
  var recalc = function (x) {
    try {
      if (isP(x)) { if (typeof calcStats === 'function') calcStats(); }
      else if (typeof _allyLevelRecompute === 'function') _allyLevelRecompute(x);
    } catch (e) {}
  };
  var shielded = function (x) { return !!(x.buffs && (x.buffs.sk_magic_shield || 0) > 0); };
  var useShield = function (x) {   
    x.buffs.sk_magic_shield = 0; if (isP(x)) x.magicShieldCd = 3;
  };

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var e = (typeof player !== 'undefined') ? player : null, t = now();   
        if (e && e.d) {
          if ((e._afkBaMr || 0) > t) e.d.mr = (Number(e.d.mr) || 0) - CFG.mr;
          if ((e._afkBaAc || 0) > t) e.d.ac = (Number(e.d.ac) || 0) + CFG.ac;
        }
      } catch (e2) {}
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }

  
  
  var applyLock = function (x) {
    var L = x._afkBaLock; if (!L) return;
    var left = L.until - now();
    if (left <= 0 || !alive(x)) { delete x._afkBaLock; return; }
    var st = stOf(x), changed = false;
    KEYS.forEach(function (k) {
      if (!((st[k] || 0) > 0)) changed = true;
      if ((st[k] || 0) < left) st[k] = left;
    });
    if (!(st.poisonTick > 0)) { st.poisonDmg = st.poisonDmg || 0; st.poisonTick = st.poisonTick || 0; }
    if (!st.armorBreakPct) st.armorBreakPct = 50;
    return changed;
  };
  var lock = function (x, ticks, cancel) {
    var L = x._afkBaLock, until = now() + ticks;
    if (L && L.until >= until && (L.cancel || !cancel)) return;   
    x._afkBaLock = { until: Math.max(until, L ? L.until : 0), cancel: L ? (L.cancel && cancel) : !!cancel };
    applyLock(x); recalc(x);
  };
  var clearLock = function (x) {
    if (!x || !x._afkBaLock) return;
    var st = stOf(x);
    KEYS.forEach(function (k) { st[k] = 0; });
    delete x._afkBaLock; recalc(x);
  };
  
  if (typeof W.teamCleanseOne === 'function') {
    var oTCO = W.teamCleanseOne;
    W.teamCleanseOne = function (kinds) {
      var isCancel = Array.isArray(kinds) && kinds.indexOf('foulWater') >= 0 && kinds.indexOf('freeze') >= 0;
      if (isCancel) {
        var p = P(), panicked = p ? [p].concat(GiranPartyView.combatAllies(p)).filter(function (x) { return x && alive(x) && x._afkBaLock && x._afkBaLock.cancel; }) : [];
        if (panicked.length) {
          var m = panicked[0];
          clearLock(m);
          clog('<span class="text-emerald-300 font-bold">\u9b54\u6cd5\u76f8\u6d88\u8853</span>\u9a45\u6563\u4e86' + who(m) + '\u7684\u6050\u614c\uff01');
          return m;
        }
      }
      return oTCO.apply(this, arguments);
    };
    try { (0, eval)('teamCleanseOne = window.teamCleanseOne'); } catch (e) {}
  }
  if (typeof W.teamHasCurableStatus === 'function') {   
    var oTHC = W.teamHasCurableStatus;
    W.teamHasCurableStatus = function (kinds) {
      if (Array.isArray(kinds) && kinds.indexOf('foulWater') >= 0 && kinds.indexOf('freeze') >= 0) {
        var p = P(); if (p && [p].concat(GiranPartyView.combatAllies(p)).some(function (x) { return x && alive(x) && x._afkBaLock && x._afkBaLock.cancel; })) return true;
      }
      return oTHC.apply(this, arguments);
    };
    try { (0, eval)('teamHasCurableStatus = window.teamHasCurableStatus'); } catch (e) {}
  }

  
  var pick = function () { var l = party(); return l.length ? l[Math.floor(Math.random() * l.length)] : null; };
  var doArt = function (mob, k) {
    var a = ARTS.filter(function (x) { return x.k === k; })[0]; if (!a) return false;
    var head = mobName(mob) + ' \u65bd\u653e<span class="font-bold" style="color:#f472b6;">\u3010' + a.n + '\u3011</span>';
    if (k === 'foulAll') {
      var l = party(); if (!l.length) return false;
      l.forEach(function (x) { lock(x, CFG.allTicks, false); });
      clog(head + '\uff0c\u5168\u968a\u9677\u5165\u6240\u6709\u8ca0\u9762\u72c0\u614b ' + (CFG.allTicks / 10) + ' \u79d2\uff0c\u7121\u6cd5\u89e3\u9664\uff01');
      return true;
    }
    var x = pick(); if (!x) return false;
    if (k === 'panic') {
      lock(x, CFG.panicTicks, true);
      clog(head + '\uff0c' + who(x) + '\u9677\u5165\u6050\u614c\uff1a\u6240\u6709\u8ca0\u9762\u72c0\u614b ' + (CFG.panicTicks / 10) + ' \u79d2\uff0c\u53ea\u6709\u9b54\u6cd5\u76f8\u6d88\u8853\u80fd\u89e3\u9664\uff01');
      return true;
    }
    if (shielded(x)) { useShield(x); clog(head + '\uff0c\u88ab' + who(x) + '\u7684\u9b54\u6cd5\u5c4f\u969c\u64cb\u4e86\u4e0b\u4f86\u3002'); return true; }
    if (k === 'crush') { x._afkBaMr = now() + CFG.shortTicks; recalc(x); clog(head + '\uff0c' + who(x) + '\u7684\u9b54\u9632 \u2212' + CFG.mr + '\uff08' + (CFG.shortTicks / 10) + ' \u79d2\uff09\uff01'); }
    else { x._afkBaAc = now() + CFG.shortTicks; recalc(x); clog(head + '\uff0c' + who(x) + '\u7684 AC +' + CFG.ac + '\uff08' + (CFG.shortTicks / 10) + ' \u79d2\uff09\uff01'); }
    return true;
  };
  var busy = function (m) {
    var s = m.st || {};
    return s.freeze > 0 || s.stun > 0 || s.stone > 0 || s.sleep > 0 || s.paralyze > 0 || s.magicseal > 0 || s.vacuum > 0;
  };
  var bossTick = function () {
    if (!on() || !inScope()) return;
    var p = P(); if (!p || p.dead) return;
    var t = now();
    (mapState.mobs || []).forEach(function (m) {
      if (!m || !m.boss || m._dead || !(m.curHp > 0) || m.trollPlayer) return;
      if (m._afkBaAt == null || m._afkBaAt - t > CFG.every) m._afkBaAt = t + CFG.every;
      if (t < m._afkBaAt || busy(m) || p.dead) return;
      m._afkBaAt = t + CFG.every;
      doArt(m, ARTS[Math.floor(Math.random() * ARTS.length)].k);
    });
  };
  
  var upkeep = function () {
    var p = P(); if (!p) return;
    var t = now();
    [p].concat(GiranPartyView.combatAllies(p)).forEach(function (x) {
      if (!x) return;
      if (!alive(x)) { if (x._afkBaLock) delete x._afkBaLock; }
      else if (x._afkBaLock) applyLock(x);
      var re = false;
      if (x._afkBaLock && x._afkBaLock.until - t > CFG.panicTicks) delete x._afkBaLock;   
      if (x._afkBaMr && (x._afkBaMr <= t || x._afkBaMr - t > CFG.shortTicks)) { delete x._afkBaMr; re = true; }
      if (x._afkBaAc && (x._afkBaAc <= t || x._afkBaAc - t > CFG.shortTicks)) { delete x._afkBaAc; re = true; }
      if (re) recalc(x);
    });
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var t0 = now();
      try { return oTick.apply(this, arguments); }
      finally { try { if (now() !== t0) { bossTick(); upkeep(); } } catch (e) { console.warn('[AFK-bossarts] tick', e); } }
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  
  
  
  var dropLock = function (x) { try { if (x && x._afkBaLock) delete x._afkBaLock; } catch (e) {} };
  if (typeof W.killPlayer === 'function') {
    var oKP = W.killPlayer;
    W.killPlayer = function () { var r = oKP.apply(this, arguments); try { var p = P(); if (p && p.dead) dropLock(p); } catch (e) {} return r; };
    try { (0, eval)('killPlayer = window.killPlayer'); } catch (e) {}
  }
  ['reviveInPlace', 'revive', '_reviveAllyDone'].forEach(function (fn) {
    var o = W[fn]; if (typeof o !== 'function') return;
    W[fn] = function (ally) { try { dropLock(fn === '_reviveAllyDone' ? ally : P()); } catch (e) {} return o.apply(this, arguments); };
    try { (0, eval)(fn + ' = window.' + fn); } catch (e) {}
  });

  W.__afkBossArts = { CFG: CFG, KEYS: KEYS, ARTS: ARTS, on: on, inScope: inScope, instance: instance, doArt: doArt, lock: lock, clearLock: clearLock, bossTick: bossTick, upkeep: upkeep };
})();

}catch(e){try{console.error("[pack] afk-bossarts.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'reflectcap', name: '\u8840\u58c1\u7a7a\u9593\u6e1b\u5f31', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u602a\u7269\u53cd\u5f48\u7684\u50b7\u5bb3 \u221230%\uff1b\u540c\u4e00\u96bb\u602a\u6bcf\u79d2\u6700\u591a\u53cd\u5f48 5 \u6b21\uff1b\u6bcf\u500b\u89d2\u8272\u6bcf\u79d2\u88ab\u53cd\u5f48\u7684\u7e3d\u91cf\u6700\u591a\u662f\u81ea\u5df1\u6700\u5927 HP \u7684 20%' });
  var CFG = { mult: 0.7, perSec: 5, hpCap: 0.20 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && !W.__afkTestNoReflectCap && (!T || T.enabled('reflectcap'))); };   
  var sec = function () { return Math.floor(((typeof state !== 'undefined' && state && state.ticks) || 0) / 10); };
  var taken = new WeakMap();   
  var matches = function (rw, kind) {
    if (!rw || rw.block) return false;
    var k = rw.kind === 'all' ? kind : rw.kind;
    return k === kind || (k === 'phys' && (kind === 'melee' || kind === 'ranged'));
  };
  if (typeof W.reflectWallOnDamage !== 'function') { try { console.warn('[AFK-reflectcap] \u627e\u4e0d\u5230 reflectWallOnDamage\uff0c\u672a\u555f\u7528'); } catch (e) {} return; }
  var o = W.reflectWallOnDamage;
  W.reflectWallOnDamage = function (mob, dmg, kind, ally) {
    var plan = null;   
    try {
      var rw = mob && mob._reflectWall, t = (typeof state !== 'undefined' && state) ? state.ticks : 0;
      if (on() && dmg > 0 && matches(rw, kind) && t <= rw.until && mob.curHp > 0 && !mob._dead) {
        var who = ally || P(), s = sec();
        var c = mob._afkRwCap; if (!c || c.s !== s) c = mob._afkRwCap = { s: s, n: 0 };
        var g = taken.get(who); if (!g || g.s !== s) { g = { s: s, sum: 0 }; taken.set(who, g); }
        var room = Math.max(0, Math.floor((Number(who.mhp) || 0) * CFG.hpCap) - g.sum);
        var v = Math.min(Math.floor(dmg * CFG.mult), room);
        if (c.n >= CFG.perSec || !(v > 0)) plan = { skip: rw };
        else { c.n++; g.sum += v; plan = { v: v }; }
      }
    } catch (e) { plan = null; }
    if (!plan) return o.apply(this, arguments);
    if (plan.v) return o.call(this, mob, plan.v, kind, ally);
    mob._reflectWall = null;
    try { return o.call(this, mob, dmg, kind, ally); } finally { if (!mob._reflectWall) mob._reflectWall = plan.skip; }
  };
  try { (0, eval)('reflectWallOnDamage = window.reflectWallOnDamage'); } catch (e) {}
  W.__afkReflectCap = { CFG: CFG, on: on };
})();

}catch(e){try{console.error("[pack] afk-reflectcap.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'petbite', name: '\u5bf5\u7269\u50b7\u53e3\u6495\u54ac', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u5bf5\u7269\u4e00\u822c\u653b\u64ca\u6216\u6cd5\u8853\u6253\u4e2d\u602a\u7269\u6642\u758a 1 \u5c64\uff1aAC +5\u3001\u9b54\u9632 \u22125\u3001\u706b\u6c34\u98a8\u5730\u6297\u6027 \u22121\uff0c\u6700\u591a 5 \u5c64\uff0c\u6301\u7e8c 5 \u79d2\uff08\u6253\u4e2d\u5c31\u91cd\u65b0\u8a08\u6642\uff09' });
  var CFG = { max: 5, ac: 5, mr: 5, res: 1, dur: 50 }, RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('petbite'))); };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var add = function (m) {
    if (!m || m._dead || !(m.curHp > 0)) return;
    var w = m._afkPetBite || (m._afkPetBite = { n: 0, until: 0, mr: 0 });
    w.until = tk() + CFG.dur;
    if (w.n >= maxN()) return;
    w.n++;
    m.ac = (Number(m.ac) || 0) + CFG.ac;
    var mr = Number(m.mr) || 0, cut = Math.min(CFG.mr, Math.max(0, mr)); m.mr = mr - cut; w.mr += cut;
    RES4.forEach(function (k) { m[k] = (Number(m[k]) || 0) - CFG.res; });
  };
  var expire = function (m, force) {
    var w = m && m._afkPetBite; if (!w || !w.n || (!force && tk() <= w.until)) return;
    m.ac = (Number(m.ac) || 0) - CFG.ac * w.n;
    m.mr = (Number(m.mr) || 0) + w.mr;
    RES4.forEach(function (k) { m[k] = (Number(m[k]) || 0) + CFG.res * w.n; });
    m._afkPetBite = null;
  };
  
  var maxN = function () { var k = 1; try { k = W.__afkBiteCapMult ? Math.max(1, Number(W.__afkBiteCapMult()) || 1) : 1; } catch (e) {} return CFG.max * k + (W.__afkBiteCapAdd ? Math.max(0, Number(W.__afkBiteCapAdd()) || 0) : 0); };    
  var fill = function (m) { if (!on()) return; var guard = 0; while (m && !m._dead && m.curHp > 0 && (!m._afkPetBite || m._afkPetBite.n < maxN()) && guard++ < 50) add(m); };
  var cur = null;   
  if (typeof W.petAttackOnce === 'function') {
    var oA = W.petAttackOnce;
    W.petAttackOnce = function (p, d, target, forceCrit, addDmg, skName) {
      var prev = cur; cur = (!skName && on()) ? { t: target } : null;
      try { return oA.apply(this, arguments); } finally { cur = prev; }
    };
    try { (0, eval)('petAttackOnce = window.petAttackOnce'); } catch (e) {}
  }
  
  var spell = 0;
  if (typeof W.petCastSkill === 'function') {
    var oS = W.petCastSkill;
    W.petCastSkill = function () {
      spell += on() ? 1 : 0;
      try { return oS.apply(this, arguments); } finally { if (spell > 0) spell--; }
    };
    try { (0, eval)('petCastSkill = window.petCastSkill'); } catch (e) {}
  }
  if (typeof W._petAfterDamage === 'function') {
    var oAf = W._petAfterDamage;
    W._petAfterDamage = function (m) {
      try { if (cur && m && m === cur.t) { cur = null; add(m); } else if (spell > 0 && m) add(m); } catch (e) {}
      return oAf.apply(this, arguments);
    };
    try { (0, eval)('_petAfterDamage = window._petAfterDamage'); } catch (e) {}
  }
  if (typeof W.tick === 'function') {
    var oT = W.tick;
    W.tick = function () {
      var r = oT.apply(this, arguments);
      try { var ms = (typeof mapState !== 'undefined' && mapState.mobs) || []; for (var i = 0; i < ms.length; i++) if (ms[i] && ms[i]._afkPetBite) expire(ms[i], !on()); } catch (e) {}
      return r;
    };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }
  W.__afkPetBite = { CFG: CFG, on: on, add: add, expire: expire, fill: fill, max: maxN };
})();

}catch(e){try{console.error("[pack] afk-petbite.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'starweaver', name: '\u7a31\u865f\uff1a\u7e54\u661f\u8005', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u96b1\u85cf\u7a31\u865f' });
  var on = function () { return !T || T.enabled('starweaver'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var classic = function (p) { return !!(p && p.classicMode); };
  var tryB = function (f) { try { return !!f(); } catch (e) { return false; } };
  var EVO_N = 6;   

  var evoCount = function (p) {
    var n = 0; Object.keys((p && p.eq) || {}).forEach(function (k) { var e = p.eq[k], d = e && DB.items[e.id]; if (d && d.relicEvo != null) n++; });
    return n;
  };
  var cardAll = function (p) {
    var A = W.AFK_CARD_ASCENSION, C = W.AFK_CARD_CODEX; if (!A || !A.catalog || !C || !C.bonusOf) return false;
    if (T && !T.enabled('card-ascension')) return false;
    var all = 0; ['mythic', 'celestial', 'spacetime'].forEach(function (t) { all += (A.catalog[t] || []).length; });
    var b = C.bonusOf(p); return all > 0 && b.lit >= all && b.full >= all;
  };
  var mioAll = function (p) {
    var M = W.__afkMio; if (!M || !M.CARDS || (T && !T.enabled('mio'))) return false;
    var top = 3, cards = (p.afkMio && p.afkMio.cards) || {};
    return M.CARDS.length > 0 && M.CARDS.every(function (c, i) { return (Number(cards[i]) || 0) >= top; });
  };
  var starDone = function (p) {
    var G = W.__afkGuardUp; if (G && G.starDone) return G.starDone(p);
    var SR = W.__afkStarRoad; if (!SR || !SR.store || !SR.worldOf || !SR.CFG) return false;   
    var w = SR.worldOf(p), cap = Number(SR.CFG.cap[w]) || 0;
    return (cap > 0 && (Number(SR.store(p).pts[w]) || 0) >= cap) || !!(SR.noDrop && SR.noDrop(p));
  };
  
  var CONDS = [
    ['reborn', '\u8f49\u751f\u904e\uff08\u4e00\u8f49\u4ee5\u4e0a\uff09', function (p) { return Number(p.rebirth) > 0; }],
    ['castles', '\u4e03\u5ea7\u57ce\u90fd\u662f\u4f60\u7684\uff08\u7d71\u4e00\u5929\u4e0b\uff09', function (p) { var C = W.__afkCastleGuards; return !!(C && C.unified && C.unified()); }],
    ['hunter', '\u5192\u96aa\u8005\u516c\u6703 S \u7d1a', function (p) { var H = W.__afkHunter; return !!(H && H.isS && H.isS(p)); }],
    ['exped', '\u9060\u5f81\u4f4d\u968e\u300c\u4e0a\u4f4d\u8005\u300d', function (p) { return !!W.__afkExpedition && (!T || T.enabled('expedition')) && !!p.afkExped && Number(p.afkExped.rank) >= 4; }],
    ['chief', '\u81f3\u5c11\u4e00\u500b\u5730\u5340\u7684\u6751\u9577', function (p) { var V = W.__afkVillage; return !!(V && V.on && V.on() && V.chiefOf && V.chiefOf(p)); }],
    ['politics', '\u96b1\u85cf\u7a31\u865f\u300c\u653f\u6cbb\u624b\u8155\u300d', function (p) { var Ti = W.__afkTitles; return !!(Ti && Ti.has && Ti.has('politics', p)); }],
    ['history', '\u96b1\u85cf\u7a31\u865f\u300c\u77e5\u66c9\u6b77\u53f2\u300d', function (p) { var Ti = W.__afkTitles; return !!(Ti && Ti.has && Ti.has('history', p)); }],
    ['mio', '\u5bc6\u5967\u4e4b\u5361\u5168\u90e8\u9ede\u4eae\uff0c\u800c\u4e14\u5168\u90e8\u5347\u5230\u6700\u9ad8\u968e\uff08\u99ac\u8cfd\uff09', mioAll],
    ['scarab', '\u65e5\u8f2a\u8056\u7532\u87f2\u5347\u5230 100 \u7d1a', function (p) { var SC = W.__afkScarab; return !!SC && (!T || T.enabled('scarab')) && !!p.afkScarab && Number(p.afkScarab.lv) >= 100; }],
    ['cards', '\u8b8a\u8eab\u5361\u518a\uff08\u795e\u8a71\u3001\u5929\u4e0a\u3001\u6642\u7a7a\uff09\u5168\u90e8\u9ede\u4eae\uff0c\u800c\u4e14\u5168\u90e8 7 \u661f', cardAll],
    ['starroad', '\u661f\u9014\u9060\u5f81\u6253\u901a\uff08\u76ee\u524d\u4e16\u754c\u7684\u661f\u9580\u6b21\u6578\u7528\u5b8c\uff0c\u6216\u5169\u9805\u57fa\u672c\u80fd\u529b\u5df2\u9054 200\uff09', starDone],
    ['relic', '\u8eab\u4e0a\u88dd\u6eff ' + EVO_N + ' \u4ef6\u81f3\u9ad8\u7684\u652f\u914d', function (p) { return evoCount(p) >= EVO_N; }],
    ['weave', '\u64c1\u6709\u7e54\u7fbd\u624b\u74b0\uff08\u80cc\u5305\u3001\u8eab\u4e0a\u6216\u5009\u5eab\uff09', function (p) { var B = W.__afkBracelet; return !!(B && B.weaveOwned && p === P() && B.weaveOwned() > 0); }]
  ];
  var has = function (p) { p = p || P(); return !!(p && on() && !classic(p) && p.afkStarWeaver && p.afkStarWeaver.at); };
  var progress = function (p) {
    p = p || P(); if (!p) return [];
    return CONDS.map(function (c) { return { id: c[0], n: c[1], ok: !classic(p) && tryB(function () { return c[2](p); }) }; });
  };
  var allMet = function (p) { if (!p || classic(p)) return false; for (var i = 0; i < CONDS.length; i++) if (!tryB(function () { return CONDS[i][2](p); })) return false; return true; };
  var check = function (quiet) {
    var p = P(); if (!p || !on() || classic(p) || has(p)) return false;
    if (!allMet(p)) return false;
    p.afkStarWeaver = { at: Date.now() };
    if (!quiet) try { logSys('<span class="font-bold" style="color:#c4b5fd;">\u2726 \u4f60\u5f97\u5230\u4e86\u7a31\u865f\u300c\u7e54\u661f\u8005\u300d\u3002</span><span class="afk-lore">\u300c\u4e03\u5ea7\u57ce\u3001\u6bcf\u4e00\u8655\u6751\u843d\u3001\u6bcf\u4e00\u9846\u661f\u90fd\u8a18\u5f97\u4f60\u7684\u540d\u5b57\u2014\u2014\u4f60\u628a\u5b83\u5011\u7e54\u6210\u4e86\u540c\u4e00\u7247\u591c\u7a7a\u3002\u300d</span>'); } catch (e) {}
    try { saveGame(); } catch (e) {}
    return true;
  };
  var last = 0;
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () {
      var r = oTick.apply(this, arguments);
      try { if (!S().ff) { var now = Date.now(); if (now - last >= 5000) { last = now; check(); } } } catch (e) {}
      return r;
    };
  }
  W.__afkStarWeaver = { CONDS: CONDS, EVO_N: EVO_N, has: has, progress: progress, allMet: allMet, check: check, evoCount: evoCount, on: on };
  console.log('[AFK-starweaver] \u5df2\u555f\u7528\uff1a\u7a31\u865f\u300c\u7e54\u661f\u8005\u300d');
})();

}catch(e){try{console.error("[pack] afk-starweaver.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'carve', name: '\u523b\u5370\u5e2b \u90aa\u8fea\u514b\u723e\uff08\u523b\u5370\u8207\u5370\u8a18\uff09', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\uff1a\u6b66\u5668\u3001\u76d4\u7532\u3001\u982d\u76d4\u3001\u624b\u5957\u3001\u9577\u9774\u3001\u6597\u7bf7\u5404\u523b\u4e00\u500b\u523b\u5370\uff0c\u5347\u5230 Lv5 \u5f8c\u5347\u6210\u5c24\uff0f\u9be4\uff0f\u5f4c\u4e4b\u5370\u8a18\uff0c\u540c\u65b9\u5411 3 \u683c\u30016 \u683c\u6709\u5957\u88dd\u6548\u679c' });
  if (T && !T.enabled('carve')) return;
  var K = W.__afkNpcKit, L = W.__afkLore, X = W.__afkProc;
  if (!K || !L || typeof DB === 'undefined' || !DB.items) { console.warn('[AFK-carve] \u9700\u8981 afk-npc-kit\u3001afk-lore-kit\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function (p) { p = p || P(); return !!(p && !p.classicMode); };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var tk = function () { return Number(S().ticks) || 0; };
  var esc = K.esc;
  var nm = function (id) { return (DB.items[id] || {}).n || id; };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var f1 = function (n) { if (typeof n === 'string') return n; return (Math.round(Number(n || 0) * 10) / 10).toLocaleString(); };
  var rnd = function () { return api.roll(); };

  
  var KINDS = [
    { k: 'curse', ch: '\u8840\u5492', mat: 'ttmi_61', v: [4, 5, 6, 7, 8], d: function (a) { return '\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642 4% \u6a5f\u7387\u8b93\u76ee\u6a19\u300c\u8840\u5492\u300d5 \u79d2\uff1a\u53d7\u5230\u7684\u50b7\u5bb3 +' + f1(a) + '%'; } },
    { k: 'dark', ch: '\u6697\u68f2', mat: 'ttmi_775', v: [1, 2, 3, 4, 5], d: function (a) { return '\u8ff4\u907f +' + f1(a); } },
    { k: 'venom', ch: '\u8755\u6bd2', mat: 'ttmi_797', v: [2, 3, 4, 5, 6], d: function (a) { return '\u5c0d\u4e2d\u6bd2\u3001\u6d41\u8840\u3001\u71c3\u71d2\u4e2d\u7684\u76ee\u6a19\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + f1(a) + '%'; } },
    { k: 'well', ch: '\u4e95\u6cc9', mat: 'ttmi_11447', v: [2, 4, 6, 8, 10], d: function (a) { return '\u653b\u64ca\u9b54\u6cd5\u3001\u653b\u64ca\u6280\u80fd\u7684 MP \u6d88\u8017 \u2212' + f1(a) + '%'; } },
    { k: 'tear', ch: '\u6dda\u6676', mat: 'ttmi_11448', v: [3, 6, 9, 12, 15], d: function (a) { return '\u53d7\u5230\u7684\u6cbb\u7642\u3001\u85e5\u6c34\u56de\u5fa9\u91cf +' + f1(a) + '%'; } },
    { k: 'memory', ch: '\u8a18\u61b6', mat: 'ttmi_11606', v: [1, 2, 3, 4, 5], d: function (a) { return '\u653b\u64ca\u6280\u80fd\u3001\u653b\u64ca\u9b54\u6cd5\u7684\u65bd\u653e\u9593\u9694 \u2212' + f1(a) + '%'; } },
    { k: 'dragon', ch: '\u9f8d\u7149', mat: 'ttmi_13636', v: [3, 6, 9, 12, 15], v2: [2, 4, 6, 8, 10], d: function (a, b) { return '\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u5c6c\u6027\u6297\u6027\u5404 +' + f1(a) + '\uff1b\u5c0d\u9f8d\u65cf\u7684\u50b7\u5bb3 +' + f1(b) + '%'; } }
  ];
  var KB = {}; KINDS.forEach(function (x) { KB[x.k] = x; });
  var SEAL_X = 1.5;
  var DIRS = {
    you: { n: '\u5c24', mat: 'ttmi_2443', c: '#fca5a5', dmg: [0.5, 1, 1.5, 2, 3], cd: [2, 4, 6, 8, 10],
      d: function (i) { return '\u9020\u6210\u7684\u50b7\u5bb3 +' + f1(this.dmg[i]) + '%\u3001\u7206\u64ca\u50b7\u5bb3 +' + f1(this.cd[i]) + '%'; } },
    kun: { n: '\u9be4', mat: 'ttmi_2518', c: '#7dd3fc', cut: [0.5, 1, 1.5, 2, 3], abn: [1, 2, 3, 4, 5], hp: [1, 2, 3, 4, 5], reg: [2, 4, 6, 8, 10],
      d: function (i) { return '\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + f1(this.cut[i]) + '%\u3001\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + f1(this.abn[i]) + '%\u3001\u6700\u5927 HP +' + f1(this.hp[i]) + '%\u3001HP \u81ea\u7136\u6062\u5fa9 +' + f1(this.reg[i]); } },
    mi: { n: '\u5f4c', mat: 'ttmi_14482', c: '#c4b5fd', sk: [0.6, 1.2, 1.8, 2.4, 3], etch: [2, 3, 4, 5, 6],
      d: function (i) { return '\u653b\u64ca\u6280\u80fd\u3001\u653b\u64ca\u9b54\u6cd5\u9020\u6210\u7684\u50b7\u5bb3 +' + f1(this.sk[i]) + '%\uff1b\u547d\u4e2d\u6642 ' + f1(this.etch[i]) + '% \u6a5f\u7387\u300c\u8755\u523b\u300d\u76ee\u6a19'; } }
  };
  var DIR_KEYS = ['you', 'kun', 'mi'];
  var SETS = {
    you: ['\u7206\u64ca\u7387 +3%', '\u5c24\u4e4b\u6012\uff1a\u6bcf\u7b2c 10 \u6b21\u4e00\u822c\u653b\u64ca\u5fc5\u5b9a\u7206\u64ca\uff0c\u90a3\u4e00\u4e0b\u50b7\u5bb3 ×2'],
    kun: ['\u7570\u5e38\u72c0\u614b\u62b5\u6297 +5%\u3001\u53d7\u5230\u7684\u6cbb\u7642 +5%', '\u9be4\u4e4b\u7532\uff1a\u55ae\u6b21\u53d7\u5230\u8d85\u904e\u6700\u5927 HP 30% \u7684\u50b7\u5bb3\u6642\uff0c\u90a3\u4e00\u4e0b\u50b7\u5bb3 \u221250%\uff08\u51b7\u537b 30 \u79d2\uff09\uff1b\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u221215%'],
    mi: ['\u653b\u64ca\u6280\u80fd\u3001\u653b\u64ca\u9b54\u6cd5\u7684 MP \u6d88\u8017 \u221210%', '\u5f4c\u4e4b\u523b\uff1a\u8755\u523b\u7684\u500d\u7387 ×1.5 \u2192 ×1.8\uff0c\u7bc4\u570d\u9b54\u6cd5\u7684 3 \u79d2\u51b7\u537b\u7e2e\u77ed 0.5 \u79d2']
  };
  var ENG_COST = [[5, 100000], [10, 200000], [20, 300000], [40, 400000], [80, 500000]];
  var SEAL_COST = [
    { mark: 100, mat: 5000, dia: 5000, sc: 10000, dc: 5000, gold: 100000000 },
    { mark: 200, mat: 5000, dia: 5000, sc: 10000, dc: 5000, gold: 100000000 },
    { mark: 300, mat: 10000, dia: 10000, sc: 15000, dc: 10000, gold: 100000000 },
    { mark: 500, mat: 10000, dia: 10000, sc: 15000, dc: 10000, gold: 100000000 },
    { mark: 800, mat: 15000, dia: 15000, sc: 20000, dc: 15000, gold: 100000000 }
  ];
  var SC = 'sherine_crystal', DC = 'afk_dream_crystal';
  var EX = { n: 10, gold: 10000 };
  var MOVE = { lv: 100000, seal: 3 };
  var SLOTS = [['wpn', '\u6b66\u5668'], ['armor', '\u76d4\u7532'], ['helm', '\u982d\u76d4'], ['gloves', '\u624b\u5957'], ['boots', '\u9577\u9774'], ['cloak', '\u6597\u7bf7']];
  var SLOT_N = {}; SLOTS.forEach(function (s) { SLOT_N[s[0]] = s[1]; });
  var MAX_SAME = 2;
  var CURSE = { chance: 0.04, dur: 50 }, ETCH = { mult: 1.5, mult6: 1.8, dur: 50 }, FURY_N = 10, KUN_ARMOR = { hp: 0.3, cut: 0.5, cd: 300 }, KUN_DUR = 0.85, AOE_CUT = 5;
  var SET3 = { crit: 3, abn: 5, heal: 5, mp: 10 };
  
  
  var PO = {
    you: { n: '\u9b44\u5c24', off: [1, 2, 3, 4, 5], boss: [0.5, 1, 1.5, 2, 2.5],
      d: function (i) { return '\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u62b5\u92b7\u300c\u9020\u6210\u7684\u50b7\u5bb3 \u221230%\u300d' + f1(this.off[i]) + '%\u3001\u5c0d\u982d\u76ee\u7684\u50b7\u5bb3 +' + f1(this.boss[i]) + '%'; } },
    kun: { n: '\u9b44\u9be4', ero: [0.05, 0.1, 0.15, 0.2, 0.25], light: [3, 6, 9, 12, 15],
      d: function (i) { return '\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u5730\u5716\u4fb5\u8755\u6bcf\u79d2\u5c11\u6263\u6700\u5927 HP ' + f1(this.ero[i]) + '%\u3001\u5149\u8755\u6bcf\u5c64\u7684\u6548\u679c \u2212' + f1(this.light[i]) + '%'; } },
    mi: { n: '\u9b44\u5f4c', cast: [1, 2, 3, 4, 5], mr: [3, 6, 9, 12, 15],
      d: function (i) { return '\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u653b\u64ca\u6280\u80fd\u3001\u653b\u64ca\u9b54\u6cd5\u7684\u65bd\u653e\u9593\u9694 \u2212' + f1(this.cast[i]) + '%\u3001\u9b54\u9632\u8207\u6297\u6027\u88ab\u4fb5\u8755\u7684\u7a0b\u5ea6 \u2212' + f1(this.mr[i]) + '%'; } }
  };
  var PO_SETS = {
    you: ['\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u53d6\u56de\u529b\u91cf +5%', '\u7834\u7e2b\uff1a\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u982d\u76ee HP 30% \u4ee5\u4e0b\u6642\uff0c\u4f60\u9020\u6210\u7684\u50b7\u5bb3 +15%'],
    kun: ['\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u53d6\u56de\u529b\u91cf +5%', '\u4e0d\u6c89\uff1a\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u738b\u7684\u65ac\u6bba\u7dda\u5c0d\u4f60\u5f9e HP 10% \u6539\u6210 5%\uff1b\u5149\u8755\u6700\u591a 20 \u5c64 \u2192 15 \u5c64'],
    mi: ['\u6b21\u5143\u88c2\u7e2b\u88e1\uff1a\u53d6\u56de\u529b\u91cf +5%', '\u88c2\u9699\u8a60\u5531\uff1a\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u8755\u523b\u7684\u500d\u7387\u518d +0.2\u3001\u8755\u523b\u6a5f\u7387 +3%']
  };
  var PO_CAP = { light: 60, cast: 20, mr: 60 }, PO_SET = { recover: 5, crack: 0.3, crackDmg: 15, exec: 5, lightMax: 5, etchMult: 0.2, etch: 3 };
  var SCALE = 'afk_rd_scale', YIN = 'afk_yin_stone';
  var PO_COST = [[[SCALE, 20], [YIN, 1]], [[YIN, 2]], [[YIN, 3]], [[YIN, 4]], [[YIN, 5]]];
  var dimOn = function () { try { return !!(W.__afkDimRiftOn && W.__afkDimRiftOn()); } catch (e) { return false; } };

  
  KINDS.forEach(function (x) {
    var d = DB.items[x.mat]; if (!d) return;
    if (x.k === 'curse' && d.ttmiAction === 'box') { d.type = 'etc'; d.noUse = true; delete d.ttmiAction; delete d.eff; delete d.ttmiBoxCooldown; d.d = ''; }   
    d.d = String(d.d || '').replace(/\n?\u3010\u523b\u5370\u3011[^\n]*/g, '').replace(/^\n+/, '') + (d.d ? '\n' : '') + '\u3010\u523b\u5370\u3011\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\u7528\u5b83\u523b\u300c' + x.ch + '\u300d\uff1b10 \u500b\u53ef\u4ee5\u63db 1 \u500b\u5176\u4ed6\u7a2e\u523b\u5370\u6750\u6599\u3002';
  });
  DIR_KEYS.forEach(function (k) {
    var d = DB.items[DIRS[k].mat]; if (!d) return;
    d.d = String(d.d || '').replace(/\n?\u3010\u5370\u8a18\u3011[^\n]*/g, '') + '\n\u3010\u5370\u8a18\u3011\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\u7528\u5b83\u628a\u523b\u5370 Lv5 \u5347\u6210\u300c' + DIRS[k].n + '\u4e4b\u5370\u8a18\u300d' + (d.type === 'acc' ? '\uff08\u6574\u4ef6\u7528\u6389\uff0c\u5f37\u5316\u503c\u4e0d\u7b97\uff09' : '') + '\u3002';
  });

  
  var poMatDesc = function () {
    [[SCALE, '\u9032\u968e\u6210\u9b44\u5370\u6642\u7528 20 \u7247'], [YIN, '\u9b44\u5370\u5347\u968e\u7528\uff1a1 \u968e 1 \u9846\u30012 \u968e 2 \u9846\u2026\u20265 \u968e 5 \u9846']].forEach(function (x) {
      var d = DB.items[x[0]]; if (!d) return;
      d.d = String(d.d || '').replace(/\n?\u3010\u9b44\u5370\u3011[^\n]*/g, '') + '\n\u3010\u9b44\u5370\u3011\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\u628a\u5370\u8a18 Lv5 \u9032\u968e\u6210\u9b44\u5370\uff08' + x[1] + '\uff09\u3002';
    });
  };
  poMatDesc(); W.addEventListener('load', poMatDesc);

  
  var cv = function (it) { var c = it && it.afkCarve; return (c && KB[c.k] && c.lv >= 1) ? c : null; };
  var sealed = function (c) { return !!(c && c.s > 0 && DIRS[c.dir]); };
  var poOf = function (c) { return c && sealed(c) && c.s >= 5 && c.p > 0 ? Math.min(5, Math.floor(c.p)) : 0; };
  var label = function (c) { if (!c) return ''; var k = KB[c.k]; if (poOf(c)) return PO[c.dir].n + ' ' + poOf(c) + ' \u968e\uff08' + k.ch + '\uff09'; return sealed(c) ? DIRS[c.dir].n + '\u4e4b\u5370\u8a18 Lv' + c.s + '\uff08' + k.ch + '\uff09' : '\u523b\u5370\uff1a' + k.ch + ' Lv' + c.lv; };
  var kindVal = function (c, which) { var k = KB[c.k], arr = which === 2 ? k.v2 : k.v; if (!arr) return 0; return sealed(c) ? arr[4] * SEAL_X : arr[Math.max(0, Math.min(4, c.lv - 1))]; };
  var slotOf = function (d) {
    if (!d) return null;
    if (d.type === 'wpn' && !d.isArrow) return 'wpn';
    if (d.type === 'arm' && SLOT_N[d.slot] && d.slot !== 'wpn') return d.slot;
    return null;
  };

  
  var cache = { key: null, v: null }, pcache = new WeakMap(), pgen = 0;
  var NONE = { cnt: { you: 0, kun: 0, mi: 0 }, kind: {}, er: 0, res: 0, dragon: 0, curse: 0, venom: 0, mp: 0, heal: 0, pot: 0, cast: 0, dmg: 0, critDmg: 0, crit: 0,
    cut: 0, abn: 0, hp: 0, reg: 0, sk: 0, etch: 0, etchMult: ETCH.mult, fury: false, armor: false, dur: 0, aoe: 0,
    pcnt: { you: 0, kun: 0, mi: 0 }, poOff: 0, poBoss: 0, poEro: 0, poLight: 0, poCast: 0, poMr: 0 };
  var fx = function (p) {
    p = p || P(); if (!on(p) || !p.eq) return NONE;
    var key = SLOTS.map(function (s) { var it = p.eq[s[0]], c = cv(it); return c ? s[0] + c.k + c.lv + (c.dir || '') + (c.s || 0) + 'p' + poOf(c) : ''; }).join('|');
    var _pc = pcache.get(p); if (_pc && _pc.key === key && _pc.gen === pgen) return _pc.v;   
    var o = JSON.parse(JSON.stringify(NONE)), lists = {};
    SLOTS.forEach(function (s) {
      var c = cv(p.eq[s[0]]); if (!c) return;
      (lists[c.k] = lists[c.k] || []).push(c);
      if (sealed(c)) {
        o.cnt[c.dir]++;
        var D = DIRS[c.dir], i = c.s - 1;
        if (c.dir === 'you') { o.dmg += D.dmg[i]; o.critDmg += D.cd[i]; }
        else if (c.dir === 'kun') { o.cut += D.cut[i]; o.abn += D.abn[i]; o.hp += D.hp[i]; o.reg += D.reg[i]; }
        else { o.sk += D.sk[i]; o.etch += D.etch[i]; }
        var pt = poOf(c);
        if (pt) {
          o.pcnt[c.dir]++; var Q = PO[c.dir], j = pt - 1;
          if (c.dir === 'you') { o.poOff += Q.off[j]; o.poBoss += Q.boss[j]; }
          else if (c.dir === 'kun') { o.poEro += Q.ero[j]; o.poLight += Q.light[j]; }
          else { o.poCast += Q.cast[j]; o.poMr += Q.mr[j]; }
        }
      }
    });
    Object.keys(lists).forEach(function (k) {
      var arr = lists[k].sort(function (a, b) { return kindVal(b) - kindVal(a); }).slice(0, MAX_SAME), a = 0, b = 0;   
      arr.forEach(function (c) { a += kindVal(c); b += kindVal(c, 2); });
      o.kind[k] = a;
      if (k === 'curse') o.curse = a; else if (k === 'dark') o.er = a; else if (k === 'venom') o.venom = a; else if (k === 'well') o.mp += a;
      else if (k === 'tear') { o.heal += a; o.pot += a; } else if (k === 'memory') o.cast = a; else if (k === 'dragon') { o.res = a; o.dragon = b; }
    });
    if (o.cnt.you >= 3) o.crit += SET3.crit;
    if (o.cnt.you >= 6) o.fury = true;
    if (o.cnt.kun >= 3) { o.abn += SET3.abn; o.heal += SET3.heal; }
    if (o.cnt.kun >= 6) { o.armor = true; o.dur = 1 - KUN_DUR; }
    if (o.cnt.mi >= 3) o.mp += SET3.mp;
    if (o.cnt.mi >= 6) { o.etchMult = ETCH.mult6; o.aoe = AOE_CUT; }
    o.mp = Math.min(90, o.mp);
    o.poLight = Math.min(PO_CAP.light, o.poLight); o.poCast = Math.min(PO_CAP.cast, o.poCast); o.poMr = Math.min(PO_CAP.mr, o.poMr);
    cache = { key: key, p: p, v: o }; pcache.set(p, { key: key, v: o, gen: pgen });
    return o;
  };
  var bump = function () { cache.key = null; pgen++; };

  
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(), f = p && p.d ? fx(p) : NONE;
        if (f !== NONE) {
          var d = p.d, n = function (k, v) { if (v) d[k] = (Number(d[k]) || 0) + v; };
          n('er', f.er); ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { n(k, f.res); });
          n('hpR', f.reg);
          ['meleeCrit', 'rangedCrit', 'magicCrit'].forEach(function (k) { n(k, f.crit); });
          ['meleeCritDmg', 'rangedCritDmg', 'magicCritDmg'].forEach(function (k) { n(k, f.critDmg); });
        }
      } catch (e) { console.warn('[AFK-carve] stats', e); }
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { if (p !== P()) return; var f = fx(p); if (f.hp > 0) p.mhp = Math.round((Number(p.mhp) || 0) * (1 + f.hp / 100)); });
  
  if (typeof W.castIntervalTicks === 'function') {
    var oCI = W.castIntervalTicks;
    W.castIntervalTicks = function (p, support) {
      var v = oCI.apply(this, arguments);
      try { if (!support && p && p === P()) { var fc = fx(p), c = fc.cast; if (c > 0) v = Math.max(0.000001, v * (1 - c / 100)); if (fc.poCast > 0 && dimOn()) v = Math.max(0.000001, v * (1 - fc.poCast / 100)); } } catch (e) {}
      return v;
    };
    try { (0, eval)('castIntervalTicks = window.castIntervalTicks'); } catch (e) {}
  }
  
  var hookCost = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.castCost !== 'function' || R.castCost._afkCarve) return;
    var o = R.castCost;
    R.castCost = function (actor, skill) {
      var v = o.apply(this, arguments);
      try { if (actor && actor === P() && skill && skill.type === 'atk' && v > 0 && v < Number.MAX_SAFE_INTEGER) { var m = fx(actor).mp; if (m > 0) v = Math.max(0, Math.ceil(v * (1 - m / 100))); } } catch (e) {}
      return v;
    };
    R.castCost._afkCarve = true;
  };
  hookCost(); W.addEventListener('load', hookCost);
  
  if (typeof W.rollHealingSpell === 'function') {
    var oHeal = W.rollHealingSpell;
    W.rollHealingSpell = function (sk, dS, caster, target) {
      var v = oHeal.apply(this, arguments);
      try { if (v > 0 && target && target === P()) { var h = fx(target).heal; if (h > 0) v = Math.floor(v * (1 + h / 100)); } } catch (e) {}
      return v;
    };
    try { (0, eval)('rollHealingSpell = window.rollHealingSpell'); } catch (e) {}
  }
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPot = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPot.apply(this, arguments); try { v += fx().pot; } catch (e) {} return v; };
    try { (0, eval)('playerEquipPotionBonusPct = window.playerEquipPotionBonusPct'); } catch (e) {}
  }
  
  (function () {
    var o = W.__afkHiddenAoeCd;
    W.__afkHiddenAoeCd = function (sk, x) {
      var v = 0; try { v = typeof o === 'function' ? Number(o(sk, x)) || 0 : 0; } catch (e) {}
      try {
        var B = W.__afkBalance1101, p = P();
        if (p && (x === p || x == null) && B && B.isAoe && B.isAoe(sk)) { var a = fx(p).aoe; if (a > 0) v = Math.max(1, (v > 0 ? v : B.AOE_CD) - a); }
      } catch (e) {}
      return v;
    };
  })();

  
  var basePct = function (p, kind) {
    var immF = { freeze: 'immFreeze', stun: 'immStun', paralyze: 'immParalyze', sleep: 'immSleep', slow: 'immSlow', poison: 'immPoison', burn: 'immBurn', blind: 'immBlind' }[kind];
    var resF = { freeze: 'freezeResist', stun: 'stunResist', paralyze: 'paralyzeResist', sleep: 'sleepResist', slow: 'slowResist', poison: 'poisonResist' }[kind];
    var pct = 0, imm = false;
    try { (typeof WEIGHT_COUNT_SLOTS !== 'undefined' ? WEIGHT_COUNT_SLOTS : []).forEach(function (k) { var e = p.eq && p.eq[k], dd = e && DB.items[e.id]; if (!dd) return; if (immF && dd[immF]) imm = true; if (resF && dd[resF]) pct += Number(dd[resF]) || 0; if (dd.abnormalResist) pct += Number(dd.abnormalResist) || 0; }); } catch (e) {}
    if (kind === 'stun' && p.skills && p.skills.indexOf('sk_royal_kingguard') >= 0) pct += 20;
    return imm ? 100 : Math.min(100, pct);
  };
  if (typeof W.playerStatusResisted === 'function') {
    var oRes = W.playerStatusResisted;
    W.playerStatusResisted = function (kind) {
      var r = oRes.apply(this, arguments);
      if (r) return r;
      try {
        var p = P(), x = fx(p).abn; if (!(x > 0)) return r;
        var a = basePct(p, kind) / 100; if (a >= 1) return r;
        var q = (Math.min(1, a + x / 100) - a) / (1 - a);   
        if (rnd() < q) return true;
      } catch (e) {}
      return r;
    };
    try { (0, eval)('playerStatusResisted = window.playerStatusResisted'); } catch (e) {}
  }

  
  var ctx = { sk: null };
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      var prev = ctx.sk; ctx.sk = DB.skills[skId] || null;
      try { return oCast.apply(this, arguments); } finally { ctx.sk = prev; }
    };
    try { (0, eval)('castSkill = window.castSkill'); } catch (e) {}
  }
  var afflicted = function (m) {
    if (!m) return false;
    if (m.st && m.st.poison > 0) return true;
    if (m.bleeds && m.bleeds.length) return true;
    if (m._burstPoison && m._burstPoison.left > 0) return true;
    if (m._burnDot && m._burnDot.left > 0) return true;
    var s = m._afkStack; if (s && ((s.poison && s.poison.length) || (s.burn && s.burn.length))) return true;
    return false;
  };
  var isDragon = function (m) { return !!(m && (m.race === '\u9f8d' || m.race === '\u98db\u9f8d')); };
  var fury = { n: 0 };
  var stats = { curse: 0, etch: 0, etchEat: 0, fury: 0, armor: 0 };
  var popFx = function (key, text, color) { try { if (X) { X.pop('carve' + key, null, text, color); X.note('carve' + key, '<span style="color:' + color + '">\u3010' + esc(text) + '\u3011</span>'); } } catch (e) {} };
  var dealt = function (actor, target, v, opt) {
    var p = P(); if (!p || !on(p) || !target || target === p || !(v > 0)) return v;
    var t = tk();
    
    var e = target._afkEtch;
    if (e) { if (t <= e.until && t >= e.at) { v *= e.mult; target._afkEtch = null; stats.etchEat++; } else target._afkEtch = null; }
    var cu = target._afkCurse;
    if (cu) { if (t <= cu.until && t >= cu.at) v *= 1 + cu.pct / 100; else target._afkCurse = null; }
    if (actor !== p) return v;
    var f = fx(p); if (f === NONE) return v;
    var m = 1, pk = opt && opt.packet, skill = ctx.sk && ctx.sk.type === 'atk' && !pk;
    if (f.dmg) m *= 1 + f.dmg / 100;
    if (f.venom && afflicted(target)) m *= 1 + f.venom / 100;
    if (f.dragon && isDragon(target)) m *= 1 + f.dragon / 100;
    if (f.sk && skill) m *= 1 + f.sk / 100;
    if ((f.poBoss || f.pcnt.you >= 6) && target.boss && dimOn()) {   
      if (f.poBoss) m *= 1 + f.poBoss / 100;
      if (f.pcnt.you >= 6 && (Number(target.curHp) || 0) < (Number(target.hp) || 0) * PO_SET.crack) m *= 1 + PO_SET.crackDmg / 100;
    }
    if (pk && f.fury) {
      fury.n++;
      if (fury.n >= FURY_N) {
        fury.n = 0; stats.fury++;
        var cd = pk.ranged ? Number(p.d && p.d.rangedCritDmg) || 0 : Number(p.d && p.d.meleeCritDmg) || 0;
        m *= (pk.crit ? 1 : 1 + cd / 100) * 2;
        popFx('fury', '\u5c24\u4e4b\u6012', DIRS.you.c);
      }
    }
    v *= m;
    if (pk && f.curse && rnd() < CURSE.chance) { target._afkCurse = { at: t, until: t + CURSE.dur, pct: f.curse }; stats.curse++; popFx('curse', '\u8840\u5492', '#f87171'); }
    var mi6 = f.pcnt.mi >= 6 && dimOn(), ech = f.etch + (mi6 && f.etch ? PO_SET.etch : 0);
    if (skill && ech && rnd() < ech / 100) { target._afkEtch = { at: t, until: t + ETCH.dur, mult: f.etchMult + (mi6 ? PO_SET.etchMult : 0) }; stats.etch++; popFx('etch', '\u8755\u523b', DIRS.mi.c); }
    return v;
  };
  if (X) {
    X.on('dealt', dealt);
    X.on('taken', function (ent, dmg) {
      var p = P(); if (!p || ent !== p || !(dmg > 0)) return dmg;
      var f = fx(p); if (!f.armor) return dmg;
      if (dmg > (p.mhp || 0) * KUN_ARMOR.hp && tk() >= (p._afkKunArmorAt || -1e9) + KUN_ARMOR.cd) { p._afkKunArmorAt = tk(); stats.armor++; popFx('armor', '\u9be4\u4e4b\u7532', DIRS.kun.c); return dmg * KUN_ARMOR.cut; }
      if (tk() < (p._afkKunArmorAt || 0)) p._afkKunArmorAt = -1e9;   
      return dmg;
    });
  }
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent) { var p = P(); if (!p || ent !== p) return 1; var c = fx(p).cut; return c > 0 ? 1 - c / 100 : 1; });

  
  var DEBUFFS = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var lastSt = { p: null, v: null };
  var durTick = function () {
    var p = P(); if (!p || !on(p)) return;
    var st = p.statuses, f = fx(p); if (!st || typeof st !== 'object' || !(f.dur > 0)) { lastSt.p = null; return; }
    var prev = lastSt.p === p ? lastSt.v : {}, now = {};
    DEBUFFS.forEach(function (k) { var v = Number(st[k]) || 0; if (v > 0 && v > (Number(prev[k]) || 0)) { v = Math.max(Number(prev[k]) || 0, Math.max(1, Math.round(v * (1 - f.dur)))); st[k] = v; } now[k] = v; });
    lastSt.p = p; lastSt.v = now;
  };
  if (X) X.on('tick', durTick);
  
  var durParts = function (p) {
    var out = [];
    try { var SD = W.__afkSherineDream; if (SD && SD.soulRefined && !p.classicMode && SD.soulRefined(p)) out.push(['\u7cb9\u7149\u4e4b\u9b42', 1 - SD.SOUL_CUT]); } catch (e) {}
    try { var EP = W.__afkExpedition, r = EP && EP.stoneOf && EP.stoneOf(p); if (r && r.debuff && EP.slotOn(p)) out.push([nm('afk_engrave_4') || '\u4e0a\u4f4d\u8005\u7684\u523b\u5370\u77f3', 1 - r.debuff]); } catch (e) {}
    var f = fx(p); if (f.dur > 0) out.push(['\u9be4 6 \u683c', f.dur]);
    try { var GR = W.__afkGuardRing; if (GR && GR.durCut) { var gc = GR.durCut(p); if (gc > 0) out.push(['\u5b88\u8b77\u8005\u4e4b\u6212', gc]); } } catch (e) {}   
    try { var BD = W.__afkBraceDim, bc = BD && BD.durCut ? BD.durCut(p) : 0; if (bc > 0) out.push(['\u624b\u74b0\u30fb\u6b21\u5143\u53c3', bc]); } catch (e) {}   
    return out;
  };
  var durTotal = function (p) { var m = 1; durParts(p).forEach(function (x) { m *= 1 - x[1]; }); return (1 - m) * (typeof W.__afkDimPanelF === 'function' ? W.__afkDimPanelF(p) : 1); };   

  
  (function () {
    var HK = W.__afkDimHooks = W.__afkDimHooks || { outAdd: [], lightCut: [], execPct: [], lightMaxCut: [], eroMult: [] };
    var me = function (p) { return !!(p && p === P() && on(p)); };
    HK.outAdd.push(function (p) { return me(p) ? fx(p).poOff / 100 : 0; });
    HK.lightCut.push(function (p) { return me(p) ? fx(p).poLight / 100 : 0; });
    HK.lightMaxCut.push(function (p) { return me(p) && fx(p).pcnt.kun >= 6 ? PO_SET.lightMax : 0; });
    HK.execPct.push(function (x) { return me(x) && fx(x).pcnt.kun >= 6 ? PO_SET.exec : null; });
    HK.eroMult.push(function (p) { return me(p) ? 1 - fx(p).poMr / 100 : 1; });
    var hookLists = function () {
      var DR = W.__afkDimRift; if (!DR || !DR.REDUCE || DR.REDUCE.__afkPo) return; DR.REDUCE.__afkPo = true;
      DR.REDUCE.push(['\u9b44\u9be4', function (p) { return fx(p).poEro; }, function (p) { return me(p) && fx(p).poEro > 0; }]);
      DR.RECOVER.push(['\u9b44\u5370\u5957\u88dd', function (p) { if (!me(p)) return 0; var f = fx(p); return DIR_KEYS.filter(function (k) { return f.pcnt[k] >= 3; }).length * PO_SET.recover; }]);
    };
    hookLists(); W.addEventListener('load', hookLists); setTimeout(hookLists, 0);
  })();

  
  var paint = function () {
    var p = P(); if (!p) return;
    var a = document.getElementById('afk-abn-res'), er = document.getElementById('dt-er');
    var f = fx(p);
    if (a && f.abn > 0) { var base = 0; try { base = W.__afkOverflow && W.__afkOverflow.abnPct ? W.__afkOverflow.abnPct(p) : 0; } catch (e) {} var t = f1(Math.min(100, base + f.abn)) + '%'; if (a.textContent !== t) a.textContent = t; }
    var anchor = a ? a.parentNode : (er ? er.parentNode : null); if (!anchor || !anchor.parentNode) return;
    var el = document.getElementById('afk-abn-dur');
    if (!el) {
      var div = document.createElement('div'); div.id = 'afk-abn-dur-row';
      div.innerHTML = '<span>\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593</span><strong id="afk-abn-dur">0%</strong>';
      anchor.parentNode.insertBefore(div, anchor.nextSibling); el = document.getElementById('afk-abn-dur');
    }
    var row = el.parentNode; row.style.display = on(p) ? '' : 'none';
    var tot = durTotal(p), txt = tot > 0 ? '\u2212' + f1(tot * 100) + '%' : '0%';
    if (el.textContent !== txt) el.textContent = txt;
    var parts = durParts(p), tit = parts.length ? '\u53d7\u5230\u7684\u8ca0\u9762\u72c0\u614b\u79d2\u6578\u7e2e\u77ed\uff1a' + parts.map(function (x) { return x[0] + ' \u2212' + f1(x[1] * 100) + '%'; }).join('\u3001') + '\uff08\u5404\u81ea\u76f8\u4e58\uff09' : '\u53d7\u5230\u7684\u8ca0\u9762\u72c0\u614b\u79d2\u6578\u7e2e\u77ed\uff08\u9be4\u4e4b\u5370\u8a18 6 \u683c\u3001\u7cb9\u7149\u4e4b\u9b42\u7b49\uff09';
    if (row.title !== tit) row.title = tit;
  };
  if (typeof W._updateUIImpl === 'function') {
    var oU = W._updateUIImpl;
    W._updateUIImpl = function () { var r = oU.apply(this, arguments); try { paint(); } catch (e) {} return r; };
    try { (0, eval)('_updateUIImpl = window._updateUIImpl'); } catch (e) {}
  }

  
  if (typeof W.itemSig === 'function') {
    var oSig = W.itemSig;
    W.itemSig = function (it) { var s0 = oSig.apply(this, arguments), c = cv(it); return c ? s0 + '|CV' + c.k + c.lv + (c.dir || '') + (c.s || 0) + (poOf(c) ? 'P' + poOf(c) : '') : s0; };
    try { (0, eval)('itemSig = window.itemSig'); } catch (e) {}
  }
  var tipLine = function (it) { var c = cv(it); if (!c) return ''; var col = sealed(c) ? DIRS[c.dir].c : '#fdba74'; return '<span class="font-bold" style="color:' + col + '">\u3010' + esc(label(c)) + '\u3011</span>'; };
  if (typeof W.buildItemDescHTML === 'function') {
    var oDesc = W.buildItemDescHTML;
    W.buildItemDescHTML = function (it) {
      var h = oDesc.apply(this, arguments);
      try { var c = cv(it); if (c && on()) { var k = KB[c.k]; h = tipLine(it) + '<br><span class="text-slate-300 text-sm">' + esc(k.d(kindVal(c), kindVal(c, 2))) + (sealed(c) ? '\uff1b' + esc(DIRS[c.dir].d(c.s - 1)) : '') + (poOf(c) ? '\uff1b' + esc(PO[c.dir].d(poOf(c) - 1)) : '') + '</span><br>' + h; } } catch (e) {}
      return h;
    };
    try { (0, eval)('buildItemDescHTML = window.buildItemDescHTML'); } catch (e) {}
  }
  (W.__afkAxLines = W.__afkAxLines || []).push(function (it) { return on() ? (tipLine(it) || null) : null; });

  
  var MW = function () { var m = W.__afkMatWh; return m && m.on && m.on() ? m : null; };
  var n1 = function (it) { return Math.max(1, Math.floor(Number(it && it.cnt) || 1)); };
  var bagHave = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (a, i) { return a + (i && i.id === id && !i.lock && !cv(i) ? n1(i) : 0); }, 0) : 0; };
  var dia = function () { try { return Math.max(0, Math.floor(Number(W.pandoraGetSharedDiamonds()) || 0)); } catch (e) { return 0; } };
  var have = function (id) {
    var p = P(); if (!p) return 0;
    if (id === 'gold') return Math.max(0, Math.floor(Number(p.gold) || 0));
    if (id === 'dia') return dia();
    var m = MW(); return bagHave(id) + (m ? m.wh(id) : 0);
  };
  var nameOf = function (id) { return id === 'gold' ? '\u91d1\u5e63' : id === 'dia' ? '\u9f8d\u4e4b\u947d\u77f3' : nm(id); };
  var missOf = function (need) {
    var out = [];
    need.forEach(function (q) { var h = have(q[0]); if (h < q[1]) out.push(nameOf(q[0]) + '\u9084\u5dee ' + fmt(q[1] - h)); });
    return out.length ? out.join('\u3001') + '\u3002' : null;
  };
  var byEn = function (a, b) { return (Number(a.en) || 0) - (Number(b.en) || 0); };
  
  var pay = function (need, change) {
    var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    var miss = missOf(need); if (miss) return miss;
    var bagNeed = [], whNeed = [], gold = 0, d = 0;
    need.forEach(function (q) {
      if (q[0] === 'gold') gold += q[1]; else if (q[0] === 'dia') d += q[1];
      else { var b = Math.min(bagHave(q[0]), q[1]); if (b > 0) bagNeed.push([q[0], b]); if (q[1] - b > 0) whNeed.push([q[0], q[1] - b]); }
    });
    var w = null;
    if (whNeed.length) {
      if (!MW() || typeof loadWarehouse !== 'function' || typeof whTxnCommit !== 'function') return '\u5009\u5eab\u73fe\u5728\u62ff\u4e0d\u5230\u6750\u6599\uff0c\u8acb\u5148\u628a\u6750\u6599\u653e\u5230\u80cc\u5305\u3002';
      w = loadWarehouse(); if (!w || !Array.isArray(w.items)) return '\u5009\u5eab\u73fe\u5728\u62ff\u4e0d\u5230\u6750\u6599\uff0c\u8acb\u5148\u628a\u6750\u6599\u653e\u5230\u80cc\u5305\u3002';
      for (var i = 0; i < whNeed.length; i++) {
        var id = whNeed[i][0], left = whNeed[i][1];
        var rows = w.items.map(function (it, j) { return { it: it, j: j }; }).filter(function (x) { return x.it && x.it.id === id && !x.it.lock && !cv(x.it); }).sort(function (a, b) { return byEn(a.it, b.it); });
        var rm = [];
        rows.forEach(function (x) { if (left <= 0) return; var c = n1(x.it), u = Math.min(c, left); left -= u; if (c - u <= 0) rm.push(x.j); else x.it.cnt = c - u; });
        if (left > 0) return nameOf(id) + '\u9084\u5dee ' + fmt(left) + '\u3002';
        rm.sort(function (a, b) { return b - a; }).forEach(function (j) { w.items.splice(j, 1); });
      }
    }
    var snap = typeof whTxnSnapshot === 'function' ? whTxnSnapshot() : { inv: JSON.parse(JSON.stringify(p.inv || [])), gold: p.gold };
    bagNeed.forEach(function (q) {
      var left = q[1];
      var rows = p.inv.filter(function (it) { return it && it.id === q[0] && !it.lock && !cv(it); }).sort(byEn);
      rows.forEach(function (it) { if (left <= 0) return; var c = n1(it), u = Math.min(c, left); left -= u; if (c - u <= 0) p.inv.splice(p.inv.indexOf(it), 1); else it.cnt = c - u; });
    });
    p.gold = Math.max(0, Math.floor(Number(p.gold) || 0) - gold);
    if (d > 0) { var r = null; try { r = W.pandoraAdjustSharedDiamonds(-d) || {}; } catch (e) { r = {}; } if (!r.ok) { p.inv = snap.inv; p.gold = snap.gold; return '\u9f8d\u4e4b\u947d\u77f3\u6263\u4e0d\u4e0b\u4f86\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002'; } }
    var undo = null; try { undo = change(); } catch (e) { console.warn('[AFK-carve] change', e); }
    var ok = true;
    if (w) { try { ok = whTxnCommit(w, snap); } catch (e) { ok = false; } try { if (W.__afkMatWh && W.__afkMatWh.flush) W.__afkMatWh.flush(); } catch (e) {} }
    else { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
    if (!ok) {
      if (typeof undo === 'function') { try { undo(); } catch (e) {} }
      if (d > 0) { try { W.pandoraAdjustSharedDiamonds(d); } catch (e) {} }
      try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
      return '\u5b58\u6a94\u5931\u6557\uff0c\u9019\u6b21\u6c92\u6709\u6263\u4efb\u4f55\u6771\u897f\u3002';
    }
    return null;
  };

  
  var uidOf = function () { return 'CV' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e9).toString(36); };
  var resolve = function (ref) {
    var p = P(); if (!p || !ref) return null;
    if (ref.indexOf('eq:') === 0) { var s = ref.slice(3); return SLOT_N[s] ? (p.eq[s] || null) : null; }
    var u = ref.slice(4), it = (p.inv || []).find(function (x) { return x && x.uid === u; });
    if (!it) return null;
    if (n1(it) > 1) { it.cnt = n1(it) - 1; var one = JSON.parse(JSON.stringify(it)); one.uid = uidOf(); one.cnt = 1; p.inv.push(one); it = one; }
    return it;
  };
  var kindCount = function (p, k, exceptSlot) { return SLOTS.filter(function (s) { if (s[0] === exceptSlot) return false; var c = cv(p.eq[s[0]]); return c && c.k === k; }).length; };
  var done = function (msg) {
    bump();
    try { if (msg && typeof logSys === 'function') logSys(msg); } catch (e) {}
    try { if (typeof recomputeStats === 'function') recomputeStats(); } catch (e) {}
    try { if (typeof renderTabs === 'function') renderTabs(true); } catch (e) {}
    try { if (typeof updateUI === 'function') updateUI(); } catch (e) {}
  };
  var guard = function () { var p = P(); if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002'; if (!on(p)) return '\u7d93\u5178\u6a21\u5f0f\u6c92\u6709\u523b\u5370\u3002'; return null; };

  
  var nextStep = function (it, arg) {
    var c = cv(it);
    if (!c) { var k = KB[arg]; if (!k) return { err: '\u8acb\u9078\u4e00\u7a2e\u523b\u5370\u3002' }; return { act: 'engrave', k: k, need: [[k.mat, ENG_COST[0][0]], ['gold', ENG_COST[0][1]]], to: 1 }; }
    var kk = KB[c.k];
    if (!sealed(c)) {
      if (c.lv < 5) return { act: 'up', need: [[kk.mat, ENG_COST[c.lv][0]], ['gold', ENG_COST[c.lv][1]]], to: c.lv + 1 };
      var D = DIRS[arg]; if (!D) return { err: '\u8acb\u9078\u4e00\u500b\u65b9\u5411\u3002' };
      var q = SEAL_COST[0]; return { act: 'seal', dir: arg, need: [[D.mat, q.mark], [kk.mat, q.mat], ['dia', q.dia], [SC, q.sc], [DC, q.dc], ['gold', q.gold]], to: 1 };
    }
    if (c.s >= 5) {
      var pt = poOf(c); if (pt >= 5) return { err: '\u5df2\u7d93\u5347\u5230\u6700\u9ad8\u4e86\u3002' };
      return { act: 'po', need: PO_COST[pt], to: pt + 1 };
    }
    var q2 = SEAL_COST[c.s], D2 = DIRS[c.dir];
    return { act: 'sealUp', need: [[D2.mat, q2.mark], [kk.mat, q2.mat], ['dia', q2.dia], [SC, q2.sc], [DC, q2.dc], ['gold', q2.gold]], to: c.s + 1 };
  };
  var ACT = {
    
    up: function (slot, arg) {
      var g = guard(); if (g) return g;
      var p = P(); if (!SLOT_N[slot]) return '\u9019\u500b\u90e8\u4f4d\u4e0d\u80fd\u523b\u3002';
      var it = p.eq[slot]; if (!it || !slotOf(DB.items[it.id])) return '\u9019\u500b\u90e8\u4f4d\u6c92\u6709\u88dd\u5099\u3002';
      var st = nextStep(it, arg); if (st.err) return st.err;
      if (st.act === 'engrave' && kindCount(p, st.k.k, slot) >= MAX_SAME) return '\u300c' + st.k.ch + '\u300d\u5168\u8eab\u6700\u591a 2 \u500b\u3002';
      var before = it.afkCarve ? JSON.parse(JSON.stringify(it.afkCarve)) : null;
      var err = pay(st.need, function () {
        if (st.act === 'engrave') it.afkCarve = { k: st.k.k, lv: 1, dir: null, s: 0 };
        else if (st.act === 'up') it.afkCarve.lv = st.to;
        else if (st.act === 'seal') { it.afkCarve.dir = st.dir; it.afkCarve.s = 1; }
        else if (st.act === 'po') it.afkCarve.p = st.to;
        else it.afkCarve.s = st.to;
        return function () { if (before) it.afkCarve = before; else delete it.afkCarve; };
      });
      if (err) return err;
      done(st.act === 'po' ? '<span class="font-bold" style="color:' + DIRS[it.afkCarve.dir].c + '">\u4fb5\u8755\u7684\u5149\u6ef2\u9032\u7d0b\u8def\u2014\u2014' + esc(SLOT_N[slot]) + '\u7684\u5370\u8a18\u6210\u4e86\u3010' + esc(label(it.afkCarve)) + '\u3011\u3002</span>' : '<span class="font-bold" style="color:#fdba74">\u90aa\u8fea\u514b\u723e\u7684\u523b\u5200\u843d\u4e0b\u2014\u2014' + esc(SLOT_N[slot]) + '\u523b\u4e0a\u4e86\u3010' + esc(label(it.afkCarve)) + '\u3011\u3002</span>');
      return null;
    },
    fee: function (it) { var c = cv(it); if (!c) return 0; return sealed(c) ? c.s * MOVE.lv * MOVE.seal * (poOf(c) ? 2 : 1) : c.lv * MOVE.lv; },
    
    move: function (fromRef, toRef) {
      var g = guard(); if (g) return g;
      var p = P(), src = resolve(fromRef), dst = toRef && toRef.indexOf('inv:') === 0 ? null : resolve(toRef);
      if (!src || !cv(src)) return '\u627e\u4e0d\u5230\u8981\u8f49\u79fb\u7684\u523b\u5370\u3002';
      var peek = dst || (function () { var u = String(toRef || '').slice(4); return (p.inv || []).find(function (x) { return x && x.uid === u; }); })();
      if (!peek) return '\u627e\u4e0d\u5230\u8981\u523b\u4e0a\u53bb\u7684\u88dd\u5099\u3002';
      if (peek === src) return '\u8981\u9078\u53e6\u4e00\u4ef6\u88dd\u5099\u3002';
      var sd = slotOf(DB.items[src.id]), dd = slotOf(DB.items[peek.id]);
      if (!sd || sd !== dd) return '\u53ea\u80fd\u8f49\u79fb\u5230\u540c\u90e8\u4f4d\u7684\u88dd\u5099\u3002';
      if (cv(peek)) return '\u90a3\u4ef6\u88dd\u5099\u5df2\u7d93\u6709\u523b\u5370\u4e86\u3002';
      if (toRef.indexOf('eq:') === 0 && fromRef.indexOf('eq:') !== 0 && kindCount(p, src.afkCarve.k, toRef.slice(3)) >= MAX_SAME) return '\u300c' + KB[src.afkCarve.k].ch + '\u300d\u5168\u8eab\u6700\u591a 2 \u500b\u3002';
      var fee = ACT.fee(src), c = src.afkCarve;
      dst = dst || resolve(toRef);
      var err = pay([['gold', fee]], function () { dst.afkCarve = c; delete src.afkCarve; return function () { src.afkCarve = c; delete dst.afkCarve; }; });
      if (err) return err;
      done('<span class="font-bold" style="color:#fdba74">\u3010' + esc(label(c)) + '\u3011\u8f49\u79fb\u5230' + esc(nm(dst.id)) + '\u3002</span>');
      return null;
    },
    
    exchange: function (from, to, times) {
      var g = guard(); if (g) return g;
      var a = KB[from], b = KB[to]; times = Math.max(1, Math.floor(Number(times) || 1));
      if (!a || !b) return '\u8acb\u9078\u8981\u63db\u7684\u6750\u6599\u3002'; if (a === b) return '\u8981\u63db\u6210\u53e6\u4e00\u7a2e\u6750\u6599\u3002';
      var err = pay([[a.mat, EX.n * times], ['gold', EX.gold * times]], function () { try { gainItem(b.mat, times, true, true); } catch (e) {} return null; });
      if (err) return err;
      done('<span class="text-amber-200">' + esc(nm(a.mat)) + ' ×' + fmt(EX.n * times) + ' \u63db\u6210 ' + esc(nm(b.mat)) + ' ×' + fmt(times) + '\u3002</span>');
      return null;
    }
  };

  
  var range = function (pre, a, b) { var o = []; for (var i = a; i <= b; i++) o.push(pre + i); return o; };
  var DROPS = {
    curse: ['rastabad_cave2', 'rastabad_cave3', 'rastabad_gate', 'rastabad_beast', 'dark_magic_lab', 'necro_training'],
    dark: ['dark_elf_sanctuary', 'hidden_cave', 'elf_grave'],
    venom: ['desert', 'zone_33', 'hidden_antqueen', 'thebes_desert'],
    well: ['zone_37', 'zone_38', 'zone_39', 'zone_40', 'zone_41', 'ivory_yahee'],
    tear: ['pride_2_10', 'pride_11_20', 'pride_21_30'].concat(range('pride_f', 2, 30)),
    memory: ['oblivion_island', 'oblivion_travel'],
    dragon: ['dragon_valley', 'zone_28', 'zone_29', 'zone_30', 'zone_31']
  };
  var SEAL_DROPS = {
    you: { rate: 0.03, maps: ['antharas_nest_1', 'antharas_nest_2', 'antharas_nest_3', 'antharas_lair', 'afk_hardin_time'].concat(['fafurion', 'valakas', 'lindvior'].reduce(function (a, d) { return a.concat(['cr_' + d + '_nest_1', 'cr_' + d + '_nest_2', 'cr_' + d + '_nest_3', 'cr_' + d + '_lair']); }, [])) },
    kun: { rate: 0.02, maps: ['pride_41_50', 'pride_51_60', 'pride_61_70', 'pride_71_80', 'pride_81_90', 'pride_91_100'].concat(range('pride_f', 41, 100)) },
    mi: { rate: 0.01, maps: ['king_baranka_room', 'law_king_room', 'necro_king_room', 'assassin_king_room'], sherine: true }
  };
  var RATE = { mob: 0.003, boss: 0.20, bossMin: 1, bossMax: 3 };
  var MAP_ENG = {}, MAP_SEAL = {};
  Object.keys(DROPS).forEach(function (k) { DROPS[k].forEach(function (m) { (MAP_ENG[m] = MAP_ENG[m] || []).push(k); }); });
  Object.keys(SEAL_DROPS).forEach(function (k) { SEAL_DROPS[k].maps.forEach(function (m) { (MAP_SEAL[m] = MAP_SEAL[m] || []).push(k); }); });
  var MAP_N = { dark_elf_sanctuary: '\u9ed1\u6697\u5996\u7cbe\u8056\u5730', oblivion_island: '\u907a\u5fd8\u4e4b\u5cf6', oblivion_travel: '\u907a\u5fd8\u4e4b\u5cf6\u9014\u4e2d', hidden_antqueen: '\u5de8\u87fb\u5973\u7687\u68f2\u606f\u5730' };   
  var mapName = function (v) { if (MAP_N[v]) return MAP_N[v]; try { for (var c in MAP_CATEGORIES) { var e = (MAP_CATEGORIES[c] || []).find(function (m) { return m.v === v; }); if (e) return e.t; } } catch (e) {} return null; };
  var onKill = function (m) {
    var p = P(); if (!on(p) || !m || m._afkCarveRoll || m._train || m.siegeEnemy || m.pledgeEnemy || m.siegeV2 || m._kbNoReward) return;
    m._afkCarveRoll = true;
    var cur = (typeof mapState !== 'undefined' && mapState && mapState.current) || '';
    var eng = MAP_ENG[cur], seal = MAP_SEAL[cur] || [];
    if (m.boss && m._sherine && seal.indexOf('mi') < 0) seal = seal.concat(['mi']);
    (eng || []).forEach(function (k) {
      var id = KB[k].mat; if (!DB.items[id]) return;
      if (m.boss) { if (rnd() < RATE.boss) { var n = RATE.bossMin + Math.floor(rnd() * (RATE.bossMax - RATE.bossMin + 1)); gainItem(id, n); } }
      else { var r = typeof partyDropRate === 'function' ? partyDropRate(RATE.mob) : RATE.mob; if (rnd() < r) gainItem(id, 1); }
    });
    if (m.boss) seal.forEach(function (k) { var id = DIRS[k].mat; if (DB.items[id] && rnd() < SEAL_DROPS[k].rate) gainItem(id, 1); });
  };
  if (X) X.on('kill', onKill);
  
  (function () {
    var DX = W.AFK_DEX_EXTRA; if (!DX || !DX.acq) return;
    var names = function (list) { var seen = {}, out = []; list.forEach(function (v) { var n = mapName(v); if (n && !seen[n]) { seen[n] = 1; out.push(n); } }); return out; };
    KINDS.forEach(function (k) { var ns = names(DROPS[k.k]); if (ns.length) DX.acq(k.mat, ns.join('\u3001') + '\uff1a\u4e00\u822c\u602a\u5f88\u5c11\u6389\uff08\u968a\u4f0d\u4eba\u8d8a\u591a\u8d8a\u5bb9\u6613\uff09\uff0c\u982d\u76ee\u5e38\u5e38\u6389 1\uff5e3 \u500b\u3002\u4e5f\u53ef\u4ee5\u5728\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\u7528\u5176\u4ed6\u523b\u5370\u6750\u6599 10 \u500b\u63db 1 \u500b\u3002'); });
    DX.acq(DIRS.you.mat, '\u56db\u9f8d\u526f\u672c\u3001\u54c8\u6c40\u7684\u6642\u7a7a\u7684\u982d\u76ee\u5076\u723e\u6389\u3002');
    DX.acq(DIRS.kun.mat, '\u50b2\u6162\u4e4b\u5854 41 \u6a13\u4ee5\u4e0a\u5404\u5c64\u7684\u982d\u76ee\u5076\u723e\u6389\u3002');
    DX.acq(DIRS.mi.mat, '\u62c9\u65af\u5854\u5df4\u5fb7\u7684\u8ecd\u738b\u4e4b\u5ba4\u3001\u5e2d\u7433\u4e16\u754c\u7684\u982d\u76ee\u5076\u723e\u6389\u3002');
  })();

  
  var NPC_ID = 'npc_afk_xadikel', NPC_N = '\u90aa\u8fea\u514b\u723e';
  L.addNpc('town_oren', { id: NPC_ID, n: NPC_N, title: '\u523b\u5370\u5e2b', type: 'carve', classicHide: true,
    d: '\u6b50\u745e\u6751\u838a\u7684\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\uff0c\u80fd\u5728\u6b66\u5668\u8207\u9632\u5177\u4e0a\u523b\u4e0b\u523b\u5370\uff0c\u518d\u628a\u523b\u5370\u5347\u6210\u5c24\u3001\u9be4\u3001\u5f4c\u4e09\u7a2e\u5370\u8a18\u3002' }, '920', [58, 76]);
  var ui = { slot: 'wpn', kind: 'curse', dir: 'you', exFrom: 'curse', exTo: 'dark', err: '', msg: '' };
  var CSS_ID = 'afk-carve-css';
  var css = function () {
    K.css(); if (document.getElementById(CSS_ID)) return;
    var s = document.createElement('style'); s.id = CSS_ID;
    s.textContent = '#afk-cv .cv-grid{display:grid;grid-template-columns:minmax(220px,1fr) 2fr;gap:12px;align-items:start}'
      + '@media (max-width:720px){#afk-cv .cv-grid{grid-template-columns:1fr}}'
      + '#afk-cv .cv-slot{display:flex;gap:8px;align-items:center;padding:6px 8px;border:1px solid #334155;border-radius:8px;background:#1e293b;margin-bottom:6px;cursor:pointer;width:100%;text-align:left;color:#e2e8f0}'
      + '#afk-cv .cv-slot.on{border-color:#f59e0b;background:#422006;box-shadow:inset 3px 0 0 #f59e0b}'
      + '#afk-cv .cv-slot .cv-sn{font-weight:700;color:#fde68a;min-width:2.6em}'
      + '#afk-cv .cv-slot .cv-it{font-size:12px;color:#94a3b8}#afk-cv .cv-slot .cv-c{font-size:13px;font-weight:700}'
      + '#afk-cv .cv-set{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}'
      + '#afk-cv .cv-set span{padding:3px 10px;border-radius:999px;border:1px solid #475569;background:#0f172a;font-weight:700;font-size:13px}'
      + '#afk-cv .cv-set span.lit{border-color:currentColor}'
      + '#afk-cv select{background:#0f172a;color:#e2e8f0;border:1px solid #475569;border-radius:6px;padding:6px;font-size:13px}';
    document.head.appendChild(s);
  };
  var setTxt = function (p) { var f = fx(p); return DIR_KEYS.map(function (k) { return DIRS[k].n + ' ' + f.cnt[k] + '\uff0f6'; }).join('\u3001'); };
  var reqHtml = function (need) { return need.map(function (q) { return K.reqTxt(have(q[0]), q[1], esc(nameOf(q[0]))); }).join('\u3000'); };
  var curDesc = function (c) { var k = KB[c.k]; return esc(k.d(kindVal(c), kindVal(c, 2))) + (sealed(c) ? '\uff1b' + esc(DIRS[c.dir].d(c.s - 1)) : '') + (poOf(c) ? '\uff1b' + esc(PO[c.dir].d(poOf(c) - 1)) : ''); };
  var html = function () {
    var p = P(), f = fx(p);
    var h = '<div class="ax-lore">\u300c\u523b\u5728\u88dd\u5099\u4e0a\u7684\u7d0b\u8def\uff0c\u6703\u4e00\u8def\u966a\u8457\u90a3\u4ef6\u88dd\u5099\u3002\u63db\u88dd\u5099\u6642\uff0c\u628a\u523b\u5370\u4ea4\u7d66\u6211\u642c\u904e\u53bb\u5c31\u597d\u3002\u300d</div>';
    h += K.matBar(KINDS.map(function (k) { return { img: K.iconUrl(DB.items[k.mat]), n: nm(k.mat), v: have(k.mat), tip: ' data-tip-id="' + k.mat + '"' }; })
      .concat(DIR_KEYS.map(function (k) { return { img: K.iconUrl(DB.items[DIRS[k].mat]), n: nm(DIRS[k].mat), v: have(DIRS[k].mat), tip: ' data-tip-id="' + DIRS[k].mat + '"' }; }))
      .concat([SCALE, YIN].filter(function (id) { return DB.items[id]; }).map(function (id) { return { img: K.iconUrl(DB.items[id]), n: nm(id), v: have(id), tip: ' data-tip-id="' + id + '"' }; }))
      .concat([{ img: K.iconUrl(DB.items[SC]), n: nm(SC), v: have(SC) }, { img: K.iconUrl(DB.items[DC]), n: nm(DC), v: have(DC) }, { img: 'assets/icons/items/\u9f8d\u4e4b\u947d\u77f3.png', n: '\u9f8d\u4e4b\u947d\u77f3', v: have('dia') }]));
    h += '<div class="cv-set">' + DIR_KEYS.map(function (k) { var n = f.cnt[k]; return '<span class="' + (n >= 3 ? 'lit' : '') + '" style="color:' + (n >= 3 ? DIRS[k].c : '#94a3b8') + '">' + DIRS[k].n + ' ' + n + '\uff0f6</span>'; }).join('') + '</div>';
    var setLines = []; DIR_KEYS.forEach(function (k) { if (f.cnt[k] >= 3) setLines.push(DIRS[k].n + ' 3 \u683c\uff1a' + SETS[k][0]); if (f.cnt[k] >= 6) setLines.push(DIRS[k].n + ' 6 \u683c\uff1a' + SETS[k][1]); });
    DIR_KEYS.forEach(function (k) { if (f.pcnt[k] >= 3) setLines.push(PO[k].n + ' 3 \u683c\uff1a' + PO_SETS[k][0]); if (f.pcnt[k] >= 6) setLines.push(PO[k].n + ' 6 \u683c\uff1a' + PO_SETS[k][1]); });
    if (setLines.length) h += '<div class="ax-note">' + setLines.map(esc).join('<br>') + '</div>';
    
    var left = SLOTS.map(function (s) {
      var it = p.eq[s[0]], c = cv(it);
      return '<button type="button" class="cv-slot' + (ui.slot === s[0] ? ' on' : '') + '" data-cvs="' + s[0] + '">' + (it ? K.invIco(it, 'eq', true) : '') + '<div><div><span class="cv-sn">' + s[1] + '</span> '
        + (c ? '<span class="cv-c" style="color:' + (sealed(c) ? DIRS[c.dir].c : '#fdba74') + '">' + esc(label(c)) + '</span>' : '<span class="cv-it">\uff08\u7a7a\u5b54\uff09</span>') + '</div>'
        + '<div class="cv-it">' + (it ? esc(String(getItemFullNameSafe(it)).replace(/<[^>]+>/g, '')) : '\u6c92\u6709\u88dd\u5099') + '</div></div></button>';
    }).join('');
    
    var right = '', it = p.eq[ui.slot], c = cv(it);
    if (!it) right += '<div class="ax-note">\u9019\u500b\u90e8\u4f4d\u6c92\u6709\u88dd\u5099\u3002</div>';
    else {
      right += '<div class="ax-h">' + esc(SLOT_N[ui.slot]) + '\uff1a' + (c ? esc(label(c)) : '\u7a7a\u5b54') + '</div>';
      if (c) right += '<div class="ax-desc">' + curDesc(c) + '</div>';
      if (!c) {
        KINDS.forEach(function (k) {
          var st = nextStep(it, k.k), full = kindCount(p, k.k, ui.slot) >= MAX_SAME;
          right += K.rowHtml({ key: 'en-' + k.k, ico: K.itemIco(k.mat), name: '\u523b\u4e0a\u300c' + k.ch + '\u300d', color: '#fdba74', desc: esc(k.d(k.v[0], k.v2 ? k.v2[0] : 0)) + '\uff08Lv5\uff1a' + esc(k.d(k.v[4], k.v2 ? k.v2[4] : 0)) + '\uff09',
            req: reqHtml(st.need), why: full ? '\u300c' + k.ch + '\u300d\u5168\u8eab\u6700\u591a 2 \u500b' : '', btns: [['up:' + k.k, '\u523b\u4e0a', !missOf(st.need) && !full]] }, 'data-cv');
        });
      } else if (!sealed(c) && c.lv < 5) {
        var st = nextStep(it);
        right += K.rowHtml({ key: 'lv', ico: K.itemIco(KB[c.k].mat), name: KB[c.k].ch + ' Lv' + c.lv + ' \u2192 Lv' + st.to, color: '#fdba74', desc: esc(KB[c.k].d(KB[c.k].v[st.to - 1], KB[c.k].v2 ? KB[c.k].v2[st.to - 1] : 0)),
          req: reqHtml(st.need), btns: [['up:', '\u5347\u5230 Lv' + st.to, !missOf(st.need)]] }, 'data-cv');
      } else if (!sealed(c)) {
        DIR_KEYS.forEach(function (k) {
          var st2 = nextStep(it, k), D = DIRS[k];
          right += K.rowHtml({ key: 'dir-' + k, ico: K.itemIco(D.mat), name: '\u5347\u6210\u300c' + D.n + '\u4e4b\u5370\u8a18\u300dLv1', color: D.c, desc: '\u539f\u672c\u7684\u6548\u679c ×1.5\uff1b' + esc(D.d(0)) + '<br>3 \u683c\uff1a' + esc(SETS[k][0]) + '<br>6 \u683c\uff1a' + esc(SETS[k][1]),
            req: reqHtml(st2.need), btns: [['up:' + k, '\u5347\u6210\u5370\u8a18', !missOf(st2.need)]] }, 'data-cv');
        });
      } else if (c.s < 5) {
        var st3 = nextStep(it), D3 = DIRS[c.dir];
        right += K.rowHtml({ key: 'seal', ico: K.itemIco(D3.mat), name: D3.n + '\u4e4b\u5370\u8a18 Lv' + c.s + ' \u2192 Lv' + st3.to, color: D3.c, desc: esc(D3.d(st3.to - 1)),
          req: reqHtml(st3.need), btns: [['up:', '\u5347\u5230 Lv' + st3.to, !missOf(st3.need)]] }, 'data-cv');
      } else if (poOf(c) < 5) {
        var st4 = nextStep(it), Q = PO[c.dir], pt0 = poOf(c);
        right += K.rowHtml({ key: 'po', ico: K.itemIco(pt0 ? YIN : SCALE), name: pt0 ? Q.n + ' ' + pt0 + ' \u968e \u2192 ' + st4.to + ' \u968e' : '\u9032\u968e\u6210\u300c' + Q.n + '\u300d1 \u968e', color: DIRS[c.dir].c,
          desc: (pt0 ? '' : '\u539f\u672c\u5370\u8a18\u7684\u6548\u679c\u5168\u90e8\u4fdd\u7559\uff0c\u518d\u52a0\uff1a') + esc(Q.d(st4.to - 1)) + (pt0 ? '' : '<br>3 \u683c\uff1a' + esc(PO_SETS[c.dir][0]) + '<br>6 \u683c\uff1a' + esc(PO_SETS[c.dir][1])),
          req: reqHtml(st4.need), btns: [['up:', pt0 ? '\u5347\u5230 ' + st4.to + ' \u968e' : '\u9032\u968e\u9b44\u5370', !missOf(st4.need)]] }, 'data-cv');
      } else right += '<div class="ax-note">\u5df2\u7d93\u5347\u5230\u6700\u9ad8\u4e86\u3002</div>';
      
      var sd = slotOf(DB.items[it.id]);
      var cands = (p.inv || []).filter(function (x) { return x && !x.lock && slotOf(DB.items[x.id]) === sd && (c ? !cv(x) : !!cv(x)); }).slice(0, 30);
      right += '<div class="ax-h">\u8f49\u79fb</div>';
      if (!cands.length) right += '<div class="ax-note">' + (c ? '\u80cc\u5305\u88e1\u6c92\u6709\u540c\u90e8\u4f4d\u3001\u9084\u6c92\u523b\u5370\u7684\u88dd\u5099\u3002' : '\u80cc\u5305\u88e1\u6c92\u6709\u540c\u90e8\u4f4d\u3001\u6709\u523b\u5370\u7684\u88dd\u5099\u3002') + '</div>';
      cands.forEach(function (x) {
        var from = c ? 'eq:' + ui.slot : 'inv:' + x.uid, to = c ? 'inv:' + x.uid : 'eq:' + ui.slot, src = c ? it : x, fee = ACT.fee(src);
        right += K.rowHtml({ key: 'mv-' + x.uid, ico: K.invIco(x, 'inv'), name: c ? '\u79fb\u5230\u9019\u4ef6\uff1a' + K.fullName(x) : '\u79fb\u5230\u8eab\u4e0a\uff1a\u3010' + esc(label(cv(x))) + '\u3011', color: '#e2e8f0', desc: c ? '' : K.fullName(x),
          req: K.reqTxt(have('gold'), fee, '\u91d1\u5e63'), btns: [['mv:' + from + '>' + to, '\u8f49\u79fb', have('gold') >= fee]] }, 'data-cv');
      });
    }
    h += '<div class="cv-grid"><div>' + left + '</div><div>' + right + '</div></div>';
    
    var opt = function (cur) { return KINDS.map(function (k) { return '<option value="' + k.k + '"' + (k.k === cur ? ' selected' : '') + '>' + esc(nm(k.mat)) + '\uff08' + fmt(have(k.mat)) + '\uff09</option>'; }).join(''); };
    var a = KB[ui.exFrom] || KINDS[0];
    h += '<div class="ax-h">\u6750\u6599\u514c\u63db</div>' + K.rowHtml({ key: 'ex', ico: K.itemIco(a.mat), name: '\u523b\u5370\u6750\u6599 ' + EX.n + ' \u500b \u2192 \u5176\u4ed6\u7a2e 1 \u500b', color: '#fde68a',
      pick: '<select id="afk-cv-exf" aria-label="\u62ff\u51fa\u53bb\u7684\u6750\u6599">' + opt(ui.exFrom) + '</select> \u2192 <select id="afk-cv-ext" aria-label="\u63db\u56de\u4f86\u7684\u6750\u6599">' + opt(ui.exTo) + '</select>',
      req: K.reqTxt(have(a.mat), EX.n, esc(nm(a.mat))) + '\u3000' + K.reqTxt(have('gold'), EX.gold, '\u91d1\u5e63'),
      btns: [['ex:1', '\u63db 1 \u500b', have(a.mat) >= EX.n && have('gold') >= EX.gold && ui.exFrom !== ui.exTo], ['ex:10', '\u63db 10 \u500b', have(a.mat) >= EX.n * 10 && have('gold') >= EX.gold * 10 && ui.exFrom !== ui.exTo]] }, 'data-cv');
    h += '<div class="ax-err">' + esc(ui.err) + '</div><div class="ax-msg">' + esc(ui.msg) + '</div>';
    return h;
  };
  var getItemFullNameSafe = function (it) { try { return getItemFullName(it); } catch (e) { return nm(it.id); } };
  var render = function (host) {
    var p = P(); if (!host) return;
    if (!p || !on(p)) { host.innerHTML = '<div class="ax-note">\u300c\u523b\u5200\u4eca\u5929\u4e0d\u51fa\u9798\u3002\u300d</div>'; return; }
    css(); K.repaint(host, html());
  };
  var bind = function (host) {
    host.addEventListener('click', function (ev) {
      var s = ev.target.closest('[data-cvs]'); if (s) { ui.slot = s.getAttribute('data-cvs'); ui.err = ''; ui.msg = ''; render(host); return; }
      var b = ev.target.closest('button[data-cv]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-cv'), err = null;
      if (a.indexOf('up:') === 0) err = ACT.up(ui.slot, a.slice(3) || undefined);
      else if (a.indexOf('mv:') === 0) { var q = a.slice(3).split('>'); err = ACT.move(q[0], q[1]); }
      else if (a.indexOf('ex:') === 0) err = ACT.exchange(ui.exFrom, ui.exTo, Number(a.slice(3)));
      ui.err = err || ''; ui.msg = err ? '' : '\u5b8c\u6210\u4e86\u3002';
      render(host);
    });
    host.addEventListener('change', function (ev) {
      var id = ev.target.id, v = ev.target.value;
      if (id === 'afk-cv-exf') ui.exFrom = v; else if (id === 'afk-cv-ext') ui.exTo = v; else return;
      ui.err = ''; ui.msg = ''; render(host);
    });
  };
  var embed = function (div) {
    if (!div) return;
    var host = document.createElement('div'); host.className = 'afk-ax'; host.id = 'afk-cv';
    div.innerHTML = ''; div.appendChild(host);
    ui.err = ''; ui.msg = '';
    render(host); bind(host);
  };
  K.hookNpc(NPC_ID, NPC_N, '\u523b\u5370\u5e2b', embed);

  var api = W.__afkCarve = { NPC_ID: NPC_ID, KINDS: KINDS, KB: KB, DIRS: DIRS, SETS: SETS, ENG_COST: ENG_COST, SEAL_COST: SEAL_COST, EX: EX, MOVE: MOVE, SLOTS: SLOTS, DROPS: DROPS, SEAL_DROPS: SEAL_DROPS, RATE: RATE,
    PO: PO, PO_SETS: PO_SETS, PO_COST: PO_COST, PO_CAP: PO_CAP, PO_SET: PO_SET, poOf: poOf,
    CURSE: CURSE, ETCH: ETCH, FURY_N: FURY_N, KUN_ARMOR: KUN_ARMOR, KUN_DUR: KUN_DUR, SEAL_X: SEAL_X,
    fx: fx, bump: bump, cv: cv, label: label, kindVal: kindVal, act: ACT, nextStep: nextStep, have: have, durTotal: durTotal, durParts: durParts, durTick: durTick,
    onKill: onKill, dealt: dealt, ui: ui, embed: embed, render: render, paint: paint, mapName: mapName, stats: function () { return Object.assign({}, stats); }, ctx: ctx,
    roll: function () { return Math.random(); } };
  console.log('[AFK-carve] \u5df2\u555f\u7528\uff1a\u6b50\u745e\u6751\u838a\u523b\u5370\u5e2b\u90aa\u8fea\u514b\u723e\uff08\u523b\u5370\u8207\u5370\u8a18\uff09');
})();

}catch(e){try{console.error("[pack] afk-carve.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'guardring', name: '\u5b88\u8b77\u8005\u4e4b\u6212', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u8f49\u751f\u5f8c\u5728\u6d77\u97f3\u627e\u4f0a\u5e2d\u863f\u8482\uff1a\u4e94\u540d\u9a0e\u58eb\u5404\u81ea\u7684\u5287\u60c5\u8207\u526f\u672c\uff0c\u6536\u96c6\u6750\u6599\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\uff0c\u914d\u6234\u4e00\u679a\u7576\u4e3b\u8a93\u7d04' });
  if (T && !T.enabled('guardring')) return;
  if (typeof DB === 'undefined' || !DB.items || !DB.mobs) return;
  var L = W.__afkLore, K = W.__afkNpcKit, X = W.__afkProc;
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var QC = function (p) { return (typeof questCls === 'function') ? questCls(p) : (p && p.cls); };   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var clog = function (h, c) { try { if (typeof logCombat === 'function' && !S().ff) logCombat(h, c || 'enemy'); } catch (e) {} };
  var tk = function () { return Number(S().ticks) || 0; };
  var rnd = function () { return api.roll(); };
  var fmt = function (n) { return Number(n || 0).toLocaleString(); };
  var dayKey = function () { return Math.floor((api.now() + 8 * 3600000) / 86400000); };
  var inTown = function () { try { return /^town_/.test(mapState.current || ''); } catch (e) { return false; } };
  var mobs = function () { return (typeof mapState !== 'undefined' && mapState.mobs) || []; };
  var hiddenOn = function () { return !T || T.enabled('hiddenbonus'); };

  
  var KEYS = ['moon', 'steel', 'swan', 'shadow', 'magic'];
  var KN = {
    moon:   { n: '\u6708\u5149\u9a0e\u58eb \u7d72\u8389\u5b89', s: '\u7d72\u8389\u5b89', short: '\u6708\u5149', ele: 'wind',  c: '#a5b4fc', set: '\u6708\u5149', town: 'town_gludin',       ring: 'guardring-art/moon-96.png', big: 'guardring-art/moon-256.png' },
    steel:  { n: '\u92fc\u9435\u9a0e\u58eb \u963f\u9813',   s: '\u963f\u9813',   short: '\u92fc\u9435', ele: 'fire',  c: '#fca5a5', set: '\u9435\u885b', town: 'town_witon',        ring: 'guardring-art/steel-96.png', big: 'guardring-art/steel-256.png' },
    swan:   { n: '\u5929\u9d5d\u9a0e\u58eb \u4f0a\u5e2d\u863f\u8482', s: '\u4f0a\u5e2d\u863f\u8482', short: '\u5929\u9d5d', ele: 'water', c: '#7dd3fc', set: '\u767d\u9ce5', town: 'town_heine',  ring: 'guardring-art/swan-96.png', big: 'guardring-art/swan-256.png' },
    shadow: { n: '\u5f71\u5b50\u9a0e\u58eb \u514b\u91cc\u65af\u7279', s: '\u514b\u91cc\u65af\u7279', short: '\u5f71\u5b50', ele: 'earth', c: '#c4b5fd', set: '\u6697\u5f71', town: 'town_silent', ring: 'guardring-art/shadow-96.png', big: 'guardring-art/shadow-256.png' },
    magic:  { n: '\u9b54\u6cd5\u9a0e\u58eb \u5b99\u65af',   s: '\u5b99\u65af',   short: '\u9b54\u6cd5', ele: 'all',   c: '#fde68a', set: null,   town: 'town_ivory_tower',  ring: 'guardring-art/magic-96.png', big: 'guardring-art/magic-256.png' }
  };
  var ART = { final: 'guardring-art/final-96.png', finalBig: 'guardring-art/final-256.png', stone: 'assets/icons/accessories/\u5b88\u8b77\u8005\u7684\u6212\u6307.png' };   
  var ELES = ['fire', 'water', 'wind', 'earth'], ELE_N = { fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730' };
  
  var VAL = {
    moon:   { abn: [5, 10], resNone: [10, 20], cleanse: [15, 25], owen: [1, 2] },
    steel:  { dr: [10, 20], mhp: [800, 1500], weight: [1000, 2000], iron: [20, 30], rcd: [10, 20] },
    swan:   { healIn: [15, 25], waterTrue: [40, 80], song: [3, 5], pet: [20, 40], petTaken: [10, 20] },
    shadow: { durX: [5, 10], er: [8, 12], vsAbn: [3, 5], shadowStep: [1, 1] },
    magic:  { regen: [50, 100], res5: [30, 60], magTaken: [10, 20], mhp: [300, 600], mmp: [300, 600] }
  };
  var CD = { cleanse: [20, 15], song: [30, 20], shadowStep: [10, 5] };   
  var OWEN = { every: 5, cost: 10 };   
  var ZEUS = { light: { regen: [50, 100], magTaken: [5, 5] }, dark: { magDmg: [5, 10], mpCost: [10, 15], healCut: 10 } };
  
  var r1 = function (v) { return v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; };
  var STAR_SCALE = [0.5, 0.8, 1], FULL_STEP = [0.33, 0.67, 1];
  var stepVal = function (pair, s) { return s <= 3 ? pair[0] * STAR_SCALE[s - 1] : pair[0] + (pair[1] - pair[0]) * FULL_STEP[s - 4]; };
  
  var stepCd = function (pair, s) { return s <= 3 ? pair[0] : Math.floor(pair[0] + (pair[1] - pair[0]) * FULL_STEP[s - 4] + 1e-9); };
  
  
  var COMMON = { abn: [0, 0, 20, 0, 0, 30], dur: [0, 0, 12, 0, 0, 20], pet: [0, 0, 35, 0, 0, 60], weight: [0, 0, 1200, 0, 0, 2000], mhp: [0, 0, 1000, 0, 0, 1800] };
  Object.keys(COMMON).forEach(function (f) { var c = COMMON[f]; [1, 2, 4, 5].forEach(function (s) { c[s - 1] = r1(stepVal([c[2], c[5]], s)); }); });
  
  var RESO = {
    2: { silver: { abn: 5 }, gold: { abn: 10 } },
    3: { silver: { dur: 5 }, gold: { dur: 8 } },
    4: { silver: { pet: 10, weight: 500 }, gold: { pet: 20, weight: 1000 } },
    5: { silver: { guard: 40, cd: 180, mercs: false }, gold: { guard: 60, cd: 120, mercs: true } }
  };
  var GUARD = { hpPct: 25, dur: 5 };   
  var CAPS = { abn: 100, overStep: 10, overGain: 2, overMax: 10, durMax: 70, auraFloor: 500 };
  var CC = ['stun', 'freeze', 'stone', 'paralyze', 'sleep'];
  var DEBUFFS = ['stun', 'freeze', 'stone', 'poison', 'burn', 'scald', 'bleed', 'sleep', 'silence', 'paralyze', 'magicseal', 'armorBreak', 'slowAtk', 'bind',
    'blind', 'weaken', 'disease', 'potionFrost', 'foulWater', 'slow', 'broken', 'confuse', 'panic', 'terror', 'fragile', 'curse', 'decay', 'mrhalf'];
  var half = function (s) { return s >= 4 ? 1 : 0; };
  var star = function (s) { return s >= 4 ? s - 3 : s; };
  var stageN = function (s) { return !s ? '\u672a\u53d6\u5f97' : (s <= 3 ? '\u4e0a\u534a\u90e8 \u2605' + s : '\u5b8c\u6574 \u2605' + (s - 3)); };
  var markOf = function (s) { return s >= 6 ? 'gold' : s >= 3 ? 'silver' : null; };
  
  var valOf = function (k, s, opt) {
    opt = opt || {}; if (!(s > 0) || !VAL[k]) return null;
    var o = {};
    Object.keys(VAL[k]).forEach(function (f) { o[f] = r1(stepVal(VAL[k][f], s)); });
    if (o.cleanse != null) o.cleanseCd = stepCd(CD.cleanse, s);
    if (o.song != null) o.songCd = stepCd(CD.song, s);
    if (o.shadowStep != null) o.shadowCd = stepCd(CD.shadowStep, s);
    if (k === 'moon' && opt.noOwen) delete o.owen;
    if (k === 'magic' && opt.face !== 'none') {
      var face = opt.face === 'dark' ? 'dark' : 'light';
      if (face === 'light') { o.regen += r1(stepVal(ZEUS.light.regen, s)); o.magTaken += r1(stepVal(ZEUS.light.magTaken, s)); }
      else { o.magDmg = r1(stepVal(ZEUS.dark.magDmg, s)); o.mpCost = r1(stepVal(ZEUS.dark.mpCost, s)); o.healCut = ZEUS.dark.healCut; }
    }
    return o;
  };
  var txtOf = function (k, o) {
    if (!o) return [];
    var t = [];
    if (k === 'moon') {
      t.push('\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + o.abn + '%', '\u7121\u5c6c\u6027\u6297\u6027 +' + o.resNone, '\u6708\u5149\u5e87\u8b77\uff1a\u88ab\u6688\u7729\u3001\u51b0\u51cd\u3001\u77f3\u5316\u3001\u9ebb\u75fa\u3001\u7761\u7720\u6642 ' + o.cleanse + '% \u6a5f\u7387\u7acb\u523b\u89e3\u9664\uff08\u51b7\u537b ' + o.cleanseCd + ' \u79d2\uff09');
      if (o.owen != null) t.push('\u6b50\u6587\uff1a\u6eff\u6708\u6642\u5207\u63db\u6210\u6b50\u6587\uff0c\u5168\u968a\uff08\u4f60\u3001\u50ad\u5175\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\uff09\u6bcf ' + OWEN.every + ' \u79d2\u56de\u6700\u5927 HP ' + o.owen + '%\uff1b\u9019\u6bb5\u6642\u9593\u4f60\u9020\u6210\u7684\u50b7\u5bb3 \u2212' + OWEN.cost + '%');
    } else if (k === 'steel') {
      t.push('\u50b7\u5bb3\u6e1b\u514d +' + o.dr, '\u6700\u5927 HP +' + fmt(o.mhp), '\u8ca0\u91cd +' + fmt(o.weight), '\u92fc\u9435\u4e4b\u8ec0\uff1a\u6688\u7729\u3001\u9ebb\u75fa\u3001\u51b0\u51cd\u3001\u77f3\u5316\u671f\u9593\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.iron + '%', '\u9060\u8ddd\u96e2\u7206\u64ca\u50b7\u5bb3 +' + o.rcd + '%');
    } else if (k === 'swan') {
      t.push('\u53d7\u5230\u7684\u6cbb\u7642 +' + o.healIn + '%', '\u5c0d\u5f31\u9ede\u662f\u6c34\u5c6c\u6027\u7684\u602a\uff0c\u6bcf\u6b21\u6253\u4e2d\u984d\u5916 ' + o.waterTrue + ' \u9ede\u771f\u5be6\u50b7\u5bb3', '\u5929\u9d5d\u4e4b\u6b4c\uff1a\u6bcf ' + o.songCd + ' \u79d2\uff0c\u5168\u968a\u5404\u6e05\u9664 1 \u500b\u7570\u5e38\u72c0\u614b\uff0c\u4e26\u56de\u6700\u5927 HP ' + o.song + '%',
        '\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3\u3001\u547d\u4e2d +' + o.pet, '\u5bf5\u7269\u8207\u53ec\u559a\u7269\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + o.petTaken + '%');
    } else if (k === 'shadow') {
      t.push('\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u2212' + o.durX + '%', '\u8ff4\u907f +' + o.er, '\u5f71\u9041\uff1a\u8ff4\u907f\u6210\u529f\u6642\uff0c\u4e0b\u4e00\u500b\u4e0a\u8eab\u7684\u7570\u5e38\u72c0\u614b\u7121\u6548\uff08\u51b7\u537b ' + o.shadowCd + ' \u79d2\uff09', '\u5c0d\u8655\u65bc\u7570\u5e38\u72c0\u614b\u7684\u76ee\u6a19\uff0c\u9020\u6210\u7684\u50b7\u5bb3 +' + o.vsAbn + '%');
    } else if (k === 'magic') {
      t.push('HP\u3001MP \u81ea\u7136\u6062\u5fa9\u91cf\u8207\u6bcf\u7f50\u6cbb\u7652\u85e5\u6c34 +' + o.regen, '\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u3001\u7121\u5c6c\u6027\u6297\u6027\u5404 +' + o.res5, '\u53d7\u5230\u7684\u9b54\u6cd5\u50b7\u5bb3 \u2212' + o.magTaken + '%', '\u6700\u5927 HP\u3001MP \u5404 +' + fmt(o.mhp));
      if (o.magDmg != null) t.push('\u9ed1\u6697\u4e4b\u661f\uff1a\u9b54\u6cd5\u50b7\u5bb3 +' + o.magDmg + '%\u3001\u653b\u64ca\u9b54\u6cd5 MP \u6d88\u8017 \u2212' + o.mpCost + '%\u3001\u53d7\u5230\u7684\u6cbb\u7642 \u2212' + o.healCut + '%');
    }
    return t;
  };

  
  var addItem = function (id, def) { if (!DB.items[id]) DB.items[id] = Object.assign({ type: 'etc', p: 0, gachaWeight: 0, noJunk: true, noSell: true, noUse: true, weight: 0 }, def); try { if (typeof ITEM_WEIGHTS !== 'undefined' && ITEM_WEIGHTS[DB.items[id].n] == null) ITEM_WEIGHTS[DB.items[id].n] = 0; } catch (e) {} return DB.items[id]; };
  var IMG = function (f) { return 'assets/icons/items/' + f + '.png'; };
  var M = {
    emblem: 'afk_guard_emblem', shard: 'afk_guard_shard', dim: 'afk_guard_dimcrystal',
    oath: { fire: 'afk_guard_oath_fire', water: 'afk_guard_oath_water', wind: 'afk_guard_oath_wind', earth: 'afk_guard_oath_earth' },
    tear: { earth: 'ttmi_9636', fire: 'ttmi_9637', water: 'ttmi_9638', wind: 'ttmi_9639' },
    contempt: { fire: 'afk_contempt_fire', water: 'afk_contempt_water', wind: 'afk_contempt_wind', earth: 'afk_contempt_earth' },
    dream: 'afk_dream_crystal', key: 'afk_abyss_key'
  };
  
  var RIFT = { glim: 'afk_guard_rift_glim', memory: 'afk_guard_rift_memory', thread: 'afk_guard_rift_thread', sand: 'afk_guard_rift_sand', scale: 'afk_guard_rift_scale' };
  addItem(M.emblem, { n: '\u892a\u8272\u7684\u8a93\u7d04\u7d0b\u7ae0', c: 'text-amber-200', img: IMG('\u51a5\u6cd5\u8ecd\u5718\u5370\u8a18'), d: '\u4e94\u540d\u9a0e\u58eb\u6309\u5728\u5b88\u8b77\u8005\u4e4b\u77f3\u4e0a\u7684\u8a93\u7d04\uff0c\u892a\u4e86\u8272\u4ecd\u770b\u5f97\u51fa\u7d05\u7345\u7684\u7d0b\u6a23\u3002\u9a0e\u58eb\u526f\u672c\u7684\u738b\u6389\u843d\uff1b\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\u7684\u4e0a\u534a\u90e8\u8981\u7528\u3002' });
  addItem(M.shard, { n: '\u65b7\u8a93\u7684\u74b0\u7247', c: 'text-slate-200', img: IMG('\u539f\u77f3\u788e\u7247'), d: '\u5f9e\u88c2\u7e2b\u88e1\u64bf\u56de\u4f86\u7684\u6212\u74b0\u788e\u7247\u3002\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\u7684\u5b8c\u6574\u7248\u8981\u7528\u3002' });
  addItem(M.dim, { n: '\u6b21\u5143\u7d50\u6676\uff08\u6212\uff09', c: 'text-sky-300', img: IMG('\u53ec\u559a\u7403\u788e\u7247'), d: '\u6b21\u5143\u88c2\u7e2b\u88e1\u51dd\u6210\u7684\u7d50\u6676\u3002\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\uff08\u4e0a\u534a\u90e8 \u26053\uff09\u8981\u7528\u3002' });
  ELES.forEach(function (e) { addItem(M.oath[e], { n: '\u9f8d\u8a93\u7d50\u6676(' + ELE_N[e] + ')', c: 'text-orange-200', img: IMG('\u54c0\u77f3\u7d50\u6676'), d: '\u56db\u9f8d\u526f\u672c\u30fb\u6b21\u5143\u88c2\u7e2b\u7684\u6700\u7d42\u9f8d\u7559\u4e0b\u7684\u7d50\u6676\u3002\u5347\u7d1a\u5b88\u8b77\u8005\u4e4b\u6212\u7684\u5b8c\u6574\u7248\u8981\u7528\u3002' }); });
  addItem(RIFT.glim, { n: '\u88c2\u7e2b\u788e\u5149\uff08\u6212\uff09', c: 'text-sky-200', img: IMG('\u5149\u660e\u7684\u9c57\u7247'), d: '\u6b21\u5143\u88c2\u7e2b\u88e1\u7684\u788e\u5149\u3002\u5b88\u8b77\u8005\u4e4b\u6212\u5c08\u7528\uff1a\u8ddf\u4e00\u822c\u7684\u88c2\u7e2b\u788e\u5149\u4e00\u8d77\u6389\u843d\uff08\u540c\u6a23\u6578\u91cf\uff09\u3002' });
  addItem(RIFT.memory, { n: '\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6\uff08\u6212\uff09', c: 'text-cyan-200', img: IMG('\u4eba\u9b5a\u4e4b\u9c57'), d: '\u6b21\u5143\u88c2\u7e2b\u88e1\u5e2d\u7433\u7559\u4e0b\u7684\u8a18\u61b6\u3002\u5b88\u8b77\u8005\u4e4b\u6212\u5c08\u7528\uff1a\u8ddf\u4e00\u822c\u7684\u5e2d\u7433\u7684\u6c34\u4e4b\u8a18\u61b6\u4e00\u8d77\u6389\u843d\uff08\u540c\u6a23\u6578\u91cf\uff09\u3002' });
  addItem(RIFT.thread, { n: '\u5929\u7a7a\u7684\u7e2b\u7dda\uff08\u6212\uff09', c: 'text-indigo-200', img: IMG('\u5c01\u5370\u7684\u5996\u602a\u4e4b\u9b42'), d: '\u7e2b\u88dc\u5929\u7a7a\u7528\u7684\u7dda\u3002\u5b88\u8b77\u8005\u4e4b\u6212\u5c08\u7528\uff1a\u8ddf\u4e00\u822c\u7684\u5929\u7a7a\u7684\u7e2b\u7dda\u4e00\u8d77\u6389\u843d\uff08\u540c\u6a23\u6578\u91cf\uff09\u3002' });
  addItem(RIFT.sand, { n: '\u51dd\u7d50\u7684\u6642\u4e4b\u6c99\uff08\u6212\uff09', c: 'text-yellow-200', img: IMG('\u51b0\u4e4b\u7d50\u6676'), d: '\u51dd\u4f4f\u7684\u6642\u9593\u3002\u5b88\u8b77\u8005\u4e4b\u6212\u5c08\u7528\uff1a\u8ddf\u4e00\u822c\u7684\u51dd\u7d50\u7684\u6642\u4e4b\u6c99\u4e00\u8d77\u6389\u843d\uff08\u540c\u6a23\u6578\u91cf\uff09\u3002' });
  addItem(RIFT.scale, { n: '\u4fb5\u8755\u9f8d\u9c57\uff08\u6212\uff09', c: 'text-purple-300', img: IMG('\u5730\u9f8d\u9c57'), d: '\u88ab\u4fb5\u8755\u7684\u9f8d\u9c57\u3002\u5b88\u8b77\u8005\u4e4b\u6212\u5c08\u7528\uff1a\u8ddf\u4e00\u822c\u7684\u4fb5\u8755\u9f8d\u9c57\u4e00\u8d77\u6389\u843d\uff08\u540c\u6a23\u6578\u91cf\uff09\u3002' });
  
  
  var TOKENS = {
    moon:   { base: 'ttmi_14564', n: '\u5713\u6708\u5bf6\u73e0\uff08\u6212\uff09' },
    steel:  { base: 'ttmi_11479', n: '\u706b\u795e\u4e4b\u69cc\uff08\u6212\uff09' },
    swan:   { base: 'ttmi_9643',  n: '\u53e4\u8001\u6c34\u73cd\u73e0\uff08\u6212\uff09' },
    shadow: { base: 'ttmi_4319',  n: '\u95c7\u4e4b\u6c23\u606f\uff08\u6212\uff09' },
    magic:  { base: 'ttmi_7090',  n: '\u5360\u661f\u8853\u5e2b\u7684\u7b26\u5492\uff08\u6212\uff09' }
  };
  var tokenId = function (k) { return 'afk_guard_token_' + k; };
  var syncTokens = function () {
    KEYS.forEach(function (k) {
      var t = TOKENS[k], b = t.base && DB.items[t.base], id = tokenId(k), d = DB.items[id] || addItem(id, {});
      d.n = t.n || (b ? b.n + '\uff08\u6212\uff09' : '\u4fe1\u7269\uff08\u6212\uff09');   
      d.c = 'text-fuchsia-300'; d.img = (b && b.img) || IMG('\u5149\u660e\u7684\u9c57\u7247');
      d.d = KN[k].s + '\u7684\u8a66\u7149\uff08\u5922\u57df\u93e1\uff09\u88e1\uff0c\u738b\u5fc5\u6389\u7684\u4fe1\u7269\uff1b\u6b21\u5143\u88c2\u7e2b\u96e3\u5ea6\u4e0d\u6389\u3002\u5347\u7d1a' + KN[k].short + '\u5b88\u8b77\u8005\u4e4b\u6212\u7684\u4e0a\u534a\u90e8\u8981\u7528\u3002';
    });
  };
  syncTokens();
  
  var ringId = function (k) { return 'afk_guard_ring_' + k; };
  KEYS.forEach(function (k) {
    DB.items[ringId(k)] = DB.items[ringId(k)] || { n: KN[k].short + '\u5b88\u8b77\u8005\u4e4b\u6212', type: 'acc', slot: 'guard', req: 'all', safe: 0, p: 0, gachaWeight: 0, noEnhance: true, noTrade: true, noSell: true, noJunk: true,
      weight: 0, c: 'c-legend', img: KN[k].ring, afkGuard: k, d: KN[k].n + '\u7684\u5b88\u8b77\u8005\u4e4b\u6212\u3002' };
    try { if (typeof ITEM_WEIGHTS !== 'undefined') ITEM_WEIGHTS[DB.items[ringId(k)].n] = 0; } catch (e) {}
  });
  try { if (typeof WEIGHT_COUNT_SLOTS !== 'undefined' && WEIGHT_COUNT_SLOTS.indexOf('guard') < 0) WEIGHT_COUNT_SLOTS.push('guard'); } catch (e) {}

  
  var REFINE_PART = { heart: 'rem_heart', eye: 'rem_eye', scale: 'rem_scale', blood: 'rem_blood', bone: 'rem_bone' };
  var COST = {
    up: [
      { emblem: 30, token: 10,  refine: { heart: 5, eye: 5, scale: 20 },  contempt: 3, dream: 5000, dim: 0,    key: 1, dia: 10000 },
      { emblem: 40, token: 20, refine: { heart: 8, eye: 8, blood: 20 },  contempt: 5, dream: 8000, dim: 0,    key: 3, dia: 15000 },
      { emblem: 60, token: 30, refine: { heart: 10, eye: 10, bone: 30 }, contempt: 8, dream: 0,    dim: 1000, key: 5, dia: 20000 }
    ],
    full: [
      { shard: 10, oath: 20, scale: 10, tear: 500, rift: { glim: 300 },  sand: 0, dia: 30000 },
      { shard: 15, oath: 30, scale: 15, tear: 500, rift: { memory: 1 },  sand: 5, dia: 50000 },
      { shard: 25, oath: 50, scale: 25, tear: 500, rift: { thread: 2 },  sand: 0, dia: 100000 }
    ],
    change: 100000000
  };
  var DREAM_SET = { '\u6708\u5149': '\u8840\u6708', '\u767d\u9ce5': '\u51a5\u9d09', '\u9435\u885b': '\u51a5\u9435', '\u6697\u5f71': '\u6df1\u6df5' };
  
  var refineName = function (set, part) { return (DREAM_SET[set] || set) + (DB.items[REFINE_PART[part]] || {}).n; };
  var refineList = function (set, part) {
    var p = P(); if (!p) return [];
    var want = set + '\u5922', id = REFINE_PART[part];
    return (p.inv || []).filter(function (it) { return it && it.id === id && !it.lock && it.seteff === want; });
  };
  var refineCount = function (set, part) { return refineList(set, part).reduce(function (s, it) { return s + Math.max(1, Number(it.cnt) || 1); }, 0); };
  var refineTake = function (set, part, n) {
    var p = P(), list = refineList(set, part);
    for (var i = 0; i < list.length && n > 0; i++) { var it = list[i], c = Math.max(1, Number(it.cnt) || 1), u = Math.min(c, n); n -= u; if (c - u <= 0) p.inv.splice(p.inv.indexOf(it), 1); else it.cnt = c - u; }
    return n <= 0;
  };
  var have = function (id) { try { return typeof questCountId === 'function' ? questCountId(id) : 0; } catch (e) { return 0; } };
  var haveWh = function (id) { try { return typeof whCountId === 'function' ? whCountId(id) : 0; } catch (e) { return 0; } };
  var take = function (id, n) { if (!(n > 0)) return; if (typeof questConsumeId === 'function') questConsumeId(id, n); };
  var c4 = function (n) { return Math.ceil(n / 4); };
  
  var needOf = function (k, s) {
    var out = [], add = function (o) { if (o.n > 0) out.push(o); };
    if (s >= 6) return out;
    var ele = KN[k].ele, magic = k === 'magic';
    if (s < 3) {
      var c = COST.up[s];
      add({ id: M.emblem, n: c.emblem }); add({ id: tokenId(k), n: c.token });
      if (magic) {
        ['moon', 'steel', 'swan', 'shadow'].forEach(function (o) { Object.keys(c.refine).forEach(function (part) { add({ kind: 'refine', set: KN[o].set, part: part, n: c4(c.refine[part]) }); }); });
        ELES.forEach(function (e) { add({ id: M.contempt[e], n: Math.ceil(c.contempt / 2) }); });
        add({ id: M.key, n: c.key });
      } else {
        Object.keys(c.refine).forEach(function (part) { add({ kind: 'refine', set: KN[k].set, part: part, n: c.refine[part] }); });
        add({ id: M.contempt[ele], n: c.contempt });
      }
      add({ id: M.dream, n: c.dream }); add({ id: M.dim, n: c.dim });
      add({ kind: 'dia', n: c.dia });
    } else {
      var f = COST.full[s - 3];
      add({ id: M.shard, n: f.shard });
      if (magic) { ELES.forEach(function (e) { add({ id: M.oath[e], n: c4(f.oath) }); add({ id: M.tear[e], n: c4(f.tear) }); }); add({ id: RIFT.sand, n: f.sand }); }
      else { add({ id: M.oath[ele], n: f.oath }); add({ id: M.tear[ele], n: f.tear }); }
      add({ id: RIFT.scale, n: f.scale });
      Object.keys(f.rift).forEach(function (rk) { add({ id: RIFT[rk], n: f.rift[rk] * (k === 'swan' && rk === 'memory' ? 2 : 1) }); });
      add({ kind: 'dia', n: f.dia });
    }
    return out;
  };
  var needHave = function (x) {
    if (x.kind === 'refine') return refineCount(x.set, x.part);
    if (x.kind === 'dia') { var DC = W.__afkDiaCost; return DC && !DC.check(x.n) ? x.n : 0; }
    return have(x.id);
  };
  var needLabel = function (x) {
    if (x.kind === 'refine') return refineName(x.set, x.part) + '\uff08\u5922\u57df\u6dec\u934a\uff09';
    if (x.kind === 'dia') { var DC = W.__afkDiaCost; return DC ? DC.txt(x.n) : '\u9f8d\u4e4b\u947d\u77f3 ' + fmt(x.n); }
    return (DB.items[x.id] || {}).n || x.id;
  };

  
  var store = function (p) {
    p = p || P(); if (!p) return null;
    var g = p.afkGuard;
    if (!g || typeof g !== 'object') g = p.afkGuard = {};
    if (!g.k || typeof g.k !== 'object') g.k = {};
    if (!g.q || typeof g.q !== 'object') g.q = {};
    if (g.zeus !== 'dark') g.zeus = 'light';
    if (g.day !== dayKey()) { g.day = dayKey(); g.used = {}; }
    if (!g.used || typeof g.used !== 'object') g.used = {};
    return g;
  };
  var stageOf = function (p, k) { var g = p && p.afkGuard; var v = g && g.k ? Math.max(0, Math.min(6, Math.floor(Number(g.k[k]) || 0))) : 0; if (W.__afkTpGet) v = Math.max(0, Math.min(6, Math.floor(W.__afkTpGet(p, 'guard', k, v)))); return v; };
  var sysOn = function (p) { return !!(p && !p.classicMode && (Number(p.rebirth) || 0) > 0); };
  var mainOf = function (p) { var g = p && p.afkGuard; var k = g && g.main; return (k && KN[k] && stageOf(p, k) > 0) ? k : null; };
  var legacy = function (p) { return !!(p && hiddenOn() && sysOn(p) && p.cls === 'knight' && mainOf(p)); };
  var shelter = function (p) { return !!(p && mainOf(p) && KEYS.every(function (k) { return stageOf(p, k) >= 6; })); };
  var marks = function (p) { var n = 0, g = 0; KEYS.forEach(function (k) { var m = markOf(stageOf(p, k)); if (m) n++; if (m === 'gold') g++; }); return { n: n, gold: g }; };
  var riftOn = function () { try { return typeof W.__afkDimRiftOn === 'function' && !!W.__afkDimRiftOn(); } catch (e) { return false; } };
  var dreamOn = function (p) { p = p || P(); return !!(p && !p.classicMode && p.sherineDream && p.sherineMad); };

  
  var ZERO = function () { return { abn: 0, dur: 0, durX: 0, durR: 0, pet: 0, weight: 0, mhp: 0, mmp: 0, dr: 0, er: 0, resNone: 0, res5: 0, regen: 0, rcd: 0, healIn: 0, healCut: 0,
    waterTrue: 0, petTaken: 0, magTaken: 0, iron: 0, vsAbn: 0, magDmg: 0, mpCost: 0, cleanse: null, song: null, shadow: null, owen: null, guard: null }; };
  var compute = function (p) {
    var E = ZERO(); E.on = false;
    if (!p || !sysOn(p)) return E;
    var main = mainOf(p); if (!main) return E;
    var s = stageOf(p, main), g = store(p), face = g.zeus;
    E.on = true; E.main = main; E.stage = s; E.legacy = legacy(p); E.mult = E.legacy ? 1.5 : 1; E.shelter = shelter(p);
    var addV = function (k, o) {
      if (!o) return;
      ['abn', 'pet', 'weight', 'mhp', 'mmp', 'dr', 'er', 'resNone', 'res5', 'regen', 'rcd', 'healIn', 'waterTrue', 'petTaken', 'magTaken', 'iron', 'vsAbn', 'magDmg', 'mpCost'].forEach(function (f) { if (o[f]) E[f] += o[f]; });
      if (o.durX) E.durX = Math.round((1 - (1 - E.durX / 100) * (1 - o.durX / 100)) * 10000) / 100;
      if (o.healCut) E.healCut += o.healCut;
      if (o.cleanse) E.cleanse = { ch: o.cleanse, cd: o.cleanseCd };
      if (o.song) E.song = { pct: o.song, cd: o.songCd };
      if (o.shadowStep) E.shadow = { cd: o.shadowCd };
      if (o.owen) E.owen = { pct: o.owen };
    };
    addV(main, valOf(main, s, { face: face }));
    if (E.shelter) KEYS.forEach(function (k) { if (k !== main) addV(k, valOf(k, 3, { face: face, noOwen: true })); });
    var i = s - 1;
    E.abn += COMMON.abn[i]; E.dur = COMMON.dur[i]; E.pet += COMMON.pet[i]; E.weight += COMMON.weight[i]; E.mhp += COMMON.mhp[i];
    var mk = marks(p); E.marks = mk;
    [2, 3, 4, 5].forEach(function (n) {
      if (mk.n < n) return;
      var R = mk.gold >= n ? RESO[n].gold : RESO[n].silver;
      if (R.abn) E.abn += R.abn; if (R.dur) E.durR = R.dur; if (R.pet) E.pet += R.pet; if (R.weight) E.weight += R.weight;
      if (R.guard) E.guard = { red: R.guard, cd: R.cd, mercs: R.mercs, gold: mk.gold >= n };
    });
    var x15 = function (v) { return Math.round(v * 1.5 * 10) / 10; };
    if (E.legacy) {
      ['abn', 'dur', 'durX', 'durR', 'pet', 'weight', 'mhp', 'mmp', 'dr', 'er', 'resNone', 'res5', 'regen', 'rcd', 'healIn', 'waterTrue', 'petTaken', 'magTaken', 'iron', 'vsAbn', 'magDmg', 'mpCost'].forEach(function (f) { E[f] = x15(E[f]); });
      if (E.cleanse) E.cleanse.ch = x15(E.cleanse.ch); if (E.song) E.song.pct = x15(E.song.pct); if (E.owen) E.owen.pct = x15(E.owen.pct); if (E.guard) E.guard.red = x15(E.guard.red);
    }
    ['durX', 'magTaken', 'petTaken', 'iron', 'mpCost'].forEach(function (f) { E[f] = Math.min(90, E[f]); });
    if (E.guard) E.guard.red = Math.min(90, E.guard.red);
    if (E.cleanse) E.cleanse.ch = Math.min(100, E.cleanse.ch);
    E.aura = E.shelter && riftOn();
    return E;
  };
  var cache = { p: null, v: null, at: -1 };
  var cur = function () { var p = P(); if (!cache.v || cache.p !== p || cache.at !== tk()) cache = { p: p, v: compute(p), at: tk() }; return cache.v; };
  var refresh = function () { cache.v = null; try { if (typeof recomputeStats === 'function' && P()) recomputeStats(); } catch (e) {} };

  
  var VIRT = {}; KEYS.forEach(function (k) { VIRT[k] = { id: ringId(k), uid: 'afk-guard-' + k, en: 0, cnt: 1 }; });
  var slotOn = function (p) { return !!(p && sysOn(p) && (!T || T.enabled('guardring'))); };
  W.__afkGuardSlotOn = slotOn;
  
  var TWIN = { afk_rift_shard: RIFT.glim, afk_rd_water: RIFT.memory, afk_rd_thread: RIFT.thread, afk_rd_sand: RIFT.sand, afk_rd_scale: RIFT.scale };
  W.__afkGuardTwin = function (id, n) { var t = TWIN[id], p = P(); if (!t || !(n > 0) || !slotOn(p)) return; try { gainItem(t, n, true, true); } catch (e) {} };
  var ensureSlot = function (p) {
    if (!p || !p.eq || typeof p.eq !== 'object') return;
    var d = Object.getOwnPropertyDescriptor(p.eq, 'guard');
    if (d && d.get && d.get.__afkGuard) return;
    if (d && !d.configurable) return;
    try {
      delete p.eq.guard;
      var getter = function () { var q = P(); if (q && q.eq !== this) q = null; var who = q || p; if (!slotOn(who)) return null; var k = mainOf(who); return k ? VIRT[k] : null; };
      getter.__afkGuard = true;
      Object.defineProperty(p.eq, 'guard', { get: getter, set: function () {}, enumerable: false, configurable: true });
    } catch (e) {}
  };
  
  var syncRing = function (p) {
    var E = compute(p), mk = E.marks || { n: 0, gold: 0 };
    KEYS.forEach(function (k) {
      var d = DB.items[ringId(k)]; if (!d) return;
      var on = E.on && E.main === k;
      d.abnormalResist = on ? E.abn : 0; d.weightCap = on ? E.weight : 0;
      d.img = on && E.shelter ? ART.final : KN[k].ring;   
      d.d = KN[k].n + '\u7684\u5b88\u8b77\u8005\u4e4b\u6212\u3002' + (on ? '\u3010\u4e3b\u8a93\u7d04\uff1a' + KN[k].short + ' ' + stageN(E.stage) + '\u3011\u3010\u9a0e\u58eb\u4e4b\u5370\uff1a\u91d1 ' + mk.gold + '\u3001\u9280 ' + (mk.n - mk.gold) + '\u3011' : '');
    });
    return E;
  };

  
  var RES4 = ['resFire', 'resWater', 'resWind', 'resEarth'];
  if (typeof W.recomputeStats === 'function') {
    var oRe = W.recomputeStats;
    W.recomputeStats = function () {
      var p = P();
      try { if (p) { ensureSlot(p); syncRing(p); } cache.v = null; } catch (e) {}
      var r = oRe.apply(this, arguments);
      try {
        if (p && p.d && slotOn(p)) {
          var E = cur(), d = p.d; if (E.on) {
            d.dr = (Number(d.dr) || 0) + E.dr; d.er = (Number(d.er) || 0) + E.er;
            RES4.forEach(function (k) { d[k] = (Number(d[k]) || 0) + E.res5; });
            d.resNone = (Number(d.resNone) || 0) + E.res5 + E.resNone;
            d.hpR = (Number(d.hpR) || 0) + E.regen; d.mpR = (Number(d.mpR) || 0) + E.regen;
            d.rangedCritDmg = (Number(d.rangedCritDmg) || 0) + E.rcd;
          }
        }
      } catch (e) { console.warn('[AFK-guardring] stats', e); }
      return r;
    };
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  }
  if (W.__afkMaxAdd && W.__afkMaxAdd.add) W.__afkMaxAdd.add(function (p) { if (!p || p !== P() || !slotOn(p)) return; var E = cur(); if (!E.on) return; if (E.mhp) p.mhp = (Number(p.mhp) || 0) + E.mhp; if (E.mmp) p.mmp = (Number(p.mmp) || 0) + E.mmp; });
  
  var petAdd = function (r) { var p = P(); if (!p || !slotOn(p) || !r) return r; var E = cur(); if (E.on && E.pet) { r.dmg = (r.dmg || 0) + E.pet; r.hit = (r.hit || 0) + E.pet; } return r; };
  if (typeof W.petGearBonus === 'function') {
    var oPG = W.petGearBonus;
    W.petGearBonus = function () { var r = oPG.apply(this, arguments); try { r = petAdd(r); } catch (e) {} return r; };
    try { (0, eval)('petGearBonus = window.petGearBonus'); } catch (e) {}
  }
  if (typeof W.summonGearBonus === 'function') {
    var oSG = W.summonGearBonus;
    W.summonGearBonus = function (owner) { var r = oSG.apply(this, arguments); try { if (!owner || owner === P()) r = petAdd(r); } catch (e) {} return r; };
    try { (0, eval)('summonGearBonus = window.summonGearBonus'); } catch (e) {}
  }
  
  var healPct = function () { var E = cur(); return E.on ? E.healIn - E.healCut : 0; };
  if (typeof W.rollHealingSpell === 'function') {
    var oHeal = W.rollHealingSpell;
    W.rollHealingSpell = function (sk, dS, caster, target) {
      var v = oHeal.apply(this, arguments);
      try { if (v > 0 && target && target === P() && slotOn(target)) { var h = healPct(); if (h) v = Math.max(1, Math.floor(v * (1 + h / 100))); } } catch (e) {}
      return v;
    };
    try { (0, eval)('rollHealingSpell = window.rollHealingSpell'); } catch (e) {}
  }
  if (typeof W.playerEquipPotionBonusPct === 'function') {
    var oPot = W.playerEquipPotionBonusPct;
    W.playerEquipPotionBonusPct = function () { var v = oPot.apply(this, arguments); try { var p = P(); if (p && slotOn(p)) v += healPct(); } catch (e) {} return v; };
    try { (0, eval)('playerEquipPotionBonusPct = window.playerEquipPotionBonusPct'); } catch (e) {}
  }
  
  var hookCost = function () {
    var R = W.AFK_RELIC_RUNTIME; if (!R || typeof R.castCost !== 'function' || R.castCost._afkGuard || R._afkGuardCost) return; R._afkGuardCost = true;
    var o = R.castCost;
    R.castCost = function (actor, skill) {
      var v = o.apply(this, arguments);
      try { if (actor && actor === P() && slotOn(actor) && skill && skill.type === 'atk' && v > 0 && v < Number.MAX_SAFE_INTEGER) { var m = cur().mpCost; if (m > 0) v = Math.max(0, Math.ceil(v * (1 - m / 100))); } } catch (e) {}
      return v;
    };
    Object.keys(o).forEach(function (f) { R.castCost[f] = o[f]; });   
    R.castCost._afkGuard = true;
  };
  hookCost(); W.addEventListener('load', hookCost);
  
  var hookComp = function () {
    var R = W.AFK_RELIC_COMPANIONS; if (!R || typeof R.incoming !== 'function' || R.incoming._afkGuard || R._afkGuardIn) return; R._afkGuardIn = true;
    var o = R.incoming;
    R.incoming = function (ent, dmg) {
      var v = o.apply(this, arguments);
      try { var p = P(); if (p && ent && ent !== p && (p.allies || []).indexOf(ent) < 0 && slotOn(p) && v > 0) { var c = cur().petTaken; if (c > 0) v = Math.max(1, Math.floor(v * (1 - c / 100))); } } catch (e) {}
      return v;
    };
    Object.keys(o).forEach(function (f) { R.incoming[f] = o[f]; });
    R.incoming._afkGuard = true;
  };
  hookComp(); W.addEventListener('load', hookComp);
  
  var ccOn = function (st) { if (!st) return false; for (var i = 0; i < CC.length; i++) if ((Number(st[CC[i]]) || 0) > 0) return true; return false; };
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob, kind) {
    var p = P(); if (!p || !slotOn(p)) return 1;
    var E = cur(); if (!E.on) return 1;
    var m = 1;
    if (ent === p) {
      if (kind === 'magic' && E.magTaken) m *= 1 - E.magTaken / 100;
      if (E.iron && ccOn(p.statuses)) m *= 1 - E.iron / 100;
      if (E.guard && tk() < (Number(p._gdGuardUntil) || 0)) m *= 1 - E.guard.red / 100;
    } else if ((p.allies || []).indexOf(ent) >= 0) {
      if (E.guard && E.guard.mercs && tk() < (Number(ent._gdGuardUntil) || 0)) m *= 1 - E.guard.red / 100;
    }
    return m;
  });

  
  var MOON = { cycle: 24 * 60000, full: 4 * 60000 };
  var fullMoon = function () { var t = api.now() % MOON.cycle; return t >= 0 && t < MOON.full; };
  var moonLeft = function () { var t = api.now() % MOON.cycle; return fullMoon() ? MOON.full - t : MOON.cycle - t; };
  if (!W.__afkFullMoon) W.__afkFullMoon = { on: fullMoon, left: moonLeft, MOON: MOON };
  var owenOn = function (p) { var E = cur(); return !!(E.on && E.owen && fullMoon() && p && !p.dead); };

  var fire = function (key, label, color) {
    if (!X) return; var E = cur();
    X.pop('gd' + key, KN[E.main] ? KN[E.main].ring : '', label, color || '#fde68a');
    X.note('gd' + key, '<span style="color:' + (color || '#fde68a') + '">\ud83d\udc8d\u3010' + esc(label) + '\u3011</span>');
  };
  var isPartyMember = function (a) { var p = P(); return !!(p && a && (a === p || (p.allies || []).indexOf(a) >= 0)); };
  var stOf = function (e) { var p = P(); return e === p ? p.statuses : (e.statuses || e._statuses); };
  var clearOne = function (e) { var st = stOf(e); if (!st) return false; for (var i = 0; i < DEBUFFS.length; i++) { if ((Number(st[DEBUFFS[i]]) || 0) > 0) { st[DEBUFFS[i]] = 0; return true; } } return false; };
  var clearAll = function (e) { var st = stOf(e); if (!st) return; DEBUFFS.forEach(function (k) { if ((Number(st[k]) || 0) > 0) st[k] = 0; }); };
  var healE = function (e, pct) {
    var p = P(); if (!e || !(pct > 0)) return;
    if (e === p) { if (!p.dead) p.hp = Math.min(p.mhp, (p.hp || 0) + Math.floor((p.mhp || 0) * pct / 100)); return; }
    if (e._downed || !(e.curHp > 0)) return;
    e.curHp = Math.min(e.mhp, e.curHp + Math.floor((e.mhp || 0) * pct / 100));
  };
  var petsOut = function () { try { return typeof petsOutList === 'function' ? petsOutList() : []; } catch (e) { return []; } };
  var sumsOut = function () { try { return typeof summonV2List === 'function' ? summonV2List() : []; } catch (e) { return []; } };
  
  var rawAbn = function (p) { var s = 0; try { (typeof WEIGHT_COUNT_SLOTS !== 'undefined' ? WEIGHT_COUNT_SLOTS : []).forEach(function (k) { var e = p.eq && p.eq[k], dd = e && DB.items[e.id]; if (dd && dd.abnormalResist) s += Number(dd.abnormalResist) || 0; }); } catch (e) {} return s; };
  var overDur = function (p) { var o = Math.max(0, rawAbn(p) - CAPS.abn); return Math.min(CAPS.overMax, Math.floor(o / CAPS.overStep) * CAPS.overGain); };
  var _inOther = false;
  var otherDurMult = function (p) { var m = 1; if (_inOther) return m; _inOther = true; try { var C = W.__afkCarve; if (C && C.durParts) C.durParts(p).forEach(function (x) { if (x[0] !== '\u5b88\u8b77\u8005\u4e4b\u6212') m *= 1 - x[1]; }); } catch (e) {} _inOther = false; return m; };
  var durCut = function (p) {
    if (_inOther) return 0;   
    p = p || P(); var E = cur(); if (!p || !E.on) return 0;
    var mine = (1 - E.dur / 100) * (1 - E.durX / 100) * (1 - E.durR / 100) * (1 - overDur(p) / 100);
    var floor = (1 - CAPS.durMax / 100) / Math.max(0.0001, otherDurMult(p));
    return Math.max(0, 1 - Math.max(mine, Math.min(1, floor)));
  };
  var lastSt = { p: null, v: null };
  var durTick = function (p, E) {
    var st = p.statuses; if (!st || typeof st !== 'object') { lastSt.p = null; return; }
    var prev = lastSt.p === p ? lastSt.v : {}, now = {}, cut = E.on ? durCut(p) : 0;
    DEBUFFS.forEach(function (k) {
      var v = Number(st[k]) || 0;
      if (v > 0 && v > (Number(prev[k]) || 0)) {
        
        if (E.cleanse && CC.indexOf(k) >= 0 && tk() >= (Number(p._gdCleanseAt) || 0) && rnd() < E.cleanse.ch / 100) { p._gdCleanseAt = tk() + E.cleanse.cd * 10; st[k] = 0; v = 0; fire('cleanse', '\u6708\u5149\u5e87\u8b77', '#a5b4fc'); }
        else if (cut > 0) { v = Math.max(Number(prev[k]) || 0, Math.max(1, Math.round(v * (1 - cut)))); st[k] = v; }
      }
      now[k] = v;
    });
    lastSt.p = p; lastSt.v = now;
  };
  var guardTick = function (e, E, t) {
    var hp = e === P() ? e.hp : e.curHp, ratio = (Number(hp) || 0) / Math.max(1, Number(e.mhp) || 1), below = ratio < GUARD.hpPct / 100;
    if (below && !e._gdBelow && t >= (Number(e._gdGuardAt) || 0) && hp > 0) {
      e._gdGuardAt = t + E.guard.cd * 10; e._gdGuardUntil = t + GUARD.dur * 10; clearAll(e);
      fire('guard', E.guard.gold ? '\u738b\u7684\u4e94\u9a0e\u58eb' : '\u4e94\u9a0e\u58eb\u7684\u5b88\u8b77', '#fcd34d');
    }
    e._gdBelow = below;
  };
  var swan = { next: 0 }, owen = { next: 0 };
  if (X) {
    X.on('tick', function () {
      var p = P(); if (!p || !slotOn(p)) return;
      ensureSlot(p);
      var E = cur(), t = tk();
      durTick(p, E);
      if (!E.on || p.dead) return;
      if (E.guard) { guardTick(p, E, t); if (E.guard.mercs) GiranPartyView.combatAllies(p).forEach(function (a) { if (a && !a._downed) guardTick(a, E, t); }); }
      if (E.song && X.inCombat()) {
        if (t >= swan.next || swan.next - t > E.song.cd * 10) {
          swan.next = t + E.song.cd * 10;
          [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; })).forEach(function (e) { clearOne(e); healE(e, E.song.pct); });
          fire('song', '\u5929\u9d5d\u4e4b\u6b4c', '#7dd3fc');
        }
      }
      if (owenOn(p)) {
        if (t >= owen.next || owen.next - t > OWEN.every * 10) {
          owen.next = t + OWEN.every * 10;
          [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed; })).forEach(function (e) { healE(e, E.owen.pct); });
          petsOut().forEach(function (pt) { try { if (pt.hp > 0) pt.hp = Math.min(typeof petMhpEff === 'function' ? petMhpEff(pt) : (pt.mhp || pt.hp), pt.hp + Math.floor((typeof petMhpEff === 'function' ? petMhpEff(pt) : (pt.mhp || 0)) * E.owen.pct / 100)); } catch (e) {} });
          sumsOut().forEach(function (s) { if (s && s.hp > 0 && s.mhp) s.hp = Math.min(s.mhp, s.hp + Math.floor(s.mhp * E.owen.pct / 100)); });
          if (X.inCombat()) fire('owen', '\u6b50\u6587', '#e0e7ff');
        }
      }
    });
    
    X.on('dealt', function (actor, target, v, opt) {
      var p = P(); if (!p || actor !== p || !slotOn(p) || !target || target === p) return v;
      var E = cur(); if (!E.on) return v;
      var m = 1;
      if (owenOn(p)) m *= 1 - OWEN.cost / 100;
      if (E.magDmg && opt.kind === 'magic') m *= 1 + E.magDmg / 100;
      if (E.vsAbn && target.st) { for (var i = 0; i < DEBUFFS.length; i++) if ((Number(target.st[DEBUFFS[i]]) || 0) > 0) { m *= 1 + E.vsAbn / 100; break; } }
      v = v * m;
      if (E.waterTrue && !opt.inherited && typeof isElementCounter === 'function') { try { if (target.e && isElementCounter('water', target.e)) v += E.waterTrue; } catch (e) {} }
      return v;
    });
    
    X.on('evade', function () { var p = P(); if (!p || !slotOn(p)) return; var E = cur(); if (E.shadow && tk() >= (Number(p._gdShadowAt) || 0)) { p._gdShadowAt = tk() + E.shadow.cd * 10; p._gdShadowReady = true; fire('shadow', '\u5f71\u9041', '#c4b5fd'); } });
    X.on('resist', function () { var p = P(); if (p && p._gdShadowReady && slotOn(p) && cur().shadow) { p._gdShadowReady = false; return true; } return false; });
    
    X.on('potion', function () { var p = P(); if (!p || !slotOn(p)) return; var E = cur(); if (E.on && E.regen > 0 && p.hp > 0) p.hp = Math.min(p.mhp, p.hp + Math.floor(E.regen)); });
  }

  
  var resFloor = function (p, eroded, panel) {
    p = p || P(); eroded = Number(eroded) || 0; panel = Number(panel) || 0;
    if (!p || !slotOn(p) || !cur().aura) return eroded;
    return Math.max(eroded, Math.min(panel, CAPS.auraFloor));
  };
  W.__afkGuardResFloor = resFloor;

  
  var save = function () { try { if (typeof saveGame === 'function' && P()) saveGame(); } catch (e) {} };
  var after = function () { refresh(); try { if (typeof updateUI === 'function') updateUI(); if (typeof refreshEquipmentWindow === 'function') refreshEquipmentWindow(); } catch (e) {} save(); };
  var canUp = function (p, k) {
    if (!sysOn(p)) return '\u8f49\u751f\u5f8c\u624d\u80fd\u4f7f\u7528\u3002';
    var s = stageOf(p, k); if (s >= 6) return '\u5df2\u7d93\u5347\u5230\u6700\u9ad8\u3002';
    if (s < 3 && !questDone(p, k)) return '\u5148\u5b8c\u6210' + KN[k].s + '\u7684\u5287\u60c5\u3002';
    if (s >= 3 && !riftOn() && !api.testRift) return '\u5b8c\u6574\u7248\u8981\u7b49\u6b21\u5143\u88c2\u7e2b\u958b\u653e\u3002';
    var miss = needOf(k, s).filter(function (x) { return needHave(x) < x.n; });
    if (miss.length) return '\u6750\u6599\u4e0d\u5920\uff1a' + miss.map(function (x) { return needLabel(x) + ' \u9084\u5dee ' + fmt(x.n - needHave(x)); }).join('\u3001');
    return null;
  };
  var upgrade = function (k) {
    var p = P(); if (!p || !KN[k]) return false;
    var why = canUp(p, k); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return false; }
    var s = stageOf(p, k), need = needOf(k, s), DC = W.__afkDiaCost;
    if (W.__afkCraftLock && W.__afkCraftLock.stop(need)) return false;   
    var dia = need.filter(function (x) { return x.kind === 'dia'; })[0];
    if (dia && DC && !DC.pay(dia.n)) { sys('<span class="text-amber-300">\u9f8d\u4e4b\u947d\u77f3\u66ab\u6642\u7121\u6cd5\u6263\u9664\uff0c\u6c92\u6709\u5347\u7d1a\u3002</span>'); return false; }
    need.forEach(function (x) { if (x.kind === 'refine') refineTake(x.set, x.part, x.n); else if (x.kind !== 'dia') take(x.id, x.n); });
    var g = store(p); g.k[k] = s + 1;
    if (!g.main) g.main = k;
    sys('<span class="c-legend font-bold">\ud83d\udc8d ' + esc(KN[k].short) + '\u5b88\u8b77\u8005\u4e4b\u6212\u5347\u5230' + stageN(s + 1) + '\u3002</span>' + (markOf(s + 1) && markOf(s + 1) !== markOf(s) ? '\uff08\u5f97\u5230' + (markOf(s + 1) === 'gold' ? '\u91d1' : '\u9280') + '\u5370\uff09' : ''));
    if (shelter(p) && !g.shelterAt) { g.shelterAt = api.now(); sys('<span class="c-legend font-bold">\ud83d\udc8d \u4e94\u679a\u5b88\u8b77\u8005\u4e4b\u6212\u90fd\u662f\u91d1\u5370\u2014\u2014\u5b88\u8b77\u8005\u4e4b\u6212\u6210\u70ba\u300c\u5e87\u8b77\u8005\u4e4b\u6212\u300d\u3002</span>'); }
    after(); return true;
  };
  var canWear = function (p, k) {
    if (!sysOn(p)) return '\u8f49\u751f\u5f8c\u624d\u80fd\u4f7f\u7528\u3002';
    if (!(stageOf(p, k) > 0)) return '\u9084\u6c92\u6709\u9019\u4e00\u679a\u3002';
    var g = store(p); if (g.main === k) return '\u5df2\u7d93\u914d\u6234\u4e2d\u3002';
    if (!inTown()) return '\u53ea\u80fd\u5728\u6751\u838a\u66f4\u63db\u3002';
    if (g.main && mainOf(p) && (Number(p.gold) || 0) < COST.change) return '\u66f4\u63db\u4e3b\u8a93\u7d04\u8981\u91d1\u5e63 ' + fmt(COST.change) + '\u3002';
    return null;
  };
  var wear = function (k) {
    var p = P(); if (!p || !KN[k]) return false;
    var why = canWear(p, k); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return false; }
    var g = store(p);
    if (g.main && mainOf(p)) p.gold = Math.max(0, (Number(p.gold) || 0) - COST.change);
    g.main = k;
    sys('<span class="c-legend font-bold">\ud83d\udc8d \u4e3b\u8a93\u7d04\u63db\u6210' + esc(KN[k].n) + '\u3002</span>');
    after(); return true;
  };
  var setFace = function (face) {
    var p = P(); if (!p || !sysOn(p)) return false;
    if (!inTown()) { sys('<span class="text-amber-300">\u53ea\u80fd\u5728\u6751\u838a\u5207\u63db\u3002</span>'); return false; }
    var g = store(p); g.zeus = face === 'dark' ? 'dark' : 'light';
    sys('<span class="font-bold" style="color:#fde68a">\u5b99\u65af\u7684\u6212\u6307\u8f49\u5411\u4e86' + (g.zeus === 'dark' ? '\u300c\u9ed1\u6697\u4e4b\u661f\u300d' : '\u300c\u5e78\u904b\u4e4b\u5b50\u300d') + '\u3002</span>');
    after(); return true;
  };

  
  
  
  var QUESTS = {
    moon:   { npc: 'npc_afk_guard_moon', own: true, n: '\u8001\u8239\u592b', t: '\u78bc\u982d', mob: ['\u98a8\u5143\u7d20\u5b88\u8b77\u8005', '\u6df1\u6df5\u98a8\u9748'], need: 30,
      talk: ['\u300c\u7d72\u8389\u5b89\uff1f\u90a3\u5b69\u5b50\u6bcf\u500b\u6708\u6709\u4e00\u591c\u4e0d\u898b\u4eba\u5f71\u3002\u4ed6\u6258\u6211\u6536\u8457\u4e00\u6a23\u6771\u897f\u2014\u2014\u8239\u71c8\u88e1\u90a3\u7247\u6708\u4e4b\u7fbd\u3002\u300d', '\u300c\u98a8\u88e1\u6700\u8fd1\u4e0d\u592a\u5e73\u975c\u3002\u4f60\u66ff\u6211\u628a\u90a3\u4e9b\u6771\u897f\u6253\u6563\uff0c\u6211\u5c31\u628a\u71c8\u6253\u958b\u7d66\u4f60\u770b\u3002\u300d', '\u300c\u7fbd\u6bdb\u5728\u767c\u5149\u2026\u2026\u4eca\u665a\u662f\u6eff\u6708\u3002\u53bb\u5427\uff0c\u5979\u5728\u5922\u7684\u90a3\u4e00\u908a\u7b49\u4f60\u3002\u300d'] },
    steel:  { npc: 'npc_masha', own: false, n: '\u99ac\u6c99', t: '\u9435\u5320', mob: ['\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u8840\u9a0e\u58eb'], need: 30,
      talk: ['\u300c\u5df4\u723e\u68ee\u7684\u76fe\uff0c\u6211\u66ff\u963f\u9813\u4fdd\u7ba1\u4e86\u5341\u516d\u5e74\u3002\u908a\u7de3\u7684\u9435\u662f\u6211\u5305\u7684\u3002\u300d', '\u300c\u9ed1\u9a0e\u58eb\u53c8\u5728\u8def\u4e0a\u6643\u4e86\u3002\u5148\u66ff\u6211\u6e05\u6389\u4ed6\u5011\uff0c\u6211\u518d\u544a\u8a34\u4f60\u90a3\u9762\u76fe\u7684\u4e8b\u3002\u300d', '\u300c\u76fe\u5728\uff0c\u4ed6\u5c31\u5728\u2014\u2014\u963f\u9813\u4e00\u76f4\u9019\u9ebc\u8aaa\u3002\u53bb\u5922\u88e1\u628a\u90a3\u526f\u93a7\u7532\u5e36\u56de\u4f86\u5427\u3002\u300d'] },
    swan:   { npc: 'npc_afk_guard_swan', own: true, n: '\u4e73\u6bcd\u8afe\u5a1c', t: '\u71c8\u5854', mob: ['\u6df1\u6df5\u6c34\u9748', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005'], need: 30,
      talk: ['\u300c\u4f0a\u5e2d\u863f\u8482\u51fa\u751f\u90a3\u4e00\u591c\uff0c\u6d77\u5728\u5531\u6b4c\u3002\u6211\u62b1\u8457\u5979\uff0c\u5728\u71c8\u5854\u4e0b\u807d\u4e86\u4e00\u6574\u591c\u3002\u300d', '\u300c\u90a3\u9996\u6b4c\u53c8\u97ff\u8d77\u4f86\u4e86\uff0c\u6c34\u88e1\u7684\u6771\u897f\u90fd\u9192\u4e86\u3002\u66ff\u6211\u8b93\u7260\u5011\u5b89\u975c\u4e0b\u4f86\u3002\u300d', '\u300c\u6b4c\u8072\u5728\u5922\u88e1\u6700\u6e05\u695a\u3002\u966a\u5979\u53bb\u807d\u5b8c\u90a3\u9996\u6b4c\u5427\u3002\u300d'] },
    shadow: { npc: 'npc_brudica', own: false, n: '\u5e03\u9b6f\u8fea\u5361', t: '\u8a66\u7149', mob: ['\u5f71\u9b54', '\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca'], need: 30,
      talk: ['\u300c\u514b\u91cc\u65af\u7279\uff1f\u4ed6\u53ea\u5931\u624b\u904e\u4e00\u6b21\u3002\u90a3\u4e00\u591c\u7684\u4e8b\uff0c\u4ed6\u5230\u73fe\u5728\u90fd\u4e0d\u80af\u8aaa\u3002\u300d', '\u300c\u6d1e\u88e1\u7684\u5f71\u5b50\u8d8a\u4f86\u8d8a\u591a\u4e86\u3002\u66ff\u6211\u628a\u7260\u5011\u63ea\u51fa\u4f86\u3002\u300d', '\u300c\u4ed6\u8ffd\u7684\u90a3\u500b\u4eba\uff0c\u5728\u5922\u88e1\u7b49\u8457\u3002\u9019\u4e00\u6b21\uff0c\u63db\u4f60\u966a\u4ed6\u8ffd\u4e0a\u53bb\u3002\u300d'] },
    magic:  { npc: 'npc_taras', own: false, n: '\u5854\u62c9\u65af', t: '\u8a66\u7149', mob: ['\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b', '\u8c61\u7259\u5854\u9ed1\u9577\u8005'], need: 30,
      talk: ['\u300c\u5b99\u65af\u5728\u4e03\u6a13\u7684\u93e1\u5ba4\u5f85\u904e\u6574\u6574\u4e00\u5e74\u3002\u51fa\u4f86\u7684\u6642\u5019\uff0c\u4ed6\u628a\u93e1\u5b50\u84cb\u4e0a\u4e86\u3002\u300d', '\u300c\u5854\u88e1\u7684\u9ed1\u9b54\u6cd5\u5e2b\u53c8\u591a\u4e86\u3002\u5148\u66ff\u6211\u6e05\u4e00\u6e05\u3002\u300d', '\u300c\u93e1\u5b50\u88e1\u7684\u90a3\u4e00\u500b\uff0c\u9084\u5728\u7b49\u4ed6\u2014\u2014\u53bb\u898b\u898b\u9ed1\u6697\u4e4b\u661f\u5427\u3002\u300d'] }
  };
  var qOf = function (p, k) { var g = store(p); var q = g && g.q[k]; if (!q || typeof q !== 'object') q = g.q[k] = { s: 0, n: 0 }; return q; };
  var questDone = function (p, k) { return !!(p && p.afkGuard && p.afkGuard.q && p.afkGuard.q[k] && p.afkGuard.q[k].s >= 3); };
  var redLionDone = function (p) {
    try { var line = L && L.lines && L.lines.redlion; if (!line || typeof trialQStateFor !== 'function') return true; return trialQStateFor(p, L.keyOf(line, line.chapters.length - 1, QC(p))) === 2; } catch (e) { return true; }
  };
  var questWhy = function (p, k) {
    if (!sysOn(p)) return '\u8f49\u751f\u5f8c\u624d\u80fd\u63a5\u3002';
    if (!redLionDone(p)) return '\u5148\u5b8c\u6210\u5287\u60c5\u300c\u7d05\u7345\u4e4b\u8a93\u300d\u3002';
    return null;
  };
  var questStep = function (k) {
    var p = P(); if (!p || !QUESTS[k]) return false;
    var q = qOf(p, k), Q = QUESTS[k];
    if (q.s === 0) { var why = questWhy(p, k); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return false; } q.s = 1; q.n = 0; }
    else if (q.s === 1) { if (q.n < Q.need) return false; q.s = 3; sys('<span class="c-legend font-bold">\ud83d\udc8d ' + esc(KN[k].s) + '\u7684\u526f\u672c\u958b\u555f\u4e86\u3002\u5230\u6d77\u97f3\u7684' + esc(estiName()) + '\u90a3\u88e1\u9032\u5165\u3002</span>'); }
    else return false;
    save(); return true;
  };
  if (X) X.on('kill', function (m) {
    var p = P(); if (!p || !slotOn(p) || !m || m._gdQ) return; m._gdQ = true;
    KEYS.forEach(function (k) { var q = p.afkGuard && p.afkGuard.q && p.afkGuard.q[k]; if (q && q.s === 1 && QUESTS[k].mob.indexOf(m.n) >= 0 && q.n < QUESTS[k].need) { q.n++; if (q.n === QUESTS[k].need) sys('<span class="text-amber-200">' + esc(KN[k].s) + '\u4ea4\u4ee3\u7684\u4e8b\u8fa6\u5b8c\u4e86\uff0c\u56de\u53bb\u627e' + esc(QUESTS[k].n) + '\u3002</span>'); } });
  });

  
  var DG = { daily: { dream: 3, rift: 1 }, waves: 3, perWave: 8, step: 0.10, timeMs: 15 * 60 * 1000, bossHp: 2, home: 'town_heine' };
  var mapOf = function (k) { return 'afk_guard_dg_' + k; };
  var keyOfMap = {}; KEYS.forEach(function (k) { keyOfMap[mapOf(k)] = k; });
  
  var DGK = {
    moon:   { map: '\u6708\u5149\u7684\u53e6\u4e00\u534a', boss: '\u6eff\u6708\u7684\u6b50\u6587', anim: '\u6708\u4e4b\u7cbe\u9748\u6b50\u8587', animId: 'siege_ovi', mobs: ['\u6df1\u6df5\u98a8\u9748', '\u98a8\u5143\u7d20\u5b88\u8b77\u8005'] },
    steel:  { map: '\u9435\u5320\u92ea\u7684\u76fe',   boss: '\u5df4\u723e\u68ee\u7684\u93a7\u7532', anim: '\u8c61\u7259\u5854\u6d3b\u93a7\u7532', animId: 'iv_armor', mobs: ['\u6697\u9ed1\u9ed1\u9a0e\u58eb', '\u8840\u9a0e\u58eb'] },
    swan:   { map: '\u6d77\u97f3\u7684\u6df1\u6df5',   boss: '\u6d77\u97f3\u7684\u6df1\u6df5\u6b4c\u59ec', anim: '\u4eba\u9b5a', animId: 'mermaid', mobs: ['\u6df1\u6df5\u6c34\u9748', '\u6c34\u5143\u7d20\u5b88\u8b77\u8005'] },
    shadow: { map: '\u5931\u624b\u7684\u90a3\u4e00\u591c', boss: '\u6c92\u6709\u5f71\u5b50\u7684\u4eba', anim: '\u9b54\u65cf\u6697\u6bba\u5718', animId: 'demon_assassin', mobs: ['\u5f71\u9b54', '\u9ed1\u6697\u5996\u7cbe\u76dc\u8cca'] },
    magic:  { map: '\u8c61\u7259\u5854\u9802',     boss: '\u9ed1\u6697\u4e4b\u661f', anim: '\u8c61\u7259\u5854\u9ed1\u9b54\u6cd5\u5e2b', animId: 'iv_blackmage', mobs: ['\u8c61\u7259\u5854\u9ed1\u9577\u8005', '\u8c61\u7259\u5854\u60e1\u9748'] }
  };
  
  var BOSS_LINES = {
    moon:   { open: '\u4f60\u5b88\u4e86\u4ed6\u5341\u516d\u5e74\uff0c\u537b\u5f9e\u4f86\u4e0d\u6562\u770b\u6211\u4e00\u773c\u3002', half: '\u6eff\u6708\u7167\u5f97\u5230\u7684\u5730\u65b9\uff0c\u4f60\u90fd\u8eb2\u4e0d\u958b\u6211\u3002', quarter: '\u6211\u4e5f\u60f3\u5b88\u8457\u4ed6\u2026\u2026\u7528\u6211\u81ea\u5df1\u7684\u65b9\u5f0f\uff01', death: '\u2026\u2026\u539f\u4f86\uff0c\u62ff\u4e0d\u8d77\u528d\u7684\u90a3\u4e00\u534a\uff0c\u4e5f\u5728\u5b88\u8457\u4ed6\u3002' },
    steel:  { open: '\u9435\u5320\u7684\u5152\u5b50\uff0c\u62ff\u5f97\u8d77\u7236\u89aa\u7684\u76fe\u55ce\uff1f', half: '\uff08\u93a7\u7532\u88e1\u50b3\u51fa\u4f4e\u8a9e\uff09\u2026\u2026\u76fe\uff0c\u8209\u5f97\u592a\u4f4e\u4e86\u3002', quarter: '\u5feb\u8d70\u2026\u2026\u8d81\u6211\u2026\u2026\u9084\u8a8d\u5f97\u4f60\u2026\u2026', death: '\u2026\u2026\u597d\uff0c\u9019\u9762\u76fe\uff0c\u4ea4\u7d66\u4f60\u4e86\u3002' },
    swan:   { open: '\u516c\u4e3b\uff0c\u6d77\u5e95\u7684\u738b\u5728\u7b49\u4f60\u56de\u4f86\u5531\u5b8c\u90a3\u9996\u6b4c\u3002', half: '\u807d\u898b\u4e86\u55ce\uff1f\u6d6a\u8072\u5728\u66ff\u6211\u548c\u8072\u3002', quarter: '\u9019\u9996\u6b4c\u2026\u2026\u70ba\u4ec0\u9ebc\u4f60\u4e5f\u6703\u5531\uff1f', death: '\u9019\u9996\u6b4c\u2026\u2026\u539f\u4f86\u662f\u70ba\u4e86\u5b88\u4f4f\u5cb8\u4e0a\u7684\u4eba\u3002' },
    shadow: { open: '\u5f71\u5b50\u662f\u6bba\u4e0d\u6b7b\u5f71\u5b50\u7684\u3002', half: '\u90a3\u4e00\u591c\uff0c\u4f60\u7684\u5200\u6162\u4e86\u534a\u6b65\u3002', quarter: '\u6211\u4e0d\u662f\u9003\u4e86\u3002\u6211\u4e00\u76f4\u5728\u7b49\u4f60\u3002', death: '\u2026\u2026\u4f60\u7d42\u65bc\u8ffd\u4e0a\u4f86\u4e86\u3002' },
    magic:  { open: '\u5e78\u904b\u4e4b\u5b50\uff0c\u4f60\u628a\u904b\u6c23\u90fd\u82b1\u5728\u5225\u4eba\u8eab\u4e0a\u4e86\u3002', half: '\u5149\u7684\u90a3\u4e00\u534a\uff0c\u6559\u4e0d\u6703\u4f60\u9019\u4e00\u62db\u3002', quarter: '\u770b\u6e05\u695a\u2014\u2014\u9019\u5c31\u662f\u4f60\u4e0d\u6562\u8d70\u5b8c\u7684\u8def\u3002', death: '\u53bb\u5427\u2026\u2026\u5149\u8ddf\u95c7\uff0c\u672c\u4f86\u5c31\u662f\u540c\u4e00\u9846\u661f\u3002' }
  };
  var linesReg = {};
  var regLines = function () {
    var BL = W.__afkBossLines; if (!BL || typeof BL.add !== 'function') return false;
    KEYS.forEach(function (k) { var n = DGK[k].boss; if (linesReg[n] === BOSS_LINES[k]) return; try { BL.add(n, BOSS_LINES[k]); linesReg[n] = BOSS_LINES[k]; } catch (e) {} });
    return true;
  };
  var sayLine = function (m, kind) {
    if (regLines()) return;   
    var k = m && m._gdKey, ln = k && BOSS_LINES[k] && BOSS_LINES[k][kind]; if (!ln) return;
    clog('<span class="font-bold" style="color:' + KN[k].c + '">' + esc(m.n) + '\uff1a</span><span style="color:' + KN[k].c + '">\u300c' + esc(ln) + '\u300d</span>', 'enemy');
  };
  KEYS.forEach(function (k) {
    var mp = mapOf(k);
    try { if (L && L.aliasAnim && !L.aliasAnim(DGK[k].boss, DGK[k].anim)) { var am = DB.mobs[DGK[k].animId]; if (am && am.n) L.aliasAnim(DGK[k].boss, am.n); } } catch (e) {}   
    var first = Object.keys(DB.mobs).filter(function (id) { return DB.mobs[id] && DB.mobs[id].n === DGK[k].mobs[0]; })[0];
    DB.maps[mp] = first ? [first] : [];
    try { if (typeof SPECIAL_AREA_BG !== 'undefined') SPECIAL_AREA_BG[mp] = 'assets/area/\u5730\u76e3\u6df1\u5c64.jpg'; } catch (e) {}
    try { if (typeof MAP_DESC !== 'undefined' && !MAP_DESC[mp]) MAP_DESC[mp] = KN[k].n + '\u7684\u8a66\u7149\u3002'; } catch (e) {}
    try { if (typeof SANCTUARY_MAP_NAMES !== 'undefined') SANCTUARY_MAP_NAMES[mp] = '\u5b88\u8b77\u8005\u7684\u8a66\u7149\uff1a' + DGK[k].map; } catch (e) {}
  });
  try { W.__afkNoOfflineMaps = (W.__afkNoOfflineMaps || []).concat(KEYS.map(mapOf)); } catch (e) {}
  
  var dungeonMaps = function () { try { return ((MAP_CATEGORIES || {}).dungeon || []).map(function (m) { return m.v; }); } catch (e) { return []; } };
  var POOL = null;
  var pools = function () {
    if (POOL) return POOL;
    POOL = { boss: [], mob: [] }; var seen = {};
    dungeonMaps().forEach(function (v) { (DB.maps[v] || []).forEach(function (id) { var m = DB.mobs[id]; if (!m || seen[id] || m.afkTtmi || m.questOnly || m.race === '\u5efa\u7bc9') return; seen[id] = 1; (m.boss ? POOL.boss : POOL.mob).push(id); }); });
    return POOL;
  };
  var nearest = function (list, lv) { var best = null, bd = 1e9; list.forEach(function (id) { var d = Math.abs((Number(DB.mobs[id].lv) || 1) - lv); if (d < bd) { bd = d; best = id; } }); return best; };
  var idByName = function (n) { for (var id in DB.mobs) if (DB.mobs[id] && DB.mobs[id].n === n) return id; return null; };
  var ELE_MOB = { wind: 'wind', fire: 'fire', water: 'water', earth: 'earth', all: null };
  var tpl = function (k, boss, fieldLevel) {
    var p = P(), lv = Math.min(120, Math.max(30, fieldLevel || Number(p && p.lv) || 1)), pl = pools();
    var ref = nearest(boss ? pl.boss : pl.mob, lv); if (!ref) return null;
    var o = JSON.parse(JSON.stringify(DB.mobs[ref]));
    var name = boss ? DGK[k].boss : DGK[k].mobs[Math.floor(rnd() * DGK[k].mobs.length) % DGK[k].mobs.length];
    o.n = name; if (ELE_MOB[KN[k].ele]) o.e = ELE_MOB[KN[k].ele];
    delete o.transformTo; delete o.transformHpPct;
    var src = boss ? (DB.mobs[DGK[k].animId] ? DGK[k].animId : idByName(DGK[k].anim)) : idByName(name);
    if (src && DB.mobs[src].img) o.img = DB.mobs[src].img;
    return { base: o, id: boss ? ref : (src || ref) };
  };
  var run = null, lastMap = null, leaving = false;
  var runOf = function (p) { var g = p && p.afkGuard; return g && g.run && typeof g.run === 'object' ? g.run : null; };
  var usedOf = function (p, k, mode) { var g = store(p); var u = g.used[k] = g.used[k] || {}; return Number(u[mode]) || 0; };
  var canEnter = function (k, mode) {
    var p = P(); mode = mode || 'dream';
    if (!p) return '\u8acb\u5148\u9032\u5165\u904a\u6232\u3002';
    if (!sysOn(p)) return '\u8f49\u751f\u5f8c\u624d\u80fd\u9032\u5165\u3002';
    
    if (!Object.prototype.hasOwnProperty.call(KN, k) || !Object.prototype.hasOwnProperty.call(DG.daily, mode)) return '\u6c92\u6709\u9019\u500b\u8a66\u7149\u3002';
    if (!questDone(p, k)) return '\u5148\u5b8c\u6210' + KN[k].s + '\u7684\u5287\u60c5\u3002';
    if (mode === 'rift') { if (!riftOn()) return '\u6b21\u5143\u88c2\u7e2b\u5c1a\u672a\u958b\u653e\u3002'; }
    else if (!dreamOn(p)) return '\u53ea\u6709\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u624d\u80fd\u9032\u5165\u3002';
    if (usedOf(p, k, mode) >= DG.daily[mode]) return '\u4eca\u5929\u7684 ' + DG.daily[mode] + ' \u6b21\u5df2\u7d93\u7528\u5b8c\uff0c\u660e\u5929\u518d\u4f86\u3002';
    if (run && !run.done) return '\u5df2\u7d93\u5728\u8a66\u7149\u88e1\u4e86\u3002';
    return null;
  };
  var showBattle = function () {
    try {
      var mapPanel = document.getElementById('town-view').parentElement;
      document.getElementById('battle-view').classList.remove('hidden');
      document.getElementById('combat-log-panel').classList.remove('hidden');
      document.getElementById('town-view').classList.add('hidden');
      document.getElementById('town-view').classList.remove('flex');
      mapPanel.classList.remove('flex-1', 'overflow-hidden');
    } catch (e) {}
  };
  var enter = function (k, mode) {
    mode = mode || 'dream';
    var p = P(), why = canEnter(k, mode); if (why) { sys('<span class="text-amber-300">' + esc(why) + '</span>'); return false; }
    if (typeof mercenaryRoleBattleBlocked === 'function' && mercenaryRoleBattleBlocked(mapOf(k))) return false;
    try { if (typeof closeNpcInteraction === 'function') closeNpcInteraction(); } catch (e) {}
    closeView();
    var g = store(p); g.used[k] = g.used[k] || {}; g.used[k][mode] = usedOf(p, k, mode) + 1;
    var MP = mapOf(k);
    mapState.current = MP; p.lastBattleMap = MP;
    mapState.mobs = [null, null, null, null, null]; mapState.spawnAt = [null, null, null, null, null];
    mapState.targetIdx = -1; mapState.forceBoss = false;
    run = { k: k, mode: mode, wave: 1, killed: 0, spawned: 0, boss: false, done: false, until: api.now() + DG.timeMs };
    g.run = run; lastMap = MP;
    sys('<span class="font-bold" style="color:' + KN[k].c + '">\ud83d\udc8d \u4f60\u8e0f\u9032\u4e86' + esc(KN[k].s) + '\u7684\u8a66\u7149\u300c' + esc(DGK[k].map) + '\u300d\u3002\uff08\u4eca\u5929\u7b2c ' + usedOf(p, k, mode) + '\uff0f' + DG.daily[mode] + ' \u6b21\uff09</span>');
    try { if (typeof _vfxClearAll === 'function') _vfxClearAll(); } catch (e) {}
    showBattle();
    try { if (typeof applyAreaBackground === 'function') applyAreaBackground(); } catch (e) {}
    try { renderMobs(); syncMapSelectors(); updateUI(); renderTabs(true); } catch (e) {}
    save();
    return true;
  };
  var leave = function (msg) {
    var t0 = run; run = null;
    try { var ps = P(); if (ps && ps.afkGuard) delete ps.afkGuard.run; } catch (e) {}
    if (msg) sys(msg);
    setTimeout(function () { try { if (keyOfMap[mapState.current] && run === null) { setMapSelectors(DG.home); changeMap(true); save(); } } catch (e) {} }, 1500);
    return t0;
  };
  var victory = function (m) {
    var p = P(), k = run.k, mode = run.mode, got = [];
    var mult = 1; try { mult = typeof partyRewardMult === 'function' ? Math.max(1, Number(partyRewardMult()) || 1) : 1; } catch (e) {}
    var em = 3 + Math.floor(rnd() * 3) % 3 + (mode === 'rift' ? 1 : 0); em = Math.max(1, Math.floor(em * mult));
    gainItem(M.emblem, em, true, true); got.push(DB.items[M.emblem].n + ' ×' + em);
    if (mode !== 'rift') { gainItem(tokenId(k), 1, true, true); got.push(DB.items[tokenId(k)].n + ' ×1'); }   
    if (mode === 'rift') { gainItem(M.shard, 1, true, true); got.push(DB.items[M.shard].n + ' ×1'); }
    var g = store(p); g.clears = g.clears || {}; g.clears[k] = (Number(g.clears[k]) || 0) + 1;
    run.done = true;
    leave('<span class="text-yellow-300 font-bold">\ud83c\udfc6 ' + esc(KN[k].s) + '\u7684\u8a66\u7149\u901a\u904e\u4e86\u3002\u4f60\u5f97\u5230\uff1a' + got.join('\u3001') + '\u3002</span>');
  };
  if (typeof W.spawnMob === 'function') {
    var oSpawn = W.spawnMob;
    W.spawnMob = function (idx) {
      var cur0 = mapState.current, k = keyOfMap[cur0];
      if (!k) return oSpawn.apply(this, arguments);
      var keep = function () { if (!mapState.mobs[idx] || mapState.mobs[idx]._dead) mapState.mobs[idx] = null; };
      if (!run || run.done || run.k !== k || !L || !L.boss) return keep();
      if (mapState.mobs[idx] && !mapState.mobs[idx]._dead) return;
      var mult = 1 + DG.step * (run.wave - 1);
      if (run.wave <= DG.waves) {
        if (run.spawned >= DG.perWave) return keep();
        var t = tpl(k, false); if (!t) return keep();
        var m = L.boss.place(idx, t.base, { mobId: t.id, _gdRun: true, _gdKey: k, noAutoTeleport: true, noCharm: true });
        m.hp = Math.max(1, Math.round(m.hp * mult)); m.curHp = m.hp;
        if (Array.isArray(m.dmg)) m.dmg = [m.dmg[0], Math.max(2, Math.round(m.dmg[1] * mult))];
        run.spawned++;
      } else {
        if (idx !== 1 || !run.boss) return keep();
        var tb = tpl(k, true); if (!tb) return keep();
        var b = L.boss.place(idx, tb.base, { mobId: tb.id, boss: true, _gdRun: true, _gdBoss: true, _gdKey: k, noAutoTeleport: true, noCharm: true });
        b.hp = Math.max(1, Math.round(b.hp * DG.bossHp * mult)); b.curHp = b.hp;
        run.boss = false;
        clog('<span class="font-bold" style="color:' + KN[k].c + '">\u3010' + esc(DGK[k].map) + '\u3011</span>' + esc(b.n) + ' \u51fa\u73fe\u4e86\u3002', 'enemy');
        sayLine(b, 'open');
        try { if (typeof vfxBossEntrance === 'function' && !S().ff) vfxBossEntrance(b); } catch (e) {}
      }
      try { if (!S().ff) renderMobs(); } catch (e) {}
    };
    try { (0, eval)('spawnMob = window.spawnMob'); } catch (e) {}
  }
  if (X) X.on('kill', function (m) {
    try {
      if (!m || !m._gdRun || m._gdDone || !run || run.done || keyOfMap[mapState.current] !== run.k) return;
      m._gdDone = true;
      if (m._gdBoss) { sayLine(m, 'death'); victory(m); return; }
      run.killed++;
      if (run.killed >= DG.perWave) {
        run.wave++; run.killed = 0; run.spawned = 0;
        if (run.wave > DG.waves) { run.boss = true; sys('<span style="color:' + KN[run.k].c + '">\u8a66\u7149\u7684\u76e1\u982d\uff0c\u6709\u4eba\u5728\u7b49\u4f60\u3002</span>'); }
        else sys('<span style="color:' + KN[run.k].c + '">\u7b2c ' + run.wave + '\uff0f' + DG.waves + ' \u6ce2\u3002</span>');
      }
    } catch (e) { console.warn('[AFK-guardring] kill', e); }
  });
  if (X) X.on('tick', function () {
    try {
      var cur0 = mapState.current, pc = P();
      if (cur0 !== lastMap) { if (keyOfMap[lastMap] && run) run = null; lastMap = cur0; }
      if (run && pc && runOf(pc) !== run) run = null;   
      var k = keyOfMap[cur0];
      if (!run && k && pc && !pc.dead) {   
        var sr = runOf(pc);
        if (sr && !sr.done && sr.k === k && Number(sr.until) > api.now() && Number(sr.wave) >= 1) {
          run = sr;
          var alive = mobs().filter(function (x) { return x && x._gdRun && !x._dead; });
          if (run.wave <= DG.waves) run.spawned = run.killed + alive.filter(function (x) { return !x._gdBoss; }).length;
          else run.boss = !alive.some(function (x) { return x._gdBoss; });
        } else if (!leaving) { leaving = true; leave('<span class="text-amber-300">\u8a66\u7149\u5df2\u7d93\u7d50\u675f\uff0c\u4f60\u56de\u5230\u4e86\u6d77\u97f3\u3002</span>'); setTimeout(function () { leaving = false; }, 2000); }
      }
      if (!run || !k || run.done) return;
      var alive2 = mobs().filter(function (x) { return x && x._gdRun && !x._dead; });
      if (run.wave > DG.waves) {
        var b = alive2.filter(function (x) { return x._gdBoss; })[0];
        if (!b && !run.boss) run.boss = true;   
        if (b && b.hp > 0) {
          if (!b._gdHalf && b.curHp <= b.hp * 0.5) { b._gdHalf = true; sayLine(b, 'half'); }
          if (!b._gdQuarter && b.curHp <= b.hp * 0.25) { b._gdQuarter = true; sayLine(b, 'quarter'); }
        }
      } else run.spawned = Math.min(run.spawned, run.killed + alive2.length);   
      if (pc && pc.dead) leave('<span class="text-red-400">\u4f60\u5728\u8a66\u7149\u88e1\u5012\u4e0b\u4e86\uff0c\u9019\u6b21\u5931\u6557\u3002</span>');
      else if (api.now() > run.until) leave('<span class="text-red-400">\u6642\u9593\u5230\uff0c\u8a66\u7149\u5931\u6557\u3002</span>');
    } catch (e) {}
  });

  
  
  var DRAGON_ELE = function (mp) { if (!mp) return null; if (/^antharas_/.test(mp)) return 'earth'; if (/^cr_fafurion_/.test(mp)) return 'water'; if (/^cr_valakas_/.test(mp)) return 'fire'; if (/^cr_lindvior_/.test(mp)) return 'wind'; return null; };
  var DROP = { tear: 0.55, dimMob: 0.01, shardBoss: 0.05, shardFinal: [1, 2], oathFinal: [2, 4], oathMob: 0.005 };
  var mats = function () { return W.__afkGuardMats || null; };   
  
  var removed = function () { var o = {}; if (!mats()) ELES.forEach(function (e) { o[M.tear[e]] = 1; }); return o; };
  var prevDF = W.__afkDropListFilter;
  W.__afkDropListFilter = function (mob, list) {
    if (typeof prevDF === 'function') list = prevDF(mob, list) || list;
    try { if (!list || !list.length) return list; var R = removed(); if (!list.some(function (x) { return x && R[x[0]]; })) return list; return list.filter(function (x) { return !(x && R[x[0]]); }); } catch (e) { return list; }
  };
  
  var prevSkip = W.__afkBountySkip;
  W.__afkBountySkip = function (id) { try { if (typeof prevSkip === 'function' && prevSkip(id)) return true; } catch (e) {} return !!removed()[id]; };
  W.addEventListener('load', function () { try { regLines(); } catch (e) {} });
  var randIn = function (a) { return a[0] + Math.floor(rnd() * (a[1] - a[0] + 1)) % (a[1] - a[0] + 1); };
  var give = function (id, n, m) { if (!(n > 0)) return; gainItem(id, n, true, true); sys('<span class="text-amber-200">' + esc(m.n) + ' \u7559\u4e0b\u4e86 ' + esc((DB.items[id] || {}).n || id) + ' ×' + n + '\u3002</span>'); };
  if (X) X.on('kill', function (m) {
    var p = P(); if (!p || !slotOn(p) || !m || m._gdDrop || m._train || m.siegeEnemy) return; m._gdDrop = true;
    var ele = DRAGON_ELE(mapState.current);
    try {
      if (!mats() && ele && dreamOn(p) && !m.boss && rnd() < DROP.tear) give(M.tear[ele], 1, m);   
      if (riftOn()) {
        if (rnd() < DROP.dimMob) give(M.dim, 1, m);   
        if (ele) {
          var final = !!m._afkDragonStage;
          if (final) { give(M.shard, randIn(DROP.shardFinal), m); give(M.oath[ele], randIn(DROP.oathFinal), m); }
          else if (m.boss) { if (rnd() < DROP.shardBoss) give(M.shard, 1, m); }
          else if (rnd() < DROP.oathMob) give(M.oath[ele], 1, m);
        }
      }
    } catch (e) { console.warn('[AFK-guardring] drop', e); }
  });

  
  var estiName = function () { try { var n = (DB.towns.town_heine.npcs || []).filter(function (x) { return x.id === 'npc_esti'; })[0]; return (n && n.n) || '\u4f0a\u5e2d\u863f\u8482'; } catch (e) { return '\u4f0a\u5e2d\u863f\u8482'; } };
  var CSS = '.afk-gd{color:#e7e5e4;font-size:13px;line-height:1.55}'
    + '.afk-gd .gd-hd{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #6b5a3a;border-radius:10px;background:linear-gradient(135deg,rgba(120,90,30,.35),rgba(24,22,30,.9) 60%)}'
    + '.afk-gd .gd-hd b{font-size:16px;color:#f5d28a;letter-spacing:1px}.afk-gd .gd-hd small{display:block;color:#a8a29e;font-size:12px}'
    + '.afk-gd .gd-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px}'
    + '.afk-gd .gd-k{position:relative;display:flex;flex-direction:column;align-items:center;padding:6px 2px;border:1px solid #3f3a46;border-radius:8px;background:rgba(24,22,30,.85);cursor:pointer;color:inherit;font:inherit;min-width:0}'
    + '.afk-gd .gd-k img{width:56px;height:56px;object-fit:contain}.afk-gd .gd-k span{font-size:11px;white-space:nowrap}.afk-gd .gd-k i{font-style:normal;font-size:10px;color:#fde68a}'
    + '.afk-gd .gd-k.sel{border-color:#f5d28a;box-shadow:0 0 0 1px #f5d28a inset}.afk-gd .gd-k.main{background:rgba(68,52,24,.6)}.afk-gd .gd-k u{position:absolute;top:2px;right:4px;text-decoration:none;font-size:10px}'
    + '.afk-gd .gd-card{margin-top:8px;padding:10px;border:1px solid #6b5a3a;border-radius:10px;background:rgba(20,18,26,.92)}'
    + '.afk-gd .gd-sec{margin-top:10px;font-weight:bold;color:#e7d2a7}'
    + '.afk-gd ul{margin:4px 0 0 18px;list-style:disc}.afk-gd .muted{color:#a8a29e;font-size:12px}'
    + '.afk-gd .need{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.afk-gd .need span{padding:1px 7px;border-radius:99px;font-size:11px;background:rgba(127,29,29,.45);color:#fecaca}.afk-gd .need span.ok{background:rgba(20,83,45,.5);color:#bbf7d0}'
    + '.afk-gd .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}'
    + '.afk-gd button.gb{padding:6px 12px!important;border-radius:8px!important;font-weight:bold;font-size:13px;border:1px solid #fcd34d!important;background:linear-gradient(#b45309,#78350f)!important;color:#fffbeb!important;cursor:pointer;opacity:1!important}'
    + '.afk-gd button.gb[disabled]{border-color:#3f3a46!important;background:#1c1a22!important;color:#57534e!important;cursor:not-allowed}'
    + '.afk-gd .why{color:#fca5a5;font-size:12px}'
    + '#afk-gd-ov{position:fixed;inset:0;z-index:10040;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:12px}'
    + '#afk-gd-ov .afk-gd{width:min(720px,100%);max-height:min(92vh,100%);overflow-y:auto;background:#17151d;border:1px solid #8b6d3a;border-radius:14px;padding:12px}'
    + '#afk-gd-moon{position:absolute;left:8px;bottom:8px;z-index:6;font-size:22px;line-height:1;filter:drop-shadow(0 0 6px #fef3c7);pointer-events:auto;cursor:default}'
    + '@media (max-width:480px){.afk-gd .gd-k img{width:44px;height:44px}}';
  var css = function () { if (document.getElementById('afk-gd-css')) return; var st = document.createElement('style'); st.id = 'afk-gd-css'; st.textContent = CSS; document.head.appendChild(st); };
  var ui = { sel: null };
  var stars = function (s) { var h = s >= 4 ? 3 : s, f = s >= 4 ? s - 3 : 0, o = ''; for (var i = 1; i <= 3; i++) o += i <= f ? '\u2605' : (i <= h ? '\u2606' : '·'); return o; };
  var html = function (p, mode) {
    var g = store(p), E = compute(p), mk = marks(p), main = mainOf(p);
    var sel = ui.sel && KN[ui.sel] ? ui.sel : (main || 'moon'); ui.sel = sel;
    var npc = mode === 'npc';
    var hdImg = E.shelter ? ART.finalBig : main ? KN[main].big : ART.stone;
    var h = '<div class="gd-hd"><img src="' + esc(hdImg) + '" style="width:64px;height:64px;object-fit:contain"><div><b>\u5b88\u8b77\u8005\u4e4b\u8a93</b><small>'
      + (main ? '\u4e3b\u8a93\u7d04\uff1a' + esc(KN[main].n) + '\uff08' + stageN(stageOf(p, main)) + '\uff09' : '\u9084\u6c92\u6709\u914d\u6234\u5b88\u8b77\u8005\u4e4b\u6212') + (E.shelter ? '\u3000<span class="c-legend">\u5e87\u8b77\u8005\u4e4b\u6212</span>' : '') + (E.legacy ? '\u3000<span style="color:#fcd34d">\u5b88\u8b77\u50b3\u627f</span>' : '') + '</small></div></div>';
    h += '<div class="gd-row">' + KEYS.map(function (k) {
      var s = stageOf(p, k), m = markOf(s);
      return '<button type="button" class="gd-k' + (k === sel ? ' sel' : '') + (k === main ? ' main' : '') + '" data-gd="sel:' + k + '"><img src="' + esc(KN[k].ring) + '"' + (s ? '' : ' style="filter:grayscale(1);opacity:.45"') + '>'
        + '<span style="color:' + KN[k].c + '">' + KN[k].short + '</span><i>' + stars(s) + '</i>' + (m ? '<u style="color:' + (m === 'gold' ? '#fcd34d' : '#e5e7eb') + '">' + (m === 'gold' ? '\u91d1' : '\u9280') + '</u>' : '') + '</button>';
    }).join('') + '</div>';
    var s = stageOf(p, sel), q = qOf(p, sel), Q = QUESTS[sel];
    h += '<div class="gd-card"><div style="font-size:15px;font-weight:bold;color:' + KN[sel].c + '">' + esc(KN[sel].n) + '\u3000<span class="muted">' + stageN(s) + '</span></div>';
    var cv = valOf(sel, s || 1, { face: g.zeus }), nv = s < 6 ? valOf(sel, s + 1, { face: g.zeus }) : null;
    h += '<div class="gd-sec">' + (s ? '\u76ee\u524d' : '\u4e0a\u534a\u90e8 \u26051') + '</div><ul>' + txtOf(sel, cv).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (s && nv) h += '<div class="gd-sec">\u4e0b\u4e00\u661f\uff08' + stageN(s + 1) + '\uff09</div><ul>' + txtOf(sel, nv).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    h += '<div class="muted" style="margin-top:4px">\u6bcf\u4e00\u679a\u53e6\u6709\u5171\u901a\u6548\u679c\uff1a\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + COMMON.abn[Math.max(0, (s || 1) - 1)] + '%\u3001\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u2212' + COMMON.dur[Math.max(0, (s || 1) - 1)] + '%\u3001\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3\uff0f\u547d\u4e2d +' + COMMON.pet[Math.max(0, (s || 1) - 1)] + '\u3001\u8ca0\u91cd +' + fmt(COMMON.weight[Math.max(0, (s || 1) - 1)]) + '\u3001\u6700\u5927 HP +' + fmt(COMMON.mhp[Math.max(0, (s || 1) - 1)]) + '\uff08\u53ea\u7b97\u914d\u6234\u4e2d\u7684\u90a3\u4e00\u679a\uff09</div>';
    
    if (!questDone(p, sel)) {
      var qs = q.s === 0 ? '\u9084\u6c92\u958b\u59cb\uff1a\u5230' + esc((DB.towns[KN[sel].town] || {}).n || '') + '\u627e' + esc(Q.n) + '\u3002' : '\u9032\u884c\u4e2d\uff1a\u6253\u5012' + esc(Q.mob.join('\u3001')) + ' ' + q.n + '\uff0f' + Q.need + '\uff0c\u518d\u56de\u53bb\u627e' + esc(Q.n) + '\u3002';
      h += '<div class="gd-sec">\u5287\u60c5</div><div>' + qs + '</div>';
    }
    
    if (s < 6) {
      var need = needOf(sel, s);
      h += '<div class="gd-sec">\u5347\u5230' + stageN(s + 1) + '\u8981\u7684\u6750\u6599</div><div class="need">' + need.map(function (x) {
        var hv = needHave(x), wh = x.kind ? 0 : haveWh(x.id);
        return '<span class="' + (hv >= x.n ? 'ok' : '') + '">' + esc(needLabel(x)) + (x.kind === 'dia' ? '' : ' ' + fmt(hv) + '\uff0f' + fmt(x.n) + (wh ? '\uff08\u5009\u5eab ' + fmt(wh) + '\uff09' : '')) + '</span>';
      }).join('') + '</div>';
    }
    if (npc) {
      var why = canUp(p, sel), we = canWear(p, sel);
      h += '<div class="acts"><button class="gb" data-gd="up:' + sel + '"' + (why ? ' disabled' : '') + '>\u5347\u7d1a</button>'
        + (stageOf(p, sel) > 0 && main !== sel ? '<button class="gb" data-gd="wear:' + sel + '"' + (we ? ' disabled' : '') + '>\u914d\u6234' + (main ? '\uff08\u91d1\u5e63 ' + fmt(COST.change) + '\uff09' : '') + '</button>' : '')
        + ['dream', 'rift'].map(function (md) { var w = canEnter(sel, md); return '<button class="gb" data-gd="enter:' + sel + ':' + md + '"' + (w ? ' disabled title="' + esc(w) + '"' : '') + '>\u9032\u5165\u8a66\u7149' + (md === 'rift' ? '\uff08\u6b21\u5143\u88c2\u7e2b\uff09' : '') + '\uff08' + Math.max(0, DG.daily[md] - usedOf(p, sel, md)) + '\uff0f' + DG.daily[md] + '\uff09</button>'; }).join('')
        + '</div>' + (why && stageOf(p, sel) < 6 ? '<div class="why">' + esc(why) + '</div>' : '') + (we && stageOf(p, sel) > 0 && main !== sel ? '<div class="why">' + esc(we) + '</div>' : '');
    }
    h += '</div>';
    
    h += '<div class="gd-card">';
    if (stageOf(p, 'magic') > 0) h += '<div>\u5b99\u65af\u7684\u6212\u6307\uff1a<b style="color:#fde68a">' + (g.zeus === 'dark' ? '\u9ed1\u6697\u4e4b\u661f' : '\u5e78\u904b\u4e4b\u5b50') + '</b>' + (npc ? '\u3000<button class="gb" data-gd="face:' + (g.zeus === 'dark' ? 'light' : 'dark') + '"' + (inTown() ? '' : ' disabled') + '>\u5207\u63db\u6210' + (g.zeus === 'dark' ? '\u5e78\u904b\u4e4b\u5b50' : '\u9ed1\u6697\u4e4b\u661f') + '</button>' : '') + '</div>';
    h += '<div style="margin-top:6px">\u9a0e\u58eb\u4e4b\u5370\uff1a\u91d1 ' + mk.gold + '\u3001\u9280 ' + (mk.n - mk.gold) + '</div><ul>' + [2, 3, 4, 5].map(function (n) {
      var on = mk.n >= n, gold = mk.gold >= n, R = RESO[n][gold ? 'gold' : 'silver'];
      var t = R.abn ? '\u7570\u5e38\u72c0\u614b\u62b5\u6297 +' + R.abn + '%' : R.dur ? '\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593 \u2212' + R.dur + '%' : R.pet ? '\u5bf5\u7269\u8207\u53ec\u559a\u7269\u50b7\u5bb3\uff0f\u547d\u4e2d +' + R.pet + '\u3001\u8ca0\u91cd +' + fmt(R.weight)
        : (gold ? '\u738b\u7684\u4e94\u9a0e\u58eb' : '\u4e94\u9a0e\u58eb\u7684\u5b88\u8b77') + '\uff1aHP \u7b2c\u4e00\u6b21\u4f4e\u65bc ' + GUARD.hpPct + '% \u6642\u89e3\u9664\u8eab\u4e0a\u6240\u6709\u7570\u5e38\u72c0\u614b\uff0c' + GUARD.dur + ' \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + R.guard + '%\uff08\u51b7\u537b ' + R.cd + ' \u79d2\uff09' + (R.mercs ? '\uff1b\u50ad\u5175\u4e5f\u5404\u6709\u4e00\u6b21' : '');
      return '<li style="' + (on ? '' : 'color:#78716c') + '">' + n + ' \u5370\uff1a' + esc(t) + '</li>';
    }).join('') + '</ul>';
    var gn = KEYS.filter(function (k) { return stageOf(p, k) >= 6; }).length;
    h += '<div style="margin-top:6px">\u5e87\u8b77\u8005\u4e4b\u6212\uff1a\u91d1\u5370 ' + gn + '\uff0f5' + (E.shelter ? '\uff08\u5df2\u9054\u6210\uff09' : '') + '</div><div class="muted">\u4e94\u679a\u90fd\u662f\u91d1\u5370\u6642\uff0c\u4e3b\u8a93\u7d04\u7684\u5b8c\u6574 \u26053 \u4e4b\u5916\uff0c\u518d\u5f97\u5230\u5176\u4ed6\u56db\u540d\u9a0e\u58eb\u4e0a\u534a\u90e8 \u26053 \u7684\u5c08\u5c6c\u6548\u679c\uff08\u6708\u5149\u7684\u6b50\u6587\u5f62\u614b\u9664\u5916\uff09\uff1b\u5728\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u4e94\u7a2e\u5c6c\u6027\u6297\u6027\u88ab\u4fb5\u8755\u6642\u6700\u591a\u6263\u5230 500\u3002</div>';
    h += '<div class="muted" style="margin-top:4px">' + (W.__afkFullMoon && W.__afkFullMoon.on() ? '\ud83c\udf15 \u73fe\u5728\u662f\u6eff\u6708\uff08\u9084\u6709 ' + Math.ceil(moonLeft() / 60000) + ' \u5206\u9418\uff09' : '\ud83c\udf19 \u96e2\u4e0b\u4e00\u6b21\u6eff\u6708\u9084\u6709 ' + Math.ceil(moonLeft() / 60000) + ' \u5206\u9418') + '</div>';
    if (!npc) h += '<div class="muted" style="margin-top:4px">\u5347\u7d1a\u3001\u914d\u6234\u8981\u5230\u6d77\u97f3\u627e' + esc(estiName()) + '\u3002</div>';
    h += '</div>';
    return h;
  };
  var bind = function (box, mode, rerender) {
    box.querySelectorAll('[data-gd]').forEach(function (b) {
      b.onclick = function (ev) {
        ev.stopPropagation();
        var a = b.getAttribute('data-gd').split(':');
        if (a[0] === 'sel') ui.sel = a[1];
        else if (mode === 'npc' && a[0] === 'up') upgrade(a[1]);
        else if (mode === 'npc' && a[0] === 'wear') wear(a[1]);
        else if (mode === 'npc' && a[0] === 'face') setFace(a[1]);
        else if (mode === 'npc' && a[0] === 'enter') { enter(a[1], a[2]); return; }
        else if (a[0] === 'q') { questStep(a[1]); }
        else if (a[0] === 'close') { closeView(); return; }
        rerender();
      };
    });
  };
  var renderInto = function (box, mode) {
    var p = P(); if (!p || !box) return;
    css();
    if (!sysOn(p)) { box.innerHTML = '<div class="afk-gd"><div class="muted">\u8f49\u751f\u5f8c\u624d\u80fd\u4f7f\u7528\u5b88\u8b77\u8005\u4e4b\u6212\u3002</div></div>'; return; }
    box.innerHTML = '<div class="afk-gd">' + html(p, mode) + (mode === 'view' ? '<div class="acts"><button class="gb" data-gd="close">\u95dc\u9589</button></div>' : '') + '</div>';
    bind(box, mode, function () { renderInto(box, mode); });
  };
  
  var closeView = function () { var o = document.getElementById('afk-gd-ov'); if (o) o.remove(); };
  var openView = function () {
    var p = P(); if (!slotOn(p)) return;
    closeView();
    var ov = document.createElement('div'); ov.id = 'afk-gd-ov';
    ov.addEventListener('click', function (e) { if (e.target === ov) closeView(); });
    document.body.appendChild(ov); renderInto(ov, 'view');
  };
  W.__afkGuardSlotClick = function () { openView(); };
  
  var isRing = function (it) { return !!(it && typeof it.id === 'string' && it.id.indexOf('afk_guard_ring_') === 0); };
  if (typeof W.openModal === 'function') {
    var oModal = W.openModal;
    W.openModal = function (item) { if (isRing(item) && slotOn(P())) { openView(); return; } return oModal.apply(this, arguments); };
    try { (0, eval)('openModal = window.openModal'); } catch (e) {}
  }
  if (typeof W.unequipItem === 'function') {
    var oUneq = W.unequipItem;
    W.unequipItem = function (slot) { if (slot === 'guard') return; return oUneq.apply(this, arguments); };
    try { (0, eval)('unequipItem = window.unequipItem'); } catch (e) {}
  }
  
  var questHtml = function (k) {
    var p = P(), q = qOf(p, k), Q = QUESTS[k], why = q.s === 0 ? questWhy(p, k) : null;
    var line = q.s === 0 ? Q.talk[0] + Q.talk[1] : q.s === 1 ? (q.n >= Q.need ? Q.talk[2] : Q.talk[1]) : Q.talk[2];
    var h = '<div class="gd-card" id="afk-gd-q-' + k + '"><div class="gd-sec" style="margin-top:0">' + esc(Q.t) + ' ' + esc(Q.n) + '</div><div style="color:#e7d2a7">' + esc(line) + '</div>';
    if (q.s === 0) h += '<div class="acts"><button class="gb" data-gd="q:' + k + '"' + (why ? ' disabled' : '') + '>\u7b54\u61c9' + esc(Q.n) + '</button></div>' + (why ? '<div class="why">' + esc(why) + '</div>' : '');
    else if (q.s === 1) h += '<div>\u6253\u5012' + esc(Q.mob.join('\u3001')) + '\uff1a' + q.n + '\uff0f' + Q.need + '</div><div class="acts"><button class="gb" data-gd="q:' + k + '"' + (q.n >= Q.need ? '' : ' disabled') + '>\u56de\u5831</button></div>';
    else h += '<div class="muted">\u526f\u672c\u5df2\u7d93\u958b\u555f\uff1a\u5230\u6d77\u97f3\u627e' + esc(estiName()) + '\u9032\u5165\u8a66\u7149\u3002</div>';
    return h + '</div>';
  };
  
  if (K) KEYS.forEach(function (k) {
    var Q = QUESTS[k]; if (!Q.own) return;
    K.addNpc(KN[k].town, { id: Q.npc, n: Q.n, title: Q.t, type: 'quest', classicHide: true, d: Q.t + ' ' + Q.n + '\u3002' }, null);
    K.hookNpc(Q.npc, Q.n, Q.t, function (div) {
      if (!div) return; css();
      var p = P();
      if (!sysOn(p)) { div.innerHTML = '<div class="afk-gd"><div class="muted">\u300c\u2026\u2026\u4f60\u9084\u4e0d\u662f\u6211\u8981\u7b49\u7684\u4eba\u3002\u300d</div></div>'; return; }
      var paint = function () { div.innerHTML = '<div class="afk-gd">' + questHtml(k) + '</div>'; bind(div, 'quest', paint); };
      paint();
    });
  });
  
  var origVis = typeof W.clanNpcVisible === 'function' ? W.clanNpcVisible : null;
  var extraEsti = function (npcId, townId) {
    var p = P(); if (npcId !== 'npc_esti' || townId !== 'town_heine' || !slotOn(p)) return false;
    try { return !(origVis && origVis.call(W, npcId, townId)); } catch (e) { return true; }
  };
  if (origVis) {
    W.clanNpcVisible = function (npcId, townId) { var r = origVis.apply(this, arguments); if (r) return r; try { if (extraEsti(npcId, townId)) return true; } catch (e) {} return r; };
    try { (0, eval)('clanNpcVisible = window.clanNpcVisible'); } catch (e) {}
  }
  if (typeof W.clanNpcDisplayName === 'function') {
    var oDN = W.clanNpcDisplayName;
    W.clanNpcDisplayName = function () { try { if (mapState.current === 'town_heine' && extraEsti('npc_esti', 'town_heine')) return estiName(); } catch (e) {} return oDN.apply(this, arguments); };
    try { (0, eval)('clanNpcDisplayName = window.clanNpcDisplayName'); } catch (e) {}
  }
  try { var NR = W.__afkNpcTabs && W.__afkNpcTabs.RULES; if (NR && !NR.some(function (r) { return r[1] === 'guardoath'; })) NR.push(['#afk-guard-oath', 'guardoath', '\u5b88\u8b77\u8005\u4e4b\u8a93'], ['.afk-gd-qtab', 'gdquest', '\u5b88\u8b77\u8005']); } catch (e) {}
  var QNPC = {}; KEYS.forEach(function (k) { if (!QUESTS[k].own) QNPC[QUESTS[k].npc] = k; });
  
  try { var ts = DB.towns && DB.towns.town_silent; (ts && ts.npcs || []).forEach(function (n) { if (n && n.id === 'npc_brudica') delete n.darkOnly; }); } catch (e) {}
  if (typeof W.interactNPC === 'function') {
    var oNpc = W.interactNPC;
    W.interactNPC = function (npcId, townId) {
      var extra = false; try { extra = extraEsti(npcId, townId || (mapState && mapState.current)); } catch (e) {}
      var r = oNpc.apply(this, arguments);
      try {
        if (npcId === 'npc_esti' && (townId || mapState.current) === 'town_heine' && slotOn(P())) {
          var div = document.getElementById('interaction-content'); if (!div) return r;
          if (extra) { div.innerHTML = ''; var nm = document.getElementById('interaction-npc-name'); if (nm) nm.innerText = estiName(); var tt = document.getElementById('interaction-npc-title'); if (tt) tt.innerText = '[\u5929\u9d5d\u9a0e\u58eb]'; }
          var box = div.querySelector('#afk-guard-oath'); if (!box) { box = document.createElement('div'); box.id = 'afk-guard-oath'; div.appendChild(box); }
          renderInto(box, 'npc');
        }
        var qk = QNPC[npcId];
        if (qk && sysOn(P()) && (!questDone(P(), qk) || qOf(P(), qk).s)) {   
          var div2 = document.getElementById('interaction-content');
          if (div2) {
            var host = div2.querySelector('#afk-gd-qhost-' + qk); if (!host) { host = document.createElement('div'); host.id = 'afk-gd-qhost-' + qk; host.className = 'afk-gd afk-gd-qtab'; div2.appendChild(host); }
            css(); var paintQ = function () { host.innerHTML = questHtml(qk); bind(host, 'quest', paintQ); }; paintQ();
          }
        }
      } catch (e) { console.warn('[AFK-guardring] npc', e); }
      return r;
    };
    try { (0, eval)('interactNPC = window.interactNPC'); } catch (e) {}
  }
  
  var paintInfo = function () {
    var p = P(), er = document.getElementById('dt-er'); if (!er) return;
    var row = document.getElementById('afk-gd-info-row');
    if (!row) {
      row = document.createElement('div'); row.id = 'afk-gd-info-row';
      row.innerHTML = '<span>\u5b88\u8b77\u8005\u4e4b\u8a93</span><strong><button type="button" id="afk-gd-info" style="padding:0 8px;border:1px solid #a16207;border-radius:6px;background:#422006;color:#fde68a;font-size:12px">\u67e5\u770b</button></strong>';
      var anchor = er.parentNode; if (!anchor || !anchor.parentNode) return;
      anchor.parentNode.appendChild(row);
      row.querySelector('#afk-gd-info').onclick = function () { openView(); };
    }
    var show = slotOn(p);
    if (row.style.display !== (show ? '' : 'none')) row.style.display = show ? '' : 'none';
  };
  var paintMoon = function () {
    var p = P(), bv = document.getElementById('battle-view'); if (!bv) return;
    var el = document.getElementById('afk-gd-moon'), show = !!(slotOn(p) && fullMoon());
    if (!show) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'afk-gd-moon'; el.textContent = '\ud83c\udf15'; if (getComputedStyle(bv).position === 'static') bv.style.position = 'relative'; bv.appendChild(el); css(); }
    var t = '\u6eff\u6708\uff1a\u9084\u6709 ' + Math.ceil(moonLeft() / 60000) + ' \u5206\u9418'; if (el.title !== t) el.title = t;
  };
  if (typeof W._updateUIImpl === 'function') {
    var oU = W._updateUIImpl;
    W._updateUIImpl = function () { var r = oU.apply(this, arguments); try { paintInfo(); } catch (e) {} try { paintMoon(); } catch (e) {} return r; };
    try { (0, eval)('_updateUIImpl = window._updateUIImpl'); } catch (e) {}
  }
  setInterval(function () { try { if (!S().ff) paintMoon(); } catch (e) {} }, 5000);

  function growthRestore(q){
    if(!q){run=null;lastMap=mapState.current;return;}
    if(!KN[q.k]||!['dream','rift'].includes(q.mode)||q.done||!(q.until>api.now())||!Number.isInteger(q.wave)||q.wave<1||q.wave>DG.waves+1||mapState.current!==mapOf(q.k))throw Error('\u5b88\u8b77\u8005\u8a66\u7149\u5df2\u903e\u6642\u6216\u9032\u5ea6\u4e0d\u76f8\u5bb9\uff0c\u8acb\u7d50\u675f\u672c\u8f2a');
    run=JSON.parse(JSON.stringify(q));store(P()).run=run;lastMap=mapOf(q.k);leaving=false;
  }
  var api = W.__afkGuardRing = {
    growthCheckpoint:function(){return run&&!run.done?JSON.parse(JSON.stringify(run)):null;},growthRestore:growthRestore,
    KEYS: KEYS, KN: KN, VAL: VAL, CD: CD, OWEN: OWEN, ZEUS: ZEUS, COMMON: COMMON, RESO: RESO, GUARD: GUARD, CAPS: CAPS, COST: COST, M: M, RIFT: RIFT, TOKENS: TOKENS, BOSS_LINES: BOSS_LINES, QUESTS: QUESTS, DG: DG, DGK: DGK, DROP: DROP,
    MOON: MOON, ART: ART, stepVal: stepVal, stepCd: stepCd, DREAM_SET: DREAM_SET, REFINE_PART: REFINE_PART,
    store: store, stageOf: stageOf, mainOf: mainOf, sysOn: sysOn, slotOn: slotOn, legacy: legacy, shelter: shelter, marks: marks, valOf: valOf, txtOf: txtOf, compute: compute, cur: cur, refresh: refresh,
    ensureSlot: ensureSlot, syncRing: syncRing, durCut: durCut, overDur: overDur, resFloor: resFloor, fullMoon: fullMoon, moonLeft: moonLeft,
    needOf: needOf, needHave: needHave, needLabel: needLabel, refineName: refineName, refineCount: refineCount, canUp: canUp, upgrade: upgrade, canWear: canWear, wear: wear, setFace: setFace,
    questDone: questDone, questStep: questStep, qOf: qOf, mapOf: mapOf, canEnter: canEnter, enter: enter, leave: leave, run: function () { return run; }, tokenId: tokenId, ringId: ringId, syncTokens: syncTokens,
    removed: removed, regLines: regLines, openView: openView, closeView: closeView, renderInto: renderInto, estiName: estiName, stageN: stageN,
    fieldBoss: function (key,level) { return tpl(key,true,level)?.base; },
    roll: function () { return Math.random(); }, now: function () { return Date.now(); }, testRift: false
  };
})();

}catch(e){try{console.error("[pack] afk-guardring.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) {
    T.register({ id: 'dmgcolor', name: '\u50b7\u5bb3\u6578\u5b57\u4f9d\u985e\u578b\u4e0a\u8272', group: '\u4ecb\u9762', def: true,
      desc: '\u4e00\u822c\u767d\u3001\u7121\u5c6c\u6027\u7070\u3001\u706b\u6a58\u3001\u6c34\u6de1\u85cd\u3001\u98a8\u6de1\u7da0\u3001\u5730\u571f\u9ec3\u3001\u9b54\u6cd5\u7d2b\u3001\u4e2d\u6bd2\u6df1\u7da0\u3001\u51fa\u8840\u5496\u5561\uff08\u6301\u7e8c\u50b7\u5bb3\u5b57\u5c0f\u4e00\u865f\uff09' });
    T.register({ id: 'dmgcolorcrit', name: '\u7206\u64ca\uff0f\u91cd\u64ca\u6578\u5b57\u4e5f\u7528\u985e\u578b\u8272', group: '\u4ecb\u9762', def: true, parent: 'dmgcolor',
      desc: '\u52fe\uff1d\u6709\u5c6c\u6027\uff0f\u985e\u578b\u7684\u7206\u64ca\u91cd\u64ca\uff0c\u6578\u5b57\u7528\u985e\u578b\u8272\u3001\u524d\u9762\u300c\u7206\u64ca\u300d\u7d05\u5b57\uff0f\u300c\u91cd\u64ca\u300d\u91d1\u5b57\u6a19\u793a\uff1b\u4e0d\u52fe\uff1d\u7206\u64ca\u4e00\u5f8b\u7d05\u3001\u91cd\u64ca\u4e00\u5f8b\u91d1\uff08\u820a\u7248\uff09' });
  }
  var on = function () { return !T || T.enabled('dmgcolor'); };
  var critOn = function () { return !T || T.enabled('dmgcolorcrit'); };

  
  var COL = { normal: '#f1f5f9', 'true': '#b6bfcc', fire: '#ff8a3d', water: '#5fd0ff', wind: '#b0f58a', earth: '#c9a063',
    magic: '#c38bff', poison: '#2fbf5b', bleed: '#c98250', burn: '#ff8a3d' };
  
  var GRD = { 'true': '#ffffff,#c4ccd6 45%,#7c8696', fire: '#ffe3c2,#ff8a3d 45%,#e4572e', water: '#e6f8ff,#5fd0ff 45%,#2f80d8',
    wind: '#f3ffe6,#b0f58a 45%,#4fb85a', earth: '#fff0cf,#d6ac6a 45%,#94652a', magic: '#f6e6ff,#c38bff 45%,#7c4ddb',
    poison: '#dcffe5,#3ad06a 45%,#1f9a4a', bleed: '#ffe4cc,#d8925c 45%,#a0603a', burn: '#ffe3c2,#ff8a3d 45%,#e4572e' };
  var NAME = { normal: '\u4e00\u822c', 'true': '\u7121\u5c6c\u6027', fire: '\u706b', water: '\u6c34', wind: '\u98a8', earth: '\u5730', magic: '\u9b54\u6cd5', poison: '\u4e2d\u6bd2', bleed: '\u51fa\u8840', burn: '\u707c\u71d2' };
  var DOT = { poison: 1, bleed: 1, burn: 1 };
  var KINDS = { 'true': 1, poison: 1, bleed: 1, burn: 1 };
  var kindOf = function (ele) {
    if (ele === true || ele === 'true') return 'true';
    if (ele === 'fire' || ele === 'water' || ele === 'wind' || ele === 'earth' || ele === 'poison' || ele === 'bleed' || ele === 'burn') return ele;
    if (ele === 'magic' || ele === 'none' || ele === 'mag' || ele === 'all') return 'magic';
    return 'normal';
  };

  
  var hide = function (o, k, v) { try { Object.defineProperty(o, k, { value: v, configurable: true, writable: true, enumerable: false }); } catch (e) { o[k] = v; } };   
  W.__dmgDot = function (m, kind, amt) {
    if (!m || typeof m !== 'object') return;
    var d = m._dmgDot;
    if (!d) { d = { keep: m.justHit, amt: {}, n: 0 }; hide(m, '_dmgDot', d); }
    if (kind === undefined) return;
    if (kind === 'burstPoison') kind = 'poison';
    if (!KINDS[kind]) return;
    amt = Math.floor(Number(amt) || 0); if (!(amt > 0)) return;
    d.amt[kind] = (d.amt[kind] || 0) + amt; d.n++;
    d.last = m.justHit;   
  };
  var take = function (m) { var d = m && m._dmgDot; if (d) m._dmgDot = null; return d && d.n ? d : null; };
  
  var restore = function (m, d) { if (d && d.keep && m.justHit === d.last) m.justHit = d.keep; };
  
  var splitAt = 0;
  var split = function (e, d) {
    if (!e || !d) return;
    splitAt = Date.now();
    var rest = e.dmg || 0, extra = [];
    Object.keys(d.amt).forEach(function (k) {
      var a = Math.min(rest, d.amt[k]); if (!(a > 0)) return;
      rest -= a;
      extra.push({ uid: e.uid, dmg: a, shield: 0, ele: k, big: false, atDeath: e.atDeath });
    });
    e.dmg = rest;
    var q = _vfxPending, at = q.indexOf(e);
    if (at < 0) return;
    if (!(rest > 0) && !(e.shield > 0)) { if (extra.length && e.big) extra[0].big = e.big; q.splice(at, 1); at--; }
    for (var i = 0; i < extra.length; i++) q.splice(at + 1 + i, 0, extra[i]);
  };

  split.recent = function () { return Date.now() - splitAt < 400; };
  
  
  function after(q, n, m, isTrue, d, deathOnly) {
    if (q.length <= n || !m) return;
    for (var i = n; i < q.length; i++) if (isTrue && q[i].uid === m.uid && q[i].ele === 'normal') q[i].ele = 'true';
    var e = q[q.length - 1];
    if (d && e && e.uid === m.uid && (!deathOnly || e.atDeath)) split(e, d);
  }
  var done = {};   
  function wrap(name, deathOnly) {
    if (done[name]) return true;
    if (typeof W[name] !== 'function') return false;
    if (W[name]._afkDmgc) return (done[name] = true);
    done[name] = true;
    var o = W[name];
    var nw = function (m) {
      var d = take(m);
      if (d) restore(m, d);
      if (!m || !on()) return o.apply(this, arguments);
      var isTrue = m.justHit === true, n = _vfxPending.length, r = o.apply(this, arguments);
      try { after(_vfxPending, n, m, isTrue, d, deathOnly); } catch (e) {}
      return r;
    };
    nw._afkDmgc = true;
    W[name] = nw;
    try { (0, eval)(name + ' = window.' + name); } catch (e) {}
    return true;
  }

  var FONT = /(^|\s)dmgf-/;
  var NUM_BASE = 26, DOT_SIZE = 21, DOT_OFF = { poison: [34, 12], bleed: [-34, 12], burn: [0, 30] };
  function paint(r, ele, big) {
    var k = kindOf(ele), keepCrit = (big === 'crit' || big === 'heavy') && (!critOn() || k === 'normal');   
    r.classList.add('dmgc');
    if (!FONT.test(document.body.className)) r.classList.add('dmgc-cl');   
    if (keepCrit) return;   
    r.classList.add('dmgk-' + k);
    r.style.color = COL[k];
    if (DOT[k] && !big && (parseFloat(r.style.fontSize) || 0) === NUM_BASE) r.style.fontSize = DOT_SIZE + 'px';
    
    var off = DOT_OFF[k] || (k === 'true' && split.recent() ? [-30, 0] : null);
    if (off) {
      var nx = (parseFloat(r.style.left) || 0) + off[0];
      r.style.left = nx + 'px'; r.style.top = ((parseFloat(r.style.top) || 0) + off[1]) + 'px';
      r.style.setProperty('--vfx-anchor-x', nx + 'px');
    }
  }
  function hookNumber() {
    if (done._vfxNumber) return true;
    if (typeof W._vfxNumber !== 'function') return false;
    done._vfxNumber = true;
    if (W._vfxNumber._afkDmgc) return true;
    var o = W._vfxNumber;
    var nw = function (x, y, dmg, ele, big) {
      var r = o.apply(this, arguments);
      if (!r || ele === 'shield' || ele === 'miss' || !on()) return r;
      try { paint(r, ele, big); } catch (e) {}
      return r;
    };
    nw._afkDmgc = true;
    if (o._afkDmgf) nw._afkDmgf = true;   
    W._vfxNumber = nw;
    try { (0, eval)('_vfxNumber = window._vfxNumber'); } catch (e) {}
    return true;
  }

  
  function css() {
    if (document.getElementById('afk-dmgcolor-css')) return;
    var s = document.createElement('style'); s.id = 'afk-dmgcolor-css';
    var t = ''
      
      + '#vfx-layer .vfx-dmg.dmgc.vfx-critical .vfx-dmg-tag,.dmgf-pv .vfx-dmg.dmgc.vfx-critical .vfx-dmg-tag{color:#ff3b30!important;-webkit-text-fill-color:#ff3b30!important}'
      + '#vfx-layer .vfx-dmg.dmgc.vfx-heavy .vfx-dmg-tag,.dmgf-pv .vfx-dmg.dmgc.vfx-heavy .vfx-dmg-tag{color:#ffd54f!important;-webkit-text-fill-color:#ffd54f!important}'
      
      + '.vfx-dmg.dmgc-cl.vfx-critical[class*="dmgk-"]{text-shadow:0 1px 0 #260403,0 3px 3px rgba(0,0,0,.96),0 0 6px rgba(255,59,48,.95),0 0 12px rgba(255,59,48,.6)}'
      + '.vfx-dmg.dmgc-cl.vfx-heavy[class*="dmgk-"]{text-shadow:0 1px 0 #241600,0 3px 3px rgba(0,0,0,.96),0 0 6px rgba(255,213,79,.9),0 0 12px rgba(255,213,79,.5)}'
      
      + '.vfx-dmg.dmgc-cl.dmgk-poison:not(.vfx-crit),.vfx-dmg.dmgc-cl.dmgk-bleed:not(.vfx-crit){text-shadow:0 1px 0 #000,0 2px 2px rgba(0,0,0,.94),0 0 3px rgba(255,255,255,.35)}';
    
    Object.keys(GRD).forEach(function (k) {
      t += 'body[class*="dmgf-"] #vfx-layer .vfx-dmg.dmgk-' + k + ' .vfx-dmg-ink,.dmgf-pv .vfx-dmg.dmgk-' + k + ':not(.dmgc-cl) .vfx-dmg-ink{--dmgf-ink:linear-gradient(' + GRD[k] + ')!important;background-size:auto!important;animation-name:none}';
    });
    t += '.dmgc-pv{height:46px!important;gap:10px!important;margin-top:4px;flex-wrap:nowrap}'
      + '.dmgc-pv .vfx-dmg{display:flex;flex-direction:column;align-items:center}'
      + '.dmgc-pv .dmgc-lb{display:block;font:700 10px/1.1 "Microsoft JhengHei",sans-serif;color:#cbd5e1;-webkit-text-fill-color:#cbd5e1;-webkit-text-stroke:0;text-shadow:none;margin-top:2px;letter-spacing:0}'
      + '.dmgc-pv .dmgc-lb::before,.dmgc-pv .dmgc-lb::after{content:none!important}'
      + '.dmgc-legend{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;margin:2px 0 4px}.dmgc-legend b{font-weight:800;-webkit-text-stroke:.4px #000;text-shadow:0 1px 1px #000}';
    s.textContent = t; (document.head || document.documentElement).appendChild(s);
  }

  
  var SAMPLE = ['fire', 'water', 'wind', 'earth', 'magic', 'true', 'poison', 'bleed'];
  var SAMPLE_N = { fire: '1820', water: '1764', wind: '1693', earth: '1911', magic: '2350', 'true': '530', poison: '412', bleed: '388' };
  function ink(t) { return '<i class="vfx-dmg-glow">' + t + '</i><span class="vfx-dmg-ink">' + t + '</span>'; }
  function strip(fontCls) {
    var h = '<div class="dmgf-pv dmgc-pv' + (fontCls ? ' ' + fontCls : '') + '">';
    SAMPLE.forEach(function (k) {
      h += '<div class="vfx-dmg dmgc' + (fontCls ? '' : ' dmgc-cl') + ' dmgk-' + k + '" style="font-size:' + (DOT[k] ? 15 : 17) + 'px;color:' + COL[k] + '">' + ink(SAMPLE_N[k]) + '<span class="dmgc-lb">' + NAME[k] + '</span></div>';
    });
    return h + '</div>';
  }
  function decorateShop(div) {
    if (!div || !on()) return;
    var cards = div.querySelectorAll('.dmgf-card');
    if (!cards.length) return;
    css();
    Array.prototype.forEach.call(cards, function (c) {
      if (c.querySelector('.dmgc-pv')) return;
      var pv = c.querySelector('.dmgf-pv'); if (!pv) return;
      var f = Array.prototype.filter.call(pv.classList, function (x) { return /^dmgf-(?!pv$)/.test(x); })[0] || '';
      pv.insertAdjacentHTML('afterend', strip(f));
      if (!critOn()) return;
      
      Array.prototype.forEach.call(pv.querySelectorAll('.vfx-dmg'), function (n) {
        n.classList.add('dmgc'); if (!f) n.classList.add('dmgc-cl');
        if (!n.classList.contains('vfx-crit')) return;
        var m = /dmgf-e-(fire|water|wind|earth|magic)/.exec(n.className), k = m ? m[1] : 'normal';
        n.classList.add('dmgk-' + k); n.style.color = COL[k];
      });
    });
    var shop = div.querySelector('.dmgf-shop');
    if (shop && !shop.querySelector('.dmgc-legend')) {
      var lg = document.createElement('div'); lg.className = 'dmgc-legend';
      lg.innerHTML = '<span style="color:#e9d5ff">\u50b7\u5bb3\u984f\u8272\uff1a</span>' + ['normal', 'true', 'fire', 'water', 'wind', 'earth', 'magic', 'poison', 'bleed'].map(function (k) { return '<b style="color:' + COL[k] + '">' + NAME[k] + '</b>'; }).join('')
        + '<span style="color:#ff3b30;font-weight:800">\u7206\u64ca</span><span style="color:#ffd54f;font-weight:800">\u91cd\u64ca</span>';
      var top = shop.querySelector('.dmgf-msg'); if (top) top.parentNode.insertBefore(lg, top); else shop.insertBefore(lg, shop.firstChild);
    }
  }
  function hookMarket() {
    if (done.market) return true;
    if (typeof W.pandoraRenderMarket !== 'function') return false;
    if (W.pandoraRenderMarket._afkDmgc) return (done.market = true);
    if (!W.pandoraRenderMarket._afkDmgf && W.__afkDmgFont && W.__afkDmgFont.on && W.__afkDmgFont.on()) return false;   
    var o = W.pandoraRenderMarket;
    var nw = function (div) { var r = o.apply(this, arguments); try { decorateShop(div); } catch (e) {} return r; };
    nw._afkDmgc = true; nw._afkDmgf = o._afkDmgf;
    done.market = true;
    W.pandoraRenderMarket = nw;
    try { (0, eval)('pandoraRenderMarket = window.pandoraRenderMarket'); } catch (e) {}
    return true;
  }

  W.__afkDmgColor = { COL: COL, GRD: GRD, NAME: NAME, kindOf: kindOf, on: on, critOn: critOn, strip: strip };
  var tries = 0;
  (function boot() {
    var a = wrap('_vfxQueueDmg', false), b = wrap('vfxKill', true), c = hookNumber(), d = hookMarket();
    if (a && b && c) css();
    if (!(a && b && c && d) && ++tries < 120) setTimeout(boot, 500);
  })();
})();

}catch(e){try{console.error("[pack] afk-dmgcolor.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'guardmats', name: '\u56db\u9f8d\u773c\u6dda\u6539\u5728\u56db\u9f8d\u526f\u672c\u6389', group: '\u904a\u6232\u5167\u5bb9', seal: true,
    desc: '\u5730\uff0f\u706b\uff0f\u6c34\uff0f\u98a8\u9f8d\u4e4b\u6e34\u671b\u7684\u773c\u6dda\u53ea\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u526f\u672c\uff0c\u7531\u5c0f\u602a\u6389\u843d' });
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var on = function () { var p = P(); return (!T || T.enabled('guardmats')) && !(p && p.classicMode); };
  var TEAR = { earth: 'ttmi_9636', fire: 'ttmi_9637', water: 'ttmi_9638', wind: 'ttmi_9639' }, RATE = 0.55;
  var ALL = {}; Object.keys(TEAR).forEach(function (k) { ALL[TEAR[k]] = 1; });
  var eleOf = function (mp) { mp = String(mp || ''); if (/^antharas_/.test(mp)) return 'earth'; if (/^cr_fafurion_/.test(mp)) return 'water'; if (/^cr_valakas_/.test(mp)) return 'fire'; if (/^cr_lindvior_/.test(mp)) return 'wind'; return null; };
  var dreamOn = function (p) { return !!(p && !p.classicMode && p.sherineDream && p.sherineMad); };
  
  var prevDF = W.__afkDropListFilter;
  W.__afkDropListFilter = function (mob, list) {
    if (typeof prevDF === 'function') list = prevDF(mob, list) || list;
    try { if (!on() || !list || !list.length || !list.some(function (x) { return x && ALL[x[0]]; })) return list; return list.filter(function (x) { return !(x && ALL[x[0]]); }); } catch (e) { return list; }
  };
  
  var prevSkip = W.__afkBountySkip;
  W.__afkBountySkip = function (id) { try { if (typeof prevSkip === 'function' && prevSkip(id)) return true; } catch (e) {} return on() && !!ALL[id]; };
  
  if (typeof W.killMob === 'function') {
    var oKill = W.killMob;
    W.killMob = function (idx) {
      var m = (typeof mapState !== 'undefined' && mapState.mobs) ? mapState.mobs[idx] : null;
      var r = oKill.apply(this, arguments);
      try {
        var p = P();
        if (m && m._dead && !m._gmTear && on() && p && !m.boss && !m._train && !m.siegeEnemy && !m.trollPlayer && dreamOn(p)) {
          m._gmTear = true;
          var ele = eleOf(mapState.current);
          if (ele && Math.random() < RATE) gainItem(TEAR[ele], 1, true, true);
        }
      } catch (e) {}
      return r;
    };
    try { (0, eval)('killMob = window.killMob'); } catch (e) {}
  }
  
  var note = function () { try { Object.keys(TEAR).forEach(function (k) { var d = DB.items[TEAR[k]]; if (d && String(d.d || '').indexOf('\u56db\u9f8d\u526f\u672c') < 0) d.d = String(d.d || '') + '\uff08\u5e2d\u7433\u5922\u57df\u93e1\u7684\u56db\u9f8d\u526f\u672c\uff0c\u5c0f\u602a\u6389\u843d\uff09'; }); } catch (e) {} };
  if (on()) { note(); W.addEventListener('load', note); }
  W.__afkGuardMats = { TEAR: TEAR, RATE: RATE, on: on, eleOf: eleOf };
})();

}catch(e){try{console.error("[pack] afk-guardmats.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'pettank', name: '\u5bf5\u7269\u9811\u5f37\u62b5\u6297', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u51fa\u6230\u5bf5\u7269\u66ff\u968a\u4f0d\u5176\u4ed6\u4eba\u627f\u53d7\u602a\u7269\u50b7\u5bb3\u7684 10%\uff08AC \u2212800\u3001\u9b54\u9632 800 \u4ee5\u4e0a\uff1a20%\uff0c\u627f\u53d7\u7684\u90a3\u4efd\u5148\u6e1b 200\uff09\uff1b\u5bf5\u7269 HP \u4f4e\u65bc 30% \u5c31\u505c\u6b62' });
  if (typeof W.petsOutList !== 'function' || typeof W.petDerive !== 'function') { console.warn('[AFK-pettank] \u627e\u4e0d\u5230\u5bf5\u7269\u7cfb\u7d71\uff0c\u7565\u904e'); return; }
  var CFG = { pct: 0.10, pctHi: 0.20, cut: 200, ac: -800, mr: 800, stop: 0.30, logEvery: 100 };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { return (typeof state !== 'undefined' && state && Number(state.ticks)) || 0; };
  var on = function () { var p = P(); return !!(p && !p.classicMode && (!T || T.enabled('pettank'))); };
  var num = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
  var mhpOf = function (pt) { return Math.max(1, typeof W.petMhpEff === 'function' ? num(W.petMhpEff(pt)) : num(pt.mhp)); };
  var stats = { moved: 0, taken: 0, hits: 0, downs: 0 };
  var win = { taken: 0, saved: 0, at: 0 };

  
  var pickCache = { t: -1, n: -1, v: null };
  var eligible = function (pt) { return !!(pt && !pt._downed && num(pt.hp) > 0 && num(pt.hp) >= mhpOf(pt) * CFG.stop); };
  var pick = function () {
    var t = tk(), outs = W.petsOutList() || [];
    if (pickCache.t === t && pickCache.n === outs.length) {
      var c = pickCache.v;
      return (c && eligible(c.pet) && outs.indexOf(c.pet) >= 0) ? c : null;   
    }
    var best = null;
    for (var i = 0; i < outs.length; i++) {
      var pt = outs[i]; if (!eligible(pt)) continue;
      var d = null; try { d = W.petDerive(pt); } catch (e) {}
      if (!d) continue;
      var hi = num(d.ac) <= CFG.ac && num(d.mr) >= CFG.mr, hp = num(pt.hp), mh = mhpOf(pt);
      if (!best || (hi && !best.hi) || (hi === best.hi && (hp > best.hp || (hp === best.hp && mh > best.mh)))) best = { pet: pt, d: d, hi: hi, hp: hp, mh: mh };
    }
    pickCache = { t: t, n: outs.length, v: best };
    return best;
  };

  
  var petTake = function (c, load, kind, mob) {
    var pt = c.pet, d = c.d, v;
    var mult = (typeof W.teamDmgReduceMult === 'function' ? W.teamDmgReduceMult(true) : 1)
      * (typeof W.petMasteryTakenMult === 'function' ? W.petMasteryTakenMult() : 1)
      * (typeof W.petArmorDmgReduceMult === 'function' ? W.petArmorDmgReduceMult(pt) : 1);
    var harden = typeof W.petHardenDr === 'function' ? num(W.petHardenDr(pt)) : 0;
    var rift = typeof W.riftDamageMult === 'function' ? num(W.riftDamageMult()) || 1 : 1;
    if (kind === 'phys') {   
      v = load - num(d.dr) - (typeof W.petRandomPhysicalDr === 'function' ? num(W.petRandomPhysicalDr(pt, d)) : 0) - harden;
      v = Math.floor(Math.max(1, v) * mult);
      if (mob && typeof W.ironGuardTauntWeakensAttack === 'function' && W.ironGuardTauntWeakensAttack(mob)) v = Math.floor(v * 0.9);
      v = Math.max(1, Math.floor(v * rift));
    } else if (kind === 'magic' || kind === 'fixed') {   
      var sh = mob ? (mob._sherine ? (mob._sherineMad ? 3 : 2) : 1) * (mob._grace ? 2 : 1) : 1;
      v = kind === 'fixed' ? load : Math.floor(load * (typeof W.mrMult === 'function' ? W.mrMult(num(d.mr)) : 1)) - num(d.dr) - harden;
      v = Math.max(1, Math.floor(Math.max(1, v * sh) * mult));
      v = Math.max(1, Math.floor(v * rift));
    } else v = Math.floor(load);   
    if (typeof W.petDevotionGuardOn === 'function' && W.petDevotionGuardOn(pt)) v = 0;
    return Math.max(0, Math.floor(v));
  };
  var hitPet = function (c, got) {
    var pt = c.pet;
    pt.hp = num(pt.hp) - got;
    if (pt.hp <= 0) { stats.downs++; if (typeof W._petDown === 'function') W._petDown(pt, '\u9811\u5f37\u62b5\u6297'); else { pt.hp = 0; pt._downed = true; pt._reviveCd = 50; } }
    if (typeof W.petMarkDirty === 'function') W.petMarkDirty();
  };

  
  var busy = 0;
  var take = function (t, raw, kind, mob) {
    if (busy || !(raw > 0) || !t || !on()) return 1;
    var c = pick(); if (!c || c.pet === t) return 1;
    var pct = (c.hi ? CFG.pctHi : CFG.pct) + (W.__afkPetTankAdd ? Math.max(0, Number(W.__afkPetTankAdd(c.pet)) || 0) : 0), share = raw * pct;    
    var load = c.hi ? Math.max(0, share - CFG.cut) : share, got = 0;
    busy++;
    try { if (load > 0) { got = petTake(c, load, kind, mob); if (got > 0) hitPet(c, got); } }
    catch (e) { console.warn('[AFK-pettank] take', e); }
    finally { busy--; }
    stats.moved += share; stats.taken += got; stats.hits++;
    win.saved += share; win.taken += got;
    return 1 - pct;
  };

  
  var flush = function () {
    var t = tk();
    if (t - win.at < CFG.logEvery) return;
    win.at = t;
    if (!(win.saved > 0)) return;
    if (!(typeof state !== 'undefined' && state && state.ff) && typeof W.logCombat === 'function') {
      var c = pickCache.v, nm = c && c.pet ? c.pet.form : '\u5bf5\u7269';
      try { W.logCombat('<span class="font-bold" style="color:#fbbf24">\u3010\u9811\u5f37\u62b5\u6297\u3011</span>\u5bf5\u7269 ' + nm + ' \u9019 10 \u79d2\u66ff\u968a\u4f0d\u5206\u64d4\u4e86 ' + Math.round(win.saved) + ' \u9ede\u50b7\u5bb3\uff0c\u81ea\u5df1\u53d7\u5230 ' + win.taken + ' \u9ede\u3002', 'player-special'); } catch (e) {}
    }
    win.saved = 0; win.taken = 0;
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { if (win.saved > 0 || tk() - win.at >= CFG.logEvery) flush(); } catch (e) {} return r; };
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  }

  var isParty = function (a) { var p = P(); return !!(p && a && (a === p || (p.allies || []).indexOf(a) >= 0)); };
  var isMob = function (m) { return !!(m && typeof m === 'object' && m.curHp != null && !isParty(m)); };

  
  W.__afkPetTankRaw = function (t, raw, mob, kind) {
    try { return isMob(mob) ? take(t, num(raw), kind === 'phys' || kind === 'magic' || kind === 'fixed' ? kind : 'phys', mob) : 1; } catch (e) { return 1; }
  };
  
  var split = function (t, dmg) {
    if (!(dmg > 0)) return dmg;
    var m = take(t, dmg, 'true', null);
    return m === 1 ? dmg : Math.max(0, Math.floor(dmg * m));
  };
  
  var hookLore = function () {
    var L = W.__afkLore, B = L && L.boss; if (!B || typeof B.hurt !== 'function' || B.hurt.__afkPetTank) return;
    var o = B.hurt;
    B.hurt = function (t, dmg) {
      if (!(dmg > 0) || !isParty(t)) return o.apply(this, arguments);
      var a = Array.prototype.slice.call(arguments);
      a[1] = split(t, dmg);
      if (!(a[1] > 0)) return 0;
      return o.apply(this, a);
    };
    B.hurt.__afkPetTank = true;
  };
  if (document.readyState === 'complete') hookLore(); else W.addEventListener('load', hookLore);
  hookLore();

  W.__afkPetTank = {
    CFG: CFG, stats: stats, pick: pick, on: on,
    split: function (t, dmg) { try { return isParty(t) ? split(t, dmg) : dmg; } catch (e) { return dmg; } },
    
    noTank: function (fn) { busy++; try { return fn(); } finally { busy--; } },
    _petTake: petTake,
    _reset: function () { pickCache = { t: -1, n: -1, v: null }; stats.moved = stats.taken = stats.hits = stats.downs = 0; win.saved = win.taken = 0; }
  };
  console.log('[AFK-pettank] \u5df2\u555f\u7528\uff1a\u5bf5\u7269\u9811\u5f37\u62b5\u6297');
})();

}catch(e){try{console.error("[pack] afk-pettank.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
