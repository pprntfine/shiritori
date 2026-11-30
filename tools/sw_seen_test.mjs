// v568: sw.js は通知を出したら1回だけ「届きました」（/seen）を送る。同じメッセージの2回目・設定が無い時は送らない。中身は送らない。
// 使い方: node tools/sw_seen_test.mjs [sw.js のパス]
import fs from 'fs'; import vm from 'vm';
const src=fs.readFileSync(process.argv[2]||new URL('../sw.js',import.meta.url),'utf8');
const store=new Map(); const shown=[]; const live=new Map(); const listeners={}; const calls=[];
const cache={ async match(k){ return store.has(k)?{text:async()=>store.get(k)}:undefined; }, async put(k,r){ store.set(k,await r.text()); }, async delete(k){ store.delete(k); } };
class Resp{ constructor(t){ this.t=String(t); } async text(){ return this.t; } }
const self={ addEventListener:(n,f)=>{ listeners[n]=f; }, registration:{ showNotification:async(t,o)=>{ shown.push(o); live.set(o.tag,o); }, getNotifications:async(f)=>[...live.values()].filter(o=>!f||!f.tag||o.tag===f.tag), scope:'https://zg.test/' }, clients:{ matchAll:async()=>[] }, skipWaiting(){} };
const fetch=async(u,o)=>{ calls.push({u:String(u),b:o&&o.body}); return {ok:true,json:async()=>({ok:true})}; };
const ctx={ self, caches:{ open:async()=>cache, keys:async()=>[] }, Response:Resp, indexedDB:undefined, URL, console, Date, setTimeout, clearTimeout, fetch };
vm.createContext(ctx); vm.runInContext(src,ctx);
async function push(text){ let p; listeners.push({data:{text:()=>text}, waitUntil:(x)=>{ p=x; }}); await p; }
let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x).slice(0,200),c?'OK':'NG'); if(!c) ok=false; };
const BODY='Q'.repeat(30)+'Z'.repeat(40);
await push('zgm:1:'+BODY); chk('設定（ps・bt）が無い時は送らない',calls.length===0,calls.length);
store.set('ps','https://zatsugaku-push.pprnt908.workers.dev'); store.set('bt','gskb-'+'e'.repeat(28));
live.clear(); store.delete('tg');
await push('zgm:2:'+BODY); const c1=calls[0]||{}; const j1=c1.b?JSON.parse(c1.b):{};
chk('通知を出したら /seen に1回（暗号文の末尾32文字だけ）',calls.length===1&&c1.u.endsWith('/seen')&&j1.k===BODY.slice(-32)&&j1.b==='gskb-'+'e'.repeat(28)&&!String(c1.b).includes(BODY)&&Math.abs(j1.a-Date.now())<5000,{n:calls.length,k:j1.k});
await push('zgm:3:'+BODY); chk('同じメッセージの2回目は送らない',calls.length===1,calls.length);
await push('zgm:4:!mk2abc9'); const j2=calls[1]?JSON.parse(calls[1].b):{}; chk('短いしるしの通知も送る（k=!…）',calls.length===2&&j2.k==='!mk2abc9',j2);
await push('zg-test'); chk('テスト通知では送らない',calls.length===2,calls.length);
store.set('ps','https://evil.example.com'); live.clear(); store.delete('tg');
await push('zgm:5:'+'R'.repeat(70)); chk('サーバーの形が違えば送らない',calls.length===2,calls.length);
console.log(ok?'OK: 届きましたの合図':'NG'); process.exit(ok?0:1);
