'use strict';

(() => {
  const box=document.createElement('section');box.className='panel';box.id='giran-transfer';
  box.innerHTML='<h2>下載紀錄</h2><div class="actions"><button type="button" id="g-journal">下載戰鬥與系統紀錄</button><button type="button" id="g-debug">下載世界診斷</button></div><output aria-live="polite"></output>';
  const panels=document.querySelectorAll('main section');(panels[1]||document.body.lastElementChild).after(box);
  const result=box.querySelector('output');
  function save(name,data){
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  function handle(id,fn){box.querySelector(id).onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await fn();}catch(err){result.textContent=err.message;}finally{b.disabled=false;}};}
  handle('#g-journal',async()=>{const rows=GiranJournal.current();save('戰鬥與系統紀錄.json',rows);result.textContent='已匯出 '+rows.length+' 筆。';});
  handle('#g-debug',async()=>{
    let events=[];try{events=JSON.parse(localStorage.getItem('lineage_giran_events_v1')||'[]');}catch{}
    const version=await (await fetch('version.json')).json();
    const report=LineageRecovery.report(LineageRecovery.scan(LineageRecovery.capture(localStorage)),[],version.build);
    report.worldEvents=events;report.application='單機git舊版';save('世界診斷.json',report);result.textContent='已下載診斷檔。';
  });
})();
