import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';import crypto from 'node:crypto';
const source=fs.readFileSync(new URL('../source/public/coin-gifts.js',import.meta.url),'utf8');
const elements=new Map();const root={html:'',set innerHTML(value){this.html=value;elements.clear();for(const m of value.matchAll(/id="([^"]+)"/g))elements.set(m[1],{onclick:null,oninput:null,value:''});},get innerHTML(){return this.html;}};
let posts=0,ledger=[];const ctx={CafeServerEnabled:true,CafeFeatures:{coinGifts:true},CafeI18n:{language:'tr'},state:{giftableCoins:100,cafeCode:'AAAAAAAAAA'},tab:'players',crypto,navigator:{clipboard:{writeText:async()=>{}}},safe:String,toast(){},$:id=>id==='left'?root:elements.get(id),renderPlayers(){},render(){vm.runInContext('renderPlayers()',ctx)},hydrate(s){Object.assign(ctx.state,s)},api:async(path,body)=>{if(body){posts++;ledger=[{id:body.request_id,direction:'outgoing',amount:25,code:body.code}];ctx.state.giftableCoins=75;throw Error('response lost after commit')}return {state:{giftableCoins:75},gifts:ledger}}};
vm.createContext(ctx);vm.runInContext(source,ctx);
vm.runInContext("coinGiftDraft={code:'BBBBBBBBBB',amount:'25'};coinGiftTarget={code:'BBBBBBBBBB',name:'Friend'};coinGiftConfirm=true;renderPlayers()",ctx);
assert.match(root.html,/id="gift-confirm" >Onayla ve gönder/);assert.match(root.html,/id="gift-amount"[^>]+disabled/);
const send=vm.runInContext('sendCoinGift',ctx);await Promise.all([send(),send()]);assert.equal(posts,1);assert.match(root.html,/25 coin gönderildi/);assert.equal(vm.runInContext('coinGiftAttempt',ctx),null);assert.equal(vm.runInContext('coinGiftConfirm',ctx),false);assert.match(root.html,/75 coin/);
ctx.CafeFeatures.coinGifts=false;ctx.render();assert.doesNotMatch(root.html,/id="gift-send"/);assert.match(root.html,/açık değil/);
ctx.CafeFeatures.coinGifts=true;ctx.CafeI18n.language='en';ctx.render();assert.match(root.html,/Send coins/);assert.match(root.html,/Available to send/);
console.log('PASS coin gift client: explicit recipient/amount confirmation, frozen review fields, double click once, lost committed response recovered from own history, disabled feature hidden, English labels.');
// An uncertain transfer survives process restart with the original key; switching accounts cannot inherit it.
const durable=new Map(),pendingId=crypto.randomUUID();ctx.localStorage={getItem:k=>durable.get(k)||null,setItem:(k,v)=>durable.set(k,v),removeItem:k=>durable.delete(k)};durable.set('cafeverse.pending-gift:AAAAAAAAAA',JSON.stringify({id:pendingId,code:'BBBBBBBBBB',amount:100,name:'Friend'}));ctx.state={cafeCode:'AAAAAAAAAA',coins:5473,giftableCoins:382};vm.runInContext('coinGiftAccount=null;giftAccount();renderPlayers()',ctx);assert.equal(vm.runInContext('coinGiftAttempt',ctx),pendingId);assert.match(root.html,/5,473/);assert.match(root.html,/382/);assert.equal(vm.runInContext('coinGiftDraft.amount',ctx),'100');ctx.state.cafeCode='CCCCCCCCCC';vm.runInContext('giftAccount()',ctx);assert.equal(vm.runInContext('coinGiftAttempt',ctx),null);assert.ok(durable.has('cafeverse.pending-gift:AAAAAAAAAA'));ctx.state.cafeCode='AAAAAAAAAA';vm.runInContext('giftAccount()',ctx);assert.equal(vm.runInContext('coinGiftAttempt',ctx),pendingId);ledger=[{id:pendingId,direction:'outgoing',amount:100}];const postsBefore=posts;await send();assert.equal(posts,postsBefore);assert.equal(durable.has('cafeverse.pending-gift:AAAAAAAAAA'),false);console.log('PASS gift restart/account isolation: original UUID restored, both balances shown, committed transfer recovered without another POST.');

// Self-transfer is rejected without a network request; correcting the code clears
// the old error and recipient, without mutating either wallet.
ctx.state={cafeCode:'AAAAAAAAAA',coins:5473,giftableCoins:382};ctx.CafeI18n.language='tr';
vm.runInContext("giftAccount();coinGiftBusy=false;coinGiftDraft={code:'AAAAAAAAAA',amount:'100'};coinGiftTarget=null;renderPlayers()",ctx);
const beforeSelfPosts=posts;await vm.runInContext('findCoinGiftCafe()',ctx);
assert.equal(posts,beforeSelfPosts);assert.match(root.html,/Kendine coin gönderemezsin/);
elements.get('gift-code').oninput({target:{value:'BBBBBBBBBB'}});
assert.equal(vm.runInContext('coinGiftNotice',ctx),'');assert.equal(elements.get('gift-status').textContent,'');
assert.equal(vm.runInContext('coinGiftTarget',ctx),null);assert.equal(elements.get('gift-send').disabled,true);assert.equal(ctx.state.coins,5473);assert.equal(ctx.state.giftableCoins,382);
console.log('PASS gift correction: self code blocked locally, corrected input clears stale error/recipient, send remains disabled and wallet unchanged.');
ctx.render();assert.match(root.html,/<details class="gift-rules"><summary>/);assert.match(root.html,/Which coins can I send\?|Hangi coinleri gönderebilirim\?/);assert.match(root.html,/<p id="gift-status" role="status" aria-live="polite">/);
console.log('PASS gift layout: sendable-coin rules remain accessible in a disclosure and result has a dedicated live status.');
