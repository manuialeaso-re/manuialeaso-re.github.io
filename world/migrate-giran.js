'use strict';
window.GiranMigration=(()=>{
 const classes=['royal','knight','elf','mage','dark'],avatars=[['\u738b\u5b50','\u516c\u4e3b'],['\u7537\u9a0e\u58eb','\u5973\u9a0e\u58eb'],['\u7537\u5996\u7cbe','\u5973\u5996\u7cbe'],['\u7537\u6cd5\u5e2b','\u5973\u6cd5\u5e2b'],['\u7537\u9ed1\u6697\u5996\u7cbe','\u5973\u9ed1\u6697\u5996\u7cbe']];
 const table=[0];for(let lv=1;lv<=99;lv++)table[lv]=lv<5?(lv-1)*15:lv<10?Math.floor(lv**2.7):lv<30?Math.floor(lv**3.3):lv<50?Math.floor(lv**3.85):table[lv-1]+Math.floor(lv**3.6*(lv>=65?2.5:1.5));
 const uint=(v,min,max,label)=>{if(!Number.isSafeInteger(v)||v<min||v>max)throw Error(label+'\u6578\u503c\u8d85\u51fa\u53ef\u8b80\u7bc4\u570d\uff0c\u8acb\u4fdd\u7559\u539f\u59cb\u6a94\u3002');return v;};
 async function convert(text){
  const original=LineageSaveBridge.decode(text).value;
  if(!Array.isArray(original.chars)||!original.chars.length||!Array.isArray(original.warehouse||[]))throw Error('\u8acb\u9078\u64c7\u5947\u5ca9\u57ce characters.json\u3002');
  if(original.chars.length>16)throw Error('\u65b0\u7248\u6709 16 \u500b\u89d2\u8272\u6b04\u4f4d\uff0c\u8acb\u5148\u5728\u4f86\u6e90\u7aef\u5206\u6210\u5169\u4efd\u518d\u532f\u5165\u3002');
  const load=async u=>{const r=await fetch(u);if(!r.ok)throw Error('\u8f49\u79fb\u5c0d\u7167\u8cc7\u6599\u8f09\u5165\u5931\u6557');return r.json();};
  const [schema,areas]=await Promise.all([load('world/giran-migration.json'),load('dimension-map/areas.json')]);
  const defs=LineageCurrentProfile.items,keys=Object.create(null),notes=[],rows=[],warehouse={items:[],gold:0};
  const note=(owner,detail)=>notes.push({owner,detail});
  function moveDolls(p,record){
   if(!record)return;
   const make=(id,cnt)=>({id,uid:LineageClientCrypto.uuid(),cnt,en:0,bless:false,anc:false,attr:false,seteff:false,lock:false,junk:false});
   const seen=p.equipDex||={};
   for(const id of Array.isArray(record.seen)?record.seen:[]){
    if(Object.hasOwn(schema.dolls,id))seen[schema.dolls[id]]=true;else note(p.name,'\u5a03\u5a03\u5716\u9451\u7de8\u865f '+id+' \u4fdd\u7559\u5728\u539f\u6a94');
   }
   for(const [number,amount] of Object.entries(record.own||{})){
    const count=uint(amount,0,Number.MAX_SAFE_INTEGER,p.name+'\u7684\u5a03\u5a03\u6578\u91cf');if(!count)continue;
    const id=Object.hasOwn(schema.dolls,number)?schema.dolls[number]:null;
    if(!id){note(p.name,'\u5a03\u5a03\u7de8\u865f '+number+' ×'+count+' \u4fdd\u7559\u5728\u539f\u6a94');continue;}
    seen[id]=true;
    const worn=String(record.worn)===number;
    if(worn){if(p.eq.doll)p.inv.push(p.eq.doll);p.eq.doll=make(id,1);}
    const rest=count-(worn?1:0);if(rest)p.inv.push(make(id,rest));
   }
   if(record.worn&&!p.eq.doll)note(p.name,'\u5df2\u53ec\u559a\u7684\u5a03\u5a03\u7f3a\u5c11\u6301\u6709\u8cc7\u6599\uff0c\u7a7f\u6234\u72c0\u614b\u4fdd\u7559\u5728\u539f\u6a94');
   if(record.bag2)note(p.name,'\u7cbe\u7dfb\u9b54\u6cd5\u5a03\u5a03\u7684\u888b\u5b50 ×'+uint(record.bag2,0,Number.MAX_SAFE_INTEGER,'\u5a03\u5a03\u888b\u6578\u91cf')+' \u4fdd\u7559\u5728\u539f\u6a94');
   for(const [field,id] of [['bag','doll_bag'],['box','doll_box_high']]){
    const count=uint(record[field]??0,0,Number.MAX_SAFE_INTEGER,p.name+'\u7684\u5a03\u5a03\u888b\u76d2');
    if(count){const stack=p.inv.find(it=>it.id===id);if(stack)stack.cnt=uint(stack.cnt+count,0,Number.MAX_SAFE_INTEGER,p.name+'\u7684\u5a03\u5a03\u888b\u76d2');else p.inv.push(make(id,count));}
   }
  }
  function readItem(it,owner,dest,account){
   if(!it||typeof it!=='object')throw Error(owner+' \u7684\u7269\u4ef6\u8cc7\u6599\u4e0d\u5b8c\u6574\u3002');
   const amount=uint(it.count??1,1,Number.MAX_SAFE_INTEGER,owner+'\u7684\u6578\u91cf');
   if(it.itemId===40308){account.gold=uint(account.gold+amount,0,Number.MAX_SAFE_INTEGER,'\u91d1\u5e63');return;}
   const id=GiranAtlasData.itemIds[it.itemId],d=id&&defs[id];
   if(!d){note(owner,'\u9053\u5177\u7de8\u865f '+it.itemId+' \u4fdd\u7559\u5728\u539f\u6a94');return;}
   const en=Number(it.ench??0);
   if(!Number.isSafeInteger(en)||en<0||(Number.isFinite(d.cap)&&en>d.cap)){note(owner,d.name+' \u7684\u5f37\u5316\u503c '+en+' \u4fdd\u7559\u5728\u539f\u6a94');return;}
   if(it.bless===2){note(owner,'\u8a5b\u5492\u7269\u54c1\u300c'+d.name+'\u300d\u4fdd\u7559\u5728\u539f\u6a94');return;}
   const wearable=['wpn','arm','acc'].includes(d.type),copies=wearable?amount:1;
   if(copies>2000)throw Error(owner+' \u7684\u55ae\u7b46\u88dd\u5099\u6578\u91cf\u592a\u5927\uff0c\u8acb\u5148\u5728\u539f\u7248\u6574\u7406\u3002');
   for(let i=0;i<copies;i++){
    const item={id,uid:LineageClientCrypto.uuid(),cnt:wearable?1:amount,en,bless:it.bless===0,anc:false,attr:false,seteff:false,lock:false,junk:false};
    const eq=account.eq;
    let slot=d.type==='wpn'?'wpn':d.slot;
    if(slot==='ring'&&eq)slot=['ring1','ring2'].find(s=>!eq[s]);
    if((slot==='ear'||slot==='earring')&&eq)slot=(!eq.ear1?'ear1':account.lv>=59&&!eq.ear2?'ear2':null);
    if(it.equipped&&wearable&&eq&&Object.hasOwn(eq,slot)&&!eq[slot]&&i===0)eq[slot]=item;
    else dest.push(item);
   }
  }
  const effectKeys={43:'haste',54:'haste',79:'sk_soul_up',115:'giran_iron_morale',148:'giran_fire_ward',149:'giran_wind_ward',151:'giran_earth_guard',158:'giran_life_spring',160:'giran_water_guard',1001:'haste',1002:'blue',1004:'cautious'};
  const now=Date.now();
  function carryEffects(ch,p){
   if(!ch.effects||typeof ch.effects!=='object')return;
   const timers=p.buffs||={};
   for(const key of ['giran_iron_morale','giran_earth_guard','giran_life_spring','giran_water_guard'])timers[key]=0;
   for(const [id,expires] of Object.entries(ch.effects)){
    if(Number.isSafeInteger(expires)&&expires>=0&&expires<=now)continue;
    const key=Object.hasOwn(effectKeys,id)?effectKeys[id]:null;
    if(!key||!Number.isSafeInteger(expires)||expires<0){note(p.name,'\u72c0\u614b\u7de8\u865f '+id+' \u4fdd\u7559\u5728\u539f\u6a94');continue;}
    timers[key]=Math.max(timers[key]||0,Math.ceil((expires-now)/1000));
   }
  }
  const mapKeys=new Set(LineageCurrentProfile.maps),places=Object.entries(areas).filter(([key])=>mapKeys.has(key));
  function position(map,x,y){
   if(![map,x,y].every(Number.isSafeInteger))return null;
   let best=null,distance=Infinity;
   for(const [key,a] of places){
    if((a.sourceMap??a.map)!==map)continue;
    const offset=a.offset||[0,0],tx=x+offset[0],ty=y+offset[1],d=(tx-a.x)**2+(ty-a.y)**2;
    if(d<distance){distance=d;best={key,map:a.map,sourceMap:map,x:tx,y:ty};}
   }
   return best;
  }
  for(const [i,ch] of original.chars.entries()){
   const c=uint(ch.type,0,4,'\u8077\u696d'),lv=uint(ch.level,1,99,'\u7b49\u7d1a'),exp=uint(ch.exp,0,Number.MAX_SAFE_INTEGER,'\u7d93\u9a57');
   if(typeof ch.name!=='string'||!ch.name.trim()||ch.name.length>64||/[<>\u0000-\u001f]/.test(ch.name)||!Array.isArray(ch.inv))throw Error('\u7b2c '+(i+1)+' \u4f4d\u89d2\u8272\u7684\u59d3\u540d\u6216\u80cc\u5305\u683c\u5f0f\u4e0d\u76f8\u5bb9\u3002');
   const p=structuredClone(schema.player),ms=structuredClone(schema.map),name=ch.name;
   Object.assign(p,{name,cls:classes[c],avatar:avatars[c][ch.sex===1?1:0],lv,expMigV:3,classicMode:false,gold:0,inv:[],skills:[],allies:[],dead:false,_roleEpoch:LineageClientCrypto.uuid()});
   p.exp=lv===99?0:Math.floor(Math.max(0,Math.min(1-Number.EPSILON,(exp-table[lv])/(table[lv+1]-table[lv])))*schema.requirements[lv]);
   p.base=Object.fromEntries(['str','dex','con','wis','cha','int'].map(k=>[k,uint(ch[k],1,255,name+' '+k)]));
   p.hp=uint(ch.hp??ch.maxHp,0,Number.MAX_SAFE_INTEGER,name+' HP');p.mp=uint(ch.mp??ch.maxMp,0,Number.MAX_SAFE_INTEGER,name+' MP');p.mhp=ch.maxHp;p.mmp=ch.maxMp;
   p.alignmentValue=Number(ch.lawful)||0;
   carryEffects(ch,p);
   const books={};
   for(const [legacy,field] of [['huntLv','hunt'],['toiLv','tower']]){
    const values=ch[legacy];if(values==null)continue;
    if(Array.isArray(values)&&values.length===10&&values.every(n=>Number.isInteger(n)&&n>=-1&&n<=10))books[field]=field==='tower'?[values[9],...values.slice(0,9)]:values;
    else note(name,legacy+' \u5716\u9451\u7b49\u7d1a\u683c\u5f0f\u4fdd\u7559\u5728\u539f\u6a94');
   }
   if(ch.collectDone&&typeof ch.collectDone==='object'){
    const ranks=[[6,4,6],[6,6]],gear={};
    for(const [k,flag] of Object.entries(ch.collectDone)){
     const match=/^([12]):([012])$/.exec(k),i=match?Number(match[1])-1:-1,j=match?Number(match[2]):-1;
     if(flag===true&&ranks[i]?.[j]){const slots=gear[i]||=Array(ranks[i].length).fill(-1);slots[j]=ranks[i][j];}
     else if(flag)note(name,'\u8490\u85cf\u767b\u9304 '+k+' \u4fdd\u7559\u5728\u539f\u6a94');
    }
    if(Object.keys(gear).length)books.gear=gear;
   }
   if(Object.keys(books).length)p.giranCollections=books;
   const hunt=GiranHunt.importLegacy(ch.autoSettings,GiranAtlasData.mobs);
   if(hunt)p.giranHunt=hunt;
   for(const it of ch.inv)readItem(it,name,p.inv,p);
   moveDolls(p,ch.dolls);
   for(const sid of ch.skills||[]){const sk=schema.skills[sid];if(sk){if(!p.skills.includes(sk))p.skills.push(sk);}else note(name,'\u6280\u80fd\u7de8\u865f '+sid+' \u4fdd\u7559\u5728\u539f\u6a94');}
   const where=position(ch.mapId,ch.x,ch.y);ms.current=where?.key||'town_silver_knight';ms.mobs=[null,null,null,null,null];
   if(where)p.giranWorld=where;else note(name,'\u539f\u5730\u5716\u4f4d\u7f6e\u4fdd\u7559\u5728\u539f\u6a94\uff0c\u5f9e\u9280\u9a0e\u58eb\u6751\u838a\u63a5\u7e8c');
   p.giranBookmarks=[];
   for(const b of Array.isArray(ch.bookmarks)?ch.bookmarks:[]){
    const point=b&&position(b.map,b.x,b.y);
    if(!point||typeof b.name!=='string'||!b.name.trim()){note(name,'\u6709\u4e00\u500b\u5730\u9ede\u66f8\u7c64\u4fdd\u7559\u5728\u539f\u6a94');continue;}
    p.giranBookmarks.push({id:LineageClientCrypto.uuid(),name:b.name.trim().slice(0,32),color:Number(b.color)||0,...point});
   }
   const role={v:2,p,ms,ticks:0},check=LineageSaveBridge.analyzeCompatibility(role,LineageCurrentProfile);
   if(!check.ok)throw Error(name+'\u3000'+check.blockers[0].message);
   keys['lineage_idle_save_'+(i+1)]=LineageSaveBridge.encodeRole(role);
   rows.push({name,level:lv,skills:p.skills.length,items:p.inv.length+Object.values(p.eq).filter(Boolean).length,gold:p.gold});
  }
  for(const it of original.warehouse||[])readItem(it,'\u5171\u7528\u5009\u5eab',warehouse.items,warehouse);
  keys.lineage_idle_warehouse=JSON.stringify(warehouse);
  const ledger={schema:1};
  if(Array.isArray(original.mails)){
   const valid=original.mails.every(m=>m&&Number.isSafeInteger(m.id)&&typeof m.title==='string'&&Array.isArray(m.atts)&&m.atts.every(a=>a&&typeof a==='object'));
   if(valid)ledger.messages=original.mails;
   else note('\u5171\u7528\u4fe1\u7bb1','\u6709\u672a\u5c0d\u61c9\u7684\u4fe1\u4ef6\u683c\u5f0f\uff0c\u5b8c\u6574\u4fe1\u7bb1\u4fdd\u7559\u5728\u539f\u6a94');
  }
  if(original.signin&&Number.isInteger(original.signin.next)&&original.signin.next>=1&&original.signin.next<=8){
   const date=String(original.signin.lastDay||'').replace(/^(\d{4})(\d\d)(\d\d)$/,'$1-$2-$3');
   ledger.signin={next:original.signin.next,lastDay:/^\d{4}-\d\d-\d\d$/.test(date)?date:''};
  }
  if(ledger.messages||ledger.signin)keys.lineage_giran_mail_v1=JSON.stringify(ledger);
  if(Array.isArray(original.history)){
   const history=[];let unmatched=0;
   for(const row of original.history){
    if(typeof row==='string'&&row.trim())history.push({at:null,undated:true,role:'',map:'',kind:'\u7cfb\u7d71',text:row});
    else if(row&&typeof row==='object'&&typeof row.text==='string'&&row.text.trim()){
     let at=row.at;
     if(Number.isSafeInteger(at)&&at>=1e9&&at<1e10)at*=1000;
     if(typeof at==='string'&&/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(at))at=Date.parse(at);
     if(!Number.isSafeInteger(at)||at<0||at>8640000000000000)at=null;
     history.push({at,...(at===null?{undated:true}:{}),role:typeof row.role==='string'?row.role:'',map:typeof row.map==='string'?row.map:'',kind:row.kind==='\u6230\u9b25'?'\u6230\u9b25':'\u7cfb\u7d71',text:row.text});
    }else unmatched++;
   }
   if(history.length)keys.lineage_giran_journal_v1=JSON.stringify(GiranJournal.retain(history));
   if(unmatched)note('\u6b77\u53f2\u7d00\u9304',unmatched+' \u7b46\u672a\u5c0d\u61c9\u7684\u820a\u683c\u5f0f\u4fdd\u7559\u5728\u539f\u6a94');
  }
  keys.lineage_giran_source_v1=text;
  return {bundle:LineageSaveBridge.pack(keys),rows,notes,warehouse};
 }
 return {convert};
})();
