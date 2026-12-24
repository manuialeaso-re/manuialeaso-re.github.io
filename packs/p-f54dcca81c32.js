 
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'intdmg', name: '\u50b7\u5bb3\u8207 HP \u53d6\u6574\u6578', group: '\u7cfb\u7d71\u8207\u5176\u4ed6',
    desc: '\u50b7\u5bb3\u3001HP \u4e00\u5f8b\u6574\u6578\uff0c\u4e0d\u518d\u51fa\u73fe\u5e36\u5c0f\u6578\u7684\u50b7\u5bb3\u6578\u5b57' });
  var on = function () { return !T || T.enabled('intdmg'); };
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };

  
  var whole = function (v) { v = Number(v); if (!isFinite(v) || !(v > 0)) return 0; return Math.floor(v); };
  
  var last = new WeakMap();
  var fixHp = function (o, key) {
    if (!o || typeof o !== 'object') return;
    var v = o[key]; if (typeof v !== 'number') return;
    var g = last.get(o);
    if (!isFinite(v)) {
      var b = g && g[key];
      o[key] = (typeof b === 'number' && isFinite(b)) ? b : 0;
      try { console.warn('[AFK-intdmg] ' + key + ' \u4e0d\u662f\u6709\u9650\u6578\u5b57\uff08' + v + '\uff09\uff0c\u5df2\u9084\u539f\u70ba ' + o[key]); } catch (e) {}
      return;
    }
    if (v !== Math.floor(v)) { var r = Math.round(v); v = Math.abs(v - r) < 1e-6 ? r : (v > 0 ? Math.ceil(v) : Math.floor(v)); o[key] = v; }
    if (!g) { g = {}; last.set(o, g); }
    g[key] = v;
  };
  W.__afkFixHp = fixHp;
  var fixMobs = function () { var ms = (typeof mapState !== 'undefined' && mapState && mapState.mobs) || []; for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m) { fixHp(m, 'curHp'); fixHp(m, 'hp'); } } };
  var each = function (list, key) { if (list && list.length) for (var i = 0; i < list.length; i++) fixHp(list[i], key); };
  var n = 0;
  var sweep = function () {
    fixMobs();
    var p = P(); if (!p) return;
    fixHp(p, 'hp');
    each(p.allies, 'curHp');
    each(p.summonsV2, 'hp');
    each(p.guardsV2, 'hp');
    if ((++n % 10) === 0 && typeof W.petsOutList === 'function') { try { each(W.petsOutList(), 'hp'); } catch (e) {} }
  };
  W.__afkIntSweep = sweep;

  
  
  
  
  
  var mkInt = function (o) {
    if (typeof o !== 'function' || o.__afkInt) return o;
    var f = function () { var v = o.apply(this, arguments); return on() ? whole(v) : v; };
    try { Object.keys(o).forEach(function (k) { f[k] = o[k]; }); } catch (e) {}
    f.__afkInt = true;
    return f;
  };
  var wrapDamage = function () {
    var C = W.AFK_CARD_COMBAT; if (!C || typeof C.damage !== 'function') return;
    var d = Object.getOwnPropertyDescriptor(C, 'damage');
    if (d && d.get && d.get.__afkInt) return;
    var cur = mkInt(C.damage);
    var get = function () { return cur; }; get.__afkInt = true;
    try { Object.defineProperty(C, 'damage', { configurable: true, enumerable: true, get: get, set: function (v) { cur = mkInt(v); } }); }
    catch (e) { try { if (!C.damage.__afkInt) C.damage = cur; } catch (e2) {} }
  };

  
  var wrapTick = function () {
    if (typeof W.tick !== 'function' || W.tick.__afkInt) return;
    var o = W.tick;
    var f = function () { var r = o.apply(this, arguments); try { if (on()) { wrapDamage(); sweep(); } } catch (e) {} return r; };
    f.__afkInt = true; W.tick = f;
    try { (0, eval)('tick = window.tick'); } catch (e) {}
  };

  
  var FLAT = ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraDmg', 'extraHit', 'extraMp', 'dmgBonus', 'hit', 'dr', 'mr', 'hpR', 'mpR', 'str', 'dex', 'con', 'int', 'wis', 'cha'];
  var wrapRecompute = function () {
    if (typeof W.recomputeStats !== 'function' || W.recomputeStats.__afkInt) return;
    var o = W.recomputeStats;
    var f = function () {
      var r = o.apply(this, arguments);
      try {
        var p = (typeof player !== 'undefined') ? player : null;
        if (on() && p && typeof p === 'object') {
          if (typeof p.mhp === 'number' && isFinite(p.mhp)) p.mhp = Math.max(1, Math.floor(p.mhp));
          if (typeof p.mmp === 'number' && isFinite(p.mmp)) p.mmp = Math.max(0, Math.floor(p.mmp));
          if (typeof p.hp === 'number' && p.hp > p.mhp) p.hp = p.mhp;
          if (typeof p.mp === 'number' && p.mp > p.mmp) p.mp = p.mmp;
          if (typeof p.curHp === 'number' && p.curHp > p.mhp) p.curHp = p.mhp;
          
          var dd = p.d; if (dd && typeof dd === 'object') FLAT.forEach(function (k) { var v = dd[k]; if (typeof v === 'number' && isFinite(v) && v !== Math.round(v)) dd[k] = Math.round(v); });
        }
      } catch (e) {}
      return r;
    };
    f.__afkInt = true; W.recomputeStats = f;
    try { (0, eval)('recomputeStats = window.recomputeStats'); } catch (e) {}
  };

  
  var wrapVfx = function () {
    if (typeof W._vfxQueueDmg === 'function' && !W._vfxQueueDmg.__afkInt) {
      var oq = W._vfxQueueDmg;
      var fq = function (m) { try { if (on() && m) { fixHp(m, 'curHp'); fixHp(m, '_vfxHp'); } } catch (e) {} return oq.apply(this, arguments); };
      fq.__afkInt = true; W._vfxQueueDmg = fq;
      try { (0, eval)('_vfxQueueDmg = window._vfxQueueDmg'); } catch (e) {}
    }
    if (typeof W._vfxNumber === 'function' && !W._vfxNumber.__afkInt) {
      var on2 = W._vfxNumber;
      var fn = function (x, y, dmg) {
        if (on() && typeof dmg === 'number') { dmg = whole(dmg); if (!dmg) return; arguments[2] = dmg; }
        return on2.apply(this, arguments);
      };
      fn.__afkInt = true; W._vfxNumber = fn;
      try { (0, eval)('_vfxNumber = window._vfxNumber'); } catch (e) {}
    }
  };

  var install = function () { wrapDamage(); wrapTick(); wrapRecompute(); wrapVfx(); };
  install();
  
  W.addEventListener('load', function () { setTimeout(function () { install(); }, 0); });
})();

}catch(e){try{console.error("[pack] afk-intdmg.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory();
 else{
  const api=root.LineageDollPolicy=factory();
  api.install({items:DB.items,ttmi:root.AFK_TTMI_ITEMS,dropcut:root.__afkDropCut,
   drops:[typeof MOB_DROPS==='undefined'?null:MOB_DROPS,typeof DARK_WEAPON_DROPS==='undefined'?null:DARK_WEAPON_DROPS,typeof DARK_CRYSTAL_DROPS==='undefined'?null:DARK_CRYSTAL_DROPS,typeof DRAGON_DROPS==='undefined'?null:DRAGON_DROPS,typeof WARRIOR_DROPS==='undefined'?null:WARRIOR_DROPS,typeof MEM_DROPS==='undefined'?null:MEM_DROPS],
   recipes:typeof CRAFT_RECIPES==='undefined'?null:CRAFT_RECIPES,shops:typeof SHOP_LISTS==='undefined'?null:SHOP_LISTS,
   catalogs:[{groups:typeof MISC_CAT_ITEMS==='undefined'?null:MISC_CAT_ITEMS,index:typeof MISC_ITEM_CAT==='undefined'?null:MISC_ITEM_CAT},{groups:typeof EQUIP_CAT_ITEMS==='undefined'?null:EQUIP_CAT_ITEMS,index:typeof EQUIP_ITEM_CAT==='undefined'?null:EQUIP_ITEM_CAT}],
   obtainable:typeof OBTAINABLE_MISC==='undefined'?null:OBTAINABLE_MISC});
 }
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const retired=Object.freeze(['ttmi_12520','ttmi_12521','ttmi_14336','ttmi_14337','ttmi_14340','ttmi_14341','ttmi_14535']);
 const snow=Object.freeze(['ttmi_10574','ttmi_10575','ttmi_10576','ttmi_10578']);
 const canonical='doll_\u96ea\u4eba';
 const idOf=x=>Array.isArray(x)?x[0]:x&&typeof x==='object'?x.id:x;
 function strip(table,set){
  if(!table)return;
  for(const rows of Object.values(table))if(Array.isArray(rows))for(let i=rows.length-1;i>=0;i--)if(set[idOf(rows[i])])rows.splice(i,1);
 }
 function install(env){
  const items=env.items,base=items&&items[canonical];
  if(!base)throw Error('\u7f3a\u5c11\u539f\u7248\u96ea\u4eba\u5a03\u5a03\u5b9a\u7fa9\uff0c\u672a\u57f7\u884c\u5a03\u5a03\u5408\u4f75\u3002');
  const set=Object.fromEntries([...retired,...snow].map(id=>[id,true]));
  if(env.ttmi&&typeof env.ttmi.purge==='function')env.ttmi.purge(set);
  if(env.dropcut&&env.dropcut.DEL)Object.assign(env.dropcut.DEL,set);
  for(const table of env.drops||[])strip(table,set);
  strip(env.shops,set);
  if(env.recipes)for(const list of Object.values(env.recipes))if(Array.isArray(list))for(let i=list.length-1;i>=0;i--){const r=list[i];if(r&&(set[r.result]||(r.req||[]).some(q=>q&&set[q.id])))list.splice(i,1);}
  for(const cat of env.catalogs||[]){strip(cat.groups,set);if(cat.index)for(const id of Object.keys(set))delete cat.index[id];}
  if(env.obtainable)for(const id of Object.keys(set))delete env.obtainable[id];
  for(const id of retired){
   const d=items[id];if(!d)continue;
   Object.assign(d,{afkDeleted:true,ttmiEvent:true,ttmiRetired:true,ttmiCurated:false,gachaWeight:0});
   if(!d.mergedDollRetired){d.d=String(d.d||'')+'\n\u6b64\u5a03\u5a03\u5df2\u4e0b\u67b6\uff0c\u4e0d\u518d\u53d6\u5f97\uff1b\u820a\u5b58\u6a94\u6301\u6709\u54c1\u4fdd\u7559\u3002';d.mergedDollRetired=true;}
   Object.defineProperty(items,id,{value:d,writable:true,configurable:true,enumerable:false});
  }
  for(const id of snow){
   
   const d=Object.assign({},base,{n:'\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba',dollImg:'\u9b54\u6cd5\u5a03\u5a03\uff1a\u96ea\u4eba',ttmiMergedInto:canonical,afkDeleted:true,ttmiEvent:true,ttmiRetired:true,ttmiCurated:false,gachaWeight:0});
   Object.defineProperty(items,id,{value:d,writable:true,configurable:true,enumerable:false});
   if(env.ttmi&&env.ttmi.sourceIds)env.ttmi.sourceIds[Number(id.slice(5))]=canonical;
  }
  return {retired:retired.slice(),aliases:snow.slice(),canonical};
 }
 return Object.freeze({install,retired,snow,canonical});
});

}catch(e){try{console.error("[pack] merged/doll-policy.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
/* Generated from pinned game js/00-data.js; LZ-String copyright Pieroxy, MIT.
 * Run node scripts/merged/generate-codec.cjs after reviewing any upstream codec change. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.LineageLegacyCodec=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){'use strict';
var LZString = (function () {
  var f = String.fromCharCode;
  var LZString = {
    compressToUTF16: function (input) { if (input == null) return ""; return LZString._compress(input, 15, function (a) { return f(a + 32); }) + " "; },
    decompressFromUTF16: function (compressed) { if (compressed == null) return ""; if (compressed == "") return null; return LZString._decompress(compressed.length, 16384, function (index) { return compressed.charCodeAt(index) - 32; }); },
    _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
      if (uncompressed == null) return "";
      var i, value, context_dictionary = {}, context_dictionaryToCreate = {}, context_c = "", context_wc = "", context_w = "", context_enlargeIn = 2, context_dictSize = 3, context_numBits = 2, context_data = [], context_data_val = 0, context_data_position = 0, ii;
      for (ii = 0; ii < uncompressed.length; ii += 1) {
        context_c = uncompressed.charAt(ii);
        if (!Object.prototype.hasOwnProperty.call(context_dictionary, context_c)) { context_dictionary[context_c] = context_dictSize++; context_dictionaryToCreate[context_c] = true; }
        context_wc = context_w + context_c;
        if (Object.prototype.hasOwnProperty.call(context_dictionary, context_wc)) { context_w = context_wc; } else {
          if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
            if (context_w.charCodeAt(0) < 256) {
              for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 8; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
            } else {
              value = 1;
              for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1) | value; if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = 0; }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 16; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
            }
            context_enlargeIn--; if (context_enlargeIn == 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
            delete context_dictionaryToCreate[context_w];
          } else {
            value = context_dictionary[context_w];
            for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
          }
          context_enlargeIn--; if (context_enlargeIn == 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
          context_dictionary[context_wc] = context_dictSize++; context_w = String(context_c);
        }
      }
      if (context_w !== "") {
        if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
          if (context_w.charCodeAt(0) < 256) {
            for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } }
            value = context_w.charCodeAt(0);
            for (i = 0; i < 8; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
          } else {
            value = 1;
            for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1) | value; if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = 0; }
            value = context_w.charCodeAt(0);
            for (i = 0; i < 16; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
          }
          context_enlargeIn--; if (context_enlargeIn == 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
          delete context_dictionaryToCreate[context_w];
        } else {
          value = context_dictionary[context_w];
          for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
        }
        context_enlargeIn--; if (context_enlargeIn == 0) { context_enlargeIn = Math.pow(2, context_numBits); context_numBits++; }
      }
      value = 2;
      for (i = 0; i < context_numBits; i++) { context_data_val = (context_data_val << 1) | (value & 1); if (context_data_position == bitsPerChar - 1) { context_data_position = 0; context_data.push(getCharFromInt(context_data_val)); context_data_val = 0; } else { context_data_position++; } value = value >> 1; }
      while (true) { context_data_val = (context_data_val << 1); if (context_data_position == bitsPerChar - 1) { context_data.push(getCharFromInt(context_data_val)); break; } else context_data_position++; }
      return context_data.join('');
    },
    _decompress: function (length, resetValue, getNextValue) {
      var decodedSize = 1; var dictionary = [], next, enlargeIn = 4, dictSize = 4, numBits = 3, entry = "", result = [], i, w, bits, resb, maxpower, power, c, data = { val: getNextValue(0), position: resetValue, index: 1 };
      for (i = 0; i < 3; i += 1) { dictionary[i] = i; }
      bits = 0; maxpower = Math.pow(2, 2); power = 1;
      while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; }
      switch (next = bits) {
        case 0: bits = 0; maxpower = Math.pow(2, 8); power = 1; while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; } c = f(bits); break;
        case 1: bits = 0; maxpower = Math.pow(2, 16); power = 1; while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; } c = f(bits); break;
        case 2: return "";
      }
      dictionary[3] = c; w = c; result.push(c);
      while (true) {
        if (data.index > length) { return ""; }
        bits = 0; maxpower = Math.pow(2, numBits); power = 1;
        while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; }
        switch (c = bits) {
          case 0: bits = 0; maxpower = Math.pow(2, 8); power = 1; while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; } dictionary[dictSize++] = f(bits); c = dictSize - 1; enlargeIn--; break;
          case 1: bits = 0; maxpower = Math.pow(2, 16); power = 1; while (power != maxpower) { resb = data.val & data.position; data.position >>= 1; if (data.position == 0) { data.position = resetValue; data.val = getNextValue(data.index++); } bits |= (resb > 0 ? 1 : 0) * power; power <<= 1; } dictionary[dictSize++] = f(bits); c = dictSize - 1; enlargeIn--; break;
          case 2: return result.join('');
        }
        if (enlargeIn == 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
        if (dictionary[c]) { entry = dictionary[c]; } else { if (c === dictSize) { entry = w + w.charAt(0); } else { return null; } }
        decodedSize += entry.length; if (decodedSize > 32 * 1024 * 1024 || dictSize > 600000) throw new Error("Decoded save limit"); result.push(entry);
        dictionary[dictSize++] = w + entry.charAt(0); enlargeIn--; w = entry;
        if (enlargeIn == 0) { enlargeIn = Math.pow(2, numBits); numBits++; }
      }
    }
  };
  return LZString;
})();

function _seedHash(str) {
  str = String(str); let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

const _SAVE_SALT = 'fb5#9c3a7e1d-save-integrity-salt-do-not-edit#a1b2c3';
function _signSave(s) {
  let a = _seedHash(_SAVE_SALT + '::' + s);
  let b = _seedHash(s + '::' + _SAVE_SALT + '::' + a);
  return (a >>> 0).toString(36) + '.' + (b >>> 0).toString(36) + '.' + (s.length).toString(36);
}
function _saveWrapPortable(payloadStr) {
  payloadStr = String(payloadStr);
  return 'SIG1:' + _signSave(payloadStr) + ':' + payloadStr;
}

return Object.freeze({compress:LZString.compressToUTF16,decompress:LZString.decompressFromUTF16,sign:_signSave,wrap:_saveWrapPortable,seedHash:_seedHash});
});

}catch(e){try{console.error("[pack] merged/legacy-codec.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory(require('./legacy-codec.js'));
 else root.LineageSaveBridge=factory(root.LineageLegacyCodec);
})(typeof globalThis!=='undefined'?globalThis:this,function(codec){
 'use strict';
 
 const COLLARS=['new_item_184','new_item_185','new_item_collar_husky','new_item_238','new_collar_rabbit','new_collar_fox','new_collar_beagle','new_collar_stbernard'],DEAD=['new_item_143','new_item_142','new_fruit_rabbit','new_fruit_fox','new_fruit_beagle','new_fruit_stbernard'];
 const FORMAT='idle-lineage-full',SCHEMA=1,MAX_TEXT=32*1024*1024;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 class SaveError extends Error{constructor(code,message){super(message);this.name='SaveError';this.code=code;}}
 function fail(code,message){throw new SaveError(code,message);}
 function safeTree(value){
  let count=0;const todo=[[value,0]];
  while(todo.length){const [v,depth]=todo.pop();if(++count>600000||depth>80)fail('LIMIT','\u6a94\u6848\u5167\u5bb9\u904e\u65bc\u8907\u96dc\uff0c\u8acb\u4fdd\u7559\u539f\u6a94\u4e26\u4ea4\u7531\u958b\u767c\u8005\u6aa2\u67e5\u3002');
   if(v&&typeof v==='object')for(const key of Object.keys(v)){
    if(['__proto__','prototype','constructor'].includes(key))fail('UNSAFE_KEY','\u6a94\u6848\u542b\u6709\u4e0d\u5b89\u5168\u7684\u6b04\u4f4d\uff0c\u672a\u5beb\u5165\u4efb\u4f55\u8cc7\u6599\u3002');
    todo.push([v[key],depth+1]);
   }
  }
 }
 function parse(text){let obj;try{obj=JSON.parse(text);}catch{fail('JSON','\u6a94\u6848\u4e0d\u5b8c\u6574\u6216\u683c\u5f0f\u932f\u8aa4\uff0c\u8acb\u6539\u7528\u5148\u524d\u5099\u4efd\u3002');}safeTree(obj);return obj;}
 function decode(input){
  if(typeof input!=='string'||!input.length)fail('EMPTY','\u6a94\u6848\u662f\u7a7a\u7684\uff0c\u8acb\u91cd\u65b0\u532f\u51fa\u3002');
  if(input.length>MAX_TEXT)fail('LIMIT','\u6a94\u6848\u8d85\u904e\u53ef\u8655\u7406\u7bc4\u570d\uff0c\u8acb\u4fdd\u7559\u539f\u6a94\u4e26\u4ea4\u7531\u958b\u767c\u8005\u6aa2\u67e5\u3002');
  let text=input.replace(/^\uFEFF/,'').trimStart(),compressed=false,signed=false;
  if(text.startsWith('LZ1:')){
   compressed=true;try{text=codec.decompress(text.slice(4));}catch{fail('COMPRESSION','\u58d3\u7e2e\u8cc7\u6599\u6bc0\u640d\uff0c\u8acb\u6539\u7528\u5148\u524d\u5099\u4efd\u3002');}
   if(typeof text!=='string'||!text.length||text.length>MAX_TEXT)fail('COMPRESSION','\u7121\u6cd5\u5b8c\u6574\u89e3\u958b\u5b58\u6a94\uff0c\u8acb\u6539\u7528\u5148\u524d\u5099\u4efd\u3002');
  }
  if(text.startsWith('SIG2:'))fail('DESKTOP','\u9019\u662f\u5b89\u88dd\u7248\u5c08\u7528\u5b58\u6a94\uff0c\u8acb\u56de\u5230\u539f\u5b89\u88dd\u7248\u532f\u51fa\u6216\u9084\u539f\u3002');
  let payload=text;
  if(text.startsWith('SIG1:')){
   signed=true;const split=text.indexOf(':',5);if(split<0)fail('SIGNATURE','\u5b58\u6a94\u5b8c\u6574\u6027\u6aa2\u67e5\u5931\u6557\uff0c\u8acb\u6539\u7528\u5148\u524d\u5099\u4efd\u3002');
   payload=text.slice(split+1);const sig=text.slice(5,split);
   if(codec.sign(payload)!==sig){
    
    const candidates=[payload.replace(/[\r\n]+$/,''),payload.trimEnd()];
    const valid=candidates.find(x=>codec.sign(x)===sig);
    if(valid===undefined)fail('SIGNATURE','\u5b58\u6a94\u5b8c\u6574\u6027\u6aa2\u67e5\u5931\u6557\uff0c\u8acb\u6539\u7528\u5148\u524d\u5099\u4efd\u3002');payload=valid;
   }
  }
  const value=parse(payload);
  if(record(value)&&value.format==='idle-lineage-desktop-save')fail('DESKTOP','\u5b89\u88dd\u7248\u8cc7\u6599\u9700\u8981\u539f\u5b89\u88dd\u7248\u8655\u7406\u3002');
  
  if(!signed&&payload.indexOf('"afkPlay":{')>=0){try{const G=typeof globalThis!=='undefined'?globalThis:null;if(G&&G.__afkAcNoteTamper)G.__afkAcNoteTamper('unsignedImport','');}catch(e){}fail('SIGNATURE','\u5b58\u6a94\u5b8c\u6574\u6027\u6aa2\u67e5\u5931\u6557\uff08\u7c3d\u7ae0\u88ab\u79fb\u9664\uff09\uff0c\u8acb\u6539\u7528\u539f\u672c\u532f\u51fa\u7684\u6a94\u6848\u3002');}
  return {value,payload,signed,compressed,portable:signed?codec.wrap(payload):payload};
 }
 function validateRole(value){
  if(!record(value)||!record(value.p)||typeof value.p.cls!=='string'||!value.p.cls)fail('ROLE','\u627e\u4e0d\u5230\u5b8c\u6574\u89d2\u8272\u8cc7\u6599\u3002');
  if(!Array.isArray(value.p.inv)||!record(value.p.eq)||!record(value.ms))fail('ROLE','\u89d2\u8272\u80cc\u5305\u3001\u88dd\u5099\u6216\u5730\u5716\u8cc7\u6599\u4e0d\u5b8c\u6574\uff0c\u672a\u4fee\u6539\u5b58\u6a94\u3002');
  if(!['knight','mage','elf','dark','illusion','dragon','warrior','royal','berserker','thunder','paladin','darkknight','runeblade'].includes(value.p.cls))fail('NEW_CLASS','\u9019\u500b\u8077\u696d\u5c1a\u672a\u9a57\u8b49\uff0c\u8acb\u5148\u66f4\u65b0\u5408\u4f75\u7248\u3002');
  return value;
 }
 function inspect(input){
  const d=decode(input),v=d.value;
  if(record(v)&&v.format===FORMAT){
   if(v.schema!==SCHEMA)fail('SCHEMA','\u6b64\u5099\u4efd\u7248\u672c\u5c1a\u672a\u652f\u63f4\uff0c\u8acb\u5148\u66f4\u65b0\u5408\u4f75\u7248\u3002');
   if(!record(v.keys))fail('PACK','\u5b8c\u6574\u5099\u4efd\u7f3a\u5c11\u8cc7\u6599\u3002');
   const names=Object.keys(v.keys);
   if(!names.length||!Number.isInteger(v.keyCount)||v.keyCount!==names.length)fail('PACK','\u5099\u4efd\u9805\u76ee\u4e0d\u5b8c\u6574\uff0c\u8acb\u91cd\u65b0\u532f\u51fa\u3002');
   for(const k of names)if(typeof v.keys[k]!=='string')fail('PACK','\u5099\u4efd\u9805\u76ee\u683c\u5f0f\u4e0d\u6b63\u78ba\u3002');
   return {...d,kind:'full',keys:v.keys,roles:names.filter(k=>/^lineage_idle_save(?:_\d+)?$/.test(k))};
  }
  validateRole(v);return {...d,kind:'role',roles:[v.p.cls]};
 }
 function pack(keys){
  const out=Object.create(null);for(const k of Object.keys(keys)){if(typeof keys[k]!=='string')fail('PACK','\u5099\u4efd\u8b80\u53d6\u5931\u6557\u3002');out[k]=keys[k];}
  safeTree(out);const log=typeof window!=='undefined'&&window.LineageImportLog;return {format:FORMAT,schema:SCHEMA,...(log?log.meta(out):{}),exportedAt:new Date().toISOString(),keyCount:Object.keys(out).length,keys:out};
 }
 function itemDefinition(profile,id){
  if(own(profile.items,id))return profile.items[id];
  {const g=String(id).split('~');if(g.length===6&&g[0]==='wpn_gt_sword'&&own(profile.items,g[0])&&g.slice(1).every(x=>/^(relic_|wpn_)[a-z0-9_]+$/.test(x)&&own(profile.items,x)))return profile.items[g[0]];}   
  if(profile.derivedRelics!==1)return null;
  if(/^afk_soul_[a-z0-9_]+$/.test(id)&&own(profile.items,'mat_soulstone_shard'))return {name:'\u9748\u9b42\u77f3',type:'etc',cap:null,relic:false};   
  const p=/^((?:relic_|wpn_)[a-z0-9_]+)~r(\d{1,2})(?:~((?:relic_|wpn_)[a-z0-9_]+))?(?:~a([0-5]))?(?:~e([0-9]))?(?:~g((?:relic_|wpn_)[a-z0-9_]+))?(?:~u[0-5][0-5])?$/.exec(id);
  if(!p||!own(profile.items,p[1]))return null;
  const base=profile.items[p[1]],n=Number(p[2]),asc=p[4]==null?null:Number(p[4]);
  if(!base.relic||!Number.isInteger(base.relicMax)||n<1||n>base.relicMax)return null;
  if(asc!==null&&n!==base.relicMax&&!(base.type==='acc'&&n===5))return null;
  if(p[5]!=null&&asc!==5||p[6]&&p[5]==null)return null;
  if([p[3],p[6]].some(key=>key&&!own(profile.items,key)))return null;
  return {...base,relicAsc:asc,relicEvo:p[5]==null?null:Number(p[5])};
 }
 function analyzeCompatibility(value,profile,opt){
  const soft=!!(opt&&opt.import);
  validateRole(value);const blockers=[],warnings=[];
  if(!profile||!record(profile.items))return {ok:false,blockers:[{code:'NO_PROFILE',message:'\u76ee\u6a19\u7248\u672c\u5c1a\u672a\u5b8c\u6210\u9a57\u8b49\u3002'}],warnings};
  if(value.p.classPath&&profile.classSystem!==1)warnings.push({code:'CLASS_SYSTEM',message:'\u76ee\u6a19\u7248\u672c\u6c92\u6709\u65b0\u7248\u8077\u696d\u50b3\u627f\uff0c\u4e0d\u80fd\u5b89\u5168\u4fdd\u7559\u5df2\u56fa\u5b9a\u7684\u6d41\u6d3e\u8207\u5927\u7d55\u3002'});
  if(value.p.sherineMixed&&profile.sherineSystem!==1)warnings.push({code:'SHERINE_SYSTEM',message:'\u76ee\u6a19\u7248\u672c\u4e0d\u652f\u63f4\u5e2d\u7433\u65b0\u820a\u754c\u7d04\uff0c\u4e0d\u80fd\u5b89\u5168\u8f49\u51fa\u3002'});
  if(!Number.isInteger(value.p.lv)||value.p.lv<1||!Number.isFinite(value.p.exp)||value.p.exp<0||!Number.isFinite(value.p.gold)||value.p.gold<0||value.p.gold>Number.MAX_SAFE_INTEGER)blockers.push({code:'PROGRESS_INVALID',message:'\u89d2\u8272\u7b49\u7d1a\u3001\u7d93\u9a57\u6216\u91d1\u5e63\u8cc7\u6599\u7570\u5e38\uff0c\u4e0d\u80fd\u76f4\u63a5\u8f49\u63db\u3002'});
  const maxLevel=Array.isArray(profile.rebirthCaps)?profile.rebirthCaps[Math.min(profile.rebirthCaps.length-1,Math.max(0,Math.floor(Number(value.p.rebirth)||0)))]:profile.maxLevel;
  if(Number(value.p.lv)>maxLevel)blockers.push({code:'LEVEL_CAP',message:'\u89d2\u8272\u7b49\u7d1a\u8d85\u904e\u6b64\u7248\u672c\u53ef\u4fdd\u7559\u7684\u4e0a\u9650\u3002'});
  if(Array.isArray(profile.maps)&&typeof value.ms.current==='string'&&!profile.maps.includes(value.ms.current))(soft?warnings:blockers).push({code:'UNKNOWN_MAP',message:'\u6b64\u7248\u672c\u6c92\u6709\u89d2\u8272\u76ee\u524d\u6240\u5728\u7684\u5730\u5716\uff0c\u8acb\u5148\u5728\u4f86\u6e90\u7248\u672c\u56de\u5230\u5171\u901a\u57ce\u93ae\u518d\u532f\u51fa\u3002'});
  if(Array.isArray(profile.skills)&&Array.isArray(value.p.skills)&&value.p.skills.some(id=>!profile.skills.includes(id)))warnings.push({code:'UNKNOWN_SKILL',ids:value.p.skills.filter(id=>!profile.skills.includes(id)),message:'\u6280\u80fd '+value.p.skills.filter(id=>!profile.skills.includes(id)).join('\u3001')});
  const retired=new Set(profile.retiredItems||[]);
  const checkItem=(item,location)=>{
   if(item===null||item===undefined)return;
   if(!record(item)||typeof item.id==='undefined'){blockers.push({code:'ITEM_SHAPE',location,message:'\u7269\u54c1\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002'});return;}
   if(profile.sherineSystem!==1&&/^(\u6f6e\u8a93|\u846c\u661f|\u88c2\u93a7|\u51a5\u5951|\u7834\u66c9|\u93e1\u6f6e|\u661f\u796d|\u5c01\u5922|\u566c\u5f71|\u754c\u7e54|\u7956\u8a93|\u71fc\u5fc3)\u5922?$/.test(item.seteff||'')){warnings.push({code:'SHERINE_SYSTEM',location,message:'\u76ee\u6a19\u7248\u672c\u6c92\u6709\u9019\u4ef6\u5e2d\u7433\u65b0\u7cfb\u7684\u5957\u88dd\u6548\u679c\uff0c\u4e0d\u80fd\u5b89\u5168\u8f49\u51fa\u3002'});return;}
   if(retired.has(item.id)){warnings.push({code:'RETIRED_ITEM',location,message:'\u6b64\u7269\u54c1\u5df2\u505c\u7528\uff0c\u8b80\u6a94\u6642\u5c07\u4fdd\u7559\u539f\u59cb\u7269\u54c1\u8cc7\u6599\u3002'});return;}
   if(soft&&(COLLARS.includes(item.id)||DEAD.includes(item.id))){warnings.push({code:'LEGACY_ITEM',location,message:'\u820a\u5bf5\u7269\u9053\u5177\u3002'});return;}
   const def=itemDefinition(profile,String(item.id));
   if(!def){warnings.push({code:'UNKNOWN_ITEM',location,id:String(item.id),message:'\u7269\u54c1 '+String(item.id)});return;}
   if(def.cap!==null&&Number.isFinite(def.cap)&&Number(item.en)>def.cap)(soft?warnings:blockers).push({code:'ENCHANT_CAP',location,message:'\u6b64\u7248\u672c\u6703\u964d\u4f4e\u9019\u4ef6\u88dd\u5099\u7684\u5f37\u5316\u503c\u3002'});
  };
  value.p.inv.forEach((x,i)=>checkItem(x,'\u80cc\u5305 '+(i+1)));
  Object.keys(value.p.eq).forEach(k=>checkItem(value.p.eq[k],'\u88dd\u5099 '+k));
  if(value.wh){if(!record(value.wh)||!Array.isArray(value.wh.items))blockers.push({code:'WAREHOUSE',message:'\u5009\u5eab\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002'});else value.wh.items.forEach((x,i)=>checkItem(x,'\u5009\u5eab '+(i+1)));}
  if(Array.isArray(value.pets))for(const pet of value.pets)if(pet&&record(pet.eq))Object.keys(pet.eq).forEach(k=>checkItem(pet.eq[k],'\u5bf5\u7269\u88dd\u5099 '+k));
  warnings.push({code:'RULES',message:'\u5b58\u6a94\u6b04\u4f4d\u6703\u4fdd\u7559\uff1b\u76ee\u6a19\u7248\u672c\u6c92\u6709\u7684\u73a9\u6cd5\u8207\u6548\u679c\u4e0d\u6703\u56e0\u6b64\u555f\u7528\u3002'});
  return {ok:!blockers.length,blockers,warnings};
 }
 
 function adaptRole(value,profile,home){
  const p=value.p,out={collars:0,items:0,skills:0,map:false,capped:0},retired=new Set(profile.retiredItems||[]);
  const look=item=>{if(!record(item)||item.id===undefined)return;const id=String(item.id);
   if(COLLARS.includes(id)){out.collars+=Math.max(1,Math.floor(Number(item.cnt)||1));return;}if(retired.has(item.id))return;
   const def=itemDefinition(profile,id);if(!def)out.items++;else if(def.cap!==null&&Number.isFinite(def.cap)&&Number(item.en)>def.cap)out.capped++;};
  p.inv.forEach(look);Object.values(p.eq).forEach(look);if(record(value.wh)&&Array.isArray(value.wh.items))value.wh.items.forEach(look);
  if(Array.isArray(profile.skills)&&Array.isArray(p.skills))out.skills=p.skills.filter(id=>!profile.skills.includes(id)).length;
  if(Array.isArray(profile.maps)&&typeof value.ms.current==='string'&&!profile.maps.includes(value.ms.current)){if(!record(p.afkPending)||!Array.isArray(p.afkPending.items))p.afkPending={v:1,items:[],skills:[],maps:[]};p.afkPending.maps=[...new Set([...(p.afkPending.maps||[]),value.ms.current])];value.ms.current=home;out.map=true;}
  return out;
 }
 function exportRole(input,profile){const d=inspect(input);if(d.kind!=='role')fail('SELECT_ROLE','\u5b8c\u6574\u5099\u4efd\u8acb\u5148\u9084\u539f\u81f3\u5408\u4f75\u7248\uff0c\u518d\u532f\u51fa\u9078\u5b9a\u89d2\u8272\u3002');const a=analyzeCompatibility(d.value,profile);if(!a.ok)fail('INCOMPATIBLE',a.blockers[0].message);return codec.wrap(d.payload);}
 function roleKeys(keys){return Object.keys(keys).filter(k=>/^lineage_idle_save(?:_\d+)?$/.test(k));}
 function encodeRole(value){safeTree(value);validateRole(value);return codec.wrap(JSON.stringify(value));}
 return Object.freeze({decode,inspect,parse,pack,validateRole,itemDefinition,analyzeCompatibility,adaptRole,COLLARS,DEAD,exportRole,roleKeys,SaveError,MAX_TEXT,own,record,encodeRole});
});

}catch(e){try{console.error("[pack] merged/save-bridge.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function (W) {
  'use strict';
  var PRE = 'xver~', seq = 0, CFG = ['selAtkSkill', 'selHealSkill', 'selConvertSkill'];
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var ICON = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="4" fill="#1e293b" stroke="#475569" stroke-width="2"/><path d="M9 9l14 14M23 9L9 23" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/></svg>');
  var esc = function (s) { return String(s).replace(/[&<>"'`]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var prof = function (id) { try { return W.LineageCurrentProfile && W.LineageSaveBridge ? W.LineageSaveBridge.itemDefinition(W.LineageCurrentProfile, String(id)) : null; } catch (e) { return null; } };
  var retired = function (id) { return !!(W.GiranAtlas && W.GiranAtlas.isRetired && W.GiranAtlas.isRetired(id)); };
  var is = function (it) { return !!(it && typeof it.id === 'string' && it.id.slice(0, 5) === PRE && typeof it.xo === 'string'); };
  
  var known = function (id, strict) { return id == null || id === '' || (own(DB.items, id) && !!DB.items[id]) || retired(id) || (!strict && !!prof(id)); };
  var nameOf = function (id) { var d = prof(id); if (d && d.name) return d.name; var pet = typeof _PET_LEGACY_COLLARS !== 'undefined' && _PET_LEGACY_COLLARS[id]; return pet ? '\u820a\u9805\u5708\uff08' + pet + '\uff09' : '\u672a\u77e5\u7269\u54c1\uff08' + id + '\uff09'; };
  function define(id, orig) {
    if (DB.items[id]) return;
    var pd = prof(orig.id);
    
    Object.defineProperty(DB.items, id, { configurable: true, enumerable: false, writable: true, value: { n: esc(nameOf(orig.id)), type: 'etc', xv: 1, xvTab: pd && pd.type, img: ICON, d: '\u9019\u500b\u7248\u672c\u4e0d\u80fd\u7528\u3002', p: 0, w: 0, weight: 0, noSell: true, noJunk: true, noEnhance: true, noUse: true, noTrade: true, c: 'text-slate-400' } });
  }
  function open1(it) { return is(it) ? JSON.parse(it.xo) : it; }
  function pack1(it) {
    var id; do { id = PRE + (++seq); } while (DB.items[id]);
    define(id, it);
    return { id: id, uid: it.uid != null ? it.uid : (typeof uid === 'function' ? uid() : id), cnt: Math.max(1, Math.floor(Number(it.cnt) || 1)), en: 0, bless: false, anc: false, attr: false, seteff: false, lock: true, junk: false, xo: JSON.stringify(it) };
  }
  var alien = function (it, strict) { return !!it && typeof it === 'object' && !Array.isArray(it) && it.id != null && !is(it) && !known(it.id, strict); };
  var collar = function (id) { return !!(W.LineageSaveBridge && W.LineageSaveBridge.COLLARS.includes(id)); };
  function listIn(list, strict) {   
    if (!Array.isArray(list)) return list;
    for (var i = 0; i < list.length; i++) {
      if (is(list[i])) { if (!DB.items[list[i].id]) list[i] = pack1(open1(list[i])); }
      else if (alien(list[i], strict) && !(X.collarRaw && collar(list[i].id))) list[i] = pack1(list[i]);
    }
    return list;
  }
  var listOut = function (list) { return Array.isArray(list) && list.some(is) ? list.map(open1) : list; };
  
  
  function pack(a, late) {
    if (!a) return;
    if (late && Array.isArray(a.inv)) a.inv.forEach(function (it, i) { if (is(it) && known(open1(it).id, true)) a.inv[i] = open1(it); });
    listIn(a.inv, late);
    if (a.eq) Object.keys(a.eq).forEach(function (k) {
      var it = open1(a.eq[k]); if (!alien(it, late)) { if (it !== a.eq[k]) a.eq[k] = it; return; }
      (a._xeq = a._xeq || {})[k] = pack1(it); a.eq[k] = null;
    });
    if (Array.isArray(a.skills)) {
      var out = []; a.skills.forEach(function (id, i) { if (!DB.skills[id]) out.push({ i: i, id: id }); });
      if (out.length) {
        a._xs = (a._xs || []).concat(out); a.skills = a.skills.filter(function (id) { return !!DB.skills[id]; });
        var c = a.config || {}, keep = {}, bad = {}; out.forEach(function (x) { bad[x.id] = 1; });
        CFG.forEach(function (k) { if (bad[c[k]]) { keep[k] = c[k]; c[k] = ''; } });
        if (c.autoBuffSkills) Object.keys(c.autoBuffSkills).forEach(function (id) { if (bad[id]) { (keep.auto = keep.auto || {})[id] = c.autoBuffSkills[id]; delete c.autoBuffSkills[id]; } });
        if (Object.keys(keep).length) a._xcfg = keep;
      }
    }
  }
  
  function free(a) {
    if (!a || !a._xeq || !a.eq) return;
    Object.keys(a._xeq).forEach(function (k) { if (a.eq[k]) { a.inv.push(a._xeq[k]); delete a._xeq[k]; } });
    if (!Object.keys(a._xeq).length) delete a._xeq;
  }
  
  function open(a) {
    free(a);
    var has = a && ((Array.isArray(a.inv) && a.inv.some(is)) || a._xeq || a._xs || a._xcfg), kids = (a && Array.isArray(a.allies) ? a.allies : []).map(open).filter(Boolean);
    if (!has) return kids.length ? function () { kids.forEach(function (f) { f(); }); } : null;
    var was = { inv: a.inv, eq: a.eq, skills: a.skills, config: a.config, _xeq: a._xeq, _xs: a._xs, _xcfg: a._xcfg };
    a.inv = listOut(a.inv);
    if (a._xeq) { a.eq = Object.assign({}, a.eq); Object.keys(a._xeq).forEach(function (k) { a.eq[k] = open1(a._xeq[k]); }); }
    if (a._xs) { a.skills = a.skills.slice(); a._xs.slice().sort(function (x, y) { return x.i - y.i; }).forEach(function (x) { if (a.skills.indexOf(x.id) < 0) a.skills.splice(Math.min(x.i, a.skills.length), 0, x.id); }); }
    if (a._xcfg) {
      a.config = Object.assign({}, a.config); CFG.forEach(function (k) { if (a._xcfg[k] && !a.config[k]) a.config[k] = a._xcfg[k]; });
      if (a._xcfg.auto) a.config.autoBuffSkills = Object.assign({}, a.config.autoBuffSkills, a._xcfg.auto);
    }
    delete a._xeq; delete a._xs; delete a._xcfg;
    return function () { Object.keys(was).forEach(function (k) { if (was[k] === undefined) delete a[k]; else a[k] = was[k]; }); kids.forEach(function (f) { f(); }); };
  }
  
  function takeBack(p) {
    var b = p && p.afkPending; if (!b || !Array.isArray(b.items)) return 0;
    var wh = [], left = 0;
    b.items.forEach(function (x) {
      if (!x || !x.item) return;
      if (x.from === '\u5009\u5eab') { wh.push(x); return; }
      if (x.from === '\u88dd\u5099' && x.slot && p.eq && !p.eq[x.slot]) p.eq[x.slot] = x.item; else p.inv.push(x.item);
    });
    (b.skills || []).forEach(function (id) { if (p.skills.indexOf(id) < 0) p.skills.push(id); });
    b.items = wh; b.skills = [];
    if (wh.length) {
      try {
        var w = loadWarehouse(), before = JSON.stringify(wh);
        if (_whLoadOk !== false) {
          b.items = wh.filter(function (x) {
            var s = JSON.stringify(x.item);
            if (w.items.some(function (it) { return x.item.uid != null ? it.uid === x.item.uid : JSON.stringify(open1(it)) === s; })) return false;
            if (w.items.length >= WH_MAX) return true;
            w.items.push(x.item); return false;
          });
          if (JSON.stringify(b.items) !== before && saveWarehouse(w) === false) b.items = wh;
        }
      } catch (e) { b.items = wh; console.warn('xver warehouse', e); }
      left = b.items.length;
    }
    if (!b.items.length && !(b.maps || []).length) delete p.afkPending;
    return left;
  }
  var skillName = function (id) { return '\u672a\u77e5\u6280\u80fd\uff08' + id + '\uff09'; };
  function list() {   
    var p = player, r = [], add = function (where, n) { r.push(where + '\uff1a' + n); }, nm = function (it) { var c = Number(it.cnt) || 1, o = open1(it); return nameOf(o.id) + (Number(o.en) > 0 ? ' +' + o.en : '') + (c > 1 ? ' ×' + c : ''); };
    Object.keys(p._xeq || {}).forEach(function (k) { add('\u8eab\u4e0a', nm(p._xeq[k])); });
    (p.inv || []).filter(is).forEach(function (i) { add('\u80cc\u5305', nm(i)); });
    try { loadWarehouse().items.filter(is).forEach(function (i) { add('\u5009\u5eab', nm(i)); }); } catch (e) {}
    ((p.afkPending || {}).items || []).forEach(function (x) { add('\u5009\u5eab\u6eff\u4e86\u653e\u4e0d\u4e0b', nm(x.item)); });
    (p._xs || []).forEach(function (x) { add('\u6280\u80fd', skillName(x.id)); });
    try { petAliens().forEach(function (x) { add('\u5bf5\u7269', String(x.form || '\uff1f')); }); petRoster().forEach(function (q) { Object.keys(q._xeq || {}).forEach(function (k) { add('\u5bf5\u7269\u88dd\u5099', nm(q._xeq[k])); }); }); } catch (e) {}
    (p.pvpLostItems || []).forEach(function (x) { if (x && x.item && !DB.items[x.item.id]) add('\u8d16\u56de\u6e05\u55ae', nm(x.item)); });
    return r;
  }
  var hash = function (a) { var h = 5381, s = a.join('|'); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  function notify() {
    if (!player || !player.cls || !document.body) return;
    var n0 = player.inv.filter(is).length + Object.keys(player._xeq || {}).length; pack(player, true);
    if (n0 !== player.inv.filter(is).length + Object.keys(player._xeq || {}).length) try { calcStats(); renderTabs(true); } catch (e) {}
    var r = list(); if (!r.length) { delete player.afkXvSeen; return; }
    var h = hash(r.slice().sort()); if (player.afkXvSeen === h) return; player.afkXvSeen = h;
    var o = document.getElementById('afk-xver-modal'); if (o) o.remove();
    o = document.createElement('div'); o.id = 'afk-xver-modal';
    o.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,.7);display:flex;align-items:center;justify-content:center;padding:16px;';
    o.innerHTML = '<div role="dialog" aria-label="\u7248\u672c\u4e0d\u540c" style="width:min(400px,100%);max-height:80vh;overflow:auto;background:#0f172a;border:1px solid #475569;border-radius:8px;padding:18px;color:#e2e8f0;font-size:15px;line-height:1.6;">'
      + '<div style="font-weight:bold;">\u6709 ' + r.length + ' \u6a23\u6771\u897f\u5728\u9019\u500b\u7248\u672c\u4e0d\u80fd\u7528\uff0c\u56de\u5230\u539f\u672c\u7684\u7248\u672c\u9084\u5728\u3002</div>'
      + '<details style="margin:10px 0 14px;"><summary style="cursor:pointer;padding:6px 0;">\u770b\u662f\u54ea\u4e9b</summary><div style="font-size:14px;color:#cbd5e1;overflow-wrap:anywhere;">' + r.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('') + '</div></details>'
      + '<button type="button" class="btn" style="width:100%;padding:11px;font-weight:bold;">\u77e5\u9053\u4e86</button></div>';
    o.querySelector('button').onclick = function () { o.remove(); };
    document.body.appendChild(o);
  }
  var X = W.AfkXver = { ICON: ICON, is: is, known: known, pack: pack, pack1: pack1, open: open, open1: open1, free: free, listIn: listIn, listOut: listOut, takeBack: takeBack, list: list, notify: notify, nameOf: nameOf, skillName: skillName, esc: esc, collarRaw: false };
})(window);

}catch(e){try{console.error("[pack] merged/xver.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./save-bridge.js'),()=>require('./class-core.js')(require('./class-catalog.js')));else root.LineageRecovery=factory(root.LineageSaveBridge,()=>root.LineageClassCore);})(typeof globalThis!=='undefined'?globalThis:this,function(bridge,getClassCore){
 'use strict';
 const ROLE=/^lineage_idle_save(?:_\d+)?$/;
 const ID='lineage-merged-recovery-v1';
 const QUARANTINE='lineage_repair_quarantine_v1';
 const DEVICE_CLOCK='afk_clock_v1';
 const SHADOW_IDX='fb5_saveshadow_idx_v1';   
 const brokenItem=it=>it!=null&&(!bridge.record(it)||!['string','number'].includes(typeof it.id)||String(it.id).trim()==='');
 function quarantineData(keys){
  if(!bridge.own(keys,QUARANTINE))return {format:'lineage-item-quarantine',schema:1,entries:[]};
  const q=bridge.parse(keys[QUARANTINE]);
  if(!q||q.format!=='lineage-item-quarantine'||q.schema!==1||!Array.isArray(q.entries))throw error('QUARANTINE','\u9694\u96e2\u5340\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49\uff0c\u8acb\u5148\u4fdd\u7559\u5b8c\u6574\u5099\u4efd\uff1b\u4e0d\u6703\u8986\u84cb\u820a\u8cc7\u6599\u3002');
  return q;
 }
 function quarantinePlan(keys,now=Date.now()){
  const changes=[],q=quarantineData(keys);let count=0;
  for(const key of bridge.roleKeys(keys)){
   let d;try{d=bridge.decode(keys[key]);bridge.validateRole(d.value);}catch{continue;}
   const bad=d.value.p.inv.map((item,index)=>({item,index})).filter(x=>brokenItem(x.item));if(!bad.length)continue;
   bad.forEach(x=>q.entries.push({roleKey:key,inventoryIndex:x.index,record:x.item,reason:'MISSING_ITEM_ID',isolatedAt:new Date(now).toISOString()}));
   count+=bad.length;d.value.p.inv=d.value.p.inv.filter(it=>!brokenItem(it));
   const after=bridge.encodeRole(d.value);bridge.decode(after);
   changes.push({key,before:keys[key],after,reason:'QUARANTINE_ITEMS'});
  }
  if(count)changes.push({key:QUARANTINE,before:bridge.own(keys,QUARANTINE)?keys[QUARANTINE]:null,after:JSON.stringify(q),reason:'PRESERVE_QUARANTINE'});
  return {changes,count};
 }
 
 const deviceOnly=k=>k===DEVICE_CLOCK||k===SHADOW_IDX||k==='fb5_active_role_sessions_v1'||k==='fb5_tab_ver_v1'||/^afk_(diag|recon)_|^fb5_.*_lock$/.test(k);
 function error(code,message){const e=new Error(message);e.code=code;return e;}
 function capture(store){
  const journal=typeof window!=='undefined'&&window.GiranJournal&&store===window.localStorage?window.GiranJournal:null;
  const pending=journal?.flush();
  const out=Object.create(null);
  
  for(let i=0;i<store.length;i++){const k=store.key(i),v=store.getItem(k);if(k!==null&&k!==DEVICE_CLOCK&&k!==SHADOW_IDX&&k!=='giran.sync.pending'&&v!==null)out[k]=v;}
  if(pending)out[journal.key]=pending;
  return out;
 }
 function scan(keys,now=Date.now()){
  const issues=[],changes=[],identities=new Map();let roles=0,bytes=0;
  const issue=(code,severity,message,extra={})=>issues.push({code,severity,message,...extra});
  for(const [key,raw] of Object.entries(keys)){
   bytes+=(key.length+raw.length)*2;
   if(ROLE.test(key)){
    roles++;let d;
    try{d=bridge.decode(raw);bridge.validateRole(d.value);}catch(e){issue('SAVE_'+(e.code||'READ'),'critical',e.message,{key,automatic:false});continue;}
    const p=d.value.p;const classes=getClassCore&&getClassCore();if(classes&&!classes.valid(p))issue('CLASS_INVALID','critical','\u8077\u696d\u6d41\u6d3e\u6216\u6c38\u4e45\u5927\u7d55\u7d00\u9304\u4e0d\u7b26\uff0c\u8acb\u4fdd\u7559\u5099\u4efd\uff0c\u4e0d\u6703\u91cd\u9078\u6216\u6e05\u9664\u3002',{key,automatic:false});
    const broken=p.inv.filter(brokenItem).length;
    if(broken)issue('MISSING_ITEM_ID','repairable','\u80cc\u5305\u6709 '+broken+' \u7b46\u7f3a\u5c11\u7269\u54c1 ID \u7684\u7570\u5e38\u7d00\u9304\uff1b\u53ef\u5148\u5099\u4efd\u4e26\u5b8c\u6574\u5c01\u5b58\u5230\u9694\u96e2\u5340\uff0c\u4e0d\u731c\u9020\u6578\u91cf\u6216\u5f37\u5316\u503c\u3002',{key,automatic:true,count:broken});
    if(Object.values(p.eq).some(brokenItem))issue('BROKEN_EQUIPPED_ITEM','critical','\u7a7f\u8457\u7684\u88dd\u5099\u7f3a\u5c11\u7269\u54c1 ID\uff0c\u7121\u6cd5\u5b89\u5168\u63a8\u5b9a\u539f\u88dd\u5099\uff0c\u8acb\u4fdd\u7559\u5099\u4efd\u3002',{key,automatic:false});
    if(!Number.isFinite(p.lv)||p.lv<1||!Number.isFinite(p.gold)||p.gold<0||!Number.isFinite(p.exp)||p.exp<0)issue('PROGRESS_INVALID','critical','\u89d2\u8272\u6578\u503c\u4e0d\u5b8c\u6574\uff0c\u8acb\u4f7f\u7528\u5099\u4efd\u9084\u539f\u6216\u532f\u51fa\u8a3a\u65b7\u5831\u544a\u3002',{key,automatic:false});
    const ident=p.enSeed;
    if(ident&&identities.has(ident))issue('DUPLICATE_ROLE','warning','\u6709\u5169\u500b\u5b58\u6a94\u4f4d\u4f7f\u7528\u76f8\u540c\u89d2\u8272\u8eab\u5206\uff0c\u8acb\u4fdd\u7559\u5099\u4efd\u5f8c\u78ba\u8a8d\u8981\u4f7f\u7528\u7684\u89d2\u8272\u3002',{key,automatic:false});
    if(ident)identities.set(ident,key);
    const ids=new Set();let duplicate=false;
    for(const it of [...p.inv,...Object.values(p.eq)])if(it&&it.uid!==undefined){if(ids.has(String(it.uid)))duplicate=true;ids.add(String(it.uid));}
    if(duplicate)issue('DUPLICATE_ITEM_UID','warning','\u7269\u54c1\u8b58\u5225\u8cc7\u6599\u91cd\u8907\uff0c\u9700\u8981\u78ba\u8a8d\u7269\u54c1\u95dc\u806f\u5f8c\u8655\u7406\u3002',{key,automatic:false});
    
    if(!broken&&!d.compressed&&raw!==d.portable){changes.push({key,before:raw,after:d.portable,reason:'SAVE_WHITESPACE'});issue('SAVE_WHITESPACE','repairable','\u53ef\u6e05\u9664\u5b58\u6a94\u5916\u5c64\u7684\u591a\u9918\u5b57\u5143\uff0c\u89d2\u8272\u5167\u5bb9\u4fdd\u6301\u539f\u6a23\u3002',{key,automatic:true});}
    if(!d.signed)issue('UNSIGNED','notice','\u9019\u4efd\u89d2\u8272\u4f86\u81ea\u820a\u7248\u7121\u7c3d\u7ae0\u5b58\u6a94\uff0c\u5df2\u4fdd\u7559\u539f\u5167\u5bb9\u3002',{key,automatic:false});
   }
  }
  try{if(issues.some(x=>x.code==='MISSING_ITEM_ID'))changes.push(...quarantinePlan(keys,now).changes);else if(bridge.own(keys,QUARANTINE))quarantineData(keys);}catch(e){issue('QUARANTINE_INVALID','critical',e.message,{automatic:false});}
  const soulKey='lineage_character_souls_v1';if(bridge.own(keys,soulKey)){try{const classes=getClassCore&&getClassCore();if(!classes||!classes.validVault(bridge.parse(keys[soulKey])))throw Error('invalid soul ledger');}catch{issue('SOUL_VAULT_INVALID','critical','\u9b42\u9b44\u7c3f\u7121\u6cd5\u9a57\u8b49\uff0c\u8acb\u4fdd\u7559\u5b8c\u6574\u5099\u4efd\uff1b\u4e0d\u6703\u81ea\u52d5\u522a\u9664\u3001\u91cd\u5efa\u6216\u89e3\u9664\u5df2\u6d88\u8017\u7d00\u9304\u3002',{key:soulKey,automatic:false});}}
  const scale=keys.afk_ui_scale;
  if(scale!==undefined&&(!/^\d+(?:\.\d+)?$/.test(scale)||Number(scale)<0.9||Number(scale)>1.4)){
   changes.push({key:'afk_ui_scale',before:scale,after:'1',reason:'UI_SCALE'});issue('UI_SCALE','repairable','\u4ecb\u9762\u7e2e\u653e\u8a2d\u5b9a\u7570\u5e38\uff0c\u53ef\u6062\u5fa9\u6b63\u5e38\u5927\u5c0f\u3002',{automatic:true});
  }
  const lite=keys.afk_ui_lite;
  if(lite!==undefined&&!['0','1'].includes(lite)){
   changes.push({key:'afk_ui_lite',before:lite,after:null,reason:'UI_LITE'});issue('UI_LITE','repairable','\u8f15\u91cf\u986f\u793a\u8a2d\u5b9a\u7570\u5e38\uff0c\u53ef\u6062\u5fa9\u81ea\u52d5\u5224\u65b7\u3002',{automatic:true});
  }
  if(keys.afk_uiscale_v1!==undefined){
   try{
    const value=bridge.parse(keys.afk_uiscale_v1);
    const ranges={scale:[0.6,1],left:[240,640],right:[240,640],log:[0,900],split:[20,80]};
    if(!bridge.record(value)||Object.entries(ranges).some(([k,[min,max]])=>value[k]!==undefined&&(!Number.isFinite(value[k])||value[k]<min||value[k]>max)))throw Error('scale');
   }catch{
    changes.push({key:'afk_uiscale_v1',before:keys.afk_uiscale_v1,after:null,reason:'DESKTOP_SCALE'});
    issue('DESKTOP_SCALE','repairable','\u96fb\u8166\u7e2e\u653e\u8a2d\u5b9a\u7570\u5e38\uff0c\u53ef\u5728\u5099\u4efd\u5f8c\u6062\u5fa9\u9810\u8a2d\u6846\u67b6\u5927\u5c0f\u3002',{automatic:true});
   }
  }
  let active=[];
  if(keys.fb5_active_role_sessions_v1){
   try{const r=bridge.parse(keys.fb5_active_role_sessions_v1);if(!bridge.record(r)||Object.values(r).some(x=>!bridge.record(x)||!Number.isFinite(x.ts)))throw Error('invalid session');active=Object.values(r).filter(x=>x.ts>now-90000);}catch{issue('SESSION_DATA','warning','\u5206\u9801\u72c0\u614b\u7121\u6cd5\u5224\u5b9a\uff0c\u8acb\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u5f8c\u91cd\u65b0\u6aa2\u67e5\u3002',{automatic:false});}
  }
  if(active.length)issue('OTHER_SESSION','blocking','\u53e6\u6709\u904a\u6232\u5206\u9801\u6b63\u5728\u4f7f\u7528\u5b58\u6a94\uff1b\u8acb\u5148\u96e2\u958b\u8a72\u5206\u9801\u7684\u904a\u6232\uff0c\u518d\u91cd\u65b0\u6aa2\u67e5\u3002',{automatic:false});
  return {schema:1,roles,estimatedBytes:bytes,issues,changes,activeSessions:active.length,canRepair:!active.length&&!issues.some(x=>x.code==='SESSION_DATA')};
 }
 const OPTIONAL=/^(afk_hist_|afk_diag_|afk_return_probe|lineage_repair_quarantine|lineage_growth_transaction_backup)|_bak$/;
 async function transact(store,changes,backup,options={}){
  if(!Array.isArray(changes)||changes.some(c=>typeof c.key!=='string'||!(c.after===null||typeof c.after==='string')))throw error('PLAN','\u4fee\u5fa9\u8a08\u756b\u4e0d\u5b8c\u6574\u3002');
  changes=changes.filter(c=>c.key!==DEVICE_CLOCK&&c.key!==SHADOW_IDX);
  if(new Set(changes.map(c=>c.key)).size!==changes.length)throw error('PLAN','\u4fee\u5fa9\u8a08\u756b\u5305\u542b\u91cd\u8907\u9805\u76ee\u3002');
  if(!changes.length)return {ok:true,changed:0,backupId:null};
  if(options.canWrite&&!(await options.canWrite()))throw error('BUSY','\u76ee\u524d\u7121\u6cd5\u5b89\u5168\u5beb\u5165\uff0c\u8acb\u95dc\u9589\u5176\u4ed6\u904a\u6232\u5206\u9801\u3002');
  for(const c of changes)if(store.getItem(c.key)!==c.before)throw error('CONFLICT','\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u6aa2\u67e5\u5f8c\u518d\u8a66\u3002');
  const snapshot=capture(store);
  const receipt=await backup({format:ID,schema:1,createdAt:new Date().toISOString(),keys:snapshot,changes});
  if(!receipt||!receipt.verified||!receipt.id)throw error('BACKUP','\u4fee\u5fa9\u524d\u5099\u4efd\u672a\u80fd\u5b8c\u6210\uff0c\u6c92\u6709\u4fee\u6539\u4efb\u4f55\u8cc7\u6599\u3002');
  if(options.canWrite&&!(await options.canWrite()))throw error('BUSY','\u5099\u4efd\u671f\u9593\u6709\u5176\u4ed6\u904a\u6232\u5206\u9801\u555f\u52d5\uff0c\u6c92\u6709\u4fee\u6539\u8cc7\u6599\u3002');
  for(const c of changes)if(store.getItem(c.key)!==c.before)throw error('CONFLICT','\u5099\u4efd\u671f\u9593\u8cc7\u6599\u5df2\u8b8a\u66f4\uff08'+c.key+'\uff09\uff0c\u6c92\u6709\u4fee\u6539\u8cc7\u6599\u3002');
  const applied=[];
  try{
   for(const c of changes){
    if(store.getItem(c.key)!==(c.freed?null:c.before))throw error('CONFLICT','\u5beb\u5165\u671f\u9593\u8cc7\u6599\u5df2\u8b8a\u66f4\u3002');
    if(c.after===null)store.removeItem(c.key);else{
     try{store.setItem(c.key,c.after);}
     catch(q){
      const quota=/quota|22/i.test(String(q&&(q.name||q.code||q.message)));
      
      
      if(OPTIONAL.test(c.key)&&quota&&!(c.key===QUARANTINE&&changes.some(x=>x.reason==='QUARANTINE_ITEMS'))){try{store.removeItem(c.key);}catch{}c.skipped=true;c.after=null;}
      else{
       
       let freed=false;
       if(quota){for(const x of applied)if(OPTIONAL.test(x.key)&&x.after!==null){try{store.removeItem(x.key);x.after=null;x.skipped=true;freed=true;}catch{}}
        for(let i=store.length-1;i>=0;i--){const k=store.key(i);if(!k||!OPTIONAL.test(k)||applied.some(x=>x.key===k))continue;const pend=changes.find(x=>x.key===k);try{store.removeItem(k);freed=true;if(pend)pend.freed=true;}catch{}}}
       let ok=false;if(freed)try{store.setItem(c.key,c.after);ok=true;}catch{}
       if(!ok){q.failKey=c.key;q.failSize=c.after.length;throw q;}
      }
     }
    }
    applied.push(c);
    if(store.getItem(c.key)!==c.after)throw error('VERIFY','\u5beb\u5165\u5f8c\u9a57\u8b49\u5931\u6557\u3002');
   }
   return {ok:true,changed:changes.length,backupId:receipt.id};
  }catch(cause){
   const failed=[];
   for(const c of applied.reverse()){
    try{
     
     const current=store.getItem(c.key);
     if(current!==c.after&&current!==c.before){failed.push(c.key);continue;}
     if(current!==c.before){if(c.before===null)store.removeItem(c.key);else store.setItem(c.key,c.before);}
     if(store.getItem(c.key)!==c.before)failed.push(c.key);
    }catch{failed.push(c.key);}
   }
   let used=0;try{for(let i=0;i<store.length;i++){const k=store.key(i);used+=k.length+(store.getItem(k)||'').length;}}catch{}
   const e=error(failed.length?'ROLLBACK_INCOMPLETE':'WRITE_FAILED',failed.length?'\u5beb\u5165\u8207\u56de\u5fa9\u672a\u5b8c\u5168\u6210\u529f\uff0c\u8acb\u4f7f\u7528\u4fee\u5fa9\u524d\u5099\u4efd\u9084\u539f\u3002':'\u5beb\u5165\u5931\u6557\uff0c\u5df2\u56de\u5fa9\u672c\u6b21\u4fee\u6539\u3002');
   e.backupId=receipt.id;e.rollbackFailed=failed;e.causeCode=cause.code||cause.name;e.failKey=cause.failKey;e.failSize=cause.failSize;e.used=used;throw e;
  }
 }
 function undoPlan(snapshot,current){
  if(!snapshot||snapshot.format!==ID||snapshot.schema!==1||!Array.isArray(snapshot.changes))throw error('BACKUP','\u9019\u4efd\u5099\u4efd\u4e0d\u80fd\u7528\u4f86\u64a4\u92b7\u4fee\u5fa9\u3002');
  return snapshot.changes.filter(c=>c.key!==DEVICE_CLOCK&&c.key!==SHADOW_IDX).map(c=>{
   const v=bridge.own(current,c.key)?current[c.key]:null;
   if(v!==c.after)throw error('CONFLICT','\u4fee\u5fa9\u5f8c\u5df2\u6709\u65b0\u7684\u8b8a\u66f4\uff0c\u4e0d\u80fd\u76f4\u63a5\u64a4\u92b7\uff1b\u8acb\u4fdd\u7559\u73fe\u6cc1\u4e26\u4f7f\u7528\u5099\u4efd\u6aa2\u67e5\u3002');
   return {key:c.key,before:v,after:c.before,reason:'UNDO'};
  });
 }
 function fullRestorePlan(incoming,current){
  if(!bridge.record(incoming)||Object.values(incoming).some(v=>typeof v!=='string'))throw error('PACK','\u5099\u4efd\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002');
  const changes=[];
  for(const key of new Set([...Object.keys(current),...Object.keys(incoming)])){
   if(deviceOnly(key))continue;
   if(key==='lineage_admin_receipts_v1')continue;
   
   const before=bridge.own(current,key)?current[key]:null,after=key==='lineage_growth_transaction_backup_v1'?null:(bridge.own(incoming,key)?incoming[key]:null);
   if(before!==after)changes.push({key,before,after,reason:'FULL_RESTORE'});
  }
  
  
  const rank=c=>c.after===null?0:OPTIONAL.test(c.key)?2:1;
  return changes.sort((a,b)=>rank(a)-rank(b));
 }
 function report(scanResult,events=[],build='merge-0.1'){
  return {format:'lineage-diagnostic',schema:1,build,createdAt:new Date().toISOString(),roles:scanResult.roles,
   issues:scanResult.issues.map(({code,severity,automatic,key})=>({code,severity,automatic,slot:key&&ROLE.test(key)?key.replace('lineage_idle_save_',''):undefined})),
   events:events.slice(-40).map(e=>({type:e.type,source:String(e.source||'').split(/[\\/]/).pop().split('?')[0],line:Number(e.line)||0})),
   includesSaveData:false};
 }
 return Object.freeze({DEVICE_CLOCK,SHADOW_IDX,deviceOnly,capture,scan,transact,undoPlan,fullRestorePlan,report,ID,quarantinePlan,quarantineData,QUARANTINE});
});

}catch(e){try{console.error("[pack] merged/recovery-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
