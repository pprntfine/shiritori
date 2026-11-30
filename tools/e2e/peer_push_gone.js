// v567: 相手がアプリを削除した（通知の送り先が無い＝サーバーが no subscriber を返す）ことをホストに知らせる。
// ① 送り先なし → お知らせ・アクセス履歴に ⚠ ② 送り先が戻る → お知らせ・「送り先あり」 ③ ゲストには記録しない。
// 使い方: bash tools/run_e2e.sh tools/e2e/peer_push_gone.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'c');const PS='https://zatsugaku-push.pprnt908.workers.dev';
let RESP='{"ok":false,"sent":0,"err":"no subscriber"}';
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); }
   window.__vis='visible'; Object.defineProperty(document,'visibilityState',{get:()=>window.__vis,configurable:true}); Object.defineProperty(document,'hidden',{get:()=>window.__vis!=='visible',configurable:true}); },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:RESP});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,ctx,errs};}
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 for(const d of [A,B]) await d.pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
 await B.pg.evaluate(()=>{ __t.show('lobby'); window.__vis='hidden'; document.dispatchEvent(new Event('visibilitychange')); });
 await A.pg.waitForTimeout(3000);
 const toasts=async(pg)=>pg.evaluate(()=>Array.from(document.querySelectorAll('.toast,#toast,[class*=toast]')).map(x=>x.textContent).join('|'));
 const send=async(t)=>{ await A.pg.fill('#in-chat',t); await A.pg.click('#btn-chat-send'); for(let i=0;i<30;i++){ await A.pg.waitForTimeout(300); } };
 await send('1通目');
 const s1=await A.pg.evaluate(()=>localStorage.getItem('zg_peer_push')); const t1=await toasts(A.pg);
 await A.pg.evaluate(()=>{ const br=document.querySelector('.brand'); for(let i=0;i<5;i++) br.click(); }); await A.pg.waitForTimeout(800);
 const l1=await A.pg.evaluate(()=>{ const e=document.querySelector('#mem-box .zl-pp'); return e?e.textContent:''; });
 await A.pg.screenshot({path:'/tmp/claude-0/peer_push_ng.png'});
 await A.pg.evaluate(()=>{ const x=document.querySelector('#mem-box .close,#mem-close,[data-close]'); if(x) x.click(); __t.show('play'); __t.setTab('chat'); });
 RESP='{"ok":true,"sent":1}';
 await send('2通目');
 const s2=await A.pg.evaluate(()=>localStorage.getItem('zg_peer_push')); const t2=await toasts(A.pg);
 const l2=await A.pg.evaluate(()=>{ __t.plogRender(); const e=document.querySelector('#mem-box .zl-pp'); return e?e.textContent:''; });
 const g=await B.pg.evaluate(()=>localStorage.getItem('zg_peer_push'));
 console.log('①',s1,'|',t1.slice(0,120),'|',l1); console.log('②',s2,'|',t2.slice(0,120),'|',l2); console.log('③ guest',g,'errors',JSON.stringify(A.errs.concat(B.errs)).slice(0,500));
 const ok=/"ok":0/.test(s1||'')&&/送り先がありません/.test(l1)&&/"ok":1/.test(s2||'')&&/送り先あり/.test(l2)&&g===null&&!A.errs.length;
 console.log(ok?'OK: 送り先が無くなったことをホストに知らせる':'NG'); await b.close(); process.exit(ok?0:1);})();
