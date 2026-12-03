export default {
  'box-model': {
    en: [
      '## Four layers around every element',
      "Every element generates a box made of content, padding, border and margin, from the inside out. Background paints under the padding and border, while margin is transparent space outside. Understanding which layer a property affects explains most spacing bugs, for example why a background extends under padding but never into margin.",
      '## box-sizing changes what width means',
      "With the default `content-box`, `width: 200px` plus `padding: 20px` and a `2px` border yields a 244px wide box. With `border-box`, width includes padding and border, so the box stays 200px and the content shrinks. That is why most resets use `*, *::before, *::after { box-sizing: border-box; }`, making percentage widths and gutters predictable.",
      '## Margin collapsing and display types',
      "Vertical margins of adjacent block siblings collapse to the larger of the two instead of adding, and a parent and its first child can collapse too. Margins do not collapse in flex or grid containers or when a new block formatting context is created. Inline elements ignore vertical width and height; `inline-block` accepts them. Interviewers often ask why `margin: 20px` on two stacked boxes gives a 20px gap, not 40px."
    ],
    ja: [
      '## すべての要素を囲む 4 つの層',
      'すべての要素は、内側から順にコンテンツ、パディング、ボーダー、マージンからなるボックスを生成します。背景はパディングとボーダーの下まで描画され、マージンは外側の透明な余白です。どのプロパティがどの層に作用するかを理解すると、背景はパディングの下まで広がるがマージンには広がらない理由など、余白に関するバグの大半が説明できます。',
      '## box-sizing は width の意味を変える',
      '既定の `content-box` では、`width: 200px` に `padding: 20px` と `2px` のボーダーを足すと、ボックスの幅は 244px になります。`border-box` では width にパディングとボーダーが含まれるため、ボックスは 200px のままでコンテンツが縮みます。そのため多くのリセットは `*, *::before, *::after { box-sizing: border-box; }` を使い、パーセント幅やガターを予測しやすくしています。',
      '## マージンの相殺と display の種類',
      '隣接するブロック兄弟の垂直マージンは足し算にならず、大きい方に相殺され、親と最初の子の間でも相殺が起こり得ます。flex や grid コンテナの中や、新しいブロック整形コンテキストが作られる場合は相殺されません。インライン要素は縦方向の width と height を無視しますが、`inline-block` なら効きます。面接では、縦に並べた 2 つのボックスに `margin: 20px` を指定すると隙間が 40px でなく 20px になる理由がよく問われます。'
    ],
  },
  'specificity': {
    en: [
      '## How the cascade decides',
      "When rules conflict, the browser compares in order: origin and importance (`!important`), then cascade layers, then specificity, then source order. Specificity is a tuple of counts: IDs, then classes/attributes/pseudo-classes, then elements/pseudo-elements. So `#nav a` (1,0,1) beats `.menu .link` (0,2,0), and the comparison is column by column, never a base-10 sum.",
      '## Details that surprise people',
      "Inline styles outrank any selector, the universal selector and combinators add nothing, and `:where()` contributes zero while `:is()` and `:not()` take the specificity of their most specific argument. A later rule with equal specificity wins, so import order matters. Inheritance applies only to some properties such as `color` and `font`, not to `margin` or `border`, and `inherit`, `initial` and `unset` control this explicitly.",
      '## Keeping specificity under control',
      "Escalating with `!important` or long selectors creates a specificity arms race. Prefer flat, low-specificity class selectors with a naming system like BEM, use layers to order whole groups of rules, and use `:where()` for resets that are easy to override. In DevTools, the Styles pane shows struck-through losers, so debug there rather than guessing."
    ],
    ja: [
      '## カスケードがどう決めるか',
      'ルールが競合すると、ブラウザは順に、オリジンと重要度（`!important`）、カスケードレイヤー、詳細度、記述順を比較します。詳細度は、ID、クラス・属性・擬似クラス、要素・擬似要素という数のタプルです。たとえば `#nav a`（1,0,1）は `.menu .link`（0,2,0）に勝ちます。比較は桁ごとに行い、10 進数の合計ではありません。',
      '## 意外に思われる細部',
      'インラインスタイルはどのセレクタよりも強く、全称セレクタと結合子は詳細度に加算されません。`:where()` は 0 で、`:is()` と `:not()` は引数のうち最も高い詳細度になります。詳細度が同じなら後に書いたルールが勝つため、読み込み順が重要です。継承は `color` や `font` など一部のプロパティだけに働き、`margin` や `border` には働きません。`inherit`、`initial`、`unset` で明示的に制御できます。',
      '## 詳細度を制御下に置く',
      '`!important` や長いセレクタでエスカレートすると、詳細度の軍拡競争になります。BEM のような命名規則で、低詳細度のフラットなクラスセレクタを優先し、レイヤーでルール群の順序を整え、上書きしやすいリセットには `:where()` を使います。DevTools の Styles パネルは負けたルールを取り消し線で示すので、推測せずそこでデバッグしましょう。'
    ],
  },
  'flexbox': {
    en: [
      '## One-dimensional layout with two axes',
      "A flex container lays out items along a main axis set by `flex-direction`, with a perpendicular cross axis. `justify-content` distributes space along the main axis, `align-items` aligns on the cross axis, and `gap` adds spacing without margin hacks. Remember the axes swap under `column`, which is the usual cause of justify and align seeming reversed.",
      '## How flex-grow, shrink and basis combine',
      "`flex: 1` expands to `1 1 0%`: it may grow, may shrink, and starts from a zero basis, so free space is shared by grow factors. `flex-basis` sets the starting size before growing or shrinking, overriding `width` along the main axis. Items with `min-width: auto` will not shrink below their content, so long text or images overflow unless you set `min-width: 0`, a classic gotcha.",
      '## Typical uses and limits',
      "Flexbox excels at navbars, toolbars, centering (`display:flex; place-content:center`) and distributing a row of components. Use `flex-wrap` for wrapping, though wrapped lines are laid out independently so columns will not align across rows; that is a job for Grid. `margin: auto` on an item absorbs free space, handy for pushing one item to the end."
    ],
    ja: [
      '## 2 つの軸を持つ 1 次元レイアウト',
      'フレックスコンテナは、`flex-direction` で決まる主軸に沿ってアイテムを並べ、それと直交する交差軸を持ちます。`justify-content` は主軸方向の余白の配分、`align-items` は交差軸の揃え、`gap` はマージンのハックなしで間隔を付けます。`column` では軸が入れ替わり、justify と align が逆に感じられる原因の多くはこれです。',
      '## flex-grow、shrink、basis の組み合わせ',
      '`flex: 1` は `1 1 0%` に展開されます。伸びることも縮むこともでき、基準サイズ 0 から始まるため、余白は grow の比率で分配されます。`flex-basis` は伸縮前の初期サイズで、主軸方向では `width` より優先されます。`min-width: auto` のアイテムはコンテンツより小さく縮まないため、長いテキストや画像ははみ出し、`min-width: 0` の指定が必要になるのは典型的な落とし穴です。',
      '## 典型的な用途と限界',
      'Flexbox はナビバー、ツールバー、中央寄せ（`display:flex; place-content:center`）、コンポーネントの横並びの配分に向いています。折り返しには `flex-wrap` を使いますが、折り返した各行は独立して配置されるため行をまたいで列が揃いません。それは Grid の仕事です。アイテムの `margin: auto` は余白を吸収するので、1 つだけ末尾に寄せたいときに便利です。'
    ],
  },
  'grid': {
    en: [
      '## Two-dimensional tracks',
      "Grid defines rows and columns (tracks) on the container with `grid-template-columns` and `grid-template-rows`, and items are placed into cells or spans. The `fr` unit shares leftover space proportionally, `repeat()` avoids repetition, and `minmax()` sets a flexible range. Unlike flexbox, content does not drive the layout first; the grid does, which gives aligned columns and rows.",
      '## Responsive without media queries',
      "`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` creates as many columns as fit, each at least 220px, and stretches them to fill the row. `auto-fill` keeps empty tracks while `auto-fit` collapses them. `grid-template-areas` names regions for readable page layouts, and `grid-auto-flow: dense` can backfill gaps at the cost of visual order.",
      '## Subgrid, alignment and choosing a tool'  ,
      "Items can span with `grid-column: 1 / -1`, and `subgrid` lets a nested grid reuse its parent's tracks so card internals align across cards. Alignment uses the same `justify-` and `align-` properties as flexbox. Rule of thumb for interviews: Grid for the page and two-dimensional structures, Flexbox for one-dimensional content flow inside components, and the two combine freely."
    ],
    ja: [
      '## 2 次元のトラック',
      'Grid はコンテナに `grid-template-columns` と `grid-template-rows` で行と列（トラック）を定義し、アイテムをセルやスパンに配置します。`fr` 単位は余ったスペースを比率で分け、`repeat()` は繰り返しを省き、`minmax()` は可変の範囲を指定します。Flexbox と違い、最初にコンテンツではなくグリッドがレイアウトを決めるため、行と列がきれいに揃います。',
      '## メディアクエリなしのレスポンシブ',
      '`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` は、最小 220px の列を収まる数だけ作り、行いっぱいに引き伸ばします。`auto-fill` は空のトラックを残し、`auto-fit` はそれを潰します。`grid-template-areas` は領域に名前を付けて読みやすいページレイアウトを作り、`grid-auto-flow: dense` は隙間を埋められますが、視覚的な順序がずれる代償があります。',
      '## サブグリッド、揃え、道具の選び方',
      'アイテムは `grid-column: 1 / -1` のようにスパンでき、`subgrid` を使うと入れ子のグリッドが親のトラックを再利用するため、カード内部の要素をカード間で揃えられます。揃えには Flexbox と同じ `justify-` と `align-` のプロパティを使います。面接での目安は、ページ全体や 2 次元の構造には Grid、コンポーネント内の 1 次元のフローには Flexbox で、両者は自由に組み合わせられます。'
    ],
  },
  'responsive': {
    en: [
      '## The viewport and mobile-first',
      "Without `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`, mobile browsers render at a wide virtual viewport and shrink it. Mobile-first means writing base styles for small screens and adding `@media (min-width: ...)` rules to enhance for larger ones. This keeps the default CSS simple, avoids overriding desktop rules, and loads the least work for the weakest devices.",
      '## Fluid by default',
      "Prefer relative units: `%`, `rem`, `vw` and `ch` over fixed `px` widths, and `max-width: 100%` with `height: auto` on images. `clamp(1rem, 2.5vw, 2rem)` gives fluid typography with safe limits. Use `srcset` and `sizes` or `<picture>` so the browser downloads an appropriately sized image. Choose breakpoints where the content breaks, not by device model.",
      '## Container queries and user preferences'  ,
      "Media queries respond to the viewport, but components live in different slots, so `@container` queries style a component by its parent's size. Media features such as `prefers-reduced-motion`, `prefers-color-scheme` and `hover: hover` adapt to the user. Test touch targets (about 44px), zoom and landscape orientation, since responsive means more than narrow widths."
    ],
    ja: [
      '## ビューポートとモバイルファースト',
      '`<meta name="viewport" content="width=device-width, initial-scale=1">` がないと、モバイルブラウザは広い仮想ビューポートで描画してから縮小します。モバイルファーストとは、小さな画面向けの基本スタイルを書き、大きな画面向けに `@media (min-width: ...)` で追加していく方式です。既定の CSS がシンプルになり、デスクトップ用ルールの打ち消しが不要で、非力な端末の処理量も最小限で済みます。',
      '## 既定で流動的に',
      '固定の `px` 幅より `%`、`rem`、`vw`、`ch` といった相対単位を優先し、画像には `max-width: 100%` と `height: auto` を指定します。`clamp(1rem, 2.5vw, 2rem)` は安全な上下限付きの流体タイポグラフィを実現します。`srcset` と `sizes` または `<picture>` を使えば、ブラウザが適切なサイズの画像を取得します。ブレークポイントは端末の機種ではなく、コンテンツが崩れる幅で決めます。',
      '## コンテナクエリとユーザー設定',
      'メディアクエリはビューポートに反応しますが、コンポーネントはさまざまな場所に置かれるため、`@container` クエリで親のサイズに応じてスタイルを変えられます。`prefers-reduced-motion`、`prefers-color-scheme`、`hover: hover` などのメディア特性でユーザーの設定にも適応できます。レスポンシブは狭い幅だけの話ではないため、タッチターゲット（約 44px）、ズーム、横向きも確認しましょう。'
    ],
  },
  'modern-css': {
    en: [
      '## Custom properties are live variables',
      "`--gap: 1rem` declared on `:root` and read with `var(--gap, 8px)` participate in the cascade and inheritance, so you can override them per component or theme at runtime, even from JavaScript with `setProperty`. Unlike preprocessor variables, they are resolved in the browser. Theming such as dark mode often just swaps a set of custom properties under `[data-theme]` or `prefers-color-scheme`.",
      '## Layers and nesting tame the cascade',
      "`@layer reset, base, components, utilities;` fixes the order of layers explicitly, and a later layer beats an earlier one regardless of selector specificity (unlayered styles beat layered ones). That makes third-party CSS easy to override. Native nesting (`.card { & .title { ... } }`) removes much need for Sass, and `@scope` limits where rules apply.",
      '## :has() and friends'  ,
      "`:has()` is a relational selector, often called a parent selector: `.card:has(img)` styles a card containing an image, and `form:has(:invalid)` reacts to state. It is powerful but can be costly with broad selectors. Also know `:is()`, `:where()`, `aspect-ratio`, `inset`, logical properties like `margin-inline`, `color-mix()` and `@supports` for progressive enhancement."
    ],
    ja: [
      '## カスタムプロパティは生きた変数',
      '`:root` に宣言した `--gap: 1rem` を `var(--gap, 8px)` で読むと、カスケードと継承に参加するため、コンポーネントやテーマごとに実行時に上書きでき、JavaScript から `setProperty` で変更することもできます。プリプロセッサの変数と違い、ブラウザ上で解決されます。ダークモードなどのテーマ切り替えは、`[data-theme]` や `prefers-color-scheme` のもとでカスタムプロパティ群を差し替えるだけで済むことが多いです。',
      '## レイヤーとネストがカスケードを手なずける',
      '`@layer reset, base, components, utilities;` でレイヤーの順序を明示すると、セレクタの詳細度に関係なく後のレイヤーが前のレイヤーに勝ちます（レイヤーなしのスタイルはレイヤー内のスタイルに勝ちます）。これでサードパーティの CSS を簡単に上書きできます。ネイティブのネスト（`.card { & .title { ... } }`）は Sass の必要性を大きく減らし、`@scope` はルールの適用範囲を限定します。',
      '## :has() とその仲間たち',
      '`:has()` は関係セレクタで、親セレクタとも呼ばれます。`.card:has(img)` は画像を含むカードにスタイルを当て、`form:has(:invalid)` は状態に反応します。強力ですが、広いセレクタでは高コストになり得ます。ほかに `:is()`、`:where()`、`aspect-ratio`、`inset`、`margin-inline` などの論理プロパティ、`color-mix()`、プログレッシブエンハンスメント用の `@supports` も押さえておきましょう。'
    ],
  },
  'css-performance': {
    en: [
      '## Where CSS costs time',
      "CSS is render-blocking, so large or late stylesheets delay first paint; inline critical CSS and load the rest asynchronously, and remove unused rules. Selector matching is rarely the bottleneck in modern engines, whereas layout and paint are. Changing geometry such as `width`, `top` or `margin` triggers layout and then paint, which gets expensive on large DOM trees.",
      '## Animate on the compositor',
      "Animating `transform` and `opacity` can be handled by the compositor on the GPU, skipping layout and paint, so they stay smooth even when the main thread is busy. Animating `left` or `height` forces layout every frame. Use `translate` rather than `top`, and prefer `requestAnimationFrame` or CSS animations to timers. `will-change` hints at promotion but overuse wastes memory.",
      '## Measuring and avoiding jank'  ,
      "Aim for 60fps, meaning about 16ms per frame. Use the DevTools Performance panel, the Rendering tab's paint flashing and layer borders, and Lighthouse to find the cause. `content-visibility: auto` skips rendering offscreen sections, `contain` isolates subtrees, and fonts need `font-display` to avoid invisible text. Respect `prefers-reduced-motion`, since performance and accessibility both matter in interviews."
    ],
    ja: [
      '## CSS がコストをかける場所',
      'CSS はレンダーブロッキングなので、大きなスタイルシートや読み込みの遅いものは初回描画を遅らせます。クリティカル CSS をインライン化して残りを非同期で読み込み、未使用のルールは削除します。現代のエンジンではセレクタのマッチングが原因になることは稀で、ボトルネックはレイアウトとペイントです。`width`、`top`、`margin` などのジオメトリを変えるとレイアウトとペイントが走り、DOM が大きいと高コストになります。',
      '## コンポジタ上でアニメーションする',
      '`transform` と `opacity` のアニメーションは GPU 上のコンポジタで処理でき、レイアウトとペイントを飛ばせるため、メインスレッドが忙しくても滑らかです。`left` や `height` をアニメーションすると、毎フレームでレイアウトが発生します。`top` ではなく `translate` を使い、タイマーより `requestAnimationFrame` や CSS アニメーションを選びましょう。`will-change` はレイヤー昇格のヒントですが、使いすぎるとメモリを浪費します。',
      '## 計測とジャンクの回避',
      '目標は 60fps、つまり 1 フレームあたり約 16ms です。原因の特定には DevTools の Performance パネル、Rendering タブのペイント点滅とレイヤー境界、Lighthouse を使います。`content-visibility: auto` は画面外のセクションの描画を省き、`contain` はサブツリーを分離し、フォントには不可視テキストを避ける `font-display` が必要です。`prefers-reduced-motion` も尊重しましょう。面接ではパフォーマンスとアクセシビリティの両方が問われます。'
    ],
  },
};
