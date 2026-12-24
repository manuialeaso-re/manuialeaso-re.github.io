 
;try{ 
(function(W){
  'use strict';
  const A=W.AFK_TTMI_ITEMS,crystal='ttmi_7102';if(!A)return;
  const heirs=Object.fromEntries([410,412,414,416,418,420,422].map(n=>['ttmi_'+n,true]));
  const materials=['earth','water','wind','fire'].map(k=>'afk_contempt_'+k);
  const bosses=['ant_antharas_s7','cr_fafurion_d7','cr_lindvior_d7','cr_valakas_d7'];
  const rates={};
  for(const rows of Object.values(MOB_DROPS))for(const e of rows)if(heirs[e[0]])rates[e[0]]=Math.max(rates[e[0]]||0,e[1]);
  A.dragonOnly(heirs);
  
  for(let i=A.recipes.length-1;i>=0;i--)if(A.recipes[i].result===crystal)A.recipes.splice(i,1);
  for(const id of materials){if(!DB.items[id])throw Error('Missing dragon crystal: '+id);A.recipes.push({result:crystal,req:[{id,cnt:100}],yield:1,ttmiRecipeKind:'refine',ttmiServiceFee:0,dragonCrystalOnly:true});}
  
  for(const {id} of A.junk()){const d=DB.items[id];if(d)d.d=String(d.d||'').replace(/\u53ef\u4ea4\u7d66\u6750\u6599\u5de5\u574a\uff1a[^\u3002\n]*\u63d0\u7149\u70ba 1 \u500b\u9b54\u6cd5\u7d50\u6676\u9ad4\u3002/g,'\u53e4\u7269\u5b78\u8005\u59d4\u8a17\u6750\u6599\uff0c\u53ef\u4ea4\u7d66\u5947\u5ca9\u7684\u53e4\u7269\u5b78\u8005 \u585e\u52d2\u65af\u3002');}
  function restrictDrops(){
    for(const table of [MOB_DROPS,DARK_WEAPON_DROPS,DARK_CRYSTAL_DROPS,DRAGON_DROPS,WARRIOR_DROPS,MEM_DROPS])for(const rows of Object.values(table))for(let i=rows.length-1;i>=0;i--)if(heirs[rows[i][0]])rows.splice(i,1);
    for(const id of bosses){const m=DB.mobs[id];if(!m)throw Error('Missing dragon final boss: '+id);const rows=MOB_DROPS[m.n]||(MOB_DROPS[m.n]=[]);for(const item of Object.keys(heirs))rows.push([item,rates[item]||.15]);}
    if(typeof buildRecipeIndex==='function')buildRecipeIndex();
  }
  for(const id of Object.keys(heirs)){const d=DB.items[id];if(d){d.ttmiDragonOnly=true;d.d=String(d.d||'')+'\u3010\u53d6\u5f97\u3011\u50c5\u56db\u9f8d\u526f\u672c\u6700\u7d42\u982d\u76ee\u6389\u843d\uff1b\u5de5\u5320\u85a9\u514b\u4e0d\u518d\u88fd\u4f5c\u3002';}}
  DB.items[crystal].d=String(DB.items[crystal].d||'')+'\u3010\u85a9\u514b\u88fd\u4f5c\u3011\u4efb\u4e00\u7a2e\u6ec5\u9b54\u8511\u8996\u6c34\u6676\uff08\u5730\uff0f\u6c34\uff0f\u98a8\uff0f\u706b\uff09100 \u500b\u5408\u6210 1 \u500b\uff1b\u539f\u6709\u734e\u52f5\u4f86\u6e90\u4fdd\u7559\u3002';
  const oldFilter=W.__afkDropListFilter;W.__afkDropListFilter=function(m,list){const rows=oldFilter?oldFilter.apply(this,arguments)||list:list;const maps=['antharas_nest_1','antharas_nest_2','antharas_nest_3','antharas_lair'].concat(Object.values(W.__afkCorrupt.areasOf).flat());return maps.includes(mapState.current)?rows:rows.filter(e=>!heirs[e[0]]);};
  restrictDrops();W.addEventListener('load',restrictDrops);
  W.LineageDragonWorkshop={crystal,materials,heirs:Object.keys(heirs),bosses,restrictDrops};
})(window);

}catch(e){try{console.error("[pack] merged/dragon-workshop.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
 
(function(root,factory){var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LineageGrowthCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const directions={melee:'\u8fd1\u6230',ranged:'\u9060\u653b',magic:'\u6cd5\u8853',defense:'\u5b88\u79a6',support:'\u5354\u5f8b',minions:'\u99ad\u9748',movement:'\u79fb\u52d5'};
  const sections={A:[5,1],B:[5,1],N1:[5,2],N2:[5,2],N3:[3,3],K:[1,5]};
  
  
  const smallNodes={
    melee:{A:[{meleeDirect:.5},{meleeDirect:3,meleeCritDmg:5}],B:[{meleeHit:1},{meleeHit:3,meleeCritDmg:5}],N1:[{meleeSkill:2},{meleeSkill:6,meleeCritDmg:5}],N2:[{meleeCrit:.5},{meleeCrit:1.5,meleeCritDmg:5}]},
    ranged:{A:[{rangedDirect:.5},{rangedDirect:3,rangedCritDmg:5}],B:[{rangedHit:1},{rangedHit:3,rangedCritDmg:5}],N1:[{rangedSkill:2},{rangedSkill:6,rangedCritDmg:5}],N2:[{rangedCrit:.5},{rangedCrit:1.5,rangedCritDmg:5}]},
    magic:{A:[{magicDirect:1},{magicDirect:3,magicCritDmg:5}],B:[{mp:1},{mp:3,mpRegen:2}],N1:[{magicSkill:2},{magicSkill:6,magicCritDmg:5}],N2:[{mpRegen:2},{mpRegen:6,mp:1}]},
    defense:{A:[{hp:1},{hp:3,mr:2}],B:[{mr:2},{mr:6,hp:1}],N1:[{normalReduction:.5},{normalReduction:1.5,mr:2}],N2:[{resist:2},{resist:6,hp:1}]},
    support:{A:[{healing:1.5},{healing:4.5,buffDuration:2}],B:[{buffDuration:2},{buffDuration:6,healing:1.5}],N1:[{buffPower:1},{buffPower:3,healing:1.5}],N2:[{healCost:1},{healCost:3,healing:1.5}]},
    minions:{A:[{petDamage:1.5},{petDamage:4.5,petHit:1}],B:[{petHp:2},{petHp:6,petHit:1}],N1:[{petHit:1},{petHit:3,petDamage:1.5}],N2:[{petAreaReduction:1},{petAreaReduction:3,petHp:2}]},
    movement:{A:[{speed:1},{speed:3,weight:2}],B:[{weight:2},{weight:6,speed:1}],N1:[{speed:2},{speed:6,weight:2}],N2:[{killSpeed:2},{killSpeed:6,weight:2}]}
  };
  const nodeLabels={meleeDirect:['\u8fd1\u6230\u76f4\u63a5\u50b7\u5bb3','%'],rangedDirect:['\u9060\u653b\u76f4\u63a5\u50b7\u5bb3','%'],magicDirect:['\u6cd5\u8853\u76f4\u63a5\u50b7\u5bb3','%'],meleeSkill:['\u8fd1\u6230\u653b\u64ca\u6280\u80fd\u50b7\u5bb3','%'],rangedSkill:['\u9060\u653b\u653b\u64ca\u6280\u80fd\u50b7\u5bb3','%'],magicSkill:['\u653b\u64ca\u9b54\u6cd5\u50b7\u5bb3','%'],meleeHit:['\u8fd1\u6230\u547d\u4e2d',''],rangedHit:['\u9060\u653b\u547d\u4e2d',''],meleeCrit:['\u8fd1\u6230\u7206\u64ca\u7387',' \u767e\u5206\u9ede'],rangedCrit:['\u9060\u653b\u7206\u64ca\u7387',' \u767e\u5206\u9ede'],meleeCritDmg:['\u8fd1\u6230\u7206\u64ca\u50b7\u5bb3',' \u767e\u5206\u9ede'],rangedCritDmg:['\u9060\u653b\u7206\u64ca\u50b7\u5bb3',' \u767e\u5206\u9ede'],magicCritDmg:['\u6cd5\u8853\u7206\u64ca\u50b7\u5bb3',' \u767e\u5206\u9ede'],hp:['HP \u4e0a\u9650','%'],mp:['MP \u4e0a\u9650','%'],mpRegen:['MP \u81ea\u7136\u6062\u5fa9\u91cf','%'],mr:['\u9b54\u9632',''],resist:['\u706b\uff0f\u6c34\uff0f\u98a8\uff0f\u5730\u6297\u6027\u5404',''],normalReduction:['\u53d7\u5230\u666e\u653b\u50b7\u5bb3','%',true],healing:['\u81ea\u5df1\u65bd\u653e\u7684\u6cbb\u7642\u91cf','%'],buffDuration:['\u81ea\u5df1\u65bd\u653e\u7684\u589e\u76ca\u6301\u7e8c\u6642\u9593','%'],buffPower:['\u81ea\u5df1\u65bd\u653e\u7684\u6578\u503c\u589e\u76ca\u6548\u679c','%'],healCost:['\u6cbb\u7642\u6280\u80fd MP \u6210\u672c','%',true],petDamage:['\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269\u50b7\u5bb3','%'],petHp:['\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269 HP','%'],petHit:['\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269\u547d\u4e2d',''],petAreaReduction:['\u81ea\u5df1\u53ec\u559a\u7269\uff0f\u5bf5\u7269\u53d7\u5230\u7bc4\u570d\u50b7\u5bb3','%',true],speed:['\u79fb\u52d5\u901f\u5ea6','%'],weight:['\u8ca0\u91cd\u4e0a\u9650','%'],killSpeed:['\u64ca\u6bba\u5f8c 3 \u79d2\u79fb\u901f','%\uff08\u91cd\u8907\u64ca\u6bba\u53ea\u5237\u65b0\u6642\u9593\uff09']};
  function enhanced(id){const n=node(id);return !!(n&&smallNodes[n.direction][n.section]&&n.index===(n.section==='A'||n.section==='B'?5:1));}
  function nodeEffects(id){const n=node(id),p=n&&smallNodes[n.direction][n.section];return p?{...p[enhanced(id)?1:0]}:{};}
  function nodeDescription(id){return Object.entries(nodeEffects(id)).map(([k,v])=>{const [label,unit,negative]=nodeLabels[k];return label+' '+(negative?'\u2212':'+')+v+unit;}).join('\u3001');}
  function talentEffects(t){const result={};for(const id of new Set(t.nodes))for(const[k,v]of Object.entries(nodeEffects(id)))result[k]=(result[k]||0)+v;return result;}
  const paragon={
    movement:{name:'\u79fb\u52d5',step:1.5,cap:150},trueDamage:{name:'\u771f\u5be6\u50b7\u5bb3',step:.2,cap:15},trueDefense:{name:'\u771f\u5be6\u6e1b\u50b7',step:.2,cap:15},
    hp:{name:'\u5805\u97cc',step:.4,cap:15},mp:{name:'\u5fc3\u667a',step:.4,cap:15},physical:{name:'\u6b66\u52c7',step:.2,cap:8},magic:{name:'\u79d8\u6cd5',step:.2,cap:8},
    companions:{name:'\u7f88\u7d46',step:.3,cap:15},healing:{name:'\u795d\u79b1',step:.2,cap:15},curse:{name:'\u6291\u5492',step:.5,cap:Infinity},
    
    bloodline:{name:'\u547d\u8108',step:1/65,cap:1,once:65},starInherit:{name:'\u7e7c\u627f\u7e41\u661f',step:1,cap:4,unit:' \u9ede',reqKey:'bloodline',reqPts:65},
    
    spread:{name:'\u50b7\u5bb3\u64f4\u6563',step:.1,cap:15,need:1000},debuff:{name:'\u5c0d\u8ca0\u9762\u72c0\u614b',step:.1,cap:15,need:1000},dot:{name:'\u5c0d\u6d41\u8840\u4e2d\u6bd2',step:.1,cap:15,need:1000},weak:{name:'\u5c0d\u5c6c\u6027\u5f31\u9ede',step:.1,cap:15,need:1000},
    boss:{name:'\u5c0d\u982d\u76ee',step:.1,cap:15,need:1000},bossDef:{name:'\u982d\u76ee\u6e1b\u50b7',step:.1,cap:15,need:1000,neg:true},stats:{name:'\u516d\u9805\u80fd\u529b',step:1,cap:50,need:1000,unit:' \u9ede'},cdr1:{name:'\u65bd\u6cd5\u51b7\u537b \u2160',step:.1,cap:5,need:1000,neg:true},
    
    lbUp:{name:'\u9650\u754c\u89e3\u653e\u63d0\u5347',step:.1,cap:15,need:2000},chase:{name:'\u8ffd\u64ca',step:.1,cap:15,need:2000},critDmg:{name:'\u7206\u64ca\u50b7\u5bb3',step:.1,cap:50,need:2000},cdr2:{name:'\u65bd\u6cd5\u51b7\u537b \u2161',step:.1,cap:5,need:2000,neg:true},
    finalDef:{name:'\u6700\u7d42\u6e1b\u50b7',step:.1,cap:5,need:2000,neg:true},finalDmg:{name:'\u6700\u7d42\u50b7\u5bb3',step:.1,cap:5,need:2000},leech:{name:'\u50b7\u5bb3\u8f49\u63db HP',step:.1,cap:5,need:2000},
    
    abnDur:{name:'\u7570\u5e38\u72c0\u614b\u6301\u7e8c\u6642\u9593',step:.1,cap:15,need:3000},abnRes:{name:'\u7570\u5e38\u72c0\u614b\u62b5\u6297\u6a5f\u7387',step:.1,cap:15,need:3000,unit:' \u767e\u5206\u9ede'},dmgAll:{name:'\u9020\u6210\u7684\u50b7\u5bb3',step:.1,cap:15,need:3000},finalDmg2:{name:'\u6700\u7d42\u50b7\u5bb3 \u2161',step:.1,cap:5,need:3000},
    minDef:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u53d7\u5230\u7684\u50b7\u5bb3',step:.1,cap:10,need:3000,neg:true},minDmg:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u9020\u6210\u7684\u50b7\u5bb3',step:.1,cap:10,need:3000},minChase:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u8ffd\u64ca\u6a5f\u7387',step:.1,cap:10,need:3000},
    minRecast:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269 \u65bd\u653e\u7b2c\u4e8c\u6b21\u6cd5\u8853',step:.1,cap:15,need:3000},minFinalDef:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u6700\u7d42\u6e1b\u50b7',step:.1,cap:5,need:3000,neg:true},
    
    dmgTaken:{name:'\u53d7\u5230\u7684\u50b7\u5bb3',step:.1,cap:10,need:4000,neg:true},antiCrit:{name:'\u6297\u66b4\uff08\u6575\u4eba\u7206\u64ca\u7387\uff09',step:.1,cap:10,need:4000,neg:true,unit:' \u767e\u5206\u9ede'},heavyDef:{name:'\u53d7\u5230\u7684\u91cd\u64ca\u50b7\u5bb3',step:.1,cap:20,need:4000,neg:true},critDef:{name:'\u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3',step:.1,cap:20,need:4000,neg:true},finalDef2:{name:'\u6700\u7d42\u6e1b\u50b7 \u2161',step:.1,cap:5,need:4000,neg:true},
    minHeavyDef:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u53d7\u5230\u7684\u91cd\u64ca\u50b7\u5bb3',step:.1,cap:10,need:4000,neg:true},minCritDef:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u53d7\u5230\u7684\u7206\u64ca\u50b7\u5bb3',step:.1,cap:10,need:4000,neg:true},minAntiCrit:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u5b88\u885b \u6297\u66b4',step:.1,cap:10,need:4000,neg:true,unit:' \u767e\u5206\u9ede'},
    cdr3:{name:'\u65bd\u6cd5\u51b7\u537b \u2162',step:.1,cap:5,need:4000,neg:true},
    
    pexp:{name:'\u5dd4\u5cf0\u7d93\u9a57',step:.1,cap:30},
    
    sunShare:{name:'\u592a\u967d\u795e\u7d93\u9a57\u5206\u4eab\uff08\u50ad\u5175\uff09',step:1,cap:600,unit:' \u9ede'},
    
    
    vein:{name:'\u547d\u8108\u30fb\u5718\u968a',step:1/65,cap:1,once:65,reqKey:'bloodline',reqPts:65,tester:1,grp:'\u547d\u8108\u8207\u661f\u8108'},
    star:{name:'\u661f\u8108\u30fb\u55ae\u4eba',step:1/100,cap:1,once:100,reqKey:'vein',reqPts:65,tester:1,grp:'\u547d\u8108\u8207\u661f\u8108'},
    cBase:{name:'\u8077\u696d\u5e95\u6548\u679c',step:.1,cap:20,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},cCore:{name:'\u6d41\u6d3e\u6838\u5fc3\u6548\u679c',step:.1,cap:20,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},
    cSkill:{name:'\u6d41\u6d3e\u6280\u80fd\u50b7\u5bb3',step:.1,cap:10,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},cChain:{name:'\u9023\u6253 2 \u4e0b\u7684\u6a5f\u7387',step:.05,cap:5,unit:' \u767e\u5206\u9ede',tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},
    cCombo:{name:'\u96d9\u6838\u5171\u632f\u51b7\u537b',step:.1,cap:10,unit:' \u79d2',neg:true,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},cBlood:{name:'\u8840\u8108\u6548\u679c',step:.1,cap:15,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},
    cVein:{name:'\u547d\u8108\u30fb\u661f\u8108\u6548\u679c',step:.1,cap:15,tester:1,grp:'A. \u6d41\u6d3e\u6838\u5fc3',sg:'A'},
    bMix:{name:'\u6df7\u50b7\u5171\u9cf4\u52a0\u6210',step:.05,cap:5,tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},bVuln:{name:'\u6613\u50b7\u5408\u8a08\u4e0a\u9650',step:.05,cap:10,unit:' \u767e\u5206\u9ede',tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},
    bEle:{name:'\u5c6c\u6027\u50b7\u5bb3',step:.1,cap:15,tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},bPen:{name:'\u5c6c\u6027\u6297\u6027\u7a7f\u900f',step:.2,cap:40,unit:' \u9ede',tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},
    bWeak:{name:'\u5c6c\u6027\u5f31\u9ede\u6548\u679c',step:.1,cap:15,tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},bWpnEle:{name:'\u6b66\u5668\u5c6c\u6027\u6bcf\u968e\u52a0\u6210',step:.01,cap:1,unit:' \u767e\u5206\u9ede',tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},
    bDot:{name:'\u4e2d\u6bd2\uff0b\u51fa\u8840\u6bcf\u79d2\u4e0a\u9650',step:.1,cap:10,tester:1,grp:'B. \u6df7\u50b7\u8207\u5c6c\u6027',sg:'B'},
    mStat:{name:'\u50ad\u5175\u5f97\u5230\u4f60\u7684\u80fd\u529b',step:.02,cap:5,tester:1,grp:'C. \u540c\u4f34',share:1},mUlt:{name:'\u50ad\u5175\u5927\u7d55\u51b7\u537b',step:.1,cap:10,neg:true,tester:1,grp:'C. \u540c\u4f34',share:1},
    mChain:{name:'\u5bf5\u7269\u30fb\u53ec\u559a\u7269\u30fb\u8b77\u885b \u9023\u6253 2 \u4e0b',step:.05,cap:5,unit:' \u767e\u5206\u9ede',tester:1,grp:'C. \u540c\u4f34',share:1},mHp:{name:'\u540c\u4f34\u6700\u5927 HP',step:.1,cap:20,tester:1,grp:'C. \u540c\u4f34',share:1},
    mCap:{name:'\u53ec\u559a\u4e0a\u9650',step:.01,cap:2,unit:' \u96bb',tester:1,grp:'C. \u540c\u4f34',share:1,floor:1},mRevive:{name:'\u540c\u4f34\u5fa9\u6d3b\u6642\u9593',step:.1,cap:15,neg:true,tester:1,grp:'C. \u540c\u4f34',share:1},
    rProc:{name:'\u907a\u7269\u7279\u6548\u89f8\u767c\u6a5f\u7387',step:.01,cap:2,unit:' \u767e\u5206\u9ede',tester:1,grp:'D. \u907a\u7269',sg:'D'},rAsc:{name:'\u6607\u83ef\u652f\u914d\u6548\u679c',step:.1,cap:15,tester:1,grp:'D. \u907a\u7269',sg:'D'},
    rAffix:{name:'\u7b2c\u4e8c\u3001\u7b2c\u4e09\u8a5e\u7db4\u6548\u679c',step:.1,cap:15,tester:1,grp:'D. \u907a\u7269',sg:'D'},rWpn:{name:'\u6b66\u5668\u7279\u6548\u50b7\u5bb3',step:.1,cap:20,tester:1,grp:'D. \u907a\u7269',sg:'D'},
    rSave:{name:'\u907a\u7269\u4fdd\u547d\u6548\u679c\u51b7\u537b',step:.1,cap:20,neg:true,tester:1,grp:'D. \u907a\u7269',sg:'D'},
    xImmortal:{name:'\u9802\u9ede\u30fb\u4e0d\u673d',step:1/250,cap:1,once:250,hard:2000,tester:1,grp:'E. \u9802\u9ede\uff08\u5dd4\u5cf0 2000 \u7b49\uff09',share:1},xStop:{name:'\u9802\u9ede\u30fb\u6642\u505c',step:1/250,cap:1,once:250,hard:2000,tester:1,grp:'E. \u9802\u9ede\uff08\u5dd4\u5cf0 2000 \u7b49\uff09',share:1},
    xAll:{name:'\u9802\u9ede\u30fb\u842c\u8c61',step:1/250,cap:1,once:250,hard:2000,tester:1,grp:'E. \u9802\u9ede\uff08\u5dd4\u5cf0 2000 \u7b49\uff09',share:1},xAura:{name:'\u9802\u9ede\u30fb\u5dd4\u5cf0\u5149\u74b0',step:1/250,cap:1,once:250,hard:2000,tester:1,grp:'E. \u9802\u9ede\uff08\u5dd4\u5cf0 2000 \u7b49\uff09',share:1},
    shareAll:{name:'\u5171\u4eab\u89e3\u653e',step:1/100,cap:1,once:100,hard:3000,tester:1,grp:'\u5171\u4eab\u89e3\u653e\uff08\u5dd4\u5cf0 3000 \u7b49\uff09'},
    
    shareA:{name:'\u5171\u4eab\u89e3\u653e\u30fb\u6d41\u6d3e\u6838\u5fc3',step:1/300,cap:1,once:300,hard:3000,reqKey:'shareAll',reqPts:100,tester:1,grp:'\u5171\u4eab\u89e3\u653e\uff08\u5dd4\u5cf0 3000 \u7b49\uff09'},
    shareB:{name:'\u5171\u4eab\u89e3\u653e\u30fb\u6df7\u50b7\u8207\u5c6c\u6027',step:1/500,cap:1,once:500,hard:3000,reqKey:'shareA',reqPts:300,tester:1,grp:'\u5171\u4eab\u89e3\u653e\uff08\u5dd4\u5cf0 3000 \u7b49\uff09'},
    shareD:{name:'\u5171\u4eab\u89e3\u653e\u30fb\u907a\u7269',step:1/800,cap:1,once:800,hard:3000,reqKey:'shareB',reqPts:500,tester:1,grp:'\u5171\u4eab\u89e3\u653e\uff08\u5dd4\u5cf0 3000 \u7b49\uff09'}
  };
  
  const tester=()=>true;   
  function need(k){const d=paragon[k];if(!d)return 0;if(d.hard)return d.hard;if(!d.need)return 0;return tester()?Math.min(d.need,500):d.need;}
  const PMAX_HARD=10000;   
  const pmax=()=>tester()?10000:5000;   
  
  
  
  
  function levelMult(lv){lv=lv||1;if(lv<=1000)return 0.7;if(lv<=5000)return Math.round(0.7*lv)/1000;return Math.round(0.7*lv*(1+(lv-5000)/2000))/1000;}
  const integer=n=>Number.isSafeInteger(n)&&n>=0;
  const copy=x=>JSON.parse(JSON.stringify(x));
  function fresh(level){return {v:1,maxLevel:Math.max(1,Math.min(200,Math.floor(Number(level)||1))),unlocked:false,talent:{order:[],nodes:[],j:false},paragon:{level:0,xp:0,points:{}}};}
  function earned(g,rebirth){return Math.max(0,Math.min(100,g.maxLevel-100))+(rebirth>=1?15:0)+(rebirth>=2?20:0);}
  function reconcile(p){const g=p.growth||fresh(Math.max(Number(p.lv)||1,p.rebirth>=2?150:p.rebirth>=1?100:1));const candidate={...g,maxLevel:Math.max(g.maxLevel,Math.min(200,Math.floor(Number(p.lv)||1))),unlocked:!!g.unlocked||Number(p.lv)>=100};return valid(candidate,Number(p.rebirth)||0)?candidate:null;}
  function node(id){const m=/^(melee|ranged|magic|defense|support|minions|movement)\.(A|B|N1|N2|N3|K)\.([1-5])$/.exec(id);if(!m||+m[3]>sections[m[2]][0])return null;return {id,direction:m[1],section:m[2],index:+m[3],cost:sections[m[2]][1]};}
  function spent(t){return t.nodes.reduce((n,id)=>n+(node(id)||{cost:Infinity}).cost,0)+(t.j?3:0);}
  function complete(t,d,s){return Array.from({length:sections[s][0]},(_,i)=>`${d}.${s}.${i+1}`).every(id=>t.nodes.includes(id));}
  function canAdd(t,id){
    const n=node(id);if(!n||t.nodes.includes(id))return false;
    const pos=t.order.indexOf(n.direction);
    if(pos<0){if(t.order.length>=3||t.order.length&&!complete(t,t.order[t.order.length-1],'K'))return false;}
    if(pos>=0&&t.order.slice(0,pos).some(d=>!complete(t,d,'K')))return false;
    if(n.index>1&&!t.nodes.includes(`${n.direction}.${n.section}.${n.index-1}`))return false;
    const pre={N1:['A'],N2:['B'],N3:['A','B','N1','N2'],K:['N3']}[n.section]||[];
    return pre.every(s=>complete(t,n.direction,s));
  }
  function add(t,id){if(!canAdd(t,id))throw Error('\u5c1a\u672a\u6eff\u8db3\u524d\u7f6e\u7bc0\u9ede');const out=copy(t),n=node(id);if(!out.order.includes(n.direction))out.order.push(n.direction);out.nodes.push(id);return out;}
  function validTalent(t){
    if(!t||!Array.isArray(t.order)||!Array.isArray(t.nodes)||typeof t.j!=='boolean'||new Set(t.order).size!==t.order.length||t.order.length>3)return false;
    let q={order:[],nodes:[],j:false};try{for(const id of t.nodes)q=add(q,id);}catch(e){return false;}
    return JSON.stringify(q.order)===JSON.stringify(t.order)&&(!t.j||t.order.length===3&&t.order.every(d=>complete(t,d,'K')));
  }
  const N0=x=>Number(x)||0;
  function valid(g,rebirth){
    if(!g||g.v!==1||!integer(g.maxLevel)||g.maxLevel<1||g.maxLevel>200||!validTalent(g.talent)||spent(g.talent)>earned(g,rebirth))return false;
    const p=g.paragon;if(!p||!integer(p.level)||p.level>PMAX_HARD||!Number.isFinite(p.xp)||p.xp<0||!p.points||Array.isArray(p.points))return false;
    return Object.keys(p.points).every(k=>paragon[k]&&integer(p.points[k])&&p.points[k]<=Math.min(PMAX_HARD,Math.ceil(paragon[k].cap/paragon[k].step-1e-9))&&(!p.points[k]||p.level>=Math.min(paragon[k].hard||paragon[k].need||0,paragon[k].hard?paragon[k].hard:500))&&(!p.points[k]||!paragon[k].reqKey||N0(p.points[paragon[k].reqKey])>=paragon[k].reqPts))&&Object.values(p.points).reduce((a,b)=>a+b,0)<=p.level;
  }
  function value(g,k){const d=paragon[k];if(!d||g.paragon.level<need(k)||d.tester&&!tester())return 0;const v=Math.min(d.cap,Math.round((g.paragon.points[k]||0)*d.step*1000)/1000);return d.floor?Math.floor(v):v;}
  function xpCost(rebirth,e100,lv){if(!Number.isSafeInteger(e100)||e100<=0)throw Error('E100 \u7121\u6548');return Math.round(e100*(rebirth>=2?3:2)*levelMult(lv||1));}
  function gain(g,amount,rebirth,level,e100){
    const PMAX=pmax();if(rebirth<1||level<100||g.paragon.level>=PMAX||!Number.isFinite(amount)||amount<=0)return 0;
    const p=g.paragon;let total=p.xp+amount,n=0;
    while(p.level<PMAX){const cost=xpCost(rebirth,e100,p.level+1);if(total<cost)break;total-=cost;p.level++;n++;}
    p.xp=p.level===PMAX?0:total;return n;
  }
  function trueAmount(weaponMax,primaryConverted,panelDamage,panelPrimary,rate){return Math.max(0,Math.floor((Math.max(0,weaponMax)+primaryConverted+(panelDamage-panelPrimary))*rate/100));}
  function movement(g){const t=g.talent,e=talentEffects(t),n=['movement.N3.1','movement.N3.2'].filter(id=>t.nodes.includes(id)).length;return {speed:(e.speed||0)+n*10+value(g,'movement'),weight:(e.weight||0)+n*3,shortcut:t.nodes.includes('movement.N3.3'),killSpeed:e.killSpeed||0,core:complete(t,'movement','K')};}
  function dayKey(now){return new Date(now+8*3600000).toISOString().slice(0,10);}
  function quota(saved,now){const day=dayKey(now);if(!saved)return {day,used:0};if(saved.day>day)throw Error('\u7cfb\u7d71\u6642\u9593\u65e9\u65bc\u526f\u672c\u7d00\u9304\uff0c\u8acb\u6821\u6b63\u6642\u9593');if(saved.day!==day)return {day,used:0};if(!Number.isFinite(saved.used)||saved.used<0||saved.used>1800000)throw Error('\u526f\u672c\u6642\u9593\u7d00\u9304\u7570\u5e38');return {...saved};}
  return {get PMAX(){return pmax();},PMAX_HARD,need,tester,levelMult,directions,sections,paragon,fresh,earned,reconcile,node,spent,complete,canAdd,add,validTalent,valid,value,xpCost,gain,trueAmount,movement,dayKey,quota,copy,enhanced,nodeEffects,nodeDescription,talentEffects};
});

}catch(e){try{console.error("[pack] merged/growth-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
  'use strict';
  const C=W.LineageGrowthCore, backupKey='lineage_growth_transaction_backup_v1';
  
  try{localStorage.removeItem(backupKey);}catch(e){}
  let busy=false, action=null, preparing=false, prepared=null;
  const checked=new WeakMap();
  const N=n=>Number(n)||0, P=()=>typeof player==='undefined'?null:player;
  function read(p){
    if(!p||!p.cls||p.classicMode)return null;   
    
    try{if(W.__afkTpBad&&W.__afkTpBad(p,'growth')){const ov=document.getElementById('growth-overlay');if(!(ov&&!ov.hidden&&!ov.classList.contains('hidden')))return null;}}catch(e){}
    if(!p.growth||Number(p.lv)>p.growth.maxLevel||Number(p.lv)>=100&&!p.growth.unlocked){const next=C.reconcile(p);if(!next)return null;p.growth=next;}
    const g=p.growth;if(!g||typeof g!=='object'||!g.paragon||!g.paragon.points)return null;const mark=checked.get(g);if(!mark||mark.t!==g.talent||mark.p!==g.paragon.points){if(!C.valid(g,N(p.rebirth)))return null;checked.set(g,{t:g.talent,p:g.paragon.points});}
    return g;
  }
  function pct(p,k){const g=read(p);return g?C.value(g,k):0;}
  function sync(){const g=read(P());if(g&&W.LineageGrowthUI)W.LineageGrowthUI.refreshSummary();return g;}
  function gainOfflineXP(petExp){let n=Number(petExp)||0;const p=P();if(typeof W.__afkTtmiExpMult==='function')n*=W.__afkTtmiExpMult(p);if(typeof W.__afkExpShare==='function')n*=W.__afkExpShare(p);gainXP(Math.floor(n));}
  function gainXP(n){const p=P(),g=read(p);if(g){n=Math.floor(N(n)*(1+C.value(g,'pexp')/100)*(typeof W.__afkPgBuffMult==='function'?W.__afkPgBuffMult(p):1));C.gain(g,n,N(p.rebirth),N(p.lv),W.getExpReq(100));}}   
  const trackedKey=k=>k!==backupKey&&k!=='afk_clock_v1';
  function snapshot(){const out={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(trackedKey(k))out[k]=localStorage.getItem(k);}return out;}
  function restore(before,writes,put,remove){
    for(const [k,last] of writes){if(localStorage.getItem(k)!==last)throw Error('\u53e6\u4e00\u500b\u8996\u7a97\u5df2\u4fee\u6539\u8cc7\u6599\uff0c\u4fdd\u7559\u8f03\u65b0\u8cc7\u6599\u4e26\u63d0\u4f9b\u4ea4\u6613\u5099\u4efd');}
    for(const [k] of writes){if(k in before)put.call(localStorage,k,before[k]);else remove.call(localStorage,k);}
    for(const [k] of writes)if(localStorage.getItem(k)!==(k in before?before[k]:null))throw Error('\u56de\u5fa9\u56de\u8b80\u4e0d\u4e00\u81f4');
  }
  function transaction(label,fn,verifySaved){
    const p=P();if(busy||preparing&&!prepared||!p||p.dead||!currentSlot)throw Error('\u76ee\u524d\u7121\u6cd5\u4fdd\u5b58\u89d2\u8272\uff0c\u672a\u6263\u6b3e');
    const before=snapshot(),stateBefore={antharas:state.antharas,_antAdvance:state._antAdvance,_afkDragon:state._afkDragon,running:state.running},saved=saveStateJson();
    
    try{localStorage.removeItem(backupKey);}catch(e){}
    const writes=new Map(),proto=Storage.prototype,put=proto.setItem,remove=proto.removeItem;
    proto.setItem=function(k,v){const r=put.call(this,k,v);if(this===localStorage&&trackedKey(String(k)))writes.set(String(k),String(v));return r;};
    proto.removeItem=function(k){const r=remove.call(this,k);if(this===localStorage&&trackedKey(String(k)))writes.set(String(k),null);return r;};
    busy=true;
    try {
      const result=fn();if(saveGame()!==true)throw Error('\u5b58\u6a94\u5931\u6557');
      const wrapped=_saveUnwrap(_lzGet('lineage_idle_save_'+currentSlot));if(!wrapped.ok&&wrapped.signed)throw Error('\u5b58\u6a94\u7c3d\u7ae0\u4e0d\u7b26');
      const disk=JSON.parse(wrapped.payload);if(JSON.stringify(disk.p.growth)!==JSON.stringify(p.growth))throw Error('\u6210\u9577\u8cc7\u6599\u56de\u8b80\u4e0d\u7b26');
      if(typeof verifySaved==='function'&&verifySaved(disk,p)!==true)throw Error('\u4ea4\u6613\u8cc7\u6599\u56de\u8b80\u4e0d\u7b26');
      return result;
    } catch(e){
      Object.assign(state,stateBefore);const q=JSON.parse(saved);Object.keys(p).forEach(k=>{if(!(k in q.p))delete p[k];});Object.assign(p,q.p);
      Object.keys(mapState).forEach(k=>{if(!(k in q.ms))delete mapState[k];});Object.assign(mapState,q.ms);
      try{restore(before,writes,put,remove);}catch(r){throw Error(e.message+'\uff1b\u56de\u5fa9\u5931\u6557\uff0c\u8acb\u5f9e\u6210\u9577\u8996\u7a97\u4e0b\u8f09\u4ea4\u6613\u5099\u4efd\uff0c\u52ff\u7e7c\u7e8c\u904a\u6232\u3002');}
      throw e;
    }finally{proto.setItem=put;proto.removeItem=remove;busy=false;try{calcStats();updateUI();}catch(e){}}
  }
  async function transactionAsync(label,fn,verifySaved){
    const p=P(),slot=currentSlot;if(busy||preparing||!p||p.dead||!slot)throw Error('\u76ee\u524d\u7121\u6cd5\u4fdd\u5b58\u89d2\u8272\uff0c\u672a\u6263\u6b3e');
    preparing=true;const running=state.running;state.running=false;
    try{
      sync();
      
      
      if(typeof _lzWorkerRev!=='undefined')for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);_lzWorkerRev[k]=(_lzWorkerRev[k]||0)+1;}
      const stamp=()=>JSON.stringify({map:mapState.current,...Object.fromEntries(['cls','enSeed','name','lv','rebirth','exp','gold','inv','eq','growth','classPath','sherineMixed','dead'].map(k=>[k,p[k]]))});
      const before=snapshot(),saved=saveStateJson(),roleBefore=stamp(),receipt=await W.LineageBackups.save({format:W.LineageRecovery.ID,schema:1,createdAt:new Date().toISOString(),keys:before,changes:[],label,slot,role:saved},'game-transaction');
      if(!receipt?.verified||!receipt.id)throw Error('\u4ea4\u6613\u5099\u4efd\u672a\u9a57\u8b49\uff0c\u672a\u6263\u6b3e');
      if(P()!==p||currentSlot!==slot)throw Error('\u5099\u4efd\u671f\u9593\u89d2\u8272\u5df2\u5207\u63db\uff0c\u672a\u6263\u6b3e');
      if(stamp()!==roleBefore){const a=JSON.parse(roleBefore),b=JSON.parse(stamp()),changed=Object.keys(a).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));throw Error('\u5099\u4efd\u671f\u9593\u89d2\u8272\u5df2\u8b8a\u66f4\uff08'+changed.join('\u3001')+'\uff09\uff0c\u672a\u6263\u6b3e');}
      const after=snapshot();for(const k of new Set([...Object.keys(before),...Object.keys(after)]))if(k!=='fb5_active_role_sessions_v1'&&!/^afk_diag_/.test(k)&&before[k]!==after[k])throw Error('\u5099\u4efd\u671f\u9593\u8cc7\u6599\u5df2\u8b8a\u66f4\uff08'+k+'\uff09\uff0c\u672a\u6263\u6b3e');
      prepared=receipt;return transaction(label,fn,verifySaved);
    }finally{prepared=null;preparing=false;if(P()===p)state.running=running;}
  }
  function blood(){return (P().inv||[]).filter(i=>i.id==='afk_blood_dia').reduce((n,i)=>n+(i.cnt==null?1:N(i.cnt)),0);}
  function spendBlood(n){if(!busy||!Number.isSafeInteger(n)||n<=0)throw Error('\u8840\u9f8d\u947d\u6263\u6b3e\u5fc5\u9808\u5728\u5df2\u5099\u4efd\u7684\u5b58\u6a94\u4ea4\u6613\u5167\u57f7\u884c');if(blood()<n)throw Error('\u8840\u9f8d\u947d\u4e0d\u8db3\uff0c\u9700\u8981 '+n);for(const it of P().inv){if(it.id!=='afk_blood_dia')continue;const have=it.cnt==null?1:N(it.cnt),take=Math.min(have,n);it.cnt=have-take;n-=take;if(!n)break;}P().inv=P().inv.filter(i=>i.id!=='afk_blood_dia'||i.cnt>0);}
  function commitTalent(next){const g=read(P());if(!g||!g.unlocked)throw Error('\u4e00\u8f49 Lv100 \u958b\u653e');if(!C.validTalent(next)||C.spent(next)>C.earned(g,N(P().rebirth)))throw Error('\u5929\u8ce6\u9ede\u6578\u6216\u524d\u7f6e\u4e0d\u7b26');
    const changed=g.talent.nodes.some(id=>!next.nodes.includes(id))||g.talent.j&&!next.j;
    if(changed)throw Error('\u5df2\u4fdd\u5b58\u7684\u5929\u8ce6\u4e0d\u80fd\u62ff\u6389\uff1b\u8981\u91cd\u65b0\u914d\u9ede\u8acb\u6309\u300c\u6d17\u9ede\u300d\uff0850,000 \u8840\u9f8d\u947d\uff0c\u5168\u90e8\u9ede\u6578\u9000\u9084\uff09');
    return transaction('\u5929\u8ce6\u914d\u9ede',()=>{g.talent=C.copy(next);g.supportBuffs={};W.LineageTalents?.reset(P());});
  }
  function commitParagon(points){const g=read(P());if(!g||!g.unlocked||N(P().rebirth)<1||N(P().lv)<100)throw Error('\u4e00\u8f49 Lv100 \u958b\u653e');const candidate=C.copy(g);candidate.paragon.points=C.copy(points);if(!C.valid(candidate,N(P().rebirth)))throw Error('\u5dd4\u5cf0\u9ede\u6578\u6216\u4e0a\u9650\u4e0d\u7b26');
    const changed=Object.keys(g.paragon.points).some(k=>N(points[k])<g.paragon.points[k]);
    if(changed)throw Error('\u5df2\u4fdd\u5b58\u7684\u5dd4\u5cf0\u9ede\u6578\u4e0d\u80fd\u6e1b\u5c11\uff1b\u8981\u91cd\u65b0\u914d\u9ede\u8acb\u6309\u300c\u6d17\u9ede\u300d\uff08\u6bcf 1000 \u7b49 5 \u842c\u8840\u9f8d\u947d\uff0c\u5168\u90e8\u9ede\u6578\u9000\u9084\uff09');
    return transaction('\u5dd4\u5cf0\u914d\u9ede',()=>{g.paragon.points=C.copy(points);});
  }
  
  const WASH=50000;
  
  const paragonWash=g=>WASH*Math.max(1,Math.ceil(N(g&&g.paragon&&g.paragon.level)/1000));
  function respec(kind){const g=read(P());if(!g)throw Error('\u6210\u9577\u8cc7\u6599\u7570\u5e38');if(!g.unlocked)throw Error('\u4e00\u8f49 Lv100 \u958b\u653e');
    if(kind==='talent'){if(!g.talent.nodes.length&&!g.talent.j)throw Error('\u5929\u8ce6\u9084\u6c92\u6709\u914d\u9ede');return transaction('\u5929\u8ce6\u6d17\u9ede',()=>{spendBlood(WASH);g.talent={order:[],nodes:[],j:false};g.supportBuffs={};W.LineageTalents?.reset(P());});}
    if(kind==='paragon'){if(!Object.values(g.paragon.points).some(v=>N(v)>0))throw Error('\u5dd4\u5cf0\u9084\u6c92\u6709\u914d\u9ede');const cost=paragonWash(g);return transaction('\u5dd4\u5cf0\u6d17\u9ede',()=>{spendBlood(cost);g.paragon.points={};});}
    throw Error('\u672a\u77e5\u5206\u985e');}
  function statBase(p){const g=read(p);if(!g)return;const m=C.movement(g);p.d.moveSpeedPct=N(p.d.moveSpeedPct)+m.speed;}
  function weight(p,n){const g=read(p);return g?Math.floor(n*(1+C.movement(g).weight/100)):n;}
  function statFinal(p){const g=read(p);if(!g)return;p.mhp=Math.floor(p.mhp*(1+C.value(g,'hp')/100));p.mmp=Math.floor(p.mmp*(1+C.value(g,'mp')/100));if(W.LineageTalents)W.LineageTalents.passive(p);}
  function finalDefense(p,n){return Math.max(0,n*(1-pct(p,'trueDefense')/100));}
  function absolute(p,t,amount,kind){
    const ticks=state.ticks||0;if(!t||t._dead||t.curHp<=0)return 0;
    if(t._afkLockUntil>ticks||t._dsHolyUntil&&t._dsHolyUntil>=ticks||t.invulnerable||t.immune||t._invulnerable||t._timeSealed)return 0;
    const wall=t._reflectWall;if(wall&&wall.block&&wall.until>=ticks&&!(W.LineageClassCombat&&W.LineageClassCombat.broken(t,kind==='magic'?'magic':'phys')))return 0;
    for(const gate of W.LineageAbsoluteDamageGates||[])amount=Math.min(amount,Math.max(0,gate(p,t,amount,kind)));
    return Math.max(0,Math.floor(amount));
  }
  function secondaryHit(p,t,amount,kind){
    if(!p||p.dead||!t||t._dead||t.curHp<=0)return 0;
    
    amount=kind==='magic'?amount*(typeof mrMult==='function'?mrMult(N(t.mr)):1):Math.max(0,amount-(typeof mobHardSkin==='function'?mobHardSkin(t):N(t.dr)));
    amount=absolute(p,t,amount,kind);if(!amount)return 0;t.curHp-=amount;t.justHit='magic';if(typeof mobWake==='function')mobWake(t);
    if(t.curHp<=0){const i=mapState.mobs.indexOf(t);if(i>=0)killMob(i);}return amount;
  }
  function trueBase(p,t,kind){
    const d=p.d||{},w=p.eq&&p.eq.wpn&&DB.items[p.eq.wpn.id],channel=kind==='magic'?'magic':kind==='ranged'?'ranged':'melee';
    const main=p.cls==='elf'?'ranged':/^(mage|illusion)$/.test(p.cls)?'magic':'melee';
    const primary={melee:()=>getStrMeleeDmg(N(d.str)),ranged:()=>getDexRangedDmg(N(d.dex)),magic:()=>getIntMagicDmg(N(d.int))};
    return C.trueAmount(w?N(t.s==='L'?w.dmgL:w.dmgS):2,primary[main](),N(d[channel+'Dmg']),primary[channel](),pct(p,'trueDamage'));
  }
  function trueHit(c){
    const p=c.actor,t=c.target;if((typeof _royalFreeCast!=='undefined'&&_royalFreeCast)||!action||action.used||action.actor!==p||p!==P()||p.dead||!t||t._dead||t.curHp<=0||c.hit===false||c.direct===false||c.isDot||c.reflection||!['normal','auto','gm'].includes(c.origin||'normal')||c.generated)return 0;
    action.used=true;let amount=trueBase(p,t,c.kind);if(!amount)return 0;
    amount=absolute(p,t,amount,c.kind);
    if(!(amount>0))return 0;
    amount=Math.floor(amount);window.__dmgDot&&window.__dmgDot(t);t.curHp-=amount;t.justHit='magic';window.__dmgDot&&window.__dmgDot(t,'true',amount); if(typeof mobWake==='function')mobWake(t);
    if(typeof logCombat==='function'&&!state.ff)logCombat('<span class="text-cyan-300">\u5dd4\u5cf0\u771f\u50b7 '+amount+'</span>','player-special');
    
    if(t.curHp<=0&&!t._dead){const ix=mapState.mobs.indexOf(t);if(ix>=0)killMob(ix);}return amount;
  }
  function event(name,c){if(W.LineageTalents)W.LineageTalents.event(name,c);}
  W.LineageGrowth={read,pct,sync,gainXP,gainOfflineXP,transaction,transactionAsync,blood,spendBlood,commitTalent,commitParagon,respec,WASH,paragonWash,statBase,statFinal,weight,finalDefense,trueBase,trueHit,event,absolute,secondaryHit,backupKey};
  function wrap(name,fn){const old=W[name];if(typeof old==='function')W[name]=function(){return fn.call(this,old,arguments);};}
  for(const name of ['playerAttack','castSkill'])wrap(name,function(old,args){const parent=action;action=parent||{actor:P(),used:false};if(name==='playerAttack'&&W.LineageTalents)W.LineageTalents.beforeAttack(P());try{return old.apply(this,args);}finally{action=parent;}});
  wrap('loadGame',function(old,args){const r=old.apply(this,args);sync();return r;});
  wrap('saveGame',function(old,args){read(P());return old.apply(this,args);});
  wrap('checkLvUp',function(old,args){sync();const r=old.apply(this,args);sync();return r;});
  const R=W.AFK_RELIC_RUNTIME;if(R){
    function hookIncoming(){if(R.incoming._growthFinal)return;const old=R.incoming;
      const f=function(actor){let n;const before=GDeferred.depth;GDeferred.depth++;try{n=old.apply(this,arguments);}finally{GDeferred.depth=before;}return before?n:R.growthFinishIncoming(actor,finalDefense(actor,n));};f._growthFinal=true;R.incoming=f;
    }
    const GDeferred=W.LineageGrowthDeferred={depth:0};hookIncoming();W.addEventListener('load',hookIncoming);
  }
  
  W.LineageGrowth.downloadBackup=async function(){let s=localStorage.getItem(backupKey);if(!s)return;const record=JSON.parse(s);if(record.backupId)s=(await W.LineageBackups.read(record.backupId)).text;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/json'}));a.download='lineage-growth-transaction-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
})(window);

}catch(e){try{console.error("[pack] merged/growth-runtime.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
