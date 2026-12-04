// v589: 消えたメッセージを見る（ホストだけ・相手には何も送らない・保存しない）。
// A（ホスト）と B（ゲスト）でやりとり（文字・スタンプ・写真）→ A が「削除」で全部消す → A が復元の画面を開く →
// ①消えた分が見える ②その間 A から中継所・通知・MQTT・ntfy へ何も送っていない ③B の画面・保存は何も変わらない ④A のトーク（S.chat）にも戻らない・保存もしない
// ⑤ゲスト（B）では開けない
// 使い方: bash tools/run_e2e.sh tools/e2e/restore_view.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'7');const PS='https://zatsugaku-push.pprnt908.workers.dev';
const sentA=[]; let watch=false;
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url(), m=r.request().method();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')});
  if(host&&watch&&m!=='GET'&&m!=='OPTIONS') sentA.push(m+' '+u.slice(0,90));
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,errs};}
const show=pg=>pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000); for(const d of [A,B]) await show(d.pg);
 const send=async(D,t)=>{ await D.pg.fill('#in-chat',t); await D.pg.click('#btn-chat-send'); await D.pg.waitForTimeout(1500); };
 await send(A,'おはよう（ホスト）'); await send(B,'おはよう（ゲスト）'); await send(B,'🐶⑬');
 await B.pg.evaluate(async()=>{ const c=document.createElement('canvas'); c.width=64; c.height=64; const x=c.getContext('2d'); x.fillStyle='#0a8'; x.fillRect(0,0,64,64); const url=c.toDataURL('image/jpeg',0.8); const msg={photo:true,from:__t.S.me.id,at:Date.now(),data:url,pid:'P'+Date.now().toString(36),uid:'u'+Date.now(),sent:false}; __t.S.chat.push(msg); __t.renderChat(true); __t.sendPhoto(msg); });
 for(let i=0;i<40;i++){ if(await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).length>=4)) break; await A.pg.waitForTimeout(250); }
 await A.pg.waitForTimeout(2500);
 // A が全部消す
 // 中継所に合図を620件ためる（1回の取り出しは500件まで）→ その後の新しいメッセージも見えるか
 await A.pg.evaluate(async()=>{ const base=__t.relayAnyBase()||__t.relayHas(); const u=base.replace(/\/+$/,'')+'/r/'+__t.Net.topic; for(let i=0;i<620;i+=20){ await Promise.all(Array.from({length:20},(_,k)=>fetch(u,{method:'POST',body:'junk'+(i+k)}))); } });
 await send(B,'最新のメッセージ'); await A.pg.waitForTimeout(4000);
 await A.pg.evaluate(()=>{ document.getElementById('btn-delchat').click(); }); await A.pg.waitForTimeout(300); await A.pg.click('#del-yes'); await A.pg.waitForTimeout(25000);
 await A.pg.evaluate(()=>{ window.__sentT=[]; const o=__t.Net.send; __t.Net.send=function(x){ try{ window.__sentT.push(x&&x.t); }catch(e){} return o.apply(this,arguments); }; });
 const bBefore=await B.pg.evaluate(()=>JSON.stringify(__t.S.chat.filter(m=>!m.sys).map(m=>m.text||'[写真]')));
 const aLsBefore=await A.pg.evaluate(()=>Object.keys(localStorage).sort().join(','));
 // 復元の画面（ホストのアクセス履歴から）
 watch=true;
 await A.pg.evaluate(()=>{ const br=document.querySelector('.brand'); for(let i=0;i<5;i++) br.click(); }); await A.pg.waitForTimeout(800);
 await A.pg.click('#mem-restore'); await A.pg.waitForTimeout(5000);
 const view=await A.pg.evaluate(()=>{ const r=document.getElementById('zg-restore'); return r?Array.from(r.querySelectorAll('.rs-row')).map(x=>x.className.replace('rs-row ','')+':'+(x.querySelector('img')?(x.querySelector('img').className||'img'):x.querySelector('.rs-bub').textContent)):null; });
 await A.pg.screenshot({path:'/tmp/claude-0/restore.png'});
 await A.pg.waitForTimeout(4000); watch=false;
 const aChat=await A.pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).length);
 const aLsAfter=await A.pg.evaluate(()=>Object.keys(localStorage).sort().join(','));
 console.log('Net.send during window:',await A.pg.evaluate(()=>JSON.stringify(window.__sentT)));
 { const a=aLsBefore.split(','),b=aLsAfter.split(','); console.log('ls diff +',b.filter(x=>!a.includes(x)),'-',a.filter(x=>!b.includes(x))); }
 const bAfter=await B.pg.evaluate(()=>JSON.stringify(__t.S.chat.filter(m=>!m.sys).map(m=>m.text||'[写真]')));
 const gOpen=await B.pg.evaluate(async()=>{ await __t.zgRestoreOpen(); return !!document.getElementById('zg-restore'); });
 // 閉じると消える
 await A.pg.click('#zg-restore .rs-x'); const gone=await A.pg.evaluate(()=>!document.getElementById('zg-restore'));
 let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x),c?'OK':'NG'); if(!c) ok=false; };
 chk('① 消えた分が見える（文字・スタンプ・写真・500件を超えた後の新しい分）',view&&view.some(v=>/おはよう（ホスト）/.test(v))&&view.some(v=>/おはよう（ゲスト）/.test(v))&&view.some(v=>/rs-stk/.test(v))&&view.some(v=>/peer:img/.test(v))&&view.some(v=>/最新のメッセージ/.test(v)),view);
 chk('② 開いている間、A は何も送っていない（中継所・通知・ntfy・MQTT）',sentA.length===0,sentA);
 chk('③ B（iPhone 役）の画面は変わらない',bBefore===bAfter,{bBefore,bAfter});
 chk('④ A のトークには戻らない・保存の項目も増えない',aChat===0&&aLsBefore===aLsAfter,{aChat,same:aLsBefore===aLsAfter});
 chk('⑤ ゲストでは開けない',gOpen===false,gOpen);
 chk('閉じると消える',gone,gone);
 const errs=A.errs.concat(B.errs); chk('エラーなし',!errs.length,errs);
 console.log(ok?'OK: 消えたメッセージはホストだけで見られ、相手には何も送らない':'NG'); await b.close(); process.exit(ok?0:1);})();
