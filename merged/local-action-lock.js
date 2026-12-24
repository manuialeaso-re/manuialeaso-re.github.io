'use strict';


window.LineageLocalActionLock=(()=>{
  let opening;
  function db(){
    if(!opening)opening=new Promise((resolve,reject)=>{
      setTimeout(()=>reject(Error('\u700f\u89bd\u5668\u7684\u8cc7\u6599\u5eab\u6c92\u6709\u56de\u61c9\uff0c\u8acb\u91cd\u958b\u904a\u6232\u518d\u8a66\u3002')),8000);const request=indexedDB.open('lineage-local-action-lock',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('actions');
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const connection=request.result;
        connection.onversionchange=()=>{connection.close();opening=null;};resolve(connection);
      };
    }).catch(error=>{opening=null;throw error;});
    return opening;
  }
  return async function withActionLock(name,action){
    if(navigator.locks)return navigator.locks.request(name,action);
    const connection=await db();
    return new Promise((resolve,reject)=>{
      const tx=connection.transaction('actions','readwrite');let value,error;
      tx.objectStore('actions').get(name).onsuccess=()=>{
        try{value=action();}catch(e){error=e;tx.abort();}
      };
      tx.oncomplete=()=>resolve(value);
      tx.onabort=()=>reject(error||tx.error||Error('\u4ea4\u6613\u4e2d\u6b62'));
    });
  };
})();
