/* Native authenticated API: all economic operations execute on the server.
   The existing device engine is a display cache only in this mode. */
(() => {
 if(!globalThis.CafeServerEnabled)return;
 const bridge=globalThis.webkit?.messageHandlers?.cafeGame,cache=globalThis.CafeCloudEngine;
 if(!bridge||!cache)throw Error('Güvenli oyun bağlantısı bulunamadı.');
 let revision=0,initialized=false,applying=false,sequence=Promise.resolve(),timer,boardFlush=null,boardDirty=false,boardChanges=0;
 const originalFetch=globalThis.fetch;
 const pendingKey='cafeverse-secure-requests:'+(globalThis.CafeAccountID||'device');
 let pending;try{pending=JSON.parse(localStorage.getItem(pendingKey)||'{}');}catch{pending={};}
 const canonical=v=>JSON.stringify(v,(_,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);
 const persistPending=()=>{if(!globalThis.CafeAccountDeleted)localStorage.setItem(pendingKey,JSON.stringify(pending));};
 const queue=fn=>{const task=sequence.then(fn);sequence=task.catch(()=>{});return task;};
 async function apply(d,restoreBoard=false){
  const actor=globalThis.CafeAccountID;
  if(globalThis.CafeAccountDeleted)throw Error('[410] Hesap silindi.');
  if(initialized&&Number.isSafeInteger(d.revision)&&d.revision<revision)return;
  if(d.features){globalThis.CafeFeatures=d.features;globalThis.dispatchEvent?.(new Event('cafeverse-features'));}
  if(!d.save)return;
  if(d.cutover&&restoreBoard){
   const key='cafeverse-cutover-ack:'+(globalThis.CafeAccountID||'device'),local=cache.exportSave?.();
   if(local&&!localStorage.getItem(key)){
    const fields=['coins','served','pantry','owned','wardrobe','look','bought','preparations','attracted','found','serviceOrders','serviceAdmitted','claimed','quests','world','placedDecor','character','name'];
    const economy=s=>Object.fromEntries(fields.filter(k=>s[k]!==undefined).map(k=>[k,s[k]]));
    const conflict=local.version>Number(d.cutover.source_version)||(local.version===Number(d.cutover.source_version)&&local.version>0&&canonical(economy(local))!==canonical(economy(d.save)));
    // Persist a scoped recovery copy before importing anything. A more recent
    // offline legacy save must never be silently replaced by a 500-coin café.
    localStorage.setItem('cafeverse-cutover-recovery:'+(globalThis.CafeAccountID||'device'),JSON.stringify(local));
    if(conflict&&!(await globalThis.CafeCloudImport?.decide({local,cloud:d.save})))throw Error('[409] İki kayıt korundu. Hesabındaki kaydı yüklemek için aktarımı yeniden aç.');
   }
  }
  if(restoreBoard){const orphanKey='cafeverse-unscoped-recovery:'+(globalThis.CafeAccountID||'device');let orphan;try{orphan=JSON.parse(localStorage.getItem('cafeverse-device-beta-v1')||'null')}catch{}if(globalThis.CafeCloudImport?.meaningful(orphan)&&!localStorage.getItem(orphanKey+':accepted')){localStorage.setItem(orphanKey,JSON.stringify(orphan));if(!await CafeCloudImport.decide({local:orphan,cloud:d.save,unverified:true}))throw Error('[409] Yerel kayıt korundu. Hesabındaki kayıt henüz yüklenmedi.');if(globalThis.CafeAccountDeleted||globalThis.CafeAccountID!==actor)throw Error('[409] Hesap değişti. Aktarım durduruldu.');localStorage.setItem(orphanKey+':accepted','1');}}
  if(globalThis.CafeAccountDeleted)throw Error('[410] Hesap silindi.');if(initialized&&Number.isSafeInteger(d.revision)&&d.revision<revision)return;
  if(globalThis.CafeAccountID!==actor)throw Error('[409] Hesap değişti. Aktarım durduruldu.');
  applying=true;
  try{cache.importSave(d.save);revision=d.revision;
   if(restoreBoard&&d.save._serviceBoard&&d.state?.code)localStorage.setItem('cafe-service-board:'+d.state.code,JSON.stringify(d.save._serviceBoard));
   if(d.cutover)localStorage.setItem('cafeverse-cutover-ack:'+(globalThis.CafeAccountID||'device'),'1');
  }finally{applying=false;}
 }
 async function invoke(path,body){if(globalThis.CafeAccountDeleted)throw Error('[410] Hesap silindi.');let timer;try{const replyPromise=bridge.postMessage({action:'game',path,...(body?{body}:{})}),d=await Promise.race([replyPromise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('[503] Sunucu yanıtı gecikti. Siparişin durumunu kontrol et.')),16000)})]);if(d.state&&Number.isSafeInteger(d.revision))d.state.authoritativeRevision=d.revision;await apply(d,!initialized);initialized=true;if(path==='/api/me'){let changed=false;for(const fingerprint of Object.keys(pending)){try{const [route,payload]=JSON.parse(fingerprint);if(route==='/api/service-batches/serve'&&d.state?.serviceOrders?.[payload.order_id]?.status==='served'||route==='/api/calls/start'&&payload.group===true&&d.save?.receipts?.[pending[fingerprint]]?.extra?.group){delete pending[fingerprint];changed=true;}}catch{}}if(changed)persistPending();}return d;}finally{clearTimeout(timer)}}

 globalThis.fetch=async(input,options={})=>{
  const path=String(input);if(!path.startsWith('/api/'))return originalFetch(input,options);
  const execute=async()=>{
   let fingerprint;
   try{
    const body=options.body?JSON.parse(options.body):undefined;
    if(body){const {request_id,...payload}=body;fingerprint=canonical([path,payload]);
     if(!pending[fingerprint]){if(Object.keys(pending).length>=100)throw Error('Bekleyen işlemleri bağlantı gelince tamamla.');pending[fingerprint]=request_id||crypto.randomUUID();persistPending();}
     body.request_id=pending[fingerprint];
    }
    const d=await invoke(path,body);if(fingerprint){delete pending[fingerprint];persistPending();}return Response.json(d);
   }catch(e){
    const code=Number(String(e.message||e).match(/\[(\d{3})\]/)?.[1])||503;
    if(fingerprint&&code>=400&&code<500){delete pending[fingerprint];persistPending();}
    return Response.json({error:e.message||String(e)},{status:code});
   }
  };
  // A read must never wait behind the lost response it is trying to recover.
  return path==='/api/me'&&!options.body?execute():queue(execute);
 };
 function flushBoard(){
  if(boardFlush)return boardFlush;
  if(!initialized||!boardDirty)return Promise.resolve();
  clearTimeout(timer);
  boardFlush=queue(async()=>{
   if(!boardDirty)return;
   const code=typeof state!=='undefined'?state.cafeCode:null;if(!code)return;
   const raw=localStorage.getItem('cafe-service-board:'+code);if(!raw)return;
   const board=JSON.parse(raw),sent=boardChanges;await invoke('/api/board',{board,expectedRevision:revision});boardDirty=boardChanges!==sent;
   if(boardDirty){clearTimeout(timer);timer=setTimeout(()=>flushBoard().catch(()=>{}),1500);}
  }).finally(()=>{boardFlush=null;});return boardFlush;
 }
 globalThis.addEventListener('cafeverse-board-save',()=>{if(applying)return;boardDirty=true;boardChanges++;clearTimeout(timer);timer=setTimeout(()=>flushBoard().catch(()=>{}),1500);});
 globalThis.addEventListener('online',()=>flushBoard().catch(()=>{}));
 globalThis.CafeCloudSync={getStatus:()=>({initialized,applying,ready:initialized,blocked:false}),pull:()=>invoke('/api/me'),push:flushBoard};
})();
