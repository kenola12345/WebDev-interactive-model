export default {
  'how-the-web-works': {
    en: [
      '## From name to address',
      "The browser first needs an IP address. It checks its own cache, then the OS cache, then asks a recursive resolver, which walks the hierarchy of root, TLD and authoritative nameservers and caches the answer for the record's TTL. DNS is usually UDP on port 53, and a slow or misconfigured resolver adds latency before a single byte of your page is requested.",
      '## Connection setup costs round trips',
      "To talk HTTPS the client opens a TCP connection (SYN, SYN-ACK, ACK) and then performs a TLS handshake to agree on keys and verify the certificate chain. TLS 1.3 needs one round trip, and resumption can reduce it further. HTTP/3 runs over QUIC on UDP and merges transport and crypto setup, which is why it helps on lossy mobile networks. Keep-alive and connection reuse avoid paying this cost per request.",
      '## Request, response and render',
      "The browser sends `GET / HTTP/1.1` with headers such as Host and cookies, and the server (often behind a CDN or load balancer) replies with a status line, headers and HTML. The browser starts parsing while bytes are still streaming, discovering CSS, JS and images that trigger more requests. A classic interview answer walks through DNS, TCP, TLS, HTTP, parsing, render, and mentions caching and CDNs at each stage."
    ],
    ja: [
      '## 名前からアドレスへ',
      'ブラウザはまず IP アドレスを知る必要があります。ブラウザ自身のキャッシュ、OS のキャッシュを確認し、なければ再帰リゾルバに問い合わせます。リゾルバはルート、TLD、権威ネームサーバと順にたどり、結果をレコードの TTL の間キャッシュします。DNS は通常 UDP の 53 番ポートを使い、リゾルバが遅いとページの最初の 1 バイトを要求する前から遅延が積み上がります。',
      '## 接続確立にはラウンドトリップがかかる',
      'HTTPS で通信するため、クライアントは TCP 接続（SYN、SYN-ACK、ACK）を張り、続いて TLS ハンドシェイクで鍵を合意し証明書チェーンを検証します。TLS 1.3 は 1 往復で済み、セッション再開でさらに短縮できます。HTTP/3 は UDP 上の QUIC を使い、トランスポートと暗号の確立を統合するため、パケットロスの多いモバイル回線で有利です。Keep-Alive による接続の再利用で、リクエストごとにこのコストを払わずに済みます。',
      '## リクエスト、レスポンス、描画',
      'ブラウザは Host や Cookie などのヘッダーを付けて `GET / HTTP/1.1` を送り、サーバー（多くは CDN やロードバランサの背後）がステータス行、ヘッダー、HTML を返します。ブラウザはバイトが届き続けている間にパースを始め、CSS、JS、画像を見つけて追加のリクエストを発行します。面接では DNS、TCP、TLS、HTTP、パース、描画の順に説明し、各段階でのキャッシュや CDN の役割に触れるのが定番です。'
    ],
  },
  'semantic-html': {
    en: [
      '## Meaning over appearance',
      "Semantic elements such as `header`, `nav`, `main`, `article`, `button` and `ul` tell browsers and assistive tech what content is, not how it looks. Screen readers expose landmarks so users can jump between regions, and search engines use structure to understand pages. CSS can restyle anything, so choosing an element for its default look is the wrong reason to pick it.",
      '## Free behavior from native elements',
      "A native `button` is focusable, activates on Enter and Space, has the right role, and works with forms and the disabled attribute. A `div` with a click handler has none of that, and you would have to rebuild it with tabindex, key handlers and ARIA. Likewise `a href` gives middle-click, open in new tab and crawlable links, while a `label` linked to an input enlarges the click target.",
      '## Common pitfalls',
      "Skipping heading levels, using headings purely for font size, nesting interactive elements, or using `div` soup are the usual mistakes. Only one `main` per page, and `section` should have a heading or accessible name to be useful. In interviews, the rule of thumb is: use the native element first, ARIA only when no native element fits."
    ],
    ja: [
      '## 見た目より意味',
      '`header`、`nav`、`main`、`article`、`button`、`ul` といったセマンティック要素は、見た目ではなくコンテンツが何であるかをブラウザや支援技術に伝えます。スクリーンリーダーはランドマークを公開し、利用者は領域間をジャンプでき、検索エンジンも構造からページを理解します。CSS で見た目はどうとでも変えられるので、デフォルトの見た目を理由に要素を選ぶのは誤りです。',
      '## ネイティブ要素が無料でくれる挙動',
      'ネイティブの `button` はフォーカス可能で、Enter と Space で動作し、正しい role を持ち、フォームや disabled 属性とも連携します。クリックハンドラ付きの `div` にはそのどれもなく、tabindex、キーハンドラ、ARIA で作り直す必要があります。同様に `a href` は中クリックや新規タブ、クロール可能なリンクを提供し、`label` を input に関連付けるとクリック領域が広がります。',
      '## よくある落とし穴',
      '見出しレベルの飛ばし、フォントサイズ目的だけの見出し、インタラクティブ要素の入れ子、`div` だらけのマークアップが典型的な失敗です。`main` はページに 1 つだけで、`section` は見出しやアクセシブルな名前があって初めて有用です。面接では「まずネイティブ要素、合う要素がない場合にだけ ARIA」が原則だと答えます。'
    ],
  },
  'dom-events': {
    en: [
      '## The DOM is a live tree',
      "The browser parses HTML into a tree of node objects exposed through the DOM API: `querySelector`, `createElement`, `append`, `textContent`. It is a live model, so changes trigger style recalculation, layout and paint. Batching reads and writes, or building content in a fragment, avoids layout thrashing where alternating reads like `offsetHeight` and writes force repeated synchronous layouts.",
      '## Capture, target, bubble',
      "An event travels from the window down to the target (capture phase), fires on the target, then bubbles back up. `addEventListener(type, fn, { capture, once, passive })` controls which phase and behavior. `stopPropagation` halts travel, while `preventDefault` cancels the default action such as a link navigation or form submit. They are independent, a common source of confusion.",
      '## Event delegation',
      "Instead of attaching a listener to every list item, attach one to the parent and inspect `event.target` (or `closest('li')`). This saves memory and automatically covers items added later. Note `target` is the origin element while `currentTarget` is where the handler is attached. Non-bubbling events like `focus` need `focusin`, and passive listeners promise not to call preventDefault so scrolling stays smooth."
    ],
    ja: [
      '## DOM は生きたツリー',
      'ブラウザは HTML をノードオブジェクトのツリーにパースし、`querySelector`、`createElement`、`append`、`textContent` などの DOM API として公開します。これはライブなモデルで、変更するとスタイル再計算、レイアウト、ペイントが走ります。読み取りと書き込みをまとめたり、フラグメントで組み立てたりすることで、`offsetHeight` の読み取りと書き込みを交互に行って同期レイアウトが繰り返されるレイアウトスラッシングを避けられます。',
      '## キャプチャ、ターゲット、バブリング',
      'イベントは window からターゲットへ下り（キャプチャ段階）、ターゲットで発火し、その後上へバブリングします。`addEventListener(type, fn, { capture, once, passive })` でどの段階で動くかや挙動を制御します。`stopPropagation` は伝播を止め、`preventDefault` はリンク遷移やフォーム送信などの既定動作を取り消します。この 2 つは独立しており、混同しやすい点です。',
      '## イベント委譲',
      'リストの各項目にリスナーを付ける代わりに、親に 1 つだけ付けて `event.target`（または `closest(\'li\')`）で判定します。メモリを節約でき、後から追加された項目も自動で対象になります。`target` は発生元、`currentTarget` はハンドラを付けた要素である点に注意してください。`focus` のようにバブリングしないイベントには `focusin` を使い、passive リスナーは preventDefault を呼ばないと約束することでスクロールを滑らかに保ちます。'
    ],
  },
  'http-essentials': {
    en: [
      '## Methods and their guarantees',
      "HTTP defines semantics, not just verbs. `GET` is safe and idempotent, `PUT` and `DELETE` are idempotent but not safe, and `POST` is neither, so retrying a POST after a timeout can duplicate an action unless you use an idempotency key. `PATCH` applies a partial change. These guarantees let caches, proxies and retry logic behave correctly without knowing your application.",
      '## Status codes by class',
      "Classes carry meaning: 2xx success, 3xx redirection, 4xx client error, 5xx server error. Distinguish `301` (permanent) from `302`/`307`/`308` (temporary, with 307 and 308 preserving the method), `401` (not authenticated) from `403` (authenticated but forbidden), and `404` from `410`. Returning 200 with an error body breaks monitoring and caches, so use the right code.",
      '## Headers that matter',
      "`Content-Type` and `Accept` negotiate formats, `Authorization` and `Cookie` carry credentials, and `Cache-Control`, `ETag` and `If-None-Match` drive caching and 304 revalidation. `Set-Cookie` attributes (`HttpOnly`, `Secure`, `SameSite`) matter for security. HTTP is stateless, so sessions are built on cookies or tokens. Expect questions on caching headers and the CORS preflight triggered by `OPTIONS`."
    ],
    ja: [
      '## メソッドとその保証',
      'HTTP が定義するのは単なる動詞ではなくセマンティクスです。`GET` は安全かつ冪等、`PUT` と `DELETE` は冪等ですが安全ではなく、`POST` はどちらでもないため、タイムアウト後に POST を再試行すると、冪等性キーがなければ処理が重複する恐れがあります。`PATCH` は部分的な変更に使います。これらの保証のおかげで、キャッシュやプロキシ、再試行ロジックがアプリの中身を知らなくても正しく動けます。',
      '## ステータスコードはクラスで意味を持つ',
      '2xx は成功、3xx はリダイレクト、4xx はクライアントエラー、5xx はサーバーエラーです。`301`（恒久的）と `302`/`307`/`308`（一時的。307 と 308 はメソッドを保持）、`401`（未認証）と `403`（認証済みだが権限なし）、`404` と `410` の違いを押さえましょう。エラー本文を付けて 200 を返すと監視やキャッシュが壊れるため、適切なコードを返します。',
      '## 重要なヘッダー',
      '`Content-Type` と `Accept` は形式の交渉、`Authorization` と `Cookie` は認証情報、`Cache-Control`、`ETag`、`If-None-Match` はキャッシュと 304 での再検証を担います。`Set-Cookie` の属性（`HttpOnly`、`Secure`、`SameSite`）はセキュリティ上重要です。HTTP はステートレスなので、セッションは Cookie やトークンで実現します。キャッシュ系ヘッダーや、`OPTIONS` で発生する CORS のプリフライトはよく問われます。'
    ],
  },
  'rendering-path': {
    en: [
      '## From bytes to pixels',
      "The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, then runs layout (geometry), paint (draw into layers) and composite (assemble layers on the GPU). CSS blocks rendering because the browser will not paint unstyled content, and synchronous scripts block parsing because they might change the DOM. `defer` and `async` avoid that blocking.",
      '## What Core Web Vitals measure',
      "LCP (Largest Contentful Paint) measures loading, with a good value of 2.5 s or less. INP (Interaction to Next Paint) measures responsiveness and replaced FID, with 200 ms or less considered good. CLS (Cumulative Layout Shift) measures visual stability, with 0.1 or less considered good. They are measured on real users (field data) at the 75th percentile, which differs from a single Lighthouse lab run.",
      '## Practical fixes',
      "To improve LCP, preload the hero image, serve compressed modern formats, cut render-blocking CSS and use a CDN. For INP, break up long tasks over 50 ms, defer non-critical JS and avoid heavy handlers. For CLS, set `width` and `height` or `aspect-ratio` on media and reserve space for ads and late content. Animating `transform` and `opacity` stays on the compositor and avoids layout."
    ],
    ja: [
      '## バイトからピクセルへ',
      'ブラウザは HTML を DOM に、CSS を CSSOM にパースし、両者を組み合わせてレンダーツリーを作り、レイアウト（ジオメトリ計算）、ペイント（レイヤーへの描画）、コンポジット（GPU でのレイヤー合成）を行います。スタイルのないコンテンツを描画しないため CSS はレンダリングをブロックし、同期スクリプトは DOM を変更し得るためパースをブロックします。`defer` と `async` でそのブロックを避けられます。',
      '## Core Web Vitals が測るもの',
      'LCP（Largest Contentful Paint）は読み込みを測り、2.5 秒以下が良好です。INP（Interaction to Next Paint）は応答性を測り、FID に代わる指標で、200 ms 以下が良好とされます。CLS（Cumulative Layout Shift）は視覚的な安定性を測り、0.1 以下が良好です。これらは実ユーザーの 75 パーセンタイル（フィールドデータ）で評価され、Lighthouse の単発のラボ計測とは異なります。',
      '## 実践的な改善策',
      'LCP の改善にはヒーロー画像の preload、圧縮された最新フォーマットの配信、レンダーブロッキング CSS の削減、CDN の利用が有効です。INP は 50 ms を超える長いタスクの分割、重要でない JS の遅延、重いハンドラの回避で改善します。CLS はメディアに `width` と `height` または `aspect-ratio` を指定し、広告や遅れて表示される要素の領域を確保します。`transform` と `opacity` のアニメーションはコンポジタ上で動き、レイアウトを起こしません。'
    ],
  },
  'accessibility': {
    en: [
      '## Why and what WCAG covers',
      "WCAG organizes requirements under four principles, POUR: Perceivable, Operable, Understandable, Robust, with levels A, AA and AAA. Most legal and company targets are AA, which includes 4.5:1 text contrast, keyboard operability, text alternatives and visible focus. Accessibility also helps everyone, for example captions in noisy places or keyboard use with a broken trackpad.",
      '## Focus and keyboard',
      "Every interactive element must be reachable with Tab in a logical order and show a visible focus indicator, so never remove `outline` without a replacement. Avoid positive `tabindex` values; use `0` or `-1` only when needed. Modals should move focus in, trap it, close on Escape and restore focus to the trigger. Skip links let keyboard users bypass repeated navigation.",
      '## ARIA: the last resort',
      "ARIA adds roles, states and properties (`aria-expanded`, `aria-label`, `aria-live`) to the accessibility tree but adds no behavior, so you must implement keyboard handling yourself. The first rule of ARIA is to use a native element if one exists, because wrong ARIA is worse than none. Test with a keyboard, a screen reader such as VoiceOver or NVDA, and automated tools like axe, which catch only part of the issues."
    ],
    ja: [
      '## WCAG が扱う範囲とその意義',
      'WCAG は要件を 4 つの原則 POUR（知覚可能、操作可能、理解可能、堅牢）で整理し、レベルは A、AA、AAA に分かれます。法令や社内基準の多くは AA を目標とし、4.5:1 の文字コントラスト、キーボード操作、代替テキスト、見えるフォーカスなどを含みます。アクセシビリティは全員の役に立ち、騒がしい場所での字幕や、トラックパッドが壊れたときのキーボード操作などがその例です。',
      '## フォーカスとキーボード',
      'すべてのインタラクティブ要素は Tab で論理的な順序に到達でき、見えるフォーカス表示が必要です。代替なしに `outline` を消してはいけません。正の `tabindex` は避け、必要なときだけ `0` か `-1` を使います。モーダルはフォーカスを中に移し、閉じ込め、Escape で閉じ、閉じたらトリガーにフォーカスを戻します。スキップリンクにより、キーボード利用者は繰り返されるナビゲーションを飛ばせます。',
      '## ARIA は最後の手段',
      'ARIA はアクセシビリティツリーに role、状態、プロパティ（`aria-expanded`、`aria-label`、`aria-live`）を追加しますが、挙動は一切追加しないため、キーボード操作は自分で実装する必要があります。ARIA の第一原則は、ネイティブ要素があればそれを使うことで、誤った ARIA は無いより悪いからです。キーボード、VoiceOver や NVDA などのスクリーンリーダー、axe のような自動ツールでテストしますが、自動ツールが検出できるのは問題の一部だけです。'
    ],
  },
  'git-cli': {
    en: [
      '## Git stores snapshots',
      "Git is a content-addressed database of snapshots. Commits point to a tree and to parent commits, forming a DAG, and branches and tags are just movable names pointing at commits. `HEAD` points to the current branch. Because branches are cheap pointers, creating and switching is fast, which is why branch-per-feature workflows are practical.",
      '## Three areas and undoing things',
      "Changes move from the working tree to the staging area (`git add`) to a commit (`git commit`). `git restore` discards working changes, `git restore --staged` unstages, `git revert` creates a new commit that undoes an old one (safe on shared branches), and `git reset` moves the branch pointer (rewrites history). `git reflog` records where HEAD has been and can rescue commits you thought were lost.",
      '## Merge vs rebase and team habits',
      "`merge` joins histories with a merge commit and preserves what happened, while `rebase` replays your commits on a new base for linear history but rewrites them. The golden rule is never rebase commits others have pulled; use `--force-with-lease` if you must push rewritten history. Write small, focused commits with clear messages, and know `git stash`, `git cherry-pick` and `git bisect` for interviews."
    ],
    ja: [
      '## Git はスナップショットを保存する',
      'Git はスナップショットを内容アドレス方式で保存するデータベースです。コミットはツリーと親コミットを指して DAG を形成し、ブランチやタグはコミットを指す移動可能な名前にすぎません。`HEAD` は現在のブランチを指します。ブランチは軽量なポインタなので作成も切り替えも高速で、機能ごとにブランチを切るワークフローが現実的になります。',
      '## 3 つの領域と取り消し',
      '変更は作業ツリーからステージングエリア（`git add`）、コミット（`git commit`）へと進みます。`git restore` は作業中の変更を破棄し、`git restore --staged` はステージを解除します。`git revert` は過去のコミットを打ち消す新しいコミットを作り（共有ブランチでも安全）、`git reset` はブランチのポインタを動かします（履歴を書き換えます）。`git reflog` は HEAD の移動履歴を記録しており、失ったと思ったコミットを救えます。',
      '## merge と rebase、チームの作法',
      '`merge` はマージコミットで履歴を結合して経緯を残し、`rebase` は自分のコミットを新しい土台の上に再適用して履歴を直線化しますが、コミットを書き換えます。鉄則は、他の人が取り込んだコミットを rebase しないことで、書き換えた履歴を push する場合は `--force-with-lease` を使います。小さく焦点の絞られたコミットと明確なメッセージを心がけ、面接に備えて `git stash`、`git cherry-pick`、`git bisect` も押さえておきましょう。'
    ],
  },
};
