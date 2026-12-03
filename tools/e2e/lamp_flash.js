// v587: 持ち主「アプリを開いた時、相手の緑ランプが1秒ほど点く」。原因は setNet('open')（自分がつながった時）が相手を見ずに緑にしていたこと。
// ホストで: ①相手の合図が1時間前だけ → つながっても緑にならない ②相手の合図が無い → 緑にならない ③相手の合図が今 → 緑 ④70秒たつ → 見回りで消える
// ゲストで: ⑤相手（ホスト）の合図が無くても、つながれば緑（ゲストにはホストの合図が来ない作りなので今までどおり）
// ここでは ntfy.sh をふさいでいるので、つながった瞬間（Net.open＋setNet('open')）を1回の evaluate の中で起こして、その場でランプを読む。
// 使い方: bash tools/run_e2e.sh tools/e2e/lamp_flash.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'9');
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url(); if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')}); return r.abort();});
 await ctx.routeWebSocket(()=>true,ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); await pg.waitForTimeout(3500); return {pg,errs};}
const lamp=(pg,last,live,tick)=>pg.evaluate(([last,live,tick])=>{ window.__zgsPeerLast=last; window.__zgsPeerLive=live; const n=document.getElementById('net'); n.classList.remove('on','lost');
  __t.Net.open=true; if(tick) __t.peerPresenceTick(); else __t.setNet('open'); return n.classList.contains('on'); },[last,live,tick]);
(async()=>{const b=await chromium.launch();
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 const now=Date.now(); let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x),c?'OK':'NG'); if(!c) ok=false; };
 let r=await lamp(A.pg,now-3600e3,0,false); chk('① ホスト・相手は1時間前 → つながっても緑にならない',r===false,r);
 r=await lamp(A.pg,0,0,false); chk('② ホスト・相手の合図なし → 緑にならない',r===false,r);
 r=await lamp(A.pg,now-3600e3,Date.now(),false); chk('③ ホスト・相手の合図が今 → 緑',r===true,r);
 await A.pg.evaluate(()=>{ document.getElementById('net').classList.add('on'); });
 r=await A.pg.evaluate(()=>{ window.__zgsPeerLive=Date.now()-80000; window.__zgsPeerLast=0; __t.Net.open=true; __t.peerPresenceTick(); return document.getElementById('net').classList.contains('on'); });
 chk('④ 80秒合図なし → 見回りで消える',r===false,r);
 r=await lamp(B.pg,0,0,false); chk('⑤ ゲスト・合図なしでもつながれば緑（今までどおり）',r===true,r);
 const errs=A.errs.concat(B.errs); chk('エラーなし',!errs.length,errs);
 console.log(ok?'OK: 相手がいないのに緑が点かない':'NG'); await b.close(); process.exit(ok?0:1);})();
