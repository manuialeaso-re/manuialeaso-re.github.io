'use strict';
window.GiranCommerce=(()=>{
  const key='lineage_giran_mail_v1';
  const supplies=[['potion_ult',200],['potion_haste',10],['ttmi_7003',10],['scroll_poly',10],['scroll_teleport',10]];
  const tiers={7:'iron',14:'mythic',21:'celestial',28:'spacetime'};
  const labels={iron:'\u4e00\u822c\u8b8a\u8eab\u9435\u5361',mythic:'\u795e\u8a71\u8b8a\u8eab\u5361',celestial:'\u5929\u4e0a\u8b8a\u8eab\u5361',spacetime:'\u6642\u7a7a\u8b8a\u8eab\u5361'};
  const cycleDay=n=>(n-1)%28+1;
  function starterItems(){
    return supplies.map(([id,count])=>({id,count,name:DB.items[id].n,en:0,got:false}));
  }
  function welcome(){
    const now=Math.floor(Date.now()/1000);
    return {id:1,kind:'starter',sent:now-600,expire:now+30*86400,read:false,unc:true,
      atts:[{id:40308,name:'\u91d1\u5e63',count:300000,got:false},{id:49142,name:'\u56de\u61b6\u881f\u71ed',count:3,got:false},...starterItems()]};
  }
  const isStarter=m=>m.id===1&&(m.kind==='starter'||m.title==='\u6b61\u8fce\u4f86\u5230\u5947\u5ca9\u57ce');
  function read(){
    const raw=localStorage.getItem(key);
    if(raw===null)return {schema:1,messages:[welcome()]};
    const ledger=JSON.parse(raw);
    if(ledger.schema===1&&ledger.messages===undefined&&ledger.signin)ledger.messages=[welcome()];
    if(ledger.schema!==1||!Array.isArray(ledger.messages))throw Error('\u4fe1\u7bb1\u683c\u5f0f\u7121\u6cd5\u8b80\u53d6\uff0c\u8acb\u4f7f\u7528\u5b58\u6a94\u5de5\u5177\u6aa2\u67e5\u3002');
    return ledger;
  }
  const put=ledger=>localStorage.setItem(key,JSON.stringify(ledger));
  function itemFor(a){
    if(!a||!Number.isSafeInteger(a.count)||a.count<1)return null;
    if(a.cardTier){
      const d=DB.items[a.id];
      if(a.count!==1||!d||!window.AFK_CARD_CODEX?.isOpen(player))return null;
      if(a.cardTier==='iron'){
        if(d.eff!=='afk_pcard'||d.pcardTier!==3||excludedForm(d.pcardForm))return null;
      }else if(!['mythic','celestial','spacetime'].includes(a.cardTier)||!AFK_CARD_ASCENSION.catalog[a.cardTier].some(row=>row.itemId===a.id&&!row.unique&&!excludedForm(row.n)))return null;
      return a;
    }
    if(a.mkt&&a.item&&typeof window.__afkTrade?.cleanItem==='function'){const o=window.__afkTrade.cleanItem(a.item);return o&&a.count===o.cnt?{id:o.id,count:o.cnt,en:o.en,item:o}:null;}   
    if(a.srv&&typeof a.id==='string'&&DB.items[a.id]){const en=Number(a.en)||0;if(!Number.isSafeInteger(en)||en<-20||en>15)return null;return {id:a.id,count:a.count,en};}   
    if(a.id==='diamonds'||(supplies.some(([id])=>id===a.id)||['doll_bag','doll_box_high','afk_blood_dia'].includes(a.id))&&DB.items[a.id])return {id:a.id,count:a.count,en:0};
    if(!Number.isSafeInteger(a.id))return null;
    if(a.id===40308)return {id:'gold',count:a.count,en:0};
    const id=GiranAtlasData.itemIds[a.id],en=a.en??0;
    if(!DB.items[id]||!Number.isSafeInteger(en)||en<0||en>15)return null;
    return {id,count:a.count,en};
  }
  function deliver(id,count,en,bless=false){
    if(id==='gold'){
      if(!Number.isSafeInteger(player.gold+count))throw Error('\u91d1\u5e63\u6578\u91cf\u5df2\u9054\u4e0a\u9650');
      player.gold+=count;return;
    }
    const def=DB.items[id];
    if(!def||!Number.isSafeInteger(count)||count<1)throw Error('\u627e\u4e0d\u5230\u9019\u4ef6\u9053\u5177');
    if(!en&&!bless){
      const received=gainItem(id,count,true,true,false,true);
      if(received?.cnt!==count)throw Error(def.n+' \u5df2\u9054\u6301\u6709\u4e0a\u9650');
    }else{
      if(def.maxHold && player.inv.reduce((s,it)=>s+(it.id===id?it.cnt:0),0)+count>def.maxHold)throw Error(def.n+' \u5df2\u9054\u6301\u6709\u4e0a\u9650');
      const item={id,uid:uid(),cnt:count,en,bless,anc:false,attr:false,seteff:false,lock:false,junk:false};
      invAddOrStack(item);registerEquipObtained(id);registerMiscObtained(id);registerRelicObtained(id);
      if(typeof auditTrackGain==='function')auditTrackGain(item);
    }
  }
  function captain(){
    if(typeof player==='undefined'||!player?.cls||!currentSlot||player.dead||document.body.classList.contains('giran-guest'))
      throw Error('\u8acb\u4f7f\u7528\u81ea\u5df1\u7684\u968a\u9577\u9032\u5165\u904a\u6232');
  }
  function finish(ledger){
    const p=ledger.pending;
    if(!p)return [];
    const raw=_lzGet('lineage_idle_save_'+p.slot);
    const saved=raw&&LineageSaveBridge.inspect(raw).value.p;
    if(!saved||saved._roleEpoch!==p.epoch)throw Error('\u9818\u4fe1\u4e2d\u7684\u89d2\u8272\u5b58\u6a94\u5df2\u8b8a\u66f4\uff0c\u8acb\u5148\u5f9e\u5099\u4efd\u6062\u5fa9\u8a72\u89d2\u8272\u3002');
    const committed=saved.giranMailReceipt===p.receipt;
    if(committed){
      
      
      if(p.diamonds){
        const result=pandoraAdjustSharedDiamonds(p.diamonds,p.receipt);
        if(!result?.ok)throw Error('\u9f8d\u947d\u5c1a\u672a\u5165\u5e33\uff0c\u8acb\u7a0d\u5f8c\u518d\u9818\u3002');
      }
      for(const [i,j] of p.items){
        ledger.messages[i].atts[j].got=true;
        ledger.messages[i].read=true;
        ledger.messages[i].unc=ledger.messages[i].atts.some(a=>!a.got);
      }
    }
    delete ledger.pending;put(ledger);return committed?p.items:[];
  }
  function change(action){
    return LineageLocalActionLock('giran-mail-account',()=>{
      captain();const ledger=read(),recovered=finish(ledger);
      for(const message of ledger.messages){
        if(isStarter(message)&&Array.isArray(message.atts)){
          message.kind='starter';delete message.title;delete message.body;
          const proof=message.atts.findIndex(a=>a.id===49238&&!a.got);
          if(message.unc&&proof>=0)message.atts.splice(proof,1,...starterItems());
        }
        const dayNumber=/^\u7b2c ([1-7]) \u5929\u7c3d\u5230\u88dc\u7d66$/.exec(message.title||'');
        if(dayNumber&&String(message.id).startsWith('signin-')){
          if(!message.signinDay&&message.unc&&message.atts?.length&&message.atts.every(a=>!a.got))Object.assign(message,signInGift(Number(dayNumber[1])));
          if(message.body?.startsWith('\u5947\u5ca9\u5546\u6703\u9001\u4f86\u7b2c '))message.body='\u6b21\u5143\u806f\u5408'+message.body.slice(4);
        }
        for(const a of message.atts||[]){
          if(!a.got && !itemFor(a) && (GiranAtlas.isRetired(a.id) || GiranAtlas.isRetiredNumber(a.id))){a.retired=true;a.got=true;}
        }
        if(message.atts?.some(a=>a.retired))message.unc=message.atts.some(a=>!a.got);
      }
      const result=action(ledger,recovered);put(ledger);return result;
    });
  }
  function claim(id){
    return change((ledger,recovered)=>{
      const items=[];
      
      try{if(ledger.messages.some(m=>m&&m.srvMail&&m.unc&&(id===null||m.id===id)))window.__afkAdminGrantUntil=Date.now()+10000;}catch(e){}
      ledger.messages.forEach((m,i)=>{
        if(!m.unc||(id!==null&&m.id!==id))return;
        (m.atts||[]).forEach((a,j)=>{if(!a.got&&itemFor(a))items.push([i,j]);});
      });
      const resumed=recovered.filter(([i])=>id===null||ledger.messages[i].id===id).length;
      if(!items.length){if(resumed)return resumed;throw Error('\u6c92\u6709\u53ef\u9818\u53d6\u7684\u9644\u4ef6');}
      if(!player._roleEpoch){if(!saveGame()||!player._roleEpoch)throw Error('\u89d2\u8272\u8eab\u5206\u5c1a\u672a\u4fdd\u5b58');}
      const receipt=LineageClientCrypto.uuid();
      const diamonds=items.reduce((sum,[i,j])=>{const a=ledger.messages[i].atts[j];return sum+(a.id==='diamonds'?a.count:0);},0);
      ledger.pending={slot:currentSlot,epoch:player._roleEpoch,receipt,items,diamonds};put(ledger);
      const cardResults=[];
      try{
        LineageGrowth.transaction('\u6b21\u5143\u806f\u5408\u9818\u4fe1',()=>{
          for(const [i,j] of items){
            const a=itemFor(ledger.messages[i].atts[j]);
            if(a.cardTier&&a.cardTier!=='iron')cardResults.push(AFK_CARD_ASCENSION.grantSignInCard(a.cardTier,DB.items[a.id].cardAscensionId));
            else if(a.item)window.__afkTrade.addItem(a.item);
            else if(a.id!=='diamonds')deliver(a.id,a.count,a.en);
          }
          player.giranMailReceipt=receipt;
        },disk=>disk.p.giranMailReceipt===receipt&&disk.p.gold===player.gold&&JSON.stringify(disk.p.inv)===JSON.stringify(player.inv)&&JSON.stringify(disk.p.cardAscension)===JSON.stringify(player.cardAscension));
      }finally{finish(ledger);}
      window.__afkTpAbsorb?.();
      for(const text of cardResults)logSys(text);
      logSys('\u7c3d\u5230/\u4fe1\u7bb1\uff1a\u9818\u53d6 '+(items.length+resumed)+' \u4efd\u9644\u4ef6\u3002');return items.length+resumed;
    });
  }
  function excludedForm(name){return String(name).replace(/\s/g,'').includes('\u652f\u914d\u8005\u5409\u723e\u5854\u65af');}
  function drawCard(tier){
    const book=window.AFK_POLY_CODEX;
    const pool=tier==='iron'
      ?book.forms.filter(f=>!excludedForm(f.n)).map(f=>book.itemId(f.n,3))
      :AFK_CARD_ASCENSION.catalog[tier].filter(row=>!row.unique&&!excludedForm(row.n)).map(row=>row.itemId);
    if(!pool.length)throw Error('\u76ee\u524d\u7121\u6cd5\u8b80\u53d6'+labels[tier]+'\u7684\u5361\u6c60\uff0c\u8acb\u7a0d\u5f8c\u518d\u7c3d\u5230\u3002');
    const id=pool[Math.floor(Math.random()*pool.length)];
    return {id,name:DB.items[id].n,count:1,cardTier:tier};
  }
  function signInGift(n){
    const atts=[{id:40308,name:'\u91d1\u5e63',count:5000000},{id:'diamonds',name:'\u9f8d\u947d',count:1000}];
    if(n===7)atts.push({id:'afk_blood_dia',name:'\u8840\u9f8d\u947d',count:50});
    const tier=tiers[n],eligible=!!tier&&window.AFK_CARD_CODEX?.isOpen(player);
    if(eligible)atts.push(drawCard(tier));
    const note=tier&&!eligible?' \u9019\u6b21\u7c3d\u5230\u6642\u5c1a\u672a\u958b\u555f\u795e\u8a71\u8b8a\u8eab\u5361\u518a\u3002':'';
    return {signinDay:n,body:'\u6b21\u5143\u806f\u5408\u9001\u4f86\u7b2c '+n+' \u5929\u7684\u7c3d\u5230\u88dc\u7d66\u3002'+note,atts};
  }
  const day=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  async function signIn(){
    const today=day(),id='signin-'+today,slot=currentSlot;
    const completed=await change((l,recovered)=>{
      const entry=l.signin||={next:1,lastDay:''};
      if(entry.lastDay===today){
        if(recovered.some(([i])=>l.messages[i].id===id)&&!l.messages.find(m=>m.id===id)?.unc)return true;
        if(l.messages.some(m=>m.id===id&&m.unc))return;
        throw Error('\u4eca\u5929\u5df2\u7d93\u9818\u904e\u7c3d\u5230\u88dc\u7d66');
      }
      if(entry.lastDay>today||l.messages.some(m=>m.id===id))throw Error('\u9019\u500b\u65e5\u671f\u5df2\u7d93\u7c3d\u5230\uff0c\u8acb\u5728\u4e0b\u4e00\u500b\u7c3d\u5230\u65e5\u518d\u4f86\u3002');
      const n=cycleDay(entry.next);
      const stamp=Math.floor(Date.now()/1000);
      l.messages.push({id,title:'\u7b2c '+n+' \u5929\u7c3d\u5230\u88dc\u7d66',read:false,unc:true,sent:stamp,...signInGift(n)});
      entry.next++;entry.lastDay=today;
    });
    if(slot!==currentSlot)return '\u7c3d\u5230\u88dc\u7d66\u5df2\u653e\u5165\u4fe1\u7bb1';
    if(!completed)await claim(id);return '\u7c3d\u5230\u88dc\u7d66\u5df2\u5165\u5e33';
  }
  function render(box){
    let mode='mail',selected=null;
    const section=document.createElement('section');section.className='g-commerce';box.append(section);
    const controls=document.createElement('nav'),body=document.createElement('div'),status=document.createElement('output');
    status.setAttribute('aria-live','polite');section.append(controls,status,body);
    const element=(tag,content)=>{const el=document.createElement(tag);el.textContent=content;return el;};
    function button(parent,label,action){
      const b=element('button',label);b.type='button';b.onclick=async()=>{
        b.disabled=true;
        try{const message=await action();status.textContent=message||'';}catch(e){status.textContent=e.message;}
        finally{b.disabled=false;draw();}
      };parent.append(b);return b;
    }
    const modes=[['mail','\u7cfb\u7d71\u4fe1\u7bb1'],['signin','\u6bcf\u65e5\u7c3d\u5230']];
    for(const [id,name] of modes)button(controls,name,()=>{mode=id;});
    function draw(){
      body.replaceChildren();[...controls.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===modes[i][0])));
      if(mode==='signin'){
        const l=read(),s=l.signin||{next:1,lastDay:''};
        const today=day(),signed=s.lastDay===today,ordinal=signed?s.next-1:s.next;
        body.append(element('p','\u7b2c '+(Math.floor((ordinal-1)/28)+1)+' \u8f2a · \u7b2c '+cycleDay(ordinal)+' / 28 \u5929'),
          element('p','\u6bcf\u5929 500 \u842c\u91d1\u5e63\u8207 1,000 \u9f8d\u947d\u3002\u7b2c 7 \u5929\u53e6\u6709 50 \u8840\u9f8d\u947d\u3002\u53f0\u7063\u6642\u9593\u5348\u591c\u63db\u65e5\u3002'),
          element('p','\u795e\u8a71\u8b8a\u8eab\u5361\u518a\u958b\u555f\u5f8c\uff0c\u7b2c 7 \u5929\u62bd\u4e00\u822c\u8b8a\u8eab\u9435\u5361\uff0c\u7b2c 14 \u5929\u62bd\u795e\u8a71\u5361\uff0c\u7b2c 21 \u5929\u62bd\u5929\u4e0a\u5361\uff0c\u7b2c 28 \u5929\u62bd\u6642\u7a7a\u5361\u3002\u6bcf\u6b21\u4e00\u5f35\uff0c\u7b2c 28 \u5929\u5f8c\u56de\u5230\u7b2c 1 \u5929\u3002'));
        if(!window.AFK_CARD_CODEX?.isOpen(player))body.append(element('p','\u76ee\u524d\u5c1a\u672a\u958b\u555f\u795e\u8a71\u8b8a\u8eab\u5361\u518a\u3002\u53ef\u5148\u5728\u4e00\u822c\u8b8a\u8eab\u6536\u96c6\u518a\u767b\u9304 5 \u7a2e\u9435\u5361\u3002'));
        const pending=l.messages.some(m=>m.id==='signin-'+today&&m.unc&&m.atts.some(a=>!a.got&&itemFor(a)));
        const b=button(body,pending?'\u9818\u53d6\u4eca\u5929\u7684\u9644\u4ef6':signed?'\u4eca\u65e5\u5df2\u9818':'\u7c3d\u5230\u9818\u88dc\u7d66',signIn);
        b.disabled=signed&&!pending;return;
      }
      let ledger;try{ledger=read();}catch(e){status.textContent=e.message;return;}
      const onlyStarter=ledger.messages.length===1&&isStarter(ledger.messages[0]);
      if(ledger.messages.length&&!onlyStarter)body.append(element('p','\u9019\u500b\u700f\u89bd\u5668\u7684\u89d2\u8272\u5171\u7528\u6b21\u5143\u806f\u5408\u88dc\u7d66\u3002\u9818\u53d6\u6642\uff0c\u91d1\u5e63\u8207\u9053\u5177\u4ea4\u7d66\u76ee\u524d\u7684\u968a\u9577\uff0c\u9f8d\u947d\u5b58\u5165\u5171\u7528\u9918\u984d\u3002'));
      if(!ledger.messages.length)body.append(element('p','\u4fe1\u7bb1\u662f\u7a7a\u7684\u3002'));
      let any=false;
      for(const m of ledger.messages){
        const row=document.createElement('article'),attachments=Array.isArray(m.atts)?m.atts:[];
        if(isStarter(m)){
          const gifts=element('ul','');gifts.className='g-starter-gifts';
          for(const a of attachments){
            const gift=element('li',''),item=itemFor(a),name=a.name||'\u9053\u5177 '+a.id;
            const src=item?.id==='gold'?'assets/icons/items/\u91d1\u5e63.png':item&&DB.items[item.id]?getIconUrl(DB.items[item.id]):null;
            const quantity='×'+a.count.toLocaleString('zh-TW'),received=a.got||!m.unc;
            gift.title=name+' '+quantity+(received?'\u3000\u5df2\u9818\u53d6':'');
            if(src){const img=document.createElement('img');img.src=src;img.alt=name;gift.append(img);}
            else gift.append(document.createTextNode(name));
            gift.append(element('span',quantity));
            if(received){const mark=element('span','\u2713');mark.setAttribute('aria-label','\u5df2\u9818\u53d6');gift.append(mark);}
            gifts.append(gift);
          }
          row.append(gifts);
        }else{
          const readable=button(row,(m.read?'':'\u672a\u8b80 · ')+m.title,async()=>{
            await change(l=>{const entry=l.messages.find(v=>v.id===m.id);if(entry)entry.read=true;});
            selected=selected===m.id?null:m.id;
          });readable.setAttribute('aria-expanded',String(selected===m.id));
          if(selected===m.id){row.append(element('p',m.body||''));for(const a of attachments)row.append(element('small',(a.name||'\u9053\u5177 '+a.id)+' ×'+a.count+(!m.unc||a.got?'\u3000\u5df2\u9818\u53d6':!itemFor(a)?(a.cardTier?'\u3000\u9700\u958b\u555f\u795e\u8a71\u8b8a\u8eab\u5361\u518a':'\u3000\u4fdd\u7559\u65bc\u539f\u6a94'):'')));}
        }
        if(m.unc&&attachments.some(a=>!a.got&&itemFor(a))){any=true;button(row,'\u9818\u53d6\u9644\u4ef6',async()=> '\u5df2\u9818\u53d6 '+await claim(m.id)+' \u4efd\u9644\u4ef6');}
        body.append(row);
      }
      if(any&&!onlyStarter)button(body,'\u5168\u90e8\u9818\u53d6',async()=>'\u5df2\u9818\u53d6 '+await claim(null)+' \u4efd\u9644\u4ef6');
      if(ledger.messages.some(m=>!m.unc))button(body,'\u6e05\u9664\u5df2\u9818\u4fe1\u4ef6',async()=>{await change(l=>{l.messages=l.messages.filter(m=>m.unc);});return '\u5df2\u6e05\u9664\u5df2\u9818\u4fe1\u4ef6';});
    }
    change(()=>{}).then(draw,e=>{status.textContent=e.message;});
  }
  (window.__afkMarketTabs||=[]).push({id:'giran-commerce',label:'\u7c3d\u5230/\u4fe1\u7bb1',show:()=>typeof player!=='undefined'&&!!player?.cls,render});
  return {claim,key,read,signIn};
})();
