// v582: ①バージョン欄の3回タップは早押しだけ（ゆっくりでは入らない）②バージョン欄を3秒長押しで顔認証オン（仮の認証器）→ 3回タップで認証が通れば入る・通らなければ入らない
// ③読み込み直しても設定は続く ④3秒長押しでオフ（オフにも認証が要る）⑤3秒より短い長押しでは切り替わらない
// 使い方: node tools/e2e/fast_tap_face.js /tmp/zgt（make_test.py で作ったフォルダ）
const {chromium}=require('playwright');
const DIR=process.argv[2]||'/tmp/claude-0/zgt';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:false,userAgent:process.env.UA==='android'?'Mozilla/5.0 (Linux; Android 15; 24129PN74G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36':'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'});   /* v584: iPhone はスマホの本人確認（Face ID）。Android はカメラ（face_cam.js） */
 await ctx.addInitScript(()=>{ const SK=btoa(String.fromCharCode(...new Uint8Array(32).fill(9))); if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1','aaaaaaaa11'); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:1,peer:'bbbbbbbb22',peerName:'あいて',topic:'gskr3s-'+'f'.repeat(24),rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } });
 await ctx.route('**/*',r=>{const u=r.request().url(); if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')}); return r.abort();});
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(String(e))) errs.push(String(e)); });
 const cdp=await ctx.newCDPSession(pg); await cdp.send('WebAuthn.enable'); const {authenticatorId}=await cdp.send('WebAuthn.addVirtualAuthenticator',{options:{protocol:'ctap2',transport:'internal',hasResidentKey:true,hasUserVerification:true,isUserVerified:true,automaticPresenceSimulation:true}});
 await pg.goto('https://zg.test/index.html'); await pg.waitForTimeout(3000);
 const st=()=>pg.evaluate(()=>document.querySelector('.screen.on').id);
 const lobby=()=>pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('lobby'); });
 const V='#s-lobby .verline';
 const taps=async gap=>{ for(let i=0;i<3;i++){ await pg.click(V); if(i<2) await pg.waitForTimeout(gap); } await pg.waitForTimeout(1200); };
 const hold=async ms=>{ const r=await pg.$eval(V,e=>{const b=e.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2};}); await pg.mouse.move(r.x,r.y); await pg.mouse.down(); await pg.waitForTimeout(ms); await pg.mouse.up(); await pg.waitForTimeout(1500); };
 let ok=true; const chk=(n,c,x)=>{ console.log(n,JSON.stringify(x),c?'OK':'NG'); if(!c) ok=false; };
 await lobby(); await taps(420); chk('0.42秒ごとの3回では入らない（v583）',(await st())==='s-lobby',await st());
 await lobby(); await taps(700); chk('ゆっくり3回（0.7秒ごと）では入らない',(await st())==='s-lobby',await st());
 await lobby(); await taps(80); chk('早押し3回で入る',(await st())==='s-play',await st());
 await lobby(); await hold(1500); chk('1.5秒の長押しでは切り替わらない',!(await pg.evaluate(()=>!!__t.zgFaceGet())),null);
 await lobby(); await hold(3300); const on=await pg.evaluate(()=>!!__t.zgFaceGet()); chk('3秒長押しで顔認証オン',on,await pg.evaluate(()=>localStorage.getItem('zg_face1')));
 await lobby(); await pg.waitForTimeout(1500); await taps(80); chk('オンで認証が通れば入る',(await st())==='s-play',await st());
 await cdp.send('WebAuthn.setUserVerified',{authenticatorId,isUserVerified:false});
 await lobby(); await pg.waitForTimeout(1500); await taps(80); await pg.waitForTimeout(1500); chk('認証が通らなければ入らない',(await st())==='s-lobby',await st());
 await cdp.send('WebAuthn.setUserVerified',{authenticatorId,isUserVerified:true});
 await pg.reload(); await pg.waitForTimeout(3000);
 chk('読み込み直してもオンのまま',await pg.evaluate(()=>!!__t.zgFaceGet()),null);
 await lobby(); await pg.waitForTimeout(1500); await taps(80); chk('読み込み直しても認証して入る',(await st())==='s-play',await st());
 await cdp.send('WebAuthn.setUserVerified',{authenticatorId,isUserVerified:false});
 await lobby(); await pg.waitForTimeout(1500); await hold(3300); chk('オフにするにも認証が要る（通らなければオンのまま）',await pg.evaluate(()=>!!__t.zgFaceGet()),null);
 await cdp.send('WebAuthn.setUserVerified',{authenticatorId,isUserVerified:true});
 await lobby(); await pg.waitForTimeout(1500); await hold(3300); chk('3秒長押しでオフ',!(await pg.evaluate(()=>!!__t.zgFaceGet())),null);
 await lobby(); await pg.waitForTimeout(1500); await taps(80); chk('オフなら認証なしで入る',(await st())==='s-play',await st());
 chk('エラーなし',!errs.length,errs);
 console.log(ok?'OK: 早押し3回・顔認証':'NG'); await b.close(); process.exit(ok?0:1);})();
