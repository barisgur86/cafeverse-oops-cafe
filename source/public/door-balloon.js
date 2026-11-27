/* One call may animate all three pump strokes; legacy manual consumers remain supported. */
(() => {
 function create({update,complete,schedule=setTimeout,unschedule=clearTimeout,begin,automatic=false}) {
  let generation=0,active=false,finished=false,pump=0,timer=null,resolveWait=null;
  const wait=ms=>new Promise(resolve=>{resolveWait=resolve;timer=schedule(()=>{timer=null;resolveWait=null;resolve(true)},ms)});
  function cancel(){generation++;active=false;finished=false;pump=0;if(timer!==null)unschedule(timer);timer=null;resolveWait?.(false);resolveWait=null;update({phase:'idle',pump:0});}
  async function run(){if(active||finished)return false;active=true;const token=++generation;pump++;
   try{const started=begin&&(automatic||pump===3)?Promise.resolve().then(()=>token===generation?begin?.(()=>token===generation):null).then(value=>({value}),error=>({error})):null;update({phase:'pumping',pump});if(!await wait(650)||token!==generation)return false;
    if(pump<3&&!automatic)return true;
    while(automatic&&pump<3){pump++;update({phase:'pumping',pump});if(!await wait(650)||token!==generation)return false;}
    update({phase:'beckoning',pump:3});if(!await wait(automatic?0:1400)||token!==generation)return false;
    update({phase:'calling',pump:3});if(started){const result=await started;if(result.error)throw result.error;if(token!==generation)return false;await complete(()=>token===generation,wait,result.value);}else await complete(()=>token===generation,wait);finished=true;return token===generation;
   }finally{if(token===generation){active=false;update({phase:finished?'inflated':'paused',pump});}}
  }
  return {run,cancel,retry(){if(active)return Promise.resolve(false);pump=2;return run()},get active(){return active}};
 }
 globalThis.CafeDoorBalloon={create};
})();
