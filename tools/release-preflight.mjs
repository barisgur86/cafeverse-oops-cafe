// Safe release gate: never print credentials or backend response bodies.
import {fileURLToPath} from 'node:url';
export function verifyReleaseHealth(value,{channel='testflight',pathname=''}={}){
 if(!value?.ready||value.schema!=='authoritative-economy-v1'||!['Sandbox','Production'].includes(value.environment))throw Error('Secure backend migration/Apple configuration not ready');
 if(value.serviceQueue!=='independent-pickup-v1')throw Error('Backend pickup queue policy is not deployed');
 if(value.cutover!=='server-backup-v1'||value.accountDeletion!==true||value.appleRevocation!==true)throw Error('Account migration/deletion/Apple revocation production gates are not ready');
 if(channel==='production'&&(value.environment!=='Production'||pathname.includes('stage')))throw Error('Production requires a reviewed Production backend, not an isolated stage');
 return value.environment;
}
export async function preflight(raw,{channel=process.env.CAFE_RELEASE_CHANNEL,fetcher=fetch}={}){
 if(!raw)throw Error('CAFE_GAME_SERVER_URL is required; secure backend not configured');
 const url=new URL(raw);if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw Error('Use an HTTPS backend origin');
 url.pathname=url.pathname.replace(/\/$/,'')+'/';
 const response=await fetcher(new URL('health',url),{signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error('Secure backend health request failed');
 return verifyReleaseHealth(await response.json(),{channel,pathname:url.pathname});
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const environment=await preflight(process.env.CAFE_GAME_SERVER_URL);
 console.log('Secure backend preflight passed ('+environment+'). Device/Apple sales gates still require manual signoff.');
}
