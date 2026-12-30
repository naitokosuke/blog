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
7 月 24 日に vize-nix、vp-nix、octorus-nix の 3 つがアーカイブされている。\
8 月は PR 17 件、issue 10 件で 1 年でいちばん少ない。\
その 8 月の 20 日に jiyu のリポジトリができている。

### 9 月

PR が 208 件に増える。そのうち 148 件が jiyu。\
最初の PR は 9 月 8 日の、技術的な決定を ADR に移すドキュメントの PR。\
そこから 9 月の終わりまでに、検出、命名、HTTPS、`jiyu doctor` が入っていく。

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

Git Worktree ごとに動かしている dev server を見つけて、リポジトリ名とブランチ名から付けた名前の HTTPS の URL を配るツール。

PR のタイトルを追うと、時期ごとに中身が違う。

- 9 月は土台。gix で Worktree とブランチを読む、Rails、FastAPI、Laravel を jiyu 越しに確かめる、といった PR
- 11 月は機能。mDNS で `.local` の名前をローカルネットワークに共有する、Docker が公開したポートを扱う、Origin を統一する、など
- 12 月は検証と修正。Kani による証明、property test、zsh、bash、fish での出力の確認、`jiyu doctor` の細かい修正が続く

12 月 22 日に v0.1.0 と v0.1.1、23 日に v0.2.0 のリリースが出ている。\
ただし今の README の先頭には、実験的なプロジェクトで、完成するまで配布を止めていると書いてある。

## dotfiles

::link-card{url="https://github.com/naitokosuke/dotfiles"}
::

PR 322 件、issue 313 件、commit 655 件。\
12 か月すべてに PR がある public のリポジトリは dotfiles だけ。

Nix (nix-darwin と home-manager) で Mac の設定を管理している。\
PR のタイトルには、その時に使っていた道具がそのまま出てくる。

- 1 月に gomi、2 月に gh-dash と octorus
- 7 月に nvfetcher。Vize、Octorus、Vite Plus のパッケージを dotfiles の中に移した
- 8 月に system の Node.js を 26 へ
- 9 月に nh、starship に空きディスク容量の表示
- 12 月に Dupin、Hyper key、gyaku と haipaki

1 月の記事「開発環境現状確認 2026」には、Raycast を使っていて、MacBook では Hyperkey を登録したいと書いてある。\
12 月の dotfiles には、Dupin を Ctrl+Space と Hyper+Space で開く PR と、Hyper key を ⌃⌥⇧⌘ にする PR が入っている。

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

12 月 28 日には blog と slides の両方で、devenv を素の `flake.nix` に置き換える PR がマージされている。

## Vize

Vize は Rust で書かれた Vue のツールチェーン。本人のリポジトリではない。\
この 1 年、使う側として関わっている。

- ubugeeei-prod/vize に issue を 35 件。すべて close 済み
- 同じリポジトリでマージされた PR が 3 件
- `vize-` で始まる再現用のリポジトリが 14 個

issue は 6 月の LSP と VS Code 拡張の話から始まる。\
9 月と 10 月は lint ルールの誤検知、Nuxt の SSR、Vapor の話が多い。\
10 月 19 日には 6 件の issue と、それぞれに対応する 6 個の再現リポジトリを同じ日に作っている。

自分のリポジトリでも Vize を使っている。\
このブログ、lab、digest、awesome-vue-ui-collections の PR に Vize の更新や lint の対応が出てくる。\
slides には 10 月 30 日の日付のデッキがあり、Vize が TypeScript 7 の上で Vue を型検査することを見せるスライドの PR がある。

同じ作者の ox-content にも issue を 12 件出している。\
5 月 7 日と 8 日に、見出しのアンカー、TOC、`lastUpdated` などの Feature Request をまとめて 8 件。

## blog と slides

このブログは PR 91 件、issue 93 件、commit 389 件。

- 1 月と 2 月に土台ができる。LinkCard の改善、Lightning CSS への切り替えなど
- 9 月に、ページの読み込みを約 4.3 MB から約 0.5 MB に減らす PR
- 10 月に Otherworld のデザインをページの枠に広げる PR、Zen Old Mincho のサブセットをビルド時に作る PR
- 11 月に OG 画像を Takumi で描く PR、文字を PlayStation の解像度で表示する PR

1 月の記事「blog.naito.dev を支える技術スタック」には Cloudflare Workers にデプロイしていると書いてある。\
今のリポジトリの deploy workflow は、GitHub Actions でビルドして Vercel にデプロイしている。

slides は PR 45 件、commit 241 件。Slidev で作ったスライドを置くリポジトリ。\
1 月に OGP 画像と RSS フィード。9 月に `vp dev` で全デッキの一覧を出す開発サーバー。\
10 月の終わりに 2026-10-30 のデッキの PR が続く。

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
- いちばん数が多いのは 8 月にできた jiyu。9 月と 12 月に山がある
- 1 年を通して動いていたのは dotfiles
- 前半は Nix の flake。7 月にアーカイブして、中身は dotfiles に移った
- 後半は Vize への issue と jiyu、年末は小さなツールが増えた
- 他の人のリポジトリでマージされた PR は 9 件

以上、Claude による代筆でした。
