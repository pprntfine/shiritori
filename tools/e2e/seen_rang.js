// v588: 相手のスマホで通知が鳴った合図（/seen）で、ホストの「メッセージの時刻」に「🔔 通知が鳴った」が入る（相手がアプリを開かなくても）。
// ① 送る→合図が返る→鳴った時刻が入る ② この版より前に送った分（暗号文→mid を覚えていない）も、送った時刻が近ければ入る
// 使い方: bash tools/run_e2e.sh tools/e2e/seen_rang.js
// （以下は peer_seen.js と同じ準備）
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
 let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x),c?'OK':'NG'); if(!c) ok=false; };
 // ① 送る → 相手の sw.js の合図（1.5秒後に鳴った）
 const p1=await send('鳴った時刻のテスト'); const t1=Date.now()-1500;
 SEEN=[{k:p1.slice(-32),a:t1,s:t1}];
 await A.pg.evaluate(()=>__t.seenPoll()); await A.pg.waitForTimeout(800);
 let mt=await A.pg.evaluate(()=>__t.mtLoad().filter(e=>e.d==='out').map(e=>({at:e.at,rg:e.rg||0})));
 chk('① 合図が返ると鳴った時刻が入る（相手は開いていない）',mt.length===1&&mt[0].rg===t1,mt);
 // ② 暗号文→mid を覚えていない分（前の版で送った分）
 const p2=await send('前の版で送った分'); await A.pg.evaluate(()=>localStorage.removeItem('zg_seen_mid')); const t2=Date.now()-800;
 SEEN.push({k:p2.slice(-32),a:t2,s:t2});
 await A.pg.evaluate(()=>__t.seenPoll()); await A.pg.waitForTimeout(800);
 mt=await A.pg.evaluate(()=>__t.mtLoad().filter(e=>e.d==='out').map(e=>({at:e.at,rg:e.rg||0})));
 chk('② 覚えていない分も送った時刻が近ければ入る',mt.length===2&&mt[1].rg===t2&&mt[0].rg===t1,mt);
 // 表にも出る
 await A.pg.evaluate(()=>{ const br=document.querySelector('.brand'); for(let i=0;i<5;i++) br.click(); }); await A.pg.waitForTimeout(1200);
 const tx=await A.pg.evaluate(()=>(document.getElementById('mem-mt-list')||{}).textContent||'');
 chk('表に「通知が鳴った」',/通知が鳴った/.test(tx)&&!/まだ届いていません/.test(tx),tx.slice(0,160));
 const errs=A.errs.concat(B.errs); chk('エラーなし',!errs.length,errs);
 console.log(ok?'OK: 相手が開かなくても鳴った時刻が分かる':'NG'); await b.close(); process.exit(ok?0:1);})();
