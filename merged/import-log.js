

(function(W){'use strict';
 const KEY='lineage_import_history_v1',MAX=60,EDITION='\u55ae\u6a5fgit\u820a\u7248';
 const dg=s=>{try{return W.LineageIdentityDigest(String(s)).slice(0,24);}catch(e){return '';}};
 const list=raw=>{try{const a=JSON.parse(raw||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x==='object'&&typeof x.id==='string'):[];}catch(e){return [];}};
 const merge=(...all)=>{const m=new Map();for(const x of all.flat())m.set(x.id,x);return [...m.values()].sort((a,b)=>String(a.at).localeCompare(String(b.at))).filter((x,i,a)=>i<10||i>=a.length-(MAX-10));};   
 const roleOf=(k,raw)=>{try{const p=W.LineageSaveBridge.decode(raw).value.p;return {slot:Number(String(k).replace(/\D+/g,''))||1,id:dg(W.LineageIntegrityCore.identity(p)),p};}catch(e){return null;}};
 const rolesOf=keys=>Object.keys(keys).filter(k=>/^lineage_idle_save(?:_\d+)?$/.test(k)).map(k=>roleOf(k,keys[k])).filter(Boolean);
 const arr=x=>Array.isArray(x)?x:[];
 const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
 
 const sum=keys=>{try{return W.LineageIdentityDigest(JSON.stringify(Object.keys(keys).sort().map(k=>[k,keys[k]])));}catch(e){return '';}};
 const edited=src=>{const a=src&&src.audit;return !!(a&&a.sum&&src.keys&&typeof src.keys==='object'&&sum(src.keys)!==a.sum);};
 function audit(keys){
  try{if(typeof W.__afkAcFlushTamper==='function')W.__afkAcFlushTamper();}catch(e){}
  const AC=W.__afkAntiCheat,CK=W.__afkClock,call=(o,f)=>{try{return Number(o[f]())||0;}catch(e){return null;}};
  const tam=a=>arr(a).slice(-30).filter(Array.isArray).map(x=>({at:Number(x[2])||0,kind:String(x[0]),detail:String(x[1]||'')})),web=new Set(list(keys[KEY]).flatMap(x=>arr(x.roles).map(r=>r.id))),shared=new Set();
  const roles=rolesOf(keys).map(({slot,id,p})=>({slot,id,saveId:String(p.soloId||W.LineageIntegrityCore.seed(p)),saveIdDerived:!p.soloId&&W.LineageIntegrityCore.seed(p).length<=9,origin:web.has(id)?'web-import':'solo-new',cls:String(p.cls||''),lv:Number(p.lv)||0,exp:Number(p.exp)||0,gold:Number(p.gold)||0,saveSeq:Number(p._saveSeq)||0,clockSeen:Number(p._clkSeen)||0,
   play:AC&&AC.playInfo?AC.playInfo(p):null,tamper:tam(p.afkAc&&p.afkAc.tam),trace:W.LineageTrace?W.LineageTrace.audit(p):null,items:itemIssues(p,shared).list,
   currency:arr(p.afkCurLog&&p.afkCurLog.an).slice(-60).filter(Array.isArray).map(x=>({at:Number(x[0])||0,kind:String(x[1]),amount:Number(x[2])||0,why:String(x[3]||'')})),
   ledger:Object.entries(p.afkDay&&typeof p.afkDay==='object'?p.afkDay:{}).filter(x=>Array.isArray(x[1])).sort().map(([day,r])=>({day,gold:r[0],diamonds:r[1],exp:r[2],kills:r[3],playSeconds:r[4],lv:r[5]}))}));
  return {v:1,sum:sum(keys),issues:check(keys),roles,account:{playMs:AC&&AC.acct?Number(AC.acct().ms)||0:null,tamper:tam(read('fb5_ac_tamlog_v1'))},
   clock:CK?{seen:call(CK,'seen'),ahead:call(CK,'ahead'),debt:call(CK,'debt')}:null};
 }
 function itemIssues(p,seen){
  
  const cat=(W.LineageCurrentProfile||{}).items||{},known=id=>{const b=String(id).split('~')[0];return !!(items[id]||items[b]||cat[id]||cat[b]);};
  const out={sealed:0,duplicate:0,unknown:0,list:[]},hit=(it,reason)=>{if(out.list.length<50)out.list.push({uid:String(it.uid==null?'':it.uid),id:String(it.id||''),reason});},A=W.LineageItemAudit,items=typeof DB!=='undefined'&&DB.items?DB.items:null;
  for(const it of [...(p.inv||[]),...Object.values(p.eq||{})]){if(!it||typeof it!=='object')continue;
   if(it.uid!==undefined&&it.uid!==null){const u=String(it.uid);if(seen.has(u)){out.duplicate++;hit(it,'duplicate');}seen.add(u);}
   const d=items&&items[it.id];if(items&&!d){if(!known(it.id)){out.unknown++;hit(it,'unknown');}}else if(A&&d){try{if(A.item(it,d).sealed){out.sealed++;hit(it,'unverified');}}catch(e){}}
  }
  return out;
 }
 
 function check(keys){
  const issues=[];let scan=null;try{scan=W.LineageRecovery.scan(keys);}catch(e){}
  if(scan)for(const x of scan.issues)if(!/^(?:UI_|SAVE_WHITESPACE)/.test(x.code)&&!/SESSION|TAB|ACTIVE/.test(x.code))issues.push({code:x.code,slot:Number(String(x.key||'').replace(/\D+/g,''))||undefined});
  const shared=new Set();
  for(const r of rolesOf(keys)){const n=itemIssues(r.p,shared);
   if(n.sealed)issues.push({code:'ITEM_UNVERIFIED',slot:r.slot,count:n.sealed});
   if(n.duplicate)issues.push({code:'ITEM_DUPLICATE',slot:r.slot,count:n.duplicate});
   if(n.unknown)issues.push({code:'ITEM_UNKNOWN',slot:r.slot,count:n.unknown});
   const t=arr(r.p.afkAc&&r.p.afkAc.tam).length,m=arr(r.p.afkCurLog&&r.p.afkCurLog.an).length;
   if(t)issues.push({code:'TAMPER_LOGGED',slot:r.slot,count:t});
   if(m)issues.push({code:'CURRENCY_ANOMALY',slot:r.slot,count:m});
   if(r.p.afkPlay&&r.p.afkPlay.bad)issues.push({code:'PLAYTIME_RESIGNED',slot:r.slot,count:r.p.afkPlay.bad});
  }
  return issues;
 }
 function entry(kind,text,keys,src,noId){
  const at=new Date().toISOString(),a=src&&src.app||{},file=dg(text);
  return {id:dg(at+'|'+file),at,kind,file,from:{edition:String(a.edition||'\u820a\u7248\uff08\u6c92\u6709\u7248\u672c\u6a19\u8a18\uff09').slice(0,60),ver:String(a.ver||'').slice(0,40),exportedAt:String(src&&src.exportedAt||'').slice(0,40)},
   roles:rolesOf(keys).map(({slot,id})=>({slot,id})),issues:check(keys).concat(edited(src)?[{code:'FILE_EDITED'}]:[]).concat(noId?[{code:'ITEM_NO_ID',count:noId}]:[])};
 }
 const history=()=>{try{return list(localStorage.getItem(KEY));}catch(e){return [];}};
 const srcHistory=src=>list(JSON.stringify(src&&src.imports||[]));
 function meta(keys){
  return {app:{edition:EDITION,ver:W.__singleVer||'',site:'single'},roles:rolesOf(keys).map(({slot,id})=>({slot,id})),imports:list(keys[KEY]),audit:audit(keys)};
 }
 W.LineageImportLog=Object.freeze({KEY,EDITION,history,check,meta,
  
  full(pack,keys,text,noId){return JSON.stringify(merge(list(pack.keys[KEY]),srcHistory(pack),history(),[entry('full',text,keys,pack,noId)]));},
  
  role(doc,slot,raw,text){const keys={['lineage_idle_save_'+slot]:raw};try{localStorage.setItem(KEY,JSON.stringify(merge(srcHistory(doc.meta),history(),[entry('role',text,keys,doc.meta)])));return true;}catch(e){console.warn('[import-log] \u6c92\u6709\u8a18\u4e0b\u9019\u6b21\u532f\u5165',e);return false;}}
 });
})(window);
