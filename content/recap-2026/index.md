---
title: recap 2026
description: 2026 年の GitHub での活動を、公開リポジトリのデータから振り返る。Claude による代筆。
date: "2026-12-30"
draft: true
tags: ["recap", "github"]
---

この記事は Claude が代筆しています。

naitokosuke の 2026 年の GitHub での活動を、データから振り返る。\
書いているのは本人ではないので、何を考えていたかは書かない。\
数字と、リポジトリや PR に残っているものだけを書く。

## 数え方

- 期間は 2026-01-01 から 2026-12-30 の午前まで (JST)
- `gh` で GitHub の API から集めた
- 数字はすべて public リポジトリの分だけ。private リポジトリの分は入っていない
- 月は作成日時を JST で区切っている

## 全体の数字

| 項目                     | 数    |
| ------------------------ | ----- |
| commit                   | 3,249 |
| 作った PR                | 1,440 |
| 作った issue             | 1,161 |
| 作った public リポジトリ | 71    |

- PR 1,440 件のうち 1,365 件がマージ済み。close されたものが 67 件、open が 8 件
- issue 1,161 件のうち 1,115 件が close 済み。open が 46 件
- PR は 38 リポジトリ、issue は 42 リポジトリ、commit は 54 リポジトリにまたがる
- PR の行数は追加 741,132 行、削除 246,262 行。lockfile や生成されたファイルも含んだ数
- 作ったリポジトリ 71 個のうち 33 個は fork。名前に `repro` が付く再現用のリポジトリが 17 個ある

PR の 1,440 件のうち 1,427 件は自分のリポジトリに出したもの。

## 月ごとの流れ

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

1 月 3 日にこのブログのリポジトリができた。\
1 月の blog は PR 18 件、issue 45 件。レイアウトの土台、SNS シェア、日付の表示などが並ぶ。

同じ 1 月に digest (フィードをまとめるサイト) と vize-nix ができている。\
2 月は vize-nix に PR が 31 件、dotfiles に 38 件。octorus-nix もこの月。\
3 月は vp-nix ができて、その月のうちに PR が 22 件出ている。lab と ssotyle もこの月にできた。

### 4 月から 8 月

PR は月に 17 件から 65 件。1 年の中では静かな時期。\
dotfiles にはこの間も毎月 PR がある。vize-nix と vp-nix にも 7 月まで毎月 PR があった。\
8 月は PR 17 件、issue 10 件で 1 年でいちばん少ない。\
その 8 月の 20 日に jiyu のリポジトリができている。

### 9 月

PR が 208 件に増える。そのうち 148 件が jiyu。

### 10 月

public の PR は 42 件に戻る。\
この月に目立つのは、他の人のリポジトリへの issue。ubugeeei-prod/vize に 20 件出している。\
再現用のリポジトリも 10 月だけで 12 個できた。\
awesome-vue-ui-collections ができたのも 10 月 13 日。

### 11 月と 12 月

11 月は PR 153 件。jiyu 44 件、dotfiles 42 件、awesome-vue-ui-collections 18 件、blog 17 件。

12 月は PR 591 件、issue 509 件。1 年の PR の 4 割が 12 月にある。\
jiyu だけで PR 365 件、issue 325 件。dotfiles が 102 件、awesome-vue-ui-collections が 47 件。\
12 月 12 日から 14 日の 3 日間に、prayglound、haipaki、ai-cant-comment、gyaku の 4 つのリポジトリができている。

## jiyu

::link-card{url="https://github.com/naitokosuke/jiyu"}
::

PR 559 件、issue 443 件、commit 1,177 件。この 1 年でいちばん数が多いリポジトリ。\
Rust で書かれている。

README の説明はこう。

> Stable, named HTTPS URLs for every dev server you run, across all your Git Worktrees, without changing how you start them

Git Worktree ごとに動かしている dev server を見つけて、`https://fix-cart.shop.localhost` のような、ブランチ名とリポジトリ名から付けた HTTPS の URL を配るツール。\
ラッパーのコマンドは使わず、すでに動いているサーバーを外から観測する。

### コードより先に、理由を書く

8 月 20 日にリポジトリができてから 9 月 19 日まで、中身は要件と技術メモだけで、コードはない。\
最初の PR は 9 月 8 日。要件の文書に混ざっていた技術的な決定を、14 本の ADR に移している。\
何を満たすかは要件、なぜそうしたかは ADR、という分け方がここで決まった。\
ADR は 12 月 30 日の時点で 47 本ある。

その ADR に書いてある理由から。

- Rust の単一バイナリにしたのは、「導入の手間がそのまま採用の障壁」になるから
- ワイルドカード証明書を使わないのは、ブランチごとに別の証明書が要り、「1 枚で覆うという利点そのものが消え」るから
- サーバーの検出がポーリングなのは、権限なしで使えるイベント駆動の検知が macOS にも Linux にもないから

### 2 時間で 3 回変わった検出の方式

どのプロセスを dev server とみなすかは、9 月 19 日の夜から 20 日の未明にかけて、約 2 時間で 3 つの ADR が書かれている。

- 23:55 に ADR 0021。`jiyu init` で決めたコードの置き場の中だけを候補にする
- 01:18 に ADR 0022。明示、登録、推測の順に見分ける
- 01:48 に ADR 0023。推測をやめて、登録したコマンドで起動したものだけにする

ADR 0023 には、推測の規則を「一つ増やすたびに新しい例外が見つかりました」とある。\
登録と一致するかだけを見れば、URL が付いた理由も付かなかった理由も説明できる、というのが根拠として書いてある。

### 入れた依存を外す

9 月 19 日に gix で Worktree とブランチを読むようにして、翌日の [PR](https://github.com/naitokosuke/jiyu/pull/64) で外している。\
gix は 43 個の crate を連れてくるが、jiyu はオブジェクトも履歴もネットワークも使わない、というのが理由。\
`.git` の中のファイルを直接読むようにして、`Cargo.lock` は 290 パッケージから 193 に、バイナリは 12.5 MB から 11.1 MB になった。\
同じ日に axum を hyper に、listeners crate を libproc に替えている。

### PoC を畳んで、検証できる形に作り直す

9 月 25 日、それまでの 230 個の commit が「PoC」という 1 つの commit にまとめられた。\
その次の commit で、中心の処理を、副作用を値として返す純粋な関数にする設計に書き直している。\
検証は、証明する層 (Kani と property test)、テストする層、人が確かめる層の 3 つに分けるとある。\
同じ日のうちに、ラベルの規則を Kani で証明し、テストの強さを mutation testing で測る commit が入っている。

### 11 月 9 日

10 月の PR は 2 件。11 月は 9 日に集中している。\
`jiyu untrust`、`jiyu hosts`、Docker が公開したポートの扱い、TLD の切り替え、mDNS での `.local` の共有、Origin の変換、CORS の診断が、この 1 日でマージされた。

### リリースして、止める

- 12 月 22 日: v0.1.0。約 50 分後の v0.1.1 は、`jiyu self-update` と Homebrew の formula の更新を通しで確かめるためのリリース
- 同じ日: テストと品質の issue を 9 件まとめて立てている。生き残る mutant を潰す、バイナリを利用者と同じやり方で端から端までテストする、エラーに「何をすればいいか」を言わせる、など
- 12 月 23 日: v0.2.0。アーカイブに GitHub の artifact attestation が付いた最初のリリース
- 12 月 24 日: 配布を止める。3 つのリリースは pre-release に変わり、Homebrew の formula は消えた
- 12 月 25 日: h2c の upgrade をやめる、101 の応答から hop-by-hop のヘッダーを落とす、など proxy の安全性の PR が続く

今の README の先頭には、実験的なプロジェクトで、完成するまで配布を止めているとある。\
止めた理由は「完成するまで」としか書かれていない。

## dotfiles

::link-card{url="https://github.com/naitokosuke/dotfiles"}
::

PR 322 件、issue 313 件、commit 655 件。\
12 か月すべてに PR がある public のリポジトリは dotfiles だけ。

1 月 1 日の時点では、Nix のファイルが 17 個、管理している Mac は 1 台だった。\
12 月 30 日には 61 個、2 台になっている。

### 1 月の記事との答え合わせ

1 月 19 日の記事「[開発環境現状確認 2026](/dev-env-2026)」に書いてあった道具が、12 月の dotfiles でどうなったか。

| 項目             | 1 月            | 12 月                            |
| ---------------- | --------------- | -------------------------------- |
| シェル           | Nushell         | Zsh                              |
| ランチャー       | Raycast         | Dupin                            |
| ブラウザ         | Arc             | Dia                              |
| Hyper key        | 登録したい      | 自作の haipaki                   |
| スクロールの向き | Scroll Reverser | 自作の gyaku                     |
| ターミナル       | Ghostty         | Ghostty と Rex                   |
| マルチプレクサ   | 「って何？」    | Herdr                            |
| パッケージ管理   | mise、devenv    | どちらも外した。Node.js は Vite+ |
| エディタ         | VS Code         | VS Code                          |

1 月 1 日に Homebrew で入れていたアプリは 8 個。\
そのうち 12 月 30 日にも残っているのは Ghostty、Google Chrome、VS Code の 3 個。

### Nushell の約 10 か月

1 月 13 日の夕方に Zsh から Nushell に移し、同じ日のうちに Zsh の設定を消している。\
6 日後の記事には、もう「すでにちょっと後悔している」と書いてある。\
Zsh に戻したのは 11 月 1 日。この変更で、差し引き 173 行が減った。\
[issue](https://github.com/naitokosuke/dotfiles/issues/540) には、ログインシェルは Zsh のままだったので、PATH や環境変数、alias を 2 つのシェルで揃え続けていたとある。

### 手で入れるものを減らす

- 5 月: 設定を VS Code 風の画面で読めるサイトを公開。今は [dotfiles.naito.dev](https://dotfiles.naito.dev/) にある
- 7 月: nixpkgs にない CLI を nvfetcher で追うようにした。Homebrew も tap を固定して、一覧にないアプリは消える設定にした
- 9 月: commit と tag に SSH 鍵で署名するようにした
- 11 月: サイトのデプロイを、期限のある token から GitHub の OIDC に替えた。公開から 3 日たっていないリリースは取り込まない
- 12 月: 依存の固定を flake.lock から tack に移した

行ったり来たりもある。\
11 月 14 日には VS Code と Ghostty を Homebrew から nixpkgs に移し、27 分後に戻している。\
GUI のアプリは Homebrew、CLI は Nix、という線引きがここで決まった。

### Claude Code のための設定が増えた

- 1 月: Claude Code を Nix で入れる
- 8 月: settings.json を home-manager の `programs.claude-code` から生成する
- 9 月: `rm` などの元に戻せない削除を hook で止めて、ゴミ箱に移す gomi を使わせる
- 12 月: issue の番号から worktree を作って Claude に渡す `herdr-issue` と `rex-issue`
- 12 月: コードコメントを止める自作の ai-cant-comment を入れる
- 12 月: Mac mini を、Claude が作業するための常時稼働のマシンにする

1 月の dotfiles は自分が使う Mac の設定だった。\
12 月には、Claude が使う Mac の設定も入っている。

## Nix のパッケージ

自分用の非公式な Nix flake を 3 つ作っていた。\
3 つとも 7 月 24 日にアーカイブされていて、今は読み取り専用。

| リポジトリ  | 対象      | 作成 | PR  |
| ----------- | --------- | ---- | --- |
| vize-nix    | Vize      | 1 月 | 149 |
| octorus-nix | Octorus   | 2 月 | 24  |
| vp-nix      | Vite Plus | 3 月 | 68  |

::link-card{url="https://github.com/naitokosuke/vp-nix"}
::

vize-nix と vp-nix は、12 時間ごとに upstream の新しいリリースを確かめて更新の PR を開く workflow を持っていた。\
3 つとも、最後の commit は 7 月の upstream のバージョン更新。

アーカイブの理由は、7 月 23 日に 3 つのリポジトリに立った issue に書いてある。\
Vize、Octorus、Vite Plus を dotfiles の中で直接パッケージにして、バージョンとハッシュを nvfetcher で追うようにした。\
dotfiles がこの flake を参照しなくなり、リポジトリと更新用の CI が要らなくなった、とある。\
移行の PR ([dotfiles#347](https://github.com/naitokosuke/dotfiles/pull/347)) がマージされた 7 月 24 日に、3 つともアーカイブされた。

12 月にできた haipaki と gyaku も Nix で入れる前提の作り。\
haipaki は Caps Lock を Hyper key にする、gyaku はマウスのホイールだけスクロールを逆にする、macOS 用の小さなツール。\
どちらも Swift で書かれていて、home-manager のモジュールが付いている。\
haipaki の README には、キーの扱いを TLA+ で書いて TLC で検査してから実装したとある。

## Vize

Vize は Rust で書かれた Vue のツールチェーン。本人のリポジトリではない。\
この 1 年、使う側として関わっている。

- ubugeeei-prod/vize に issue を 35 件。すべて completed として close 済み
- 同じリポジトリでマージされた PR が 3 件
- `vize-` で始まる再現用のリポジトリが 14 個

### 自分のリポジトリが Vize に移っていく

9 月から 11 月にかけて、自分のリポジトリの lint、型検査、SFC のコンパイルが順に Vize に替わった。

| 時期        | リポジトリ                 | 替わったもの                                                |
| ----------- | -------------------------- | ----------------------------------------------------------- |
| 9 月 7 日   | slides                     | ESLint を `vize lint` に                                    |
| 9 月 25 日  | blog                       | ESLint と Oxlint を、Vite+ から動かす Vize の lint に       |
| 10 月 20 日 | awesome-vue-ui-collections | vue-tsc を `vize check` に、plugin-vue を Vize の plugin に |
| 11 月 1 日  | digest                     | ESLint を外して `@vizejs/nuxt` を入れる                     |
| 11 月 6 日  | lab                        | plugin-vue を外して、SFC のコンパイルも Vize に             |
| 11 月 7 日  | blog                       | SFC のコンパイルと型検査も Vize に                          |

使っているバージョンは、9 月の 0.390.0 から 12 月の 0.935.0 まで進んだ。\
blog の設定には、Vize は 1 日に何度もリリースされるので、公開から 1 日待つ決まりの対象から外す、と書いてある。

### 使って、壊れたところを報告する

issue の 35 件は、この移行の時期に重なっている。6 月に 3 件、9 月に 8 件、10 月に 20 件、11 月に 4 件。

- 6 月: LSP と VS Code 拡張。自己終了の `<span />` があると LSP の型の診断がすべて消える、など
- 9 月 25 日から 27 日: Nuxt の SSR。このブログに `@vizejs/nuxt` を入れると、prerender される全ページが `NUXT_E1001` で失敗し、それでもビルドは成功として終わる、という [issue](https://github.com/ubugeeei-prod/vize/issues/6684)。1 時間後に close されている
- 9 月と 10 月: lint ルールの提案が 5 件
- 10 月 12 日と 19 日: lint ルールの誤検知を 11 件。19 日の 6 件には、それぞれに対応する再現リポジトリを同じ日に作っている
- 10 月と 11 月: Vapor、`<style>` の中の `@import`、型検査の退行

35 件のうち 28 件は、24 時間以内に close された。

マージされた 3 件の PR は、VS Code 拡張のアイコン (2 月)、拡張をソースから入れる手順のコマンドの修正、devShell の `PATH` が壊れる shellHook の修正 (どちらも 6 月)。

10 月 30 日の日付の slides のデッキは「How I Contributed to Vize」という 5 分の LT。\
起票した 30 件の issue がすべて completed で close された、という話から始まる。

同じ作者の ox-content にも issue を 12 件出していて、すべて close 済み。\
5 月 7 日と 8 日に、見出しのアンカー、TOC、`lastUpdated` などの Feature Request をまとめて 8 件。この 8 件は 5 月 16 日に close されている。

## blog と slides

このブログは PR 91 件、issue 93 件、commit 389 件。

### 技術スタックの記事との答え合わせ

1 月 6 日の記事「[blog.naito.dev を支える技術スタック](/tech-stack)」に書いてあったものが、12 月にどうなったか。

| 項目                | 1 月                                  | 12 月                                   |
| ------------------- | ------------------------------------- | --------------------------------------- |
| ホスティング        | Cloudflare Workers                    | Vercel。ビルドは GitHub Actions         |
| lint とフォーマット | Nuxt ESLint、ESLint Stylistic、Oxlint | Vize と oxfmt                           |
| SFC のコンパイル    | Vue の標準                            | Vize                                    |
| OG 画像             | Nuxt SEO (Satori)                     | Takumi                                  |
| フォント            | Nuxt Fonts                            | Nuxt Fonts と、ビルド時に作るサブセット |
| Nuxt Image          | 使っている                            | 使っていないので外した                  |
| Nuxt Icon           | 使っている                            | 外して、10 個のアイコンを直接持つ       |
| パッケージ管理      | pnpm と ni                            | Vite+ から動かす pnpm                   |

Nuxt と Nuxt Content、素の CSS は変わっていない。

### ホスティングは 2 回変わった

記事の 11 日後、1 月 17 日に Cloudflare Workers から Vercel に移っている。\
[issue](https://github.com/naitokosuke/blog/issues/54) にある理由は、Workers の上では Nuxt Content の SQLite がそのままでは動かず、Nuxt Studio で本番の記事を編集できなかったこと。

11 月 7 日には、ビルドだけが GitHub Actions に移った。\
この日の昼に SFC のコンパイルを Vize に替えている。\
deploy の workflow には、Vercel のビルド環境の glibc が 2.34 で、Vize のバイナリが要る 2.36 に届かない、と書いてある。\
GitHub Actions の Ubuntu でビルドして、できあがったものを Vercel に渡す形になった。

### 道具を減らす

9 月 25 日の [PR](https://github.com/naitokosuke/blog/pull/128) で ESLint が消えた。\
Oxlint、ESLint、ESLint Stylistic の役割が重なっていたのを、lint は Vize、フォーマットは oxfmt の 1 つずつにした、とある。\
この PR で 114 個のパッケージが減っている。

12 月 28 日には devenv を素の `flake.nix` に置き換えた。slides でも同じ日に同じ変更をしている。\
devenv の CLI はこのためだけに入れていて、その nixpkgs のビルドが壊れて関係のないシステムの更新が止まった、というのが issue にある理由。

### 重さを削る

9 月 26 日の [PR](https://github.com/naitokosuke/blog/pull/130) のタイトルは、ページの読み込みを約 4.3 MB から約 0.5 MB に減らす、というもの。\
見た目は変えていない。本文には、重かった原因が並んでいる。

- favicon が 1024x1024 の PNG で 2.25 MB あった。31 KB の ICO にした
- 記事の先頭の画像が 1.9 MB の PNG だった。JPEG にした
- 本文のフォントを、サイトに出てくる約 980 文字だけのサブセットにした
- ダークテーマの背景は、時間で変わらない部分まで毎秒 30 回描き直していた。一度だけ描いてテクスチャにした

10 月 4 日には、そのサブセットをビルドのたびに作るようにしている。\
記事を足すたびに手で作り直していて、忘れると古いサブセットが公開されていた、と PR にある。

### 見た目

- 10 月 3 日と 4 日: ページの枠のデザインを 2 日続けて変えている。3 日に Otherworld のデザインを枠まで広げ、4 日に罫線のない組み方に替えた
- 11 月 1 日: OG 画像を Takumi で描くようにした。それまでの OG 画像は、日本語の文字がすべて、字のない四角で描かれていた
- 11 月 7 日: 文字を PlayStation の解像度で表示するようにした。文字は文字のままで、選択もコピーも読み上げもできる、とコードのコメントにある

### slides

slides は PR 45 件、commit 241 件。Slidev で作ったスライドを置くリポジトリ。\
3 月から 8 月には commit がなく、動いているのは 1 月と 2 月、それに 9 月から後。

- 1 月: 各デッキの 1 枚目から OG 画像を作る。新しいスライドを購読者に知らせるための RSS フィード
- 9 月: デッキの一覧を、文字の一覧から OG 画像の並ぶページに変えて、`vp dev` で開くようにした。文字だけではどの発表か見分けがつかない、と issue にある
- 9 月: デッキの URL を GitHub Pages から slides.naito.dev に移した
- 10 月: 2026-10-30 のデッキ。この月の commit は 80 個

## awesome-vue-ui-collections

::link-card{url="https://awesome-vue-ui-collections.void.app/"}
::

10 月 13 日にできて、12 月までに PR 65 件、issue 42 件、commit 122 件。

Vue の UI ライブラリを 1 ページで横に並べて比べるサイト。\
どのライブラリも同じ 5 つのデモ (button、input、select、switch、dialog) を自分の列に描く。\
styled、copy-paste、headless、fancy の 4 つのタブに分かれている。

12 月 3 日には、Ant Design Vue を足す PR と、メンテナンスされていないとして外す PR が同じ日にマージされている。\
nxui を足す PR もこの日。

## 年末にできたもの

11 月と 12 月にできた public のリポジトリから。

- [ai-cant-comment](https://github.com/naitokosuke/ai-cant-comment): AI のコーディングエージェントが足すコードコメントを、Claude Code の hook で止める CLI。Rust
- [prayglound](https://github.com/naitokosuke/prayglound): ブラウザの中で Linux を起動して、道具をビルドして動かす playground
- [ueumi](https://github.com/naitokosuke/ueumi): 麻雀ソリティアを題材にした学習用のプロジェクト。README には形式手法によるモデリングが目的のひとつとある
- [me](https://github.com/naitokosuke/me): `npx naitokosuke` で動く自己紹介の CLI
- [renovate-config](https://github.com/naitokosuke/renovate-config): 自分のリポジトリで共有する Renovate の preset

jiyu の Kani、haipaki の TLA+、ueumi の形式手法、prayglound に入っている TLA+ と TLC。\
秋から年末のリポジトリには、検証の道具が繰り返し出てくる。

## 他の人のリポジトリでマージされた PR

public のリポジトリで 9 件。

| 日付  | PR                                                                                       | 内容                                                                               |
| ----- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 01-08 | [nuxt/ui#5833](https://github.com/nuxt/ui/pull/5833)                                     | ContentSurround で、前のリンクがない時にタブレット幅で次のリンクが左に寄るのを直す |
| 02-04 | [ubugeeei-prod/vize#38](https://github.com/ubugeeei-prod/vize/pull/38)                   | VS Code 拡張にアイコンを足す                                                       |
| 03-13 | [MatesEngineer/schemasset#90](https://github.com/MatesEngineer/schemasset/pull/90)       | バージョンの制約を広げて Nuxt 4 を含める                                           |
| 03-18 | [x-ryoppippi/nix-claude-code#13](https://github.com/x-ryoppippi/nix-claude-code/pull/13) | 非推奨になった `system` を `stdenv.hostPlatform.system` に置き換える               |
| 05-01 | [unjs/obuild#81](https://github.com/unjs/obuild/pull/81)                                 | `rollup-plugin-license` を Rolldown のプラグインに置き換える                       |
| 06-10 | [ubugeeei-prod/vize#1369](https://github.com/ubugeeei-prod/vize/pull/1369)               | VS Code 拡張をソースから入れる手順のコマンドを直す                                 |
| 06-10 | [ubugeeei-prod/vize#1370](https://github.com/ubugeeei-prod/vize/pull/1370)               | devShell の shellHook が `PATH` を壊していたのを直す                               |
| 06-23 | [ubugeeei-prod/ox-content#440](https://github.com/ubugeeei-prod/ox-content/pull/440)     | モバイルのメニューの最後の項目がフッターに隠れるのを直す                           |
| 09-13 | [chibivue-land/chibivue#644](https://github.com/chibivue-land/chibivue/pull/644)         | 狭い画面で KawaikoNote がはみ出すのを直す                                          |

日付はマージされた日。

いちばん大きいのは obuild の PR で、追加 234 行、削除 208 行。\
PR の本文の先頭には、Claude Code で一発で作ったもので、まだ自分でレビューしていないという注意書きがある。\
4 月 1 日に出して、5 月 1 日にマージされた。

ほかの 8 件は 1 行から数十行の修正。\
表示の崩れを直すものが 3 件 (nuxt/ui、ox-content、chibivue) ある。

public の他の人のリポジトリに出した PR は全部で 13 件。\
マージされなかった 4 件のうち 3 件は close、1 件は open のまま。

## 他の人のリポジトリへの issue

13 のリポジトリに 59 件。Vize と ox-content で 47 件を占める。

残りの 12 件にはこういうものがある。

- [vuejs/core#15217](https://github.com/vuejs/core/issues/15217): Playground の TypeScript のバージョンが既定で 7 になっている
- [nuxt/hints#325](https://github.com/nuxt/hints/issues/325): `<ClientOnly>` の中のコンポーネントで hydration の警告が誤って出る
- [harlan-zw/nuxt-site-config#134](https://github.com/harlan-zw/nuxt-site-config/issues/134): canonical と og:url で `app.baseURL` が重複する

この記事を書いている前の日、12 月 29 日にも 2 件出している。\
[vuejs/router#3088](https://github.com/vuejs/router/issues/3088) と [cloudflare/workerd#9132](https://github.com/cloudflare/workerd/issues/9132)。どちらも Cloudflare Workers の上での話で、まだ open。

## まとめ

- public の PR は 1,440 件、issue は 1,161 件、commit は 3,249 件
- いちばん数が多いのは 8 月にできた jiyu。9 月と 12 月に山がある。3 つのリリースを出して、配布を止めた
- 1 年を通して動いていたのは dotfiles。Nix のファイルは 17 個から 61 個になった
- 前半は Nix の flake。7 月にアーカイブして、中身は dotfiles に移った
- 後半は自分のリポジトリを Vize に移して、壊れたところを issue にした
- 年末は小さなツールが増えた
- 他の人のリポジトリでマージされた PR は 9 件

以上、Claude による代筆でした。
