// v563: 履歴を残さない（持ち主: 履歴は一切残さない）。1台。
//  ① 相手の写真が「15分で消える」で消えたら、写真の中身（IndexedDB zg-chat の 'p'）も消える。残っているメッセージの写真は消さない
//  ② 前の部屋の記録の保管庫（zg-chat の 'a'）は開いた時に空にする
//  ③ 通知の受け箱（zg-sw-inbox/pin）の読めない物は1日たったら消す（新しい物は残す）
// 使い方: python3 tools/make_test.py index.html /tmp/zg && node tools/e2e/no_leftover.js /tmp/zg
const {chromium}=require('playwright');
const DIR=process.argv[2];const SK=Buffer.alloc(32,9).toString('base64'),TOPIC='gskr3s-'+'c'.repeat(24);
const PNG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});
 await ctx.addInitScript(({SK,TOPIC})=>{ if(sessionStorage.getItem('i'))return; sessionStorage.setItem('i','1'); localStorage.setItem('mtp_id_v1','aaaaaaaa11'); localStorage.setItem('mtp_pair_v1',JSON.stringify({sid:'p',h:1,peer:'bbbbbbbb22',peerName:'あいて',topic:TOPIC,rk:SK,sk:SK,at:Date.now(),exp:Date.now()+9e9})); },{SK,TOPIC});
 await ctx.route('**/*',async r=>{const u=r.request().url(); if(u.startsWith('https://zg.test/'))return r.fulfill({path:DIR+'/'+(u.split('/').pop().split('?')[0]||'index.html')}); return r.abort();});
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>{ if(!/ServiceWorker/.test(e.message)) errs.push(e.message); }); await pg.goto('https://zg.test/index.html'); await pg.waitForTimeout(3500);
 const idb=(db,store,op,v,k)=>pg.evaluate(({db,store,op,v,k})=>new Promise(res=>{ const r=indexedDB.open(db); r.onupgradeneeded=()=>{ try{ r.result.createObjectStore(store); }catch(e){} };
   r.onsuccess=()=>{ const d=r.result; if(!d.objectStoreNames.contains(store)){ d.close(); return res(-1); } const tx=d.transaction(store,'readwrite'), st=tx.objectStore(store); let out=null;
     if(v&&v.t==='OLD') v.t=Date.now()-2*86400000; if(v&&v.t==='NOW') v.t=Date.now();
     const q=op==='count'?st.count():op==='keys'?st.getAllKeys():st.put(v,k); q.onsuccess=()=>{ out=q.result; };
     tx.oncomplete=()=>{ d.close(); res(out); }; tx.onerror=()=>{ d.close(); res('err'); }; }; r.onerror=()=>res('openerr'); setTimeout(()=>res('timeout'),4000); }),{db,store,op,v,k});
 const pCount=()=>idb('zg-chat','p','count');
 const res={};
 await pg.evaluate((PNG)=>{ const w=document.getElementById('storage-warning'); if(w) w.hidden=true; __t.show('play'); __t.setTab('chat'); const now=Date.now();
   __t.S.chat.push({uid:'P1',mid:'',pid:'Ax1',from:'bbbbbbbb22',photo:true,data:PNG,at:now-60000,sent:true,n:11});
   __t.S.chat.push({uid:'P2',mid:'',pid:'Ax2',from:'bbbbbbbb22',photo:true,data:PNG,at:now-50000,sent:true,n:12});
   __t.S.chat.push({uid:'T1',mid:'Mt1',from:'bbbbbbbb22',text:'のこる',at:now-40000,sent:true,n:13}); __t.renderChat(true); },PNG);
 await pg.evaluate(()=>__t.chatSaveNow()); res.before=await pCount();
 // ① 1枚目だけ15分で消える
 await pg.evaluate(()=>{ const m=__t.S.chat.find(m=>m.uid==='P1'); m.rad=Date.now()-16*60000; __t.vanishSweep(); });
 await pg.waitForTimeout(500); await pg.evaluate(()=>__t.chatSaveNow()); await pg.waitForTimeout(300);
 res.after=await pCount(); res.chat=await pg.evaluate(()=>__t.S.chat.filter(m=>!m.sys).map(m=>m.uid));
 // ② 保管庫に前の記録がある → 開き直すと空
 await idb('zg-chat','a','put',{stores:{c:[1],p:[2]}},'moved:1'); res.aBefore=await idb('zg-chat','a','count');
 // ③ 受け箱: 読めない古い物と新しい物
 await idb('zg-sw-inbox','pin','put',{b:'zzzz-old',t:'OLD'},'o1'); await idb('zg-sw-inbox','pin','put',{b:'zzzz-new',t:'NOW'},'n1');
 await pg.reload(); await pg.waitForTimeout(6500);
 res.aAfter=await idb('zg-chat','a','count');
 res.inbox=await idb('zg-sw-inbox','pin','keys');
 res.pReload=await pCount();
 res.errs=errs; console.log(JSON.stringify(res));
 const ok=res.before===2&&res.after===1&&JSON.stringify(res.chat)===JSON.stringify(['P2','T1'])&&res.aBefore===1&&res.aAfter===0&&JSON.stringify(res.inbox)===JSON.stringify(['n1'])&&res.pReload===1&&!errs.length;
 console.log(ok?'OK: 消えたメッセージの写真・保管庫・読めない受け箱は残らない':'NG'); await b.close(); process.exit(ok?0:1);})();
