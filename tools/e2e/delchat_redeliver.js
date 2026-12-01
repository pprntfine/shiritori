// v572: 「削除」でトークを全部消した後、中継所・通知の受け箱・相手の送り直しから同じメッセージがもう一度届いても、戻ってこない（以前は戻ってきた）。
// A が B のメッセージを受け取る → A が「削除」 → 同じ暗号文をもう一度 A に届ける（Net.process に同じ物を渡す）→ 戻ってこないこと。新しいメッセージは届くこと。
// 使い方: bash tools/run_e2e.sh tools/e2e/delchat_redeliver.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const MODE=process.env.MODE||'peer';const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'f');const PS='https://zatsugaku-push.pprnt908.workers.dev';
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,errs};}
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 for(const d of [A,B]) await d.pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
 // A に届いた物を全部とっておく
 await A.pg.evaluate(()=>{ window.__raw=[]; const orig=__t.Net.process.bind(__t.Net); window.__orig=orig; __t.Net.process=function(body,att){ try{ window.__raw.push([body,att]); }catch(e){} return orig(body,att); }; });
 if(MODE==='own'){ await B.pg.evaluate(()=>{ window.__off=true; }); await A.pg.fill('#in-chat','消したはずのメッセージ'); await A.pg.click('#btn-chat-send'); }
 else await B.pg.fill('#in-chat','消したはずのメッセージ'), await B.pg.click('#btn-chat-send');
 let got=false; for(let i=0;i<60&&!got;i++){ await A.pg.waitForTimeout(250); got=await A.pg.evaluate(()=>__t.S.chat.some(m=>!m.sys&&m.text==='消したはずのメッセージ')); }
 await A.pg.waitForTimeout(MODE==='own'?300:1500);
 if(MODE==='inbox'){ await A.pg.evaluate(async()=>{ const db=await new Promise((res,rej)=>{ const r=indexedDB.open('zg-sw-inbox',1); r.onupgradeneeded=()=>{ if(!r.result.objectStoreNames.contains('pin')) r.result.createObjectStore('pin'); }; r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); for(const [b] of window.__raw){ if(typeof b!=='string') continue; let body=b; try{ const j=JSON.parse(b); if(j&&typeof j.message==='string') body=j.message; }catch(e){} if(!/^[A-Za-z0-9_-]{40,}$/.test(body)) continue; await new Promise(r=>{ const tx=db.transaction('pin','readwrite'); tx.objectStore('pin').put({b:body,t:Date.now()},body); tx.oncomplete=r; tx.onerror=r; }); } db.close(); }); }
 // A が「削除」
 await A.pg.evaluate(()=>{ document.getElementById('btn-delchat').click(); }); await A.pg.waitForTimeout(300); await A.pg.click('#del-yes'); await A.pg.waitForTimeout(1500);
 const after=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).length);
 // 同じ物がもう一度届く（中継所の取り直し・通知の受け箱・相手の送り直しと同じ）
 if(MODE==='inbox'){ await A.pg.evaluate(async()=>{ try{ await __t.drainInbox(); }catch(e){} try{ await __t.consumeInbox&&__t.consumeInbox(); }catch(e){} }); }
 const n=await A.pg.evaluate(async()=>{ let n=0; for(const [b,a] of window.__raw){ try{ await window.__orig(b,a); n++; }catch(e){} } return n; });
 await A.pg.waitForTimeout(2000);
 const back=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.text));
 // 読み込み直しても戻らない
 await A.pg.reload(); await A.pg.waitForTimeout(6000); await A.pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
 const n2=await A.pg.evaluate(async(raw)=>0,null);
 await A.pg.waitForTimeout(3000);
 const back2=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.text));
 // 新しいメッセージは届く
 await B.pg.fill('#in-chat','新しいメッセージ'); await B.pg.click('#btn-chat-send');
 let got2=false; for(let i=0;i<60&&!got2;i++){ await A.pg.waitForTimeout(250); got2=await A.pg.evaluate(()=>__t.S.chat.some(m=>!m.sys&&m.text==='新しいメッセージ')); }
 console.log('受け取った',got,'消した後',after,'件 → 同じ物を',n,'回届けた後',JSON.stringify(back),'→ 読み込み直した後',JSON.stringify(back2),'・新しいメッセージ',got2,'エラー',JSON.stringify(A.errs.concat(B.errs)).slice(0,200));
 const ok=got&&after===0&&n>0&&back.indexOf('消したはずのメッセージ')<0&&back2.indexOf('消したはずのメッセージ')<0&&got2&&!A.errs.length;
 console.log(ok?'OK: 削除したトークは後から戻ってこない':'NG'); await b.close(); process.exit(ok?0:1);})();
