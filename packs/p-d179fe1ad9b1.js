 
;try{ 


(function () {
  'use strict';
  if (window.AFK_CARD_ASCENSION) return;
  var TOGGLE = 'card-ascension';
  if (window.AFK_TOGGLES) AFK_TOGGLES.register({id:TOGGLE,name:'\u947d\u77f3\u8b8a\u8eab\u8207\u9ad8\u968e\u5361\u5408\u6210',desc:'\u947d\u77f3\u5361\u89e3\u9396\u602a\u7269\u8b8a\u8eab\uff0c\u91cd\u8907\u5361\u53ef\u5408\u6210\u795e\u8a71\u3001\u5929\u4e0a\u8207\u6642\u7a7a\u5361\u3002',group:'\u904a\u6232\u73a9\u6cd5',parent:'cardplus'});
  var enabled = function () { return !window.AFK_TOGGLES || AFK_TOGGLES.enabled(TOGGLE); };
  if (typeof CARD_MOB_INFO === 'undefined' || !window.useItem || !window.findPolyForm) {
    console.warn('[AFK-card-ascension] Card or polymorph system missing.'); return;
  }
  var TIERS = ['mythic','celestial','spacetime','samsara'];
  var RULES = {
    mythic:{n:'\u795e\u8a71',rate:.5,color:'#fb923c',mat:'\u8b8a\u8eab\u9435\u5361',fail:'\u6750\u6599\uff1a5 \u5f35\u8b8a\u8eab\u9435\u5361\u3002\u5931\u6557\u4ec0\u9ebc\u90fd\u6c92\u6709\u3002'},
    celestial:{n:'\u5929\u4e0a',rate:.3,color:'#fde68a',mat:'\u602a\u7269\u767d\u91d1\u5361',fail:'\u6750\u6599\uff1a5 \u5f35\u602a\u7269\u767d\u91d1\u5361\u3002\u5931\u6557\u5f97\u5230 1 \u679a\u947d\u77f3\u5361\u788e\u7247\uff085 \u679a\u63db 1 \u5f35\u5c1a\u672a\u6536\u85cf\u7684\u947d\u77f3\u5361\uff09\u3002'},
    spacetime:{n:'\u6642\u7a7a',rate:.1,color:'#c4b5fd',mat:'\u602a\u7269\u947d\u77f3\u5361',fail:'\u6750\u6599\uff1a5 \u5f35\u602a\u7269\u947d\u77f3\u5361\u3002\u5931\u6557\uff1a\u4e0b\u6b21\u6642\u7a7a\u5408\u6210\u6210\u529f\u7387 +5%\uff08\u53ef\u7d2f\u52a0\uff0c\u6700\u9ad8 50%\uff09\uff0c\u518d\u5f97\u5230 1 \u679a\u6642\u7a7a\u8b8a\u8eab\u788e\u7247\u3002'},
    samsara:{n:'\u8056\u8863',rate:.05,color:'#fcd34d',mat:'\u602a\u7269\u947d\u77f3\u5361',fail:'\u6750\u6599\uff1a5 \u5f35\u602a\u7269\u947d\u77f3\u5361\u3002\u5931\u6557\u5f97\u5230 1 \u679a\u6642\u7a7a\u8b8a\u8eab\u788e\u7247\u3002\u7b2c\u4e00\u6b21\u53d6\u5f97\u662f\u5c01\u5370\u8056\u8863\uff0c\u518d\u53d6\u5f97\u540c\u4e00\u4ef6\u89e3\u9664\u5c01\u5370\u3002\u6c92\u56de\u5b89\u5168\u5340\u9023\u7e8c\u6230\u9b25 30 \u5206\u9418\u6703\u89e3\u9664\u8b8a\u8eab\uff0c\u51b7\u537b 30 \u5206\u9418\u3002'}
  };
  
  var DSHARD = 'afk_card_diamond_shard', STSHARD = 'afk_card_spacetime_shard', ST_BONUS = .05, ST_CAP = .5, DSHARD_COST = 5, ST_PICK = 30, ST_UNSEAL = 10;
  var CHOICE = 'afk_card_celestial_choice', ANYCHOICE = 'afk_card_mst_choice', FRAGMENT = 'afk_card_celestial_fragment', DIAMOND_CHOICE = 'afk_card_diamond_missing_choice';
  var catalog = {mythic:[],celestial:[],spacetime:[],samsara:[]}, byId = Object.create(null), byName = Object.create(null);
  
  var poolOf = function (t) { return (catalog[t] || []).filter(function (r) { return !r.unique; }); };
  var busy = false, modalLayer = null;
  var clone = function (x) { return x == null ? x : JSON.parse(JSON.stringify(x)); };
  var integer = function (x) { return Math.max(0,Math.floor(Number(x)||0)); };
  var count = function (it) { return it && it.cnt == null ? 1 : integer(it && it.cnt); };
  var escape = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g,function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var say = function (s) { if (typeof logSys === 'function') logSys(escape(s)); };
  var forms = function () { return window.AFK_CARD_FORMS; };
  var monsterNames = function () { var f=forms(); return f && f.monsterNames ? f.monsterNames() : Object.keys(CARD_MOB_INFO); };
  var isMonster = function (name) { var f=forms(); return f && f.isMonsterName ? f.isMonsterName(name) : !!CARD_MOB_INFO[name]; };
  var monsterForm = function (name) { var f=forms(); return f && f.monsterForm ? f.monsterForm(name) : null; };
  function data(actor, create) {
    actor = actor || player;
    var s = actor && actor.cardAscension;
    if (!s || typeof s !== 'object' || Array.isArray(s)) {
      s = {v:1,owned:{},failures:{},attempts:{},unlocked:{},rewardSeq:0};
      if (create && actor) actor.cardAscension = s;
    }
    if (create) {
      ['owned','failures','attempts','unlocked','sealed','bonus'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; });
      s.v = 1;
    }
    return s;
  }
  var sharedDexCache = Object.create(null);
  function diamondOwned(name, actor) {
    actor = actor || player;
    if (!actor || !isMonster(name)) return false;
    
    
    var dex = actor.cardDex;
    if (!dex) {
      
      
      var key = null; try { key = _dexKey(CARDDEX_KEY, actor); } catch (e) {}
      var hit = key && sharedDexCache[key], now = Date.now();
      if (hit && now - hit.t < 3000) dex = hit.dex;
      else {
        try { var raw = _lzGet(key); dex = raw ? JSON.parse(raw) : {}; } catch (e) { dex = {}; }
        if (key) sharedDexCache[key] = { t: now, dex: dex };
      }
      if (dex._v !== 2) return false;
    }
    return Number(dex[name]) >= 10000;
  }
  
  var nativeLvCache = null;
  function nativeLv(name) {
    if (!nativeLvCache) { nativeLvCache = {}; try { POLY_TIERS.forEach(function (t) { t.forms.forEach(function (f) { if (f && f.n && nativeLvCache[f.n] == null) nativeLvCache[f.n] = Number(f.lv) || 1; }); }); } catch (e) {} }
    if (nativeLvCache[name] != null) return nativeLvCache[name];
    try { var info = CARD_MOB_INFO[name], mob = info && (DB.mobs[info.id] || info.mob); return Math.max(1, Number(mob && mob.lv) || 1); } catch (e) { return 1; }
  }
  function formOk(name, actor) { actor = actor || player; return diamondOwned(name, actor) || (Number(actor && actor.lv) || 1) >= nativeLv(name); }
  function owned(id, actor) { return !!(byId[id] && (data(actor).owned || {})[id]); }
  
  var SAMSARA_FIGHT = 18000, SAMSARA_CD = 30 * 60 * 1000;
  function samsaraCd(actor) { var s = data(actor); return Math.max(0, (Number(s && s.samsaraCdUntil) || 0) - Date.now()); }
  
  function repairedCloth(id, actor) { var c = id && actor && actor.cardAscension && actor.cardAscension.cloth && actor.cardAscension.cloth[id]; return !!(c && (c.recoveredAt || c.grade || c.ex || c.special)); }
  function samsaraTick(actor, step, safe) {
    actor = actor || player; if (!actor || !actor.cardAscension) return false;
    var s = actor.cardAscension, f = actor.poly, on = !!(f && f.cardAscensionTier === 'samsara' && actor.buffs && actor.buffs.poly > 0);
    if (f && f.cardAscensionTier === 'samsara' && typeof f.n === 'string' && f.n.indexOf('\u8f2a\u8ff4\u30fb') === 0) f.n = f.n.slice(3);   
    if (safe || !on) { if (s.samsaraFight) s.samsaraFight = 0; return false; }
    try { var rf = rowFor(f); if (rf && repairedCloth(rf.id, actor)) { if (s.samsaraFight) s.samsaraFight = 0; return false; } } catch (e) {}
    s.samsaraFight = (Number(s.samsaraFight) || 0) + step;
    if (s.samsaraFight < SAMSARA_FIGHT) return false;
    s.samsaraFight = 0; s.samsaraCdUntil = Date.now() + SAMSARA_CD;
    actor.poly = null; actor.buffs.poly = 0;
    say('\u4e09\u5341\u5206\u9418\u7684\u93d6\u6230\u71c3\u76e1\u4e86\u8056\u8863\u7684\u661f\u5149\uff0c\u8056\u8863\u81ea\u4f60\u8eab\u4e0a\u525d\u96e2\u3002\uff08\u51b7\u537b 30 \u5206\u9418\uff0c\u671f\u9593\u53ea\u80fd\u501f\u7528\u5176\u4ed6\u5f62\u8c8c\uff09');
    try { if (typeof calcStats === 'function') calcStats(); } catch (e) {}
    return true;
  }
  
  function clothTierName(id) { try { var CP = window.LineageClothProgression, t = CP && CP.label ? CP.label(player, id) : '\u5df2\u89e3\u9664\u5c01\u5370'; if (/^(\u795e\u8056\u8863|\u8840\u9b54\u8056\u8863|\u9435\u8056\u8863)$/.test(t) && window.__afkT3Opened && window.__afkT3Opened(player)) t = '\u5323\u4e4b\u8056\u8863\uff08' + t + '\uff09'; return t; } catch (e) { return '\u5df2\u89e3\u9664\u5c01\u5370'; } }
  
  function holyCloth(id, actor) { var c = actor && actor.cardAscension && actor.cardAscension.cloth && actor.cardAscension.cloth[id]; return !!(c && c.ex) && owned(id, actor) && !sealed(id, actor); }
  function clothStarsOf(id, actor) { var s = actor && actor.cardAscension && actor.cardAscension.clothStars; return Math.max(0, Math.min(3, Number(s && s[id]) || 0)); }
  function starTxt(n) { var t = ''; for (var i = 0; i < 3; i++) t += i < n ? '\u2605' : '\u2606'; return t; }
  window.__afkClothStarTxt = function (id, actor) { return starTxt(clothStarsOf(id, actor || player)); };
  window.__afkClothThumb = function (name, on, actor) {
    actor = actor || player;
    try { var fa = Object.create(actor); fa._faceD = 5;   
      var hf = on && window.__afkHolyClothForm && window.__afkHolyClothForm(fa, name);
      if (hf && hf.base) return '<span class="afk-v3-thumb" style="display:flex;width:100%;height:112px;overflow:hidden;align-items:flex-end;justify-content:center"><img loading="lazy" alt="" src="' + escape(hf.base + 'idle_0.png') + '" style="max-height:112px;max-width:100%;image-rendering:pixelated" onerror="this.style.visibility=\'hidden\'"></span>'; } catch (e) {}
    return window.__afkFormThumb ? window.__afkFormThumb(name, on) : '';
  };
  function sealed(id, actor) { return owned(id, actor) && !!(data(actor).sealed || {})[id]; }
  function rateOf(tier, actor) { var b = tier === 'spacetime' ? Math.max(0, Number((data(actor).bonus || {}).spacetime) || 0) : 0; return Math.min(tier === 'spacetime' ? ST_CAP : 1, RULES[tier].rate + b); }
  function listOwned(actor) { return TIERS.reduce(function (out,t) { return out.concat(catalog[t].filter(function (r) { return owned(r.id,actor); })); },[]); }
  function diamondFull(actor) { var ns=monsterNames(); return !!ns.length && ns.every(function (n) { return diamondOwned(n,actor); }); }
  function completedRegions(actor) {
    return CARD_REGIONS.filter(function(r){var ns=CARD_REGION_MOBS[r.key]||[];return ns.length>0&&ns.every(function(n){return diamondOwned(n,actor);});}).map(function(r){return {key:r.key,n:r.name};});
  }
  function unlocked(tier, actor) {
    var s=data(actor), o=s.owned||{};
    if ((s.unlocked||{})[tier]) return true;
    
    if (tier==='mythic') return platinumRegion(actor);
    if (tier==='samsara') return poolOf('spacetime').length>0 && poolOf('spacetime').every(function (r) { return !!o[r.id]; });   
    var half=Math.ceil(catalog.mythic.length/2);
    return catalog.mythic.length>0 && catalog.mythic.filter(function (r) { return !!o[r.id]; }).length>=half;
  }
  function syncUnlocks(actor) {
    actor=actor||player;
    if (!actor || !actor.cls) return false;
    var changes=TIERS.filter(function (t) { return unlocked(t,actor) && !(data(actor).unlocked||{})[t]; });
    if (!changes.length) return false;
    var s=data(actor,true);changes.forEach(function(t){s.unlocked[t]=true;});return true;
  }
  function excessCards(actor) {
    actor=actor||player;
    return (actor && actor.inv || []).filter(function (it) {
      var d=it&&DB.items[it.id];
      return !!(d && d.eff==='card' && d.cardTier===5 && !it.lock && count(it)>0 && diamondOwned(d.cardMob,actor));
    });
  }
  function platinumRegion(actor) {
    try { return CARD_REGIONS.some(function (r) { return (CARD_REGION_MOBS[r.key]||[]).length>0 && typeof cardRegionTier==='function' && cardRegionTier(r.key)>=4; }); } catch (e) { return false; }
  }
  
  function matCards(tier, actor) {
    actor=actor||player;
    if (tier==='spacetime'||tier==='samsara') return excessCards(actor);
    return (actor && actor.inv || []).filter(function (it) {
      var d=it&&DB.items[it.id]; if (!d || it.lock || count(it)<=0) return false;
      if (tier==='mythic') return d.eff==='afk_pcard' && d.pcardTier===3;
      return d.eff==='card' && d.cardTier===4 && typeof cardDexTier==='function' && cardDexTier(d.cardMob)>=4;
    });
  }
  function matCount(tier, actor) { return matCards(tier,actor).reduce(function (n,it) { return n+count(it); },0); }
  function excessCount(actor) { return excessCards(actor).reduce(function (n,it) { return n+count(it); },0); }
  function itemCount(id, actor) { return (actor && actor.inv || player.inv || []).reduce(function (n,it) { return n+(it.id===id&&!it.lock?count(it):0); },0); }
  function take(pool,n) {
    if (pool.reduce(function (v,it) { return v+count(it); },0)<n) return false;
    pool.forEach(function (it) { var q=Math.min(n,count(it));if(q){it.cnt=count(it)-q;n-=q;} });
    player.inv=player.inv.filter(function (it) { return count(it)>0; });
    if (typeof resetCatchupGainItemIndex==='function') resetCatchupGainItemIndex();
    return true;
  }
  function rng(actor,tier,seq,purpose) {
    var key=String(actor.enSeed||'card')+'|cardAscension|'+tier+'|'+seq+'|'+purpose;
    if (typeof _seededFloat==='function') return _seededFloat(key);
    var h=2166136261;for(var i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);h^=h>>>16;return (h>>>0)/4294967296;
  }
  function ready() {
    if (!enabled()) return '\u8acb\u5148\u958b\u555f\u947d\u77f3\u8b8a\u8eab\u8207\u9ad8\u968e\u5361\u5408\u6210\u3002';
    if (!player || !player.cls) return '\u8acb\u5148\u8f09\u5165\u89d2\u8272\u3002';
    if (player.dead) return '\u8acb\u5148\u5fa9\u6d3b\u3002';
    if (typeof inAbsBarrier==='function' && inAbsBarrier()) return '\u7d55\u5c0d\u5c4f\u969c\u671f\u9593\u7121\u6cd5\u4f7f\u7528\u9053\u5177\u3002';
    if (typeof _roleSaveAllowed==='function' && !_roleSaveAllowed()) return '\u89d2\u8272\u5b58\u6a94\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u8f09\u5165\u89d2\u8272\u3002';
    return '';
  }
  function refresh() {
    try { if (typeof calcStats==='function') calcStats(); } catch(e){}
    try { renderTabs(true);updateUI(); } catch(e){}
    var p=document.getElementById('afk-card-ascension-synth');if(p)renderSynth(p.parentElement);
    if(document.getElementById('afk-card-ascension-collection'))drawCollection();
    try{var cx=document.getElementById('afk-codex');if(cx&&window.AFK_CARD_CODEX)AFK_CARD_CODEX.renderBook(cx.parentElement);}catch(e){}   
  }
  function transaction(action) {
    var error=ready();if(error)return {ok:false,msg:error};
    if(typeof catchupActive==='function'&&catchupActive())return {ok:false,msg:'\u6b63\u5728\u7d50\u7b97\u6230\u9b25\u9032\u5ea6\uff0c\u8acb\u7a0d\u5f8c\u518d\u5408\u6210\u6216\u514c\u63db\u3002'};
    if(busy)return {ok:false,msg:'\u4e0a\u4e00\u7b46\u5408\u6210\u5c1a\u672a\u5b8c\u6210\u3002'};
    busy=true;
    var inv=clone(player.inv),old=clone(player.cardAscension),dex=clone(player.cardDex),misc=clone(player.miscDex),dexV=player.cardDexV,result,committed=false;
    
    
    
    var cardSave=window.saveCardDex,miscSave=window.saveMiscDex,cardDirty=false,miscDirty=false;
    if(typeof cardSave==='function')window.saveCardDex=function(){cardDirty=true;};
    if(typeof miscSave==='function')window.saveMiscDex=function(){miscDirty=true;};
    function rollback(){
      player.inv=inv;
      [['cardAscension',old],['cardDex',dex],['miscDex',misc],['cardDexV',dexV]].forEach(function(pair){if(pair[1]===undefined)delete player[pair[0]];else player[pair[0]]=pair[1];});
      if(typeof resetCatchupGainItemIndex==='function')resetCatchupGainItemIndex();
    }
    try {
      result=action();
      if(!result || !result.ok)return result||{ok:false,msg:'\u76ee\u524d\u7121\u6cd5\u5b8c\u6210\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002'};
      syncUnlocks(player);
      if(typeof saveGame==='function' && saveGame()===false) {
        
        
        var saved=null;try { saved=JSON.parse(_saveUnwrap(_lzGet('lineage_idle_save_'+currentSlot)).payload).p; } catch(e){}
        if(!saved || JSON.stringify(saved.cardAscension)!==JSON.stringify(player.cardAscension) || JSON.stringify(saved.inv)!==JSON.stringify(player.inv)) {
          rollback();
          return {ok:false,msg:'\u9032\u5ea6\u672a\u80fd\u5132\u5b58\uff0c\u6750\u6599\u5df2\u4fdd\u7559\uff1b\u8acb\u5099\u4efd\u9032\u5ea6\u5f8c\u518d\u8a66\u3002'};
        }
      }
      committed=true;
      return result;
    } catch(e) {
      rollback();
      console.warn('[AFK-card-ascension] Transaction failed.',e);
      return {ok:false,msg:'\u672c\u6b21\u64cd\u4f5c\u672a\u5b8c\u6210\uff0c\u6750\u6599\u5df2\u4fdd\u7559\u3002'};
    } finally {
      if(typeof cardSave==='function')window.saveCardDex=cardSave;
      if(typeof miscSave==='function')window.saveMiscDex=miscSave;
      if(committed){if(cardDirty)cardSave();if(miscDirty)miscSave();}
      busy=false;refresh();
    }
  }
  function randomDiamond(tier,purpose) {
    var s=data(player,true),seq=integer(s.rewardSeq)+1;s.rewardSeq=seq;
    var ns=monsterNames().filter(function(n){return !!DB.items[cardId(n,5)];});
    if(!ns.length)throw Error('No ordinary diamond refund pool');
    var n=ns[Math.floor(rng(player,tier,seq,purpose)*ns.length)];
    acquireCard(n,5,1);
    return {kind:'diamond',id:cardId(n,5),n:n+' \u7684\u947d\u77f3\u5361'};
  }
  
  var MAX_COPIES=8;
  function copiesOf(id,actor){var s=data(actor);if(!(s.owned||{})[id])return 0;return Math.max(1,Math.min(MAX_COPIES,integer((s.copies||{})[id])||1));}
  function starsOf(id,actor){return Math.max(0,copiesOf(id,actor)-1);}
  function randomMissingDiamond(tier,purpose) {
    var s=data(player,true),seq=integer(s.rewardSeq)+1;s.rewardSeq=seq;
    var ns=monsterNames().filter(function(n){return !!DB.items[cardId(n,5)]&&!diamondOwned(n,player);});
    if(!ns.length)return randomDiamond(tier,purpose);
    var n=ns[Math.floor(rng(player,tier,seq,purpose)*ns.length)];
    acquireCard(n,5,1);
    return {kind:'diamond',id:cardId(n,5),n:n+' \u7684\u947d\u77f3\u5361'};
  }
  function grant(row, starDuplicate) {
    var s=data(player,true);if(!s.copies||typeof s.copies!=='object')s.copies={};
    if(!starDuplicate&&(s.owned||{})[row.id]&&s.sealed[row.id]){delete s.sealed[row.id];if(row.tier==='samsara')s.copies[row.id]=2;return {kind:'unseal',id:row.id,n:row.n};}
    if(!(s.owned||{})[row.id]&&row.tier==='samsara'){s.owned[row.id]=true;s.copies[row.id]=1;s.sealed[row.id]=true;return {kind:'sealed',id:row.id,n:row.n};}
    if((s.owned||{})[row.id]&&row.tier==='samsara'){var dup=randomDiamond(row.tier,'duplicate');dup.kind='duplicate';dup.cardId=row.id;return dup;}
    if((s.owned||{})[row.id]) {
      var c=copiesOf(row.id,player);
      if(c<MAX_COPIES){s.copies[row.id]=c+1;return {kind:'star',id:row.id,n:row.n,stars:c};}
      var duplicate=randomDiamond(row.tier,'duplicate');duplicate.kind='duplicate';duplicate.cardId=row.id;return duplicate;
    }
    s.owned[row.id]=true;s.copies[row.id]=1;
    return {kind:'unlock',id:row.id,n:row.n};
  }
  function rewardText(r,tierName){
    if(!r)return '';
    if(r.kind==='star')return '\u300c'+r.n+'\u300d\u7684\u9b42\u5f71\u53c8\u51dd\u5be6\u4e86\u4e00\u5206\uff08\u5361\u518a '+r.stars+' \u661f'+(r.stars>=7?'·\u6eff\u661f':'')+'\uff09\u3002';
    if(r.kind==='duplicate')return '\u300c'+(byId[r.cardId]?byId[r.cardId].n:'\u9019\u5f35\u5361')+'\u300d\u5df2'+(byId[r.cardId]&&byId[r.cardId].tier==='samsara'?'\u89e3\u9664\u5c01\u5370':'\u6eff 7 \u661f')+'\uff0c\u8fd4\u9084\u300c'+r.n+'\u300d\u3002';
    if(r.kind==='unlock')return '\u5361\u518a\u4e2d\u300c'+r.n+'\u300d\u7684\u4e00\u9801\u4eae\u4e86\u8d77\u4f86\u2014\u2014\u9019\u526f\u5f62\u8c8c\u5f9e\u6b64\u5c6c\u65bc\u4f60\u3002';
    if(r.kind==='sealed')return '\u300c'+r.n+'\u300d\u964d\u81e8\u4e86\uff0c\u537b\u4ecd\u6c89\u7761\u5728\u5c01\u5370\u4e4b\u4e2d\uff08\u6548\u679c\u6e1b\u534a\uff0f\u5c01\u5370\u8056\u8863\uff09\uff1b\u518d\u5f97\u4e00\u6b21\uff0c\u65b9\u80fd\u559a\u9192\u3002';
    if(r.kind==='unseal')return '\u5c01\u5370\u788e\u88c2\uff0c\u300c'+r.n+'\u300d\u775c\u958b\u96d9\u773c\uff0c\u5b8c\u6574\u7684\u529b\u91cf\u56de\u5230\u4e86\u5b83\u8eab\u4e0a\u3002';
    if(r.kind==='multi')return r.list.map(function(x){return '\u300c'+x.n+'\u300d';}).join('\u3001');
    return '\u4f60\u5f97\u5230\u4e86\u300c'+r.n+'\u300d\u3002';
  }
  function status(actor) {
    actor=actor||player;var s=data(actor),ns=monsterNames();
    return {diamonds:ns.filter(function(n){return diamondOwned(n,actor);}).length,total:ns.length,completedRegions:completedRegions(actor),excess:excessCount(actor),fragments:itemCount(FRAGMENT,actor),diamondShards:itemCount(DSHARD,actor),spacetimeShards:itemCount(STSHARD,actor),tiers:TIERS.map(function(t){var fail=Math.min(10,integer((s.failures||{})[t]));return {tier:t,n:RULES[t].n,rate:rateOf(t,actor),unlocked:unlocked(t,actor),failures:fail,guaranteed:fail>=10,attempts:integer((s.attempts||{})[t]),mat:matCount(t,actor),owned:poolOf(t).filter(function(r){return owned(r.id,actor);}).length,total:poolOf(t).length};})};
  }
  function synthStep(tier) {
      if(TIERS.indexOf(tier)<0 || !catalog[tier].length)return {ok:false,msg:'\u6b64\u968e\u5361\u7247\u5c1a\u672a\u958b\u653e\u3002'};
      if(!unlocked(tier,player))return {ok:false,msg:tier==='mythic'?'\u8acb\u5148\u8b93\u4efb\u4e00\u5730\u5340\u7684\u602a\u7269\u5716\u9451\u5168\u90e8\u9054\u5230\u767d\u91d1\u5361\u3002':tier==='samsara'?'\u8acb\u5148\u6536\u96c6\u5168\u90e8 '+poolOf('spacetime').length+' \u7a2e\u6642\u7a7a\u8b8a\u8eab\u3002':'\u8acb\u5148\u6536\u96c6\u4e00\u534a\u7684\u795e\u8a71\u8b8a\u8eab\uff08'+Math.ceil(catalog.mythic.length/2)+' \u7a2e\uff09\u3002'};
      if(matCount(tier,player)<5)return {ok:false,msg:'\u9700\u8981 5 \u5f35\u672a\u9396\u5b9a\u7684'+RULES[tier].mat+'\u3002'};
      var s=data(player,true),seq=integer(s.attempts[tier])+1,pity=integer(s.failures[tier])>=10;
      var success=pity || rng(player,tier,seq,'success')<rateOf(tier,player);
      if(!take(matCards(tier,player),5))return {ok:false,msg:'\u6750\u6599\u6578\u91cf\u5df2\u6539\u8b8a\uff0c\u8acb\u91cd\u8a66\u3002'};
      s.attempts[tier]=seq;s.failures[tier]=success?0:Math.min(10,integer(s.failures[tier])+1);
      var reward=null;
      if(success){
        var rows=poolOf(tier);
        reward=grant(rows[Math.floor(rng(player,tier,seq,'card')*rows.length)]);
        if(tier==='spacetime')s.bonus.spacetime=0;
      }
      else if(tier==='mythic'){reward=null;}
      else if(tier==='celestial'){gainItem(DSHARD,1,true,true);reward={kind:'item',id:DSHARD,n:'\u947d\u77f3\u5361\u788e\u7247'};}
      else if(tier==='spacetime'){
        s.bonus.spacetime=Math.min(ST_CAP-RULES.spacetime.rate,(Number(s.bonus.spacetime)||0)+ST_BONUS);
        gainItem(STSHARD,1,true,true);reward={kind:'item',id:STSHARD,n:'\u6642\u7a7a\u8b8a\u8eab\u788e\u7247'};
      }
      else if(tier==='samsara'){gainItem(STSHARD,1,true,true);reward={kind:'item',id:STSHARD,n:'\u6642\u7a7a\u8b8a\u8eab\u788e\u7247'};}
      return {ok:true,tier:tier,success:success,guaranteed:pity,spent:5,failures:s.failures[tier],reward:reward};
  }
  function synthesize(tier) {
    var result=transaction(function(){return synthStep(tier);});
    if(result.ok){say(result.success?rewardText(result.reward):'\u5149\u8292\u6f70\u6563\uff0c\u4e94\u5f35'+RULES[tier].mat+'\u5728\u638c\u4e2d\u5316\u70ba\u5875\u57c3'+(result.reward?'\uff1b\u9918\u71fc\u88e1\u7559\u4e0b\u4e86\u300c'+result.reward.n+'\u300d\u3002':'\u3002')+(tier==='spacetime'?'\u6642\u7a7a\u7684\u7e2b\u9699\u53c8\u9b06\u52d5\u4e86\u4e9b\uff08\u4e0b\u6b21\u6210\u529f\u7387 '+Math.round(rateOf('spacetime',player)*100)+'%\uff09\u3002':''));}
    else if(result.msg)say(result.msg);
    return result;
  }
  
  var ALL_CAP=2000;
  function synthesizeAll(tier) {
    var result=transaction(function(){
      var first=synthStep(tier);if(!first.ok)return first;
      var runs=[first];
      while(runs.length<ALL_CAP&&unlocked(tier,player)&&matCount(tier,player)>=5){var r=synthStep(tier);if(!r.ok)break;runs.push(r);}
      return {ok:true,tier:tier,runs:runs,spent:runs.length*5};
    });
    if(result.ok){
      var runs=result.runs,ok=runs.filter(function(r){return r.success;}),items={};
      runs.forEach(function(r){if(r.reward&&r.reward.kind==='item')items[r.reward.n]=(items[r.reward.n]||0)+1;});
      var lines=ok.map(function(r){return rewardText(r.reward);}).filter(Boolean);
      var head='\u4e00\u53e3\u6c23\u5408\u6210'+RULES[tier].n+'\u5361 '+runs.length+' \u6b21\uff08\u7528\u6389 '+result.spent+' \u5f35'+RULES[tier].mat+'\uff09\uff1a\u6210\u529f '+ok.length+' \u6b21\u3001\u5931\u6557 '+(runs.length-ok.length)+' \u6b21\u3002';
      var tail=Object.keys(items).map(function(n){return '\u300c'+n+'\u300d×'+items[n];}).join('\u3001');
      say(head+(lines.length?'<br>'+lines.join('<br>'):'')+(tail?'<br>\u5931\u6557\u7684\u9918\u71fc\u7559\u4e0b\uff1a'+tail+'\u3002':''));
    }else if(result.msg)say(result.msg);
    return result;
  }
  function acquire(id) {
    return transaction(function(){var row=byId[id];if(!row)return {ok:false,msg:'\u627e\u4e0d\u5230\u9019\u5f35\u5361\u7247\u3002'};return {ok:true,reward:grant(row)};});
  }
  
  
  function grantClothVoucher(id,mode) {
    var row=byId[id];
    if(!window.AFK_CARD_CODEX||!window.AFK_CARD_CODEX.isOpen(player))return {ok:false,msg:'\u8b8a\u8eab\u5361\u518a\u9084\u6c92\u958b\u653e'};
    if(!row||row.tier!=='samsara'||row.unique)return {ok:false,msg:'\u8acb\u9078\u64c7\u4e00\u4ef6\u8056\u8863'};
    var s=data(player,true);
    if(mode==='pick'){if(owned(id,player))return {ok:false,msg:'\u4f60\u5df2\u7d93\u6709\u9019\u4ef6\u8056\u8863\u4e86'};}
    else {if(!owned(id,player))return {ok:false,msg:'\u4f60\u9084\u6c92\u6709\u9019\u4ef6\u8056\u8863'};if(!s.sealed||!s.sealed[id])return {ok:false,msg:'\u9019\u4ef6\u8056\u8863\u5df2\u7d93\u89e3\u9664\u5c01\u5370\u4e86'};}
    var result=grant(row,false);syncUnlocks(player);
    return {ok:true,reward:result,text:rewardText(result)};
  }
  function grantSignInCard(tier,id) {
    var row=byId[id];
    if(!window.AFK_CARD_CODEX.isOpen(player)||!['mythic','celestial','spacetime'].includes(tier)||!row||row.tier!==tier||row.unique||row.id==='spacetime_giltas')throw Error('\u7121\u6cd5\u9818\u53d6\u9019\u5f35\u7c3d\u5230\u5361');
    var result=grant(row,true);syncUnlocks(player);
    return rewardText(result);
  }
  function exchangeFragments() {
    var result=transaction(function(){
      var pool=player.inv.filter(function(it){return it.id===FRAGMENT&&!it.lock;});
      if(!take(pool,10))return {ok:false,msg:'\u9700\u8981 10 \u679a\u672a\u9396\u5b9a\u7684\u5929\u4e0a\u81ea\u9078\u788e\u7247\u3002'};
      gainItem(CHOICE,1,true,true);return {ok:true,spent:10,reward:{id:CHOICE,n:'\u5929\u4e0a\u5361\u81ea\u9078'}};
    });
    say(result.ok?'\u5341\u679a\u788e\u7247\u62fc\u56de\u4e86\u4e00\u9053\u5929\u5149\uff0c\u63db\u5f97\u4e00\u5f35\u5929\u4e0a\u5361\u81ea\u9078\u3002':result.msg);return result;
  }
  function exchangeDiamondShards() {
    var result=transaction(function(){
      var pool=player.inv.filter(function(it){return it.id===DSHARD&&!it.lock;});
      if(!take(pool,DSHARD_COST))return {ok:false,msg:'\u9700\u8981 '+DSHARD_COST+' \u679a\u672a\u9396\u5b9a\u7684\u947d\u77f3\u5361\u788e\u7247\u3002'};
      return {ok:true,spent:DSHARD_COST,reward:randomMissingDiamond('celestial','shard')};
    });
    say(result.ok?'\u788e\u7247\u76f8\u4e92\u5438\u5f15\u3001\u7194\u70ba\u4e00\u9ad4\u2014\u2014\u300c'+result.reward.n+'\u300d\u3002':result.msg);return result;
  }
  function chooseSpacetime(id) {
    var result=transaction(function(){
      var row=byId[id];if(!row||row.tier!=='spacetime'||row.unique)return {ok:false,msg:'\u8acb\u9078\u64c7\u4e00\u7a2e\u6642\u7a7a\u8b8a\u8eab\u3002'};
      if(sealed(id,player))return {ok:false,msg:'\u9019\u500b\u8b8a\u8eab\u9084\u5728\u5c01\u5370\u4e2d\uff0c\u8acb\u6539\u7528 '+ST_UNSEAL+' \u679a\u788e\u7247\u89e3\u9664\u5c01\u5370\u3002'};
      var pool=player.inv.filter(function(it){return it.id===STSHARD&&!it.lock;});
      if(!take(pool,ST_PICK))return {ok:false,msg:'\u9700\u8981 '+ST_PICK+' \u679a\u672a\u9396\u5b9a\u7684\u6642\u7a7a\u8b8a\u8eab\u788e\u7247\u3002'};
      var s=data(player,true);
      if(!owned(id,player)){s.owned[id]=true;if(!s.copies)s.copies={};s.copies[id]=1;s.sealed[id]=true;return {ok:true,reward:{kind:'sealed',id:id,n:row.n}};}
      return {ok:true,reward:grant(row)};
    });
    say(result.ok?rewardText(result.reward):result.msg);if(result.ok&&document.getElementById('afk-card-ascension-modal'))openSpacetimePick();return result;
  }
  function unsealSpacetime(id) {
    var result=transaction(function(){
      var row=byId[id];if(!row||row.tier!=='spacetime'||!sealed(id,player))return {ok:false,msg:'\u9019\u500b\u6642\u7a7a\u8b8a\u8eab\u6c92\u6709\u5c01\u5370\u3002'};
      var pool=player.inv.filter(function(it){return it.id===STSHARD&&!it.lock;});
      if(!take(pool,ST_UNSEAL))return {ok:false,msg:'\u9700\u8981 '+ST_UNSEAL+' \u679a\u672a\u9396\u5b9a\u7684\u6642\u7a7a\u8b8a\u8eab\u788e\u7247\u3002'};
      delete data(player,true).sealed[id];return {ok:true,reward:{kind:'unseal',id:id,n:row.n}};
    });
    say(result.ok?rewardText(result.reward):result.msg);if(result.ok&&document.getElementById('afk-card-ascension-modal'))openSpacetimePick();return result;
  }
  function chooseReward(uid,id) {
    var result=transaction(function(){
      var it=player.inv.find(function(x){return x.uid===uid;}),row=byId[id];
      if(!it || (it.id!==CHOICE && it.id!==ANYCHOICE) || it.lock || count(it)<1)return {ok:false,msg:'\u8acb\u5148\u6e96\u5099\u672a\u9396\u5b9a\u7684\u81ea\u9078\u5361\u3002'};
      if(it.id===ANYCHOICE){if(!row || row.unique || ['mythic','spacetime','celestial'].indexOf(row.tier)<0)return {ok:false,msg:'\u8acb\u9078\u64c7\u4e00\u5f35\u795e\u8a71\u3001\u6642\u7a7a\u6216\u5929\u4e0a\u5361\u3002'};}
      else if(!row || row.tier!=='celestial')return {ok:false,msg:'\u8acb\u9078\u64c7\u4e00\u5f35\u5929\u4e0a\u5361\u3002'};
      take([it],1);return {ok:true,reward:grant(row)};
    });
    say(result.ok?rewardText(result.reward):result.msg);
    if(result.ok)closeCollection();return result;
  }
  function chooseDiamondReward(uid,name) {
    var result=transaction(function(){
      var it=player.inv.find(function(x){return x.uid===uid;});
      if(!it||it.id!==DIAMOND_CHOICE||it.lock||count(it)<1)return {ok:false,msg:'\u8acb\u5148\u6e96\u5099\u672a\u9396\u5b9a\u7684\u947d\u77f3\u5361\u81ea\u9078\u3002'};
      if(!isMonster(name)||diamondOwned(name,player)||!DB.items[cardId(name,5)])return {ok:false,msg:'\u8acb\u9078\u64c7\u5c1a\u672a\u767b\u9304\u947d\u77f3\u5361\u7684\u602a\u7269\u3002'};
      take([it],1);acquireCard(name,5,1);return {ok:true,reward:{id:cardId(name,5),n:name+' \u7684\u947d\u77f3\u5361'}};
    });
    say(result.ok?'\u300c'+result.reward.n+'\u300d\u88ab\u6536\u9032\u4e86\u5361\u518a\u3002':result.msg);if(result.ok)closeCollection();return result;
  }
  function registerCatalog(input) {
    TIERS.forEach(function(t){(input&&input[t]||[]).forEach(function(spec){
      if(!spec || !spec.id || !spec.n || !spec.form)throw Error('Invalid '+t+' card definition');
      var row=Object.assign({},clone(spec),{id:String(spec.id),n:String(spec.n),tier:t,form:clone(spec.form),desc:String(spec.desc||'')});
      row.form.n=row.form.n||row.n;row.form.cardAscensionId=row.id;row.form.cardAscensionTier=t;
      var existing=byId[row.id];if(existing){catalog[existing.tier]=catalog[existing.tier].filter(function(x){return x.id!==row.id;});delete byName[existing.form.n];}
      if(byName[row.form.n] && byName[row.form.n].id!==row.id)throw Error('Duplicate card form name '+row.form.n);
      byId[row.id]=row;byName[row.form.n]=row;catalog[t].push(row);
      var itemId='afk_asc_card_'+row.id;row.itemId=itemId;
      DB.items[itemId]={n:row.n+'\u7684'+RULES[t].n+'\u5361',type:'misc',eff:'afk_asc_card',cardAscensionId:row.id,p:0,gachaWeight:0,c:'text-yellow-300',img:'assets/icons/items/'+({mythic:'\u91d1\u5361',celestial:'\u767d\u91d1\u5361',spacetime:'\u947d\u767d\u91d1\u5e7b\u5316',samsara:'\u947d\u77f3\u5361'}[t]||'\u947d\u77f3\u5361')+'.png',
        d:'\u5c01\u5b58\u8457\u300c'+row.n+'\u300d\u5f62\u8c8c\u7684'+RULES[t].n+'\u5361\u3002'+(t==='samsara'?'\u4f7f\u7528\u5f8c\u53d6\u5f97\u5c01\u5370\u8056\u8863\uff1b\u518d\u53d6\u5f97\u4e00\u6b21\u5373\u53ef\u89e3\u9664\u5c01\u5370\uff0c\u89e3\u5c01\u5f8c\u91cd\u8907\u53d6\u5f97\u8fd4\u9084 1 \u5f35\u96a8\u6a5f\u947d\u77f3\u5361\u3002':'\u4f7f\u7528\u5f8c\u6c38\u4e45\u89e3\u9396\u9019\u500b\u8b8a\u8eab\uff1b\u518d\u6b21\u53d6\u5f97\u5728\u5361\u518a\u5347 1 \u661f\uff0c\u6eff 7 \u661f\u5f8c\u8fd4\u9084 1 \u5f35\u96a8\u6a5f\u947d\u77f3\u5361\u3002')};
      if(typeof MISC_BOOK_EXCLUDED!=='undefined')MISC_BOOK_EXCLUDED[itemId]=true;
    });});
    return TIERS.reduce(function(n,t){return n+catalog[t].length;},0);
  }
  function rowFor(form) { return form && (byId[form.cardAscensionId]||byName[form.n]); }
  function relevant(form) { return !!(form && (rowFor(form)||form.cardMonster||isMonster(form.n))); }
  function canUseForm(form,actor) {
    actor=actor||player;if(typeof form==='string')form={n:form};if(!form)return false;
    var WCloth;var row=rowFor(form);if(row){
      if(form.n&&form.n!==row.form.n)return false;
      
      if(form.cardNativeLevel!=null&&Number(form.cardNativeLevel)!==Number(row.form.cardNativeLevel))return false;
      if(row.tier==='samsara'&&((WCloth=window.LineageClothProgression)&&!WCloth.canWear(row.id,actor)||samsaraCd(actor)>0&&!repairedCloth(row.id,actor)))return false;   
      return owned(row.id,actor);
    }
    var nm=form.cardMonster||form.n;if(isMonster(nm))return formOk(nm,actor);
    return true;
  }
  function resolve(form,actor) {
    if(!form)return null;var row=rowFor(form);
    if(row)return canUseForm(form,actor)?clone(row.form):null;
    var nm=form.cardMonster||form.n;
    if(isMonster(nm))return formOk(nm,actor)?clone(monsterForm(nm)):null;
    return clone(form);
  }
  function active(actor) {
    actor=actor||player;
    if(!enabled() || !actor || actor._setPoly || !actor.buffs || !(actor.buffs.poly>0) || !actor.poly)return null;
    var row=rowFor(actor.poly);return row && canUseForm(actor.poly,actor)?row:null;
  }
  function normalize(actor) {
    if(!actor || !actor.poly || !actor.buffs || !(actor.buffs.poly>0) || !relevant(actor.poly))return;
    var f=resolve(actor.poly,actor);
    if(f)actor.poly=f;else{actor.poly=null;actor.buffs.poly=0;}
  }
  function clearDisabledForm(actor) {
    if(actor&&actor.poly&&(actor.poly.cardAscensionId||actor.poly.cardMonster)){actor.poly=null;if(actor.buffs)actor.buffs.poly=0;return true;}return false;
  }

  DB.items[ANYCHOICE]={n:'\u8b8a\u8eab\u5361\u81ea\u9078\uff08\u795e\u8a71\uff0f\u6642\u7a7a\uff0f\u5929\u4e0a\uff09',type:'misc',eff:'afk_asc_choice',p:0,gachaWeight:0,c:'text-yellow-300',img:'assets/icons/items/\u767d\u91d1\u5361.png',d:'\u6620\u8457\u4e09\u7a2e\u5149\u7684\u7a7a\u767d\u5361\u9762\u3002\u53ef\u81ea\u9078\u4e00\u5f35\u795e\u8a71\u3001\u6642\u7a7a\u6216\u5929\u4e0a\u5361\uff1a\u6c92\u6709\u7684\u6c38\u4e45\u89e3\u9396\uff0c\u5df2\u6709\u7684\u5347 1 \u661f\u3002'};
  DB.items[CHOICE]={n:'\u5929\u4e0a\u5361\u81ea\u9078',type:'misc',eff:'afk_asc_choice',p:0,gachaWeight:0,c:'text-yellow-300',img:'assets/icons/items/\u767d\u91d1\u5361.png',d:'\u4ee5\u5929\u754c\u7fbd\u6bdb\u51dd\u6210\u7684\u7a7a\u767d\u5361\u9762\uff0c\u7b49\u5f85\u88ab\u5beb\u4e0a\u4e00\u500b\u540d\u5b57\u3002\u53ef\u81ea\u9078\u4e00\u5f35\u5929\u4e0a\u5361\uff1a\u6c92\u6709\u7684\u6c38\u4e45\u89e3\u9396\uff0c\u5df2\u6709\u7684\u5347 1 \u661f\u3002'};
  DB.items[FRAGMENT]={n:'\u5929\u4e0a\u81ea\u9078\u788e\u7247',type:'misc',eff:'afk_asc_fragment',p:0,gachaWeight:0,c:'text-violet-300',img:'assets/icons/items/\u683c\u5229\u82ac\u7fbd\u6bdb.png',d:'\u788e\u88c2\u7684\u5929\u754c\u5361\u9762\uff0c\u908a\u7de3\u4ecd\u900f\u8457\u5fae\u5149\u3002\u96c6\u6eff 10 \u679a\u4f7f\u7528\uff0c\u63db\u53d6 1 \u5f35\u5929\u4e0a\u5361\u81ea\u9078\u3002'};
  DB.items[DIAMOND_CHOICE]={n:'\u947d\u77f3\u5361\u81ea\u9078\uff08\u672a\u6536\u85cf\uff09',type:'misc',eff:'afk_asc_diamond_choice',p:0,gachaWeight:0,c:'c-card-diamond',img:'assets/icons/items/\u947d\u77f3\u5361.png',d:'\u6620\u8457\u842c\u5343\u9b54\u7269\u5012\u5f71\u7684\u947d\u77f3\u5238\u3002\u81ea\u9078\u4e00\u96bb\u5c1a\u672a\u767b\u9304\u947d\u77f3\u5361\u7684\u602a\u7269\uff08\u5df2\u767b\u9304\u666e\u5361\u81f3\u767d\u91d1\u5361\u4ecd\u53ef\u9078\uff09\uff1b\u82e5\u5df2\u5168\u6578\u767b\u9304\uff0c\u6b64\u5238\u6703\u7559\u5230\u6709\u65b0\u5361\u53ef\u9078\u3002'};
  DB.items[DSHARD]={n:'\u947d\u77f3\u5361\u788e\u7247',type:'misc',eff:'afk_asc_dshard',p:0,gachaWeight:0,c:'c-card-diamond',img:'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png',d:'\u5929\u4e0a\u5361\u5408\u6210\u5931\u6557\u6642\u8ff8\u843d\u7684\u947d\u77f3\u788e\u5c51\uff0c\u4ecd\u6b98\u7559\u8457\u9b54\u7269\u7684\u9b42\u5f71\u3002\u96c6\u6eff 5 \u679a\u4f7f\u7528\uff0c\u5408\u6210 1 \u5f35\u96a8\u6a5f\u7684\u5c1a\u672a\u6536\u85cf\u947d\u77f3\u5361\u3002'};
  DB.items[STSHARD]={n:'\u6642\u7a7a\u8b8a\u8eab\u788e\u7247',type:'misc',eff:'afk_asc_stshard',p:0,gachaWeight:0,c:'text-violet-300',img:'assets/icons/items/\u6642\u7a7a\u88c2\u75d5\u788e\u7247.png',d:'\u81ea\u6642\u7a7a\u88c2\u9699\u525d\u843d\u7684\u788e\u7247\uff0c\u63e1\u5728\u638c\u4e2d\u80fd\u611f\u89ba\u5149\u9670\u5012\u6d41\u3002\u6642\u7a7a\uff0f\u8056\u8863\u5361\u5408\u6210\u5931\u6557\u6642\u53d6\u5f97\uff1a30 \u679a\u53ef\u6307\u5b9a 1 \u7a2e\u6642\u7a7a\u8b8a\u8eab\uff08\u5c01\u5370\u578b\u614b\uff0c\u6548\u679c\u6e1b\u534a\uff09\uff0c10 \u679a\u53ef\u89e3\u9664 1 \u7a2e\u6642\u7a7a\u8b8a\u8eab\u7684\u5c01\u5370\u3002'};
  [CHOICE,ANYCHOICE,FRAGMENT,DIAMOND_CHOICE,DSHARD,STSHARD].forEach(function(id){
    if(id===ANYCHOICE&&window.__afkOnlineClosed){if(typeof MISC_BOOK_EXCLUDED!=='undefined')MISC_BOOK_EXCLUDED[id]=true;return;}   
    if(typeof miscCatKey!=='function'||typeof MISC_CAT_ITEMS==='undefined')return;
    var k=miscCatKey(id,DB.items[id]);if(k&&MISC_CAT_ITEMS[k]&&!MISC_ITEM_CAT[id]){MISC_CAT_ITEMS[k].push(id);MISC_ITEM_CAT[id]=k;if(typeof OBTAINABLE_MISC!=='undefined')OBTAINABLE_MISC[id]=true;}
  });

  
  
  var oldFind=window.findPolyForm;
  window.findPolyForm=function(name){
    if(!enabled())return oldFind.apply(this,arguments);
    var row=byName[name];if(row)return {form:clone(row.form),color:'text-yellow-300'};
    var old=oldFind.apply(this,arguments);if(old)return old;
    var f=monsterForm(name);return f?{form:f,color:'c-card-diamond'}:null;
  };
  
  window.__afkPolyMismatch=function(p){try{if(enabled()&&p&&p.poly&&relevant(p.poly)){p._afkPolyLost=p.poly.n;if(p.buffs)p.buffs.poly=0;return null;}}catch(e){}return getPolyState();};
  var oldMatches=window.polyFormMatchesEquippedWeapon;
  window.polyFormMatchesEquippedWeapon=function(form){if(enabled()&&relevant(form))return canUseForm(form,player);return oldMatches.apply(this,arguments);};
  var oldCandidates=window.polyRandomCandidates;
  window.polyRandomCandidates=function(){
    var original=oldCandidates.apply(this,arguments);if(!enabled())return original;
    var pool=original.map(function(f){return resolve(f,player);}).filter(Boolean);
    if(!pool.length)pool=monsterNames().filter(function(n){return formOk(n,player);}).map(monsterForm).filter(Boolean);
    if(!pool.length)pool=listOwned(player).map(function(r){return clone(r.form);});
    return pool;
  };
  var oldState=window.getPolyState;
  window.getPolyState=function(dk,kurt){
    if(!enabled()||dk||kurt)return oldState.apply(this,arguments);
    var pool=polyRandomCandidates();if(!pool.length)return null;var f=pool[Math.floor(Math.random()*pool.length)];
    return makePolyState(f,f.c||'c-card-diamond');
  };
  var oldNamed=window.getPolyStateByName;
  window.getPolyStateByName=function(name){
    if(!enabled())return oldNamed.apply(this,arguments);
    var found=findPolyForm(name);if(found&&relevant(found.form)){var f=resolve(found.form,player);return f?makePolyState(f,f.c||'c-card-diamond'):null;}
    return oldNamed.apply(this,arguments);
  };
  var oldRecompute=window.recomputeStats;
  window.recomputeStats=function(){if(enabled())normalize(player);else clearDisabledForm(player);return oldRecompute.apply(this,arguments);};
  if(window.AFK_TOGGLES&&typeof AFK_TOGGLES.set==='function'){
    var oldToggle=AFK_TOGGLES.set;
    AFK_TOGGLES.set=function(id,on){
      var r=oldToggle.apply(this,arguments);
      if((id===TOGGLE||id==='cardplus')&&!enabled()&&typeof player!=='undefined'&&player&&player.cls){
        var changed=clearDisabledForm(player);
        (player.allies||[]).forEach(function(a){if(clearDisabledForm(a)){changed=true;if(typeof _allyLevelRecompute==='function')_allyLevelRecompute(a);}});
        if(changed&&typeof calcStats==='function')calcStats();
      }
      return r;
    };
  }
  if(typeof window.allyMaintainPoly==='function'){
    var oldMaintain=window.allyMaintainPoly;
    window.allyMaintainPoly=function(actor){if(enabled()&&actor&&relevant(actor.poly)){if(!canUseForm(actor.poly,actor))return false;actor.poly=resolve(actor.poly,actor);}return oldMaintain.apply(this,arguments);};
  }
  var oldAcquire=window.acquireCard;
  window.acquireCard=function(){var r=oldAcquire.apply(this,arguments);if(enabled()&&syncUnlocks(player)&&!busy&&player&&player.cls)saveGame();return r;};
  if(typeof window.saveGame==='function'){
    var oldSave=window.saveGame;
    window.saveGame=function(){
      
      
      if(enabled()&&typeof player!=='undefined'&&player&&player.cls&&!player.dead&&(typeof _roleSaveAllowed!=='function'||_roleSaveAllowed()))syncUnlocks(player);
      return oldSave.apply(this,arguments);
    };
  }

  
  var PICK_GROUPS=[['normal','\u4e00\u822c\u8b8a\u8eab'],['level','\u7b49\u7d1a\u8b8a\u8eab'],['mythic','\u795e\u8a71'],['celestial','\u5929\u4e0a'],['spacetime','\u6642\u7a7a'],['samsara','\u8056\u8863'],['holy','\u795e\u8056\u8863']];   
  
  
  
  
  function polyLit(name,actor){
    actor=actor||player;var pc=window.AFK_POLY_CODEX;
    if(pc&&pc.enabled&&pc.enabled()&&pc.tierOf&&pc.forms&&pc.forms.some(function(f){return f.n===name;})&&pc.tierOf(name,actor)>=1)return true;
    if(!pc||!pc.enabled||!pc.enabled()){if(!isMonster(name))return true;}
    if(isMonster(name)){var dex=actor&&actor.cardDex;if(!dex)try{var raw=_lzGet(_dexKey(CARDDEX_KEY,actor));dex=raw?JSON.parse(raw):{};}catch(e){dex={};}if(Number(dex&&dex[name])>=1)return true;}
    return false;
  }
  function selectionList() {
    var out=[],seen=Object.create(null),ring=hasPolyRing(),lv=Number(player.lv)||1;
    function add(f,c,g,sub,why){if(!f||seen[f.n])return;seen[f.n]=true;out.push({form:f,color:c||f.c||'c-card-diamond',group:g,sub:sub||'',off:why||''});}
    function gate(f,needRing){if(!polyLit(f.n))return '\u672a\u9ede\u4eae';if(needRing&&!ring)return '\u9700\u651c\u5e36\u8b8a\u5f62\u63a7\u5236\u6212\u6307';if(lv<f.lv)return '\u9700 Lv'+f.lv;if(!polyFormMatchesEquippedWeapon(f))return '\u76ee\u524d\u6b66\u5668\u4e0d\u80fd\u4f7f\u7528';return '';}
    POLY_TIERS.forEach(function(t){t.forms.forEach(function(f){if(!isMonster(f.n))add(f,t.color,'level','Lv'+t.min+(t.max>=999?'+':'\uff5e'+t.max),gate(f,true));});});
    CONTROL_ONLY_POLY_FORMS.forEach(function(f){if(!isMonster(f.n))add(f,f.c,'normal','\u63a7\u5236\u6212\u6307\u5c08\u7528',gate(f,true));});
    var mons=monsterNames();
    mons.filter(function(n){return diamondOwned(n,player);}).forEach(function(n){add(monsterForm(n),'c-card-diamond','normal','\u5df2\u767b\u9304\u947d\u77f3\u5361');});
    mons.map(function(n){return [n,nativeLv(n)];}).sort(function(a,b){return a[1]-b[1];}).forEach(function(x){
      var b=x[1]<10?[1,9]:x[1]<80?[Math.floor(x[1]/10)*10,Math.floor(x[1]/10)*10+9]:[80,999];
      add(monsterForm(x[0]),'c-card-diamond','normal','\u602a\u7269\u578b\u614b Lv'+b[0]+(b[1]>=999?'+':'\uff5e'+b[1]),!polyLit(x[0])?'\u672a\u9ede\u4eae':lv<x[1]?'\u9700 Lv'+x[1]:'');});
    TIERS.forEach(function(t){catalog[t].forEach(function(r){add(clone(r.form),'text-yellow-300',t==='samsara'&&holyCloth(r.id,player)?'holy':t,'',owned(r.id,player)?'':'\u672a\u9ede\u4eae');});});
    return out;
  }
  
  if(typeof window.polyFormDesc==='function'&&!window.polyFormDesc.__afkFull){
    var oldDesc=window.polyFormDesc;
    window.polyFormDesc=function(f){
      var base=oldDesc.apply(this,arguments);if(!f||f.shanna||f.trueShanna)return base;
      var sec=function(v){return Math.max(0,Number(v)||0).toFixed(2);},atk=null,cast=null,stun=null;
      if(f.atkApm!=null)atk=60/Math.max(1,f.atkApm);
      else if(f.apm){var fam=null;try{fam=player&&player.eq&&player.eq.wpn&&typeof atkSpdFamily==='function'?atkSpdFamily(player.eq.wpn.id):null;}catch(e){}
        var v=(fam&&f.apm[fam])||f.apm['\u55ae\u624b\u528d'];if(!v){for(var k in f.apm){if(f.apm[k]>0){v=f.apm[k];break;}}}atk=Math.round(6000/Math.max(1,v||60))/100;}
      else if(f.atk!=null)atk=Math.round(f.atk*6000/1440)/100;
      if(f.castApm!=null)cast=60/Math.max(1,f.castApm);else if(f.cast!=null)cast=f.cast/10;
      if(f.stun!=null)stun=f.stun/10;
      var mv=f.wlk>0?Math.round(1600/f.wlk):100;
      var head=['\u653b\u64ca\u9593\u9694 '+(atk!=null?sec(atk)+'\u79d2':'\u540c\u539f\u8077\u696d'),'\u65bd\u6cd5\u901f\u5ea6 '+(cast==null?'\u540c\u539f\u8077\u696d':cast>0?sec(cast)+'\u79d2':'\u7121\u9593\u9694\uff08\u53ea\u770b\u6280\u80fd\u51b7\u537b\uff09'),'\u53d7\u64ca\u786c\u76f4 '+(stun==null?'\u540c\u539f\u8077\u696d':stun>0?sec(stun)+'\u79d2':'\u7121'),'\u79fb\u52d5\u901f\u5ea6 '+mv+'%'];
      var rest=String(base||'').split('\u30fb').filter(function(x){return x&&!/^(\u653b\u64ca\u9593\u9694|\u65bd\u6cd5\u901f\u5ea6|\u53d7\u64ca\u786c\u76f4|\u79fb\u52d5\u901f\u5ea6)/.test(x);});
      return head.concat(rest).join('\u30fb');
    };
    window.polyFormDesc.__afkFull=true;
  }
  var pickTab=null;
  var iconView=function(){try{return localStorage.getItem('afk_poly_view')!=='list';}catch(e){return true;}};   
  var oldOpen=window.openPolySelect;
  window.openPolySelect=function(uid){
    if(!enabled())return oldOpen.apply(this,arguments);
    oldOpen.apply(this,arguments);
    var list=document.getElementById('poly-modal-list'),modal=document.getElementById('poly-modal');if(!list||!modal)return;
    var header=modal.querySelector('.panel-header');if(header)header.textContent='\u9078\u64c7\u8b8a\u8eab';
    var search=document.getElementById('afk-card-poly-search');if(!search){search=document.createElement('input');search.id='afk-card-poly-search';search.className='afk-ca-search';search.placeholder='\u641c\u5c0b\u8b8a\u8eab\u540d\u7a31\uff08\u641c\u5c0b\u6642\u5217\u51fa\u5168\u90e8\u5206\u5340\uff09';list.before(search);}search.value='';
    var tabs=document.getElementById('afk-card-poly-tabs');if(!tabs){tabs=document.createElement('div');tabs.id='afk-card-poly-tabs';tabs.className='afk-ca-tabs';list.before(tabs);}
    var avail=selectionList(),cnt={},use={};avail.forEach(function(x){cnt[x.group]=(cnt[x.group]||0)+1;if(!x.off)use[x.group]=(use[x.group]||0)+1;});
    var cur=player.poly&&player.buffs&&player.buffs.poly>0&&avail.find(function(x){return x.form.n===player.poly.n;});
    if(!pickTab||!cnt[pickTab])pickTab=cur?cur.group:(PICK_GROUPS.find(function(g){return use[g[0]];})||PICK_GROUPS.find(function(g){return cnt[g[0]];})||PICK_GROUPS[0])[0];
    function btn(x){var b=document.createElement('button');b.type='button';b.className='btn afk-ca-form';b.dataset.cardForm=x.form.n;
      var lvTxt=(x.form.lv>1&&x.group!=='mythic'&&x.group!=='celestial'&&x.group!=='spacetime'&&x.group!=='samsara'&&x.group!=='holy'?' <small class="afk-ca-lv">Lv'+escape(x.form.lv)+'</small>':'');
      
      var clTag='',clThumb='';
      if((x.group==='samsara'||x.group==='holy')&&!x.off){try{var cr=rowFor(x.form),CP=window.LineageClothProgression,tag=cr&&sealed(cr.id,player)?'\u5c01\u5370':(cr&&CP&&CP.label?CP.label(player,cr.id):'');
        if(/^(\u795e\u8056\u8863|\u8840\u9b54\u8056\u8863|\u9435\u8056\u8863)$/.test(tag)&&window.__afkT3Opened&&window.__afkT3Opened(player))tag='\u5323\u4e4b\u8056\u8863';
        var stN=cr&&!sealed(cr.id,player)?clothStarsOf(cr.id,player):-1;if(stN>=0)tag+=' '+starTxt(stN);
        try{var SC=window.__afkSaintCloth;if(cr&&SC&&SC.usesOf&&!sealed(cr.id,player)&&!holyCloth(cr.id,player))tag+=(SC.dim&&SC.dim(cr.id,player)?'\u30fb\u5931\u53bb\u5149\u8f1d':'\u30fb\u5149\u8f1d '+Math.max(0,SC.USES-SC.usesOf(cr.id,player))+'\uff0f'+SC.USES);}catch(e2){}   
        if(tag)clTag='<small class="afk-ca-lv" style="color:'+(/\u795e\u8056\u8863|\u8840\u9b54|\u9435\u8056\u8863|\u5323\u4e4b/.test(tag)?'#fde68a':/\u788e\u88c2|\u5f85/.test(tag)?'#fca5a5':'#cbd5e1')+'">'+escape(tag)+'</small>';
        if(cr&&holyCloth(cr.id,player))clThumb=window.__afkClothThumb(x.form.n,true,player);
      }catch(e){}}
      if(iconView()){   
        b.className='btn afk-ca-form afk-ca-tile'+(cur&&cur.form.n===x.form.n?' afk-ca-cur':'');b.title=x.form.n+(x.off?'\uff08'+x.off+'\uff09':'')+'\n'+polyFormDesc(x.form);
        b.innerHTML=(clThumb||(window.__afkFormThumb?window.__afkFormThumb(x.form.n,true).replace('<img ','<img loading="lazy" '):''))+'<strong class="'+escape(x.color)+'">'+escape(x.form.n)+'</strong>'+(lvTxt?'<small class="afk-ca-lv">'+lvTxt.replace(/<[^>]+>/g,'').trim()+'</small>':'')+clTag+(x.off?'<b class="afk-ca-off">'+escape(x.off)+'</b>':'');
      } else
      b.innerHTML='<strong class="'+escape(x.color)+'">'+escape(x.form.n)+lvTxt+clTag+'</strong><span>'+(x.off?'<b class="afk-ca-off">'+escape(x.off)+'</b>\u30fb':'')+escape(polyFormDesc(x.form))+'</span>';
      if(x.off){b.disabled=true;b.classList.add('afk-ca-dim');b.dataset.off=x.off;}else b.onclick=function(){confirmPolySelect(uid,x.form.n);};return b;}
    function head(t){var h=document.createElement('div');h.className='afk-ca-sub';h.textContent=t;return h;}
    function draw(){var q=search.value.trim();list.innerHTML='';tabs.innerHTML='';
      PICK_GROUPS.forEach(function(g){var b=document.createElement('button');b.type='button';b.className='btn afk-ca-tab'+(g[0]===pickTab&&!q?' on':'');b.disabled=!cnt[g[0]];b.textContent=(g[0]==='holy'&&window.__afkT3Opened&&window.__afkT3Opened(player)?'\u5323\u4e4b\u8056\u8863':g[1])+' '+(use[g[0]]||0)+'/'+(cnt[g[0]]||0);b.onclick=function(){pickTab=g[0];search.value='';draw();};tabs.appendChild(b);});
      var shownN=function(n){try{var kn=window.__afkKnightNames;return kn&&kn.poly&&kn.poly.text?kn.poly.text(n):n;}catch(e){return n;}};   
      var rows=avail.filter(function(x){return q?(x.form.n.indexOf(q)>=0||shownN(x.form.n).indexOf(q)>=0):x.group===pickTab;});
      
      var okSub={},gRank={};PICK_GROUPS.forEach(function(g,i){gRank[g[0]]=i;});rows.forEach(function(x){if(!x.off)okSub[x.group+'|'+x.sub]=(okSub[x.group+'|'+x.sub]||0)+1;});
      rows=rows.map(function(x,i){return [x,i];}).sort(function(a,b){var A=a[0],B=b[0];return ((gRank[A.group]||0)-(gRank[B.group]||0))||((okSub[A.group+'|'+A.sub]?0:1)-(okSub[B.group+'|'+B.sub]?0:1))||(a[1]-b[1]);}).map(function(x){return x[0];});
      
      if(!q&&(pickTab==='samsara'||pickTab==='holy')){var info=document.createElement('div');info.className='afk-ca-tip';info.id='afk-ca-clothinfo';list.appendChild(info);
        var paintInfo=function(){if(!info.isConnected)return false;var cd=samsaraCd(player),ft=Math.floor((Number(data(player).samsaraFight)||0)/600),t;
          if(cd>0){var s2=Math.ceil(cd/1000),mm=Math.floor(s2/60),ss=s2%60;t='\u8056\u8863\u51b7\u537b\u4e2d\uff1a\u9084\u8981 '+mm+' \u5206 '+(ss<10?'0':'')+ss+' \u79d2\u3002\u51b7\u537b\u4e2d\u53ea\u80fd\u7a7f\u4fee\u5fa9\u904e\u7684\u8056\u8863\uff08\u661f\u9444\u5e2b\u5347\u968e\u904e\u7684\u3001\u795e\u8056\u8863\uff09\uff0c\u5176\u4ed6\u8056\u8863\u8981\u7b49\u51b7\u537b\u7d50\u675f\u3002';}
          else t='\u8056\u8863\u53ef\u4ee5\u7a7f\u3002\u6c92\u56de\u6751\u838a\u9023\u7e8c\u6230\u9b25\u6eff 30 \u5206\u9418\u6703\u81ea\u52d5\u89e3\u9664\uff0c\u4e26\u51b7\u537b 30 \u5206\u9418\uff08\u76ee\u524d '+ft+'\uff0f30 \u5206\u9418\uff1b\u56de\u6751\u838a\u5c31\u6b78\u96f6\uff09\u3002\u4fee\u5fa9\u904e\u7684\u8056\u8863\u6c92\u6709\u9019\u500b\u9650\u5236\u3002';
          if(info.textContent!==t)info.textContent=t;info.style.color=cd>0?'#fca5a5':'';return true;};
        paintInfo();var infoTimer=setInterval(function(){if(!paintInfo())clearInterval(infoTimer);},1000);}
      if(rows.some(function(x){return x.off==='\u672a\u9ede\u4eae';})){var tip=document.createElement('div');tip.className='afk-ca-tip';tip.textContent='\u7070\u8272\u300c\u672a\u9ede\u4eae\u300d\uff1d\u9084\u6c92\u5728\u8b8a\u8eab\u6536\u96c6\u518a\u767b\u9304\uff1a\u6253\u5012\u540c\u7b49\u7d1a\u7684\u602a\u7269\u6703\u6389\u9019\u7a2e\u8b8a\u8eab\u7684\u8b8a\u8eab\u5361\uff0c\u767b\u9304\u5f8c\u5c31\u80fd\u8b8a\uff08\u6536\u85cf \u2192 \ud83e\udd8b \u8b8a\u8eab\uff09\u3002';list.appendChild(tip);}
      var lastG=null,secs=[],sec=null;
      rows.forEach(function(x){
        if(q&&x.group!==lastG){lastG=x.group;sec=null;list.appendChild(head((PICK_GROUPS.find(function(g){return g[0]===x.group;})||[0,''])[1]));}
        if(!sec||sec.key!==x.group+'|'+x.sub){
          if(x.sub){var d=document.createElement('details');d.className='afk-ca-sec';var sm=document.createElement('summary');sm.className='afk-ca-sub minor';d.appendChild(sm);list.appendChild(d);sec={key:x.group+'|'+x.sub,host:d,sum:sm,name:x.sub,n:0,ok:okSub[x.group+'|'+x.sub]||0};secs.push(sec);}
          else sec={key:x.group+'|',host:list,n:0};
        }
        sec.n++;if(iconView()){if(!sec.grid){sec.grid=document.createElement('div');sec.grid.className='afk-ca-grid';sec.host.appendChild(sec.grid);}sec.grid.appendChild(btn(x));}else sec.host.appendChild(btn(x));});
      secs.forEach(function(c){c.sum.textContent=c.name+'\uff08\u53ef\u7528 '+c.ok+'\uff0f'+c.n+'\uff09';var curIn=cur&&c.host.querySelector('[data-card-form="'+String(cur.form.n).replace(/"/g,'')+'"]');c.host.open=!!q||!!curIn||(c.ok>0&&(secs.length===1||rows.length<=80||c.n<=12));});
      if(!rows.length)list.textContent=avail.length?'\u627e\u4e0d\u5230\u7b26\u5408\u7684\u8b8a\u8eab\u3002':'\u7b49\u7d1a\u8d8a\u9ad8\u80fd\u8b8a\u7684\u602a\u7269\u8d8a\u591a\uff1b\u4e5f\u53ef\u4ee5\u651c\u5e36\u8b8a\u5f62\u63a7\u5236\u6212\u6307\u3002';
    }
    var vt=document.getElementById('afk-card-poly-view');if(!vt){vt=document.createElement('button');vt.id='afk-card-poly-view';vt.type='button';vt.className='btn afk-ca-viewbtn';search.after(vt);}
    vt.textContent=iconView()?'\u2630 \u6539\u6210\u5217\u8868\uff08\u770b\u8aaa\u660e\uff09':'\ud83d\uddbc \u6539\u6210\u5716\u793a';vt.onclick=function(){try{localStorage.setItem('afk_poly_view',iconView()?'list':'icon');}catch(e){}vt.textContent=iconView()?'\u2630 \u6539\u6210\u5217\u8868\uff08\u770b\u8aaa\u660e\uff09':'\ud83d\uddbc \u6539\u6210\u5716\u793a';draw();};
    search.oninput=draw;draw();
    var back=document.getElementById('afk-card-poly-back');if(back)back.remove();
    if(player._afkPolyPick){back=document.createElement('button');back.id='afk-card-poly-back';back.type='button';back.className='btn';back.textContent='\u6539\u56de\u88dd\u5099\u7684\u5c08\u5c6c\u8b8a\u8eab\uff08\u76ee\u524d\u6307\u5b9a\uff1a'+player._afkPolyPick+'\uff09';back.onclick=function(){clearPick();try{closePolyModal();}catch(e){}};tabs.before(back);}
  };
  
  window.__afkPolyOverride=function(p){
    try{return !!(enabled()&&p&&typeof player!=='undefined'&&p===player&&p._afkPolyPick&&p.poly&&p.buffs&&p.buffs.poly>0&&p.poly.n===p._afkPolyPick);}catch(e){return false;}
  };
  function clearPick(){if(!player)return;delete player._afkPolyPick;try{calcStats();renderTabs(true);updateUI();saveGame();}catch(e){}say('\u5df2\u6539\u56de\u88dd\u5099\u7684\u5c08\u5c6c\u8b8a\u8eab\u3002');}
  var oldConfirm=window.confirmPolySelect;
  window.confirmPolySelect=function(uid,name){
    if(!enabled())return oldConfirm.apply(this,arguments);
    var found=findPolyForm(name);
    if(!(byName[name]?owned(byName[name].id,player):polyLit(name)||(isMonster(name)&&diamondOwned(name,player)))){say('\u300c'+name+'\u300d\u9084\u6c92\u9ede\u4eae\uff0c\u9ede\u4eae\u5f8c\u624d\u80fd\u8b8a\u8eab\u3002');return false;}
    if(!found||!relevant(found.form))return oldConfirm.apply(this,arguments);
    var error=ready(),it=player&&player.inv&&player.inv.find(function(x){return x.uid===uid;}),d=it&&DB.items[it.id];
    if(error){say(error);return false;}
    if(!it || count(it)<1 || !d || !(d.eff==='poly'||d.ttmiAction==='poly'||d.ttmiControlledPoly)){say('\u4f60\u8eab\u4e0a\u6c92\u6709\u8b8a\u5f62\u5377\u8ef8\u3002');return false;}
    var f=resolve(found.form,player);if(!f){say(isMonster(name)?'\u7b49\u7d1a\u9084\u4e0d\u5920\u8b8a\u6210\u300c'+name+'\u300d\uff08\u9700 Lv'+nativeLv(name)+'\uff09\u3002':'\u8acb\u5148\u53d6\u5f97\u9019\u5f35\u8b8a\u8eab\u5361\u3002');return false;}
    
    
    var lookup=window.findPolyForm,before=count(it);f.lv=0;f.controlOnly=false;
    window.findPolyForm=function(n){return n===name?{form:clone(f),color:f.c||'c-card-diamond'}:lookup.apply(this,arguments);};
    try{oldConfirm.apply(this,arguments);}finally{window.findPolyForm=lookup;}
    var left=player.inv.find(function(x){return x.uid===uid;}),used=count(left)<before;
    if(used){if(player.poly)player._afkPolyPick=player.poly.n;normalize(player);try{calcStats();}catch(e){}try{saveGame();}catch(e){}}return used;
  };
  var oldUse=window.useItem;
  window.useItem=function(uid,silent){
    var it=player&&player.inv&&player.inv.find(function(x){return x.uid===uid;}),d=it&&DB.items[it.id];if(!d)return oldUse.apply(this,arguments);
    if(!enabled()){
      if(/^afk_asc_/.test(d.eff)){if(!silent)say('\u947d\u77f3\u8b8a\u8eab\u8207\u9ad8\u968e\u5361\u5408\u6210\u529f\u80fd\u76ee\u524d\u505c\u7528\uff0c\u9053\u5177\u5df2\u4fdd\u7559\u3002');return false;}
      return oldUse.apply(this,arguments);
    }
    if(/^afk_asc_/.test(d.eff)){
      if(silent)return;var error=ready();if(error){say(error);return;}
      if(it.lock){say('\u9019\u4ef6\u9053\u5177\u5df2\u4e0a\u9396\uff0c\u8acb\u5148\u89e3\u9396\u3002');return;}
      if(d.eff==='afk_asc_dshard'){exchangeDiamondShards();return;}
      if(d.eff==='afk_asc_stshard'){openSpacetimePick();return;}
      if(d.eff==='afk_asc_diamond_choice'){openDiamondChoice(uid);return;}
      if(d.eff==='afk_asc_choice'){openChoice(uid);return;}
      if(d.eff==='afk_asc_fragment'){exchangeFragments();return;}
      var r=transaction(function(){var row=byId[d.cardAscensionId];if(!row)return {ok:false,msg:'\u9019\u5f35\u5361\u7247\u5c1a\u672a\u958b\u653e\u3002'};if(!take([it],1))return {ok:false,msg:'\u5361\u7247\u6578\u91cf\u4e0d\u8db3\u3002'};return {ok:true,reward:grant(row)};});
      if(r.ok)say(r.reward.kind==='duplicate'?'\u6b64\u5361\u5df2\u89e3\u9396\uff0c\u8fd4\u9084\u300c'+r.reward.n+'\u300d\u3002':'\u5df2\u6c38\u4e45\u89e3\u9396\u300c'+r.reward.n+'\u300d\u3002');else if(r.msg)say(r.msg);return r;
    }
    if(d.eff==='poly'||d.ttmiAction==='poly'||d.ttmiControlledPoly){
      var err=ready();if(err){if(!silent)say(err);return;}
      if(d.ttmiRiftOnly&&!(window.AFK_TTMI_ITEMS&&AFK_TTMI_ITEMS.inRift())){if(!silent)say('\u9019\u4ef6\u88dc\u7d66\u53ea\u5728\u6642\u7a7a\u88c2\u75d5\u4e2d\u624d\u6703\u56de\u61c9\u4f60\u3002');return;}
      if(d.ttmiPolyForm&&isMonster(d.ttmiPolyForm)&&!formOk(d.ttmiPolyForm,player)){if(!silent)say('\u7b49\u7d1a\u9084\u4e0d\u5920\u8b8a\u6210\u300c'+d.ttmiPolyForm+'\u300d\uff08\u9700 Lv'+nativeLv(d.ttmiPolyForm)+'\uff09\u3002');return;}
      if(!d.ttmiPolyForm && !silent && (hasPolyRing()||selectionList().length)){
        if(!d.ttmiSourceId){openPolySelect(uid);return;}
        var selectionRing=window.hasPolyRing;window.hasPolyRing=function(){return true;};
        try{return oldUse.apply(this,arguments);}finally{window.hasPolyRing=selectionRing;}
      }
      if(!d.ttmiPolyForm && !(silent&&player.poly&&canUseForm(player.poly,player)) && !polyRandomCandidates().length){if(!silent)say('\u773c\u4e0b\u6c92\u6709\u53ef\u501f\u7528\u7684\u5f62\u8c8c\uff0c\u5377\u8ef8\u5df2\u6536\u56de\u884c\u56ca\u3002');return;}
      if(silent&&player.poly&&relevant(player.poly)&&canUseForm(player.poly,player)){
        
        
        var oldRing=window.hasPolyRing;window.hasPolyRing=function(){return true;};
        try{var rr=oldUse.apply(this,arguments);normalize(player);return rr;}finally{window.hasPolyRing=oldRing;}
      }
      var result=oldUse.apply(this,arguments);normalize(player);return result;
    }
    return oldUse.apply(this,arguments);
  };

  function renderSynth(div) {
    if(!div||!enabled())return;
    var old=div.querySelector('#afk-card-ascension-synth');if(old)old.remove();
    var s=status(player),box=document.createElement('section');box.id='afk-card-ascension-synth';box.className='afk-ca-panel';
    box.innerHTML='<h3>\u9ad8\u968e\u8b8a\u8eab\u5361\u5408\u6210</h3><p class="afk-lore">\u300c\u628a\u4e94\u5f35\u5361\u7684\u9b42\u5f71\u653e\u9032\u7210\u88e1\u5427\u3002\u6210\u8207\u4e0d\u6210\uff0c\u7686\u662f\u547d\u6578\u3002\u300d\u2014\u2014\u81f3\u5e7b\u8005</p><p>\u6bcf\u6b21\u6d88\u8017 5 \u5f35\u80cc\u5305\u5167\u7684\u6750\u6599\u5361\uff0c\u5716\u9451\u5df2\u767b\u9304\u7684\u6536\u85cf\u4fdd\u7559\u3002\u5404\u968e\u5206\u5225\u7d2f\u8a08\u9023\u6557\uff1b\u9023\u6557 10 \u6b21\u5f8c\uff0c\u7b2c 11 \u6b21\u5fc5\u5b9a\u6210\u529f\u3002</p><div>\u53ef\u7528\u6750\u6599\uff1a'+s.tiers.map(function(t){return RULES[t.tier].mat+' <b>'+t.mat+'</b>';}).join('\u3000')+'</div>';
    s.tiers.forEach(function(t){var line=document.createElement('div');line.className='afk-ca-tier';
      line.innerHTML='<strong style="color:'+RULES[t.tier].color+'">'+t.n+'\u5361</strong><span>\u6210\u529f\u7387 '+Math.round(t.rate*100)+'%'+(t.tier==='spacetime'&&t.rate>RULES.spacetime.rate?'\uff08\u5931\u6557\u7d2f\u52a0\uff0c\u6700\u9ad8 50%\uff09':'')+' · '+(t.guaranteed?'\u672c\u6b21\u5fc5\u5b9a\u6210\u529f':'\u9023\u6557 '+t.failures+'/10')+'</span><small>'+escape(RULES[t.tier].fail)+'</small>';
      var b=document.createElement('button');b.type='button';b.className='btn';b.dataset.ascendTier=t.tier;b.disabled=!t.unlocked||t.mat<5||!t.total;
      b.textContent=!t.unlocked?(t.tier==='mythic'?'\u4efb\u4e00\u5730\u5340\u5716\u9451\u5168\u767d\u91d1\u5f8c\u958b\u653e':t.tier==='samsara'?'\u6642\u7a7a\u8b8a\u8eab\u6536\u96c6\u6eff '+poolOf('spacetime').length+' \u7a2e\u5f8c\u958b\u653e':'\u795e\u8a71\u6536\u96c6 '+Math.ceil(catalog.mythic.length/2)+' \u7a2e\u5f8c\u958b\u653e'):'\u5408\u6210'+t.n+'\u5361'+(t.mat<5?'\uff08\u6750\u6599 '+t.mat+'/5\uff09':'')+' · \u5df2\u6536\u96c6 '+t.owned+'/'+t.total+' \u7a2e';
      b.onclick=function(){synthesize(t.tier);};line.appendChild(b);
      var times=Math.floor(t.mat/5);
      if(t.unlocked&&t.total&&times>=2){var ball=document.createElement('button');ball.type='button';ball.className='btn';ball.dataset.ascendAll=t.tier;ball.textContent='\u5168\u90e8\u5408\u6210\uff08'+times+' \u6b21\uff0c\u7528\u6389 '+times*5+' \u5f35\uff09';
        ball.onclick=function(){var go=function(){synthesizeAll(t.tier);};
          if(window.AFK_UI&&AFK_UI.confirm)AFK_UI.confirm({title:'\u4e00\u53e3\u6c23\u5408\u6210'+t.n+'\u5361',message:'\u628a\u80cc\u5305\u88e1\u672a\u9396\u5b9a\u7684'+RULES[t.tier].mat+'\u5168\u90e8\u62ff\u53bb\u5408\u6210\uff1a\u6700\u591a '+times+' \u6b21\u3001\u7528\u6389 '+times*5+' \u5f35\u3002\n\u6a5f\u7387\u3001\u9023\u6557\u4fdd\u5e95\u8207\u5931\u6557\u88dc\u511f\u90fd\u8ddf\u4e00\u6b21\u4e00\u6b21\u6309\u4e00\u6a23\u3002',okText:'\u5168\u90e8\u5408\u6210',cancelText:'\u53d6\u6d88',onOk:go});
          else if(confirm('\u628a\u672a\u9396\u5b9a\u7684'+RULES[t.tier].mat+'\u5168\u90e8\u62ff\u53bb\u5408\u6210\uff08'+times+' \u6b21\uff09\uff1f'))go();};
        line.appendChild(ball);}
      box.appendChild(line);
    });
    var bottom=document.createElement('div');bottom.className='afk-ca-actions';
    var open=document.createElement('button');open.type='button';open.className='btn';open.textContent='\u67e5\u770b\u8b8a\u8eab\u6536\u85cf';open.onclick=openCollection;bottom.appendChild(open);
    var ex=document.createElement('button');ex.type='button';ex.className='btn';ex.textContent='\u788e\u7247 '+s.fragments+'/10 · \u514c\u63db\u5929\u4e0a\u81ea\u9078';ex.disabled=s.fragments<10;ex.onclick=exchangeFragments;if(s.fragments>0)bottom.appendChild(ex);
    var ds=document.createElement('button');ds.type='button';ds.className='btn';ds.textContent='\u947d\u77f3\u5361\u788e\u7247 '+s.diamondShards+'/'+DSHARD_COST+' · \u5408\u6210\u672a\u6536\u85cf\u947d\u77f3\u5361';ds.disabled=s.diamondShards<DSHARD_COST;ds.onclick=exchangeDiamondShards;bottom.appendChild(ds);
    var st=document.createElement('button');st.type='button';st.className='btn';st.textContent='\u6642\u7a7a\u8b8a\u8eab\u788e\u7247 '+s.spacetimeShards+' · \u6307\u5b9a\uff08'+ST_PICK+'\uff09\uff0f\u89e3\u9664\u5c01\u5370\uff08'+ST_UNSEAL+'\uff09';st.onclick=openSpacetimePick;bottom.appendChild(st);
    box.appendChild(bottom);div.appendChild(box);
  }
  if(typeof window.renderCardSynth==='function'){
     
  }
  function hideCollection(){var m=document.getElementById('afk-card-ascension-modal');if(m)m.remove();modalLayer=null;}
  function closeCollection(){var layer=modalLayer;modalLayer=null;if(layer&&window.AFK_UI)AFK_UI.closeLayer(layer);hideCollection();}
  function createModal(title){
    closeCollection();var m=document.createElement('div');m.id='afk-card-ascension-modal';m.className='afk-ca-overlay';
    m.innerHTML='<section class="afk-ca-dialog" role="dialog" aria-modal="true" aria-labelledby="afk-card-ascension-title"><header><strong id="afk-card-ascension-title">'+escape(title)+'</strong><button type="button" data-close>\u95dc\u9589</button></header><div id="afk-card-ascension-body"></div></section>';
    m.onclick=function(e){if(e.target===m)closeCollection();};m.querySelector('[data-close]').onclick=closeCollection;document.body.appendChild(m);
    if(window.AFK_TOGGLES&&AFK_TOGGLES.applyBannerPad)AFK_TOGGLES.applyBannerPad(m);
    else if(window.AFK_BANNER){AFK_BANNER.remeasure();m.style.paddingTop='calc(var(--orig-bar-h, 0px) + 14px)';}
    if(window.AFK_UI&&AFK_UI.openLayer)modalLayer=AFK_UI.openLayer(hideCollection);
    m.querySelector('[data-close]').focus();return m.querySelector('#afk-card-ascension-body');
  }
  function drawCollection(){
    var host=document.getElementById('afk-card-ascension-collection');if(!host)return;host.innerHTML='';
    TIERS.forEach(function(t){var h=document.createElement('h3');h.textContent=RULES[t].n+'\u5361';h.style.color=RULES[t].color;host.appendChild(h);
      catalog[t].forEach(function(row){var el=document.createElement('div');el.className='afk-ca-tier';el.innerHTML='<strong>'+escape(row.n)+' · '+(!owned(row.id,player)?'\u672a\u9ede\u4eae':sealed(row.id,player)?'\u5c01\u5370\u4e2d':t==='samsara'?clothTierName(row.id):'\u2605'+starsOf(row.id,player)+'/7')+'</strong><small>'+escape(row.desc)+'</small>';host.appendChild(el);});
    });
  }
  function openCollection(){
    if(!enabled()||!player||!player.cls)return;
    if(syncUnlocks(player))saveGame();
    var host=createModal('\u8b8a\u8eab\u5361\u6536\u85cf');host.innerHTML='<p>\u53d6\u5f97\u947d\u77f3\u5361\u53ef\u9078\u64c7\u8a72\u602a\u7269\u8b8a\u8eab\uff1b\u9ad8\u968e\u5361\u9996\u6b21\u53d6\u5f97\u5f8c\u6c38\u4e45\u89e3\u9396\u3002</p><div class="afk-ca-actions"><button type="button" class="btn" data-poly>\u4f7f\u7528\u5377\u8ef8\u8b8a\u8eab</button></div><div id="afk-card-ascension-collection"></div>';
    host.querySelector('[data-poly]').onclick=function(){var it=player.inv.find(function(x){return x.id==='scroll_poly'&&count(x)>0;});if(!it){say('\u4f60\u8eab\u4e0a\u6c92\u6709\u8b8a\u5f62\u5377\u8ef8\u3002');return;}closeCollection();useItem(it.uid);};drawCollection();
  }
  function openChoice(uid){
    
    var src=player&&player.inv&&player.inv.find(function(x){return x.uid===uid;}),any=!!(src&&src.id===ANYCHOICE);
    var host=createModal(any?'\u8b8a\u8eab\u5361\u81ea\u9078\uff08\u795e\u8a71\uff0f\u6642\u7a7a\uff0f\u5929\u4e0a\uff09':'\u5929\u4e0a\u5361\u81ea\u9078');host.innerHTML=any?'<p>\u9078\u4e00\u5f35\u795e\u8a71\u3001\u6642\u7a7a\u6216\u5929\u4e0a\u5361\uff1a\u6c92\u6709\u7684\u6703\u9ede\u4eae\u5361\u518a\uff0c\u5df2\u6709\u7684\u5347 1 \u661f\uff08\u6700\u591a 7 \u661f\uff09\u3002</p>':'<p>\u9078\u4e00\u5f35\u5929\u4e0a\u5361\uff1a\u6c92\u6709\u7684\u6703\u9ede\u4eae\u5361\u518a\uff0c\u5df2\u6709\u7684\u5347 1 \u661f\uff08\u6700\u591a 7 \u661f\uff09\u3002</p>';
    var TN={mythic:'\u795e\u8a71',spacetime:'\u6642\u7a7a',celestial:'\u5929\u4e0a'};
    (any?poolOf('mythic').concat(poolOf('spacetime'),poolOf('celestial')):catalog.celestial).forEach(function(row){var b=document.createElement('button');b.type='button';b.className='btn afk-ca-form';b.dataset.choiceCard=row.id;b.innerHTML='<strong>'+(any?'\u3014'+TN[row.tier]+'\u3015':'')+escape(row.n)+(owned(row.id,player)?' · '+(starsOf(row.id,player)>=7?'\u5df2\u6eff 7 \u661f':starsOf(row.id,player)+' \u661f'):' · \u672a\u9ede\u4eae')+'</strong><span>'+escape(row.desc)+'</span>';b.onclick=function(){chooseReward(uid,row.id);};host.appendChild(b);});
  }
  function openSpacetimePick(){
    if(!enabled()||!player||!player.cls)return;
    var n=itemCount(STSHARD,player),host=createModal('\u6642\u7a7a\u8b8a\u8eab\u788e\u7247\uff08\u6301\u6709 '+n+' \u679a\uff09');
    host.innerHTML='<p class="afk-lore">\u788e\u7247\u88e1\u7684\u5149\u9670\u4ecd\u5728\u5012\u6d41\uff0c\u6e4a\u9f4a\u4e86\uff0c\u5c31\u80fd\u628a\u67d0\u4e00\u6bb5\u6642\u7a7a\u559a\u56de\u73fe\u4e16\u3002</p><p>'+ST_PICK+' \u679a\u788e\u7247\uff1a\u6307\u5b9a 1 \u7a2e\u6642\u7a7a\u8b8a\u8eab\u3002\u9084\u6c92\u6709\u7684\u6703\u4ee5\u300c\u5c01\u5370\u578b\u614b\u300d\u53d6\u5f97\uff08\u516d\u9805\u80fd\u529b\u3001\u6297\u6027\u3001\u7206\u64ca\u3001\u9996\u64ca\u500d\u7387\u8207\u5c08\u5c6c\u6548\u679c\u90fd\u6e1b\u534a\uff09\uff1b\u5df2\u89e3\u9664\u5c01\u5370\u7684\u5347 1 \u661f\u3002'+ST_UNSEAL+' \u679a\u788e\u7247\uff1a\u89e3\u9664 1 \u7a2e\u6642\u7a7a\u8b8a\u8eab\u7684\u5c01\u5370\u3002</p>';
    poolOf('spacetime').forEach(function(row){
      var el=document.createElement('div');el.className='afk-ca-tier';var o=owned(row.id,player),se=sealed(row.id,player);
      el.innerHTML='<strong style="color:#c4b5fd">'+escape(row.n)+'</strong><span>'+(!o?'\u672a\u53d6\u5f97':se?'\u5c01\u5370\u4e2d':'\u2605'+starsOf(row.id,player)+'/7')+'</span><small>'+escape(row.desc)+'</small>';
      var b=document.createElement('button');b.type='button';b.className='btn';
      if(se){b.textContent='\u89e3\u9664\u5c01\u5370\uff08'+ST_UNSEAL+'\uff09';b.dataset.unseal=row.id;b.disabled=n<ST_UNSEAL;b.onclick=function(){unsealSpacetime(row.id);};}
      else{b.textContent=(o?'\u5347\u661f':'\u6307\u5b9a')+'\uff08'+ST_PICK+'\uff09';b.dataset.stPick=row.id;b.disabled=n<ST_PICK||(o&&starsOf(row.id,player)>=7);b.onclick=function(){chooseSpacetime(row.id);};}
      el.appendChild(b);host.appendChild(el);
    });
  }
  function openDiamondChoice(uid){
    var ns=monsterNames().filter(function(n){return !diamondOwned(n,player);});
    if(!ns.length){say('\u947d\u77f3\u5361\u5df2\u5168\u6578\u767b\u9304\uff0c\u6b64\u5238\u5df2\u4fdd\u7559\uff0c\u7b49\u5f85\u65b0\u589e\u53ef\u9078\u5361\u7247\u3002');return;}
    var host=createModal('\u947d\u77f3\u5361\u81ea\u9078\uff08\u672a\u6536\u85cf\uff09');host.innerHTML='<input class="afk-ca-search" placeholder="\u641c\u5c0b\u602a\u7269\u540d\u7a31"><div data-diamond-options></div>';
    var search=host.querySelector('input'),list=host.querySelector('[data-diamond-options]');
    function draw(){var q=search.value.trim();list.innerHTML='';ns.filter(function(n){return !q||n.indexOf(q)>=0;}).forEach(function(n){var b=document.createElement('button');b.type='button';b.className='btn afk-ca-form';b.dataset.diamondChoice=n;b.textContent=n;b.onclick=function(){chooseDiamondReward(uid,n);};list.appendChild(b);});if(!list.children.length)list.textContent='\u627e\u4e0d\u5230\u7b26\u5408\u7684\u602a\u7269\u3002';}
    search.oninput=draw;draw();
  }
   

  var style=document.createElement('style');style.textContent='.afk-ca-tip{font-size:12.5px;color:#94a3b8;background:#0f172a;border:1px solid #334155;border-radius:6px;padding:6px 8px;margin:0 0 8px;line-height:1.5}.afk-ca-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;margin:4px 0 8px}.afk-ca-form.afk-ca-tile{align-items:center;text-align:center;padding:6px 4px!important;margin:0}.afk-ca-tile .afk-th{width:64px;height:68px}.afk-ca-tile strong{font-size:12.5px;line-height:1.25;margin-top:2px;word-break:keep-all}.afk-ca-tile small.afk-ca-lv{font-size:10.5px;color:#94a3b8}.afk-ca-tile .afk-ca-off{font-size:10.5px}.afk-ca-tile.afk-ca-cur{border-color:#facc15!important;box-shadow:inset 0 0 8px rgba(250,204,21,.25)}.afk-ca-viewbtn{display:block;margin:-4px 0 8px auto;padding:4px 10px!important;font-size:12.5px}.afk-ca-form.afk-ca-dim{opacity:.45;filter:grayscale(1);cursor:not-allowed}.afk-ca-off{color:#94a3b8;font-weight:700}.afk-ca-panel{padding:14px;border-top:1px solid #334155;color:#e2e8f0}.afk-ca-panel h3,.afk-ca-dialog h3{font-weight:700;margin:8px 0}.afk-ca-panel p,.afk-ca-dialog p{font-size:12px;color:#94a3b8;margin:8px 0}.afk-ca-tier{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border:1px solid #334155;background:#0f172a;padding:10px;border-radius:8px;margin:8px 0}.afk-ca-tier small{flex-basis:100%;color:#94a3b8;font-size:12px}.afk-ca-tier .btn{margin-left:auto}.afk-ca-actions{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.afk-ca-overlay{position:fixed;inset:0;z-index:10001;background:#020617cf;display:flex;align-items:center;justify-content:center;padding:14px 12px 12px;box-sizing:border-box}.afk-ca-dialog{width:min(620px,100%);max-height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;border:1px solid #64748b;background:#0f172a;color:#e2e8f0;border-radius:12px;padding:16px}#afk-card-ascension-body{min-height:0;overflow:auto;overscroll-behavior:contain}.afk-ca-dialog header{flex-shrink:0;padding-bottom:8px}.afk-ca-dialog header{display:flex;justify-content:space-between;align-items:center;gap:12px}.afk-ca-dialog header button{padding:6px 10px;color:#cbd5e1}.afk-ca-form{display:flex;flex-direction:column;text-align:left;padding:10px!important;white-space:normal;margin:3px 0;width:100%}.afk-ca-form span{font-size:11px;color:#94a3b8;margin-top:4px}.afk-ca-search{background:#020617;color:#e2e8f0;border:1px solid #475569;padding:8px;margin:0 0 10px;border-radius:6px}.afk-ca-panel button:disabled{opacity:.45;cursor:not-allowed}.afk-ca-tabs{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.afk-ca-tab{padding:4px 10px!important;font-size:12px;border:1px solid #475569;border-radius:6px;color:#cbd5e1}#afk-card-poly-tabs .afk-ca-tab.on{background:#854d0e!important;border-color:#f59e0b!important;color:#fef3c7!important}.afk-ca-tab:disabled{opacity:.35}.afk-ca-sub{font-weight:700;color:#fcd34d;margin:10px 0 4px;font-size:13px;border-bottom:1px solid #334155}.afk-ca-sub.minor{color:#94a3b8;font-size:12px;font-weight:600}.afk-ca-lv{color:#94a3b8;font-weight:400}.afk-ca-sec>summary{cursor:pointer;list-style:revert}';document.head.appendChild(style);
  var publicRules={};TIERS.forEach(function(t){publicRules[t]=Object.freeze(Object.assign({},RULES[t]));});Object.freeze(publicRules);
  window.AFK_CARD_ASCENSION={grantClothVoucher:grantClothVoucher,grantSignInCard:grantSignInCard,synthesizeAll:synthesizeAll,formOk:formOk,nativeLv:nativeLv,matCount:matCount,platinumRegion:platinumRegion,copiesOf:copiesOf,starsOf:starsOf,maxCopies:MAX_COPIES,renderSynth:renderSynth,rules:publicRules,cost:5,pityFailures:10,catalog:catalog,registerCatalog:registerCatalog,status:status,owned:owned,listOwned:listOwned,diamondOwned:diamondOwned,diamondFull:diamondFull,completedRegions:completedRegions,canUseForm:canUseForm,active:active,resolve:resolve,synthesize:synthesize,acquire:acquire,chooseReward:chooseReward,chooseDiamondReward:chooseDiamondReward,exchangeFragments:exchangeFragments,exchangeDiamondShards:exchangeDiamondShards,chooseSpacetime:chooseSpacetime,unsealSpacetime:unsealSpacetime,openSpacetimePick:openSpacetimePick,sealed:sealed,rateOf:rateOf,samsaraCd:samsaraCd,samsaraTick:samsaraTick,samsaraFightMax:SAMSARA_FIGHT,openCollection:openCollection,openChoice:openChoice,close:closeCollection,renderSynth:renderSynth,items:{choice:CHOICE,fragment:FRAGMENT,diamondChoice:DIAMOND_CHOICE,diamondShard:DSHARD,spacetimeShard:STSHARD}};
  if(forms()&&forms().catalog)registerCatalog(forms().catalog);
})();

}catch(e){try{console.error("[pack] afk-card-ascension.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'dollaffix', name: '\u8a5e\u689d\u5a03\u5a03\u5408\u6210', group: '\u904a\u6232\u73a9\u6cd5',
    desc: '\u6709\u8a5e\u689d\uff08\u795d\u798f\uff0f\u9060\u53e4\u7cfb\uff0f\u5c6c\u6027\uff09\u7684\u9b54\u6cd5\u5a03\u5a03\u4e0d\u6703\u88ab\u4e00\u822c\u5408\u6210\u5403\u6389\uff1b\u9b54\u6cd5\u5a03\u5a03\u5546\u4eba\u53e6\u958b\u5c08\u5340\uff1a2 \u500b\u540c\u968e\u6709\u8a5e\u689d\u7684\u5a03\u5a03 \u2192 5% \u5347\u4e00\u968e\uff08\u6c92\u6709\u4fdd\u5e95\uff09\uff0c\u8a5e\u689d\u96a8\u6a5f\u7e7c\u627f\u4f46\u5168\u90e8\u56de\u5230\u4e00\u968e\uff1b\u516d\u968e\u5a03\u5a03\u4e0d\u518d\u6389\u843d\uff0c\u53ea\u80fd\u7528\u4e94\u968e\u5408\u6210' });
  if (T && !T.enabled('dollaffix')) return;
  if (typeof DB === 'undefined' || typeof W.renderCardSynth !== 'function' || typeof DOLL_BY_TIER === 'undefined') return;
  var RATE = 0.5, PAIR = 2;   
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var isDoll = function (it) { var d = it && DB.items[it.id]; return !!(d && d.doll && d.dollTier); };
  var attrOk = function (a) { try { return !!(a && typeof getAttrAffix === 'function' && getAttrAffix(a)); } catch (e) { return false; } };
  var hasAff = function (it) { return !!(it && (it.bless || it.anc || attrOk(it.attr))); };
  var rng = function (tag, seq) { try { return _dollRng(tag, seq); } catch (e) { return Math.random(); } };
  var nm = function (it) { try { return getItemFullName(it); } catch (e) { return (DB.items[it.id] || {}).n || it.id; } };

  
  var busy = 0, savePending = false;
  if (typeof W.saveGame === 'function') {
    var oSave = W.saveGame;
    W.saveGame = function () { if (busy) { savePending = true; return; } return oSave.apply(this, arguments); };
  }
  var shield = function (fn, save) {
    return function () {
      var p = P(); if (!p) return fn.apply(this, arguments);
      var marked = [];
      (p.inv || []).forEach(function (it) { if (isDoll(it) && hasAff(it) && !it.lock) { it.lock = true; marked.push(it); } });
      busy++;
      try { return fn.apply(this, arguments); }
      finally {
        marked.forEach(function (it) { it.lock = false; });
        busy--;
        if (!busy && savePending) { savePending = false; if (save !== false) { try { W.saveGame(); } catch (e) {} } }
        if (marked.length && save !== false) { try { var c = document.getElementById('interaction-content'); if (c && c.querySelector('#afk-dollaffix')) W.renderCardSynth(c); } catch (e) {} }
      }
    };
  };
  ['dollSynth', 'dollSynthAll', 'dollRerollT6', 'dollRerollT6All'].forEach(function (f) { if (typeof W[f] === 'function') W[f] = shield(W[f]); });
  if (typeof W.dollTierCount === 'function') W.dollTierCount = shield(W.dollTierCount, false);

  
  var purgeT6 = function () {
    var t6 = (DOLL_BY_TIER[6] || []).slice(), n = 0; if (!t6.length || typeof MOB_DROPS === 'undefined') return 0;
    Object.keys(MOB_DROPS).forEach(function (k) { var a = MOB_DROPS[k]; if (!Array.isArray(a)) return; for (var i = a.length - 1; i >= 0; i--) if (a[i] && t6.indexOf(a[i][0]) >= 0) { a.splice(i, 1); n++; } });   
    return n;
  };
  purgeT6(); W.addEventListener('load', purgeT6); setTimeout(purgeT6, 0);

  
  var units = function (tier) {
    var p = P(), out = []; if (!p) return out;
    (p.inv || []).forEach(function (it) {
      if (!isDoll(it) || it.lock || !hasAff(it) || DB.items[it.id].dollTier !== tier) return;
      var c = Math.max(0, Math.floor(Number(it.cnt == null ? 1 : it.cnt)));
      for (var k = 0; k < c; k++) out.push(it);
    });
    return out;
  };
  var count = function (tier) { return units(tier).length; };
  var snap = function (it) { var o = { id: it.id, bless: it.bless || false, anc: it.anc || false, attr: it.attr || false }; ['blessLv', 'ancLv', 'attrMagic', 'attrMagicStar'].forEach(function (k) { if (it[k] != null) o[k] = it[k]; }); return o; };
  var take = function (it) { it.cnt = (it.cnt == null ? 1 : it.cnt) - 1; };
  var clean = function () { var p = P(); p.inv = p.inv.filter(function (it) { return it.cnt == null || it.cnt > 0; }); };
  var tier1Attr = function (a) { var c = null; try { c = attrCanon(a); } catch (e) {} if (!c) return false; var base = c.replace(/\d+$/, '') + '1'; return (typeof ATTR_AFFIX !== 'undefined' && ATTR_AFFIX[base]) ? base : c; };
  var give = function (o) {   
    var p = P(), it = { id: o.id, en: 0, bless: o.bless || false, anc: o.anc || false, attr: o.attr || false, seteff: false };
    ['blessLv', 'ancLv', 'attrMagic', 'attrMagicStar'].forEach(function (k) { if (o[k] != null) it[k] = o[k]; });
    var ex = null; try { ex = p.inv.find(function (i) { return !i.gw && sameItemSig(i, it); }); } catch (e) {}
    if (ex) ex.cnt = (ex.cnt || 1) + 1;
    else p.inv.push(Object.assign({ uid: uid(), cnt: 1, lock: false, junk: false }, it));
    try { if (typeof registerEquipObtained === 'function') registerEquipObtained(o.id); } catch (e) {}
    return it;
  };
  
  var inherit = function (mats, seq) {
    var a = mats[Math.floor(rng('afxB', seq) * mats.length)] || mats[0];
    var b = mats[Math.floor(rng('afxA', seq) * mats.length)] || mats[0];
    var c = mats[Math.floor(rng('afxE', seq) * mats.length)] || mats[0];
    var o = { bless: a.bless ? (a.bless === 'cursed' ? 'cursed' : true) : false, anc: b.anc || false, attr: c.attr && attrOk(c.attr) ? tier1Attr(c.attr) : false };
    if (o.attr && c.attrMagic) { o.attrMagic = c.attrMagic; o.attrMagicStar = 1; }
    return o;
  };
  var once = function (tier, seq, mats) {
    var p = P();
    if (rng('afxS', seq) * 100 < RATE) {
      var pool = DOLL_BY_TIER[tier + 1] || [];
      var pick = pool[Math.floor(rng('afxR', seq) * pool.length)] || pool[0];
      var o = inherit(mats, seq); o.id = pick;
      return { ok: true, item: give(o) };
    }
    var back = mats[Math.floor(rng('afxF', seq) * mats.length)] || mats[0];
    return { ok: false, item: give(back) };
  };
  var synth = function (tier, all) {
    var p = P(); tier = +tier; if (!p || !(tier >= 1 && tier <= 5)) return null;
    var list = units(tier), n = all ? Math.floor(list.length / PAIR) : (list.length >= PAIR ? 1 : 0);
    if (!n) { try { logSys('<span class="text-red-400 font-bold">\u7b2c ' + tier + ' \u968e\u6709\u8a5e\u689d\u7684\u9b54\u6cd5\u5a03\u5a03\u4e0d\u8db3 ' + PAIR + ' \u500b\uff08\u672a\u9396\u5b9a\uff09\u3002</span>'); } catch (e) {} return null; }
    if (p.dollSeq == null) p.dollSeq = 0;
    var groups = [];
    for (var g = 0; g < n; g++) { var mats = list.slice(g * PAIR, g * PAIR + PAIR); groups.push(mats.map(snap)); mats.forEach(take); }
    clean();
    var res = { tries: 0, ok: 0, made: [], back: 0 };
    groups.forEach(function (mats) { var r = once(tier, p.dollSeq++, mats); res.tries++; if (r.ok) { res.ok++; res.made.push(r.item); } else res.back++; });
    try {
      if (!all) {
        var r0 = res.made[0];
        logSys(r0 ? '<span class="text-amber-200 font-bold">\ud83e\ude86 \u8a5e\u689d\u5a03\u5a03\u5408\u6210\u6210\u529f\uff01</span>\u7372\u5f97 ' + nm(r0) + '\uff08\u8a5e\u689d\u56de\u5230\u4e00\u968e\uff09\u3002'
          : '<span class="text-slate-400">\ud83e\ude86 \u8a5e\u689d\u5a03\u5a03\u5408\u6210\u5931\u6557\u2026</span>\u9000\u9084\u5176\u4e2d 1 \u500b\u3002');
      } else {
        logSys('<span class="text-amber-200 font-bold">\ud83e\ude86 \u8a5e\u689d\u5a03\u5a03\u5168\u90e8\u5408\u6210\u5b8c\u6210\uff01</span><span class="text-slate-300">\u7b2c ' + tier + ' \u968e\u6bcf\u6b21 ' + PAIR + ' \u500b\uff0c\u5171 ' + res.tries + ' \u6b21\uff0c\u6210\u529f ' + res.ok + ' \u6b21'
          + (res.made.length ? '\uff1a' + res.made.slice(0, 6).map(nm).join('\u3001') + (res.made.length > 6 ? ' \u7b49' : '') : '') + '\uff1b\u5931\u6557 ' + res.back + ' \u6b21\u5404\u9000\u9084 1 \u500b\u3002</span>');
      }
    } catch (e) {}
    try { if (typeof calcStats === 'function') calcStats(); renderTabs(true); updateUI(); W.saveGame(); } catch (e) {}
    try { var c = document.getElementById('interaction-content'); if (c) W.renderCardSynth(c); } catch (e) {}
    return res;
  };

  
  var ui = { tier: 1 };
  var section = function () {
    return '';   
    var p = P(); if (!p) return '';
    var counts = [1, 2, 3, 4, 5].map(count), cur = counts[ui.tier - 1], can = cur >= PAIR;
    var btn = function (on, cls) { return 'btn ' + (on ? cls : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed'); };
    return '<div id="afk-dollaffix" class="px-4 pb-3 pt-2 border-t border-slate-700/60">'
      + '<div class="text-sm text-slate-300 mb-2">\u2728 <b>\u8a5e\u689d\u5a03\u5a03\u5408\u6210</b> <span class="text-xs text-slate-400">\uff08\u6253\u5230\u7684\u5a03\u5a03\u5e36\u8a5e\u689d\uff0c\u8ddf\u958b\u76d2\u5b50\u5f97\u5230\u7684\u4e0d\u4e00\u6a23\uff0c\u8acb\u5728\u9019\u88e1\u5408\u6210\uff09</span></div>'
      + '<div class="text-xs text-amber-200/90 mb-2 space-y-1">'
      + '<div>\u2027\u6709\u8a5e\u689d\uff08\u795d\u798f\u7684\uff0f\u6607\u83ef\u7684\u795d\u798f\uff0f\u81f3\u9ad8\u7684\u795d\u798f\u3001\u9060\u53e4\uff0f\u6c38\u6046\uff0f\u4e0d\u673d\uff0f\u592a\u521d\u3001\u5c6c\u6027\uff09\u7684\u5a03\u5a03<b>\u4e0d\u6703\u88ab\u4e0a\u9762\u7684\u4e00\u822c\u5408\u6210\u30016 \u968e\u91cd\u7d44\u5403\u6389</b>\u3002</div>'
      + '<div>\u2027\u653e\u5165 <b>2 \u500b\u540c\u968e\u3001\u6709\u8a5e\u689d</b>\u7684\u5a03\u5a03 \u2192 \u6210\u529f\u7387 <b>' + RATE + '%</b>\u3001<b>\u6c92\u6709\u4fdd\u5e95</b>\uff1b\u6210\u529f\u5f97\u5230 1 \u500b\u9ad8\u4e00\u968e\u7684\u5a03\u5a03\uff08\u96a8\u6a5f\u4e00\u96bb\uff09\uff0c\u5931\u6557\u9000\u9084\u5176\u4e2d 1 \u500b\uff08\u8a5e\u689d\u4e0d\u8b8a\uff09\u3002</div>'
      + '<div>\u2027\u6210\u54c1\u7684\u8a5e\u689d\u5f9e\u5169\u500b\u6750\u6599\u88e1<b>\u96a8\u6a5f\u7e7c\u627f</b>\uff0c\u4f46<b>\u5168\u90e8\u56de\u5230\u4e00\u968e</b>\uff1a\u6607\u83ef\u7684\u795d\u798f\u3001\u81f3\u9ad8\u7684\u795d\u798f \u2192 \u795d\u798f\u7684\uff1b\u89ba\u9192\u7684\u3001\u5275\u4e16\u7684 \u2192 \u539f\u540d\uff1b\u5c6c\u6027 2\uff5e5 \u968e \u2192 \u540c\u5c6c\u6027 1 \u968e\u3002\u4f8b\uff1a4 \u968e\uff0b4 \u968e\u6210\u529f \u2192 5 \u968e\u5a03\u5a03\uff0c\u8a5e\u689d\u90fd\u662f\u4e00\u968e\u3002</div>'
      + '<div>\u20276 \u968e\u4e0d\u80fd\u518d\u5347\uff1b<b>6 \u968e\u5a03\u5a03\u4e0d\u6703\u5f9e\u602a\u7269\u8eab\u4e0a\u6389\u843d\uff0c\u53ea\u80fd\u7528 5 \u968e\u5408\u6210</b>\uff082 \u500b 5 \u968e\uff09\u3002\u60f3\u4fdd\u7559\u7684\u5a03\u5a03\u5148\u5728\u80cc\u5305\u300c\u9396\u5b9a\u300d\u3002</div></div>'
      + '<div class="bg-slate-900/60 border border-slate-700 rounded p-3 text-sm space-y-2">'
      + '<div>\u4f86\u6e90\u968e\u7d1a\uff1a<span class="inline-flex gap-1 ml-1 flex-wrap">' + [1, 2, 3, 4, 5].map(function (t) { return '<button type="button" data-afx-tier="' + t + '" class="btn px-2 py-0.5 text-xs ' + (ui.tier === t ? 'bg-sky-700 border-sky-400' : 'bg-slate-800 border-slate-600') + '">' + t + '\u968e\uff08' + counts[t - 1] + '\uff09</button>'; }).join('') + '</span></div>'
      + '<div class="flex justify-between text-xs text-slate-400"><span>\u7b2c ' + ui.tier + ' \u968e\u6709\u8a5e\u689d\u53ef\u5408\u6210\uff1a<span class="' + (can ? 'text-green-400' : 'text-red-400') + ' font-bold">' + cur + '</span> \u500b<span class="text-slate-500">\uff08\u672a\u9396\u5b9a\uff09</span></span><span>\u6210\u529f\u7387\uff1a<b class="text-amber-300">' + RATE + '%</b>\u3000\u4fdd\u5e95\uff1a<b class="text-slate-500">\u7121</b></span></div>'
      + '<div class="grid grid-cols-2 gap-2">'
      + '<button type="button" data-afx-go="1" class="' + btn(can, 'bg-fuchsia-800 hover:bg-fuchsia-700 border-fuchsia-500') + ' w-full py-2 text-sm font-bold"' + (can ? '' : ' disabled') + '>\u5408\u6210</button>'
      + '<button type="button" data-afx-go="all" class="' + btn(can, 'bg-fuchsia-900 hover:bg-fuchsia-800 border-fuchsia-500') + ' w-full py-2 text-sm font-bold"' + (can ? '' : ' disabled') + '>\u5168\u90e8\u5408\u6210</button>'
      + '</div></div></div>';
  };
  var oRender = W.renderCardSynth;
  W.renderCardSynth = function (div) {
    var r = oRender.apply(this, arguments);
    try {
      if (!div) return r;
      var old = div.querySelector('#afk-dollaffix'); if (old) old.remove();
      var box = document.createElement('div'); box.innerHTML = section(); var el = box.firstChild; if (!el) return r;
      var anchor = null;
      Array.prototype.forEach.call(div.querySelectorAll('div'), function (d) { if (!anchor && d.parentNode && /\u9b54\u6cd5\u5a03\u5a03\u5408\u6210/.test(d.textContent || '') && /6 \u968e\u91cd\u7d44/.test(d.textContent || '') === false && d.querySelector('[onclick^="dollSynthAll"]')) anchor = d; });
      while (anchor && anchor.parentNode && anchor.parentNode !== div && div.contains(anchor.parentNode)) anchor = anchor.parentNode;
      if (anchor && anchor.parentNode === div) {
        var after = anchor.nextElementSibling;   
        if (after && /6 \u968e\u91cd\u7d44/.test(after.textContent || '')) anchor = after;
        anchor.insertAdjacentElement('afterend', el);
      } else div.appendChild(el);
      if (!div.__afkAfxBound) {
        div.__afkAfxBound = true;
        div.addEventListener('click', function (ev) {
          var b = ev.target.closest('[data-afx-tier],[data-afx-go]'); if (!b || b.disabled || !div.querySelector('#afk-dollaffix')) return;
          if (b.hasAttribute('data-afx-tier')) { ui.tier = +b.getAttribute('data-afx-tier'); W.renderCardSynth(div); return; }
          synth(ui.tier, b.getAttribute('data-afx-go') === 'all');
        });
      }
    } catch (e) { console.warn('[AFK-dollaffix] ui', e); }
    return r;
  };
  W.__afkDollAffix = { purgeT6: purgeT6, RATE: RATE, PAIR: PAIR, hasAff: hasAff, count: count, synth: synth, inherit: inherit, tier1Attr: tier1Attr };
})();

}catch(e){try{console.error("[pack] afk-dollaffix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function(W){
  'use strict';
  if(W.AFK_CARD_COMBAT)return;
  var ledger=new WeakMap(),targetTokens=new WeakMap(),scopes=[],lastTick=-1,sequence=0;
  var ATTR=['str','dex','con','int','wis','cha'];
  var RES=['resFire','resWater','resWind','resEarth','resNone'];
  var CRIT=['meleeCrit','rangedCrit','magicCrit'];
  var CRIT_DAMAGE=['meleeCritDmg','rangedCritDmg','magicCritDmg'];
  var RULES={mythic:{stat:20,resist:100,mult:5,crit:0,critDamage:0},celestial:{stat:30,resist:150,mult:10,crit:10,critDamage:0},spacetime:{stat:50,resist:200,mult:15,crit:15,critDamage:50},
    
    samsara:{stat:50,resist:200,mult:15,crit:15,critDamage:50,finalDR:100},samsaraOpen:{stat:75,resist:250,mult:15,crit:15,critDamage:100,finalDR:500}};   
  
  function ruleFor(row,actor){
    var A=W.AFK_CARD_ASCENSION,se=!!(A&&A.sealed&&A.sealed(row.id,actor));
    if(row.tier==='samsara'){var base=se||inDungeon()?RULES.samsara:RULES.samsaraOpen;return W.LineageClothProgression?W.LineageClothProgression.scale(row.id,actor,base):base;}   
    var r=RULES[row.tier];if(!se)return r;
    var h={};Object.keys(r).forEach(function(k){h[k]=r[k]/2;});h.half=true;return h;
  }
  function special(row,actor){var A=W.AFK_CARD_ASCENSION;return row&&row.tier==='samsara'&&!(A.sealed&&A.sealed(row.id,actor))&&!inDungeon()?row.zodiac:null;}
  var playerNow=function(){return typeof player!=='undefined'?player:null;};
  var ticks=function(){return typeof state!=='undefined'?Number(state.ticks)||0:0;};
  var runtime=function(){return W.AFK_RELIC_RUNTIME;};
  var enabled=function(){return !!W.AFK_CARD_ASCENSION&&(!W.AFK_TOGGLES||W.AFK_TOGGLES.enabled('card-ascension'));};
  var hp=function(a){return a?Math.max(0,Number(a.curHp!=null?a.curHp:a.hp)||0):0;};
  var live=function(a){return !!(a&&!a.dead&&!a._dead&&!a._downed&&hp(a)>0);};
  function members(){var p=playerNow();return p?[p].concat(GiranPartyView.combatAllies(p)).filter(live):[];}
  function active(actor){
    if(!enabled())return null;
    var row=W.AFK_CARD_ASCENSION.active(actor);
    if(!row||!RULES[row.tier])return null;
    
    
    return row;
  }
  function memory(actor){var s=ledger.get(actor);if(!s){s={seen:new WeakSet(),nextAt:-Infinity};ledger.set(actor,s);}return s;}
  
  
  
  function targetIdentity(target){
    if(!target||typeof target!=='object')return null;
    var token=targetTokens.get(target);if(!token){token={};targetTokens.set(target,token);}return token;
  }
  function inheritTarget(previous,next){
    var token=targetIdentity(previous);if(token&&next&&typeof next==='object')targetTokens.set(next,token);
    return next;
  }
  function enemy(target){return !!(target&&target!==playerNow()&&!target.eq&&live(target)&&typeof mapState!=='undefined'&&mapState.mobs&&mapState.mobs.indexOf(target)>=0);}
  function immune(target,opt){
    if(!target||!opt||!opt.nativeRefund)return false;
    var wall=target._reflectWall,kind=opt.kind;
    
    
    
    if(target._dsHolyUntil&&ticks()<=target._dsHolyUntil&&(opt.nativeRefund==='full'||wall&&wall.block))return true;
    if(W.LineageClassCombat&&W.LineageClassCombat.broken(target,opt.kind==='magic'?'magic':'phys'))return false;
    return !!(wall&&wall.block&&ticks()<=wall.until&&kind&&(wall.kind===kind||wall.kind==='phys'&&(kind==='melee'||kind==='ranged')));
  }
  function physicalKind(actor){var e=actor&&actor.eq&&actor.eq.wpn,d=e&&DB.items[e.id];return d&&(d.isBow||d.ranged)?'ranged':'melee';}
  function ownerOfEquipment(eq){var p=playerNow();return p&&p.eq===eq?p:p&&(p.allies||[]).find(function(a){return a&&a.eq===eq;})||p;}
  function scope(){return scopes[scopes.length-1]||null;}
  function currentActor(){var s=scope(),r=runtime(),a=r&&r.action&&r.action();return s&&s.actor||a&&a.actor||playerNow();}
  function sourceActor(src){
    if(src&&typeof src==='object'){
      if(src.cls)return src;
      if(src.owner&&src.owner.cls)return src.owner;
      if(src.slot!=null){var p=playerNow(),key=String(src.slot);return p&&(p.allies||[]).find(function(a){return a&&String(a._slot==null?a._allyName:a._slot)===key;})||null;}
    }
    return playerNow();
  }
  function reflected(opt){
    if(opt&&(opt.reflection||opt.redirected||opt.origin==='reflection'||opt.origin==='self'||opt.origin==='redirect'))return true;
    var r=runtime(),a=r&&r.action&&r.action(),c=r&&r.context&&r.context();
    return !!(a&&a.reflection||c&&(c.origin==='reflection'||c.origin==='self'||c.origin==='redirect'||c.redirected));
  }
  function noteSettlement(actor,target,before,after,opt){
    if(opt.packet){opt.packet.cardFirstMultiplier=after/before;opt.packet.cardFirstApplied=after!==before;}
    if(after===before)return;
    var r=runtime();if(!r)return;
    
    
    var a=r.action&&r.action(),hs=a&&a.hits,hit=hs&&hs[hs.length-1];
    if(hit&&hit.actor===actor&&hit.target===target&&hit.damage===before){hit.damage=after;if(a)a.damage=(Number(a.damage)||0)+after-before;}
    var pending=r.state&&r.state(actor,'_attack').pending;
    if(pending&&pending.target===target&&pending.damage===before)pending.cardSettledDamage=after;
    var companions=r.state&&r.state(actor,'_companions').hits,last=companions&&companions[companions.length-1];
    if(last&&last.target===target&&last.damage===before)last.damage=after;
  }
  function damage(actor,target,amount,opt){
    if(!GiranPartyView.canFight(actor))return 0;
    opt=opt||{};
    if(!enabled()||!actor||!actor.cls||!enemy(target)||!(amount>0)||!Number.isFinite(Number(amount))||actor===target||reflected(opt)||immune(target,opt))return amount;
    var s=memory(actor),identity=targetIdentity(target),first=!s.seen.has(identity);
    var row0=active(actor),zs=special(row0,actor);
    if(zs&&!(opt.dotCapped)){var base=Number(amount);amount=Math.floor(zodiacHit(actor,target,base,zs,opt));if(amount!==base){if(typeof W.__afkZodiacProc==='function')amount=Math.floor(W.__afkZodiacProc(actor,target,base,amount,zs)||amount);noteSettlement(actor,target,base,amount,opt);}}
    
    if(zs==='gemini'&&!opt.dotCapped&&!opt.inherited&&ticks()>=(s.gemAt||0)){
      s.gemAt=ticks()+500;var v2=Math.floor(Number(amount)*30);if(typeof W.__afkZodiacProc==='function')v2=Math.floor(W.__afkZodiacProc(actor,target,Number(amount),v2,zs)||v2);noteSettlement(actor,target,Number(amount),v2,opt);return v2;
    }
    if(!first)return amount;
    
    
    s.seen.add(identity);
    var row=row0,ctx=scope();if(!row)return amount;
    if(opt.inherited||ctx&&ctx.actor===actor&&ctx.inherited)return amount;
    if(row.tier==='spacetime'||row.tier==='samsara'){
      if(ticks()<s.nextAt)return amount;
      s.nextAt=ticks()+300;
    }
    var value=Math.floor(Number(amount)*ruleFor(row,actor).mult);   
    if(opt.dotCapped){
      
      
      var extra=value-amount,r=runtime();
      if(r&&r.enabled&&r.enabled()&&r.dotCap)extra=r.dotCap(target,extra,{ascended:!!opt.ascended});
      else if(typeof W.__afkDotCap==='function')extra=W.__afkDotCap(target,extra,{ascended:!!opt.ascended});
      value=Math.floor(Number(amount)+Math.max(0,Number(extra)||0));
    }
    if(ctx&&ctx.actor===actor)ctx.boosted.add(target);
    noteSettlement(actor,target,Number(amount),value,opt);
    return value;
  }
  
  var stings=new WeakMap();
  function zodiacHit(actor,target,amount,z,opt){
    var v=amount;
    if(z==='leo'&&Math.random()<.1)v*=3;
    if(z==='scorpio'){var tok=targetIdentity(target),n=(stings.get(tok)||0)+1;if(n>=15){n=0;v*=15;}stings.set(tok,n);}
    if(z==='aquarius'&&!target.boss&&target.hp>0&&(target.curHp-v)<target.hp*.2)v=Math.max(v,target.curHp);
    if(z==='cancer'){var heal=Math.floor(Math.min(v,target.curHp)*.03);if(heal>0){if(actor===playerNow()){var mx=Number(actor.mhp)||0;actor.hp=Math.min(mx||actor.hp+heal,actor.hp+heal);}else if(actor.curHp!=null&&actor.mhp)actor.curHp=Math.min(actor.mhp,actor.curHp+heal);}}
    return v;
  }
  
  function finalDR(actor){var row=active(actor);if(!row)return 0;var r=ruleFor(row,actor);return Number(r.finalDR)||0;}
  function finalBlock(actor){
    var row=active(actor);if(special(row,actor)!=='aries'||!(Math.random()<.15))return false;
    
    var was=Number(actor._ariesUntil)>ticks();actor._ariesUntil=ticks()+100;
    if(!was&&actor===playerNow())try{if(typeof W.calcStats==='function')W.calcStats();}catch(e){}
    return true;
  }
  function withScope(actor,fn,self,args){
    var previous=scope();if(previous&&previous.actor===actor)return fn.apply(self,args);
    scopes.push({id:++sequence,actor:actor,boosted:new WeakSet(),inherited:false});
    try{return fn.apply(self,args);}finally{scopes.pop();}
  }
  function withInherited(actor,targets,fn,self,args){
    var ctx=scope(),was=ctx&&ctx.inherited,inherit=ctx&&ctx.actor===actor&&(targets||[]).some(function(t){return t&&ctx.boosted.has(t);});
    if(inherit)ctx.inherited=true;
    try{return fn.apply(self,args);}finally{if(ctx)ctx.inherited=was;}
  }
  function inherited(actor,targets){var ctx=scope();return !!(ctx&&ctx.actor===actor&&(ctx.inherited||(targets||[]).some(function(t){return t&&ctx.boosted.has(t);})));}
  function forcedEquipment(actor){
    var G=W.AFK_RELIC_GM,eq=G&&G.realEquipment?G.realEquipment(actor):actor.eq||{};
    if(G&&G.armorActive&&G.armorActive(actor))return true;
    var counts={},seen={};Object.keys(eq).forEach(function(k){var it=eq[k],d=it&&DB.items[it.id];if(!d||k==='wpn'||k==='offwpn'||seen[it.id])return;seen[it.id]=true;if(d.set)counts[d.set]=(counts[d.set]||0)+1;});
    if(typeof W.__afkSetBoost==='function')W.__afkSetBoost(actor,counts);
    if(counts.dk>=4||counts.kurt>=4||counts.demon>=4||counts.darkelf>=3||counts.kenrauhel>=4||counts.cerenis>=4)return true;
    var w=eq.wpn&&DB.items[eq.wpn.id],id=w&&w.relicBase||eq.wpn&&eq.wpn.id;
    return !!(w&&(w.flameDkMorph||id==='wpn_cursed_emperor_blade'||id==='wpn_uncursed_emperor_blade'));
  }
  function prepareStats(actor){
    if(!enabled()||!actor||!actor.poly||!actor.buffs||!(actor.buffs.poly>0))return;
    
    
    
    actor._setPoly=(forcedEquipment(actor)&&!(typeof W.__afkPolyOverride==='function'&&W.__afkPolyOverride(actor)))?actor._setPoly||{cardForcedPending:true}:null;
  }
  function earlyStats(actor,d){var row=active(actor);if(row){var st=ruleFor(row,actor).stat;ATTR.forEach(function(k){d[k]=(Number(d[k])||0)+st;});}}
  function lateStats(actor,d){
    if(d)d.finalDR=0;   
    var row=active(actor);if(!row||!d)return;
    var rule=ruleFor(row,actor),half=rule.half?.5:1;RES.forEach(function(k){d[k]=(Number(d[k])||0)+rule.resist;});
    CRIT.forEach(function(k){d[k]=(Number(d[k])||0)+rule.crit;});CRIT_DAMAGE.forEach(function(k){d[k]=(Number(d[k])||0)+rule.critDamage;});
    if(row.bonus)Object.keys(row.bonus).forEach(function(k){d[k]=(Number(d[k])||0)+Math.floor(row.bonus[k]*half);});   
    if(rule.finalDR)d.finalDR=rule.finalDR;
    if(special(row,actor)==='aries'&&Number(actor._ariesUntil)>ticks()){d.mr=(Number(d.mr)||0)+50;d.ac=(Number(d.ac)||0)-50;d.er=(Number(d.er)||0)+10;}
    if(special(row,actor)&&row.specialBonus)Object.keys(row.specialBonus).forEach(function(k){d[k]=(Number(d[k])||0)+row.specialBonus[k];});
  }
  function monsterActive(actor){
    var A=W.AFK_CARD_ASCENSION,f=actor&&actor.poly;
    return !!(enabled()&&actor&&!actor._setPoly&&actor.buffs&&actor.buffs.poly>0&&f&&f.cardMonster&&A.canUseForm(f,actor));
  }
  function castInterval(actor,value){return Number(value)===0&&monsterActive(actor)?1:Math.max(1,Number(value)||12);}
  function inDungeon(){
    if(typeof mapState==='undefined')return false;var key=mapState.current||'';
    if(/^town_/.test(key))return false;
    if(typeof KING_ROOMS!=='undefined'&&KING_ROOMS[key])return true;
    if(typeof PURE_BOSS_MAPS!=='undefined'&&PURE_BOSS_MAPS.indexOf(key)>=0)return true;
    if(typeof ANTHARAS_AREA_BOSS!=='undefined'&&ANTHARAS_AREA_BOSS[key])return true;
    return !!(typeof state!=='undefined'&&(state.riftRun&&key==='rift_battle'||state.dreamStar||state.prideClimb));
  }
  function aura(actor,target){
    if(!enemy(target)||immune(target,{nativeRefund:'full'}))return 0;
    var row=active(actor),amount=damage(actor,target,row?500*(ruleFor(row,actor).half?.5:1):500,{kind:'true',origin:'cardAura'}),before=target.curHp;
    if(!(amount>0))return 0;
    window.__dmgDot&&window.__dmgDot(target);target.curHp-=amount;target.justHit='magic';window.__dmgDot&&window.__dmgDot(target,'true',amount); 
    if(typeof W.mobWake==='function')W.mobWake(target);
    Object.defineProperty(target,'_relicLastSource',{value:{actor:actor,source:'card:spacetime',origin:'cardAura',ascended:false},configurable:true,writable:true,enumerable:false});
    if(typeof W._dpsCreditDot==='function')W._dpsCreditDot(actor===playerNow()?'player':typeof W._dpsAllySrc==='function'?W._dpsAllySrc(actor):'player',Math.min(before,amount));
    if(target.curHp<=0&&!target._dead&&typeof W.killMob==='function'){var i=mapState.mobs.indexOf(target);if(i>=0)W.killMob(i);}
    return Math.min(before,amount);
  }
  var wasDungeon=null;
  function partyHeal(pct){
    var p=playerNow();if(!p)return;
    GiranPartyView.combatAllies(p).forEach(function(a){if(a&&!a._downed&&a.mhp>0&&a.curHp>0)a.curHp=Math.min(a.mhp,a.curHp+Math.ceil(a.mhp*pct));});
    try{(typeof W.petsOutList==='function'?W.petsOutList():[]).forEach(function(x){if(x&&!x._downed&&x.mhp>0&&x.hp>0)x.hp=Math.min(x.mhp,x.hp+Math.ceil(x.mhp*pct));});}catch(e){}
    (p.summonsV2||[]).forEach(function(x){if(x&&!x._downed&&x.mhp>0&&x.hp>0)x.hp=Math.min(x.mhp,x.hp+Math.ceil(x.mhp*pct));});
  }
  function tick(){
    var now=ticks();if(lastTick===now)return;lastTick=now;
    if(!enabled()||!state.running||now%10)return;
    var dg=inDungeon(),pl=playerNow(),A=W.AFK_CARD_ASCENSION;
    
    try{if(pl&&A&&A.samsaraTick)A.samsaraTick(pl,10,/^town_/.test(mapState.current||''));}catch(e){}
    if(pl&&pl._ariesUntil&&now>=pl._ariesUntil){pl._ariesUntil=0;try{W.calcStats();}catch(e){}}
    if(wasDungeon!==null&&dg!==wasDungeon&&members().some(function(a){var f=a.poly;return f&&f.cardAscensionTier==='samsara';})){try{if(typeof W.calcStats==='function')W.calcStats();}catch(e){}}
    wasDungeon=dg;
    if(!dg){
      
      members().forEach(function(a){if(special(active(a),a)!=='pisces')return;
        if(now%100===0)partyHeal(.02);   
        if(a===playerNow()){var mx=Number(a.mhp)||0;if(mx)a.hp=Math.min(mx,a.hp+Math.ceil(mx*.02));}else if(a.mhp)a.curHp=Math.min(a.mhp,a.curHp+Math.ceil(a.mhp*.02));});
      return;
    }
    var originalMap=mapState.current;
    members().forEach(function(actor){var row=active(actor);if(!row||(row.tier!=='spacetime'&&row.tier!=='samsara'))return;mapState.mobs.slice().forEach(function(m){if(mapState.current===originalMap&&live(actor))aura(actor,m);});});
  }
  function wrap(name,actorOf){var old=W[name];if(typeof old!=='function')return;W[name]=function(){return withScope(actorOf.apply(this,arguments),old,this,arguments);};}
  ['playerAttack','dualWieldOffhandAttack','castSkill','procFreeMagicSkill','procWeaponSpell','stormBuffTick','cubeTick','petAttackOnce','petCastSkill'].forEach(function(name){wrap(name,playerNow);});
  wrap('illuSummonTick',function(owner){return owner||playerNow();});
  wrap('summonTick',function(s,clear,owner){return owner||playerNow();});
  wrap('summonAttack',function(s,owner){return owner||playerNow();});
  ['allyAttackOnce','allyCastMagic','allyProcFreeMagicSkill','allyProcWeaponSpell','allyCubeTick','allyStormTick','allyCastPhysicalSkill'].forEach(function(name){wrap(name,function(a){return a;});});
  wrap('summonV2AttackOnce',function(s,d,t,owner){return owner||s&&s._relicOwner||playerNow();});
  wrap('spiritAttackOnce',function(s,t,owner){return owner||s&&s._relicOwner||playerNow();});
  var oldAttr=W.__afkAttrBoost;W.__afkAttrBoost=function(actor,d){earlyStats(actor,d);if(oldAttr)return oldAttr.apply(this,arguments);};
  var oldStats=W.recomputeStats;if(typeof oldStats==='function')W.recomputeStats=function(){var actor=playerNow();prepareStats(actor);var out=oldStats.apply(this,arguments);lateStats(actor,actor&&actor.d);return out;};
  var r=runtime();if(r&&r.afterHit){var oldHit=r.afterHit;r.afterHit=function(actor,target,amount,weapon){var pending=r.state(actor,'_attack').pending;if(pending&&pending.target===target&&pending.cardSettledDamage!=null)amount=pending.cardSettledDamage;return oldHit.call(this,actor,target,amount,weapon);};}
  var B=W.AFK_RELIC_WEAPON_BRIDGE;if(B&&B.magicBurst){var oldBurst=B.magicBurst;B.magicBurst=function(d,n,sk,targets,actor){return withInherited(actor||playerNow(),targets,oldBurst,this,arguments);};}
  W.AFK_CARD_COMBAT={finalDR:finalDR,finalBlock:finalBlock,ruleFor:ruleFor,special:special,enabled:enabled,active:active,damage:damage,inheritTarget:inheritTarget,tick:tick,aura:aura,inDungeon:inDungeon,sourceActor:sourceActor,currentActor:currentActor,castInterval:castInterval,monsterActive:monsterActive,earlyStats:earlyStats,lateStats:lateStats,prepareStats:prepareStats,forcedEquipment:forcedEquipment,withInherited:withInherited,inherited:inherited,physicalKind:physicalKind,ownerOfEquipment:ownerOfEquipment,
    firstState:function(actor,target){var s=ledger.get(actor);return {seen:!!(s&&target&&s.seen.has(targetIdentity(target))),nextAt:s?s.nextAt:-Infinity};},rules:RULES};
})(window);

}catch(e){try{console.error("[pack] afk-card-combat.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'saintcloth', name: '\u8056\u8863\u5149\u8f1d\u8207\u5347\u661f', group: '\u904a\u6232\u73a9\u6cd5', parent: 'card-ascension',
    desc: '\u89e3\u9664\u5c01\u5370\u7684\u8056\u8863\u5728\u56db\u9f8d\u526f\u672c\u3001\u6700\u7d42\u5973\u795e\u6230\u3001\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u88e1\u8b8a\u8eab 5 \u6b21\u6703\u5931\u53bb\u5149\u8f1d\uff08\u8981\u96c5\u5178\u5a1c\u795d\u798f\u6062\u5fa9\uff09\uff1b\u6536\u96c6\u6eff\u8056\u8863\u5f8c\u7528\u947d\u77f3\u5361\u5408\u6210\u5149\u8f1d\u788e\u7247\u66ff\u8056\u8863\u5347\u661f\uff08\u5c0d\u6700\u7d42\u982d\u76ee\u66f4\u5f37\uff09\uff1b\u5c01\u5370\u578b\u614b\u6c92\u6709\u7fc5\u8180' });
  if (T && !T.enabled('saintcloth')) return;
  var A = W.AFK_CARD_ASCENSION;
  if (!A || !A.catalog || !A.catalog.samsara) { console.warn('[AFK-saint-cloth] \u627e\u4e0d\u5230\u8056\u8863\uff0c\u7565\u904e'); return; }
  var USES = 5, SHARD_COST = 10, SHARD_NEED = 5, STAR_MAX = 3, BLESS_COST = 15, STAR_PCT = 0.10;
  var SHARD = 'afk_cloth_shard', BLESS = 'afk_athena_bless';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var rows = function () { return A.catalog.samsara.filter(function (r) { return !r.unique; }); };
  var rowById = function (id) { return rows().filter(function (r) { return r.id === id; })[0] || null; };
  var nameSet = {}; rows().forEach(function (r) { nameSet[r.form.n] = r; });
  var data = function (actor) {
    var s = actor && actor.cardAscension; if (!s || typeof s !== 'object') return null;
    if (!s.cloth || typeof s.cloth !== 'object') s.cloth = {};
    if (!s.clothStars || typeof s.clothStars !== 'object') s.clothStars = {};
    return s;
  };
  var origSealed = A.sealed;
  var dim = function (id, actor) { var s = data(actor || P()); return !!(s && s.cloth[id] && s.cloth[id].dim); };
  var usesOf = function (id, actor) { var s = data(actor || P()); return s && s.cloth[id] ? Math.max(0, Number(s.cloth[id].uses) || 0) : 0; };
  var starsOf = function (id, actor) { var s = data(actor || P()); return s ? Math.max(0, Math.min(STAR_MAX, Number(s.clothStars[id]) || 0)) : 0; };
  
  A.sealed = function (id, actor) { return origSealed.apply(this, arguments) || (rowById(id) ? (A.owned(id, actor || P()) && dim(id, actor)) : false); };
  var inDungeon = function () { var C = W.AFK_CARD_COMBAT; return !!(C && C.inDungeon && C.inDungeon()); };
  var wornRow = function (actor) { try { var r = A.active(actor); return r && r.tier === 'samsara' ? r : null; } catch (e) { return null; } };

  
  
  var glowZone = function () {
    try {
      if (typeof state !== 'undefined' && state && state._afkFinal) return 'final';
      var cur = (typeof mapState !== 'undefined' && mapState) ? mapState.current : '';
      if (!cur) return '';
      if (cur === 'afk_soul_room') return 'soul';
      if (typeof ANTHARAS_AREA_BOSS !== 'undefined' && ANTHARAS_AREA_BOSS[cur]) return 'dragon:' + cur.replace(/_(nest_\d|lair)$/, '').replace(/^antharas_.*/, 'antharas');
    } catch (e) {}
    return '';
  };
  var checkWear = function () {
    var p = P(), s = data(p); if (!s) return;
    var r = wornRow(p);
    if (!r) { if (s.clothOn) s.clothOn = null; s.clothZone = ''; return; }
    var z = glowZone();
    if (s.clothOn !== r.id) { s.clothOn = r.id; s.clothZone = ''; }
    if (!z) { s.clothZone = ''; return; }
    if (s.clothZone === z) return;
    s.clothZone = z;
    if (origSealed(r.id, p)) return;
    var c = s.cloth[r.id] = s.cloth[r.id] || { uses: 0, dim: false };
    if (c.dim) { sys('<span class="text-slate-300">' + esc(r.n) + ' \u5df2\u7d93\u5931\u53bb\u5149\u8f1d\uff0c\u53ea\u80fd\u4ee5\u5c01\u5370\u7684\u6a23\u5b50\u7a7f\u4e0a\u3002\u7528\u300c\u96c5\u5178\u5a1c\u795d\u798f\u300d\u53ef\u4ee5\u6062\u5fa9\u3002</span>'); return; }
    c.uses = (Number(c.uses) || 0) + 1;
    if (c.uses > USES) { c.dim = true; c.uses = USES; sys('<span class="text-slate-300">' + esc(r.n) + ' \u7684\u5149\u8f1d\u8017\u76e1\u4e86\uff0c\u56de\u5230\u5c01\u5370\u7684\u6a23\u5b50\u3002\u7528\u300c\u96c5\u5178\u5a1c\u795d\u798f\u300d\u53ef\u4ee5\u6062\u5fa9\u3002</span>'); try { calcStats(); } catch (e) {} return; }
    sys('<span class="text-amber-200">' + esc(r.n) + ' \u7dbb\u653e\u5149\u8f1d\uff08\u89e3\u9664\u5c01\u5370 ' + c.uses + '\uff0f' + USES + ' \u6b21' + (c.uses === USES ? '\uff0c\u9019\u662f\u6700\u5f8c\u4e00\u6b21' : '') + '\uff09\u3002</span>');
  };
  if (typeof W.tick === 'function') {
    var oTick = W.tick;
    W.tick = function () { var r = oTick.apply(this, arguments); try { var t = (typeof state !== 'undefined' && state.ticks) || 0; if (t % 10 === 0) checkWear(); } catch (e) {} return r; };
  }

  
  var holyForm = function (actor, m, sfx, wpn) {
    var row = nameSet[m]; if (!row || !actor) return null;
    var cl = actor.cardAscension && actor.cardAscension.cloth && actor.cardAscension.cloth[row.id];
    
    if (!(cl && cl.ex) || A.sealed(row.id, actor)) return null;
    var hm = cl.special === 'blood' ? '\u8840\u9b54\u8056\u8863' : cl.special === 'iron' ? '\u9435\u8056\u8863' : m + '\u30fb\u795e';   
    
    try { if (W.__afkT3Opened && W.__afkT3Opened(actor) && typeof ANIM_MANIFEST !== 'undefined' && ANIM_MANIFEST['assets/morphanim/' + m + '\u30fb\u5323']) hm = m + '\u30fb\u5323'; } catch (e) {}
    return { key: 'morph:' + hm + sfx, domKey: 'morph:' + hm, base: 'assets/morphanim/' + encodeURIComponent(hm + sfx) + '/', wpn: wpn || null };
  };
  
  W.__afkHolyClothForm = function (actor, name) {
    try { var s = typeof _animDirSfx === 'function' ? _animDirSfx(actor && actor._faceD != null ? actor._faceD : 2, false) : ''; return holyForm(actor, String(name || '').replace(/^\u8f2a\u8ff4\u30fb/, ''), s, null); } catch (e) { return null; }
  };
  
  if (typeof W._actorBattleForm === 'function') {
    var oForm = W._actorBattleForm;
    W._actorBattleForm = function (actor) {
      var f = oForm.apply(this, arguments);
      try {
        if (!f || typeof f.key !== 'string' || f.key.indexOf('morph:') !== 0) return f;
        var m = String(f.domKey || '').slice(6), row = nameSet[m]; if (!row) return f;
        var sfx = f.key.slice(6 + m.length);
        if (!(A.sealed(row.id, actor) || inDungeon())) return holyForm(actor, m, sfx, f.wpn) || f;
        var sm = m + '\u30fb\u5c01';
        return { key: 'morph:' + sm + sfx, domKey: 'morph:' + sm, base: 'assets/morphanim/' + encodeURIComponent(sm + sfx) + '/', wpn: f.wpn || null };
      } catch (e) { return f; }
    };
  }

  
  var finalMob = function (m) { return !!(m && (m._afkFinal || m._afkApostle)); };
  var starMult = function (actor) { var r = actor && wornRow(actor); return r ? starsOf(r.id, actor) : 0; };
  var hooked = false;   
  var hook = function () {
    var C = W.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function' || C.damage.__afkCloth) return; hooked = true;
    var o = C.damage;
    C.damage = function (actor, target, amount, opt) { var v = o.apply(this, arguments); try { var k = finalMob(target) ? starMult(actor) : 0; if (k && v > 0) v = Math.floor(v * (1 + STAR_PCT * k)); } catch (e) {} return v; };
    C.damage.__afkCloth = true;
  };
  hook(); W.addEventListener('load', hook);
  (W.__afkTakenMods = W.__afkTakenMods || []).push(function (ent, mob) { var k = finalMob(mob) ? starMult(ent) : 0; return k ? Math.max(0, 1 - STAR_PCT * k) : 1; });
  
  
  
  var hookCut = function () {
    var oCut = W.__afkTrueCut; if (oCut && oCut.__afkCloth) return;
    var f = function (t, dmg) {
      var v = typeof oCut === 'function' ? oCut.apply(this, arguments) : dmg;
      try { if (typeof mapState !== 'undefined' && mapState && mapState.current === 'afk_final_sea') { var k = starMult(t); if (k) v = Math.max(1, Math.floor(v * (1 - STAR_PCT * k))); } } catch (e) {}
      return v;
    };
    f.__afkCloth = true; W.__afkTrueCut = f;
  };
  hookCut(); W.addEventListener('load', hookCut);

  
  DB.items[SHARD] = { n: '\u8056\u8863\u5149\u8f1d\u788e\u7247', type: 'misc', p: 0, gachaWeight: 0, c: 'text-yellow-300', img: 'assets/icons/items/\u54c1\u8cea\u947d\u77f3.png', noUse: true,
    d: '\u5f9e\u5341\u4e8c\u4ef6\u8056\u8863\u7684\u5149\u8292\u88e1\u525d\u843d\u7684\u788e\u7247\u3002\u5341\u4e8c\u4ef6\u8056\u8863\u90fd\u6536\u96c6\u5230\u5f8c\uff0c\u7528 ' + SHARD_COST + ' \u5f35\u591a\u9918\u7684\u602a\u7269\u947d\u77f3\u5361\u5408\u6210\uff1b' + SHARD_NEED + ' \u7247\u53ef\u4ee5\u96a8\u6a5f\u66ff\u4e00\u4ef6\u8056\u8863\u5347 1 \u661f\uff08\u6700\u591a ' + STAR_MAX + ' \u661f\uff09\u3002\u5728\u8b8a\u8eab\u5361\u5408\u6210\u7684\u300c\u8056\u8863\u5149\u8f1d\u300d\u90a3\u4e00\u6b04\u64cd\u4f5c\u3002' };
  DB.items[BLESS] = { n: '\u96c5\u5178\u5a1c\u795d\u798f', type: 'misc', p: 0, gachaWeight: 0, c: 'text-amber-200', img: 'assets/icons/items/\u4f0a\u5a03\u7684\u795d\u798f.png', eff: 'afk_athena_bless',
    d: '\u5973\u795e\u7684\u795d\u798f\u80fd\u8b93\u9eef\u6de1\u7684\u8056\u8863\u91cd\u65b0\u767c\u5149\u3002\u4f7f\u7528\u5f8c\uff0c\u6062\u5fa9\u4e00\u4ef6\u5931\u53bb\u5149\u8f1d\u7684\u8056\u8863\uff08\u512a\u5148\u6062\u5fa9\u6b63\u5728\u7a7f\u7684\u90a3\u4ef6\uff09\uff0c\u53ef\u4ee5\u518d\u89e3\u9664\u5c01\u5370 ' + USES + ' \u6b21\u3002\u7528 ' + BLESS_COST + ' \u5f35\u591a\u9918\u7684\u602a\u7269\u947d\u77f3\u5361\u63db\u53d6\u3002' };
  [SHARD, BLESS].forEach(function (id) { try { var k = miscCatKey(id, DB.items[id]); if (k && MISC_CAT_ITEMS[k] && !MISC_ITEM_CAT[id]) { MISC_CAT_ITEMS[k].push(id); MISC_ITEM_CAT[id] = k; if (typeof OBTAINABLE_MISC !== 'undefined') OBTAINABLE_MISC[id] = true; } } catch (e) {} });
  var invCount = function (id) { var p = P(); return p ? (p.inv || []).reduce(function (n, it) { return n + (it && it.id === id && !it.lock ? (it.cnt == null ? 1 : Number(it.cnt) || 0) : 0); }, 0) : 0; };
  var take = function (id, n) { var p = P(); for (var i = 0; i < p.inv.length && n > 0; i++) { var it = p.inv[i]; if (!it || it.id !== id || it.lock) continue; var c = it.cnt == null ? 1 : it.cnt, q = Math.min(n, c); it.cnt = c - q; n -= q; } p.inv = p.inv.filter(function (it) { return !it || it.cnt == null || it.cnt > 0; }); };
  var diamondCards = function () {
    var p = P(); if (!p) return [];
    return (p.inv || []).filter(function (it) { var d = it && DB.items[it.id]; return !!(d && d.eff === 'card' && d.cardTier === 5 && !it.lock && (it.cnt == null ? 1 : it.cnt) > 0 && A.diamondOwned(d.cardMob, p)); });
  };
  var diamondCount = function () { return diamondCards().reduce(function (n, it) { return n + (it.cnt == null ? 1 : it.cnt); }, 0); };
  var takeDiamonds = function (n) {
    if (diamondCount() < n) return false;
    diamondCards().forEach(function (it) { var c = it.cnt == null ? 1 : it.cnt, q = Math.min(n, c); it.cnt = c - q; n -= q; });
    var p = P(); p.inv = p.inv.filter(function (it) { return !it || it.cnt == null || it.cnt > 0; });
    return true;
  };
  var allCloth = function () { var p = P(); return !!p && rows().length > 0 && rows().every(function (r) { return A.owned(r.id, p); }); };
  var done = function (msg) { try { if (typeof calcStats === 'function') calcStats(); } catch (e) {} try { renderTabs(true); updateUI(); } catch (e) {} try { saveGame(); } catch (e) {} if (msg) sys(msg); redraw(); codexRedraw(); return { ok: true, msg: msg }; };
  
  var codexRedraw = function () { try { var cx = document.getElementById('afk-codex'); if (cx && cx.parentElement && W.AFK_CARD_CODEX && W.AFK_CARD_CODEX.renderBook) W.AFK_CARD_CODEX.renderBook(cx.parentElement); } catch (e) {} };
  var fail = function (msg) { sys('<span class="text-amber-300">' + msg + '</span>'); return { ok: false, msg: msg }; };
  var API = {
    craftShard: function () {
      if (!allCloth()) return fail('\u8981\u5148\u6536\u96c6\u5230\u5341\u4e8c\u4ef6\u8056\u8863\uff08\u5c01\u5370\u578b\u614b\u4e5f\u7b97\uff09\u3002');
      if (!takeDiamonds(SHARD_COST)) return fail('\u9700\u8981 ' + SHARD_COST + ' \u5f35\u591a\u9918\u7684\u602a\u7269\u947d\u77f3\u5361\uff08\u5716\u9451\u5df2\u767b\u9304\u3001\u80cc\u5305\u88e1\u3001\u672a\u4e0a\u9396\uff09\u3002');
      gainItem(SHARD, 1, true, true);
      return done('<span class="text-yellow-300">\u5341\u5f35\u947d\u77f3\u5361\u7684\u5149\u8292\u51dd\u6210\u4e86\u4e00\u7247\u8056\u8863\u5149\u8f1d\u788e\u7247\u3002</span>');
    },
    lightStar: function () {
      var p = P(); if (invCount(SHARD) < SHARD_NEED) return fail('\u9700\u8981 ' + SHARD_NEED + ' \u7247\u8056\u8863\u5149\u8f1d\u788e\u7247\u3002');
      var pool = rows().filter(function (r) { return A.owned(r.id, p) && starsOf(r.id, p) < STAR_MAX; });
      if (!pool.length) return fail('\u6240\u6709\u8056\u8863\u90fd\u5df2\u7d93\u662f ' + STAR_MAX + ' \u661f\u4e86\u3002');
      take(SHARD, SHARD_NEED);
      var r = pool[Math.floor(Math.random() * pool.length)], s = data(p); s.clothStars[r.id] = starsOf(r.id, p) + 1;
      return done('<span class="text-yellow-300 font-bold">' + esc(r.n) + ' \u88ab\u9ede\u4eae\u4e86\uff1a' + s.clothStars[r.id] + ' \u661f</span><span class="text-amber-200">\uff08\u7a7f\u8457\u6642\u5c0d\u6700\u7d42\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3 +' + s.clothStars[r.id] * 10 + '%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u2212' + s.clothStars[r.id] * 10 + '%\uff09\u3002</span>');
    },
    craftBless: function () {
      if (!takeDiamonds(BLESS_COST)) return fail('\u9700\u8981 ' + BLESS_COST + ' \u5f35\u591a\u9918\u7684\u602a\u7269\u947d\u77f3\u5361\uff08\u5716\u9451\u5df2\u767b\u9304\u3001\u80cc\u5305\u88e1\u3001\u672a\u4e0a\u9396\uff09\u3002');
      gainItem(BLESS, 1, true, true);
      return done('<span class="text-amber-200">\u5341\u4e94\u5f35\u947d\u77f3\u5361\u5316\u70ba\u5973\u795e\u7684\u795d\u798f\uff1a\u5f97\u5230\u96c5\u5178\u5a1c\u795d\u798f\u3002</span>');
    },
    bless: function (id) {
      var p = P(), s = data(p); if (!s) return fail('\u8acb\u5148\u9032\u5165\u904a\u6232\u3002');
      var cp=W.LineageClothProgression;
      if(id&&cp&&!cp.canWear(id,p))return fail('\u788e\u88c2\u6216\u5f85\u78ba\u8a8d\u7684\u8056\u8863\uff0c\u8acb\u5148\u627e\u661f\u9444\u5e2b\u8655\u7406\u3002');
      var dims = rows().filter(function (r) { return dim(r.id, p)&&(!cp||cp.canWear(r.id,p)); }); if (!dims.length) return fail('\u76ee\u524d\u6c92\u6709\u53ef\u6062\u5fa9\u5149\u8f1d\u7684\u8056\u8863\uff1b\u788e\u88c2\u8056\u8863\u8acb\u627e\u661f\u9444\u5e2b\u56de\u6536\u3002');
      var w = wornRow(p), r = (id && rowById(id) && dim(id, p)) ? rowById(id) : (w && dim(w.id, p) ? w : dims[0]);
      if (invCount(BLESS) < 1) return fail('\u9700\u8981\u96c5\u5178\u5a1c\u795d\u798f\u3002');
      take(BLESS, 1); Object.assign(s.cloth[r.id],{ uses: 0, dim: false });
      if (w && w.id === r.id) s.clothOn = null;   
      return done('<span class="text-amber-200 font-bold">\u96c5\u5178\u5a1c\u7684\u795d\u798f\u964d\u81e8\uff0c' + esc(r.n) + ' \u6062\u5fa9\u4e86\u5149\u8f1d\uff08\u53ef\u4ee5\u518d\u89e3\u9664\u5c01\u5370 ' + USES + ' \u6b21\uff09\u3002</span>');
    }
  };
  if (typeof W.useItem === 'function') {
    var oUse = W.useItem;
    W.useItem = function (uid) {
      var p = P(), it = p && (p.inv || []).find(function (x) { return x && x.uid === uid; }), d = it && DB.items[it.id];
      if (d && d.eff === 'afk_athena_bless') { if (!it.lock) API.bless(); try { if (typeof closeModal === 'function') closeModal(); } catch (e) {} return; }
      return oUse.apply(this, arguments);
    };
  }

  
  var host = null;
  var panelHtml = function () {
    var p = P(); if (!p) return '';
    var list = rows().map(function (r) {
      var own = A.owned(r.id, p), se = own && origSealed(r.id, p), dm = own && dim(r.id, p), st = starsOf(r.id, p);
      var tag = !own ? '<span style="color:#7a7168">\u672a\u53d6\u5f97</span>' : se ? '<span style="color:#fca5a5">\u5c01\u5370</span>' : dm ? '<span style="color:#94a3b8">\u5931\u53bb\u5149\u8f1d</span>' : '<span style="color:#fde047">\u5149\u8f1d ' + (USES - usesOf(r.id, p)) + '\uff0f' + USES + '</span>';
      return '<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px solid #33415555"><span>' + esc(r.n) + ' ' + (st ? '<span style="color:#fde047">' + '\u2605'.repeat(st) + '</span>' : '') + '</span>' + tag + '</div>';
    }).join('');
    var dc = diamondCount(), sh = invCount(SHARD), bl = invCount(BLESS), full = allCloth();
    var btn = function (act, label, ok) { return '<button type="button" class="btn" data-cloth-act="' + act + '"' + (ok ? '' : ' disabled') + ' style="margin:2px">' + label + '</button>'; };
    return '<section id="afk-cloth-panel" class="afk-ca-panel"><h3>\u8056\u8863\u5149\u8f1d</h3>'
      + '<p class="afk-lore">\u300c\u8056\u8863\u7684\u5149\u4e0d\u6703\u6c38\u9060\u4eae\u8457\u3002\u6bcf\u4e00\u6b21\u89e3\u958b\u5c01\u5370\uff0c\u90fd\u5728\u6d88\u8017\u5b83\u7684\u5149\u8f1d\u3002\u300d</p>'
      + '<p>\u89e3\u9664\u5c01\u5370\u7684\u8056\u8863\u53ea\u6709\u5728\u56db\u9f8d\u526f\u672c\u3001\u6700\u7d42\u5973\u795e\u6230\u3001\u9748\u9b42\u77f3\u8a13\u7df4\u6240\u88e1\u8b8a\u8eab\uff08\u4ee5\u89e3\u9664\u5c01\u5370\u7684\u6a23\u5b50\uff09\u624d\u7b97\u4e00\u6b21\uff0c\u5176\u4ed6\u5730\u65b9\u7a7f\u4e0a\u4e0d\u6703\u6d88\u8017\uff1b' + USES + ' \u6b21\u5f8c\u5931\u53bb\u5149\u8f1d\u3001\u56de\u5230\u5c01\u5370\u578b\u614b\uff0c\u7528\u96c5\u5178\u5a1c\u795d\u798f\u6062\u5fa9\u3002\u5c01\u5370\u578b\u614b\u6c92\u6709\u7fc5\u8180\uff0c\u4e5f\u80fd\u8b8a\u8eab\uff1b\u51b7\u537b\u4e2d\u4e0d\u80fd\u7a7f\u8056\u8863\u3002</p>'
      + '<p>\u591a\u9918\u7684\u947d\u77f3\u5361 ' + dc + ' \u5f35\uff5c\u8056\u8863\u5149\u8f1d\u788e\u7247 ' + sh + '\uff5c\u96c5\u5178\u5a1c\u795d\u798f ' + bl + '</p>'
      + '<div>' + btn('shard', '\u5408\u6210\u5149\u8f1d\u788e\u7247\uff08\u947d\u77f3\u5361 ' + SHARD_COST + '\uff09', full && dc >= SHARD_COST) + btn('star', '\u9ede\u4eae\u8056\u8863\uff08\u788e\u7247 ' + SHARD_NEED + '\uff09', sh >= SHARD_NEED) + btn('bless', '\u63db\u96c5\u5178\u5a1c\u795d\u798f\uff08\u947d\u77f3\u5361 ' + BLESS_COST + '\uff09', dc >= BLESS_COST) + btn('use', '\u4f7f\u7528\u96c5\u5178\u5a1c\u795d\u798f', bl > 0 && rows().some(function (r) { return dim(r.id, p); })) + '</div>'
      + (full ? '' : '<p style="color:#94a3b8">\u5149\u8f1d\u788e\u7247\u8981\u5148\u6536\u96c6\u5230\u5341\u4e8c\u4ef6\u8056\u8863\uff08\u5c01\u5370\u578b\u614b\u4e5f\u7b97\uff09\u3002</p>')
      + '<p style="color:#94a3b8">\u5347\u661f\uff1a\u6bcf\u661f\u5c0d\u6700\u7d42\u982d\u76ee\uff08\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\u8207\u51a5\u754c\u7684\u4f7f\u5f92\uff09\u9020\u6210\u7684\u50b7\u5bb3 +10%\u3001\u53d7\u5230\u7684\u50b7\u5bb3 \u221210%\uff08\u7a7f\u8457\u90a3\u4ef6\u8056\u8863\u6642\uff09\uff0c\u6700\u591a ' + STAR_MAX + ' \u661f\u3002</p>'
      + '<div style="font-size:12px;margin-top:4px">' + list + '</div></section>';
  };
  var redraw = function () {
    if (!host || !host.isConnected) return;
    var old = host.querySelector('#afk-cloth-panel'); if (old) old.remove();
    host.insertAdjacentHTML('beforeend', panelHtml());
    host.querySelectorAll('[data-cloth-act]').forEach(function (b) {
      b.onclick = function () { var a = b.dataset.clothAct; if (a === 'shard') API.craftShard(); else if (a === 'star') API.lightStar(); else if (a === 'bless') API.craftBless(); else if (a === 'use') API.bless(); };
    });
  };
  var oRender = A.renderSynth;
  A.renderSynth = function (div) {
    var r = oRender.apply(this, arguments);
    try { var unlocked = P() && rows().some(function (x) { return A.owned(x.id, P()); }); if (div && unlocked) { host = div; redraw(); } } catch (e) {}
    return r;
  };
  W.__afkSaintCloth = Object.assign(API, { dim: dim, usesOf: usesOf, starsOf: starsOf, allCloth: allCloth, diamondCount: diamondCount, checkWear: checkWear, rows: rows, USES: USES, ITEMS: { shard: SHARD, bless: BLESS } });
})();

}catch(e){try{console.error("[pack] afk-saint-cloth.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  if (T && T.register) T.register({ id: 'magefix', name: '\u6cd5\u5e2b\u4fee\u88dc\uff08\u9ad4\u529b\u56de\u5fa9\u8853\uff09', group: '\u904a\u6232\u73a9\u6cd5', seal: true,
    desc: '\u9ad4\u529b\u56de\u5fa9\u8853\uff1a\u667a\u529b\u7684\u6cbb\u7652\u52a0\u6210\u4e0d\u5c01\u9802\uff0c\u53e6\u5916\u6bcf\u500b\u53d7\u6cbb\u7642\u7684\u6210\u54e1\u518d\u56de\u5fa9\u76ee\u524d HP \u7684 5%' });
  var on = function () { try { return (!T || T.enabled('magefix')) && !!(player && player.cls && !player.classicMode); } catch (e) { return false; } };
  var capBonus = function (int) { return 10 + Math.floor((int - 25) / 5); };   
  if (typeof W.rollHealingSpell === 'function') {
    var oRoll = W.rollHealingSpell;
    W.rollHealingSpell = function (sk, dStats, caster, target) {
      var r = oRoll.apply(this, arguments);
      try {
        if (!on() || !sk || sk !== (DB.skills && DB.skills.sk_regen) || !(r > 0)) return r;
        var c = sk.classicHeal, int = Math.max(0, Math.floor(Number(dStats && dStats.int) || 0));
        if (c && int > 80) {
          var base = Math.floor(Number(c.baseDice) || 0), capped = base + 21, full = base + capBonus(int);
          if (full > capped) r = Math.floor(r * full / capped);   
        }
        var cur = 0;
        try { cur = typeof healingSpellTargetHp === 'function' ? healingSpellTargetHp(target) : (target === player ? player.hp : (target && (target.curHp != null ? target.curHp : target.hp)) || 0); } catch (e) {}
        var fw = 1; try { if (typeof foulWaterHealMult === 'function') fw = foulWaterHealMult(target); } catch (e) {}   
        r += Math.floor(Math.max(0, cur) * 0.05 * fw);
      } catch (e) {}
      return r;
    };
    try { rollHealingSpell = W.rollHealingSpell; } catch (e) {}
  }
  W.__afkMageFix = { capBonus: capBonus };
})();

}catch(e){try{console.error("[pack] afk-magefix.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var tk = function () { return (typeof state !== 'undefined' && state) ? (state.ticks || 0) : 0; };
  var reborn = function (p) { return !!(p && p.rebirth > 0); };
  var isLeader = function (e) { return e === P() && !(typeof _recomputingAlly !== 'undefined' && _recomputingAlly); };
  var hpOf = function (e) { return isLeader(e) ? e.hp : (e.curHp != null ? e.curHp : e.hp); };
  var setHp = function (e, v) { if (isLeader(e)) e.hp = v; else if (e.curHp != null) e.curHp = v; else e.hp = v; };
  var alive = function (e) { return !!e && !e._downed && !(isLeader(e) && e.dead) && (hpOf(e) || 0) > 0; };
  var party = function () { var p = P(); if (!p) return []; return [p].concat(GiranPartyView.combatAllies(p).filter(function (a) { return a && !a._downed && (a.curHp || 0) > 0; })); };
  var zodiacOf = function (e) { var f = e && e.poly; if (!f || f.cardAscensionTier !== 'samsara' || !(e.buffs && e.buffs.poly > 0)) return null; var m = /^(..\u5ea7)/.exec(f.n || ''); return m ? m[1] : null; };
  var gloryOn = function () { return reborn(P()); };
  var RES5 = ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'];
  var ELE_KEY = { fire: 'resFire', water: 'resWater', wind: 'resWind', earth: 'resEarth' };

  
  var shieldCap = function (e) { return Math.floor((Number(e.mhp) || 0) * 0.4); };   
  var addShield = function (e, over) {
    if (!e || !(over > 0)) return;   
    try { if (typeof window.__afkShieldMult === 'function') over = over * (Number(window.__afkShieldMult(e)) || 1); } catch (x) {}   
    e._afkShield = Math.min(shieldCap(e), (Number(e._afkShield) || 0) + Math.floor(over));
  };
  var healWithShield = function (e, v) {   
    if (!e || !(v > 0) || !alive(e)) return;
    var h = hpOf(e) || 0, mx = Number(e.mhp) || h, nv = h + Math.floor(v);
    if (nv > mx) { addShield(e, nv - mx); nv = mx; }
    setHp(e, nv);
  };
  var anyShield = function () { return party().some(function (e) { return (e._afkShield || 0) > 0; }); };
  
  if (typeof window.rollHealingSpell === 'function') {
    var oRHS = window.rollHealingSpell;
    window.rollHealingSpell = function (sk, dStats, caster, target) {
      var v = oRHS.apply(this, arguments);
      try { if (target && v > 0) { var h = hpOf(target) || 0, mx = Number(target.mhp) || h; if (h + v > mx) addShield(target, h + v - mx); } } catch (e) {}
      return v;
    };
  }
  
  if (typeof window.potionHealBase === 'function') {
    var oPHB = window.potionHealBase;
    window.potionHealBase = function (d, owner) {
      var v = oPHB.apply(this, arguments);
      try { if (owner && v > 0) { var h = hpOf(owner) || 0, mx = Number(owner.mhp) || h; if (h + v > mx) addShield(owner, h + v - mx); } } catch (e) {}
      return v;
    };
  }

  
  if (typeof window._supHeal === 'function' && !window._supHeal.__afkOH) {
    var oSup = window._supHeal;
    var fSup = function (m, amt) {
      try { if (m && amt > 0) { var h = hpOf(m) || 0, mx = Number(m.mhp) || h; if (h + amt > mx) addShield(m, h + amt - mx); } } catch (e) {}
      return oSup.apply(this, arguments);
    };
    fSup.__afkOH = true; window._supHeal = fSup; try { (0, eval)('_supHeal = window._supHeal'); } catch (e) {}
  }
  
  var shCss = function () {
    if (document.getElementById('afk-psh-css')) return;
    var st = document.createElement('style'); st.id = 'afk-psh-css';
    st.textContent = '.afk-psh{position:absolute;left:0;bottom:0;height:3px;background:#60a5fa;box-shadow:0 0 4px #60a5fa;pointer-events:none;z-index:3}';
    document.head.appendChild(st);
  };
  var fmtK = function (n) { n = Math.ceil(n); return n >= 1e8 ? (Math.round(n / 1e7) / 10) + '\u5104' : n >= 1e4 ? (Math.round(n / 1e3) / 10) + '\u842c' : n.toLocaleString(); };
  
  var paintOne = function (barId, e) {
    var fill = document.getElementById(barId); if (!fill || !fill.parentNode) return;
    var box = fill.parentNode, sh = Math.max(0, Number(e && e._afkShield) || 0);
    var bar = box._afkPsh && box._afkPsh.parentNode === box ? box._afkPsh : null;   
    if (!(sh > 0)) { if (bar) { bar.remove(); box._afkPsh = null; box._afkPshW = null; } return; }
    if (!box._afkPshPos) { box._afkPshPos = 1; if (getComputedStyle(box).position === 'static') box.style.position = 'relative'; }
    if (!bar) { bar = document.createElement('div'); bar.className = 'afk-psh'; box.appendChild(bar); box._afkPsh = bar; box._afkPshW = null; }
    var w = Math.round(Math.min(100, sh / Math.max(1, Number(e.mhp) || 1) * 100) * 10) / 10;
    if (box._afkPshW !== w) { box._afkPshW = w; bar.style.width = w + '%'; }
    var tt = Math.ceil(sh); if (box._afkPshT !== tt) { box._afkPshT = tt; box.title = '\u6ea2\u88dc\u8b77\u76fe ' + tt.toLocaleString() + '\uff08\u53d7\u50b7\u6642\u5148\u6263\u8b77\u76fe\uff0c\u6700\u591a\u6700\u5927 HP \u7684 40%\uff09'; }
  };
  var tagTxt = function (id, e) {
    var t = document.getElementById(id); if (!t) return;
    var sh = Math.max(0, Number(e && e._afkShield) || 0), base = String(t.textContent || '').replace(/\s*\ud83d\udee1.*$/, '');
    var want = sh > 0 ? base + ' \ud83d\udee1' + fmtK(sh) : base;
    if (t.textContent !== want) t.textContent = want;
  };
  var lastPaint = 0;
  var paintAll = function () {
    var p = P(); if (!p) return; shCss();
    var nowMs = Date.now(); if (nowMs - lastPaint < 250) return; lastPaint = nowMs;   
    paintOne('bar-hp', p); paintOne('mv-hp-fill', p); tagTxt('txt-hp', p); tagTxt('mv-hp-txt', p);
    if (window.GiranPanels?.nativeSquadHidden()) return;
    (p.allies || []).forEach(function (a) { if (a && a._slot != null) { paintOne('squad-hp-' + a._slot, a); tagTxt('squad-hp-txt-' + a._slot, a); } });
  };
  ['_updateUIImpl', 'renderSquadPanel'].forEach(function (nm) {
    var o = window[nm]; if (typeof o !== 'function' || o.__afkOH) return;
    var f = function () { var r = o.apply(this, arguments); try { paintAll(); } catch (e) {} return r; };
    f.__afkOH = true; window[nm] = f; try { (0, eval)(nm + ' = window.' + nm); } catch (e) {}
  });
  setInterval(function () { try { paintAll(); } catch (e) {} }, 500);

  
  window.__afkShieldEat = function (e, dmg) {
    try { var sh = e ? Number(e._afkShield) || 0 : 0; if (sh > 0 && dmg > 0) { var a = Math.min(Math.floor(sh), Math.floor(dmg)); e._afkShield = sh - a; return dmg - a; } } catch (x) {}
    return dmg;
  };
  
  var absorbLast = function () {
    var o = window.__afkTaken; if (typeof o !== 'function' || o.__afkShieldLast) return;
    var f = function (ent, dmg, mob, kind) {
      var v = o.apply(this, arguments);
      try {
        var sh = ent ? Number(ent._afkShield) || 0 : 0;
        if (sh > 0 && v > 0) { var a = Math.min(Math.floor(sh), Math.floor(v)); ent._afkShield = sh - a; v = v - a; }
      } catch (e) {}
      return v;
    };
    f.__afkShieldLast = true; window.__afkTaken = f;
  };
  try { window.addEventListener('load', function () { setTimeout(absorbLast, 0); setTimeout(absorbLast, 3000); }); } catch (e) {}
  setInterval(function () { var o = window.__afkTaken; if (typeof o === 'function' && !o.__afkShieldLast) absorbLast(); }, 5000);   

  
  var depth = 0, pend = false;
  var snapParty = function () { return party().map(function (e) { return [e, hpOf(e) || 0]; }); };
  
  
  var gloryX = function () { var F = window.__afkResFull, c = F && F.CONV; if (!c || !(F.on && F.on()) || !(c.take > c.heal)) return 1.5; return 1 + (c.take + c.heal) / (c.take - c.heal); };
  var resOf = function (e, ele) { var k = ELE_KEY[ele]; return k && e.d ? Number(e.d[k]) || 0 : 0; };
  var settle = function (snap, mob) {
    var glory = gloryOn(), ele = mob && mob.e && mob.e !== 'none' ? mob.e : null;
    snap.forEach(function (row) {
      var e = row[0], lost = row[1] - (hpOf(e) || 0); if (!(lost > 0)) return;
      var back = 0;
      if (glory && ele && resOf(e, ele) >= 1000) back = Math.floor(lost * gloryX());     
      else { var sh = Number(e._afkShield) || 0; if (sh > 0) { var use = Math.min(sh, lost); e._afkShield = sh - use; back = use; } }
      if (!(back > 0)) return;
      var nv = Math.min(Number(e.mhp) || Infinity, (hpOf(e) || 0) + back);
      setHp(e, nv);
      if (!isLeader(e) && nv > 0 && e._downed) { e._downed = false; e._reviveCd = 0; }
    });
    var p = P();
    if (pend) { pend = false; if (p && p.hp <= 0 && !p.dead) window.killPlayer(); }
  };
  var needed = function () { return gloryOn() || anyShield(); };
  var wrapTaken = function (name) {
    var o = window[name]; if (typeof o !== 'function') return;
    window[name] = function (mob) {
      if (depth > 0 || !P() || !needed()) return o.apply(this, arguments);
      var snap = snapParty(), r; depth++; pend = false;
      try { r = o.apply(this, arguments); }
      finally { depth--; try { settle(snap, mob); } catch (e) { if (pend) { pend = false; window.killPlayer(); } } }
      return r;
    };
  };
  ['enemyPhysicalAttack', 'enemyAttackAlly', 'applyMobMagic', 'applyMobMagicToAlly', 'reflectWallOnDamage'].forEach(wrapTaken);
  if (typeof window.killPlayer === 'function') {
    var oKill = window.killPlayer;
    window.killPlayer = function () {
      try { var p = P(); if (p && !p.dead && depth > 0 && needed()) { pend = true; return; } } catch (e) {}
      return oKill.apply(this, arguments);
    };
  }

  
  var REFLECT_CAP = 0.3;
  if (typeof window.reflectWallOnDamage === 'function') {
    var oRW = window.reflectWallOnDamage;
    window.reflectWallOnDamage = function (mob, dmg) {
      var a = Array.prototype.slice.call(arguments);
      try { var w = mob && mob._reflectWall; if (w && !w.block && tk() <= (w.until || 0) && dmg > 0) a[1] = Math.max(1, Math.floor(dmg * 0.5)); } catch (e) {}
      
      try {
        var who = a[3] || (typeof player !== 'undefined' ? player : null), mh = who && Number(who.mhp);
        var w2 = mob && mob._reflectWall;
        if (w2 && !w2.block && mh > 0 && a[1] > 0 && !(typeof player !== 'undefined' && player && player.classicMode)) a[1] = Math.max(1, Math.min(a[1], Math.floor(mh * REFLECT_CAP)));
      } catch (e) {}
      return oRW.apply(this, a);
    };
  }

  
  if (typeof window.getPhysicalDmg === 'function') {
    var oPD = window.getPhysicalDmg;
    window.getPhysicalDmg = function () {
      var res = oPD.apply(this, arguments);
      try {
        if (res && !res.hit && gloryOn() && !arguments[10]) {
          var a = Array.prototype.slice.call(arguments); a[9] = true; res = oPD.apply(this, a);
        }
      } catch (e) {}
      return res;
    };
  }
  if (typeof window.allyStrikeRoll === 'function') {
    var oASR = window.allyStrikeRoll;
    window.allyStrikeRoll = function (ally, t, opts) {
      var res = oASR.apply(this, arguments);
      try {
        if (res && !res.hit && gloryOn()) {
          var r2 = oASR.call(this, ally, t, Object.assign({}, opts || {}, { forceHit: true, noHeavy: true }));
          if (r2 && r2.hit) { r2.dmg = Math.max(1, Math.floor(r2.dmg * 0.5)); r2.crit = false; r2.graze = true; res = r2; }
        }
      } catch (e) {}
      return res;
    };
  }

  
  var isDmgSpell = function (sk) { return !!(sk && sk.type === 'atk' && sk.dmgType === 'magic' && (sk.dmgDice || sk.multiDmg || sk.dmg || sk.valDice || sk.fixedDmg || sk.dmgPct)); };
  try { Object.keys(DB.skills).forEach(function (k) { var sk = DB.skills[k]; if (isDmgSpell(sk) && Number(sk.mp) > 0 && !(sk.mp && sk.mp._afkDmg)) { var o = Object(Number(sk.mp)); o._afkDmg = true; sk.mp = o; } }); } catch (e) {}
  
  if (typeof window.recomputeStats === 'function') {
    var oRe = window.recomputeStats;
    window.recomputeStats = function () {
      var r = oRe.apply(this, arguments);
      try {
        var p = P(); if (!p || !p.d || !reborn(p)) return r;
        var d = p.d;
        var floorSp = Math.floor(((Number(d.int) || 0) + 35) / 3);
        if ((Number(d.intSp) || 0) < floorSp) d.intSp = floorSp;
        var og = d.getMpCost;
        if (typeof og === 'function' && !og._afkReborn) {
          var w = function (mp, tier) {
            var b = Number(mp) || 0; if (!(b > 0) || !(mp && mp._afkDmg)) return og.apply(this, arguments);   
            var sp = (Number(d.intSp) || 0) + (Number(d.itemSp) || 0);
            return Math.round(og.call(this, b + (sp > 50 ? 50 : 0), tier) * 3);
          };
          w._afkReborn = true; d.getMpCost = w;
        }
        d.hpRegenFaster = Math.max(Number(d.hpRegenFaster) || 0, 13);   
        if (p.cls === 'knight' && p.rebirthArt === 'w_arms' && zodiacOf(p) === '\u91d1\u725b\u5ea7') {
          d.ac = (Number(d.ac) || 0) - 100; d.mr = (Number(d.mr) || 0) + 100; d.dr = (Number(d.dr) || 0) + 10;
          RES5.forEach(function (k) { d[k] = (Number(d[k]) || 0) + 100; });
        }
      } catch (e) {}
      return r;
    };
  }

  
  var wpnDouble = false;
  if (typeof window.weaponSpellProc === 'function') {
    var oWSP = window.weaponSpellProc;
    window.weaponSpellProc = function () {
      var prev = wpnDouble; wpnDouble = Math.random() < 0.2;
      try { return oWSP.apply(this, arguments); } finally { wpnDouble = prev; }
    };
  }
  var firsts = typeof WeakMap === 'function' ? new WeakMap() : null;
  var hitCount = function (actor, target) {
    if (!firsts || !actor || !target || typeof target !== 'object') return 99;
    var m = firsts.get(actor); if (!m) { m = new WeakMap(); firsts.set(actor, m); }
    var c = m.get(target) || 0; m.set(target, c + 1); return c;
  };
  var diceMax = function (e) { var it = e && e.eq && e.eq.wpn, d = it && DB.items[it.id]; return d ? Math.max(Number(d.dmgS) || 0, Number(d.dmgL) || 0) : 0; };
  var cardExtra = 0;   
  var C = window.AFK_CARD_COMBAT;
  if (C && typeof C.damage === 'function') {
    var oD = C.damage;
    C.damage = function (actor, target, amount, opt) {
      opt = opt || {};
      try {
        if (amount > 0 && actor && target && !opt.dotCapped && !opt.inherited) {
          if (actor.cls === 'knight' && reborn(actor) && actor.rebirthArt === 'w_arms') {
            var c = hitCount(actor, target);
            if (zodiacOf(actor) === '\u96d9\u5b50\u5ea7') { if (c < 5) amount = amount * 30; }
            else if (c === 0) { var mx = diceMax(actor); if (mx > 0) amount = amount + mx * 10 - Math.ceil(mx / 2); }
          }
          if (wpnDouble && actor === P()) amount = amount * 2;
        }
      } catch (e) {}
      var r = oD.call(this, actor, target, amount, opt);
      try {
        if (actor === P() && r > amount) cardExtra += r - amount;
        if (r > 0 && actor && zodiacOf(actor) && tk() >= (actor._afkClothHealAt || 0)) {
          actor._afkClothHealAt = tk() + 30;
          var v = Math.floor(r * 0.5);
          party().forEach(function (e) { healWithShield(e, v); });
        }
      } catch (e) {}
      return r;
    };
  }
  window.__afkCardExtra = { take: function () { var v = cardExtra; cardExtra = 0; return v; }, reset: function () { cardExtra = 0; } };

  
  
  var FOUL = [['slow', 'sk_slow'], ['stone', 'sk_mummy_curse'], ['broken', 'sk_break'], ['disease', 'sk_disease'], ['weaken', 'sk_weaken'], ['blind', 'sk_dark_blind'], ['mrhalf', 'sk_elf_magicerase'], ['vacuum', 'sk_seal']];
  var foulSnap = function () { var ms = (typeof mapState !== 'undefined' && mapState.mobs) || []; return ms.map(function (m) { return m && m.st ? (m.st.muddywater || 0) : 0; }); };
  var foulApply = function (before) {
    var ms = (typeof mapState !== 'undefined' && mapState.mobs) || [], base = (DB.skills.sk_elf_muddywater && DB.skills.sk_elf_muddywater.status && DB.skills.sk_elf_muddywater.status.dur) || 32;
    ms.forEach(function (m, i) {
      if (!m || !m.st || m._dead || !((m.st.muddywater || 0) > (before[i] || 0))) return;
      
      FOUL.forEach(function (x) {
        var sk = DB.skills[x[1]], st = sk && sk.status; if (!st) return;
        var v = m.st.muddywater; if ((m.st[x[0]] || 0) < v) m.st[x[0]] = v;
        if (x[0] === 'blind' && st.hit) m.st.blindVal = Math.max(m.st.blindVal || 0, st.hit);
      });
      try { if (typeof logCombat === 'function' && !(typeof state !== 'undefined' && state.ff)) logCombat('<span class="font-bold" style="color:#7dd3fc;">\u3010\u6c61\u6fc1\u4e4b\u6c34\u3011</span>\u6fc1\u6d41\u6ef2\u9032 ' + m.n + ' \u7684\u6bcf\u4e00\u9053\u50b7\u53e3\u2014\u2014\u7de9\u901f\u3001\u77f3\u5316\u3001\u640d\u58de\u3001\u75be\u75c5\u3001\u5f31\u5316\u3001\u76ee\u76f2\u3001\u9b54\u6297\u6e1b\u534a\u3001\u9b54\u6cd5\u5c01\u5370\u4e00\u4f75\u7e8f\u4e0a\u3002', 'magic'); } catch (e) {}
    });
  };
  ['castSkill', 'allyCastMagic'].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== 'function') return;
    window[fn] = function () {
      var skId = fn === 'castSkill' ? arguments[0] : (arguments[1] && (arguments[1].id || arguments[1]));
      var isFoul = skId === 'sk_elf_muddywater' || (arguments[1] && arguments[1] === DB.skills.sk_elf_muddywater);
      if (!isFoul) return o.apply(this, arguments);
      var b = foulSnap(), r = o.apply(this, arguments);
      try { foulApply(b); } catch (e) {}
      return r;
    };
  });

  window.__afkRebirthRules = { addShield: addShield, healWithShield: healWithShield, gloryOn: gloryOn, zodiacOf: zodiacOf, shieldCap: shieldCap, foulApply: foulApply, FOUL: FOUL };
  console.log('[AFK-rebirth-rules] \u5df2\u555f\u7528\uff1a\u8f49\u751f\u9b54\u6cd5\u6d88\u8017\u8207 SP\u3001\u6ea2\u88dc\u8b77\u76fe\u3001\u6557\u8005\u69ae\u5149\u3001\u8056\u8863\u88dc\u8840\u3001\u9b54\u6cd5\u6b66\u5668\u52a0\u500d\u3001\u842c\u5175\u4e4b\u9053\u9996\u64ca');
})();

}catch(e){try{console.error("[pack] afk-rebirth-rules.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var W = window, T = W.AFK_TOGGLES;
  
  if (T && T.register) {
    T.register({ id: 'debuffresist', name: '\u8ca0\u9762\u6548\u679c\u4e00\u5f8b\u8a08\u7b97\u62b5\u6297\u3001\u982d\u76ee\u4e0d\u514d\u75ab', desc: '\u6240\u6709\u5c0d\u602a\u7269\u7684\u8ca0\u9762\u6548\u679c\u90fd\u5148\u904e\u300c\u9b54\u6cd5\u547d\u4e2d vs \u9b54\u9632\u300d\u5224\u5b9a\uff1b\u982d\u76ee\u4e5f\u6703\u88ab\u51b0\u51cd\u3001\u6688\u7729\u3001\u77f3\u5316\u3001\u6c89\u7761\u3001\u9ebb\u75fa\u3001\u675f\u7e1b\u3002\u95dc\u6389\u7167\u539f\u7248\uff08\u90e8\u5206\u6548\u679c\u5fc5\u4e2d\u3001\u982d\u76ee\u514d\u75ab\uff09', group: '\u904a\u6232\u73a9\u6cd5' });
    T.register({ id: 'bossfoul', name: '\u982d\u76ee\u65bd\u653e\u6c59\u6fc1\u4e4b\u6c34', desc: '\u982d\u76ee\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u5f8c 25% \u5c0d\u88ab\u6253\u7684\u4eba\u65bd\u653e\u6c59\u6fc1\u4e4b\u6c34\uff08\u6cbb\u7652\u6e1b\u534a\uff09\uff0c\u8981\u7528\u9b54\u6cd5\u76f8\u6d88\u8853\u89e3\u9664\uff0c\u6c92\u6709\u5b58\u6d3b\u982d\u76ee\u6642\u6563\u53bb', group: '\u904a\u6232\u73a9\u6cd5' });
  }
  var resistOn = !T || T.enabled('debuffresist'), foulOn = !T || T.enabled('bossfoul');
  W.__afkDebuffAllOff = !resistOn;   
  var FOUL = 'sk_elf_muddywater', TRIPLE = 'sk_elf_triple', DUR = 15, CD = 300;   
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var now = function () { return Number(S().ticks) || 0; };

  
  try {
    if (DB.skills[TRIPLE]) Object.defineProperty(DB.skills[TRIPLE], 'hits', { configurable: true, enumerable: true,
      get: function () { try { return (W.__afkDreamHell && W.__afkDreamHell.on()) ? 10 : 3; } catch (e) { return 3; } }, set: function () {} });
  } catch (e) {}

  
  if (typeof W._mercAutoOn === 'function') {
    var oMAO = W._mercAutoOn;
    W._mercAutoOn = function (ally, sid) {
      if (sid === 'sk_cancel' && ally && !(ally._autoBuff && Object.prototype.hasOwnProperty.call(ally._autoBuff, sid) && !ally._autoBuff[sid])) return true;
      return oMAO.apply(this, arguments);
    };
  }

  
  try { if (resistOn && typeof BOSS_IMMUNE !== 'undefined' && Array.isArray(BOSS_IMMUNE)) BOSS_IMMUNE.length = 0; } catch (e) {}

  
  if (resistOn && typeof W.applyMobStatus === 'function') {
    var oApply = W.applyMobStatus;
    W.applyMobStatus = function (m, st, skillName) {
      if (m && st && st.force && typeof abnormalMagicHit === 'function') {
        if (st.pct != null && Math.random() * 100 >= st.pct) return;
        if (!abnormalMagicHit(m, undefined, st.hitOff)) {
          try { if (!S().ff) logCombat('<span class="' + getMobColor(m.lv) + '">' + m.n + '</span> \u62b5\u6297\u4e86' + (skillName || '\u7570\u5e38\u72c0\u614b') + '\u3002', 'miss'); } catch (e) {}
          return;
        }
        var st2 = {}; for (var k in st) st2[k] = st[k]; delete st2.pct;
        arguments[1] = st2;
      }
      return oApply.apply(this, arguments);
    };
  }
  
  W.__afkDebuffResist = function (m, actor) {
    if (!resistOn) return true;
    try {
      if (actor && typeof player !== 'undefined' && actor !== player && typeof allyAbnormalMagicHit === 'function' && actor._allyName) return allyAbnormalMagicHit(actor, m);
      return typeof abnormalMagicHit !== 'function' || abnormalMagicHit(m);
    } catch (e) { return true; }
  };

  
  var sk = DB && DB.skills && DB.skills[FOUL];
  if (sk) {
    delete sk.bossOnly; sk.target = 'all';
    sk.status = { kind: 'muddywater', dur: DUR };
    sk.desc = '\u5c0d\u756b\u9762\u4e2d\u5168\u9ad4\u6575\u4eba\u65bd\u653e\uff08\u5404\u81ea\u5224\u5b9a\u62b5\u6297\uff09\uff0c\u6301\u7e8c 15 \u79d2\uff1a\u982d\u76ee HP \u81ea\u7136\u6062\u5fa9\u6e1b\u534a\uff0c\u4e26\u540c\u6642\u67d3\u4e0a\u7de9\u901f\u3001\u77f3\u5316\u3001\u640d\u58de\u3001\u75be\u75c5\u3001\u5f31\u5316\u3001\u76ee\u76f2\u3001\u9b54\u6297\u6e1b\u534a\u3001\u9b54\u6cd5\u5c01\u5370\uff1b\u51b7\u537b 30 \u79d2\uff0c\u51b7\u537b\u4e2d\u81ea\u52d5\u653b\u64ca\u6539\u653e\u4e09\u91cd\u77e2';
  }
  var cdLeft = function (a) {
    var u = Number(a && a._afkFoulCdUntil) || 0, t = now();
    if (u - t > CD) { a._afkFoulCdUntil = 0; return 0; }   
    return Math.max(0, u - t);
  };
  
  var PHYS = { phys: 1, melee: 1, ranged: 1 };
  var breakPhys = function (who) {
    var n = 0, t = (typeof state !== 'undefined' && state) ? state.ticks : 0;
    try {
      (mapState.mobs || []).forEach(function (m) {
        var w = m && !m._dead && m.curHp > 0 && m._reflectWall;
        if (w && w.block && PHYS[w.kind] && t <= (w.until || 0)) { m._reflectWall = null; n++; }
      });
      if (n && typeof logCombat === 'function') logCombat('<span class="text-sky-300 font-bold">\u3010\u6c61\u6fc1\u4e4b\u6c34\u3011</span>' + (who || '\u4f60') + '\u7684\u6c61\u6fc1\u4e4b\u6c34\u6c96\u6563\u4e86 ' + n + ' \u96bb\u6575\u4eba\u7684\u7269\u7406\u514d\u75ab\u3002', 'magic');
      if (n && typeof renderMobs === 'function') renderMobs();
    } catch (e) {}
    return n;
  };
  W.__afkFoulBreak = breakPhys;
  
  
  var physWalls = function () { var t = (typeof state !== 'undefined' && state) ? state.ticks : 0, n = 0; try { (mapState.mobs || []).forEach(function (m) { var w = m && !m._dead && m.curHp > 0 && m._reflectWall; if (w && w.block && PHYS[w.kind] && t <= (w.until || 0)) n++; }); } catch (e) {} return n; };
  var allFoul = function () { var live = (mapState.mobs || []).filter(function (m) { return m && !m._dead && m.curHp > 0; }); return live.length > 0 && live.every(function (m) { return m.st && (m.st.muddywater || 0) > 0; }); };
  var forceBreak = function (who, isPlayer) {
    try {
      if (!physWalls() || !allFoul()) return false;
      if (who.dead || who._downed || (who.curHp != null && !isPlayer && !(who.curHp > 0))) return false;
      var stt = who.statuses || {}; if ((stt.silence || 0) > 0 || (stt.magicseal || 0) > 0 || (stt.stun || 0) > 0 || (stt.freeze || 0) > 0 || (stt.stone || 0) > 0 || (stt.sleep || 0) > 0 || (stt.paralyze || 0) > 0) return false;
      if (isPlayer && (who.skills || []).indexOf(FOUL) < 0) return false;
      var sk = DB.skills[FOUL], cost = Number(sk && sk.mp) || 0;
      if (isPlayer && who.d && typeof who.d.getMpCost === 'function') cost = who.d.getMpCost(sk.mp, sk.tier);
      if ((who.mp || 0) < cost) return false;
      who.mp -= cost;
      return true;
    } catch (e) { return false; }
  };
  try { if (sk && sk.desc && sk.desc.indexOf('\u7269\u7406\u514d\u75ab') < 0) sk.desc += '\u65bd\u653e\u6642\u6c96\u6563\u756b\u9762\u4e0a\u6575\u4eba\u7684\u7269\u7406\u514d\u75ab\u3002'; } catch (e) {}
  W.__afkFoulCd = function (a) { return cdLeft(a || (typeof player !== 'undefined' ? player : null)); };
  if (typeof W.castSkill === 'function') {
    var oCast = W.castSkill;
    W.castSkill = function (skId) {
      if (skId !== FOUL || typeof player === 'undefined' || !player) return oCast.apply(this, arguments);
      if (cdLeft(player) > 0) {
        var tri = DB.skills[TRIPLE];
        if (tri && (player.skills || []).indexOf(TRIPLE) >= 0) return oCast.call(this, TRIPLE);
        return false;
      }
      var r = oCast.apply(this, arguments);
      if (!r && forceBreak(player, true)) r = true;   
      if (r) { player._afkFoulCdUntil = now() + CD; breakPhys('\u4f60'); }
      return r;
    };
  }
  if (typeof W.allyCastMagic === 'function') {
    var oAlly = W.allyCastMagic;
    W.allyCastMagic = function (ally, s) {
      var isFoul = s === FOUL || (s && DB.skills[FOUL] === s);
      if (!isFoul || !ally) return oAlly.apply(this, arguments);
      if (cdLeft(ally) > 0) return false;
      var r = oAlly.apply(this, arguments);
      if (r !== false) { ally._afkFoulCdUntil = now() + CD; breakPhys('\u5354\u529b·' + (ally._allyName || '\u50ad\u5175')); }
      return r;
    };
  }
  
  if (typeof W.allyCastNonDamage === 'function') {
    var oND = W.allyCastNonDamage;
    W.allyCastNonDamage = function (ally, s) {
      var isFoul = s === FOUL || (s && DB.skills[FOUL] === s);
      if (!isFoul || !ally) return oND.apply(this, arguments);
      if (cdLeft(ally) > 0) return false;
      var r = oND.apply(this, arguments);
      if (r !== true && forceBreak(ally, false)) r = true;
      if (r === true) { ally._afkFoulCdUntil = now() + CD; breakPhys('\u5354\u529b·' + (ally._allyName || '\u50ad\u5175')); }
      return r;
    };
  }
  
  var BF = { cd: 300, chance: 0.25, ticks: 36000 };   
  var PL = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var bossAlive = function () { try { return (mapState.mobs || []).some(function (m) { return m && m.boss && !m._dead && m.curHp > 0; }); } catch (e) { return false; } };
  var stOf = function (t) { var p = PL(); return t === p ? p.statuses : (t.statuses || (t.statuses = {})); };
  var nameOf = function (t) { return t === PL() ? '\u4f60' : '\u5354\u529b·' + (t._allyName || '\u50ad\u5175'); };
  var bossFoul = function (mob, t) {
    var p = PL(); if (!p || !mob || !mob.boss || mob._dead || !(mob.curHp > 0) || !t) return false;
    if (p.classicMode) return false;
    if (t === p ? p.dead : (t._downed || !(t.curHp > 0))) return false;
    var st = stOf(t); if (!st || (st.foulWater || 0) > 0) return false;
    var at = Number(mob._afkFoulAt); if (isFinite(at) && now() - at < BF.cd) return false;
    if (Math.random() >= BF.chance) return false;
    mob._afkFoulAt = now();
    if (W.AFK_RELIC_DEFENSE_BRIDGE && W.AFK_RELIC_DEFENSE_BRIDGE.setStatus) W.AFK_RELIC_DEFENSE_BRIDGE.setStatus(t, 'foulWater', BF.ticks, mob); else st.foulWater = BF.ticks;
    if (!((st.foulWater || 0) > 0)) return false;
    t._afkBossFoul = true;
    try { if (!S().ff && typeof logCombat === 'function') logCombat('<span class="' + (typeof getMobColor === 'function' ? getMobColor(mob.lv) : '') + '">' + mob.n + '</span> \u65bd\u653e\u6c59\u6fc1\u4e4b\u6c34\uff0c' + nameOf(t) + '\u9677\u5165\u4e86<span class="font-bold" style="color:#67e8f9;">\u6c59\u6fc1\u4e4b\u6c34</span>\uff01\uff08\u53d7\u5230\u7684\u6cbb\u7652\u6548\u679c\u6e1b\u534a\uff0c\u9700\u8981\u9b54\u6cd5\u76f8\u6d88\u8853\u89e3\u9664\uff09', 'enemy'); } catch (e) {}
    return true;
  };
  var clearBossFoul = function () {
    var p = PL(); if (!p) return;
    [p].concat(p.allies || []).forEach(function (t) { if (!t || !t._afkBossFoul) return; var st = stOf(t); if (st) st.foulWater = 0; t._afkBossFoul = false; });
  };
  var sweep = function () {
    var p = PL(); if (!p) return;
    [p].concat(p.allies || []).forEach(function (t) { if (t && t._afkBossFoul && !((stOf(t) || {}).foulWater > 0)) t._afkBossFoul = false; });   
    if (!bossAlive()) clearBossFoul();
  };
  if (foulOn && typeof W.enemyPhysicalAttack === 'function') {
    var oEPA = W.enemyPhysicalAttack;
    W.enemyPhysicalAttack = function (mob) { var r = oEPA.apply(this, arguments); try { if (mob && mob.boss) bossFoul(mob, PL()); } catch (e) {} return r; };
  }
  if (foulOn && typeof W.enemyAttackAlly === 'function') {
    var oEAA = W.enemyAttackAlly;
    W.enemyAttackAlly = function (mob, ally) { var r = oEAA.apply(this, arguments); try { if (mob && mob.boss) bossFoul(mob, ally); } catch (e) {} return r; };
  }
  if (foulOn && typeof W.killMob === 'function') {
    var oKM = W.killMob;
    W.killMob = function () { var r = oKM.apply(this, arguments); try { var p = PL(); if (p && (p._afkBossFoul || (p.allies || []).some(function (a) { return a && a._afkBossFoul; }))) sweep(); } catch (e) {} return r; };
  }
  try { if (foulOn) setInterval(function () { try { sweep(); } catch (e) {} }, 2000); } catch (e) {}

  W.AFK_DEBUFF_RULES = { foulDur: DUR, foulCdTicks: CD, bossFoul: bossFoul, bossFoulSweep: sweep, bossFoulCfg: BF };
  console.log('[AFK-debuff-rules] \u5df2\u555f\u7528\uff1a\u8ca0\u9762\u6548\u679c\u4e00\u5f8b\u8a08\u7b97\u62b5\u6297\u3001\u982d\u76ee\u4e0d\u518d\u514d\u75ab\uff1b\u6c61\u6fc1\u4e4b\u6c34\u6539\u5168\u9ad4 15 \u79d2\u3001\u51b7\u537b 30 \u79d2\uff08\u51b7\u537b\u4e2d\u6539\u4e09\u91cd\u77e2\uff09\uff1b\u982d\u76ee\u6703\u5c0d\u968a\u4f0d\u65bd\u653e\u6c59\u6fc1\u4e4b\u6c34');
})();

}catch(e){try{console.error("[pack] afk-debuff-rules.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var T = window.AFK_TOGGLES;
  if (T && !T.enabled('dreamhell')) return;
  if (typeof DB === 'undefined' || !DB.mobs || typeof window.enterOblivionMap !== 'function' || typeof window.spawnMob !== 'function') { console.warn('[AFK-finalboss] \u7f3a\u5c11\u6838\u5fc3\u51fd\u5f0f\uff0c\u7565\u904e'); return; }

  var MAP = 'afk_final_sea', MAP_NAME = '\u6b7b\u4ea1\u4e4b\u6d77\u30fb\u5e2d\u7433\u7684\u6c89\u6c92\u795e\u6bbf';
  var BOSS_ID = 'afk_final_shilen', ADD_ID = 'afk_final_apostle';
  var BOSS_NAME = '\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433', ADD_NAME = '\u51a5\u754c\u7684\u4f7f\u5f92';
  var FB = { hp: 450000000, addHp: 8000000, addMax: 2, ac: -100, dr: 40, mr: 500, res: 400, atk: [10, 50], db: 200, hit: 250, spd: 2, limit: 1200,
    tide: 0.05, mark: 0.30, scepter: 0.25, flood: 0.10, embrace: 0.07, addDr: 0.15, addHeal: 0.003, rage: 1.5,
    
    gates: [[0.75, 150], [0.50, 300], [0.25, 450], [0, 600]], sealTide: 0.03, gaze: 0.30, gazeSec: 8, gazeEvery: 35, gazeLateAt: 300, gazeLate: 0.40, gazeLateSec: 8, waveEvery: 25, wavePct: 0.02, waveSec: 5 };
  FB.base = 16;
  
  
  
  
  
  FB.novice = { hp: 0.51, def: 1, dmg: 0.86 };
  FB.chainTicks = 30;   
  FB.blessHp = 1000000;   
  
  FB.blast = { r1: 0.05, r2a: 0.10, r2b: 0.15, r2c: 0.20 };
  window.__afkFinalCfg = FB;
  
  var partyN = function () { try { return 1 + (player.allies || []).filter(function (a) { return a && !a._downed; }).length; } catch (e) { return 1; } };
  var hpScale = function (n) { n = Math.max(1, Math.floor(Number(n) || 1)); return Math.min(1, n / FB.base); };
  var S = function () { return (typeof state !== 'undefined' && state) ? state : {}; };
  var SEC = 10;
  var dreamOn = function () { try { return !!(player && player.sherineDream && player.sherineMad); } catch (e) { return false; } };
  var log = function (h) { try { if (!S().ff && typeof logCombat === 'function') logCombat(h, 'enemy'); } catch (e) {} };
  var sys = function (h) { try { if (typeof logSys === 'function') logSys(h); } catch (e) {} };
  var tag = function (t, c) { return '<span class="font-bold" style="color:' + (c || '#7dd3fc') + ';">\u3010' + t + '\u3011</span>'; };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  
  if (DB.mobs.ice_queen && !DB.mobs[BOSS_ID]) {
    var b = clone(DB.mobs.ice_queen);
    b.n = BOSS_NAME; b.lv = 120; b.boss = true; b.e = 'water'; b.race = '\u795e\u65cf';
    b.exp = 0; b.goldMin = 0; b.goldMax = 0; b.noGold = true;
    b.mag = { skn: '\u51a5\u6d77\u4e4b\u6f6e', cd: 60, chance: 0.4, dmg: [12, 150], db: 300, ele: 'water', alwaysHit: true, sec: { type: 'freeze', pbase: 200 } };
    b.mag3 = { skn: '\u4ea1\u8005\u4e4b\u69cd', cd: 40, dmg: [4, 600], db: 300, ele: 'water', alwaysHit: true };
    DB.mobs[BOSS_ID] = b;
  }
  if (DB.mobs.nm_033 && !DB.mobs[ADD_ID]) {
    var a = clone(DB.mobs.nm_033);
    a.n = ADD_NAME; a.lv = 110; a.boss = false; a.exp = 0; a.goldMin = 0; a.goldMax = 0; a.noGold = true; a.hp = 3000000;
    DB.mobs[ADD_ID] = a;
  }
  try { DB.maps[MAP] = [ADD_ID]; } catch (e) {}
  try { if (typeof ANTHARAS_AREA_NAMES !== 'undefined') ANTHARAS_AREA_NAMES[MAP] = MAP_NAME; } catch (e) {}
  try { if (typeof HUNT_BGM !== 'undefined') HUNT_BGM[MAP] = 'music133'; } catch (e) {}
  window.__afkNoOfflineMaps = (window.__afkNoOfflineMaps || []).concat([MAP]);
  
  try {
    var get = function (n) { try { return (0, eval)(n); } catch (e) { return null; } };
    var names = get('MOB_ANIM_NAMES');
    var SETS = ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].map(get);
    var OBJS = ['MOB_ANIM_SKILL_FX', 'MOB_YLIFT', 'MOB_ANIM_DEATH_FX', 'BOSS_ENTRANCE_FX', 'MOB_HURT_SFX', 'MOB_KILL_SFX', 'MOB_ATTACK_SFX'].map(get);
    
    
    var SAFE = { MOB_ANIM_BIG: 1, MOB_ANIM_SMALL: 1 };
    [[BOSS_NAME, '\u51b0\u4e4b\u5973\u738b'], [ADD_NAME, '\u6b7b\u795e']].forEach(function (pr) {
      if (!names || !names.add) return;
      names.add(pr[0]); if (typeof MOB_ANIM_ALIAS !== 'undefined') delete MOB_ANIM_ALIAS[pr[0]];
      ['MOB_ANIM_NAMES', 'MOB_ANIM_BAKED_SHADOW', 'MOB_SHADOW_TINT', 'MOB_ANIM_BIG', 'MOB_ANIM_SMALL', 'MOB_ANIM_SPRITE_SHADOW', 'MOB_ANIM_WEAPON_FX', 'MOB_ANIM_WEAPON_FX2', 'MOB_ANIM_8DIR'].forEach(function (k, i) { var st = SETS[i]; if (st && st.has && SAFE[k] && st.has(pr[1])) st.add(pr[0]); });
      OBJS.forEach(function (o, i) { if (i === 1) return; if (o && o[pr[1]] != null && o[pr[0]] == null) o[pr[0]] = o[pr[1]]; });   
    });
    
    try { ['\u5e2d\u7433\u5922\u5883', '\u5e2d\u7433\u5e7b\u5f71', '\u5e2d\u7433\u4f34\u8eab'].forEach(function (tn) { var nm = tn + ' ' + BOSS_NAME; if (names && names.add) names.add(nm); if (typeof MOB_ANIM_ALIAS !== 'undefined') { if (tn === '\u5e2d\u7433\u5922\u5883') MOB_ANIM_ALIAS[nm] = BOSS_NAME; else delete MOB_ANIM_ALIAS[nm]; }     SETS.forEach(function (st) { if (st && st.has && st.has(BOSS_NAME)) st.add(nm); }); OBJS.forEach(function (o, i) { if (i === 1) return; if (o && o[BOSS_NAME] != null && o[nm] == null) o[nm] = o[BOSS_NAME]; }); }); } catch (e) {}
  } catch (e) {}

  
  var rec = function (p) { p = p || player; return p && p.afkFinal && typeof p.afkFinal === 'object' ? p.afkFinal : null; };
  var won = function (p) { var r = rec(p); return !!(r && r.result === 'win' && !r.pending); };
  var lost = function (p) { var r = rec(p); return !!(r && r.result === 'lose' && !r.pending); };
  var on = function () { return !!(S()._afkFinal && mapState && mapState.current === MAP); };
  
  var mode = function () { return S()._afkFinalMode || 'first'; };
  
  
  var TIER = { first: { n: '\u5e2d\u7433\u5922\u5883', k: 1 }, tier2: { n: '\u5e2d\u7433\u5e7b\u5f71', k: 1.25, hpK: 0.70 }, tier3: { n: '\u5e2d\u7433\u4f34\u8eab', k: 1.30, dk: 1.45 } };   
  
  var TDEF = { tier2: { ac: -200, dr: 50, mr: 700, res: 500 }, tier3: { ac: -300, dr: 80, mr: 800, res: 500 }, solo: { ac: -100, dr: 30, mr: 500, res: 400, hp: 400000000 },
    practice: { ac: -100, dr: 30, mr: 500, res: 400, hp: 400000000 } };   
  var tierK = function () { var t = TIER[mode()]; return t ? t.k : 1; };
  var tierHpK = function () { var t = TIER[mode()]; return t ? t.k * (t.hpK || 1) : 1; };   
  var novice = function () { return mode() === 'first' && !!S()._afkFinalNovice; };
  var modeMult = function () { var m = mode(); return (m === 'solo' || m === 'practice') ? 0 : m === 'second' ? 1.05 : ((TIER[m] && TIER[m].dk) || tierK()) * (novice() ? noviceDmg() : 1); };
  
  var noviceDmg = function () { var sc = Math.min(1, Math.max(0, Number(S()._afkFinalScale) || 1)); return FB.novice.dmg * (0.5 + 0.5 * sc); };
  (window.__afkTakenMods = window.__afkTakenMods || []).push(function (ent, mob) { return (on() && mob && (mob._afkFinal || mob._afkApostle)) ? modeMult() : 1; });
  var bossOf = function () { return (mapState.mobs || []).filter(function (m) { return m && m._afkFinal && !m._dead && m.curHp > 0; })[0] || null; };
  var addsAlive = function () { return (mapState.mobs || []).filter(function (m) { return m && m._afkApostle && !m._dead && m.curHp > 0; }).length; };
  var members = function () { var out = []; if (!player.dead) out.push(player); GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed && (x.curHp || 0) > 0) out.push(x); }); return out; };
  var nameOf = function (t) { return t === player ? '\u4f60' : '\u5354\u529b·' + (t._allyName || '\u50ad\u5175'); };
  var hurt = function (t, dmg, why) {
    var mm = modeMult(); if (!(mm > 0)) return false;
    dmg = Math.max(1, Math.floor(dmg * mm));
    if (window.__afkPetTank) { dmg = window.__afkPetTank.split(t, dmg); if (!(dmg > 0)) return false; }   
    if (typeof window.__afkTrueCut === 'function') dmg = window.__afkTrueCut(t, dmg);   
    if (typeof window.__afkIncomingMod === 'function') { try { dmg = Math.max(1, Math.floor(window.__afkIncomingMod(t, dmg))); } catch (e) {} }   
    if (typeof window.__afkFbHurtMod === 'function') { try { dmg = window.__afkFbHurtMod(t, dmg, why); } catch (e) {} if (!(dmg > 0)) return false; }   
    if (t === player) { player.hp -= dmg; if (player.hp <= 0 && typeof killPlayer === 'function') { killPlayer(); return true; } }
    else { t.curHp -= dmg; if (t.curHp <= 0) { t.curHp = 0; t._downed = true; t._reviveCd = 150; log('<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ' + (t._allyName || '') + ' \u88ab' + why + '\u64ca\u5012\u3002</span>'); } }
    return false;
  };
  var blastKey = function () { var md = mode(); if (md === 'first') return novice() ? 'r1' : 'r2a'; return { second: 'r2a', tier2: 'r2b', tier3: 'r2c' }[md] || null; };
  var blast = function (m) {
    var k = blastKey(), pct = k && FB.blast[k]; if (!pct || !player || player.dead) return;
    log(tag('\u4ea1\u8005\u81ea\u7206', '#f43f5e') + ADD_NAME + '\u5012\u4e0b\u6642\u70b8\u958b\u4e86\u51a5\u754c\u7684\u9b42\u706b\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(pct * 100) + '%\u3002');
    var mm = modeMult(); pctAll(mm > 0 ? pct / mm : pct, '\u4ea1\u8005\u81ea\u7206');   
  };
  var pctAll = function (pct, why) { var dead = false; members().forEach(function (x) { if (!dead) dead = hurt(x, (x.mhp || 1) * pct, why); }); return dead; };
  var pick = function () { var t = members(); return t.length ? t[Math.floor(Math.random() * t.length)] : null; };

  
  var oSpawn = window.spawnMob;
  window.spawnMob = function (idx) {
    if (!on()) return oSpawn.apply(this, arguments);
    if (idx !== 1 || S()._afkFinalSpawned) return;
    var base = DB.mobs[BOSS_ID]; if (!base) return;
    var m = Object.assign(clone(base), { curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
    mapState.mobs[idx] = m;
    try { applySherineBuff(idx); } catch (e) {}
    m = mapState.mobs[idx];
    m._afkFinal = true; m._fbBorn = S().ticks || 0; m._fbPhase = 1;
    var n = partyN(); S()._afkFinalParty = n; S()._afkFinalScale = (mode() === 'solo' || mode() === 'practice') ? 1 : hpScale(n);   
    S()._afkFinalNovice = mode() === 'first' && !(player.rebirth > 0);
    var nv = novice() ? FB.novice : { hp: 1, def: 1 };
    m.hp = m.curHp = Math.round(FB.hp * S()._afkFinalScale * tierHpK() * nv.hp); m.ac = Math.round(FB.ac * nv.def); m.dr = FB.dr * nv.def; m.mr = Math.round(FB.mr * nv.def); m.hard = false; m.hardSkin = 0;
    ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = Math.round(FB.res * nv.def); });
    
    if (novice()) { m.ac -= 50; m.hp += FB.blessHp; m.curHp = m.hp; }
    m.dmg = FB.atk.slice(); m.db = FB.db; m.hit = FB.hit; m.atkSpd = FB.spd;
    m._noBossRegen = true; m.regenHp = 0; m._dreamRegen = 0; m.exp = 0; m.goldMin = 0; m.goldMax = 0; m.noGold = true;
    m._fbRage = m.rageDmgMult || 1;
    if (TIER[mode()]) m.n = TIER[mode()].n + ' ' + BOSS_NAME;
    var td = TDEF[mode()];
    if (td) { m.ac = td.ac; m.dr = td.dr; m.mr = td.mr; ['resFire', 'resWater', 'resWind', 'resEarth'].forEach(function (k) { m[k] = td.res; }); if (td.hp) m.hp = m.curHp = td.hp; }
    S()._afkFinalSpawned = true;
    if (novice()) sys('<span class="font-bold" style="color:#fde68a">\u2728 \u7531\u65bc \u73a9\u5bb6\u5df4\u9ece \u737b\u4e0a\u795d\u798f\uff0c\u5973\u795e\u8840\u91cf\u5fae\u5fae\u589e\u52a0\u3002</span>');
    if (novice()) sys('<span class="text-cyan-200">\u521d\u6b21\u8f2a\u8ff4\uff1a\u5e2d\u7433\u9084\u6c92\u8a8d\u771f\u770b\u5f85\u4f60\u2014\u2014\u5979\u7684 HP \u53ea\u6709\u5e73\u5e38\u7684\u4e00\u534a\u5de6\u53f3\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u4e5f\u6bd4\u8f03\u4f4e\uff08\u968a\u4f0d\u4eba\u6578\u8d8a\u5c11\uff0c\u5979\u7684\u50b7\u5bb3\u8d8a\u4f4e\uff09\u3002</span>');
    if (S()._afkFinalScale < 1) sys('<span class="text-cyan-200">\u968a\u4f0d ' + S()._afkFinalParty + ' \u4eba\uff1a\u5e2d\u7433\u7684 HP \u8abf\u6574\u70ba ' + m.hp.toLocaleString() + '\uff08' + S()._afkFinalParty + '\uff0f' + FB.base + '\uff09\uff0c\u51a5\u754c\u7684\u4f7f\u5f92\u540c\u6bd4\u4f8b\u3002</span>');
    
    try { if (window.__afkAcSealedOn && window.__afkAcSealedOn(player) > 0) setTimeout(function () { sys('<span class="font-bold" style="color:#e879f9;">' + BOSS_NAME + '\uff1a</span><span class="afk-lore">\u300c\u975e\u6b63\u898f\u4e4b\u4eba\u554a\u2026\u2026\u300d</span>'); }, 0); } catch (e) {}
    sys('<span class="font-bold" style="color:#7dd3fc;">\u6b7b\u4ea1\u4e4b\u6d77\u7684\u6c34\u9762\u5012\u6620\u8457\u7121\u6578\u4ea1\u8005\u7684\u81c9\u3002\u6c89\u6c92\u795e\u6bbf\u7684\u6700\u6df1\u8655\uff0c' + BOSS_NAME + '\u7de9\u7de9\u775c\u958b\u4e86\u773c\u775b\u3002</span><span class="afk-lore">\u300c\u5b69\u5b50\u2026\u2026\u4f60\u7d42\u65bc\u8d70\u5230\u5922\u7684\u76e1\u982d\u4e86\u3002\u2026\u2026\u4f60\u4e5f\u662f\u88ab\u9001\u4f86\u7684\u55ce\uff1f\u300d</span>');
    if (typeof vfxBossEntrance === 'function') { try { vfxBossEntrance(m); } catch (e) {} }
    if (!S().ff) { try { renderMobs(); } catch (e) {} }
  };
  var summon = function (n) {
    var base = DB.mobs[ADD_ID]; if (!base) return 0;
    n = Math.max(0, Math.min(n, FB.addMax - addsAlive()));   
    var k = 0;
    for (var i = 0; i < mapState.mobs.length && k < n; i++) {
      var x = mapState.mobs[i]; if (x && !x._dead && x.curHp > 0) continue;
      var m = Object.assign(clone(base), { curHp: base.hp, uid: uid(), _born: ++_mobBornSeq, _bornMs: Date.now(), _magCd: {}, justHit: false, st: newMobStatus() });
      mapState.mobs[i] = m;
      try { applySherineBuff(i); } catch (e) {}
      m = mapState.mobs[i]; m._afkApostle = true; m.hp = m.curHp = Math.round(FB.addHp * (S()._afkFinalScale || 1) * tierK() * (novice() ? FB.novice.hp : 1)); m.exp = 0; m.noGold = true;
      k++;
    }
    if (k && !S().ff) { try { renderMobs(); } catch (e) {} }
    return k;
  };

  
  var ageOf = function (m) { var t = S().ticks || 0; return Math.max(0, t - (m && Number.isFinite(m._fbBorn) ? m._fbBorn : t)); };
  
  var clockState = function () {
    if (!on() || !player || player.dead) return null;
    var m = bossOf(), limit = Math.max(0, Number(mode() === 'practice' ? (S()._afkPracSec || 300) : FB.limit) || 0);
    var left = Math.max(0, Math.ceil(limit - (m ? ageOf(m) / SEC : 0)));
    var labels = { first: '\u5973\u795e\u5922\u5883', tier2: '\u5973\u795e\u5e7b\u5f71', tier3: '\u5973\u795e\u4f34\u8eab', second: '\u4e8c\u8f49\u6c7a\u6230', solo: '\u55ae\u4eba\u8a66\u7149', practice: '\u55ae\u4eba\u7df4\u7fd2' };
    return { seconds: left, text: String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'),
      label: labels[mode()] || '\u5973\u795e\u6c7a\u6230', waiting: !m, tone: left <= 60 ? 'danger' : left <= 180 ? 'warning' : 'normal' };
  };
  var renderClock = function () {
    var clock = document.getElementById('afk-final-clock'), data = clockState();
    if (!data) { if (clock && !clock.hidden) clock.hidden = true; return; }
    if (S().ff || document.hidden) return;
    
    var phone = document.body.classList.contains('m-unified') && document.getElementById('lm-map-controls');
    var host = phone || document.getElementById('map-adventure-heading'); if (!host) return;
    if (!clock) {
      clock = document.createElement('span'); clock.id = 'afk-final-clock'; clock.className = 'afk-final-clock';
      clock.setAttribute('role', 'timer'); clock.setAttribute('aria-live', 'off');
      clock.innerHTML = '<span class="afk-final-clock-label"></span><strong></strong><small></small>';
      host.appendChild(clock);
    }
    if (clock.parentElement !== host) host.appendChild(clock);
    if (phone) {
      var used = 0; ['btn-pandora-shortcut', 'btn-teleport', 'btn-return-town'].forEach(function (id) { var b = document.getElementById(id); if (b && b.offsetParent) used++; });
      var col = (used + 1) + ' / -1';
      if (clock.style.gridColumn !== col) { clock.style.gridRow = '1'; clock.style.gridColumn = col; clock.style.margin = '0'; clock.style.minWidth = '0'; clock.style.justifySelf = 'stretch'; clock.style.justifyContent = 'center'; clock.style.overflow = 'hidden'; }
    } else if (clock.style.gridColumn) { clock.style.gridRow = clock.style.gridColumn = clock.style.margin = clock.style.minWidth = clock.style.justifySelf = clock.style.justifyContent = clock.style.overflow = ''; }
    if (clock.hidden) clock.hidden = false;
    var key = data.label + ':' + data.text + ':' + data.waiting;
    if (clock.dataset.value === key) return;
    clock.dataset.value = key; clock.dataset.tone = data.tone;
    clock.querySelector('.afk-final-clock-label').textContent = data.label;
    clock.querySelector('strong').textContent = data.text;
    clock.querySelector('small').textContent = data.waiting ? '\u5f85\u958b\u6230' : '\u5269\u9918';
    clock.setAttribute('aria-label', data.label + '\uff0c\u5269\u9918 ' + data.text + (data.waiting ? '\uff0c\u7b49\u5f85\u5973\u795e\u767b\u5834' : ''));
  };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) renderClock(); });
  var gateOf = function (m) {
    if (window.__afkFbNoGate || mode() === 'solo' || mode() === 'practice') return null;
    var age = ageOf(m);
    for (var i = 0; i < FB.gates.length; i++) { var g = FB.gates[i]; if (!(g[0] > 0)) continue; if (age < g[1] * SEC) return g; }   
    return null;
  };
  
  
  
  var CJ = { at: [0.75, 0.50, 0.25], sec: 1, dmg: 1000, max: 5 };
  var cjStep = function (m, t) {
    var i = m._cjI || 0;
    if (m._cjUntil && t >= m._cjUntil) {
      if (m._cjHits) log(tag('CJ \u7684\u795d\u798f', '#fde68a') + '\u53cd\u5f48\u4e86 ' + m._cjHits + ' \u4e0b\u653b\u64ca\uff0c\u5171 ' + (m._cjHits * CJ.dmg).toLocaleString() + ' \u9ede\u771f\u5be6\u50b7\u5bb3\u3002');
      m._cjUntil = 0;
    }
    if (i < CJ.at.length && !m._cjUntil && m.curHp <= Math.ceil(m.hp * CJ.at[i])) {
      m._cjI = i + 1; m._cjUntil = t + CJ.sec * SEC; m._cjHits = 0;
      sys('<span class="font-bold" style="color:#fde68a">\u2728 \u7531\u65bc \u73a9\u5bb6CJ \u737b\u4e0a\u795d\u798f\uff0c' + BOSS_NAME + ' 1 \u79d2\u5167\u4e0d\u53d7\u4efb\u4f55\u50b7\u5bb3\uff0c\u6253\u5411\u5979\u7684\u653b\u64ca\u6703\u88ab\u53cd\u5f48\u56de\u53bb\u3002</span>');
    }
  };
  var cjReflect = function (actor) {
    var who = actor === player ? player : (player && (player.allies || []).indexOf(actor) >= 0 ? actor : player);
    if (!who) return;
    if (who === player) { if (player.dead) return; player.hp -= CJ.dmg; if (player.hp <= 0 && typeof killPlayer === 'function') killPlayer(); }
    else { if (who._downed) return; who.curHp = Math.max(0, (Number(who.curHp) || 0) - CJ.dmg); if (who.curHp <= 0) { who._downed = true; who._reviveCd = 150; log('<span class="text-amber-400 font-bold">\u5354\u529b\u50ad\u5175 ' + (who._allyName || '') + ' \u88ab CJ \u7684\u795d\u798f\u53cd\u5f48\u64ca\u5012\u3002</span>'); } }
  };
  (window.LineageAbsoluteDamageGates = window.LineageAbsoluteDamageGates || []).unshift(function (actor, target, amount) {
    if (!target || !target._afkFinal || !target._cjUntil || !on() || mode() !== 'second') return amount;
    if ((S().ticks || 0) >= target._cjUntil) return amount;
    if ((target._cjHits || 0) < CJ.max && amount > 0) { target._cjHits = (target._cjHits || 0) + 1; try { cjReflect(actor); } catch (e) {} }
    try { if (window.__afkZeroMark) window.__afkZeroMark('CJ \u7684\u795d\u798f\uff0c\u66ab\u6642\u6253\u4e0d\u5230'); } catch (e) {}
    return 0;
  });
  var seal = function (m, g) {
    if (m._fbSealGate === g[1]) return;
    m._fbSealGate = g[1];
    var left = Math.max(0, Math.ceil((g[1] * SEC - ageOf(m)) / SEC));
    log(tag('\u6c89\u7720\u4e4b\u6d77', '#0ea5e9') + BOSS_NAME + '\u6c89\u5165\u6d77\u5e95\uff0c\u50b7\u5bb3\u7121\u6cd5\u89f8\u53ca\u5979\uff08' + left + ' \u79d2\u5f8c\u6d6e\u4e0a\u4f86\uff09\u3002\u6d77\u5e95\u50b3\u4f86\u6c89\u6c92\u7684\u6b4c\u8072\u2026\u2026');
  };
  (window.LineageAbsoluteDamageGates = window.LineageAbsoluteDamageGates || []).push(function(actor,target,amount){
    if(target&&target._afkFinal){var g=gateOf(target);if(g){var floorHp=Math.max(1,Math.ceil(target.hp*g[0]));amount=Math.min(amount,Math.max(0,target.curHp-floorHp));if(!amount){seal(target,g);try{if(window.__afkZeroMark)window.__afkZeroMark('\u6c89\u7720\u4e4b\u6d77\uff0c\u66ab\u6642\u6253\u4e0d\u5230');}catch(e){}}}}return amount;
  });
  
  var hooked = false;
  var hookDamage = function () {
    var C = window.AFK_CARD_COMBAT; if (hooked || !C || typeof C.damage !== 'function') return;
    hooked = true;
    var oD = C.damage;
    C.damage = function (actor, target, amount) {
      var r = oD.apply(this, arguments);
      try { if (r > 0 && target && (target._afkFinal || target._afkApostle) && typeof window.__afkFbOutMod === 'function') r = Math.max(1, Math.floor(window.__afkFbOutMod(actor, target, r))); } catch (e) {}   
      try { if (target && target._afkFinal && r > 0) { var n = addsAlive(); if (n) r = Math.max(1, Math.floor(r * Math.pow(1 - FB.addDr, n))); } } catch (e) {}
      try {
        if (target && (target._afkFinal || target._afkApostle) && r > 0 && on() && (S()._afkGazeUntil || 0) > (S().ticks || 0)) { var gzp = S()._afkGazePct || FB.gaze; if (typeof window.__afkFbGazeMod === 'function') { try { gzp = window.__afkFbGazeMod(actor, gzp); } catch (e) {} } r = Math.max(1, Math.floor(r * (1 - gzp))); }
        if (target && target._afkFinal && r > 0) { var g = gateOf(target); if (g) { var floorHp = Math.max(1, Math.ceil(target.hp * g[0])); if (target.curHp - r < floorHp) { r = Math.max(0, target.curHp - floorHp); seal(target, g); } } }
      } catch (e) {}
      return r;
    };
  };

  
  var SMOKE = { every: 60, sec: 10, k: 0.5 }, HITS = ['meleeHit', 'rangedHit', 'magicHit'];
  var smokeOn = function (x) { return !!(x && x._afkSmokeUntil && (S().ticks || 0) <= x._afkSmokeUntil); };
  var smoke = function () {
    var until = (S().ticks || 0) + SMOKE.sec * SEC;
    members().forEach(function (x) {
      x._afkSmokeUntil = until;
      if (x === player) return;
      if (x.d && !(x._afkSmokeSave && x._afkSmokeSave.d === x.d)) { var sv = { d: x.d }; HITS.forEach(function (k) { sv[k] = Number(x.d[k]) || 0; x.d[k] = sv[k] > 0 ? Math.floor(sv[k] * (1 - SMOKE.k)) : sv[k]; }); x._afkSmokeSave = sv; }
    });
    try { recomputeStats(); } catch (e) {}
    log(tag('\u7159\u9727', '#94a3b8') + BOSS_NAME + '\u5410\u51fa\u7070\u8272\u7684\u7159\u9727\u7c60\u7f69\u795e\u6bbf\u2014\u2014\u5168\u968a\u6240\u6709\u547d\u4e2d \u2212' + Math.round(SMOKE.k * 100) + '%\uff08' + SMOKE.sec + ' \u79d2\uff09\u3002');
  };
  var smokeTick = function () {
    var t = S().ticks || 0;
    if (player && player._afkSmokeUntil && t > player._afkSmokeUntil) { player._afkSmokeUntil = 0; try { recomputeStats(); } catch (e) {} }
    GiranPartyView.combatAllies().forEach(function (x) {
      if (!x || !x._afkSmokeSave || smokeOn(x)) return;
      var sv = x._afkSmokeSave; x._afkSmokeSave = null; x._afkSmokeUntil = 0;
      if (x.d === sv.d) HITS.forEach(function (k) { x.d[k] = sv[k]; });   
    });
  };
  if (typeof window.recomputeStats === 'function') {
    var oReSm = window.recomputeStats;
    window.recomputeStats = function () {
      var r = oReSm.apply(this, arguments);
      try { if (player && player.d && smokeOn(player)) HITS.forEach(function (k) { var v = Number(player.d[k]) || 0; if (v > 0) player.d[k] = Math.floor(v * (1 - SMOKE.k)); }); } catch (e) {}
      return r;
    };
  }

  
  var every = function (age, sec) { return age > 0 && age % (sec * SEC) === 0; };
  var phaseName = ['', '\u6c34\u4e4b\u5973\u795e\u7684\u6b98\u5f71', '\u6b7b\u4ea1\u7684\u6b0a\u67c4', '\u88ab\u653e\u9010\u8005\u4e4b\u6012', '\u7d42\u7109'];
  var timeline = function () {
    try { smokeTick(); } catch (e) {}
    if (!on() || player.dead) return;
    hookDamage();
    if (mode() === 'practice' && S()._afkFinalSpawned && !bossOf()) { finish('win', '\u6253\u5012\u5e2d\u7433'); return; }   
    var m = bossOf(); if (!m) return;
    var t = S().ticks || 0, age = ageOf(m);
    if (mode() === 'second') cjStep(m, t);
    if (mode() === 'practice') {   
      if (!m._afkBrk) { m._afkBrk = true; S()._afkPracT0 = t; }
      if (age >= (S()._afkPracSec || 1200) * SEC) { finish('time', '\u6642\u9593\u5230'); return; }
    }
    var gt = gateOf(m);
    if (gt) { var fh = Math.max(1, Math.ceil(m.hp * gt[0])); if (m.curHp < fh) { m.curHp = fh; seal(m, gt); } }
    var sealed = gt && m._fbSealGate === gt[1] && m.curHp <= Math.max(1, Math.ceil(m.hp * gt[0]));
    if (sealed && every(age, 5)) { if (pctAll(FB.sealTide, '\u6c89\u6c92\u7684\u6b4c\u8072')) return; }
    if (every(age, FB.gazeEvery)) {
      var late = age >= FB.gazeLateAt * SEC, gp = late ? FB.gazeLate : FB.gaze, gs = late ? FB.gazeLateSec : FB.gazeSec;
      S()._afkGazeUntil = t + gs * SEC; S()._afkGazePct = gp;
      log(tag('\u5e2d\u7433\u7684\u51dd\u8996', '#e879f9') + (late ? '\u6b7b\u4ea1\u5973\u795e\u7684\u76ee\u5149\u8b8a\u5f97\u66f4\u51b7\u3001\u66f4\u6c89\uff0c' : '\u6b7b\u4ea1\u5973\u795e\u7684\u76ee\u5149\u6383\u904e\u795e\u6bbf\uff0c') + '\u6240\u6709\u4eba\u7684\u624b\u90fd\u6c89\u91cd\u8d77\u4f86\uff08\u9020\u6210\u7684\u50b7\u5bb3 \u2212' + Math.round(gp * 100) + '%\uff0c' + gs + ' \u79d2\uff09\u3002');
    }
    
    if (novice() && every(age, SMOKE.every)) smoke();   
    var pct = m.curHp / (m.hp || 1);
    var ph = pct > 0.75 ? 1 : pct > 0.5 ? 2 : pct > 0.25 ? 3 : 4;
    if (ph > (m._fbPhase || 1)) {
      m._fbPhase = ph; m._fbPhaseAt = age;
      var line = ['', '', '\u300c\u6b7b\u4ea1\u662f\u6211\u50c5\u5269\u7684\u6771\u897f\u4e86\u3002\u300d', '\u300c\u88ab\u653e\u9010\u7684\uff0c\u662f\u6211\uff1b\u88ab\u907a\u5fd8\u7684\uff0c\u4e5f\u662f\u6211\u3002\u73fe\u5728\u8f2a\u5230\u4f60\u5011\u4e86\u3002\u300d', '\u300c\u56de\u53bb\u5427\u2026\u2026\u5225\u518d\u5f80\u4e0b\u6c89\u4e86\u3002\u300d'][ph];
      sys('<span class="font-bold" style="color:#7dd3fc;">' + tag('\u7b2c' + ph + '\u6bb5\u30fb' + phaseName[ph], '#7dd3fc') + line + '</span>');
      if (ph === 2) summon(2);
      if (ph === 3) m.rageDmgMult = (m._fbRage || 1) * FB.rage;
    }
    var pa = age - (m._fbPhaseAt || 0);
    if (ph === 1) {
      if (every(age, 20)) { log(tag('\u6f6e\u6c50\u4e4b\u5606', '#38bdf8') + '\u51b0\u51b7\u7684\u6f6e\u6c34\u6f2b\u904e\u8173\u8e1d\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(FB.tide * 100) + '%\u3002'); if (pctAll(FB.tide, '\u6f6e\u6c50\u4e4b\u5606')) return; }
      if (every(age, 30)) { var s1 = pick(); if (s1) { log(tag('\u6c89\u6c92\u4e4b\u9396', '#38bdf8') + '\u6c34\u5e95\u4f38\u51fa\u7684\u9396\u93c8\u7e8f\u4f4f\u4e86' + nameOf(s1) + '\u3002'); try { var B1 = window.AFK_RELIC_DEFENSE_BRIDGE; if (B1 && B1.setStatus) B1.setStatus(s1, 'stun', FB.chainTicks, m); else if (s1.statuses) s1.statuses.stun = FB.chainTicks; } catch (e) {}   } }
    } else if (ph === 2) {
      if (every(pa, 60)) { var k2 = summon(2); if (k2) log(tag('\u4ea1\u8005\u4e4b\u6f6e', '#a78bfa') + BOSS_NAME + '\u81ea\u6d77\u5e95\u559a\u8d77 ' + k2 + ' \u540d' + ADD_NAME + '\u3002\uff08\u6bcf\u540d\u5b58\u6d3b\u7684\u4f7f\u5f92\u8b93\u5e2d\u7433\u53d7\u5230\u7684\u50b7\u5bb3 \u221215%\uff09'); }
      if (every(pa, 25)) { var s2 = pick(); if (s2) { log(tag('\u6b7b\u4ea1\u7684\u6b0a\u67c4', '#a78bfa') + BOSS_NAME + '\u6307\u5411' + nameOf(s2) + '\uff0c\u596a\u8d70\u5176\u73fe\u6709\u751f\u547d\u7684 ' + Math.round(FB.scepter * 100) + '%\u3002'); if (hurt(s2, (s2 === player ? player.hp : s2.curHp) * FB.scepter, '\u6b7b\u4ea1\u7684\u6b0a\u67c4')) return; } }
    } else if (ph === 3) {
      if (every(pa, FB.waveEvery)) { m._fbWaveUntil = age + FB.waveSec * SEC; log(tag('\u6b7b\u4ea1\u4e4b\u6f6e', '#f43f5e') + '\u9ed1\u8272\u7684\u6f6e\u6c34\u6e67\u9032\u795e\u6bbf\uff0c\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP ' + Math.round(FB.wavePct * 100) + '%\uff08' + FB.waveSec + ' \u79d2\uff09\u3002'); }
      if (every(pa, 15)) { var s3 = pick(); if (s3) { log(tag('\u6b7b\u4ea1\u5ba3\u544a', '#f43f5e') + nameOf(s3) + ' \u7684\u540d\u5b57\u88ab\u523b\u4e0a\u51a5\u6cb3\u7684\u77f3\u7891\uff0c\u53d7\u5230\u6700\u5927 HP ' + Math.round(FB.mark * 100) + '% \u7684\u50b7\u5bb3\u3002'); if (hurt(s3, (s3.mhp || 1) * FB.mark, '\u6b7b\u4ea1\u5ba3\u544a')) return; } }
      if (every(pa, 40)) { log(tag('\u51a5\u6cb3\u6c3e\u6feb', '#f43f5e') + '\u51a5\u6cb3\u7684\u6c34\u704c\u9032\u795e\u6bbf\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(FB.flood * 100) + '%\u3002'); if (pctAll(FB.flood, '\u51a5\u6cb3\u6c3e\u6feb')) return; }
      if (every(pa, 60)) summon(2);
    } else {
      if (every(pa, FB.waveEvery)) { m._fbWaveUntil = age + FB.waveSec * SEC; log(tag('\u6b7b\u4ea1\u4e4b\u6f6e', '#f43f5e') + '\u9ed1\u8272\u7684\u6f6e\u6c34\u6e67\u9032\u795e\u6bbf\uff0c\u5168\u968a\u6bcf\u79d2\u5931\u53bb\u6700\u5927 HP ' + Math.round(FB.wavePct * 100) + '%\uff08' + FB.waveSec + ' \u79d2\uff09\u3002'); }
      if (every(pa, 10)) {
        var n4 = addsAlive();
        log(tag('\u5e2d\u7433\u7684\u64c1\u62b1', '#e879f9') + '\u6b7b\u4ea1\u5973\u795e\u5f35\u958b\u96d9\u81c2\uff0c\u5168\u968a\u5931\u53bb\u6700\u5927 HP ' + Math.round(FB.embrace * 100) + '%' + (n4 ? '\uff1b' + n4 + ' \u540d\u4f7f\u5f92\u7684\u9b42\u706b\u6d41\u56de\u5979\u7684\u8eab\u9ad4' : '') + '\u3002');
        if (n4) m.curHp = Math.min(m.hp, m.curHp + Math.floor(m.hp * FB.addHeal * n4));
        if (pctAll(FB.embrace, '\u5e2d\u7433\u7684\u64c1\u62b1')) return;
      }
      if (every(pa, 45)) summon(2);
    }
    if ((m._fbWaveUntil || 0) > age && age % SEC === 0) { if (pctAll(FB.wavePct, '\u6b7b\u4ea1\u4e4b\u6f6e')) return; }
    if (age >= FB.limit * SEC) {
      sys('<span class="text-red-500 font-bold">' + tag('\u842c\u7269\u6b78\u65bc\u6b7b', '#ef4444') + '\u5e2d\u7433\u95d4\u4e0a\u96d9\u773c\uff0c\u6b7b\u4ea1\u4e4b\u6d77\u541e\u6c92\u4e86\u795e\u6bbf\u88e1\u7684\u4e00\u5207\u751f\u547d\u3002</span>');
      GiranPartyView.combatAllies().forEach(function (x) { if (x && !x._downed) { x.curHp = 0; x._downed = true; x._reviveCd = 150; } });
      finish('lose', '\u6642\u9593\u8017\u76e1');
    }
  };

  
  var PANEL = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  var samsaraGift = function (p) {
    try {
      var A = window.AFK_CARD_ASCENSION; if (!A || !A.catalog || !A.catalog.samsara || !A.catalog.samsara.length) return null;
      var ca = p.cardAscension || (p.cardAscension = { v: 1 }); ['owned', 'sealed', 'unlocked'].forEach(function (k) { ca[k] = ca[k] || {}; });
      var pool = A.catalog.samsara.filter(function (r) { return !(ca.owned[r.id] && !ca.sealed[r.id]); });
      if (!pool.length) pool = A.catalog.samsara;
      var r = pool[Math.floor(Math.random() * pool.length)];
      ca.owned[r.id] = true; delete ca.sealed[r.id]; ca.copies = ca.copies || {}; ca.copies[r.id] = Math.max(2, ca.copies[r.id] || 0);
      return r.form && r.form.n || r.id;
    } catch (e) { return null; }
  };
  
  var lightCodex = function (p) {
    try {
      var A = window.AFK_CARD_ASCENSION; if (!A || !A.catalog) return 0;
      var ca = p.cardAscension || (p.cardAscension = { v: 1 }); ['owned', 'sealed', 'unlocked', 'copies'].forEach(function (k) { ca[k] = ca[k] || {}; });
      var n = 0;
      ['mythic', 'celestial'].forEach(function (t) { (A.catalog[t] || []).forEach(function (r) { if (ca.owned[r.id]) return; ca.owned[r.id] = true; ca.copies[r.id] = 1; n++; }); });
      ca.unlocked.mythic = true; ca.unlocked.celestial = true;
      return n;
    } catch (e) { return 0; }
  };
  var finish = function (result, why) {
    var s = S(); if (!s._afkFinal) return;
    var md = mode();
    if (md === 'practice') { pracEnd(result, why); return; }
    if (md === 'tier2' || md === 'tier3') {
      s._afkFinal = false; s._afkFinalSpawned = false; s._afkFinalNovice = false; s.antharas = 0; s._antAdvance = false; s._afkFinalMode = null;
      renderClock();
      try { if (window.__afkFinalTiers) window.__afkFinalTiers.finish(md, result, why); } catch (e) { console.warn('[AFK-finalboss] \u7d42\u7109\u968e\u5c64\u7d50\u7b97', e); }
      try { if (!player.dead) { setMapSelectors(typeof getLastTown === 'function' ? getLastTown() : 'town_aden'); changeMap(true); } } catch (e) {}
      try { calcStats(); updateUI(); saveGame(); } catch (e) {}
      return;
    }
    if (md !== 'first') {
      s._afkFinal = false; s._afkFinalSpawned = false; s._afkFinalNovice = false; s.antharas = 0; s._antAdvance = false; s._afkFinalMode = null;
      renderClock();
      try { if (window.__afkRebirth2) window.__afkRebirth2.finish(md, result, why); } catch (e) { console.warn('[AFK-finalboss] \u4e8c\u8f49\u7d50\u7b97', e); }
      try { if (!player.dead) { setMapSelectors(typeof getLastTown === 'function' ? getLastTown() : 'town_aden'); changeMap(true); } } catch (e) {}
      try { calcStats(); updateUI(); saveGame(); } catch (e) {}
      return;
    }
    var r = rec() || {};
    r.result = result; r.pending = false; r.at = Date.now(); r.why = why || '';
    if (result === 'win') { r.panel = {}; PANEL.forEach(function (k) { r.panel[k] = Math.floor((player.d && player.d[k]) || 0); }); }
    player.afkFinal = r;
    s._afkFinal = false; s._afkFinalSpawned = false; s._afkFinalNovice = false; s.antharas = 0; s._antAdvance = false;
    renderClock();
    var gift = null;
    
    var lit = -1;
    if (result === 'win' && !r.codexLit) { lit = lightCodex(player); r.codexLit = true; r.gifted = true; }
    if (player.rebirth > 0) { r.rebirthApplied = true; if (result !== 'win' && !r.gifted) { gift = samsaraGift(player); r.gifted = true; } }   
    if (result === 'win') {
      sys('<span class="font-bold" style="color:#fde047;">\ud83c\udfc6 ' + BOSS_NAME + '\u7684\u8eab\u5f71\u5316\u4f5c\u5343\u842c\u6ef4\u6d77\u6c34\u843d\u4e0b\u3002</span><span class="afk-lore">\u300c\u2026\u2026\u539f\u4f86\uff0c\u9084\u6709\u4eba\u9858\u610f\u8d70\u5230\u9019\u88e1\u3002\u53bb\u5427\uff0c\u56de\u5230\u751f\u8005\u7684\u4e16\u754c\u2026\u2026\u5225\u56de\u982d\u770b\u5929\u4e0a\u7684\u5149\u3002\u300d</span>'
        + '<span class="text-amber-200">\u901a\u95dc\uff01\u5f97\u5230\u5149\u74b0\u300c\u52dd\u8005\u7684\u69ae\u8000\u300d\uff1a\u5168\u80fd\u529b +50\u3001\u4e94\u5c6c\u6027\u6297\u6027 +100\u3001AC \u221250\u3001\u9b54\u9632 +50\u3001\u53d7\u5230\u4e00\u822c\u653b\u64ca 10% \u9583\u907f\u3001\u50b7\u5bb3\u6e1b\u514d +10\u3002' + (player.rebirth > 0 ? '' : '\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u7684\u8f2a\u8ff4\u5df2\u5411\u4f60\u655e\u958b\uff08\u8f49\u751f\u6642\u516d\u5927\u4e3b\u5c6c\u6027\u6703\u50b3\u627f\uff09\u3002') + '</span>');
    } else {
      sys('<span class="font-bold text-slate-200">\u4f60\u5012\u5728\u6c89\u6c92\u795e\u6bbf\u51b0\u51b7\u7684\u77f3\u968e\u4e0a\uff08' + (why || '\u6311\u6230\u5931\u6557') + '\uff09\u3002</span><span class="afk-lore">\u300c\u5225\u5bb3\u6015\u3002\u7d55\u671b\uff0c\u4e5f\u662f\u4e00\u7a2e\u91cd\u751f\u7684\u65b9\u5f0f\u3002\u300d</span>'
        + '<span class="text-fuchsia-200">\u5f97\u5230\u5149\u74b0\u300c\u7d55\u671b\u8f49\u751f\u8005\u300d\uff1a\u5347\u7d1a\u6642\u7684 HP \u6210\u9577\u4ee5\u9ad4\u8cea 200 \u8a08\u7b97\u3002' + (player.rebirth > 0 ? '' : '\u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u7684\u8f2a\u8ff4\u5df2\u5411\u4f60\u655e\u958b\u3002') + '</span>');
    }
    if (lit >= 0) sys('<span class="text-amber-300 font-bold">\u52dd\u8005\u7684\u69ae\u8000\u7167\u4eae\u4e86\u5361\u518a\uff1a\u795e\u8a71\u8207\u5929\u4e0a\u8b8a\u8eab\u5168\u90e8\u9ede\u4eae\uff08\u65b0\u9ede\u4eae ' + lit + ' \u5f35\uff09\u3002</span>');
    if (gift) sys('<span class="text-amber-300 font-bold">\u5e2d\u7433\u7559\u4e0b\u4e86\u4e00\u4ef6\u89e3\u9664\u5c01\u5370\u7684\u8056\u8863\uff1a' + gift + '\u3002</span>');
    try { if (!player.dead) { setMapSelectors(typeof getLastTown === 'function' ? getLastTown() : 'town_aden'); changeMap(true); } } catch (e) {}
    try { calcStats(); updateUI(); saveGame(); } catch (e) {}
  };
  
  if (typeof window.killMob === 'function') {
    var oKM = window.killMob;
    window.killMob = function (idx) {
      try {
        var m = mapState.mobs && mapState.mobs[idx];
        if (m && m._afkFinal && on()) { var g = gateOf(m); if (g) { m.curHp = Math.max(1, Math.ceil(m.hp * g[0])); m._dead = false; seal(m, g); return; } }
      } catch (e) {}
      var ap = mapState.mobs && mapState.mobs[idx], apWas = !!(ap && ap._afkApostle && !ap._dead);
      var res = oKM.apply(this, arguments);
      try { if (apWas && ap._dead && on()) blast(ap); } catch (e) { console.warn('[AFK-finalboss] blast', e); }
      return res;
    };
  }
  var oBossKill = window.antharasOnBossKill;
  if (typeof oBossKill === 'function') window.antharasOnBossKill = function (bossName) {
    if (S()._afkFinal && (bossName === BOSS_NAME || / \u6b7b\u4ea1\u5973\u795e \u5e2d\u7433$/.test(String(bossName || '')))) { finish('win'); return; }
    if (S()._afkFinal) return;   
    return oBossKill.apply(this, arguments);
  };
  var oTick = window.tick;
  window.tick = function () {
    var t0 = S().ticks;
    try { return oTick.apply(this, arguments); }
    finally {
      try {
        var s = S();
        if (s._afkFinal && (player.dead || mapState.current !== MAP)) finish('lose', player.dead ? '\u5012\u4e0b' : '\u96e2\u958b\u795e\u6bbf');
        if (player && player.afkPracStash && !(s._afkFinal && mode() === 'practice')) pracRestore();
        else if (S().ticks !== t0) timeline();
        var r2 = player && player.afkFinal2; if (r2 && r2.pending && !s._afkFinal && window.__afkRebirth2) { window.__afkRebirth2.finish('second', 'lose', '\u4e2d\u9014\u96e2\u958b'); try { calcStats(); saveGame(); } catch (e) {} }
        var r = rec(); if (r && r.pending && !s._afkFinal) { player.afkFinal.pending = false; player.afkFinal.result = 'lose'; player.afkFinal.why = '\u4e2d\u9014\u96e2\u958b'; sys('<span class="text-slate-300">\u8207\u5e2d\u7433\u7684\u6c7a\u6230\u4e2d\u9014\u4e2d\u65b7\uff0c\u8996\u70ba\u6311\u6230\u5931\u6557\uff1a\u5f97\u5230\u5149\u74b0\u300c\u7d55\u671b\u8f49\u751f\u8005\u300d\u3002</span>'); try { calcStats(); saveGame(); } catch (e) {} }
      } catch (e) { console.warn('[AFK-finalboss] tick', e); }
      try { renderClock(); } catch (e) { console.warn('[AFK-finalboss] countdown', e); }
    }
  };

  
  window.afkFinalEnter = function () {
    if (!player) return;
    if (!dreamOn()) { sys('<span class="text-red-400">\u53ea\u6709\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\uff0c\u624d\u80fd\u8d70\u9032\u6b7b\u4ea1\u4e4b\u6d77\u3002</span>'); return; }
    if (rec()) { sys('<span class="text-slate-300">\u4f60\u5df2\u7d93\u9762\u5c0d\u904e\u6b7b\u4ea1\u5973\u795e\u4e86\u3002\u6bcf\u500b\u9748\u9b42\u53ea\u6709\u4e00\u6b21\u6a5f\u6703\u3002</span>'); return; }
    if (!(player.rebirth > 0) && (player.lv || 1) < 100) { sys('<span class="text-red-400">\u9700\u8981 Lv100 \u624d\u80fd\u8e0f\u9032\u6b7b\u4ea1\u4e4b\u6d77\uff08\u5df2\u8f49\u751f\u7684\u89d2\u8272\u4e0d\u53d7\u9650\uff09\u3002</span>'); return; }
    if (S().antharas || S().riftRun || S().prideClimb) { sys('<span class="text-amber-300">\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002</span>'); return; }
    var go = function () {
      player.afkFinal = { result: 'lose', pending: true, at: Date.now() };   
      var s = S(); s._afkFinal = true; s._afkFinalSpawned = false; s.antharas = 1; s._antAdvance = false; s._afkFinalMode = 'first';
      try { saveGame(); } catch (e) {}
      sys('<span class="font-bold" style="color:#7dd3fc;">\u4f60\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\u3002\u6c34\u58d3\u78be\u904e\u80f8\u53e3\uff0c\u56db\u5468\u662f\u7121\u6578\u775c\u8457\u773c\u775b\u7684\u4ea1\u8005\u2014\u2014' + MAP_NAME + '\u5230\u4e86\u3002</span><span class="text-amber-200">\u5340\u5167\u7121\u6cd5\u50b3\u9001\uff1b20 \u5206\u9418\u5167\u6253\u5012\u6b7b\u4ea1\u5973\u795e\uff0c\u5426\u5247\u842c\u7269\u6b78\u65bc\u6b7b\u3002</span>');
      enterOblivionMap(MAP);
      renderClock();
      try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
      try { updateUI(); } catch (e) {}
    };
    var msg = '\u26a0 \u6700\u7d42\u6c7a\u6230\uff1a\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\n\n\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6311\u6230\u4e00\u6b21\u2014\u2014\u9032\u5834\u5c31\u7b97\u7528\u6389\uff0c\u5012\u4e0b\u3001\u56de\u6751\u6216\u4e2d\u9014\u91cd\u65b0\u6574\u7406\u90fd\u7b97\u5931\u6557\u3002\n\u6253\u5012\uff1a\u5149\u74b0\u300c\u52dd\u8005\u7684\u69ae\u8000\u300d\uff08\u8f49\u751f\u6642\u516d\u5927\u4e3b\u5c6c\u6027\u50b3\u627f\uff09\uff0c\u7576\u5834\u9ede\u4eae\u795e\u8a71\uff0b\u5929\u4e0a\u5168\u90e8\u5361\u518a\u3002\n\u5931\u6557\uff1a\u5149\u74b0\u300c\u7d55\u671b\u8f49\u751f\u8005\u300d\uff0c\u8f49\u751f\u6642\u9001\u4e00\u4ef6\u89e3\u9664\u5c01\u5370\u7684\u8056\u8863\u3002\n\u5169\u7a2e\u7d50\u679c\u90fd\u6703\u958b\u653e\u51a5\u738b\u57df\u7684\u8f2a\u8ff4\u8f49\u751f\u3002\n\n\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u6700\u7d42\u6c7a\u6230', message: msg, okText: '\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77', cancelText: '\u518d\u6e96\u5099\u4e00\u4e0b', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };

  
  var startMode = function (md, line) {
    var s = S(); s._afkFinal = true; s._afkFinalSpawned = false; s.antharas = 1; s._antAdvance = false; s._afkFinalMode = md;
    try { saveGame(); } catch (e) {}
    sys(line);
    enterOblivionMap(MAP);
    renderClock();
    try { if (!document.getElementById('item-modal').classList.contains('hidden')) closeModal(); } catch (e) {}
    try { updateUI(); } catch (e) {}
  };

  
  
  
  var PRAC_SECS = [180, 300, 600, 1200];
  var pracOn = function () { return on() && mode() === 'practice'; };
  var pracArrow = null;
  (function () {   
    var oc = window.consume;
    if (typeof oc === 'function' && !oc.__afkPrac) {
      var fc = function (item) { try { var d = item && DB.items[item.id]; if (pracOn() && d && (d.type === 'pot' || d.type === 'heal' || d.type === 'buff')) { try { renderTabs(); } catch (e) {} return; } } catch (e) {} return oc.apply(this, arguments); };
      fc.__afkPrac = true; window.consume = fc; try { (0, eval)('consume = window.consume'); } catch (e) {}
    }
    var oa = window.consumeArrow;
    if (typeof oa === 'function' && !oa.__afkPrac) {
      var fa = function () {
        if (!pracOn()) return oa.apply(this, arguments);
        var a = player && player.eq && player.eq.arrow, keep = a ? a.cnt : null;
        var r = oa.apply(this, arguments);
        try { if (a && keep != null) { a.cnt = keep; if (!player.eq.arrow) player.eq.arrow = a; } } catch (e) {}
        return r;
      };
      fa.__afkPrac = true; window.consumeArrow = fa; try { (0, eval)('consumeArrow = window.consumeArrow'); } catch (e) {}
    }
  })();
  window.afkFinalPractice = function () {
    if (!player) return;
    if (S()._afkFinal || S().antharas || S().riftRun || S().prideClimb) { sys('<span class="text-amber-300">\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002</span>'); return; }
    var sel = document.getElementById('afk-prac-sec'), gz = document.getElementById('afk-prac-gaze');
    var sec = Number(sel && sel.value) || 1200; if (PRAC_SECS.indexOf(sec) < 0) sec = 1200;
    var s = S(); s._afkPracSec = sec; s._afkPracGaze = true; s._afkPracT0 = null;
    
    if ((player.allies || []).length) { player.afkPracStash = player.allies; player.allies = []; try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {} }
    try { if (window.__afkBrkExt) window.__afkBrkExt.start(); } catch (e) {}
    startMode('practice', '<span class="font-bold" style="color:#a5f3fc;">\u4f60\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\u7df4\u7fd2\u3002\u5e2d\u7433\u53ea\u662f\u770b\u8457\u4f60\uff0c\u6c92\u6709\u51fa\u624b\u3002</span><span class="text-cyan-200">\u55ae\u4eba\u7df4\u7fd2 ' + (sec / 60) + ' \u5206\u9418\uff08\u7167\u55ae\u4eba\u8a66\u7149\u5be6\u6230\uff09\uff1a\u6c92\u6709\u734e\u52f5\u3001\u4e0d\u7b97\u6311\u6230\u7d00\u9304\uff0c\u85e5\u6c34\u8207\u7bad\u4e0d\u6d88\u8017\uff1b\u6253\u5012\u5e2d\u7433\u3001\u6642\u9593\u5230\u6216\u96e2\u958b\u5c31\u7d50\u7b97\u3002</span>');
  };
  
  var pracRestore = function () {
    var st = player && player.afkPracStash; if (!st) return;
    delete player.afkPracStash;
    player.allies = (player.allies || []).concat(st.filter(function (a) { return a && (player.allies || []).indexOf(a) < 0; }));
    try { if (typeof renderSquadPanel === 'function') renderSquadPanel(); } catch (e) {}
  };
  var pracEnd = function (result, why) {
    var s = S(), t = s.ticks || 0, m = (mapState.mobs || []).filter(function (x) { return x && x._afkFinal; })[0];
    var sec = s._afkPracT0 != null ? Math.max(1, (t - s._afkPracT0) / SEC) : 1;
    var X = window.__afkBrkExt, tot = X ? X.total() : (m ? m.hp - Math.max(0, m.curHp) : 0), html = X ? X.html(sec) : '';
    try { if (X) X.stop(); } catch (e) {}
    s._afkFinal = false; s._afkFinalSpawned = false; s._afkFinalNovice = false; s.antharas = 0; s._antAdvance = false; s._afkFinalMode = null; s._afkGazeUntil = 0;
    pracRestore();
    renderClock();
    var dps = tot / sec, fmt = function (v) { return Math.round(v).toLocaleString(); };
    var PH = TDEF.practice.hp, bossDmg = m ? Math.max(0, m.hp - Math.max(0, m.curHp)) : (result === 'win' ? PH : tot), bdps = bossDmg / sec, need = PH / FB.limit;
    var mmss = function (x) { x = Math.round(x); return x >= 3600 ? '\u8d85\u904e 1 \u5c0f\u6642' : Math.floor(x / 60) + ' \u5206 ' + (x % 60) + ' \u79d2'; };
    var head = '<div class="text-sm leading-relaxed"><div class="font-bold text-sky-300 mb-1">\ud83c\udf0a \u55ae\u4eba\u7df4\u7fd2\u7d50\u7b97\uff08' + (why || (result === 'win' ? '\u6253\u5012\u5e2d\u7433' : '\u7d50\u675f')) + '\uff09</div>'
      + '<div>\u6642\u9593 ' + mmss(sec) + '\u30fb\u7e3d\u50b7\u5bb3 <b>' + fmt(tot) + '</b>\u30fb\u5e73\u5747\u6bcf\u79d2 <b class="text-amber-300">' + fmt(dps) + '</b></div>'
      + '<div class="mt-1">\u5e2d\u7433\u5be6\u969b\u6389\u8840 <b>' + fmt(bossDmg) + '</b>\uff08' + (Math.round(bossDmg / PH * 1000) / 10) + '%\uff09\u30fb\u6bcf\u79d2 <b class="text-amber-300">' + fmt(bdps) + '</b></div>'
      + '<div class="text-xs mt-1 ' + (bdps >= need ? 'text-emerald-300' : 'text-rose-300') + '">\u55ae\u4eba\u8a66\u7149\u8981\u5728 20 \u5206\u9418\u5167\u6253\u6389 ' + fmt(PH) + '\uff0c\u5e73\u5747\u6bcf\u79d2\u81f3\u5c11 ' + fmt(need) + '\u3002'
      + (result === 'win' ? '\u4f60\u6253\u5012\u4e86\u5e2d\u7433\u3002' : bdps >= need ? '\u7167\u9019\u500b\u901f\u5ea6\u7d04 ' + mmss(PH / bdps) + ' \u6253\u5f97\u5b8c\u3002' : '\u7167\u9019\u500b\u901f\u5ea6 20 \u5206\u9418\u53ea\u80fd\u6253\u6389\u7d04 ' + Math.min(99, Math.round(bdps * FB.limit / PH * 100)) + '%\uff0c\u9084\u6253\u4e0d\u5b8c\u3002') + '</div>'
      + '<div class="text-slate-400 text-xs mt-1">\u7e3d\u50b7\u5bb3\u542b\u6253\u4f7f\u5f92\u7684\u90e8\u5206\uff1b\u80fd\u4e0d\u80fd\u6253\u5b8c\u770b\u300c\u5e2d\u7433\u5be6\u969b\u6389\u8840\u300d\u3002</div></div>';
    sys('<span class="text-sky-300 font-bold">\u55ae\u4eba\u7df4\u7fd2\u7d50\u675f\uff1a' + mmss(sec) + '\uff0c\u7e3d\u50b7\u5bb3 ' + fmt(tot) + '\uff0c\u5e73\u5747\u6bcf\u79d2 ' + fmt(dps) + '\u3002</span>');
    try { if (!player.dead) { setMapSelectors(typeof getLastTown === 'function' ? getLastTown() : 'town_aden'); changeMap(true); } } catch (e) {}
    try { calcStats(); updateUI(); saveGame(); } catch (e) {}
    try {
      var body = head + '<div class="m-train-list brk" style="max-height:none;overflow:visible;margin-top:8px">' + html + '</div>';
      var old = document.getElementById('afk-prac-result'); if (old) old.remove();
      var ov = document.createElement('div'); ov.id = 'afk-prac-result';
      ov.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:16px;';
      ov.innerHTML = '<div style="width:min(440px,94vw);max-height:90vh;display:flex;flex-direction:column;background:#0f172a;border:1px solid #155e75;border-radius:12px;padding:14px;">'
        + '<div style="overflow-y:auto;flex:1 1 auto;min-height:0">' + body + '</div>'
        + '<button type="button" data-close="1" class="btn mt-3 py-2 bg-slate-800 border-slate-600" style="flex:none">\u95dc\u9589</button></div>';
      var lay = null, close = function () { if (ov.parentNode) ov.remove(); };
      ov.addEventListener('click', function (e) { if (e.target === ov || (e.target.closest && e.target.closest('[data-close]'))) { if (lay && window.AFK_UI) AFK_UI.closeLayer(lay); else close(); } });
      document.body.appendChild(ov);
      lay = (window.AFK_UI && AFK_UI.openLayer) ? AFK_UI.openLayer(close) : null;
    } catch (e) { console.warn('[AFK-finalboss] \u7df4\u7fd2\u7d50\u7b97', e); }
  };
  (window.__afkGoddessCards = window.__afkGoddessCards || []).push(function (box) {
    var busy = !!(S()._afkFinal || S().antharas || S().riftRun || S().prideClimb);
    box.insertAdjacentHTML('beforeend',
      '<div id="afk-prac-card" class="bg-slate-950/80 border border-cyan-800 rounded p-3 text-sm leading-relaxed">'
      + '<div class="font-bold mb-1 text-cyan-300">\ud83c\udfaf \u55ae\u4eba\u7df4\u7fd2\uff1a\u6e2c\u81ea\u5df1\u7684\u50b7\u5bb3</div>'
      + '<div class="text-slate-200 text-xs">\u8ddf\u55ae\u4eba\u8a66\u7149\u4e00\u6a21\u4e00\u6a23\u7684\u5e2d\u7433\uff1aHP 4 \u5104\u3001AC \u2212100\u3001\u6e1b\u50b7 30\u3001\u9b54\u9632 500\u3001\u56db\u5c6c\u6027\u6297\u6027 400\uff1b\u5e2d\u7433\u4e0d\u51fa\u624b\uff0c\u4f46\u6703\u7528\u51dd\u8996\u58d3\u4f4e\u4f60\u7684\u50b7\u5bb3\u3001\u53ec\u559a\u4f7f\u5f92\uff08\u4f7f\u5f92\u5728\u5834\u6642\u5e2d\u7433\u53d7\u5230\u7684\u50b7\u5bb3\u964d\u4f4e\uff0c\u6700\u5f8c\u968e\u6bb5\u9084\u6703\u66ff\u5979\u56de\u8840\uff09\u3002'
      + '\u8ddf\u6b21\u5143\u7a81\u7834\u8005\u7684\u55ae\u4eba\u8a66\u7149\u4e00\u6a23\u53ea\u6709\u4f60\u81ea\u5df1\uff1a<b>\u50ad\u5175\u4e0d\u8ddf</b>\uff08\u5148\u5bc4\u653e\uff0c\u7d50\u675f\u5f8c\u56de\u5230\u968a\u4f0d\uff09\uff0c\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\u7167\u5e36\u3002\u4efb\u4f55\u89d2\u8272\u90fd\u80fd\u9032\u3001\u6b21\u6578\u4e0d\u9650\uff1b\u6c92\u6709\u734e\u52f5\u3001\u4e0d\u7b97\u6311\u6230\u7d00\u9304\uff0c\u85e5\u6c34\u8207\u7bad\u4e0d\u6d88\u8017\u3002\u7d50\u675f\u6642\u5217\u51fa\u6bcf\u500b\u4eba\u3001\u6bcf\u7a2e\u50b7\u5bb3\u7684\u7d30\u9805\u3002</div>'
      + '<div class="flex flex-wrap gap-3 items-center mt-2 text-xs"><label>\u6642\u9593 <select id="afk-prac-sec" class="bg-slate-900 border border-slate-600 rounded px-1 py-0.5">'
      + PRAC_SECS.map(function (v) { return '<option value="' + v + '"' + (v === 1200 ? ' selected' : '') + '>' + (v / 60) + ' \u5206\u9418</option>'; }).join('') + '</select></label>'
      + '</div></div>'
      + '<button type="button" class="btn py-2 text-sm font-bold ' + (busy ? 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed' : 'bg-cyan-950 hover:bg-cyan-900 border-cyan-600') + '" ' + (busy ? 'disabled' : '') + ' onclick="afkFinalPractice()">\ud83c\udfaf \u958b\u59cb\u55ae\u4eba\u7df4\u7fd2</button>');
  });

  
  
  var GODDESS_NPC = 'npc_afk_goddess', GODDESS_T = '\u5973\u795e\u6311\u6230';
  window.__afkGoddessCards = window.__afkGoddessCards || [];
  var renderGoddess = function (div) {
    if (!div) return;
    div.innerHTML = '<div class="p-4 flex flex-col gap-3"><div class="flex gap-3 items-center"><img src="assets/ui/afk_final_shilen_portrait.webp" alt="" style="width:96px;height:96px;object-fit:cover;border-radius:8px;border:1px solid #155e75;flex:none">'
      + '<div class="afk-lore">\u300c\u5b69\u5b50\u2026\u2026\u4f60\u7d42\u65bc\u8d70\u5230\u5922\u7684\u76e1\u982d\u4e86\u3002\u56de\u53bb\u5427\u2026\u2026\u5225\u518d\u5f80\u4e0b\u6c89\u4e86\u3002\u300d</div></div></div>';
    var box = div.firstChild;
    window.__afkGoddessCards.forEach(function (fn) { try { fn(box); } catch (e) { console.warn('[AFK-finalboss] goddess card', e); } });
  };
  window.renderGoddessPanel = renderGoddess;
  window.__afkRepaintGoddess = function () { try { var el = document.getElementById('interaction-content'); if (el && el.querySelector('#afk-final-card')) renderGoddess(el); } catch (e) {} };
  try {
    var KG = window.__afkNpcKit;
    if (KG) {
      KG.addNpc('town_sherine', { id: GODDESS_NPC, n: BOSS_NAME, title: GODDESS_T, type: 'quest', classicHide: true, d: '\u6c89\u5728\u6b7b\u4ea1\u4e4b\u6d77\u5e95\u4e0b\u7684\u6c34\u4e4b\u5973\u795e\u3002\u4e00\u8f49\u5973\u795e\u3001\u4e8c\u8f49\u6c7a\u6230\u3001\u55ae\u4eba\u8a66\u7149\u3001\u7d42\u7109\u968e\u5c64\u90fd\u5f9e\u5979\u9019\u88e1\u9032\u5165\u3002' });
      if (typeof NPC_SPR !== 'undefined' && !NPC_SPR.shilen_goddess) NPC_SPR.shilen_goddess = { g: 'shilen_goddess', f: 12, shadow: false };
      if (typeof NPC_SPR_FIXED !== 'undefined') NPC_SPR_FIXED[GODDESS_NPC] = 'shilen_goddess';
      try { if (typeof TOWN_NPC_POS_OVERRIDE !== 'undefined') (TOWN_NPC_POS_OVERRIDE.town_sherine = TOWN_NPC_POS_OVERRIDE.town_sherine || {})[GODDESS_NPC] = [60, 40]; } catch (e) {}
      KG.hookNpc(GODDESS_NPC, BOSS_NAME, GODDESS_T, renderGoddess);
    }
  } catch (e) { console.warn('[AFK-finalboss] goddess npc', e); }
  
  {
    window.__afkGoddessCards.unshift(function (box) {
      var r;
      {
        var rr = rec(), ok = dreamOn() && !rr && ((player.rebirth > 0) || (player.lv || 1) >= 100);
        var st = rr ? (rr.result === 'win' && !rr.pending ? '<span class="text-amber-300">\u5df2\u901a\u95dc\uff08\u52dd\u8005\u7684\u69ae\u8000\uff09</span>' : '<span class="text-fuchsia-300">\u5df2\u6311\u6230\uff08\u7d55\u671b\u8f49\u751f\u8005\uff09</span>') : (dreamOn() ? '<span class="text-sky-300">\u53ef\u6311\u6230\u4e00\u6b21</span>' : '<span class="text-slate-400">\u9700\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d</span>');
        box.insertAdjacentHTML('beforeend',
          '<div id="afk-final-card" class="bg-slate-950/80 border border-sky-700 rounded p-3 text-sm leading-relaxed">'
          + '<div class="font-bold mb-1 text-sky-300">\ud83c\udf0a \u6700\u7d42\u6c7a\u6230\uff1a' + BOSS_NAME + '\uff08' + st + '\uff09</div>'
          + '<div class="afk-lore">\u300c\u4f60\u5728\u5922\u88e1\u6bba\u904e\u7684\u6bcf\u4e00\u500b\uff0c\u90fd\u6703\u56de\u5230\u6211\u8eab\u908a\u3002\u90a3\u9ebc\u4f60\u5462\uff1f\u300d</div>'
          + '<div class="text-slate-200 text-xs"><span class="afk-lore">\u6bb7\u6d77\u85a9\u7684\u795e\u8aed\uff1a\u300c\u90a3\u4e00\u534a\u7684\u5979\u8981\u6380\u8d77\u7b2c\u4e8c\u6b21\u8af8\u795e\u4e4b\u6230\u3002\u6c89\u4e0b\u53bb\uff0c\u65ac\u65b7\u6e90\u982d\u3002\u300d</span><br>\u5922\u7684\u6700\u5e95\u5c64\u662f\u6b7b\u4ea1\u4e4b\u6d77\u3002\u5e2d\u7433\u2014\u2014\u6bb7\u6d77\u85a9\u88ab\u653e\u9010\u7684\u9577\u5973\u3001\u516d\u9f8d\u4e4b\u6bcd\u3001\u9b54\u65cf\u8ffd\u96a8\u7684\u5973\u795e\u3001\u6b7b\u4ea1\u4e16\u754c\u7684\u4e3b\u4eba\u2014\u2014\u5728\u6c89\u6c92\u795e\u6bbf\u7b49\u8457\u4f60\u3002'
          + '\u6bcf\u500b\u89d2\u8272\u53ea\u80fd\u6311\u6230\u4e00\u6b21\uff1b\u6253\u5012\u5f97\u5230\u300c\u52dd\u8005\u7684\u69ae\u8000\u300d\uff0c\u5931\u6557\u5f97\u5230\u300c\u7d55\u671b\u8f49\u751f\u8005\u300d\u3002<b>\u6c92\u6709\u6311\u6230\u904e\uff0c\u51a5\u738b\u57df\u4e0d\u6703\u70ba\u4f60\u958b\u555f\u8f2a\u8ff4\u3002</b></div></div>'
          + '<button type="button" class="btn py-3 text-base font-bold ' + (ok ? 'bg-sky-950 hover:bg-sky-900 border-sky-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed') + '" ' + (ok ? '' : 'disabled') + ' onclick="afkFinalEnter()">'
          + (rr ? '\u5df2\u9762\u5c0d\u904e\u6b7b\u4ea1\u5973\u795e' : (!dreamOn() ? '\u9700\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d' : (ok ? '\ud83c\udf0a \u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\uff08\u6700\u7d42\u6c7a\u6230\uff09' : '\u9700\u8981 Lv100'))) + '</button>');
        if (window.__afkRebirth2 && window.__afkRebirth2.card) box.insertAdjacentHTML('beforeend', window.__afkRebirth2.card());
      }
      return r;
    });
  }

  
  var oHades = window.enterHades;
  if (typeof oHades === 'function') {
    window.enterHades = function () {
      var r = rec();
      if (!(player.rebirth > 0) && (!r || r.pending)) { sys('<span class="text-red-400">\u51a5\u738b\u57df\u7684\u9580\u6249\u5f8c\u50b3\u4f86\u4f4e\u8a9e\uff1a\u300c\u5148\u53bb\u898b\u6211\u3002\u300d\u2014\u2014\u6c92\u6709\u6311\u6230\u904e\u6700\u7d42\u982d\u76ee\u300c' + BOSS_NAME + '\u300d\uff0c\u7121\u6cd5\u8f2a\u8ff4\u8f49\u751f\u3002\uff08\u5e2d\u7433\u795e\u6bbf\u30fb\u5e2d\u7433\u5922\u57df\u93e1\uff09</span>'); return; }
      return oHades.apply(this, arguments);
    };
    window.unlockHades = window.enterHades;
  }
  var oReb = window.doRebirth;
  if (typeof oReb === 'function') {
    window.doRebirth = function () {
      var before = player && player.rebirth || 0, r = oReb.apply(this, arguments);
      try { if (!(before > 0) && player.rebirth > 0) applyRebirthGift(); } catch (e) { console.warn('[AFK-finalboss] \u8f49\u751f', e); }
      return r;
    };
    
    var lastReb = null, lastP = null;
    var watch = function () { try { if (!player || !player.cls) return; var v = player.rebirth || 0; if (lastP === player && lastReb === 0 && v > 0) applyRebirthGift(); lastReb = v; lastP = player; } catch (e) {} };
    setInterval(watch, 500);
  }
  function applyRebirthGift() {
    var r = rec(); if (!r || r.rebirthApplied) return;
    r.rebirthApplied = true;
    if (r.result === 'win' && r.panel && player.base && player.alloc) {
      var pn = player.panacea || {};
      
      var cap = (window.__afkAwaken && typeof window.__afkAwaken.isAw === 'function' && window.__afkAwaken.isAw(player)) ? 100 : 200;
      PANEL.forEach(function (k) {
        var rfd = (player._afkRebirthRefund && Number(player._afkRebirthRefund[k])) || 0;   
        var want = Math.min(cap, Math.floor(r.panel[k] || 0)), cur = (player.base[k] || 0) + (player.alloc[k] || 0) + (pn[k] || 0) + rfd;
        if (want > cur) player.base[k] = (player.base[k] || 0) + (want - cur);
      });
      sys('<span class="text-amber-200 font-bold">\u52dd\u8005\u7684\u69ae\u8000\uff1a\u6253\u5012\u5e2d\u7433\u6642\u7684\u516d\u5927\u4e3b\u5c6c\u6027\u50b3\u627f\u5230\u4e86\u65b0\u751f\u7684\u8eab\u8ec0\u3002</span>');
    }
    if (r.result !== 'win' && !r.gifted) { var g = samsaraGift(player); r.gifted = true; if (g) sys('<span class="text-amber-300 font-bold">\u51a5\u738b\u57df\u7684\u76e1\u982d\uff0c\u5e2d\u7433\u7559\u4e0b\u7684\u8056\u8863\u5728\u7b49\u4f60\uff1a' + g + '\uff08\u89e3\u9664\u5c01\u5370\uff09\u3002</span>'); }
    try { calcStats(); player.hp = player.mhp; player.mp = player.mmp; updateUI(); saveGame(); } catch (e) {}
  }

  
  if (typeof window.recomputeStats === 'function') {
    var oRe = window.recomputeStats;
    window.recomputeStats = function () {
      var desp = lost() && player && player.rebirth > 0;
      despairOn = !!desp;
      var r;
      try { r = oRe.apply(this, arguments); } finally { despairOn = false; }
      try {
        if (won() && player && player.d) {
          var d = player.d;
          ['resFire', 'resWater', 'resWind', 'resEarth', 'resNone'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + 100; });
          d.ac = (Number(d.ac) || 0) - 50; d.mr = (Number(d.mr) || 0) + 50; d.dr = (Number(d.dr) || 0) + 10;
        }
      } catch (e) {}
      return r;
    };
  }
  
  var WIN_ATTR = 50;
  var oBoostW = window.__afkAttrBoost;
  window.__afkAttrBoost = function (p, d) {
    try { if (p && d && p === player && !p.classicMode && won(p)) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + WIN_ATTR; }); } catch (e) {}
    if (typeof oBoostW === 'function') return oBoostW.apply(this, arguments);
  };
  
  var despairOn = false;
  if (typeof window.getConGrowth === 'function') {
    var oCG = window.getConGrowth;
    window.getConGrowth = function (con, cls) {
      if (!despairOn) return oCG.apply(this, arguments);
      var a = oCG.call(this, 100, cls), b2 = oCG.call(this, 80, cls);
      return Math.max(oCG.apply(this, arguments), a + (a - b2) / 20 * 100);
    };
  }
  
  if (typeof window.enemyPhysicalAttack === 'function') {
    var oEPA = window.enemyPhysicalAttack;
    window.enemyPhysicalAttack = function (mob) {
      if (won() && !player.dead && Math.random() < 0.10) {
        log('<span class="font-bold" style="color:#fde047;">\u3010\u52dd\u8005\u7684\u69ae\u8000\u3011</span>\u4f60\u8f15\u8eab\u907f\u958b\u4e86 ' + ((mob && mob.n) || '\u6575\u4eba') + ' \u7684\u653b\u64ca\u3002');
        return;
      }
      return oEPA.apply(this, arguments);
    };
  }

  window.__afkFinalBoss = { TIER: TIER, tierK: tierK, tierHpK: tierHpK, mode: mode, startMode: startMode, dreamOn: dreamOn, MAP: MAP, BOSS_NAME: BOSS_NAME, ADD_NAME: ADD_NAME, cfg: FB, hpScale: hpScale, partyN: partyN, rec: rec, won: won, lost: lost, on: on, finish: finish, timeline: timeline, summon: summon, applyRebirthGift: applyRebirthGift, clockState: clockState, renderClock: renderClock };
  console.log('[AFK-finalboss] \u5df2\u555f\u7528\uff1a\u6700\u7d42\u982d\u76ee \u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\uff08\u6b7b\u4ea1\u4e4b\u6d77\u30fb\u5e2d\u7433\u7684\u6c89\u6c92\u795e\u6bbf\uff09');
})();

}catch(e){try{console.error("[pack] afk-finalboss.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 


(function () {
  'use strict';
  var FB = window.__afkFinalBoss, DS = window.__afkDreamStar;
  if (!FB || !DS) { console.warn('[AFK-rebirth2] \u627e\u4e0d\u5230\u6700\u7d42\u982d\u76ee\u6216\u6697\u5922\u661f\u8ff4\uff0c\u7565\u904e'); return; }
  var P = function () { return (typeof player !== 'undefined' && player && player.cls) ? player : null; };
  var sys = function (h) { try { logSys(h); } catch (e) {} };
  var rec2 = function (p) { p = p || P(); return p && p.afkFinal2 && typeof p.afkFinal2 === 'object' ? p.afkFinal2 : null; };
  var breaker = function (p) { var r = rec2(p); return !!(r && r.result === 'win' && !r.pending); };
  var soloDone = function (p) { var r = rec2(p); return !!(r && r.solo && !r.solo.pending); };
  var locked = function (p) { var r = rec2(p); return breaker(p) && !(r.solo && r.solo.result === 'win' && !r.solo.pending); };   
  var noHire = function (p) { return breaker(p) && !soloDone(p); };   
  var sealedR = function (p) { var r = rec2(p); return !!(r && r.result === 'lose' && !r.pending); };
  var fates = function () { try { return DS.fateHave(); } catch (e) { return 0; } };
  var firstDone = function (p) { var r = p && p.afkFinal; return !!(r && !r.pending); };
  

  
  var NEED = '\u5e2d\u7433\u7684\u8840\u91cf\u4f9d\u9032\u5834\u6642\u7684\u968a\u4f0d\u4eba\u6578\u8abf\u6574\uff08\u4eba\u6578 ÷ 16\uff09\uff0c\u4e0d\u9700\u8981\u6e4a\u6eff 16 \u4eba\u3002\u5efa\u8b70\u914d\u5099\uff1a\u5168\u54e1\u6642\u7a7a\u8b8a\u8eab\uff08\u6216\u8056\u8863\uff09\u3001\u5168\u8eab\u6607\u83ef\u652f\u914d +1 \u4ee5\u4e0a\uff1b16 \u4eba\u5927\u7d04\u8981\u6253\uff1a+1 \u7d04 19 \u5206\u9418\u3001+3 \u7d04 16 \u5206\u9418\u3001+5 \u7d04 13 \u5206\u9418\u3002'
    + '\u53ea\u6709\u795e\u8a71\u8b8a\u8eab\u7684\u968a\u4f0d\uff0c\u5c31\u7b97\u5168\u8eab\u6607\u83ef +5\u3001\u795e\u8a71\u5361\u518a\u5168\u6eff\u4e5f\u6253\u4e0d\u5b8c\u3002';
  var TIER_N = { mythic: '\u795e\u8a71', celestial: '\u5929\u4e0a', spacetime: '\u6642\u7a7a', samsara: '\u8056\u8863' };
  var readiness = function (p) {
    var party = 1 + (p.allies || []).filter(function (a) { return a && !a._downed; }).length;
    var f = p.poly && p.buffs && p.buffs.poly > 0 ? (TIER_N[p.poly.cardAscensionTier] || '\u4e00\u822c') : '\u6c92\u6709\u8b8a\u8eab';
    var asc = null; Object.keys(p.eq || {}).forEach(function (k) { var it = p.eq[k]; if (!it || !it.id || k === 'doll' || k === 'pet') return; var m = String(it.id).match(/~a(\d)/), v = m ? Number(m[1]) : -1; asc = asc == null ? v : Math.min(asc, v); });
    var ok = (f === '\u6642\u7a7a' || f === '\u8056\u8863') && asc != null && asc >= 1;
    return { ok: ok, text: '\u4f60\u76ee\u524d\uff1a\u968a\u4f0d ' + party + ' \u4eba\uff08\u5e2d\u7433 HP ' + Math.round(Math.min(1, party / 16) * 100) + '%\uff09\u3001\u8b8a\u8eab ' + f + '\u3001\u5168\u8eab\u6700\u4f4e ' + (asc == null ? '\u2014' : asc < 0 ? '\u672a\u6607\u83ef' : '\u6607\u83ef\u652f\u914d +' + asc) + (ok ? '\uff08\u9054\u5230\u5efa\u8b70\u914d\u5099\uff09' : '\uff08\u672a\u9054\u5efa\u8b70\u914d\u5099\uff09') };
  };

  
  var canSecond = function (p) { return !!p && p.rebirth >= 1 && p.rebirth < 2 && firstDone(p) && !rec2(p) && fates() >= 8; };
  window.afkFinalEnter2 = function () {
    var p = P(); if (!p) return;
    if (!FB.dreamOn()) { sys('<span class="text-red-400">\u53ea\u6709\u5728\u5e2d\u7433\u5922\u57df\u93e1\u7684\u4e16\u754c\u88e1\uff0c\u624d\u80fd\u8d70\u9032\u6b7b\u4ea1\u4e4b\u6d77\u3002</span>'); return; }
    if (rec2(p)) { sys('<span class="text-slate-300">\u4e8c\u8f49\u6c7a\u6230\u6bcf\u500b\u89d2\u8272\u53ea\u6709\u4e00\u6b21\u3002</span>'); return; }
    if (!canSecond(p)) { sys('<span class="text-red-400">\u4e8c\u8f49\u6c7a\u6230\u9700\u8981\uff1a\u5df2\u8f49\u751f\u4e00\u6b21\u3001\u7b2c\u4e00\u6b21\u6700\u7d42\u6c7a\u6230\u5df2\u6311\u6230\u904e\u3001\u96c6\u9f4a\u516b\u8077\u696d\u7684\u4e0d\u5c48\u7684\u547d\u904b\uff08\u76ee\u524d ' + fates() + '\uff0f8\uff09\u3002</span>'); return; }
    if (typeof state !== 'undefined' && (state.antharas || state.riftRun || state.prideClimb)) { sys('<span class="text-amber-300">\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002</span>'); return; }
    var go = function () {
      p.afkFinal2 = { result: 'lose', pending: true, at: Date.now() };
      FB.startMode('second', '<span class="font-bold" style="color:#f0abfc;">\u516b\u9846\u4e0d\u5c48\u7684\u547d\u904b\u5728\u80f8\u53e3\u767c\u71d9\u3002\u6b7b\u4ea1\u4e4b\u6d77\u6bd4\u4e0a\u4e00\u6b21\u66f4\u51b7\u2014\u2014\u5e2d\u7433\u8a18\u5f97\u4f60\u3002</span><span class="text-amber-200">\u4e8c\u8f49\u6c7a\u6230\uff1a\u5e2d\u7433\u65b9\u6240\u6709\u50b7\u5bb3 +5%\uff1b\u5340\u5167\u7121\u6cd5\u50b3\u9001\uff0c20 \u5206\u9418\u5167\u6253\u5012\u5979\u3002</span>');
    };
    var rd = readiness(p);
    var msg = '\u26a0 \u4e8c\u8f49\u6c7a\u6230\uff1a\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\n\n' + NEED + '\n' + rd.text + '\n\n\u6bcf\u500b\u89d2\u8272\u53ea\u6709\u4e00\u6b21\u2014\u2014\u9032\u5834\u5c31\u7b97\u7528\u6389\uff0c\u5012\u4e0b\u3001\u56de\u6751\u6216\u4e2d\u9014\u91cd\u65b0\u6574\u7406\u90fd\u7b97\u5931\u6557\u3002\u5e2d\u7433\u65b9\u6240\u6709\u50b7\u5bb3 +5%\u3002\n\u6253\u5012\uff1a\u5149\u74b0\u300c\u6b21\u5143\u7a81\u7834\u8005\u300d\u2014\u2014\u4e0d\u80fd\u7576\u50ad\u5175\u3001\u4e5f\u4e0d\u80fd\u62db\u52df\u50ad\u5175\uff0c\u76f4\u5230\u300c\u55ae\u4eba\u8a66\u7149\u300d\uff1a\u4e00\u500b\u4eba\u518d\u6253\u5012\u5e2d\u7433\u4e00\u6b21\uff08\u53ea\u6709\u4e00\u6b21\uff1b\u5e2d\u7433\u4e0d\u51fa\u624b\uff0cHP 4 \u5104\u300120 \u5206\u9418\uff09\uff0c\u6253\u8d0f\u624d\u80fd\u518d\u7576\u5225\u4eba\u7684\u50ad\u5175\u3002\n\u5931\u6557\uff1a\u5149\u74b0\u300c\u5c01\u5370\u8f2a\u8ff4\u300d\u2014\u2014\u5931\u53bb\u9032\u5165\u5e2d\u7433\u5922\u57df\u93e1\u7684\u8cc7\u683c\uff08\u4ecd\u53ef\u7576\u50ad\u5175\uff09\u3002\n\u53ea\u6709\u6c7a\u6230\u52dd\u5229\u624d\u6703\u958b\u653e\u51a5\u738b\u57df\u7684\u7b2c\u4e8c\u6b21\u8f49\u751f\u3002\n\n\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u4e8c\u8f49\u6c7a\u6230', message: msg, okText: '\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77', cancelText: '\u518d\u6e96\u5099\u4e00\u4e0b', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };
  window.afkFinalSolo = function () {
    var p = P(); if (!p) return;
    if (!breaker(p)) { sys('<span class="text-slate-300">\u53ea\u6709\u6b21\u5143\u7a81\u7834\u8005\u9700\u8981\u9019\u5834\u8a66\u7149\u3002</span>'); return; }
    if (soloDone(p)) { sys('<span class="text-slate-300">\u55ae\u4eba\u8a66\u7149\u53ea\u6709\u4e00\u6b21\uff0c\u4f60\u5df2\u7d93\u9762\u5c0d\u904e\u4e86\u3002</span>'); return; }
    if (typeof state !== 'undefined' && (state.antharas || state.riftRun || state.prideClimb)) { sys('<span class="text-amber-300">\u4f60\u6b63\u8eab\u5728\u5176\u4ed6\u526f\u672c\u4e4b\u4e2d\u3002</span>'); return; }
    (p.allies || []).length && (p.allies = []);
    var go = function () {
    rec2(p).solo = { result: 'lose', pending: true, at: Date.now() };
    FB.startMode('solo', '<span class="font-bold" style="color:#a5f3fc;">\u4f60\u4e00\u500b\u4eba\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\u3002\u5e2d\u7433\u770b\u8457\u4f60\uff0c\u6c92\u6709\u51fa\u624b\u3002</span><span class="afk-lore">\u300c\u6b21\u5143\u7684\u5f7c\u7aef\u53ea\u6709\u4f60\u81ea\u5df1\u3002\u8b93\u6211\u770b\u770b\uff0c\u4f60\u4e00\u500b\u4eba\u80fd\u8d70\u591a\u9060\u3002\u300d</span><span class="text-amber-200">\u55ae\u4eba\u8a66\u7149\uff1a\u5e2d\u7433\u4e0d\u51fa\u624b\uff1bHP 4 \u5104\u3001AC \u2212100\u3001\u6e1b\u50b7 30\u3001\u9b54\u9632 500\u3001\u56db\u5c6c\u6027\u6297\u6027 400\uff1b20 \u5206\u9418\u5167\u6253\u5012\u5979\uff08\u53ea\u6709\u4e00\u6b21\uff09\u3002</span>');
    };
    var msg = '\u26a0 \u55ae\u4eba\u8a66\u7149\uff1a\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\n\n\u53ea\u6709\u4e00\u6b21\u2014\u2014\u9032\u5834\u5c31\u7b97\u7528\u6389\uff0c\u56de\u6751\u6216\u4e2d\u9014\u91cd\u65b0\u6574\u7406\u90fd\u7b97\u5931\u6557\u3002\n\u5e2d\u7433\u4e0d\u6703\u51fa\u624b\uff08\u50b7\u5bb3 \u2212100%\uff09\u3002\u5979\u7684 HP 4 \u5104\u3001AC \u2212100\u3001\u6e1b\u50b7 30\u3001\u9b54\u9632 500\u3001\u56db\u5c6c\u6027\u6297\u6027 400\uff0c20 \u5206\u9418\u6642\u9650\uff08\u5e73\u5747\u6bcf\u79d2\u7d04 33.3 \u842c\uff09\u3002\n\u5979\u6703\u7528\u51dd\u8996\u58d3\u4f4e\u4f60\u7684\u50b7\u5bb3\uff1b\u8840\u91cf\u964d\u5230 75% \u5f8c\u53ec\u559a\u4f7f\u5f92\uff0c\u4f7f\u5f92\u5728\u5834\u6642\u5979\u53d7\u5230\u7684\u50b7\u5bb3\u964d\u4f4e\uff0c\u6700\u5f8c\u968e\u6bb5\u9084\u6703\u66ff\u5979\u56de\u8840\u3002\n\u50ad\u5175\u4e0d\u80fd\u8ddf\uff0c\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\u53ef\u4ee5\u5e36\u3002\u6c92\u628a\u63e1\u7684\u8a71\uff0c\u5148\u53bb\u300c\u55ae\u4eba\u7df4\u7fd2\u300d\u6e2c\u4e00\u6b21\u3002\n\u6253\u8d0f\uff1a\u53ef\u4ee5\u518d\u7576\u5225\u4eba\u7684\u50ad\u5175\uff0c\u4e5f\u53ef\u4ee5\u62db\u52df\u50ad\u5175\u3002\n\u6253\u8f38\uff1a\u6c38\u9060\u4e0d\u80fd\u7576\u50ad\u5175\uff0c\u4f46\u53ef\u4ee5\u958b\u59cb\u62db\u52df\u5225\u4eba\uff08\u6b21\u5143\u7a81\u7834\u8005\u4ee5\u5916\u7684\u89d2\u8272\uff09\u3002\n\n\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u55ae\u4eba\u8a66\u7149', message: msg, okText: '\u4e00\u500b\u4eba\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77', cancelText: '\u518d\u6e96\u5099\u4e00\u4e0b', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };
  var finish = function (md, result, why) {
    var p = P(); if (!p) return;
    if (md === 'solo') {
      var r = rec2(p) || (p.afkFinal2 = { result: 'win' });
      r.solo = { result: result, pending: false, at: Date.now(), why: why || '' };
      if (result === 'win') sys('<span class="font-bold" style="color:#a5f3fc;">\ud83c\udfc6 \u4f60\u4e00\u500b\u4eba\u6253\u5012\u4e86\u6b7b\u4ea1\u5973\u795e\u3002</span><span class="afk-lore">\u300c\u2026\u2026\u539f\u4f86\u6b21\u5143\u7684\u5f7c\u7aef\uff0c\u4e5f\u6709\u4eba\u9858\u610f\u56de\u982d\u4f38\u51fa\u624b\u3002\u300d</span><span class="text-amber-200">\u6b21\u5143\u7a81\u7834\u8005\uff1a\u53ef\u4ee5\u518d\u7576\u5225\u4eba\u7684\u50ad\u5175\uff0c\u4e5f\u53ef\u4ee5\u62db\u52df\u50ad\u5175\u4e86\u3002</span>');
      else sys('<span class="text-slate-300">\u55ae\u4eba\u8a66\u7149\u5931\u6557\uff08' + (why || '\u6311\u6230\u5931\u6557') + '\uff09\u3002</span><span class="afk-lore">\u300c\u4f60\u9078\u64c7\u4e86\u4e00\u500b\u4eba\u8d70\u3002\u90a3\u5c31\u4e00\u76f4\u4e00\u500b\u4eba\u8d70\u5427\u2014\u2014\u4f46\u4f60\u53ef\u4ee5\u5e36\u8457\u5225\u4eba\u3002\u300d</span><span class="text-amber-200">\u4f60\u6c38\u9060\u4e0d\u80fd\u7576\u5225\u4eba\u7684\u50ad\u5175\u4e86\uff0c\u4f46\u5f9e\u73fe\u5728\u8d77\u53ef\u4ee5\u62db\u52df\u50ad\u5175\uff08\u6b21\u5143\u7a81\u7834\u8005\u4ee5\u5916\u7684\u89d2\u8272\uff09\u3002</span>');
      return;
    }
    var r2 = p.afkFinal2 = p.afkFinal2 || {};
    r2.result = result; r2.pending = false; r2.at = Date.now(); r2.why = why || '';
    if (result === 'win') {
      
      (p.allies || []).length && (p.allies = []);
      sys('<span class="font-bold" style="color:#f0abfc;">\ud83c\udf0c \u5e2d\u7433\u7684\u8eab\u5f71\u788e\u6210\u7121\u6578\u6b21\u5143\u7684\u88c2\u7e2b\u3002</span><span class="afk-lore">\u300c\u4f60\u5df2\u7d93\u4e0d\u5c6c\u65bc\u9019\u500b\u4e16\u754c\u4e86\u3002\u8d70\u5427\u2014\u2014\u53bb\u53e6\u4e00\u500b\u5929\u5802\u3002\u300d</span>'
        + '<span class="text-fuchsia-200">\u5f97\u5230\u5149\u74b0\u300c\u6b21\u5143\u7a81\u7834\u8005\u300d\u3002\u5f9e\u73fe\u5728\u8d77\u4e0d\u80fd\u7576\u50ad\u5175\u3001\u4e5f\u4e0d\u80fd\u62db\u52df\u50ad\u5175\uff1b\u81ea\u5df1\u55ae\u4eba\u518d\u6253\u5012\u4e00\u6b21\u5e2d\u7433\uff0c\u624d\u80fd\u518d\u7576\u5225\u4eba\u7684\u50ad\u5175\u3002\u51a5\u738b\u57df\u7684\u7b2c\u4e8c\u6b21\u8f49\u751f\u5df2\u958b\u653e\u3002</span>');
    } else {
      p.sherineDream = false; try { applySherineTheme(); } catch (e) {}
      sys('<span class="font-bold text-slate-200">\u4f60\u518d\u4e00\u6b21\u5012\u5728\u6c89\u6c92\u795e\u6bbf\uff08' + (why || '\u6311\u6230\u5931\u6557') + '\uff09\u3002</span><span class="afk-lore">\u300c\u8f2a\u8ff4\u4e0d\u662f\u7d66\u4f60\u4e00\u6b21\u6b21\u91cd\u4f86\u7684\u3002\u9019\u4e00\u6b21\uff0c\u6211\u628a\u9580\u95dc\u4e0a\u4e86\u3002\u300d</span>'
        + '<span class="text-fuchsia-200">\u5f97\u5230\u5149\u74b0\u300c\u5c01\u5370\u8f2a\u8ff4\u300d\uff1a\u5931\u53bb\u9032\u5165\u5e2d\u7433\u5922\u57df\u93e1\u7684\u8cc7\u683c\uff08\u4ecd\u7136\u53ef\u4ee5\u7576\u50ad\u5175\uff09\u3002\u6c7a\u6230\u5931\u6557\uff0c\u7121\u6cd5\u7b2c\u4e8c\u6b21\u8f49\u751f\u3002</span>');
    }
  };
  var card = function () {
    var p = P(); if (!p || !(p.rebirth >= 1)) return '';
    var r = rec2(p), f = fates(), dream = FB.dreamOn(), st, btn = '';
    if (r && !r.pending) st = r.result === 'win' ? '<span class="text-fuchsia-300">\u6b21\u5143\u7a81\u7834\u8005' + (!soloDone(p) ? '\uff08\u5c1a\u672a\u55ae\u4eba\u8a66\u7149\uff09' : r.solo.result === 'win' ? '\uff08\u55ae\u4eba\u8a66\u7149\u901a\u904e\uff09' : '\uff08\u55ae\u4eba\u8a66\u7149\u5931\u6557\uff09') + '</span>' : '<span class="text-slate-300">\u5c01\u5370\u8f2a\u8ff4</span>';
    else st = canSecond(p) ? '<span class="text-sky-300">\u53ef\u6311\u6230\u4e00\u6b21</span>' : '<span class="text-slate-400">\u4e0d\u5c48\u7684\u547d\u904b ' + f + '\uff0f8' + (firstDone(p) ? '' : '\u3001\u9700\u5148\u5b8c\u6210\u7b2c\u4e00\u6b21\u6c7a\u6230') + '</span>';
    if (!r) { var ok = canSecond(p) && dream; btn = '<button type="button" class="btn py-3 text-base font-bold ' + (ok ? 'bg-fuchsia-950 hover:bg-fuchsia-900 border-fuchsia-500' : 'bg-slate-700 border-slate-600 opacity-60 cursor-not-allowed') + '" ' + (ok ? '' : 'disabled') + ' onclick="afkFinalEnter2()">' + (ok ? '\ud83c\udf0c \u4e8c\u8f49\u6c7a\u6230\uff1a\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77' : (dream ? '\u689d\u4ef6\u672a\u9054\u6210' : '\u9700\u5728\u5e2d\u7433\u5922\u57df\u93e1\u4e2d')) + '</button>'; }
    else if (breaker(p) && !soloDone(p)) btn = '<button type="button" class="btn py-3 text-base font-bold bg-cyan-950 hover:bg-cyan-900 border-cyan-500" onclick="afkFinalSolo()">\ud83d\udde1\ufe0f \u55ae\u4eba\u8a66\u7149\uff1a\u518d\u6b21\u6253\u5012\u5e2d\u7433\uff08\u53ea\u6709\u4e00\u6b21\uff1b\u5e2d\u7433\u65b9\u50b7\u5bb3 \u2212100%\uff09</button>';
    return '<div id="afk-final2-card" class="bg-slate-950/80 border border-fuchsia-800 rounded p-3 text-sm leading-relaxed">'
      + '<div class="font-bold mb-1 text-fuchsia-300">\ud83c\udf0c \u4e8c\u8f49\u6c7a\u6230\uff1a\u6b7b\u4ea1\u5973\u795e \u5e2d\u7433\uff08' + st + '\uff09</div>'
      + '<div class="afk-lore">\u300c\u53c8\u662f\u4f60\u3002\u8f2a\u8ff4\u4e00\u6b21\u9084\u4e0d\u5920\u55ce\uff1f\u300d</div>'
      + (!r ? '<div class="text-amber-300 text-xs font-bold">\u26a0 ' + NEED + '</div><div class="text-xs ' + (readiness(p).ok ? 'text-emerald-300' : 'text-red-300') + '">' + readiness(p).text + '</div>' : '')
      + '<div class="text-slate-200 text-xs">\u5df2\u8f49\u751f\u3001\u7b2c\u4e00\u6b21\u6c7a\u6230\u5df2\u6311\u6230\u904e\u3001\u96c6\u9f4a\u516b\u8077\u696d\u4e0d\u5c48\u7684\u547d\u904b\u624d\u80fd\u9032\u5165\uff1b\u5e2d\u7433\u65b9\u6240\u6709\u50b7\u5bb3 +5%\uff0c\u6bcf\u500b\u89d2\u8272\u4e00\u6b21\u3002\u6253\u5012\uff1d\u300c\u6b21\u5143\u7a81\u7834\u8005\u300d\uff08\u4e0d\u80fd\u7576\u50ad\u5175\u4e5f\u4e0d\u80fd\u62db\u52df\uff0c\u76f4\u5230\u55ae\u4eba\u8a66\u7149\uff1a\u6253\u8d0f\uff1d\u6062\u5fa9\u50ad\u5175\u8eab\u5206\u3001\u6253\u8f38\uff1d\u6c38\u9060\u4e0d\u80fd\u7576\u50ad\u5175\u4f46\u53ef\u4ee5\u62db\u52df\uff09\uff1b\u5931\u6557\uff1d\u300c\u5c01\u5370\u8f2a\u8ff4\u300d\uff08\u5931\u53bb\u5e2d\u7433\u5922\u57df\u93e1\u8cc7\u683c\uff09\u3002\u53ea\u6709\u6c7a\u6230\u52dd\u5229\u624d\u958b\u653e\u51a5\u738b\u57df\u7684\u7b2c\u4e8c\u6b21\u8f49\u751f\u3002</div>' + '<div class="text-cyan-200 text-xs mt-1"><b>\u55ae\u4eba\u8a66\u7149</b>\uff08\u6b21\u5143\u7a81\u7834\u8005\u624d\u80fd\u9032\uff0c\u53ea\u6709\u4e00\u6b21\uff09\uff1a\u4e00\u500b\u4eba\u6c89\u5165\u6b7b\u4ea1\u4e4b\u6d77\u518d\u6253\u5012\u5e2d\u7433\u4e00\u6b21\u3002\u5e2d\u7433\u4e0d\u51fa\u624b\uff0c\u4f46 HP 4 \u5104\u3001AC \u2212100\u3001\u6e1b\u50b7 30\u3001\u9b54\u9632 500\u3001\u56db\u5c6c\u6027\u6297\u6027 400\uff0c20 \u5206\u9418\u5167\u8981\u6253\u5b8c\uff08\u5e73\u5747\u6bcf\u79d2\u7d04 33.3 \u842c\uff09\uff1b\u5979\u6703\u7528\u51dd\u8996\u58d3\u4f4e\u4f60\u7684\u50b7\u5bb3\uff0c\u8840\u91cf\u964d\u5230 75% \u5f8c\u958b\u59cb\u53ec\u559a\u4f7f\u5f92\uff0c\u4f7f\u5f92\u5728\u5834\u6642\u5e2d\u7433\u53d7\u5230\u7684\u50b7\u5bb3\u964d\u4f4e\u3001\u6700\u5f8c\u968e\u6bb5\u9084\u6703\u66ff\u5979\u56de\u8840\u3002\u50ad\u5175\u4e0d\u80fd\u8ddf\uff0c\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u5b88\u885b\u53ef\u4ee5\u5e36\u3002\u6253\u8d0f\uff1d\u6062\u5fa9\u50ad\u5175\u8eab\u5206\uff1b\u6253\u8f38\uff1d\u6c38\u9060\u4e0d\u80fd\u7576\u50ad\u5175\uff0c\u4f46\u53ef\u4ee5\u62db\u52df\u5225\u4eba\u3002\u9032\u5834\u524d\u53ef\u4ee5\u5148\u7528\u4e0b\u65b9\u7684\u300c\u55ae\u4eba\u7df4\u7fd2\u300d\u6e2c\u81ea\u5df1\u6253\u4e0d\u6253\u5f97\u5b8c\u3002</div>' + '</div>' + btn;
  };
  window.afkLineageW = function () { sys('<span class="text-fuchsia-200">\u6b21\u5143\u7684\u88c2\u7e2b\u53e6\u4e00\u982d\u96b1\u7d04\u50b3\u4f86\u5225\u7684\u4e16\u754c\u7684\u8072\u97f3\u2026\u2026\u5929\u5802XXX \u9084\u5728\u5efa\u8a2d\u4e2d\uff0c\u656c\u8acb\u671f\u5f85\u3002</span>'); };

  
  
  var hasFateCount = function (x, id) { return x && x.id === id && (x.cnt == null || (Number.isInteger(x.cnt) && x.cnt >= 1)); };
  var rebirthReason = function (p) {
    if (!p || p.dead || Number(p.rebirth) !== 1) return '\u9700\u8981\u5b58\u6d3b\u4e14\u5df2\u5b8c\u6210\u4e00\u6b21\u8f49\u751f\u7684\u89d2\u8272\u3002';
    if (!breaker(p)) return '\u5fc5\u9808\u6253\u8d0f\u4e8c\u8f49\u6c7a\u6230\uff0c\u5931\u6557\u6216\u5c1a\u672a\u5b8c\u6210\u4e0d\u80fd\u7b2c\u4e8c\u6b21\u8f49\u751f\u3002';
    if (!Number.isFinite(p.lv) || p.lv < 150) return '\u7b2c\u4e8c\u6b21\u8f49\u751f\u9700\u8981 Lv150\u3002';
    if (typeof state !== 'undefined' && (state.riftRun || state._afkFinal || state.antharas || state.prideClimb)) return '\u8acb\u5148\u96e2\u958b\u76ee\u524d\u526f\u672c\uff0c\u518d\u9032\u5165\u51a5\u738b\u57df\u3002';
    var ids = DS.FATE_IDS;
    var MW = window.__afkMatWh, mw = MW && MW.on && MW.on() ? MW : null;   
    if (!Array.isArray(ids) || ids.length !== 8 || new Set(ids).size !== 8 || !Array.isArray(p.inv) || !ids.every(function (id) {
      return p.inv.some(function (x) { return hasFateCount(x, id); }) || (mw && mw.wh(id) > 0);
    })) return '\u516b\u8077\u696d\u7684\u4e0d\u5c48\u7684\u547d\u904b\u4e0d\u9f4a\uff08\u80cc\u5305\uff0b\u5009\u5eab\uff09\u3002';
    return '';
  };
  var oHades = window.enterHades;
  window.enterHades = function () {
    var p = P(); if (!p || !(p.rebirth >= 1)) return oHades.apply(this, arguments);
    if (p.rebirth >= 2) { sys('<span class="text-slate-300">\u4f60\u5df2\u7d93\u8d70\u904e\u5169\u6b21\u8f2a\u8ff4\uff0c\u51a5\u738b\u57df\u4e0d\u518d\u70ba\u4f60\u958b\u9580\u3002</span>'); return; }
    var why = rebirthReason(p);
    if (why) { sys('<span class="text-red-400">' + why + '</span>'); return; }
    var slot = typeof currentSlot !== 'undefined' ? currentSlot : null;
    var go = function () {
      if (P() !== p || (typeof currentSlot !== 'undefined' && currentSlot !== slot)) return;
      doRebirth2();
    };
    var msg = '\u26b0\ufe0f \u7b2c\u4e8c\u6b21\u8f49\u751f\n\n\u6d88\u8017\u516b\u9846\u4e0d\u5c48\u7684\u547d\u904b\u3002\u7b49\u7d1a\u56de\u5230 1\u3001\u7d93\u9a57\u6b78\u96f6\uff08\u4fdd\u7559\u76ee\u524d\u7684\u7b49\u7d1a HP\uff0fMP\uff0c\u5c6c\u6027\u3001\u6280\u80fd\u3001\u88dd\u5099\u3001\u80cc\u5305\u90fd\u4fdd\u7559\uff09\uff0c\u50b3\u9001\u56de\u8aaa\u8a71\u4e4b\u5cf6\u3002\n\u7372\u5f97\uff1a\u9762\u677f\u80fd\u529b\u518d +50\u3001\u7b49\u7d1a\u4e0a\u9650 200\u3002\n\u78ba\u5b9a\u8981\u9032\u5165\u55ce\uff1f';
    if (window.AFK_UI && AFK_UI.confirm) AFK_UI.confirm({ title: '\u26b0\ufe0f \u7b2c\u4e8c\u6b21\u8f49\u751f', message: msg, okText: '\u9032\u5165\u51a5\u738b\u57df', cancelText: '\u53d6\u6d88', danger: true, onOk: go });
    else if (confirm(msg)) go();
  };
  window.unlockHades = window.enterHades;
  function collectWarehouseFates(p) {
    var missing = DS.FATE_IDS.filter(function (id) {
      return !p.inv.some(function (item) { return hasFateCount(item, id); });
    });
    if (!missing.length) return true;

    var mw = window.__afkMatWh;
    if (!mw || !mw.on() || typeof loadWarehouse !== 'function' || typeof whTxnCommit !== 'function') return false;
    var warehouse = loadWarehouse();
    var sources = missing.map(function (id) {
      return warehouse.items.find(function (item) { return item && !item.lock && hasFateCount(item, id); });
    });
    if (sources.some(function (item) { return !item; })) return false;

    
    var snapshot = whTxnSnapshot();
    try {
      for (var i = 0; i < sources.length; i++) {
        var item = sources[i];
        if (item.cnt > 1) item.cnt--;
        else warehouse.items.splice(warehouse.items.indexOf(item), 1);
        gainItem(item.id, 1, true, true);
        if (!p.inv.some(function (entry) { return hasFateCount(entry, item.id); })) {
          whTxnRestore(snapshot);
          return false;
        }
      }
      return whTxnCommit(warehouse, snapshot);
    } catch (e) {
      whTxnRestore(snapshot);
      return false;
    } finally {
      mw.flush();
    }
  }
  var doRebirth2 = function () {
    var p = P(), why = rebirthReason(p);
    if (!why && !collectWarehouseFates(p)) why = '\u5f9e\u5009\u5eab\u53d6\u51fa\u4e0d\u5c48\u7684\u547d\u904b\u5931\u6557\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002';
    if (why) { sys('<span class="text-red-400">' + why + '</span>'); return { ok: false, reason: why }; }
    var ids = DS.FATE_IDS;
    var consumed = new Set();
    ids.forEach(function (id) { var it = p.inv.find(function (x) { return hasFateCount(x, id); }); consumed.add(it); it.cnt = (it.cnt == null ? 1 : it.cnt) - 1; });
    p.inv = p.inv.filter(function (x) { return !consumed.has(x) || x.cnt > 0; });
    var lvNow = p.lv || 1, hpA = 0, mpA = 0, hp1 = 0, mp1 = 0;
    try { calcStats(); hpA = p.mhp; mpA = p.mmp; p.lv = 1; calcStats(); hp1 = p.mhp; mp1 = p.mmp; } catch (e) {}
    p.rebirthHpKeep = (Number(p.rebirthHpKeep) || 0) + Math.max(0, Math.round(hpA - hp1));
    p.rebirthMpKeep = (Number(p.rebirthMpKeep) || 0) + Math.max(0, Math.round(mpA - mp1));
    p.rebirth = 2; p.lv = 1; p.exp = 0;
    try { calcStats(); } catch (e) {}
    p.hp = p.mhp; p.mp = p.mmp;
    sys('<span class="c-sherine font-bold">\u7b2c\u4e8c\u6b21\u8f2a\u8ff4\u5df2\u7562\u3002</span><span class="text-fuchsia-200">\u516b\u9846\u4e0d\u5c48\u7684\u547d\u904b\u5316\u6210\u5149\uff0c\u5d4c\u9032\u4f60\u7684\u9748\u9b42\u2014\u2014\u56de\u5230 Lv1\uff08\u4fdd\u7559 Lv' + lvNow + ' \u7684\u7b49\u7d1a HP\uff0fMP\uff09\uff0c\u9762\u677f\u80fd\u529b\u518d +50\u3001\u7b49\u7d1a\u4e0a\u9650 200\u3002</span>');
    try { setMapSelectors('town_talking'); changeMap(true); } catch (e) {}
    try { updateUI(); renderTabs(true); saveGame(); } catch (e) {}
    return { ok: true };
  };
  
  if (typeof window.renderRiftEntrance === 'function') {
    var oEnt = window.renderRiftEntrance;
    window.renderRiftEntrance = function (container) {
      var r = oEnt.apply(this, arguments);
      try {
        var b = container && container.querySelector('#afk-hades-btn'), p = P();
        if (b && p && p.rebirth >= 1) {
          var r2 = rec2(p);
          b.textContent = p.rebirth >= 2 ? '\u26b0\ufe0f \u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\uff08\u5df2\u5b8c\u6210\u7b2c\u4e8c\u6b21\u8f49\u751f\uff09'
            : '\u26b0\ufe0f \u6642\u7a7a\u88c2\u75d5-\u51a5\u738b\u57df\u30fb\u7b2c\u4e8c\u6b21\u8f49\u751f\uff08\u4e0d\u5c48\u7684\u547d\u904b ' + fates() + '\uff0f8\u3001\u4e8c\u8f49\u6c7a\u6230' + (breaker(p) ? '\u52dd\u5229' : sealedR(p) ? '\u5931\u6557\uff0c\u7121\u6cd5\u4e8c\u8f49' : '\u672a\u5b8c\u6210') + '\u3001\u9700 Lv150\uff09';
        }
      } catch (e) {}
      return r;
    };
  }

  
  var oRe = window.recomputeStats;
  window.recomputeStats = function () {
    var r = oRe.apply(this, arguments);
    try {
      var p = typeof player !== 'undefined' ? player : null;
      if (p && p.rebirth >= 2 && p.d) {
        var d = p.d;
        ['meleeDmg', 'meleeHit', 'rangedDmg', 'rangedHit', 'magicDmg', 'magicHit', 'extraMp', 'resFire', 'resWater', 'resWind', 'resEarth', 'mr', 'er'].forEach(function (k) { d[k] = (Number(d[k]) || 0) + 50; });
        d.ac = (Number(d.ac) || 0) - 50; d.itemSp = (Number(d.itemSp) || 0) + 50;
      }
    } catch (e) {}
    return r;
  };
  var oCap = window.__afkLvCap;
  window.__afkLvCap = function (p) { return (p && p.rebirth >= 2) ? 200 : (oCap ? oCap(p) : 100); };
  if (typeof window.getExpReq === 'function') {
    var oReq = window.getExpReq;
    window.getExpReq = function (lv) { if (lv >= 150 && lv < 200) { var b = oReq(99); return isFinite(b) ? Math.floor(b * (1 + 0.1 * (lv - 99))) : b; } return oReq.apply(this, arguments); };
  }
  if (typeof window.getExpGainMult === 'function') {
    var oGain = window.getExpGainMult;
    window.getExpGainMult = function (lv) { if (lv >= 150 && lv < 200) return 1; return oGain.apply(this, arguments); };
  }

  
  
  var lockCache = {};
  var slotLocked = function (slotN) {
    try {
      var raw = _saveUnwrap(_lzGet('lineage_idle_save_' + slotN)).payload; if (!raw) return false;
      var c = lockCache[slotN]; if (c && c.raw === raw) return c.v;
      var v = locked(JSON.parse(raw).p); lockCache[slotN] = { raw: raw, v: v }; return v;
    } catch (e) { return false; }
  };
  if (typeof window.toggleAlly === 'function') {
    var oToggle = window.toggleAlly;
    window.toggleAlly = function (slotN) {
      var p = P();
      var active = p && (p.allies || []).some(function (a) { return a && String(a._slot) === String(slotN); });
      if (p && !active) {
        if (noHire(p)) { sys('<span class="text-red-400">\u6b21\u5143\u7a81\u7834\u8005\u53ea\u80fd\u9760\u81ea\u5df1\u2014\u2014\u55ae\u4eba\u8a66\u7149\u4e4b\u524d\u4e0d\u80fd\u62db\u52df\u50ad\u5175\u3002</span>'); return; }
        if (slotLocked(slotN)) { sys('<span class="text-red-400">\u5b58\u6a94 ' + slotN + ' \u7684\u89d2\u8272\u662f\u6b21\u5143\u7a81\u7834\u8005\uff0c\u4e0d\u80fd\u7576\u5225\u4eba\u7684\u50ad\u5175\uff08\u55ae\u4eba\u8a66\u7149\u6253\u8d0f\u624d\u884c\uff09\u3002</span>'); return; }
      }
      return oToggle.apply(this, arguments);
    };
  }
  if (typeof window.buildAlly === 'function') {
    var oBuild = window.buildAlly;
    window.buildAlly = function (slotN) { var p = P(); if ((p && noHire(p)) || slotLocked(slotN)) return null; return oBuild.apply(this, arguments); };
  }
  if (typeof window.allyActiveCap === 'function') {
    var oAC = window.allyActiveCap;
    window.allyActiveCap = function () { var p = P(); return p && noHire(p) ? 0 : oAC.apply(this, arguments); };
  }
  
  if (typeof window.toggleSherineDream === 'function') {
    var oDream = window.toggleSherineDream;
    window.toggleSherineDream = function () {
      var p = P();
      if (p && sealedR(p) && !p.sherineDream) { sys('<span class="text-slate-300">\u5c01\u5370\u8f2a\u8ff4\u7684\u5149\u74b0\u9396\u4f4f\u4e86\u5922\u7684\u5165\u53e3\u2014\u2014\u4f60\u518d\u4e5f\u9032\u4e0d\u4e86\u5e2d\u7433\u5922\u57df\u93e1\u3002</span>'); return; }
      return oDream.apply(this, arguments);
    };
  }
  setInterval(function () {
    try {
      var p = P(); if (!p) return;
      if (sealedR(p) && p.sherineDream) { p.sherineDream = false; try { applySherineTheme(); } catch (e) {} }
      if (noHire(p) && (p.allies || []).length) { p.allies = []; sys('<span class="text-fuchsia-200">\u6b21\u5143\u7a81\u7834\u8005\u53ea\u80fd\u9760\u81ea\u5df1\u2014\u2014\u50ad\u5175\u5df2\u5168\u90e8\u89e3\u6563\u3002</span>'); try { calcStats(); updateUI(); } catch (e) {} }
      var r2 = rec2(p); if (r2 && r2.solo && r2.solo.pending && !(typeof state !== 'undefined' && state._afkFinal)) finish('solo', 'lose', '\u4e2d\u9014\u96e2\u958b');
    } catch (e) {}
  }, 1000);

  
  
  
  var LIFE2 = 101;
  if (typeof window.startRespec === 'function' && !window.startRespec.__afkR2) {
    var oStart = window.startRespec;
    window.startRespec = function () {
      var r = oStart.apply(this, arguments);
      try { var p = P(); if (p && p.rebirth >= 2) (0, eval)('if (_respec && !_respec.afkR2) { _respec.pts += ' + LIFE2 + '; _respec.afkR2 = true; }'); } catch (e) {}
      return r;
    };
    window.startRespec.__afkR2 = true;
    try { (0, eval)('startRespec = window.startRespec'); } catch (e) {}
  }
  var fixPts = function () {
    try {
      var p = P(); if (!p || !(p.rebirth >= 2) || p.classicMode || typeof createBase === 'undefined') return;
      var b = createBase[p.cls]; if (!b) return;
      if (!['str', 'dex', 'con', 'int', 'wis', 'cha'].every(function (k) { return (Number(p.base && p.base[k]) || 0) === (Number(b[k]) || 0); })) return;   
      var star = 0; try { star = window.__afkStarRoad ? Number(window.__afkStarRoad.ptsTotal(p)) || 0 : 0; } catch (e) {}
      var want = (Number(b.pts) || 0) + Math.max(0, (p.lv || 1) - 49) + LIFE2 + star;
      var held = ['str', 'dex', 'con', 'int', 'wis', 'cha'].reduce(function (t, k) { return t + (Number(p.alloc && p.alloc[k]) || 0); }, 0) + Math.max(0, Math.floor(Number(p.bonus) || 0));
      if (held < want) {
        var add = want - held; p.bonus = Math.max(0, Math.floor(Number(p.bonus) || 0)) + add;
        sys('<span class="text-amber-300 font-bold">\u9ede\u6578\u6821\u6b63\uff1a\u4e8c\u8f49\u89d2\u8272\u7528\u56de\u61b6\u881f\u71ed\u91cd\u65b0\u914d\u9ede\u6642\uff0c\u5c11\u7b97\u4e86\u7b2c\u4e8c\u8f2a Lv50\uff5e150 \u7684\u5347\u7d1a\u9ede\u6578\u3002\u5df2\u88dc\u56de ' + add + ' \u9ede\u672a\u5206\u914d\u9ede\u6578\uff0c\u8acb\u5230\u80fd\u529b\u5206\u9801\u5206\u914d\u3002</span>');
        try { calcStats(); updateUI(); saveGame(); } catch (e) {}
      }
    } catch (e) {}
  };
  if (typeof window.loadGame === 'function' && !window.loadGame.__afkR2) {
    var oLoad2 = window.loadGame;
    window.loadGame = function () { var r = oLoad2.apply(this, arguments); setTimeout(fixPts, 2000); return r; };
    window.loadGame.__afkR2 = true;
    try { (0, eval)('loadGame = window.loadGame'); } catch (e) {}
  }
  try { if (typeof window.addEventListener === 'function') window.addEventListener('load', function () { setTimeout(fixPts, 5000); }); } catch (e) {}

  window.__afkRebirth2 = { soloDone: soloDone, noHire: noHire, finish: finish, card: card, rec2: rec2, breaker: breaker, locked: locked, sealed: sealedR, canSecond: canSecond, doRebirth2: doRebirth2 };
  console.log('[AFK-rebirth2] \u5df2\u555f\u7528\uff1a\u4e8c\u8f49\u6c7a\u6230\u3001\u6b21\u5143\u7a81\u7834\u8005\uff0f\u5c01\u5370\u8f2a\u8ff4\u3001\u7b2c\u4e8c\u6b21\u8f49\u751f');
})();

}catch(e){try{console.error("[pack] afk-rebirth2.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
