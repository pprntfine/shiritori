// v592: 文字の大きさを片方が変えたら、相手も同じ大きさになる（持ち主「文字のサイズも相手と同じにして」）。
// ① A（ホスト）が特大 → B も特大（入力欄22px） ② B（ゲスト）が小 → A も小 ③ B が閉じている間に A が大 → B を開き直すと大 ④ 吹き出しの色は相手に伝わらない
// 使い方: bash tools/run_e2e.sh tools/e2e/fsz_sync.js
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
const pick=(pg,f)=>pg.evaluate(f=>{ window.__zgDispOpen(); document.querySelector('#zg-disp .zd-fs button[data-fs="'+f+'"]').click(); window.__zgDispClose(); },f);
const cur=pg=>pg.evaluate(()=>({f:localStorage.getItem('zg_font_sz'),cls:document.documentElement.className,bub:localStorage.getItem('zg_bub_col')}));
async function wait(pg,f){ for(let i=0;i<80;i++){ const r=await cur(pg); const want=f==='m'?!/zgfs-/.test(r.cls):r.cls.includes('zgfs-'+f+' ')||r.cls.endsWith('zgfs-'+f); if(r.f===f&&want) return true; await pg.waitForTimeout(250);} return false; }
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true); let B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 await pick(A.pg,'xl'); const r1=await wait(B.pg,'xl');
 await pick(B.pg,'s'); const r2=await wait(A.pg,'s');
 const a2=await cur(B.pg);
 await A.pg.evaluate(()=>{ window.__zgDispOpen(); document.querySelector('#zg-disp .zd-bub button[data-bub="green"]').click(); window.__zgDispClose(); });
 await B.ctx.close();
 await pick(A.pg,'l'); await A.pg.waitForTimeout(2500);
 B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 const r3=await wait(B.pg,'l'); const b3=await cur(B.pg);
 const r4=b3.bub===null&&!/zgb-/.test(b3.cls);
 const errs=A.errs.concat(B.errs);
 console.log('① A→B 特大',r1,'② B→A 小',r2,'B自身',a2.f,'③ 閉じている間の変更',r3,'④ 吹き出しの色は伝わらない',r4,'エラー',JSON.stringify(errs).slice(0,200));
 const ok=r1&&r2&&a2.f==='s'&&r3&&r4&&!errs.length;
 console.log(ok?'OK: 文字の大きさが2人でそろう':'NG'); await b.close(); process.exit(ok?0:1);})();
