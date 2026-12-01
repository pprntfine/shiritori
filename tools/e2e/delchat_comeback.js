// v572: 「削除」でトークを全部消しても後から戻ってくる（持ち主）。
// ① 自分のまだ届いていないメッセージ（送信待ち）→ 削除 → 開き直す と戻っていた
// ② 相手の写真 → 削除 → 開き直した後に同じ写真がもう一度届く と戻っていた
// 使い方: bash tools/run_e2e.sh tools/e2e/delchat_comeback.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'a');const PS='https://zatsugaku-push.pprnt908.workers.dev';
let BLOCK=false;
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(host&&BLOCK&&u.startsWith(PS+'/r/')&&r.request().method()==='POST') return r.abort();
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,ctx,errs};}
const show=pg=>pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
const del=async pg=>{ await pg.evaluate(()=>{ document.getElementById('btn-delchat').click(); }); await pg.waitForTimeout(300); await pg.click('#del-yes'); await pg.waitForTimeout(1500); };
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000); for(const d of [A,B]) await show(d.pg);
 // ① 送信待ちのまま削除
 BLOCK=true; await A.pg.evaluate(()=>{ try{ __t.Fast.pub=()=>false; }catch(e){} });
 await A.pg.fill('#in-chat','まだ届いていないメッセージ'); await A.pg.click('#btn-chat-send'); await A.pg.waitForTimeout(1500);
 const ob1=await A.pg.evaluate(()=>(__t.S.outbox||[]).length);
 await del(A.pg);
 await A.pg.reload(); await A.pg.waitForTimeout(5000); await show(A.pg); await A.pg.waitForTimeout(1500);
 const r1=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.text||(m.photo?'[写真]':'')));
 BLOCK=false; await A.pg.waitForTimeout(4000);
 const peer1=await B.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.text));
 // ② 相手の写真 → 削除 → 開き直して同じ物がもう一度届く
 await A.pg.evaluate(()=>{ window.__raw=[]; const o=__t.Net.process.bind(__t.Net); __t.Net.process=function(b,a){ try{ window.__raw.push([b,a]); }catch(e){} return o(b,a); }; });
 await B.pg.evaluate(async()=>{ const c=document.createElement('canvas'); c.width=64; c.height=64; const x=c.getContext('2d'); x.fillStyle='#f80'; x.fillRect(0,0,64,64); const url=c.toDataURL('image/jpeg',0.8); const msg={photo:true,from:__t.S.me.id,at:Date.now(),data:url,pid:'P'+Date.now().toString(36),uid:'u'+Date.now(),sent:false}; __t.S.chat.push(msg); __t.renderChat(true); __t.sendPhoto(msg); });
 let gp=false; for(let i=0;i<80&&!gp;i++){ await A.pg.waitForTimeout(250); gp=await A.pg.evaluate(()=>__t.S.chat.some(m=>m.photo)); }
 await A.pg.waitForTimeout(1500);
 const raw=await A.pg.evaluate(()=>window.__raw.map(([b,a])=>[b,a===undefined?null:a]));
 await del(A.pg);
 await A.pg.reload(); await A.pg.waitForTimeout(5000); await show(A.pg);
 await A.pg.evaluate(async(raw)=>{ for(const [b,a] of raw){ try{ await __t.Net.process(b,a===null?undefined:a); }catch(e){} } },raw);
 await A.pg.waitForTimeout(4000);
 const r2=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.text||(m.photo?'[写真]':'')));
 console.log('① 送信待ち',ob1,'件で削除 → 開き直した後',JSON.stringify(r1),'・相手の画面',JSON.stringify(peer1));
 console.log('② 写真を受け取った',gp,'・同じ物',raw.length,'件をもう一度 → ',JSON.stringify(r2),'エラー',JSON.stringify(A.errs.concat(B.errs)).slice(0,200));
 const ok=ob1>0&&r1.length===0&&gp&&raw.length>0&&r2.length===0&&!A.errs.length;
 console.log(ok?'OK: 削除したトークは戻ってこない':'NG'); await b.close(); process.exit(ok?0:1);})();
