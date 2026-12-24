'use strict';
(()=>{
  const section=document.getElementById('giran-compare');
  const source=section.querySelector('#gc-source'),target=section.querySelector('#gc-target'),run=section.querySelector('#gc-run'),
    status=section.querySelector('output'),detail=section.querySelector('ul'),download=section.querySelector('#gc-download');
  const groups={lineage_giran_journal_v1:'\u6230\u9b25\u8207\u7cfb\u7d71\u7d00\u9304',lineage_giran_events_v1:'\u4e16\u754c\u9664\u932f\u4e8b\u4ef6',
    lineage_idle_warehouse:'\u5171\u7528\u5009\u5eab',lineage_giran_source_v1:'\u5c01\u5b58\u7684\u5947\u5ca9\u820a\u6a94'};
  const labels={'p.gold':'\u91d1\u5e63','p.lv':'\u7b49\u7d1a','p.exp':'\u7d93\u9a57','p.hp':'\u751f\u547d','p.mp':'\u9b54\u529b','p.name':'\u89d2\u8272\u540d','p.cls':'\u8077\u696d',
    'p.eq':'\u7a7f\u6234\u88dd\u5099','p.inv':'\u80cc\u5305\u5167\u5bb9','p.allies':'\u8ddf\u96a8\u968a\u54e1','p.skills':'\u5df2\u5b78\u6280\u80fd','p.equipDex':'\u88dd\u5099\u8207\u5a03\u5a03\u5716\u9451',
    'p.questFlags':'\u4efb\u52d9\u9032\u5ea6','p.trialQ':'\u8a66\u7149\u4efb\u52d9','p.giranHunt':'\u72e9\u7375\u8a2d\u5b9a','p.giranWorld':'\u968a\u4f0d\u5ea7\u6a19',
    'p.giranBookmarks':'\u4f4d\u7f6e\u66f8\u7c64','ms.current':'\u6240\u5728\u5730\u5716','ms.mobs':'\u5834\u4e0a\u602a\u7269',ticks:'\u904a\u6232\u6642\u9593'};
  const format=value=>value==null?'\u7121':typeof value==='number'?value.toLocaleString('zh-TW'):value===true?'\u662f':value===false?'\u5426':String(value);
  let revision=0,report=null;
  function reset(){
    revision++;report=null;run.disabled=!source.files.length;download.disabled=true;detail.replaceChildren();status.textContent='';
  }
  source.addEventListener('change',reset);target.addEventListener('change',reset);
  function localBackup(){
    const keys=LineageRecovery.capture(localStorage);
    if(!LineageSaveBridge.roleKeys(keys).length)return null;
    return JSON.stringify(LineageSaveBridge.pack(keys));
  }
  async function read(file){
    if(file.size>LineageSaveBridge.MAX_TEXT)throw Error('\u6a94\u6848\u8d85\u904e\u53ef\u8b80\u5927\u5c0f');
    return file.text();
  }
  const brief=row=>row?{name:row.name,level:row.level,party:row.party,items:row.items,equipment:row.equipment}:null;
  const title=row=>row?row.name+' Lv.'+row.level+'\uff0c\u80cc\u5305 '+row.items+' \u683c\u3001\u7a7f\u6234 '+row.equipment+' \u4ef6':'\u6c92\u6709\u9019\u500b\u6b04\u4f4d';
  function line(text){const li=document.createElement('li');li.textContent=text;detail.append(li);}
  run.onclick=async()=>{
    const id=++revision;run.disabled=true;download.disabled=true;report=null;detail.replaceChildren();status.textContent='\u6b63\u5728\u6838\u5c0d\u2026';
    try{
      const [first,second]=await Promise.all([read(source.files[0]),target.files.length?read(target.files[0]):localBackup()]);
      if(id!==revision)return;
      const api=GiranSaveComparison,a=api.inspect(first,undefined,true),b=second?api.inspect(second,undefined,true):{format:'full',roles:[],shared:{}};
      if(a.format!==b.format)throw Error('\u8acb\u7528\u5169\u4efd\u5b8c\u6574\u5099\u4efd\uff0c\u6216\u5169\u4efd\u55ae\u4e00\u89d2\u8272\u6a94\u4f86\u6838\u5c0d\u3002');
      const diff=api.compare(a,b),left=new Map(a.roles.map(r=>[r.slot,r])),right=new Map(b.roles.map(r=>[r.slot,r]));
      const different=diff.roles.map(slot=>({slot,source:brief(left.get(slot)),target:brief(right.get(slot)),
        fields:api.fields(left.get(slot)?.record,right.get(slot)?.record)}));
      const same=!different.length&&!diff.shared.length;
      const result={equal:same,sourceRoles:a.roles.length,targetRoles:b.roles.length,sharedCompared:new Set([...Object.keys(a.shared),...Object.keys(b.shared)]).size,
        roles:different,shared:diff.shared,scope:a.format==='full'?'\u5b8c\u6574\u5099\u4efd':'\u55ae\u4e00\u89d2\u8272'};
      if(a.format==='full'){
        status.textContent=same?'\u5169\u7aef '+a.roles.length+' \u500b\u89d2\u8272\u8207 '+result.sharedCompared+' \u9805\u5171\u7528\u8cc7\u6599\u5167\u5bb9\u4e00\u81f4\u3002':
          '\u4f86\u6e90 '+a.roles.length+' \u4eba\u3001\u76ee\u7684\u5730 '+b.roles.length+' \u4eba\u3002'+different.length+' \u500b\u89d2\u8272\u6b04\u4f4d\u8207 '+diff.shared.length+' \u9805\u5171\u7528\u8cc7\u6599\u6709\u5dee\u7570\u3002';
      }else status.textContent=same?'\u5169\u4efd\u89d2\u8272\u6a94\u5167\u5bb9\u4e00\u81f4\u3002':'\u9019\u5169\u4efd\u89d2\u8272\u6a94\u6709\u5dee\u7570\u3002';
      for(const row of different){
        const slot=row.slot.match(/_(\d+)$/);
        line((slot?'\u7b2c '+slot[1]+' \u6b04':'\u89d2\u8272')+'\u3000\u4f86\u6e90 '+title(row.source)+'\u3000\u76ee\u7684\u5730 '+title(row.target));
        if(!row.source||!row.target)continue;
        const items=document.createElement('ul');detail.lastElementChild.append(items);
        for(const field of row.fields.slice(0,10)){
          const li=document.createElement('li');li.textContent=(labels[field.path]||field.path)+
            (Object.hasOwn(field,'source')?'\u3000'+format(field.source)+' \u2192 '+format(field.target):'\u3000\u5167\u5bb9\u6709\u8b8a\u66f4');items.append(li);
        }
        if(row.fields.length>10){const li=document.createElement('li');li.textContent='\u53e6\u6709 '+(row.fields.length-10)+' \u500b\u6b04\u4f4d\uff0c\u5b8c\u6574\u5dee\u7570\u53ef\u4e0b\u8f09\u3002';items.append(li);}
        else if(!row.fields.length){const li=document.createElement('li');li.textContent='\u89d2\u8272\u8cc7\u6599\u7684\u5132\u5b58\u683c\u5f0f\u4e0d\u540c\u3002';items.append(li);}
      }
      for(const key of diff.shared)line((groups[key]||key)+'\u3000'+(!Object.hasOwn(a.shared,key)?'\u50c5\u76ee\u7684\u5730\u6709':!Object.hasOwn(b.shared,key)?'\u50c5\u4f86\u6e90\u6709':'\u5169\u7aef\u5167\u5bb9\u4e0d\u540c'));
      report=result;download.disabled=false;
    }catch(error){if(id===revision)status.textContent=error.message||'\u7121\u6cd5\u8b80\u53d6\u5099\u4efd';}
    finally{if(id===revision)run.disabled=!source.files.length;}
  };
  download.onclick=()=>{
    if(!report)return;
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
    a.download='\u5947\u5ca9\u642c\u5bb6\u6bd4\u5c0d\u7d50\u679c.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
})();
