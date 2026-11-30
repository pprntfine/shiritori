// v568: /seen（相手のスマホに通知が届いた合図）。POST で置く・GET で見る・形が違うものは断る・同じ k は1つ・60件まで。
// 使い方: node tools/worker_seen_test.mjs
const W = (await import(new URL('../worker/zatsugaku-push.js', import.meta.url))).default;
const kv = new Map();
const stubFor = name => ({ async fetch(input, init) {
  const req = input instanceof Request ? input : new Request(input, init);
  const u = new URL(req.url); const path = u.pathname.replace(/^\/+/, '');
  if (path === 'kv') { const j = await req.json(); const key = name + '|' + j.k;
    if (j.op === 'get') return Response.json({ v: kv.has(key) ? kv.get(key) : null });
    if (j.op === 'put') { kv.set(key, j.v); return Response.json({ ok: 1 }); }
    if (j.op === 'del') { kv.delete(key); return Response.json({ ok: 1 }); } }
  return Response.json({ error: 'nf' }, { status: 404 });
} });
const env = { RELAY: { idFromName: n => n, get: id => stubFor(id) } }; const ctx = { waitUntil() {} };
const base = 'https://zatsugaku-push.pprnt908.workers.dev', BELL = 'gskb-' + 'c'.repeat(28);
const post = async b => { const r = await W.fetch(new Request(base + '/seen', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }), env, ctx); return { s: r.status, j: await r.json() }; };
const get = async b => { const r = await W.fetch(new Request(base + '/seen?b=' + b), env, ctx); return { s: r.status, j: await r.json() }; };
let ok = true; const chk = (n, c, x) => { console.log(n, JSON.stringify(x).slice(0, 160), c ? 'OK' : 'NG'); if (!c) ok = false; };
const K = 'A'.repeat(32), now = Date.now();
let r = await post({ b: BELL, k: K, a: now - 1000 }); chk('置ける', r.s === 200 && r.j.ok, r);
r = await get(BELL); chk('見える（時刻つき）', r.j.ok && r.j.seen.length === 1 && r.j.seen[0].k === K && r.j.seen[0].a === now - 1000, r.j);
r = await post({ b: BELL, k: K, a: now }); r = await get(BELL); chk('同じ k は1つ', r.j.seen.length === 1, r.j.seen.length);
r = await post({ b: BELL, k: '!abc123', a: now + 9e9 }); r = await get(BELL); const st = r.j.seen.find(x => x.k === '!abc123'); chk('しるし（!…）も置ける・未来の時刻はサーバーの時刻', !!st && Math.abs(st.a - Date.now()) < 5000, st);
r = await post({ b: 'gskb-bad', k: K }); chk('ベルの形が違う → 断る', r.s === 400, r.s);
r = await post({ b: BELL, k: 'a b<>' }); chk('k の形が違う → 断る', r.s === 400, r.s);
r = await get('x'); chk('GET もベルの形を確かめる', r.s === 400, r.s);
for (let i = 0; i < 70; i++) await post({ b: BELL, k: 'K' + String(i).padStart(5, '0'), a: now });
r = await get(BELL); chk('60件まで', r.j.seen.length === 60, r.j.seen.length);
const B2 = 'gskb-' + 'd'.repeat(28); r = await get(B2); chk('別のベルは空', r.j.ok && r.j.seen.length === 0, r.j);
console.log(ok ? 'OK: /seen' : 'NG'); process.exit(ok ? 0 : 1);
