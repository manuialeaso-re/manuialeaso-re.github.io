 
(function(){'use strict';
 const B=window.LineageSaveBridge,R=window.LineageRecovery;
 function profile(p){
  const items=Object.fromEntries(Object.getOwnPropertyNames(DB.items).map(id=>{const d=DB.items[id],cap=['wpn','arm','acc'].includes(d.type)?enhanceCap(d):null,relic=!!window.__afkRelicPlus?.kindOk(d);return [id,{name:d.n,type:d.type,cap,relic,relicMax:relic?(cap<=5?10:15):undefined}];}));
  return {sherineSystem:1,classSystem:1,derivedRelics:1,items,maxLevel:typeof window.__afkLvCap==='function'?__afkLvCap(p):100,skills:Object.keys(DB.skills),maps:[...new Set([...Object.keys(DB.maps),...Object.keys(DB.towns),...Object.values(typeof MAP_CATEGORIES!=='undefined'?MAP_CATEGORIES:{}).flat().map(x=>x.v).filter(Boolean)])]};
 }
 
 const DBG_KEY='lineage_import_debug_v1';let T=null;
 const shortP=p=>p?((p.name||'?')+'\uff0f'+(p.cls||'?')+'\uff0f'+(p.rebirth||0)+'\u8f49 Lv'+(p.lv||'?')):'\uff08\u7121\uff09';
 const trace={
  start(raw,slot){let head='';try{head=String(raw||'').replace(/^\uFEFF/,'').trimStart().slice(0,5);}catch(e){}
   T={at:new Date().toISOString(),slot,size:(raw||'').length,head,ver:(window.__afkCodeVersion||(typeof document!=='undefined'&&document.querySelector?(document.querySelector('script[src*="save-gate.js"]')||{}).src:'')||'').toString().slice(-20),ua:(typeof navigator!=='undefined'&&navigator.userAgent||'').replace(/\s+/g,' ').slice(0,120),steps:[],ok:null,msg:'',failStep:''};},
  step(name,detail){if(T)T.steps.push({n:name,d:String(detail==null?'':detail).slice(0,300),t:Date.now()});},
  end(ok,msg){if(!T)return;T.ok=ok;T.msg=String(msg||'').slice(0,500);if(!ok)T.failStep=(T.steps[T.steps.length-1]||{}).n||'';
   try{const a=JSON.parse(localStorage.getItem(DBG_KEY)||'[]');a.unshift(T);localStorage.setItem(DBG_KEY,JSON.stringify(a.slice(0,20)));}catch(e){}
   const r=T;T=null;return r;},
  fail(e){const r=trace.end(false,e&&e.message||e);return '\u532f\u5165\u5df2\u505c\u6b62\uff1a'+(e&&e.message||e);}
 };
 window.LineageImportDebug={key:DBG_KEY,list(){try{return JSON.parse(localStorage.getItem(DBG_KEY)||'[]');}catch(e){return [];}},clear(){try{localStorage.removeItem(DBG_KEY);}catch(e){}}};
 
 
 
 const SHARED=/^(lineage_idle_warehouse(_classic)?|fb5_pet_roster(_classic)?|fb5_pandora_relic_market_v1|fb5_clan_state_v1|lineage_character_souls_v1)$/,DEX=/^lineage_idle_(card|equip|misc|relic)dex(_classic)?$/,CHAIN='lineage_shared_chain_v2';
 const USED='lineage_shared_used_v1';
 const usedMap=()=>{try{const m=JSON.parse(localStorage.getItem(USED)||'{}');return m&&typeof m==='object'?m:{};}catch(e){return {};}};
 const plain=k=>{try{const r=_lzGet(k);if(r==null||r==='')return null;return JSON.parse(_saveUnwrap(r).payload);}catch(e){return undefined;}};   
 const WHK=/^lineage_idle_warehouse(_classic)?$/,PETK=/^fb5_pet_roster(_classic)?$/;
 const filled=k=>{const v=plain(k);if(v===null)return false;if(v===undefined)return true;if(WHK.test(k))return !!((v.items||[]).length||Number(v.gold)>0);if(PETK.test(k))return !!v.length;if(/pandora/.test(k))return Number(v.diamonds)>0;if(/clan/.test(k))return !!(v.modes&&(v.modes.normal||v.modes.classic));return true;};
 const markUsed=()=>{const m=usedMap();let ch=false;for(const k of ['lineage_idle_warehouse','lineage_idle_warehouse_classic','fb5_pet_roster','fb5_pet_roster_classic','fb5_pandora_relic_market_v1','fb5_clan_state_v1'])if(!m[k]&&localStorage.getItem(k)!==null&&filled(k)){m[k]=Date.now();ch=true;}if(ch)localStorage.setItem(USED,JSON.stringify(m));return m;};
 
 const sharedPlan=doc=>{const m=markUsed(),cl=!!doc.p.classicMode,out=[],skip=[];const add=(field,key,name,has)=>{if(!has)return;(m[key]||filled(key)?skip:out).push({field,key,name});};
  add('wh',whKey(doc.p),'\u5009\u5eab',record(doc.wh)&&Array.isArray(doc.wh.items)&&(doc.wh.items.length||Number(doc.wh.gold)>0));
  add('pets',PET_ROSTER_KEY+modeSuffix(cl,false),'\u5bf5\u7269',Array.isArray(doc.pets)&&doc.pets.length);
  add('pandoraDiamonds','fb5_pandora_relic_market_v1','\u9f8d\u4e4b\u947d\u77f3',Number(doc.pandoraDiamonds)>0);
  add('clanState','fb5_clan_state_v1','\u8840\u76df',record(doc.clanState)&&record(doc.clanState.modes)&&record(doc.clanState.members)&&(doc.clanState.modes.normal||doc.clanState.modes.classic));return {out,skip};};
 const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const HOME='town_silver_knight';
 const SHARED_N=k=>/warehouse/.test(k)?'\u5009\u5eab':/pet_roster/.test(k)?'\u5bf5\u7269':/pandora/.test(k)?'\u9f8d\u4e4b\u947d\u77f3\u8207\u5e03\u544a\u6b04':/clan/.test(k)?'\u8840\u76df':/souls/.test(k)?'\u9b42\u9b44\u7c3f':k;
 const fnv=t=>{t=String(t==null?'':t);let h=0x811c9dc5,g=0x01000193;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h^=c;h=Math.imul(h,16777619)>>>0;g=(Math.imul(g^c,2654435761)>>>0);}return h.toString(36)+g.toString(36)+t.length.toString(36);};
 const chainOf=keys=>{try{const c=JSON.parse(keys[CHAIN]||'null');return c&&c.keys&&typeof c.keys==='object'?c:{keys:{}};}catch(e){return {keys:{}};}};
 const unionDex=(a,b)=>{try{const x=JSON.parse(a),y=JSON.parse(b);if(!x||!y||typeof x!=='object'||typeof y!=='object'||Array.isArray(x)||Array.isArray(y))return null;const flat=o=>Object.values(o).every(v=>v===true||v===false||typeof v==='number');if(!flat(x)||!flat(y))return null;const o={...x};for(const k of Object.keys(y))if(y[k]&&!o[k])o[k]=y[k];return JSON.stringify(o);}catch(e){return null;}};
 window.LineageSharedChain={SHARED,DEX,KEY:CHAIN,hash:fnv,chainOf,name:SHARED_N,
  record(){try{markUsed();const c=chainOf({[CHAIN]:localStorage.getItem(CHAIN)});let changed=false;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!SHARED.test(k))continue;const h=fnv(localStorage.getItem(k)),L=c.keys[k]||(c.keys[k]=[]);if(L[L.length-1]!==h){L.push(h);if(L.length>60)L.splice(0,L.length-60);changed=true;}}if(changed)localStorage.setItem(CHAIN,JSON.stringify({v:2,keys:c.keys}));return changed;}catch(e){return false;}}};
 
 
 
 const DEV_KEY='lineage_device_id_v1';
 const devId=()=>{try{let d=localStorage.getItem(DEV_KEY);if(!d){d='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);localStorage.setItem(DEV_KEY,d);}return d;}catch(e){return 'd0';}};
 const roleRel=(pB,pD,rawB,rawD)=>{
  if(rawB!=null&&rawB===rawD)return 'same';
  const sq=p=>{const n=Number(p&&p._saveSeq);return Number.isSafeInteger(n)&&n>0?n:0;};
  const mB=pB&&pB._devSeq&&typeof pB._devSeq==='object'?pB._devSeq:null,mD=pD&&pD._devSeq&&typeof pD._devSeq==='object'?pD._devSeq:null;
  if(mB&&mD&&Object.keys(mB).length&&Object.keys(mD).length){
   let bA=false,dA=false;for(const k of new Set([...Object.keys(mB),...Object.keys(mD)])){const b=Number(mB[k])||0,d=Number(mD[k])||0;if(b>d)bA=true;if(d>b)dA=true;}
   return bA&&!dA?'backup':dA&&!bA?'device':!bA&&!dA?'same':'diverged';
  }
  if(sq(pB)>sq(pD))return 'backup';
  if(sq(pB)===sq(pD)&&sq(pB)>0&&(pB&&pB.lv)===(pD&&pD.lv)&&(pB&&pB.exp)===(pD&&pD.exp))return 'same';
  return 'diverged';
 };
 const roleSum=p=>({name:(p&&p.name)||'',cls:(p&&p.cls)||'',lv:Number(p&&p.lv)||0,rb:Math.floor(Number(p&&p.rebirth)||0),at:Number(p&&p._savedAt)||0});
 window.LineageDevice={id:devId,KEY:DEV_KEY,rel:roleRel};
 window.LineageSaveGate={
  async importRole(raw,slot){
   trace.start(raw,slot);
   try{
    let cur0=null;try{cur0=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null;}catch(e){}
    trace.step('\u8b80\u53d6\u6a94\u6848','\u5927\u5c0f '+(raw||'').length+' \u5b57\u5143\u3001\u958b\u982d\u300c'+String(raw||'').replace(/^\uFEFF/,'').trimStart().slice(0,5)+'\u300d\uff1b\u9078\u7684\u4f4d\u7f6e '+slot+'\uff1a'+shortP(cur0));
    
    let d0=null;try{d0=B.inspect(raw);}catch(e){trace.step('\u5224\u65b7\u6a94\u6848\u7a2e\u985e','\u89e3\u4e0d\u958b\uff1a'+(e.message||e));throw e;}
    trace.step('\u5224\u65b7\u6a94\u6848\u7a2e\u985e',d0.kind==='full'?'\u5b8c\u6574\u5099\u4efd\uff08\u88e1\u9762\u6709 '+(d0.roles||[]).length+' \u500b\u89d2\u8272\uff09':'\u55ae\u4e00\u89d2\u8272\u5b58\u6a94\uff1a'+shortP(d0.value&&d0.value.p)+(d0.signed?'\uff0c\u6709\u7c3d\u7ae0':'\uff0c\u6c92\u6709\u7c3d\u7ae0')+(d0.compressed?'\uff0c\u58d3\u7e2e\u904e':''));
    if(d0.kind==='full'){const pick=this.roleFromFull(d0,slot);trace.step('\u5f9e\u5b8c\u6574\u5099\u4efd\u6311\u89d2\u8272',typeof pick==='string'?'\u627e\u5230\u9019\u500b\u4f4d\u7f6e\u7684\u89d2\u8272':pick.why);if(typeof pick!=='string')throw Error(pick.why);raw=pick;}
    if(!await this.beforeImport(raw,slot,true))return false;
    const decoded=B.decode(raw),doc=decoded.value;
    if(!decoded.signed&&!confirm('\u6b64\u5b58\u6a94\u6c92\u6709\u5b8c\u6574\u6027\u7c3d\u7ae0\u3002\u4ecd\u8981\u532f\u5165\u820a\u7248\u89d2\u8272\u55ce\uff1f')){trace.step('\u73a9\u5bb6\u6309\u4e86\u53d6\u6d88','');trace.end(false,'\u73a9\u5bb6\u53d6\u6d88');return false;}
    const shared=['wh','pets','pandoraDiamonds','clanState'];
    const hadRole=localStorage.getItem('lineage_idle_save_'+slot)!==null,plan=hadRole?{out:[],skip:[]}:sharedPlan(doc),done=B.adaptRole(doc,profile(doc.p),HOME),names=a=>a.map(x=>x.name).join('\u3001');
    if(plan.skip.length&&!confirm('\u9019\u88e1\u5df2\u7d93\u6709'+names(plan.skip)+'\u7684\u8cc7\u6599\uff0c\u6703\u4fdd\u7559\u9019\u88e1\u7684\uff0c\u4e0d\u7528\u6a94\u6848\u88e1\u7684\u3002\n\u8981\u7e7c\u7e8c\u532f\u5165\u89d2\u8272\u55ce\uff1f')){trace.step('\u73a9\u5bb6\u6309\u4e86\u53d6\u6d88','');trace.end(false,'\u73a9\u5bb6\u53d6\u6d88');return false;}
    doc.p.enSeed=LineageIntegrityCore.seed(doc.p);doc.p._roleEpoch=_roleEpoch();doc.p.allies=[];
    const sharedIn=Object.fromEntries(plan.out.map(x=>[x.field,doc[x.field]]));for(const k of shared)delete doc[k];const srcMeta=doc.meta;delete doc.meta;
    const key='lineage_idle_save_'+slot;
    const cur=localStorage.getItem(key),reload=cur!==null;
    trace.step(reload?'\u8b80\u56de\u820a\u9032\u5ea6\u6aa2\u67e5':'\u532f\u5165\u5230\u7a7a\u4f4d\u7f6e',reload?'\u5009\u5eab\u5b58\u5165\u6b21\u6578\uff1a\u5b58\u6a94 '+(Number(doc.p.afkWhPut)||0)+'\uff0f\u5e33\u672c '+(window.__afkReloadLedger?window.__afkReloadLedger.wh(doc.p):'?'):'\u4f4d\u7f6e '+slot);
    if(!reload){try{const IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);const want=IC.identity(q);for(let n=1;n<=SAVE_SLOT_MAX;n++){if(n===slot)continue;const o=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(n):null;if(!o)continue;const r=Object.assign({},o);r.enSeed=IC.seed(o);if(IC.identity(r)===want)throw Error('\u300c'+(doc.p.name||'')+'\u300d\u5df2\u7d93\u5728\u7b2c '+n+' \u683c\u3002\u8981\u63db\u6210\u9019\u4efd\u9032\u5ea6\uff0c\u8acb\u9078\u7b2c '+n+' \u683c\u518d\u532f\u5165\u3002');}}catch(e){if(/\u5df2\u7d93\u5728\u7b2c/.test(e.message))throw e;}}
    const curSeq=(()=>{try{return Number(B.decode(cur).value.p._saveSeq)||0;}catch(e){return 0;}})(),inSeq=Number(doc.p._saveSeq)||0,newer=inSeq>curSeq;
    
    let rel2='device';
    if(reload){try{const cp=_roleReadSavePlayer(slot);if(cp)rel2=roleRel(doc.p,cp,null,null);}catch(e){}}
    if(reload&&(rel2==='backup'||rel2==='diverged')){
     const why=this.reloadWhy(doc.p,slot);if(why)throw Error(why);
     const cp=_roleReadSavePlayer(slot),IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
     const S2=x=>{const r=roleSum(x);const t=r.at?new Date(r.at):null;return 'Lv'+r.lv+'\u30fb'+r.rb+' \u8f49\uff0c\u6700\u5f8c\u5b58\u6a94 '+(t?(t.getMonth()+1)+'/'+t.getDate()+' '+('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2):'\u4e0d\u660e');};
     const msg=rel2==='backup'?'\u9019\u4efd\u662f\u300c'+(doc.p.name||'')+'\u300d\u63a5\u8457\u73a9\u4e0b\u53bb\u7684\u9032\u5ea6\u3002\n\u8981\u63db\u6210\u9019\u4efd\u9032\u5ea6\u55ce\uff1f\u9019\u500b\u4f4d\u7f6e\u76ee\u524d\u7684\u9032\u5ea6\u6703\u88ab\u84cb\u6389\uff08\u6703\u5148\u81ea\u52d5\u5099\u4efd\u4e00\u4efd\uff09\u3002'
      :'\u300c'+(doc.p.name||'')+'\u300d\u5169\u53f0\u5404\u81ea\u73a9\u904e\uff0c\u5206\u4e0d\u51fa\u54ea\u908a\u6bd4\u8f03\u65b0\uff1a\n\u9019\u53f0\uff1a'+S2(cp)+'\n\u9019\u4efd\uff1a'+S2(doc.p)+'\n\n\u8981\u63db\u6210\u9019\u4efd\u55ce\uff1f\u9019\u53f0\u9019\u500b\u89d2\u8272\u76ee\u524d\u7684\u9032\u5ea6\u6703\u88ab\u84cb\u6389\uff08\u6703\u5148\u81ea\u52d5\u5099\u4efd\u4e00\u4efd\uff09\u3002';
     if(!confirm(msg)){trace.step('\u73a9\u5bb6\u6309\u4e86\u53d6\u6d88','');trace.end(false,'\u73a9\u5bb6\u53d6\u6d88');return false;}
     const last=Math.max(Number(cp._saveSeq)||0,led&&led.seq?Number(led.seq[IC.identity(q)])||0:0);if(!((Number(doc.p._saveSeq)||0)>last))doc.p._saveSeq=last+1;
     trace.step('\u63db\u88dd\u7f6e\u9032\u5ea6',rel2==='backup'?'\u63a5\u8457\u73a9\u4e0b\u53bb\u7684\u9032\u5ea6':'\u5169\u53f0\u5404\u81ea\u73a9\u904e\uff0c\u73a9\u5bb6\u9078\u9019\u4efd');
    }
    else if(reload){const why=this.reloadWhy(doc.p,slot);if(why)throw Error(why);if(!confirm(newer?'\u9019\u4efd\u662f\u300c'+(doc.p.name||'')+'\u300d\u6bd4\u8f03\u65b0\u7684\u9032\u5ea6\uff08\u7b2c '+inSeq+' \u6b21\u5b58\u6a94\uff0c\u9019\u88e1\u662f\u7b2c '+curSeq+' \u6b21\uff09\u3002\n\u8981\u63db\u6210\u9019\u4efd\u9032\u5ea6\u55ce\uff1f\u9019\u500b\u4f4d\u7f6e\u76ee\u524d\u7684\u9032\u5ea6\u6703\u88ab\u84cb\u6389\uff08\u6703\u5148\u81ea\u52d5\u5099\u4efd\u4e00\u4efd\uff09\u3002':'\u9019\u4efd\u662f\u300c'+(doc.p.name||'')+'\u300d\u81ea\u5df1\u7684\u820a\u5b58\u6a94\u3002\n\u8981\u8b80\u56de\u9019\u4efd\u820a\u9032\u5ea6\u55ce\uff1f\u9019\u500b\u4f4d\u7f6e\u76ee\u524d\u7684\u9032\u5ea6\u6703\u88ab\u84cb\u6389\uff08\u6703\u5148\u81ea\u52d5\u5099\u4efd\u4e00\u4efd\uff09\u3002')){trace.step('\u73a9\u5bb6\u6309\u4e86\u53d6\u6d88','');trace.end(false,'\u73a9\u5bb6\u53d6\u6d88');return false;}
     const RL=window.__afkReloadLedger;if(RL)doc.p.afkReloadN=RL.count(doc.p)+1;}
    let acctCur=null;try{acctCur=reload&&typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null;}catch(e){}
    doc.p._mktRestoreAt=Date.now();   
    const apply=async()=>{
     if(localStorage.getItem(key)!==cur)throw Error('\u76ee\u7684\u4f4d\u7f6e\u7684\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u64cd\u4f5c');
     const change={key,before:cur,after:LineageLegacyCodec.wrap(JSON.stringify(doc)),reason:reload?'ROLE_RELOAD':'ROLE_IMPORT'};
     const extra=[];const put=(k,v)=>extra.push({key:k,before:localStorage.getItem(k),after:v,reason:'ROLE_IMPORT'});
     for(const x of plan.out){if(x.field==='wh'){put(x.key,('LZ1:'+LZString.compressToUTF16(JSON.stringify({items:sharedIn.wh.items,gold:Math.max(0,Math.floor(Number(sharedIn.wh.gold)||0))}))));if(localStorage.getItem(x.key+'_rm')!==null)put(x.key+'_rm','{}');}
      if(x.field==='pets'){put(x.key,LineageLegacyCodec.wrap(JSON.stringify(portablePetRoster(sharedIn.pets))));if(localStorage.getItem(x.key+'_rm')!==null)put(x.key+'_rm',LineageLegacyCodec.wrap('{}'));}}
     await R.transact(localStorage,[change,...extra],s=>LineageBackups.save({...s,originalImport:raw,slot},reload?'role-reload':'role-import'),{integrity:reload?'reload':'import',canWrite:()=>!(typeof state!=='undefined'&&state.running)&&R.scan(R.capture(localStorage)).canRepair});
     if(plan.out.length){try{_petRoster=[];_petRosterKey=null;_petRosterDirty=false;_petReleasedUids={};_whLoadUids=null;_whLoadOk=true;}catch(e){}
      for(const x of plan.out){const r=x.field==='pandoraDiamonds'?pandoraRestoreSharedDiamonds(Number(sharedIn.pandoraDiamonds)):x.field==='clanState'?clanRestoreSharedState(sharedIn.clanState):null;if(r&&!r.ok){x.failed=true;trace.step(x.name+'\u6c92\u6709\u5e36\u5165',r.error||'');}}
      markUsed();}
     if(reload&&rel2==='device'&&window.__afkReloadLedger)window.__afkReloadLedger.bump(doc.p);
     if(reload&&rel2==='device'&&acctCur&&window.__afkAcctNet)try{window.__afkAcctNet.onReload(acctCur,doc.p);}catch(e){}   
     try{const IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);const m=JSON.parse(localStorage.getItem('lineage_uid_imported_v1')||'{}');m[IC.identity(q)]=Date.now();localStorage.setItem('lineage_uid_imported_v1',JSON.stringify(m));}catch(e){}
    };
    trace.step('\u5beb\u5165\u5b58\u6a94\uff08\u4fdd\u8b77\u4ea4\u6613\uff09','\u5148\u81ea\u52d5\u5099\u4efd\u518d\u5beb\u5165');
    await (navigator.locks?navigator.locks.request('lineage-merged-save-write',{mode:'exclusive'},apply):apply());
    if(window.LineageImportLog)window.LineageImportLog.role({meta:srcMeta},slot,LineageLegacyCodec.wrap(JSON.stringify(doc)),raw);
    trace.step('\u5b8c\u6210',reload?'\u8b80\u56de\u6210\u529f':'\u532f\u5165\u6210\u529f');trace.end(true,'');
    renderLoadSelect();alert(reload?(newer?'\u5df2\u63db\u6210\u300c'+(doc.p.name||'')+'\u300d\u6bd4\u8f03\u65b0\u7684\u9032\u5ea6\uff1b\u5009\u5eab\u7b49\u5171\u7528\u8cc7\u6599\u7dad\u6301\u539f\u6a23\u3002':'\u5df2\u8b80\u56de\u300c'+(doc.p.name||'')+'\u300d\u7684\u820a\u9032\u5ea6\uff1b\u5009\u5eab\u7b49\u5171\u7528\u8cc7\u6599\u7dad\u6301\u539f\u6a23\u3002'):['\u300c'+(doc.p.name||'')+'\u300d\u5df2\u532f\u5165\u3002',plan.out.some(x=>!x.failed)?names(plan.out.filter(x=>!x.failed))+'\u4e5f\u4e00\u8d77\u5e36\u9032\u4f86\u4e86\u3002':'',plan.out.some(x=>x.failed)?names(plan.out.filter(x=>x.failed))+'\u6c92\u6709\u5e36\u9032\u4f86\uff0c\u8acb\u522a\u9664\u9019\u500b\u89d2\u8272\u5f8c\u518d\u532f\u5165\u4e00\u6b21\u3002':'',done.removed?done.removed+' \u500b\u5df2\u505c\u7528\u7684\u820a\u5bf5\u7269\u9053\u5177\u5df2\u6e05\u9664\u3002':'',done.collars?done.collars+' \u500b\u820a\u9805\u5708\u9032\u904a\u6232\u5f8c\u6703\u63db\u6210\u5bf5\u7269\u3002':'',done.items?done.items+' \u7a2e\u9019\u4e00\u7248\u9084\u6c92\u6709\u7684\u9053\u5177\u5148\u5e6b\u4f60\u4fdd\u7559\uff0c\u4e4b\u5f8c\u652f\u63f4\u6703\u81ea\u52d5\u653e\u56de\u80cc\u5305\u3002':'',done.skills?done.skills+' \u500b\u9019\u4e00\u7248\u9084\u6c92\u6709\u7684\u6280\u80fd\u5148\u5e6b\u4f60\u4fdd\u7559\u3002':'',done.capped?done.capped+' \u4ef6\u88dd\u5099\u8d85\u904e\u9019\u4e00\u7248\u7684\u5f37\u5316\u4e0a\u9650\uff0c\u6703\u964d\u5230\u4e0a\u9650\u3002':''].filter(Boolean).join('\n'));return true;
   }catch(e){alert(trace.fail(e));return false;}
  },
  roleFromFull(d0,slot){
   const cur=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null,IC=window.LineageIntegrityCore;
   if(!cur||!IC)return {why:'\u9019\u662f\u5b8c\u6574\u5099\u4efd\u3002\u8981\u8b80\u56de\u67d0\u500b\u89d2\u8272\u7684\u820a\u9032\u5ea6\uff0c\u8acb\u5148\u9078\u90a3\u500b\u89d2\u8272\u539f\u672c\u7684\u5b58\u6a94\u4f4d\u7f6e\u518d\u532f\u5165\uff1b\u8981\u6574\u500b\u9084\u539f\u8acb\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u3002'};
   const want=IC.identity(cur);
   for(const k of d0.roles||[]){try{const v=d0.keys[k],p=B.decode(v).value.p;if(!p)continue;const q=Object.assign({},p);q.enSeed=IC.seed(p);if(IC.identity(q)===want)return v;}catch(e){}}
   return {why:'\u9019\u4efd\u5b8c\u6574\u5099\u4efd\u88e1\u6c92\u6709\u300c'+(cur.name||'')+'\u300d\u3002\u53ea\u80fd\u8b80\u56de\u540c\u4e00\u500b\u89d2\u8272\u81ea\u5df1\u7684\u820a\u9032\u5ea6\uff1b\u8981\u6574\u500b\u9084\u539f\u8acb\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u3002'};
  },
  
  reloadWhy(p,slot){
   try{
    const cur=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null;const IC=window.LineageIntegrityCore;
    if(!cur||!IC)return '\u6b64\u4f4d\u7f6e\u5df2\u6709\u89d2\u8272\uff0c\u8acb\u9078\u64c7\u7a7a\u7684\u5b58\u6a94\u4f4d\u7f6e\u3002';
    const q=Object.assign({},p);q.enSeed=IC.seed(p);
    if(IC.identity(q)!==IC.identity(cur))return '\u6b64\u4f4d\u7f6e\u5df2\u6709\u5225\u7684\u89d2\u8272\u3002\u53ea\u80fd\u628a\u540c\u4e00\u500b\u89d2\u8272\u81ea\u5df1\u7684\u820a\u5b58\u6a94\u8b80\u56de\u5b83\u539f\u672c\u7684\u4f4d\u7f6e\uff1b\u5176\u4ed6\u89d2\u8272\u8acb\u9078\u7a7a\u7684\u5b58\u6a94\u4f4d\u7f6e\u3002';
    const RL=window.__afkReloadLedger;if(RL&&(Number(p.afkWhPut)||0)<RL.wh(cur))return '\u9019\u4efd\u820a\u5b58\u6a94\u4e4b\u5f8c\uff0c\u9019\u500b\u89d2\u8272\u6709\u628a\u6771\u897f\u5b58\u9032\u5009\u5eab\uff0c\u4e0d\u80fd\u8b80\u56de\u9019\u4efd\u5b58\u6a94\uff08\u907f\u514d\u5009\u5eab\u88e1\u7684\u6771\u897f\u8b8a\u6210\u5169\u4efd\uff09\u3002';
    return '';
   }catch(e){return '\u8b80\u4e0d\u5230\u9019\u500b\u4f4d\u7f6e\u7684\u89d2\u8272\uff1a'+e.message;}
  },
  async beforeImport(raw,slot,inner){
   const own=!T;if(own)trace.start(raw,slot);
   try{
    trace.step('\u904a\u6232\u72c0\u614b',(typeof state!=='undefined'&&state.running)?'\u904a\u6232\u9084\u5728\u9032\u884c\u4e2d':'\u5728\u89d2\u8272\u9078\u64c7\u756b\u9762');
    if(typeof player!=='undefined'&&player&&player.cls&&typeof state!=='undefined'&&state.running)throw Error('\u8acb\u5148\u8fd4\u56de\u89d2\u8272\u9078\u64c7\u756b\u9762\uff0c\u518d\u532f\u5165\u5b58\u6a94\u3002');
    const data=B.inspect(raw);
    trace.step('\u6aa2\u67e5\u8077\u696d\u50b3\u627f\u8cc7\u6599',data.kind==='role'?shortP(data.value.p)+(data.value.p.classPath?'\uff0c\u6709\u8077\u696d\u9032\u5316 '+data.value.p.classPath.route+' \u7b2c '+data.value.p.classPath.stage+' \u6bb5':'\uff0c\u6c92\u6709\u8077\u696d\u9032\u5316'):'\u5b8c\u6574\u5099\u4efd');
    if(data.kind==='role'&&window.LineageClassCore&&!LineageClassCore.valid(data.value.p))throw Error('\u8077\u696d\u50b3\u627f\u8cc7\u6599\u8207\u76ee\u524d\u7248\u672c\u4e0d\u76f8\u5bb9\uff0c\u672a\u4fee\u6539\u539f\u59cb\u5b58\u6a94');if(data.kind!=='role')throw Error('\u9019\u662f\u5b8c\u6574\u5099\u4efd\uff0c\u8acb\u5230\u300c\u5b58\u6a94\u8207\u4fee\u5fa9\u300d\u9084\u539f\u3002');
    trace.step('\u6aa2\u67e5\u5b58\u6a94\u4f4d\u7f6e','\u4f4d\u7f6e '+slot+'\uff08\u4e0a\u9650 '+(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:'?')+'\uff09'+(slotSummary(slot)?'\uff0c\u5df2\u6709\u89d2\u8272':'\uff0c\u7a7a\u4f4d\u7f6e'));
    if(!Number.isInteger(slot)||slot<1||slot>SAVE_SLOT_MAX)throw Error('\u8acb\u5148\u9078\u64c7\u6709\u6548\u7684\u5b58\u6a94\u4f4d\u7f6e\u3002');
    if(slotSummary(slot)){trace.step('\u540c\u4e00\u500b\u89d2\u8272\u6aa2\u67e5','\u5099\u4efd\uff1a'+shortP(data.value.p));const why=this.reloadWhy(data.value.p,slot);if(why)throw Error(why);}
    const keys=R.capture(localStorage),status=R.scan(keys);
    trace.step('\u5176\u4ed6\u5206\u9801\u6aa2\u67e5',status.canRepair?'\u6c92\u6709\u5176\u4ed6\u5206\u9801\u5728\u7528':'\u6709\u5176\u4ed6\u904a\u6232\u5206\u9801\u958b\u8457');
    if(!status.canRepair)throw Error('\u5176\u4ed6\u904a\u6232\u5206\u9801\u4ecd\u5728\u4f7f\u7528\u8cc7\u6599\uff0c\u8acb\u5148\u95dc\u9589\u5f8c\u518d\u532f\u5165\u3002');
    trace.step('\u6aa2\u67e5\u5e2d\u7433\u754c\u7d04\u8cc7\u6599','');
    if(window.LineageSherineCore&&!LineageSherineCore.valid(data.value.p))throw Error('\u5e2d\u7433\u754c\u7d04\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49');
    const compatibility=B.analyzeCompatibility(data.value,profile(data.value.p),{import:true});
    trace.step('\u7248\u672c\u76f8\u5bb9\u6aa2\u67e5',compatibility.ok?'\u76f8\u5bb9':(compatibility.blockers||[]).map(b=>b.message).join('\uff1b'));
    if(!compatibility.ok)throw Error(compatibility.blockers[0].message+' \u539f\u59cb\u6a94\u5df2\u4fdd\u7559\uff0c\u8acb\u4f7f\u7528\u5c0d\u61c9\u7248\u672c\u3002');
    trace.step('\u532f\u5165\u524d\u81ea\u52d5\u5099\u4efd','');
    const snapshot={format:R.ID,schema:1,createdAt:new Date().toISOString(),keys,changes:[],originalImport:raw,slot};
    await LineageBackups.save(snapshot,'before-import');
    const after=R.capture(localStorage);
    if(!R.scan(after).canRepair)throw Error('\u5099\u4efd\u671f\u9593\u6709\u5176\u4ed6\u904a\u6232\u5206\u9801\u555f\u52d5\uff0c\u8acb\u95dc\u9589\u5f8c\u91cd\u65b0\u532f\u5165\u3002');
    
    const stable=k=>k!=='fb5_active_role_sessions_v1'&&k!=='fb5_tab_ver_v1'&&k!==R.DEVICE_CLOCK&&k!==R.SHADOW_IDX&&!/^afk_diag_/.test(k);
    for(const k of new Set([...Object.keys(keys),...Object.keys(after)]))if(stable(k)&&keys[k]!==after[k]){trace.step('\u5099\u4efd\u671f\u9593\u8cc7\u6599\u8b8a\u52d5','\u8b8a\u52d5\u7684\u8cc7\u6599\uff1a'+k);throw Error('\u5099\u4efd\u671f\u9593\u8cc7\u6599\u5df2\u8b8a\u66f4\uff0c\u8acb\u91cd\u65b0\u532f\u5165\u3002');}
    if(own)trace.end(true,'\u6aa2\u67e5\u901a\u904e');
    return true;
   }catch(e){alert(trace.fail(e));return false;}
  },
  
  async mergePreview(pack){
   const data=B.inspect(JSON.stringify(pack));if(data.kind!=='full')return null;
   const cur0=R.capture(localStorage),curRoles=B.roleKeys(cur0);if(!curRoles.length)return {roles:[],shared:[],deviceHas:false};
   const IC=window.LineageIntegrityCore,idOf=p=>{const q=Object.assign({},p);q.enSeed=IC.seed(p);return IC.identity(q);},dec=raw=>{try{return B.decode(raw).value.p;}catch(e){return null;}};
   const mine={};for(const k of curRoles){const p=dec(cur0[k]);if(p)mine[idOf(p)]={key:k,p};}
   const roles=[];for(const k of B.roleKeys(data.keys)){const p=dec(data.keys[k]);if(!p)continue;const id=idOf(p),m=mine[id];
    if(m)roles.push({id,slot:Number(String(m.key).replace(/\D+/g,''))||0,rel:roleRel(p,m.p,data.keys[k],cur0[m.key]),dev:roleSum(m.p),bak:roleSum(p)});else roles.push({id,slot:0,rel:'new',bak:roleSum(p)});}
   const cB=chainOf(data.keys),cD=chainOf(cur0),shared=[];
   for(const k of Object.keys(data.keys)){if(!SHARED.test(k)||!Object.prototype.hasOwnProperty.call(cur0,k))continue;const hB=fnv(data.keys[k]),hD=fnv(cur0[k]);if(hB===hD)continue;const histB=cB.keys[k]||[],histD=cD.keys[k]||[];if(histB.includes(hD)||histD.includes(hB))continue;if(!shared.includes(SHARED_N(k)))shared.push(SHARED_N(k));}
   return {roles,shared,deviceHas:true,deviceOnly:curRoles.filter(k=>{const p=dec(cur0[k]);return p&&!roles.some(r=>r.id===idOf(p));}).length};
  },
  
  async restoreFull(pack,opt){
   opt=opt||{};
   if(typeof state!=='undefined'&&state.running)throw Error('\u8acb\u5148\u8fd4\u56de\u89d2\u8272\u9078\u64c7\u756b\u9762\u518d\u9084\u539f\u3002');
   const data=B.inspect(JSON.stringify(pack));if(data.kind!=='full')throw Error('\u4e0d\u662f\u5b8c\u6574\u8cc7\u6599\u5099\u4efd\u3002');
   const qp=R.quarantinePlan(data.keys);
   if(qp.count){
    if(!await confirm('\u5099\u4efd\u6709 '+qp.count+' \u7b46\u7f3a\u5c11\u7269\u54c1 ID\u3002\u662f\u5426\u5b8c\u6574\u5099\u4efd\u5f8c\u5c01\u5b58\u7570\u5e38\u8a18\u9304\uff0c\u518d\u9084\u539f\u5176\u9918\u5167\u5bb9\uff1f\u4e0d\u731c\u9020\u6216\u522a\u9664\u539f\u8a18\u9304\u3002'))throw Error('\u5df2\u53d6\u6d88\u5c01\u5b58\uff0c\u539f\u6a94\u672a\u66f4\u6539');
    await LineageBackups.save({format:R.ID,schema:1,keys:data.keys,changes:[],originalImport:JSON.stringify(pack)},'import-original');
    data.keys={...data.keys};for(const change of qp.changes)data.keys[change.key]=change.after;
   }
   if(R.scan(data.keys).issues.some(x=>x.severity==='critical'))throw Error('\u5099\u4efd\u542b\u6709\u6bc0\u640d\u89d2\u8272\uff0c\u6c92\u6709\u5beb\u5165\u4efb\u4f55\u8cc7\u6599\u3002');
   for(const key of B.roleKeys(data.keys)){
    const role=B.decode(data.keys[key]).value;
    if(window.LineageClassCore&&!LineageClassCore.valid(role.p))throw Error('\u5099\u4efd\u4e2d\u7684\u8077\u696d\u50b3\u627f\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49');
    if(window.LineageSherineCore&&!LineageSherineCore.valid(role.p))throw Error('\u5e2d\u7433\u754c\u7d04\u8cc7\u6599\u7121\u6cd5\u9a57\u8b49');
    const c=B.analyzeCompatibility(role,profile(role.p),{import:true});if(!c.ok)throw Error('\u7b2c '+(Number(key.replace(/\D+/g,''))||1)+' \u683c\uff1a'+c.blockers[0].message);
    if(c.warnings.some(w=>['UNKNOWN_ITEM','UNKNOWN_SKILL','UNKNOWN_MAP'].includes(w.code))){B.adaptRole(role,profile(role.p),HOME);data.keys={...data.keys,[key]:LineageLegacyCodec.wrap(JSON.stringify(role))};}
   }
   const soulKey=window.LineageClasses?.KEY;if(soulKey&&data.keys[soulKey]&&!LineageClassCore.validVault(JSON.parse(data.keys[soulKey])))throw Error('\u5099\u4efd\u4e2d\u7684\u9b42\u9b44\u7c3f\u7121\u6cd5\u9a57\u8b49');
   
   const importLog=window.LineageImportLog?window.LineageImportLog.full(pack,data.keys,JSON.stringify(pack),qp.count):null;
   const cur0=R.capture(localStorage),curRoles=B.roleKeys(cur0);let report=null;
   const bumpTo=(raw,n)=>{try{const doc=B.decode(raw).value;if(!doc||!doc.p)return raw;doc.p._saveSeq=n;return LineageLegacyCodec.wrap(JSON.stringify(doc));}catch(e){return raw;}};
   if(curRoles.length&&opt.mode==='replace'){
    
    const IC=window.LineageIntegrityCore,idOf=p=>{const q=Object.assign({},p);q.enSeed=IC.seed(p);return IC.identity(q);},dec=raw=>{try{return B.decode(raw).value.p;}catch(e){return null;}};
    let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
    const mine={};for(const k of curRoles){const p=dec(cur0[k]);if(p)mine[idOf(p)]={key:k,p};}
    report={replaced:[],kept:[],added:[],skipped:[],shared:{},mode:'replace'};const out={...data.keys},name=p=>(p&&p.name)||'\uff08\u672a\u547d\u540d\uff09',slotN=k=>Number(String(k).replace(/\D+/g,''))||k;
    for(const k of B.roleKeys(data.keys)){const p=dec(data.keys[k]);if(!p)continue;const id=idOf(p),m=mine[id],last=Math.max(m?(Number(m.p._saveSeq)||0):0,led&&led.seq?Number(led.seq[id])||0:0);
     if(m&&roleRel(p,m.p,data.keys[k],cur0[m.key])==='device'){delete out[k];let dest=Object.prototype.hasOwnProperty.call(out,m.key)?null:m.key;if(!dest)for(let n=1;n<=(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:40);n++){const kk='lineage_idle_save_'+n;if(!Object.prototype.hasOwnProperty.call(out,kk)){dest=kk;break;}}if(dest)out[dest]=cur0[m.key];report.kept.push('\u7b2c '+slotN(dest||m.key)+' \u683c\u300c'+name(m.p)+'\u300d\uff08\u5099\u4efd\u662f\u9019\u500b\u89d2\u8272\u6bd4\u8f03\u820a\u7684\u9032\u5ea6\uff09');continue;}
     if((Number(p._saveSeq)||0)<=last)out[k]=bumpTo(data.keys[k],last+1);
     report.replaced.push('\u7b2c '+slotN(k)+' \u683c\u300c'+name(p)+'\u300d');}
    data.keys=out;
   }
   else if(curRoles.length){
    const IC=window.LineageIntegrityCore,seqOf=p=>IC.saveSeq?IC.saveSeq(p):(Number(p&&p._saveSeq)||0),idOf=p=>{const q=Object.assign({},p);q.enSeed=IC.seed(p);return IC.identity(q);};
    const dec=raw=>{try{return B.decode(raw).value.p;}catch(e){return null;}};
    let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
    const mine={};for(const k of curRoles){const p=dec(cur0[k]);if(p)mine[idOf(p)]={key:k,p};}
    const impIds={};const out={...cur0};report={replaced:[],kept:[],added:[],skipped:[],shared:''};
    const name=p=>(p&&p.name)||'\uff08\u672a\u547d\u540d\uff09',slotN=k=>Number(String(k).replace(/\D+/g,''))||k;
    for(const k of B.roleKeys(data.keys)){
     const p=dec(data.keys[k]);if(!p)continue;const id=idOf(p),m=mine[id];
     if(m){const rel=roleRel(p,m.p,data.keys[k],cur0[m.key]),useB=rel==='backup'||(rel==='diverged'&&(opt.pick&&opt.pick[id])==='backup');
      if(useB){const last=Math.max(seqOf(m.p),led&&led.seq?Number(led.seq[id])||0:0);out[m.key]=seqOf(p)>last?data.keys[k]:bumpTo(data.keys[k],last+1);impIds[id]=Date.now();report.replaced.push('\u7b2c '+slotN(m.key)+' \u683c\u300c'+name(p)+'\u300d'+(rel==='diverged'?'\uff08\u4f60\u9078\u4e86\u5099\u4efd\uff09':'\uff08\u5099\u4efd\u6bd4\u8f03\u65b0\uff09'));}
      else report.kept.push('\u7b2c '+slotN(m.key)+' \u683c\u300c'+name(m.p)+'\u300d'+(rel==='diverged'?'\uff08\u4f60\u9078\u4e86\u9019\u53f0\uff09':rel==='same'?'\uff08\u5169\u908a\u4e00\u6a23\uff09':'\uff08\u9019\u53f0\u6bd4\u8f03\u65b0\uff09'));continue;}
     const last=led&&led.seq?Number(led.seq[id])||0:0,seen=!!(led&&led.seen&&Object.prototype.hasOwnProperty.call(led.seen,id));
     if(seen&&seqOf(p)<=last){report.skipped.push('\u300c'+name(p)+'\u300d\uff08\u9019\u53f0\u4ee5\u524d\u6709\u904e\u3001\u9019\u4efd\u6bd4\u8f03\u820a\uff09');continue;}
     let dest=Object.prototype.hasOwnProperty.call(out,k)?null:k;
     if(!dest)for(let n=1;n<=(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:40);n++){const kk='lineage_idle_save_'+n;if(!Object.prototype.hasOwnProperty.call(out,kk)){dest=kk;break;}}
     if(!dest){report.skipped.push('\u300c'+name(p)+'\u300d\uff08\u6c92\u6709\u7a7a\u7684\u5b58\u6a94\u4f4d\u7f6e\uff09');continue;}
     out[dest]=data.keys[k];impIds[id]=Date.now();report.added.push('\u7b2c '+slotN(dest)+' \u683c\u300c'+name(p)+'\u300d');
    }
    
    const cB=chainOf(data.keys),cD=chainOf(cur0),sh={};
    for(const k of new Set([...Object.keys(cur0),...Object.keys(data.keys)])){
     if(DEX.test(k)){if(Object.prototype.hasOwnProperty.call(data.keys,k)){if(!Object.prototype.hasOwnProperty.call(cur0,k))out[k]=data.keys[k];else{const u=unionDex(cur0[k],data.keys[k]);if(u!=null)out[k]=u;}}continue;}
     if(!SHARED.test(k))continue;
     const inB=Object.prototype.hasOwnProperty.call(data.keys,k),inD=Object.prototype.hasOwnProperty.call(cur0,k);if(!inB)continue;
     const hB=fnv(data.keys[k]),hD=inD?fnv(cur0[k]):null,histB=cB.keys[k]||[],histD=cD.keys[k]||[];let r;
     if(!inD){out[k]=data.keys[k];r='backup';}
     else if(hB===hD)r='same';
     else if(histB.includes(hD)){out[k]=data.keys[k];r='backup';const L=histD.slice();for(const h of histB)if(!L.includes(h))L.push(h);cD.keys[k]=L.slice(-60);}
     else if(histD.includes(hB))r='device-newer';
     else if(opt.shared==='backup'){out[k]=data.keys[k];r='both-backup';}
     else r='both';
     sh[SHARED_N(k)]=r;
    }
    out[CHAIN]=JSON.stringify({v:2,keys:cD.keys});report.shared=sh;
    try{const m=JSON.parse(out['lineage_uid_imported_v1']||'{}');Object.assign(m,impIds);out['lineage_uid_imported_v1']=JSON.stringify(m);}catch(e){}
    data.keys=out;
   }
   
   data.keys={...data.keys};if(importLog)data.keys[window.LineageImportLog.KEY]=importLog;if(Object.prototype.hasOwnProperty.call(cur0,DEV_KEY))data.keys[DEV_KEY]=cur0[DEV_KEY];else delete data.keys[DEV_KEY];
   
   if(typeof LZString!=='undefined'){data.keys={...data.keys};for(const k of Object.keys(data.keys)){const v=data.keys[k];if((/^lineage_idle_save(?:_\d+)?$/.test(k)||/^lineage_idle_warehouse(?:_[a-z]+)*$/.test(k))&&typeof v==='string'&&v.length>20000&&v.slice(0,4)!=='LZ1:'){try{const z='LZ1:'+LZString.compressToUTF16(v);if(LZString.decompressFromUTF16(z.slice(4))===v)data.keys[k]=z;}catch{}}}}
   const apply=()=>{if(typeof _lzWorkerRev!=='undefined')for(const k of new Set([...Object.keys(data.keys),...Object.keys(R.capture(localStorage))]))_lzWorkerRev[k]=(_lzWorkerRev[k]||0)+1;return R.transact(localStorage,R.fullRestorePlan(data.keys,R.capture(localStorage)),snapshot=>LineageBackups.save(snapshot,'full-restore'),{canWrite:()=>R.scan(R.capture(localStorage)).canRepair});};
   const res=await (navigator.locks?navigator.locks.request('lineage-merged-save-write',{mode:'exclusive'},apply):apply());
   if(report)try{sessionStorage.setItem('lineage_merge_report',JSON.stringify(report));}catch(e){}
   return Object.assign({},res,{merge:report});
  }
 };
})();
