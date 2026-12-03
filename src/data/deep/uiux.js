export default {
  'visual-hierarchy': {
    en: [
      "## Why hierarchy works",
      "People scan rather than read. The eye is drawn to the largest, highest-contrast and most isolated element first, so every difference in size, weight, colour or whitespace is read as a statement about importance. If everything is emphasised, nothing is, which is why cluttered screens feel hard even when each element is fine on its own.",
      "A practical test is the squint test: blur your eyes or the screenshot and see what still stands out. It should be the primary action or the key content, not a decorative banner or a secondary link.",
      "## Spacing, type scale and grouping",
      "A modular scale (for example 12, 14, 16, 20, 25, 31px at a 1.25 ratio) gives a small set of sizes that relate to each other, and an 8px spacing grid does the same for gaps. Constraining choices speeds up design and makes inconsistency visible. Gestalt proximity means that space itself groups items: put more space between sections than inside them, and you can often delete the borders and dividers entirely.",
      "Readability details matter in interviews: 45-75 characters per line, unitless line-height around 1.5, left-aligned body text, and sufficient size (16px minimum on the web). A common pitfall is using many font weights and colours to create emphasis; instead vary one or two properties consistently and let whitespace do the rest.",
    ],
    ja: [
      "## なぜ視覚的階層が効くのか",
      "人はページを読むというより流し見します。目は最も大きく、コントラストが高く、周囲から孤立した要素に最初に引き寄せられるため、サイズ・太さ・色・余白の違いはすべて重要度の主張として解釈されます。すべてを強調するとどれも目立たなくなり、個々の要素が正しくても画面が雑然として見える原因になります。",
      "実践的な確認方法がスクイントテストです。目を細める、またはスクリーンショットをぼかして、それでも目立つものが主要なアクションや重要なコンテンツであるかを確かめます。装飾的なバナーや副次的なリンクが目立っているなら階層が崩れています。",
      "## 余白・タイプスケール・グルーピング",
      "モジュラースケール（比率1.25なら12、14、16、20、25、31pxなど）は互いに関係のある少数のサイズを与え、8pxグリッドは余白に同じ役割を果たします。選択肢を絞ることで設計が速くなり、不整合も目立つようになります。ゲシュタルトの近接の原則により、余白そのものがグループを作ります。セクション間を内部より広く取れば、罫線や区切り線を削除できることも多いです。",
      "面接では可読性の細部も問われます。1行45〜75文字、単位なしのline-heightは約1.5、本文は左揃え、Webでは16px以上が目安です。よくある落とし穴は、強調のためにフォントの太さや色を増やしすぎることです。変化させる要素を1〜2個に絞って一貫して使い、残りは余白に任せましょう。",
    ],
  },

  'color-contrast': {
    en: [
      "## Building a colour system",
      "Start with neutrals for text, surfaces and borders, add one brand colour, then add semantic colours for success, warning, danger and info. Each hue gets a ramp of steps (say 50 to 900) so you can pick accessible pairings. Naming colours by role (`--color-text-muted`, `--color-danger-bg`) rather than by value lets a theme change without touching components.",
      "Dark mode is then a second set of values for the same role tokens, usually switched with `prefers-color-scheme` or a data attribute. A common pitfall is simply inverting colours: dark surfaces need lower saturation and use lighter elevation, not pure black with pure white text.",
      "## Contrast and not relying on colour",
      "WCAG 2.x defines contrast as a luminance ratio: at least 4.5:1 for normal text, 3:1 for large text and for UI components such as input borders and icons (AA). Browser dev tools show the ratio, and checking it is cheap. Roughly 8% of men have some colour vision deficiency, so red versus green alone is a poor signal.",
      "Pair colour with another channel: an icon, a label, a pattern or underline for links. For form errors, show text such as Enter a valid email, mark the field with `aria-invalid` and link the message with `aria-describedby`, so screen reader users get it too. In interviews, mention that placeholder text and disabled states are exempt in theory but still need to be legible.",
    ],
    ja: [
      "## カラーシステムの組み立て方",
      "まずテキスト・サーフェス・ボーダー用のニュートラルを用意し、ブランドカラーを1色加え、さらに成功・警告・危険・情報といったセマンティックカラーを足します。各色相には50〜900のようなステップのランプを持たせ、アクセシブルな組み合わせを選べるようにします。値ではなく役割で命名する（`--color-text-muted`、`--color-danger-bg`など）ことで、コンポーネントを触らずにテーマを変えられます。",
      "ダークモードは同じ役割トークンに別の値を割り当てるだけで実現し、`prefers-color-scheme`やdata属性で切り替えるのが一般的です。単純な色反転は落とし穴で、暗い面では彩度を下げ、純黒に純白の文字ではなく明るさの段階で高さを表現します。",
      "## コントラストと色だけに頼らないこと",
      "WCAG 2.xのコントラストは輝度比で定義され、AAでは通常テキストで4.5:1以上、大きな文字や入力欄の枠線・アイコンなどのUI部品で3:1以上が必要です。ブラウザの開発者ツールで比率を確認でき、チェックのコストは小さいです。男性の約8%に何らかの色覚特性があるため、赤と緑だけの区別は不十分です。",
      "色には別のチャンネルを組み合わせます。アイコン、ラベル、パターン、リンクの下線などです。フォームエラーなら「有効なメールアドレスを入力してください」のようなテキストを表示し、`aria-invalid`を付け、`aria-describedby`でメッセージと関連付けて、スクリーンリーダー利用者にも伝えます。面接では、プレースホルダーや無効状態は規格上は対象外でも、読める状態にしておくべきだと触れると良いでしょう。",
    ],
  },

  'usability-heuristics': {
    en: [
      "## What the heuristics are and are not",
      "Jakob Nielsen's ten heuristics (1994) are broad rules of thumb distilled from factor analysis of real usability problems, not a checklist of laws. They are used for heuristic evaluation: two or three reviewers inspect an interface independently, tag each problem with the violated heuristic and a severity, and then merge findings. This is cheap and finds many issues before any user is recruited.",
      "Studies by Nielsen and Landauer suggest that about five users in a test uncover most of the major problems, which is why several small iterative rounds beat one large study. The caveat is that this applies to a similar user group and task set.",
      "## Applying them in practice",
      "Visibility of system status means feedback within about a second: spinners for waits, progress bars for long jobs, Saved toasts. Error prevention beats good error messages: constrain inputs with date pickers, confirm destructive actions or, better, offer undo, which also serves user control and freedom. Recognition over recall means showing recent items and autocomplete instead of requiring users to remember exact names.",
      "Heuristics sometimes conflict. Flexibility (shortcuts for experts) can add visual noise that violates minimalism, and consistency may block a better local design. In interviews, name the heuristic, cite the concrete symptom, and explain the trade-off you chose rather than reciting all ten.",
    ],
    ja: [
      "## ヒューリスティクスとは何か、何ではないか",
      "ヤコブ・ニールセンの10のヒューリスティクス（1994年）は、実際のユーザビリティ問題の因子分析から導かれた広い経験則であり、守るべき法則のチェックリストではありません。ヒューリスティック評価では、2〜3人の評価者が独立してUIを検査し、各問題に違反した項目と重大度を付けてから結果を統合します。ユーザーを集める前に多くの問題を安価に見つけられます。",
      "ニールセンとランダウアーの研究では、テストの被験者が約5人いれば主要な問題の大半が見つかるとされ、大規模な調査を1回行うより小さな反復を複数回行う方が有効です。ただし、似たユーザー層とタスクを前提にした話である点に注意が必要です。",
      "## 実践での適用",
      "システム状態の可視化は、約1秒以内のフィードバックを意味します。待ち時間にはスピナー、長い処理には進捗バー、保存後は「保存しました」のトーストなどです。エラー防止は優れたエラーメッセージに勝ります。日付ピッカーで入力を制約し、破壊的操作は確認するか、さらに良いのは元に戻せるようにすることで、これはユーザーの制御と自由にも当たります。再認重視とは、正確な名前を覚えさせず、最近の項目やオートコンプリートを見せることです。",
      "ヒューリスティクス同士が衝突することもあります。熟練者向けのショートカット（柔軟性）は視覚的なノイズを増やして最小限のデザインに反することがあり、一貫性が局所的により良いデザインを妨げる場合もあります。面接では10項目を暗唱するのではなく、該当する項目名、具体的な症状、選んだトレードオフを説明しましょう。",
    ],
  },

  'laws-of-ux': {
    en: [
      "## Where the laws come from",
      "Fitts's law (1954) comes from motor-control research: the time to reach a target grows with distance and shrinks with target width, roughly `T = a + b * log2(D/W + 1)`. Hick's law models decision time as growing with the logarithm of the number of equally likely choices. Miller's 1956 paper on short-term memory is the source of 7 plus or minus 2, though modern research suggests smaller working memory limits, and chunking is the useful takeaway.",
      "Jakob's law is an observation rather than an experiment: users spend most of their time on other sites, so they transfer expectations. Unusual patterns carry a learning cost that must be justified by real benefit.",
      "## Using them without misusing them",
      "Fitts's law explains why screen edges and corners are easy targets on desktop (the cursor stops there), why large hit areas help, and why destructive buttons should not sit right next to primary ones. Hick's law does not mean fewer options always wins: a menu of ten grouped, scannable items can beat three vague ones. Progressive disclosure and sensible defaults reduce effective choices.",
      "The laws are heuristics, not guarantees. A typical interview pitfall is citing a law as proof without testing. Better to say the law suggests a hypothesis, such as moving the primary action to the thumb zone, and then validate it with an A/B test or usability session.",
    ],
    ja: [
      "## 各法則の由来",
      "フィッツの法則（1954年）は運動制御の研究に由来し、目標に到達する時間は距離に応じて増え、目標の幅に応じて減ります。おおよそ`T = a + b * log2(D/W + 1)`で表されます。ヒックの法則は、同確率の選択肢の数の対数に比例して決定時間が増えるとするモデルです。ミラーの1956年の短期記憶の論文が「7±2」の出典ですが、現代の研究ではワーキングメモリの限界はもっと小さいとされ、実用的な教訓はチャンク化です。",
      "ヤコブの法則は実験ではなく観察に基づいています。ユーザーは大半の時間を他のサイトで過ごすため、そこでの期待を持ち込みます。変わったパターンには学習コストが伴うので、それに見合う実利が必要です。",
      "## 誤用せずに使うには",
      "フィッツの法則は、デスクトップで画面の端や角が狙いやすい理由（カーソルがそこで止まる）、大きなヒット領域が有効な理由、そして破壊的なボタンを主要ボタンのすぐ隣に置くべきでない理由を説明します。ヒックの法則は選択肢が少ないほど常に良いという意味ではありません。グループ化されて見やすい10項目のメニューが、曖昧な3項目に勝つこともあります。段階的開示や適切なデフォルト値で、実質的な選択肢を減らせます。",
      "これらの法則は保証ではなく経験則です。面接でよくある失敗は、検証なしに法則を証拠として引用することです。法則は「主要操作を親指ゾーンに移す」といった仮説を示すものだと述べ、A/Bテストやユーザビリティテストで検証すると答える方が良いです。",
    ],
  },

  'design-systems': {
    en: [
      "## Layers of a design system",
      "A design system is more than a component kit: it combines design tokens, coded components, usage guidelines and a contribution process. Tokens are named values for colour, spacing, radius, typography and motion, often stored as JSON and compiled to CSS variables, iOS and Android constants with a tool such as Style Dictionary. Components consume tokens, and patterns compose components into flows like a login form.",
      "Tokens usually have two tiers: primitive (`blue-600`) and semantic (`color-action-primary`). Components reference only the semantic tier, which makes theming and dark mode a remapping rather than a rewrite.",
      "## Build, adopt and sustain",
      "Headless libraries such as Radix UI and React Aria implement behaviour that is hard to get right: focus management, keyboard navigation, ARIA roles, and positioning of popovers. You supply the styling. This is why many teams build on them or on shadcn/ui rather than writing a combobox from scratch.",
      "The hard part is organisational, not technical. A system needs an owner, versioning with a changelog, deprecation paths, a documented place such as Storybook with visual regression tests, and adoption metrics. A common failure is a beautiful library nobody uses because it does not fit product needs; the fix is treating it as a product with internal customers.",
    ],
    ja: [
      "## デザインシステムの階層",
      "デザインシステムは単なるコンポーネント集ではなく、デザイントークン、実装済みコンポーネント、利用ガイドライン、貢献プロセスの組み合わせです。トークンは色・余白・角丸・タイポグラフィ・モーションに付けた名前付きの値で、JSONで管理し、Style DictionaryなどでCSS変数やiOS・Androidの定数に変換することが多いです。コンポーネントがトークンを使い、パターンがコンポーネントを組み合わせてログインフォームのようなフローを作ります。",
      "トークンは通常、プリミティブ（`blue-600`）とセマンティック（`color-action-primary`）の2層に分けます。コンポーネントはセマンティック層だけを参照するため、テーマ変更やダークモードは書き換えではなくマッピングの変更で済みます。",
      "## 構築・採用・継続",
      "Radix UIやReact Ariaのようなヘッドレスライブラリは、フォーカス管理、キーボード操作、ARIAロール、ポップオーバーの配置といった正しく実装しにくい振る舞いを担い、スタイルは利用者が与えます。多くのチームがコンボボックスをゼロから書く代わりに、これらやshadcn/uiの上に構築するのはそのためです。",
      "難しいのは技術ではなく組織面です。オーナー、変更履歴付きのバージョニング、非推奨化の手順、Storybookのような文書化の場とビジュアルリグレッションテスト、採用率の指標が必要です。よくある失敗は、プロダクトのニーズに合わず誰も使わない美しいライブラリになることです。社内の顧客を持つプロダクトとして扱うことが対策です。",
    ],
  },

  'mobile-ux': {
    en: [
      "## Touch, thumbs and screen constraints",
      "Apple's guidelines recommend a minimum 44 by 44pt target and Material uses 48dp, while WCAG 2.2 sets 24 by 24 CSS px as the AA minimum for target size. Fingers are imprecise and cover what they touch, so spacing between targets matters as much as their size. Because phones are used one-handed, frequent actions belong in the lower part of the screen, which is why tab bars and bottom sheets are popular.",
      "Hover does not exist on touch, so tooltips and hover menus must have a tap or focus equivalent. Safe-area insets (`env(safe-area-inset-bottom)`) keep controls clear of notches and the home indicator.",
      "## Network, input and performance",
      "Mobile networks have high latency and drop out. Skeleton screens give a perception of speed, optimistic UI updates the screen before the server confirms, and caching plus a service worker can keep core flows working offline. Always design the loading, empty, error and offline states.",
      "Forms are where mobile UX most often fails. Use `inputmode=\"numeric\"` or `type=\"email\"` for the right keyboard, `autocomplete` tokens so the browser can fill addresses and one-time codes, and keep input font size at 16px or more because iOS Safari zooms the page on focus for smaller text. Avoid disabling zoom with the viewport meta tag, which harms accessibility.",
    ],
    ja: [
      "## タッチ・親指・画面の制約",
      "Appleのガイドラインは最小44×44ptのターゲットを推奨し、Materialは48dpを使います。WCAG 2.2ではAAの最小ターゲットサイズが24×24 CSSピクセルです。指は不正確で触れた部分を隠すため、ターゲットのサイズと同じくらい間隔も重要です。スマートフォンは片手で使われることが多いので、頻繁な操作は画面下部に置くのが良く、タブバーやボトムシートが普及している理由です。",
      "タッチにはホバーがないため、ツールチップやホバーメニューにはタップやフォーカスでの代替が必要です。セーフエリアインセット（`env(safe-area-inset-bottom)`）で、ノッチやホームインジケーターを避けてコントロールを配置します。",
      "## ネットワーク・入力・パフォーマンス",
      "モバイル回線はレイテンシが高く、切れることもあります。スケルトン画面は体感速度を上げ、楽観的UIはサーバー確認前に画面を更新し、キャッシュとService Workerで主要なフローをオフラインでも動かせます。読み込み中・空・エラー・オフラインの状態を必ず設計しましょう。",
      "モバイルUXが最も崩れやすいのはフォームです。適切なキーボードのために`inputmode=\"numeric\"`や`type=\"email\"`を使い、ブラウザが住所やワンタイムコードを自動入力できるよう`autocomplete`を指定し、入力欄のフォントサイズは16px以上にします。iOS Safariは小さい文字だとフォーカス時にページをズームするためです。viewportメタタグでズームを無効にするのはアクセシビリティを損なうので避けます。",
    ],
  },
}
