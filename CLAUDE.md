# とー君ニュース（旧 雑学王 / zatsugakuou）引き継ぎメモ  ― 現在 v593

## これは何か
見た目は「とー君ニュース」（ニュースアプリ。v460 までは「雑学クイズ」アプリ）。中身は **2人専用の暗号化チャット**（メッセージ・写真・ライブ映像・電話）。
トップを5回タップすると裏メニュー → 部屋づくり／トークに入る。**この隠し入口は絶対に壊さない。**
持ち主は日本語話者。**v486 から画面の文言は「漢字にできるところは漢字・単語の間にスペースを入れない」普通の文章**（例:「相手を待っています」）。
以前の「ひらがな多め・スペース区切り」は持ち主に「AI感がある」と言われてやめた。新しい文言も普通の文章で書く（とー君キャスターの関西弁はそのまま）。

## 引き継ぎ（会話で決めた約束・進め方。最初に必ず読む）
**進め方**
- 持ち主は**スマホしか持っていない**。説明はやさしく短く、手順は1つずつ。返事も「漢字かな交じり・スペースなし」の普通の文章で書く。
- 公開は **作業ブランチ `claude/claude-md-continuation-ptxzv8` と `main` の両方へ push**（持ち主が「main に直接入れて」を選んだ）。PR は作らない。
  コミットの末尾には、その時の指示どおりの Co-Authored-By / Claude-Session を付ける。
- 更新のたびに版番号（4か所）を上げ、**「index.html と sw.js の2つを上げてください」** と伝える。2人とも上げないと効かない変更（写真の大きさ・通知文など）はそう書く。
- 実機でしか分からないもの（通知・電話の音・キーボード・iPhone の挙動）は、ここでは確認できない。確認した範囲と、持ち主のスマホで確かめてほしい点を分けて報告する。
- 直す前に原因を調べ、再現できない時は「再現できなかった」と正直に書く（v479・v489）。

**安全のルール**
- Cloudflare などのトークンは**チャットに貼らせない**。`request_credential`（安全な入力欄）だけで受け取る。使い終わったら持ち主に**削除をお願いする**（今回のトークの期限は 2026-11-22）。
- 持ち主の写真・画面に写った住所や名前などの個人情報は、返事やコミットに書き写さない。
- 相手のアクセス履歴・「あいず」・2人だけの部屋の仕組みは仕様。弱めない。

**持ち主が決めたこと（勝手に戻さない）**
- 電話の通知は**今のまま**（アプリを開いている時だけ着信画面。閉じている時は何も届かない）。変えるなら「閉じている時にニュース風の通知」を提案済み（まだ希望なし）。
- メッセージの通知文は**ニュース風**「新しい記事があります」（見た目をごまかす目的。v528 で「新しいニュースが更新されました」から変更）。電話・開いた・入室の通知文はそのまま。
- キャスターは**v569 から 3D のとー君（マイクを持って口をぱくぱく・体が小さく揺れる）**（持ち主が Canva の絵を見て「更新して」）。それまでは机とマイクの とー君が揺れるだけ。芸・小物・あっかんべーの絵は出さない。（例外: ⑰ウインクのスタンプは舌を出した3Dで持ち主OK＝2026-12-01。手は顔に付けない）とー君の絵は自作しない。
- とー君の読み上げ（声でしゃべる）は**いらない**（2026-11-18。スマホの読み上げ声で試聴ページを作ったが、男の子の声にならず不要と判断）。
- クイズは一切いらない（コードは残すだけで触らない）。「相手が手でアプリを開きました」の黒いお知らせは出さない。
- 画面の文言は漢字かな交じり・「AI感」を出さない。トップ5回タップの裏メニューは絶対に壊さない。
- トーク画面の上は**1行**（ランプ・相手の名前＋合図、右に **更新・ライブ・カメラ・電話・名前** の順。更新は v531 で持ち主が「上の段」を選んで追加。名前を押しても受け取り直しはしない＝v560）。やめる・トップ・選択・相手のアイコン・「2人だけ」の帯は出さない（v512/v514）。合図は持ち主の判断で残す。下の段は メニュー・スタンプ・表示・削除・TikTok（ライブ・電話は上へ移した。「表示」は v591）。「選んで消す」はどこにも出さない（v514）。ライブは押すと「ライブ配信を開始しますか？」と確かめる。
- アプリを離れたら（ホーム・タスク一覧）トークは見せない。裏に回ったらその場でトップへ（v512）。
- ストーリーは**出さない**（v526。持ち主「画質が悪いのでいらない」）。v515〜v521 のコードは残し、CSS で `#zg-st-bar` などを隠しただけ。戻す時はその1行を消す（画質は写真長辺1920・約1.8MB）。
- 上のカメラはスマホ本物のカメラアプリで撮る（v517）。メニューの「カメラ」（アプリ内カメラ `#btn-photo`）は出さない（v525。ボタンは CSS で隠しただけ）。メニューは 写真・動画・設定・通知。
- メッセージの中のアドレスは押すと開く（v559）。開くブラウザは設定「リンクを開くブラウザ」で端末ごとに選ぶ（標準・各ブラウザ・毎回選ぶ）。開いて戻るとトップ（トークを隠す決まりは変えない）。
- マイクは**入力欄の左端にいつもある**（v541 で持ち主が右端→左端に変更）。**入力欄の右端は絵文字ボタン**（押すと絵文字を選ぶ画面 `#zg-emo`、押した絵文字をカーソルの所に入れる。送るのは送信ボタン）。送信ボタンはいつも送信（v513。v512 の「空なら送信ボタンがマイク」は持ち主に「やりにくい」と言われてやめた）。声で文字を打つだけで声は送らない。**絵文字の一覧は LINE と同じく入力欄の下（キーボードの場所）に出る**（v545。開くとキーボードを閉じ、入力欄を押す／絵文字ボタンをもう一度押すとキーボードに戻る）。声の文には内容に合う絵文字を自動で付ける（設定で切れる）。

**環境**
- この作業環境から `*.workers.dev` へは届かない。送受信は `tools/run_e2e.sh`（手元で中継所を立てる）で確かめる。Cloudflare の Worker は 2026-11 時点でデプロイ済み（変更したら API で書き込む必要があり、トークンが要る）。
- 次に聞かれそうな未着手: 閉じている時の電話通知、赤ちゃんスタンプ（約5MB）の軽量化。
- **確認済み（2026-11-20 06:45 JST）**: 11/19(UTC) の部屋の DO の書き込みは 15,151 行（うち 8,950 行は 02 時台の前日分の掃除）、読み出し 47,347 行。上限（書き込み10万）の約15%で正常。v508/v509 の直しは効いている。
  確かめ終わったので、**持ち主にトークンの削除をお願いした**（場所: Cloudflare「アカウントの管理」→「アカウント API トークン」→「…」→削除）。次に Worker を書き換える時は `request_credential` でもらい直す。

**Cloudflare の Worker を書き換える手順（`worker/zatsugaku-push.js` を変えた時だけ。アプリだけの更新では不要）**
1. `request_credential` で api.cloudflare.com 用のトークンを持ち主にもらう（権限: Workers Scripts 編集・Workers KV 読み取り・Account Analytics 読み取り。トークンはチャットに貼らせない）。
   保存後は、リクエストに `Authorization: Bearer proxy-injected` と書けば、プロキシが本物に差し替える。確認は `GET /accounts/{id}/tokens/verify`。アカウント ID は `GET /accounts` で分かる。
2. 書き込みは `PUT /accounts/{id}/workers/scripts/zatsugaku-push`（multipart）。`metadata` に `main_module`、`compatibility_date`、
   bindings = `RELAY`（`durable_object_namespace`、class `ZgRelay`）と `SUBS`（`kv_namespace`、`GET /accounts/{id}/storage/kv/namespaces` で名前 SUBS の id）。**migrations は付けない**（作成済み）。
3. 1分ごとの Cron は **2026-11-18 に持ち主が削除した（今は無し）**。ニュースの先取りだけの用途で、無くても `/news` は呼ばれた時に取る。戻す時だけ `PUT /accounts/{id}/workers/scripts/zatsugaku-push/schedules`（`[{"cron":"* * * * *"}]`）。
4. 状況の確認は GraphQL（`workersInvocationsAdaptive`、`durableObjectsInvocationsAdaptiveGroups`）で、エラー数・呼び出し数が見られる。この環境から workers.dev へは届かない。
5. 終わったら**持ち主にトークの削除をお願いする**。
6. `metadata` の見本だった `/tmp/claude-0/meta2.json` は前のチャットの作業環境にだけあった（リポジトリには無い）。作り直す時は: `{"main_module":"zatsugaku-push.js","compatibility_date":（今の本番の値。`GET /accounts/{id}/workers/scripts/zatsugaku-push/settings` で確かめる）,"bindings":[RELAY と SUBS],"observability":{"enabled":true,"head_sampling_rate":1}}`。observability を付け忘れると Workers Logs が止まる。

## 前のチャットからの引き継ぎ（2026-12-04 夜。新しいチャットはここから）
- 前のチャットは長くなったため、持ち主の依頼で新しいチャットに移った。**持ち主は何もしていない**（引き継ぎの作業は不要）。最新は **v593**（2026-12-05、このチャットの作業ブランチ `ccr-12c4bbff-qfbh9b` と main に push 済み）。
- 新しいチャットでも、そのチャットで指定された作業ブランチと main の両方へ push する（指定が無ければ今までどおり上の2つ）。
- 持ち主のスマホで確かめてもらっている途中のこと（返事が来たら対応する）:
  - v589/v590「消えたメッセージを見る（12時間以内）」: ホストだけ・見るだけ・相手（iPhone）には絶対に何も送らない／戻さない（持ち主の強い約束）。v590 で500件を超えた新しい分も出るように直した。最近の分まで出るか聞く。
  - v588 メッセージの時刻の「🔔 通知が鳴った」が /seen から入るか。
  - v587 開いた時の緑ランプの一瞬の点灯が消えたか。
  - v582〜v585 3回の早押し（0.3秒間隔）と、バージョン欄3秒長押しの本人確認（Android は指紋＝持ち主が「2」を選んだ）。
  - v577〜v581・v586 トップ（白い地・本物のニュース写真・7分類）。
- 持ち主が決めたこと（このチャットで）: 中継所に残す時間は**12時間のまま**（延ばさない）。12時間を過ぎたメッセージは戻せないと説明済み。
- Cloudflare: 2026-12-04 に使用量を確認（12/3 UTC: 全アプリ合計 約2.4万回/10万、とー君ニュース 7,624回、DO 書き込み 19,636行/10万、エラー0）。同じアカウントの別アプリ「brave-douga」が 12/3 に約1.6万回（17時台 JST に約8,400回・計算時間超えのエラー563）＝上限は全アプリ合計なので注意。そのアプリには触らない。
- **Cloudflare のトークンは 2026-12-04 時点でまだ有効**。何度も削除をお願いしている。次に使う時は `GET /accounts/{id}/tokens/verify` で確かめ、使い終わりに削除をお願いする。

## 別のアプリ: ライブカメラ
とー君ニュースとは**無関係の別アプリ**。2026-11-21 に持ち主の希望で**別のリポジトリ `pprntfine/livecam` へ履歴ごと引っ越し**、ここからは消した。
とー君ニュースの作業では触らない・持ち主への返事にも出さない。ライブカメラの依頼は、そのリポジトリを選んだ別のチャットで受ける。

## ファイル構成（すべて同じフォルダに置く／静的ホスティング）
- `index.html`  本体。1ファイル（約12.5MB、v571）。大半は埋め込み画像(base64)。コードは約1.5MB・約1.3万行。
- `sw.js`  通知用 Service Worker。本文は復号しない（暗号文だけIndexedDB `zg-sw-inbox/pin` に保存）。互換契約なので形式を変えない。
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`  PWA用（v461 から とー君のアイコン）。
- `tools/` 確認用の道具（`tools/README.md`）。構文チェック・テスト用ビルド・2台の送受信テスト（wrangler dev の中継所つき）。公開はしない。
- `worker/` 自分専用サーバー（Cloudflare Worker＋Durable Objects）。通知(/key /sub /push)と中継所(/r/)。`zatsugaku-push.js`、`wrangler.toml`、持ち主向けの手順 `README.md`。

## 絶対のルール
1. **更新のたびに版番号を1つ上げる。** 場所は2つのファイルで計4か所:
   - `index.html`: `バージョン <b id="ver">vNNN</b>`（トップ画面）と、設定画面の `<b>vNNN</b>`（同じ数字に）
   - `sw.js`: `SW_VERSION='vNNN'` と `SHELL_CACHE='zg-vNNN-shell'`
   - **sw.js を書き換えたら、中身が空になっていないか必ず確かめる**（`wc -c sw.js` と `node --check sw.js`）。v456〜v459 は
     Python の `open('sw.js','w').write(open('sw.js').read()…)` で先に空にしてしまい、0バイトのまま公開していた（通知が届かない）。
   - 持ち主は画面の版番号で「更新できたか」を確認する。変えたら「index.html と sw.js の2つを上げてください」と伝える。
2. クイズは**v565 で問題（雑学バンク `Q(`・`P(` 約1,800行）を削除した**（2026-11-29 持ち主「クイズはまったく使用しないので削除して」）。関数（qz*・sq*・qBuild・小さい QBANK）は他の所が読むので残置（空でも壊れない）。
3. 部屋は2人まで・ホスト承認必須・暗号化必須（`ROOM_POLICY`）。緩めない。
4. 端末の「あいず」の比較で相手を確かめる設計。表示を消さない（`sasLabel()`）。v472 から あいず は いつも `S.keyMark`（2人の鍵 sk のハッシュ、`refreshKeyMark()`）。
   入室時の `S.sas`（ECDHのハッシュ）とは別の文字になるので、混ぜて表示しないこと（混ぜると2台で ちがって見える）。
5. 外部通信は中継サーバー（ntfy.sh、公開MQTT）経由の暗号文のみ。内容を平文で送らない。
6. 既存CSSは `!important` が何層にも重なっている。見た目の変更は末尾の `<style id="v447-polish">` に、強い詳細度で足す（古い規則を書き換えない）。

## 持ち主の希望で変えた点（履歴）
- v441〜v520 の履歴は長いので **`docs/history.md`** に移した（読み込みを軽くするため）。不具合の原因調べ・試験の名前（`tools/e2e/…`）を探す時は、そこを検索すること（例: `grep -n 'v497' docs/history.md`）。
- v521 ストーリーでその場で撮れるように（持ち主: 今は写真を選ぶことしかできない）。自分の丸の＋（と見る画面の＋）で下から `#zg-st-sheet`（📷写真を撮る・🎥動画を撮る・🖼写真・動画を選ぶ・キャンセル）。
  撮るは本物のカメラアプリ（`#zg-st-camp` image/*・`#zg-st-camv` video/*、どちらも capture="environment"）。開く間は `window.__zgPicking` でトークを隠す処理がトップへ戻さない。撮れたら今までどおり `stOpenEditor`（文字・スタンプ→投稿）。
  試験 `tools/e2e/story_capture.js`（1台）。story・privacy_shield も通過。
- v522 「カメラで撮って送ると、トップ画面に戻る」（持ち主）。再現: カメラアプリから戻る時、Android では写真の受け取り（input の change）が「戻った」合図（visibilitychange・pageshow）より先に来ることがある。
  change で `__zgPicking=0` にしていたため、その後の `resumeToTop`（戻って0.12秒後）が「カメラから戻った」と分からずトップへ戻していた（上のカメラ・写真選び・ストーリーのカメラすべて）。
  → change では `zgPickDone()`（`window.__zgPickDone`）で3秒だけ守ってから外す。visibilitychange の解除も、新しい印を消さないよう時刻を確かめて3秒後に。
  試験 `camera_native.js` に⑤（change が先でもトークのまま・3秒後に解除）、`story_capture.js` ⑥を新しい動きに。story・privacy_shield・relay_basic も通過。
  ※ Android の Chrome がカメラの間にメモリ不足で読み込み直した時は、トップから始まり写真も届かない（アプリ側では防げない）。
- v523 「写真を送って相手が見ても、送信済みのまま」（持ち主）。原因: 写真・ファイルは送信の返事が遅い・失敗に見えると `sendPhoto`／`sendAttachment` が送り直し、そのたびに封筒の番号 `msg.n` を新しくしていた。
  相手は最初の分（前の番号）を受け取って受領・既読を返し、送り直しの分は同じ写真（pid）として捨てて受領を返さない。送った側は今の番号と合わず、写真には文字の `mid` も無いので「送信済み・相手の受信待ち」のままだった。
  直し: (1) 送る側 `msgSetN(msg,env)` が前の番号を `msg.oldN`（20件まで、保存 `on`）に覚え、`exactReceipt(ns,read,ids,ps)` は今の番号・前の番号・写真/ファイルの pid（`ps`）のどれでも合わせる。
  (2) 受け取る側は ack と read に `ps`（写真・ファイルの pid）を載せ、送り直しで来た同じ写真・ファイルにも受領を返す。
  送る側だけ上げても(1)で直る。2人とも上げると、前から「送信済み」のまま残っていた写真も、相手が次に既読を返した時に pid で既読になる。
  再現 `tools/e2e/photo_receipt.js`（`NOTEXT=1 RETRY=1`: 1回目は届いたのに失敗に見える＋相手の受け取りが6秒かかる）: v522 は「送信済み・相手の受信待ち」のまま、v523 は既読。relay_basic・photo_2000・send_status なども通過。
- v524 「メッセージ1通に通知が複数、数分後に」（持ち主。持ち主＝Android のホスト、相手＝iPhone のゲスト）。再現 `tools/e2e/notify_dup.js`: 1通につき2回だった。
  原因: ホストは app-live を送らないので、相手は送った瞬間に通知（/push → sw.js が出す）を送る。一方、Android では裏に回ったアプリの画面もしばらく生きていて（または止められて数分後に動き出し）、
  中継所・sw.js から受け取ったメッセージで `notifyIncoming` が自分でも通知を出していた（v520 で見ている時も出すようにしたので、見ている時も重なり得た）。
  直し: sw.js はメッセージの通知を出した時刻を cache `zg-count` の `pt`（20件）に残す。画面の `notifyIncoming` は5秒待ってまとめ、15分以内のまだ使っていない `pt`（使った分は localStorage `zg_ni_used`）があれば
  1つ使ったことにして自分では出さない（数字・バッジだけ合わせる。見ている時は sw.js の通知を6秒後に消す）。足りない分だけ `notifyIncomingNow`（以前の中身）で出す。
  相手が「開いている」と見て /push を送らなかった時（受け取る側がゲスト）は `pt` が無いので、画面が今までどおり1回出す（`ROLE=guest` で確認）。
  試験: notify_dup（ホスト側 v523: 2回 → v524: 1回、凍結して後で動き出す場合も1回）・`ROLE=guest`（1回）・notify_viewing（6秒待つように変更）・relay_basic・send_status・sw_badge_test。
  ※ 受け取る側の変更。**通知が重なるのを止めるには、受け取る側（持ち主）が上げれば効く**。
- v525 メニューの「カメラ」を出さない（持ち主: 上にカメラがあるのでいらない）。v447-polish に `html body #chat-tools button#btn-photo{display:none!important}`。DOM とアプリ内カメラのコードは残す。メニューは 写真・動画／設定／通知 の3つ。
- v526 ストーリーを出さない（持ち主: 画質が悪いのでいらない）。v447-polish に `#zg-st-bar,#zg-st-sheet,#zg-st-edit,#zg-st-view{display:none!important}`。コード・受け取り処理は残す（相手が古い版で投稿しても見えないだけ）。トーク画面の上は ランプ・相手の名前＋合図 から始まる。
- v527 「送信中…のまま。たびたびなる」（持ち主・Android のホスト）。設定の「通知の届き方を点検する」（`#pf-ptest`）の ⑯ は **送信待ち 0件なのに送信中** だった。
  再現 `tools/e2e/ack_before_sent.js`: 中継所への POST は届いたのに、こちらへの返事が10秒の打ち切りより遅い（弱い電波）。相手は受け取って受領・既読を返す → `exactReceipt` が送信待ちから外す →
  その後こちらの送信は失敗扱い（`onDoneF(false)`）で `m.sent=false` のまま。送り直す物が無く、`metaText` は `sent===false` を既読より先に見るので「送信中…」のまま残った（v526: 既読なのに送信中 → v527: 既読）。
  直し: `exactReceipt` で受け取られた分は `sent=true`。`metaText` は相手の受け取り・既読（`peerAck`/`read`）があれば送信中・失敗より先にそれを出す（前の版で送信中のまま保存された分も表示が直る）。
  送る側だけの変更（**持ち主が上げれば効く**）。relay_basic・send_status・slow_relay・photo_receipt も通過。
- v528 「pprntfine.github.io から不正な疑いのある通知が送信されました」と Chrome（Android）がよく出す（持ち主）。Chrome の詐欺通知の判定と思われる（判定の中身は非公開）。
  対策: メッセージの通知文を「新しい記事があります」に（持ち主が選んだ。題は「とー君ニュース」のまま。sw.js と画面の `notifyIncomingNow` など4か所）。点検ボタン（`#pf-ptest`）が30秒に6回テスト通知を送り直していたのをやめ1回に。
  **通知文は送る相手のスマホが出すので、2人とも上げると効く**。持ち主には Chrome の注意で「登録解除」「ブロック」を押さないよう伝えた。消えたかは持ち主の確認待ち。sw_badge_test・notify_dup・relay_basic 通過。
- v529 「今の送信中のメッセージはどうしたら届く？」（持ち主）。v527 の直しでは足りない分があった:
  (1) 前の版で「送信中」のまま保存され、送信待ち（outbox）にも無いメッセージは、送り直す物が無く本当に届かないまま止まる。→ `flushOutbox` の最初に、自分の文字メッセージで `sent===false`・受領なし・送信待ちに無い物を送信待ちに戻す（相手は同じ mid を二重に出さない）。
  (2) 読み込み直すと `peerAck` は戻らず `acked`（受領証でしか立たない）だけ残る → `metaText` の「受け取り済み」判定に `acked` も入れた。
  再現 `tools/e2e/orphan_resend.js`（取り残しを作って読み込み直す）: v528 は送信中のまま → v529 は届いて「未読」。ack_before_sent・relay_basic・send_status・photo_receipt・slow_relay・notify_dup も通過。送る側だけの変更（持ち主が上げれば効く）。
- v530 「送信中を手で更新できない。送った側も受け取る側も」（持ち主）。見た目は増やさず、押せる所を2つ作った（`zgManualRefresh`、`sendAgain` の上）:
  ・自分の吹き出しの下の「送信中…」「相手の受信待ち」「未確認」の文字を押す → その場で送り直す（中継所の10秒休み `Relay.badUntil` を解き、送り中の印を外して `sendAgain`。写真は `retryPhoto`）。「もう一度送っています」と出る。
  ・トーク画面の上の相手の名前（`.zb-peer`）を押す → 中継所に残っている分を取りに行く（`Net.poll`・`Relay.poll`・`Fast.probe`）＋送り直し。「メッセージを確かめています」と出る。
  試験 `tools/e2e/manual_resend.js`（送る側をオフラインにして送信中にし、戻した直後に押す）: v529 は3秒以上送信中 → v530 は0.25秒で送信済み。orphan_resend・ack_before_sent・relay_basic・send_status・photo_receipt・notify_dup も通過。
- v531 「更新するところがあって、押したら送れていない分は送れる・送れた分は何もしない、はできない？」（持ち主。置き場所は持ち主が「トーク画面の上の段」を選んだ）。
  上の段の一番左に丸い矢印の「更新」ボタン `#zg-hd-ref`（押すと矢印が1回まわる）。中身は v530 の `zgManualRefresh`（`window.__zgRefresh`）: 送れていない分だけ送り直し（取り残しも v529 で拾う）、写真も、中継所に残っている分を取りに行く。送れた分は送り直さない（相手は mid で二重に出さない）。
  幅は 390px・360px で上の段に収まるのを画像で確認。試験 `tools/e2e/refresh_button.js`（オフラインで送信中→戻して更新→0.25秒で送信済み・相手の画面に1つずつ）。manual_resend・orphan_resend・relay_basic・send_status・notify_dup も通過。v530 の「文字を押す・名前を押す」も残している。
- v532 「電話の記録も既読後15分で消えるように」（持ち主）。電話の記録（`callLog` の sys 行、各端末だけにある）は、**トーク画面で見た時**に時計 `rad` を入れ（`vanishSweep`、見ていない間は始めない）、15分で消す。
  `rad` は保存（`ra`）・復元する。設定の「既読から15分で消える」がオフなら消さない。相手へ消す合図は送らない（記録は相手の端末に別にある。相手も上げれば相手の分も消える）。
  試験 `tools/e2e/calllog_vanish.js`（1台）: v531 は時計が始まらず残る → v532 は見た後に時計・読み込み直しても同じ・16分前で消え文字は残る。call_log・relay_basic・send_status・orphan_resend も通過。
- v533 「今残っている電話の記録が消せない」（持ち主）。原因: 下の段の「削除」（`#btn-delchat` → `delChatAll`）が sys 行をすべて残すため、電話の記録（`callLog`）だけ消えずに残り、保存し直されていた。
  → `delChatAll` は `callLog` も消す（ほかの sys 行は従来どおり）。試験 `tools/e2e/delchat_calllog.js`（1台）: v532 は2件残る → v533 は0件・読み込み直しても0件。calllog_vanish・call_log・relay_basic も通過。
- v534 「電話の記録を相手からも消して。自分の分はもう消してしまったので、こちらから消してあげたい」（持ち主）。新しい合図 `cl-clear`（`{at}`）・`cl-clear-ack`（`clClearAsk`/`clClearFlush`/`receiveClClear`、`purgeSend` の前）:
  ・「削除」（`delChatAll`）を押すと、その時刻 `at` を localStorage `zg.clclear1` に覚え、相手の `cl-clear-ack` が来るまで10分ごと（開いている間）に送る（最大3日。相手が閉じていても中継所に12時間残る分で届く）。
  ・受け取った側は `at` までの電話の記録（`callLog`）だけ消す。メッセージは消さない。`at` が未来すぎる合図は無視。相手が古い版なら無視される（壊れない・こちらは送り続ける）。
  ・この版を入れて最初に開いた時に1回だけ（`zg.clclear_boot`、つながるまで最大約3分待つ）自動で送る＝すでに自分の分を消した持ち主の代わり。
  試験 `tools/e2e/calllog_clear_peer.js`（2台。普通・`BOOT=1`・`OLD_DIR=` の3通り）。delchat_calllog・calllog_vanish・call_log・relay_basic・send_status・notify_dup・orphan_resend も通過。**相手の分は相手も v534 に上げると消える**（v532 の見てから15分でも消える）。
- v535 「相手がアプリを開いた記録はあるのに既読が付かない（送信済み（未確認）のまま）」（持ち主。アクセス履歴に「トーク画面を開きました／既読なし」）。
  再現 `tools/e2e/read_on_open.js`（`CLOSED=1`: 相手がアプリを閉じている間に送る→相手が開く→トップ→トーク画面）: v534 は既読が付かない。
  原因: 開いた直後は中継所の道（`relayAnyBase()`）がまだ無く、即時路（MQTT）も無いことがある。その時の `read` は中継所に残らず（ntfy へ行くだけ）届かないのに、`Net.send` は成功を返すので `S.readSent` が進み、二度と送られなかった。
  直し: `maybeSendRead` は、送る時に中継所か即時路が無ければ成功の印を付けず4秒後に送り直す（同じ既読は最大12回まで）。トーク画面が見えている間は3秒ごとに、まだ伝えていない既読があれば送る。**既読を送る側（相手）の変更なので、相手が上げると効く**。
  relay_basic・send_status・photo_receipt・notify_dup・orphan_resend・refresh_button・ack_before_sent も通過。
  ※ 同じ時に「ホストがアプリを開くとホストに通知が来る気がする」も調べたが再現できなかった（ゲストの送り直しが通知を出す仮説は v534 でも出ず、直しは入れていない）。持ち主に Android の「通知の履歴」で文と時刻を見てもらうようお願いした。
- v536 「届いているならなぜ15分後に消えない？　メッセージは確実に届けて、既読したらきちんと既読と表示してほしい（重要）」（持ち主）。
  15分で消える時計は、送った側では**相手の既読が届いた時**に始まる。既読が届かなかったので消えなかった（v535 の不具合の結果）。
  強化: v320 の10秒ごとの受領証の返しなおし（トーク画面以外でも見えている間）で、この端末で読んだ分（既読の時計 `rad` が入った相手のメッセージ）は `ack` ではなく `read` を返しなおす（`__noStore`、時刻 `at` は読んだ時刻）。
  受け取った側の `plogMarkRead` は同じ時刻を二度記録しない（アクセス履歴が増えない）。試験 `tools/e2e/read_resend.js`（最初の既読を落とす）: v535 は「未読」のまま → v536 は20秒以内に既読。
  read_on_open（CLOSED=1）・relay_basic・send_status・photo_receipt・notify_dup・ack_before_sent・orphan_resend・refresh_button も通過。**既読を返す側（相手）と受ける側（持ち主）の両方が上げると確実**。
  ※ 既読の時計は設定「既読から15分で消える」がオンの時だけ入るので、オフの端末では返しなおしは受領証のまま（既読は最初の1回＋v535 の送り直し）。
- v537 「メッセージが詰まって通知が遅かった（相手→持ち主、持ち主は閉じていた、20分後とか）」「以前から1通に通知が2回来る」（持ち主）。中継所は正常（GraphQL でエラー0）。
  原因1: `pagehide` で `Net.close()` していたため、送ってすぐアプリを閉じる（iPhone は pagehide が来る）と、送りかけのメッセージと相手への通知が切られ、次に開くまで出なかった。
  再現 `tools/e2e/send_then_close.js`（送って0.05〜1秒後に pagehide＋凍結）: v536 は20秒の間に通知0回・中継所0回、次に開いた後に1回 → v537 は通知1回・中継所2回（すぐ）。
  直し: `zgSendPending()`（送り中・未送信の送信待ち・送りかけの通知 `window.__zgPushPend`・送信の行列）がある間は pagehide で切らない。
  原因2（通知2回）: 相手の通知は自分の通知サーバー（`psrvPush`）で送り、返事が取れないと予備の ntfy でも送る（`viaNtfy`）・20秒後などに送り直す。アプリが止められて返事だけ失うと、同じ通知が2回届いていた。
  直し（sw.js）: メッセージの通知（tag `zgs-…`）を出したら cache `zg-count` の `tg`（30件・30分）に覚え、同じ tag の2回目は `silent:true`・`renotify:false`・震えなしで同じ通知を置き換えるだけ（Chrome は通知を出さないと既定の通知を出すので、出さないのではなく静かに置き換える）。`pt` にも足さない。試験 `tools/sw_dup_test.mjs`（v536 は pt が3つ）。
  **原因1は送る側（相手の iPhone）、原因2は受ける側（持ち主の Android の sw.js）の変更。2人とも上げると効く**。notify_dup・relay_basic・send_status・read_resend・refresh_button なども通過。
- v538 「通知が2回来るタイミングが分かった: 1通来る→通知→自分がアプリを開く→もう一度通知」（持ち主）。
  再現 `tools/e2e/notify_on_open.js`（持ち主が閉じている間に1通→sw.js の通知→AGE 分後に開く）: v537 は 2分後なら0回、**20分後は画面がもう一度通知**（v524 の `pt` の有効が15分だった）。
  直し: (1) `notifyIncoming(at)`: アプリが見えている時に届いた、1分より前に送られた分（閉じている間の分）は通知を出さず数字だけ合わせる（トークの受け取りから一番新しい `at` を渡す）。(2) `pt` の有効を12時間に（中継所に残る間）。
  AGE=2/20/300 で0回。notify_viewing（見ている時の新着は今までどおり通知）・notify_dup・relay_basic・send_status・send_then_close も通過。受け取る側（持ち主）の変更。
- v539 「既読がうまくいかない。最後のメッセージは既読が付かないまま、朝 6:50 にはもう消えていた」（持ち主）。消えたのは相手側の「15分で消す」の合図（`purge`・中継所に残る）が届いたため＝相手は前の晩に読んでいた。
  原因: `post` は即時路（MQTT）で送れたら、保存対象（`ntfyKeep`）でない `read`・`ack` を中継所に残さず終わっていた。送った側がアプリを閉じていると MQTT の既読は誰も受け取らず消える。
  再現 `tools/e2e/read_while_closed.js`（A が閉じている間に B が読む。B は MQTT が使える状態に偽装＝`Fast.pub`・`FastH.subOk`、make_test に `FastH`/`FastE` を出した）: v538 は A が開いても既読なし → v539 は既読。
  直し: `post` で `read`・`ack` の最初の1回（`__noStore` でない物）も保存対象（`__keep`）にして、MQTT で送れても中継所に残す。10秒ごとの返しなおし（`__noStore`）は今までどおり流すだけ。
  relay_basic・send_status・read_resend・notify_dup・photo_receipt・ack_before_sent・read_on_open（CLOSED=1）も通過。**既読を送る側（相手）の変更**。
- v540 「徹底的に改善して: 1 即座に届かない 2 通知が10分遅れることがある 3 既読がたまに反映されない 4 相手が開いた通知は来るが記録が足りない」（持ち主）。
  前提: 2026-11-24 に持ち主の Android（Xiaomi 15 Ultra・HyperOS）の Chrome のバッテリーを「制限なし」にしてもらった（19:04→19:19 の遅れは中継所の記録で、送り出しは19:04＝端末側の節電と確認）。
  (1)(2) **Worker も通知を出す（二重の安全）**: アプリは相手に通知する最初の1回だけ、中継所に置く POST に `bell=<相手のベル>` を添える（`env.__bellQ`、`window.__zgBellT`、ntfy には渡さない `zgQnoBell`）。
     Worker の `handleRelay` は bell 付きの POST を置いたら `pushTopic`（/push の本体を関数に分けた）で同じ暗号文を `zgm:0:` で通知する。送る側の /push が途中で止まっても、メッセージが中継所に届けば通知が出る。
     同じ暗号文なので受け取る側の sw.js（v537）が2回目を鳴らさない。送り直し（通知済み）には添えない。**Worker は 2026-11-24 22:59Z に API で書き込み済み**（bindings RELAY・SUBS、Cron なし、SOFT_STORE=0）。
     書き込み直後は通信が無く、本番での動作は**持ち主が上げて送った後に GraphQL でエラーを確かめる**こと。試験 `tools/worker_relay_push_test.mjs`・`tools/e2e/relay_bell.js`。
  (4) **「開いた」の詳しい合図が送られないことがあった**: `sendAppOpen` が ntfy の線（`Net.open`）だけを見て、つながっていないと保留（`__openPending`）のまま、ntfy がつながるまで送らなかった。
     → 中継所・即時路のどれかが使えれば送る。保留分は3秒ごとに、道ができたら送る。さらに `chat-open` も v539 の `__keep` に入れ、MQTT で送れても中継所に残す（ホストが閉じていても記録が抜けない）。
     試験 `tools/e2e/log_while_closed.js`（v539 は記録なし → v540 は「トーク画面を開きました（touch）」と既読）。
  (3) 既読は v535・v536・v539 で直し済み（read_while_closed・read_resend 通過）。
  relay_basic・send_status・notify_dup・notify_on_open・send_then_close・photo_receipt・refresh_button・sw_dup_test・sw_badge_test も通過。**2人とも上げると効く**。
- v541 「入力欄の左側をマイク、右側を絵文字を入力できる画面に」（持ち主）。`#btn-mic` は入力欄の左端（justify-self:start）、新しい `#btn-emo`（😊）を右端に。`zgColsCalc` は左右のボタン分の padding を入れて列数を計算（cols_sync 通過）。
  絵文字の画面 `#zg-emo`: 入力欄の上に出る。分類のタブ（よく使う＝localStorage `zg_emo_recent` 24個・表情・あいさつ・応援・気持ち・大人の気分＝`STICKER_CATEGORIES` の絵文字・いろいろ）と✕。押してもキーボードとカーソルはそのまま（pointerdown を止める）。外を押す・送信・裏に回ると閉じる。
  試験 `tools/e2e/emoji_input.js`（1台）、`voice_input.js` の①を左端に合わせて変更。relay_basic・send_status も通過。見た目の変更なので**上げた人の画面だけ変わる**。
  ※ 同時に「ホストがアプリを開いた時は相手に通知いかないよね？」→ 行かない（`sendAppOpen`・`pushPeerOpen` はゲストだけ。v540 の Worker の通知もメッセージの時だけ）と答えた。
- v542 「絵文字が少ない。💦💧とかがない」（持ち主）。絵文字の画面を `ZG_EMO_GROUPS`（顔・手と人・ハートと記号・食べ物・動物と自然・天気と季節・乗り物と場所・もの遊び、計686個）に入れ替え。「よく使う」は32個。一覧は縦に240pxまでスクロール。試験 emoji_input（💦💧を入れる）通過。
- v543 「絵文字が1行しか表示されない。もう少し表示して」（持ち主）。`#zg-emo` の `place()` を、入力欄の上の空き（`visualViewport` でキーボードが出ている時も）に合わせて一覧の高さを決める形に（最低150px≒3行・最大400px≒8行、上から位置を決めて画面の上にはみ出さない）。行の高さは44pxに固定（`grid-auto-rows`）。
  390×844 で8行・390×480（キーボードあり相当）で6行・360×400 で4行を確認。emoji_input 通過。
- v544 「（v543 は）さすがに大きすぎる」（持ち主）。絵文字の一覧の高さを 138〜184px（3〜4行）に。どの画面でも4行（空きが少ない時は3行）。emoji_input 通過。
- v545 「LINE は文字を打つ下に表示される。文字入力をタップすると絵文字から文字入力に変わる」（持ち主）。`#zg-emo` をフォームの中（grid-area `emo`、`#form-chat.emo-open` で "input send" の下の段）に移した。
  開くと `ta.blur()` でキーボードを閉じ、高さは前に出たキーボードの高さ（`visualViewport` で測る。無ければ260px、200〜300px）。入力欄の pointerdown/focus で閉じる、絵文字ボタンをもう一度押すと閉じて入力欄へ focus。スタンプを開くと閉じる。送信しても閉じない（LINE と同じ）。
  emoji_input（下に出る・入力欄で閉じる・もう一度押すとキーボード）・voice_input・relay_basic・cols_sync 通過。見た目の変更なので**上げた人の画面だけ変わる**。
- v546 「絵文字を入力→メッセージ欄をタップ→文字入力が出ない」（持ち主）。原因: v545 は入力欄の pointerdown で絵文字を閉じていたため、押した瞬間に入力欄が下へ動き、指を離した所が入力欄でなくなって focus されなかった。
  → 閉じるのは focus の時と click の時（click では閉じて `ta.focus()`）。再現 `tools/e2e/emoji_tap_back.js`（スマホの指の操作）: v545 は閉じるだけで入力欄に入らない → v546 は入力欄に入る。emoji_input も通過。
- v547 「絵文字→✕の時も入力画面に戻ってほしい」（持ち主）。`#zg-emo` の✕は閉じて `ta.focus()`（キーボードへ）。emoji_tap_back に✕を追加、emoji_input も通過。
- v548 「iPhone に通知が行っていない」（持ち主）。Cloudflare の記録（GraphQL `workersSubrequestsAdaptiveGroups`）では Apple への通知はすべて 201（受付）、Worker のエラー0。ただし持ち主が返事をした時間（11/26 10:40〜10:55）は Apple への通知が0件＝持ち主のアプリが通知を送っていなかった。
  再現 `tools/e2e/ios_bg_notify.js`: iPhone（ゲスト）が裏に回った直後はまだ少し動いていて、受け取って受領（ack）を返し、自分の通知（5秒待ち）を出す前に止められる。ホストは相手が「今いる」（app-live 70秒）と見て通知を送らず、受領が来たので v505 の後からの通知も送らない → 通知0回。
  直し: 受け取る側は裏に回っている時に受け取った新しいメッセージの受領に `bg:1` を付ける。送る側は「今いる」と見て通知を飛ばした mid（`window.__zgLiveSkip`）に bg の受領が来たら `bgAckPush` で短いしるし（`zgm:N:!…`、sw.js が「新しい記事があります」）を1回送る。
  v547: 0回 → v548: 1回。relay_basic・send_status・notify_dup・notify_viewing も通過。**受領に印を付けるのは iPhone 側、通知を送るのは持ち主側なので、2人とも上げると効く**。
- v549 「iPhone 側で通知が遅れていた（今朝）。アプリを開くと通知が出た。開かなくても通知して。本当に困っている」（持ち主）。Cloudflare の記録: 11/26 07:45 JST に通信88件、Apple への通知0件（次は 09:10）。朝の出来事は v548 より前。
  考えられる道をすべてふさいだ:
  (1) **通知を省くのは相手が「画面を見ている」時だけ**: 以前は app-live（アプリが動いている）だけで省いていた。iPhone は裏でも少し動くので「今いる」に見えた。ゲストの app-live に `vis`（1=見ている、0=裏）を載せ（**`v` は封筒の版番号と同じ名前なので使えない**）、裏に回った時・pagehide ですぐ `vis:0`。ホストは `window.__zgsPeerVis`（vis:1 か新しい chat-open で入る、40秒）を `peerViewing()` で見る。vis の無い古い版は「見ていない」＝通知を送る。中継所に残すかの判定（v267）も同じ。
  (2) **通知サーバーに届かなかった時（psrvPush が null＝電波の切れ目）**: 以前は予備の ntfy に送って「送れた」で終わり＝iPhone は通知サーバーにしか登録していないので出なかった。→ ntfy にも送りつつ、20秒・60秒・3分後に通知サーバーへもう一度（同じ暗号文なので sw.js が2回は鳴らさない）。
  (3) sw.js: 保存（IndexedDB）を最大2秒だけ待って通知を出し、保存は後ろで続ける（保存が止まると通知も出なかった）。試験 `tools/sw_idb_hang_test.mjs`（v548: 0件 → v549: 2秒で1件）。
  (4) 画面の中の通知（`notifyIncoming` の5秒待ち）が、止められていて開いた時に30秒以上遅れて動いた時は出さない（数字だけ）。
  `tools/e2e/ios_bg_notify.js` に③見ている時は通知0・④1回目のサーバー送りが失敗（ntfy は受け付ける）を追加: v548 は④で iPhone への通知0 → v549 は1。relay_basic・send_status・notify_dup（ROLE=guest も）・notify_viewing・notify_on_open・send_then_close・refresh_button・log_while_closed・read_on_open・sw_dup_test・sw_badge_test 通過。**2人とも上げると効く**。
- v550 「メッセージが来ているのに、トップの『とー君ニュース』の横に足跡が付かない」（持ち主）。再現 `tools/e2e/hero_badge.js`（①トップで受け取る ②裏で受け取って戻る ③閉じている間に届いて開く）: v549 は③だけ付かない。
  原因: 開き直した時（`7083` 付近の部屋の復元）は `S.phase='play'` にするが画面はトップのまま。足跡 `#hero-badge` は `S.phase!=='play'` の時だけ出すので出なかった。
  直し: `playShown()`（トーク画面 `screens.play` が本当に出ているか）で判定。写真の受け取りの「見ている」判定（`S.phase==='play'&&S.tab==='chat'`）も `chatOnScreen()` に（トップなのに既読扱いになり得た）。
  ROLE=guest も通過。relay_basic・send_status・photo_receipt・notify_dup・notify_on_open・privacy_shield 通過。**上げた人の画面だけ変わる**。
- v551 「Android へのメッセージなどの通知が一瞬点灯して消える」（持ち主）。原因: 電池を「制限なし」にしたので、裏に回っても画面の中身が生きている。sw.js が通知（data.zgm＝暗号文）を出すと、
  画面の `drainInbox`（裏でも1.2秒ごと）がそれを取り込んで `n.close()` していた。→ 閉じるのは `chatOnScreen()` の時だけ（取り込みは今までどおり）。見ている時は重複（取り込み済み）でも閉じる（`saveFailed` の物は除く）。
  再現 `tools/e2e/notify_vanish.js`（sw.js の通知を偽物で置く。`ServiceWorkerRegistration.prototype.getNotifications` を差し替え、中継所を5秒遅らせて通知を先に届ける。make_test に `drainInbox`・`consumeInbox` を出した）: v550 は裏で閉じる → v551 は残り、トークを開いたら閉じる。
  relay_basic・send_status・notify_dup・notify_on_open・notify_viewing・hero_badge・read_on_open 通過。**受け取る側（持ち主）が上げれば効く**。
- 2026-11-27 「iPhone・Android とも送った時に相手へ通知できているか、昨日の記録を追って」（持ち主）。GraphQL `workersSubrequestsAdaptiveGroups`（分ごと・hostname・状態）で 11/26 を確認:
  Apple（iPhone 宛）201×438・Google（Android 宛）201×173、失敗0、Worker のエラー0（約4,300回）。22:04 JST に iPhone の古い登録2つが 410 で自動的に外れた（残り1つは 201）。iPhone 宛ては1通で 3登録×2経路＝6 が普通。
  **送ったメッセージの数は GraphQL では分からない**（中継所の DO は受け取りの見回りと区別できない）→ 持ち主の了承で **Workers Logs をオン**（`metadata.observability={enabled:true,head_sampling_rate:1}` を付けて PUT。`/tmp/claude-0/meta2.json` の形）。
  あわせて Worker の `pushTopic` に1行ログ `{"ev":"notify","src":"push|bell","kind":"msg|stub|call|open|test","box":宛先の末尾3文字,"subs","sent","to":["apple:201",...],"gone","ms"}` を追加（中身・暗号文は残さない）。2026-11-26 21:52Z に本番へ書き込み済み（アプリの版は変えていない）。
  ログの読み方: `POST /accounts/{id}/workers/observability/telemetry/query`（`view:"events"`、`timeframe` はミリ秒、filter `$metadata.service = zatsugaku-push`）。保存は3日ほど。書き込んだ直後は通信が無く、ログが入るかは持ち主が使った後に確かめる。
- v552 「文字入力中にホーム画面に戻ると、入力中のメッセージが消える」（持ち主）。調べ: 裏に回る→戻る→トークに入るだけなら入力欄は残る（トップへ移すだけで消していない）。
  消えるのは、ホームにいる間にスマホがアプリを読み込み直した時（メモリ不足で捨てられる。iPhone・Android とも普通に起きる）。
  直し: 下書き `draftSave`（入力の0.3秒後・裏に回った時・pagehide）を2人の鍵 `S.sessKey` で AES-GCM 暗号化して localStorage `zg_draft1` に保存、部屋の復元（`chatRestore` の後）で `draftRestore(sk)` が入力欄が空なら戻す。
  送信（`submitChat`）とペア解除（`wipePairLocal`）で `draftClear`。試験 `tools/e2e/draft_keep.js`（1台。v551: 読み込み直すと空 → v552: 残る・平文は保存されない・送ったら消える）。
  emoji_input・emoji_tap_back・voice_input・relay_basic・send_status・privacy_shield・refresh_button・cols_sync 通過。**上げた人の画面だけ変わる**。
- v553 「Android が送った時刻と iPhone で通知が鳴った時刻（既読ではない）、iPhone が送った時刻の一覧を、ホスト（Android）だけで見られるように。iPhone 側には見せない」（持ち主）。
  場所: アクセス履歴（トーク画面のタイトル5回タップ、ホストだけ）の下に「メッセージの時刻」（`#mem-mt-list`、`mtRender`、3秒ごとに更新）。「あなたが送った」（送信・鳴った・届いた・既読）と「相手が送った」（送信・受け取った）を最新15件ずつ。
  記録はホストだけ: localStorage `zg_msg_times`（`mtAdd`/`mtMark`、時刻と mid だけ・文は残さない）。送信は `queueChat`、届いた/既読は `exactReceipt`、相手の送信は chats の受け取り（`plogNoteMsg` の横）。
  鳴った時刻: iPhone の sw.js が通知を出した時に cache `zg-count` の `rg` に「暗号文の末尾32文字|時刻」（60件）。iPhone の画面は受け取った暗号文の末尾と mid を `rangMapNote`（`Net.process` の中、localStorage `zg_rg_map`）で対応づけ、
  `rangFlush`（15秒ごと・開いた時）で新しい合図 `rang`（`{items:[{m:mid,a:時刻}]}`、PRIV に追加、`__keep` で中継所に残す）をホストへ。ホストだけが受け取って `rg` に記録。**鳴った時刻がホストに届くのは、iPhone の画面が動いた時（アプリを開いた時など）**。
  画面で見ている時は通知が鳴らないので「通知は鳴っていません」。時刻はそれぞれのスマホの時計。試験 `tools/e2e/msg_times.js`（ゲストには記録も画面も無い）。sw_dup_test・sw_badge_test・sw_idb_hang_test・relay_basic・send_status・notify_dup・ios_bg_notify・read_resend・log_while_closed 通過。
  **鳴った時刻を知らせるのは iPhone 側（sw.js と画面）、表示はホスト側。2人とも上げると効く**。
- v554 「（メッセージの時刻を）Android 側・iPhone 側の2つの列に分けて、両方を同時に見やすく」（持ち主）。`mtRender` を2列の表に: 見出し「Android（あなた）｜iPhone（相手）」、1行＝1通（新しい順20件、日付の区切り）。
  あなたが送った: 左「送信 →」＋相手に届いた、右「🔔 通知が鳴った」＋何秒後＋既読（鳴っていない／まだ届いていない も表示）。相手が送った: 右「← 送信」、左「受け取った」＋何秒後。
  列の名前は端末の種類: 自分は `myOS()`（UA）、相手はゲストの app-live に載せた `os`（ホストが localStorage `zg_peer_os` に覚える。来るまでは「相手」）。
  **CSS の名前 `.ring` などは既存の規則とぶつかって丸く描かれた → `mt-snd`/`mt-rng`/`mt-wt`/`mt-no` にした**。msg_times（Android と iPhone の UA で見出しも確認）・relay_basic・send_status・notify_dup・ios_bg_notify 通過。
- v555 「Android、いまだに通知が一瞬ついて消える時がある。その時は本当にメッセージが来ている」（持ち主）。Workers Logs（11/27）では Android 宛てのメッセージは毎回 push と bell の2つの道で、ほぼ同時（0〜1秒差）に Google へ渡っていた（失敗0）。
  原因（と考えたもの）: sw.js は同じメッセージの2回目を v537 から「静かに置き換え」（silent・renotify:false で showNotification）していた。v540 で2つの道がほぼ同時に届くようになり、Android では1回目のポップアップがすぐ置き換えで引っ込み「一瞬点いて消える」ように見えた。
  直し（sw.js）: 2回目（`dup`）は、同じ tag の通知がまだ出ていれば `showNotification` を呼ばない（出ている通知がある間は Chrome も既定の通知を出さない）。消されていた時だけ今までどおり静かに出す。
  試験 `tools/sw_dup_test.mjs` に追加（v554: 2回目も出し直す → v555: 出し直さない）。sw_badge_test・sw_idb_hang_test 通過。**実機で直ったかは持ち主の確認待ち**。受け取る側（持ち主の Android）が上げれば効く。
- v556 「やはりおかしい。メッセージの時にバイブが鳴らない時がある」（持ち主・Android）。原因: 同じメッセージの通知が2つの道（push と bell）でほぼ同時に届くと、sw.js の2つの `handlePush` が並んで動き、
  `tg`（2回目かどうか）の読み書きが重なって両方とも「1回目」になり、同じ tag の通知を続けて2回出していた（または2回目が「まだ出ていない」と見て静かな通知で置き換え）。1回目のバイブ・ポップアップがすぐ置き換えられて消えた。
  直し（sw.js）: push の処理を1つずつ順番に（`pushChain`）。試験 `tools/sw_race_test.mjs`（2つ同時に届ける・表示に40msかかる偽物。v554・v555: 2回出す → v556: バイブ付き1回だけ。引数で別の sw.js も試せる）。sw_dup_test・sw_badge_test・sw_idb_hang_test 通過。
  **受け取る側が上げれば効く**（持ち主の Android。iPhone 側も同じ作りなので相手も上げるとよい）。実機で直ったかは持ち主の確認待ち。
- v557 「なんせ一瞬点灯するだけ」（持ち主・Android）。アプリ側でもう1つ見つけた: トーク画面を見ている時に届いた通知は、`drainInbox`（1.2秒ごと）が取り込んですぐ閉じていた（v520 の「6秒後に消す」の前に）→ ポップアップ・バイブが1秒ほどで終わる。
  直し: 見ている時でも、通知が出てから6秒（`n.timestamp`）は閉じない。さらに**ホストの「メッセージの時刻」に、相手のメッセージごとに「🔔 通知が出た（このスマホの sw.js の `rg`）」「アプリが閉じた＋理由（`ncLog` → localStorage `zg_nclose`）」を表示**（`hostRangSync` が10秒ごと・履歴を開いている間3秒ごと。`rangMapNote` はホストでも暗号文の末尾→mid を覚える。`mtMarkIn`）。
  これで、一瞬で消えた時に「アプリが閉じた」のか「Android 側（1秒に1回の音の制限・Android 15 の通知クールダウン・Chrome の不正通知の判定など）」なのかを持ち主の画面で見分けられる。
  試験 notify_vanish に③（見ている時: v556 は3秒以内に閉じる → v557 は3秒では閉じず9秒で閉じ、理由が記録される）。テストで visibilitychange の直後に show('play') すると resumeToTop（0.12秒後）でトップへ戻るので0.6秒待つ。
  relay_basic・send_status・notify_dup・notify_on_open・notify_viewing・msg_times・hero_badge 通過。**持ち主（受け取る側）が上げれば効く**。
- v558 「メッセージを入力して送信。次のメッセージに最後に入力した区間が残る時がある」（持ち主・Android）。原因（と考えたもの）: Android のキーボード（Gboard など）は、入力欄をプログラムで空にしても（`inp.value=''`）
  打っていた区間（変換中の文節）を覚えていて、次の1文字で一緒に戻すことがある（よく知られた Android の動き）。パソコンの Chromium では送信の時点で確定するので再現できなかった。
  直し（`submitChat`）: ① 入力欄に入ったままなら `select()`＋`execCommand('delete')`（キーボードに伝わる消し方）で消す ② 最後に変換していた区間（compositionupdate/end の data → `window.__zgLastSeg`）を覚え、
  送った後の**最初の入力**（変換・文字入力だけ。貼り付けや音声入力は見ない、15秒以内）で値が「前の区間＋新しい文字」なら前の区間を取り除き、blur→focus でキーボードの覚えも捨てさせる。
  試験 `tools/e2e/ime_residual.js`（1台。キーボードの戻しをまねる。ふつうの1文字・あとで同じ言葉を打つ・貼り付けは消さない）。emoji_input・emoji_tap_back・voice_input・draft_keep・relay_basic・send_status・cols_sync 通過。**実機で直ったかは持ち主の確認待ち**。
- v559 (1)「まだ、メッセージで打った内容が、送っても残るときある。きちんとして」（持ち主・Android）。v558 は足りなかった。調べ: Android（Pixel の画面で試験）は送信ボタンを押した瞬間に入力欄から**ボタンへ移り**（キーボードが閉じる）、
  その後で入力欄を空にしていた＝キーボードに「空にした」が伝わらないまま、打っていた区間を覚えていると考えられる（v558 の「入力欄に入ったまま消す」は Android では一度も動いていなかった。iPhone はボタンへ移らない）。
  直し: ① Android だけ送信ボタンの pointerdown/mousedown を止めて入力欄から外れないようにし、入力欄に入ったまま空にする → 0.15秒後に blur（送った後にキーボードが閉じるのは今までと同じ）
  ② 送った後3秒まで、入力の合図が無いのに文字が入っていたら消す ③ 送った後の最初の入力（**時間の制限なし**。v558 は15秒だった）で、前の区間（1回の変換の一番長い区間・最後の区間）か前の文がそのまま戻った、
  または「前の区間＋3文字以内」になった（変換中の入力だけ）なら取り除き、blur→focus でキーボードの覚えも捨てさせる（`zgSentArm`・`zgResidueClear`）。予測の言葉を押した（insertText）・絵文字ボタン・音声入力・貼り付けは消さない。
  試験 `tools/e2e/ime_residual.js` に⑤〜⑨（v558 は「区間だけ戻る・15分後・合図なし・Android」で失敗、予測の言葉を間違って削っていた）。**実機で直ったかは持ち主の確認待ち**。
  (2)「相手に Web アドレスを送ったら、リンクをタップできるように。開くブラウザを設定できるように」（持ち主）。吹き出しの文字を `zgLinkify` で描く（http:// https:// www. で始まる英数字の部分。日本語・句読点・閉じかっこの手前で区切る。`<a>` ではなく `span.zg-link`＝長押しの反応・削除は今までどおり）。
  押すと `zgOpenLink` → 設定「リンクを開くブラウザ」（`#pf-link-br`、localStorage `zg_link_br`、端末ごと）。Android は `intent://…#Intent;scheme=https;…;package=〇〇;end`（Chrome・Brave・Firefox・Edge・Opera・Samsung Internet・Mi ブラウザ・DuckDuckGo・Vivaldi）、
  iPhone は googlechromes:// firefox://open-url?url= microsoft-edge-https:// brave://open-url?url=。標準は `window.open(url,'_blank','noopener,noreferrer')`。「毎回選ぶ」は押すたびに選ぶ画面 `#zg-br-sheet`（アドレスをコピーも）。
  1.8秒たってもアプリが前にいる（開けなかった）時は知らせて標準で開く。0.55秒以上押していた時・反応の画面が出ている時は開かない。アプリに戻るといつもどおりトップ（隠す決まりはそのまま）。
  試験 `tools/e2e/link_open.js`（Pixel と iPhone の画面）。ime_residual・emoji_input・emoji_tap_back・voice_input・draft_keep・relay_basic・send_status・bubble_width・newline_keep・cols_sync・photo_frame・privacy_shield 通過。
  **リンクは受け取った側の画面で押せるようになるので、2人とも上げると両方で押せる**。設定の音声入力の説明「右のマイク」を「左のマイク」に直した。
- v560 「チャット欄の相手（上の名前）を押すと『メッセージを確かめています』になる。不具合です」（持ち主）。原因: v530 で名前を押すと受け取り直し（`zgManualRefresh(false)`＋お知らせ）にしていたが、
  名前（`.brand`）の5回タップはアクセス履歴の入口なので、1回ごとにお知らせが出ていた。v531 から上の段に「更新」ボタンがあるので、名前を押した時の受け取り直しをやめた（「送信中…」の文字を押す送り直しは残す）。
  試験 `tools/e2e/manual_resend.js` を変更（名前を押してもお知らせなし・ホストは5回で履歴が開く。v559 は毎回「確かめています」）。refresh_button・relay_basic・send_status 通過。**上げた人の画面だけ変わる**。
- v561 「動画をメッセージで送りたい。もっと送れる容量あげて」（持ち主）。前は動画も1回の送信（中継所の上限 2MB+28）に収まる 2MB までだった。
  → **動画は 50MB まで**（`BIGV_MAX`）。2MB を超える動画は約1.9MB（`BIGV_PART`）ずつの暗号化ファイル `{t:'att-part',id,i,pc,size,name,mime}` で送る（ストーリー v515 と同じ考え。かけらは自分の情報を全部持つので見出し無し・順不同）。
  送る側 `sendBigVideo`: 1つずつ送り、失敗したかけらだけ最大6回まで送り直す。吹き出しの下は「送信中… N%」。送り終わったら相手に1回通知（`pushToPeer('!…')`、見ている時は出さない）。
  保存に `bg`（かけらの数）を足し、途中で読み込み直された時は `__bigResume` で開き直した後20秒ごとの `bigVideoResume` が続きから送る（「更新」・「送信中」の文字を押しても）。
  受け取る側 `recvBigPart`: かけらを2人の鍵で暗号化して IndexedDB `zg-bigv`（キー `from|id|番号`）にため、全部そろったらつなげてトークに出し ack（ps=pid）。持っているかけらは取り直さない。2日より古い残りは消す。
  50MB の data URL を描き直しのたびに読むと重いので、3MB を超える添付は blob URL を `attachmentBigURL`（WeakMap）で使い回す。中継所は1トピックに同時300ファイル・12時間（50MB＝27かけら）。
  試験 `tools/e2e/big_video.js`（5MB が同じ中身で届く・送信中の%・かけら1回失敗でも届く・51MB は断る・送る途中で読み込み直しても続きから届く。`BIG=45` で 45MB も17秒で届いた）。
  relay_basic・send_status・photo_receipt・big_photo・manual_resend・refresh_button・privacy_shield・orphan_resend・link_open・ime_residual 通過。**受け取る側も v561 でないと受け取れない（2人とも上げる）**。実際の電波での速さは持ち主の確認待ち。
- 2026-11-28 点検のスキルを5つ作った（`.claude/skills/`: zg-security-audit・zg-delivery-audit・zg-line-ux-audit・zg-perf-audit・zg-wording-audit）。安全と届き方の点検を実施:
  届き方の試験29個は全部通過（notify_dup は1回に約5.5分かかるので timeout は600秒以上で流す）。見つけた候補: ①古い版のコピー（`index (2).html` など10個）が同じアドレスで公開＝同じ保存領域を古い作りで書き換えうる
  ②暗号の鍵（`mtp_pair_v1` の sk）が端末にそのまま＝端末を解析されると読める（直すなら開く時の暗証番号）③ntfy 経由の `zgcall:`・`zgo:` は時刻だけ平文 ④動画は撮影場所の情報を消さずに送る ⑤⑥は v562 で直した。①〜④は持ち主の返事待ち。
- v562 「通知が来ない」（持ち主・Android、2026-11-28 22時）。Workers Logs: 22:00:41 に Google が持ち主の Android の登録に 410 を返し、Worker が登録を外した（subs 0）→ 22:00:51 の相手のメッセージは通知先なし。22:08 にアプリが登録し直して以後は全部 fcm:201。
  その後の「また来ない」の時間帯も Worker → Google は全部 201（端末側で止まっている可能性。持ち主に「メッセージの時刻」の🔔を確かめてもらっている）。
  直し: (1) Worker: 404/410 で外した登録を `b:<bell>` の `gone`（20件）に覚え、`/sub` に同じ登録が来たら `{ok:false,err:'gone'}` で断る（**2026-11-28 14:29Z に本番へ書き込み済み**。直後の /sub・通知は正常、エラー0）。
  (2) アプリ `psrvSetup`: gone なら古い登録を unsubscribe して新しく subscribe し送り直す。サーバーを「死んでいる」（`psrvDead`）にするのは /key に届かない時だけ（前は登録の失敗でも中継所ごと使わなくなり ntfy.sh 経由で遅れた）。
  登録だけ失敗したら1分後・5分後にもう一度。開いている間は30分ごとに登録を確かめる。試験 `tools/psrv_setup_test.mjs`（v561 は gone・登録失敗で NG）・`tools/worker_relay_push_test.mjs` に gone を追加。
  relay_basic・send_status・relay_bell・notify_on_open 通過。**持ち主（通知を受ける側）が上げれば効く。相手も上げると相手の通知も同じく守られる**。
- v563 「写真などはなぜそのまま残っていたの？履歴は何も一切残さない」（持ち主）。**持ち主の方針: スマホの中に履歴を一切残さない**。
  原因: v300 から写真・動画・ファイルの中身は本文と別の保存場所（IndexedDB `zg-chat` の 'p'）に置いている。メッセージが消える（15分・削除・取り消し・相手の purge）時は本文の一覧から外すだけで、
  'p' の中身を消す処理が無かった（全部消した時の `chatDbPut(null)` だけ消していた）。さらに v471 から、部屋を作り直した時に前の記録を保管庫（'a'）へ**前の鍵ごと**写して残していた（使う所は無い）。
  直し: (1) `chatSaveSnapshot` の最後に `chatPhotoPrune`: 今のトーク（削除されていない写真・ファイル）に無い 'p' の中身を消す（今まで残っていた分も次の保存で消える）。
  (2) `archiveStores`・`archiveLegacyPair` は保管庫に写さず消す。開いた4秒後に 'a' を空にする（`zgWipeExtraStores`）。(3) 大きい動画の残ったかけらは12時間で消す（前は2日）。
  (4) 通知の受け箱（zg-sw-inbox/pin・zg-inbox/m）の読めない物は1日で消す。(5) ペア解除で zg-bigv・zg-story・受け箱の DB も消す。
  試験 `tools/e2e/no_leftover.js`（1台。v562 は消えた写真・保管庫・古い受け箱が残る → v563 は残らない）。calllog_vanish・delchat_calllog・draft_keep・relay_basic・send_status・photo_receipt・big_photo・big_video・orphan_resend・vanish_unseen・purge_loop 通過。
  **上げた人のスマホの中が消える。相手も上げると相手のスマホも同じ**。残すのは持ち主が希望した物だけ（アクセス履歴・メッセージの時刻＝時刻と番号だけ、本文は無い）。
- v564 「とー君のスタンプを3Dアニメーションに」「いらないものは消していい」（持ち主）。Canva（持ち主のアカウント、MCP）の AI 画像で 3D 化 → 背景は透明 → こちらで PIL で動き（ぴょん・ゆらゆら・うなずき＋キラキラ）を付けた animated WebP（240px・約200〜260KB）。
  **残す（3D にする予定）11種**: ⑫え〜ん泣き ⑬ふふふ笑い ⑭プンプン怒り ⑮プゥ〜ンおなら ⑯大爆笑アハハ ⑰ウインクキラッ ⑱チュウ♡ ⑲目が♡ときめき ⑳しりいたい ㉑おふろぷかぷか ㉒あわわわ。
  **外した5種**: ㉓どやあ（**絵はトップのキャスター `MOOD.up` が使うので DOG_STK に残す**）・㉔おむつどや・㉕トイレダッシュ・㉖かげぼうし・㉗どげざごめん（絵も削除）。
  追加: 🐶㊷「ふふふ 3D ぴょん」・🐶㊸「ふふふ 3D ゆらゆら」・🐶㊹「ふふふ 3D キラキラ」（とー君タブのふふふ笑いの後ろ）。**受け取る側も v564 でないと文字「🐶㊷」に見える（2人とも上げる）**。
  残り10種の 3D は **Canva の AI の無料枠を使い切ったので止まっている**（枠が戻ったら続ける。持ち主の返事待ち）。注意: generate-image の prompt に持ち主の「写真の種類と、お尻のやつも」をそのまま入れたら、1枚に何人も描かれて使えなかった→1枚1人の頼み方にする。
  Canva の結果は 200px の見本しか取れない（media.canva.com は環境の許可外。www.canva.com は 2026-11-28 に許可した）。背景を消す（remove-background）は有料プランのみ。
- v565 「クイズはまったく使用しないので削除して」（持ち主）。雑学バンクの問題（`Q(` 1,254行・`P(` 45組、大人向けの問題も含む）を削除。約300KB 軽くなった（9.45MB→9.15MB）。関数と2人用の小さい QBANK は残置。
  link_open・draft_keep・relay_basic・privacy_shield 通過（読み込みのエラーなし）。とー君の3D化は Canva の枠待ち（tools/tokun3d/progress.txt、2026-11-29 23:00Z に自動で再開を予約）。
- v566 「メッセージを送っていないのに、アクセス履歴の21時に『1秒後に既読』と出ている」（持ち主）。原因: `read` を受け取るたびに `plogMarkRead` していたため、相手が開いた時の前に読んだ分の既読の返しなおし（v535/v536）も記録され、12時間より古い時刻は今の時刻に置き換えていた。
  直し: まだ既読でない自分のメッセージが今回の `read` で既読になる時だけ記録し、12時間より古い時刻の既読は記録しない。log_while_closed・read_resend・relay_basic 通過。**ホスト（持ち主）が上げれば効く**。
  あわせて説明: 履歴の「メッセージなし」は「相手から届いたメッセージなし」の意味。
- v567 「相手がアプリを削除したら分かるようにして」（持ち主）。相手がアプリ（ホーム画面のアイコン）を消すと、Apple・Google が通知に 410 を返し、Worker が登録を外す → 次のメッセージの /push は `no subscriber`。
  ホストはメッセージの通知の返事（`psrvPush` の結果）を `peerPushNote` で localStorage `zg_peer_push` {ok,t,since} に記録し、送り先なしになった時・戻った時にお知らせ、アクセス履歴の上に `peerPushLine`（⚠ 送り先なし〇時から／📱 送り先あり）。ゲストは記録しない。
  分かるのは**メッセージを送った時**（送るまでは分からない）。消した直後は Apple がすぐ 410 を返さないことがある。通知をオフにした時も同じ表示になる。Worker の変更なし。
  試験 `tools/e2e/peer_push_gone.js`。relay_basic・msg_times・notify_dup 通過。**ホスト（持ち主）が上げれば効く**。
  ※ 2026-11-30 相手（iPhone）が「消した」と言ったが、Apple は 09:41 も4登録とも 201。WebKit は「購読が消えても 410 を返すとは限らない」としている（bugs.webkit.org 249766・Apple 開発者フォーラム 719990）＝**iPhone では v567 の知らせは出ないことがある**と持ち主に伝えた。
  確かな手がかりは Workers Logs の iPhone（UA）からの通信の有無（相手の最後の通信 08:49:15 JST、それ以降なし）。消すと端末の鍵も消えるので、使い直すには入室からやり直し（ホストの承認）になる。
- v568 「2人だけの部屋が1人になっているとかは分からない？」→「（届きましたの合図を）作っておいて」（持ち主）。iPhone は消しても 410 を返さないことがある（v567 の注）ので、**受け取った側から「通知が届きました」を返す**ことにした。
  sw.js: メッセージの通知（本文あり・`zgm:N:!…` のしるし）を最初に出した時（dup でない時）に `sendSeen` → `POST <ps>/seen` `{b:自分のベル,k:暗号文の末尾32文字（しるしは !…）,a:時刻}`（text/plain、5秒で打ち切り）。中身は送らない。
  サーバーと自分のベルは画面が `seenCfgSave`（`bgPushSetup` の最初）で cache zg-count の `ps`・`bt` に置く。ペア解除で `bt` を消す。
  Worker: `handleSeen`（POST で `b:<ベル>` の DO の kv `seen` に最新60件 {k,a,s}、GET `/seen?b=` で返す。ログ `{"ev":"seen","box"}`）。**2026-11-30 03:52Z に本番へ書き込み済み**（meta2.json、直後のエラー0）。
  ホスト: メッセージの通知が送れたら `seenWaitAdd`（localStorage `zg_seen_wait` {k,t,a}、40件・3日）→ 30秒・90秒・200秒後と、見ている間1分ごとに `seenPoll`（待ちがある時だけ GET）。
  一度でも合図が返った相手だけ判定（`zg_seen_cap`＝最初に合図が返った通知の時刻。古い版の相手には何も出さない）。3分たっても返らない通知があり、その後の通知の合図も相手が開いた形跡（`__zgsPeerLast`/`Live`）も無ければ ⚠＋お知らせ（`zg_seen_alert` で1回）。
  アクセス履歴の上に「📩 相手のスマホに通知が届きました（最後 …）」／「⚠ 合図が返ってきません（…に送った分から）。アプリが削除された・電源が切れている・電波がない可能性」。
  試験 `tools/worker_seen_test.mjs`・`tools/sw_seen_test.mjs`・`tools/e2e/peer_seen.js`。sw_dup・sw_badge・sw_idb_hang・sw_race・worker_relay_push も通過。
  **合図を返すのは相手（iPhone）の sw.js なので、相手も v568 に上げて一度開かないと動かない。表示はホスト**。
- v569 「（3Dのトップ画を）更新して」（持ち主）。12/1 09:05 JST に Canva の枠が戻り、トップ画 MAHccAo9jZQ（手持ちマイクでしゃべる・机なし・背景は黒っぽい光）ができた。
  背景は rembg（u2net、pip で入れる。isnet-anime は全部消えて使えない）で切り抜き、薄い所を消して、口の中（赤い塊）だけを縦に縮めたり戻したりして口をぱくぱく＋体を小さく上下・左右（16コマ・280px・約190KB、tools/tokun3d/top3d.webp）。
  `TK3D_TOP` を `Caster.pose('desk')` の絵に。`#zg-caster.tk3d` で CSS の机・マイク・揺れを止め、132px 四方に。画面で確かめた（tools/tokun3d/shot_top.png）。relay_basic・privacy_shield 通過。**上げた人の画面だけ変わる**。
- v570 「今できてる分だけ先にアプリに入れて」（持ち主）。とー君スタンプ ⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑ を 3D に差し替え（DOG_STK の同じ名前の中身だけ入れ替え＝相手が古い版でも前の絵で見えるだけで壊れない）。
  3D の元絵は tools/tokun3d/NN.png（Canva、⑰は舌を出したウインク・持ち主OK）。`tools/tokun3d/anim.py`（透明でなければ rembg u2net で切り抜き→ぴょん hop／ゆらゆら sway、240px・16コマ）で tools/tokun3d/out/NN.webp を作って埋め込み（+約0.2MB）。
  画面で確認（tools/tokun3d/shot_stk.png）。relay_basic 通過。**残りは ㉒あわわわ（元絵を渡すと Canva の安全フィルターで2回止まった）**。**相手も v570 でないと相手の画面では前の絵**。
- v571 「とー君は通常版と3D版の両方にしたい」（持ち主）。⑫〜㉑ の DOG_STK は v569 までの通常版（2D）に戻し、3D は新しい名前 `🐶3D⑫`〜`🐶3D㉑` で追加。スタンプのタブを「とー君」（通常版、㉒も）と「とー君3D」（3D の10種＋㊷㊸㊹）に分けた。
  index.html は約12.5MB（通常版の絵が大きい）。画面で確認（tools/tokun3d/shot_both.png）。relay_basic 通過。**相手も v571 でないと 3D は文字「🐶3D⑫」に見える（2人とも上げる）**。
- v572 「トークを削除してもその場では消えるが、あとからまた出てくる」（持ち主）。原因: `delChatAll` は画面と保存から外すだけで、削除の記録（`deletionRemember`）を残していなかった。
  再現 `tools/e2e/delchat_comeback.js`: ①送信待ち（まだ届いていない自分のメッセージ）は `S.outbox` に残り、開き直すと部屋の復元が画面へ戻していた ②写真は同じ物がもう一度届くと（中継所に12時間残る・開き直し後）戻ってきた（文字は番号で弾かれるので戻らない）。v571 は両方戻る → v572 は戻らない。
  直し: `delChatAll` で消すメッセージの id（mid・写真/ファイルは `p:`pid も）を持ち主ごとに `deletionRemember`、送信待ち（`S.outbox`・`S.inflight`）も空にする。`deletionRemember` は上限4096を超えたら止まらず古い印から捨てる（以前は止まってそれ以降の削除が記録されなかった）。
  delchat_redeliver（新規、MODE=peer/own/inbox）・delchat_calllog・relay_basic・send_status・purge_loop・orphan_resend・vanish_unseen・no_leftover・big_video 通過。**消した人のスマホで効く（上げた人だけ）**。
- v573 「背景変更したい」「シンプル」→見本4つ（tools/bg_choices.png）から「水色」（持ち主）。トーク画面の背景を絵（`BG_ONE`、2人の絵）から水色 `#B9CDE5` に。`applyBg` の `v` を水色のグラデーションにしただけ（`BG_ONE` は v593 で削除）。画面で確認（tools/bg_now.png）。relay_basic 通過。**上げた人の画面だけ変わる**。
- v574 「何枚か選択できるようにして。イラスト付きはいらない。シンプルカラーを数枚」（持ち主）。設定の「トーク」に「トークの背景」（`#pf-bg-pick`、丸い色見本8つ: 水色・白・グレー・クリーム・レモン・ピンク・ミント・ラベンダー）。押すとすぐ変わる（保存ボタン不要）。
  端末ごと（localStorage `zg_bg_color`、既定は水色）。背景のスクリプト（`BG_COLORS`・`bgColorGet`・`bgPickPaint`・`applyBg`）。画面で確認（tools/bg_pick.png）。relay_basic 通過。**上げた人の画面だけ変わる**。
- v575 「どちらかが色を変えたら相手も変えて」（持ち主）。背景の色を選ぶと新しい合図 `bg`（`{c:色,at:時刻}`、PRIV・`ntfyKeep` に追加＝中継所に残る）を相手へ。相手は自分の変更（localStorage `zg_bg_at`）より新しければ同じ色にして `bg-ack`。
  ack が来るまで10分ごと（開いている間、最大3日）に送り直す（`bgShare`/`bgShareFlush`/`receiveBg`、localStorage `zg_bg_out`）。背景のスクリプトとは `window.__zgBgShare`・`window.__zgApplyBg` でつなぐ。
  試験 `tools/e2e/bg_sync.js`（A→B・B→A・閉じている間の変更）。relay_basic 通過。**2人とも v575 でないと相手の色は変わらない**。
- v576 「繋がってしまえば繋がったまま。けど、パスワードと部屋名は削除してほしい」（持ち主）。つながった時（`startPlay`・`openChatUI`）に `zgForgetRoom`: `S.room`・`S.secret`・`S.prodName`・入力欄（#in-room・#in-custom・#in-jroom・#in-secret・#in-invite）・待ち画面の合言葉・招待リンク・QR・アドレスの `#s=` を消す。
  もともと名前と合言葉の文字は端末に保存していない（保存は2人の鍵 sk と部屋の鍵＝合言葉から作った鍵・トピック）。つながりはそのまま。
  注意: 部屋の鍵とトピックは名前＋合言葉から作るので、名前と合言葉を知る人は今も同じトピックに届く（読めない・3人目は入れず thirdPartyAlert）。変えるにはつながりの作り直しが要る。
  試験 `tools/e2e/forget_room.js`（ここでは入室の合図を通せないので、保存済みのペアで startPlay を呼ぶ。make_test に startPlay・zgForgetRoom を出した）。relay_basic 通過。**上げた人のスマホで効く**。
- v577 「トップ画をもっとオシャレに。ニュースサイトのところも含めて。ニュースの画像も入れられる？」（持ち主）。`<style id="v577-news">`（ファイル末尾）で上書き: 背景は紺のグラデーション、上のカードはガラス風・`#zn-mast`（赤い LIVE と日付）・題は金色の明朝、
  クレヨンの落書き（`.lab-doodle` ★♥✚？）は隠す。ニュース欄は白いカード: 株価2枚・分類のタブ（すべて・徳島・事件・事故・経済、localStorage `zg_news_tab`）・一番上は16:9の大きい写真の記事・ほかは右に写真の行。写真が無い記事は分類の色の絵柄（📍🚨📈）。
  写真: Worker が RSS の media:content/thumbnail/enclosure か記事ページの og:image（各分類の上6件、最大14件、1日覚える。Google ニュースの転送ページは取れないので徳島の多くは絵柄のまま）を `i` に入れる。
  新しい `GET /img?u=`（今のニュースに載っている写真だけ・1.5MBまで・CORS）。アプリは `News.img`（同時3つ、fetch→data: に。CSP の img-src は data: だけ）。**Worker は 2026-12-02 22:10Z に書き込み済み**（meta2.json）。
  隠し入口（.hero h1・.verline・.brand）はそのまま（3回タップで裏メニューを確認）。画面は tools/top_v577.png。relay_basic・privacy_shield 通過。**上げた人の画面だけ変わる**。
- v578 「画像は実際のニュース画像ね。意味のわからない画像はいらない」「とー君の後ろが殺風景」（持ち主）。写真は記事の本物だけ: 分類の色の絵柄（📍🚨📈）をやめ、写真のある記事だけ写真の枠を出す（読み込めなければ枠ごと消し、大きい記事は普通の行に戻す）。大きい記事は上6件のうち写真のある最初の記事。
  本番の記録（12/3 07:19 JST）で NHK の記事写真8枚が /img から 200 で渡っているのを確認。とー君の後ろはニューススタジオ風（後ろの光・薄い地球儀・夜の街の明かり・星、すべて CSS と data: の SVG）。
  Worker: 取りに行っている間の別の /news は待たずに今ある分を返す（12/3 07:18 に 500 が1回あった）・ログ `{"ev":"news","items","img"}`。**2026-12-02 22:21Z に書き込み済み**。画面は tools/top_v578.png（写真なしの見本）。relay_basic・privacy_shield 通過。
- v579 「もっとオシャレに。ニュース欄が小さすぎない？文字は小さくていいので、一度にもっと見たい」（持ち主）。`<style id="v579-news">`（末尾）: トップの上の帯を紺の半透明＋金の明朝に、上のカードを詰める（題は左・LIVE と日付は右上、とー君96px、吹き出し124px・文字.74rem）。
  ニュース欄は残りの高さを全部使い、行を細かく（見出し.8rem・2行まで、写真68×50、株価は1段、タブ26px、大きい記事は2:1）。390×844 で8〜9件が一度に見える（前は約1件）。tools/top_v579.png。隠し入口（3回タップ）・relay_basic・privacy_shield 通過。
- v580（/impeccable）「最上段のとー君ニュースの帯はいらない」「ライブ中のような印はいらない」「上と下のニュースが重複なら上はいらない」「ニュースの画像（その記事の写真）は必要」（持ち主）。`<style id="v580-news">`:
  トップでは `header.bar` を出さない（`body:has(#s-lobby.on)`。隠し入口は .hero h1 と .verline で今までどおり。privacy_shield の⑥は題名を押すように変更）。LIVE の印をやめ、キャスターの吹き出し・点も出さない（下の一覧と同じ記事だった）。
  上は見出しだけ: とー君（3D、最初から表示）・日付と更新時刻・題名（金の単色。グラデーションの文字はやめた）・株価（`#zn-mkt` を JS で上へ移す）。下は「最新ニュース」の行をやめ、タブから。tools/top_v580.png。
  Worker: 徳島のニュース（Google ニュースの転送アドレス）から元の記事を探す `gnResolve`（記事ページの data-n-a-sg/ts → batchexecute の garturlres）→ 元の記事の og:image。上8件ずつ・最大20件・4つずつ。ログ `ev:news` に分類ごとの写真の数 `by` と `gn`。**2026-12-02 22:29Z に書き込み済み。Google が Cloudflare からの問い合わせに答えるかは本番のログで確かめる**。
- v581 「（開いた）ニュースが少ない」（持ち主）。原因: v578/v580 の Worker は写真さがしが終わるまでニュースを保存せず、12/3 07:32 に呼び出しが途中で切られて「取りに行っている印」`newsBusy` が残り、その後の /news は古い分を返すだけになっていた（ev:news のログが出ていない）。
  直し（Worker）: ニュースはすぐ作って保存（`refreshNews`）、写真さがしは別（`enrichNews`、waitUntil で裏）。印は20秒（写真は60秒）で捨てる。今ある分はいつもすぐ返し、裏で新しくする。前に見つかった写真は引き継ぐ。
  分類を7つに（徳島20・主要12・事件事故12・経済10・国際10・スポーツ10・エンタメ10。NHK cat0/1/5/6/7/2 と Google ニュース）。写真さがしは1回の呼び出しで28回ぶんまで（無料プランは外への通信50まで）、呼び出しのたびに増える。
  アプリ: タブ「すべて・徳島・主要・事件・事故・経済・国際・スポーツ・エンタメ」（横に流れる）、「すべて」は同じ記事を1回だけ。試験 `tools/worker_news_test.mjs`（偽のニュースで: 7分類・84件・写真・切られても次で新しくなる・/img）。**Worker は 2026-12-02 22:39Z ごろ書き込み**。
- v582 「バージョン欄の3回タップが遅くても入る。高速で3回にして（誤って入るので）」「3回タップの後に顔認証も。バージョン欄を3秒長押しでオン・オフ、次回以降も引き継ぐ」（持ち主）。
  `tapSecret`: 1回ごとの間0.45秒以内・3回で1.1秒以内（`TAP_GAP`/`TAP_ALL`、前は間1.5秒）。入る処理は `tapEnter` に分けた（題名・バージョン欄・.brand すべて同じ）。
  顔認証: WebAuthn のこの端末の認証器（iPhone は Face ID、Android は顔・指紋など端末の設定しだい）。`zgFaceRegister`（create、platform・UV 必須）→ localStorage `zg_face1` {on,id}。3回タップの後 `zgFaceVerify`（get、同じ id・UV の印を確かめる）が通った時だけ `tapEnter`。
  バージョン欄を3秒押して指を離すと `zgFaceToggle`（3秒で小さく震えて文字が金色＝`.zg-armed`。認証の画面は指を離した時に出す＝ブラウザが操作と認める時）。**オフにするにも認証が要る**。認証の画面の間は `__zgPicking` でトップへ戻さない。
  試験 `tools/e2e/fast_tap_face.js`（Chromium の仮の認証器: ゆっくりは入らない・早押しで入る・1.5秒の長押しは無視・3秒でオン・通れば入る/通らなければ入らない・読み込み直しても続く・オフにも認証・オフで認証なし）。relay_basic・privacy_shield 通過。**上げた人のスマホで効く。実機の Face ID・指紋の画面は持ち主の確認待ち**。
- v583 「連続3回はまだ速くタップしたい」（持ち主）。`TAP_GAP=300`・`TAP_ALL=750`（間0.3秒・3回で0.75秒）。題名にも touch-action:manipulation（速い連続タップを拡大に取られない）。fast_tap_face に「0.42秒ごとでは入らない」を追加・privacy_shield・relay_basic 通過。
  同時に「iPhone も Android も顔認証がいい」→ Web の本人確認（WebAuthn）は顔か指紋かをアプリから選べない（端末が決める）。iPhone は Face ID。Android は機種の顔認証が「強い生体認証」の扱いの時だけ使え、そうでない機種（Xiaomi など多く）は指紋か画面ロックになる、と説明した。
- v584 「顔認証でなく指紋に勝手になる」→ 弱点（写真・動画で通るおそれ・重さ・顔の特徴を保存）を説明 →「Android も顔認証で大丈夫」（持ち主）。**Android はアプリの中のカメラで顔を見分ける**（iPhone は今までどおり Face ID＝WebAuthn）。
  部品は `face/`（@vladmandic/face-api 1.7.14・MIT、face-api.js 1.3MB＋小さい顔さがし・目鼻・顔の特徴の3つの模型 約6.7MB）。使う時だけ読み込む（CSP の script-src・connect-src に 'self' を足した）。
  `zgFaceCamMode`（iPhone 以外）。登録 `zgFaceCamRegister`: 前のカメラで5回読み取り→128個の数の平均を localStorage `zg_face1` {on,mode:'cam',d}。写真は残さない。最後に「予備に指紋・画面ロックも登録する」（押した時だけ、`o.id`）。
  確かめ `zgFaceCamVerify`: 15秒まで、離れ具合 `FACE_TH=0.45` 未満が2回続けば通る。予備があれば「指紋・画面ロックで入る」ボタン・カメラが使えない時も予備で。画面 `#zg-facecam`（丸い窓・やめる）。WebAuthn は `zgPasskeyCreate`/`zgPasskeyCheck` に分けた。
  v582/v583 で Android に登録した分（指紋）はそのまま動く。顔に変えるには長押しでオフ→もう一度長押しでオン。
  試験 `tools/e2e/face_cam.js`（Android の UA・カメラを顔写真の映像に差し替え: 登録・同じ人で入る・別の人では入らない・読み込み直しても続く・別の人ではオフにならない・本人でオフ）。顔写真は人の写真なのでリポジトリに入れない
  （npm pack @vladmandic/face-api → demo/sample1.jpg の顔(816,449,251,240) を2.4倍で640×480に切り出し＝a1、位置と明るさを変えて a2、sample3 の (1015,237,302,282)＝b1。FACES= でフォルダを渡す）。fast_tap_face は iPhone の UA に。relay_basic・privacy_shield 通過。**実機のカメラでの通りやすさは持ち主の確認待ち**。
- v585 「（v584 の）顔認証がスマホのもともとある顔認証でなかった」→ Xiaomi の顔認証は弱い認証の扱いでアプリ・ブラウザの本人確認に使えないと説明し、「1 カメラのまま／2 スマホの本人確認（指紋）」から **持ち主は 2**。
  `zgFaceCamMode()` は false（カメラの形は使わない。コード・face/・face_cam.js は残置。戻す時は `myOS()!=='iPhone'`）。`zgFaceVerify` はスマホの本人確認の id があればそれ、v584 でカメラだけ登録した分はオフにするまでカメラ。
  fast_tap_face を `UA=android` でも通過（Android もスマホの本人確認）。relay_basic・privacy_shield 通過。
- v586 「トップ画面の背景は白がいい」（持ち主）。`<style id="v586-white">`（末尾）: トップの地を白に（上の見出しは紺のカードのまま、ニュース欄は白に細い枠と薄い影）。tools/top_v586.png。privacy_shield 通過。**上げた人の画面だけ変わる**。
- v587 「アプリを開いた時、相手の緑ランプが1秒程度点く。なぜ？」（持ち主）。原因: `setNet('open')`（自分の通信がつながった時）が相手を見ずに `#net` を緑にし、5秒ごとの `peerPresenceTick` が「相手の合図が70秒より前」と見て消していた。
  さらに相手の合図がまだ無い時（live=0）も「いる」扱いだった。→ `peerLampOn()`: 緑は相手の合図（`__zgsPeerLast`/`__zgsPeerLive`）が70秒以内の時だけ。合図が無い時はホストは消したまま、ゲスト（ホストの合図が来ない作り）は今までどおり緑。
  相手の app-live を受けたらすぐ見回り（最大5秒待たずに緑）。試験 `tools/e2e/lamp_flash.js`（v586 は①②で緑になる → v587 はならない。make_test に setNet・peerPresenceTick を出した）。relay_basic・privacy_shield 通過。**上げた人の画面だけ変わる**。
- v588 「（メッセージの時刻で）なぜ鳴った時刻は分からないの？」（持ち主・12/4 07:17〜07:19 の4通が「鳴った時刻はまだ届いていません」）。Workers Logs では4通とも iPhone の sw.js が1〜3秒で /seen を返していた（＝鳴っていた）。
  原因: 表の「🔔 通知が鳴った」は iPhone がアプリを開いた時の `rang` だけで、/seen（v568）は「届いたか」の判定にしか使っていなかった。
  直し: 送る時に暗号文の末尾32文字→mid を覚え（`seenMidNote`、localStorage `zg_seen_mid` 80件）、`seenPoll` で合図が返ったら `seenApplyToMt` が `mtMark(mid,'rg',時刻)`。覚えていない分（この版より前に送った分）は送った時刻の前20秒以内の自分のメッセージに入れる。
  履歴を開いている間は `hostRangSync` から9秒ごとに seenPoll。試験 `tools/e2e/seen_rang.js`（make_test に seenApplyToMt・mtLoad）。peer_seen・msg_times・relay_basic 通過。**ホスト（持ち主）が上げれば効く**（相手は v568 以上なら合図を返している）。
- v589 「今日の15分で消えたメッセージを復元したい。自分のスマホ（Android）だけ。相手（iPhone）には絶対に復元しない」（持ち主）。中継所（Worker の /r/）に12時間残っている暗号文を、ホストのスマホで読んで**見るだけ**の画面を作った。
  場所: アクセス履歴（トーク画面の名前を5回タップ、ホストだけ）の「消えたメッセージを見る（12時間以内）」`#mem-restore` → `zgRestoreOpen`（`S.isHost!==true` なら何もしない）。`zgRestoreFetch` は GET `/r/<topic>/json?poll=1&since=0` だけ、`unseal` で chats・chat・photo を読み、写真は `zgRestorePhoto`（fh を確かめて復号）。
  **何も送らない・保存しない・トーク（S.chat）に戻さない**。閉じる／裏に回ると画面ごと消える。相手のスマホは何も変わらない。12時間より前の分は中継所に無いので戻せない。
  試験 `tools/e2e/restore_view.js`（make_test に zgRestoreOpen・zgRestoreFetch）: 文字・スタンプ・写真が見える、開いている間の送信0・Net.send 0、B の画面そのまま、A の保存の項目も変わらない、ゲストでは開けない。※削除の直後は削除の合図が出るので25秒待ってから見る。relay_basic・privacy_shield 通過。**ホスト（持ち主）が上げれば使える**。
- v590 「（消えたメッセージを見る）を押してもずっと同じ」（持ち主）。原因: 中継所の `/json?poll=1` は1回に**古い順で500件まで**（`POLL_ROWS`）。12時間分には既読・合図も大量にあり、500件で切れて新しいメッセージが出なかった。
  直し: `zgRestoreFetch` は最後の時刻を `since` にして続きを取り（最大60回、id で重複を除く）、500件未満で止める。Worker は変えていない。restore_view に「合図を620件ためた後の新しいメッセージも見える」を追加して通過。relay_basic 通過。**ホスト（持ち主）が上げれば効く**。
- v591 「メニュー・スタンプ・削除・TikTok の所に表示設定を入れて。文字の大きさ・背景を変えられるように。ほかにも案があれば」（持ち主）→ 背景は「色を増やす。グラデーションや縦のストライプも。1人が変えたら2人とも同じに」、ほかの案は「吹き出しの色」を選んだ（暗い画面・時刻を大きく は選ばれなかった）。
  下の段に「表示」`#btn-disp`（スタンプと削除の間）。押すと下から `#zg-disp`（✕・外を押す・裏に回ると閉じる）: 文字の大きさ（小14・標準16・大19・特大22px、localStorage `zg_font_sz`、html に `zgfs-*`）・自分の吹き出しの色（紫・青・緑・ピンク・オレンジ・青緑・茶・黒、`zg_bub_col`、`zgb-*`）・トークの背景。
  文字の大きさは入力欄の font-size を変え、`zgColsCalc`（resize を出して測り直す）が吹き出しの `--zg-fs` と2台の列数に反映（大きくすると列数が減り、cols_sync で相手の改行もそろう）。文字の大きさ・吹き出しの色は**この端末だけ**。
  背景は `BG_COLORS` を26種に（単色12・グラデーション8 `g…`・縦じま6 `s…`、4つ目に CSS）。id は英小文字だけ（合図 `bg` の決まり）なので v575 の仕組みのまま**2人でそろう**（相手が v590 以前なら知らない id は水色に見える）。`bgPickPaint` は `.zg-bgpick` すべて（設定と表示の画面）に描く。
  CSS は末尾の `<style id="v591-disp">`。処理は背景のスクリプト（`applyDisp`・`dispOpen`/`dispClose`）。試験 `tools/e2e/display_settings.js`（1台、SHOT=1 で tools/disp_v591.png）。bg_sync にストライプを追加。relay_basic・cols_sync・privacy_shield・emoji_input 通過。**背景を相手とそろえるには2人とも上げる**。
- v592 「文字のサイズも相手と同じにして」（持ち主）。文字の大きさも背景（v575）と同じ形で2人でそろえる: 新しい合図 `fsz`（`{f,at}`、PRIV・`ntfyKeep` に追加＝中継所に残る）・`fsz-ack`。
  選ぶと localStorage `zg_font_at` に時刻、`fszShare` → 受け取るまで10分ごと（開いている間・最大3日、`zg_fsz_out`）。受け取った側は自分の変更より新しければ `zg_font_sz` を変えて `window.__zgApplyDisp`。吹き出しの色は今までどおりこの端末だけ。
  試験 `tools/e2e/fsz_sync.js`（A→B・B→A・閉じている間の変更・吹き出しの色は伝わらない）。bg_sync・display_settings・relay_basic・cols_sync・privacy_shield 通過。**2人とも v592 でないとそろわない**。
- v593 「背景が前の人のイラストに戻ってない？（相手）」→ 今の版にイラストを出す道は無い（v573 から色だけ）。相手が v572 以前のままの可能性が高いので、アクセス履歴の「相手の版」を見てもらうよう伝えた（返事待ち）。
  「あのイラストはまだ残ってるの？」「消してくれ」（持ち主・強い希望）→ index.html に使わずに残していた2人のイラスト `BG_ONE`（約160KB）を削除。**このイラストは二度と戻さない・使わない**。git の過去の記録には残る（消すには履歴の書き換えが要る。持ち主に相談中）。
  display_settings・bg_sync・relay_basic・privacy_shield 通過。
- 2026-11-29 持ち主の了承で、公開フォルダに残っていた古い版のコピーを削除（`index (2)〜(7).html`・`index-10.html`・`index-v172.html`・`index-v321.html`・`download`＝古い版の HTML・`diff-v20x.txt`・使っていない画像 `plog.png`）。
  同じアドレスで開かれると、同じ保存場所を古い作りで書き換えるおそれがあった。git の履歴には残る。アプリの版は変えていない（更新は不要）。
- Worker に「1日に保存する数のブレーキ」`SOFT_STORE`（既定8000件/日、`env.SOFT_STORE` で変えられる）を作成済み・**未公開。2026-11-19 持ち主「いったんはブレーキはいらない」→ 既定は `SOFT_STORE = 0`（無効）にした**。使う時は 8000 などにして Worker を書き込む（説明済みのデメリット: かかった日は、相手が閉じている間のメッセージが通知か2人同時に開いた時の送り直し〈最大約10分〉で届く。送った側には送信済みと出る）。超えた分は保存せず流すだけ（中継所ごと止まるより良い）。数は kv `cnt:日付` に「総数|保存数」。手元の wrangler で上限3 → 6通中3通だけ保存を確認。

## 構造のメモ（行番号は目安。検索で探すこと）
- メインのスクリプトは `<script>(function(){'use strict'; …})();</script>` の1つの大きな閉じ込み。外から内部は見えない（テスト用に `tools/make_test.py` で `window.__t` を出す）。
- 通信: `var Net={…}`（ntfy: SSE/WS/ポーリング、429対応）、`var Fast`（公開MQTT）。暗号: ECDH→AES-GCM（`seal/unseal`, `pairSecret`）。
- 送信: `submitChat → queueChat → flushOutbox`。相手の受信確認(peerAck)が来るまで再送し続ける。表示文は `metaText`。
- 写真: `sendPhoto`, `photoQueueTick`, `photoStuckSweep`, `photoAutoRetry`。かけら(約1200字)に分けて送る。受信側は pid で重複を除く。
- 入室: `startAnnounce`(ゲスト) / `approveJoin`(ホスト)。3人目は `thirdPartyAlert`。
- スタンプ: `STICKER_CATEGORIES`（絵文字）＋ `DOG_STK`（とー君の画像WebP）。タブの動きは名前で割り当て。
- 背景: ファイル末尾の `<style id="bg40-css">` と `<script>`（`BG_COLORS`・`applyBg`）。前のイラスト `BG_ONE` は v593 で削除。
- トーク画面の上（v512）: `header.bar` の `.brand .zb-peer`（相手の名前・合図）と `#zg-hd-tools`。旧2段目 `.lhead` は隠しているだけ（`#btn-sel`・`#lh-av` などは中に残る）。覆い `#zg-shield`、音声入力は main の閉じ込みの最後の v512 のかたまり。

## 確認のしかた
```
node tools/check_syntax.js index.html              # 全scriptの構文チェック（scripts N errors 0 になること）
node --check sw.js && wc -c sw.js                  # sw.js が空でないか
python3 tools/make_test.py index.html /tmp/zg      # テスト用（内部を window.__t に出す）を作る
node tools/shot_chat.js /tmp/zg                    # トーク画面の画像
bash tools/run_e2e.sh tools/e2e/relay_basic.js     # 2台の送受信テスト（中継所を手元で立てる）。ほかのテストは tools/README.md
```
通信（実際の送受信・ライブ・電話）は、ここでは試せない。**2台のスマホで確認してもらう。**

## 未解決・次にやると良いこと
- 「メッセージ・写真が届かないことが多い」→ 原因は公開の無料中継（ntfy.sh）の回数制限が有力。
  根本対策は自分専用の通知サーバー(Cloudflare Workers)。アプリは設定画面の「つうちサーバー」(`zg_psrv`)に対応済み。
  → **Workerのコードを作成済み**（`worker/zatsugaku-push.js`、手順は `worker/README.md`）。v451で中継所も同じWorkerに入れた（KVは使わずDurable Objectのみ）。
    デプロイは Deploy ボタン（deploy.workers.cloudflare.com/?url=…/tree/main/worker）か、APIトークンで代わりに行う。VAPID鍵は初回 `/key` で自動生成しDOに保存。暗号(RFC8291)とVAPID署名は http_ece と node:crypto で検証済み。
    **デプロイ済み**: https://zatsugaku-push.pprnt908.workers.dev （APIで直接書き込み。前の版のKV「SUBS」もバインドし、VAPID鍵と登録を引き継ぐ）。
    この作業環境からは workers.dev に繋がらないので、動作確認は持ち主のスマホで /key を開いてもらう。
  - 注意: 受け手の端末は Worker の鍵で購読し直すので、送り手が ntfy に落ちた分はその端末に届かない（既存の設計のまま）。
- 赤ちゃんスタンプ(約5MB)の軽量化の余地。
