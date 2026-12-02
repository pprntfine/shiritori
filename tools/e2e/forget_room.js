// v576: つながったら部屋の名前と合言葉をスマホから消す（つながりはそのまま）。
// 部屋を作って待っている状態（名前・合言葉が入力欄・待ち画面・招待リンク・アドレスにある）を作り、つながった時の startPlay を通す →
// どこにも残っていないこと・メッセージは今までどおり届くこと（開き直しても）を確かめる。
// ※ ここでは入室の合図（ntfy.sh 経由）を通せないので、つながった後の2台（保存済みのペア）で startPlay を呼んでいる。
// 使い方: bash tools/run_e2e.sh tools/e2e/forget_room.js
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+Date.now().toString(16).padEnd(24,'c');const PS='https://zatsugaku-push.pprnt908.workers.dev';
const ROOM='heyatest'+String(Date.now()).slice(-4), SEC='aikotoba'+String(Date.now()).slice(-5);
async function dev(b,me,peer,host){const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({me,peer,host,SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1',me); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:host?1:0,peer,peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{me,peer,host,SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('#')[0].split('/').pop().split('?')[0]||'index.html')});
  if(u===PS+'/push') return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true,"sent":1}'});
  if(u.startsWith(PS))return r.continue(); return r.abort();});
 await ctx.routeWebSocket(u=>!String(u).includes('zatsugaku-push'),ws=>ws.close());
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); }); await pg.goto('https://zg.test/index.html'); return {pg,errs};}
async function leak(pg){ return pg.evaluate(([R,S])=>{ const hit=[]; const chk=(w,v)=>{ v=String(v||''); if(v.includes(R)||v.includes(S)) hit.push(w); };
  chk('S.room',__t.S.room); chk('S.secret',__t.S.secret); chk('S.prodName',__t.S.prodName); chk('url',location.href);
  document.querySelectorAll('input,textarea').forEach(e=>chk('#'+e.id,e.value)); chk('画面',document.body.innerText); chk('w-link',document.getElementById('w-link').textContent);
  for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); chk('ls:'+k,localStorage.getItem(k)); }
  return hit; },[ROOM,SEC]); }
const show=pg=>pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); });
const send=async(F,T,txt)=>{ await show(F.pg); await show(T.pg); await F.pg.fill('#in-chat',txt); await F.pg.click('#btn-chat-send'); for(let i=0;i<80;i++){ if(await T.pg.evaluate(t=>__t.S.chat.some(m=>m.text===t),txt)) return true; await T.pg.waitForTimeout(250);} return false; };
(async()=>{const b=await chromium.launch({args:['--ignore-certificate-errors','--no-proxy-server','--host-resolver-rules=MAP zatsugaku-push.pprnt908.workers.dev 127.0.0.1','--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessSendPreflights,BlockInsecurePrivateNetworkRequests']});
 const A=await dev(b,'aaaaaaaa11','bbbbbbbb22',true), B=await dev(b,'bbbbbbbb22','aaaaaaaa11',false);
 await A.pg.waitForTimeout(8000);
 // 部屋を作って待っていた時の様子（名前・合言葉が残っている）
 await A.pg.evaluate(([R,S])=>{ __t.S.room=R; __t.S.secret=S; __t.S.prodName=R; document.getElementById('in-room').value=R; document.getElementById('in-custom').value=S; document.getElementById('in-jroom').value=R; document.getElementById('in-secret').value=S;
   document.getElementById('w-link').textContent=location.origin+'/index.html#s='+R+'/'+S; history.replaceState(null,'',location.pathname+'#s='+R+'/'+S); },[ROOM,SEC]);
 const before=await leak(A.pg);
 await A.pg.evaluate(()=>{ __t.S.opp=__t.S.opp||{id:'bbbbbbbb22',name:'あいて'}; __t.startPlay(); });
 await A.pg.waitForTimeout(1500);
 const after=await leak(A.pg), linked=await A.pg.evaluate(()=>!!__t.S.linked&&!!localStorage.getItem('mtp_pair_v1'));
 const m1=await send(B,A,'つながったまま'), m2=await send(A,B,'こちらからも');
 await A.pg.reload(); await A.pg.waitForTimeout(7000);
 const m3=await send(B,A,'開き直した後'); const after2=await leak(A.pg);
 const errs=A.errs.concat(B.errs);
 console.log('つながる前に残っていた所',JSON.stringify(before));
 console.log('つながった後',JSON.stringify(after),'・つながり',linked,'・開き直した後',JSON.stringify(after2));
 console.log('メッセージ B→A',m1,'A→B',m2,'開き直し後 B→A',m3,'エラー',JSON.stringify(errs).slice(0,300));
 const ok=before.length>=5&&!after.length&&!after2.length&&linked&&m1&&m2&&m3&&!errs.length;
 console.log(ok?'OK: 部屋の名前と合言葉は消え、つながりはそのまま':'NG'); await b.close(); process.exit(ok?0:1);})();
