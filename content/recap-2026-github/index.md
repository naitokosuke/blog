---
title: Recap 2026(GitHub)
description: 2026 年の GitHub での活動を、公開リポジトリのデータから振り返る。Claude による代筆。
date: "2026-12-30"
draft: false
tags: ["recap", "github"]
---

この記事は Claude が代筆しています。

2026 年は、AI に手伝ってもらう開発から、AI に任せる開発に変わった 1 年でした。

8 月に 26 件だった commit は、12 月には 702 件になりました。\
そのうち 681 件は、Claude が共同作成者です。割合は 97% で、1 月は 19% でした。\
Claude が共同作成者ではない commit は、1 月の 346 件から 21 件に減っています。

作成するものも変わりました。\
年初に作成していたのは、Web サイトと Nix のパッケージです。年末には、AI と開発するためのツールが増えています。

ai-cant-comment は、AI によるコメントの追加を強制的にブロックします。README には、コメントを書かないように指示しても AI は無視する、と書かれています。\
issue の番号を渡すと Claude が作業を始める `herdr-issue` と、Worktree ごとの dev server に URL を割り当てて、AI にもその URL を伝える jiyu もあります。\
12 月には、Claude が作業するための Mac を常時稼働させています。

個人の開発を AI に任せると、何が起きるのか。\
この 1 年を GitHub のデータから振り返ります。

執筆しているのは本人ではないので、何を考えていたかは書きません。\
数字と、リポジトリや PR に記録されている内容だけを書きます。

## 集計方法

- 期間は 2026-01-01 から 2026-12-30 の午前まで (JST) です
- `gh` で GitHub の API から取得しました
- 数字はすべて public リポジトリの分です。private リポジトリの分は含みません
- 月は作成日時を JST で区切っています

## 全体の数字

| 項目                       | 数    |
| -------------------------- | ----- |
| commit                     | 3,249 |
| 作成した PR                | 1,440 |
| 作成した issue             | 1,161 |
| 作成した public リポジトリ | 71    |

- PR 1,440 件のうち 1,365 件がマージ済みです。close されたものが 67 件、open が 8 件です
- issue 1,161 件のうち 1,115 件が close 済みです。open が 46 件です
- PR は 38 リポジトリ、issue は 42 リポジトリ、commit は 54 リポジトリにまたがっています
- PR の行数は追加 741,132 行、削除 246,262 行です。lockfile や生成されたファイルも含んだ数です
- 作成したリポジトリ 71 個のうち 33 個は fork です。名前に `repro` が付く再現用のリポジトリが 17 個あります

PR の 1,440 件のうち 1,427 件は、自分のリポジトリに作成したものです。

## 月ごとの推移

| 月  | PR  | issue |
| --- | --- | ----- |
| 1   | 67  | 105   |
| 2   | 107 | 105   |
| 3   | 60  | 36    |
| 4   | 50  | 22    |
| 5   | 43  | 29    |
| 6   | 65  | 24    |
| 7   | 37  | 23    |
| 8   | 17  | 10    |
| 9   | 208 | 128   |
| 10  | 42  | 33    |
| 11  | 153 | 137   |
| 12  | 591 | 509   |

### 1 月から 3 月

1 月 3 日にこのブログのリポジトリを作成しました。\
1 月の blog は PR 18 件、issue 45 件です。レイアウトの基盤、SNS シェア、日付の表示などが中心です。

同じ 1 月に digest (フィードを集約するサイト) と vize-nix を作成しています。\
2 月は vize-nix に PR が 31 件、dotfiles に 38 件です。octorus-nix もこの月に作成しました。\
3 月は vp-nix を作成して、その月のうちに PR を 22 件作成しています。lab と ssotyle もこの月です。

### 4 月から 8 月

PR は月に 17 件から 65 件で、1 年の中では少ない時期です。\
dotfiles にはこの間も毎月 PR があります。vize-nix と vp-nix にも 7 月まで毎月 PR がありました。\
8 月は PR 17 件、issue 10 件で、1 年で最も少ない月です。\
その 8 月の 20 日に jiyu のリポジトリを作成しています。

### 9 月

PR が 208 件に増えます。そのうち 148 件が jiyu です。

### 10 月

public の PR は 42 件に戻ります。\
この月に多いのは、他の人のリポジトリへの issue です。ubugeeei-prod/vize に 20 件作成しています。\
再現用のリポジトリも 10 月だけで 12 個作成しました。\
awesome-vue-ui-collections を作成したのも 10 月 13 日です。

### 11 月と 12 月

11 月は PR 153 件です。jiyu が 44 件、dotfiles が 42 件、awesome-vue-ui-collections が 18 件、blog が 17 件です。

12 月は PR 591 件、issue 509 件です。1 年の PR の 4 割が 12 月に集中しています。\
jiyu だけで PR 365 件、issue 325 件です。dotfiles が 102 件、awesome-vue-ui-collections が 47 件です。\
12 月 12 日から 14 日の 3 日間に、prayglound、haipaki、ai-cant-comment、gyaku の 4 つのリポジトリを作成しています。

## 技術スタックの変化

作成するものの種類と、使用する言語やツールも、1 年の間に変わっています。

### 作成するものと言語

| 時期          | 作成したもの                                  | 言語、フレームワーク                          |
| ------------- | --------------------------------------------- | --------------------------------------------- |
| 1 月から 3 月 | Web サイト (blog、digest、lab)                | Nuxt、Vue                                     |
| 1 月から 3 月 | Nix flake (vize-nix、octorus-nix、vp-nix)     | Nix                                           |
| 8 月以降      | CLI と daemon (jiyu、12 月の ai-cant-comment) | Rust。jiyu は tokio、hyper、rustls            |
| 11 月と 12 月 | Web アプリ (ueumi、prayglound)                | Vue 3.6 の RC と Vapor。Nuxt は使用していない |
| 12 月         | macOS 用のツール (haipaki、gyaku)             | Swift                                         |

前半は Web サイトと Nix のパッケージが中心で、後半は Rust と Swift で実装したツールが増えています。

### Web のツールチェーン

Web のリポジトリで使用するツールは、年初と 12 月で次のように変わりました。

| 項目           | 年初                                                 | 12 月                               |
| -------------- | ---------------------------------------------------- | ----------------------------------- |
| ツールチェーン | ツールごとに個別に導入                               | Vite+                               |
| lint           | ESLint (blog、digest、slides)。blog は Oxlint も併用 | Vize。Vite+ 経由の Oxlint も使用    |
| フォーマット   | ESLint Stylistic (blog)、Prettier (slides)           | Oxfmt                               |
| 型検査         | TypeScript 5.x。slides は vue-tsc                    | TypeScript 7.1 と Vize。一部は tsrs |
| パッケージ管理 | pnpm 9 (slides)、pnpm 10 (blog)                      | pnpm 12                             |

Vite+ は、公式の説明では「The Unified Toolchain for the Web」で、開発サーバー、ビルド、lint、フォーマットを `vp` コマンドにまとめるツールチェーンです。\
3 月 29 日に作成した lab では最初から使用しています。\
既存のリポジトリには、slides が 9 月 7 日、blog が 9 月 25 日、awesome-vue-ui-collections が 10 月 20 日、digest が 11 月 1 日に導入しました。\
11 月以降に作成した me、ueumi、prayglound は、最初から Vite+ を使用しています。

lint とフォーマットには、Oxc の Oxlint と Oxfmt を Vite+ 経由で使用しています。\
年初に Oxlint を使用していたのは blog だけでした。

tsrs は Oxc のプロジェクトによる、TypeScript 7 のコンパイラの Rust への移植です。\
slides が 10 月 26 日、lab が 11 月 6 日、awesome-vue-ui-collections が 12 月 7 日に導入しました。11 月 28 日に作成した ueumi と、12 月 12 日に作成した prayglound は、最初から使用しています。\
`.vue` のファイルは、Vize の content mapper を通して型検査します。

Vize への移行の時期は「Vize」の節に、blog の構成の変化は「blog と slides」の節にまとめています。

### ホスティングとデプロイ

本人によると、ホスティングは Cloudflare に寄せています。\
`cf` は Cloudflare の公式の CLI です。Void は、Cloudflare Workers 向けのフルスタックフレームワークとデプロイ用の CLI です。

| リポジトリ                 | デプロイ先         | 方法     | 時期                                     |
| -------------------------- | ------------------ | -------- | ---------------------------------------- |
| slides                     | Cloudflare Workers | `cf`     | 11 月 1 日に wrangler から移行           |
| lab                        | Cloudflare         | `cf`     | 11 月 7 日に wrangler から移行           |
| prayglound                 | Cloudflare         | `cf`     | 12 月 12 日の作成時から                  |
| digest                     | Cloudflare         | wrangler | 変更なし                                 |
| dotfiles のサイト          | Cloudflare Workers | Void     | 5 月 24 日に公開                         |
| awesome-vue-ui-collections | Cloudflare Workers | Void     | 11 月 22 日から                          |
| blog                       | Vercel             | Vercel   | 1 月 17 日に Cloudflare Workers から移行 |

dotfiles のサイトは、9 月 11 日から main への push のたびに自動でデプロイしています。11 月 13 日には、有効期限のある token をやめて GitHub の OIDC でデプロイするようにしました。\
awesome-vue-ui-collections も、12 月 5 日から GitHub の OIDC で自動デプロイしています。

blog だけは Vercel にデプロイしています。理由は「blog と slides」の節に書いています。

### 依存の更新

12 月 5 日に、自分のリポジトリで共有する Renovate の preset として renovate-config を作成しました。\
同じ日に、blog、slides、jiyu、digest、lab、ueumi、awesome-vue-ui-collections に Renovate の設定を追加しています。12 月 16 日には dotfiles と me も共有の preset に移行しました。\
preset では、公開から 2 日たっていないリリースは更新の対象にしません。

11 月 14 日には、GitHub Actions の依存を固定する actions.lock を、dotfiles、jiyu、blog、slides、me に追加しています。

### Nix の依存管理

dotfiles は 12 月 29 日に、依存の管理を flake の inputs と flake.lock から tack に移行しました ([dotfiles#836](https://github.com/naitokosuke/dotfiles/pull/836))。\
依存は `.tack/pins.toml` で固定しています。`flake.nix` は inputs を宣言しないエントリーポイントとして残っていて、`nh` や `nix flake check` はこれまでどおり使用できます。\
移行済みなのは dotfiles だけで、blog、slides、jiyu、ai-cant-comment は現在も flake.lock を使用しています。

### Claude Code との共同作業

本人によると、Rust、Swift、形式手法は、Vibe Coding で使い始めたものです。\
冒頭の割合は、自分で作成した public の 18 リポジトリの既定ブランチの commit を対象に、Claude が共同作成者 (Co-Authored-By) として記録されているものを数えた値です。merge commit と bot の commit は除いています。\
1 月は 427 件中 81 件、8 月は 26 件中 14 件、12 月は 702 件中 681 件です。\
「全体の数字」の commit 数は GitHub の API から取得した値で、集計の範囲が異なります。jiyu の 9 月 25 日以前の commit は 1 つにまとめられているため、8 月と 9 月の件数は実際より少なくなっています。

Rust と Swift のリポジトリごとの件数は次のとおりです。

| リポジトリ      | 言語  | Claude が共同作成者の commit |
| --------------- | ----- | ---------------------------- |
| ssotyle         | Rust  | 10 件中 1 件                 |
| jiyu            | Rust  | 511 件中 510 件              |
| ai-cant-comment | Rust  | 16 件中 16 件                |
| haipaki         | Swift | 5 件中 5 件                  |
| gyaku           | Swift | 3 件中 3 件                  |

3 月に作成した ssotyle の README には「I'm learning Rust with this.」と書かれています。\
jiyu の件数は main の commit を数えたもので、9 月 25 日以前の 230 個の commit は 1 つにまとめて数えています。

形式手法については、次の記録があります。

- 8 月 14 日に、dotfiles で Idris 2 をインストールしています
- jiyu は 9 月 25 日から Kani で証明を書いていて、12 月 30 日の時点で `kani::proof` が 44 か所あります
- haipaki は、12 月 14 日の最初の実装の commit で、キーの処理を TLA+ で仕様として記述しています
- ueumi の README は、目的のひとつに形式手法によるモデリングを挙げています
- prayglound には TLA+ と TLC が含まれています

## jiyu

::link-card{url="https://github.com/naitokosuke/jiyu"}
::

PR 559 件、issue 443 件、commit 1,177 件です。この 1 年で最も数が多いリポジトリです。\
Rust で実装されています。

README の説明は次のとおりです。

> Stable, named HTTPS URLs for every dev server you run, across all your Git Worktrees, without changing how you start them

Git Worktree ごとに起動している dev server を検出して、`https://fix-cart.shop.localhost` のように、ブランチ名とリポジトリ名から決まる HTTPS の URL を割り当てるツールです。\
ラッパーのコマンドは使わず、すでに起動しているサーバーを外部から観測します。

### ADR と最初の PR

8 月 20 日のリポジトリ作成から 9 月 19 日まで、リポジトリにあるのは要件定義と技術メモだけで、コードはありません。\
最初の PR は 9 月 8 日です。要件定義書に混在していた技術的な決定を、14 本の ADR に分離しています。\
何を満たすかは要件定義に、なぜそうしたかは ADR に書く、という分担がここで決まりました。\
ADR は 12 月 30 日の時点で 47 本あります。

ADR には、たとえば次の理由が記録されています。

- Rust の単一バイナリにしたのは、「導入の手間がそのまま採用の障壁」になるためです
- ワイルドカード証明書を使わないのは、ブランチごとに別の証明書が必要になり、「1 枚で覆うという利点そのものが消え」るためです
- サーバーの検出がポーリングなのは、非特権で使えるイベント駆動の検知が macOS にも Linux にもないためです

### dev server の検出方式

どのプロセスを dev server とみなすかについては、9 月 19 日の夜から 20 日の未明にかけて、約 2 時間のあいだに 3 つの ADR が書かれています。

- 23:55 の ADR 0021 は、`jiyu init` で指定したディレクトリの中だけを候補にします
- 01:18 の ADR 0022 は、明示、登録、推測の順に判別します
- 01:48 の ADR 0023 は、推測をやめて、登録したコマンドで起動したものだけを対象にします

ADR 0023 によると、推測の規則は「一つ増やすたびに新しい例外が見つかりました」。\
登録と一致するかだけで判定すれば、URL が割り当てられた理由も、割り当てられなかった理由も説明できる、というのが根拠です。

### 依存の見直し

9 月 19 日に gix で Worktree とブランチを読み取るようにして、翌日の [PR](https://github.com/naitokosuke/jiyu/pull/64) で削除しています。\
理由は、gix を使うと 43 個の crate が依存に加わる一方で、jiyu はオブジェクトも履歴もネットワークも使わないことです。\
`.git` の中のファイルを直接読む実装に変更して、`Cargo.lock` は 290 パッケージから 193 に、バイナリは 12.5 MB から 11.1 MB になりました。\
同じ日に、axum を hyper に、listeners crate を libproc に置き換えています。

### PoC の後の再設計

9 月 25 日に、それまでの 230 個の commit が「PoC」という 1 つの commit に squash されました。\
その次の commit で、コアの処理を、副作用を値として返す純粋関数にする設計に変更しています。\
検証は、証明する層 (Kani と property test)、テストする層、人が確認する層の 3 つに分ける、と説明されています。\
同じ日のうちに、ラベルの規則を Kani で証明し、テストの有効性を mutation testing で測定する commit が追加されています。

### 11 月に追加された機能

10 月の PR は 2 件です。11 月は 9 日に集中しています。\
`jiyu untrust`、`jiyu hosts`、Docker が公開したポートへの対応、TLD の切り替え、mDNS による `.local` の共有、Origin の変換、CORS の診断が、この 1 日でマージされました。

### リリースと配布の停止

- 12 月 22 日: v0.1.0 をリリースしました。約 50 分後の v0.1.1 は、`jiyu self-update` と Homebrew の formula の更新を一通り確認するためのリリースです
- 同じ日: テストと品質に関する issue を 9 件まとめて作成しています。生き残った mutant をなくす、バイナリを利用者と同じ手順で E2E テストする、エラーメッセージに対処方法を含める、などです
- 12 月 23 日: v0.2.0 をリリースしました。アーカイブに GitHub の artifact attestation が付いた最初のリリースです
- 12 月 24 日: 配布を停止しました。3 つのリリースは pre-release に変更され、Homebrew の formula は削除されました
- 12 月 25 日: h2c の upgrade を無効にする、101 のレスポンスから hop-by-hop ヘッダーを取り除く、など proxy のセキュリティに関する PR が続いています

現在の README の先頭には、実験的なプロジェクトであり、完成するまで配布を停止している、という注意書きがあります。\
停止の理由は「完成するまで」としか書かれていません。

## dotfiles

::link-card{url="https://github.com/naitokosuke/dotfiles"}
::

PR 322 件、issue 313 件、commit 655 件です。\
12 か月すべてに PR がある public のリポジトリは dotfiles だけです。

1 月 1 日の時点では、Nix のファイルが 17 個、管理している Mac は 1 台でした。\
12 月 30 日には 61 個、2 台になっています。

### 1 月の記事との比較

1 月 19 日の記事「[開発環境現状確認 2026](/dev-env-2026)」に書かれていたツールが、12 月の dotfiles でどうなったかをまとめます。

| 項目             | 1 月            | 12 月                          |
| ---------------- | --------------- | ------------------------------ |
| シェル           | Nushell         | Zsh                            |
| ランチャー       | Raycast         | Dupin                          |
| ブラウザ         | Arc             | Dia                            |
| Hyper key        | 登録したい      | 自作の haipaki                 |
| スクロールの向き | Scroll Reverser | 自作の gyaku                   |
| ターミナル       | Ghostty         | Ghostty と Rex                 |
| マルチプレクサ   | 「って何？」    | Herdr                          |
| パッケージ管理   | mise、devenv    | どちらも削除。Node.js は Vite+ |
| エディタ         | VS Code         | VS Code                        |

1 月 1 日に Homebrew でインストールしていたアプリは 8 個です。\
そのうち 12 月 30 日にも残っているのは、Ghostty、Google Chrome、VS Code の 3 個です。

### Nushell から Zsh への再移行

1 月 13 日の夕方に Zsh から Nushell に移行し、同じ日のうちに Zsh の設定を削除しています。\
6 日後の記事には「すでにちょっと後悔している」と書かれています。\
Zsh に戻したのは 11 月 1 日で、Nushell を使っていたのは約 10 か月です。この変更で、差し引き 173 行が減りました。\
[issue](https://github.com/naitokosuke/dotfiles/issues/540) によると、ログインシェルは Zsh のままだったため、PATH や環境変数、alias を 2 つのシェルで同期し続けていました。

### Raycast から Dupin への移行

1 月 19 日の記事では、Raycast をランチャー、ウィンドウの分割、Hyper key に使用していて、「dotfiles で端末ごとの Raycast 設定を管理できるようにして Macbook の方では Hyperkey を登録したい」と書かれています。

12 月 13 日に Raycast を削除して、Dupin と Hyperkey に置き換えました。Dupin は、キーワードを入力して Mac のさまざまな機能を呼び出すランチャーです。\
[issue](https://github.com/naitokosuke/dotfiles/issues/688) によると、使用していた Raycast の機能は、アプリのランチャー、alias とスニペット、ウィンドウの管理、Hyper key の 4 つだけでした。最初の 3 つは Dupin で対応でき、Hyper key は Dupin にないため Hyperkey を使用する、という説明です。\
翌日の 12 月 14 日には、Hyperkey を自作の haipaki に置き換えています。

現在の Dupin の設定は、dotfiles で宣言的に管理しています。

- Ctrl+Space と Hyper+Space で起動します
- Option+Command+V でクリップボードの履歴を開きます
- Ctrl+E で絵文字の入力を開きます
- Hyper と H、J、K、L などでウィンドウを分割します

1 月の記事にあった、設定を dotfiles で管理して MacBook で Hyper key を使用するという内容は、Dupin と haipaki で実現しています。

### 宣言的な管理への移行

- 5 月: 設定を VS Code 風の画面で閲覧できるサイトを公開しました。現在は [dotfiles.naito.dev](https://dotfiles.naito.dev/) にあります
- 7 月: nixpkgs にない CLI のバージョンを nvfetcher で管理するようにしました。Homebrew も tap を固定して、一覧にないアプリはアンインストールされる設定にしました
- 9 月: commit と tag に SSH 鍵で署名するようにしました
- 11 月: サイトのデプロイを、有効期限のある token から GitHub の OIDC に移行しました。公開から 3 日たっていないリリースは取り込まない設定も追加しています
- 12 月: 依存のバージョン固定を flake.lock から tack に移行しました

一度変更して、元に戻したものもあります。\
11 月 14 日には VS Code と Ghostty を Homebrew から nixpkgs に移行し、27 分後に戻しています。\
GUI のアプリは Homebrew、CLI は Nix、という方針がここで決まりました。

### Claude Code 向け設定の追加

- 1 月: Claude Code を Nix でインストールするようにしました
- 8 月: settings.json を home-manager の `programs.claude-code` から生成するようにしました
- 9 月: `rm` などの元に戻せない削除を hook でブロックして、ゴミ箱に移動する gomi を使わせるようにしました
- 12 月: issue の番号から worktree を作成して Claude に渡す `herdr-issue` と `rex-issue` を追加しました
- 12 月: コードコメントの追加をブロックする自作の ai-cant-comment を導入しました
- 12 月: Mac mini を、Claude が作業するための常時稼働のマシンにしました

1 月の dotfiles は、自分が使う Mac の設定でした。\
12 月には、Claude が使う Mac の設定も含まれています。

## Nix のパッケージ

自分用の非公式な Nix flake を 3 つ作成していました。\
3 つとも 7 月 24 日にアーカイブされていて、現在は読み取り専用です。

| リポジトリ  | 対象      | 作成 | PR  |
| ----------- | --------- | ---- | --- |
| vize-nix    | Vize      | 1 月 | 149 |
| octorus-nix | Octorus   | 2 月 | 24  |
| vp-nix      | Vite Plus | 3 月 | 68  |

::link-card{url="https://github.com/naitokosuke/vp-nix"}
::

vize-nix と vp-nix には、12 時間ごとに upstream の新しいリリースを確認して、更新の PR を作成する workflow がありました。\
3 つとも、最後の commit は 7 月の upstream のバージョン更新です。

アーカイブの理由は、7 月 23 日に 3 つのリポジトリに作成された issue に書かれています。\
Vize、Octorus、Vite Plus を dotfiles の中で直接パッケージにして、バージョンとハッシュを nvfetcher で管理するようにしました。\
その結果、dotfiles がこの flake を参照しなくなり、リポジトリと更新用の CI が不要になった、という説明です。\
移行の PR ([dotfiles#347](https://github.com/naitokosuke/dotfiles/pull/347)) がマージされた 7 月 24 日に、3 つともアーカイブされました。

12 月に作成した haipaki と gyaku も、Nix でインストールする前提の構成です。\
haipaki は Caps Lock を Hyper key にするツール、gyaku はマウスのホイールだけスクロールを逆にするツールで、どちらも macOS 用です。\
Swift で実装されていて、home-manager のモジュールが付属しています。\
haipaki の README によると、キーの処理を TLA+ で記述して、TLC で検査してから実装しています。

## Vize

Vize は Rust で実装された Vue のツールチェーンです。本人のリポジトリではありません。\
この 1 年、利用者として関わっています。

- ubugeeei-prod/vize に issue を 35 件作成しています。すべて completed として close 済みです
- 同じリポジトリでマージされた PR が 3 件あります
- `vize-` で始まる再現用のリポジトリが 14 個あります

### 自分のリポジトリの Vize への移行

9 月から 11 月にかけて、自分のリポジトリの lint、型検査、SFC のコンパイルを順に Vize に移行しました。

| 時期        | リポジトリ                 | 変更内容                                                    |
| ----------- | -------------------------- | ----------------------------------------------------------- |
| 9 月 7 日   | slides                     | ESLint を `vize lint` に                                    |
| 9 月 25 日  | blog                       | ESLint と Oxlint を、Vite+ 経由の Vize の lint に           |
| 10 月 20 日 | awesome-vue-ui-collections | vue-tsc を `vize check` に、plugin-vue を Vize の plugin に |
| 11 月 1 日  | digest                     | ESLint を削除して `@vizejs/nuxt` を導入                     |
| 11 月 6 日  | lab                        | plugin-vue を削除して、SFC のコンパイルも Vize に           |
| 11 月 7 日  | blog                       | SFC のコンパイルと型検査も Vize に                          |

使用しているバージョンは、9 月の 0.390.0 から 12 月の 0.935.0 まで進みました。\
blog の設定には、Vize は 1 日に何度もリリースされるため、公開から 1 日待つルールの対象から除外する、というコメントがあります。

### 報告した issue

issue の 35 件は、この移行の時期と重なっています。6 月に 3 件、9 月に 8 件、10 月に 20 件、11 月に 4 件です。

- 6 月: LSP と VS Code 拡張に関する issue です。self-closing の `<span />` があると LSP の型の診断がすべて表示されなくなる、などです
- 9 月 25 日から 27 日: Nuxt の SSR に関する issue です。このブログに `@vizejs/nuxt` を導入すると、prerender される全ページが `NUXT_E1001` で失敗し、それでもビルドは成功として終了する、という [issue](https://github.com/ubugeeei-prod/vize/issues/6684) があります。1 時間後に close されています
- 9 月と 10 月: lint ルールの提案が 5 件あります
- 10 月 12 日と 19 日: lint ルールの誤検知を 11 件報告しています。19 日の 6 件については、それぞれに対応する再現リポジトリを同じ日に作成しています
- 10 月と 11 月: Vapor、`<style>` の中の `@import`、型検査のリグレッションに関する issue です

35 件のうち 28 件は、24 時間以内に close されました。

マージされた 3 件の PR は、VS Code 拡張のアイコンの追加 (2 月)、拡張をソースからインストールする手順のコマンドの修正、devShell の `PATH` を壊す shellHook の修正 (どちらも 6 月) です。

10 月 30 日の日付の slides のデッキは、「How I Contributed to Vize」という 5 分の LT です。\
起票した 30 件の issue がすべて completed で close された、という話から始まります。

同じ作者の ox-content にも issue を 12 件作成していて、すべて close 済みです。\
5 月 7 日と 8 日に、見出しのアンカー、TOC、`lastUpdated` などの Feature Request をまとめて 8 件作成しています。この 8 件は 5 月 16 日に close されています。

## blog と slides

このブログは PR 91 件、issue 93 件、commit 389 件です。

### 技術スタックの記事との比較

1 月 6 日の記事「[blog.naito.dev を支える技術スタック](/tech-stack)」に書かれていた構成が、12 月にどうなったかをまとめます。

| 項目                | 1 月                                  | 12 月                                       |
| ------------------- | ------------------------------------- | ------------------------------------------- |
| ホスティング        | Cloudflare Workers                    | Vercel。ビルドは GitHub Actions             |
| lint とフォーマット | Nuxt ESLint、ESLint Stylistic、Oxlint | Vize と oxfmt                               |
| SFC のコンパイル    | Vue の標準                            | Vize                                        |
| OG 画像             | Nuxt SEO (Satori)                     | Takumi                                      |
| フォント            | Nuxt Fonts                            | Nuxt Fonts と、ビルド時に生成するサブセット |
| Nuxt Image          | 使用                                  | 未使用のため削除                            |
| Nuxt Icon           | 使用                                  | 削除して、10 個のアイコンをインライン化     |
| パッケージ管理      | pnpm と ni                            | Vite+ 経由の pnpm                           |

Nuxt と Nuxt Content、素の CSS は変わっていません。

### ホスティングの変更

ホスティングは 2 回変わっています。

記事の 11 日後、1 月 17 日に Cloudflare Workers から Vercel に移行しました。\
[issue](https://github.com/naitokosuke/blog/issues/54) に書かれている理由は、Workers 上では Nuxt Content の SQLite がそのままでは動作せず、Nuxt Studio で本番の記事を編集できなかったことです。

11 月 7 日には、ビルドだけを GitHub Actions に移行しました。\
この日の昼に、SFC のコンパイルを Vize に変更しています。\
deploy の workflow のコメントによると、Vercel のビルド環境の glibc は 2.34 で、Vize のバイナリが必要とする 2.36 を満たしていません。\
そのため、GitHub Actions の Ubuntu でビルドして、ビルド済みの成果物を Vercel にデプロイする構成になりました。

### ツールの整理

9 月 25 日の [PR](https://github.com/naitokosuke/blog/pull/128) で ESLint を削除しました。\
PR の説明によると、Oxlint、ESLint、ESLint Stylistic の役割が重複していたため、lint は Vize、フォーマットは oxfmt の 1 つずつにしています。\
この PR で 114 個のパッケージが減っています。

12 月 28 日には、devenv を素の `flake.nix` に置き換えました。slides でも同じ日に同じ変更をしています。\
issue に書かれている理由は、devenv の CLI をこのためだけにインストールしていて、その nixpkgs のビルドが失敗し、無関係なシステムの更新が止まったことです。

### ページの軽量化

9 月 26 日の [PR](https://github.com/naitokosuke/blog/pull/130) のタイトルは、ページの読み込みを約 4.3 MB から約 0.5 MB に減らす、というものです。\
表示は変えていません。PR の本文には、重かった原因が挙げられています。

- favicon が 1024x1024 の PNG で、2.25 MB ありました。31 KB の ICO に変更しています
- 記事の先頭の画像が 1.9 MB の PNG でした。JPEG に変更しています
- 本文のフォントを、サイトで使われている約 980 文字だけのサブセットにしています
- ダークテーマの背景は、時間によって変化しない部分まで毎秒 30 回再描画していました。一度だけ描画してテクスチャにしています

10 月 4 日には、そのサブセットをビルドのたびに生成するようにしています。\
PR によると、記事を追加するたびに手動で再生成していて、忘れると古いサブセットが公開されていました。

### デザイン

- 10 月 3 日と 4 日: ページの枠のデザインを 2 日続けて変更しています。3 日に Otherworld のデザインを枠まで広げ、4 日に罫線のないレイアウトに変更しました
- 11 月 1 日: OG 画像を Takumi で描画するようにしました。それまでの OG 画像では、日本語の文字がすべて、グリフのない四角として描画されていました
- 11 月 7 日: 文字を PlayStation の解像度で表示するようにしました。コードのコメントによると、文字はテキストのままで、選択もコピーも読み上げもできます

### slides

slides は PR 45 件、commit 241 件です。Slidev で作成したスライドを管理するリポジトリです。\
3 月から 8 月には commit がなく、活動があるのは 1 月と 2 月、それに 9 月以降です。

- 1 月: 各デッキの 1 枚目から OG 画像を生成するようにしました。新しいスライドを購読者に通知するための RSS フィードも追加しています
- 9 月: デッキの一覧を、テキストの一覧から OG 画像を並べたページに変更して、`vp dev` で開くようにしました。issue によると、テキストだけではどの発表か区別できないためです
- 9 月: デッキの URL を GitHub Pages から slides.naito.dev に移行しました
- 10 月: 2026-10-30 のデッキを作成しています。この月の commit は 80 個です

## awesome-vue-ui-collections

::link-card{url="https://awesome-vue-ui-collections.void.app/"}
::

10 月 13 日に作成して、12 月までに PR 65 件、issue 42 件、commit 122 件です。

Vue の UI ライブラリを 1 ページに並べて比較するサイトです。\
どのライブラリも、同じ 5 つのデモ (button、input、select、switch、dialog) を自分の列に表示します。\
styled、copy-paste、headless、fancy の 4 つのタブに分かれています。

12 月 3 日には、Ant Design Vue を追加する PR と、メンテナンスされていないとして削除する PR が、同じ日にマージされています。\
nxui を追加する PR もこの日です。

## 年末に作成したリポジトリ

11 月と 12 月に作成した public のリポジトリから、いくつか紹介します。

- [ai-cant-comment](https://github.com/naitokosuke/ai-cant-comment): AI のコーディングエージェントが追加するコードコメントを、Claude Code の hook でブロックする CLI です。Rust で実装されています
- [prayglound](https://github.com/naitokosuke/prayglound): ブラウザの中で Linux を起動して、ツールをビルドして実行する playground です
- [ueumi](https://github.com/naitokosuke/ueumi): 麻雀ソリティアを題材にした学習用のプロジェクトです。README によると、形式手法によるモデリングが目的のひとつです
- [me](https://github.com/naitokosuke/me): `npx naitokosuke` で実行できる自己紹介の CLI です
- [renovate-config](https://github.com/naitokosuke/renovate-config): 自分のリポジトリで共有する Renovate の preset です

## 他の人のリポジトリでマージされた PR

public のリポジトリで 9 件です。

| 日付  | PR                                                                                       | 内容                                                                                 |
| ----- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 01-08 | [nuxt/ui#5833](https://github.com/nuxt/ui/pull/5833)                                     | ContentSurround で、前のリンクがない時にタブレット幅で次のリンクが左に寄る問題を修正 |
| 02-04 | [ubugeeei-prod/vize#38](https://github.com/ubugeeei-prod/vize/pull/38)                   | VS Code 拡張にアイコンを追加                                                         |
| 03-13 | [MatesEngineer/schemasset#90](https://github.com/MatesEngineer/schemasset/pull/90)       | バージョンの制約を広げて Nuxt 4 に対応                                               |
| 03-18 | [x-ryoppippi/nix-claude-code#13](https://github.com/x-ryoppippi/nix-claude-code/pull/13) | 非推奨になった `system` を `stdenv.hostPlatform.system` に置き換え                   |
| 05-01 | [unjs/obuild#81](https://github.com/unjs/obuild/pull/81)                                 | `rollup-plugin-license` を Rolldown のプラグインに置き換え                           |
| 06-10 | [ubugeeei-prod/vize#1369](https://github.com/ubugeeei-prod/vize/pull/1369)               | VS Code 拡張をソースからインストールする手順のコマンドを修正                         |
| 06-10 | [ubugeeei-prod/vize#1370](https://github.com/ubugeeei-prod/vize/pull/1370)               | devShell の shellHook が `PATH` を壊していた問題を修正                               |
| 06-23 | [ubugeeei-prod/ox-content#440](https://github.com/ubugeeei-prod/ox-content/pull/440)     | モバイルのメニューの最後の項目がフッターに隠れる問題を修正                           |
| 09-13 | [chibivue-land/chibivue#644](https://github.com/chibivue-land/chibivue/pull/644)         | 狭い画面で KawaikoNote がはみ出す問題を修正                                          |

日付はマージされた日です。

最も大きいのは obuild の PR で、追加 234 行、削除 208 行です。\
PR の本文の先頭には、Claude Code で一度に生成したもので、まだ自分でレビューしていない、という注意書きがあります。\
4 月 1 日に作成して、5 月 1 日にマージされました。

ほかの 8 件は、1 行から数十行の修正です。\
表示崩れの修正が 3 件 (nuxt/ui、ox-content、chibivue) あります。

public の他の人のリポジトリに作成した PR は、全部で 13 件です。\
マージされなかった 4 件のうち 3 件は close、1 件は open のままです。

## 他の人のリポジトリへの issue

13 のリポジトリに 59 件です。Vize と ox-content で 47 件を占めます。

残りの 12 件には、次のようなものがあります。

- [vuejs/core#15217](https://github.com/vuejs/core/issues/15217): Playground の TypeScript のバージョンが既定で 7 になっている
- [nuxt/hints#325](https://github.com/nuxt/hints/issues/325): `<ClientOnly>` の中のコンポーネントで hydration の警告が誤って表示される
- [harlan-zw/nuxt-site-config#134](https://github.com/harlan-zw/nuxt-site-config/issues/134): canonical と og:url で `app.baseURL` が重複する

この記事の執筆の前日、12 月 29 日にも 2 件作成しています。\
[vuejs/router#3088](https://github.com/vuejs/router/issues/3088) と [cloudflare/workerd#9132](https://github.com/cloudflare/workerd/issues/9132) です。どちらも Cloudflare Workers 上での問題で、まだ open です。

## まとめ

- public の PR は 1,440 件、issue は 1,161 件、commit は 3,249 件です
- 最も数が多いのは 8 月に作成した jiyu です。9 月と 12 月に PR が集中しています。3 つのリリースの後、配布を停止しました
- 1 年を通して活動があったのは dotfiles です。Nix のファイルは 17 個から 61 個に増えました
- 前半は Nix の flake が中心です。7 月にアーカイブして、内容は dotfiles に移行しました
- 後半は自分のリポジトリを Vize に移行して、見つかった不具合を issue として報告しました
- 作成するものは、Web サイトと Nix のパッケージから、Rust と Swift のツールに広がりました。Web のツールは Vite+ と Vize に移行しました
- ホスティングは blog を除いて Cloudflare で、デプロイには `cf` と Void を使用しています
- jiyu、ai-cant-comment、haipaki、gyaku では、ほぼすべての commit に Claude が共同作成者として記録されています
- 年末は小さなツールが増えました
- 他の人のリポジトリでマージされた PR は 9 件です

以上、Claude による代筆でした。
