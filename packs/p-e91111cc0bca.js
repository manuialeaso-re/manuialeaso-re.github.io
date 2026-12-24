 
;try{ 
 
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.LineageArcadeCore=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const copy=x=>JSON.parse(JSON.stringify(x));
 function seeded(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
 function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 const TILES=[];
 const civ=[[6,6,'\u5929'],[1,1,'\u5730'],[4,4,'\u4eba'],[3,1,'\u548c'],[5,5,'\u6885'],[3,3,'\u9577\u4e09'],[2,2,'\u677f\u51f3'],[6,5,'\u65a7\u982d'],[6,4,'\u7d05\u982d\u5341'],[6,1,'\u9ad8\u8173\u4e03'],[5,1,'\u5927\u982d\u516d']];
 civ.forEach(([a,b,name],i)=>{for(let n=0;n<2;n++)TILES.push({id:TILES.length,a,b,name,suit:'c',rank:11-i,group:i<4?4-i:0});});
 [[6,3,'\u96dc\u4e5d',6,4],[5,4,'\u96dc\u4e5d',6,4],[6,2,'\u96dc\u516b',5,3],[5,3,'\u96dc\u516b',5,3],[5,2,'\u96dc\u4e03',4,2],[4,3,'\u96dc\u4e03',4,2],[4,1,'\u96dc\u4e94',3,1],[3,2,'\u96dc\u4e94',3,1],[4,2,'\u5927\u516d',2,0],[2,1,'\u7d30\u4e09',1,0]].forEach(([a,b,name,rank,group])=>TILES.push({id:TILES.length,a,b,name,suit:'m',rank,group}));
 function combo(ids){
  if(!Array.isArray(ids)||!ids.length||ids.length>4||new Set(ids).size!==ids.length)return null;
  const t=ids.map(i=>TILES[i]);if(t.some(x=>!x))return null;const c=t.filter(x=>x.suit==='c'),m=t.filter(x=>x.suit==='m'),n=t.length;
  if(n===1)return{n,key:t[0].suit,rank:t[0].rank,name:t[0].name};
  if(n===2&&ids.includes(30)&&ids.includes(31))return{n,key:'supreme',rank:1,name:'\u81f3\u5c0a'};
  if(n===2&&c.length===2&&c[0].rank===c[1].rank)return{n,key:'cc',rank:c[0].rank,name:'\u96d9'+c[0].name};
  if(n===2&&m.length===2&&m[0].rank===m[1].rank)return{n,key:'mm',rank:m[0].rank,name:'\u96d9'+m[0].name};
  if(c.length&&m.length&&t[0].group>0&&t.every(x=>x.group===t[0].group))return{n,key:'mix'+c.length+m.length,rank:t[0].group,name:({2:'\u6587\u6b66',3:'\u4e09\u5f35',4:'\u56db\u5f35'})[n]+['','\u548c\u4e94','\u4eba\u4e03','\u5730\u516b','\u5929\u4e5d'][t[0].group]};
  return null;
 }
 function beats(a,b){return!!a&&!!b&&a.key===b.key&&a.rank>b.rank;}
 function subsets(a,n){const out=[];function go(start,b){if(b.length===n){out.push(b);return;}for(let i=start;i<a.length;i++)go(i+1,b.concat(a[i]));}go(0,[]);return out;}
 function legalLeads(hand){return[1,2,3,4].flatMap(n=>subsets(hand,n)).filter(x=>combo(x));}
 function tianNew(rng,banker=0){const deck=shuffle(TILES.map(t=>t.id),rng);return{hands:[0,1,2,3].map(i=>deck.slice(i*8,i*8+8)),banker,turn:banker,leader:banker,columns:[0,0,0,0],scores:[0,0,0,0],seen:[],trick:[],best:null,winner:banker,history:[],phase:'playing',plays:0};}
 function transfer(g,w,l,n){const v=n*((w===g.banker||l===g.banker)?2:1);g.scores[w]+=v;g.scores[l]-=v;}
 function tianPlay(g,seat,ids,up=true){
  if(g.phase!=='playing'||seat!==g.turn)throw Error('\u5c1a\u672a\u8f2a\u5230\u9019\u500b\u5ea7\u4f4d');
  const hand=g.hands[seat];if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!hand.includes(id)))throw Error('\u624b\u724c\u4e0d\u7b26');
  const c=combo(ids),lead=!g.trick.length,n=lead?ids.length:g.best.n;
  if(ids.length!==n)throw Error('\u9808\u8ddf\u51fa\u76f8\u540c\u5f35\u6578');
  const early=!lead&&hand.length===1&&g.columns[seat]===0;
  if(lead&&(!up||!c))throw Error('\u8acb\u9078\u64c7\u5408\u6cd5\u7684\u9818\u51fa\u724c\u7d44');
  if(!lead&&up&&(early||!beats(c,g.best)))throw Error(early?'\u524d\u4e03\u5f35\u672a\u53d6\u68df\uff0c\u6700\u5f8c\u55ae\u5f35\u9808\u588a\u724c':'\u724c\u578b\u4e0d\u540c\u6216\u4e0d\u5927\u65bc\u76ee\u524d\u724c\u7d44\uff0c\u8acb\u588a\u724c');
  g.hands[seat]=hand.filter(id=>!ids.includes(id));g.plays++;
  if(up){g.best=c;g.winner=seat;g.seen.push(...ids);}
  g.trick.push({seat,ids:up?ids.slice():null,n,up});
  if(g.trick.length<4){g.turn=(seat+1)%4;return g;}
  const w=g.winner,best=g.best;g.columns[w]+=n;
  if(best.key==='supreme'||n===4)for(let l=0;l<4;l++)if(l!==w)transfer(g,w,l,best.key==='supreme'?2:4);
  g.history.push({winner:w,n,name:best.name,plays:copy(g.trick)});
  if(!g.hands[0].length){
   let factor=(n===4||best.key==='supreme'||best.key==='m'&&best.rank===1)?2:1;
   if(g.columns[w]===8)factor*=2;
   const last=g.trick.find(x=>x.seat===g.leader),smallLed=n===1&&last.up&&last.ids[0]===31;
   for(let l=0;l<4;l++)if(l!==w){const amount=g.columns[l]===0?5:4-g.columns[l];
    
    if(smallLed&&best.key==='m'&&best.rank===2&&l!==g.leader&&amount>0){const v=amount*factor*((l===g.banker||w===g.banker)?2:1);g.scores[w]+=v;g.scores[g.leader]-=v;}
    else transfer(g,w,l,amount*factor);
   }
   g.phase='done';g.lastWinner=w;g.lastFactor=factor;
  }else{g.turn=w;g.leader=w;g.trick=[];g.best=null;}
  return g;
 }
 const tileCost=id=>{const t=TILES[id];return t.rank+(t.group?2:0)+(id===31?1:0);};
 function tianActions(g,seat){const h=g.hands[seat],lead=!g.trick.length;
  if(lead)return legalLeads(h).map(ids=>({ids,up:true}));
  const groups=subsets(h,g.best.n),canWin=!(h.length===1&&!g.columns[seat]);
  const wins=canWin?groups.filter(ids=>beats(combo(ids),g.best)).map(ids=>({ids,up:true})):[];
  const burns=groups.sort((a,b)=>a.reduce((s,id)=>s+tileCost(id),0)-b.reduce((s,id)=>s+tileCost(id),0)).slice(0,3).map(ids=>({ids,up:false}));
  return wins.concat(burns);
 }
 function quickScore(g,seat,a){const h=g.hands[seat],cost=a.ids.reduce((s,id)=>s+tileCost(id),0),last=h.length===a.ids.length,c=combo(a.ids);
  return (a.up?last?100:!g.columns[seat]?25:7:0)+(a.up&&a.ids.length>1?8*a.ids.length:0)+(c&&c.key==='supreme'&&a.up?22:0)-cost*(last?.05:.7);
 }
 function greedy(g,seat,rng){const actions=tianActions(g,seat);actions.sort((a,b)=>quickScore(g,seat,b)-quickScore(g,seat,a));return actions[0];}
 
 function tianView(g,seat){const v=copy(g);v.hands=g.hands.map((h,i)=>i===seat?h.slice():h.map(()=>null));v.seat=seat;return v;}
 function aiSearch(view,rng=seeded(1)){
  const seat=view.seat,choices=tianActions(view,seat).sort((a,b)=>quickScore(view,seat,b)-quickScore(view,seat,a)).slice(0,view.legend?32:16),sums=choices.map(()=>0),counts=choices.map(()=>0);let iteration=0;
  const known=new Set(view.hands[seat].concat(view.seen)),unknown=TILES.map(t=>t.id).filter(id=>!known.has(id));
  return{step(samples=1){for(let z=0;z<samples;z++){
    const ci=iteration++%choices.length,sim=copy(view),pool=shuffle(unknown,rng);let at=0;
    sim.hands=sim.hands.map((h,i)=>i===seat?h:pool.slice(at,(at+=h.length)));
    try{tianPlay(sim,seat,choices[ci].ids,choices[ci].up);let guard=0;while(sim.phase!=='done'&&guard++<32){const a=greedy(sim,sim.turn,rng);tianPlay(sim,sim.turn,a.ids,a.up);}sums[ci]+=sim.scores[seat];counts[ci]++;}catch{counts[ci]++;sums[ci]-=256;}
   }return iteration;},best(){let best=0;for(let i=1;i<choices.length;i++)if(counts[i]&&(sums[i]/counts[i]>sums[best]/Math.max(1,counts[best])))best=i;return choices[best];},choices:choices.length};
 }
 function normalTian(view){return greedy(view,view.seat);}

 const rank=c=>Math.floor(c/4)+1, val=c=>Math.min(10,rank(c));
 function bjValue(cards){let total=cards.reduce((n,c)=>n+val(c),0),soft=cards.some(c=>rank(c)===1)&&total+10<=21;if(soft)total+=10;return{total,soft,bust:total>21,natural:cards.length===2&&total===21};}
 function bjShoe(rng){return{cards:shuffle(Array.from({length:312},(_,i)=>i%52),rng),pos:0,seen:[]};}
 function draw(shoe,publicCard=true){if(shoe.pos>=shoe.cards.length)throw Error('\u724c\u9774\u5df2\u7a7a');const c=shoe.cards[shoe.pos++];if(publicCard)shoe.seen.push(c);return c;}
 function hiLoTrue(shoe){let rc=0;for(const c of shoe.seen){const v=val(c);if(v>=2&&v<=6)rc++;else if(v===1||v===10)rc--;}const left=Math.max(52,shoe.cards.length-shoe.pos);return rc/(left/52);}
 function bjNew(shoe,mode){const g={player:[],npc:[],dealer:[],mode,pMult:1,nMult:1,nBase:mode==='legend'?Math.max(1,Math.min(4,Math.floor(1+hiLoTrue(shoe)))):1,phase:'player',npcLog:[]};g.player.push(draw(shoe));g.npc.push(draw(shoe));g.dealer.push(draw(shoe));g.player.push(draw(shoe));g.npc.push(draw(shoe));g.dealer.push(draw(shoe,false));g.dealerNatural=bjValue(g.dealer).natural;return g;}
 function bjReturn(cards,dealer){const a=bjValue(cards),b=bjValue(dealer);if(a.bust)return 0;if(b.natural)return a.natural?1:0;if(a.natural)return 2.5;return b.bust||a.total>b.total?2:a.total===b.total?1:0;}
 function unseen(shoe){const n=Array(11).fill(24);n[0]=0;n[10]=96;for(const c of shoe.seen)n[val(c)]--;return n;}
 function bjAdvice(cards,up,counts,canDouble){
  const all=counts.slice(),total=all.reduce((a,b)=>a+b,0)||312,p=all.map(n=>n/total),memoD=new Map(),memoP=new Map();
  function add(v,s,n){let t=v+n,soft=s;if(n===1&&t+10<=21){t+=10;soft=true;}if(t>21&&soft){t-=10;soft=false;}return[t,soft];}
  function dealer(t,s){const key=t+':'+s;if(memoD.has(key))return memoD.get(key);const result=Array(23).fill(0);if(t>=17){result[t>21?22:t]=1;return result;}for(let n=1;n<=10;n++)if(p[n]){const[v,b]=add(t,s,n),next=dealer(v,b);for(let k=17;k<=22;k++)result[k]+=p[n]*next[k];}memoD.set(key,result);return result;}
  const dist=Array(23).fill(0);let denom=0;const uv=val(up),ut=uv===1?11:uv;
  for(let n=1;n<=10;n++){if(uv===1&&n===10||uv===10&&n===1)continue;denom+=p[n];const[t,s]=add(ut,uv===1,n),d=dealer(t,s);for(let k=17;k<=22;k++)dist[k]+=p[n]*d[k];}
  for(let k=17;k<=22;k++)dist[k]/=denom||1;
  const stand=t=>t>21?-1:dist[22]+dist.slice(17,22).reduce((s,n,i)=>s+n*(t>i+17?1:t<i+17?-1:0),0);
  function best(t,s){if(t>21)return-1;const key=t+':'+s;if(memoP.has(key))return memoP.get(key);let hit=0;for(let n=1;n<=10;n++)if(p[n]){const[v,b]=add(t,s,n);hit+=p[n]*best(v,b);}const v=Math.max(stand(t),hit);memoP.set(key,v);return v;}
  const v=bjValue(cards);if(v.total>=21)return{action:'stand',stand:stand(v.total),hit:-1,double:-2};
  let hit=0,dbl=0;for(let n=1;n<=10;n++)if(p[n]){const[t,s]=add(v.total,v.soft,n);hit+=p[n]*best(t,s);dbl+=p[n]*stand(t)*2;}
  const choices=[['stand',stand(v.total)],['hit',hit]];if(canDouble)choices.push(['double',dbl]);choices.sort((a,b)=>b[1]-a[1]);return{action:choices[0][0],stand:stand(v.total),hit,double:dbl};
 }
 function bjFinish(g,shoe){if(g.phase==='done')return;
  if(!g.dealerNatural&&!bjValue(g.npc).natural){let n=0;while(!bjValue(g.npc).bust&&n++<18){const v=bjValue(g.npc),a=g.mode!=='normal'?bjAdvice(g.npc,g.dealer[0],unseen(shoe),g.npc.length===2).action:(v.total<17?'hit':'stand');g.npcLog.push(a);if(a==='stand')break;g.npc.push(draw(shoe));if(a==='double'){g.nMult=2;break;}}}
  shoe.seen.push(g.dealer[1]);if(!g.dealerNatural)while(bjValue(g.dealer).total<17)g.dealer.push(draw(shoe));
  g.pReturn=bjReturn(g.player,g.dealer);g.nReturn=bjReturn(g.npc,g.dealer);g.pNet=(g.pReturn-1)*g.pMult;g.nNet=(g.nReturn-1)*g.nMult*(g.nBase||1);g.phase='done';
 }
 function bjAct(g,shoe,action){if(g.phase!=='player')throw Error('\u724c\u5c40\u5df2\u7d50\u675f');if(!['hit','stand','double'].includes(action))throw Error('\u672a\u77e5\u64cd\u4f5c');if(action==='double'&&g.player.length!==2)throw Error('\u53ea\u6709\u8d77\u624b\u5169\u5f35\u53ef\u4ee5\u52a0\u500d');
  if(action!=='stand')g.player.push(draw(shoe));if(action==='double')g.pMult=2;
  if(action!=='hit'||bjValue(g.player).total>=21)bjFinish(g,shoe);return g;
 }

 const PIN_W=400,PIN_H=500,PINS=[];
 for(let row=0;row<11;row++)for(let col=0;col<9;col++){const x=30+col*42+(row%2?21:0);if(x<377)PINS.push({x,y:80+row*31});}
 const POCKETS=[0,0,.5,1,3,1,.5,0,0];
 function ball(seed,power,trace=false){const rng=seeded(seed);power=Math.max(0,Math.min(100,Number(power)||0));let x=389,y=455,vx=0,vy=-920-power*1.5,steps=0,path=[],launched=false;
  const dt=1/120;for(;steps<2400&&y<480;steps++){
   vy+=840*dt;x+=vx*dt;y+=vy*dt;
   if(x<8){x=8;vx=Math.abs(vx)*.7;}if(x>392){x=392;vx=-Math.abs(vx)*.7;}if(y<10){y=10;vy=Math.abs(vy)*.65;}
   if(!launched&&y<55){launched=true;vx=-90-power*1.8+(rng()-.5)*24;}
   if(launched)for(const pin of PINS){if(Math.abs(y-pin.y)>10||Math.abs(x-pin.x)>10)continue;let dx=x-pin.x,dy=y-pin.y,d=Math.hypot(dx,dy);if(d<9){if(d<.01){dx=1;dy=-1;d=Math.SQRT2;}const nx=dx/d,ny=dy/d,dot=vx*nx+vy*ny;x=pin.x+nx*9.1;y=pin.y+ny*9.1;if(dot<0){vx-=1.65*dot*nx;vy-=1.65*dot*ny;}vx+=(rng()-.5)*9;}}
   if(steps%4===0&&trace)path.push([+x.toFixed(2),+y.toFixed(2)]);
  }
  
  const stalled=y<480,index=stalled?-1:Math.min(8,Math.max(0,Math.floor(x/(400/9)))),jackpot=!stalled&&index===4&&rng()<.02,mult=stalled?1:POCKETS[index]+(jackpot?20:0);
  if(trace)path.push([x,Math.min(y,480)]);return{index,jackpot,mult,stalled,path,steps};
 }
 function pachinko(seed,power,trace=false){const rng=seeded(seed),balls=Array.from({length:10},()=>ball(Math.floor(rng()*4294967296),power,trace));return{balls,mult:balls.reduce((s,b)=>s+b.mult,0)/10};}
 return{copy,seeded,shuffle,TILES,combo,beats,legalLeads,tianNew,tianPlay,tianActions,tianView,aiSearch,normalTian,bjValue,bjShoe,bjNew,bjAct,bjFinish,bjReturn,bjAdvice,unseen,rank,val,PINS,POCKETS,PIN_W,PIN_H,ball,pachinko};
});

}catch(e){try{console.error("[pack] merged/arcade-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.LineagePachinkoCore=factory();})(typeof window==='object'?window:globalThis,function(){'use strict';
 const MACHINES={
  p99:{name:'\u7fe0\u7389\u7269\u8a9e',den:99,stDen:39,st:30,chance:20,enter:.5,first:4,later:8,prize:8,color:'#6ec49c'},
  p199:{name:'\u9ec3\u91d1\u9a0e\u58eb',den:199,stDen:59,st:45,chance:30,enter:.55,first:4,later:10,prize:10,color:'#e5c779'},
  p319:{name:'\u8d64\u9f8d\u964d\u81e8',den:319,stDen:89,st:70,chance:50,enter:.6,first:4,later:10,prize:15,color:'#ed8a79'}
 };
 const copy=x=>JSON.parse(JSON.stringify(x));
 function random(s){s.rng=(s.rng+0x6d2b79f5)>>>0;let t=s.rng;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}
 function create(machine,seed){if(!MACHINES[machine])throw Error('\u672a\u77e5\u67cf\u9752\u54e5\u6a5f\u53f0');return{v:2,machine,rng:seed>>>0,clock:0,balls:100,bought:100,spent:0,earned:0,mode:'normal',remaining:0,queue:[],spin:null,bonus:null,flight:[],reels:[1,2,3],last:'\u8abf\u6574\u65cb\u9215\u81f3\u5de6\u6253\u5340\uff0c\u59cb\u52d5\u53e3\u5165\u8cde\u5f8c\u624d\u62bd\u9078\u3002',hits:0,chain:0,maxChain:0,rotations:0,seq:0};}
 function add(s,n){if(n!==100)throw Error('\u6bcf\u6b21\u501f\u7403 100 \u9846');s.balls+=n;s.bought+=n;}
 const PINS=[];for(let row=0;row<9;row++)for(let col=0;col<8;col++){const x=45+col*44+(row%2)*15,y=110+row*38;if(x<115||x>285||y>350)PINS.push({x,y});}
 function award(s,n){s.balls+=n;s.earned+=n;}
 function ticket(s){if(s.queue.length>=4)return;const m=MACHINES[s.machine],den=s.mode==='st'?m.stDen:m.den;
  const hit=random(s)<1/den,digit=1+Math.floor(random(s)*9);s.queue.push({hit,high:s.mode==='st',reels:hit?[digit,digit,digit]:[digit,random(s)<.24?digit:digit%9+1,(digit+1)%9+1]});
 }
 function launch(s,power){if(!s.balls)return;const right=power>=78,aim=Math.max(0,1-Math.abs(power-56)/42),r=random(s);let target='out';
  if(right&&s.bonus)target=r<.83?'attacker':'out';
  else if(right&&['st','chance'].includes(s.mode))target=r<.7?'electric':'out';
  else if(!right&&power>=18&&!s.bonus)target=r<.105*aim?'start':r<.105*aim+.045?'side':'out';
  const x=target==='start'?200:target==='electric'?327:target==='attacker'?331:target==='side'?(right?360:43):55+random(s)*290;
  s.balls--;s.spent++;s.flight.push({id:++s.seq,start:s.clock,end:s.clock+1350+Math.floor(random(s)*250),right,target,x,wiggle:random(s)*Math.PI*2});
 }
 function finishBonus(s){const m=MACHINES[s.machine],high=s.bonus.high;s.bonus=null;
  if(high||random(s)<m.enter){s.mode='st';s.remaining=m.st;s.last='\u78ba\u8b8a ST\uff01\u8acb\u53f3\u6253\u30fb\u5269\u9918 '+m.st+' \u56de\u8f49';}
  else{s.mode='chance';s.remaining=m.chance;s.last='\u6642\u77ed\uff01\u8acb\u53f3\u6253\u30fb\u5269\u9918 '+m.chance+' \u56de\u8f49';}
 }
 function nextRound(s){const b=s.bonus;if(++b.round>b.rounds){finishBonus(s);return;}b.accepted=0;b.until=s.clock+10000;s.last='\u5927\u7576 '+b.round+' / '+b.rounds+' R\u30fb\u53f3\u6253\u5927\u5165\u8cde\u53e3';}
 function arrive(s,b){
  if(b.target==='attacker'&&s.bonus){award(s,MACHINES[s.machine].prize);if(++s.bonus.accepted>=10)nextRound(s);}
  else if(b.target==='start'&&!s.bonus){award(s,3);ticket(s);}
  else if(b.target==='electric'&&!s.bonus&&['st','chance'].includes(s.mode)){award(s,1);ticket(s);}
  else if(b.target==='side')award(s,5);
 }
 function tick(s,ms){
  s.clock+=ms;
  const landed=s.flight.filter(b=>b.end<=s.clock);s.flight=s.flight.filter(b=>b.end>s.clock);landed.forEach(b=>arrive(s,b));
  if(s.bonus&&s.clock>=s.bonus.until)nextRound(s);
  if(s.spin&&s.clock>=s.spin.until){const t=s.spin.ticket;s.reels=t.reels;s.spin=null;s.rotations++;
    if(t.hit){const m=MACHINES[s.machine];s.hits++;s.chain++;s.maxChain=Math.max(s.chain,s.maxChain);s.mode='bonus';s.bonus={round:1,rounds:t.high?m.later:m.first,accepted:0,until:s.clock+10000,high:t.high};s.last='\u5927\u7576\uff01'+s.chain+' \u9023\u838a\u30fb\u8acb\u53f3\u6253';}
    else {s.last='\u672a\u4e2d\u734e';if(['st','chance'].includes(s.mode)&&s.remaining<=0){s.mode='normal';s.chain=0;s.last='\u56de\u5230\u901a\u5e38\u30fb\u8acb\u5de6\u6253';}}
  }
  if(!s.spin&&!s.bonus&&s.queue.length){const t=s.queue.shift();s.spin={ticket:t,start:s.clock,until:s.clock+(s.mode==='normal'?2300:1100)};if(['st','chance'].includes(s.mode))s.remaining=Math.max(0,s.remaining-1);s.last=t.reels[0]===t.reels[1]?'REACH\u30fb\u807d\u724c\u6f14\u51fa':'\u5716\u67c4\u8b8a\u52d5\u4e2d';}
 }
 
 
 function batch(before,power,shoot=true,trace=false,continuous=false){
  const s=copy(before);if(s.v!==2||!MACHINES[s.machine])throw Error('\u6a5f\u53f0\u5b58\u6a94\u7248\u672c\u4e0d\u7b26');
  power=Math.max(0,Math.min(100,Number(power)||0));const frames=[];
  const steps=continuous?60:96;
  const gap=continuous===2?4:12;   
  for(let i=0;i<steps;i++){if(shoot&&i%gap===0&&i<60)launch(s,power);tick(s,50);if(trace&&i%2===0)frames.push(copy(s));}
  return{state:s,frames,duration:steps*50};
 }
 function streamBatch(before,power,shoot=true,trace=false){return batch(before,power,shoot,trace,true);}
 function fastBatch(before,power,shoot=true,trace=false){return batch(before,power,shoot,trace,2);}
 function position(b,clock){const t=Math.max(0,Math.min(1,(clock-b.start)/(b.end-b.start))),side=b.right?345:55;
  if(t<.35){const u=t/.35;return{x:375+(side-375)*u,y:485-435*Math.sin(u*Math.PI/2)};}
  const u=(t-.35)/.65,edge=b.right?335:65,endY={start:450,electric:370,attacker:452,side:438,out:510}[b.target]||510,y=50+(endY-50)*u;
  const spread=u<.7?edge:edge+(b.x-edge)*(u-.7)/.3;
  return{x:spread+Math.sin(u*35+b.wiggle)*9*Math.sin(Math.PI*u),y};
 }
 function busy(s){return !!(s.spin||s.queue.length||s.flight.length||s.bonus);}
 return{MACHINES,PINS,create,add,batch,streamBatch,fastBatch,position,busy,copy};
});

}catch(e){try{console.error("[pack] merged/pachinko-core.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){'use strict';
 const C=W.LineageArcadeCore,H=W.__afkGameHall,G=W.LineageGrowth;
 const NAMES={tian:'\u56db\u4eba\u6253\u5929\u4e5d',bj:'21 \u9ede',pin:'\u67cf\u9752\u54e5\u6a5f\u53f0'};
 const STAKES={tian:{gold:[10000,50000,100000,500000,1000000],dia:[20,100,200,1000,2000],blood:[2,10,20,100,200]},bj:{gold:[10000,50000,100000,500000,1000000],dia:[20,100,200,1000,2000],blood:[2,10,20,100,200]},pin:{gold:[50000],dia:[100],blood:[10]}};
 const P=()=>typeof player!=='undefined'&&player&&player.cls?player:null;
 let busy=false,blocked=false;
 function data(){const p=P();if(!p)throw Error('\u8acb\u5148\u9032\u5165\u89d2\u8272');if(p.afkArcade===undefined)p.afkArcade={v:1,seq:0,round:null,frac:{gold:0,dia:0,blood:0},history:[],stats:{},banker:{normal:0,expert:0,legend:0},shoes:{}};
  const d=p.afkArcade;if(!d||d.v!==1||!d.frac||!d.history||!d.stats||!d.banker||!d.shoes)throw Error('\u5c0f\u904a\u6232\u8cc7\u6599\u7248\u672c\u7570\u5e38\uff0c\u8acb\u4fdd\u7559\u5b58\u6a94\u4e26\u4f7f\u7528\u5b58\u6a94\u4fee\u5fa9');return d;
 }
 function seed(){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0];}
 function active(){const r=data().round;return r&&!r.settled?r:null;}
 function check(){if(blocked)throw Error('\u4ea4\u6613\u56de\u5fa9\u5c1a\u672a\u5b8c\u6210\uff0c\u8acb\u5148\u4e0b\u8f09\u4ea4\u6613\u5099\u4efd');const p=P();if(!p||p.dead||p.classicMode)throw Error('\u8acb\u4f7f\u7528\u5b58\u6d3b\u7684\u975e\u7d93\u5178\u89d2\u8272');if(busy)throw Error('\u6b63\u5728\u4fdd\u5b58\u4e0a\u4e00\u500b\u64cd\u4f5c');return p;}
 function transact(label,fn){check();
  const disk=_saveUnwrap(_lzGet('lineage_idle_save_'+currentSlot));
  if(disk.signed&&!disk.ok)throw Error('\u5b58\u6a94\u5b8c\u6574\u6027\u6aa2\u67e5\u5931\u6557\uff0c\u672a\u9032\u884c\u4ea4\u6613');
  if(disk.payload){const stored=JSON.parse(disk.payload).p.afkArcade,live=data();if(JSON.stringify(stored)!==JSON.stringify(live)&&!(stored===undefined&&live.seq===0&&!live.round))throw Error('\u89d2\u8272\u7684\u5c0f\u904a\u6232\u8cc7\u6599\u5df2\u88ab\u5176\u4ed6\u5206\u9801\u66f4\u65b0\uff0c\u8acb\u91cd\u65b0\u8b80\u53d6\u89d2\u8272');}
  busy=true;const log=W.logSys;
  
  if(typeof log==='function')W.logSys=function(message){if(message==='\u904a\u6232\u9032\u5ea6\u5df2\u5132\u5b58\u3002')return;return log.apply(this,arguments);};
  try{return G.transaction(label,fn,(disk,p)=>JSON.stringify(disk.p.afkArcade)===JSON.stringify(p.afkArcade)&&disk.p.gold===p.gold&&JSON.stringify(disk.p.inv)===JSON.stringify(p.inv));}
  catch(e){if(/\u56de\u5fa9\u5931\u6557/.test(e.message))blocked=true;throw e;}
  finally{if(typeof log==='function')W.logSys=log;busy=false;}
 }
 function settle(d,r){if(r.settled)return;let raw=r.game==='tian'?r.reserve+r.g.scores[0]*r.stake:r.game==='bj'?r.reserve+r.g.pNet*r.stake:r.g.v===2?r.g.s.balls*r.stake/100:r.stake*r.g.mult;
  if(!Number.isFinite(raw)||raw<0||raw>Number.MAX_SAFE_INTEGER/100)throw Error('\u6d3e\u5f69\u91d1\u984d\u8d85\u51fa\u5b89\u5168\u7bc4\u570d');
  if(r.mode==='legend'&&raw>r.reserve){const bn=(raw-r.reserve)*0.05;raw+=bn;r.legendBonus=bn;d.legendWins=(d.legendWins||0)+1;}
  const cents=Math.round(raw*100)+(d.frac[r.cur]||0),pay=Math.floor(cents/100);d.frac[r.cur]=cents%100;
  if(r.cur!=='gold'&&W.__afkGam){if(W.__afkGam.isDone(r.id)){r.settled=true;r.returned=0;r.finished=Date.now();return;}W.__afkGam.done(r.id);}    
  if(pay&&!H.credit(r.cur,pay))throw Error('\u6d3e\u5f69\u5165\u5e33\u5931\u6557');r.settled=true;r.returned=pay;r.finished=Date.now();
  const key=r.game+':'+r.mode+':'+r.cur,s=d.stats[key]||(d.stats[key]={rounds:0,net:0,win:0,playerPoints:0,aiPoints:0});s.rounds++;s.net+=raw-r.reserve;if(raw>r.reserve)s.win++;
  if(r.game==='bj'){s.playerPoints+=r.g.pNet;s.aiPoints+=r.g.nNet;}if(r.game==='tian')d.banker[r.mode]=r.g.lastWinner;
  const bet=r.game==='bj'?r.stake*r.g.pMult:r.reserve,won=r.game==='bj'?r.g.pReturn*bet:raw;
  H.statAdd('arcade-'+r.game+'-'+r.mode,r.cur,bet,won,bet?won/bet:0,true);
  d.history.unshift({id:r.id,game:r.game,mode:r.mode,cur:r.cur,net:raw-r.reserve,at:r.finished});d.history=d.history.slice(0,30);
 }
 function start(game,mode,cur,stake,power=55,machine='p99'){check();if(active())throw Error('\u8acb\u5148\u5b8c\u6210\u76ee\u524d\u5df2\u4ed8\u6b3e\u7684\u724c\u5c40');if(!NAMES[game]||!(game==='pin'?!!W.LineagePachinkoCore.MACHINES[machine]:['normal','expert','legend'].includes(mode))||!STAKES[game][cur]?.includes(stake))throw Error('\u4e0b\u6ce8\u9078\u9805\u4e0d\u7b26');if(game==='pin')mode=machine;
  const reserve=stake*(game==='tian'?256:game==='bj'?2:1);if(!H.curReady(cur)||H.balance(cur)<reserve)throw Error('\u9918\u984d\u4e0d\u8db3\uff0c\u672c\u5c40\u9700\u9810\u7559 '+reserve.toLocaleString()+' '+H.CURS[cur]);
  const d=C.copy(data()),randomSeed=seed(),rng=C.seeded(randomSeed),r={id:Date.now().toString(36)+'-'+(++d.seq)+'-'+randomSeed,game,mode,cur,stake,reserve,created:Date.now(),settled:false};
  if(game==='tian')r.g=C.tianNew(rng,d.banker[mode]||0);
  if(game==='bj'){let shoe=d.shoes[mode];if(!shoe||shoe.cards.length-shoe.pos<60)shoe=d.shoes[mode]=C.bjShoe(rng);r.g=C.bjNew(shoe,mode);if(r.g.dealerNatural||C.bjValue(r.g.player).natural)C.bjFinish(r.g,shoe);}
  if(game==='pin')r.g={v:2,phase:'playing',s:W.LineagePachinkoCore.create(machine,randomSeed),batch:null};
  d.round=r;
  return transact('\u958b\u59cb'+NAMES[game],()=>{if(!H.debit(cur,reserve))throw Error('\u6263\u6b3e\u5931\u6557');P().afkArcade=d;if(r.g.phase==='done')settle(d,r);return r;});
 }
 function act(id,action,extra){check();const d=C.copy(data()),r=d.round;if(!r||r.id!==id||r.settled)throw Error('\u9019\u5c40\u5df2\u7d50\u7b97\u6216\u4e0d\u5c6c\u65bc\u76ee\u524d\u89d2\u8272');
  if(r.game==='tian'){if(action!=='play')throw Error('\u672a\u77e5\u64cd\u4f5c');C.tianPlay(r.g,extra.seat,extra.ids,extra.up);}
  if(r.game==='bj')C.bjAct(r.g,d.shoes[r.mode],action);
  let debit=0;
  if(r.game==='pin'){
    if(r.g.v!==2){if(action!=='finish')throw Error('\u8acb\u5148\u7d50\u7b97\u820a\u7248\u843d\u7403\u7d00\u9304');r.g.phase='done';}
    else if(action==='batch'){
      if(r.g.batch)throw Error('\u4e0a\u4e00\u6279\u6f14\u51fa\u5c1a\u672a\u5b8c\u6210');
      const before=C.copy(r.g.s),power=Math.max(0,Math.min(100,Number(extra?.power)||0)),shoot=!!extra?.shoot;
      r.g.s=W.LineagePachinkoCore.fastBatch(before,power,shoot).state;r.g.batch={before,power,shoot,flow:2};
    }else if(action==='ack-batch'){if(!r.g.batch)throw Error('\u9019\u6279\u5df2\u5b8c\u6210');r.g.batch=null;}
    else if(action==='lend'){if(r.g.batch)throw Error('\u8acb\u5148\u505c\u6b62\u767c\u5c04');if(r.stake!==STAKES.pin[r.cur]?.[0])throw Error('\u9019\u5c40\u6cbf\u7528\u820a\u7403\u50f9\uff0c\u8acb\u5148\u7d50\u675f\u514c\u56de\u6301\u7403\uff0c\u518d\u4ee5\u65b0\u7403\u50f9\u5165\u5ea7');debit=STAKES.pin[r.cur][0];if(!H.curReady(r.cur)||H.balance(r.cur)<debit)throw Error('\u501f\u7403\u9918\u984d\u4e0d\u8db3');W.LineagePachinkoCore.add(r.g.s,100);r.reserve+=debit;}
    else if(action==='finish'){if(r.g.batch)throw Error('\u8acb\u7b49\u9019\u6279\u7403\u5b8c\u6210');if((W.LineagePachinkoCore.busy(r.g.s)||r.g.s.mode!=='normal')&&!extra?.forfeit)throw Error('\u5c1a\u6709\u62bd\u9078\u6216\u9023\u838a\u6a5f\u6703\uff0c\u8acb\u78ba\u8a8d\u7d50\u675f');r.g.phase='done';}
    else throw Error('\u672a\u77e5\u64cd\u4f5c');
  }
  return transact('\u4fdd\u5b58'+NAMES[r.game]+'\u724c\u5c40',()=>{if(debit&&!H.debit(r.cur,debit))throw Error('\u501f\u7403\u6263\u6b3e\u5931\u6557');P().afkArcade=d;if(r.g.phase==='done')settle(d,r);return r;});
 }
 W.LineageArcadeRuntime={NAMES,STAKES,data,active,start,act,transact,balance:H.balance,currencies:H.CURS,seed,backup:G.downloadBackup};
})(window);

}catch(e){try{console.error("[pack] merged/arcade-runtime.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){'use strict';
 const C=W.LineagePachinkoCore,R=W.LineageArcadeRuntime;
 let machine='p99',power=56,running=false,frame=0,timer=0,token=0,ctx=null,wantExit=false;
 const fmt=n=>Number(n).toLocaleString(),btn=(a,t,disabled=false)=>'<button type="button" class="arc-btn" data-pachi="'+a+'"'+(disabled?' disabled':'')+'>'+t+'</button>';
 const rules='\u6bcf 100 \u9846\u7403\u56fa\u5b9a\u70ba 50,000 \u91d1\u5e63\uff0f100 \u9f8d\u947d\uff0f10 \u8840\u9f8d\u947d\uff0c\u4e09\u7a2e\u5e63\u5225\u64c7\u4e00\u652f\u4ed8\uff0c\u4e09\u53f0\u6a5f\u5668\u50f9\u683c\u76f8\u540c\u3002\u6309\u4e00\u6b21\u300c\u958b\u59cb\u9023\u7e8c\u767c\u5c04\u300d\u5c31\u6703\u6301\u7e8c\u5c04\u51fa\u6301\u7403\uff0c\u76f4\u5230\u7528\u5b8c\u6216\u6309\u4e0b\u505c\u6b62\uff1b\u5165\u8cde\u7372\u5f97\u7684\u8cde\u7403\u4e5f\u6703\u63a5\u8457\u767c\u5c04\uff0c\u4e0d\u6703\u81ea\u52d5\u82b1\u9322\u501f\u7403\u3002\u7d50\u675f\u6642\u4f9d\u672c\u5c40\u7403\u50f9\u514c\u56de\u5269\u9918\u6301\u7403\uff0c\u96f6\u982d\u7d2f\u7a4d\u3002\u4e00\u822c\u72c0\u614b\u5de6\u6253\uff0c\u59cb\u52d5\u53e3\u5165\u8cde\u9000 3 \u7403\u4e26\u62bd\u4e00\u6b21\uff1b\u8b8a\u52d5\u4e2d\u6700\u591a\u4fdd\u7559 4 \u7403\uff0c\u6eff\u4fdd\u7559\u5f8c\u5165\u8cde\u53ea\u9000\u8cde\u7403\u3001\u4e0d\u8ffd\u52a0\u62bd\u9078\u3002\u5074\u5165\u8cde\u9000 5 \u7403\u3002\u5927\u7576\u8acb\u53f3\u6253\uff1a\u5927\u5165\u8cde\u53e3\u6bcf R \u6700\u591a\u63a5 10 \u7403\uff0c10 \u79d2\u672a\u6eff\u4e5f\u95dc\u9589\u8a72 R\u3002ST\uff0f\u6642\u77ed\u53f3\u6253\u96fb\u52d5\u59cb\u52d5\u53e3\uff0c\u5165\u8cde\u9000 1 \u7403\uff1bST \u4f7f\u7528\u5404\u6a5f\u53f0\u9ad8\u6a5f\u7387\uff0c\u6642\u77ed\u6cbf\u7528\u901a\u5e38\u6a5f\u7387\u3002\u6bcf\u6b21\u62bd\u9078\u7368\u7acb\uff0c\u9023\u8f38\u4e0d\u63d0\u9ad8\u4e0b\u6b21\u6a5f\u7387\uff1b\u6f14\u51fa\u4e0d\u6539\u8b8a\u7d50\u679c\u3002\u9019\u662f\u539f\u5275\u67cf\u9752\u54e5\u898f\u683c\u8207\u5165\u8cde\u6a21\u578b\uff0c\u4e0d\u5ba3\u7a31\u4efb\u4f55\u5546\u7528\u5be6\u6a5f\u7684\u7cbe\u78ba\u9084\u539f\u3002\u95dc\u7a97\u6703\u4fdd\u5b58\u9032\u5ea6\u4e26\u66ab\u505c\u767c\u5c04\uff0c\u56de\u4f86\u5f8c\u53ef\u7e7c\u7e8c\u3002';
 function spec(id){const m=C.MACHINES[id];return '\u901a\u5e38 1/'+m.den+' · ST 1/'+m.stDen+'\uff08'+m.st+' \u56de\uff09\n\u521d\u7576 '+m.first+'R\uff0fST \u5927\u7576 '+m.later+'R · \u6bcf\u5165\u8cde '+m.prize+' \u7403\n\u521d\u7576 '+Math.round(m.enter*100)+'% \u9032 ST\uff1b\u5426\u5247\u6642\u77ed '+m.chance+' \u56de';}
 function html(r,options){
  ctx={...ctx,...options};
  if(r&&!r.settled&&r.g.v!==2)return '<div class="arc-status">\u9019\u662f\u524d\u7248\u5df2\u4ed8\u6b3e\u7684\u843d\u7403\u7d00\u9304\uff0c\u5148\u4f9d\u539f\u7d50\u679c\u7d50\u6e05\u5f8c\u5373\u53ef\u9078\u64c7\u65b0\u6a5f\u53f0\u3002</div>'+btn('legacy','\u7d50\u7b97\u820a\u7d00\u9304');
  const active=r&&!r.settled,s=active?r.g.s:null,oldPrice=active&&r.stake!==R.STAKES.pin[r.cur][0];if(s)machine=s.machine;
  const picker=active?'':'<div class="pachi-machines">'+Object.entries(C.MACHINES).map(([id,m])=>'<button type="button" data-pachi="machine:'+id+'" class="pachi-machine '+(machine===id?'on':'')+'"><strong>'+m.name+'</strong><b>1 / '+m.den+'</b><small>'+(id==='p99'?'\u7518\u30c7\u30b8':id==='p199'?'\u8f15\u4e2d\u91cf':'\u91cd\u578b')+'</small></button>').join('')+'</div>';
  return picker+'<div class="pachi-spec">'+spec(machine).replaceAll('\n','<br>')+'</div><div class="pachi-layout"><div class="pachi-cabinet"><canvas id="pachi-board" width="420" height="560" aria-label="\u67cf\u9752\u54e5\u76e4\u9762\u3001\u4e2d\u592e\u62bd\u9078\u87a2\u5e55\u3001\u56db\u683c\u4fdd\u7559\u8207\u53f3\u5074\u5927\u5165\u8cde\u53e3"></canvas><div class="pachi-tray"><span>\u6301\u7403 <b id="pachi-balls">'+fmt(s?.balls||0)+'</b></span><span>\u5927\u7576 <b id="pachi-hits">'+(s?.hits||0)+'</b></span><span>\u56de\u8f49 <b id="pachi-spins">'+(s?.rotations||0)+'</b></span></div></div><div class="pachi-operation"><p id="pachi-state" role="status">'+(s?.last||'\u9078\u64c7\u6a5f\u53f0\u8207\u5e63\u5225\uff0c\u501f\u7403\u5f8c\u958b\u59cb\u904a\u73a9\u3002')+'</p><label class="pachi-handle">\u767c\u5c04\u65cb\u9215 <b id="pachi-power">'+power+'%</b><input id="pachi-handle" type="range" min="0" max="100" value="'+power+'" aria-label="\u67cf\u9752\u54e5\u767c\u5c04\u529b\u5ea6"></label><div class="pachi-aim">'+btn('left','\u2196 \u5de6\u6253')+btn('right','\u53f3\u6253 \u2197')+'</div><div class="arc-controls pachi-controls">'+(active?btn('fire',running?'\u505c\u6b62\u9023\u7e8c\u767c\u5c04':'\u958b\u59cb\u9023\u7e8c\u767c\u5c04',!running&&!s.balls&&!C.busy(s))+btn('lend','\u501f\u7403 +100',!!r.g.batch||running||oldPrice)+btn('exit','\u7d50\u675f\u4e26\u514c\u56de\u6301\u7403'):btn('enter','\u501f 100 \u7403\u30fb\u5165\u5ea7',options.blocked))+'</div><p class="arc-note">\u6309\u4e00\u6b21\u6301\u7e8c\u767c\u5c04\u81f3\u6301\u7403\u7528\u5b8c\uff0c\u53ef\u4e2d\u9014\u505c\u6b62\u3002\u4e00\u822c\u5de6\u6253\uff1b\u5927\u7576\uff0fST\uff0f\u6642\u77ed\u8acb\u53f3\u6253\u3002\u7528\u5b8c\u4e0d\u81ea\u52d5\u501f\u7403\uff0c\u95dc\u7a97\u66ab\u505c\u4e26\u4fdd\u5b58\u3002</p>'+(oldPrice?'<p class="arc-note">\u9019\u5c40\u4fdd\u7559\u820a\u7403\u50f9\uff1a\u6bcf 100 \u9846 '+fmt(r.stake)+' '+R.currencies[r.cur]+'\u3002\u8acb\u5148\u7d50\u675f\u514c\u56de\uff0c\u518d\u4ee5\u65b0\u7403\u50f9\u501f\u7403\u3002</p>':'')+(r?.settled?'<div class="arc-result">\u4e0a\u4e00\u5834\u5df2\u514c\u56de '+fmt(r.returned)+' '+R.currencies[r.cur]+'</div>':'')+'</div></div>';
 }
 function suspend(){token++;running=false;wantExit=false;cancelAnimationFrame(frame);clearTimeout(timer);frame=0;timer=0;}
 function valid(){return !!ctx?.valid?.()&&!document.hidden;}
 function round(){const r=R.data().round;return r?.game==='pin'&&!r.settled?r:null;}
 function fail(e){running=false;ctx?.error(e);}
 function invoke(action,extra){const r=round();if(!r)throw Error('\u8acb\u5148\u5165\u5ea7');return R.act(r.id,action,extra);}
 function exit(){
  const r=round();if(!r)return;running=false;wantExit=true;clearTimeout(timer);
  if(r.g.batch)return;
  wantExit=false;
  const finish=()=>{if(!valid()||round()?.id!==r.id)return;try{invoke('finish',{forfeit:true});ctx.render();}catch(e){fail(e);}};
  if(C.busy(r.g.s)||r.g.s.mode!=='normal'){
    W.AFK_UI.confirm({title:'\u7d50\u675f\u67cf\u9752\u54e5',message:'\u6301\u7403\u6703\u514c\u56de\u3002\u5c1a\u672a\u5b8c\u6210\u7684\u62bd\u9078\u3001\u5927\u7576\u6216 ST\uff0f\u6642\u77ed\u6a5f\u6703\u5c07\u7d50\u675f\uff0c\u78ba\u5b9a\u96e2\u5e2d\uff1f',onOk:finish});
  }else finish();
 }
 function draw(canvas,s,clock){
  const x=canvas.getContext('2d'),m=C.MACHINES[s.machine];x.clearRect(0,0,420,560);
  const bg=x.createRadialGradient(210,230,20,210,250,300);bg.addColorStop(0,'#23463c');bg.addColorStop(1,'#080f12');x.fillStyle=bg;x.fillRect(0,0,420,560);
  x.lineWidth=7;x.strokeStyle='#847346';x.beginPath();x.ellipse(210,275,199,259,0,0,Math.PI*2);x.stroke();x.lineWidth=2;x.strokeStyle='#d3c7a4';x.stroke();
  x.textAlign='center';x.font='bold 25px Georgia,serif';x.fillStyle=m.color;x.fillText(m.name,210,62);x.font='11px Arial';x.fillStyle='#bfb895';x.fillText('P A C H I N K O  \u30fb  '+m.den,210,83);
  for(const p of C.PINS){x.fillStyle='#e1d8ab';x.beginPath();x.arc(p.x,p.y,2.4,0,Math.PI*2);x.fill();}
  x.fillStyle='#b39c60';x.fillRect(102,130,216,209);x.fillStyle='#071415';x.fillRect(107,135,206,199);
  const bonus=!!s.bonus,reach=s.spin&&s.spin.ticket.reels[0]===s.spin.ticket.reels[1];
  x.fillStyle=bonus?'#623a16':s.mode==='st'?'#331a39':'#11332b';x.fillRect(112,140,196,188);
  x.font='bold 15px serif';x.fillStyle=bonus?'#ffe5a1':m.color;x.fillText(bonus?'\u5927 \u7576 \u30fb '+s.chain+' \u9023\u838a':s.mode==='st'?'\u78ba \u8b8a S T':s.mode==='chance'?'\u6642 \u77ed':'\u901a \u5e38',210,165);
  const reels=s.spin?s.spin.ticket.reels:s.reels,elapsed=s.spin?clock-s.spin.start:Infinity;
  for(let i=0;i<3;i++){const changing=!!s.spin&&elapsed<650+i*650,v=changing?1+(Math.floor(clock/90)+i*3)%9:reels[i];x.fillStyle='#0b1010';x.fillRect(121+i*61,189,55,78);x.strokeStyle=reach?'#d9b362':'#668779';x.strokeRect(121+i*61,189,55,78);x.font='bold 50px Georgia';x.fillStyle=v===7?'#f3d775':i===1?'#eec6a6':'#cce9dc';x.fillText(v,148+i*61,246);}
  x.font='bold 15px serif';x.fillStyle='#f2d798';x.fillText(bonus?s.bonus.round+' / '+s.bonus.rounds+' R\u3000'+s.bonus.accepted+'/10':reach?'REACH \u30fb \u807d\u724c':s.mode==='normal'?'\u59cb\u52d5\u53e3\u5165\u8cde \u2192 \u62bd\u9078':'\u5269\u9918 '+s.remaining+' \u56de',210,294);
  for(let i=0;i<4;i++){x.beginPath();x.arc(172+i*25,317,6,0,Math.PI*2);x.fillStyle=i<s.queue.length?m.color:'#283c37';x.fill();x.strokeStyle='#b8ae83';x.lineWidth=1;x.stroke();}
  const mouth=(xx,yy,w,label,on)=>{x.fillStyle=on?'#7b511f':'#172521';x.fillRect(xx-w/2,yy,w,17);x.strokeStyle=on?'#ffe4a2':'#8f967d';x.strokeRect(xx-w/2,yy,w,17);x.fillStyle='#e8dfb5';x.font='11px Arial';x.fillText(label,xx,yy-7);};
  mouth(200,442,32,'\u59cb\u52d5\u53e3',!s.bonus);mouth(327,362,30,'\u96fb\u52d5\u59cb\u52d5\u53e3',s.mode==='st'||s.mode==='chance');mouth(331,444,62,'\u5927\u5165\u8cde\u53e3',bonus);mouth(43,430,18,'\u5165\u8cde',true);
  x.fillStyle='#020606';x.fillRect(176,503,68,15);x.font='11px Arial';x.fillStyle='#73877e';x.fillText('OUT',210,516);
  x.font='bold 18px serif';x.fillStyle=bonus||s.mode!=='normal'?'#ffd97c':'#a2d2b4';x.fillText(bonus||s.mode!=='normal'?'\u53f3\u6253 \u25b6':'\u25c0 \u5de6\u6253',210,381);
  if(bonus){x.font='12px Arial';x.fillText('\u5269\u9918 '+Math.max(0,(s.bonus.until-clock)/1000).toFixed(1)+' \u79d2',210,405);}
  for(const b of s.flight){const p=C.position(b,clock),g=x.createRadialGradient(p.x-1,p.y-1,.1,p.x,p.y,4);g.addColorStop(0,'#fff');g.addColorStop(.35,'#d9e9eb');g.addColorStop(1,'#566975');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,4,0,Math.PI*2);x.fill();}
 }
 function mount(r,options){
  ctx={...ctx,...options};cancelAnimationFrame(frame);clearTimeout(timer);frame=0;timer=0;
  const canvas=document.getElementById('pachi-board');if(!canvas)return;
  const scale=Math.min(2,W.devicePixelRatio||1);canvas.width=420*scale;canvas.height=560*scale;canvas.getContext('2d').setTransform(scale,0,0,scale,0,0);
  const active=r&&!r.settled&&r.g.v===2,s=active?r.g.s:C.create(machine,1),b=active?r.g.batch:null;
  draw(canvas,b?b.before:s,(b?b.before:s).clock);
  if(!valid()||!active)return;
  if(!b&&running&&!s.balls&&!C.busy(s)){running=false;document.getElementById('pachi-state').textContent='\u6301\u7403\u5df2\u7528\u5b8c\uff0c\u5df2\u505c\u6b62\u767c\u5c04\u3002\u53ef\u501f\u7403\u7e7c\u7e8c\u6216\u7d50\u675f\u96e2\u5e2d\u3002';const fire=document.querySelector('[data-pachi="fire"]');if(fire){fire.textContent='\u6301\u7403\u5df2\u7528\u5b8c';fire.disabled=true;}const lend=document.querySelector('[data-pachi="lend"]');if(lend)lend.disabled=r.stake!==R.STAKES.pin[r.cur][0];}
  if(b){const replay=(b.flow===2?C.fastBatch:b.flow===1?C.streamBatch:C.batch)(b.before,b.power,b.shoot,true),start=performance.now(),epoch=token,id=r.id;let last=0;
    const animate=now=>{if(!valid()||epoch!==token)return;const elapsed=Math.max(0,now-start),view=replay.frames[Math.min(replay.frames.length-1,Math.floor(elapsed/100))];
      if(now-last>=30){draw(canvas,view,view.clock+elapsed%100);last=now;for(const [key,value] of [['balls',view.balls],['hits',view.hits],['spins',view.rotations]])document.getElementById('pachi-'+key).textContent=fmt(value);document.getElementById('pachi-state').textContent=view.last;}
      if(elapsed<replay.duration)frame=requestAnimationFrame(animate);else{frame=0;try{if(round()?.id!==id)return;invoke('ack-batch');if(wantExit){ctx.render();clearTimeout(timer);exit();}else ctx.render();}catch(e){fail(e);}}
    };frame=requestAnimationFrame(animate);
  }else if(!wantExit&&(running&&s.balls>0||C.busy(s))){timer=setTimeout(()=>{timer=0;if(!valid())return;try{invoke('batch',{power,shoot:running&&s.balls>0});ctx.render();}catch(e){fail(e);}},0);}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('#afk-gh-win [data-pachi]');if(!b||b.disabled||!valid())return;const a=b.dataset.pachi;
  try{
    if(a.startsWith('machine:')){if(R.active())return;machine=a.split(':')[1];ctx.render();}
    else if(a==='enter'){R.start('pin','normal',ctx.cur,ctx.stake,0,machine);running=false;ctx.render();}
    else if(a==='legacy'){invoke('finish');ctx.render();}
    else if(a==='left'||a==='right'){power=a==='left'?56:94;document.getElementById('pachi-handle').value=power;document.getElementById('pachi-power').textContent=power+'%';}
    else if(a==='fire'){running=!running;wantExit=false;b.textContent=running?'\u505c\u6b62\u9023\u7e8c\u767c\u5c04':round()?.g.batch?'\u6b63\u5728\u505c\u6b62\u2026':'\u958b\u59cb\u9023\u7e8c\u767c\u5c04';if(!round()?.g.batch)ctx.render();}
    else if(a==='lend'){invoke('lend');ctx.render();}
    else if(a==='exit')exit();
  }catch(err){fail(err);}
 });
 document.addEventListener('input',e=>{if(e.target.id==='pachi-handle'){power=Number(e.target.value);document.getElementById('pachi-power').textContent=power+'%';}});
 W.LineagePachinkoUI={html,mount,suspend,rules,debug:()=>({running,animation:!!frame,machine,power})};
})(window);

}catch(e){try{console.error("[pack] merged/pachinko-ui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
;try{ 
(function(W){'use strict';
 const C=W.LineageArcadeCore,R=W.LineageArcadeRuntime,H=W.__afkGameHall,$=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let game='tian',mode='normal',cur='gold',stake=100,selected=[],owner=null,openNow=false,epoch=0,aiBusy=false,frame=0,timer=0,message='',error=false,power=55,held=false,pinPaused=false;
 const seats=['\u4f60','\u5de6\u5e2d\u30fb\u591c\u9d09','\u5c0d\u5e2d\u30fb\u767d\u5854','\u53f3\u5e2d\u30fb\u840a\u56e0'];
 const fmt=n=>Number(n).toLocaleString(undefined,{maximumFractionDigits:2}),net=n=>'<span class="'+(n>=0?'arc-win':'arc-loss')+'">'+(n>0?'+':'')+fmt(n)+'</span>';
 function valid(){return openNow&&owner===player&&!player.dead&&$('afk-gh-win')?.style.display!=='none';}
 function suspend(){W.LineagePachinkoUI.suspend();openNow=false;epoch++;aiBusy=false;held=false;cancelAnimationFrame(frame);clearTimeout(timer);frame=0;timer=0;}
 function activeRound(){const r=R.data().round;return r&&r.game===game&&(!r.settled||r.mode===mode&&r.cur===cur)?r:null;}
 function showError(e){message=e.message||String(e);error=true;held=false;render();}
 function button(action,label,disabled=false,cls=''){return'<button type="button" class="arc-btn '+cls+'" data-arcade="'+action+'"'+(disabled?' disabled':'')+'>'+label+'</button>';}
 function dotHalf(n,y){const positions={1:[[16,16]],2:[[9,9],[23,23]],3:[[9,9],[16,16],[23,23]],4:[[9,9],[23,9],[9,23],[23,23]],5:[[9,9],[23,9],[16,16],[9,23],[23,23]],6:[[9,8],[23,8],[9,16],[23,16],[9,24],[23,24]]};return positions[n].map(([x,z])=>'<circle cx="'+x+'" cy="'+(z+y)+'" r="3" fill="'+([1,4].includes(n)?'#a7332c':'#183f3d')+'"/>').join('');}
 function tile(id,clickable=false){const t=C.TILES[id];return'<'+(clickable?'button type="button"':'span')+' class="arc-tile'+(clickable&&selected.includes(id)?' selected':'')+'"'+(clickable?' data-tile="'+id+'" aria-pressed="'+selected.includes(id)+'"':'')+' aria-label="'+t.name+' '+t.a+'\u6bd4'+t.b+'"><svg viewBox="0 0 32 65" aria-hidden="true">'+dotHalf(t.a,0)+'<path d="M4 32h24" stroke="#a89b79"/>'+dotHalf(t.b,33)+'</svg><span class="arc-tile-name">'+t.name+'</span></'+(clickable?'button':'span')+'>';}
 function card(id,back=false){if(back)return'<span class="arc-card back" aria-label="\u838a\u5bb6\u6697\u724c">\u265c</span>';const r=C.rank(id),s=id%4,mark=['\u2660','\u2665','\u2666','\u2663'][s];return'<span class="arc-card '+(s===1||s===2?'red':'')+'" aria-label="'+mark+({1:'A',11:'J',12:'Q',13:'K'}[r]||r)+'"><b>'+({1:'A',11:'J',12:'Q',13:'K'}[r]||r)+'</b><i>'+mark+'</i></span>';}
 function wallet(r){const pending=R.active(),locked=!!pending;
  if(pending&&pending.game===game)return'<div class="arc-playing-summary"><b>'+esc(R.currencies[cur])+' '+fmt(R.balance(cur))+'</b><span class="arc-badge">'+(mode==='legend'?'\u50b3\u5947\u684c':mode==='expert'?'\u8d85\u5f37 AI \u684c':game==='pin'?'\u67cf\u9752\u54e5\u6301\u7403':'\u4e00\u822c\u684c')+'</span><span class="arc-note">'+(game==='tian'?'\u6bcf\u9ede':game==='pin'?'\u6bcf\u767e\u7403':'\u6bcf\u6ce8')+' '+fmt(stake)+'\u3000\u5df2\u9810\u7559 '+fmt(pending.reserve)+'</span></div>';
  const price=game==='pin'?'<span class="arc-badge">100 \u9846\u7403 · '+fmt(R.STAKES.pin[cur][0])+' '+esc(R.currencies[cur])+'</span>':'<label>'+(game==='tian'?'\u6bcf\u9ede':'\u6bcf\u6ce8')+' <select id="arc-stake" aria-label="\u4e0b\u6ce8\u984d\u5ea6"'+(locked?' disabled':'')+'>'+R.STAKES[game][cur].map(n=>'<option value="'+n+'"'+(n===stake?' selected':'')+'>'+fmt(n)+'</option>').join('')+'</select></label>';
  const note=game==='tian'?'\u6700\u4f4e\u6bcf\u9ede 10,000 \u91d1\u5e63\uff0f20 \u9f8d\u947d\uff0f2 \u8840\u9f8d\u947d\u3002\u9810\u7559 256 \u9ede\u4f5c\u672c\u5c40\u62bc\u91d1\uff08\u76ee\u524d '+fmt(stake*256)+' '+esc(R.currencies[cur])+'\uff09\uff0c\u7d50\u7b97\u5f8c\u9000\u56de\u672a\u4f7f\u7528\u984d\u5ea6\u3002':game==='bj'?'\u6700\u4f4e\u6bcf\u6ce8 10,000 \u91d1\u5e63\uff0f20 \u9f8d\u947d\uff0f2 \u8840\u9f8d\u947d\u3002\u9810\u7559 2 \u6ce8\uff0c\u53ef\u52a0\u500d\u4e00\u6b21\uff1b\u672c\u5c40\u7d50\u675f\u9000\u56de\u672a\u4f7f\u7528\u984d\u5ea6\u3002':'\u6bcf 100 \u9846\u7403\uff1a50,000 \u91d1\u5e63\uff0f100 \u9f8d\u947d\uff0f10 \u8840\u9f8d\u947d\uff0c\u9078\u4e00\u7a2e\u5e63\u5225\u652f\u4ed8\u3002\u501f\u7403\u5f8c\u6309\u958b\u59cb\u5c31\u6703\u6301\u7e8c\u767c\u5c04\uff1b\u5927\u7576\u8207 ST \u8acb\u53f3\u6253\u3002';
  return'<div class="arc-wallet">'+Object.entries(R.currencies).map(([k,n])=>button('currency:'+k,esc(n)+'<br><b>'+fmt(R.balance(k))+'</b>',locked,cur===k?'on':'')).join('')+'</div><div class="arc-toolbar">'+(game!=='pin'?button('mode:normal','\u4e00\u822c\u684c',locked,mode==='normal'?'on':'')+button('mode:expert','\u8d85\u5f37 AI \u684c',locked,mode==='expert'?'on':'')+button('mode:legend','\u50b3\u5947\u684c',locked,mode==='legend'?'on':''):'<span class="arc-badge">\u67cf\u9752\u54e5\u30fb\u5165\u8cde\u62bd\u9078</span>')+price+'</div><div class="arc-note">'+note+(pending?' \u5df2\u9810\u7559 '+fmt(pending.reserve)+' '+esc(R.currencies[pending.cur])+'\u3002':'')+'</div>';
 }
 const rules={tian:'32 \u5f35\u724c\u3001\u56db\u4eba\u5404 8 \u5f35\u3002\u9818\u51fa\u55ae\u5f35\u3001\u6587\u5c0d\uff0f\u6b66\u5c0d\u3001\u6587\u6b66\u7d44\u5408\u3001\u5408\u6cd5\u4e09\uff0f\u56db\u5f35\u6216\u81f3\u5c0a\uff1b\u8ddf\u724c\u9808\u540c\u5f35\u6578\uff0c\u540c\u578b\u4e14\u66f4\u5927\u624d\u80fd\u660e\u51fa\uff0c\u5426\u5247\u8986\u724c\u588a\u724c\u3002\u540c\u724c\u5148\u51fa\u8005\u52dd\u3002\u672b\u68df\u52dd\u8005\u7d50\u7b97\uff1a\u5176\u9918\u5404\u5bb6\u4f4e\u65bc 4 \u68df\u652f\u4ed8\u5dee\u984d\u3001\u9ad8\u65bc 4 \u68df\u6536\u53d6\u5dee\u984d\uff0c\u96f6\u68df\u4ed8 5 \u9ede\u3002\u6d89\u53ca\u672c\u5c40\u838a\u5bb6\u7684\u6536\u4ed8\u52a0\u500d\u3002\u81f3\u5c0a\u53e6\u6536\u6bcf\u5bb6 2 \u9ede\u3001\u56db\u5f35\u7d44\u5408\u53e6\u6536\u6bcf\u5bb6 4 \u9ede\uff1b\u672b\u68df\u81f3\u5c0a\uff0f\u56db\u5f35\uff0f\u7d30\u4e09\u53ca\u5168\u53d6 8 \u68df\u5404\u52a0\u500d\u3002\u6700\u5f8c\u55ae\u5f35\u6642\u524d\u4e03\u5f35\u96f6\u68df\u8005\u5fc5\u9808\u588a\u724c\u3002\u5927\u516d\u6349\u9818\u51fa\u7684\u7d30\u4e09\u6642\uff0c\u7d30\u4e09\u4ee3\u4ed8\u5176\u4ed6\u8f38\u5bb6\u7684\u6b63\u984d\u3002\u672c\u684c\u4e0d\u63a1\u4e00\u9ede\u7d05\u3001\u56db\u5c0d\u91cd\u767c\u3001\u9023\u838a\u500d\u589e\u8207\u9996\u624b\u5fc5\u52dd\u53d6\u6d88\u5168\u52dd\u7b49\u5730\u65b9\u8b8a\u9ad4\u3002\u8d85\u5f37 AI \u5f9e\u516c\u958b\u8cc7\u8a0a\u62bd\u6a23\u672a\u77e5\u724c\u4e26\u6a21\u64ec\u7d42\u5c40\uff0c\u7121\u6cd5\u8b80\u53d6\u5176\u4ed6\u624b\u724c\u6216\u8986\u724c\u3002',bj:'6 \u526f\u724c\uff1bA \u81ea\u52d5\u7b97 1 \u6216 11\uff0cJ\uff0fQ\uff0fK \u70ba 10\u3002\u838a\u5bb6\u8edf 17 \u53ca\u4ee5\u4e0a\u505c\u724c\uff1b\u8d77\u624b\u6aa2\u67e5\u838a\u5bb6\u81ea\u7136 21 \u9ede\u3002\u4e00\u822c\u52dd\u5229\u8d0f 1 \u6ce8\u3001\u81ea\u7136 21 \u9ede\u8d0f 1.5 \u6ce8\uff0c\u540c\u9ede\u9000\u672c\u91d1\uff1b\u7206\u724c\u8f38\u672c\u6ce8\u3002\u8d77\u624b\u5169\u5f35\u53ef\u52a0\u500d\uff0c\u88dc\u4e00\u5f35\u5373\u505c\uff1b\u672c\u684c\u4e0d\u63d0\u4f9b\u5206\u724c\u3001\u4fdd\u96aa\u6216\u6295\u964d\u3002\u4f60\u8207 NPC \u5404\u81ea\u5c0d\u838a\u5bb6\uff0c\u53e6\u6bd4\u8f03\u7d2f\u7a4d\u6de8\u52dd\u5206\u3002\u8d85\u5f37 NPC \u4ee5\u516c\u958b\u724c\u4f30\u7b97\u8981\u724c\uff0f\u505c\u724c\uff0f\u52a0\u500d\u7684\u671f\u671b\u503c\uff0c\u838a\u5bb6\u898f\u5247\u4e0d\u8b8a\u3002\u5c0f\u6578\u6d3e\u5f69\u7d2f\u7a4d\u81f3\u6eff 1 \u55ae\u4f4d\u5165\u5e33\u3002',pin:W.LineagePachinkoUI.rules};
 function ruleBox(){return'<details class="arc-rules"><summary>\u73a9\u6cd5\u3001\u6d3e\u5f69\u8207\u4fdd\u5b58\u898f\u5247</summary><p>'+rules[game]+'</p><p>\u95dc\u7a97\u4fdd\u7559\u672c\u5c40\uff1b\u56de\u5230\u672c\u684c\u5373\u53ef\u7e7c\u7e8c\u3002\u53ea\u6709\u6210\u529f\u4fdd\u5b58\u7684\u52d5\u4f5c\u6703\u751f\u6548\uff0c\u6bcf\u5c40\u53ea\u7d50\u7b97\u4e00\u6b21\u3002\u63db\u89d2\u8272\u6703\u95dc\u9589\u724c\u684c\u3002\u9396\u5b9a\u7684\u8840\u9f8d\u947d\u4e0d\u6703\u88ab\u4f7f\u7528\u3002</p>'+button('backup','\u4e0b\u8f09\u6700\u8fd1\u4ea4\u6613\u5099\u4efd')+'</details>';}
 function summary(r){if(!r||!r.settled)return'';return'<div class="arc-result"><b>\u672c\u5c40\u5b8c\u6210</b>\u3000\u6de8\u8b8a\u52d5 '+net(r.returned-r.reserve)+' '+esc(R.currencies[r.cur])+'<br><span class="arc-note">\u8fd4\u9084\uff08\u542b\u672a\u7528\u62bc\u91d1\uff09'+fmt(r.returned)+'\uff1b\u672a\u6eff 1 \u55ae\u4f4d\u7684\u96f6\u982d\u4fdd\u7559\u5230\u4e0b\u6b21\u6d3e\u5f69\u3002</span></div>';}
 function tian(r){if(!r)return'<div class="arc-table"><div class="arc-felt-mark">\u5929 \u30fb \u5730 \u30fb \u4eba \u30fb \u548c</div><div class="arc-note" style="text-align:center">'+(mode==='legend'?'\u4e09\u4f4d\u50b3\u5947\u724c\u624b\u5b8c\u6574\u8a18\u724c\u3001\u63a8\u6f14\u5230\u6700\u5f8c\u4e00\u68df\uff1b\u8d0f\u7684\u6642\u5019\u6d3e\u5f69\u53e6\u52a0 5%\u3002':mode==='expert'?'\u4e09\u4f4d\u9ad8\u624b\u6703\u4f30\u7b97\u7d42\u5c40\u5f97\u5206\uff0c\u722d\u596a\u6700\u5f8c\u4e00\u68df\u3002':'\u56db\u4eba\u50b3\u7d71\u724c\u684c\uff0c\u5148\u5f9e\u719f\u6089\u6587\u6b66\u724c\u8207\u588a\u724c\u958b\u59cb\u3002')+'</div></div>'+button('start','\u5165\u5ea7\u30fb\u767c\u724c',!!R.active(),'primary');
  const g=r.g,ended=g.phase==='done',plays=g.trick.length?g.trick:g.history.at(-1)?.plays||[];
  function seat(i){const play=plays.find(p=>p.seat===i);return'<div class="arc-seat '+(!ended&&g.turn===i?'active':'')+'"><strong>'+seats[i]+(g.banker===i?' \u30fb\u838a':'')+'</strong><small>'+g.hands[i].length+' \u5f35\u624b\u724c\u3000'+g.columns[i]+' \u68df\u3000'+fmt(g.scores[i])+' \u9ede</small><div class="arc-trick'+(!play?' empty':'')+'">'+(play?(play.up?play.ids.map(id=>tile(id)).join(''):Array.from({length:play.n},()=>'<span class="arc-back" aria-label="\u8986\u724c">\u25c6</span>').join('')):'<span class="arc-note">\u7b49\u5f85\u51fa\u724c</span>')+'</div></div>';}
  const mine=!ended&&g.turn===0&&!aiBusy;return'<div class="arc-table"><div class="arc-north">'+seat(2)+'</div><div class="arc-sides">'+seat(1)+seat(3)+'</div><div class="arc-table-caption">'+(ended?'\u672b\u68df\u52dd\u8005\uff1a'+seats[g.lastWinner]:seats[g.turn]+' \u51fa\u724c'+(g.best?' \u30fb\u8ddf '+g.best.n+' \u5f35':' \u30fb\u81ea\u7531\u9818\u51fa'))+'</div><div class="arc-self">'+seat(0)+'</div></div><div class="arc-hand" aria-label="\u4f60\u7684\u5929\u4e5d\u624b\u724c">'+g.hands[0].map(id=>tile(id,mine)).join('')+'</div>'+summary(r)+'<div class="arc-controls">'+(ended?button('start','\u518d\u958b\u4e00\u5c40',false,'primary'):button('play','\u660e\u51fa',!mine||!selected.length,'primary')+button('discard','\u588a\u724c',!mine||!g.trick.length||selected.length!==g.best.n)+button('hint','\u63d0\u793a',!mine)+button('auto','\u4ee3\u6253\u6b64\u624b',!mine))+'</div>';
 }
 function blackjack(r){if(!r)return'<div class="arc-table"><div class="arc-felt-mark">BLACKJACK</div><div class="arc-note" style="text-align:center">'+(mode==='legend'?'\u50b3\u5947\u64c2\u53f0\uff1a\u548c\u8ced\u795e\u540c\u684c\u3002\u8ced\u795e\u7167\u5269\u4e0b\u7684\u724c\u7cbe\u7b97\u6bcf\u4e00\u624b\uff0c\u724c\u5c0d\u4ed6\u6709\u5229\u6642\u9084\u6703\u52a0\u5927\u6ce8\u78bc\uff1b\u8d0f\u7684\u6642\u5019\u6d3e\u5f69\u53e6\u52a0 5%\u3002':mode==='expert'?'\u8d85\u5f37 AI \u64c2\u53f0\uff1a\u548c\u6a5f\u7387\u5e2b\u540c\u684c\uff0c\u6311\u6230\u7d2f\u7a4d\u6de8\u52dd\u5206\u3002':'\u838a\u5bb6\u8edf 17 \u505c\u724c\u30fb\u81ea\u7136 21 \u9ede 3:2')+'</div></div>'+button('start','\u5165\u5ea7\u30fb\u767c\u724c',!!R.active(),'primary');
  const g=r.g,done=g.phase==='done',ps=C.bjValue(g.player),ns=C.bjValue(g.npc),stat=R.data().stats['bj:'+mode+':'+cur]||{},score='<div class="arc-status">\u7d2f\u7a4d\u6de8\u52dd\u5206\u3000\u4f60 '+fmt(stat.playerPoints||0)+' \uff0f '+(mode==='legend'?'\u8ced\u795e':mode==='expert'?'\u6a5f\u7387\u5e2b':'\u898b\u7fd2\u724c\u624b')+' '+fmt(stat.aiPoints||0)+'</div>';
  return'<div class="arc-table"><div class="arc-north arc-seat"><strong>\u8377\u5b98\u30fb\u8edf 17 \u505c\u724c</strong><div class="arc-cards">'+g.dealer.map((c,i)=>card(c,!done&&i>0)).join('')+'</div><span class="arc-points">'+(done?C.bjValue(g.dealer).total+' \u9ede':'\u6697\u724c\u672a\u516c\u958b')+'</span></div><div class="arc-bj-sides"><div class="arc-seat active"><strong>\u4f60\u7684\u624b\u724c</strong><div class="arc-cards">'+g.player.map(c=>card(c)).join('')+'</div><span class="arc-points">'+ps.total+' \u9ede'+(ps.soft?'\u30fb\u8edf\u724c':'')+(ps.bust?'\u30fb\u7206\u724c':'')+'</span><small>\u3000'+g.pMult+' \u6ce8</small></div><div class="arc-seat"><strong>'+(mode==='legend'?'\u8ced\u795e\u30fb\u50b3\u5947':mode==='expert'?'\u6a5f\u7387\u5e2b\u30fb\u8d85\u5f37 AI':'\u898b\u7fd2\u724c\u624b')+'</strong><div class="arc-cards">'+g.npc.map(c=>card(c)).join('')+'</div><span class="arc-points">'+ns.total+' \u9ede'+(ns.bust?'\u30fb\u7206\u724c':'')+'</span><small>\u3000'+(g.nMult*(g.nBase||1))+' \u6ce8</small></div></div></div>'+score+summary(r)+(done?'<div class="arc-note">\u672c\u5c40\u6de8\u52dd\u5206\uff1a\u4f60 '+fmt(g.pNet)+' \uff0f NPC '+fmt(g.nNet)+'\uff1bNPC \u64cd\u4f5c\uff1a'+(g.npcLog.map(a=>({hit:'\u8981\u724c',stand:'\u505c\u724c',double:'\u52a0\u500d'})[a]).join(' \u2192 ')||'\u81ea\u7136\u724c\u76f4\u63a5\u7d50\u7b97')+'</div>':'')+'<div class="arc-controls">'+(done?button('start','\u518d\u958b\u4e00\u5c40',false,'primary'):button('hit','\u8981\u724c',false,'primary')+button('stand','\u505c\u724c')+button('double','\u52a0\u500d',g.player.length!==2))+'</div>';
 }
 function pin(r){return W.LineagePachinkoUI.html(r,{cur,stake,blocked:!!R.active()});}
 function history(){const rows=R.data().history.filter(r=>r.game===game).slice(0,8);return'<details class="arc-rules"><summary>\u6700\u8fd1\u724c\u5c40\u8207\u6230\u7e3e\uff08'+rows.length+'\uff09</summary><table class="arc-history"><thead><tr><th>\u684c\u5225</th><th>\u5e63\u5225</th><th>\u6de8\u8b8a\u52d5</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+(C.MACHINES?.[r.mode]?.name||W.LineagePachinkoCore.MACHINES[r.mode]?.name||(r.mode==='legend'?'\u50b3\u5947':r.mode==='expert'?'\u8d85\u5f37 AI':'\u4e00\u822c'))+'</td><td>'+esc(R.currencies[r.cur])+'</td><td>'+net(r.net)+'</td></tr>').join('')+'</tbody></table></details>';}
 function render(){if(!valid())return;const w=$('afk-gh-win'),r=activeRound(),pending=R.active(),focus=w.contains(document.activeElement)?document.activeElement:null,focusAction=focus?.getAttribute('data-arcade'),focusTile=focus?.getAttribute('data-tile'),expanded=[...w.querySelectorAll('.arc-rules')].map(x=>x.open);if(pending){cur=pending.cur;if(pending.game===game){mode=pending.mode;stake=pending.stake;}}
  if(pending?.game!==game&&!R.STAKES[game][cur].includes(stake))stake=R.STAKES[game][cur][0];
  w.classList.add('arcade');w.innerHTML='<div class="gh-head">'+button('home','\u2039 \u904a\u6232\u5ef3')+'<div class="gh-title">'+R.NAMES[game]+'<small>'+(game==='pin'?'CASTLE PACHINKO':mode==='legend'?'LEGEND TABLE · \u50b3\u5947':mode==='expert'?'MASTER TABLE · \u8d85\u5f37 AI':'CLASSIC TABLE · \u4e00\u822c\u684c')+'</small></div>'+button('close','\u2715')+'</div><div class="arc-body">'+wallet(r)+(pending&&pending.game!==game?'<div class="arc-status">\u5c1a\u6709\u5df2\u4ed8\u6b3e\u7684'+R.NAMES[pending.game]+'\u5f85\u5b8c\u6210\u3002'+button('resume','\u7e7c\u7e8c\u8a72\u5c40')+'</div>':'')+'<div class="arc-status '+(error?'error':'')+'" role="status" aria-live="polite">'+esc(message||(aiBusy?'NPC \u6b63\u5728\u8a55\u4f30\u724c\u7d44\u8207\u672b\u68df\u2026':'\u724c\u5c40\u6703\u4fdd\u5b58\uff1b\u53ef\u96a8\u6642\u95dc\u9589\uff0c\u7a0d\u5f8c\u56de\u4f86\u7e7c\u7e8c\u3002'))+'</div>'+(game==='tian'?tian(r):game==='bj'?blackjack(r):pin(r))+ruleBox()+history()+'</div>';
  [...w.querySelectorAll('.arc-rules')].forEach((x,i)=>{x.open=!!expanded[i];});
  const target=focusAction?w.querySelector('[data-arcade="'+CSS.escape(focusAction)+'"]'):focusTile?w.querySelector('[data-tile="'+CSS.escape(focusTile)+'"]'):null;if(target&&!target.disabled)target.focus({preventScroll:true});
  if(game==='pin')W.LineagePachinkoUI.mount(r,{valid:()=>valid()&&game==='pin',render,error:showError,cur,stake});
 }
 function afterAction(){selected=[];message='';error=false;render();schedule();}
 function open(which){if(!R.NAMES[which])return;H.open('home');owner=player;openNow=true;game=which;selected=[];message='';error=false;pinPaused=false;const r=R.data().round;if(r&&r.game===game){cur=r.cur;mode=r.mode;stake=r.stake;power=r.g.power??power;}else{stake=R.STAKES[game][cur][0];}if(game!=='pin'&&!['normal','expert','legend'].includes(mode))mode='normal';render();schedule();}
 function start(){const r=R.start(game,mode,cur,stake,power);afterAction();return r;}
 function action(a,extra){const r=activeRound();if(!r)throw Error('\u6c92\u6709\u724c\u5c40');R.act(r.id,a,extra);afterAction();}
 async function choose(r,seat){const view=C.tianView(r.g,seat);if(r.mode==='normal')return C.normalTian(view);if(r.mode==='legend')view.legend=true;const search=C.aiSearch(view,C.seeded(R.seed())),limit=search.choices*(r.mode==='legend'?96:24),token=epoch;let n=0;
  while(n<limit){if(token!==epoch||!valid())return null;n=search.step(8);if(n<limit)await new Promise(resolve=>setTimeout(resolve,0));}return search.best();
 }
 function schedule(){if(!valid()||document.hidden)return;const r=activeRound();if(game!=='tian'||!r||r.settled||r.g.turn===0||aiBusy)return;const token=epoch,id=r.id,seat=r.g.turn;aiBusy=true;render();
  timer=setTimeout(async()=>{try{const a=await choose(r,seat);if(!a||!valid()||token!==epoch||R.active()?.id!==id)return;aiBusy=false;R.act(id,'play',{seat,...a});afterAction();}catch(e){aiBusy=false;showError(e);}},180);
 }
 async function click(e){const b=e.target.closest('[data-arcade]');if(!b||b.disabled||!valid())return;const a=b.dataset.arcade;try{
  if(a==='close'){H.close();return;}if(a==='home'){suspend();H.open('home');return;}if(a==='backup'){R.backup();return;}if(a==='resume'){open(R.active().game);return;}
  if(a.startsWith('currency:')){if(R.active())return;cur=a.split(':')[1];stake=R.STAKES[game][cur][0];render();return;}
  if(a.startsWith('mode:')){if(R.active())return;mode=a.split(':')[1];render();return;}
  if(a==='start'||a==='fire'){start();return;}
  if(a==='play'||a==='discard'){action('play',{seat:0,ids:selected.slice(),up:a==='play'});return;}
  if(a==='hint'||a==='auto'){const r=activeRound();if(r?.g.turn!==0||aiBusy)return;const token=epoch;aiBusy=true;render();const choice=await choose({...r,mode:'expert'},0);if(token!==epoch||!valid())return;aiBusy=false;if(!choice)return;if(a==='auto')action('play',{seat:0,...choice});else{selected=choice.ids;message=choice.up?'\u63d0\u793a\uff1a\u5df2\u9078\u53d6\u9069\u5408\u660e\u51fa\u7684\u724c\u7d44\u3002':'\u63d0\u793a\uff1a\u5df2\u9078\u53d6\u9069\u5408\u588a\u51fa\u7684\u724c\u3002';error=false;render();}return;}
  if(['hit','stand','double','finish'].includes(a)){held=false;action(a);return;}
  if(a==='pause-pin'){pinPaused=!pinPaused;held=false;render();}
 }catch(err){showError(err);}}
 document.addEventListener('click',e=>{if(!e.target.closest('#afk-gh-win.arcade'))return;const t=e.target.closest('[data-tile]');if(t&&valid()&&!aiBusy&&activeRound()?.g.turn===0){const id=Number(t.dataset.tile);selected=selected.includes(id)?selected.filter(i=>i!==id):selected.length<4?selected.concat(id):selected;render();return;}click(e);});
 document.addEventListener('change',e=>{if(!valid())return;if(e.target.id==='arc-stake')stake=Number(e.target.value);});
 document.addEventListener('input',e=>{if(valid()&&e.target.id==='arc-power'){power=Number(e.target.value);$('arc-power-text').textContent=power;}});
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('#afk-gh-win.arcade [data-arcade="fire"]');if(!b||b.disabled||!valid()||e.button!==0)return;e.preventDefault();held=true;try{start();}catch(err){showError(err);}});
 for(const ev of ['pointerup','pointercancel','blur'])W.addEventListener(ev,()=>{held=false;});
 document.addEventListener('visibilitychange',()=>{held=false;if(document.hidden){W.LineagePachinkoUI.suspend();epoch++;cancelAnimationFrame(frame);clearTimeout(timer);aiBusy=false;}else if(valid()){render();schedule();}});
 const oldUpdate=W.updateUI;W.updateUI=function(){const ret=oldUpdate.apply(this,arguments);if(openNow&&owner!==player)suspend();return ret;};
 W.LineageArcade={open,suspend,render,debug(){return{game,mode,cur,stake,open:openNow,aiBusy,animation:!!frame||W.LineagePachinkoUI.debug().animation,held};}};
})(window);

}catch(e){try{console.error("[pack] merged/arcade-ui.js",e);}catch(_){}setTimeout(function(){throw e;},0);}
