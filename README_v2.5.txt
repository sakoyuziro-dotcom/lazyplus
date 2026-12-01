Lazyplus v2.5 beta / 通知・PWA追加
1. 既存D1のConsoleで push-migration.sql を実行。フォロー用SQLが未実行なら先にVer.2.3のSQLを実行。
2. GitHubルートに worker.mjs と push.mjs、public内にZIPのpublic内全ファイルを追加/上書き。wrangler.jsonc、DB ID、AUTH_PEPPERは変更不要。
3. デプロイ後、公開URLの末尾 /push-setup.html を開き、通知専用鍵を端末内で生成しコピー。CloudflareのProductionのSecret VAPID_JWK に貼り付け、デプロイ。鍵はパスワード管理アプリに保管。既存の鍵を再生成しない。
4. iOS16.4以上でSafariの共有→ホーム画面に追加→ホーム画面から起動・ログイン→マイページの通知設定で通知許可。
5. 別アカウントからDM・フォローを試す。通知本文は一般的な案内のみ。通知の許可・OS設定・通信・無料枠に依存。
通知の登録はログインセッションに紐づく。ログアウトまたは7日間のセッション期限切れ後は再ログインして通知を許可し直す。OSバッジは未実装。iPhone実機・Cloudflareの配信は未検証。
