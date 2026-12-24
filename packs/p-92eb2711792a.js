 
;try{ 
(function(root,factory){'use strict';if(typeof module==='object'&&module.exports)module.exports=factory;else root.LineageClassCore=factory(root.LineageClassCatalog);})(typeof globalThis!=='undefined'?globalThis:this,function(D){
 'use strict';
 const copy=v=>JSON.parse(JSON.stringify(v)),integer=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 
 for(const t of D.trees){const i=t.skills.findIndex(s=>s.breakImmunity&&!s.breachPair);if(i<0||t.skills.some(s=>s.breachPair))continue
  const s=t.skills[i],op=s.plan.ops.find(o=>o.kind==='breach');if(!op)continue
  const tag=m=>m==='magic'?'\u7834\u9b54':'\u7834\u7269',base=String(s.name).replace(/\u30fb(\u7834\u9b54|\u7834\u7269)$/,''),alt=JSON.parse(JSON.stringify(s)),other=op.mode==='magic'?'phys':'magic'
  s.name=base+'\u30fb'+tag(op.mode);s.breachPair=s.id+'_x';s.breachMode=op.mode
  alt.id=s.id+'_x';alt.name=base+'\u30fb'+tag(other);alt.breakImmunity=other==='magic'?'\u9b54\u6cd5\u514d\u75ab':'\u7269\u7406\u514d\u75ab';alt.breachPair=s.id;alt.breachMode=other;alt.breachAlt=true;alt.plan.ops.forEach(o=>{if(o.kind==='breach')o.mode=other})
  t.skills.splice(i+1,0,alt)}
 
 const routes={
  v3_knight_0:{damage:'element'}, v3_elf_8:{hit:'ranged'}, v3_elf_11:{damage:'rangedElement'},
  v3_mage_12:{hit:'magic',damage:'magic'}, v3_mage_15:{damage:'magic'},
  v3_warrior_20:{hit:'melee',damage:'heavy'}, v3_warrior_23:{damage:'melee'},
  v3_dragon_25:{reduction:'element'}, v3_illusion_28:{damage:'magic'}, v3_illusion_31:{damage:'magic'}
 };
 for(const route of D.trees){
  for(const s of route.skills.filter(s=>s.type==='\u5149\u74b0'&&s.stage===2)){
   for(const op of s.plan.ops){
    if(routes[route.id]?.[op.key])op.filter=routes[route.id][op.key];
    if(route.id==='v3_mage_14')op.summonsOnly=true;
   }
  }
 }
 const trees=new Map(D.trees.map(t=>[t.id,t])),skills=new Map(D.trees.flatMap(t=>t.skills.map(s=>[s.id,{...s,tree:t.id}])));
 const CLS={knight:'\u9a0e\u58eb',royal:'\u738b\u65cf',elf:'\u5996\u7cbe',mage:'\u6cd5\u5e2b',dark:'\u9ed1\u6697\u5996\u7cbe',warrior:'\u6230\u58eb',dragon:'\u9f8d\u9a0e\u58eb',illusion:'\u5e7b\u8853\u58eb'};
 function fail(message){throw Error(message);}
 function get(p){return p&&p.classPath||null;}
 function tree(p){const v=get(p);return v&&trees.get(v.route)||null;}
 function valid(p){const v=get(p);if(!v)return true;const t=trees.get(v.route);if(!t||t.base!==p.cls||v.version!==1||!integer(v.stage,1,3)||!v.ultimates||typeof v.ultimates!=='object'||Array.isArray(v.ultimates))return false;
  if(Object.entries(v.ultimates).some(([stage,id])=>{const s=skills.get(id);return !s||s.tree!==t.id||s.type!=='\u5927\u7d55'||String(s.stage)!==stage||s.stage>v.stage;}))return false;
  if(v.cooldowns&&(typeof v.cooldowns!=='object'||Array.isArray(v.cooldowns)||Object.values(v.cooldowns).some(x=>!Number.isFinite(x)||x<0)))return false;
  return (!v.auto||Array.isArray(v.auto)&&v.auto.length<=8&&new Set(v.auto).size===v.auto.length&&v.auto.every(id=>canUse(p,id)))&&(!v.auras||Array.isArray(v.auras)&&v.auras.length<=2&&new Set(v.auras).size===v.auras.length&&v.auras.every(id=>canUse(p,id)&&skills.get(id).type==='\u5149\u74b0'));
 }
 
 function breachOf(v,s){if(v&&(v.breach==='magic'||v.breach==='phys'))return v.breach;const o=s&&s.breachAlt?skills.get(s.breachPair):s;return o?o.breachMode:''}
 function canUse(p,id){const s=skills.get(id),v=get(p);return !!(s&&v&&s.tree===v.route&&s.stage<=v.stage&&s.stage>=1&&(!s.requiresFusionTransfer||tree(p)?.requiresFusionTransfer)&& (s.type!=='\u5927\u7d55'||v.ultimates&&v.ultimates[s.stage]===id)&&(!s.breachMode||v.stage>=2||s.breachMode===breachOf(v,s)));}
 function requirement(t,stage){return t.requiresFusionTransfer?{cls:t.partnerKey,rebirth:2,level:200}:{cls:t.base,rebirth:stage-1,level:100};}
 function description(s){
  const breach=s.plan?.ops?.find(o=>o.kind==='breach');
  if(breach)return '\u547d\u4e2d\u5f8c\u89e3\u9664\u76ee\u6a19\u7684'+(breach.mode==='magic'?'\u9b54\u6cd5':'\u7269\u7406')+'\u514d\u75ab\uff0c\u4f7f AC +'+breach.ac+'\u3001\u9b54\u9632 '+breach.mr+'\uff0c\u6301\u7e8c '+breach.seconds+' \u79d2\u3002\u6b21\u5143\u683c\u64cb\u7387\u964d\u4f4e '+breach.suppression+' \u500b\u767e\u5206\u9ede\uff08\u982d\u76ee\u6700\u4f4e 70%\u3001\u5c0f\u602a\u6700\u4f4e 50%\uff09\u3002\u6548\u679c\u7d50\u675f\u5f8c '+breach.recovery+' \u79d2\u5167\u7121\u6cd5\u518d\u6b21\u7834\u9664\u540c\u985e\u514d\u75ab\u3002\u5c0d\u7121\u6575\u3001\u5c01\u5370\u53ca\u50b7\u5bb3\u9580\u6abb\u7121\u6548\u3002';
  return String(s.description||'').replace(/\u5305\u542b\u81ea\u5df1\u3001\u968a\u53cb\u8207\u5408\u6cd5\u5bf5\u7269\uff0f\u53ec\u559a\u7269\uff0f\u5b88\u885b\uff1b\u540c\u540d\u53d6\u6700\u9ad8\u3001\u5149\u74b0\u4e0d\u80fd\u88ab\u518d\u6b21\u5206\u4eab\u3002/g,'\u4f5c\u7528\u65bc\u81ea\u5df1\u3001\u968a\u53cb\u3001\u5bf5\u7269\u3001\u53ec\u559a\u7269\u8207\u5b88\u885b\uff1b\u540c\u540d\u5149\u74b0\u53ea\u53d6\u6700\u5f37\u6548\u679c\u3002').replace(/\u4e0d\u751f\u6210\u53ef\u653e\u7f6e\u65d7\u5e5f\u6216\u8ddd\u96e2\u5224\u5b9a\u3002/g,'').replace(/\u4e0d\u7121\u9650\u6539\u76ee\u6a19\u5237\u9996\u6b21\u653b\u64ca\u3002/g,'\u5207\u63db\u76ee\u6a19\u4e0d\u6703\u91cd\u7f6e\u9996\u6b21\u653b\u64ca\u52a0\u6210\u3002').replace(/\u4e0d\u53ec\u514d\u8cbb\u65b0\u8ecd/g,'\u9700\u5df2\u6709\u5b88\u885b\u5728\u5834').replace(/\uff0c\u4e0d\u514d\u8cbb\u56de\u8840|\uff1b\u4e0d\u514d\u8cbb\u5b78\u6280\u85dd/g,'').replace(/\u4e0d\u80fd\u7121\u5c4d\u514d\u8cbb\u518d\u53ec/g,'\u91cd\u65b0\u53ec\u559a\u4ecd\u9700\u5c4d\u9ab8').replace(/\u4e0d\u80fd\u514d\u8cbb\u591a\u53ec/g,'\u4e0d\u589e\u52a0\u53ec\u559a\u6578\u91cf').replace(/\u5408\u6cd5/g,'').replace(/\u65e2\u6709/g,'\u73fe\u6709').replace(/\u5408\u683c\u76f4\u63a5\u627f\u50b7/g,'\u76f4\u63a5\u627f\u50b7').replace(/\u540c\u540d\u4e0d\u758a/g,'\u540c\u540d\u6548\u679c\u4e0d\u758a\u52a0').replace(/(\d+(?:\.\d+)?)([PHM])\b/g,(_,n,k)=>Math.round(Number(n)*10000)/100+'% '+({P:'\u6280\u80fd\u57fa\u6e96\u50b7\u5bb3',H:'\u6700\u5927\u751f\u547d',M:'\u6700\u5927\u9b54\u529b'}[k])).replace(/\b[PHM]\b/g,k=>({P:'\u6280\u80fd\u57fa\u6e96\u50b7\u5bb3',H:'\u6700\u5927\u751f\u547d',M:'\u6700\u5927\u9b54\u529b'}[k])).replace(/\u3002{2,}/g,'\u3002').replace(/\uff1b\u3002/g,'\u3002').trim().replace(/\u6280\u80fd\u57fa\u6e96\u50b7\u5bb3\s*([^\s\uff1b\uff0c\u30020-9%]{1,6}?)\u50b7\u5bb3/g,'$1\u50b7\u5bb3').replace(/\u6280\u80fd\u57fa\u6e96\u50b7\u5bb3/g,'\u6280\u80fd\u50b7\u5bb3').replace(/\u672c\u8077\u901a\u9053\u50b7\u5bb3/g,'\uff08\u672c\u8077\u50b7\u5bb3\u985e\u578b\uff09').replace(/\u7269\u9b54\u5206\u6bb5\u50b7\u5bb3/g,'\u7269\u7406\uff0b\u9b54\u6cd5\u5206\u6bb5\u50b7\u5bb3').replace(/\u7269\u9b54\u6df7\u50b7/g,'\u7269\u7406\uff0b\u9b54\u6cd5\u6df7\u50b7').replace(/\u6280\u80fd\u50b7\u5bb3\s+(\u7269\u7406\uff0b\u9b54\u6cd5\u6df7\u50b7)/g,'$1').replace(/[\uff1b\uff0c]?\s*\u4e0d\u6388\u4e88\u4efb\u4f55\u500b\u4eba\u88ab\u52d5/g,'').replace(/\u5c0d\u7121\u6575\u3001\u5c01\u5370\u53ca\u50b7\u5bb3\u9580\u6abb\u7121\u6548/g,'\u5c0d\u7121\u6575\u3001\u5c01\u5370\u8207\u9650\u5236\u50b7\u5bb3\u7684\u6a5f\u5236\u7121\u6548').replace(/\u70ba\u672c\u5206\u652f\u5faa\u74b0\u63d0\u4f9b\u4e00\u6b21\u6709\u6548\u547d\u4e2d/g,'\u7b97\u4e00\u6b21\u9019\u500b\u6d41\u6d3e\u7684\u9023\u62db\u547d\u4e2d').replace(/[\uff1b\uff0c]?\s*(?:\u4e0d\u7d66\u968a\u53cb|\u4e0d\u5206\u4eab\u4ed6\u4eba|\u4e0d\u80fd\u8907\u88fd\u5168\u8077\u88ab\u52d5|\u4e0d\u5f97\u8df3\u904e\u8cc7\u6e90\u6d88\u8017|\u8cc7\u6e90\u5df2\u7528\u5247\u4e0d\u80fd\u518d\u6b21\u7d50\u7b97|\u4e0d\u6253\u65b7\u8173\u672c|\u975e\u8173\u672c\u5c01\u5370|\u982d\u76ee\u6307\u5b9a\u6280\u7167\u539f\u898f\u5247|\u4e0d\u6539\u8b8a\u7ad9\u4f4d|\u4e0d\u5f37\u8feb\u65bd\u6cd5)/g,'').replace(/\u4e0d\u5f71\u97ff\u8840\u91cf\u4ee3\u50f9/g,'\u6263 HP \u7684\u6d88\u8017\u4e0d\u8b8a').replace(/\u4e0d\u518d\u89f8\u767c\u76f8\u540c\u5faa\u74b0/g,'\u540c\u4e00\u8f2a\u53ea\u89f8\u767c\u4e00\u6b21').replace(/\u4ee5\u672c\u5206\u652f\u501f\u5165\u7279\u8272/g,'\u7528\u9019\u500b\u6d41\u6d3e\u501f\u4f86\u7684\u80fd\u529b').replace(/\u53d7\u6cbb\u7642\u61f2\u7f70\u6b63\u5e38\u751f\u6548/g,'\u53d7\u5230\u7684\u6cbb\u7642\u6e1b\u5c11\u6548\u679c\u7167\u5e38\u7b97').replace(/\u4e0d\u63d0\u9ad8\u666e\u901a\u6cd5\u8853/g,'\u4e00\u822c\u6cd5\u8853\u4e0d\u52a0').replace(/\u7e3d\u91cf\u4e0d\u91cd\u8907\u8a08\u7b97/g,'\u7e3d\u50b7\u5bb3\u4e0d\u6703\u91cd\u8907\u7b97').replace(/\u81ea\u5df1\u666e\u901a\u63a7\u5236\u6642\u9593/g,'\u81ea\u5df1\u53d7\u5230\u7684\u4e00\u822c\u63a7\u5236\u6642\u9593').replace(/\u666e\u901a\u7570\u5e38\u6642\u9593/g,'\u53d7\u5230\u7684\u7570\u5e38\u72c0\u614b\u6642\u9593').replace(/\u666e\u901a\u8ca0\u9762/g,'\u4e00\u822c\u8ca0\u9762\u72c0\u614b').replace(/\u666e\u901a/g,'\u4e00\u822c').replace(/\u9996\u9818/g,'\u982d\u76ee').replace(/\u672c\u8077\u8fd1\u6230\u4e3b\u653b|\u672c\u8077\u8fd1\u6230\u4e3b\u653b\u64ca/g,'\u672c\u8077\u8fd1\u6230\u653b\u64ca').replace(/\u4e3b\u653b\u64ca|\u4e3b\u653b/g,'\u653b\u64ca').replace(/\u6709\u6548\u547d\u4e2d/g,'\u547d\u4e2d').replace(/\u6700\u5927\u751f\u547d/g,'\u6700\u5927 HP').replace(/\u6700\u5927\u9b54\u529b/g,'\u6700\u5927 MP').replace(/\u672c\u5206\u652f/g,'\u9019\u500b\u6d41\u6d3e').replace(/HP\s*\u76fe/g,'HP \u8b77\u76fe').replace(/\u6700\u5927 HP(?=\u8b77\u76fe)/g,'\u6700\u5927 HP ').replace(/\u4e00\u822c\u786c\u63a7|\u786c\u63a7/g,'\u63a7\u5236\u6548\u679c').replace(/\u540c\u4f86\u6e90\u5237\u65b0\u4e0d\u758a/g,'\u540c\u4e00\u4f86\u6e90\u53ea\u5237\u65b0\u6642\u9593').replace(/\u540c\u4f86\u6e90\u4e0d\u758a/g,'\u540c\u4e00\u4f86\u6e90\u4e0d\u758a\u52a0').replace(/\u6bcf\u6b21\u65bd\u653e\u53ea\u6709\u4e00\u6b21\u7279\u6548\u89f8\u767c\u8cc7\u683c/g,'\u6bcf\u6b21\u65bd\u653e\u6700\u591a\u89f8\u767c\u4e00\u6b21\u7279\u6548').replace(/\u9069\u914d\u4e00\u7a2e\u5408\u683c\u6b66\u5668/g,'\u62ff\u5c0d\u61c9\u7684\u6b66\u5668').replace(/\u5408\u683c/g,'').replace(/\u5f8c\u63a5/g,'\u5f8c\u8ffd\u52a0').replace(/\u8cc7\u683c/g,'\u6a5f\u6703').replace(/\u4fee\u6b63/g,'\u52a0\u6210').replace(/[\uff0c\uff1b]\s*(?=[\u3002]|$)/g,'').replace(/\u3002{2,}/g,'\u3002').trim();
 }
 function recipientGate(p,stage){if(!p||!CLS[p.cls]||p.classicMode) return '\u7d93\u5178\u6a21\u5f0f\u4e0d\u958b\u653e\u8077\u696d\u9032\u5316';if(p.dead)return '\u6b7b\u4ea1\u6642\u4e0d\u80fd\u9032\u5316';if(stage===1&&Number(p.rebirth||0)<1)return '\u672c\u4eba\u9700\u5b8c\u6210\u4e00\u8f49';if(stage>=2&&Number(p.rebirth||0)<2)return '\u672c\u4eba\u9700\u5b8c\u6210\u4e8c\u8f49';if(stage===3&&p.afkFinalTier?.t3!=='win')return '\u672c\u4eba\u9700\u901a\u904e\u7d42\u7109\u7b2c\u4e09\u968e\u5c64';return '';}
 function freshVault(){return {version:1,souls:[],spent:{},sealed:{},revision:0};}
 const SOUL_SLOTS=8;   
 function validVault(v){return !!(v&&v.version===1&&integer(v.revision,0,Number.MAX_SAFE_INTEGER)&&Array.isArray(v.souls)&&v.souls.length<=SOUL_SLOTS&&v.spent&&v.sealed&&typeof v.spent==='object'&&typeof v.sealed==='object'&&!Array.isArray(v.spent)&&!Array.isArray(v.sealed)&&v.souls.every(s=>s&&typeof s==='object')&&new Set(v.souls.map(s=>s.id)).size===v.souls.length&&new Set(v.souls.map(s=>s.identity)).size===v.souls.length&&v.souls.every(s=>s&&typeof s.id==='string'&&!!s.id&&typeof s.identity==='string'&&!!s.identity&&typeof s.name==='string'&&CLS[s.cls]&&integer(s.level,1,200)&&integer(s.rebirth,0,2)&&typeof s.classic==='boolean'&&v.sealed[s.identity]===s.id&&!v.spent[s.id]));}
 function sourceIdentity(p,fingerprint){if(!p||!p.cls||!fingerprint)return '';return String(fingerprint).split('|')[0]+'|'+(p.classicMode?'classic':'normal');}
 
 function release(v,soulId){if(!validVault(v))fail('\u9b42\u9b44\u7c3f\u8cc7\u6599\u7570\u5e38\uff0c\u8acb\u5148\u4fee\u5fa9\u5b58\u6a94');const s=v.souls.find(x=>x.id===soulId);if(!s)fail('\u627e\u4e0d\u5230\u9019\u500b\u9b42\u9b44');const w=copy(v);w.souls=w.souls.filter(x=>x.id!==soulId);w.spent[soulId]={released:true,name:s.name,cls:s.cls,at:Date.now()};w.revision=(Number(v.revision)||0)+1;return w;}
 function seal(v,p,meta){if(!validVault(v))fail('\u9b42\u9b44\u7c3f\u8cc7\u6599\u7570\u5e38\uff0c\u8acb\u5148\u4fee\u5fa9\u5b58\u6a94');if(v.souls.length>=SOUL_SLOTS)fail('\u516b\u683c\u9b42\u9b44\u5df2\u6eff');if(!meta||!meta.id||!meta.identity||v.sealed[meta.identity]||v.spent[meta.id]||v.souls.some(s=>s.id===meta.id))fail('\u89d2\u8272\u6216\u9b42\u9b44\u5df2\u4f7f\u7528\uff0c\u4e0d\u80fd\u91cd\u8907\u5c01\u5b58');if(!CLS[p.cls]||!integer(p.lv,1,200)||!integer(p.rebirth||0,0,2))fail('\u4f86\u6e90\u89d2\u8272\u8cc7\u6599\u4e0d\u5b8c\u6574');
  const out=copy(v),s={id:meta.id,identity:meta.identity,name:String(p.name||'\u5192\u96aa\u8005'),cls:p.cls,level:p.lv,rebirth:p.rebirth||0,classic:!!p.classicMode,sealedAt:meta.at,sourceSlot:meta.slot};out.souls.push(s);out.sealed[s.identity]=s.id;out.revision++;return out;
 }
 function eligible(p,t,stage,s){const r=requirement(t,stage);return !!(s&&s.cls===r.cls&&s.rebirth===r.rebirth&&s.level>=r.level&&s.classic===!!p.classicMode);}
 function advance(p,v,route,soulId,ultimateId,breach){if(!valid(p)||!validVault(v))fail('\u8077\u696d\u6216\u9b42\u9b44\u8cc7\u6599\u7570\u5e38\uff0c\u672a\u6d88\u8017\u6750\u6599');const t=trees.get(route);if(!t||t.base!==p.cls)fail('\u6d41\u6d3e\u8207\u672c\u8077\u696d\u4e0d\u7b26');const old=get(p);if(!old&&p.afkEvo?.stage>0)fail('\u5df2\u6709\u820a\u5236\u9032\u5316\uff0c\u8acb\u5148\u4f7f\u7528\u4e00\u6b21\u8f49\u63db');if(old&&old.route!==route)fail('\u6d41\u6d3e\u6c38\u4e45\u56fa\u5b9a\uff0c\u4e0d\u80fd\u66f4\u63db');const stage=(old?.stage||0)+1;if(stage>3)fail('\u5df2\u5b8c\u6210\u7b2c\u4e09\u6bb5');const gate=recipientGate(p,stage);if(gate)fail(gate);
  const soul=v.souls.find(s=>s.id===soulId),u=skills.get(ultimateId);if(!eligible(p,t,stage,soul))fail('\u9b42\u9b44\u8077\u696d\u3001\u8f49\u751f\u6b21\u6578\u6216\u7b49\u7d1a\u4e0d\u7b26');if(!u||u.tree!==route||u.type!=='\u5927\u7d55'||u.stage!==stage)fail('\u8acb\u9078\u64c7\u672c\u6bb5\u6c38\u4e45\u5927\u7d55');
  const q=copy(p),w=copy(v);q.classPath={...(q.classPath||{version:1,route,stage:0,ultimates:{},auto:[],auras:[]}),stage};q.classPath.ultimates[stage]=ultimateId;(q.classPath.ultReselect||(q.classPath.ultReselect={}))[stage]=1;if(stage===1){if(breach!=null&&breach!==''&&breach!=='magic'&&breach!=='phys')fail('\u8acb\u9078\u64c7\u7b2c\u4e00\u6bb5\u8981\u5b78\u7684\u7834\u9664');if(breach)q.classPath.breach=breach}w.souls=w.souls.filter(s=>s.id!==soulId);w.spent[soulId]={recipient:p.enSeed||p.name,route,stage};w.revision++;return {player:q,vault:w};
 }
 function convert(p,route,knownLegacy){if(p.classicMode)fail('\u7d93\u5178\u6a21\u5f0f\u4e0d\u652f\u63f4\u8077\u696d\u9032\u5316');if(get(p)||!knownLegacy||knownLegacy.cls!==p.cls||!integer(p.afkEvo?.stage,1,3))fail('\u6c92\u6709\u53ef\u8f49\u63db\u7684\u820a\u5236\u9032\u5316');const t=trees.get(route);if(!t||t.base!==p.cls||t.requiresFusionTransfer)fail('\u514d\u8cbb\u8f49\u63db\u50c5\u9650\u672c\u8077\u975e\u878d\u5408\u6d41\u6d3e\uff1b\u878d\u5408\u9700\u5916\u8077\u4e8c\u8f49 Lv200 \u9b42\u9b44');const q=copy(p);q.classPath={version:1,route,stage:p.afkEvo.stage,ultimates:{},auto:[],auras:[],legacy:copy(p.afkEvo)};return q;}
 function chooseUltimate(p,id){if(!valid(p))fail('\u8077\u696d\u8cc7\u6599\u7570\u5e38');const q=copy(p),s=skills.get(id),v=q.classPath;if(!v||!s||s.type!=='\u5927\u7d55'||s.tree!==v.route||s.stage>v.stage)fail('\u5927\u7d55\u672a\u958b\u653e');const re=v.ultReselect||(v.ultReselect={});if(v.ultimates[s.stage]&&v.ultimates[s.stage]!==id){if(re[s.stage])fail('\u5927\u7d55\u5df2\u6c38\u4e45\u9078\u5b9a');const old=v.ultimates[s.stage];if(Array.isArray(v.auto))v.auto=v.auto.filter(x=>x!==old);if(Array.isArray(v.auras))v.auras=v.auras.filter(x=>x!==old);}    re[s.stage]=1;v.ultimates[s.stage]=id;return q;}    
 return Object.freeze({D,CLS,trees,skills,copy,get,tree,valid,canUse,requirement,description,recipientGate,freshVault,validVault,sourceIdentity,seal,release,eligible,advance,convert,chooseUltimate});
});

}catch(e){try{console.error("[pack] merged/class-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){
 'use strict';
 const C=W.LineageClassCore,KEY='lineage_character_souls_v1';let busy=false,failedBackup=null;
 const P=()=>typeof player==='undefined'?null:player;
 function vault(){const raw=localStorage.getItem(KEY);if(!raw)return C.freshVault();let v;try{v=JSON.parse(raw);}catch{}if(!C.validVault(v))throw Error('\u9b42\u9b44\u7c3f\u8cc7\u6599\u7570\u5e38\uff0c\u8acb\u4f7f\u7528\u5b58\u6a94\u8207\u4fee\u5fa9\uff0c\u6c92\u6709\u8986\u84cb\u539f\u8cc7\u6599\u3002');return v;}
 const identity=p=>C.sourceIdentity(p,_roleFingerprint(p));
 function legacyUsed(){const v=JSON.parse(localStorage.getItem('afk_evo_used_v1')||'[]');if(!Array.isArray(v))throw Error('\u820a\u5236\u9032\u5316\u6d88\u8017\u7d00\u9304\u7570\u5e38\uff0c\u672a\u5c01\u9b42');return v;}
 function candidates(){const out=[],v=vault();for(let slot=1;slot<=(typeof SAVE_SLOT_MAX==='number'?SAVE_SLOT_MAX:16);slot++){if(slot===currentSlot)continue;const p=_roleReadSavePlayer(slot);if(!p||!!p.classicMode!==!!P()?.classicMode)continue;const id=identity(p);out.push({slot,name:p.name||'\u5192\u96aa\u8005',cls:p.cls,level:p.lv,rebirth:p.rebirth||0,identity:id,sealed:!!v.sealed[id]||legacyUsed().includes(p.enSeed),employed:(P()?.allies||[]).some(a=>a&&Number(a._slot)===slot)});}return out;}
 function packed(doc){return 'LZ1:'+LZString.compressToUTF16(_saveWrap(JSON.stringify(doc)));}
 function change(changes,key,after){changes.push({key,before:localStorage.getItem(key),after,reason:'CLASS_PROGRESSION'});}
 function safe(){return !_roleOtherActiveSessions().length;}
 async function commit(label,prepare,{progression=true}={}){
  const p=P(),slot=currentSlot;if(busy||!p?.cls||p.dead)throw Error('\u76ee\u524d\u4e0d\u80fd\u8b8a\u66f4\u8077\u696d');if(!safe())throw Error('\u8acb\u5148\u8b93\u5176\u4ed6\u904a\u6232\u5206\u9801\u56de\u5230\u9996\u9801');
  if(progression&&!/^town_/.test(mapState.current||''))throw Error('\u8acb\u56de\u6751\u6216\u5e2d\u7433\u795e\u6bbf\u518d\u9032\u884c\u6c38\u4e45\u8b8a\u66f4');
  const running=state.running;state.running=false;busy=true;
  try{const doc=JSON.parse(saveStateJson()),v=vault(),changes=[],prepared=prepare(C.copy(doc.p),C.copy(v),changes);
   if(prepared.player){if(!C.valid(prepared.player))throw Error('\u8077\u696d\u8cc7\u6599\u6aa2\u67e5\u5931\u6557');doc.p=prepared.player;change(changes,'lineage_idle_save_'+slot,packed(doc));}
   if(prepared.vault){if(!C.validVault(prepared.vault))throw Error('\u9b42\u9b44\u8cc7\u6599\u6aa2\u67e5\u5931\u6557');change(changes,KEY,JSON.stringify(prepared.vault));}
   
   
   if(typeof _lzWorkerRev!=='undefined')for(const c of changes)_lzWorkerRev[c.key]=(_lzWorkerRev[c.key]||0)+1;
   const rec=await W.LineageRecovery.transact(localStorage,changes,s=>W.LineageBackups.save({...s,label},'class-progression'),{integrity:'class',canWrite:()=>P()===p&&currentSlot===slot&&safe()});
   if(prepared.player)p.classPath=prepared.player.classPath;
   if(progression){if(typeof _petRosterKey!=='undefined')_petRosterKey=null;W.LineageClassCombat?.reset(p);}
   calcStats();updateUI();return rec;
  }catch(e){failedBackup=e.backupId||null;throw e;}finally{busy=false;state.running=running;}
 }
 async function seal(slot){const entry=candidates().find(x=>x.slot===slot);if(!entry)throw Error('\u4f86\u6e90\u5b58\u6a94\u5df2\u8b8a\u66f4');if(entry.employed)throw Error('\u8acb\u5148\u89e3\u9664\u6b64\u89d2\u8272\u7684\u50ad\u5175\u50f1\u7528');
  return commit('\u624e\u723e\u5c01\u5b58\u89d2\u8272\u9b42\u9b44',(p,v,changes)=>{const source=_roleReadSavePlayer(slot);if(!source||identity(source)!==entry.identity)throw Error('\u4f86\u6e90\u5b58\u6a94\u5df2\u8b8a\u66f4');if(source.cls===p.cls&&identity(source)===identity(p))throw Error('\u4e0d\u80fd\u6d88\u8017\u81ea\u5df1\u6216\u81ea\u5df1\u7684\u8907\u672c');
   for(let n=1;n<=(typeof SAVE_SLOT_MAX==='number'?SAVE_SLOT_MAX:16);n++){const role=n===currentSlot?p:_roleReadSavePlayer(n);if(role&&(role.allies||[]).some(a=>a&&Number(a._slot)===slot))throw Error('\u6b64\u89d2\u8272\u4ecd\u5728\u968a\u4f0d\u4e2d\uff0c\u8acb\u5148\u89e3\u9664\u50ad\u5175\u50f1\u7528');}
   if(typeof _mercLedgerOutbox!=='undefined'&&_mercLedgerOutbox.some(r=>r&&String(r.slot)===String(slot)))throw Error('\u4f86\u6e90\u89d2\u8272\u5c1a\u6709\u5f85\u7d50\u7b97\u50ad\u5175\u7d93\u9a57\uff0c\u8acb\u5148\u767b\u5165\u8a72\u89d2\u8272\u9818\u53d6');
    if(typeof _mercLedgerRead==='function'&&_mercLedgerRead().some(r=>{if(!r||r.claimed||String(r.slot)!==String(slot)||r.cls!==source.cls)return false;const same=!!(r.enSeed&&source.enSeed&&r.enSeed===source.enSeed);if(r.enSeed&&source.enSeed&&!same)return false;if(!same&&(r.name||'')!==(source.name||''))return false;return Math.floor(r.exp||0)>0||!!Math.trunc(Number(r.alignmentDelta)||0)||(r.questLoot||[]).length>0;}))throw Error('\u4f86\u6e90\u89d2\u8272\u5c1a\u6709\u5f85\u9818\u50ad\u5175\u7d93\u9a57\uff0c\u8acb\u5148\u767b\u5165\u8a72\u89d2\u8272\u9818\u53d6');
   const used=legacyUsed();if(source.enSeed&&used.includes(source.enSeed))throw Error('\u9019\u500b\u89d2\u8272\u5df2\u88ab\u820a\u5236\u9032\u5316\u6d88\u8017\uff0c\u4e0d\u80fd\u518d\u6b21\u5c01\u9b42');if(source.enSeed)change(changes,'afk_evo_used_v1',JSON.stringify(used.concat(source.enSeed)));
   const souls=C.seal(v,source,{id:LineageClientCrypto.uuid(),identity:entry.identity,slot,at:Date.now()});
   if(typeof PET_ROSTER_KEY!=='undefined')for(const key of [PET_ROSTER_KEY,PET_ROSTER_KEY+'_classic']){
    const raw=_lzGet(key);if(!raw)continue;const u=_saveUnwrap(raw);if(!u?.ok)throw Error('\u5bf5\u7269\u540d\u518a\u9a57\u8b49\u5931\u6557\uff0c\u672a\u5c01\u9b42');const list=JSON.parse(u.payload);if(!Array.isArray(list))throw Error('\u5bf5\u7269\u540d\u518a\u683c\u5f0f\u4e0d\u7b26');let changed=false;
    const owner=typeof _petOwnerKeyFor==='function'?_petOwnerKeyFor(source):null;
    for(const pet of list)if(pet&&(owner&&String(pet.outOwner||'')===owner||!pet.outOwner&&String(pet.outSlot)===String(slot))){pet.outOwner=null;pet.outSlot=null;pet.outV=typeof _petNowStamp==='function'?_petNowStamp():Date.now()*1024;changed=true;}
    if(changed)change(changes,key,'LZ1:'+LZString.compressToUTF16(_saveWrap(JSON.stringify(list))));
   }
   change(changes,'lineage_idle_save_'+slot,null);change(changes,'lineage_idle_save_'+slot+'_bak',null);
   const guardKey='fb5_deleted_role_guards_v1',guards=JSON.parse(localStorage.getItem(guardKey)||'{}');guards[_roleFingerprint(source)]=Date.now();change(changes,guardKey,JSON.stringify(guards));
   return {player:p,vault:souls};
  });
 }
 async function release(soulId){return commit('\u89e3\u9664\u9b42\u9b44',(p,v)=>({vault:C.release(v,soulId)}))}
 async function advance(route,soul,ult,breach){return commit('\u8077\u696d\u9032\u5316\uff0f\u878d\u5408\u8f49\u8077',(p,v)=>C.advance(p,v,route,soul,ult,breach));}
 async function convert(route){return commit('\u820a\u5236\u9032\u5316\u4e00\u6b21\u8f49\u63db',p=>({player:C.convert(p,route,W.__afkEvolve?.S[p.afkEvo?.school])}));}
 async function choose(id){return commit('\u6c38\u4e45\u9078\u5b9a\u5927\u7d55',p=>({player:C.chooseUltimate(p,id)}));}
 async function configure(id,kind){return commit('\u8077\u696d\u6280\u80fd\u8a2d\u5b9a',p=>{if(!C.canUse(p,id))throw Error('\u5c1a\u672a\u958b\u653e\u6b64\u6280\u80fd');const s=C.skills.get(id);if(s.type==='\u88ab\u52d5')throw Error('\u88ab\u52d5\u5e38\u99d0\u751f\u6548');const key=kind==='aura'?'auras':'auto';if(key==='auras'&&s.type!=='\u5149\u74b0'||key==='auto'&&s.type==='\u5149\u74b0')throw Error('\u6280\u80fd\u985e\u578b\u4e0d\u7b26');const list=p.classPath[key]||[];if(list.includes(id))p.classPath[key]=list.filter(x=>x!==id);else{if(list.length>=(key==='auras'?2:8))throw Error('\u81ea\u52d5\u6280\u80fd\u6700\u591a\u516b\u62db\uff0c\u5149\u74b0\u6700\u591a\u5169\u500b');p.classPath[key]=list.concat(id);}return {player:p};},{progression:false});}
 const save=W.saveGame;W.saveGame=function(){if(busy)return false;return save.apply(this,arguments);};
 
 if(W.__afkEvolve)W.__afkEvolve.evolve=function(){W.LineageClassUI?.open('route');};
 W.LineageClasses={C,KEY,vault,candidates,identity,seal,release,advance,convert,choose,configure,commit,isBusy:()=>busy,failedBackup:()=>failedBackup};
})(window);

}catch(e){try{console.error("[pack] merged/class-runtime.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
