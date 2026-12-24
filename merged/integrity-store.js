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
