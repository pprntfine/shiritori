---
name: zg-perf-audit
description: とー君ニュースの軽さの点検。開くまでの時間・トークが長くなった時の重さ・埋め込み画像の大きさ・電池や通知に効く無駄な動きを測り、軽くできる所を見つける。持ち主に「重い」「遅い」「軽くして」と言われた時、大きい機能を足した後に使う。
---
# 軽さの点検（とー君ニュース）

index.html は約8.6MB（大半は base64 の画像）。**クイズ（QBANK・qz*・sq*）は触らない。とー君の絵は自作・描き直ししない（縮める・形式を変えるのは可、見た目が変わらないこと）。**

## 測る
1. 大きさの内訳: index.html の `data:image/...;base64,` を名前（`DOG_STK` のキー、`BG_ONE`、`PEEK`、`ZG_PHOTO` など）ごとに大きい順に並べる。赤ちゃんスタンプ（約5MB）が既知の候補。
   WebP の品質・大きさ（px）を下げて見た目が変わらないか、前後の画像を並べて確かめる。
2. 開く速さ: Playwright で `page.goto` から トップが出るまで・トークを開くまでの時間（`performance.now()`）。`window.__zgBootMs` も見る。
3. 長いトーク: `__t.S.chat` に 2000 通・写真 50 枚を入れて `renderChat(true)` の時間、スクロールの重さ。`renderChatFull` が毎回全部作り直していないか、大きい添付（`attachmentBigURL`）の使い回し。
4. 動き続ける物: `setInterval` を全部数え、裏に回っても動く物・1秒以下の物（`drainInbox` 1.2秒など）が必要か。電池と Android の節電に効く。
5. 保存: `chatSaveSnapshot` が毎回全部を暗号化していないか、写真・動画は `__ps` で1回だけか。

## 報告
「軽くなる量（MB・秒）」「見た目や動きが変わるか」「危なさ」を表に。直す時は通知・送受信の試験（zg-delivery-audit の一覧）も流す。index.html と sw.js の版を上げる。
