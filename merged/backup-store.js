(function(root){'use strict';
 const DB='lineage-merged-safety',STORE='snapshots';let opening;
 const hash=root.LineageClientCrypto.sha256;
 function open(){if(opening)return opening;opening=new Promise((resolve,reject)=>{let r;setTimeout(()=>reject(Error('\u700f\u89bd\u5668\u7684\u8cc7\u6599\u5eab\u6c92\u6709\u56de\u61c9\uff0c\u8acb\u91cd\u958b\u904a\u6232\u518d\u8a66\u3002')),8000);try{r=indexedDB.open(DB,1);}catch(e){reject(e);return;}r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:'id'});r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();resolve(r.result);};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('\u5099\u4efd\u7a7a\u9593\u6b63\u5728\u5176\u4ed6\u5206\u9801\u66f4\u65b0\uff0c\u8acb\u95dc\u9589\u5176\u4ed6\u4fee\u5fa9\u9801\u9762\u3002'));});return opening.catch(e=>{opening=null;throw e;});}
 async function operation(mode,fn){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,mode);let result;try{const req=fn(tx.objectStore(STORE));if(req)req.onsuccess=()=>{result=req.result;};}catch(e){try{tx.abort();}catch{}reject(e);return;}tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||Error('\u5099\u4efd\u8b80\u5beb\u5931\u6557\u3002'));tx.onabort=()=>reject(tx.error||Error('\u5099\u4efd\u672a\u5b8c\u6210\u3002'));});}
 async function read(id){const r=await operation('readonly',s=>s.get(id));if(!r||await hash(r.text)!==r.sha256)throw Error('\u5099\u4efd\u5b8c\u6574\u6027\u6aa2\u67e5\u5931\u6557\uff0c\u672a\u5957\u7528\u5099\u4efd\u3002');return {...r,snapshot:JSON.parse(r.text)};}
 async function list(){const all=await operation('readonly',s=>s.getAll());return all.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).map(({text,...meta})=>meta);}
 async function save(snapshot,kind='repair'){
  const text=JSON.stringify(snapshot),sha256=await hash(text),id=Date.now().toString(36)+'-'+LineageClientCrypto.uuid();
  const r={id,kind,createdAt:new Date().toISOString(),text,sha256,bytes:text.length*2,changes:snapshot.changes?snapshot.changes.length:0};
  await operation('readwrite',s=>s.put(r));const verified=await read(id);
  if(verified.text!==text)throw Error('\u5099\u4efd\u56de\u8b80\u5167\u5bb9\u4e0d\u4e00\u81f4\uff0c\u6c92\u6709\u958b\u59cb\u4fee\u5fa9\u3002');
  
  
  
  let pinned=null,canPrune=true;try{pinned=(await root.LineageIntegrity?.status())?.pending?.backupId;}catch{canPrune=false;}
  const old=canPrune?(await list()).slice(8):[];for(const x of old)if(x.id!==pinned)try{await operation('readwrite',s=>s.delete(x.id));}catch{}
  return {id,verified:true};
 }
 root.LineageBackups=Object.freeze({save,read,list});
})(typeof globalThis!=='undefined'?globalThis:this);
