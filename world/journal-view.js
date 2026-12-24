'use strict';
(() => {
  const journal=window.GiranJournal,game=document.getElementById('logtab-btn-sys');
  const recovery=document.getElementById('giran-transfer');
  if(!game&&!recovery)return;
  const dialog=document.createElement('dialog');dialog.id='giran-history';dialog.setAttribute('aria-labelledby','gh-title');
  dialog.innerHTML='<form method="dialog"><h2 id="gh-title">\u6b77\u53f2\u7d00\u9304</h2><button aria-label="\u95dc\u9589\u6b77\u53f2\u7d00\u9304">\u95dc\u9589</button></form><div class="gh-filters"><label>\u7a2e\u985e<select><option value="">\u5168\u90e8</option><option>\u6230\u9b25</option><option>\u7cfb\u7d71</option></select></label><label>\u641c\u5c0b<input type="search" placeholder="\u89d2\u8272\u3001\u5730\u5716\u6216\u5167\u5bb9"></label></div><p aria-live="polite"></p><ol></ol><button type="button" data-older>\u986f\u793a\u8f03\u65e9\u7d00\u9304</button>';
  document.body.append(dialog);
  const list=dialog.querySelector('ol'),type=dialog.querySelector('select'),search=dialog.querySelector('input'),more=dialog.querySelector('[data-older]'),summary=dialog.querySelector('p');
  const when=new Intl.DateTimeFormat('zh-TW',{dateStyle:'short',timeStyle:'medium',hour12:false});
  let rows=[],limit=40;
  function render(){
    const term=search.value.trim().toLocaleLowerCase();
    const matches=rows.filter(r=>(!type.value||r.kind===type.value)&&(!term||[r.role,r.map,r.text].some(s=>String(s).toLocaleLowerCase().includes(term))));
    list.replaceChildren();
    for(const r of matches.slice(0,limit)){
      const line=document.createElement('li'),meta=document.createElement('small'),body=document.createElement('span');
      meta.textContent=[r.at===null?'\u539f\u6a94\u672a\u8a18\u6642\u9593':new Date(r.at).toString()==='Invalid Date'?'':when.format(r.at),r.role,r.kind,r.map].filter(Boolean).join(' · ');
      body.textContent=r.text;line.append(meta,body);list.append(line);
    }
    summary.textContent=matches.length?'\u986f\u793a '+Math.min(matches.length,limit)+' / '+matches.length+' \u7b46':'\u6c92\u6709\u7b26\u5408\u7684\u7d00\u9304';
    if(journal.writeError)summary.textContent+='\u3002\u700f\u89bd\u5668\u66ab\u6642\u7121\u6cd5\u5132\u5b58\uff0c\u6700\u65b0\u7d00\u9304\u53ef\u96a8\u5b8c\u6574\u5099\u4efd\u532f\u51fa\u3002'+journal.writeError;
    more.hidden=matches.length<=limit;
  }
  type.onchange=search.oninput=()=>{limit=40;render();};
  more.onclick=()=>{limit+=80;render();};
  const open=document.createElement('button');open.type='button';open.textContent='\u6b77\u53f2\u7d00\u9304';open.className=game?'logtab-btn':'';
  open.onclick=()=>{
    if(!dialog.open)dialog.showModal();
    try{rows=journal.current().slice().sort((a,b)=>b.at-a.at);limit=40;render();}catch(e){list.replaceChildren();summary.textContent=e.message;more.hidden=true;}
  };
  
  if(game)return;
  const actions=recovery.querySelector('.actions');actions.append(open);
  const details=document.createElement('details');details.innerHTML='<summary>\u53ea\u532f\u5165\u6230\u9b25\u8207\u7cfb\u7d71\u7d00\u9304</summary><p>\u9078\u64c7\u532f\u51fa\u7684\u7d00\u9304\u6a94\u3002\u89d2\u8272\u3001\u9053\u5177\u53ca\u4efb\u52d9\u9032\u5ea6\u5206\u958b\u4fdd\u5b58\u3002\u5408\u4f75\u5f8c\uff0c\u6230\u9b25\u4fdd\u7559\u6700\u8fd1 400 \u7b46\uff0c\u7cfb\u7d71\u4fdd\u7559\u6700\u8fd1 600 \u7b46\u3002</p><label class="file-zone">\u9078\u64c7\u7d00\u9304\u6a94<input type="file" accept=".json,application/json"></label><div class="actions"><button type="button" disabled>\u5408\u4f75\u7d00\u9304</button></div><output aria-live="polite"></output>';recovery.append(details);
  const input=details.querySelector('input'),apply=details.querySelector('button'),status=details.querySelector('output');
  let selection=null,revision=0;
  const info=r=>'\u4f86\u6e90 '+r.total+' \u7b46\uff0c\u91cd\u758a '+r.overlap+' \u7b46\uff0c\u65b0\u589e '+r.added+' \u7b46\uff0c\u8d85\u904e\u4fdd\u7559\u4e0a\u9650 '+r.expired+' \u7b46\u3002';
  input.onchange=async()=>{
    const file=input.files[0],version=++revision;selection=null;apply.disabled=true;status.textContent='';
    if(!file)return;
    try{
      const incoming=journal.parseFile(await file.text());if(version!==revision)return;
      const preview=journal.compare(incoming);selection=incoming;status.textContent=info(preview);apply.disabled=!preview.added;
    }catch(e){if(version===revision)status.textContent=e.message;}
  };
  apply.onclick=async()=>{
    if(!selection)return;const incoming=selection,version=revision;apply.disabled=true;
    try{const result=await journal.merge(incoming);if(version===revision)status.textContent='\u5df2\u5b8c\u6210\u3002'+info(result);}
    catch(e){if(version===revision){status.textContent=e.message;apply.disabled=false;}}
  };
})();
