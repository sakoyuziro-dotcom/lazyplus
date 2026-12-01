# Lazyplus 2.1 β — Cloudflare 無料枠向け

公開前の開発版です。Workers Static Assets + D1 を利用します。Pagesや自宅サーバーは不要です。無料プランを選び、有料プランに変更しないでください。無料枠超過時は利用できなくなることがあります。

## 初期設定（PC、Node.js、Cloudflare無料アカウントが必要）
1. このフォルダで `npx wrangler login` を実行。
2. `npx wrangler d1 create lazyplus` でDBを作り、出力されたdatabase_idを wrangler.jsonc の REPLACE_WITH_D1_ID に貼る。
3. `npx wrangler d1 execute lazyplus --remote --file=schema.sql` を実行。
4. `npx wrangler secret put AUTH_PEPPER` を実行し、パスワード管理ツールなどで生成した32文字以上のランダムな秘密を入力する。紛失・変更すると既存ユーザーがログインできなくなるため安全に保管する。
5. 公開前に利用規約・プライバシーポリシーの問い合わせ先、保存期間・通報対応・バックアップの方針を決め、public内の文書を修正する。名称やロゴの法的確認も別途行う。
6. `npx wrangler deploy` を実行。出力される workers.dev URLを利用する。

## 一回限りの招待コード発行
`node invite.mjs` を実行するとコードとSQL実行コマンドが表示される。表示されたコマンドを実行してからコードを友達本人にだけ送る。登録成功時に消費される。退会後も再利用できない。管理者本人の登録にも必要。

## 注意点・未確認事項
- Cloudflareへの実デプロイおよびブラウザ・iPhoneでの動作確認は未実施。JS構文、SQLiteスキーマの基本確認のみ。
- 公開前に複数端末で登録・ログイン・記録・アイコン・DM・ブロック・退会・第三者アクセス拒否を確認する。
- パスワードはブラウザのPBKDF2-SHA256（60万回）で導出し、サーバーで秘密鍵付きHMACを保存する。導出値も認証に使える秘密情報なのでHTTPS必須。独自認証のため専門的なセキュリティ審査が必要。復旧機能はない。
- 参加者全員にID・プロフィール・怠け記録を表示する。DMは当事者のみ、運営者はDBを参照可能。E2E暗号化なし。DMは直近500件を取得する。約20秒間隔で同期、非表示タブでは停止する。
- 通報はD1に保存されるが管理画面なし。管理者がダッシュボードで確認する。退会後の通報・招待情報・バックアップの扱いは公開前に定める。レート制限データの定期削除も必要。
- 旧版のアカウントやDMは自動移行しない。記録JSONを新規登録後に読み込む方式。バックアップはD1の公式エクスポートを利用し安全に保管する。自動バックアップ手順・運営者の対応体制は未整備。
- 公式資料: https://developers.cloudflare.com/workers/platform/limits/ 、 https://developers.cloudflare.com/d1/platform/limits/
