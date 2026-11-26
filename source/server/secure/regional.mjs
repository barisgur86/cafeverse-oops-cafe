// Keep database-heavy requests beside the project's existing Sydney database.
// The destination comes only from server configuration, never from client input.
export async function forwardToDatabaseRegion(req,{region,base,fetcher=fetch,targetRegion='ap-southeast-2'}={}){
 if(!region||region===targetRegion||req.headers.get('x-cafe-region-hop')==='1')return null;
 const incoming=new URL(req.url),path=incoming.pathname.replace(/^\/(?:functions\/v1\/)?cafe-secure-stage(?=\/|$)/,'')||'/';
 if(!path.startsWith('/api/')&&path!=='/health')return null;
 const origin=new URL(base);if(origin.protocol!=='https:'||!origin.hostname.endsWith('.supabase.co')||origin.username||origin.password)throw Error('Invalid regional destination');
 const target=new URL('/functions/v1/cafe-secure-stage'+path,origin);target.search=incoming.search;
 const headers=new Headers(req.headers);for(const name of ['host','connection','content-length'])headers.delete(name);
 headers.set('x-region',targetRegion);headers.set('x-cafe-region-hop','1');
 const body=['GET','HEAD'].includes(req.method)?undefined:await req.arrayBuffer();
 if(body&&body.byteLength>65000)return Response.json({error:'İstek fazla büyük.'},{status:413});
 try{
  const response=await fetcher(target,{method:req.method,headers,body,redirect:'error',signal:AbortSignal.timeout(16000)});
  const result=new Response(response.body,{status:response.status,headers:response.headers});result.headers.set('x-cafe-database-region',response.headers.get('x-sb-edge-region')||targetRegion);return result;
 }catch{return Response.json({error:'Sunucu yanıtı gecikti. Siparişin durumunu kontrol et.'},{status:503});}
}
