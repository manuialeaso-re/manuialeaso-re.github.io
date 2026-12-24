'use strict';
window.GiranJournal=(()=>{
  const key='lineage_giran_journal_v1',queue=[];
  const sinks=new Map([['combat-log','\u6230\u9b25'],['sys-log','\u7cfb\u7d71'],['exp-log','\u7d93\u9a57']]);
  const limits={'\u6230\u9b25':400,'\u7cfb\u7d71':600,'\u6389\u5bf6':400,'\u7d93\u9a57':400};
  const MAX_TEXT=1e5;
  let flushScheduled=false,writeError='',listener=null;
  const template=document.createElement('template');
  function add(entry){queue.push(entry);if(listener)listener(entry);}
  
  
  const inkClass=/^(?:text-(?:(?:slate|gray|red|rose|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink)-(?:50|[1-9]00|950)(?:\/\d{1,3})?|white|black)|font-(?:bold|semibold)|crit-hit|log-cat-(?:attack|enemy|skill|dot)|sys-(?:item-gain|drop-(?:rare|legend|relic))|c-[a-z0-9-]+)$/;
  const inkClasses=value=>typeof value==='string'?value.split(/\s+/).filter(c=>inkClass.test(c)).join(' '):'';
  const inkColor=value=>typeof value==='string'&&value.length<=60&&/^(?:#[0-9a-f]{3,8}|rgba?\([\d.,% /]+\)|[a-z]+)$/i.test(value)?value:'';
  function capture(entry,root){
    if(!root)return;
    let text='';
    const marks=[],classes=inkClasses(root.getAttribute('class'));
    if(classes)entry.classes=classes;
    function walk(node){
      if(text.length>=340)return;
      if(node.nodeType===3){
        const part=text.length?node.data:node.data.trimStart();
        text+=part.slice(0,340-text.length);return;
      }
      if(node.nodeType!==1)return;
      if(node.localName==='br'){if(text.length)text+='\n';return;}
      if(node.localName==='script'||node.localName==='style')return;
      let cls=inkClasses(node.getAttribute('class'));
      if(node.localName==='b'||node.localName==='strong')cls=(cls+' font-bold').trim();
      const color=inkColor(node.style?.color),start=marks.length,offset=text.length;
      if(cls||color)marks.push(color?[offset,cls,color]:[offset,cls]);
      for(let child=node.firstChild;child&&text.length<340;child=child.nextSibling)walk(child);
      if(cls||color){
        if(text.length>offset)marks.push([text.length]);
        else marks.length=start;
      }
    }
    for(let child=root.firstChild;child&&text.length<340;child=child.nextSibling)walk(child);
    entry.text=text.trimEnd();
    if(marks.length){for(const mark of marks)mark[0]=Math.min(mark[0],entry.text.length);entry.marks=marks;}
  }
  function paint(el,row){
    el.dataset.tone=tone(row);
    const classes=inkClasses(row.classes);
    if(classes)el.classList.add('log-entry',...classes.split(' '));
    if(!Array.isArray(row.marks)||!row.marks.length){el.textContent=row.text;return;}
    let pos=0,parent=el;
    for(const mark of row.marks){
      if(!Array.isArray(mark))continue;
      const at=mark[0];
      if(!Number.isInteger(at)||at<pos||at>row.text.length)continue;
      if(at>pos)parent.append(row.text.slice(pos,at));
      pos=at;
      if(mark.length===1){if(parent!==el)parent=parent.parentNode;}
      else{
        const span=document.createElement('span');span.className=inkClasses(mark[1]);
        if(mark[2])span.style.color=inkColor(mark[2]);
        parent.append(span);parent=span;
      }
    }
    if(pos<row.text.length)parent.append(row.text.slice(pos));
  }
  function normalize(entry){
    if(entry.html!==undefined){template.innerHTML=entry.html;capture(entry,template.content.firstElementChild);delete entry.html;}
    if(entry.text)entry.kind=category(entry);return entry;
  }
  function subscribe(fn){
    listener=null;
    if(!fn)return [];
    collect(observer.takeRecords());
    let saved=[];try{saved=read();}catch{}
    listener=fn;return saved.concat(queue);
  }
  
  
  let lastFlush=0;const FLUSH_GAP=15000;
  function trimQueue(){
    const cap=limits['\u6230\u9b25'];let n=0;
    for(const e of queue)if(e.kind==='\u6230\u9b25')n++;
    if(n<=cap)return;
    let drop=n-cap;const kept=queue.filter(e=>!(e.kind==='\u6230\u9b25'&&drop-->0));
    queue.length=0;queue.push(...kept);
  }
  function scheduleFlush(){
    if(queue.length>=2400)trimQueue();
    if(queue.length<96||flushScheduled||Date.now()-lastFlush<FLUSH_GAP)return;
    flushScheduled=true;Promise.resolve().then(()=>locked(flush)).catch(()=>{}).finally(()=>{flushScheduled=false;});
  }
  function category(row){
    if(row.kind!=='\u7cfb\u7d71')return row.kind;
    const t=row.text||'';
    if(/\u7559\u4e0b\u4e86\s*.+[×x]\s*\d+|\u7d50\u6676\s*\u5f9e.+\u6b98\u9ab8\u4e2d\u6d6e\u73fe/.test(t))return '\u6389\u5bf6';
    if(/^(?:\u4f60)?(?:\u7372\u5f97|\u53d6\u5f97|\u5f97\u5230)\u4e86?\s*(?:[\d,.\u842c\u5104]+\s*\u9ede?(?:\u5dd4\u5cf0)?\u7d93\u9a57|(?:\u5dd4\u5cf0)?\u7d93\u9a57\u503c?\s*[\d,.\u842c\u5104]+)/.test(t))return '\u7d93\u9a57';
    if(/(?:\u6389\u843d\u4e86|\u7f55\u898b\u6389\u843d\uff01|\u639b\u6a5f\u671f\u9593\u7372\u5f97[\uff1a:]|^\u4f60\u7372\u5f97\u4e86|^\u7372\u5f97\u7269\u54c1|^\u7372\u5f97\u9053\u5177|^\u7372\u5f97[\uff1a:]|^\u62fe\u53d6|^\u64bf\u5230|^.{1,48} \u7d66\u4f60 .+ [\u3002\uff01]$)/.test(t))return '\u6389\u5bf6';
    return row.kind;
  }
  function tone(row){
    const type=category(row),t=row.text||'';
    if(type==='\u6389\u5bf6')return 'loot';
    if(type==='\u7d93\u9a57')return 'experience';
    if(/^[^\uff1a:\u300c\u300d]{1,32}[\uff1a:]\s*\u300c/.test(t))return 'dialogue';
    if(type==='\u6230\u9b25'){
      if(/\u66b4\u64ca|\u7206\u64ca|\u6703\u5fc3/.test(t))return 'critical';
      if(/\u6cbb\u7652|\u6cbb\u7642|\u6062\u5fa9.*(?:HP|\u751f\u547d)/i.test(t))return 'healing';
      return 'combat';
    }
    return 'system';
  }
  function markup(id,html){
    const kind=sinks.get(id);
    if(!kind||typeof player==='undefined'||!player?.cls||!html.startsWith('<div'))return html;
    add({at:Date.now(),role:player.name||player.cls,map:mapState.current,kind:kind==='\u7cfb\u7d71'&&html.includes('sys-item-gain')?'\u6389\u5bf6':kind,html});
    scheduleFlush();return html.replace(/^<div\b/,'<div data-giran-recorded');
  }
  function read(){
    const data=JSON.parse(localStorage.getItem(key)||'[]');
    if(!Array.isArray(data))throw Error('\u672c\u6a5f\u7d00\u9304\u683c\u5f0f\u7121\u6cd5\u8fa8\u8b58\uff0c\u8acb\u5148\u532f\u51fa\u5b8c\u6574\u5099\u4efd\u3002');
    return data;
  }
  function retain(rows){
    const ordered=rows.slice().sort((a,b)=>a.at-b.at);
    const recent=new Set(Object.entries(limits).flatMap(([kind,cap])=>ordered.filter(x=>x.kind===kind).slice(-cap)));
    const out=ordered.filter(x=>recent.has(x));let size=0,i=out.length;   
    while(i>0&&(size+=JSON.stringify(out[i-1]).length+1)<=MAX_TEXT)i--;
    return i?out.slice(i):out;
  }
  function parseFile(text){
    const rows=JSON.parse(text);
    if(!Array.isArray(rows))throw Error('\u8acb\u9078\u64c7\u300c\u4e0b\u8f09\u6230\u9b25\u8207\u7cfb\u7d71\u7d00\u9304\u300d\u532f\u51fa\u7684 JSON \u6a94\u6848\u3002');
    for(const [i,r] of rows.entries()){
      const dated=Number.isSafeInteger(r?.at)&&r.at>=0&&r.at<=8640000000000000;
      if(!r||!Object.hasOwn(limits,r.kind)||!dated&&!(r.at===null&&r.undated===true)||
         typeof r.role!=='string'||typeof r.map!=='string'||typeof r.text!=='string'||!r.text.trim())
        throw Error('\u7b2c '+(i+1)+' \u7b46\u7d00\u9304\u7684\u6642\u9593\u3001\u89d2\u8272\u3001\u5730\u5716\u3001\u7a2e\u985e\u6216\u5167\u5bb9\u6709\u8aa4\u3002');
    }
    return rows.map(({at,role,map,kind,text,classes,marks})=>{
      const row={at,role,map,kind,text,...(at===null?{undated:true}:{})};
      const cls=inkClasses(classes);if(cls)row.classes=cls;
      if(Array.isArray(marks)&&marks.length<=1360){
        let pos=0,depth=0;const clean=[];
        for(const mark of marks){
          if(!Array.isArray(mark)||!Number.isInteger(mark[0])||mark[0]<pos||mark[0]>text.length)break;
          pos=mark[0];
          if(mark.length===1){if(!depth)break;depth--;clean.push([pos]);}
          else{depth++;const ink=inkColor(mark[2]);clean.push(ink?[pos,inkClasses(mark[1]),ink]:[pos,inkClasses(mark[1])]);}
        }
        if(clean.length&&clean.length===marks.length&&depth===0)row.marks=clean;
      }
      return row;
    });
  }
  function compare(incoming){
    const current=read(),counts=new Map(),arrivals=[];
    const signature=row=>JSON.stringify([row.at,row.role,row.map,row.kind,row.text]);
    for(const row of current){const sig=signature(row);counts.set(sig,(counts.get(sig)||0)+1);}
    for(const row of incoming){
      const sig=signature(row),remaining=counts.get(sig)||0;
      if(remaining)counts.set(sig,remaining-1);else arrivals.push(row);
    }
    const rows=retain([...current,...arrivals]),kept=new Set(rows);
    return {rows,total:incoming.length,overlap:incoming.length-arrivals.length,
      added:arrivals.filter(x=>kept.has(x)).length,expired:current.length+arrivals.length-rows.length};
  }
  const locked=fn=>navigator.locks?navigator.locks.request('giran-journal-write',fn):Promise.resolve().then(fn);
  function merge(incoming){
    return locked(()=>{
      flush();const result=compare(incoming);
      if(result.added)localStorage.setItem(key,JSON.stringify(result.rows));
      return result;
    });
  }
  function collect(records){
    if(typeof player==='undefined'||!player?.cls)return;
    for(const event of records){
      const kind=sinks.get(event.target.id);if(!kind)continue;
      for(const row of event.addedNodes){
        if(row.nodeType!==1||row.hasAttribute('data-giran-recorded'))continue;
        const entry={at:Date.now(),role:player.name||player.cls,map:mapState.current,kind:row.querySelector('.sys-item-gain')&&kind==='\u7cfb\u7d71'?'\u6389\u5bf6':kind};
        capture(entry,row);if(entry.text)add(entry);
      }
    }
  }
  const observer=new MutationObserver(records=>{collect(records);scheduleFlush();});
  for(const id of sinks.keys()){const panel=document.getElementById(id);if(panel)observer.observe(panel,{childList:true});}
  function flush(){
    collect(observer.takeRecords());
    if(!queue.length)return;
    let raw;lastFlush=Date.now();trimQueue();
    try{
      const list=read();
      for(const entry of queue){
        normalize(entry);if(entry.text)list.push(entry);
      }
      raw=JSON.stringify(retain(list));localStorage.setItem(key,raw);queue.length=0;writeError='';
    }catch(error){
      writeError=error.message;
      if(queue.length>limits['\u6230\u9b25']+limits['\u7cfb\u7d71']){const recent=retain(queue);queue.length=0;queue.push(...recent);}
    }
    return raw;
  }
  function current(){const raw=flush();return raw?JSON.parse(raw):read();}
  if(document.getElementById('combat-log')){
    setInterval(()=>{if(queue.length&&Date.now()-lastFlush>=FLUSH_GAP)locked(flush).catch(()=>{});},4000);window.addEventListener('pagehide',flush);
  }
  return {key,read,current,retain,parseFile,compare,merge,flush,markup,category,tone,subscribe,normalize,paint,get writeError(){return writeError;}};
})();
