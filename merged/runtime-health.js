 
(function(){'use strict';
 const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(v=>v.toString(16).padStart(2,'0')).join('');
 async function refresh(progress=()=>{}){
  if(!crypto.subtle||!window.caches)throw Error('\u6b64\u74b0\u5883\u7121\u6cd5\u9a57\u8b49\u7a0b\u5f0f\uff0c\u8acb\u4f7f\u7528 HTTPS \u6216\u672c\u6a5f\u4f3a\u670d\u5668\u958b\u555f\u3002');
  const base=new URL('./',location.href),nonce=Date.now().toString(36);
  const response=await fetch(new URL('merged/program-manifest.json?repair='+nonce,base),{cache:'no-store'});
  if(!response.ok)throw Error('\u7121\u6cd5\u53d6\u5f97\u7a0b\u5f0f\u6e05\u55ae\uff0c\u8acb\u6aa2\u67e5\u7db2\u8def\u5f8c\u518d\u8a66\uff1b\u73fe\u6709\u8cc7\u6599\u5df2\u4fdd\u7559\u3002');
  const manifest=await response.json();
  if(manifest.schema!==1||!Array.isArray(manifest.files)||manifest.files.length>600)throw Error('\u7a0b\u5f0f\u6e05\u55ae\u4e0d\u5b8c\u6574\uff0c\u8acb\u5148\u66f4\u65b0\u5408\u4f75\u7248\u3002');
  let next=0,done=0,failed=null;const ready=[];
  const worker=async()=>{while(!failed&&next<manifest.files.length){const item=manifest.files[next++];
   try{
    if(typeof item.url!=='string'||!(/^[a-zA-Z0-9_./?=&-]+$/).test(item.url)||item.url.startsWith('/')||item.url.split('/').includes('..')||!(/^[a-f0-9]{64}$/).test(item.sha256))throw Error('\u7a0b\u5f0f\u6e05\u55ae\u683c\u5f0f\u7570\u5e38\u3002');
    const url=new URL(item.url,base),fresh=new URL(url);fresh.searchParams.set('__merge_repair',nonce);
    const r=await fetch(fresh,{cache:'no-store'});if(!r.ok)throw Error('\u7a0b\u5f0f\u4e0b\u8f09\u5931\u6557\uff0c\u8acb\u6aa2\u67e5\u7db2\u8def\u5f8c\u518d\u8a66\u3002');
    const bytes=await r.arrayBuffer();if(await digest(bytes)!==item.sha256)throw Error('\u7a0b\u5f0f\u7248\u672c\u6b63\u5728\u66f4\u65b0\u6216\u6a94\u6848\u4e0d\u5b8c\u6574\uff0c\u8acb\u7a0d\u5f8c\u518d\u8a66\u3002');
    ready.push([url.href,new Response(bytes,{status:200,headers:{'Content-Type':item.type}})]);progress(++done,manifest.files.length);
   }catch(e){failed=e;}
  }};
  await Promise.all(Array.from({length:4},worker));if(failed)throw failed;
  
  const cache=await caches.open('code-v1');for(const [url,value] of ready)await cache.put(url,value);
  try{const registration=await navigator.serviceWorker.getRegistration(base.href);if(registration)await registration.update();}catch{}
  return {files:ready.length,build:manifest.build};
 }
 window.LineageRuntimeHealth=Object.freeze({refresh});
})();
