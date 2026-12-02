// Offline setup helper. No Apple call, key upload or account change.
import crypto from 'node:crypto';import fs from 'node:fs';import {fileURLToPath} from 'node:url';
export function createAppleAuthSecret({privateKey,teamID,keyID,clientID='com.cafeverse.oopscafe',now=Math.floor(Date.now()/1000),lifetime=86400*30}){
 if(!/^[A-Z0-9]{10}$/.test(teamID||'')||!/^[A-Z0-9]{10}$/.test(keyID||''))throw Error('Valid Apple Team ID and Sign in with Apple Key ID required');
 if(clientID!=='com.cafeverse.oopscafe')throw Error('Client ID must match the native Cafeverse bundle');
 if(!Number.isSafeInteger(now)||now<0||!Number.isSafeInteger(lifetime)||lifetime<60||lifetime>86400*180)throw Error('Invalid Apple client secret lifetime');
 const key=crypto.createPrivateKey(privateKey);if(key.asymmetricKeyType!=='ec'||key.asymmetricKeyDetails?.namedCurve!=='prime256v1')throw Error('Sign in with Apple P-256 private key required');
 const encode=v=>Buffer.from(JSON.stringify(v)).toString('base64url'),payload={iss:teamID,iat:now,exp:now+lifetime,aud:'https://appleid.apple.com',sub:clientID},input=encode({alg:'ES256',kid:keyID})+'.'+encode(payload);
 return {token:input+'.'+crypto.sign('sha256',Buffer.from(input),{key,dsaEncoding:'ieee-p1363'}).toString('base64url'),expiresAt:payload.exp};
}
export function writeAppleAuthSecret(file,secret){fs.writeFileSync(file,'APPLE_AUTH_CLIENT_SECRET='+secret.token+'\n',{mode:0o600,flag:'wx'});}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 try{const [keyFile,teamID,keyID,outFile]=process.argv.slice(2);if(!keyFile||!outFile)throw Error('Missing arguments');const secret=createAppleAuthSecret({privateKey:fs.readFileSync(keyFile),teamID,keyID});writeAppleAuthSecret(outFile,secret);console.log('Client secret written to a new owner-only file. Expires '+new Date(secret.expiresAt*1000).toISOString()+'. Configure only the managed server secret; never commit or paste into chat.');}
 catch{console.error('Apple client secret setup failed. Check the Sign in with Apple P-256 key, IDs and a new output filename. No secret is printed.');process.exitCode=1;}
}
