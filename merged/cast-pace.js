'use strict';





(function(W){
 if(W.__afkCastPace)return;
 const K=0.5;
 const on=()=>true;   
 const magicPath=p=>{try{const t=W.LineageClassCore&&LineageClassCore.tree(p);if(t)return t.channel==='magic';}catch(e){}return p&&(p.cls==='mage'||p.cls==='illusion');};
 function speedF(p){const b=p&&p.buffs||{};let f=1;
  if((b.haste||0)>0||p._equipHaste||p._wpnHaste)f*=4/3;
  if((b.brave||0)>0||(b.elfcookie||0)>0||(b.wafer||0)>0||(b.holyWalk||0)>0)f*=4/3;
  if((b.ttmi_haste3||0)>0)f*=1.1;
  return f;}
 if(typeof W.castIntervalTicks!=='function')return;
 const o=W.castIntervalTicks;
 W.castIntervalTicks=function(p,support){const v=o.apply(this,arguments);
  try{if(!support&&on()&&p&&typeof player!=='undefined'&&p===player&&magicPath(p)){const f=speedF(p);if(f>1)return Math.max(0.000001,v/(1+K*(f-1)));}}catch(e){}
  return v;};
 try{(0,eval)('castIntervalTicks = window.castIntervalTicks');}catch(e){}
 W.__afkCastPace={K,speedF,magicPath};
})(window);
