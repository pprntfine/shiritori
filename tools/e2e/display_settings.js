// v591: トーク画面の下の段の「表示」（文字の大きさ・吹き出しの色・背景）。1台。
// ① 下の段に表示ボタンがあり、390px・360px で1行に収まる ② 押すと表示設定が開く ③ 文字の大きさ「特大」で入力欄と吹き出しが22px、読み込み直しても続く
// ④ 吹き出しの色「緑」で自分の吹き出しが緑、相手の吹き出しは白のまま ⑤ 背景のストライプ・グラデーションを選ぶとトークの背景に入り、設定画面の見本も同じ印 ⑥ ✕・外を押す・裏に回ると閉じる
// 使い方: python3 tools/make_test.py index.html /tmp/zg && node tools/e2e/display_settings.js /tmp/zg  （SHOT=1 で画像を出す）
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+'d'.repeat(24);
async function open(b,w){const ctx=await b.newContext({viewport:{width:w,height:800},deviceScaleFactor:process.env.SHOT?2:1});
 await ctx.addInitScript(({SK,TOPIC})=>{ if(!localStorage.getItem('mtp_id_v1')){ localStorage.setItem('mtp_id_v1','aaaaaaaa11'); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:1,peer:'bbbbbbbb22',peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); } },{SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url(); if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')}); return r.abort();});
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(e.message)) errs.push(e.message); }); await pg.goto('https://zg.test/index.html'); await pg.waitForTimeout(3000);
 await chat(pg); return {ctx,pg,errs};}
async function chat(pg){ await pg.evaluate(()=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); __t.S.sealed=true; __t.S.paired=true; __t.S.opp={id:'bbbbbbbb22',name:'相手'};
   const now=Date.now(); __t.S.chat.length=0;
   __t.S.chat.push({uid:'u1',mid:'m1',from:'bbbbbbbb22',text:'おはよう！',at:now-600000,sent:true,n:1});
   __t.S.chat.push({uid:'u2',mid:'m2',from:'aaaaaaaa11',text:'おはよう〜今日は雨やね',at:now-500000,sent:true,n:2,read:true});
   __t.S.chat.push({uid:'u3',mid:'m3',from:'aaaaaaaa11',text:'夜ごはん何にする？',at:now-60000,sent:true,n:3,peerAck:true});
   __t.renderChat(true); }); await pg.waitForTimeout(800); }
const st=pg=>pg.evaluate(()=>{ const q=s=>document.querySelector(s); const ob=[...document.querySelectorAll('#chat-log .msg.out .bubble')].pop(), ib=[...document.querySelectorAll('#chat-log .msg.in .bubble')].pop();
  const row=q('.chat-composer-actions'), btns=[...row.children].filter(e=>e.offsetWidth);
  return {open:!!q('#zg-disp')&&!q('#zg-disp').hidden, inFs:getComputedStyle(q('#in-chat')).fontSize, obFs:ob&&getComputedStyle(ob).fontSize, obBg:ob&&getComputedStyle(ob).backgroundImage, ibBg:ib&&getComputedStyle(ib).backgroundColor,
   bgCss:(q('#bg40-live')||{}).textContent||'', oneRow:btns.every(e=>Math.abs(e.getBoundingClientRect().top-btns[0].getBoundingClientRect().top)<3)&&btns.every(e=>e.getBoundingClientRect().right<=innerWidth), labels:btns.map(e=>e.textContent.trim()).join('・'),
   setOn:(q('#pf-bg-pick .on')||{dataset:{}}).dataset.bg};});
(async()=>{const b=await chromium.launch(); const res=[];
 let {ctx,pg,errs}=await open(b,390); let s=await st(pg); res.push(['①390px 1行',s.oneRow&&/表示/.test(s.labels),s.labels]);
 await pg.click('#btn-disp'); await pg.waitForTimeout(300); s=await st(pg); res.push(['②開く',s.open]);
 if(process.env.SHOT) await pg.screenshot({path:'tools/disp_v591.png'});
 await pg.click('#zg-disp .zd-fs button[data-fs="xl"]'); await pg.waitForTimeout(400); s=await st(pg); res.push(['③特大',s.inFs==='22px'&&s.obFs==='22px',s.inFs+'/'+s.obFs]);
 await pg.click('#zg-disp .zd-bub button[data-bub="green"]'); await pg.waitForTimeout(200); s=await st(pg); res.push(['④緑',/47, 198, 106|19, 160, 77/.test(s.obBg)&&/255, 255, 255/.test(s.ibBg),s.obBg.slice(0,60)]);
 await pg.click('#zg-disp .zg-bgsw[data-bg="sblue"]'); await pg.waitForTimeout(200); s=await st(pg); res.push(['⑤ストライプ',/repeating-linear-gradient/.test(s.bgCss)&&s.setOn==='sblue']);
 await pg.click('#zg-disp .zg-bgsw[data-bg="gsunset"]'); await pg.waitForTimeout(200); s=await st(pg); res.push(['⑤グラデーション',/F7C3A3/i.test(s.bgCss)&&s.setOn==='gsunset']);
 if(process.env.SHOT){ await pg.click('#zg-disp .zd-x'); await pg.waitForTimeout(300); await pg.screenshot({path:'tools/disp_v591_chat.png'}); await pg.click('#btn-disp'); await pg.waitForTimeout(200); }
 await pg.click('#zg-disp .zd-x'); await pg.waitForTimeout(200); s=await st(pg); const x1=!s.open;
 await pg.click('#btn-disp'); await pg.waitForTimeout(200); await pg.mouse.click(195,60); await pg.waitForTimeout(200); s=await st(pg); const x2=!s.open;
 await pg.click('#btn-disp'); await pg.waitForTimeout(200); await pg.evaluate(()=>{ Object.defineProperty(document,'hidden',{value:true,configurable:true}); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; }); await pg.waitForTimeout(200);
 s=await st(pg); res.push(['⑥閉じる ✕/外/裏',x1&&x2&&!s.open,[x1,x2,!s.open].join(',')]);
 await pg.reload(); await pg.waitForTimeout(3000); await chat(pg); s=await st(pg); res.push(['③読み込み直し',s.inFs==='22px'&&s.obFs==='22px'&&/19, 160, 77|47, 198, 106/.test(s.obBg)&&/F7C3A3/i.test(s.bgCss)]);
 const e1=errs.slice(); await ctx.close();
 ({ctx,pg,errs}=await open(b,360)); s=await st(pg); res.push(['①360px 1行',s.oneRow,s.labels]); e1.push(...errs); await ctx.close();
 res.forEach(r=>console.log(r[1]?'○':'×',r[0],r[2]===undefined?'':r[2])); console.log('エラー',JSON.stringify(e1).slice(0,300));
 const ok=res.every(r=>r[1])&&!e1.length; console.log(ok?'OK: 表示設定':'NG'); await b.close(); process.exit(ok?0:1);})();
