 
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
  if(value.p.classPath&&profile.classSystem!==1)blockers.push({code:'CLASS_SYSTEM',message:'\u76ee\u6a19\u7248\u672c\u6c92\u6709\u65b0\u7248\u8077\u696d\u50b3\u627f\uff0c\u4e0d\u80fd\u5b89\u5168\u4fdd\u7559\u5df2\u56fa\u5b9a\u7684\u6d41\u6d3e\u8207\u5927\u7d55\u3002'});
  if(value.p.sherineMixed&&profile.sherineSystem!==1)blockers.push({code:'SHERINE_SYSTEM',message:'\u76ee\u6a19\u7248\u672c\u4e0d\u652f\u63f4\u5e2d\u7433\u65b0\u820a\u754c\u7d04\uff0c\u4e0d\u80fd\u5b89\u5168\u8f49\u51fa\u3002'});
  if(!Number.isInteger(value.p.lv)||value.p.lv<1||!Number.isFinite(value.p.exp)||value.p.exp<0||!Number.isFinite(value.p.gold)||value.p.gold<0||value.p.gold>Number.MAX_SAFE_INTEGER)blockers.push({code:'PROGRESS_INVALID',message:'\u89d2\u8272\u7b49\u7d1a\u3001\u7d93\u9a57\u6216\u91d1\u5e63\u8cc7\u6599\u7570\u5e38\uff0c\u4e0d\u80fd\u76f4\u63a5\u8f49\u63db\u3002'});
  const maxLevel=Array.isArray(profile.rebirthCaps)?profile.rebirthCaps[Math.min(profile.rebirthCaps.length-1,Math.max(0,Math.floor(Number(value.p.rebirth)||0)))]:profile.maxLevel;
  if(Number(value.p.lv)>maxLevel)blockers.push({code:'LEVEL_CAP',message:'\u89d2\u8272\u7b49\u7d1a\u8d85\u904e\u6b64\u7248\u672c\u53ef\u4fdd\u7559\u7684\u4e0a\u9650\u3002'});
  if(Array.isArray(profile.maps)&&typeof value.ms.current==='string'&&!profile.maps.includes(value.ms.current))(soft?warnings:blockers).push({code:'UNKNOWN_MAP',message:'\u6b64\u7248\u672c\u6c92\u6709\u89d2\u8272\u76ee\u524d\u6240\u5728\u7684\u5730\u5716\uff0c\u8acb\u5148\u5728\u4f86\u6e90\u7248\u672c\u56de\u5230\u5171\u901a\u57ce\u93ae\u518d\u532f\u51fa\u3002'});
  if(Array.isArray(profile.skills)&&Array.isArray(value.p.skills)&&value.p.skills.some(id=>!profile.skills.includes(id)))(soft?warnings:blockers).push({code:'UNKNOWN_SKILL',message:'\u6b64\u7248\u672c\u6c92\u6709\u89d2\u8272\u5df2\u5b78\u6703\u7684\u6280\u80fd\uff0c\u66ab\u6642\u4e0d\u80fd\u5b89\u5168\u8f49\u63db\u3002'});
  const retired=new Set(profile.retiredItems||[]);
  const checkItem=(item,location)=>{
   if(item===null||item===undefined)return;
   if(!record(item)||typeof item.id==='undefined'){blockers.push({code:'ITEM_SHAPE',location,message:'\u7269\u54c1\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002'});return;}
   if(profile.sherineSystem!==1&&/^(\u6f6e\u8a93|\u846c\u661f|\u88c2\u93a7|\u51a5\u5951|\u7834\u66c9|\u93e1\u6f6e|\u661f\u796d|\u5c01\u5922|\u566c\u5f71|\u754c\u7e54|\u7956\u8a93|\u71fc\u5fc3)\u5922?$/.test(item.seteff||'')){blockers.push({code:'SHERINE_SYSTEM',location,message:'\u76ee\u6a19\u7248\u672c\u6c92\u6709\u9019\u4ef6\u5e2d\u7433\u65b0\u7cfb\u7684\u5957\u88dd\u6548\u679c\uff0c\u4e0d\u80fd\u5b89\u5168\u8f49\u51fa\u3002'});return;}
   if(retired.has(item.id)){warnings.push({code:'RETIRED_ITEM',location,message:'\u6b64\u7269\u54c1\u5df2\u505c\u7528\uff0c\u8b80\u6a94\u6642\u5c07\u4fdd\u7559\u539f\u59cb\u7269\u54c1\u8cc7\u6599\u3002'});return;}
   if(soft&&(COLLARS.includes(item.id)||DEAD.includes(item.id))){warnings.push({code:'LEGACY_ITEM',location,message:'\u820a\u5bf5\u7269\u9053\u5177\uff0c\u6703\u63db\u6210\u5bf5\u7269\u6216\u6e05\u9664\u3002'});return;}
   const def=itemDefinition(profile,String(item.id));
   if(!def){(soft?warnings:blockers).push({code:'UNKNOWN_ITEM',location,message:'\u7121\u6cd5\u8fa8\u8b58\u7269\u54c1 '+String(item.id)+'\uff0c\u5df2\u505c\u6b62\u4ee5\u514d\u907a\u5931\u7269\u54c1\u6216\u6548\u679c\uff1b\u8acb\u66f4\u65b0\u7a0b\u5f0f\u8207\u7269\u54c1\u8cc7\u6599\u5f8c\u518d\u8a66\u3002'});return;}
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
  const p=value.p,out={removed:0,collars:0,items:0,skills:0,map:false,capped:0},retired=new Set(profile.retiredItems||[]);
  const box=()=>{if(!record(p.afkPending)||!Array.isArray(p.afkPending.items))p.afkPending={v:1,items:[],skills:[],maps:[]};return p.afkPending;};
  const n=x=>Math.max(1,Math.floor(Number(x.cnt)||1));
  const keep=(item,from,slot)=>{if(!record(item)||item.id===undefined)return true;const id=String(item.id);
   if(DEAD.includes(id)){out.removed+=n(item);return false;}if(COLLARS.includes(id)){out.collars+=n(item);return true;}if(retired.has(item.id))return true;
   const def=itemDefinition(profile,id);if(!def){box().items.push({from,...(slot?{slot}:{}),item});out.items++;return false;}
   if(def.cap!==null&&Number.isFinite(def.cap)&&Number(item.en)>def.cap)out.capped++;return true;};
  p.inv=p.inv.filter(x=>keep(x,'\u80cc\u5305'));
  for(const k of Object.keys(p.eq))if(p.eq[k]&&!keep(p.eq[k],'\u88dd\u5099',k))p.eq[k]=null;
  if(record(value.wh)&&Array.isArray(value.wh.items))value.wh.items=value.wh.items.filter(x=>x&&keep(x,'\u5009\u5eab'));
  if(Array.isArray(profile.skills)&&Array.isArray(p.skills)){const bad=p.skills.filter(id=>!profile.skills.includes(id));if(bad.length){const b=box();b.skills=[...new Set([...(b.skills||[]),...bad])];p.skills=p.skills.filter(id=>profile.skills.includes(id));out.skills=bad.length;}}
  if(Array.isArray(profile.maps)&&typeof value.ms.current==='string'&&!profile.maps.includes(value.ms.current)){const b=box();b.maps=[...new Set([...(b.maps||[]),value.ms.current])];value.ms.current=home;out.map=true;}
  return out;
 }
 function exportRole(input,profile){const d=inspect(input);if(d.kind!=='role')fail('SELECT_ROLE','\u5b8c\u6574\u5099\u4efd\u8acb\u5148\u9084\u539f\u81f3\u5408\u4f75\u7248\uff0c\u518d\u532f\u51fa\u9078\u5b9a\u89d2\u8272\u3002');const a=analyzeCompatibility(d.value,profile);if(!a.ok)fail('INCOMPATIBLE',a.blockers[0].message);return codec.wrap(d.payload);}
 function roleKeys(keys){return Object.keys(keys).filter(k=>/^lineage_idle_save(?:_\d+)?$/.test(k));}
 function encodeRole(value){safeTree(value);validateRole(value);return codec.wrap(JSON.stringify(value));}
 return Object.freeze({decode,inspect,parse,pack,validateRole,itemDefinition,analyzeCompatibility,adaptRole,COLLARS,DEAD,exportRole,roleKeys,SaveError,MAX_TEXT,own,record,encodeRole});
});
