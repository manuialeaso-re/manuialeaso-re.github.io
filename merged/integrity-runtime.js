(function(W){'use strict';
 const C=W.LineageIntegrityCore,S=W.LineageIntegrityStore,R=W.LineageRecovery;let busy=false;
 async function observe(){return S.edit(s=>{if(s.pending)throw Error('\u4e0a\u6b21\u4fdd\u5b58\u5c1a\u672a\u7d50\u675f\uff0c\u8acb\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u5b8c\u6210\u4fdd\u8b77\u4ea4\u6613');s.ledger=C.absorb(s.ledger,R.capture(localStorage),{tolerateInvalid:true,allowDup:true}); s.ledger.revision++;return s;});}
 async function transact(store,changes,backup,options={}){
  if(store!==localStorage)throw Error('\u4fdd\u8b77\u4ea4\u6613\u5fc5\u9808\u4f7f\u7528\u672c\u6a5f\u6b63\u5f0f\u5132\u5b58\u5340');if(busy)throw Error('\u5df2\u6709\u4fdd\u5b58\u64cd\u4f5c\u9032\u884c\u4e2d');busy=true;let token=null,applied=false;
  try{
   const current=await observe(),before=R.capture(store),kind=options.integrity||((changes.some(c=>/RESTORE|UNDO/.test(c.reason)))?'restore':'repair'),next=C.plan(current.ledger,before,changes,kind);
   const result=await R.transact(store,changes,async snapshot=>{const receipt=await backup(snapshot);if(!receipt?.verified||!receipt.id)throw Error('\u5099\u4efd\u672a\u9a57\u8b49');token=await S.reserve(current.ledger.revision,next,changes,receipt.id);return receipt;},options);
   applied=true;if(token)await S.finish(token,true);return result;
  }catch(e){if(token&&!applied){const p=(await S.read()).pending;if(p?.token===token&&(e.code!=='ROLLBACK_INCOMPLETE'||p.changes.every(c=>store.getItem(c.key)===c.before)))await S.finish(token,false);}if(applied)e.message='\u8cc7\u6599\u5df2\u5beb\u5165\uff0c\u4fdd\u8b77\u5e33\u672c\u5c1a\u5f85\u78ba\u8a8d\u3002\u8acb\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u5b8c\u6210\u4fdd\u8b77\u4ea4\u6613\u3002';throw e;
  }finally{busy=false;}
 }
 async function recover(){
  if(busy)throw Error('\u6b63\u5728\u4fdd\u5b58');if(!R.scan(R.capture(localStorage)).canRepair)throw Error('\u8acb\u5148\u95dc\u9589\u904a\u6232\u5206\u9801');busy=true;
  try{const r=await S.read(),p=r.pending;if(!p)return {status:'clean'};
   const is=(side)=>p.changes.every(c=>localStorage.getItem(c.key)===c[side]);
   if(is('after')){await S.finish(p.token,true);return {status:'committed'};}
   if(is('before')){await S.finish(p.token,false);return {status:'rolled-back'};}
   
   const roleOnly=p.changes.every(c=>/^lineage_idle_save_\d+$/.test(c.key));
   if(roleOnly&&p.changes.some(c=>{const v=localStorage.getItem(c.key);return v!==c.before&&v!==c.after;})){
    const cp=raw=>{try{if(raw==null)return 'null';const d=W.LineageSaveBridge.decode(raw).value;return JSON.stringify((d&&d.p&&d.p.classPath)||null);}catch(e){return '?';}};
    const side=p.changes.map(c=>{const v=cp(localStorage.getItem(c.key)),a=cp(c.after),b=cp(c.before);return v==='?'?'?':v===a&&a!==b?'after':v===b?'before':'?';});
    if(side.every(x=>x==='after')){await S.finish(p.token,true);return {status:'committed'};}
    if(side.every(x=>x==='before')){await S.finish(p.token,false);return {status:'rolled-back'};}
   }
   
   if(p.changes.some(c=>{const v=localStorage.getItem(c.key);return v!==c.before&&v!==c.after;})){await S.finish(p.token,false);return {status:'kept-current',backupId:p.backupId};}
   const changes=p.changes.filter(c=>localStorage.getItem(c.key)!==c.before).map(c=>({key:c.key,before:localStorage.getItem(c.key),after:c.before,reason:'INTERRUPTED_ROLLBACK'}));
   await R.transact(localStorage,changes,s=>W.LineageBackups.save(s,'integrity-recovery'),{canWrite:()=>R.scan(R.capture(localStorage)).canRepair});await S.finish(p.token,false);return {status:'rolled-back'};
  }finally{busy=false;}
 }
 W.LineageRecovery=Object.freeze({...R,transact});W.LineageIntegrity=Object.freeze({observe,recover,status:S.read,isBusy:()=>busy});
})(window);
