 
;try{ 
(function(r,f){if(typeof module==='object'&&module.exports)module.exports=f(require('./save-bridge'),require('./legacy-codec'),require('./class-core')(require('./class-catalog')));else r.LineageIntegrityCore=f(r.LineageSaveBridge,r.LineageLegacyCodec,()=>r.LineageClassCore);})(typeof globalThis!=='undefined'?globalThis:this,function(B,codec,classCore){
 'use strict';
 const C=()=>typeof classCore==='function'?classCore():classCore,copy=x=>JSON.parse(JSON.stringify(x)),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),dict=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
 const V='lineage_character_souls_v1',S='afk_evo_used_v1';
 function fail(message){throw Error(message);}
 function fresh(){return {schema:1,revision:0,seen:{},sealed:{},spent:{},paths:{},retired:{},vaultRevision:0};}
 function valid(l){return l&&l.schema===1&&Number.isSafeInteger(l.revision)&&l.revision>=0&&['seen','sealed','spent','paths','retired'].every(k=>dict(l[k]))&&Number.isSafeInteger(l.vaultRevision)&&l.vaultRevision>=0;}
 function seed(p){return String(p.enSeed||('es'+codec.seedHash((p.name||'')+'|'+p.cls+'|lz').toString(36)));}
 function identity(p){return seed(p)+'|'+(p.classicMode?'classic':'normal');}
 
 function dupIds(keys){const n={},d=new Set();for(const k of B.roleKeys(keys)){try{const p=B.validateRole(B.decode(keys[k]).value).p,id=identity(p);if(n[id])d.add(id);n[id]=1;}catch(e){}}return d;}
 function roles(keys,tolerateInvalid=false,allowDup=null){const out={};for(const k of B.roleKeys(keys)){let p;try{p=B.validateRole(B.decode(keys[k]).value).p;if(!C().valid(p))fail('\u8077\u696d\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49');}catch(e){if(tolerateInvalid)continue;throw e;}const id=identity(p);if(own(out,id)){if(allowDup===true||allowDup&&allowDup.has(id))continue;fail('\u767c\u73fe\u91cd\u8907\u89d2\u8272\u8eab\u5206\uff0c\u8acb\u5148\u4fdd\u7559\u5099\u4efd\u4e26\u6aa2\u67e5');}Object.defineProperty(out,id,{value:{key:k,p},enumerable:true});}return out;}
 
 function saveSeq(p){const n=Number(p&&p._saveSeq);return Number.isSafeInteger(n)&&n>0?n:0;}
 function path(p){return p.classPath?{route:p.classPath.route,stage:p.classPath.stage,ultimates:copy(p.classPath.ultimates||{})}:null;}
 
 function pathCheck(old,p,advance){const n=path(p);if(!old)return;if(!n&&p&&p.awkFrom)return;if(!n||n.route!==old.route||n.stage<old.stage)fail('\u4e0d\u80fd\u7528\u820a\u5b58\u6a94\u56de\u9000\u6216\u66f4\u63db\u6c38\u4e45\u8077\u696d\u8def\u7dda\uff08\u89d2\u8272\uff1a'+(p.name||'?')+'\uff09');for(const [k,v] of Object.entries(old.ultimates))if(n.ultimates[k]!==v)fail('\u4e0d\u80fd\u7528\u820a\u5b58\u6a94\u66f4\u63db\u5df2\u9078\u5b9a\u7684\u5927\u7d55');if(!advance&&(n.stage!==old.stage||Object.keys(n.ultimates).length!==Object.keys(old.ultimates).length))fail('\u8077\u696d\u9032\u968e\u8207\u5927\u7d55\u5fc5\u9808\u7531\u5c0e\u5e2b\u5b8c\u6210');}
 function vault(keys){if(!own(keys,V))return C().freshVault();const v=B.parse(keys[V]);if(!C().validVault(v))fail('\u9b42\u9b44\u7c3f\u7570\u5e38\uff0c\u672a\u91cd\u5efa\u6216\u522a\u9664\u539f\u8cc7\u6599');return v;}
 function absorb(l,keys,{advance=false,tolerateInvalid=false,allowDup=null}={}){
  if(!valid(l))fail('\u672c\u6a5f\u4fdd\u8b77\u5e33\u672c\u7570\u5e38\uff0c\u8acb\u4fdd\u7559\u8cc7\u6599');const out=copy(l),rs=roles(keys,tolerateInvalid,allowDup);let v,used=[];
  
  
  try{v=vault(keys);}catch(e){if(!tolerateInvalid)throw e;}
  try{used=own(keys,S)?B.parse(keys[S]):[];if(!Array.isArray(used)||used.some(x=>typeof x!=='string'))fail('\u820a\u5236\u9b42\u9b44\u6d88\u8017\u7d00\u9304\u7570\u5e38');}catch(e){if(!tolerateInvalid)throw e;used=[];}
  for(const k of ['seen','sealed','spent','paths','retired'])Object.setPrototypeOf(out[k],null);
  for(const [id,{p}] of Object.entries(rs)){if(own(l.sealed,id)||own(l.retired,seed(p)))fail('\u5099\u4efd\u542b\u5df2\u5c01\u9b42\u6216\u5df2\u6d88\u8017\u7684\u89d2\u8272\uff0c\u4e0d\u80fd\u6062\u5fa9\u6210\u53ef\u4f7f\u7528\u89d2\u8272');if(!C().valid(p))fail('\u8077\u696d\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49');pathCheck(l.paths[id],p,advance);out.seen[id]=true;{const q=saveSeq(p);if(q>0){if(!dict(out.seq))out.seq=Object.create(null);if(!(Number(out.seq[id])>=q))out.seq[id]=q;}}if(path(p))out.paths[id]=path(p);else if(p.awkFrom)delete out.paths[id];}
  if(v){
  for(const [id,sid] of Object.entries(l.sealed))if(v.sealed[id]!==sid)fail('\u9084\u539f\u6703\u56de\u9000\u5c01\u9b42\u7d00\u9304\uff0c\u5df2\u505c\u6b62');
  for(const [sid,receipt] of Object.entries(l.spent))if(!own(v.spent,sid)||JSON.stringify(v.spent[sid])!==JSON.stringify(receipt))fail('\u9084\u539f\u6703\u56de\u9000\u9b42\u9b44\u6d88\u8017\u7d00\u9304\uff0c\u5df2\u505c\u6b62');
  if(v.revision<l.vaultRevision)fail('\u9b42\u9b44\u7c3f\u7248\u672c\u843d\u5f8c\uff0c\u4e0d\u80fd\u56de\u9000');
  for(const s of v.souls)if(own(l.spent,s.id))fail('\u9b42\u9b44\u5df2\u6d88\u8017\uff0c\u4e0d\u80fd\u91cd\u8907\u4f7f\u7528');
  for(const [id,sid] of Object.entries(v.sealed)){out.sealed[id]=sid;if(own(rs,id))fail('\u540c\u4e00\u89d2\u8272\u4e0d\u80fd\u540c\u6642\u5b58\u5728\u65bc\u5b58\u6a94\u8207\u9b42\u9b44\u7c3f');}
  Object.assign(out.spent,v.spent);out.vaultRevision=v.revision;
  }
  for(const x of used)out.retired[x]=true;
  for(const {p} of Object.values(rs))if(own(out.retired,seed(p)))fail('\u5099\u4efd\u542b\u5df2\u6d88\u8017\u89d2\u8272');
  return out;
 }
 function plan(l,before,changes,kind='repair'){
  const prevDup=dupIds(before),base=absorb(l,before,{tolerateInvalid:true,allowDup:true}),after={...before};for(const c of changes){if((own(before,c.key)?before[c.key]:null)!==c.before)fail('\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u64cd\u4f5c');if(c.after===null)delete after[c.key];else after[c.key]=c.after;}
  const rb=roles(before,true,true),ra=roles(after,false,prevDup),okKeys=new Set(Object.values(rb).map(x=>x.key)),bad=new Set(B.roleKeys(before).filter(k=>!okKeys.has(k)));
  const last=id=>Math.max(own(rb,id)?saveSeq(rb[id].p):0,dict(base.seq)?Number(base.seq[id])||0:0);
  
  let allowOnce=false;if(kind==='import'){try{localStorage.removeItem('lineage_import_allow_once');const A=window.LineageAdmin;allowOnce=!!(A&&typeof A.consumeImportAllow==='function'&&A.consumeImportAllow());}catch(e){}}   
  if(kind==='import'&&!allowOnce)for(const [id,{p}] of Object.entries(ra))if(!own(rb,id)&&own(base.seen,id)&&!(saveSeq(p)>last(id)))fail('\u9019\u500b\u89d2\u8272\u66fe\u7d93\u5728\u9019\u53f0\u88dd\u7f6e\u4e0a\u51fa\u73fe\u904e\uff0c\u800c\u9019\u4efd\u5b58\u6a94\u4e0d\u6bd4\u4e0a\u6b21\u7684\u9032\u5ea6\u65b0\uff1b\u70ba\u4e86\u9632\u6b62\u91cd\u8907\u532f\u5165\u820a\u88dd\u5099\uff0c\u53ea\u80fd\u532f\u5165\u6bd4\u8f03\u65b0\u7684\u9032\u5ea6\uff08\u8acb\u5728\u539f\u672c\u7684\u88dd\u7f6e\u4e0a\u7e7c\u7e8c\u73a9\u3001\u5b58\u6a94\u5f8c\u518d\u532f\u51fa\uff09');
  
  
  if(kind==='reload'||kind==='checkpoint'){const b=Object.keys(rb).sort().join('\n'),a2=Object.keys(ra).sort().join('\n');if(b!==a2)fail('\u53ea\u80fd\u8b80\u56de\u540c\u4e00\u500b\u89d2\u8272\u81ea\u5df1\u7684\u820a\u5b58\u6a94');}
  
  
  if(kind!=='checkpoint')for(const [id,{key,p}] of Object.entries(ra)){if(bad.has(key))continue;if(allowOnce&&!own(rb,id))continue;const n=last(id);if(saveSeq(p)<n)fail('\u4e0d\u80fd\u8b80\u56de\u6bd4\u8f03\u820a\u7684\u9032\u5ea6\uff08\u9019\u4efd\u5b58\u6a94\u7b2c '+saveSeq(p)+' \u6b21\u5b58\u6a94\uff0c\u9019\u53f0\u88dd\u7f6e\u4e0a\u5df2\u7d93\u5230\u7b2c '+n+' \u6b21\uff09\u3002\u5973\u795e\u6230\u6253\u8f38\u8acb\u7528\u300c\u56de\u5230\u6311\u6230\u524d\u300d\u3002');}
  
  const seeds=new Set(Object.values(ra).map(x=>seed(x.p)));
  for(const [id,{p}] of Object.entries(ra)){const a=p&&p._acct;if(!dict(a))continue;
   if(dict(a.seq))for(const [k,v] of Object.entries(a.seq)){if(own(ra,k))continue;const n=Number(v);if(Number.isSafeInteger(n)&&n>0){if(!dict(base.seq))base.seq=Object.create(null);if(!(Number(base.seq[k])>=n))base.seq[k]=n;}}
   if(Array.isArray(a.retired))for(const x of a.retired)if(typeof x==='string'&&x&&!seeds.has(x))base.retired[x]=true;}
  
  
  const next=absorb(base,after,{advance:kind==='class'||kind==='restore'||kind==='import',allowDup:prevDup});next.revision=l.revision+1;return next;
 }
 return Object.freeze({fresh,valid,seed,identity,roles,vault,absorb,plan,path,saveSeq});
});

}catch(e){try{console.error("[pack] merged/integrity-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){'use strict';
 let opening;const DB='lineage-integrity-v1',TABLE='account';
 function checked(value){
  const s=value===undefined?{ledger:W.LineageIntegrityCore.fresh(),pending:null}:value,p=s?.pending;
  if(!s||!W.LineageIntegrityCore.valid(s.ledger)||p!==null&&(!p||typeof p.token!=='string'||!p.token||typeof p.backupId!=='string'||!p.backupId||!W.LineageIntegrityCore.valid(p.next)||p.next.revision!==s.ledger.revision+1||!Array.isArray(p.changes)||p.changes.some(c=>!c||typeof c.key!=='string'||![c.before,c.after].every(v=>v===null||typeof v==='string'))||new Set(p.changes.map(c=>c.key)).size!==p.changes.length))throw Error('\u4fdd\u8b77\u5e33\u672c\u6216\u4e2d\u65b7\u7d00\u9304\u640d\u58de\uff1b\u6c92\u6709\u91cd\u5efa\u6216\u8986\u84cb\u539f\u7d00\u9304');
  return s;
 }
 function open(){if(!opening)opening=new Promise((resolve,reject)=>{setTimeout(()=>reject(Error('\u700f\u89bd\u5668\u7684\u8cc7\u6599\u5eab\u6c92\u6709\u56de\u61c9\uff0c\u8acb\u91cd\u958b\u904a\u6232\u518d\u8a66\u3002')),8000);const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>q.result.createObjectStore(TABLE);q.onerror=()=>reject(q.error);q.onblocked=()=>reject(Error('\u4fdd\u8b77\u5e33\u672c\u88ab\u5176\u4ed6\u5206\u9801\u5360\u7528'));q.onsuccess=()=>{q.result.onversionchange=()=>{q.result.close();opening=null;};resolve(q.result);};}).catch(e=>{opening=null;throw e;});return opening;}
 async function edit(fn){const db=await open();return new Promise((resolve,reject)=>{const t=db.transaction(TABLE,'readwrite'),s=t.objectStore(TABLE);let result,error;const q=s.get('local');q.onsuccess=()=>{try{result=checked(fn(checked(q.result)));s.put(result,'local');}catch(e){error=e;t.abort();}};t.oncomplete=()=>resolve(result);t.onerror=()=>reject(error||t.error);t.onabort=()=>reject(error||t.error||Error('\u4fdd\u8b77\u5e33\u672c\u4ea4\u6613\u4e2d\u6b62'));});}
 async function read(){const db=await open();return new Promise((resolve,reject)=>{const t=db.transaction(TABLE,'readonly'),q=t.objectStore(TABLE).get('local');q.onsuccess=()=>{try{resolve(checked(q.result));}catch(e){reject(e);}};q.onerror=()=>reject(q.error);});}
 async function reserve(revision,next,changes,backupId){const token=LineageClientCrypto.uuid();await edit(s=>{if(s.pending||s.ledger.revision!==revision)throw Error('\u6709\u53e6\u4e00\u7b46\u64cd\u4f5c\u6216\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u64cd\u4f5c');s.pending={token,next,changes,backupId,at:Date.now()};return s;});return token;}
 async function finish(token,commit){return edit(s=>{if(!s.pending||s.pending.token!==token)throw Error('\u4fdd\u8b77\u4ea4\u6613\u8b58\u5225\u4e0d\u7b26');if(commit)s.ledger=s.pending.next;s.pending=null;return s;});}
 W.LineageIntegrityStore=Object.freeze({edit,read,reserve,finish});
})(window);

}catch(e){try{console.error("[pack] merged/integrity-store.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
