import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {gameEngine} from '../source/server/secure/engine.mjs';
import {bootScene} from '../tools/perf-scene.mjs';
let now=1000000;const e=gameEngine('table-call-regression',undefined,()=>now);
const post=(path,body={})=>e.handle(path,{request_id:crypto.randomUUID().slice(0,-1)+'1',...body});
const firstID=crypto.randomUUID().slice(0,-1)+'1',first=post('/api/calls/start',{group:true,request_id:firstID});
assert.equal(first.status,200);assert.equal(first.group.count,4);assert.equal(first.state.attracted,4);assert.equal(first.state.nextCall,now+2600);
assert.equal(post('/api/calls/start',{group:true,request_id:firstID}).state.attracted,4);
assert.equal(post('/api/calls/start',{group:true}).status,409);
const scene=bootScene();const b={admitted:0,tickets:[]};
assert.equal(scene.ctx.CafeService.queue(b,first.state,now).count,4); // Original guests only; group still walking.
assert.equal(scene.ctx.CafeService.queue(b,first.state,now+2600).count,8);
const early=post('/api/service-orders/open',{order:{id:crypto.randomUUID(),mode:'table',table:1,guestCount:4,items:Array.from({length:4},()=>({recipe:0}))}});assert.equal(early.status,200);
// All original guests are now seated, but the new group is still on its way.
assert.equal(post('/api/service-orders/open',{order:{id:crypto.randomUUID(),mode:'table',table:1,guestCount:4,items:Array.from({length:4},()=>({recipe:0}))}}).status,409);
now+=30000;assert.equal(post('/api/calls/start',{group:true}).status,200);now+=30000;assert.equal(post('/api/calls/start',{group:true}).status,200);now+=30000;
const full=post('/api/calls/start',{group:true});assert.equal(full.status,409);assert.match(full.error,/Kuyruk dolu/);
const occupied=Object.values(e.snapshot().serviceOrders)[0];assert.equal(post('/api/service-orders/leave',{order_id:occupied.id}).status,200);
assert.equal(post('/api/service-orders/open',{order:{id:crypto.randomUUID(),mode:'table',table:1,guestCount:4,items:Array.from({length:4},()=>({recipe:0}))}}).status,200);
assert.equal(post('/api/calls/start',{group:true}).status,200); // Four queue places freed, prior group needn't leave.
const save=e.exportSave(),restored=gameEngine('table-call-regression',save,()=>now);assert.equal(restored.snapshot().attracted,16);assert.equal(restored.snapshot().coins,first.state.coins);
console.log('PASS called groups: one request creates four new table guests, arrival-based release, idempotent replay, full entrance queue, reload and unchanged wallet.');
const flush=async()=>{for(let i=0;i<80;i++)await Promise.resolve()};
for(const exit of [false,true]){const h=bootScene();h.ctx.crypto=crypto;let calls=0;h.ctx.transact=async(path,body)=>{assert.equal(path,'/api/calls/start');assert.equal(body.group,true);calls++;const t=h.ctx.Date.now();const group={id:crypto.randomUUID(),count:4,started:t,arrivesAt:t+2600};h.ctx.state.attracted+=4;h.ctx.state.nextCall=t+30000;h.ctx.state.tableArrivals=[group];return {group,state:{now:t}};};h.ctx.navigateGame('door');for(let n=0;n<2;n++){const button=h.document.querySelector('#door-call'),pump=button.onclick();for(let i=0;i<10;i++)await button.onclick();h.advance(650);await flush();await pump;assert.equal(calls,0);}const button=h.document.querySelector('#door-call'),task=button.onclick();for(let i=0;i<10;i++)await button.onclick();await flush();assert.equal(calls,1);h.ctx.render();assert.equal(h.document.querySelectorAll('[data-table-group]').length,1);assert.equal(h.ctx.CafeService.queue(h.board,h.ctx.state,h.ctx.Date.now()).count,0);if(exit)h.ctx.navigateGame('menu');for(let i=0;i<8;i++){h.advance(650);await flush()}await task;assert.equal(calls,1);assert.equal(h.ctx.CafeService.queue(h.board,h.ctx.state,h.ctx.Date.now()).count,4);if(!exit){assert.equal(h.document.querySelector('#door-call').disabled,false);h.advance(1);await flush();assert.equal(h.document.querySelector('#door-call').disabled,false);for(let n=0;n<3;n++){const next=h.document.querySelector('#door-call').onclick();await flush();for(let i=0;i<(n===2?8:1);i++){h.advance(650);await flush()}await next;}assert.equal(calls,2);assert.equal(h.ctx.CafeService.queue(h.board,h.ctx.state,h.ctx.Date.now()).count,8);}
console.log('PASS real door handler: three-press inflation; first two presses create no group, double-tap guard, visible walking group, waiting behind occupied tables, next call independent of seating, exit='+exit);}

{const h=bootScene();h.ctx.state.attracted=20;h.ctx.navigateGame('door');assert.equal(h.document.querySelector('#door-call').textContent,'Masa kuyruğu dolu');assert.equal(h.document.querySelector('#door-call').disabled,true);h.board.admitted+=4;h.advance(1000);await flush();assert.equal(h.document.querySelector('#door-call').disabled,false);console.log('PASS full entrance label and automatic re-enable after queue capacity opens, without a screen change.');}

{const saved=e.exportSave();saved.nextCall=0;saved.attracted=0;saved.serviceAdmitted=4;saved.tableAdmitted=4;saved.tableArrivals=[];saved.serviceOrders={};e.importSave(saved);const three=post('/api/calls/start',{group:true,request_id:crypto.randomUUID().slice(0,-1)+'0'});assert.equal(three.group.count,3);now+=30000;const four=post('/api/calls/start',{group:true});assert.equal(four.group.count,4);now+=3000;const h=bootScene();const queue=h.ctx.CafeService.queue({admitted:4,tickets:[]},four.state,now);assert.deepEqual([...queue.groups],[3,4]);const vm=await import('node:vm');const fs=await import('node:fs');vm.runInContext(fs.readFileSync('source/public/seating.js','utf8'),h.ctx);const plan=h.ctx.CafeSeating.plan({board:{admitted:4,sequence:0,tickets:[]},tables:3,waiting:7,groups:queue.groups,recipes:[0],now,id:()=>crypto.randomUUID()});assert.deepEqual(Array.from(plan.tickets,t=>t.items.length),[3,4]);console.log('PASS three- and four-person parties remain intact while seating; separate groups are never merged into a four plus three split.');}
