import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
const catalog=JSON.parse(fs.readFileSync(new URL('catalog.json',import.meta.url),'utf8'));let now=1000000;const store=new Map(),storage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
const engineContext={CafeTestCatalog:catalog,__CAFE_TEST_NODE__:true,structuredClone};vm.createContext(engineContext);vm.runInContext(fs.readFileSync(new URL('../offline-runtime.js',import.meta.url),'utf8'),engineContext);const engine=engineContext.CafeOfflineFactory(storage,()=>now);
const intervals=[];const board={admitted:0,tickets:[]},buttons=['action','call','grow','menu','decor','outfit'].map(act=>({dataset:{act}})),selectors=[{dataset:{select:'1'}},{dataset:{select:'takeaway'}}],frames=[];
const dummy=()=>({attributes:{},setAttribute(k,v){this.attributes[k]=v},hasAttribute(k){return k in this.attributes},classList:{toggle(){}},style:{},querySelector(){return null}});const element=dummy();Object.defineProperty(element,'innerHTML',{get(){return this.html||''},set(v){this.html=v;frames.push(v);const present=new Set([...v.matchAll(/<g data-person="([^"]+)"/g)].map(m=>'[data-person="'+m[1]+'"]'));for(const key of nodes.keys())if(key.startsWith('[data-person')&&!present.has(key))nodes.delete(key);for(const m of v.matchAll(/<g data-person="([^"]+)"([^>]+)>/g)){const person=nodes.get('[data-person="'+m[1]+'"]')||dummy();if(m[2].includes('data-world-person'))person.attributes['data-world-person']='true';nodes.set('[data-person="'+m[1]+'"]',person)}}});element.querySelectorAll=s=>s==='[data-act]'?buttons:s==='[data-select]'?selectors:[];const nodes=new Map();element.querySelector=s=>{if(s.startsWith('[data-person'))return nodes.get(s)||null;if(!nodes.has(s))nodes.set(s,dummy());return nodes.get(s)};
const ctx={renderDoor(){},waveDoor(){},clearTimeout,document:{createElement:()=>element,body:{append(){},classList:{toggle(){}}},querySelectorAll:()=>[]},matchMedia:()=>({matches:false}),Date:class extends Date{static now(){return now}},setTimeout:f=>{queueMicrotask(f)},setInterval(f){intervals.push(f)},crypto,state:engine.snapshot(),tab:'cafe',render(){},safe:String,recipes:catalog.FORMULAS.map((formula,i)=>({formula,icon:'🍓',name:'Recipe '+i,color:'#ed80b1'})),serviceBoard:()=>board,tableCount:()=>1,waitingCustomers:()=>ctx.CafeService.view(board,ctx.state,now).waiting,ticketReady:t=>t.items.every(i=>i.preparation&&i.readyAt<=now),availableRecipeIndices:()=>[0,7],saveBoard(){storage.setItem('board',JSON.stringify(board))},toast(){},navigateGame(){},netBusy:false,openTicketService(id,{deliver}){return deliver()}};
// Visual timers advance the engine clock; the 8s delivery / 12s registration network watchdogs use wall time and is cleared on success, so it cannot falsely advance recipe readiness.
ctx.setTimeout=(f,ms)=>[8000,12000].includes(ms)?setTimeout(f,ms):queueMicrotask(()=>{now+=ms;f()});ctx.transact=async(url,body)=>{const d=engine.handle(url,{request_id:crypto.randomUUID(),...body});if(d.status!==200)throw Error(d.error);ctx.state=d.state;return d};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/service-state.js',import.meta.url),'utf8'),ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/appearance.js',import.meta.url),'utf8'),ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/seating.js',import.meta.url),'utf8'),ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/door-balloons.js',import.meta.url),'utf8'),ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/door-balloon.js',import.meta.url),'utf8'),ctx);vm.runInContext(fs.readFileSync(new URL('../source/public/iso-cafe.js',import.meta.url),'utf8'),ctx);
const action=()=>buttons.find(b=>b.dataset.act==='action').onclick();const table=()=>board.tickets.find(t=>t.mode==='table');assert.equal(board.tickets.filter(t=>t.mode==='takeaway').length,1);await action();await action();assert.equal(ctx.state.served,0);now+=2200;ctx.render();assert.equal(table().items.length,4);assert.equal(ctx.CafeService.queue(board,ctx.state).admitted,4);const ids=ctx.CafeService.customers(table());assert.equal(new Set(ids).size,4);for(const id of ids)assert.ok(frames.at(-1).includes('data-person="'+id+'"'));assert.ok(!frames.at(-1).includes('data-world-person="true"'));
const preparing=action();await action();await preparing;assert.equal(table().items.filter(i=>i.preparation).length,4);assert.equal(ctx.state.served,0);assert.ok(500-ctx.state.coins>0);assert.ok(frames.some(h=>h.includes('İçecek hazırlanıyor')));assert.ok(frames.some(h=>h.includes('tepsiye bırakıyor')));
const serving=action();await action();await serving;assert.equal(ctx.state.served,4);assert.equal(board.tickets.filter(t=>t.mode==='table').length,0);assert.equal(board.tickets.filter(t=>t.mode==='takeaway').length,1);now+=2001;intervals[0]();assert.ok(frames.at(-1).includes('data-world-person="true"'));assert.equal(ctx.state.progression.xp,140);assert.equal(ctx.state.progression.level,2);const balance=ctx.state.coins;assert.equal(engine.snapshot().coins,balance);assert.ok(frames.some(h=>h.includes('Harika servis!')));now+=4301;intervals[0]();assert.ok(!frames.at(-1).includes('data-person='));
// Pickup now exists without calling table guests and immediately replenishes after delivery.
selectors[1].onclick();now+=2300;ctx.render();await action();await action();assert.equal(ctx.state.served,5);assert.equal(ctx.state.attracted,0);assert.equal(board.tickets.filter(t=>t.mode==='takeaway').length,1);assert.ok(board.tickets.filter(t=>t.mode==='takeaway').every(t=>t.items.every(i=>!i.preparation)));
console.log('PASS simulation: four guests, actual preparation route, double-tap batch once, one independent continuously replenished pickup and zero calls.');
ctx.tableCount=()=>3;ctx.navigateGame('cafe');ctx.render();
assert.ok(frames.at(-1).includes('data-scene-table="3"'));
assert.ok(frames.at(-1).includes('data-select="3"'));
ctx.tableCount=()=>4;ctx.render();
assert.ok(frames.at(-1).includes('data-scene-table="4"'));
assert.ok(frames.at(-1).includes('data-select="4"'));
console.log('PASS expanded cafe: third and fourth tables and selectors render after purchase.');

// Empty table: one call-to-action only; its primary button still opens the
// real call flow. Existing orders and takeaway retain their distinct actions.
board.tickets=[];board.departures=[];ctx.state.serviceOrders={};board.packageAdmissions=0;board.admitted=4+(ctx.state.attracted||0);ctx.waitingCustomers=()=>0;
ctx.render();
selectors[0].onclick();
const emptyTable=frames.at(-1);
assert.equal((emptyTable.match(/data-act="action"/g)||[]).length,1);
assert.equal((emptyTable.match(/data-act="call"/g)||[]).length,0);
assert.ok(emptyTable.includes('🎈 Masa misafiri çağır'));
await action();
assert.ok(frames.at(-1).includes('id="door-call"'));
assert.ok(frames.at(-1).includes('id="door-enter"'));for(let pump=0;pump<3;pump++)await nodes.get('#door-call').onclick();
ctx.navigateGame('cafe');ctx.render();selectors[1].onclick();
const emptyTakeaway=frames.at(-1);
assert.ok(emptyTakeaway.includes('Paket müşterisi geliyor')||emptyTakeaway.includes('Misafirler yerleşiyor')||emptyTakeaway.includes('Siparişi hazırla'),'independent package starts without calling Gel Gel');
assert.equal((emptyTakeaway.match(/data-act="call"/g)||[]).length,1,'active pickup offers a distinct door action');
board.tickets=[{id:'regression-table',mode:'table',table:1,enteredAt:now,items:[{recipe:0,preparation:null,readyAt:0}]}];
selectors[0].onclick();assert.ok(frames.at(-1).includes('Misafirler yerleşiyor'));now+=2200;ctx.render();
assert.ok(frames.at(-1).includes('Siparişi hazırla'));
assert.equal((frames.at(-1).match(/data-act="call"/g)||[]).length,1);
console.log('PASS call-button regression: empty table has one working call action; takeaway and occupied table retain distinct controls.');

const welcome=frames.find(h=>h.includes('sim-door-success'));
assert.ok(welcome,'completed call renders a status');assert.equal((welcome.match(/class="sim-door-count"/g)||[]).length,1);
assert.ok(welcome.includes('id="door-call"'),'completed calls retain a cooldown-aware button');assert.ok(welcome.includes('id="door-enter" class="iso-primary"'));
console.log('PASS welcome UI states: one customer count, passive completion status, enter-cafe primary action.');

// This final artwork fixture replaces the board by hand, so discard its prior server queue snapshot.
delete ctx.state.tableQueue;ctx.state.serviceOrders={};ctx.connected=false;board.packageAdmissions=0;board.admitted=4+(ctx.state.attracted||0);board.departures=[];const tableTicket={id:'pair-visible',mode:'table',table:1,enteredAt:now,items:[{recipe:0},{recipe:0}]};board.tickets=[tableTicket];ctx.render();assert.equal((frames.at(-1).match(/data-world-person="true"/g)||[]).length,2);now+=1100;intervals.at(-1)();for(const id of ctx.CafeService.customers(tableTicket)){const e=nodes.get('[data-person="'+id+'"]');assert.ok(e.attributes.transform);assert.ok(!e.attributes.transform.includes('NaN'));}now+=1100;intervals.at(-1)();assert.equal((frames.at(-1).match(/data-person="pair-visible:/g)||[]).length,2);assert.ok(!frames.at(-1).includes('data-world-person="true"'));const pack={id:'pack-route',mode:'takeaway',table:null,items:[{recipe:0}]};assert.deepEqual(Array.from(ctx.CafeService.destination(pack,[[1,2]])),[1050,350]);assert.deepEqual(Array.from(ctx.CafeService.destination(tableTicket,[[705,375]])),[705,375]);
console.log('PASS customer scene: unique identities persist while walking, seated and leaving; world-layer motion and dedicated package destination.');
assert.deepEqual(Array.from(ctx.CafeService.deliveryPoint(pack,[[705,375],[1015,450]])),[960,300]);assert.deepEqual(Array.from(ctx.CafeService.deliveryPoint(tableTicket,[[705,375]])),[575,445]);

const pairFrame=frames.at(-1);assert.ok(pairFrame.indexOf('href="/assets/sim-table.png"')<pairFrame.indexOf('data-person="pair-visible:0"'),'table artwork must not cover seated customer faces');
console.log('PASS customer layer regression: rear-seat characters render above the supplied chair artwork; DOM harness clears removed people on every paint.');

// Package counts remain visible when a table is selected, using the same model.
ctx.tableCount=()=>3;board.departures=[];board.packageAdmissions=0;board.admitted=4+(ctx.state.attracted||0);ctx.state.serviceOrders={};
board.tickets=[{id:'counter-two',mode:'table',table:1,items:[{recipe:0},{recipe:0}]},{id:'counter-three',mode:'table',table:2,items:[{recipe:0},{recipe:0},{recipe:0}]},{id:'counter-pack',mode:'takeaway',table:null,items:[{recipe:0}]}];
selectors[0].onclick();ctx.render();assert.ok(frames.at(-1).includes('5/12 koltuk dolu · 2/3 masa dolu'));assert.ok(frames.at(-1).includes('Paket · 1 aktif, 0 hazır'));assert.ok(frames.at(-1).includes('data-takeaway-count>1 aktif sipariş'));
const counterPack=board.tickets[2];counterPack.items[0].preparation='counter-ready';counterPack.items[0].readyAt=now;ctx.render();assert.ok(frames.at(-1).includes('Paket · 1 aktif, 1 hazır'));selectors[1].onclick();assert.ok(frames.at(-1).includes('Bekleyen: 0 · Hazırlanan: 0 · Teslimata hazır: 1'));ctx.state.serviceOrders['counter-pack']={status:'served'};ctx.render();assert.ok(frames.at(-1).includes('Paket · 0 aktif, 0 hazır'));assert.ok(frames.at(-1).includes('5/12 koltuk dolu · 2/3 masa dolu'));
console.log('PASS takeaway UI: live tab badge on table selection, shared top-card/detail totals, 5/12 seats and 2/3 tables preserved after delivery.');
assert.ok(frames.at(-1).includes('data-table-occupancy="1"'));assert.ok(frames.at(-1).includes('Masa 1 · 2/4'));assert.ok(frames.at(-1).includes('Masa 2 · 3/4'));assert.ok(frames.at(-1).includes('Masa 3 · 0/4'));assert.ok(frames.at(-1).includes('>Masa 1 <small>2/4</small>'));assert.ok(frames.at(-1).includes('>Masa 2 <small>3/4</small>'));assert.ok(frames.at(-1).includes('>Masa 3 <small>0/4</small>'));
console.log('PASS table occupancy: live scene and all table selectors expose actual 2/4, 3/4, 0/4 guest counts, independent of selected package tab.');
