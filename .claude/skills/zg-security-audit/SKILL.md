---
name: zg-security-audit
description: とー君ニュース（2人専用の暗号化チャット）の安全の点検。新しい機能を足した時・持ち主に「安全の点検」を頼まれた時に使う。平文の流出・端末に残る平文・裏に回った時の表示・リンクや写真からの漏れを調べ、直す候補を一覧にする。
---
# 安全の点検（とー君ニュース）

最初に CLAUDE.md の「絶対のルール」「持ち主が決めたこと」を読む。**仕様（アクセス履歴・あいず・2人だけの部屋・ホスト承認・暗号化必須）は弱めない。**
点検は読むだけ。直す物は一覧にして持ち主に見せ、選ばれた物だけ直す（直したら版を上げる）。

## 観点と調べ方（index.html・sw.js・worker/）
1. **外へ出る通信に平文がないか**
   - `fetch(` `new WebSocket(` `sendBeacon(` `Fast.pub` `Net.send` `Net.sendFile` `postStore` `storeFetch` `psrvPush` を全部たどり、本文・名前・ファイル名・mid 以外の中身が `seal`/AES-GCM を通らずに出ていないか。
   - 例外として許されるのは: 通知サーバーへの `/sub`（端末の登録）、`/key`、`/news`、ntfy の webpush 登録、短いしるし（`zgm:N:!…`）。
   - Worker の `console.log`（Workers Logs）に中身・暗号文・宛先の全文が出ていないか（`box` は末尾3文字だけ）。
2. **端末に平文が残らないか**
   - `localStorage.setItem` `sessionStorage` `indexedDB` `caches.open` の書き込みを全部見る。トーク本文・写真・下書き（`zg_draft1`）・大きい動画（`zg-bigv`）・ストーリーは2人の鍵（`S.sessKey`/`Net.key`）で暗号化されているか。
   - 記録系（`zg_msg_times`・`zg_nclose`・`zg_rg_map` など）は時刻と mid だけか。
3. **裏に回った時・タスク一覧でトークが見えないか**
   - `resumeToTop`・`#zg-shield`・`privacy_shield` の試験。新しい画面（シート・ダイアログ）を足したら visibilitychange で閉じるか（例: `#zg-br-sheet`）。
   - `window.__zgPicking` の例外（カメラ・写真選び）が長く残らないか（3秒で外れる）。
4. **リンク・写真・ファイルからの漏れ**
   - リンクは `noopener,noreferrer`、http/https だけ、`<a>` を作らない（`zgLinkify`）。`innerHTML` に相手の文字が入っていないか（`textContent` を使う）。
   - 添付の種類判定（`attachmentKind`）で HTML/SVG を開かないか。写真の位置情報（EXIF）が残らないか（canvas で描き直しているか）。
5. **部屋の決まり**: `ROOM_POLICY`、3人目（`thirdPartyAlert`）、`privateIncoming`/`privateCurrent` の確かめが新しい受け取り処理（`case '…'`）に入っているか。
6. **トークン**: リポジトリ・コミット・tools に鍵やトークンが無いか（`git grep -nE "Bearer [A-Za-z0-9]|api_key|secret"`）。

## 試験
`python3 tools/make_test.py index.html /tmp/zg` の後、`node tools/e2e/privacy_shield.js`（run_e2e）・`link_open.js`・`draft_keep.js`・`bash tools/run_e2e.sh tools/e2e/relay_basic.js`（EVIL rejected が true）。

## 報告のしかた
持ち主には「危ない度（高・中・低）」「何が起きうるか（ふつうの言葉で）」「直すとどうなるか（使い方が変わるか）」の表で。漢字かな交じり・スペースなし。個人情報は書かない。
