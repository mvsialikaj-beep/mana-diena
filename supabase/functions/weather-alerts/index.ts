import {createHandler} from './service.mjs';
const keys=new Set(['sb_publishable_oOgXhYn7jER-6jOFmQsmgg_JG8o9A0X']);
try{for(const key of Object.values(JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')||'{}')))if(typeof key==='string')keys.add(key)}catch{}
Deno.serve(createHandler({keys}));
