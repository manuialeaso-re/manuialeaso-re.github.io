'use strict';
window.GiranTraining=(()=>{
 const stats={str:'\u529b\u91cf',dex:'\u654f\u6377',con:'\u9ad4\u8cea',int:'\u667a\u529b',wis:'\u7cbe\u795e',cha:'\u9b45\u529b'};
 const escape=val=>String(val??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function books(source,inventory){
  const available=new Map();
  _withAllyEquipmentContext(source,()=>{
   for(const item of inventory){
    const d=DB.items[item.id];
    if(!d||d.type!=='skillbk'||item.lock||!(item.cnt>0)||available.has(d.sk)||!DB.skills[d.sk]||skillBookIssue(d.sk))continue;
    available.set(d.sk,{item,skill:d.sk,name:DB.skills[d.sk].n});
   }
  });
  return [...available.values()];
 }
 function controls(ctx){
  if(window.GiranGuestSlot?.(ctx.slotN))return '';
  const p=ctx.source,choices=books(p,player.inv),bonus=Number(p.bonus)||0;
  if(!choices.length&&!bonus)return '';
  let html='<details class="g-training"><summary>\u968a\u54e1\u7814\u7fd2\u8207\u914d\u9ede</summary>';
  if(choices.length)html+='<div><select aria-label="\u8981\u6559\u7d66\u968a\u54e1\u7684\u6280\u80fd\u66f8" data-team-book>'+choices.map(v=>'<option value="'+escape(v.skill)+'">'+escape(v.name)+'</option>').join('')+(choices.length>1?'<option value="*">\u5168\u90e8\u53ef\u5b78\u7684\u6280\u80fd\u66f8\uff08'+choices.length+'\uff09</option>':'')+'</select><button type="button" class="btn ag-btn" data-team-learn>\u4f7f\u7528\u968a\u9577\u7684\u6280\u80fd\u66f8</button></div>';
  if(bonus)html+='<div><select aria-label="\u968a\u54e1\u80fd\u529b\u914d\u9ede" data-team-stat>'+Object.entries(stats).map(([k,n])=>'<option value="'+k+'">'+n+' '+((p.base?.[k]||0)+(p.alloc?.[k]||0)+(p.panacea?.[k]||0))+'</option>').join('')+'</select><button type="button" class="btn ag-btn" data-team-spend>\u6295\u5165 1 \u9ede\uff08\u5269 '+bonus+'\uff09</button></div>';
  return html+'</details>';
 }
 function apply(slot,request){
  if(window.GiranGuestSlot?.(slot))throw Error('\u9023\u7dda\u968a\u54e1\u7684\u990a\u6210\u7531\u672c\u4eba\u7ba1\u7406');
  const leader=player,ctx=_allyManagerSource(slot,true);if(!ctx)throw Error('\u9019\u4f4d\u968a\u54e1\u76ee\u524d\u7121\u6cd5\u5728\u5b89\u5168\u5340\u7ba1\u7406');
  const source=ctx.source,learned=[],assigned={};
  const action=()=>{
   if(request.skill){
    for(const row of books(source,leader.inv)){
     if(row.skill!==request.skill&&request.skill!=='*')continue;
     if(!_allyConsumeLeaderItem(leader,row.item,1))throw Error('\u6280\u80fd\u66f8\u6578\u91cf\u5df2\u8b8a\u66f4');
     source.skills.push(row.skill);learned.push(row.skill);
    }
   }
   _withAllyEquipmentContext(source,()=>{
    for(const [key,amount] of Object.entries(request.points||{})){
     if(!Object.hasOwn(stats,key)||!Number.isSafeInteger(amount)||amount<1)continue;
     for(let i=0;i<Math.min(amount,100);i++){
      const before=source.bonus||0;if(!before)break;
      adjBonusStat(key);if(source.bonus===before)break;assigned[key]=(assigned[key]||0)+1;
     }
    }
   });
   if(!learned.length&&!Object.keys(assigned).length)throw Error('\u76ee\u524d\u6c92\u6709\u53ef\u7528\u7684\u6280\u80fd\u66f8\u6216\u80fd\u529b\u9ede\u6578');
   if(!_lzSet('lineage_idle_save_'+ctx.slotN,_saveWrap(JSON.stringify(ctx.doc))))throw Error('\u968a\u54e1\u5b58\u6a94\u5beb\u5165\u5931\u6557');
   const updated=refreshAllyOnce(ctx.slotN);
   if(updated?.kind!=='refresh')throw Error('\u968a\u54e1\u8cc7\u6599\u672a\u80fd\u5237\u65b0');
  };
  LineageGrowth.transaction('\u968a\u54e1\u7814\u7fd2\u8207\u914d\u9ede',action,disk=>{
   const role=_readAllySource(slot,false),companion=disk.p.allies.find(a=>String(a?._slot)===String(slot));
   return !!role&&!!companion&&learned.every(id=>role.source.skills.includes(id)&&companion.skills.includes(id))&&
    Object.keys(assigned).every(k=>role.source.alloc[k]===source.alloc[k])&&JSON.stringify(disk.p.inv)===JSON.stringify(leader.inv);
  });
  return {learned,assigned};
 }
 function click(event,slot,div){
  const learn=event.target.closest('[data-team-learn]'),spend=event.target.closest('[data-team-spend]');
  if(!learn&&!spend)return false;
  try{
   const request=learn?{skill:div.querySelector('[data-team-book]').value}:{points:{[div.querySelector('[data-team-stat]').value]:1}};
   const result=apply(slot,request);logSys(learn?'\u968a\u54e1\u5b78\u6703\u4e86'+result.learned.map(k=>DB.skills[k].n).join('\u3001')+'\u3002':'\u968a\u54e1\u5df2\u6295\u5165 1 \u9ede\u80fd\u529b\u3002');
   openAllyEquipmentManager(slot);const detail=div.querySelector('.g-training');if(detail)detail.open=true;
  }catch(e){logSys(escape(e.message));}
  return true;
 }
 return {controls,apply,click,books};
})();
