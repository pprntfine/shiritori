---
name: zg-delivery-audit
description: とー君ニュースの「届き方」の点検。メッセージ・既読・通知が届かない・遅れる・2回来る、の原因になりやすい所を調べ、前に直した不具合が戻っていないかを試験で確かめる。持ち主に届き方の点検を頼まれた時、送受信・通知・既読まわりを変えた後に使う。
---
# 届き方の点検（とー君ニュース）

CLAUDE.md の v5xx の履歴（docs/history.md も）を先に読む。**直した不具合を戻さないことが一番大事。**
点検は読む・試験を流すだけ。直す物は一覧にして持ち主に選んでもらう。

## 1. 試験を流す（全部通ること）
`python3 tools/make_test.py index.html /tmp/zg` の後:
- 送受信: relay_basic・send_status・slow_relay・orphan_resend・ack_before_sent・manual_resend・refresh_button・send_then_close（すべて `bash tools/run_e2e.sh tools/e2e/X.js`）
- 既読: read_on_open（`CLOSED=1` も）・read_resend・read_while_closed
- 通知: notify_dup（`ROLE=guest` も）・notify_on_open・notify_viewing・notify_vanish・ios_bg_notify・relay_bell・hero_badge
- 写真・動画: photo_receipt（`NOTEXT=1 RETRY=1`）・big_photo・big_video
- sw.js: `node tools/sw_dup_test.mjs`・`sw_race_test.mjs`・`sw_badge_test.mjs`・`sw_idb_hang_test.mjs`
落ちたら、前の版（`git show HEAD~1:index.html`）でも落ちるかを比べてから原因を調べる。

## 2. 読んで探す所
- 送信の成功の印を、本当に届いた証拠（受領 `peerAck`/`ps`）より先に付けていないか（v527・v535 の型）。
- 中継所に残すか（`__keep`・`ntfyKeep`・`__noStore`）: 相手が閉じている間に必要な合図が MQTT だけで消えないか（v539 の型）。
- 通知を省く条件（`peerViewing()`）が「動いている」でなく「見ている」になっているか（v549）。
- pagehide・裏に回った時に送りかけを切っていないか（`zgSendPending`、v537）。
- 同じメッセージで通知が2回にならないか（tag・`tg`・`pt`・`pushChain`、v537・v555・v556）。
- 新しい合図の種類を足したら: `PRIV`・`NET_FILE_TYPES`・`hwmSeen` を飛ばす一覧・`finish` の一覧・削除の一覧に入れたか（v561 の att-part）。

## 3. 本番の記録（持ち主が「通知が来なかった」と言った時）
api.cloudflare.com のトークンが要る（`request_credential`。チャットに貼らせない）。
`POST /accounts/{id}/workers/observability/telemetry/query`（`view:"events"`、`timeframe` はミリ秒、filter `$metadata.service = zatsugaku-push`、limit ≤2000）。
`{"ev":"notify",...}` の行を時刻順（JST）に並べ、`box`（宛先の末尾3文字）ごとに `to`（apple/fcm の状態）・`gone`・`subs` を見る。
410 で登録が外れた後に `subs 0` なら、その端末の登録が消えている（Chrome 側の取り消し）。`POST /sub` の時刻で登録し直しを確かめる。
位置・IP などの個人情報は返事に書かない。終わったらトークンの削除をお願いする。

## 報告
「起きること」「どちらのスマホが上げると効くか」「確かめた範囲と実機で確かめてほしい点」を分けて、ふつうの文章で。
