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
