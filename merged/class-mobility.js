'use strict';


(function(W){
 const C=W.LineageClassCore,CC=W.LineageClassCombat;if(!C||!CC||CC.__mobility)return;
 const N=v=>Number(v)||0,now=()=>performance.now()/1000;
 const DIRS=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
 const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 const hd=(dx,dy)=>DIRS.findIndex(([x,y])=>x===Math.sign(dx)&&y===Math.sign(dy));
 const hit=(S,extra)=>Object.assign({kind:'hit',scale:S,targets:1,secondaryCount:0,secondaryScale:0,low:null},extra||{});
 const buff=(key,value,seconds,target)=>({kind:'buff',target:target||'self',count:target==='team'?99:1,key,value,seconds});
 const status=(st,seconds,targets,normalOnly)=>({kind:'status',status:st,seconds,targets:targets||1,normalOnly:!!normalOnly});
 
 const DEF={
  knight:{a:{name:'\u885d\u92d2',cd:8,act:'dash',range:6,
    free:S=>[hit(S)],stand:S=>[hit(S)],
    text:'\u653b\u64ca\u76ee\u6a19\u3002'},
   b:{name:'\u76fe\u64ca',cd:12,act:'push',push:3,
    free:S=>[hit(S),status('stun',1,1,true)],stand:S=>[hit(S),status('stun',1,1,true)],
    text:'\u653b\u64ca\u4e26\u6253\u65b7\u76ee\u6a19 1 \u79d2\uff08\u982d\u76ee\u4e0d\u53d7\u6253\u65b7\uff09\u3002'}},
  royal:{a:{name:'\u865f\u4ee4\u885d\u92d2',cd:15,act:'sprint',sprint:50,sprintSec:3,
    free:S=>[hit(S),buff('nextDamage',.3,6,'team')],stand:S=>[hit(S),buff('nextDamage',.3,6,'team')],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u5168\u968a\u4e0b\u4e00\u64ca\u50b7\u5bb3 +30%\u3002'},
   b:{name:'\u738b\u6b0a\u9707\u61fe',cd:15,act:'aura',radius:2,slow:.4,slowSec:4,
    free:S=>[hit(S),status('slow',4,9)],stand:S=>[hit(S),status('slow',4,9)],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u4e26\u8b93\u5468\u570d\u7684\u602a\u7269\u7de9\u901f 4 \u79d2\u3002'}},
  elf:{a:{name:'\u5f8c\u8e8d\u5c04\u64ca',cd:10,act:'leap',leap:3,
    free:S=>[hit(S),buff('dodge',20,2)],stand:S=>[hit(S),buff('dodge',20,2)],
    text:'\u5c04\u51fa\u4e00\u7bad\uff0c2 \u79d2\u5167\u8ff4\u907f +20\u3002'},
   b:{name:'\u7e8f\u8db3\u7bad',cd:12,act:'snare',slow:.4,slowSec:5,
    free:S=>[hit(S),status('slow',5)],stand:S=>[hit(S),status('slow',5)],
    text:'\u5c04\u51fa\u4e00\u7bad\u4e26\u8b93\u76ee\u6a19\u7de9\u901f 5 \u79d2\u3002'}},
  mage:{a:{name:'\u9583\u73fe',cd:12,act:'leap',leap:5,
    free:S=>[hit(S),buff('reduction',.3,2)],stand:S=>[hit(S),buff('reduction',.3,2)],
    text:'\u65bd\u653e\u4e00\u8a18\u653b\u64ca\u9b54\u6cd5\uff0c2 \u79d2\u5167\u53d7\u5230\u7684\u50b7\u5bb3 \u221230%\u3002'},
   b:{name:'\u51b0\u971c\u9818\u57df',cd:18,act:'zone',slow:.4,zoneSec:6,
    free:S=>[hit(S),status('slow',6,9)],stand:S=>[hit(S),status('slow',6,9)],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u4e26\u8b93\u5468\u570d\u7684\u602a\u7269\u7de9\u901f 6 \u79d2\u3002'}},
  dark:{a:{name:'\u5f71\u6b65',cd:10,act:'behind',range:6,
    free:S=>[buff('damage',.4,3),buff('critDamage',15,3),hit(S)],stand:S=>[buff('damage',.4,3),buff('critDamage',15,3),hit(S)],
    text:'\u63a5\u4e0b\u4f86 3 \u79d2\u50b7\u5bb3 +40%\u3001\u7206\u64ca\u50b7\u5bb3 +15%\uff0c\u4e26\u653b\u64ca\u76ee\u6a19\u3002'},
   b:{name:'\u8755\u8db3\u6bd2',cd:12,act:'snare',slow:.4,slowSec:6,
    free:S=>[hit(S),{kind:'dot',scale:1.2,seconds:6,targets:1,poison:true,perSecond:false}],stand:S=>[hit(S),{kind:'dot',scale:1.2,seconds:6,targets:1,poison:true,perSecond:false}],
    text:'\u653b\u64ca\u76ee\u6a19\u4e26\u8b93\u5b83\u4e2d\u6bd2 6 \u79d2\u3002'}},
  warrior:{a:{name:'\u885d\u649e',cd:10,act:'dash',range:6,push:2,
    free:S=>[hit(S)],stand:S=>[hit(S)],
    text:'\u653b\u64ca\u76ee\u6a19\u3002'},
   b:{name:'\u8e8d\u65ac',cd:14,act:'dash',range:5,
    free:S=>[hit(S,{secondaryCount:3,secondaryScale:S*.5})],stand:S=>[hit(S,{secondaryCount:1,secondaryScale:S*.5})],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u65c1\u908a 1 \u96bb\u53d7\u5230\u4e00\u534a\u50b7\u5bb3\u3002'}},
  dragon:{a:{name:'\u9f8d\u722a\u9264\u9396',cd:10,act:'pull',range:6,
    free:S=>[hit(S),buff('nextDamage',.3,6)],stand:S=>[hit(S),buff('nextDamage',.3,6)],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u4e0b\u4e00\u64ca\u50b7\u5bb3 +30%\u3002'},
   b:{name:'\u9f8d\u7ffc\u7a81\u9032',cd:14,act:'dash',range:6,
    free:S=>[hit(S,{secondaryCount:2,secondaryScale:S*.5})],stand:S=>[hit(S,{secondaryCount:1,secondaryScale:S*.5})],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u65c1\u908a 1 \u96bb\u53d7\u5230\u4e00\u534a\u50b7\u5bb3\u3002'}},
  illusion:{a:{name:'\u93e1\u50cf\u63db\u4f4d',cd:10,act:'flank',range:6,
    free:S=>[buff('damage',.3,3),hit(S)],stand:S=>[buff('damage',.3,3),hit(S)],
    text:'\u63a5\u4e0b\u4f86 3 \u79d2\u50b7\u5bb3 +30%\uff0c\u4e26\u653b\u64ca\u76ee\u6a19\u3002'},
   b:{name:'\u8ff7\u5e7b\u6ce5\u6cbc',cd:16,act:'zone',slow:.5,zoneSec:6,
    free:S=>[hit(S),status('blind',6,9,true)],stand:S=>[hit(S),status('blind',6,9,true)],
    text:'\u653b\u64ca\u76ee\u6a19\uff0c\u4e26\u8b93\u5468\u570d\u7684\u602a\u7269\u81f4\u76f2 6 \u79d2\uff08\u982d\u76ee\u4e0d\u53d7\u5f71\u97ff\uff09\u3002'}}
 };
 const CLS={'\u9a0e\u58eb':'knight','\u738b\u65cf':'royal','\u5996\u7cbe':'elf','\u6cd5\u5e2b':'mage','\u9ed1\u6697\u5996\u7cbe':'dark','\u6230\u58eb':'warrior','\u9f8d\u9a0e\u58eb':'dragon','\u5e7b\u8853\u58eb':'illusion'};
 const pureHit=s=>s.type==='\u6cd5\u8853'&&s.plan.ops.length&&s.plan.ops.every(o=>o.kind==='hit'||o.kind==='require')&&s.plan.ops.some(o=>o.kind==='hit');
 
 function pick(t){
  const list=t.skills;if(t.requiresFusionTransfer){
   const a=list.find(s=>s.stage===1&&s.type==='\u6cd5\u8853'&&/\u64ca$/.test(s.name)&&pureHit(s)&&!s.plan.ops.some(o=>o.kind==='require'));
   const b=list.find(s=>/\u5408\u6e90\u7a81\u8972$/.test(s.name));return [a,b];}
  const free=list.filter(s=>pureHit(s)&&!s.plan.ops.some(o=>o.kind==='require'));
  const a=free.find(s=>s.stage===1)||free[0]||null;
  const b=free.filter(s=>s!==a).sort((x,y)=>y.stage-x.stage)[0]||null;return [a,b];
 }
 const MOB=new Map(),report=[];
 
 function apply(){if(MOB.size)return;
 for(const t of C.D.trees){
  const key=t.base||CLS[t.cls];const d=DEF[key];if(!d)continue;
  const [sa,sb]=pick(t);
  for(const [s,def,slot] of [[sa,d.a,'a'],[sb,d.b,'b']]){
   if(!s)continue;
   const h=s.plan.ops.find(o=>o.kind==='hit');let S=N(h.scale)||1;if(s.plan.ops.some(o=>o.kind==='require'))S=+(S*.7).toFixed(2);
   const base={mp:s.plan.mp||.03,hp:s.plan.hp||0,cd:def.cd,duration:s.plan.duration||6,channel:s.plan.channel||t.channel||'melee',allowControl:false};
   const stand={...base,ops:def.stand(S)},free={...base,ops:def.free(S)};
   const old=s.name,name=t.requiresFusionTransfer?t.name+'\u30fb'+def.name:def.name;
   const text='\u3010\u4f4d\u79fb\u6280\u80fd\u3011'+def.text+' \u50b7\u5bb3 '+S+'P\uff0c\u51b7\u537b '+def.cd+' \u79d2\u3002';
   const live=C.skills.get(s.id);
   for(const o of [s,live]){if(!o)continue;o.name=name;o.description=text;o.plan=stand;o.mobility=key+'.'+slot;o.replaced=old;o.cost=Math.round(stand.mp*100)+'% M\uff1b\u51b7\u537b'+def.cd+'\u79d2';}
   MOB.set(s.id,{def,stand,free,tree:t.id});report.push([t.id,t.name,old,name]);
  }
 }
 requestAnimationFrame(tick);
 try{W.LineageClassUI?.refresh?.();}catch(e){}
 }
 apply();   
 
 const G=()=>W.GiranCombat,F=()=>G()?.field;
 function freeMode(){try{const g=G();return !!(g&&g.inWorld()&&g.field?.ready?.());}catch(e){return false;}}
 let floorRef=null,floorSet=null;
 function floor(f){if(floorRef!==f.board.floor){floorRef=f.board.floor;floorSet=new Set(floorRef.map(([x,y])=>x*131072+y));}return floorSet;}
 function standable(f,actor,x,y){return floor(f).has(x*131072+y)&&!f.board.occupied(actor,x,y);}
 function stepOk(f,actor,x,y,h){const w=f.terrain.world,[dx,dy]=DIRS[h],nx=x+dx,ny=y+dy;return w.canStep(x,y,h)&&w.canStep(nx,ny,(h+4)%8)&&!f.board.occupied(actor,nx,ny);}
 function place(f,actor,x,y,face){actor.x=actor.fx=x;actor.y=actor.fy=y;actor.step=null;actor.path=[];actor.progress=0;actor.goalX=actor.goalY=undefined;if(face>=0)actor.heading=face;}
 function seeable(f,a,b){try{return W.GiranGeometry?W.GiranGeometry.visible(f.terrain.world,a,b,false):true;}catch(e){return true;}}
 
 function slide(f,actor,tx,ty,n,stop){let x=actor.x,y=actor.y,k=0;while(k<n&&Math.max(Math.abs(tx-x),Math.abs(ty-y))>stop){const h=hd(tx-x,ty-y);if(h<0||!stepOk(f,actor,x,y,h))break;x+=DIRS[h][0];y+=DIRS[h][1];k++;}return [x,y,k];}
 function leaderMove(f,x,y,face){const L=f.leader;if(!L)return false;try{f.cancel?.();}catch(e){}place(f,L,x,y,face);try{player._faceD=face;}catch(e){}return true;}
 function bestCell(f,actor,from,n,score){let best=null,bs=-1e9;for(const [x,y] of f.board.floor){if(Math.max(Math.abs(x-from.x),Math.abs(y-from.y))>n)continue;if(!standable(f,actor,x,y))continue;const s=score(x,y);if(s>bs){bs=s;best=[x,y];}}return best;}
 const tip=m=>{try{if(typeof logSys==='function')logSys('<span class="text-amber-300">'+m+'</span>');}catch(e){}};
 
 const slowed=new Map();   
 const zones=[];
 function slowActor(a,ratio,sec){if(!a)return;const z=slowed.get(a);slowed.set(a,{until:Math.max(z?.until||0,now()+sec),ratio:Math.max(z&&z.until>now()?z.ratio:0,ratio),prog:a.progress,step:a.step});}
 function tick(){
  const t=now();
  for(const z of zones.slice()){if(t>z.until){zones.splice(zones.indexOf(z),1);continue;}const f=F();if(!f||f!==z.field)continue;for(const m of mapState.mobs||[]){if(!m||m.curHp<=0||m._dead)continue;const a=G().point(m);if(a&&Math.max(Math.abs(a.x-z.x),Math.abs(a.y-z.y))<=1)slowActor(a,z.ratio,.6);}}
  for(const [a,z] of slowed){if(t>z.until){slowed.delete(a);continue;}
   if(a.step&&a.step===z.step&&a.progress>z.prog&&a.progress<1){const d=a.progress-z.prog;a.progress-=d*z.ratio;const tr=a.progress-.035*Math.sin(4*Math.PI*a.progress);a.fx=a.x+(a.step[0]-a.x)*tr;a.fy=a.y+(a.step[1]-a.y)*tr;}
   z.prog=a.progress;z.step=a.step;}
  requestAnimationFrame(tick);
 }
 
 let sprintUntil=0,sprintPct=0;
 
 function wrapSpeed(){const base=W.GiranMoveSpeed;if(typeof base!=='function'||base.__sprint)return;const w=function(who){const v=base.apply(this,arguments);if(now()<sprintUntil&&who&&(who===player||player?.allies?.includes(who)))return Math.min(150,v+sprintPct);return v;};w.__sprint=true;W.GiranMoveSpeed=w;}
 W.addEventListener('load',()=>setTimeout(wrapSpeed,0));
 
 function before(def,t){
  const f=F(),L=f?.leader;if(!L||!t)return '';const tp=G().point(t);if(!tp)return '';
  const d=dist(L,tp);
  if(def.act==='dash'){if(d>def.range)return '\u76ee\u6a19\u8d85\u51fa '+def.range+' \u683c';if(d>1){let [x,y]=slide(f,L,tp.x,tp.y,def.range,1);if(Math.max(Math.abs(tp.x-x),Math.abs(tp.y-y))>1){const c=bestCell(f,L,tp,1,(cx,cy)=>-dist({x:cx,y:cy},L)+(seeable(f,{x:cx,y:cy},tp)?0:-50));if(c)[x,y]=c;}leaderMove(f,x,y,hd(tp.x-x,tp.y-y));}}
  if(def.act==='behind'||def.act==='flank'){if(d>def.range)return '\u76ee\u6a19\u8d85\u51fa '+def.range+' \u683c';
   const face=N(tp.heading),bx=def.act==='behind'?-DIRS[face][0]:Math.sign(tp.x-L.x)||1,by=def.act==='behind'?-DIRS[face][1]:Math.sign(tp.y-L.y)||0;
   const c=bestCell(f,L,tp,1,(x,y)=>(x-tp.x)*bx+(y-tp.y)*by-(x===tp.x&&y===tp.y?99:0)+(seeable(f,{x,y},tp)?0:-50));
   if(c)leaderMove(f,c[0],c[1],hd(tp.x-c[0],tp.y-c[1]));}
  if(def.act==='pull'&&!t.boss&&d>1){if(d>def.range)return '\u76ee\u6a19\u8d85\u51fa '+def.range+' \u683c';const [x,y]=slide(f,tp,L.x,L.y,def.range,1);place(f,tp,x,y,hd(L.x-x,L.y-y));}
  return '';
 }
 function after(def,t){
  const f=F(),L=f?.leader;if(!L)return;const tp=t&&G().point(t);
  if(def.act==='push'||def.push){if(tp&&!t.boss&&t.curHp>0){const h=hd(tp.x-L.x,tp.y-L.y);if(h>=0){let x=tp.x,y=tp.y;for(let k=0;k<(def.push||3);k++){if(!stepOk(f,tp,x,y,h))break;x+=DIRS[h][0];y+=DIRS[h][1];}place(f,tp,x,y,(h+4)%8);}}}
  if(def.act==='leap'){const from=tp||L;const c=bestCell(f,L,L,def.leap,(x,y)=>dist({x,y},from)*10-Math.abs(dist({x,y},L)-def.leap)*3);if(c)leaderMove(f,c[0],c[1],tp?hd(tp.x-c[0],tp.y-c[1]):-1);}
  if(def.act==='sprint'){wrapSpeed();sprintUntil=now()+def.sprintSec;sprintPct=def.sprint;}
  if(def.act==='aura'){for(const m of mapState.mobs||[]){if(!m||m.curHp<=0||m._dead)continue;const a=G().point(m);if(a&&dist(a,L)<=def.radius)slowActor(a,def.slow,def.slowSec);}}
  if(def.act==='snare'&&tp&&t.curHp>0)slowActor(tp,def.slow,def.slowSec);
  if(def.act==='zone'&&tp)zones.push({field:f,x:tp.x,y:tp.y,ratio:def.slow,until:now()+def.zoneSec});
 }
 function current(){try{const g=G();if(W.GiranRoam?.manual?.())return GiranRoam.locked();const m=mapState.mobs[mapState.targetIdx];return m&&m.curHp>0&&!m._dead?m:null;}catch(e){return null;}}
 const orig=CC.cast;
 CC.cast=function(id,target,selected,p){
  const m=MOB.get(id);if(!m||p&&p!==player)return orig.apply(this,arguments);
  const s=C.skills.get(id);
  if(!freeMode()){s.plan=m.stand;return orig.call(this,id,target,selected);}
  const t=target||current();
  
  s.plan={...m.free,ops:[]};const why=CC.reason(player,s,t);
  if(why){s.plan=m.stand;return {ok:false,reason:why};}
  if(!t){s.plan=m.stand;return {ok:false,reason:'\u76ee\u524d\u6c92\u6709\u76ee\u6a19'};}
  const far=before(m.def,t);if(far){s.plan=m.stand;return {ok:false,reason:far};}
  s.plan=m.free;let r;
  try{r=orig.call(this,id,t,selected);}finally{s.plan=m.stand;}
  if(r&&r.ok)try{after(m.def,t);}catch(e){console.warn(e);}
  return r;
 };
 const oldCast=W.castSkill;W.castSkill=function(id){if(MOB.has(id))return CC.cast(id).ok;return oldCast.apply(this,arguments);};
 CC.__mobility={report,MOB,freeMode};
})(window);
