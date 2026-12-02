/* Visual-only floor navigation. No timers, account data, rewards or order writes. */
(() => {
 const cache=new Map(),epsilon=1e-5;
 const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
 const inside=(p,r)=>p[0]>r.left&&p[0]<r.right&&p[1]>r.top&&p[1]<r.bottom;
 function intersects(a,b,r){
  let lo=0,hi=1;
  for(const [axis,min,max] of [[0,r.left+epsilon,r.right-epsilon],[1,r.top+epsilon,r.bottom-epsilon]]){
   const delta=b[axis]-a[axis];if(Math.abs(delta)<epsilon){if(a[axis]<min||a[axis]>max)return false;continue;}
   const u=(min-a[axis])/delta,v=(max-a[axis])/delta;lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));if(lo>hi)return false;
  }
  return hi>=0&&lo<=1&&hi-lo>epsilon;
 }
 function obstacles(locations){return locations.map(([x,y],i)=>({id:i+1,left:x-112,right:x+112,top:y-50,bottom:y+58}));}
 function dock(p,blocks){
  let point=[...p];
  for(let n=0;n<blocks.length;n++){const r=blocks.find(r=>inside(point,r));if(!r)break;const candidates=[[r.left-2,point[1]],[r.right+2,point[1]],[point[0],r.top-2],[point[0],r.bottom+2]];candidates.sort((a,b)=>distance(point,a)-distance(point,b));point=candidates.find(q=>!blocks.some(b=>inside(q,b)))||candidates[0];}
  return point;
 }
 function route(from,to,blocks=[]){
  if(![from,to].every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))throw Error('Invalid visual route point');
  const key=JSON.stringify([from,to,blocks]);if(cache.has(key))return cache.get(key);
  const start=dock(from,blocks),end=dock(to,blocks),nodes=[start,end,...blocks.flatMap(r=>[[r.left-2,r.top-2],[r.right+2,r.top-2],[r.right+2,r.bottom+2],[r.left-2,r.bottom+2]])].filter((p,i)=>i<2||!blocks.some(r=>inside(p,r)));
  const costs=nodes.map(()=>Infinity),previous=nodes.map(()=>-1),used=new Set();costs[0]=0;
  for(let step=0;step<nodes.length;step++){
   let at=-1;for(let i=0;i<nodes.length;i++)if(!used.has(i)&&(at<0||costs[i]<costs[at]))at=i;
   if(at<0||!Number.isFinite(costs[at])||at===1)break;used.add(at);
   for(let i=0;i<nodes.length;i++){if(i===at||used.has(i)||blocks.some(r=>intersects(nodes[at],nodes[i],r)))continue;const next=costs[at]+distance(nodes[at],nodes[i]);if(next<costs[i]){costs[i]=next;previous[i]=at;}}
  }
  // Fail closed visually: never draw a direct line through furniture on failure.
  let path=[];if(Number.isFinite(costs[1])){for(let at=1;at>=0;at=previous[at]){path.unshift(nodes[at]);if(at===0)break;}path=[from,...path,to];}else path=[from];
  const points=path.filter((p,i)=>i===0||distance(p,path[i-1])>epsilon).map(p=>Object.freeze([...p]));if(points.length===1&&distance(from,to)<epsilon)points[0]=Object.freeze([...to]);
  const cumulative=[0];for(let i=1;i<points.length;i++)cumulative.push(cumulative[i-1]+distance(points[i-1],points[i]));
  const result=Object.freeze({points:Object.freeze(points),cumulative:Object.freeze(cumulative),length:cumulative.at(-1),reachable:Number.isFinite(costs[1])});if(cache.size>=128)cache.delete(cache.keys().next().value);cache.set(key,result);return result;
 }
 function point(route,progress){const q=Math.max(0,Math.min(1,Number(progress)||0)),target=q*route.length;if(!route.length)return [...route.points[0]];for(let i=1;i<route.points.length;i++)if(target<=route.cumulative[i]){const t=(target-route.cumulative[i-1])/(route.cumulative[i]-route.cumulative[i-1]);return route.points[i-1].map((v,k)=>v+(route.points[i][k]-v)*t);}return [...route.points.at(-1)];}
 globalThis.CafeNavigation=Object.freeze({route,point,obstacles,intersects});
})();
