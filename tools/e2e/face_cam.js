// v585 から使っていない（持ち主がスマホの本人確認を選んだ。zgFaceCamMode が false）。カメラの形に戻した時の試験として残す。
// v584: Android の顔認証（アプリの中のカメラ）。カメラの代わりに顔写真を流す（getUserMedia を canvas の映像に差し替え）。
// ①バージョン欄を3秒長押し → 顔を登録（A の顔）②早押し3回 → A の顔なら入る ③B の顔では入らない ④読み込み直しても続く ⑤オフにも顔が要る（B ではオフにならない・A でオフ）
// 顔写真は持ち主のリポジトリに入れない（人の写真なので）。npm の @vladmandic/face-api の demo/sample*.jpg から切り出した物を FACES のフォルダに置く:
//   a1.jpg・a2.jpg（同じ人・明るさと位置を変えた物）・b1.jpg（別の人）。作り方は CLAUDE.md の v584。
// 使い方: python3 tools/make_test.py index.html /tmp/zgt && FACES=/tmp/faces node tools/e2e/face_cam.js /tmp/zgt
const {chromium}=require('playwright'); const path=require('path');
const DIR=process.argv[2]||'/tmp/claude-0/zgt', FACES=process.env.FACES||'/tmp/claude-0/faces', ROOT=path.join(__dirname,'..','..');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},userAgent:'Mozilla/5.0 (Linux; Android 15; 24129PN74G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'});
 await ctx.addInitScript(()=>{ const SK=btoa(String.fromCharCode(...new Uint8Array(32).fill(9))); if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1','aaaaaaaa11'); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:1,peer:'bbbbbbbb22',peerName:'あいて',topic:'gskr3s-'+'f'.repeat(24),rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); }
   // カメラの差し替え: window.__face の写真を流す
   window.__face='a1.jpg'; const imgs={};
   navigator.mediaDevices.getUserMedia=async()=>{ const c=document.createElement('canvas'); c.width=640; c.height=480; const x=c.getContext('2d');
     const draw=async()=>{ const f=window.__face; if(!imgs[f]){ const im=new Image(); im.src='/faces/'+f; await im.decode(); imgs[f]=im; } x.drawImage(imgs[f],0,0,640,480); };
     await draw(); const iv=setInterval(draw,100); const st=c.captureStream(10); st.getTracks().forEach(t=>{ const o=t.stop.bind(t); t.stop=()=>{ clearInterval(iv); o(); }; }); return st; };
 });
 await ctx.route('**/*',r=>{const u=new URL(r.request().url()); if(u.host!=='zg.test') return r.abort();
   if(u.pathname.startsWith('/faces/')) return r.fulfill({path:path.join(FACES,u.pathname.slice(7))});
   if(u.pathname.startsWith('/face/')) return r.fulfill({path:path.join(ROOT,'face',u.pathname.slice(6))});
   return r.fulfill({path:DIR+'/'+(u.pathname.split('/').pop()||'index.html')});});
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); });
 await pg.goto('https://zg.test/index.html'); await pg.waitForTimeout(3000);
 const st=()=>pg.evaluate(()=>document.querySelector('.screen.on').id);
 const lobby=()=>pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('lobby'); });
 const V='#s-lobby .verline';
 const taps=async()=>{ for(let i=0;i<3;i++){ await pg.click(V); if(i<2) await pg.waitForTimeout(80); } };
 const hold=async()=>{ const r=await pg.$eval(V,e=>{const b=e.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2};}); await pg.mouse.move(r.x,r.y); await pg.mouse.down(); await pg.waitForTimeout(3300); await pg.mouse.up(); };
 const camGone=async ms=>{ for(let i=0;i<ms/250;i++){ if(await pg.evaluate(()=>{ const d=document.getElementById('zg-facecam'); return !d||d.hidden; })) return true; await pg.waitForTimeout(250);} return false; };
 const face=f=>pg.evaluate(f=>{ window.__face=f; },f);
 let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x),c?'OK':'NG'); if(!c) ok=false; };
 // ① 登録
 await lobby(); await face('a1.jpg'); await hold();
 let reg=false; for(let i=0;i<120&&!reg;i++){ await pg.waitForTimeout(250); reg=await pg.evaluate(()=>/顔を登録しました/.test((document.querySelector('#zg-facecam .fc-msg')||{}).textContent||'')); }
 const saved=await pg.evaluate(()=>{ const o=JSON.parse(localStorage.getItem('zg_face1')||'null'); return o&&{mode:o.mode,n:(o.d||[]).length,id:!!o.id}; });
 await pg.screenshot({path:'/tmp/claude-0/face_reg.png'});
 await pg.click('#zg-facecam .fc-x'); await camGone(3000);
 chk('3秒長押しで顔を登録（カメラ）',reg&&saved&&saved.mode==='cam'&&saved.n===128,saved);
 // ② 同じ人（明るさ・位置が違う写真）で入れる
 await lobby(); await face('a2.jpg'); await pg.waitForTimeout(800); await taps(); await camGone(20000); await pg.waitForTimeout(600);
 chk('同じ人の顔で入れる',(await st())==='s-play',await st());
 // ③ 別の人では入れない（15秒で終わる）
 await lobby(); await face('b1.jpg'); await pg.waitForTimeout(800); const t0=Date.now(); await taps(); await camGone(22000); await pg.waitForTimeout(600);
 chk('別の人の顔では入れない',(await st())==='s-lobby',{screen:await st(),sec:Math.round((Date.now()-t0)/1000)});
 // ④ 読み込み直しても続く
 await pg.reload(); await pg.waitForTimeout(3000); await lobby(); await face('a1.jpg'); await pg.waitForTimeout(500); await taps(); await camGone(20000); await pg.waitForTimeout(600);
 chk('読み込み直しても顔で入れる',(await st())==='s-play',await st());
 // ⑤ オフ: 別の人ではオフにならない・本人でオフ
 await lobby(); await face('b1.jpg'); await pg.waitForTimeout(800); await hold(); await camGone(22000); await pg.waitForTimeout(500);
 chk('別の人ではオフにならない',await pg.evaluate(()=>!!localStorage.getItem('zg_face1')),null);
 await lobby(); await face('a1.jpg'); await pg.waitForTimeout(1500); await hold(); await camGone(20000); await pg.waitForTimeout(800);
 chk('本人の顔でオフ',!(await pg.evaluate(()=>!!localStorage.getItem('zg_face1'))),null);
 await lobby(); await pg.waitForTimeout(1500); await taps(); await pg.waitForTimeout(1200); chk('オフなら顔なしで入る',(await st())==='s-play',await st());
 chk('エラーなし',!errs.length,errs);
 console.log(ok?'OK: Android の顔認証（カメラ）':'NG'); await b.close(); process.exit(ok?0:1);})();
