// v562: 通知の登録（psrvSetup）の試験。index.html から psrvSetup だけを取り出し、偽のスマホ（pushManager）と偽のサーバーで動かす。
//  ① サーバーが「gone」（古くなった登録）と返したら、古い登録を外して新しく作り、もう一度送る
//  ② 通知の登録だけ失敗した時は、サーバーを「死んでいる」にしない（中継所は使い続ける）・あとでもう一度試す
//  ③ /key に届かない時だけ「死んでいる」にする
// 使い方: node tools/psrv_setup_test.mjs [index.html]
import fs from 'fs'; import vm from 'vm';
const src = fs.readFileSync(process.argv[2] || new URL('../index.html', import.meta.url), 'utf8');
const a = src.indexOf('async function psrvSetup(){'); const b = src.indexOf('/* ===== v451', a);
const code = src.slice(a, b);
function run(opts) {
  const log = { subs: [], unsub: 0, created: 0, dead: 0, alive: 0, timers: [] };
  let cur = { id: 'old', options: { applicationServerKey: new Uint8Array([1, 2, 3]).buffer }, toJSON() { return { endpoint: 'https://p/' + this.id }; }, async unsubscribe() { log.unsub++; } };
  const ctx = {
    console, Uint8Array, JSON, String, Date, btoa: s => Buffer.from(s, 'binary').toString('base64'),
    Notification: { permission: 'granted' },
    psrvGet: () => 'https://x.workers.dev', psrvDead: () => log.dead++, psrvAlive: () => log.alive++, relayMark: () => {},
    myBellTopic: async () => 'gskb-' + 'a'.repeat(28), unb64: () => new Uint8Array([1, 2, 3]), pushDiagSet: () => {},
    localStorage: { setItem() {} }, document: { visibilityState: 'hidden' }, S: {},
    setTimeout: (f, d) => log.timers.push(d), setInterval: () => {},
    swReg: { pushManager: {
      async getSubscription() { return cur; },
      async subscribe() { if (opts.subFail) throw new Error('fail'); log.created++; cur = { id: 'new' + log.created, options: { applicationServerKey: new Uint8Array([1, 2, 3]).buffer }, toJSON() { return { endpoint: 'https://p/' + this.id }; }, async unsubscribe() { log.unsub++; } }; return cur; } } },
    fetch: async (u, init) => {
      if (/\/key$/.test(u)) { if (opts.keyDown) throw new Error('down'); return { ok: true, json: async () => ({ key: 'AQID', relay: 1 }) }; }
      if (/\/sub$/.test(u)) { const ep = JSON.parse(init.body).sub.endpoint; log.subs.push(ep); return { json: async () => (ep === 'https://p/old' && opts.gone ? { ok: false, err: 'gone' } : { ok: true, n: 1 }) }; }
      throw new Error('?');
    },
  };
  vm.createContext(ctx); vm.runInContext(code + '; this.__f=psrvSetup;', ctx);
  return ctx.__f().then(r => ({ r, ...log, timers: log.timers }));
}
let ok = true; const chk = (n, c, x) => { console.log(n, JSON.stringify(x), c ? 'OK' : 'NG'); if (!c) ok = false; };
let x = await run({ gone: true }); chk('① gone → 外して新しく作り送り直す', x.r === true && x.unsub === 1 && x.created === 1 && x.subs.join() === 'https://p/old,https://p/new1' && x.dead === 0, x);
x = await run({}); chk('ふつう → 今の登録をそのまま送る', x.r === true && x.created === 0 && x.subs.length === 1, x);
x = await run({ gone: true, subFail: true }); chk('② 作り直しに失敗 → 死んでいるにしない・あとでもう一度', x.r === false && x.dead === 0 && x.alive === 1 && x.timers[0] === 60000, x);
x = await run({ keyDown: true }); chk('③ /key に届かない → 死んでいるにする', x.r === false && x.dead === 1, x);
console.log(ok ? 'OK: 通知の登録が古くなっても作り直す' : 'NG'); process.exit(ok ? 0 : 1);
