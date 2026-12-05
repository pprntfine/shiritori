// v575: トークの背景の色を片方が変えたら、相手も同じ色になる（持ち主「どちらかが色を変えたら相手も変えて」）。
// ① A（ホスト）がピンク → B もピンク ② B（ゲスト）がミント → A もミント ③ B が閉じている間に A がレモン → B を開き直すとレモン
// 使い方: bash tools/run_e2e.sh tools/e2e/bg_sync.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'b');const PS='https://zatsugaku-push.pprnt908.workers.dev';
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,ctx,errs};}
const pick=(pg,c)=>pg.evaluate(c=>document.querySelector('#pf-bg-pick .zg-bgsw[data-bg="'+c+'"]').click(),c);
const cur=pg=>pg.evaluate(()=>({c:localStorage.getItem('zg_bg_color'),css:(document.getElementById('bg40-live')||{}).textContent||'',on:(document.querySelector('#pf-bg-pick .on')||{dataset:{}}).dataset.bg}));
async function wait(pg,c,hex){ for(let i=0;i<80;i++){ const r=await cur(pg); if(r.c===c&&r.css.includes(hex)&&r.on===c) return true; await pg.waitForTimeout(250);} return false; }
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true); let B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 await pick(A.pg,'pink'); const r1=await wait(B.pg,'pink','#F6DCE3');
 await pick(B.pg,'mint'); const r2=await wait(A.pg,'mint','#D6ECDD');
 await pick(B.pg,'sblue'); const r2b=await wait(A.pg,'sblue','repeating-linear-gradient'); await pick(B.pg,'mint'); await wait(A.pg,'mint','#D6ECDD');
 const a2=await cur(B.pg);
 await B.ctx.close();
 await pick(A.pg,'yellow'); await A.pg.waitForTimeout(2500);
 B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 // 新しい入れ物なので鍵・部屋を入れ直した（中継所に残った合図で届くか）
 const r3=await wait(B.pg,'yellow','#F8F0C6');
 const errs=A.errs.concat(B.errs);
 console.log('① A→B ピンク',r1,'② B→A ミント',r2,'B→A ストライプ(v591)',r2b,'B自身',a2.c,'③ 閉じている間の変更',r3,'エラー',JSON.stringify(errs).slice(0,200));
 const ok=r1&&r2&&r2b&&a2.c==='mint'&&r3&&!errs.length;
 console.log(ok?'OK: 背景の色が2人でそろう':'NG'); await b.close(); process.exit(ok?0:1);})();
