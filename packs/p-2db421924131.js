 
;try{ 
(function(W){
  'use strict';
  const A=W.AFK_CARD_ASCENSION,G=W.LineageGrowth,Z=W.__afkZodiac;
  if(!A||!G||!Z)return;
  const tiers={bronze:{name:'\u9752\u9285\u8056\u8863',scale:.5,next:'silver'},silver:{name:'\u767d\u9280\u8056\u8863',scale:.75,next:'gold'},gold:{name:'\u9ec3\u91d1\u8056\u8863',scale:1,next:'divine'},divine:{name:'\u795e\u8056\u8863',scale:1,next:null}};
  const special=Object.freeze(['\u8840\u9b54\u8056\u8863','\u51a5\u8056\u8863','\u9435\u8056\u8863','\u6b21\u5143\u8056\u8863','\u5323\u4e4b'].map((name,i)=>Object.freeze({id:['blood_demon','underworld','steel','dimension','casket'][i],name,enabled:false,schools:[],stage:null})));
  const rows=()=>A.catalog.samsara.filter(r=>!r.unique),p=()=>typeof player==='undefined'?null:player;
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function cloth(actor,id){return actor?.cardAscension?.cloth?.[id]||{};}
  function pendingInBattle(actor,id){return actor===p()&&!!state._afkFinal&&state._afkShatter===id;}
  function stage(actor,id){const c=cloth(actor,id);if(c.ex)return 'divine';if(c.broken||c.recoveryPending&&!pendingInBattle(actor,id))return 'broken';if(c.grade&&!tiers[c.grade])return 'unknown';return c.grade||'gold';}
  
  const IRON=new Set(['\u5b88\u8b77\u9a0e\u58eb','\u5b88\u8a93\u541b\u4e3b','\u4e0d\u5c48\u6230\u885b','\u9f8d\u9c57\u5b88\u8b77\u8005','\u738b\u76fe\u7d71\u5e25','\u68ee\u6797\u76fe\u885b','\u7b26\u7532\u8ce2\u8005','\u6697\u8a93\u885b','\u9435\u58c1\u7834\u9663\u8005','\u9f8d\u76fe\u5b88\u671b','\u93e1\u76fe\u9a0e\u58eb','\u8056\u9a0e\u58eb','\u5149\u8f1d\u541b\u4e3b','\u56db\u5b63\u8a60\u8005','\u661f\u8f1d\u5c0e\u5e2b','\u9f8d\u8a9e\u796d\u53f8']);
  const SPN={blood:'\u8840\u9b54\u8056\u8863',iron:'\u9435\u8056\u8863'},SP_COST=5;
  function specialKind(actor){try{const C=W.LineageClassCore,v=actor&&actor.classPath,t=v&&C&&C.trees.get(v.route);if(!t)return null;if(t.category==='\u8840\u5492\u6d3e')return 'blood';if(IRON.has(t.name))return 'iron';}catch(e){}return null;}
  function specialForge(id,kind){const actor=p();if(!actor||actor.dead)throw Error('\u8acb\u5148\u5fa9\u6d3b');if(!/^town_/.test(mapState.current||'')||state._afkFinal)throw Error('\u8acb\u5148\u56de\u6751\uff0c\u518d\u627e\u661f\u9444\u5e2b');
    if(!A.owned(id,actor))throw Error('\u5c1a\u672a\u6301\u6709\u9019\u4ef6\u8056\u8863');if(stage(actor,id)!=='broken')throw Error('\u53ea\u6709\u788e\u88c2\u7684\u8056\u8863\u53ef\u4ee5\u63db\u6210\u65b0\u8056\u8863');const k=specialKind(actor);if(!k||k!==kind)throw Error('\u76ee\u524d\u7684\u6d41\u6d3e\u4e0d\u80fd\u9078\u9019\u4ef6\u8056\u8863');
    if(questCountId(Z.SAND)<SP_COST)throw Error('\u6750\u6599\u4e0d\u8db3\uff1a'+DB.items[Z.SAND].n+' ×'+SP_COST);
    G.transaction('\u63db\u6210'+SPN[k],()=>{const before=questCountId(Z.SAND);questConsumeId(Z.SAND,SP_COST);if(questCountId(Z.SAND)!==before-SP_COST)throw Error('\u6750\u6599\u6263\u9664\u672a\u5b8c\u6210');const s=actor.cardAscension;s.cloth=s.cloth||{};const c=s.cloth[id]=s.cloth[id]||{};Object.assign(c,{grade:'divine',broken:false,recoveryPending:false,ex:true,special:k,dim:false,uses:0,recoveredAt:Date.now()});});
    logSys('<span class="text-amber-200">\u661f\u9444\u5e2b\u628a\u788e\u88c2\u7684\u8056\u8863\u91cd\u65b0\u935b\u6210\u4e86 '+esc(SPN[k])+'\u3002\u539f\u6709\u6536\u85cf\u8207\u661f\u6578\u4fdd\u7559\u3002</span>');}
  function label(actor,id){const s=stage(actor,id),sp=cloth(actor,id).special;if(sp&&SPN[sp])return SPN[sp];return s==='broken'?'\u788e\u88c2\u8056\u8863\u30fb\u5f85\u56de\u6536':s==='unknown'?'\u8056\u8863\u8cc7\u6599\u5f85\u78ba\u8a8d':tiers[s].name;}
  function canWear(id,actor){if(!rows().some(r=>r.id===id))return true;return !['broken','unknown'].includes(stage(actor,id));}
  function scale(id,actor,rule){if(!rows().some(r=>r.id===id))return rule;const factor=tiers[stage(actor,id)]?.scale??0;if(factor===1)return rule;const r={...rule};for(const k of Object.keys(r))if(typeof r[k]==='number')r[k]*=factor;return r;}
  function quote(id,actor){actor=actor||p();const rs=rows(),i=rs.findIndex(r=>r.id===id);if(i<0||!A.owned(id,actor))throw Error('\u5c1a\u672a\u6301\u6709\u9019\u4ef6\u8056\u8863');const s=stage(actor,id);
    if(s==='unknown')throw Error('\u8056\u8863\u968e\u7d1a\u8cc7\u6599\u7121\u6cd5\u8fa8\u8b58\uff0c\u8acb\u5148\u5099\u4efd\u4e26\u6aa2\u67e5\u5b58\u6a94');
    if(s==='divine')throw Error('\u5df2\u662f\u795e\u8056\u8863');
    const h=Z.H[i%12],next=s==='broken'?'bronze':tiers[s].next,req=s==='broken'?[]:[{id:Z.SAND,count:3}];
    if(next==='divine')req.push({id:h.seal,count:1});
    return {from:s,next,name:tiers[next].name,req,house:h};
  }
  function upgrade(id){const actor=p();if(!actor||actor.dead)throw Error('\u8acb\u5148\u5fa9\u6d3b');if(!/^town_/.test(mapState.current||'')||state._afkFinal)throw Error('\u8acb\u5148\u56de\u6751\uff0c\u518d\u627e\u661f\u9444\u5e2b\u56de\u6536\uff0f\u5347\u968e');
    const q=quote(id,actor);for(const r of q.req)if(questCountId(r.id)<r.count)throw Error('\u6750\u6599\u4e0d\u8db3\uff1a'+DB.items[r.id].n+' ×'+r.count);
    G.transaction(q.from==='broken'?'\u56de\u6536\u788e\u88c2\u8056\u8863':'\u8056\u8863\u5347\u968e',()=>{
      for(const r of q.req){const before=questCountId(r.id);questConsumeId(r.id,r.count);if(questCountId(r.id)!==before-r.count)throw Error('\u6750\u6599\u6263\u9664\u672a\u5b8c\u6210');}
      const s=actor.cardAscension;s.cloth=s.cloth||{};const c=s.cloth[id]=s.cloth[id]||{};
      Object.assign(c,{grade:q.next,broken:false,recoveryPending:false,ex:q.next==='divine',dim:false,uses:0});
      if(q.from==='broken')c.recoveredAt=Date.now();
    });
    logSys('<span class="text-amber-200">\u661f\u9444\u5e2b\u5df2\u5b8c\u6210\uff1a'+esc(label(actor,id))+'\u3002\u539f\u6709\u6536\u85cf\u8207\u661f\u6578\u4fdd\u7559\u3002</span>');return q;
  }
  function renderNpc(actor){const K=W.__afkNpcKit;let h='<div class="ax-h">\u8056\u8863\u56de\u6536\u8207\u4fee\u7df4</div><div class="ax-note">\u6700\u7d42\u6230\u788e\u88c2\u7684\u820a\u8056\u8863\uff0c\u514d\u8cbb\u56de\u6536\u6210\u9752\u9285\uff0c\u518d\u4f9d\u5e8f\u5347\u70ba\u767d\u9280\u3001\u9ec3\u91d1\u3001\u795e\u8056\u8863\uff08\u539f EX\uff09\u3002\u9752\u9285\uff0f\u767d\u9280\u7684\u8056\u8863\u6578\u503c\u70ba\u539f\u9ec3\u91d1\u7684 50%\uff0f75%\uff1b\u9ec3\u91d1\u8207\u795e\u8056\u8863\u6cbf\u7528\u539f\u6578\u503c\u3002\u539f\u6709\u661f\u6578\u8207\u6536\u85cf\u4fdd\u7559\uff0c\u5c01\u5370\u3001\u5149\u8f1d\u53ca\u51b7\u537b\u898f\u5247\u7167\u820a\u3002</div><div class="ax-note">\u9752\u9285\u2192\u767d\u9280\u3001\u767d\u9280\u2192\u9ec3\u91d1\uff1a\u6bcf\u968e\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×3\uff1b\u9ec3\u91d1\u2192\u795e\u8056\u8863\uff1a\u7802 ×3\uff0b\u5c0d\u61c9\u5bae\u4e4b\u5370 ×1\u3002\u795e\u8056\u8863\u4e0d\u518d\u788e\u88c2\u3001\u4e0d\u8017\u5149\u8f1d\uff0c\u4e14\u53ef\u5347 \u26054\u3002\u6301\u6709\u7802 '+questCountId(Z.SAND)+'</div>';
    for(const row of rows()){if(!A.owned(row.id,actor))continue;const s=stage(actor,row.id),stars=actor.cardAscension.clothStars?.[row.id]||0;let desc='',buttons=[];
      if(s==='divine'){desc='\u5df2\u5b8c\u6210\u4fee\u7df4\uff1b\u5347 \u26054 \u9700\u5149\u8f1d\u788e\u7247 ×4\u3001\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×1\u3002';buttons=[['star:'+row.id,'\u5347 \u26054',stars===3]];}
      else if(s==='unknown')desc='\u4fdd\u7559\u8cc7\u6599\uff0c\u8acb\u5148\u5099\u4efd\u4e26\u6aa2\u67e5\u3002';
      else{const q=quote(row.id,actor),cost=q.req.map(x=>DB.items[x.id].n+' ×'+x.count).join('\uff0b')||'\u4e0d\u6d88\u8017\u6750\u6599';desc='\u4e0b\u4e00\u968e\uff1a'+q.name+'\uff1b'+cost;buttons=[['ex:'+row.id,s==='broken'?'\u56de\u6536\u70ba\u9752\u9285':'\u5347\u70ba'+q.name,true]];const sk=s==='broken'&&specialKind(actor);if(sk){desc+='\uff1b\u6216\u4e0d\u4fee\u5fa9\uff0c\u63db\u6210 '+SPN[sk]+'\uff08\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×'+SP_COST+'\uff09';buttons.push(['sp:'+row.id+':'+sk,'\u63db\u6210'+SPN[sk],true]);}}
      h+=K.rowHtml({key:row.id,name:row.n+' · '+label(actor,row.id)+' \u2605'+stars,color:s==='broken'?'#d89488':s==='divine'?'#e7d497':s==='bronze'?'#c8a173':s==='silver'?'#bdcbd8':'#d9bc7d',desc,why:'',btns:buttons},'data-zd');
    }
    h+='<div class="ax-h">\u6d41\u6d3e\u5c08\u5c6c\u8056\u8863</div><div class="ax-note">\u8840\u5492\u6d3e\u53ef\u4ee5\u628a\u788e\u88c2\u7684\u8056\u8863\u76f4\u63a5\u63db\u6210\u300c\u8840\u9b54\u8056\u8863\u300d\uff08\u771f\u5be6\u50b7\u5bb3 +5%\uff09\uff0c\u5b88\u8b77\u6d3e\uff08\u627f\u50b7\u3001\u652f\u63f4\u6d41\u6d3e\uff09\u63db\u6210\u300c\u9435\u8056\u8863\u300d\uff08\u771f\u5be6\u6e1b\u50b7 +5%\uff09\uff0c\u5404\u8981\u9ec3\u91d1\u4fee\u5fa9\u4e4b\u7802 ×5\uff1b\u6578\u503c\u7565\u5f37\u65bc\u795e\u8056\u8863\uff0c\u4e4b\u5f8c\u4e00\u6a23\u80fd\u5347 \u26054\u3002\u300c\u5323\u4e4b\u8056\u8863\u300d\u5728\u7b2c\u4e09\u5957\u5929\u8ce6\u300c\u5323\u4e4b\u300d\u958b\u555f\u5f8c\uff0c\u6240\u6709\u795e\u8056\u8863\u3001\u8840\u9b54\u8056\u8863\u3001\u9435\u8056\u8863\u81ea\u52d5\u5347\u4e0a\u53bb\u3002</div>';return h;
  }
  W.LineageClothProgression={tiers,special,stage,label,canWear,scale,quote,upgrade,renderNpc,canUseSpecial:()=>false,specialKind,specialForge,SPN,SP_COST};
})(window);

}catch(e){try{console.error("[pack] merged/cloth-progression.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
window.LineageTalentCatalog={
  "branches": {
    "melee": {
      "A": "\u8fd1\u6230\u76f4\u63a5\u50b7\u5bb3 +0.5%\uff08\u7b2c 5 \u9846\u70ba\u589e\u5f37\u7bc0\u9ede\uff0c\u898b\u9010\u9ede\u8aaa\u660e\uff09",
      "B": "\u8fd1\u6230\u547d\u4e2d +1",
      "N1": "\u672c\u8077\u8fd1\u6230\u653b\u64ca\u6280\u80fd\u50b7\u5bb3 +2%",
      "N2": "\u8fd1\u6230\u7206\u64ca\u7387 +0.5 \u767e\u5206\u9ede",
      "N3": [
        "\u8fd1\u6230\u6280\u80fd MP \u6210\u672c \u22123%",
        "\u8fd1\u6230\u7206\u64ca\u50b7\u5bb3 +5 \u767e\u5206\u9ede",
        "\u8fd1\u6230\u547d\u4e2d +2"
      ],
      "K": "\u7834\u8ecd\uff1a\u6bcf\u4e09\u6b21\u8fd1\u6230\u76f4\u63a5\u547d\u4e2d\uff0c\u53d6\u5f97 8 \u79d2\u8fd1\u6230\u6280\u80fd\u50b7\u5bb3 +12%\uff1b\u51b7\u537b 12 \u79d2"
    },
    "ranged": {
      "A": "\u9060\u653b\u76f4\u63a5\u50b7\u5bb3 +0.5%\uff08\u7b2c 5 \u9846\u70ba\u589e\u5f37\u7bc0\u9ede\uff0c\u898b\u9010\u9ede\u8aaa\u660e\uff09",
      "B": "\u9060\u653b\u547d\u4e2d +1",
      "N1": "\u9060\u653b\u653b\u64ca\u6280\u80fd\u50b7\u5bb3 +2%",
      "N2": "\u9060\u653b\u7206\u64ca\u7387 +0.5 \u767e\u5206\u9ede",
      "N3": [
        "\u9060\u653b\u6280\u80fd MP \u6210\u672c \u22123%",
        "\u9060\u653b\u7206\u64ca\u50b7\u5bb3 +5 \u767e\u5206\u9ede",
        "\u9060\u653b\u547d\u4e2d +2"
      ],
      "K": "\u8cab\u661f\uff1a\u5c0d\u540c\u76ee\u6a19\u9023\u7e8c\u4e09\u6b21\u666e\u653b\u547d\u4e2d\uff0c\u7b2c\u4e09\u6b21\u50b7\u5bb3 +25% \u5f8c\u91cd\u65b0\u8a08\u6578\uff1b\u672a\u547d\u4e2d\u6216\u63db\u76ee\u6a19\u6e05\u96f6"
    },
    "magic": {
      "A": "\u6cd5\u8853\u76f4\u63a5\u50b7\u5bb3 +1%",
      "B": "MP \u4e0a\u9650 +1%",
      "N1": "\u672c\u8077\u653b\u64ca\u9b54\u6cd5\u50b7\u5bb3 +2%",
      "N2": "MP \u81ea\u7136\u6062\u5fa9\u91cf +2%",
      "N3": [
        "\u6cd5\u8853\u547d\u4e2d +2",
        "\u653b\u64ca\u9b54\u6cd5 MP \u6210\u672c \u22123%",
        "\u6cd5\u8853\u7206\u64ca\u50b7\u5bb3 +5 \u767e\u5206\u9ede"
      ],
      "K": "\u6cd5\u6f6e\uff1a\u5b8c\u6210\u4e09\u6b21\u4ed8\u8cbb\u653b\u64ca\u65bd\u6cd5\u5f8c\uff0c\u4e0b\u6b21\u653b\u64ca\u9b54\u6cd5\u50b7\u5bb3 +12%\uff1b\u6d3e\u751f\u653b\u64ca\u4e0d\u8a08\u6b21"
    },
    "defense": {
      "A": "HP \u4e0a\u9650 +1%",
      "B": "\u9b54\u9632 +2",
      "N1": "\u53d7\u5230\u666e\u653b\u50b7\u5bb3 \u22120.5%",
      "N2": "\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u6297\u6027\u5404 +2",
      "N3": [
        "AC \u22121",
        "\u7570\u5e38\u72c0\u614b\u62b5\u6297 +2 \u767e\u5206\u9ede",
        "\u53d7\u5230\u7684\u6cbb\u7642\u91cf +4%"
      ],
      "K": "\u78d0\u77f3\uff1a\u53d7\u5230\u653b\u64ca\u5f8c HP \u9996\u6b21\u4f4e\u65bc 40%\uff0c\u53d6\u5f97\u81ea\u8eab\u6700\u5927 HP 10% \u7684\u8b77\u76fe\uff0c\u6301\u7e8c 6 \u79d2\u3001\u51b7\u537b 30 \u79d2\uff1b\u4e0d\u80fd\u6551\u56de\u5df2\u6b7b\u4ea1\u89d2\u8272"
    },
    "support": {
      "A": "\u81ea\u5df1\u65bd\u653e\u7684\u6cbb\u7642\u91cf +1.5%",
      "B": "\u81ea\u5df1\u65bd\u653e\u7684\u589e\u76ca\u6301\u7e8c\u6642\u9593 +2%",
      "N1": "\u81ea\u5df1\u65bd\u653e\u7684\u6578\u503c\u589e\u76ca\u6548\u679c +1%",
      "N2": "\u6cbb\u7642\u6280\u80fd MP \u6210\u672c \u22121%",
      "N3": [
        "\u81ea\u5df1\u7522\u751f\u7684\u8b77\u76fe\u91cf +4%",
        "\u8f14\u52a9\u6280\u80fd MP \u6210\u672c \u22123%",
        "\u81ea\u5df1\u65bd\u653e\u7684\u6cbb\u7642\u91cf +4%"
      ],
      "K": "\u540c\u5fc3\uff1a\u6709\u6548\u65bd\u653e\u6cbb\u7642\u6216\u589e\u76ca\u5f8c\uff0c\u5b58\u6d3b\u968a\u53cb\u7372\u5f97 6 \u79d2\u6cbb\u7642\u53d7\u76ca +10%\uff1b\u51b7\u537b 12 \u79d2\uff0c\u4e0d\u8907\u88fd\u5176\u4ed6\u589e\u76ca"
    },
    "minions": {
      "A": "\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269\u50b7\u5bb3 +1.5%",
      "B": "\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269 HP +2%",
      "N1": "\u4f19\u4f34\u547d\u4e2d +1",
      "N2": "\u4f19\u4f34\u53d7\u5230\u7bc4\u570d\u50b7\u5bb3 \u22121%",
      "N3": [
        "\u4f19\u4f34\u56db\u5c6c\u6027\u6297\u6027\u5404 +5",
        "\u4f19\u4f34\u6cbb\u7642\u53d7\u76ca\u91cf +4%",
        "\u4f19\u4f34\u53d7\u5230\u666e\u653b\u50b7\u5bb3 \u22122%"
      ],
      "K": "\u5171\u7375\uff1a\u4e3b\u4eba\u76f4\u63a5\u547d\u4e2d\u5f8c\u6a19\u8a18\u76ee\u6a19 8 \u79d2\uff0c\u81ea\u5df1\u4f19\u4f34\u5c0d\u8a72\u76ee\u6a19\u50b7\u5bb3 +10%\uff1b\u51b7\u537b 12 \u79d2\uff0c\u4e0d\u65b0\u589e\u51fa\u6230\u683c"
    },
    "movement": {
      "A": "\u79fb\u52d5\u901f\u5ea6 +1%",
      "B": "\u8ca0\u91cd\u4e0a\u9650 +2%",
      "N1": "\u79fb\u52d5\u901f\u5ea6 +2%",
      "N2": "\u64ca\u6557\u6575\u4eba\u5f8c 3 \u79d2\u79fb\u901f\u984d\u5916 +2%\uff1b\u91cd\u8907\u64ca\u6557\u53ea\u5237\u65b0\u6642\u9593",
      "N3": [
        "\u79fb\u52d5\u901f\u5ea6 +10%\u3001\u8ca0\u91cd\u4e0a\u9650 +3%",
        "\u79fb\u52d5\u901f\u5ea6 +10%\u3001\u8ca0\u91cd\u4e0a\u9650 +3%",
        "\u6377\u5f91\uff1a\u526f\u672c\u5167\u6bcf\u64ca\u6bba\u4e00\u96bb\u7b26\u5408\u689d\u4ef6\u7684\u602a\u7269\uff0c\u6709 5% \u6a5f\u7387\u76f4\u63a5\u9032\u5165\u4e0b\u4e00\u5c64"
      ],
      "K": "\u9010\u98a8\uff1a\u6bcf\u64ca\u6557\u4e09\u500b\u4e0d\u540c\u6575\u4eba\uff0c\u7372\u5f97 6 \u79d2\u79fb\u901f +15%\uff1b\u51b7\u537b 12 \u79d2\uff0c\u4e0d\u7e2e\u77ed\u56fa\u5b9a\u526f\u672c\u7b49\u5f85\u6216\u6280\u80fd\u51b7\u537b"
    }
  },
  "j": {
    "magic+melee+ranged": {
      "name": "\u4e09\u76f8\u6230\u6280",
      "description": "10 \u79d2\u5167\u5404\u5b8c\u6210\u4e00\u6b21\u8fd1\u6230\u3001\u9060\u653b\u3001\u6cd5\u8853\u76f4\u63a5\u547d\u4e2d\u5f8c\uff0c\u4e0b\u6b21\u539f\u751f\u653b\u64ca\u50b7\u5bb3 +30%\uff1b\u51b7\u537b 20 \u79d2"
    },
    "defense+melee+ranged": {
      "name": "\u653b\u5b88\u8f2a\u8f49",
      "description": "\u8fd1\u6230\u8207\u9060\u653b\u4ea4\u66ff\u547d\u4e2d\u5f8c\u53d6\u5f97\u8b77\u76fe\uff1b\u8b77\u76fe\u5b58\u5728\u671f\u9593\uff0c\u5c0d\u8a72\u76ee\u6a19\u7684\u8fd1\uff0f\u9060\u76f4\u63a5\u50b7\u5bb3 +10%"
    },
    "melee+ranged+support": {
      "name": "\u96d9\u92d2\u6230\u6b4c",
      "description": "\u8fd1\uff0f\u9060\u4ea4\u66ff\u547d\u4e2d\u5f8c\uff0c\u81ea\u5df1\u4e0b\u4e00\u6b21\u6709\u6548\u6cbb\u7642\u91cf +20%\uff1b\u6210\u529f\u6cbb\u7642\u7684\u968a\u53cb\u7372\u5f97\u8fd1\uff0f\u9060\u76f4\u63a5\u50b7\u5bb3 +6%"
    },
    "melee+minions+ranged": {
      "name": "\u5408\u570d\u72e9\u7375",
      "description": "\u8fd1\uff0f\u9060\u4ea4\u66ff\u547d\u4e2d\u540c\u76ee\u6a19\u5f8c\uff0c\u81ea\u5df1\u4e00\u540d\u4f19\u4f34\u5c0d\u8a72\u76ee\u6a19\u5354\u64ca\u4e00\u6b21\uff0c\u53d6\u4f19\u4f34\u666e\u901a\u653b\u64ca\u57fa\u790e 50%\uff1b\u5168\u9ad4\u4f19\u4f34\u5171\u7528\u51b7\u537b"
    },
    "melee+movement+ranged": {
      "name": "\u6e38\u64ca\u5927\u5e2b",
      "description": "\u8fd1\uff0f\u9060\u4ea4\u66ff\u547d\u4e2d\u5f8c\u79fb\u901f +20%\uff0c\u4e14\u4e0b\u4e00\u6b21\u8fd1\uff0f\u9060\u653b\u64ca\u547d\u4e2d +8"
    },
    "defense+magic+melee": {
      "name": "\u9b54\u92fc\u8a93\u7d04",
      "description": "\u8fd1\u6230\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\u53d6\u5f97\u8b77\u76fe\uff1b\u8b77\u76fe\u5b58\u5728\u671f\u9593\uff0c\u8fd1\u6230\u8207\u6cd5\u8853\u6280\u80fd MP \u6210\u672c \u221210%"
    },
    "magic+melee+support": {
      "name": "\u8056\u5492\u6b66\u88dd",
      "description": "\u8fd1\u6230\u8207\u653b\u64ca\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\uff0c\u4e0b\u6b21\u6cbb\u7642\u6216\u6578\u503c\u589e\u76ca +15%\uff1b\u65bd\u653e\u5f8c\u4e0b\u4e00\u6b21\u8fd1\u6230\u76f4\u63a5\u50b7\u5bb3 +15%"
    },
    "magic+melee+minions": {
      "name": "\u5951\u7d04\u6230\u5203",
      "description": "\u8fd1\u6230\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u540c\u76ee\u6a19\u5f8c\uff0c\u81ea\u5df1\u4f19\u4f34\u7372\u5f97\u5c0d\u8a72\u76ee\u6a19\u50b7\u5bb3 +15%\uff0c\u4e26\u56de\u5fa9\u4f19\u4f34\u6700\u5927 HP 3% \u4e00\u6b21"
    },
    "magic+melee+movement": {
      "name": "\u9583\u8972\u6cd5\u5203",
      "description": "\u8fd1\u6230\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\u79fb\u901f +20%\uff1b\u4e0b\u6b21\u8fd1\u6230\u6216\u6cd5\u8853\u6280\u80fd MP \u6210\u672c \u221220%"
    },
    "defense+melee+support": {
      "name": "\u8a93\u885b\u9818\u4e3b",
      "description": "\u81ea\u8eab\u8b77\u76fe\u6709\u6548\u6642\u8fd1\u6230\u547d\u4e2d\uff0c\u4f7f\u7576\u4e0b\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u5b58\u6d3b\u968a\u53cb\u7372\u5f97\u8b77\u76fe\uff0c\u4e26\u63d0\u9ad8\u5176\u6cbb\u7642\u53d7\u76ca 10%\uff1b\u4e0d\u8f49\u79fb\u6216\u8907\u88fd\u539f\u8b77\u76fe\u6578\u503c"
    },
    "defense+melee+minions": {
      "name": "\u9435\u885b\u5171\u7375",
      "description": "\u81ea\u5df1\u8fd1\u6230\u547d\u4e2d\u5f8c\uff0c\u81ea\u5df1\u8207\u4e00\u540d\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u4f19\u4f34\u5404\u53d6\u5f97\u8b77\u76fe\uff1b\u8a72\u4f19\u4f34\u4e0b\u4e00\u6b21\u666e\u653b\u50b7\u5bb3 +15%"
    },
    "defense+melee+movement": {
      "name": "\u7834\u9663\u5148\u92d2",
      "description": "\u8fd1\u6230\u547d\u4e2d\u5f8c\u53d6\u5f97\u79fb\u901f +20% \u8207\u8b77\u76fe\uff1b\u4e0d\u63d0\u4f9b\u7a7f\u7246\u3001\u7121\u6575\u6216\u76f4\u63a5\u50b3\u9001"
    },
    "melee+minions+support": {
      "name": "\u7378\u7fa4\u6230\u6b4c",
      "description": "\u6709\u6548\u65bd\u653e\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u4e0b\u6b21\u8fd1\u6230\u547d\u4e2d\u4f7f\u81ea\u5df1\u4f19\u4f34\u50b7\u5bb3 +12%\uff0c\u4e26\u56de\u5fa9\u4f19\u4f34\u6700\u5927 HP 3% \u4e00\u6b21"
    },
    "melee+movement+support": {
      "name": "\u884c\u8ecd\u8a93\u8a00",
      "description": "\u8fd1\u6230\u547d\u4e2d\u5f8c\u6709\u6548\u65bd\u653e\u6cbb\u7642\uff0f\u589e\u76ca\uff0c\u81ea\u5df1\u53d6\u5f97\u79fb\u901f +20%\uff0c\u53d7\u76ca\u968a\u53cb\u53d6\u5f97\u6cbb\u7642\u53d7\u76ca +10%"
    },
    "melee+minions+movement": {
      "name": "\u7375\u7fa4\u7a81\u9032",
      "description": "\u4e3b\u4eba\u8207\u4f19\u4f34\u5728 8 \u79d2\u5167\u547d\u4e2d\u540c\u76ee\u6a19\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u4f19\u4f34\u4e0b\u4e00\u6b21\u666e\u653b\u50b7\u5bb3 +25%"
    },
    "defense+magic+ranged": {
      "name": "\u661f\u5e55\u58c1\u58d8",
      "description": "\u9060\u653b\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\u53d6\u5f97\u8b77\u76fe\uff0c\u4e26\u4f7f\u8a72\u76ee\u6a19\u5c0d\u81ea\u5df1\u7684\u4e0b\u4e00\u6b21\u76f4\u63a5\u653b\u64ca\u50b7\u5bb3 \u221210%"
    },
    "magic+ranged+support": {
      "name": "\u661f\u8a60\u5171\u9cf4",
      "description": "\u9060\u653b\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\uff0c\u4e0b\u6b21\u6709\u6548\u6cbb\u7642\uff0f\u6578\u503c\u589e\u76ca +15%\uff1b\u5176\u53d7\u76ca\u968a\u53cb\u4e0b\u4e00\u6b21\u76f4\u63a5\u653b\u64ca\u50b7\u5bb3 +8%"
    },
    "magic+minions+ranged": {
      "name": "\u661f\u7378\u8ffd\u7375",
      "description": "\u9060\u653b\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u540c\u76ee\u6a19\u5f8c\uff0c\u4e00\u540d\u4f19\u4f34\u5354\u64ca\u4e00\u6b21\uff0c\u53d6\u4f19\u4f34\u666e\u901a\u653b\u64ca\u57fa\u790e 50%\uff0c\u4e26\u7372\u5f97\u547d\u4e2d +8"
    },
    "magic+movement+ranged": {
      "name": "\u6d41\u661f\u6e38\u4fe0",
      "description": "\u9060\u653b\u8207\u6cd5\u8853\u4ea4\u66ff\u547d\u4e2d\u5f8c\u79fb\u901f +20%\uff1b\u4e0b\u6b21\u9060\u653b\u6216\u6cd5\u8853\u76f4\u63a5\u653b\u64ca\u50b7\u5bb3 +15%"
    },
    "defense+ranged+support": {
      "name": "\u5b88\u671b\u65d7\u624b",
      "description": "\u9060\u653b\u547d\u4e2d\u5f8c\uff0c\u4e0b\u6b21\u6709\u6548\u6cbb\u7642\u540c\u6642\u7d66\u53d7\u7642\u8005\u8b77\u76fe\uff1b\u81ea\u5df1\u53d6\u5f97\u9b54\u9632 +10"
    },
    "defense+minions+ranged": {
      "name": "\u7378\u885b\u7375\u9663",
      "description": "\u9060\u653b\u547d\u4e2d\u88ab\u81ea\u5df1\u4f19\u4f34\u9396\u5b9a\u7684\u76ee\u6a19\u5f8c\uff0c\u4f19\u4f34\u7372\u5f97\u8b77\u76fe\uff1b\u4e3b\u4eba\u5c0d\u8a72\u76ee\u6a19\u9060\u653b\u50b7\u5bb3 +10%"
    },
    "defense+movement+ranged": {
      "name": "\u98a8\u7246\u7375\u624b",
      "description": "\u9060\u653b\u547d\u4e2d\u5f8c\u53d6\u5f97\u79fb\u901f +20% \u8207\u8b77\u76fe\uff1b\u8b77\u76fe\u5931\u6548\u4e0d\u984d\u5916\u91cd\u7f6e\u51b7\u537b"
    },
    "minions+ranged+support": {
      "name": "\u7267\u7375\u795d\u798f",
      "description": "\u6709\u6548\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u4e0b\u4e00\u6b21\u9060\u653b\u547d\u4e2d\u4f7f\u81ea\u5df1\u4f19\u4f34\u50b7\u5bb3 +12%\uff0c\u4e26\u56de\u5fa9\u4f19\u4f34\u6700\u5927 HP 3% \u4e00\u6b21"
    },
    "movement+ranged+support": {
      "name": "\u75be\u98a8\u865f\u4ee4",
      "description": "\u9060\u653b\u547d\u4e2d\u5f8c\u6709\u6548\u65bd\u653e\u6cbb\u7642\uff0f\u589e\u76ca\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u53d7\u76ca\u968a\u53cb\u4e0b\u4e00\u6b21\u539f\u751f\u653b\u64ca\u547d\u4e2d +8"
    },
    "minions+movement+ranged": {
      "name": "\u7fa4\u7375\u75be\u884c",
      "description": "\u4e3b\u4eba\u9060\u653b\u8207\u4f19\u4f34\u5728 8 \u79d2\u5167\u547d\u4e2d\u540c\u76ee\u6a19\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u4f19\u4f34\u5c0d\u8a72\u76ee\u6a19\u50b7\u5bb3 +12%"
    },
    "defense+magic+support": {
      "name": "\u8056\u5e55\u6cd5\u5178",
      "description": "\u653b\u64ca\u6cd5\u8853\u547d\u4e2d\u5f8c\uff0c\u4e0b\u6b21\u6709\u6548\u6cbb\u7642\u91cf +15% \u4e26\u7d66\u53d7\u7642\u8005\u8b77\u76fe\uff1b\u4e0d\u628a\u6ea2\u88dc\u91cd\u8907\u8a08\u6210\u6cbb\u7642"
    },
    "defense+magic+minions": {
      "name": "\u5951\u7d04\u8b77\u58c1",
      "description": "\u653b\u64ca\u6cd5\u8853\u547d\u4e2d\u5f8c\uff0c\u81ea\u5df1\u53ca\u4e00\u540d\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u4f19\u4f34\u53d6\u5f97\u8b77\u76fe\uff1b\u8a72\u4f19\u4f34\u9b54\u9632 +10"
    },
    "defense+magic+movement": {
      "name": "\u6d41\u5149\u8b77\u5e55",
      "description": "\u653b\u64ca\u6cd5\u8853\u547d\u4e2d\u5f8c\u53d6\u5f97\u79fb\u901f +20% \u8207\u8b77\u76fe\uff1b\u4e0d\u964d\u4f4e\u653b\u64ca\u65bd\u6cd5\u9593\u9694"
    },
    "magic+minions+support": {
      "name": "\u9748\u6f6e\u5171\u9cf4",
      "description": "\u653b\u64ca\u6cd5\u8853\u547d\u4e2d\u5f8c\u6709\u6548\u65bd\u653e\u6cbb\u7642\uff0f\u589e\u76ca\uff0c\u81ea\u5df1\u4f19\u4f34\u50b7\u5bb3 +12%\uff0c\u4e14\u4e0b\u4e00\u6b21\u53d7\u5230\u7684\u6709\u6548\u6cbb\u7642\u91cf +20%"
    },
    "magic+movement+support": {
      "name": "\u5de1\u98a8\u79b1\u8005",
      "description": "\u6709\u6548\u65bd\u653e\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff1b\u4e0b\u4e00\u6b21\u653b\u64ca\u9b54\u6cd5 MP \u6210\u672c \u221220%"
    },
    "magic+minions+movement": {
      "name": "\u661f\u9748\u75be\u884c",
      "description": "\u653b\u64ca\u6cd5\u8853\u547d\u4e2d\u4f19\u4f34\u9396\u5b9a\u76ee\u6a19\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u4e00\u540d\u4f19\u4f34\u5354\u64ca\u4e00\u6b21\uff0c\u53d6\u5176\u666e\u901a\u653b\u64ca\u57fa\u790e 40%"
    },
    "defense+minions+support": {
      "name": "\u842c\u9748\u5e87\u8b77",
      "description": "\u6709\u6548\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u81ea\u5df1\u8207\u4e00\u540d\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u4f19\u4f34\u53d6\u5f97\u8b77\u76fe\uff1b\u4f19\u4f34\u53d7\u5230\u7684\u6cbb\u7642\u91cf +10%"
    },
    "defense+movement+support": {
      "name": "\u884c\u65c5\u8056\u57df",
      "description": "\u6709\u6548\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u7576\u4e0b\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u5b58\u6d3b\u968a\u53cb\u53d6\u5f97\u8b77\u76fe"
    },
    "defense+minions+movement": {
      "name": "\u7378\u885b\u884c\u8ecd",
      "description": "\u4f19\u4f34\u547d\u4e2d\u6642\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u4e00\u540d\u8840\u91cf\u6bd4\u4f8b\u6700\u4f4e\u7684\u4f19\u4f34\u53d6\u5f97\u8b77\u76fe\uff1b\u540c\u6b21\u65bd\u653e\u6216\u591a\u4f19\u4f34\u540c\u5e40\u53ea\u89f8\u767c\u4e00\u6b21"
    },
    "minions+movement+support": {
      "name": "\u9010\u98a8\u7267\u9748",
      "description": "\u6709\u6548\u6cbb\u7642\uff0f\u589e\u76ca\u5f8c\uff0c\u81ea\u5df1\u79fb\u901f +20%\uff0c\u4f19\u4f34\u50b7\u5bb3 +10%\u3001\u6cbb\u7642\u53d7\u76ca +10%"
    }
  }
};


window.LineageTalentCatalog.nodeDescription=window.LineageGrowthCore.nodeDescription;

}catch(e){try{console.error("[pack] merged/talent-catalog.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
  'use strict';
  const G=W.LineageGrowth,C=W.LineageGrowthCore,R=W.AFK_RELIC_RUNTIME,states=new WeakMap(),events=new WeakMap(),damageEvents=new WeakSet(),allocations=new WeakMap();
  const N=n=>Number(n)||0,now=()=>N(state.ticks)/10;
  function st(p){let s=states.get(p);if(!s){s={buffs:{},cd:{},counts:{},hits:{}};states.set(p,s);}return s;}
  function allocation(p){const g=G.read(p);if(!g)return null;let a=allocations.get(g.talent);if(!a){a={nodes:new Set(g.talent.nodes),counts:{},effects:C.talentEffects(g.talent)};for(const id of g.talent.nodes){const key=id.slice(0,id.lastIndexOf('.'));a.counts[key]=(a.counts[key]||0)+1;}allocations.set(g.talent,a);}return a;}
  function count(p,d,k){const a=allocation(p);return a?a.counts[d+'.'+k]||0:0;}
  function effect(p,k){const a=allocation(p);return a?a.effects[k]||0:0;}
  function has(p,d,k,i){const a=allocation(p);return !!(a&&a.nodes.has(d+'.'+k+'.'+(i||1)));}
  function live(p){return p&&!p.dead&&!p._downed&&N(p===player?p.hp:p.curHp==null?p.hp:p.curHp)>0;}
  function hp(p){return N(p===player?p.hp:p.curHp==null?p.hp:p.curHp);}
  function maxhp(p){if(p===player||p&&p.cls)return N(p.mhp)||1;return W.AFK_RELIC_COMPANIONS?W.AFK_RELIC_COMPANIONS.maxHp(p):N(p.mhp||p.maxHp||p.hp)||1;}
  function team(){return [player].concat(GiranPartyView.combatAllies()).filter(live);}
  function companions(p){return R.api.pets(p).concat(R.api.summons(p)).filter(live);}
  function lowest(xs){return xs.slice().sort((a,b)=>hp(a)/maxhp(a)-hp(b)/maxhp(b))[0];}
  
  const fm=()=>{try{return typeof W.__afkFusionMult==='function'?Number(W.__afkFusionMult())||1:1;}catch(e){return 1;}};
  function buff(p,key,values,sec){if(!p)return;if(key==='J'){const m=fm();if(m!==1){values={...values};for(const k in values)if(typeof values[k]==='number')values[k]*=m;}}st(p).buffs[key]={...values,until:now()+sec};if(values.move||values.hit||values.mr)R.recalc(p);}
  function buffs(p){return Object.values(st(p).buffs).filter(b=>b.until>now());}
  function sum(p,k){return buffs(p).reduce((n,b)=>n+N(b[k]),0);}
  function consume(p,k,kind){let v=0;for(const b of buffs(p)){if(b[k+'Kinds']&&!b[k+'Kinds'].includes(kind))continue;v=Math.max(v,N(b[k]));if(b[k])delete b[k];}return v;}
  function cooldown(p,key,sec){const s=st(p);if(N(s.cd[key])>now())return false;s.cd[key]=now()+sec;return true;}
  function shield(p,owner,ratio){if(!live(p))return;const n=maxhp(p)*ratio*(ratio===.1?1:fm());R.api.shield(p,n,{source:'talent-'+(ratio===.1?'K':'J'),owner,cap:maxhp(p)*(ratio===.1?1:ratio*fm()),duration:6});}
  function healPet(p,n,owner){if(!live(p))return;const key=p===player?'hp':p.curHp==null?'hp':'curHp';p[key]=Math.min(maxhp(p),N(p[key])+Math.floor(n));}
  function shielded(p){return Object.values(R.state(p,'_shields')).some(s=>s.until>now()&&s.amount>0);}
  function support(p,target){
    const s=st(p);s.supportAt=now();s.supportTarget=target||p;
    if(has(p,'support','K')&&cooldown(p,'Ksupport',12))team().forEach(t=>buff(t,'Ksupport',{healingIn:.1},6));
    jEffect(p,'support',{target:target||p});
  }
  function passive(p){
    const g=G.read(p);if(!g)return;const d=p.d;
    p.mhp=Math.floor(p.mhp*(1+effect(p,'hp')/100));p.mmp=Math.floor(p.mmp*(1+effect(p,'mp')/100));
    d.meleeHit=N(d.meleeHit)+effect(p,'meleeHit')+(has(p,'melee','N3',3)?2:0)+sum(p,'hit');
    d.rangedHit=N(d.rangedHit)+effect(p,'rangedHit')+(has(p,'ranged','N3',3)?2:0)+sum(p,'hit');
    d.magicHit=N(d.magicHit)+(has(p,'magic','N3',1)?2:0)+sum(p,'hit');
    d.meleeCrit=N(d.meleeCrit)+effect(p,'meleeCrit');d.rangedCrit=N(d.rangedCrit)+effect(p,'rangedCrit');
    ['melee','ranged','magic'].forEach(k=>{d[k+'CritDmg']=N(d[k+'CritDmg'])+effect(p,k+'CritDmg')+(has(p,k,'N3',k==='magic'?3:2)?5:0);});
    d.mpR=N(d.mpR)*(1+effect(p,'mpRegen')/100);d.ac=N(d.ac)-(has(p,'defense','N3',1)?1:0);d.mr=N(d.mr)+effect(p,'mr')+sum(p,'mr');
    for(const k of ['resFire','resWater','resEarth','resWind'])d[k]=N(d[k])+effect(p,'resist');
    d.moveSpeedPct=N(d.moveSpeedPct)+sum(p,'move');
    for(const [id,b] of Object.entries(g.supportBuffs||{}))if(p.buffs&&p.buffs[id]>0){for(const [k,n] of Object.entries(b.delta||{})){if(k==='mhp'||k==='mmp')p[k]+=n*b.ratio;else d[k]=N(d[k])+n*b.ratio;}}

  }
  function direct(c){return !(typeof _royalFreeCast!=='undefined'&&_royalFreeCast)&&c.direct!==false&&!c.generated&&!c.isDot&&!c.reflection&&['normal','auto','gm'].includes(c.origin||'normal');}
  function beforeDamage(c){
    const p=c.actor,k=c.kind==='ranged'?'ranged':c.kind==='magic'?'magic':'melee';if(!direct(c))return;
    let mult=1+effect(p,k+'Direct')/100+G.pct(p,k==='magic'?'magic':'physical')/100;
    const skill=!!c.skillId||c.paid;if(skill)mult+=effect(p,k+'Skill')/100;
    if(skill&&k==='melee')mult+=sum(p,'meleeSkill');
    if(k==='ranged'&&c.main&&has(p,'ranged','K')){const s=st(p);if(s.rangedTarget!==c.target){s.rangedTarget=c.target;s.rangedCount=0;}if((N(s.rangedCount)+1)%3===0)mult+=.25;}
    for(const b of buffs(p)){if(b.requiresShield&&!shielded(p))continue;if(b.target&&b.target!==c.target)continue;if(b.outAll)mult+=b.outAll;if(b.outKind&&b.outKind.includes(k))mult+=b.out||0;}
    mult+=consume(p,'nextDamage',k);if(k==='melee')mult+=consume(p,'nextMelee');
    if(has(p,'magic','K')&&k==='magic'&&c.paid&&st(p).spellBoost)mult+=.12;
    c.damage*=mult;
  }
  function onDirect(c){
    const p=c.actor,s=st(p),k=c.kind||'melee';if(!direct(c)||!(c.actualDamage>0)||!live(p))return;
    if(s.lastDirect===c.actionId)return;s.lastDirect=c.actionId;
    s.hits[k]={at:now(),target:c.target};
    if(k==='ranged'&&c.main){if(s.rangedTarget!==c.target){s.rangedTarget=c.target;s.rangedCount=0;}s.rangedCount=N(s.rangedCount)+1;}
    if(k==='melee'&&has(p,'melee','K')){s.counts.melee=N(s.counts.melee)+1;if(s.counts.melee>=3&&cooldown(p,'Kmelee',12)){s.counts.melee=0;buff(p,'Kmelee',{meleeSkill:.12},8);}}
    if(has(p,'minions','K')&&cooldown(p,'Kminions',12)){s.hunt={target:c.target,until:now()+8};}
    jEffect(p,'hit',c);
  }
  function pair(s,a,b,same){const x=s.hits[a],y=s.hits[b];return x&&y&&Math.abs(x.at-y.at)<=8&&now()-Math.max(x.at,y.at)<.15&&(!same||x.target===y.target);}
  function jEffect(p,event,c){
    const g=G.read(p);if(!g||!g.talent.j)return;const dirs=g.talent.order,s=st(p),key=dirs.slice().sort().join('+');
    const attacks=['melee','ranged','magic'].filter(k=>dirs.includes(k)),pet=dirs.includes('minions'),sup=dirs.includes('support'),def=dirs.includes('defense'),move=dirs.includes('movement');
    const target=c.target,who=lowest(companions(p));let ready=false;
    if(attacks.length===3)ready=event==='hit'&&attacks.every(k=>s.hits[k]&&now()-s.hits[k].at<=10);
    else if(attacks.length===2)ready=event==='hit'&&pair(s,attacks[0],attacks[1],pet);
    else if(attacks.length===1){const a=attacks[0],hit=s.hits[a],recent=hit&&now()-hit.at<=8;
      if(def&&move)ready=event==='hit'&&c.kind===a;
      else if(def&&pet)ready=event==='hit'&&c.kind===a&&(a!=='ranged'||who&&st(p).petTarget===target);
      else if(def&&sup)ready=event==='hit'&&c.kind===a&&(a!=='melee'||shielded(p));
      else if(sup&&pet)ready=a==='magic'?event==='support'&&recent:event==='hit'&&c.kind===a&&now()-N(s.supportAt)<=8&&s.supportAt!=null;
      else if(sup&&move)ready=event==='support'&&(a==='magic'||recent);
      else if(pet&&move)ready=(event==='pet'||event==='hit')&&recent&&s.petTarget===hit.target&&now()-N(s.petAt)<=8&&(a!=='magic'||event==='hit');
    }else ready=event===(sup?'support':'pet');
    if(!ready||!cooldown(p,'J',attacks.length===3?20:15))return;
    if(attacks.length===3){buff(p,'J',{nextDamage:.3},20);s.hits={};return;}
    if(attacks.length===2){
      const a=attacks.join('+');
      if(def){shield(p,p,.05);if(a==='melee+ranged')buff(p,'J',{outKind:attacks,out:.1,target,requiresShield:true},6);if(a==='melee+magic')buff(p,'J',{mpKinds:attacks,mpCut:.1,requiresShield:true},6);if(a==='ranged+magic')buff(p,'J',{nextTaken:.1,from:target},6);}
      if(sup){buff(p,'J',{nextSupport:a==='melee+ranged'?.2:.15,supportHealOnly:a==='melee+ranged',afterSupport:a},15);}
      if(pet){if(a==='melee+magic')companions(p).forEach(t=>{buff(t,'J',{outAll:.15,target},6);healPet(t,maxhp(t)*.03,p);});else if(who){assist(p,who,target,.5);if(a==='ranged+magic')buff(who,'J',{hit:8},6);}}
      if(move){buff(p,'J',{move:20,...(a==='melee+ranged'?{nextHit:8,nextHitKinds:attacks}:a==='melee+magic'?{nextMp:.2,nextMpKinds:attacks}:{nextDamage:.15,nextDamageKinds:attacks})},6);}
      delete s.hits[attacks[0]];delete s.hits[attacks[1]];return;
    }
    const a=attacks[0];
    if(a&&def&&move){shield(p,p,.05);buff(p,'J',{move:20},6);}
    else if(a&&def&&pet){if(a!=='ranged')shield(p,p,.05);if(who){shield(who,p,.05);if(a==='melee')buff(who,'J',{nextDamage:.15},6);if(a==='magic')buff(who,'J',{mr:10},6);}if(a==='ranged')buff(p,'J',{outKind:['ranged'],out:.1,target},6);}
    else if(a&&def&&sup){if(a==='melee'){const t=lowest(team());shield(t,p,.05);buff(t,'J',{healingIn:.1},6);}else buff(p,'J',{healShield:true,supportHealOnly:true,nextSupport:a==='magic'?.15:0,mr:a==='ranged'?10:0},6);}
    else if(a&&sup&&pet){companions(p).forEach(t=>{buff(t,'J',{outAll:.12,nextHealing:a==='magic'?.2:0},6);if(a!=='magic')healPet(t,maxhp(t)*.03,p);});}
    else if(a&&sup&&move){buff(p,'J',{move:20,...(a==='magic'?{nextMp:.2,nextMpKinds:['magic'],attackMpOnly:true}:{})},6);if(a==='melee')buff(target,'J',{healingIn:.1},6);if(a==='ranged')buff(target,'J',{nextHit:8},6);}
    else if(a&&pet&&move){buff(p,'J',{move:20},6);if(a==='magic'&&who)assist(p,who,target,.4);else if(who)buff(who,'J',a==='melee'?{nextDamage:.25}:{outAll:.12,target},6);}
    else if(!a){if(move)buff(p,'J',{move:20},6);if(def){if(sup&&pet)shield(p,p,.05);shield(pet?who:lowest(team()),p,.05);}if(pet&&sup)companions(p).forEach(t=>buff(t,'J',{healingIn:.1,...(!def?{outAll:.1}:{})},6));}
  }
  function assist(owner,pet,target,scale){
    if(!pet||!target||target._dead||target.curHp<=0)return;
    const d=pet.form&&typeof petDerive==='function'?petDerive(pet):typeof _sumDeriveAny==='function'?_sumDeriveAny(pet,owner):pet.d||pet;
    let base=d&&d.dice?N(d.flat)+(N(d.dice)+1)/2:Array.isArray(pet.dmg)?pet.dmg[0]*(pet.dmg[1]+1)/2+N(pet.db):N(d&&d.meleeDmg)+N(pet.atk||pet.damage)||1;
    G.secondaryHit(owner,target,Math.floor(base*scale),'melee');
  }
  function beforeHeal(c){const healer=c.healer||c.caster||c.owner||player,t=c.recipient||c.actor;let mult=1+sum(t,'healingIn');if(has(t,'defense','N3',3))mult+=.04;
    const owner=W.AFK_RELIC_COMPANIONS&&W.AFK_RELIC_COMPANIONS.ownerOf(t);if(owner&&companions(owner).includes(t)&&has(owner,'minions','N3',2))mult+=.04;
    mult+=consume(t,'nextHealing');
    if(c.healSource==='spell'){mult+=effect(healer,'healing')/100+(has(healer,'support','N3',3)?.04:0)+G.pct(healer,'healing')/100;const extra=consume(healer,'nextSupport');mult+=extra;}
    c.amount*=mult;
  }
  function supportFollowup(p,t,isHeal){
    for(const b of buffs(p)){if(isHeal&&b.healShield){shield(t,p,.05);delete b.healShield;}if(b.afterSupport&&(!b.supportHealOnly||isHeal)){if(b.afterSupport==='melee+ranged')buff(t,'J-after',{outKind:['melee','ranged'],out:.06},6);else if(b.afterSupport==='melee+magic')buff(p,'J-after',{nextMelee:.15},6);else buff(t,'J-after',{nextDamage:.08},6);delete b.afterSupport;}}
  }
  function onHeal(c){if(!(c.actualHeal>0)||c.healSource!=='spell')return;const p=c.healer||c.caster||c.owner||player,t=c.recipient||c.actor;
    supportFollowup(p,t,true);
    support(p,t);
  }
  function event(name,c){
    if(!c||!c.actor||!G.read(c.actor)&&!['beforeHeal','onHeal','beforeHurt'].includes(name))return;
    let done=events.get(c);if(!done){done=new Set();events.set(c,done);}if(done.has(name))return;done.add(name);
    const p=c.actor;
    if((name==='beforeHit'||name==='beforeSkill')&&!damageEvents.has(c)){damageEvents.add(c);beforeDamage(c);}
    if(name==='directHit'){if(direct(c)&&c.actualDamage>0)st(p).hitThisAttack=true;onDirect(c);}
    if(name==='onCompanionStats'){
      c.maxHpMult*=1+effect(p,'petHp')/100;const d=c.stats||{};d.hit=N(d.hit)+effect(p,'petHit')+sum(c.companion,'hit');d.meleeHit=N(d.meleeHit)+effect(p,'petHit')+sum(c.companion,'hit');d.mr=N(d.mr)+sum(c.companion,'mr');
      if(has(p,'minions','N3',1))for(const k of ['resFire','resWater','resEarth','resWind'])d[k]=N(d[k])+5;
    }
    if(name==='onCast'&&c.success&&direct(c)){if(c.skill&&c.skill.type==='buff'&&!c.skill.summon)enhanceBuff(p,c.skillId);castFinished(p,c.skill,true,c.paidMp||0);}
    if(name==='beforeCast'){
      const sk=c.skill||{},k=sk.dmgType==='ranged'?'ranged':sk.dmgType==='phys'||sk.dmgType==='melee'?'melee':'magic';let cut=0;
      if(sk.type==='heal')cut=effect(p,'healCost')/100;
      else if(sk.type==='buff')cut=has(p,'support','N3',2)?.03:0;
      else cut=has(p,k,'N3',k==='magic'?2:1)?.03:0;
      for(const b of buffs(p)){if(b.requiresShield&&!shielded(p))continue;if(b.mpKinds&&b.mpKinds.includes(k))cut+=b.mpCut;}
      for(const b of buffs(p))if(b.nextMp&&(!b.nextMpKinds||b.nextMpKinds.includes(k))&&(!b.attackMpOnly||sk.type==='atk'))cut+=b.nextMp;
      c.mpCost*=Math.max(0,1-cut);
    }
    if(name==='beforeHurt'){
      if(c.main&&c.kind!=='magic'&&c.kind!=='dot')c.damage*=1-effect(p,'normalReduction')/100;
      const owner=W.AFK_RELIC_COMPANIONS&&W.AFK_RELIC_COMPANIONS.ownerOf(p);if(owner&&companions(owner).includes(p)){if(c.single===false||c.singleTarget===false)c.damage*=1-effect(owner,'petAreaReduction')/100;if(c.main&&c.kind!=='magic'&&has(owner,'minions','N3',3))c.damage*=.98;}
      for(const b of buffs(p))if(b.nextTaken&&b.from===c.attacker&&c.direct!==false&&c.kind!=='dot'){c.damage*=1-b.nextTaken;delete b.nextTaken;}
    }
    if(name==='afterHurt'&&live(p)&&has(p,'defense','K')&&hp(p)<maxhp(p)*.4&&cooldown(p,'Kdefense',30))shield(p,p,.1);
    if(name==='beforeHeal')beforeHeal(c);if(name==='onHeal')onHeal(c);
    if(name==='petHit'){
      if(c._module==='weapon'){let mult=1+effect(p,'petDamage')/100+G.pct(p,'companions')/100;const h=st(p).hunt;if(h&&h.until>now()&&h.target===c.target)mult+=.1;const pet=c.companion||c.pet;if(pet){for(const b of buffs(pet))if(!b.target||b.target===c.target)mult+=N(b.outAll);mult+=consume(pet,'nextDamage');}c.damage*=mult;}
      else if(c.actualDamage>0){st(p).petTarget=c.target;st(p).petAt=now();jEffect(p,'pet',c);}
    }
  }
  function killed(p,m){const g=G.read(p);if(!g)return;const s=st(p),mov=C.movement(g);if(mov.killSpeed)buff(p,'N2move',{move:mov.killSpeed},3);if(mov.core){s.counts.kills=N(s.counts.kills)+1;if(s.counts.kills>=3&&cooldown(p,'Kmovement',12)){s.counts.kills=0;buff(p,'Kmovement',{move:15},6);}}}
  function castFinished(p,sk,ok,paid){if(!ok||!sk)return;const k=sk.dmgType==='ranged'?'ranged':['phys','melee'].includes(sk.dmgType)?'melee':'magic';for(const b of buffs(p))if(b.nextMp&&(!b.nextMpKinds||b.nextMpKinds.includes(k))&&(!b.attackMpOnly||sk.type==='atk'))delete b.nextMp;if(sk.type==='buff'&&!sk.summon)support(p,p);if(paid>0&&sk.type==='atk'&&(!sk.dmgType||sk.dmgType==='magic')&&has(p,'magic','K')){const s=st(p);if(s.spellBoost)s.spellBoost=false;else{s.counts.spells=N(s.counts.spells)+1;if(s.counts.spells>=3){s.counts.spells=0;s.spellBoost=true;}}}}
  function beforeAttack(p){const s=st(p);if(s.hitThisAttack===false){s.rangedCount=0;s.rangedTarget=null;}s.hitThisAttack=false;}
  function tick(){for(const p of team().concat(companions(player))){let recalc=false;const s=st(p);for(const [k,b] of Object.entries(s.buffs))if(b.until<=now()){if(b.move||b.hit||b.mr)recalc=true;delete s.buffs[k];}if(recalc)R.recalc(p);}}
  function enhanceBuff(p,id){
    const g=G.read(p),dur=p.buffs&&p.buffs[id];if(!g||!dur)return;
    p.buffs[id]=dur*(1+effect(p,'buffDuration')/100);
    let extra=0;for(const b of buffs(p))if(!b.supportHealOnly&&b.nextSupport){extra=Math.max(extra,b.nextSupport);delete b.nextSupport;}const ratio=effect(p,'buffPower')/100+extra;if(!ratio){supportFollowup(p,p,false);return;}
    g.supportBuffs=g.supportBuffs||{};delete g.supportBuffs[id];
    const keys=['str','dex','con','int','wis','cha','ac','mr','meleeDmg','rangedDmg','magicDmg','meleeHit','rangedHit','magicHit','meleeCrit','rangedCrit','magicCrit','hpR','mpR','dr','er','resFire','resWater','resEarth','resWind','moveSpeedPct'];
    const health={hp:p.hp,mp:p.mp},left=p.buffs[id];p.buffs[id]=0;R.recalc(p);const base={...p.d,mhp:p.mhp,mmp:p.mmp};p.buffs[id]=left;R.recalc(p);const after={...p.d,mhp:p.mhp,mmp:p.mmp},delta={};
    for(const k of keys.concat(['mhp','mmp'])){const n=N(after[k])-N(base[k]);if(n&&(k==='ac'?n<0:n>0))delta[k]=n;}
    g.supportBuffs[id]={ratio,delta};R.recalc(p);p.hp=Math.min(health.hp,p.mhp);p.mp=Math.min(health.mp,p.mmp);supportFollowup(p,p,false);
  }
  W.LineageTalents={hitBonus:function(p,k,probe){const a=R.action();if(probe||a&&!['normal','auto','gm'].includes(a.origin))return 0;return consume(p,'nextHit',k);},event,passive,killed,castFinished,count,has,states:st,companions,support,shield,assist,buffs,beforeAttack,tick,reset:function(p){states.delete(p);for(const x of companions(p)){states.delete(x);}for(const x of team()){const b=R.state(x,'_shields');for(const k of Object.keys(b))if(k.startsWith('talent-'))delete b[k];}}};

})(window);

}catch(e){try{console.error("[pack] merged/talents.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
  'use strict';
  const G=W.LineageGrowth,C=W.LineageGrowthCore,MAP='growth_mushroom',MOB='growth_mushroom_1000';
  const N=n=>Number(n)||0;
  let lease=0,leaseOwner=null,leaseDay=null,advancing=false,lastCheckpoint=0,seen=new WeakSet();
  
  const riftOK=()=>{try{const p=(typeof player!=='undefined'?player:null),R=W.__afkDimRift;return !!(p&&R&&typeof R.canOpen==='function'&&!R.canOpen(p));}catch(e){return false;}};
  DB.mobs[MOB]={...DB.mobs.nm_002};Object.defineProperty(DB.mobs[MOB],'exp',{enumerable:true,configurable:true,get:()=>riftOK()?1700000:850000,set:()=>{}});DB.maps[MAP]=[MOB];
  W.__afkNoOfflineMaps=(W.__afkNoOfflineMaps||[]).concat(MAP);
  if(typeof SANCTUARY_MAP_NAMES!=='undefined')SANCTUARY_MAP_NAMES[MAP]='\u9650\u6642\u8611\u83c7\u79d8\u5883';
  if(typeof SPECIAL_AREA_BG!=='undefined')SPECIAL_AREA_BG[MAP]='assets/area/1920x1080/\u65b0\u5175\u4fee\u7df4\u5834.jpg';
  function key(){if(!player.enSeed)throw Error('\u89d2\u8272\u8b58\u5225\u8cc7\u6599\u672a\u5c31\u7dd2\uff0c\u8acb\u5148\u5b58\u6a94');return 'lineage_mushroom_quota_'+String(player.enSeed);}
  function quota(){const g=G.read(player);if(!g)throw Error('\u6210\u9577\u8cc7\u6599\u7570\u5e38');const disk=localStorage.getItem(key()),q=C.quota(disk?JSON.parse(disk):null,Date.now()),own=C.quota(g.mushroom,Date.now());q.used=Math.max(q.used,own.used);return q;}
  function remaining(){return Math.max(0,1800000-quota().used+(leaseOwner===player&&leaseDay===C.dayKey(Date.now())?lease:0));}
  
  const mercs=()=>(player.allies||[]).filter(a=>a&&a.enSeed&&String(a.enSeed)!==String(player.enSeed));
  const mKey=a=>'lineage_mushroom_quota_'+String(a.enSeed);
  const mQuota=a=>{let d=null;try{d=JSON.parse(localStorage.getItem(mKey(a))||'null');}catch{}try{return C.quota(d,Date.now());}catch{return {day:C.dayKey(Date.now()),used:0};}};
  const mDone=()=>mercs().filter(a=>mQuota(a).used>=1800000);
  function chargeMercs(n){for(const a of mercs()){const q=mQuota(a);q.used=Math.min(1800000,q.used+n);try{localStorage.setItem(mKey(a),JSON.stringify(q));}catch{}}}
  function reserve(){
    if(leaseOwner!==player||leaseDay!==C.dayKey(Date.now())){lease=0;leaseOwner=player;leaseDay=C.dayKey(Date.now());}if(lease>0)return true;
    const q=quota();if(q.used>=1800000)return false;if(mDone().length)return false;const n=Math.min(1000,1800000-q.used);q.used+=n;
    const raw=JSON.stringify(q);localStorage.setItem(key(),raw);if(localStorage.getItem(key())!==raw)throw Error('\u526f\u672c\u6642\u9593\u7121\u6cd5\u4fdd\u5b58');
    G.read(player).mushroom=q;lease=n;chargeMercs(n);return true;
  }
  function town(){state.antharas=0;state._afkDragon=null;setMapSelectors('town_talking');changeMap(true);}
  function enterMushroom(){if(player.dead)throw Error('\u8acb\u5148\u5fa9\u6d3b');if(!remaining())throw Error('\u4eca\u5929\u7684 30 \u5206\u9418\u5df2\u7528\u5b8c');if(state.antharas||state.riftRun)throw Error('\u8acb\u5148\u96e2\u958b\u76ee\u524d\u526f\u672c');
    {const d=mDone();if(d.length)throw Error('\u50ad\u5175\u300c'+d.map(a=>a.name||'?').join('\u3001')+'\u300d\u4eca\u5929\u7684\u8611\u83c7\u79d8\u5883\u6642\u9593\u5df2\u7d93\u7528\u5b8c\uff08\u7576\u4e3b\u89d2\u6216\u7576\u50ad\u5175\u9032\u53bb\u904e\u90fd\u7b97\uff09\uff0c\u8acb\u5148\u8b93\u4ed6\u96e2\u968a');}
    const before={lease,leaseOwner,leaseDay};try{G.transaction('\u9032\u5165\u8611\u83c7\u79d8\u5883',()=>{if(!reserve())throw Error('\u4eca\u65e5\u6642\u9593\u5df2\u7528\u5b8c');enterOblivionMap(MAP);if(mapState.current!==MAP)throw Error('\u7121\u6cd5\u9032\u5165\u526f\u672c');});}catch(e){lease=before.lease;leaseOwner=before.leaseOwner;leaseDay=before.leaseDay;throw e;}
  }
  const bosses={antharas:'ant_antharas_s7',fafurion:'cr_fafurion_d7',valakas:'cr_valakas_d7',lindvior:'cr_lindvior_d7',hardin:'afk_hd_hardin',halpas:'afk_hp_halpas'};
  const names={antharas:'\u5b89\u5854\u745e\u65af',fafurion:'\u6cd5\u5229\u6602',valakas:'\u5df4\u62c9\u5361\u65af',lindvior:'\u6797\u5fb7\u62dc\u723e',hardin:'\u54c8\u6c40\u7684\u6642\u7a7a',halpas:'\u95c7\u9f8d\u7684\u4f4e\u8a9e'};
  function special(id){
    const [type,mode,key]=id.split(':'),g=W.__afkGuardRing,z=W.__afkZodiac;
    if(type==='gr'&&g?.KN[key]&&['dream','rift'].includes(mode))return{map:g.mapOf(key),api:g,check:()=>g.canEnter(key,mode)||'',enter:()=>g.enter(key,mode),clears:()=>N(player.afkGuard?.clears?.[key]),matches:q=>q?.k===key&&q.mode===mode};
    const nz=W.__afkNewZones;
    if(type==='nz'&&nz?.SBY[key]&&['dream','rift'].includes(mode)){const x=nz.exped;return{map:nz.SBY[key].map,api:{growthCheckpoint:x.growthCheckpoint,growthRestore:x.growthRestore,run:x.run},check:()=>x.check(key,mode)||'',enter:()=>x.enter(key),clears:()=>x.clears(key),matches:q=>q?.id===key};}
    if(type==='zd'&&z?.H.some(h=>h.k===mode))return{map:z.MAP,api:z,check:()=>z.canEnter(player)||(!z.today().some(h=>h.k===mode)?'\u4eca\u5929\u672a\u958b\u653e\u9019\u4e00\u5bae':''),enter:()=>z.enter(mode),clears:()=>N(player.afkZodiac?.clears?.[mode]),matches:q=>q?.k===mode};
    return null;
  }
  function activityTransaction(label,fn){
    const native=[W.__afkGuardRing,W.__afkZodiac,W.__afkNewZones&&W.__afkNewZones.exped].filter(Boolean).map(api=>[api,api.growthCheckpoint()]);
    try{return G.transaction(label,fn);}catch(e){for(const [api,q] of native){try{api.growthRestore(q);}catch{api.growthRestore(null);}}throw e;}
  }
  function rows(){
    const base=Object.keys(bosses).map(id=>({id,name:names[id],points:true,kind:'dream',fee:'\u539f\u751f\u5165\u5834\u689d\u4ef6'})).concat((W.__afkRiftDg?W.__afkRiftDg.D:[]).filter(d=>!d.endless).flatMap(d=>(d.pick?d.pick.map(pk=>[':'+pk[0],'\u30fb'+pk[1]]):[['','']]).map(([ks,ns])=>({id:'rd:'+d.id+ks,name:d.n+ns,points:false,kind:d.noRift?'dream':'rift',fee:(d.fee.blood||0)+' \u8840\u9f8d\u947d'+(d.fee.items||[]).map(x=>'\u3001'+(DB.items[x[0]]||{}).n+' ×'+x[1]).join('')}))));   
    const g=W.__afkGuardRing,z=W.__afkZodiac;
    if(g)for(const kind of ['dream','rift'])for(const key of g.KEYS)base.push({id:'gr:'+kind+':'+key,name:'\u5b88\u8b77\u8005\u4e4b\u6212\u30fb'+g.DGK[key].map,points:false,kind,fee:'\u5b8c\u6210\u9a0e\u58eb\u5287\u60c5\uff1b\u6bcf\u65e5 '+g.DG.daily[kind]+' \u6b21\uff0c\u4ed8\u4e00\u6b21\u8cbb\u7528\u6253\u5b8c\u4eca\u5929\u5269\u4e0b\u7684\u6b21\u6578'});
    const nz=W.__afkNewZones;   
    if(nz&&nz.exped)for(const kind of ['dream','rift'])for(const d of nz.SOLO)base.push({id:'nz:'+kind+':'+d.id,name:'\u55ae\u4eba\u526f\u672c\u30fb'+d.n+(d.pick?'\uff08\u6253'+d.pick[0][1]+'\uff09':''),points:false,kind,fee:'\u6bcf\u5929\u4e00\u6b21\uff1b\u5165\u5834\u8cbb '+(kind==='rift'?'500 \u8840\u9f8d\u947d':'1,000 \u9f8d\u947d')+'\u53e6\u4ed8\uff1b\u8981\u5728'+((DB.towns[d.town]||{}).n||'\u6751\u838a')+'\u51fa\u767c\uff08\u6703\u81ea\u52d5\u79fb\u904e\u53bb\uff09'});
    if(z)for(const h of z.H)base.push({id:'zd:'+h.k,name:'\u9ec3\u9053\u5341\u4e8c\u5bae\u30fb'+h.n,points:false,kind:'dream',fee:'\u4e8c\u8f49\u5f8c\uff1b\u6bcf\u65e5\u958b\u653e\u4e09\u5bae\uff0c\u9078\u4e00\u5bae\u6311\u6230\u4e00\u6b21'});
    return base;
  }
  function round(){const g=G.read(player);return g&&g.expedition;}
  function quote(ids){
    const allowed=new Set(rows().map(x=>x.id));ids=[...new Set(ids)].filter(id=>allowed.has(id));
    if(!ids.length)throw Error('\u8acb\u9078\u64c7\u526f\u672c');
    if(ids.filter(id=>id.startsWith('zd:')).length>1)throw Error('\u9ec3\u9053\u5341\u4e8c\u5bae\u6bcf\u65e5\u4e09\u9078\u4e00\uff0c\u4e00\u8f2a\u53ea\u80fd\u9078\u64c7\u4e00\u5bae');
    const rift=ids.filter(id=>rows().some(x=>x.id===id&&x.kind==='rift')).length;
    if(rift&&rift!==ids.length)throw Error('\u4e00\u822c\u5922\u57df\u93e1\u8207\u6b21\u5143\u88c2\u7e2b\u8acb\u5206\u6210\u5169\u8f2a\uff0c\u5404\u4ed8\u5c0d\u61c9\u8cbb\u7528');
    return rift?{kind:'rift',currency:'blood',amount:1000,label:'1,000 \u8840\u9f8d\u947d'}:{kind:'dream',currency:'diamond',amount:10000,label:'10,000 \u9f8d\u947d'};
  }
  function paidRound(r){
    if(!r||!Array.isArray(r.queue)||!r.queue.length)return false;
    
    if(!r.payment)return r.v===1&&r.paid===10000;
    try{const q=quote(r.queue);return r.paid===q.amount&&r.payment.amount===q.amount&&r.payment.currency===q.currency&&r.payment.kind===q.kind;}catch(e){return false;}
  }
  function why(id){
    if(player.dead)return '\u8acb\u5148\u5fa9\u6d3b';
    const native=special(id);if(native)return native.check();
    if(!player.sherineDream||!player.sherineMad)return '\u9700\u8981\u958b\u555f\u5922\u57df\u93e1\u6a21\u5f0f';
    if(bosses[id]&&W.__afkExpedition?.store(player).got[bosses[id]]){return '\u2713 \u4eca\u5929\u5df2\u6253\u5b8c\uff08\u9060\u5f81\u9ede\u6578\u5df2\u62ff\uff09';}
    if(id==='hardin')return W.__afkHardin.canEnter()||'';
    if(id==='halpas')return W.__afkHalpas.canEnter('halpas')||'';
    if(id.startsWith('rd:')){const [did,pk]=rdParts(id),d=W.__afkRiftDg.BYID[did];return d?W.__afkRiftDg.canEnter(d,pk)||'':'\u672a\u77e5\u526f\u672c';}
    if(!bosses[id])return '\u672a\u77e5\u526f\u672c';
    const used=id==='antharas'?antharasPartyUsedToday():W.__afkCorrupt.withCtx(id,()=>antharasPartyUsedToday());
    return used.length?'\u968a\u4f0d\u6210\u54e1\u4eca\u5929\u5df2\u901a\u95dc\u6b64\u9f8d\u5de2':'';
  }
  
  
  function rdParts(id){const s=String(id).slice(3),i=s.indexOf(':');return i<0?[s,undefined]:[s.slice(0,i),s.slice(i+1)];}
  function prep(id){{const m=/^nz:\w+:(\w+)$/.exec(String(id)),d=m&&W.__afkNewZones&&W.__afkNewZones.SBY[m[1]];if(d&&/^town_/.test(mapState.current||'')&&mapState.current!==d.town){try{setMapSelectors(d.town);changeMap(true);}catch(e){}}}const D=W.__afkRiftDg,leftRd=D&&mapState.current===D.MAP&&!D.run();if(String(id).startsWith('rd:')&&(leftRd||/^town_/.test(mapState.current||'')&&mapState.current!=='town_sherine')){try{setMapSelectors('town_sherine');changeMap(true);}catch(e){}}else if(leftRd){try{setMapSelectors('town_sherine');changeMap(true);}catch(e){}}}
  function enter(id){
    prep(id);const err=why(id);if(err)throw Error(err);const old=mapState.current,native=special(id),r=round();r.itemAt=Date.now();
    if(native){r.clearBefore=native.clears();native.enter();}
    else if(id==='antharas')antharasEnter();else if(id==='hardin')W.__afkHardin.enter();else if(id==='halpas')W.__afkHalpas.enter('halpas');else if(id.startsWith('rd:')){const [did,pk]=rdParts(id);W.__afkRiftDg.enter(did,pk);}else afkCorruptEnter(id);
    if(mapState.current===old)throw Error('\u672a\u6210\u529f\u9032\u5165 '+(names[id]||id));
    r.map=mapState.current;r.maps=id==='antharas'?['antharas_nest_1','antharas_nest_2','antharas_nest_3','antharas_lair']:W.__afkCorrupt.areasOf[id]||[mapState.current];r.status='running';r.reason='';state.running=true;
    checkpoint();
  }
  function start(ids,choice){
    if(round()&&!['done','cancelled'].includes(round().status))throw Error('\u8acb\u7e7c\u7e8c\u6216\u7d50\u675f\u5df2\u4ed8\u6b3e\u7684\u9019\u8f2a\u9060\u5f81');
    const allowed=new Set(rows().map(x=>x.id));ids=[...new Set(ids)].filter(id=>allowed.has(id));if(!ids.length)throw Error('\u8acb\u9078\u64c7\u526f\u672c');
    const payment=quote(ids);ids.sort((a,b)=>Number(!bosses[a])-Number(!bosses[b]));
    
    ids=ids.flatMap(id=>{const m=/^gr:(dream|rift):/.exec(id),g=W.__afkGuardRing;return m&&g?Array(Math.max(1,N(g.DG.daily[m[1]]))).fill(id):[id];});
    if(!/^town_/.test(mapState.current||''))throw Error('\u8acb\u5148\u56de\u6751\u518d\u958b\u59cb\u9060\u5f81');
    const here0=mapState.current;prep(ids[0]);const err=why(ids[0]);if(err){if(mapState.current!==here0){try{setMapSelectors(here0);changeMap(true);}catch(e){}}throw Error(err);}
    if((payment.currency==='blood'?G.blood():pandoraGetSharedDiamonds())<payment.amount)throw Error('\u9918\u984d\u4e0d\u8db3\uff0c\u9700\u8981 '+payment.label+'\uff08\u526f\u672c\u9580\u7968\u53e6\u8a08\uff09');
    return activityTransaction('\u555f\u52d5\u81ea\u52d5\u9060\u5f81',()=>{
      G.read(player).expedition={v:2,id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),queue:ids,index:0,status:'starting',paid:payment.amount,payment,choice:choice==='stop'?'stop':'ritual',completed:[],created:Date.now()};
      if(payment.currency==='blood')G.spendBlood(payment.amount);else{const pay=pandoraAdjustSharedDiamonds(-payment.amount);if(!pay||!pay.ok)throw Error('\u9f8d\u947d\u6263\u6b3e\u5931\u6557');}enter(ids[0]);
    });
  }
  function checkpoint(){const r=round();if(!r||r.status!=='running')return;const id=r.queue[r.index],rd=id.startsWith('rd:')?W.__afkRiftDg.growthCheckpoint():null,native=special(id)?.api.growthCheckpoint();
    
    if((rd||native)&&typeof normalizeFacingRefsForSave==='function')normalizeFacingRefsForSave();
    r.checkpoint={map:mapState.current,ticks:state.ticks,antharas:state.antharas,dragon:state._afkDragon,hardin:id==='hardin'?C.copy(W.__afkHardin.run()):null,halpas:id==='halpas'?C.copy(W.__afkHalpas.run()):null,rd,native:native||null,battlefield:rd||native?C.copy(mapState):null};}
  function pause(reason,failed=false){const r=round();if(r&&r.status==='running'){if(failed)r.checkpoint=null;else checkpoint();r.status='paused';r.reason=reason;state.running=false;saveGame();}}
  function resume(){const r=round();if(!paidRound(r)||r.status!=='paused')throw Error('\u6c92\u6709\u53ef\u7e7c\u7e8c\u7684\u5df2\u4ed8\u6b3e\u9060\u5f81');if(player.dead)throw Error('\u8acb\u5148\u5fa9\u6d3b');
    const cp=r.checkpoint,id=r.queue[r.index],native=special(id);
    return activityTransaction('\u7e7c\u7e8c\u5df2\u4ed8\u6b3e\u9060\u5f81',()=>{
      if(native&&native.clears()>r.clearBefore){r.status='running';finishJob();return;}
      if(native&&cp?.native&&cp.battlefield&&cp.map===native.map&&cp.battlefield.current===native.map&&native.matches(cp.native)){
        Object.keys(mapState).forEach(k=>{if(!(k in cp.battlefield))delete mapState[k];});Object.assign(mapState,C.copy(cp.battlefield));native.api.growthRestore(cp.native);
        state.antharas=cp.antharas;state._afkDragon=cp.dragon;r.status='running';r.reason='';state.running=true;syncMapSelectors();applyAreaBackground();renderMobs();return;
      }
      if(!native&&cp&&(mapState.current===cp.map||cp.rd&&cp.battlefield&&cp.map===W.__afkRiftDg.MAP&&cp.battlefield.current===cp.map&&cp.rd.id===rdParts(id)[0])){
        if(mapState.current!==cp.map){Object.keys(mapState).forEach(k=>{if(!(k in cp.battlefield))delete mapState[k];});Object.assign(mapState,C.copy(cp.battlefield));syncMapSelectors();applyAreaBackground();renderMobs();}
        state.antharas=cp.antharas;state._afkDragon=cp.dragon;
        if(cp.hardin)W.__afkHardin.growthRestore(cp.hardin);if(cp.halpas)W.__afkHalpas.growthRestore(cp.halpas);if(cp.rd)W.__afkRiftDg.growthRestore(cp.rd);
        r.status='running';r.reason='';state.running=true;
      }else if(!native&&!String(id).startsWith('rd:')&&(r.maps||[]).includes(mapState.current)&&(state.antharas=0,state._afkDragon=null,W.__afkCorrupt?.resumeHere?.())){
        
        r.status='running';r.reason='';state.running=true;checkpoint();
      }else{state.antharas=0;state._afkDragon=null;enter(id);}
    });
  }
  function cancel(){const r=round();if(r)G.transaction('\u7d50\u675f\u672c\u8f2a\u9060\u5f81',()=>{r.status='cancelled';r.reason='\u73a9\u5bb6\u7d50\u675f\u672c\u8f2a\uff0c\u4e0d\u81ea\u52d5\u518d\u6263\u6b3e';});}
  
  
  function saved(){const ok=saveGame();if(ok===true)return true;return typeof catchupActive==='function'&&catchupActive()&&typeof _ffSavePending!=='undefined'&&_ffSavePending===true;}
  function finishJob(){const r=round();if(!r||r.status!=='running')return;r.completed.push(r.queue[r.index]);r.index++;r.checkpoint=null;
    if(r.index>=r.queue.length){r.status='done';r.reason='\u672c\u8f2a\u5b8c\u6210';saveGame();return;}
    r.status='between';if(!saved()){r.status='paused';r.reason='\u901a\u95dc\u7d00\u9304\u5c1a\u672a\u4fdd\u5b58\uff0c\u5df2\u505c\u6b62\u81ea\u52d5\u5207\u63db\uff1b\u8acb\u5148\u4fdd\u5b58\u518d\u7e7c\u7e8c';state.running=false;return;}scheduleNext(r.id);
  }
  
  function skipUsed(r){while(r.index<r.queue.length){const q=r.queue[r.index],n=special(q);if(!n||!/^gr:/.test(q))break;let w='';try{w=n.check();}catch(e){w='';}if(!/\u7528\u5b8c/.test(w))break;(r.skipped=r.skipped||[]).push(r.index);r.completed.push(q);r.index++;}if(r.index>=r.queue.length){r.status='done';r.reason='\u672c\u8f2a\u5b8c\u6210';saveGame();return true;}return false;}
  function scheduleNext(id){setTimeout(()=>{const r=round();if(!r||r.id!==id||r.status!=='between')return;if(skipUsed(r))return;try{state.antharas=0;state._afkDragon=null;activityTransaction('\u9032\u5165\u9060\u5f81\u4e0b\u4e00\u9805',()=>enter(r.queue[r.index]));}catch(e){const current=round();current.status='paused';current.reason=e.message;saveGame();}},1800);}
  
  function rdCleared(id,q){if(!String(id).startsWith('rd:')||!W.__afkRiftDg)return false;const [did,pk]=rdParts(id),d=W.__afkRiftDg.BYID[did];return W.__afkRiftDg.store().clear[did+(d&&d.pickChain&&pk?pk:pk?'@'+pk:'')]>=(q.itemAt||q.created);}
  function checkRound(){const r=round();if(!r)return;if(r.status==='running'){
    if(rdCleared(r.queue[r.index],r)){finishJob();return;}   
    const native=special(r.queue[r.index]);if(native&&native.clears()>r.clearBefore){finishJob();return;}
    if(player.dead||player.hp<=0){pause('\u968a\u4f0d\u6230\u6557\uff0c\u5fa9\u6d3b\u5f8c\u91cd\u65b0\u9032\u5834\u4ecd\u53d7\u6bcf\u65e5\u6b21\u6578\u9650\u5236',!!native);return;}
    if(!(r.maps||[r.map]).includes(mapState.current)){pause('\u5df2\u96e2\u958b\u526f\u672c\uff0c\u7e7c\u7e8c\u6642\u91cd\u65b0\u9032\u5834',!!native);return;}
    if(native&&!native.api.run()){pause('\u8a66\u7149\u5df2\u7d50\u675f\u6216\u5931\u6557\uff0c\u91cd\u65b0\u9032\u5834\u4ecd\u53d7\u6bcf\u65e5\u6b21\u6578\u9650\u5236',true);return;}
    if(r.queue[r.index]==='hardin'){const h=W.__afkHardin.run();if(h&&h.stage==='choice')W.__afkHardin.choose(r.choice);}
    if(r.checkpoint&&r.checkpoint.map!==mapState.current&&(r.maps||[]).includes(mapState.current)){checkpoint();lastCheckpoint=state.ticks;}   
    if(state.ticks-lastCheckpoint>=300){checkpoint();if(!saved()){pause('\u5b58\u6a94\u5931\u6557\uff0c\u5df2\u66ab\u505c\u9060\u5f81');state.running=false;}lastCheckpoint=state.ticks;}
  }}
  function shortcut(before){
    if(advancing||!C.movement(G.read(player)).shortcut||Math.random()>=.05)return;
    const D=W.__afkRiftDg,r=D&&D.run();if(!r||mapState.current!==D.MAP||!D.growthCanShortcut(before))return;
    advancing=true;try{if(D.growthShortcut(before))logSys('\u767c\u73fe\u6377\u5f91\uff0c\u524d\u5f80\u4e0b\u4e00\u5c64');}finally{advancing=false;}
  }
  const oKill=W.killMob;W.killMob=function(i){const m=mapState.mobs[i],d=W.__afkRiftDg&&W.__afkRiftDg.run(),before=d?{id:d.id,si:d.si,wave:d.wave}:null;
    const r=oKill.apply(this,arguments);if(m&&m._dead&&!seen.has(m)){seen.add(m);W.LineageTalents.killed(player,m);const q=round();if(q&&q.status==='running'){
      const id=q.queue[q.index],boss=bosses[id];if(boss&&(m.mobId===boss||m.n===(DB.mobs[boss]||{}).n))finishJob();
      else if(rdCleared(id,q))finishJob();   
      else {const native=special(id);if(native&&native.clears()>q.clearBefore)finishJob();}
    }if(before&&G.read(player))shortcut(before);}return r;
  };
  const oSpawn=W.spawnMob;W.spawnMob=function(i){if(mapState.current!==MAP)return oSpawn.apply(this,arguments);if(i>4||player.dead)return;
    if(mapState.mobs[i]&&!mapState.mobs[i]._dead&&mapState.mobs[i].curHp>0)return;
    const base=DB.mobs[MOB];mapState.mobs[i]={...base,mobId:MOB,curHp:base.hp,uid:uid(),_born:++_mobBornSeq,_bornMs:Date.now(),_magCd:{},justHit:false,st:newMobStatus()};
  };
  const oTick=W.tick;W.tick=function(){const inMushroom=mapState.current===MAP,t=state.ticks;
    if(inMushroom&&!player.dead&&state.running){try{if(!reserve()){town();logSys(mDone().length?'\u968a\u4f0d\u88e1\u6709\u50ad\u5175\u4eca\u5929\u7684\u8611\u83c7\u79d8\u5883\u6642\u9593\u7528\u5b8c\u4e86\uff0c\u56de\u5230\u6751\u838a\u3002':'\u4eca\u65e5\u8611\u83c7\u79d8\u5883\u6642\u9593\u5df2\u7528\u5b8c\u3002');return;}}catch(e){state.running=false;logSys(e.message);return;}}
    const r=oTick.apply(this,arguments);if(inMushroom&&state.ticks>t)lease=Math.max(0,lease-(state.ticks-t)*100);
    if(player.dead&&round()?.status==='running')checkRound();
    if(state.ticks>t&&state.ticks%10===0){checkRound();W.LineageTalents.tick();if(W.LineageGrowthUI)W.LineageGrowthUI.clock();}return r;
  };
  
  
  function autoResume(id){setTimeout(()=>{try{const r=round();if(!r||r.id!==id||r.status!=='paused'||!/^\u5df2\u8b80\u53d6\u5df2\u4ed8\u6b3e\u7684\u9060\u5f81/.test(r.reason||''))return;if(player.dead)return;
    resume();logSys('<span class="text-violet-300">\ud83e\udded \u81ea\u52d5\u7e7c\u7e8c\u5df2\u4ed8\u6b3e\u7684\u9060\u5f81\u3002</span>');}catch(e){const r=round();if(r&&r.id===id&&r.status==='paused')r.reason='\u81ea\u52d5\u7e7c\u7e8c\u5931\u6557\uff1a'+e.message+'\uff08\u53ef\u4ee5\u624b\u52d5\u6309\u7e7c\u7e8c\uff09';}},4000);}
  W.LineageActivities={MAP,MOB,quota,remaining,enterMushroom,rows,round,quote,paidRound,why,start,pause,resume,cancel,checkpoint,finishJob};
  
  const loaded=new WeakSet();const oUI=W.updateUI;W.updateUI=function(){if(player&&player.cls&&!loaded.has(player)){loaded.add(player);const r=round();if(r&&['running','between','starting'].includes(r.status)){r.status='paused';r.reason='\u5df2\u8b80\u53d6\u5df2\u4ed8\u6b3e\u7684\u9060\u5f81\uff0c\u6309\u7e7c\u7e8c\u6062\u5fa9';autoResume(r.id);}}return oUI.apply(this,arguments);};
})(window);

}catch(e){try{console.error("[pack] merged/activities.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
  'use strict';
  const C=W.LineageGrowthCore,T=W.LineageTalentCatalog;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const marks={melee:['\u92d2\u5203','#cc8a73'],ranged:['\u9df9\u773c','#99ae7c'],magic:['\u661f\u706b','#9caad5'],defense:['\u58c1\u58d8','#c5b68c'],support:['\u5171\u9cf4','#c7af84'],minions:['\u9748\u5951','#b29ac3'],movement:['\u9010\u98a8','#8fb9c0']};
  const paragonMarks={fortitude:['\u5805\u97cc','#c5b68c'],mind:['\u5fc3\u667a','#9caad5'],valor:['\u6b66\u52c7','#cc8a73'],ward:['\u6291\u5492','#9caad5']};
  function icon(k){return '<span class="growth-emblem growth-emblem--'+(marks[k]||paragonMarks[k]?k:'magic')+'" aria-hidden="true"></span>';}
  const positions={A:[[230,100],[177,126],[150,177],[177,228],[230,254]],B:[[470,100],[523,126],[550,177],[523,228],[470,254]],N1:[[230,309],[177,335],[150,386],[177,437],[230,463]],N2:[[470,309],[523,335],[550,386],[523,437],[470,463]],N3:[[350,420],[350,477],[350,534]],K:[[350,606]]};
  function graph(d){const nodes=[],edges=[];for(const [s,pts]of Object.entries(positions))pts.forEach(([x,y],i)=>{const id=d+'.'+s+'.'+(i+1);nodes.push({id,s,i:i+1,x,y,cost:C.sections[s][1]});if(i)edges.push([d+'.'+s+'.'+i,id]);});
    edges.push(['origin',d+'.A.1'],['origin',d+'.B.1'],[d+'.A.5',d+'.N1.1'],[d+'.B.5',d+'.N2.1'],[d+'.N1.5',d+'.N3.1'],[d+'.N2.5',d+'.N3.1'],[d+'.N3.3',d+'.K.1']);return {nodes,edges};}
  function state(g,draft,id,rb){const [,s]=id.split('.'),cost=C.sections[s][1];return draft.nodes.includes(id)?'lit':g.unlocked&&C.canAdd(draft,id)&&C.spent(draft)+cost<=C.earned(g,rb)?'available':'locked';}
  function description(id){const [d,s,n]=id.split('.');return C.nodeDescription(id)||(s==='N3'?T.branches[d][s][Number(n)-1]:T.branches[d][s]);}
  function reason(g,draft,id,rb){if(draft.nodes.includes(id))return '\u5df2\u9ede\u4eae';if(!g.unlocked)return '\u4e00\u8f49 Lv100 \u89e3\u9396';if(!C.canAdd(draft,id))return '\u9700\u5148\u5b8c\u6210\u524d\u7f6e\u7bc0\u9ede\uff1b\u6bcf\u500b\u65b9\u5411\u5b8c\u6210 K \u5f8c\uff0c\u624d\u80fd\u9078\u4e0b\u4e00\u65b9\u5411\uff08\u6700\u591a\u4e09\u7cfb\uff09\u3002';if(C.spent(draft)+C.sections[id.split('.')[1]][1]>C.earned(g,rb))return '\u53ef\u7528\u5929\u8ce6\u9ede\u6578\u4e0d\u8db3';return '\u53ef\u9ede\u4eae · \u9ede\u64ca\u5713\u9ede\u914d\u7f6e';}
  function inspect(g,draft,id,rb){const [d,s,n]=id.split('.'),status=state(g,draft,id,rb);return '<span class="growth-eyebrow">'+C.directions[d]+' · '+(s==='K'?'\u6838\u5fc3':s+' · '+n)+'</span><div class="growth-insignia" style="--branch:'+marks[d][1]+'">'+icon(d)+'</div><h3>'+marks[d][0]+' · '+(s==='K'?'\u6838\u5fc3 K':s+' \u7bc0\u9ede '+n+(C.enhanced(id)?' · \u589e\u5f37':''))+'</h3><p class="growth-effect">'+esc(description(id))+'</p><div class="growth-detail-cost"><span>\u9ede\u4eae\u6d88\u8017</span><b>'+C.sections[s][1]+' \u9ede</b></div><p class="growth-state '+status+'">'+esc(reason(g,draft,id,rb))+'</p><div class="growth-inspect-rule">A\uff0fB \u7b2c\u4e94\u9846\u589e\u5f37<br>N1\uff0fN2 \u7b2c\u4e00\u9846\u589e\u5f37<br>A \u2192 N1 · B \u2192 N2<br>\u56db\u7d44\u5168\u6eff \u2192 N3 \u2192 K<br>\u6bcf\u7cfb 44 \u9ede · \u4e09\u7cfb\u52a0 J \u5171 135 \u9ede</div>';}
  function talent(g,draft,dir,selected,rb){const earned=C.earned(g,rb),used=C.spent(draft),cores=draft.order.filter(d=>C.complete(draft,d,'K')).length,geo=graph(dir),points=new Map(geo.nodes.map(n=>[n.id,n]));points.set('origin',{x:350,y:55});
    const colors=marks[dir],sel=selected&&selected.startsWith(dir+'.')?selected:dir+'.A.1';
    let h='<div class="growth-heading"><div><span class="growth-eyebrow">TALENT CONSTELLATION</span><h3>\u5929\u8ce6\u661f\u5716</h3></div><div class="growth-balance"><b>'+Math.max(0,earned-used)+'</b><span>\u53ef\u7528\u5929\u8ce6\u9ede<small>\u5df2\u914d\u7f6e '+used+' / '+earned+'</small></span></div><div class="growth-core-count"><b>'+cores+'<em> / 3</em></b><span>\u6838\u5fc3\u5df2\u9ede\u4eae</span></div></div>';
    h+='<div class="growth-talent-layout growth-dir--'+dir+'" style="--branch:'+colors[1]+'"><aside class="growth-paths"><p class="growth-eyebrow">\u9078\u64c7\u6210\u9577\u65b9\u5411</p>'+Object.entries(C.directions).map(([d,label])=>'<button type="button" class="growth-path '+(d===dir?'selected':'')+' '+(C.complete(draft,d,'K')?'complete':'')+'" data-growth="direction:'+d+'" aria-pressed="'+(d===dir)+'" style="--path-color:'+marks[d][1]+'"><i>'+icon(d)+'</i><span>'+label+'<small>'+marks[d][0]+'</small></span><b>'+(draft.order.includes(d)?String(draft.order.indexOf(d)+1).padStart(2,'0'):'·')+'</b></button>').join('')+'<p class="growth-path-note">\u9ede\u4eae\u4e00\u7cfb\u6838\u5fc3\u5f8c<br>\u518d\u5f9e\u5176\u9918\u65b9\u5411\u64c7\u4e00</p></aside>';
    h+='<div class="growth-star-panel"><div class="growth-star-caption"><span>'+C.directions[dir]+' · '+colors[0]+'</span><small>\u25cb \u672a\u89e3\u9396\u3000\u25c9 \u53ef\u9ede\u4eae\u3000\u25cf \u5df2\u9ede\u4eae</small></div><div class="growth-tree-scroll" tabindex="0" aria-label="\u5929\u8ce6\u661f\u5716\uff0c\u53ef\u5de6\u53f3\u6372\u52d5"><div class="growth-tree"><svg class="growth-wires" viewBox="0 0 700 670" aria-hidden="true"><defs><radialGradient id="growth-halo"><stop stop-color="'+colors[1]+'" stop-opacity=".09"/><stop offset="1" stop-color="'+colors[1]+'" stop-opacity="0"/></radialGradient></defs><circle cx="350" cy="318" r="300" fill="url(#growth-halo)"/><g class="growth-etch"><circle cx="350" cy="318" r="291"/><circle cx="350" cy="318" r="282"/><path d="M350 18v600M50 318h600M138 106l424 424M138 530l424-424"/><circle cx="350" cy="318" r="92"/></g>';
    for(const [a,b]of geo.edges){const p=points.get(a),q=points.get(b),status=state(g,draft,b,rb),lit=(a==='origin'||draft.nodes.includes(a))&&draft.nodes.includes(b);h+='<path class="growth-wire '+(lit?'lit':status==='available'?'available':'')+'" d="M'+p.x+' '+p.y+' L'+q.x+' '+q.y+'"/>';}
    h+='</svg><div class="growth-origin">'+icon(dir)+'</div>';
    for(const [s,x,y]of [['A',205,177],['B',495,177],['N1',205,386],['N2',495,386]])h+='<div class="growth-cluster-label" style="left:'+x/7+'%;top:'+y/6.7+'%"><b>'+s+'</b><span>'+C.sections[s][1]+' \u9ede\uff0f\u9846</span></div>';
    h+='<div class="growth-merge-label">N3 <span>3 \u9ede\uff0f\u9846</span></div>';
    for(const n of geo.nodes){const status=state(g,draft,n.id,rb);h+='<button type="button" data-growth="node:'+n.id+'" data-node="'+n.id+'" aria-disabled="'+(status!=='available')+'" aria-label="'+esc(C.directions[dir]+' '+n.s+' '+n.i+'\uff0c'+n.cost+' \u9ede\uff0c'+reason(g,draft,n.id,rb)+'\u3002'+description(n.id))+'" title="'+esc(description(n.id))+'" class="growth-node '+status+' '+(n.s==='K'?'keystone':n.s==='N3'||C.enhanced(n.id)?'notable':'')+' '+(sel===n.id?'inspected':'')+'" style="left:'+n.x/7+'%;top:'+n.y/6.7+'%">'+('<i class="growth-node-emblem">'+icon(dir)+'</i><span class="growth-node-rank">'+(n.s==='K'?'K':n.i)+'</span>')+'</button>';}
    h+='<span class="growth-core-label">'+colors[0]+'\u6838\u5fc3 · 5 \u9ede</span></div></div><p class="growth-tree-hint">\u6e38\u6a19\u79fb\u81f3\u5713\u9ede\u67e5\u770b\u6548\u679c\uff1b\u9ede\u64ca\u53ef\u7528\u7bc0\u9ede\u9ede\u4eae\u3002\u5c0f\u8996\u7a97\u53ef\u6a6b\u5411\u6372\u52d5\u661f\u5716\u3002</p></div>';
    h+='<aside class="growth-inspector" aria-label="\u7bc0\u9ede\u8aaa\u660e">'+inspect(g,draft,sel,rb)+'</aside></div>';
    const j=T.j[draft.order.slice().sort().join('+')],canJ=g.unlocked&&!draft.j&&cores===3&&used+3<=earned;
    h+='<div class="growth-ultimate '+(draft.j?'lit':'')+'"><div class="growth-core-slots">'+[0,1,2].map(i=>{const d=draft.order[i];return '<i class="'+(d&&C.complete(draft,d,'K')?'lit':'')+'">'+(d?icon(d):'<span>'+(i+1)+'</span>')+'</i>';}).join('')+'</div><div><span class="growth-eyebrow">\u4e09\u7cfb\u5171\u9cf4 · \u7d42\u6975 J</span><h3>'+esc(j?j.name:'\u4e09\u9846\u6838\u5fc3\uff0c\u4ea4\u7e54\u547d\u904b')+'</h3><p>'+esc(j?j.description:'\u5b8c\u6210\u4e09\u500b\u4e0d\u540c\u65b9\u5411\u7684\u6838\u5fc3\uff0c\u89e3\u9396\u5c0d\u61c9\u7684\u4e09\u7cfb\u6df7\u5408\u6548\u679c\u3002')+'</p></div><button type="button" data-growth="j" class="growth-j '+(draft.j?'lit':'')+'" '+(!canJ?'disabled':'')+' aria-label="'+(draft.j?'J \u5df2\u9ede\u4eae':'\u9ede\u4eae J\uff0c\u6d88\u8017 3 \u9ede')+'">J<small>'+(draft.j?'\u5df2\u9ede\u4eae':'3 \u9ede')+'</small></button></div>';
    h+='<div class="growth-bottom"><p class="growth-note">\u4e00\u8f49 Lv100 \u958b\u653e\u3002Lv101\u2013200 \u6bcf\u7d1a 1 \u9ede\uff0c\u4e00\u8f49\u52a0 15\u3001\u4e8c\u8f49\u52a0 20\u3002<br>\u9ede\u4e0b\u53bb\u5c31\u7acb\u523b\u751f\u6548\u4e26\u9396\u5b9a\uff0c\u4e0d\u80fd\u62ff\u6389\u3002\u8981\u91cd\u65b0\u914d\u9ede\u8acb\u6309\u300c\u6d17\u9ede\u300d\uff1a\u82b1 50,000 \u8840\u9f8d\u947d\uff0c\u76ee\u524d\u7684\u9ede\u6578\u5168\u90e8\u9000\u9084\u3002</p><div class="growth-actions"><button type="button" class="growth-primary" data-growth="wash:talent" '+(!g.unlocked?'disabled':'')+'>\u6d17\u9ede\uff0850,000 \u8840\u9f8d\u947d\uff09</button></div></div>';
    if(draft.order.includes('minions'))h+='<p class="growth-note">\u99ad\u9748\u5f37\u5316\u65e2\u6709\u53ec\u559a\u7269\u8207\u5bf5\u7269\uff0c\u4e0d\u6703\u65b0\u589e\u53ec\u559a\u8cc7\u683c\uff1b\u5354\u5f8b\u6548\u679c\u9700\u6709\u6548\u65bd\u653e\u6cbb\u7642\u6216\u589e\u76ca\u3002</p>';
    return h;
  }
  
  const PDESC={bloodline:()=>{try{return W.LineageBloodline?W.LineageBloodline.desc(W.player||(typeof player!=='undefined'?player:null)):'\u958b\u555f\u4f60\u9019\u500b\u8077\u696d\u7684\u8840\u8108\u3002';}catch(e){return '\u958b\u555f\u4f60\u9019\u500b\u8077\u696d\u7684\u8840\u8108\u3002';}},
    starInherit:'\u8981\u5148\u958b\u547d\u8108\u3002\u6295\u5165 1 \u9ede\uff1d0 \u968e\u30012 \u9ede\uff1d1 \u968e\u30013 \u9ede\uff1d2 \u968e\u30014 \u9ede\uff1d3 \u968e\u30020 \u968e\uff1a\u5bc6\u5967\u5361\u7684\u5149\u74b0\u6548\u679c ×1.2\uff1b1 \u968e\uff1a\u88dd\u8457\u7684\u592a\u967d\u795e\u51f1\u5e03\u5229\uff08\u65e5\u8f2a\u8056\u7532\u87f2 Lv100 \u5728\u8aaa\u8a71\u4e4b\u5cf6\u8389\u5a1c\u90a3\u88e1\u63db\uff09\u8b8a\u6210\u300c\u592a\u967d\u795e\u62c9\u300d\uff0c\u4e00\u822c\u653b\u64ca\u547d\u4e2d\u6642 5% \u964d\u4e0b\u706b\u7cfb\u9b54\u6cd5\uff1b2 \u968e\uff1a\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3 +15%\u3001\u51b7\u537b \u22121 \u79d2\uff08\u5927\u7d55\u3001\u9f8d\u9b54\u6cd5\u9664\u5916\uff09\uff1b3 \u968e\uff1a\u5f97\u5230\u795e\u8056\u8863\u7684\u8b8a\u8eab\u6548\u679c\uff0c\u5168\u90e8\u8b8a\u8eab\u5361\u9ede\u4eae\u3002',
    abnDur:'\u4f60\u8b93\u602a\u7269\u9677\u5165\u7684\u7570\u5e38\u72c0\u614b\uff08\u6688\u7729\u3001\u51cd\u7d50\u3001\u7de9\u901f\u7b49\uff09\u6301\u7e8c\u6642\u9593\u8b8a\u9577\u3002',abnRes:'\u4f60\u4e2d\u7570\u5e38\u72c0\u614b\u6642\uff0c\u591a\u4e00\u6b21\u9019\u500b\u6a5f\u7387\u53ef\u4ee5\u62b5\u6297\u6389\u3002',dmgAll:'\u4f60\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u3002',finalDmg2:'\u6700\u5f8c\u518d\u4e58\u4e00\u6b21\u7684\u50b7\u5bb3\u52a0\u6210\uff0c\u8ddf\u6700\u7d42\u50b7\u5bb3\u5206\u958b\u76f8\u4e58\u3002',
    minDef:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u53d7\u5230\u7684\u50b7\u5bb3\u964d\u4f4e\u3002',minDmg:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u3002',minChase:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u653b\u64ca\u5f8c\uff0c\u6709\u9019\u500b\u6a5f\u7387\u518d\u6253\u4e00\u4e0b\u540c\u6a23\u7684\u50b7\u5bb3\u3002',minRecast:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u65bd\u653e\u6280\u80fd\u6642\uff0c\u6709\u9019\u500b\u6a5f\u7387\u518d\u65bd\u653e\u4e00\u6b21\u3002',minFinalDef:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u6700\u5f8c\u518d\u4e58\u4e00\u6b21\u7684\u6e1b\u50b7\u3002',
    dmgTaken:'\u4f60\u53d7\u5230\u7684\u50b7\u5bb3\u964d\u4f4e\u3002',antiCrit:'\u6575\u4eba\u5c0d\u4f60\u7684\u7206\u64ca\u7387\u964d\u4f4e\u9019\u9ebc\u591a\u767e\u5206\u9ede\u3002',heavyDef:'\u6575\u4eba\u5c0d\u4f60\u91cd\u64ca\u6642\uff0c\u591a\u51fa\u4f86\u7684\u90a3\u90e8\u5206\u50b7\u5bb3\u964d\u4f4e\u3002',critDef:'\u6575\u4eba\u5c0d\u4f60\u7206\u64ca\u6642\u7684\u50b7\u5bb3\u964d\u4f4e\u3002',finalDef2:'\u6700\u5f8c\u518d\u4e58\u4e00\u6b21\u7684\u6e1b\u50b7\uff0c\u8ddf\u6700\u7d42\u6e1b\u50b7\u5206\u958b\u76f8\u4e58\u3002',
    minHeavyDef:'\u6575\u4eba\u5c0d\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u91cd\u64ca\u6642\uff0c\u591a\u51fa\u4f86\u7684\u90a3\u90e8\u5206\u50b7\u5bb3\u964d\u4f4e\u3002',minCritDef:'\u6575\u4eba\u5c0d\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u7206\u64ca\u6642\u7684\u50b7\u5bb3\u964d\u4f4e\u3002',minAntiCrit:'\u6575\u4eba\u5c0d\u5bf5\u7269\u3001\u53ec\u559a\u7269\u3001\u57ce\u5821\u5b88\u885b\u7684\u7206\u64ca\u7387\u964d\u4f4e\u9019\u9ebc\u591a\u767e\u5206\u9ede\u3002',cdr3:'\u6280\u80fd\u51b7\u537b\u7e2e\u77ed\uff1b\u4e09\u9805\u65bd\u6cd5\u51b7\u537b\u5408\u8a08\u6700\u591a 15%\u3002',pexp:'\u5f97\u5230\u7684\u5dd4\u5cf0\u7d93\u9a57\u589e\u52a0\u3002',
movement:'\u79fb\u52d5\u901f\u5ea6\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',trueDamage:'\u6bcf\u6b21\u4e00\u822c\u653b\u64ca\u547d\u4e2d\uff0c\u8ffd\u52a0\u4e00\u64ca\u771f\u5be6\u50b7\u5bb3\uff1a\uff08\u6b66\u5668\u6700\u5927\u50b7\u5bb3\uff0b\u4e3b\u5c6c\u6027\u63db\u7b97\u7684\u50b7\u5bb3\uff0b\u5c0d\u61c9\u7684\u50b7\u5bb3\u52a0\u6210\uff09× \u9019\u500b\u767e\u5206\u6bd4\u3002',trueDefense:'\u53d7\u5230\u7684\u50b7\u5bb3\u5728\u6700\u5f8c\u518d\u6e1b\u5c11\u9019\u500b\u767e\u5206\u6bd4\u3002',hp:'\u6700\u5927 HP \u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',mp:'\u6700\u5927 MP \u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',physical:'\u8fd1\u8ddd\u96e2\u8207\u9060\u8ddd\u96e2\u7684\u76f4\u63a5\u50b7\u5bb3\u63d0\u9ad8\u3002',magic:'\u9b54\u6cd5\u7684\u76f4\u63a5\u50b7\u5bb3\u63d0\u9ad8\u3002',companions:'\u5bf5\u7269\u3001\u53ec\u559a\u7269\u8207\u5925\u4f34\u7684\u653b\u64ca\u50b7\u5bb3\u63d0\u9ad8\u3002',healing:'\u4f60\u65bd\u653e\u7684\u6cbb\u7642\u6cd5\u8853\uff0c\u6062\u5fa9\u91cf\u63d0\u9ad8\u3002',curse:'\u6b21\u5143\u88c2\u7e2b\u88e1\uff0c\u706b\u3001\u6c34\u3001\u98a8\u3001\u5730\u56db\u5c6c\u6027\u6297\u6027\u88ab\u4fb5\u8755\u5f8c\u7684\u6700\u4f4e\u4fdd\u7559\u503c\u63d0\u9ad8\uff08\u6bcf\u9ede +0.5\uff09\u3002',spread:'\u4f60\u5c0d\u4e3b\u76ee\u6a19\u9020\u6210\u7684\u50b7\u5bb3\uff0c\u5176\u4ed6\u6575\u4eba\u5404\u53d7\u5230\u9019\u500b\u767e\u5206\u6bd4\u7684\u50b7\u5bb3\uff08\u64f4\u6563\u51fa\u53bb\u7684\u4e0d\u6703\u518d\u64f4\u6563\uff09\u3002',debuff:'\u76ee\u6a19\u8eab\u4e0a\u6709\u4efb\u4f55\u8ca0\u9762\u72c0\u614b\u6642\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',dot:'\u76ee\u6a19\u6b63\u5728\u6d41\u8840\u6216\u4e2d\u6bd2\u6642\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',weak:'\u4f60\u7684\u653b\u64ca\u5c6c\u6027\u524b\u5236\u76ee\u6a19\uff0c\u6216\u76ee\u6a19\u8eab\u4e0a\u6709\u964d\u5c6c\u6027\u6297\u6027\u7684\u6548\u679c\u6642\uff0c\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',boss:'\u5c0d\u982d\u76ee\u9020\u6210\u7684\u50b7\u5bb3\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',bossDef:'\u53d7\u5230\u982d\u76ee\u7684\u50b7\u5bb3\u6e1b\u5c11\u9019\u500b\u767e\u5206\u6bd4\u3002',stats:'\u529b\u91cf\u3001\u654f\u6377\u3001\u667a\u529b\u3001\u7cbe\u795e\u3001\u9ad4\u8cea\u3001\u9b45\u529b\u5404\u589e\u52a0\u9019\u500b\u9ede\u6578\u3002',cdr1:'\u6280\u80fd\u7684\u65bd\u6cd5\u51b7\u537b\u7e2e\u77ed\u9019\u500b\u767e\u5206\u6bd4\uff08\u5927\u7d55\u4e0d\u7b97\uff1b\u8ddf \u2161 \u5408\u8a08\u6700\u591a 10%\uff09\u3002',lbUp:'\u9650\u754c\u89e3\u653e\u7684\u6548\u679c\u518d\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',chase:'\u4e00\u822c\u653b\u64ca\u5f8c\uff0c\u6709\u9019\u500b\u6a5f\u7387\u518d\u6253\u4e00\u6b21\uff08\u8ffd\u64ca\u51fa\u4f86\u7684\u90a3\u4e00\u4e0b\u4e0d\u6703\u518d\u8ffd\u64ca\uff09\u3002',critDmg:'\u8fd1\u8ddd\u96e2\u3001\u9060\u8ddd\u96e2\u3001\u6cd5\u8853\u7684\u7206\u64ca\u50b7\u5bb3\u90fd\u63d0\u9ad8\u9019\u500b\u767e\u5206\u9ede\u3002',cdr2:'\u6280\u80fd\u7684\u65bd\u6cd5\u51b7\u537b\u518d\u7e2e\u77ed\u9019\u500b\u767e\u5206\u6bd4\uff08\u5927\u7d55\u4e0d\u7b97\uff09\u3002',finalDef:'\u53d7\u5230\u7684\u50b7\u5bb3\u5728\u6240\u6709\u6e1b\u50b7\u7b97\u5b8c\u4e4b\u5f8c\uff0c\u518d\u6e1b\u5c11\u9019\u500b\u767e\u5206\u6bd4\u3002',finalDmg:'\u9020\u6210\u7684\u50b7\u5bb3\u5728\u6240\u6709\u52a0\u6210\u7b97\u5b8c\u4e4b\u5f8c\uff0c\u518d\u63d0\u9ad8\u9019\u500b\u767e\u5206\u6bd4\u3002',leech:'\u9020\u6210\u50b7\u5bb3\u7684\u9019\u500b\u767e\u5206\u6bd4\u8f49\u70ba\u81ea\u5df1\u7684 HP\u3002'};
  
  function lbHtml(){try{const L=W.__afkLimitBreak,d=L&&L.describe();if(!d)return'';return'<div class="growth-lb growth-lb--'+(player&&player.cls||'')+'"><span class="growth-eyebrow">LIMIT BREAK</span><b>\u9650\u754c\u89e3\u653e\u30fb'+d.cls+'</b><small>'+d.rule+'</small><em>'+(d.active?'\u76ee\u524d\uff1a'+d.now:'\u4e8c\u8f49\u5f8c\u751f\u6548')+'</em></div>';}catch(e){return'';}}
  
  function pgStepHtml(){const cur=W.__afkPgStep||1,k=cur>=1e9?'all':String(cur);return'<div class="growth-pgstep"><span>\u6bcf\u6309\u4e00\u6b21 \uff0b \u52a0</span>'+[['1','1 \u9ede'],['10','10 \u9ede'],['100','100 \u9ede'],['all','\u52a0\u6eff']].map(x=>'<button type="button" data-growth="pgstep:'+x[0]+'" class="'+(x[0]===k?'is-on':'')+'">'+x[1]+'</button>').join('')+'</div>';}
  function paragon(g,pg,rb,e100){const spent=Object.values(pg).reduce((a,b)=>a+b,0),cost=C.xpCost(rb,e100,g.paragon.level+1),mult=C.levelMult?C.levelMult(g.paragon.level+1):1,icons={movement:'movement',trueDamage:'melee',trueDefense:'defense',hp:'fortitude',mp:'mind',physical:'valor',magic:'magic',companions:'minions',healing:'support',curse:'ward',spread:'valor',debuff:'ward',dot:'ward',weak:'magic',boss:'melee',bossDef:'defense',stats:'fortitude',cdr1:'mind',lbUp:'valor',chase:'melee',critDmg:'melee',cdr2:'mind',finalDef:'defense',finalDmg:'valor',leech:'minions',bloodline:'fortitude',starInherit:'magic',abnDur:'ward',abnRes:'ward',dmgAll:'valor',finalDmg2:'valor',minDef:'minions',minDmg:'minions',minChase:'minions',minRecast:'minions',minFinalDef:'minions',dmgTaken:'defense',antiCrit:'defense',heavyDef:'defense',critDef:'defense',finalDef2:'defense',minHeavyDef:'minions',minCritDef:'minions',minAntiCrit:'minions',cdr3:'mind',pexp:'fortitude'};
    let h='<div class="growth-heading"><div><span class="growth-eyebrow">PARAGON ASCENSION</span><h3>\u5dd4\u5cf0\u4e4b\u8def</h3></div><div class="growth-balance"><b>'+Math.max(0,g.paragon.level-spent)+'</b><span>\u53ef\u7528\u5dd4\u5cf0\u9ede<small>\u5df2\u914d\u7f6e '+spent+' / '+g.paragon.level+'</small></span></div></div><div class="growth-paragon-rank"><div class="growth-rank-seal"><span>P</span><b>'+g.paragon.level+'</b></div><div><span class="growth-eyebrow">\u5dd4\u5cf0\u7b49\u7d1a\u4e0a\u9650 '+(C.PMAX||1000).toLocaleString()+'</span><h3>'+ (g.paragon.level===(C.PMAX||1000)?'\u5df2\u9054\u5dd4\u5cf0\u7b49\u7d1a\u4e0a\u9650':'\u5411\u66f4\u9ad8\u7684\u5883\u754c\u9081\u9032')+'</h3><div class="growth-xp"><i style="width:'+Math.min(100,g.paragon.xp/cost*100)+'%"></i></div><small>'+Math.floor(g.paragon.xp).toLocaleString()+' / '+cost.toLocaleString()+' \u7d93\u9a57 · '+Number(((rb>=2?3:2)*mult).toFixed(3))+' × E100</small></div></div>'+lbHtml()+pgStepHtml()+'<div class="growth-paragon-grid">';
    let sec=0;const seen=new Set([0]),NEED=k=>C.need?C.need(k):(C.paragon[k].need||0);for(const [k,d]of Object.entries(C.paragon)){if(d.tester&&!(C.tester&&C.tester()))continue;const nd=NEED(k),gk=d.grp||nd;if(gk!==sec&&!(C.tester&&C.tester()&&seen.has(gk))){sec=gk;seen.add(gk);h+='<h4 class="growth-para-sec">'+(d.grp?d.grp:'\u5dd4\u5cf0 '+nd.toLocaleString()+' \u7b49\u958b\u653e')+(nd&&g.paragon.level<nd?'<small>\uff08\u76ee\u524d P'+g.paragon.level+'\uff09</small>':'')+'</h4>';}const locked=!!(nd&&g.paragon.level<nd),sign=(k==='trueDefense'||d.neg)?'\u2212':'+',unit=k==='curse'?' \u56db\u6297\u4fdd\u5e95':(d.unit||'%');const n=pg[k]||0,value=Math.min(d.cap,n*d.step),cap=isFinite(d.cap)?Math.ceil(d.cap/d.step):(C.PMAX||1000),color=(marks[icons[k]]||paragonMarks[icons[k]]||['','#c5b68c'])[1];h+='<article class="growth-stat'+(locked?' is-locked':'')+'" data-paragon="'+k+'" style="--branch:'+color+'"><div class="growth-stat-title"><i><span class="growth-emblem growth-para growth-para--'+k+'" aria-hidden="true"></span></i><div><h3>'+d.name+'</h3><span class="growth-stat-value">'+(d.once?(n>=d.once?'\u5df2\u958b\u555f':'\u672a\u958b\u555f\uff08'+n+'\uff0f'+d.once+' \u9ede\uff09'):sign+Number(value.toFixed(2))+unit)+'</span></div></div><p class="growth-stat-desc">'+(typeof PDESC[k]==='function'?PDESC[k]():(PDESC[k]||(()=>{const x=W.__afkPgDesc&&W.__afkPgDesc[k];return typeof x==='function'?x():(x||'');})()))+'</p><p>'+(d.once?'\u82b1 '+d.once+' \u9ede\u958b\u555f':'\u6bcf\u9ede '+d.step+unit+' · '+(isFinite(d.cap)?'\u4e0a\u9650 '+d.cap+unit:'\u7121\u55ae\u9805\u4e0a\u9650'))+(d.reqKey?' · \u8981\u5148\u958b'+C.paragon[d.reqKey].name:'')+(locked?' · \u5dd4\u5cf0 '+nd.toLocaleString()+' \u7b49\u958b\u653e':'')+'</p><div class="growth-stat-meter"><i style="width:'+Math.min(100,n/cap*100)+'%"></i></div><div class="growth-stat-controls"><span>\u6295\u5165\u9ede\u6578</span><button type="button" hidden data-growth="pg-:'+k+'" aria-label="\u6e1b\u5c11'+d.name+' 1 \u9ede" '+(n<=(Number(g.paragon.points[k])||0)?'disabled':'')+'>\u2212</button><b>'+n+'</b><button type="button" data-growth="pg+:'+k+'" aria-label="\u589e\u52a0'+d.name+' 1 \u9ede" '+(!g.unlocked||locked||spent>=g.paragon.level||n>=cap||(d.reqKey&&(pg[d.reqKey]||0)<d.reqPts)?'disabled':'')+'>\uff0b</button></div></article>';}
    return h+'</div><div class="growth-bottom"><p class="growth-note">\u8207\u4e00\u822c\u7b49\u7d1a\u5206\u958b\u3002\u4e00\u8f49 Lv100 \u8d77\u7d2f\u7a4d\uff0c\u4e8c\u8f49\u4f4e\u65bc Lv100 \u66ab\u505c\u3002\u6309\u4f4f \uff0b \u53ef\u4ee5\u9023\u7e8c\u52a0\u9ede\u3002<br>\u9ede\u4e0b\u53bb\u5c31\u7acb\u523b\u751f\u6548\u4e26\u9396\u5b9a\uff0c\u4e0d\u80fd\u62ff\u6389\u3002\u8981\u91cd\u65b0\u914d\u9ede\u8acb\u6309\u300c\u6d17\u9ede\u300d\uff1a\u6bcf 1000 \u7b49 5 \u842c\u8840\u9f8d\u947d\uff08\u5dd4\u5cf0\u7b49\u7d1a ÷ 1000\uff0c\u7121\u689d\u4ef6\u9032\u4f4d\uff09\uff0c\u76ee\u524d\u7684\u9ede\u6578\u5168\u90e8\u9000\u9084\u3002</p><div class="growth-actions"><button type="button" class="growth-primary" data-growth="wash:paragon" '+(!g.unlocked?'disabled':'')+'>\u6d17\u9ede\uff08'+(50000*Math.max(1,Math.ceil((g.paragon.level||0)/1000))).toLocaleString()+' \u8840\u9f8d\u947d\uff09</button></div></div>';
  }
  function updateParagon(root,g,pg){
    const text=(el,value)=>{value=String(value);if(el.textContent!==value)el.textContent=value;};
    const spent=Object.values(pg).reduce((a,b)=>a+b,0),balance=root.querySelector('.growth-balance');
    text(balance.querySelector('b'),Math.max(0,g.paragon.level-spent));text(balance.querySelector('small'),'\u5df2\u914d\u7f6e '+spent+' / '+g.paragon.level);
    for(const el of root.querySelectorAll('[data-paragon]')){const k=el.dataset.paragon,d=C.paragon[k],n=pg[k]||0,cap=Math.min(C.PMAX||1000,Math.ceil(d.cap/d.step));
      text(el.querySelector('.growth-stat-value'),d.once?(n>=d.once?'\u5df2\u958b\u555f':'\u672a\u958b\u555f\uff08'+n+'\uff0f'+d.once+' \u9ede\uff09'):((k==='trueDefense'||d.neg)?'\u2212':'+')+Number(Math.min(d.cap,n*d.step).toFixed(2))+(k==='curse'?' \u56db\u6297\u4fdd\u5e95':(d.unit||'%')));
      el.querySelector('.growth-stat-meter i').style.width=Math.min(100,n/cap*100)+'%';text(el.querySelector('.growth-stat-controls b'),n);
      el.querySelector('[data-growth^="pg-:"]').disabled=n<=(Number(g.paragon.points[k])||0);el.querySelector('[data-growth^="pg+:"]').disabled=!g.unlocked||!!((C.need?C.need(k):d.need||0)>g.paragon.level)||spent>=g.paragon.level||n>=cap||!!(d.reqKey&&(pg[d.reqKey]||0)<d.reqPts);
    }
  }
  
  
  function constellation(o){const D=o.dirs.find(x=>x.k===o.dir)||o.dirs[0],dir=D.k,geo=graph(dir),points=new Map(geo.nodes.map(n=>[n.id,n]));points.set('origin',{x:350,y:55});
    const em=u=>'<span class="growth-emblem" style="background-image:url('+u+')" aria-hidden="true"></span>',sel=o.selected&&o.selected.startsWith(dir+'.')?o.selected:dir+'.A.1',lit=id=>o.state(id)==='lit';
    let h='<div class="growth-talent-layout growth-xtree" style="--branch:'+D.color+'"><aside class="growth-paths"><p class="growth-eyebrow">\u9078\u64c7\u65b9\u5411</p>'+o.dirs.map(x=>'<button type="button" class="growth-path '+(x.k===dir?'selected':'')+' '+(lit(x.k+'.K.1')?'complete':'')+'" data-growth="'+o.cmd+'dir|'+x.k+'" aria-pressed="'+(x.k===dir)+'" style="--path-color:'+x.color+'"><i>'+em(x.icon)+'</i><span>'+esc(x.name)+'<small>'+esc(x.sub)+'</small></span><b>'+(o.order.includes(x.k)?String(o.order.indexOf(x.k)+1).padStart(2,'0'):'·')+'</b></button>').join('')+'<p class="growth-path-note">\u9ede\u4eae\u4e00\u7cfb\u6838\u5fc3\u5f8c<br>\u518d\u5f9e\u5176\u9918\u65b9\u5411\u64c7\u4e00\uff08\u6700\u591a\u4e09\u7cfb\uff09</p></aside>';
    h+='<div class="growth-star-panel"><div class="growth-star-caption"><span>'+esc(D.name+' · '+D.sub)+'</span><small>\u25cb \u672a\u89e3\u9396\u3000\u25c9 \u53ef\u9ede\u4eae\u3000\u25cf \u5df2\u9ede\u4eae</small></div><div class="growth-tree-scroll" tabindex="0"><div class="growth-tree" style="background-image:url('+D.bg+') !important"><svg class="growth-wires" viewBox="0 0 700 670" aria-hidden="true"><defs><radialGradient id="growth-halo-x"><stop stop-color="'+D.color+'" stop-opacity=".09"/><stop offset="1" stop-color="'+D.color+'" stop-opacity="0"/></radialGradient></defs><circle cx="350" cy="318" r="300" fill="url(#growth-halo-x)"/><g class="growth-etch"><circle cx="350" cy="318" r="291"/><circle cx="350" cy="318" r="282"/><path d="M350 18v600M50 318h600M138 106l424 424M138 530l424-424"/><circle cx="350" cy="318" r="92"/></g>';
    for(const [a,b]of geo.edges){const p=points.get(a),q=points.get(b),st=o.state(b),on=(a==='origin'||lit(a))&&lit(b);h+='<path class="growth-wire '+(on?'lit':st==='available'?'available':'')+'" d="M'+p.x+' '+p.y+' L'+q.x+' '+q.y+'"/>';}
    h+='</svg><div class="growth-origin">'+em(D.icon)+'</div>';
    for(const [s,x,y]of [['A',205,177],['B',495,177],['N1',205,386],['N2',495,386]])h+='<div class="growth-cluster-label" style="left:'+x/7+'%;top:'+y/6.7+'%"><b>'+s+'</b><span>'+o.costs[s]+' \u9ede\uff0f\u9846</span></div>';
    h+='<div class="growth-merge-label">N3 <span>'+o.costs.N3+' \u9ede\uff0f\u9846</span></div>';
    for(const n of geo.nodes){const st=o.state(n.id),d=o.desc(n.id);h+='<button type="button" data-growth="'+o.cmd+'node|'+n.id+'" data-xnode="'+n.id+'" aria-disabled="'+(st!=='available')+'" aria-label="'+esc(D.name+' '+n.s+' '+n.i+'\uff0c'+o.costs[n.s]+' \u9ede\u3002'+d)+'" title="'+esc(d)+'" class="growth-node '+st+' '+(n.s==='K'?'keystone':n.s==='N3'||(n.s==='A'||n.s==='B')&&n.i===5?'notable':'')+' '+(sel===n.id?'inspected':'')+'" style="left:'+n.x/7+'%;top:'+n.y/6.7+'%"><i class="growth-node-emblem">'+em(D.icon)+'</i><span class="growth-node-rank">'+(n.s==='K'?'K':n.i)+'</span></button>';}
    h+='<span class="growth-core-label">'+esc(o.coreLabel(dir))+'</span></div></div><p class="growth-tree-hint">\u6e38\u6a19\u79fb\u81f3\u5713\u9ede\u67e5\u770b\u6548\u679c\uff1b\u9ede\u64ca\u53ef\u7528\u7bc0\u9ede\u9ede\u4eae\u3002\u5c0f\u8996\u7a97\u53ef\u6a6b\u5411\u6372\u52d5\u661f\u5716\u3002</p></div>';
    h+='<aside class="growth-inspector" aria-label="\u7bc0\u9ede\u8aaa\u660e">'+o.inspect(sel)+'</aside></div>';
    return h;}
  W.LineageGrowthViews={talent,paragon,inspect,graph,state,updateParagon,constellation};
})(window);

}catch(e){try{console.error("[pack] merged/growth-views.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
  'use strict';const N0=n=>Number(n)||0;
  
  const expThumb=id=>{const nzm=/^nz:\w+:(\w+)$/.exec(id),nzd=nzm&&window.__afkNewZones&&window.__afkNewZones.SBY[nzm[1]];if(nzd)return '<i class="growth-thumb" style="background-image:url(\''+encodeURI(nzd.bg||'')+'\')" aria-hidden="true"></i>';const m=/^gr:\w+:(\w+)$/.exec(id),z=/^zd:(\w+)$/.exec(id),r=/^rd:(\w+)/.exec(id),u=m?'assets/ui/growth-v5/exp/gr_'+m[1]+'.webp':z?'assets/icons/zodiac/zd_card_'+z[1]+'.webp':r?(r[1]==='doom'?'assets/ui/growth-v5/exp/doom.webp':r[1]==='dragons'?'assets/area/1920x1080/'+({'\u5b89\u5854\u745e\u65af':'\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af','\u6cd5\u5229\u6602':'\u7834\u6ec5\u7684\u6cd5\u5229\u6602','\u6797\u5fb7\u62dc\u723e':'\u707d\u5384\u7684\u6797\u5fb7\u62dc\u723e','\u5df4\u62c9\u5361\u65af':'\u6df1\u6df5\u7684\u5df4\u62c9\u5361\u65af'}[String(id).split(':')[2]]||'\u4fb5\u8755\u7684\u5b89\u5854\u745e\u65af')+'\u5de2\u7a74\u6df1\u8655.jpg':r[1]==='anakin'?'assets/area/1920x1080/rift_anakin.jpg':'assets/ui/growth-v5/exp/rd_'+r[1]+'.webp'):'assets/ui/growth-v5/exp/'+id+'.webp';return '<i class="growth-thumb'+(z?' growth-thumb--card':'')+'" style="background-image:url(\''+encodeURI(u)+'\')" aria-hidden="true"></i>'};
  const G=W.LineageGrowth,C=W.LineageGrowthCore,T=W.LineageTalentCatalog,A=W.LineageActivities,V=W.LineageGrowthViews;
  let panel=null,tab='talent',draft=null,pg=null,direction='melee',selected='melee.A.1',jobGroup='dream',inspected=null;
  
  const JOB_CAT_N={boss:'\u738b\u8207\u79d8\u5883',rd:'\u88c2\u7e2b\u526f\u672c',nz:'\u55ae\u4eba\u526f\u672c',zd:'\u9ec3\u9053\u5341\u4e8c\u5bae',gr:'\u5b88\u8b77\u8005\u4e4b\u6212'};
  const jobCat=id=>{const m=/^(rd|nz|zd|gr):/.exec(String(id));return m?m[1]:'boss';};
  W.__growthCat=function(btn,group,cat){try{(W.__growthCatSel=W.__growthCatSel||{})[group]=cat;const box=btn.parentNode;box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));const q=box.nextElementSibling;if(q)q.dataset.cat=cat;}catch(e){}};
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,action,disabled)=>'<button type="button" data-growth="'+esc(action)+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
  function error(e){const el=panel&&panel.querySelector('[role="status"]');if(el)el.textContent=e.message||e;}
  function open(kind){if(!player||!player.cls)return;tab=kind||'talent';const g=G.read(player);if(!g){alert('\u6210\u9577\u8cc7\u6599\u683c\u5f0f\u7570\u5e38\uff0c\u8acb\u5148\u532f\u51fa\u5099\u4efd\u518d\u9032\u884c\u5b58\u6a94\u6aa2\u67e5\u3002');return;}
    draft=C.copy(g.talent);pg=C.copy(g.paragon.points);if(!panel){panel=document.createElement('div');panel.id='growth-overlay';panel.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="growth-title"><header><div class="growth-title-mark" aria-hidden="true">\u25c7</div><h2 id="growth-title">\u5929\u8ce6\u30fb\u5dd4\u5cf0\u30fb\u9060\u5f81<small>CHARACTER GROWTH</small></h2>'+button('\u95dc\u9589','close')+'</header><nav></nav><div class="growth-body"></div><footer><div role="status" aria-live="polite"></div></footer></section>';panel.addEventListener('click',click);(()=>{let t0=null,t1=null;const stop=()=>{clearTimeout(t0);clearInterval(t1);t0=t1=null;};panel.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-growth^="pg+:"],[data-growth^="pg-:"]');if(!b)return;stop();t0=setTimeout(()=>{let n=0;t1=setInterval(()=>{n++;for(let i=0;i<(n>40?10:n>15?3:1);i++){const cur=panel.querySelector('[data-growth="'+b.dataset.growth+'"]');if(!cur||cur.disabled){stop();return;}cur.click();}},35);},350);});['pointerup','pointercancel','pointerleave'].forEach(k=>panel.addEventListener(k,stop));})();panel.addEventListener('change',e=>{if(e.target.matches('input[name="growth-job"]')){if(e.target.checked&&e.target.value.startsWith('zd:'))panel.querySelectorAll('input[name="growth-job"]').forEach(x=>{if(x!==e.target&&x.value.startsWith('zd:'))x.checked=false;});updateQuote();}});
      const inspect=e=>{const x=e.target.closest('[data-xnode]');if(x&&panel){const X=(W.LineageGrowthExtraTabs||{})[tab];if(X&&X.inspect&&inspected!==x.dataset.xnode){inspected=x.dataset.xnode;const host=panel.querySelector('.growth-inspector');if(host)try{host.innerHTML=X.inspect(inspected);}catch(er){}}return;}const b=e.target.closest('[data-node]');if(!b||!panel||inspected===b.dataset.node)return;inspected=b.dataset.node;selected=inspected;const host=panel.querySelector('.growth-inspector');if(host)host.innerHTML=V.inspect(G.read(player),draft,b.dataset.node,player.rebirth||0);};panel.addEventListener('mouseover',inspect);panel.addEventListener('focusin',inspect);panel.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const els=[...panel.querySelectorAll('button:not(:disabled),input,select')],first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});document.body.appendChild(panel);}render();panel.querySelector('.growth-body').scrollTop=0;panel.querySelector('header button').focus();}
  function close(){if(pgTimer)commitPg();if(panel){panel.remove();panel=null;}document.querySelector('#growth-launch button')?.focus();}
  function render(){if(!panel)return;inspected=null;panel.dataset.page=tab;const g=G.read(player);if(!g)return;
    const XT=W.LineageGrowthExtraTabs||{},xt=Object.keys(XT).filter(k=>{try{return XT[k].visible();}catch(e){return false;}}).sort((a,b)=>(XT[a].order||9)-(XT[b].order||9));if(XT[tab]&&xt.indexOf(tab)<0)tab='talent';
    panel.querySelector('nav').innerHTML=[['talent','\u5929\u8ce6']].concat(xt.filter(k=>(XT[k].order||9)<2).map(k=>[k,XT[k].name]),[['paragon','\u5dd4\u5cf0']],xt.filter(k=>(XT[k].order||9)>=2).map(k=>[k,XT[k].name]),[['activities','\u79d8\u5883\u8207\u9060\u5f81']]).map(x=>'<button type="button" data-growth="tab:'+x[0]+'" aria-current="'+(tab===x[0]?'page':'false')+'">'+x[1]+'</button>').join('');
    let h='';if(tab==='talent'){
      h=V.talent(g,draft,direction,selected,player.rebirth||0);
    }else if(tab==='paragon'){
      h=V.paragon(g,pg,player.rebirth||0,getExpReq(100));
    }else if(XT[tab]){
      h=XT[tab].view();
    }else{
      let left;try{left=Math.ceil(A.remaining()/1000);}catch(e){left=0;}
      h='<div class="growth-banner growth-banner--mushroom"><h3>\u8611\u83c7\u79d8\u5883</h3></div><p>\u6bcf\u5929\u5171 30 \u5206\u9418 · \u4eca\u65e5\u5269\u9918 '+Math.floor(left/60)+' \u5206 '+left%60+' \u79d2</p><p>\u53ea\u51fa\u73fe\u8611\u83c7\uff08\u4e0d\u6389\u4e00\u822c\u9053\u5177\uff0c\u6975\u5c11\u6578\u6703\u6389\u907a\u7269\u300cCJ\u7684\u5e78\u904b\u7b26\u300d\uff09\u3002\u57fa\u790e\u7d93\u9a57 17 \u2192 850,000\uff08\u80fd\u9032\u6b21\u5143\u88c2\u7e2b\u7684\u89d2\u8272 1,700,000\uff09\uff1b\u6bcf\u65e5\u53f0\u7063\u6642\u9593 00:00 \u91cd\u7f6e\u3002\u6b64\u526f\u672c\u4e0d\u8a08\u96e2\u7dda\u6230\u9b25\u3002\u5e36\u9032\u53bb\u7684\u50ad\u5175\uff08\u4f60\u7684\u5176\u4ed6\u89d2\u8272\uff09\u4e5f\u4e00\u8d77\u6263\u6642\u9593\uff0c\u7576\u50ad\u5175\u9032\u53bb\u904e\u7684\u89d2\u8272\uff0c\u81ea\u5df1\u518d\u9032\u4f86\u6642\u6642\u9593\u4e00\u6a23\u7b97\u5728\u5167\u3002</p>'+button('\u9032\u5165\u8611\u83c7\u79d8\u5883','mushroom',left<=0);
      h+='<div class="growth-banner growth-banner--'+(jobGroup==='rift'?'rift':'dream')+'"><h3>\u5922\u57df\u93e1\u81ea\u52d5\u9060\u5f81</h3></div><p>\u4e00\u822c\u5922\u57df\u93e1\u6bcf\u8f2a 10,000 \u9f8d\u947d\uff1b\u6b21\u5143\u88c2\u7e2b\u526f\u672c\u6bcf\u8f2a 1,000 \u8840\u9f8d\u947d\u3002\u5169\u985e\u5206\u958b\u555f\u52d5\uff0c\u4e0d\u6df7\u6392\u3002\u5404\u526f\u672c\u539f\u6709\u9580\u7968\u53e6\u8a08\uff1b\u6230\u6557\u6216\u96e2\u5834\u6703\u66ab\u505c\uff0c\u7e7c\u7e8c\u5df2\u4ed8\u6b3e\u8f2a\u6b21\u4e0d\u518d\u6536\u555f\u52d5\u8cbb\u3002</p><p>\u5b88\u8b77\u8005\u4e4b\u6212\u53ef\u52fe\u9078\u4e94\u4f4d\u9a0e\u58eb\u7684\u8a66\u7149\uff0c\u6bcf\u8f2a\u5404\u6311\u6230\u4e00\u6b21\uff0c\u5287\u60c5\u8207\u6bcf\u65e5\u6b21\u6578\u7167\u539f\u898f\u5247\u3002\u9ec3\u9053\u5341\u4e8c\u5bae\u4e8c\u8f49\u5f8c\u958b\u653e\uff0c\u6bcf\u65e5\u4e09\u9078\u4e00\uff0c\u7576\u5929\u53ea\u80fd\u6311\u6230\u4e00\u5bae\u3002</p>';
      const r=A.round();if(r)h+='<p>\u672c\u8f2a\uff1a'+esc({running:'\u9032\u884c\u4e2d',paused:'\u66ab\u505c',between:'\u6e96\u5099\u4e0b\u4e00\u9805',done:'\u5b8c\u6210',cancelled:'\u5df2\u7d50\u675f',starting:'\u6e96\u5099\u4e2d'}[r.status]||r.status)+' · '+r.completed.length+'/'+r.queue.length+' · '+esc(r.reason||'')+'</p>'+(()=>{const nm={};try{A.rows().forEach(x=>nm[x.id]=x.name);}catch(e){}return '<ol class="growth-round-list">'+r.queue.map((id,i)=>{const skip=(r.skipped||[]).includes(i),done=i<r.index||(r.status==='done'&&r.completed.includes(id)),cur=!done&&i===r.index&&!['done','cancelled'].includes(r.status);return '<li class="'+(done?'done':cur?'cur':'')+'"><span>'+(done?'\u2713':cur?'\u25b6':'\u30fb')+'</span>'+esc(nm[id]||id)+'<small>'+(skip?'\u4eca\u5929\u6b21\u6578\u5df2\u7528\u5b8c':done?'\u5df2\u6253\u5b8c':cur?({running:'\u9032\u884c\u4e2d',paused:'\u66ab\u505c\u4e2d',between:'\u6e96\u5099\u9032\u5165',starting:'\u6e96\u5099\u9032\u5165'}[r.status]||'\u9032\u884c\u4e2d'):(r.status==='cancelled'?'\u6c92\u6709\u6253':'\u9084\u6c92\u6253'))+'</small></li>';}).join('')+'</ol>';})()+(r.status==='paused'?button('\u7e7c\u7e8c\u5df2\u4ed8\u6b3e\u7684\u672c\u8f2a','resume'):r.status==='running'?button('\u66ab\u505c','pause'):'')+(!['done','cancelled'].includes(r.status)?button('\u7d50\u675f\u672c\u8f2a','cancel'):'');
      h+='<div class="growth-job-groups">'+[['dream','\u4e00\u822c\u5922\u57df\u93e1 · 10,000 \u9f8d\u947d'],['rift','\u6b21\u5143\u88c2\u7e2b · 1,000 \u8840\u9f8d\u947d']].map(([id,n])=>'<button type="button" data-growth="jobGroup:'+id+'" aria-pressed="'+(jobGroup===id)+'">'+n+'</button>').join('')+'</div>'+(()=>{const rows=A.rows().filter(x=>(x.kind||(x.id.startsWith('rd:')?'rift':'dream'))===jobGroup),cats=[];rows.forEach(x=>{const c=jobCat(x.id);if(!cats.includes(c))cats.push(c);});let cur=W.__growthCatSel&&W.__growthCatSel[jobGroup];if(!cats.includes(cur))cur=cats[0];(W.__growthCatSel=W.__growthCatSel||{})[jobGroup]=cur;return '<div class="growth-job-cats">'+cats.map(c=>'<button type="button" onclick="__growthCat(this,\''+jobGroup+'\',\''+c+'\')" aria-pressed="'+(c===cur)+'">'+JOB_CAT_N[c]+' <small>'+rows.filter(x=>jobCat(x.id)===c).length+'</small></button>').join('')+'</div><div class="growth-queue" data-cat="'+cur+'">'+rows.map(x=>{const why=A.why(x.id);return '<label data-cat="'+jobCat(x.id)+'"><input type="checkbox" name="growth-job" value="'+esc(x.id)+'" '+(x.points&&!why?'checked':'')+(why?' disabled':'')+'>'+expThumb(x.id)+'<span>'+esc(x.name)+(x.points?' · \u9060\u5f81\u9ede\u6578':'')+'<small>'+esc(x.fee)+(why?' · '+esc(why):'')+'</small></span></label>';}).join('')+'</div>';})()+'<label>\u54c8\u6c40\u5287\u60c5\u9078\u64c7 <select id="growth-hardin"><option value="ritual">\u8b93\u5100\u5f0f\u5b8c\u6210</option><option value="stop">\u963b\u6b62\u5100\u5f0f</option></select></label><div class="growth-actions">'+button('\u9078\u64c7\u526f\u672c\u5f8c\u958b\u59cb\u4e00\u8f2a','start',r&&!['done','cancelled'].includes(r.status))+'</div>';
    }
    const body=panel.querySelector('.growth-body'),top=body.scrollTop,left=body.querySelector('.growth-tree-scroll')?.scrollLeft||0,focus=document.activeElement?.dataset?.growth;
    body.innerHTML=h;body.scrollTop=top;const tree=body.querySelector('.growth-tree-scroll');if(tree)tree.scrollLeft=left;
    if(focus){const b=[...panel.querySelectorAll('[data-growth]')].find(x=>x.dataset.growth===focus);if(b&&!b.disabled)b.focus({preventScroll:true});}
    panel.querySelector('footer [role="status"]').textContent='\u6301\u6709\u8840\u9f8d\u947d '+G.blood().toLocaleString();if(tab==='activities')updateQuote();
  }
  function updateQuote(){if(!panel)return;const b=panel.querySelector('[data-growth="start"]');if(!b)return;try{const q=A.quote([...panel.querySelectorAll('input[name="growth-job"]:checked')].map(x=>x.value));b.textContent='\u78ba\u8a8d\u652f\u4ed8 '+q.label+'\uff0c\u958b\u59cb\u4e00\u8f2a';b.disabled=!!A.round()&&!['done','cancelled'].includes(A.round().status);}catch(e){b.textContent=e.message;b.disabled=true;}}
  
  function commitT(){try{G.commitTalent(draft);draft=C.copy(G.read(player).talent);}catch(err){draft=C.copy(G.read(player).talent);error(err);}}
  let pgTimer=null;
  function commitPg(){clearTimeout(pgTimer);pgTimer=null;try{G.commitParagon(pg);}catch(err){error(err);}pg=C.copy(G.read(player).paragon.points);const g=G.read(player);if(panel&&g)V.updateParagon(panel,g,pg);}
  function commitPgSoon(){clearTimeout(pgTimer);pgTimer=setTimeout(commitPg,400);}
  function click(e){const b=e.target.closest('[data-growth]');if(!b||b.disabled)return;const [cmd,arg]=b.dataset.growth.split(':');try{
    if(cmd==='ext'){const a=String(b.dataset.growth.slice(4)).split('|'),X=(W.LineageGrowthExtraTabs||{})[a[0]];if(X){const r=X.click(a[1],a.slice(2).join('|'));if(r&&typeof r.then==='function')r.then(()=>{render();error('\u5df2\u6d17\u9ede\uff0c\u9ede\u6578\u5168\u90e8\u9000\u9084');},err=>error(err));}render();return;}
    if(cmd==='backup'){G.downloadBackup();return;}if(cmd==='close'){close();return;}if(cmd==='tab'){tab=arg;panel.querySelector('.growth-body').scrollTop=0;}if(cmd==='direction'){direction=arg;selected=arg+'.A.1';}if(cmd==='jobGroup')jobGroup=arg;
    if(cmd==='node'){selected=arg;if(V.state(G.read(player),draft,arg,player.rebirth||0)==='available'){draft=C.add(draft,arg);commitT();}}if(cmd==='j'&&G.read(player).unlocked&&!draft.j&&draft.order.length===3&&draft.order.every(d=>C.complete(draft,d,'K'))&&C.spent(draft)+3<=C.earned(G.read(player),player.rebirth||0)){draft.j=true;commitT();}
    if(cmd==='clearTalent')draft=C.copy(G.read(player).talent);if(cmd==='clearParagon')pg=C.copy(G.read(player).paragon.points);
    if(cmd==='wash'){const nm=arg==='talent'?'\u5929\u8ce6':'\u5dd4\u5cf0',wc=arg==='talent'?G.WASH:(G.paragonWash?G.paragonWash(G.read(player)):G.WASH);if(!confirm('\u82b1 '+wc.toLocaleString()+' \u8840\u9f8d\u947d\u6d17\u6389'+nm+'\u76ee\u524d\u7684\u5168\u90e8\u9ede\u6578\uff1f\n\u9ede\u6578\u6703\u5168\u90e8\u9000\u9084\uff0c\u8b93\u4f60\u91cd\u65b0\u914d\u4e00\u6b21\u3002'))return;G.respec(arg);draft=C.copy(G.read(player).talent);pg=C.copy(G.read(player).paragon.points);render();error(nm+'\u5df2\u6d17\u9ede\uff0c\u9ede\u6578\u5168\u90e8\u9000\u9084');return;}
    if(cmd==='pgstep'){W.__afkPgStep=arg==='all'?1e9:(Number(arg)||1);panel.querySelectorAll('[data-growth^="pgstep:"]').forEach(x=>x.classList.toggle('is-on',x.dataset.growth==='pgstep:'+arg));return;}   
    if(cmd==='pg+'||cmd==='pg-'){const g=G.read(player),d=C.paragon[arg];if(!g||!d)return;const used=Object.values(pg).reduce((a,b)=>a+b,0),n=pg[arg]||0;if(cmd==='pg+'&&g.unlocked&&used<g.paragon.level&&!((C.need?C.need(arg):d.need||0)>g.paragon.level)&&!(d.tester&&!(C.tester&&C.tester()))&&!(d.reqKey&&(pg[d.reqKey]||0)<d.reqPts)&&n<Math.min(C.PMAX||1000,Math.ceil(d.cap/d.step))){pg[arg]=n+Math.max(1,Math.min(W.__afkPgStep||1,g.paragon.level-used,Math.min(C.PMAX||1000,Math.ceil(d.cap/d.step))-n));commitPgSoon();}else if(cmd==='pg-')pg[arg]=Math.max(N0(g.paragon.points[arg]),n-1);V.updateParagon(panel,g,pg);return;}
    if(cmd==='saveTalent'){G.commitTalent(draft);draft=C.copy(G.read(player).talent);}if(cmd==='saveParagon'){G.commitParagon(pg);pg=C.copy(G.read(player).paragon.points);}
    if(cmd==='mushroom'){A.enterMushroom();close();W.LineageMobile?.go('adventure');return;}
    if(cmd==='start'){A.start([...panel.querySelectorAll('input[name="growth-job"]:checked')].map(x=>x.value),panel.querySelector('#growth-hardin').value);close();W.LineageMobile?.go('adventure');return;}
    if(cmd==='resume'){A.resume();close();return;}if(cmd==='pause')A.pause('\u73a9\u5bb6\u66ab\u505c');if(cmd==='cancel')A.cancel();render();if(cmd==='saveTalent'||cmd==='saveParagon')error('\u914d\u7f6e\u5df2\u4fdd\u5b58');
  }catch(err){error(err);}}
  function refreshSummary(){const host=document.getElementById('tab-stats');if(!host)return;let bar=document.getElementById('growth-launch');if(!bar){bar=document.createElement('div');bar.id='growth-launch';bar.className='growth-actions';bar.innerHTML=button('\u5929\u8ce6\u30fb\u5dd4\u5cf0','open');bar.addEventListener('click',e=>{if(e.target.closest('button'))open('talent');});host.prepend(bar);}}
  function clock(){let el=document.getElementById('growth-clock');if(mapState.current!==A.MAP){el?.remove();return;} const hd=document.getElementById('map-adventure-heading'),inHd=!!(hd&&hd.offsetParent),host=inHd?hd:document.getElementById('battle-view');if(!el){el=document.createElement('span');el.id='growth-clock';}if(host&&el.parentElement!==host)host.appendChild(el);el.classList.toggle('in-heading',inHd);try{const n=Math.ceil(A.remaining()/1000);const text='\u8611\u83c7\u79d8\u5883 '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(el.textContent!==text)el.textContent=text;}catch(e){el.textContent='\u526f\u672c\u6642\u9593\u7d00\u9304\u7570\u5e38';}}
  const npc=W.interactNPC;if(npc)W.interactNPC=function(id){const result=npc.apply(this,arguments);if(id===W.__afkExpedition?.NPC_ID){const host=document.getElementById('afk-exped');if(host&&!host.querySelector('[data-growth-entry]')){const b=document.createElement('button');b.className='btn';b.dataset.growthEntry='activities';b.textContent='\u79d8\u5883\u8207\u81ea\u52d5\u9060\u5f81';b.onclick=()=>{W.closeNpcInteraction?.();open('activities');};host.prepend(b);}}return result;};
  W.LineageGrowthUI={open,close,render,refreshSummary,clock};refreshSummary();
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel)close();});
})(window);

}catch(e){try{console.error("[pack] merged/growth-ui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
