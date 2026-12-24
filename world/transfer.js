'use strict';

(() => {
  const box=document.createElement('section');box.className='panel';box.id='giran-transfer';
  box.innerHTML='<h2>\u4e0b\u8f09\u7d00\u9304</h2><div class="actions"><button type="button" id="g-journal">\u4e0b\u8f09\u6230\u9b25\u8207\u7cfb\u7d71\u7d00\u9304</button><button type="button" id="g-debug">\u4e0b\u8f09\u4e16\u754c\u8a3a\u65b7</button></div><output aria-live="polite"></output>';
  const panels=document.querySelectorAll('main section');(panels[1]||document.body.lastElementChild).after(box);
  const result=box.querySelector('output');
  function save(name,data){
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  function handle(id,fn){box.querySelector(id).onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await fn();}catch(err){result.textContent=err.message;}finally{b.disabled=false;}};}
  handle('#g-journal',async()=>{const rows=GiranJournal.current();save('\u6230\u9b25\u8207\u7cfb\u7d71\u7d00\u9304.json',rows);result.textContent='\u5df2\u532f\u51fa '+rows.length+' \u7b46\u3002';});
  handle('#g-debug',async()=>{
    let events=[];try{events=JSON.parse(localStorage.getItem('lineage_giran_events_v1')||'[]');}catch{}
    const version=await (await fetch('version.json')).json();
    const report=LineageRecovery.report(LineageRecovery.scan(LineageRecovery.capture(localStorage)),[],version.build);
    report.worldEvents=events;report.application='\u55ae\u6a5fgit\u820a\u7248';save('\u4e16\u754c\u8a3a\u65b7.json',report);result.textContent='\u5df2\u4e0b\u8f09\u8a3a\u65b7\u6a94\u3002';
  });
})();
