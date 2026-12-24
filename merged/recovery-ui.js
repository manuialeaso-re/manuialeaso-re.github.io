(function(){'use strict';
 const B=LineageSaveBridge,R=LineageRecovery,V=LineageBackups,$=id=>document.getElementById(id);
 let lastScan=null,selected=null,selectedText='',busy=false;
 const store=localStorage;
 const transient=new Set(['fb5_active_role_sessions_v1']);
 function status(text,bad=false){$('status').textContent=text;$('status').classList.toggle('error',bad);}
 function button(text,fn){const b=document.createElement('button');b.textContent=text;b.addEventListener('click',()=>run(fn));return b;}
 async function run(fn){if(busy)return;busy=true;document.body.setAttribute('aria-busy','true');try{await fn();}catch(e){status(e.message||'\u64cd\u4f5c\u672a\u5b8c\u6210\uff0c\u8acb\u4fdd\u7559\u5099\u4efd\u5f8c\u518d\u8a66\u3002',true);}finally{busy=false;document.body.removeAttribute('aria-busy');}}
 async function locked(fn){return navigator.locks?navigator.locks.request('lineage-merged-save-write',{mode:'exclusive'},fn):fn();}
 function current(){return R.capture(store);}
 function canWrite(){return R.scan(current()).canRepair;}
 function events(){try{const value=JSON.parse(sessionStorage.getItem('lineage.merge.events')||'[]');return Array.isArray(value)?value:[];}catch{return [];}}
 async function refreshProgram(){
  if(!canWrite())throw Error('\u8acb\u5148\u96e2\u958b\u5176\u4ed6\u5206\u9801\u4e2d\u7684\u904a\u6232\uff0c\u518d\u91cd\u65b0\u4e0b\u8f09\u7a0b\u5f0f\u3002');
  status('\u6b63\u5728\u91cd\u65b0\u4e0b\u8f09\u4e26\u9a57\u8b49\u904a\u6232\u7a0b\u5f0f\u2026');
  const r=await LineageRuntimeHealth.refresh((done,total)=>status('\u6b63\u5728\u9a57\u8b49\u904a\u6232\u7a0b\u5f0f '+done+'\uff0f'+total+'\u2026'));
  sessionStorage.removeItem('lineage.merge.events');status('\u5df2\u9a57\u8b49\u4e26\u66f4\u65b0 '+r.files+' \u500b\u7a0b\u5f0f\u6a94\u6848\uff0c\u8acb\u8fd4\u56de\u904a\u6232\u3002\u89d2\u8272\u3001\u7269\u54c1\u8207\u5716\u7247\u5feb\u53d6\u5747\u4fdd\u7559\u3002');
 }
 function display(result){
  lastScan=result;$('report').disabled=false;$('issues').replaceChildren();
  if(!result.issues.length){const li=document.createElement('li');li.className='good';li.textContent='\u672c\u6b21\u6aa2\u67e5\u672a\u767c\u73fe\u53ef\u8fa8\u8b58\u7684\u5b58\u6a94\u6216\u986f\u793a\u8a2d\u5b9a\u554f\u984c\u3002';$('issues').append(li);}
  for(const item of result.issues){const li=document.createElement('li');li.className=item.severity;li.textContent=(item.key&&/^lineage_idle_save/.test(item.key)?'\u5b58\u6a94 '+item.key.replace('lineage_idle_save_','')+'\uff1a':'')+item.message;$('issues').append(li);}
  showQuarantine();
  if(events().length){const li=document.createElement('li');li.className='warning';li.textContent='\u6700\u8fd1\u4e00\u6b21\u904a\u6232\u8f09\u5165\u7559\u4e0b '+events().length+' \u7b46\u932f\u8aa4\u8a18\u9304\uff1b\u53ef\u4e0b\u8f09\u8a3a\u65b7\u5831\u544a\u3002\u7a0b\u5f0f\u6a94\u8f09\u5165\u5931\u6557\u53ef\u91cd\u65b0\u4e0b\u8f09\u8655\u7406\u3002';$('issues').append(li);}
 }
 function showQuarantine(){
  const box=$('quarantine-list');if(!box)return;box.replaceChildren();
  try{const q=R.quarantineData(current());$('export-quarantine').disabled=!q.entries.length;
   if(!q.entries.length){box.textContent='\u76ee\u524d\u6c92\u6709\u9694\u96e2\u7d00\u9304\u3002';return;}
   for(const e of q.entries){const row=document.createElement('p');row.textContent='\u5b58\u6a94 '+String(e.roleKey||'').replace('lineage_idle_save_','')+'\uff0f\u539f\u80cc\u5305\u7b2c '+(Number(e.inventoryIndex)+1)+' \u683c\uff1a'+(e.record&&e.record.n||'\u672a\u547d\u540d\u7d00\u9304')+'\uff08\u5b8c\u6574\u8cc7\u6599\u5df2\u5c01\u5b58\uff0c\u672a\u88dc\u9020\u7269\u54c1\uff09';box.append(row);}
  }catch(e){box.textContent=e.message;$('export-quarantine').disabled=true;}
 }
 async function download(text,name){
  if(typeof window.showSaveFilePicker==='function'){
   try{const h=await showSaveFilePicker({suggestedName:name,types:[{description:'JSON \u5099\u4efd\u6a94',accept:{'application/json':['.json']}}]});const w=await h.createWritable();await w.write(text);await w.close();return 'saved';}
   catch(e){if(e.name==='AbortError')return 'cancel';}
  }
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return 'requested';
 }
 const stamp=()=>new Date().toISOString().replace(/[:.]/g,'-');
 function notifyDownload(result){if(result==='saved')status('\u5099\u4efd\u5df2\u4fdd\u5b58\u3002');else if(result==='requested')status('\u5df2\u9001\u51fa\u4e0b\u8f09\uff0c\u8acb\u78ba\u8a8d\u6a94\u6848\u5df2\u4fdd\u5b58\u3002');}
 async function mutate(changes,kind='repair'){
  return locked(async()=>R.transact(store,changes,s=>V.save(s,kind),{canWrite}));
 }
 $('recover-integrity').onclick=()=>run(async()=>{const r=await locked(()=>LineageIntegrity.recover());status(r.status==='clean'?'\u6c92\u6709\u4e2d\u65b7\u7684\u4fdd\u8b77\u4ea4\u6613\u3002':r.status==='committed'?'\u5df2\u78ba\u8a8d\u4e0a\u6b21\u4fdd\u5b58\u5b8c\u6210\u3002':r.status==='kept-current'?'\u4e0a\u6b21\u4e2d\u65b7\u7684\u4fdd\u5b58\u4e4b\u5f8c\u904a\u6232\u53c8\u5b58\u904e\u6a94\uff0c\u5df2\u4fdd\u7559\u4f60\u76ee\u524d\u7684\u9032\u5ea6\u4e26\u7d50\u675f\u9019\u7b46\u4e2d\u65b7\u7d00\u9304\uff08\u4e2d\u65b7\u524d\u7684\u5099\u4efd\u4ecd\u4fdd\u7559\uff0cID\uff1a'+r.backupId+'\uff09\u3002':'\u5df2\u56de\u5fa9\u4e2d\u65b7\u4ea4\u6613\u524d\u7684\u8cc7\u6599\u3002');await showBackups();});
 $('scan').onclick=()=>run(async()=>{const r=R.scan(current());display(r);status(r.issues.some(x=>['critical','blocking'].includes(x.severity))?'\u5df2\u5b8c\u6210\u6aa2\u67e5\uff0c\u8acb\u4f9d\u4e0b\u65b9\u63d0\u793a\u8655\u7406\u3002':'\u6aa2\u67e5\u5b8c\u6210\u3002');});
 $('repair').onclick=()=>run(async()=>{
  status('\u6b63\u5728\u6aa2\u67e5\u2026');const r=R.scan(current());display(r);
  if(!r.canRepair){status('\u5176\u4ed6\u904a\u6232\u5206\u9801\u5c1a\u672a\u95dc\u9589\uff0c\u9019\u6b21\u53ea\u505a\u6aa2\u67e5\u3002',true);return;}
  if(!r.changes.length){
   if(events().some(e=>e.type==='resource')){await refreshProgram();return;}
   if(r.issues.some(x=>x.severity==='critical')){status('\u6c92\u6709\u53ef\u5b89\u5168\u81ea\u52d5\u4fee\u5fa9\u7684\u9805\u76ee\uff0c\u8acb\u9078\u64c7\u5099\u4efd\u9084\u539f\u6216\u4e0b\u8f09\u8a3a\u65b7\u5831\u544a\u3002');return;}
   if(r.roles){await V.save({format:R.ID,schema:1,keys:current(),changes:[]},'checkpoint');await showBackups();status(events().length?'\u5df2\u4fdd\u7559\u76ee\u524d\u9032\u5ea6\uff1b\u7a0b\u5f0f\u932f\u8aa4\u7121\u6cd5\u5b89\u5168\u81ea\u52d5\u4fee\u5fa9\uff0c\u8acb\u4e0b\u8f09\u8a3a\u65b7\u5831\u544a\u4ea4\u7531 AI \u6216\u958b\u767c\u8005\u6aa2\u67e5\u3002':'\u672a\u767c\u73fe\u9700\u8981\u81ea\u52d5\u4fee\u5fa9\u7684\u9805\u76ee\uff0c\u5df2\u5efa\u7acb\u76ee\u524d\u9032\u5ea6\u7684\u9084\u539f\u9ede\u3002');}
   else status('\u6c92\u6709\u9700\u8981\u81ea\u52d5\u4fee\u5fa9\u7684\u9805\u76ee\uff0c\u76ee\u524d\u5c1a\u672a\u627e\u5230\u89d2\u8272\u5b58\u6a94\u3002');return;
  }
  status('\u6b63\u5728\u4fdd\u7559\u4fee\u5fa9\u524d\u5099\u4efd\u2026');const result=await mutate(r.changes);
  display(R.scan(current()));status('\u5df2\u5b8c\u6210\u5b89\u5168\u4fee\u5fa9\uff1b\u4fee\u5fa9\u524d\u8cc7\u6599\u5df2\u4fdd\u7559\uff0c\u53ef\u5728\u4e0b\u65b9\u64a4\u92b7\u3002');await showBackups();
  if(events().some(e=>e.type==='resource'))await refreshProgram();
 });
 $('reload-program').onclick=()=>run(refreshProgram);
 $('report').onclick=()=>run(async()=>{
  const r=lastScan||R.scan(current());
  const text=JSON.stringify(R.report(r,events()),null,2);notifyDownload(await download(text,'lineage-diagnostic-'+stamp()+'.json'));
 });
 $('export-quarantine').onclick=()=>run(async()=>notifyDownload(await download(JSON.stringify(R.quarantineData(current()),null,2),'lineage-item-quarantine-'+stamp()+'.json')));
 function updateCompatibility(){
  const box=$('compatibility');box.replaceChildren();$('portable').disabled=true;
  if(!selected||selected.kind!=='role')return;
  const check=B.analyzeCompatibility(selected.value,LineageProfiles[$('target').value]);
  const p=document.createElement('p');p.className=check.ok?'good':'bad';const miss=check.warnings.filter(w=>['UNKNOWN_ITEM','UNKNOWN_SKILL','CLASS_SYSTEM','SHERINE_SYSTEM'].includes(w.code));
  p.textContent=!check.ok?'\u6b64\u5b58\u6a94\u66ab\u6642\u7121\u6cd5\u5b89\u5168\u8f49\u5f80\u9019\u500b\u7248\u672c\u3002':miss.length?'\u6709\u4e9b\u6771\u897f\u90a3\u500b\u7248\u672c\u6c92\u6709\uff0c\u5728\u90a3\u908a\u5b58\u6a94\u5f8c\u53ef\u80fd\u6d88\u5931\uff0c\u8acb\u7559\u8457\u9019\u4efd\u6a94\u6848\u3002':'\u672c\u6b21\u9053\u5177\u8207\u6578\u503c\u4e0a\u9650\u6aa2\u67e5\u901a\u904e\u3002';box.append(p);
  if(check.ok&&miss.length){const d=document.createElement('details'),s=document.createElement('summary');s.textContent='\u770b\u662f\u54ea\u4e9b';d.append(s);for(const x of miss){const v=document.createElement('div');v.textContent=(x.location?x.location+'\uff1a':'')+x.message;d.append(v);}box.append(d);}
  if(check.blockers.length){const ul=document.createElement('ul');for(const x of check.blockers.slice(0,8)){const li=document.createElement('li');li.textContent=(x.location?x.location+'\uff1a':'')+x.message;ul.append(li);}box.append(ul);}
  $('portable').disabled=!check.ok;
 }
 $('target').onchange=updateCompatibility;
 async function inspectFile(file){
  selected=null;selectedText='';$('role-options').hidden=true;$('full-options').hidden=true;$('file-info').textContent='';$('replace-consent').checked=false;$('quarantine-consent').checked=false;$('quarantine-option').hidden=true;$('restore-full').disabled=true;
  if(!file)return;
  if(file.size>B.MAX_TEXT)throw Error('\u6a94\u6848\u592a\u5927\uff0c\u8acb\u4fdd\u7559\u539f\u6a94\u4e26\u4ea4\u7531\u958b\u767c\u8005\u6aa2\u67e5\u3002');
  selectedText=await file.text();selected=B.inspect(selectedText);
  $('file-info').textContent=selected.kind==='role'?'\u5df2\u8b80\u53d6\u89d2\u8272\u5b58\u6a94\u3002\u539f\u59cb\u6a94\u4e0d\u6703\u88ab\u4fee\u6539\u3002':'\u5df2\u8b80\u53d6\u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u3002\u9084\u539f\u524d\u6703\u5099\u4efd\u76ee\u524d\u8cc7\u6599\u3002';
  if(selected.kind==='role'){$('role-options').hidden=false;updateCompatibility();}else{$('full-options').hidden=false;const n=R.scan(selected.keys).issues.filter(x=>x.code==='MISSING_ITEM_ID').reduce((n,x)=>n+x.count,0);$('quarantine-option').hidden=!n;$('quarantine-count').textContent=n;}
  status('\u6a94\u6848\u6aa2\u67e5\u5b8c\u6210\u3002');
 }
 $('save-file').onchange=()=>run(()=>inspectFile($('save-file').files[0]));
 $('portable').onclick=()=>run(async()=>{if(!selected)return;const text=B.exportRole(selectedText,LineageProfiles[$('target').value]);notifyDownload(await download(text,'lineage-compatible-'+$('target').value+'-'+stamp()+'.json'));});
 $('replace-consent').onchange=()=>{$('restore-full').disabled=!$('replace-consent').checked;};
 $('restore-full').onclick=()=>run(async()=>{
  if(!selected||selected.kind!=='full'||!$('replace-consent').checked)return;
  const incoming=R.scan(selected.keys);if(incoming.issues.some(x=>x.severity==='critical'))throw Error('\u5099\u4efd\u5167\u6709\u6bc0\u640d\u89d2\u8272\uff0c\u8acb\u4fdd\u7559\u539f\u6a94\u4e26\u5148\u8655\u7406\u554f\u984c\uff1b\u5c1a\u672a\u5beb\u5165\u4efb\u4f55\u8cc7\u6599\u3002');
  let keys=selected.keys;const qp=R.quarantinePlan(keys);
  if(qp.count){if(!$('quarantine-consent').checked)throw Error('\u8acb\u52fe\u9078\u300c\u5c01\u5b58\u7570\u5e38\u7269\u54c1\u300d\u5f8c\u518d\u9084\u539f\uff1b\u539f\u59cb\u6a94\u6848\u4e0d\u6703\u4fee\u6539\u3002');keys={...keys};for(const c of qp.changes)keys[c.key]=c.after;}
  for(const key of B.roleKeys(keys)){const d=B.decode(keys[key]);const check=B.analyzeCompatibility(d.value,window.LineageCurrentProfile,{import:true});if(!check.ok)throw Error('\u5099\u4efd\u542b\u76ee\u524d\u7121\u6cd5\u5b89\u5168\u8b80\u53d6\u7684\u89d2\u8272\uff1a'+check.blockers[0].message);}
  if(qp.count)await V.save({format:R.ID,schema:1,keys:selected.keys,changes:[]},'import-original');
  if(window.LineageImportLog)keys={...keys,[LineageImportLog.KEY]:LineageImportLog.full(selected.value,selected.keys,selectedText)};
  const changes=R.fullRestorePlan(keys,current());
  status('\u6b63\u5728\u5099\u4efd\u76ee\u524d\u8cc7\u6599\u4e26\u9084\u539f\u2026');await mutate(changes,'full-restore');window.dispatchEvent(new Event('lineage-full-restored'));display(R.scan(current()));status('\u5b8c\u6574\u5099\u4efd\u5df2\u9084\u539f\u3002\u8acb\u8fd4\u56de\u904a\u6232\u9078\u64c7\u89d2\u8272\u3002');await showBackups();
 });
 $('export-full').onclick=()=>run(async()=>{const keys=current();if(!Object.keys(keys).length)throw Error('\u76ee\u524d\u6c92\u6709\u53ef\u532f\u51fa\u7684\u8cc7\u6599\u3002');notifyDownload(await download(JSON.stringify(B.pack(keys)), 'lineage-full-backup-'+stamp()+'.json'));});
 async function restoreSnapshot(id){
  const r=await V.read(id),snapshot=r.snapshot;
  if(!confirm('\u9019\u6703\u56de\u5230 '+new Date(r.createdAt).toLocaleString('zh-TW')+' \u7684\u5099\u4efd\u72c0\u614b\u3002\u73fe\u5728\u7684\u8cc7\u6599\u6703\u5148\u5099\u4efd\uff0c\u662f\u5426\u7e7c\u7e8c\uff1f'))return;
  const now=current(),keys=snapshot.keys,changes=[];
  if(!B.record(keys))throw Error('\u5099\u4efd\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002');
  for(const key of new Set([...Object.keys(now),...Object.keys(keys)])){
   if(transient.has(key))continue;
   const before=B.own(now,key)?now[key]:null,after=B.own(keys,key)?keys[key]:null;
   if(before!==after)changes.push({key,before,after,reason:'SNAPSHOT_RESTORE'});
  }
  await mutate(changes,'snapshot-restore');display(R.scan(current()));status('\u5df2\u9084\u539f\u6240\u9078\u5099\u4efd\uff1b\u9084\u539f\u524d\u8cc7\u6599\u4e5f\u5df2\u4fdd\u7559\u3002');await showBackups();
 }
 async function showBackups(){
  const list=await V.list(),box=$('backups');box.replaceChildren();
  if(!list.length){box.textContent='\u76ee\u524d\u6c92\u6709\u4fee\u5fa9\u524d\u5099\u4efd\u3002';return;}
  for(const item of list){
   const row=document.createElement('div');row.className='backup-row';
   const label=document.createElement('div');label.textContent=new Date(item.createdAt).toLocaleString('zh-TW');
   const small=document.createElement('small');small.textContent=({'repair':'\u5b89\u5168\u4fee\u5fa9\u524d','checkpoint':'\u6aa2\u67e5\u5f8c\u9084\u539f\u9ede','before-import':'\u89d2\u8272\u532f\u5165\u524d','full-restore':'\u5b8c\u6574\u9084\u539f\u524d','snapshot-restore':'\u5099\u4efd\u9084\u539f\u524d','undo':'\u64a4\u92b7\u524d'})[item.kind]||'\u64cd\u4f5c\u524d\u5099\u4efd';label.append(small);row.append(label);
   const actions=document.createElement('div');actions.className='actions';
   actions.append(button('\u4e0b\u8f09',async()=>{const r=await V.read(item.id);notifyDownload(await download(JSON.stringify(B.pack(r.snapshot.keys)),'lineage-before-change-'+item.id+'.json'));}));
   if(item.kind==='before-import')actions.append(button('\u539f\u532f\u5165\u6a94',async()=>{const r=await V.read(item.id);if(typeof r.snapshot.originalImport!=='string')throw Error('\u6b64\u5099\u4efd\u6c92\u6709\u539f\u532f\u5165\u6a94\u3002');notifyDownload(await download(r.snapshot.originalImport,'lineage-original-import-'+item.id+'.json'));}));
   if(item.changes&&item.kind==='repair')actions.append(button('\u64a4\u92b7\u4fee\u5fa9',async()=>{const r=await V.read(item.id);await mutate(R.undoPlan(r.snapshot,current()),'undo');display(R.scan(current()));status('\u5df2\u64a4\u92b7\u9019\u6b21\u4fee\u5fa9\u3002');await showBackups();}));
   actions.append(button('\u9084\u539f',()=>restoreSnapshot(item.id)));row.append(actions);box.append(row);
  }
 }
 $('refresh-backups').onclick=()=>run(showBackups);
 
 function importDebug(){
  const box=$('import-debug-list');if(!box)return;let list=[];try{list=JSON.parse(localStorage.getItem('lineage_import_debug_v1')||'[]');}catch(e){}
  const esc=t=>String(t==null?'':t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  if(!list.length){box.innerHTML='<p>\u9084\u6c92\u6709\u532f\u5165\u7d00\u9304\u3002</p>';return;}
  box.innerHTML=list.map((r,i)=>'<details'+(i===0?' open':'')+' style="margin:8px 0;border:1px solid #475569;border-radius:6px;padding:6px 10px"><summary><b style="color:'+(r.ok?'#86efac':'#fca5a5')+'">'+(r.ok?'\u2714 \u6210\u529f':'\u2718 \u5931\u6557')+'</b>\u3000'+esc(new Date(r.at).toLocaleString())+'\u3000\u4f4d\u7f6e '+esc(r.slot)+(r.ok?'':'\u3000\u5361\u5728\u300c'+esc(r.failStep)+'\u300d')+'</summary>'
   +(r.msg?'<p style="color:#fca5a5">'+esc(r.msg)+'</p>':'')
   +'<ol style="margin:4px 0 4px 20px">'+(r.steps||[]).map(s=>'<li><b>'+esc(s.n)+'</b>'+(s.d?'\uff1a'+esc(s.d):'')+'</li>').join('')+'</ol>'
   +'<p style="font-size:12px;color:#94a3b8">\u6a94\u6848 '+esc(r.size)+' \u5b57\u5143\u3001\u958b\u982d\u300c'+esc(r.head)+'\u300d\uff5c'+esc(r.ua)+'</p></details>').join('');
 }
 $('import-debug-copy')&&($('import-debug-copy').onclick=async()=>{let t='';try{t=JSON.stringify(JSON.parse(localStorage.getItem('lineage_import_debug_v1')||'[]'),null,1);}catch(e){}try{await navigator.clipboard.writeText(t);status('\u532f\u5165\u7d00\u9304\u5df2\u8907\u88fd\u3002');}catch(e){prompt('\u8907\u88fd\u4e0b\u9762\u7684\u6587\u5b57\uff1a',t);}});
 $('import-debug-clear')&&($('import-debug-clear').onclick=()=>{try{localStorage.removeItem('lineage_import_debug_v1');}catch(e){}importDebug();status('\u532f\u5165\u7d00\u9304\u5df2\u6e05\u9664\u3002');});
 importDebug();
 window.LineageRecoveryUI={scan:()=>{const r=R.scan(current());display(r);return r;},showBackups,
  async inspectTransfer(file){
    if(busy)throw Error('\u5b58\u6a94\u5de5\u5177\u6b63\u5728\u57f7\u884c\u4e0a\u4e00\u500b\u64cd\u4f5c\uff0c\u8acb\u7a0d\u5f8c\u518d\u8b80\u53d6');
    busy=true;document.body.setAttribute('aria-busy','true');
    try{await inspectFile(file);}finally{busy=false;document.body.removeAttribute('aria-busy');}
  }};
})();
