'use strict';
window.GiranPartyEffects=(()=>{
  const owners=new WeakMap(),last=new WeakMap();
  const living=p=>p&&!p.dead&&!p._downed;
  function foods(who){
    const selected=new Map(),take=p=>{
      if(!p)return;
      for(const id of Object.keys(p.ttmiFoods||{})){
        const time=p.buffs?.['ttmi_food:'+id]||0;
        if(time>0&&DB.items[id]?.ttmiBuffFamily==='food')selected.set(id,Math.max(time,selected.get(id)||0));
      }
    };
    take(who);const leader=owners.get(who);
    if(leader&&living(who))take(leader);
    return selected;
  }
  function sync(leader){
    if(!leader?.cls||typeof _recomputingAlly!=='undefined'&&_recomputingAlly)return;
    const merchant=window.GiranMagicMerchant;
    const ids=[...foods(leader).keys(),...(merchant?.allKeys||[]).filter(k=>merchant.seconds(leader,k)>0)].sort().join('|');
    for(const a of leader.allies||[]){
      if(!a)continue;
      owners.set(a,leader);
      const status=living(a)?ids:'down';
      const old=last.get(a);if(old===status)continue;
      last.set(a,status);if(old===undefined&&!ids)continue;
      if(living(a))_allyLevelRecompute(a);
    }
  }
  const inheritedIllusions=new Set(['sk_illu_ogre','sk_illu_golem','sk_illu_lich','sk_illu_avatar']);
  function companions(){
    const out=[],seen=new Set();
    function take(unit,kind,owner){
      if(!unit||seen.has(unit.uid)||!living(unit)||unit.hp<=0||!living(owner))return;
      seen.add(unit.uid);
      out.push({unit,kind,owner,name:unit.n||unit.form});
    }
    for(const p of petsOutList())take(p,'\u5bf5\u7269',player);
    for(const s of summonRenderList()){
      const owner=window.AFK_RELIC_COMPANIONS?.ownerOf(s)||player.allies?.find(a=>a.summon===s)||player;
      take(s,'\u53ec\u559a\u7269',owner);
    }
    return out;
  }
  function companionBenefit(id,entry){
    const {unit,owner,kind}=entry,skill=DB.skills[id],d=skill.d||{};
    const spirit=unit.skId==='sk_elf_summon'||unit.skId==='sk_elf_summon2';
    if(d.ac)return {active:true,label:'AC \u2212'+d.ac};
    if(d.meleeDmg)return {active:true,label:'\u8fd1\u6230\u50b7\u5bb3 +'+d.meleeDmg};
    if(d.magicDmg){
      if(kind==='\u5bf5\u7269'){
        const magic=PET_BOOK[unit.form]?.sk?.some(sk=>sk.d&&sk.kind==='magic');
        return {active:!!magic,label:magic?'\u6cd5\u8853\u50b7\u5bb3 +'+d.magicDmg:'\u6c92\u6709\u50b7\u5bb3\u6cd5\u8853'};
      }
      const base=(owner.d?.magicDmg||0)+(spirit?0:_sumOwnerMdBonus(owner));
      const capped=base-(owner.buffs?.[id]>0?d.magicDmg:0)>=12;
      return {active:!capped,label:capped?'\u4e3b\u4eba\u9b54\u50b7\u5df2\u9054\u500d\u7387\u4e0a\u9650 12':'\u9b54\u50b7 +'+d.magicDmg+' \u8a08\u5165\u53ec\u559a\u500d\u7387'};
    }
    const effects=[];
    if(d.extraHit)effects.push('\u547d\u4e2d +'+d.extraHit);
    if(d.extraDmg&&(!spirit||id==='sk_royal_burnweapon'))effects.push('\u666e\u653b\u50b7\u5bb3 +'+d.extraDmg);
    if(skill.dmgTakenReduce)effects.push('\u627f\u50b7 \u2212'+skill.dmgTakenReduce+'%');
    return {active:effects.length>0,label:effects.join('\u3001')};
  }
  function current(){
    const team=[player,...GiranPartyView.combatAllies().filter(Boolean)],rows=new Map();
    const add=(k,name,kind,who,seconds,by)=>{
      if(!rows.has(k))rows.set(k,{id:k,name,kind,members:new Map()});
      const members=rows.get(k).members;
      if((members.get(who)?.seconds||0)<seconds)members.set(who,{seconds,by});
    };
    const auras=typeof TEAM_AURA_SKILLS==='undefined'?[]:TEAM_AURA_SKILLS;
    for(const p of team.filter(living)){
      if(p!==player)owners.set(p,player);
      for(const id of ['haste','brave','elfcookie','cautious']){
        const equip=id==='haste'&&p._equipHaste;
        if(equip||mercPermanentPotionFor(p,id))add(id,BUFF_NAMES[id]||id,'\u85e5\u6c34\u72c0\u614b',p,Infinity,equip?'\u88dd\u5099':'\u50ad\u5175\u8077\u696d\u5e38\u99d0');
      }
      for(const [id,s] of foods(p)){
        const owner=p===player||player.buffs?.['ttmi_food:'+id]>=s?player:p;
        add('ttmi_food:'+id,DB.items[id].n,'\u6599\u7406',p,s,owner.name||owner._allyName);
      }
      const merchant=window.GiranMagicMerchant;
      for(const id of merchant?.allKeys||[]){const sec=merchant.seconds(p,id);if(sec>0)add(id,BUFF_NAMES[id]||DB.skills[id]?.n||id,'\u502b\u5fb7\u7f85\u5f37\u5316',p,sec,'\u502b\u5fb7\u7f85');}
      for(const row of window.__afkBuffIcons?.rows(p)||[]){
        if(!row.key.startsWith('ttmi_food:')&&row.sec>0)add(row.key,row.name,row.key.startsWith('cloth_')?'\u8056\u8863':'\u500b\u4eba\u88dc\u7d66',p,row.sec,p.name);
        if(row.desc&&rows.has(row.key))rows.get(row.key).description=row.desc;
      }
      for(const [id,s] of Object.entries(p.buffs||{})){
        if(!(Number(s)>0)||id.startsWith('ttmi_food:'))continue;
        const n=DB.skills[id]?.n||(typeof BUFF_NAMES!=='undefined'&&BUFF_NAMES[id]);if(!n)continue;
        if(auras.includes(id)){for(const a of team.filter(living))add(id,n,'\u5168\u968a\u5149\u74b0',a,s,p.name);}
        else add(id,n,typeof TEAM_SHARE_BUFFS!=='undefined'&&TEAM_SHARE_BUFFS.has(id)?'\u5171\u4eab\u6cd5\u8853':'\u500b\u4eba\u72c0\u614b',p,s,p.name);
      }
    }
    const roster=companions();
    for(const row of rows.values()){
      row.companions=new Map();
      if(!auras.includes(row.id)&&!inheritedIllusions.has(row.id))continue;
      const providers=team.filter(p=>living(p)&&p.buffs?.[row.id]>0);
      const source=providers.reduce((best,p)=>!best||p.buffs[row.id]>best.buffs[row.id]?p:best,null);
      if(source)for(const entry of roster)row.companions.set(entry.unit,{...companionBenefit(row.id,entry),by:source.name||source._allyName,seconds:source.buffs[row.id]});
    }
    const classes=window.LineageClassCombat;
    if(classes)for(const owner of team.filter(living)){
      for(const skill of classes.activeAuras(owner)){
        const seconds=classes.state(owner).cd['upkeep:'+skill.id]-state.ticks/10;
        const label=skill.description.split('\u3002')[0];
        if(!rows.has(skill.id))rows.set(skill.id,{id:skill.id,name:skill.name,kind:'\u6d41\u6d3e\u5149\u74b0',members:new Map(),companions:new Map()});
        const row=rows.get(skill.id);
        for(const who of team.filter(living)){
          if(skill.plan.ops.some(op=>classes.acceptsAura(who,op)))add(skill.id,skill.name,row.kind,who,seconds,owner.name);
        }
        for(const e of roster){
          const applies=skill.plan.ops.some(op=>{
            if(!classes.acceptsAura(e.unit,op)||op.key==='healingIn'&&e.unit._noHeal||op.key==='control'&&e.kind==='\u53ec\u559a\u7269')return false;
            if(op.key==='damage'||op.key==='hit'){
              if(op.filter==='ranged')return false;
              if(['magic','element','rangedElement'].includes(op.filter))return e.kind==='\u5bf5\u7269'
                ?PET_BOOK[e.unit.form]?.sk?.some(sk=>sk.kind==='magic')
                :['sk_elf_summon','sk_elf_summon2'].includes(e.unit.skId)||!!_sumTierOf(e.unit.form)?.mob.proc?.some(proc=>proc.ele&&proc.ele!=='none');
            }
            return true;
          });
          if((row.companions.get(e.unit)?.seconds||0)>=seconds)continue;
          row.companions.set(e.unit,{active:applies,label:applies?label:skill.plan.ops.every(op=>op.summonsOnly)?'\u9650\u53ec\u559a\u7269':'\u6b64\u5925\u4f34\u6c92\u6709\u9069\u7528\u7684\u62db\u5f0f\u6216\u72c0\u614b',by:owner.name,seconds});
        }
      }
    }
    
    
    const known=new Set();
    for(const row of rows.values()){known.add(row.name);known.add(STATUS_ICON_SKILLS[row.id]);}
    for(const status of document.getElementById('status-icon-bar')?.statusRows||[]){
      const label=status.label.replace('\uff08\u968a\u53cb\u63d0\u4f9b\uff09','');
      if(known.has(label))continue;
      const id='status:'+status.name;
      add(id,label,label.startsWith('\u7570\u5e38\uff1a')?'\u7570\u5e38\u72c0\u614b':'\u89d2\u8272\u72c0\u614b',player,status.ticks>0?status.ticks:Infinity,status.ally?'\u968a\u53cb':'\u672c\u4eba');
      rows.get(id).companions=new Map();
    }
    return {team,companions:roster,rows:[...rows.values()]};
  }
  function coverage(row,roster){
    return ['\u5bf5\u7269','\u53ec\u559a\u7269'].map(kind=>{
      const units=roster.filter(e=>e.kind===kind);
      return units.length?kind+' '+units.filter(e=>row.companions.get(e.unit)?.active).length+'/'+units.length:'';
    }).filter(Boolean).join('\u30fb');
  }
  function markIcons(bar){
    if(!bar?.childElementCount)return;
    const {team,companions:roster,rows}=current(),lookup=new Map();
    for(const r of rows){lookup.set(r.name,r);if(typeof STATUS_ICON_SKILLS!=='undefined'&&STATUS_ICON_SKILLS[r.id])lookup.set(STATUS_ICON_SKILLS[r.id],r);}
    for(const el of bar.querySelectorAll('.status-icon')){
      const name=(el.querySelector('img')?.alt||'').replace('\uff08\u968a\u53cb\u63d0\u4f9b\uff09','');
      const row=lookup.get(name);
      if(!row){
        if(el.dataset.effectId!==undefined){
          delete el.dataset.effectId;delete el.dataset.scope;el.removeAttribute('aria-description');
        }
        continue;
      }
      const scope=row.members.size===team.length?'whole':row.members.size>1?'some':'self';
      const description=[row.kind,row.members.size+' / '+team.length+' \u4eba',coverage(row,roster),'\u9ede\u958b\u67e5\u770b\u660e\u7d30'].filter(Boolean).join('\uff0c');
      if(el.dataset.effectId!==row.id)el.dataset.effectId=row.id;
      if(el.dataset.scope!==scope)el.dataset.scope=scope;
      if(el.getAttribute('aria-description')!==description)el.setAttribute('aria-description',description);
    }
  }
  const make=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;};
  function paint(list,member=null){
    if(!list)return;
    const all=current(),team=member?[member]:all.team,roster=member?all.companions.filter(c=>c.owner===member):all.companions;
    const rows=member?all.rows.filter(r=>r.members.has(member)||roster.some(c=>r.companions.get(c.unit)?.active)):all.rows,existing=new Map([...list.querySelectorAll('details')].map(el=>[el.dataset.effect,el]));
    if(!rows.length){if(!list.querySelector('.ga-empty'))list.replaceChildren(make('p','ga-empty','\u76ee\u524d\u6c92\u6709\u751f\u6548\u7684\u968a\u4f0d\u589e\u76ca\u3002'));return;}
    list.querySelector('.ga-empty')?.remove();
    for(const row of rows){
      let box=existing.get(row.id);
      if(!box){
        box=make('details','ga-effect');box.dataset.effect=row.id;
        const summary=make('summary');summary.append(make('strong','',row.name),make('small','',row.kind),make('b'));box.append(summary);
        list.append(box);
      }
      existing.delete(row.id);
      const extra=row.companions.size?coverage(row,roster):'';
      box.firstChild.lastChild.textContent=[(member?(row.members.has(member)?'\u672c\u4eba\u53d7\u76ca':'\u5925\u4f34\u53d7\u76ca'):row.members.size+' / '+team.length+' \u4eba'),extra].filter(Boolean).join('\u30fb');
      if(!box.open&&!box.querySelector('.ga-effect-row'))box.ontoggle=()=>{if(box.open&&box.isConnected)paint(list,member);};
      if(!box.open)continue;
      for(let i=0;i<team.length;i++){
        const who=team[i],rec=row.members.get(who);
        let line=box.children[i+1];if(!line){line=make('div');box.append(line);}if(line.className!=='ga-effect-row'){line.className='ga-effect-row';line.replaceChildren(make('span'),make('span'));}
        line.firstChild.textContent=(who===all.team[0]?'\u968a\u9577\u30fb':'')+(who.name||who._allyName||'\u968a\u54e1');
        const clock=rec?Math.ceil(rec.seconds):0;
        line.lastChild.textContent=rec?(Number.isFinite(clock)?('\u5269\u9918 '+Math.floor(clock/60)+' \u5206 '+clock%60+' \u79d2'):rec.by+'\u30fb\u5e38\u99d0'):(living(who)?'\u672a\u751f\u6548':'\u5df2\u5012\u5730');
        if(rec?.by)line.title='\u4f86\u6e90\u30fb'+rec.by;else line.removeAttribute('title');
      }
      let pos=1+team.length;
      for(const entry of roster){
        const rec=row.companions.get(entry.unit);if(!rec)continue;
        let line=box.children[pos++];if(!line){line=make('div');box.append(line);}
        line.className='ga-companion-effect';
        const number=roster.filter(e=>e.kind===entry.kind).indexOf(entry)+1;
        line.textContent=entry.kind+' '+number+'\u30fb'+entry.name+'\uff08'+(entry.owner.name||entry.owner._allyName)+'\uff09\u3000'+rec.label+'\u30fb\u4f86\u6e90 '+rec.by;
        line.classList.toggle('ga-inactive',!rec.active);
      }
      if(roster.length&&!row.companions.size){
        let line=box.children[pos++];if(!line){line=make('div');box.append(line);}
        line.className='ga-companion-effect ga-inactive';
        line.textContent='\u6b64\u72c0\u614b\u52a0\u6301\u89d2\u8272\u3002\u5bf5\u7269\u53e6\u4f9d\u4e3b\u4eba\u9762\u677f\u7e7c\u627f\u90e8\u5206\u80fd\u529b\u3002';
      }
      if(row.description){
        let line=box.children[pos++];if(!line){line=make('p');box.append(line);}
        line.className='ga-effect-description';
        if(line.textContent!==row.description)line.textContent=row.description;
      }
      while(box.children.length>pos)box.lastChild.remove();
    }
    for(const box of existing.values())box.remove();
  }
  return {attach:(ally,head)=>owners.set(ally,head),leaderOf:p=>owners.get(p),sync,foods,current,paint,markIcons};
})();
