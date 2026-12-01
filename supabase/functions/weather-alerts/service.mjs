import {collect,sortAlerts} from './core.mjs';
export const TTL=5*60000,STALE=15*60000;
export function createHandler({keys,fetcher=fetch,now=Date.now}){
  let cache=null,pending=null;const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey, content-type','Access-Control-Allow-Methods':'GET, OPTIONS'};
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
  return async req=>{if(req.method==='OPTIONS')return new Response('ok',{headers:cors});if(!keys.has(req.headers.get('apikey')||''))return json({error:'Unauthorized'},401);if(req.method!=='GET')return json({error:'Method not allowed'},405);if(new URL(req.url).search)return json({error:'Only Jelgava is supported'},400);
    const time=now();if(cache&&time-Date.parse(cache.fetchedAt)<TTL)return json({...cache,alerts:sortAlerts(cache.alerts,time)});
    try{if(!pending)pending=collect(fetcher,time).then(data=>(cache=data,data)).finally(()=>{pending=null});return json(await pending)}catch{if(cache&&time-Date.parse(cache.fetchedAt)<STALE&&sortAlerts(cache.alerts,time).length)return json({...cache,stale:true,alerts:sortAlerts(cache.alerts,time)});return json({error:'Brīdinājumus pašlaik nevar pārbaudīt.'},503)}
  };
}
