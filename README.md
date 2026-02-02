# lambda-fullstack-app

AWS Lambda の関数 URL 1本で SPA + API を動かす社会実験()。

## 構成

- **Frontend**: Preact + @preact/signals + PicoCSS (Vite でビルド、singlefile でインライン化)
- **Backend**: Hono on AWS Lambda (静的ファイル配信 + API)
- **Infra**: OpenTofu (Lambda + 関数 URL + IAM + CloudWatch Logs)
- **Reserved Concurrency**: 1 (常にウォーム維持、コールドスタート回避)

CloudFront なし。API Gateway なし。S3 なし。Lambda だけ。

## ディレクトリ構成

```
app/
  backend/          # Hono (API + 静的ファイル配信)
  frontend/         # Preact SPA
  package.json      # pnpm workspaces ルート + deploy スクリプト
infra/              # OpenTofu
```

## セットアップ

```bash
# インフラ (初回のみ)
cd infra
tofu init
tofu apply

# アプリ
cd app
pnpm install
pnpm deploy
```

## 制約

- 同時リクエスト数 1。並列リクエストは 429 になる
- フロントエンドは singlefile でインライン化し、HTML 1リクエストで完結させている
- 複数人が同時にアクセスすると普通に死ぬ
