(function(W){'use strict';
 let loading=null,request=0;
 function assets(){if(W.LineageArcade)return Promise.resolve();if(loading)return loading;
  loading=(async()=>{const t=document.getElementById('arcade-assets');if(!t)throw Error('\u904a\u6232\u6a94\u6848\u6e05\u55ae\u907a\u5931');
   for(const item of t.content.querySelectorAll('link,script')){
    const url=item.getAttribute('src')||item.getAttribute('href');
    if(document.head.querySelector('[data-arcade-asset="'+url+'"]'))continue;
    await new Promise((resolve,reject)=>{const el=document.createElement(item.tagName.toLowerCase());el.dataset.arcadeAsset=url;
     if(item.tagName==='SCRIPT'){el.src=url;el.async=false;}else{el.rel='stylesheet';el.href=url;}
     el.onload=resolve;el.onerror=()=>{el.remove();reject(Error('\u904a\u6232\u6a94\u6848\u8f09\u5165\u5931\u6557\uff0c\u8acb\u91cd\u8a66'));};document.head.appendChild(el);
    });
   }
  })().catch(e=>{loading=null;throw e;});return loading;
 }
 W.LineageArcadeEntry={cancel(){request++;},async open(game){const p=typeof player==='undefined'?null:player;if(!p||!p.cls||p.classicMode)return;
  const n=++request,w=document.getElementById('afk-gh-win');let note=w&&w.querySelector('.arcade-loading');if(w&&!note){note=document.createElement('p');note.className='gh-msg arcade-loading';w.appendChild(note);}if(note)note.textContent='\u6b63\u5728\u8f09\u5165\u724c\u684c\u2026';
  try{await assets();if(n===request&&player===p&&(!w||w.style.display!=='none'))W.LineageArcade.open(game);}
  catch(e){if(note&&n===request)note.textContent=e.message;}
  finally{if(note&&W.LineageArcade)note.remove();}
 }};
})(window);
