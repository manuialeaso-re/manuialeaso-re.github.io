 
;try{ 
(function(root){
  'use strict';
  const site=new URL('./',root.document?.baseURI||root.registration?.scope||root.location.href);
  function base(value) {
    if (!value) return '';
    const url=new URL(value,site);
    if (!['https:','http:'].includes(url.protocol)||url.username||url.password||url.search||url.hash) throw Error('\u90e8\u7f72\u7db2\u5740\u683c\u5f0f\u932f\u8aa4');
    return url.href.replace(/\/+$/,'');
  }
  const mediaBase=base(root.LINEAGE_MEDIA_BASE), remote=mediaBase?new URL(mediaBase+'/'):site;
  const localServer=!!root.LINEAGE_LOCAL_SERVER;
  const data=root.LineageMediaPaths, locals=new Set(data.local), sets=new Map();
  const native=/^(?:assets|public|art-fix|art-v3|brace-art|guardring-art)\//;
  
  const refreshed=new Set(["\u5361\u9b6f\u5854", "\u571f\u7cbe\u9748\u738b", "\u5730\u4e4b\u7259", "\u5730\u9748\u4e4b\u4e3b", "\u5922\u5e7b\u4e4b\u5cf6\u5730\u7cbe\u9748\u738b", "\u5922\u5e7b\u4e4b\u5cf6\u5927\u9b3c\u706b", "\u5922\u5e7b\u4e4b\u5cf6\u6c34\u7cbe\u9748\u738b", "\u5922\u5e7b\u4e4b\u5cf6\u706b\u708e\u86cb", "\u5922\u5e7b\u4e4b\u5cf6\u706b\u7cbe\u9748\u738b", "\u5922\u5e7b\u4e4b\u5cf6\u9583\u96fb\u7403", "\u5922\u5e7b\u4e4b\u5cf6\u98a8\u7cbe\u9748\u738b", "\u5922\u5e7b\u4e4b\u5cf6\u9b3c\u706b", "\u6050\u6016\u7684\u706b\u708e\u86cb", "\u6c34\u4e4b\u7259", "\u6c34\u7cbe\u9748\u738b", "\u6c61\u67d3\u7684\u5730\u7cbe\u9748", "\u6df1\u6df5\u5730\u9748", "\u6df1\u6df5\u6c34\u9748", "\u6df1\u6df5\u706b\u9748", "\u6df1\u6df5\u98a8\u9748", "\u706b\u4e4b\u7259", "\u706b\u708e\u86cb", "\u706b\u7130\u4e4b\u9748\u9b42(\u7d05)", "\u706b\u7130\u4e4b\u9748\u9b42(\u85cd)", "\u706b\u7cbe\u9748\u738b", "\u7d05\u9b3c\u9b42", "\u8c61\u7259\u5854\u9583\u96fb\u7403", "\u98a8\u4e4b\u7259", "\u98a8\u7cbe\u9748\u738b", "\u98a8\u9748\u4e4b\u4e3b", "\u9b3c\u9b42"]);
  const refreshed1129=new Set(["\u5e95\u6bd4\u65af \u65af\u82ac\u514b\u65af", "\u706b\u8725\u8734", "\u706b\u7130\u6230\u58eb", "\u907a\u5fd8\u4e4b\u5cf6\u5361\u53f8\u7279\u738b", "\u6c34\u9748\u4e4b\u4e3b", "\u5e0c\u723e\u9edb\u65af"]);
  const refreshed1130=new Set(["\u5e95\u6bd4\u65af \u5df4\u65af", "\u5e95\u6bd4\u65af \u66fc\u9640\u7f85\u8349", "\u5e95\u6bd4\u65af \u8056\u7532\u87f2", "\u9ad8\u7b49\u8725\u8734\u4eba", "\u5730\u7344\u675f\u7e1b\u72ac"]);   
  
  const saint1129=/^assets\/morphanim\/(?:\u767d\u7f8a|\u91d1\u725b|\u96d9\u5b50|\u5de8\u87f9|\u7345\u5b50|\u8655\u5973|\u5929\u79e4|\u5929\u880d|\u6469\u7faf|\u6c34\u74f6|\u96d9\u9b5a)\u5ea7\u8056\u8863\u30fb\u795e[2F]?\/idle(?:_s)?_(?:[1-9]|1[0-3])\.png$/;
  function stamp(key){if(saint1129.test(key))return '?v=s1129';const m=/^assets\/anim\/([^/]+)\/d[0-7]\/walk_\d+\.(?:png|webp)$/.exec(key);if(!m)return '';if(refreshed1130.has(m[1]))return '?v=w1130';if(refreshed1129.has(m[1]))return '?v=w1129';return refreshed.has(m[1])&&key.endsWith('.png')?'?v=w1128b':'';}
  function has(key, dirs=data.dirs) {
    const pos=key.lastIndexOf('/'), dir=pos<0?'':key.slice(0,pos);
    if (!dirs||!Object.hasOwn(dirs,dir)) return false;
    const id=dirs[dir];
    let files=sets.get(id);
    if (!files) {files=new Set(data.sets[id].split('\n'));sets.set(id,files);}
    return files.has(key.slice(pos+1));
  }
  function localAlias(key){return data.convertedLocal&&has(key,data.convertedLocal);}
  function webpAlias(key){
    if(!data.allRasterIsWebp)return data.webp&&has(key,data.webp);
    return /\.(?:png|jpe?g|gif)$/i.test(key) && !/^dimension-map\/terrain\/m\d+\/p\d+\.png$/.test(key);
  }
  function keyFor(key) {
    if (locals.has(key)||localAlias(key)) return null;
    let found=key;
    if (!has(key)) {
      if (!native.test(key)||!/\.(?:png|webp)$/i.test(key)) return null;
      const stem=key.replace(/\.[^.]+$/,'');
      found=[stem+'.png',stem+'.webp',...(/^assets\/area\/1920x1080\//.test(key)?[stem+'.jpg']:[])].find(candidate=>has(candidate));
      if (!found) return null;
    }
    return physical(webpAlias(found)?found+'.webp':data.actual[found]||found);
  }
  
  let aliasMap=null;
  function physical(key){
    if(!data.alias)return key;
    if(!aliasMap){aliasMap=new Map();for(const row of data.alias){const list=row.split('\n');for(let i=1;i<list.length;i++)aliasMap.set(list[i],list[0]);}}
    return aliasMap.get(key)||key;
  }
  function underneath(url,dir) {
    if (url.origin!==dir.origin||!url.pathname.startsWith(dir.pathname)) return null;
    try {return decodeURIComponent(url.pathname.slice(dir.pathname.length));} catch {return null;}
  }
  
  const routeMemo=new Map();
  function route(value,relativeTo=site) {
    if (value instanceof URL)value=value.href;
    if (typeof value!=='string'||!value||/^(?:data:|blob:|#)/i.test(value)) return null;
    const mk=(relativeTo===site?'':String(relativeTo)+'\n')+value;
    if(routeMemo.has(mk)){const r=routeMemo.get(mk);return r?{url:r.url,key:r.key,crossOrigin:r.crossOrigin}:null;}
    const res=route0(value,relativeTo);
    if(routeMemo.size>6000)routeMemo.clear();
    routeMemo.set(mk,res);
    return res?{url:res.url,key:res.key,crossOrigin:res.crossOrigin}:null;
  }
  
  
  const revertMap=root.LineageArtRevert;
  const TREE=/^assets\/(anim|classanim|morphanim)\/([^/]+?(?:\/\d+)?)\/(.+)$/, FRAME=/^(d[0-7]\/)?([A-Za-z0-9_]+?_)(\d+)\.(png|webp)$/;
  function localHas(k){
    const m=TREE.exec(k), list=m&&revertMap.local&&revertMap.local[m[1]+'/'+m[2]];
    if(!list)return false;
    const f=FRAME.exec(m[3]);if(!f)return false;
    const c=list[(f[1]?'d/':'')+f[2]+'.'+f[4]];
    return c!==undefined&&+f[3]<c;
  }
  function avail(k){return !!keyFor(k)||localHas(k);}
  const WP=['sword1','sword2','blunt','spear','dagger','unarmed','bow','wand','claw','dual','chainsword','gauntlet','dblunt','qigu'];
  const PFX=/^(?:main_)?(?:([a-z0-9]+)_)??(attack|idle|walk|hurt|death|skill|cast|run|rebirth|spawn|morph)((?:_[a-z]{1,2})?)_$/;
  function pfxCands(pf,cls){
    const out=[pf], m=PFX.exec(pf);
    const hint=cls?(/spear/.test(cls)?'spear':/swordshield|holy/.test(cls)?'sword1':/berserker/.test(cls)?'sword2':/spell/.test(cls)?'wand':/dark/.test(cls)?'dual':null):null;
    const ws=cls?[...new Set([m&&m[1],hint,...WP].filter(Boolean))]:[];
    const acts=[];
    if(m){const a=m[2],s=m[3]||'',alt=(a==='skill'||a==='cast')?'attack':a==='death'?'hurt':'idle';
      for(const x of [a,alt,'idle'])acts.push(x+s+'_');}
    else acts.push('idle_');
    for(const a of acts){out.push(a);for(const w of ws)out.push(w+'_'+a);}
    return [...new Set(out)];
  }
  const fcMemo=new Map(), partial=new Set(revertMap&&revertMap.partial||[]);
  function frameAt(pre,i,e1){for(const e of [e1,e1==='png'?'webp':'png'])if(avail(pre+i+'.'+e))return pre+i+'.'+e;return null;}
  function frameCount(pre){if(fcMemo.has(pre))return fcMemo.get(pre);let i=1;while(i<128&&frameAt(pre,i,'webp'))i++;fcMemo.set(pre,i);return i;}
  function seek(dir,d,pf,num,ext,cls){
    for(const p of pfxCands(pf,cls))for(const c of [d?d+p:'',p,'d0/'+p,'d4/'+p]){
      if(!c)continue;
      const hit=frameAt(dir+c,num,ext);if(hit)return hit;
      if(frameAt(dir+c,0,ext)){const cnt=frameCount(dir+c);return frameAt(dir+c,+num%cnt,ext);}
    }
    return null;
  }
  function fallbackDirs(t,n){
    const out=[],b=n.replace(/^(\u795e\u8a71|\u5929\u4e0a|\u6642\u7a7a|\u8f2a\u8ff4)\u30fb/,''),core=b.replace(/(d[3-7]|[2F])$/,'');
    for(const x of [n.replace(/(d[3-7]|[2F])$/,''),n.replace(/(d[3-7]|[2F])$/,'')+'2',b,core,core+'2',core+'F'])if(x&&x!==n)out.push(x);
    const mp=revertMap.dirs[t==='anim'?core:t+':'+core]||revertMap.dirs[t==='anim'?n:t+':'+n];if(mp)out.push(mp);
    if(t==='morphanim')out.push('\u6b7b\u4ea1\u9a0e\u58eb2');
    return [...new Set(out)];
  }
  function revert(key){
    if(!revertMap)return key;
    const stem=key.replace(/\.(png|webp|jpg)$/,'');
    if(Object.hasOwn(revertMap.files,stem))return revertMap.files[stem];
    const m=TREE.exec(key);
    if(!m)return key;
    const t=m[1],n=m[2],rest=m[3];
    let to=revertMap.dirs[t==='anim'?n:t+':'+n];
    if(!to&&avail(key))return key;
    if(!to&&n.includes('\uff20')){const b=n.split('\uff20')[0];to=revertMap.dirs[b]||b;}
    if(/\.sheet\./.test(rest))return key;
    const f=FRAME.exec(rest);
    if(!f)return to?'assets/'+t+'/'+to+'/'+rest:key;
    const [,d,pf,num,ext]=f, cls=t==='classanim'?n:null;
    if(!to&&!partial.has(t+'/'+n)&&frameAt('assets/'+t+'/'+n+'/'+(d||'')+pf,0,ext))return key;
    for(const dn of [to||n,...fallbackDirs(t,n)]){const hit=seek('assets/'+t+'/'+dn+'/',d,pf,num,ext,cls);if(hit)return hit;}
    return to?'assets/'+t+'/'+to+'/'+rest:key;
  }
  function route0(value,relativeTo) {
    let u;
    try {u=new URL(value,relativeTo);} catch {return null;}
    const raw=underneath(u,site) ?? (u.origin===site.origin?underneath(u,new URL('/',site)):null);
    if (!raw) return null;
    const input=revert(raw);
    const inSite=localAlias(input);
    const key=inSite?input+'.webp':keyFor(input);
    if (!key) {
      if (input===raw) return null;
      const local=new URL(input.split('/').map(encodeURIComponent).join('/'),site);
      local.search=u.search;local.hash=u.hash;
      return {url:local.href,key:input,crossOrigin:false};
    }
    const target=new URL(key.split('/').map(encodeURIComponent).join('/'),inSite?site:remote);
    target.search=u.search||stamp(key);target.hash=u.hash;
    return {url:target.href,key,crossOrigin:target.origin!==site.origin};
  }
  function resolve(value,relativeTo) {
    const r=route(value,relativeTo);return r?r.url:value;
  }
  function remoteKey(value) {
    let url;try{url=new URL(value,site);}catch{return null;}
    const key=underneath(url,remote);
    if (!key) return null;
    const original=key.endsWith('.webp')?key.slice(0,-5):null;
    return has(key)||original&&has(original)&&webpAlias(original)||Object.values(data.actual).includes(key)?key:null;
  }
  root.LineageMedia=Object.freeze({route,resolve,keyFor,remoteKey,site:site.href,mediaBase,active:!!mediaBase||!localServer});
  const traveler=base(root.LINEAGE_TRAVELER_BASE)||'';
  const serviceBase='';
  root.LineageSite=Object.freeze({localServer,traveler,sync:serviceBase+'/sync',
    rooms:base(root.LINEAGE_ROOMS_BASE)||serviceBase+'/rooms',roomsEnabled:root.LINEAGE_ROOMS_ENABLED===true});
})(self);

}catch(e){try{console.error("[pack] merged/media-router.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(){
  'use strict';
  const media=LineageMedia, config=LineageMediaPaths;
  const marker='[data-lm-src],[data-lm-href],[data-lm-poster]';
  const srcNames=['src','href','poster'];
  const nativeSet=Element.prototype.setAttribute;
  const remoteOrigin=media.mediaBase&&new URL(media.mediaBase).origin!==location.origin;
  function isRemote(value) {
    return remoteOrigin&&String(value).startsWith(media.mediaBase+'/')&&media.remoteKey(value);
  }
  function assign(el,name,value) {
    const target=media.active?media.route(value,document.baseURI):null;
    if ((target?.crossOrigin||isRemote(value)) && ('crossOrigin' in el)) el.crossOrigin='anonymous';
    nativeSet.call(el,name,target?target.url:value);
  }
  function hydrate(el) {
    for (const name of srcNames) {
      const value=el.getAttribute('data-lm-'+name);
      if (value===null) continue;
      el.removeAttribute('data-lm-'+name);
      assign(el,name,value);
    }
  }
  for (const [key,value] of Object.entries(config.css)) {
    const url=media.resolve(value);
    document.documentElement.style.setProperty(key,'url('+JSON.stringify(new URL(url,document.baseURI).href)+')');
  }
  
  const observer=new MutationObserver(records=>{
    for(const record of records) for(const node of record.addedNodes) {
      if(node.nodeType!==1)continue;
      if(node.matches(marker))hydrate(node);
      node.querySelectorAll(marker).forEach(hydrate);
    }
  });
  observer.observe(document.documentElement,{childList:true,subtree:true});
  function finish() {document.querySelectorAll(marker).forEach(hydrate);observer.disconnect();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',finish,{once:true});else finish();
  if(!media.active)return;
  const material=/assets\/|art-fix\/|art-v3\/|brace-art\/|guardring-art\/|public\/|dimension-map\/terrain\//;
  function css(text) {
    if(typeof text!=='string'||!material.test(text))return text;
    return text.replace(/url\(\s*(?:(["'])(.*?)\1|([^)"']+))\s*\)/gi,(raw,quote,a,b)=>{
      const target=media.route((a??b).trim(),document.baseURI);
      return target?'url('+JSON.stringify(target.url)+')':raw;
    });
  }
  function property(proto,name,transform,owner=proto) {
    const desc=Object.getOwnPropertyDescriptor(owner,name);
    if(!desc?.set||!desc.configurable)return;
    Object.defineProperty(proto,name,{...desc,set(value){desc.set.call(this,transform.call(this,value));}});
  }
  function source(value) {
    const target=media.route(value,document.baseURI);
    if((target?.crossOrigin||isRemote(value))&&'crossOrigin' in this&&this.crossOrigin!=='anonymous')this.crossOrigin='anonymous';
    return target?target.url:value;
  }
  property(HTMLImageElement.prototype,'src',source);
  property(HTMLMediaElement.prototype,'src',source);
  property(HTMLSourceElement.prototype,'src',source);
  property(HTMLVideoElement.prototype,'poster',source);
  const AudioOriginal=window.Audio;
  if(AudioOriginal)window.Audio=new Proxy(AudioOriginal,{construct(type,args){
    const el=new type();
    if(args.length)el.src=args[0];
    return el;
  },apply(type,that,args){const el=new type();if(args.length)el.src=args[0];return el;}});
  function mediaElement(el,name){
    return (name==='src'&&(el instanceof HTMLImageElement||el instanceof HTMLMediaElement||el instanceof HTMLSourceElement))||
      (name==='poster'&&el instanceof HTMLVideoElement)||(name==='href'&&(el.localName==='image'||el.localName==='link'));
  }
  Element.prototype.setAttribute=function(name,value){
    const key=String(name).toLowerCase();
    if(mediaElement(this,key)){assign(this,key,value);return;}
    return nativeSet.call(this,name,key==='style'?css(value):value);
  };
  const styles=CSSStyleDeclaration.prototype;
  const imageStyles=new Set(['background','backgroundImage','mask','maskImage','webkitMaskImage','borderImage','borderImageSource','listStyle','listStyleImage','content','cursor','cssText']);
  
  const inlineStyles=new WeakMap();
  for(const proto of [HTMLElement.prototype,SVGElement.prototype]){
    const descriptor=Object.getOwnPropertyDescriptor(proto,'style');
    if(!descriptor?.get||!descriptor.configurable)continue;
    Object.defineProperty(proto,'style',{...descriptor,get(){
      const original=descriptor.get.call(this);
      if(!inlineStyles.has(original)){
        const methods=new Map();
        inlineStyles.set(original,new Proxy(original,{
          get(target,key){
            const value=Reflect.get(target,key,target);
            if(typeof value!=='function')return value;
            if(!methods.has(value))methods.set(value,value.bind(target));
            return methods.get(value);
          },
          set(target,key,value){return Reflect.set(target,key,imageStyles.has(key)?css(value):value,target);}
        }));
      }
      return inlineStyles.get(original);
    },set(value){if(descriptor.set)descriptor.set.call(this,css(value));else descriptor.get.call(this).cssText=css(value);}});
  }
  const set=styles.setProperty;
  styles.setProperty=function(name,value,priority){return set.call(this,name,css(value),priority);};
  property(HTMLStyleElement.prototype,'textContent',css,Node.prototype);
  const html=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  function markup(value) {
    if(typeof value!=='string'||!material.test(value)||!/<(?:img|audio|video|source|image|link|style)\b|style\s*=/i.test(value))return value;
    const inert=document.createElement('template');
    html.set.call(inert,value);
    for(const el of inert.content.querySelectorAll('img[src],audio[src],video[src],source[src],video[poster],image[href],link[href],[style],style')) {
      for(const key of srcNames)if(el.hasAttribute(key)&&mediaElement(el,key))assign(el,key,el.getAttribute(key));
      if(el.hasAttribute('style'))nativeSet.call(el,'style',css(el.getAttribute('style')));
      if(el.localName==='style')el.textContent=css(el.textContent);
    }
    return html.get.call(inert);
  }
  property(Element.prototype,'innerHTML',markup);
  const adjacent=Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML=function(pos,value){return adjacent.call(this,pos,markup(value));};
  const originalFetch=window.fetch.bind(window);
  window.fetch=function(input,init){
    const request=input instanceof Request?input:null;
    const method=(init?.method||request?.method||'GET').toUpperCase();
    if(!['GET','HEAD'].includes(method))return originalFetch(input,init);
    const target=media.route(request?request.url:String(input),document.baseURI);
    if(!target)return originalFetch(input,init);
    const opts=request?new Request(request,init):init||{};
    const options=request?{method:opts.method,headers:opts.headers,signal:opts.signal,cache:opts.cache,redirect:opts.redirect,integrity:opts.integrity}:opts;
    return originalFetch(target.url,{...options,...(target.crossOrigin?{mode:'cors',credentials:'omit'}:{})});
  };
})();

}catch(e){try{console.error("[pack] merged/media-dom.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function (root) {
  'use strict';
  function shortId(value) {
    const text=String(value);
    return encodeURIComponent(JSON.stringify(text).slice(1,-1)).length<=40 ? text : root.LineageIdentityDigest(text).slice(0,40);
  }
  function summary(bundle, singleRole) {
    const bridge=root.LineageSaveBridge, keys=bundle?.keys || {};
    const chars=[], seen=new Set(), duplicates=new Set(), high=new Set();
    const slots=new Set(), allyCopies=new Map(), shared=new Map();
    const ac={quarantine:0,sealed:0,tam:0};
    function item(it) {
      if (!it || typeof it!=='object') return;
      const def=typeof DB!=='undefined' && DB.items[it.id] || (root.LineageCurrentProfile && bridge.itemDefinition(root.LineageCurrentProfile,String(it.id)));
      const flags=root.LineageItemAudit.item(it,def);
      if(flags.sealed) ac.sealed++;
      if(it.uid==null || it.uid==='') return;
      const id=shortId(it.uid);
      if(seen.has(id) && duplicates.size<20) duplicates.add(id);
      seen.add(id);
      if(flags.high && high.size<100) high.add(id);
    }
    function equipment(actor) {
      Object.values(actor?.eq||{}).forEach(item);
      const mio=actor?.afkMio;
      for(const [slot,rank] of Object.entries(mio?.cards||{}))
        if(Number(rank)>=6 && !root.LineageItemAudit.validStamp(mio.acg?.[slot])) ac.sealed++;
    }
    function role(data,slot) {
      const p=data?.p;
      if(!p?.cls) return;
      const id=shortId(String(p.enSeed??('slot-'+slot))+':'+p.cls);
      chars.push({id,play:Number(p.afkPlay?.ms)||0,lv:Number(p.lv)||0});
      ac.quarantine+=Array.isArray(p.afkAc?.q)?p.afkAc.q.length:0;
      ac.tam+=Array.isArray(p.afkAc?.tam)?p.afkAc.tam.length:0;   
      (p.inv||[]).forEach(item);
      equipment(p);
      if(singleRole) return;
      for(const ally of p.allies||[]) {
        if(!ally) continue;
        if(ally._slot==null) equipment(ally);
        else allyCopies.set(String(ally._slot),ally);
      }
      const suffix=p.classicMode?'_classic':'';
      if(data.wh?.items) shared.set('lineage_idle_warehouse'+suffix,data.wh);
      if(Array.isArray(data.pets)) shared.set('fb5_pet_roster'+suffix,data.pets);
    }
    function decoded(raw,key) {
      try {return bridge.decode(raw).value;}
      catch {root.GiranDiagnostics?.record('\u5b58\u6a94\u6458\u8981','\u7121\u6cd5\u8b80\u53d6 '+key);return null;}
    }
    if(singleRole) role(singleRole,'guest');
    else {
      for(const key of bridge.roleKeys(keys)) {
        if(key==='lineage_idle_save' && keys.lineage_idle_save_1) continue;
        const slot=key.split('_')[3]||'1', data=decoded(keys[key],key);
        if(data?.p) {slots.add(slot);role(data,slot);}
      }
      for(const [slot,ally] of allyCopies) if(!slots.has(slot)) equipment(ally);
      for(const key of Object.keys(keys)) {
        if(!/^(?:lineage_idle_warehouse|fb5_pet_roster)(?:_classic|_tradonly|_trad)?$/.test(key)) continue;
        const data=decoded(keys[key],key);
        if(data) shared.set(key,data);
      }
      for(const [key,data] of shared) {
        if(key.startsWith('fb5_pet_roster') && Array.isArray(data)) data.forEach(equipment);
        else if(Array.isArray(data.items)) data.items.forEach(item);
      }
    }
    const value={v:1,chars:chars.slice(0,32),dup:[...duplicates],uids:[...high],ac};
    const encode=()=>encodeURIComponent(JSON.stringify(value));
    let header=encode();
    while(header.length>6000 && (value.uids.length||value.dup.length)) {
      (value.uids.length?value.uids:value.dup).pop();
      header=encode();
    }
    return header;
  }
  root.LineageSaveSummary=Object.freeze({bundle:pack=>summary(pack,null),role:data=>summary(null,data)});
})(window);

}catch(e){try{console.error("[pack] merged/save-summary.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
