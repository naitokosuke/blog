# Deployment

デプロイと CI/CD。

## Hosting

Cloudflare Workers でホスティングしている (Worker の名前は `blog`)。
カスタムドメインは `blog.naito.dev` で、確認用に `https://blog.naitokosuke.workers.dev` も残している。

ページは事前レンダリングした静的アセットとして配信し、次のものだけ Worker が実行時に応答する。

- `/api/ogp` (リンクカードの情報取得)
- Nuxt Studio のルート (`/_studio`、`/__nuxt_studio/**`)
- Nuxt Content の実行時クエリ (`/__nuxt_content/**`)

## Build Commands

```bash
# 開発サーバー
vp run dev

# Cloudflare Workers 向けのビルド
vp run build:cloudflare

# そのビルドをデプロイ
vp run deploy:cloudflare
```

`build:cloudflare` は `NITRO_PRESET=cloudflare_module` で `cf build` を実行する。
このときだけ Nitro の `cloudflare_module` プリセット、`modules/cloudflare-build-output.ts`、Nuxt Content の D1 設定が有効になる。

## Configuration

Worker の設定は `cloudflare.config.ts` にあり、`cf` CLI が読む (Wrangler の設定ファイルは置かない)。

| 項目         | 内容                                     |
| ------------ | ---------------------------------------- |
| `domains`    | `blog.naito.dev`                         |
| `env.ASSETS` | 事前レンダリングしたページと静的ファイル |
| `env.DB`     | D1 データベース `blog` (Nuxt Content 用) |
| `entrypoint` | `.output/server/index.mjs`               |

D1 には手で何も入れない。Nuxt Content が最初のクエリのときにビルド時のダンプから中身を作り直す。

## CI/CD Pipeline

`main` への push で公開される。

- GitHub Actions の `deploy` ジョブ (`.github/workflows/deploy.yml`) が Cloudflare 向けにビルドする。プルリクエストではこのビルドが通ることだけを確かめる
- `main` への push のときは、ビルドが通ったあとに Workers Builds のデプロイフックを呼ぶ
- Workers Builds が `pnpm run build:cloudflare` と `pnpm run deploy:cloudflare` を実行して公開する

プルリクエストごとのプレビューは作らない。

## Secrets

| 場所           | 名前                                    | 説明                                  |
| -------------- | --------------------------------------- | ------------------------------------- |
| GitHub Actions | `CLOUDFLARE_DEPLOY_HOOK`                | Workers Builds のデプロイフックの URL |
| Worker         | `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID`     | Nuxt Studio の GitHub OAuth アプリ    |
| Worker         | `NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET` | 同上                                  |

Worker のシークレットは `cf workers secrets update <名前> --worker blog` で設定する。

## Vercel

以前は Vercel で公開していた。Vercel のプロジェクトは残してあり、`vercel.json` で Git からのビルドを止めている。

## Post-Deployment

デプロイ後の確認事項。

- サイトが正常に表示されるか
- OG 画像が生成されているか
- `sitemap.xml` と `feed.xml` が存在するか
- `robots.txt` が正しいか
