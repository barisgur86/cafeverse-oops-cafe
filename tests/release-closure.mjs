import assert from 'node:assert/strict';import {preflight,verifyReleaseHealth} from '../tools/release-preflight.mjs';
const ready={ready:true,schema:'authoritative-economy-v1',environment:'Sandbox',serviceQueue:'independent-pickup-v1',cutover:'server-backup-v1',accountDeletion:true,appleRevocation:true};
assert.equal(verifyReleaseHealth(ready),'Sandbox');
for(const [key,value] of [['ready',false],['schema','old'],['environment','Unknown'],['serviceQueue','shared'],['cutover',null],['accountDeletion',false],['appleRevocation',false]])assert.throws(()=>verifyReleaseHealth({...ready,[key]:value}),key);
assert.throws(()=>verifyReleaseHealth(ready,{channel:'production',pathname:'/prod/'}));assert.throws(()=>verifyReleaseHealth({...ready,environment:'Production'},{channel:'production',pathname:'/cafe-secure-stage/'}));assert.equal(verifyReleaseHealth({...ready,environment:'Production'},{channel:'production',pathname:'/prod/'}),'Production');
for(const url of [undefined,'http://test.invalid','https://user:secret@test.invalid','https://test.invalid?secret=1','https://test.invalid#key'])await assert.rejects(preflight(url,{fetcher:()=>{throw Error('must not call network')}}));
await assert.rejects(preflight('https://test.invalid',{fetcher:async()=>({ok:false,json:async()=>ready})}),/health request failed/);
let calls=0;assert.equal(await preflight('https://test.invalid/game',{fetcher:async(url,{signal})=>{calls++;assert.equal(url.pathname,'/game/health');assert.ok(signal);return {ok:true,json:async()=>ready}}}),'Sandbox');assert.equal(calls,1);
console.log('PASS release closure: health failures, missing Apple revocation, stage/production separation and unsafe URLs fail closed; no player writes.');
