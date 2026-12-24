'use strict';
(()=>{
 const box=document.createElement('section');box.className='panel';box.id='giran-import';
 box.innerHTML='<h2>\u5947\u5ca9\u57ce\u820a\u89d2\u8272\u642c\u5bb6</h2><p>\u9078\u64c7\u820a\u5947\u5ca9\u57ce\u7684 saves/characters.json\u3002\u5de5\u5177\u6703\u628a\u53ef\u5c0d\u61c9\u7684\u89d2\u8272\u3001\u88dd\u5099\u3001\u91d1\u5e63\u3001\u5009\u5eab\u3001\u6280\u80fd\u3001\u5a03\u5a03\u8207\u5716\u9451\u3001\u4f4d\u7f6e\u66f8\u7c64\u3001\u72e9\u7375\u8a2d\u5b9a\u3001\u4fe1\u7bb1\u3001\u7c3d\u5230\u9032\u5ea6\u8207\u6b77\u53f2\u7d00\u9304\u8f49\u6210\u65b0\u7248\u5b58\u6a94\u3002\u820a\u7d00\u9304\u7f3a\u5c11\u6642\u9593\u6642\u6703\u7167\u539f\u6a23\u6a19\u793a\u3002\u7d93\u9a57\u4fdd\u7559\u7576\u7d1a\u9032\u5ea6\u6bd4\u4f8b\uff0c99 \u7d1a\u4fdd\u7559\u7b49\u7d1a\u3002\u6301\u6709\u6578\u91cf\u3001\u5df2\u53ec\u559a\u7684\u5a03\u5a03\u53ca\u4e09\u7a2e\u888b\u76d2\u90fd\u6703\u5e36\u5165\u3002\u539f\u7248\u5c08\u5c6c\u4efb\u52d9\u8207\u672a\u5c0d\u61c9\u7684\u5167\u5bb9\u4fdd\u5b58\u5728\u53ef\u4e0b\u8f09\u7684\u4f86\u6e90\u6a94\u3002</p><label class="file-zone">\u9078\u64c7\u5947\u5ca9\u57ce\u89d2\u8272\u6a94<input id="giran-source" type="file" accept=".json,application/json"></label><output aria-live="polite"></output><details hidden><summary>\u8f49\u63db\u660e\u7d30</summary><pre></pre></details><div class="actions"><button id="giran-download" disabled>\u4e0b\u8f09\u8f49\u63db\u5f8c\u5b8c\u6574\u5099\u4efd</button><button id="giran-review" disabled>\u6838\u5c0d\u4e26\u79fb\u5165\u9019\u500b\u700f\u89bd\u5668</button><button id="giran-original" disabled>\u53d6\u56de\u539f\u7248\u89d2\u8272\u6a94</button></div>';
 document.getElementById('giran-transfer').after(box);
 let converted=null,sourceText=null,serial=0;
 const q=s=>box.querySelector(s),output=q('output'),original=q('#giran-original');
 const archive=()=>localStorage.getItem('lineage_giran_source_v1');
 function refresh(){original.disabled=!sourceText&&!archive();}
 function download(text,file){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200);}
 q('#giran-source').onchange=async e=>{
  const id=++serial;converted=null;sourceText=null;q('details').hidden=true;q('#giran-download').disabled=q('#giran-review').disabled=true;refresh();
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>LineageSaveBridge.MAX_TEXT)throw Error('\u539f\u6a94\u904e\u5927\uff0c\u8acb\u5148\u5728\u820a\u7248\u5206\u958b\u532f\u51fa\u3002');
   const text=await file.text(),result=await GiranMigration.convert(text);if(id!==serial)return;sourceText=text;converted=result;
   q('pre').textContent=[...result.rows.map(x=>x.name+' Lv.'+x.level+'\u3000\u91d1\u5e63 '+x.gold+'\u3000\u7269\u54c1 '+x.items+'\u3000\u6280\u80fd '+x.skills),...result.notes.map(x=>x.owner+'\u3000'+x.detail)].join('\n');
   q('details').hidden=false;output.textContent='\u5df2\u6574\u7406 '+result.rows.length+' \u4f4d\u89d2\u8272\u3001\u5009\u5eab '+result.warehouse.items.length+' \u4ef6\u7269\u54c1\uff0c\u53e6\u6709 '+result.notes.length+' \u7b46\u50c5\u4fdd\u7559\u65bc\u539f\u6a94\u3002';
   q('#giran-download').disabled=q('#giran-review').disabled=false;refresh();
  }catch(error){if(id===serial)output.textContent=error.message;}
 };
 q('#giran-download').onclick=()=>{if(converted)download(JSON.stringify(converted.bundle),'\u5947\u5ca9\u57ce\u89d2\u8272\u79fb\u8f49.json');};
 q('#giran-review').onclick=async()=>{
  if(!converted)return;
  try{const file=new File([JSON.stringify(converted.bundle)],'\u5947\u5ca9\u57ce\u89d2\u8272\u79fb\u8f49.json',{type:'application/json'}),input=document.getElementById('save-file'),data=new DataTransfer();data.items.add(file);input.files=data.files;input.dispatchEvent(new Event('giran-transfer-reset'));await LineageRecoveryUI.inspectTransfer(file);document.getElementById('full-options').scrollIntoView({block:'center'});}catch(e){output.textContent=e.message;}
 };
 original.onclick=()=>{const text=sourceText||archive();if(text)download(text,'characters.json');};
 window.addEventListener('lineage-full-restored',refresh);refresh();
})();
