const reply=(data,status=200,cache='no-store')=>Response.json(data,{status,headers:{'Cache-Control':cache}});
export async function onRequestGet({request,env,waitUntil}) {
 const u=new URL(request.url), kid=(u.searchParams.get('kid')||'').slice(0,100), before=Number(u.searchParams.get('before')||0);
 if(!Number.isSafeInteger(before)||before<0)return reply({error:'Invalid cursor'},400);
 const key=new URL('/api/wishes',u.origin);if(kid)key.searchParams.set('kid',kid);if(before)key.searchParams.set('before',String(before));
 const cacheKey=new Request(key.toString());const cache=caches.default;const hit=await cache.match(cacheKey);if(hit)return hit;
 const conditions=[],args=[];if(kid){conditions.push('kid = ?');args.push(kid)}if(before){conditions.push('id < ?');args.push(before)}
 const rows=await env.DB.prepare('SELECT id,kid,text,sender FROM wishes'+(conditions.length?' WHERE '+conditions.join(' AND '):'')+' ORDER BY id DESC LIMIT 31').bind(...args).all();
 const cards=rows.results.slice(0,30),next=rows.results.length>30?cards[29].id:null;
 const response=reply({cards,next},200,'public, max-age=300');waitUntil(cache.put(cacheKey,response.clone()).catch(()=>{}));return response;
}
export async function onRequestPost({request,env}) {
 if(request.headers.get('Origin') && request.headers.get('Origin')!==new URL(request.url).origin)return reply({error:'Forbidden'},403);
 let d;try{d=await request.json()}catch{return reply({error:'Invalid JSON'},400)}
 const {kid,text,sender}=Object.fromEntries(['kid','text','sender'].map(k=>[k,typeof d?.[k]==='string'?d[k].trim():'']));
 if(!kid||kid.length>100||!text||text.length>300||!sender||sender.length>40)return reply({error:'Invalid fields'},400);
 const row=await env.DB.prepare('INSERT INTO wishes(kid,text,sender) VALUES(?,?,?) RETURNING id,kid,text,sender').bind(kid,text,sender).first();return reply(row,201);
}
