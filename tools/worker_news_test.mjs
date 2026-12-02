// v581: /news。①呼び出しが途中で切られても次の呼び出しで新しくなる（v580 までは「取りに行っている印」が残り古いまま）
// ②分類が7つ・記事が増えた ③写真は後から（og:image・Google ニュースは元の記事を探して）・/img は今のニュースの写真だけ
// 使い方: node tools/worker_news_test.mjs
const kv = new Map(); let feedVer = 1, calls = 0;
const rss = (tag, n, img) => '<rss><channel>' + Array.from({ length: n }, (_, i) => `<item><title>${tag}${feedVer}-${i}</title><link>${tag === 'GN' ? 'https://news.google.com/rss/articles/CBMiAB' + i + 'x' + feedVer : 'https://www3.nhk.or.jp/news/html/' + tag + feedVer + '_' + i + '.html'}</link><pubDate>${new Date(Date.now() - i * 60000).toUTCString()}</pubDate>${img && i === 0 ? '<media:content url="https://img.example/' + tag + '.jpg"/>' : ''}</item>`).join('') + '</channel></rss>';
globalThis.fetch = async (input, init) => {
  calls++;
  const u = String(input instanceof Request ? input.url : input);
  if (u.includes('nhk.or.jp/rss')) return new Response(rss('NHK' + u.match(/cat(\d)/)[1], 15, true), { headers: { 'content-type': 'application/xml' } });
  if (u.includes('news.google.com/rss/search')) return new Response(rss('GN', 25), { headers: { 'content-type': 'application/xml' } });
  if (u.includes('news.google.com/rss/articles/')) return new Response('<c-wiz data-n-a-sg="SIG" data-n-a-ts="123"></c-wiz>', { headers: { 'content-type': 'text/html' } });
  if (u.includes('batchexecute')) { const id = decodeURIComponent((init && init.body) || '').match(/CBMi[A-Za-z0-9_-]+/)[0]; return new Response(')]}\'\n[["wrb.fr","Fbv4je","[\\"garturlres\\",\\"https://www.topics.example/' + id + '.html\\",1]",null]]'); }
  if (u.includes('www3.nhk.or.jp/news/html/') || u.includes('topics.example')) return new Response('<html><head><meta property="og:image" content="https://img.example/og/' + encodeURIComponent(u.slice(-20)) + '.jpg"></head></html>', { headers: { 'content-type': 'text/html' } });
  if (u.includes('img.example')) return new Response(new Uint8Array([255, 216, 255, 0]), { headers: { 'content-type': 'image/jpeg' } });
  if (u.includes('finance.yahoo')) return Response.json({ chart: { result: [{ meta: { regularMarketPrice: 100, regularMarketTime: 1, gmtoffset: 0 }, timestamp: [1, 90000], indicators: { quote: [{ close: [99, 100] }] } }] } });
  return new Response('nf', { status: 404 });
};
const W = (await import(new URL('../worker/zatsugaku-push.js', import.meta.url))).default;
const stub = name => ({ async fetch(input, init) { const req = input instanceof Request ? input : new Request(input, init); const j = await req.json(); const k = name + '|' + j.k;
  if (j.op === 'get') return Response.json({ v: kv.has(k) ? kv.get(k) : null }); if (j.op === 'put') { kv.set(k, j.v); return Response.json({ ok: 1 }); } return Response.json({ ok: 1 }); } });
const env = { RELAY: { idFromName: n => n, get: id => stub(id) } };
let waits = []; const ctx = { waitUntil(p) { waits.push(p); } };
const base = 'https://zatsugaku-push.pprnt908.workers.dev';
const get = async q => { const r = await W.fetch(new Request(base + '/news' + q), env, ctx); return { s: r.status, j: await r.json() }; };
const settle = async () => { while (waits.length) { const w = waits; waits = []; await Promise.allSettled(w); } };
let ok = true; const chk = (n, c, x) => { console.log(n, JSON.stringify(x).slice(0, 200), c ? 'OK' : 'NG'); if (!c) ok = false; };
let r = await get('?fresh=1'); await settle();
const G = ['tokushima', 'shuyo', 'jiken', 'keizai', 'kokusai', 'sports', 'ent'];
chk('最初のニュース・7分類', r.s === 200 && G.every(g => (r.j[g] || []).length > 0), G.map(g => g + ':' + (r.j[g] || []).length));
const tot = G.reduce((a, g) => a + r.j[g].length, 0); chk('記事が増えた（前は最大26件）', tot >= 60, tot);
// 写真（後から。1回の呼び出しで外への通信が50までなので、数回の呼び出しで増えていく）
for (let k = 0; k < 4; k++) { await get(''); await settle(); }
r = await get(''); const im = G.map(g => g + ':' + r.j[g].filter(x => x.i).length);
chk('写真が付く（RSS・og:image・Google ニュースは元の記事から）', r.j.tokushima.filter(x => x.i).length >= 8 && r.j.jiken.filter(x => x.i).length >= 10, im);
chk('Google ニュースの記事の写真は元の記事の og:image', /img\.example\/og\//.test((r.j.tokushima.find(x => x.i) || {}).i || ''), r.j.tokushima[0]);
// ①切られた呼び出し：取りに行っている途中で放り出す（waitUntil を待たない）→ 古い分が返り、次で新しくなる
feedVer = 2; waits = [];
const cut = await get('?fresh=1');   // 今ある分（ver1）がすぐ返る
waits = [];                           // 裏の更新を「切られた」ことにして捨てる（実際は Workers が止める）
await new Promise(r => setTimeout(r, 25000));   // 20秒より古い「取りに行っている印」は捨てる
r = await get('?fresh=1'); await settle(); r = await get('?fresh=1');
chk('切られても次で新しくなる', /2-/.test(r.j.shuyo[0].t), r.j.shuyo[0].t);
// /img は今のニュースの写真だけ
const pic = r.j.jiken.find(x => x.i).i;
let ri = await W.fetch(new Request(base + '/img?u=' + encodeURIComponent(pic)), env, ctx); chk('/img 今のニュースの写真は返す', ri.status === 200 && /image/.test(ri.headers.get('content-type')), ri.status);
ri = await W.fetch(new Request(base + '/img?u=' + encodeURIComponent('https://evil.example/x.jpg')), env, ctx); chk('/img ほかの写真は断る', ri.status === 404, ri.status);
console.log(ok ? 'OK: /news' : 'NG'); process.exit(ok ? 0 : 1);
