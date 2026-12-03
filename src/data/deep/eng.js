export default {
  "solid-dry": {
    "en": [
      "## What the principles are really for",
      "SOLID, DRY, KISS and YAGNI all push toward one goal: cheap, safe change. The Single Responsibility Principle is best understood as one reason to change, meaning one stakeholder or concern, rather than only doing one thing. If pricing rules and email formatting live in one class, a marketing tweak can break billing.",
      "## Open/closed, Liskov and interface segregation in practice",
      "Open/closed means you add behaviour by adding code, for example a new `PaymentGateway` implementation, instead of editing a growing `switch`. Liskov substitution says a subtype must honour its parent contract: a `Square` that extends `Rectangle` but breaks the width/height independence violates it. Interface segregation keeps consumers from depending on methods they never call, which keeps mocks small and coupling low.",
      "## The cost of DRY and abstraction",
      "DRY is about duplicated knowledge, not duplicated characters. Two similar-looking functions that change for different reasons should stay separate, since merging them creates a flag-filled abstraction that is harder to change than the duplication. A common rule of thumb is to wait for the third occurrence before abstracting."
    ],
    "ja": [
      "## 原則の本当の目的",
      "SOLID、DRY、KISS、YAGNI はいずれも「安く安全に変更できること」を目指しています。単一責任の原則は、「1つのことだけをする」というより「変更理由が1つ（関係者や関心事が1つ）」と捉えると分かりやすいです。料金計算とメール整形が同じクラスにあると、マーケティングの修正が請求処理を壊しかねません。",
      "## 開放閉鎖、リスコフ、インターフェース分離の実際",
      "開放閉鎖の原則は、肥大化する `switch` を編集するのではなく、新しい `PaymentGateway` 実装のようにコードを追加して振る舞いを増やすことです。リスコフの置換原則は、サブタイプが親の契約を守るべきだというもので、`Rectangle` を継承しつつ幅と高さの独立性を壊す `Square` は違反例です。インターフェース分離は、使わないメソッドへの依存を避け、モックを小さく、結合を低く保ちます。",
      "## DRY と抽象化のコスト",
      "DRY が扱うのは文字列の重複ではなく「知識」の重複です。見た目が似ていても変更理由が違う2つの関数は分けたままにすべきで、無理にまとめるとフラグだらけの抽象が生まれ、重複より変更しにくくなります。3回目の重複が出てから抽象化する、という経験則がよく使われます。"
    ]
  },
  "design-patterns": {
    "en": [
      "## Patterns are a shared vocabulary",
      "The value of design patterns is mostly communication: saying this is a Strategy tells a teammate the shape of the code in one word. They are named solutions to recurring problems, not templates to copy. Many languages make some of them trivial, since first-class functions in JavaScript often replace a full Strategy class with a plain callback.",
      "## Patterns you meet in web code",
      "Observer is everywhere: `addEventListener`, `EventEmitter.on` and store subscriptions let a producer notify consumers without knowing them. Decorator wraps an object to add behaviour while keeping its interface, and Express middleware, higher-order components and `fetch` wrappers that add auth headers are close relatives. Adapter translates one interface to another, such as wrapping a third-party SDK so the rest of your app depends on your own shape.",
      "## Singleton and dependency injection",
      "A singleton guarantees one instance, but in practice it is global state that any code can mutate, which makes tests order-dependent. Passing the dependency in through a constructor or function argument gives you the same single instance at runtime while keeping the code swappable. A common interview answer: a module-level instance plus injection beats a hand-rolled Singleton class."
    ],
    "ja": [
      "## パターンは共通言語",
      "デザインパターンの価値の多くはコミュニケーションにあります。「これは Strategy だ」と言えば、コードの形が一言でチームに伝わります。パターンは繰り返し現れる問題に名前を付けた解決策であり、コピーするテンプレートではありません。JavaScript では関数がファーストクラスなので、Strategy のクラスが単なるコールバックで済むなど、言語によって自明になるものもあります。",
      "## Web のコードで出会うパターン",
      "Observer はあちこちにあります。`addEventListener`、`EventEmitter.on`、ストアの購読により、送り手は受け手を知らずに通知できます。Decorator はインターフェースを保ったまま振る舞いを追加するもので、Express のミドルウェア、高階コンポーネント、認証ヘッダーを足す `fetch` のラッパーが近い例です。Adapter は、サードパーティ SDK を包んでアプリ側が自前の形にだけ依存するように、あるインターフェースを別のものに変換します。",
      "## Singleton と依存性注入",
      "Singleton はインスタンスが1つであることを保証しますが、実際にはどこからでも変更できるグローバル状態であり、テストが実行順に依存しがちです。コンストラクタや関数の引数で依存を渡せば、実行時には同じ単一インスタンスを使いつつ、差し替え可能なコードにできます。「モジュールレベルのインスタンス＋注入」が手作りの Singleton クラスより良い、というのが面接でよくある答えです。"
    ]
  },
  "clean-architecture": {
    "en": [
      "## The dependency rule",
      "Clean and hexagonal architecture share one rule: source code dependencies point inward, toward the business rules. The domain layer, with entities and rules, knows nothing about HTTP, SQL or React. The application layer defines use cases such as `PlaceOrder` and the interfaces (ports) it needs, like `OrderRepository`, while infrastructure supplies adapters that implement them.",
      "## Why it pays off, with an example",
      "Suppose `PlaceOrder` takes an `OrderRepository` and a `PaymentGateway`. In tests you pass in-memory fakes and the use case runs in milliseconds without a database. In production you inject Postgres and Stripe adapters. Switching payment provider means writing one adapter, and the business rules stay untouched.",
      "## DDD building blocks and honest trade-offs",
      "Domain-driven design adds vocabulary: a ubiquitous language shared with domain experts, bounded contexts where a word such as Customer has one meaning, and aggregates, clusters of objects changed together through a single root that enforces invariants. These help most when rules are complex."
    ],
    "ja": [
      "## 依存性のルール",
      "クリーンアーキテクチャとヘキサゴナルアーキテクチャは、ソースコードの依存がビジネスルールの方向（内向き）にだけ向くという同じルールを共有します。エンティティとルールを持つドメイン層は、HTTP も SQL も React も知りません。アプリケーション層は `PlaceOrder` のようなユースケースと、必要なインターフェース（ポート）である `OrderRepository` などを定義し、インフラ層がそれを実装するアダプターを提供します。",
      "## 効果と具体例",
      "`PlaceOrder` が `OrderRepository` と `PaymentGateway` を受け取るとします。テストではインメモリの偽物を渡すので、データベース無しでミリ秒単位で実行できます。本番では Postgres と Stripe のアダプターを注入します。決済事業者を変えるときもアダプターを1つ書くだけで、ビジネスルールには手を入れません。",
      "## DDD の要素と正直なトレードオフ",
      "ドメイン駆動設計は語彙を加えます。ドメインの専門家と共有するユビキタス言語、Customer のような言葉の意味が1つに定まる境界づけられたコンテキスト、そして不変条件を保つ単一のルートを通して一緒に変更されるオブジェクトの集まりである集約です。ルールが複雑なほど効果が大きくなります。"
    ]
  },
  "code-review": {
    "en": [
      "## What reviews are for",
      "Google's engineering practices state the standard simply: approve a change once it definitely improves the overall health of the code, even if it is not perfect. Reviews catch bugs, but their longer-term value is knowledge sharing, consistent design and shared ownership. They work best when authors do not take comments personally and reviewers critique the code, not the person.",
      "## Making a change easy to review",
      "Small pull requests get faster and better reviews, because attention drops sharply as a diff grows past a few hundred lines. Write a description that explains why the change exists, how you tested it and anything you are unsure about. Do a self-review first and leave inline notes on non-obvious decisions. Separate refactors from behaviour changes so reviewers can tell them apart.",
      "## Giving useful comments",
      "Order your attention from the top: design and correctness, then tests, security and performance, and only then naming and style, which linters and formatters should handle automatically. Phrase comments as questions or suggestions, explain the reason, and label severity, for instance `nit:` for optional polish and a clear request for blocking issues."
    ],
    "ja": [
      "## レビューの目的",
      "Google のエンジニアリングプラクティスは基準を端的に示しています。完璧でなくても、コード全体の健全性が確実に向上するなら承認する、というものです。レビューはバグを見つけますが、長期的な価値は知識共有、設計の一貫性、共同オーナーシップにあります。作者がコメントを個人攻撃と受け取らず、レビュアーが人ではなくコードを批評するときに最もうまく機能します。",
      "## レビューしやすい変更にする",
      "差分が数百行を超えると集中力が急速に落ちるため、小さな Pull Request ほど速く、質の高いレビューが得られます。説明には、変更の理由、テスト方法、自信のない点を書きます。先にセルフレビューを行い、自明でない判断にはインラインでメモを残します。リファクタリングと振る舞いの変更は分け、レビュアーが区別できるようにします。",
      "## 有益なコメントの書き方",
      "見る順序は上から、まず設計と正しさ、次にテスト、セキュリティ、パフォーマンス、最後に命名やスタイルです。スタイルは linter やフォーマッタが自動で処理すべきです。コメントは質問や提案の形にして理由を添え、重要度を明示します。たとえば任意の改善は `nit:`、ブロッカーは明確な修正依頼とします。"
    ]
  },
  "tradeoffs-leadership": {
    "en": [
      "## Thinking in trade-offs",
      "Senior engineers rarely say one option is best; they say what you gain and what you pay. Build versus buy, monolith versus services, consistency versus availability and speed versus quality all depend on context such as team size, deadlines, risk and the cost of being wrong. A good answer states constraints first, compares two or three realistic options, then commits to one and names the conditions under which you would revisit it.",
      "## Design docs and ADRs",
      "A short design doc forces you to think before building and lets others find flaws cheaply. It covers the problem, goals and non-goals, options considered, the proposed design and its risks. An Architecture Decision Record is even smaller: context, the decision and its consequences, stored next to the code. Months later it explains why things are the way they are, which prevents people from reversing a decision they did not understand.",
      "## Debt, estimation and risk",
      "Technical debt is a loan: taking it deliberately to hit a date is fine if you track it and repay it, while accidental debt compounds silently. Estimate with ranges and confidence, split work until unknowns surface, and say what would change the estimate. Raise risks early, when options are still cheap."
    ],
    "ja": [
      "## トレードオフで考える",
      "シニアエンジニアは「これが最良」とはあまり言わず、何を得て何を払うかを説明します。作るか買うか、モノリスかサービス分割か、一貫性か可用性か、速度か品質かは、チームの規模、納期、リスク、失敗のコストといった文脈で決まります。良い回答は、まず制約を述べ、現実的な2〜3の選択肢を比較し、1つに決めたうえで、見直す条件まで示します。",
      "## 設計ドキュメントと ADR",
      "短い設計ドキュメントは、作る前に考えることを促し、他の人が安いコストで欠陥を見つけられるようにします。問題、目標と非目標、検討した選択肢、提案する設計とそのリスクを書きます。Architecture Decision Record（ADR）はさらに小さく、背景、決定、その結果をコードの近くに保存します。数か月後に「なぜこうなっているか」を説明でき、理解されないまま決定が覆されるのを防ぎます。",
      "## 技術的負債、見積もり、リスク",
      "技術的負債は借金です。納期のために意図的に負うのは、記録して返済するなら問題ありませんが、意図せず生まれた負債は静かに膨らみます。見積もりは幅と確信度で示し、不確実な点が見えるまで作業を分割し、何が起きれば見積もりが変わるかを伝えます。リスクは選択肢がまだ安いうちに早めに共有します。"
    ]
  },
  "agile-process": {
    "en": [
      "## What agile actually asks for",
      "The Agile Manifesto values working software, customer collaboration and responding to change over rigid plans, and the point is short feedback loops. Scrum structures work into fixed-length sprints with planning, daily standups, a review and a retrospective. Kanban instead visualises a continuous flow on a board and limits work in progress, so bottlenecks become visible and stop new work from piling up.",
      "## Vertical slicing and definition of done",
      "A vertical slice delivers a thin but complete piece through every layer, for example a user can sign up with email only, rather than building the whole database, then the whole API, then the whole UI. Each slice can be demoed, tested and shipped, so risk is found early. A shared definition of done, such as reviewed, tested, deployed behind a flag and monitored, prevents work that is nearly finished from piling up.",
      "## Estimation and delivery in practice",
      "Story points express relative effort and uncertainty, not hours, and velocity is a planning aid rather than a performance score; using it to compare teams backfires. Ranges and splitting stories are more reliable than precise numbers. Metrics such as cycle time and deployment frequency show how fast value really flows."
    ],
    "ja": [
      "## アジャイルが本当に求めていること",
      "アジャイルソフトウェア開発宣言は、硬直した計画よりも、動くソフトウェア、顧客との協調、変化への対応を重視しており、要点は短いフィードバックループです。スクラムは作業を固定長のスプリントに区切り、プランニング、デイリースタンドアップ、レビュー、レトロスペクティブを行います。かんばんは連続したフローをボードで可視化して仕掛り作業（WIP）を制限するので、ボトルネックが見え、新しい作業が積み上がるのを防げます。",
      "## 垂直スライスと完了の定義",
      "垂直スライスは、全データベース、次に全 API、次に全 UI と層ごとに作るのではなく、たとえば「メールアドレスだけでユーザー登録できる」のように、全層を通る薄く完結した部分を届けます。各スライスはデモ、テスト、リリースが可能なので、リスクを早期に発見できます。レビュー済み、テスト済み、フラグ付きでデプロイ済み、監視済みといった共通の完了の定義があると、ほぼ完了の作業が溜まるのを防げます。",
      "## 実践での見積もりとデリバリー",
      "ストーリーポイントは時間ではなく相対的な工数と不確実性を表し、ベロシティは計画の補助であって成績ではありません。チーム間の比較に使うと逆効果です。精密な数字よりも、幅を持たせた見積もりとストーリーの分割の方が信頼できます。サイクルタイムやデプロイ頻度は、価値がどれだけ速く流れているかを示します。"
    ]
  }
}
