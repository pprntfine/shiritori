// v568: 相手のスマホから「通知が届きました」（/seen）が返ってくるかで、アプリが消えていないかをホストに知らせる。
// ① 合図が返る → 「通知が届きました」 ② 3分たっても返らず、相手が開いた形跡も無い → お知らせ・⚠ ③ その後に相手が開いた → 元に戻る
// ④ 合図が一度も返ってきたことが無い相手（古い版）には何も出さない ⑤ 画面は sw.js のために ps・bt を cache に置く
// 使い方: bash tools/run_e2e.sh tools/e2e/peer_seen.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'d');const PS='https://zatsugaku-push.pprnt908.workers.dev';
let SEEN=[]; const pushed=[];
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); }
   window.__vis='visible'; Object.defineProperty(document,'visibilityState',{get:()=>window.__vis,configurable:true}); Object.defineProperty(document,'hidden',{get:()=>window.__vis!=='visible',configurable:true}); },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(u===PS+'/push'){ if(host){ try{ const j=JSON.parse(r.request().postData()||'{}'); if(/^zgm:/.test(j.msg||'')) pushed.push(String(j.msg).replace(/^zgm:\d+:/,'')); }catch(e){} } return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'}); }
  if(u.startsWith(PS+'/seen')) return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,seen:SEEN})});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,ctx,errs};}
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 for(const d of [A,B]) await d.pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
 await B.pg.evaluate(()=>{ __t.show('lobby'); window.__vis='hidden'; document.dispatchEvent(new Event('visibilitychange')); });
 await A.pg.waitForTimeout(3000);
 const send=async(t)=>{ const n=pushed.length; await A.pg.fill('#in-chat',t); await A.pg.click('#btn-chat-send'); for(let i=0;i<40&&pushed.length===n;i++) await A.pg.waitForTimeout(250); await A.pg.waitForTimeout(500); return pushed[pushed.length-1]||''; };
 const line=()=>A.pg.evaluate(()=>{ __t.plogRender(); return Array.from(document.querySelectorAll('#mem-box .zl-pp')).map(e=>e.textContent).join(' / '); });
 const toasts=()=>A.pg.evaluate(()=>Array.from(document.querySelectorAll('.toast,#toast,[class*=toast]')).map(x=>x.textContent).join('|'));
 await A.pg.evaluate(()=>{ const br=document.querySelector('.brand'); for(let i=0;i<5;i++) br.click(); }); await A.pg.waitForTimeout(800);
 // ④ 合図がまだ一度も無い
 const p1=await send('1通目'); await A.pg.evaluate(()=>__t.seenPoll()); await A.pg.waitForTimeout(500);
 const l0=await line(); const w0=await A.pg.evaluate(()=>localStorage.getItem('zg_seen_wait'));
 // ① 合図が返る
 const k1=p1.length>=40?p1.slice(-32):p1; SEEN=[{k:k1,a:Date.now()-2000,s:Date.now()}];
 await A.pg.evaluate(()=>__t.seenPoll()); await A.pg.waitForTimeout(500); const l1=await line(); const st1=await A.pg.evaluate(()=>__t.seenState());
 // ② 次の通知の合図が返らない（4分前に送ったことにする）・相手が開いた形跡なし
 await send('2通目');
 await A.pg.evaluate(()=>{ const l=JSON.parse(localStorage.getItem('zg_seen_wait')); l[0].t=Date.now()-300000; l[l.length-1].t=Date.now()-240000; localStorage.setItem('zg_seen_wait',JSON.stringify(l)); localStorage.setItem('zg_seen_cap',String(Date.now()-600000)); window.__zgsPeerLast=0; window.__zgsPeerLive=0; });
 await A.pg.evaluate(()=>__t.seenPoll()); await A.pg.waitForTimeout(800); const st2=await A.pg.evaluate(()=>__t.seenState()); const l2=await line(); const t2=await toasts();
 // ③ 相手が開いた
 await A.pg.evaluate(()=>{ window.__zgsPeerLast=Date.now(); }); const st3=await A.pg.evaluate(()=>__t.seenState());
 // ⑤ B の cache
 const cb=await B.pg.evaluate(async()=>{ const c=await caches.open('zg-count'); const a=await c.match('ps'), t=await c.match('bt'); return {ps:a?await a.text():'',bt:t?await t.text():''}; });
 const gw=await B.pg.evaluate(()=>localStorage.getItem('zg_seen_wait'));
 console.log('④',JSON.stringify(l0),'wait',(w0||'').slice(0,80)); console.log('①',JSON.stringify(st1),l1); console.log('②',JSON.stringify(st2),l2,'|',t2.slice(0,100)); console.log('③',JSON.stringify(st3)); console.log('⑤',JSON.stringify(cb),'guest wait',gw,'errors',JSON.stringify(A.errs.concat(B.errs)).slice(0,300));
 const ok=l0.indexOf('届きました')<0&&l0.indexOf('合図')<0&&/"k"/.test(w0||'')&&st1&&st1.ok===1&&/通知が届きました/.test(l1)&&st2&&st2.ok===0&&/合図が返ってきません/.test(l2)&&/合図が返ってきません/.test(t2)&&st3&&st3.ok===1&&cb.ps===PS&&/^gskb-[0-9a-f]{28}$/.test(cb.bt)&&gw===null&&!A.errs.length&&!B.errs.length;
 console.log(ok?'OK: 通知が届いた合図でアプリの有無をホストに知らせる':'NG'); await b.close(); process.exit(ok?0:1);})();
