 
(function(W){'use strict';
 const G=W.LineageGrowth;let pending=0,blocked=false;
 const P=()=>typeof player!=='undefined'?player:null;
 function count(id){return(P().inv||[]).filter(x=>x.id===id).reduce((n,x)=>n+(x.cnt==null?1:Number(x.cnt)||0),0);}
 function give(id,n){if(!DB.items[id])throw Error('\u734e\u52f5\u7269\u54c1\u4e0d\u5b58\u5728\uff1a'+id);const before=count(id);gainItem(id,n,true,true);if(count(id)!==before+n)throw Error('\u734e\u52f5\u7269\u54c1\u672a\u5b8c\u6574\u5165\u5e33');}
 function diamonds(n){const r=W.pandoraAdjustSharedDiamonds(n);if(!r||!r.ok)throw Error('\u9f8d\u947d\u5165\u5e33\u5931\u6557');}
 async function settle(label,prepare){
  const owner=P(),slot=currentSlot;if(blocked||!owner||owner.dead)return{ok:false,busy:true};
  pending++;
  try{
   return await W.LineageLocalActionLock('lineage-clan-rewards',()=>{
    if(blocked||P()!==owner||currentSlot!==slot||owner.dead) return{ok:false,cancelled:true};
    const job=prepare();if(!job)return{ok:true,skipped:true};
    const log=W.logSys,lines=[];let value;
    W.logSys=function(){lines.push(Array.from(arguments));};
    try{value=G.transaction(label,job,(disk,p)=>disk.p.gold===p.gold&&JSON.stringify(disk.p.inv)===JSON.stringify(p.inv));}
    finally{W.logSys=log;}
    lines.forEach(args=>log.apply(W,args));
    return{ok:true,value};
   });
  }catch(e){if(/\u56de\u5fa9\u5931\u6557/.test(e.message))blocked=true;logSys('<span class="text-red-300">'+clanEsc(label+'\u672a\u5b8c\u6210\uff1a'+e.message)+(/quota/i.test(e.message)?'\u3002\u700f\u89bd\u5668\u7684\u5b58\u6a94\u7a7a\u9593\u6eff\u4e86\uff0c\u8acb\u5230\u300c\u7d71\u8a08\uff0f\u5b58\u6a94\u300d\u522a\u6389\u4e0d\u7528\u7684\u5b58\u6a94\u683c\u6216\u532f\u51fa\u5f8c\u6e05\u7406\uff0c\u518d\u8a66\u4e00\u6b21\u3002':'\u3002')+'</span>');return{ok:false,error:e.message};}
  finally{pending--;}
 }
 function income(){return settle('\u57ce\u5821\u6536\u6210',()=>{
  const CW=W.__afkCastleWar,n=CW.held().length,d=CW.data(),now=Date.now(),hour=3600000;
  if(n<3||!d.lastPay){d.lastPay=now;CW.save(d);return null;}
  const elapsed=Math.floor((now-d.lastPay)/hour);if(elapsed<=0)return null;
  const hours=Math.min(elapsed,168),gold=(n>=7?10000000:5000000)*hours,dia=n>=5?100*hours:0,cry=n>=7?100*hours:0;
  return()=>{P().gold+=gold;if(dia)diamonds(dia);if(cry)give('sherine_crystal',cry);
   
   d.lastPay+=elapsed*hour;CW.save(d);if(CW.data().lastPay!==d.lastPay)throw Error('\u6536\u6210\u6642\u9593\u4fdd\u5b58\u5931\u6557');return{hours,gold,dia,cry};};
 }).then(r=>{if(r.ok&&r.value)logSys('<span class="text-yellow-300">\u57ce\u5821\u6536\u6210\u5df2\u5165\u5e33\u4e26\u4fdd\u5b58\uff08'+r.value.hours+' \u5c0f\u6642\uff09\u3002</span>');return r;});}
 W.LineageClanRewards={settle,income,give,diamonds,status:()=>({busy:pending>0,blocked})};
})(window);
