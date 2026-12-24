 
(function(){'use strict';
 const B=window.LineageSaveBridge,R=window.LineageRecovery;
 function profile(p){
  const items=Object.fromEntries(Object.getOwnPropertyNames(DB.items).map(id=>{const d=DB.items[id],cap=['wpn','arm','acc'].includes(d.type)?enhanceCap(d):null,relic=!!window.__afkRelicPlus?.kindOk(d);return [id,{name:d.n,type:d.type,cap,relic,relicMax:relic?(cap<=5?10:15):undefined}];}));
  return {sherineSystem:1,classSystem:1,derivedRelics:1,items,maxLevel:typeof window.__afkLvCap==='function'?__afkLvCap(p):100,skills:Object.keys(DB.skills),maps:[...new Set([...Object.keys(DB.maps),...Object.keys(DB.towns),...Object.values(typeof MAP_CATEGORIES!=='undefined'?MAP_CATEGORIES:{}).flat().map(x=>x.v).filter(Boolean)])]};
 }
 
 const DBG_KEY='lineage_import_debug_v1';let T=null;
 const shortP=p=>p?((p.name||'?')+'／'+(p.cls||'?')+'／'+(p.rebirth||0)+'轉 Lv'+(p.lv||'?')):'（無）';
 const trace={
  start(raw,slot){let head='';try{head=String(raw||'').replace(/^\uFEFF/,'').trimStart().slice(0,5);}catch(e){}
   T={at:new Date().toISOString(),slot,size:(raw||'').length,head,ver:(window.__afkCodeVersion||(typeof document!=='undefined'&&document.querySelector?(document.querySelector('script[src*="save-gate.js"]')||{}).src:'')||'').toString().slice(-20),ua:(typeof navigator!=='undefined'&&navigator.userAgent||'').replace(/\s+/g,' ').slice(0,120),steps:[],ok:null,msg:'',failStep:''};},
  step(name,detail){if(T)T.steps.push({n:name,d:String(detail==null?'':detail).slice(0,300),t:Date.now()});},
  end(ok,msg){if(!T)return;T.ok=ok;T.msg=String(msg||'').slice(0,500);if(!ok)T.failStep=(T.steps[T.steps.length-1]||{}).n||'';
   try{const a=JSON.parse(localStorage.getItem(DBG_KEY)||'[]');a.unshift(T);localStorage.setItem(DBG_KEY,JSON.stringify(a.slice(0,20)));}catch(e){}
   const r=T;T=null;return r;},
  fail(e){const r=trace.end(false,e&&e.message||e);return '匯入已停止：'+(e&&e.message||e);}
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
  add('wh',whKey(doc.p),'倉庫',record(doc.wh)&&Array.isArray(doc.wh.items)&&(doc.wh.items.length||Number(doc.wh.gold)>0));
  add('pets',PET_ROSTER_KEY+modeSuffix(cl,false),'寵物',Array.isArray(doc.pets)&&doc.pets.length);
  add('pandoraDiamonds','fb5_pandora_relic_market_v1','龍之鑽石',Number(doc.pandoraDiamonds)>0);
  add('clanState','fb5_clan_state_v1','血盟',record(doc.clanState)&&record(doc.clanState.modes)&&record(doc.clanState.members)&&(doc.clanState.modes.normal||doc.clanState.modes.classic));return {out,skip};};
 const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const HOME='town_silver_knight';
 const SHARED_N=k=>/warehouse/.test(k)?'倉庫':/pet_roster/.test(k)?'寵物':/pandora/.test(k)?'龍之鑽石與布告欄':/clan/.test(k)?'血盟':/souls/.test(k)?'魂魄簿':k;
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
    trace.step('讀取檔案','大小 '+(raw||'').length+' 字元、開頭「'+String(raw||'').replace(/^\uFEFF/,'').trimStart().slice(0,5)+'」；選的位置 '+slot+'：'+shortP(cur0));
    
    let d0=null;try{d0=B.inspect(raw);}catch(e){trace.step('判斷檔案種類','解不開：'+(e.message||e));throw e;}
    trace.step('判斷檔案種類',d0.kind==='full'?'完整備份（裡面有 '+(d0.roles||[]).length+' 個角色）':'單一角色存檔：'+shortP(d0.value&&d0.value.p)+(d0.signed?'，有簽章':'，沒有簽章')+(d0.compressed?'，壓縮過':''));
    if(d0.kind==='full'){const pick=this.roleFromFull(d0,slot);trace.step('從完整備份挑角色',typeof pick==='string'?'找到這個位置的角色':pick.why);if(typeof pick!=='string')throw Error(pick.why);raw=pick;}
    if(!await this.beforeImport(raw,slot,true))return false;
    const decoded=B.decode(raw),doc=decoded.value;
    if(!decoded.signed&&!confirm('此存檔沒有完整性簽章。仍要匯入舊版角色嗎？')){trace.step('玩家按了取消','');trace.end(false,'玩家取消');return false;}
    const shared=['wh','pets','pandoraDiamonds','clanState'];
    const hadRole=localStorage.getItem('lineage_idle_save_'+slot)!==null,plan=hadRole?{out:[],skip:[]}:sharedPlan(doc),done=B.adaptRole(doc,profile(doc.p),HOME),names=a=>a.map(x=>x.name).join('、');
    if(plan.skip.length&&!confirm('這裡已經有'+names(plan.skip)+'的資料，會保留這裡的，不用檔案裡的。\n要繼續匯入角色嗎？')){trace.step('玩家按了取消','');trace.end(false,'玩家取消');return false;}
    doc.p.enSeed=LineageIntegrityCore.seed(doc.p);doc.p._roleEpoch=_roleEpoch();doc.p.allies=[];
    const sharedIn=Object.fromEntries(plan.out.map(x=>[x.field,doc[x.field]]));for(const k of shared)delete doc[k];const srcMeta=doc.meta;delete doc.meta;
    const key='lineage_idle_save_'+slot;
    const cur=localStorage.getItem(key),reload=cur!==null;
    trace.step(reload?'讀回舊進度檢查':'匯入到空位置',reload?'倉庫存入次數：存檔 '+(Number(doc.p.afkWhPut)||0)+'／帳本 '+(window.__afkReloadLedger?window.__afkReloadLedger.wh(doc.p):'?'):'位置 '+slot);
    if(!reload){try{const IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);const want=IC.identity(q);for(let n=1;n<=SAVE_SLOT_MAX;n++){if(n===slot)continue;const o=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(n):null;if(!o)continue;const r=Object.assign({},o);r.enSeed=IC.seed(o);if(IC.identity(r)===want)throw Error('「'+(doc.p.name||'')+'」已經在第 '+n+' 格。要換成這份進度，請選第 '+n+' 格再匯入。');}}catch(e){if(/已經在第/.test(e.message))throw e;}}
    const curSeq=(()=>{try{return Number(B.decode(cur).value.p._saveSeq)||0;}catch(e){return 0;}})(),inSeq=Number(doc.p._saveSeq)||0,newer=inSeq>curSeq;
    
    let rel2='device';
    if(reload){try{const cp=_roleReadSavePlayer(slot);if(cp)rel2=roleRel(doc.p,cp,null,null);}catch(e){}}
    if(reload&&(rel2==='backup'||rel2==='diverged')){
     const why=this.reloadWhy(doc.p,slot);if(why)throw Error(why);
     const cp=_roleReadSavePlayer(slot),IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
     const S2=x=>{const r=roleSum(x);const t=r.at?new Date(r.at):null;return 'Lv'+r.lv+'・'+r.rb+' 轉，最後存檔 '+(t?(t.getMonth()+1)+'/'+t.getDate()+' '+('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2):'不明');};
     const msg=rel2==='backup'?'這份是「'+(doc.p.name||'')+'」接著玩下去的進度。\n要換成這份進度嗎？這個位置目前的進度會被蓋掉（會先自動備份一份）。'
      :'「'+(doc.p.name||'')+'」兩台各自玩過，分不出哪邊比較新：\n這台：'+S2(cp)+'\n這份：'+S2(doc.p)+'\n\n要換成這份嗎？這台這個角色目前的進度會被蓋掉（會先自動備份一份）。';
     if(!confirm(msg)){trace.step('玩家按了取消','');trace.end(false,'玩家取消');return false;}
     const last=Math.max(Number(cp._saveSeq)||0,led&&led.seq?Number(led.seq[IC.identity(q)])||0:0);if(!((Number(doc.p._saveSeq)||0)>last))doc.p._saveSeq=last+1;
     trace.step('換裝置進度',rel2==='backup'?'接著玩下去的進度':'兩台各自玩過，玩家選這份');
    }
    else if(reload){const why=this.reloadWhy(doc.p,slot);if(why)throw Error(why);if(!confirm(newer?'這份是「'+(doc.p.name||'')+'」比較新的進度（第 '+inSeq+' 次存檔，這裡是第 '+curSeq+' 次）。\n要換成這份進度嗎？這個位置目前的進度會被蓋掉（會先自動備份一份）。':'這份是「'+(doc.p.name||'')+'」自己的舊存檔。\n要讀回這份舊進度嗎？這個位置目前的進度會被蓋掉（會先自動備份一份）。')){trace.step('玩家按了取消','');trace.end(false,'玩家取消');return false;}
     const RL=window.__afkReloadLedger;if(RL)doc.p.afkReloadN=RL.count(doc.p)+1;}
    let acctCur=null;try{acctCur=reload&&typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null;}catch(e){}
    doc.p._mktRestoreAt=Date.now();   
    const apply=async()=>{
     if(localStorage.getItem(key)!==cur)throw Error('目的位置的資料已變更，請重新操作');
     const change={key,before:cur,after:LineageLegacyCodec.wrap(JSON.stringify(doc)),reason:reload?'ROLE_RELOAD':'ROLE_IMPORT'};
     const extra=[];const put=(k,v)=>extra.push({key:k,before:localStorage.getItem(k),after:v,reason:'ROLE_IMPORT'});
     for(const x of plan.out){if(x.field==='wh'){put(x.key,('LZ1:'+LZString.compressToUTF16(JSON.stringify({items:sharedIn.wh.items,gold:Math.max(0,Math.floor(Number(sharedIn.wh.gold)||0))}))));if(localStorage.getItem(x.key+'_rm')!==null)put(x.key+'_rm','{}');}
      if(x.field==='pets'){put(x.key,LineageLegacyCodec.wrap(JSON.stringify(portablePetRoster(sharedIn.pets))));if(localStorage.getItem(x.key+'_rm')!==null)put(x.key+'_rm',LineageLegacyCodec.wrap('{}'));}}
     await R.transact(localStorage,[change,...extra],s=>LineageBackups.save({...s,originalImport:raw,slot},reload?'role-reload':'role-import'),{integrity:reload?'reload':'import',canWrite:()=>!(typeof state!=='undefined'&&state.running)&&R.scan(R.capture(localStorage)).canRepair});
     if(plan.out.length){try{_petRoster=[];_petRosterKey=null;_petRosterDirty=false;_petReleasedUids={};_whLoadUids=null;_whLoadOk=true;}catch(e){}
      for(const x of plan.out){const r=x.field==='pandoraDiamonds'?pandoraRestoreSharedDiamonds(Number(sharedIn.pandoraDiamonds)):x.field==='clanState'?clanRestoreSharedState(sharedIn.clanState):null;if(r&&!r.ok){x.failed=true;trace.step(x.name+'沒有帶入',r.error||'');}}
      markUsed();}
     if(reload&&rel2==='device'&&window.__afkReloadLedger)window.__afkReloadLedger.bump(doc.p);
     if(reload&&rel2==='device'&&acctCur&&window.__afkAcctNet)try{window.__afkAcctNet.onReload(acctCur,doc.p);}catch(e){}   
     try{const IC=window.LineageIntegrityCore,q=Object.assign({},doc.p);q.enSeed=IC.seed(doc.p);const m=JSON.parse(localStorage.getItem('lineage_uid_imported_v1')||'{}');m[IC.identity(q)]=Date.now();localStorage.setItem('lineage_uid_imported_v1',JSON.stringify(m));}catch(e){}
    };
    trace.step('寫入存檔（保護交易）','先自動備份再寫入');
    await (navigator.locks?navigator.locks.request('lineage-merged-save-write',{mode:'exclusive'},apply):apply());
    if(window.LineageImportLog)window.LineageImportLog.role({meta:srcMeta},slot,LineageLegacyCodec.wrap(JSON.stringify(doc)),raw);
    trace.step('完成',reload?'讀回成功':'匯入成功');trace.end(true,'');
    renderLoadSelect();alert(reload?(newer?'已換成「'+(doc.p.name||'')+'」比較新的進度；倉庫等共用資料維持原樣。':'已讀回「'+(doc.p.name||'')+'」的舊進度；倉庫等共用資料維持原樣。'):['「'+(doc.p.name||'')+'」已匯入。',plan.out.some(x=>!x.failed)?names(plan.out.filter(x=>!x.failed))+'也一起帶進來了。':'',plan.out.some(x=>x.failed)?names(plan.out.filter(x=>x.failed))+'沒有帶進來，請刪除這個角色後再匯入一次。':'',done.removed?done.removed+' 個已停用的舊寵物道具已清除。':'',done.collars?done.collars+' 個舊項圈進遊戲後會換成寵物。':'',done.items?done.items+' 種這一版還沒有的道具先幫你保留，之後支援會自動放回背包。':'',done.skills?done.skills+' 個這一版還沒有的技能先幫你保留。':'',done.capped?done.capped+' 件裝備超過這一版的強化上限，會降到上限。':''].filter(Boolean).join('\n'));return true;
   }catch(e){alert(trace.fail(e));return false;}
  },
  roleFromFull(d0,slot){
   const cur=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null,IC=window.LineageIntegrityCore;
   if(!cur||!IC)return {why:'這是完整備份。要讀回某個角色的舊進度，請先選那個角色原本的存檔位置再匯入；要整個還原請到「存檔與修復」。'};
   const want=IC.identity(cur);
   for(const k of d0.roles||[]){try{const v=d0.keys[k],p=B.decode(v).value.p;if(!p)continue;const q=Object.assign({},p);q.enSeed=IC.seed(p);if(IC.identity(q)===want)return v;}catch(e){}}
   return {why:'這份完整備份裡沒有「'+(cur.name||'')+'」。只能讀回同一個角色自己的舊進度；要整個還原請到「存檔與修復」。'};
  },
  
  reloadWhy(p,slot){
   try{
    const cur=typeof _roleReadSavePlayer==='function'?_roleReadSavePlayer(slot):null;const IC=window.LineageIntegrityCore;
    if(!cur||!IC)return '此位置已有角色，請選擇空的存檔位置。';
    const q=Object.assign({},p);q.enSeed=IC.seed(p);
    if(IC.identity(q)!==IC.identity(cur))return '此位置已有別的角色。只能把同一個角色自己的舊存檔讀回它原本的位置；其他角色請選空的存檔位置。';
    const RL=window.__afkReloadLedger;if(RL&&(Number(p.afkWhPut)||0)<RL.wh(cur))return '這份舊存檔之後，這個角色有把東西存進倉庫，不能讀回這份存檔（避免倉庫裡的東西變成兩份）。';
    return '';
   }catch(e){return '讀不到這個位置的角色：'+e.message;}
  },
  async beforeImport(raw,slot,inner){
   const own=!T;if(own)trace.start(raw,slot);
   try{
    trace.step('遊戲狀態',(typeof state!=='undefined'&&state.running)?'遊戲還在進行中':'在角色選擇畫面');
    if(typeof player!=='undefined'&&player&&player.cls&&typeof state!=='undefined'&&state.running)throw Error('請先返回角色選擇畫面，再匯入存檔。');
    const data=B.inspect(raw);
    trace.step('檢查職業傳承資料',data.kind==='role'?shortP(data.value.p)+(data.value.p.classPath?'，有職業進化 '+data.value.p.classPath.route+' 第 '+data.value.p.classPath.stage+' 段':'，沒有職業進化'):'完整備份');
    if(data.kind==='role'&&window.LineageClassCore&&!LineageClassCore.valid(data.value.p))throw Error('職業傳承資料與目前版本不相容，未修改原始存檔');if(data.kind!=='role')throw Error('這是完整備份，請到「存檔與修復」還原。');
    trace.step('檢查存檔位置','位置 '+slot+'（上限 '+(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:'?')+'）'+(slotSummary(slot)?'，已有角色':'，空位置'));
    if(!Number.isInteger(slot)||slot<1||slot>SAVE_SLOT_MAX)throw Error('請先選擇有效的存檔位置。');
    if(slotSummary(slot)){trace.step('同一個角色檢查','備份：'+shortP(data.value.p));const why=this.reloadWhy(data.value.p,slot);if(why)throw Error(why);}
    const keys=R.capture(localStorage),status=R.scan(keys);
    trace.step('其他分頁檢查',status.canRepair?'沒有其他分頁在用':'有其他遊戲分頁開著');
    if(!status.canRepair)throw Error('其他遊戲分頁仍在使用資料，請先關閉後再匯入。');
    trace.step('檢查席琳界約資料','');
    if(window.LineageSherineCore&&!LineageSherineCore.valid(data.value.p))throw Error('席琳界約資料無法驗證');
    const compatibility=B.analyzeCompatibility(data.value,profile(data.value.p),{import:true});
    trace.step('版本相容檢查',compatibility.ok?'相容':(compatibility.blockers||[]).map(b=>b.message).join('；'));
    if(!compatibility.ok)throw Error(compatibility.blockers[0].message+' 原始檔已保留，請使用對應版本。');
    trace.step('匯入前自動備份','');
    const snapshot={format:R.ID,schema:1,createdAt:new Date().toISOString(),keys,changes:[],originalImport:raw,slot};
    await LineageBackups.save(snapshot,'before-import');
    const after=R.capture(localStorage);
    if(!R.scan(after).canRepair)throw Error('備份期間有其他遊戲分頁啟動，請關閉後重新匯入。');
    
    const stable=k=>k!=='fb5_active_role_sessions_v1'&&!/^afk_diag_/.test(k);
    for(const k of new Set([...Object.keys(keys),...Object.keys(after)]))if(stable(k)&&keys[k]!==after[k]){trace.step('備份期間資料變動','變動的資料：'+k);throw Error('備份期間資料已變更，請重新匯入。');}
    if(own)trace.end(true,'檢查通過');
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
   if(typeof state!=='undefined'&&state.running)throw Error('請先返回角色選擇畫面再還原。');
   const data=B.inspect(JSON.stringify(pack));if(data.kind!=='full')throw Error('不是完整資料備份。');
   const qp=R.quarantinePlan(data.keys);
   if(qp.count){
    if(!await confirm('備份有 '+qp.count+' 筆缺少物品 ID。是否完整備份後封存異常記錄，再還原其餘內容？不猜造或刪除原記錄。'))throw Error('已取消封存，原檔未更改');
    await LineageBackups.save({format:R.ID,schema:1,keys:data.keys,changes:[],originalImport:JSON.stringify(pack)},'import-original');
    data.keys={...data.keys};for(const change of qp.changes)data.keys[change.key]=change.after;
   }
   if(R.scan(data.keys).issues.some(x=>x.severity==='critical'))throw Error('備份含有毀損角色，沒有寫入任何資料。');
   for(const key of B.roleKeys(data.keys)){
    const role=B.decode(data.keys[key]).value;
    if(window.LineageClassCore&&!LineageClassCore.valid(role.p))throw Error('備份中的職業傳承資料無法驗證');
    if(window.LineageSherineCore&&!LineageSherineCore.valid(role.p))throw Error('席琳界約資料無法驗證');
    const c=B.analyzeCompatibility(role,profile(role.p),{import:true});if(!c.ok)throw Error('第 '+(Number(key.replace(/\D+/g,''))||1)+' 格：'+c.blockers[0].message);
    if(c.warnings.some(w=>['UNKNOWN_ITEM','UNKNOWN_SKILL','UNKNOWN_MAP'].includes(w.code))){B.adaptRole(role,profile(role.p),HOME);data.keys={...data.keys,[key]:LineageLegacyCodec.wrap(JSON.stringify(role))};}
   }
   const soulKey=window.LineageClasses?.KEY;if(soulKey&&data.keys[soulKey]&&!LineageClassCore.validVault(JSON.parse(data.keys[soulKey])))throw Error('備份中的魂魄簿無法驗證');
   
   const importLog=window.LineageImportLog?window.LineageImportLog.full(pack,data.keys,JSON.stringify(pack),qp.count):null;
   const cur0=R.capture(localStorage),curRoles=B.roleKeys(cur0);let report=null;
   const bumpTo=(raw,n)=>{try{const doc=B.decode(raw).value;if(!doc||!doc.p)return raw;doc.p._saveSeq=n;return LineageLegacyCodec.wrap(JSON.stringify(doc));}catch(e){return raw;}};
   if(curRoles.length&&opt.mode==='replace'){
    
    const IC=window.LineageIntegrityCore,idOf=p=>{const q=Object.assign({},p);q.enSeed=IC.seed(p);return IC.identity(q);},dec=raw=>{try{return B.decode(raw).value.p;}catch(e){return null;}};
    let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
    const mine={};for(const k of curRoles){const p=dec(cur0[k]);if(p)mine[idOf(p)]={key:k,p};}
    report={replaced:[],kept:[],added:[],skipped:[],shared:{},mode:'replace'};const out={...data.keys},name=p=>(p&&p.name)||'（未命名）',slotN=k=>Number(String(k).replace(/\D+/g,''))||k;
    for(const k of B.roleKeys(data.keys)){const p=dec(data.keys[k]);if(!p)continue;const id=idOf(p),m=mine[id],last=Math.max(m?(Number(m.p._saveSeq)||0):0,led&&led.seq?Number(led.seq[id])||0:0);
     if(m&&roleRel(p,m.p,data.keys[k],cur0[m.key])==='device'){delete out[k];let dest=Object.prototype.hasOwnProperty.call(out,m.key)?null:m.key;if(!dest)for(let n=1;n<=(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:40);n++){const kk='lineage_idle_save_'+n;if(!Object.prototype.hasOwnProperty.call(out,kk)){dest=kk;break;}}if(dest)out[dest]=cur0[m.key];report.kept.push('第 '+slotN(dest||m.key)+' 格「'+name(m.p)+'」（備份是這個角色比較舊的進度）');continue;}
     if((Number(p._saveSeq)||0)<=last)out[k]=bumpTo(data.keys[k],last+1);
     report.replaced.push('第 '+slotN(k)+' 格「'+name(p)+'」');}
    data.keys=out;
   }
   else if(curRoles.length){
    const IC=window.LineageIntegrityCore,seqOf=p=>IC.saveSeq?IC.saveSeq(p):(Number(p&&p._saveSeq)||0),idOf=p=>{const q=Object.assign({},p);q.enSeed=IC.seed(p);return IC.identity(q);};
    const dec=raw=>{try{return B.decode(raw).value.p;}catch(e){return null;}};
    let led=null;try{led=(await window.LineageIntegrityStore.read()).ledger;}catch(e){}
    const mine={};for(const k of curRoles){const p=dec(cur0[k]);if(p)mine[idOf(p)]={key:k,p};}
    const impIds={};const out={...cur0};report={replaced:[],kept:[],added:[],skipped:[],shared:''};
    const name=p=>(p&&p.name)||'（未命名）',slotN=k=>Number(String(k).replace(/\D+/g,''))||k;
    for(const k of B.roleKeys(data.keys)){
     const p=dec(data.keys[k]);if(!p)continue;const id=idOf(p),m=mine[id];
     if(m){const rel=roleRel(p,m.p,data.keys[k],cur0[m.key]),useB=rel==='backup'||(rel==='diverged'&&(opt.pick&&opt.pick[id])==='backup');
      if(useB){const last=Math.max(seqOf(m.p),led&&led.seq?Number(led.seq[id])||0:0);out[m.key]=seqOf(p)>last?data.keys[k]:bumpTo(data.keys[k],last+1);impIds[id]=Date.now();report.replaced.push('第 '+slotN(m.key)+' 格「'+name(p)+'」'+(rel==='diverged'?'（你選了備份）':'（備份比較新）'));}
      else report.kept.push('第 '+slotN(m.key)+' 格「'+name(m.p)+'」'+(rel==='diverged'?'（你選了這台）':rel==='same'?'（兩邊一樣）':'（這台比較新）'));continue;}
     const last=led&&led.seq?Number(led.seq[id])||0:0,seen=!!(led&&led.seen&&Object.prototype.hasOwnProperty.call(led.seen,id));
     if(seen&&seqOf(p)<=last){report.skipped.push('「'+name(p)+'」（這台以前有過、這份比較舊）');continue;}
     let dest=Object.prototype.hasOwnProperty.call(out,k)?null:k;
     if(!dest)for(let n=1;n<=(typeof SAVE_SLOT_MAX!=='undefined'?SAVE_SLOT_MAX:40);n++){const kk='lineage_idle_save_'+n;if(!Object.prototype.hasOwnProperty.call(out,kk)){dest=kk;break;}}
     if(!dest){report.skipped.push('「'+name(p)+'」（沒有空的存檔位置）');continue;}
     out[dest]=data.keys[k];impIds[id]=Date.now();report.added.push('第 '+slotN(dest)+' 格「'+name(p)+'」');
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
