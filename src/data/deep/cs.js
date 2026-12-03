export default {
  "big-o": {
    "en": [
      "## What Big O does and does not say",
      "Big O gives an upper bound on how an algorithm's cost grows as input size n grows, ignoring constant factors. An O(n) loop with a heavy body can still lose to an O(n log n) one on small inputs, because Big O describes the trend at scale, not wall-clock time. Strictly, Big O is an upper bound, Omega a lower bound and Theta a tight bound, though interviews usually use O loosely for the worst case.",
      "## Reading complexity from code",
      "A single loop over n items is O(n); nested loops over the same input are O(n²); halving the problem each step, as binary search does, is O(log n); and divide-and-conquer with linear merging gives O(n log n). Sequential steps add and the larger term wins, while nested steps multiply. Watch hidden costs: `arr.includes(x)` inside a loop makes it O(n²), and string concatenation or `shift()` on arrays can be O(n) per call.",
      "## Space, amortised cost and practical limits",
      "Space complexity counts extra memory, including the recursion call stack. A dynamic array doubles capacity when full, so an individual append is occasionally O(n), but the average over many appends is O(1), which is what amortised means."
    ],
    "ja": [
      "## Big O が表すこと・表さないこと",
      "Big O は、入力サイズ n が増えたときのアルゴリズムのコストの増え方の上限を、定数倍を無視して表します。本体が重い O(n) のループが、小さな入力では O(n log n) に負けることもあります。Big O は実時間ではなく、規模が大きいときの傾向を示すからです。厳密には Big O が上界、Omega が下界、Theta が厳密な評価ですが、面接では O を最悪ケースの意味でゆるく使うのが普通です。",
      "## コードから計算量を読み取る",
      "n 個の要素への単一ループは O(n)、同じ入力に対する二重ループは O(n²)、二分探索のように毎回問題を半分にするなら O(log n)、線形時間でマージする分割統治なら O(n log n) です。順に実行する処理は足し算で大きい項が支配し、入れ子の処理は掛け算になります。隠れたコストにも注意しましょう。ループ内の `arr.includes(x)` は全体を O(n²) にし、文字列の連結や配列の `shift()` も呼び出しごとに O(n) になり得ます。",
      "## 空間計算量、償却コスト、実用上の目安",
      "空間計算量は、再帰の呼び出しスタックも含めた追加メモリを数えます。動的配列は満杯になると容量を倍にするため、個々の追加はときどき O(n) ですが、多数回の追加の平均は O(1) になります。これが償却（amortised）の意味です。"
    ]
  },
  "data-structures": {
    "en": [
      "## How each structure is built",
      "An array stores elements contiguously, so index access is a single address calculation and iteration is cache-friendly, but inserting in the middle shifts everything after it. A linked list chains nodes by pointers, which allows O(1) insertion given a node but makes random access O(n) and is usually slower in practice due to poor cache locality. A hash map hashes the key to a bucket; collisions are handled by chaining or probing, and resizing keeps buckets short.",
      "## Trees, heaps and graphs",
      "A binary search tree keeps keys ordered so lookup, insertion and deletion are O(log n) only when the tree is balanced; an unbalanced one degrades to a list, which is why AVL and red-black trees (and database B-trees) rebalance. A binary heap, usually stored in an array, keeps the smallest or largest element at the root, giving O(log n) push and pop and O(1) peek, which makes it the standard backing for priority queues.",
      "## Choosing and common pitfalls",
      "Start from the operations you need most: lookup by key, ordered iteration, min/max or uniqueness checks. In JavaScript, `Map` and `Set` are hash-based, and the BFS snippet above uses `shift()` which is O(n) on arrays, so a real queue should use an index pointer or linked structure. Be ready to explain the trade-offs aloud."
    ],
    "ja": [
      "## 各データ構造の仕組み",
      "配列は要素を連続して格納するため、添字アクセスはアドレス計算1回で済み、走査もキャッシュに優しいですが、途中への挿入は後続要素をずらす必要があります。連結リストはポインタでノードをつなぎ、ノードが分かっていれば O(1) で挿入できますが、ランダムアクセスは O(n) で、キャッシュ局所性が悪く実際には遅くなりがちです。ハッシュマップはキーをハッシュしてバケットに入れ、衝突はチェイン法や開番地法で処理し、リサイズでバケットを短く保ちます。",
      "## 木、ヒープ、グラフ",
      "二分探索木はキーを順序付きで保持し、探索・挿入・削除は木が平衡しているときだけ O(log n) になります。偏った木はリストのように退化するため、AVL 木や赤黒木（およびデータベースの B 木）は再平衡を行います。二分ヒープは通常配列で表現され、最小または最大の要素を根に保ち、push と pop が O(log n)、peek が O(1) なので優先度付きキューの標準的な実装です。",
      "## 選び方とよくある落とし穴",
      "最もよく使う操作から考えます。キーによる検索、順序付きの走査、最小/最大の取得、重複チェックなどです。JavaScript の `Map` と `Set` はハッシュベースです。上のBFSの例で使っている `shift()` は配列では O(n) なので、実用的なキューには添字ポインタや連結構造を使います。トレードオフを声に出して説明できるようにしておきましょう。"
    ]
  },
  "sorting-search": {
    "en": [
      "## Why n log n is the barrier",
      "Any comparison-based sort must distinguish between n! possible orderings, and each comparison yields only one bit of information, so it needs at least log₂(n!) comparisons, which is Θ(n log n). To beat that you must avoid comparisons: counting sort and radix sort work in roughly linear time for bounded integer keys. Insertion sort is O(n²) in general yet close to O(n) for nearly sorted data and is fast for tiny arrays.",
      "## Merge sort, quicksort and stability",
      "Merge sort splits the array, sorts halves and merges them in linear time, guaranteeing O(n log n) and stability at the cost of O(n) auxiliary space. Quicksort partitions around a pivot and recurses, usually in place with excellent cache behaviour; random or median-of-three pivots avoid the O(n²) worst case that sorted input causes with a naive first-element pivot.",
      "## Binary search and practical advice",
      "Binary search compares to the middle and discards half the range, so it needs sorted data and runs in O(log n). The classic bugs are off-by-one boundaries and mid computed as `(lo + hi) / 2`, which can overflow in fixed-width integer languages; use `lo + (hi - lo) / 2`. The idea extends to searching on the answer, such as finding the minimum speed that meets a deadline."
    ],
    "ja": [
      "## n log n が壁になる理由",
      "比較ベースのソートは n! 通りの並びを区別する必要があり、1回の比較で得られる情報は1ビットだけなので、少なくとも log₂(n!) 回、つまり Θ(n log n) 回の比較が必要です。これを超えるには比較を避けるしかなく、範囲が限られた整数キーには計数ソートや基数ソートがほぼ線形時間で動作します。挿入ソートは一般には O(n²) ですが、ほぼ整列済みのデータでは O(n) に近く、ごく小さな配列では高速です。",
      "## マージソート、クイックソート、安定性",
      "マージソートは配列を分割し、各半分をソートして線形時間でマージするため、O(n log n) と安定性を保証しますが、O(n) の補助領域が必要です。クイックソートはピボットで分割して再帰し、通常はインプレースでキャッシュ効率に優れます。先頭要素を単純にピボットにすると整列済みの入力で O(n²) になるため、ランダムや3値の中央値でピボットを選んで避けます。",
      "## 二分探索と実践上の助言",
      "二分探索は中央と比較して範囲の半分を捨てるので、整列済みデータが必要で、O(log n) で動きます。典型的なバグは境界の1ずれと、固定長整数の言語でオーバーフローし得る `(lo + hi) / 2` で、`lo + (hi - lo) / 2` と書きます。この考え方は「答えに対する二分探索」にも広がり、たとえば期限を満たす最小の速度を求める問題に使えます。"
    ]
  },
  "recursion-dp": {
    "en": [
      "## Recursion and the call stack",
      "A recursive function solves a problem by calling itself on a smaller input, and it needs a base case that stops the descent. Each call adds a stack frame, so very deep recursion throws a stack overflow, since JavaScript engines have limited stack depth and do not reliably optimise tail calls. Any recursion can be rewritten with an explicit stack or loop, which is a common follow-up question.",
      "## From recursion to dynamic programming",
      "Naive `fib(n)` recomputes the same values exponentially many times, O(2ⁿ). Memoisation stores each result by its arguments so every state is computed once, giving O(n). Bottom-up tabulation fills a table from the base cases upward, avoids recursion depth and often allows space optimisation, such as keeping only the last two Fibonacci values.",
      "## Patterns and how to practise",
      "Most interview problems reduce to a handful of patterns: two pointers and sliding window for arrays and strings, binary search on the answer, BFS/DFS for graphs and grids, backtracking for combinations and permutations, and greedy when a local choice is provably safe. Greedy differs from DP in that it never reconsiders a choice, so prove or test it with counterexamples."
    ],
    "ja": [
      "## 再帰とコールスタック",
      "再帰関数は、より小さな入力で自分自身を呼ぶことで問題を解きます。降下を止める基底ケースが必要です。呼び出しごとにスタックフレームが積まれるため、非常に深い再帰ではスタックオーバーフローが起きます。JavaScript エンジンのスタック深度には限りがあり、末尾呼び出しの最適化も当てにできません。あらゆる再帰は明示的なスタックやループに書き換えられ、これはよくある追加質問です。",
      "## 再帰から動的計画法へ",
      "素朴な `fib(n)` は同じ値を指数的に何度も再計算し、O(2ⁿ) になります。メモ化は引数をキーに結果を保存して各状態を1回だけ計算するので O(n) になります。ボトムアップのテーブル法は基底ケースから表を埋めていくので再帰の深さの問題がなく、フィボナッチなら直近2つの値だけ保持するといった空間の最適化もしやすくなります。",
      "## パターンと練習方法",
      "面接問題の多くは少数のパターンに帰着します。配列や文字列にはツーポインタとスライディングウィンドウ、答えに対する二分探索、グラフやグリッドには BFS/DFS、組み合わせや順列にはバックトラッキング、局所的な選択が安全だと証明できるときは貪欲法です。貪欲法は選択を後で見直さない点が DP と違うので、証明するか反例でテストします。"
    ]
  },
  "os-processes": {
    "en": [
      "## Processes, threads and scheduling",
      "A process is a running program with its own virtual address space, file descriptor table and resources, so one process cannot read another's memory. Threads within a process share that memory and descriptors but each has its own stack and registers. This makes threads cheap to create and communication easy, and it makes data races possible: two threads updating the same counter need a mutex or atomic operation.",
      "## Virtual memory",
      "Each process sees a private contiguous address space, which the CPU's memory management unit maps to physical frames through page tables. This provides isolation, lets memory be allocated lazily, and allows pages that are not currently needed to be moved to disk (swap). Touching a page that is not resident causes a page fault the OS must resolve, and heavy swapping, called thrashing, makes a system crawl.",
      "## Why it matters for web servers",
      "A thread-per-connection server hits memory and scheduling limits with many idle connections. Event-driven designs, such as Node.js with libuv, use an OS facility like epoll or kqueue so a single thread waits on thousands of sockets and is woken only when one is ready. CPU-heavy work still blocks that thread, hence worker threads or separate processes. Deadlock, which requires circular waiting on locks, is another classic interview topic."
    ],
    "ja": [
      "## プロセス、スレッド、スケジューリング",
      "プロセスは、独自の仮想アドレス空間、ファイルディスクリプタテーブル、リソースを持つ実行中のプログラムで、あるプロセスは別のプロセスのメモリを読めません。同じプロセス内のスレッドはメモリとディスクリプタを共有しますが、スタックとレジスタはそれぞれ持ちます。そのためスレッドは生成が安価で通信も容易ですが、データ競合が起こり得ます。同じカウンタを2つのスレッドが更新するなら、ミューテックスやアトミック操作が必要です。",
      "## 仮想メモリ",
      "各プロセスは自分専用の連続したアドレス空間を見ており、CPU のメモリ管理ユニットがページテーブルを通じて物理フレームに対応付けます。これにより分離が実現し、メモリの遅延割り当てが可能になり、当面不要なページをディスク（スワップ）に退避できます。常駐していないページにアクセスするとページフォルトが起き、OS が解決します。スワップが多発するスラッシングが起きると、システムは極端に遅くなります。",
      "## Web サーバーにとっての意味",
      "接続ごとにスレッドを使うサーバーは、アイドル接続が多いとメモリとスケジューリングの限界に達します。libuv を使う Node.js のようなイベント駆動型の設計は、epoll や kqueue などの OS 機能を使い、1つのスレッドが何千ものソケットを待ち、準備ができたものだけで起こされます。CPU を使う重い処理はそのスレッドをブロックしてしまうため、ワーカースレッドや別プロセスを使います。ロックの循環待ちで起こるデッドロックも、面接の定番トピックです。"
    ]
  },
  "networking": {
    "en": [
      "## Layers and what a request really does",
      "A web request crosses several layers: HTTP in the application layer, TCP or UDP in the transport layer, IP for routing across networks, and a link layer such as Ethernet or Wi-Fi. Each layer wraps the data of the one above in its own header. Ports identify the application on a host, and NAT lets many private devices share one public address by rewriting addresses and ports.",
      "## TCP versus UDP and QUIC",
      "TCP provides a reliable, ordered byte stream using sequence numbers, acknowledgements, retransmission, flow control and congestion control. Its drawback is head-of-line blocking: one lost packet stalls everything behind it. UDP just sends datagrams with no guarantees, so applications that prefer fresh data over complete data, such as calls and games, use it.",
      "## HTTP evolution and realtime options",
      "HTTP/1.1 allows keep-alive but handles one request at a time per connection; HTTP/2 multiplexes many streams over one connection with header compression; HTTP/3 moves that onto QUIC. TLS 1.3 completes its handshake in one round trip. For realtime features, WebSockets give a full-duplex channel after an HTTP upgrade, while Server-Sent Events are a simpler one-way push over plain HTTP with automatic reconnect."
    ],
    "ja": [
      "## レイヤーとリクエストの実際の流れ",
      "Web リクエストは複数の層を通ります。アプリケーション層の HTTP、トランスポート層の TCP または UDP、ネットワーク間のルーティングを担う IP、Ethernet や Wi-Fi などのリンク層です。各層は上位層のデータを自分のヘッダーで包みます。ポートはホスト上のアプリケーションを識別し、NAT はアドレスとポートを書き換えることで、多数のプライベート端末が1つのグローバルアドレスを共有できるようにします。",
      "## TCP と UDP、そして QUIC",
      "TCP は、シーケンス番号、確認応答、再送、フロー制御、輻輳制御により、信頼性があり順序の保たれたバイトストリームを提供します。欠点はヘッドオブラインブロッキングで、1つのパケットが失われると後続がすべて待たされます。UDP は保証なしでデータグラムを送るだけなので、通話やゲームのように完全さより新しさを重視するアプリケーションが使います。",
      "## HTTP の進化とリアルタイム通信",
      "HTTP/1.1 は keep-alive を使えますが、接続ごとに一度に1つのリクエストしか処理できません。HTTP/2 は1つの接続上で多数のストリームを多重化しヘッダーを圧縮し、HTTP/3 はそれを QUIC 上に移します。TLS 1.3 はハンドシェイクを1往復で完了します。リアルタイム機能には、HTTP アップグレード後に全二重の通信路を提供する WebSocket と、通常の HTTP 上で自動再接続付きの単方向プッシュを行うより単純な Server-Sent Events があります。"
    ]
  },
  "compilers-paradigms": {
    "en": [
      "## From source text to execution",
      "A compiler or interpreter front end first lexes the source into tokens, then parses the tokens into an abstract syntax tree (AST) that captures structure and drops syntax details such as parentheses. Later stages analyse the tree, for example resolving scopes and checking types, and then generate bytecode or machine code. `1 + 2 * 3` becomes a tree where `*` sits below `+`, which is how precedence is encoded.",
      "## ASTs in the web toolchain",
      "Babel, TypeScript, ESLint, Prettier, SWC and bundlers all parse code into ASTs. A transpiler rewrites the tree to downlevel syntax, ESLint walks it to enforce rules, and codemods transform it to automate large refactors. Bundlers build a module graph from `import` statements, which enables tree-shaking: removing exports nothing uses, which depends on the static structure of ES modules.",
      "## Paradigms",
      "Imperative code describes steps that change state; object-oriented code organises state and behaviour into objects; functional code favours pure functions, immutability and composition, which makes behaviour easier to test and reason about; declarative code, like SQL, HTML or React JSX, states what you want. Real languages mix them, and a good interview answer shows when each style fits rather than declaring one superior."
    ],
    "ja": [
      "## ソースコードから実行まで",
      "コンパイラやインタプリタのフロントエンドは、まずソースを字句解析してトークンにし、次にトークンを構文解析して抽象構文木（AST）にします。AST は構造を表し、括弧のような構文上の細部は落とします。後続の段階で木を解析し、スコープの解決や型チェックを行い、バイトコードやマシンコードを生成します。`1 + 2 * 3` は `*` が `+` の下にある木になり、これが演算子の優先順位の表現方法です。",
      "## Web ツールチェーンでの AST",
      "Babel、TypeScript、ESLint、Prettier、SWC、バンドラーはすべてコードを AST にパースします。トランスパイラは木を書き換えて古い構文に変換し、ESLint は木をたどってルールを検査し、codemod は木を変換して大規模なリファクタリングを自動化します。バンドラーは `import` 文からモジュールグラフを作り、ES モジュールの静的な構造を利用して、使われていないエクスポートを取り除くツリーシェイキングを行います。",
      "## パラダイム",
      "命令型は状態を変える手順を記述し、オブジェクト指向は状態と振る舞いをオブジェクトにまとめ、関数型は純粋関数、不変性、合成を重視してテストや推論をしやすくし、宣言型は SQL、HTML、React の JSX のように「何が欲しいか」を記述します。実際の言語はこれらを混ぜており、良い面接回答は、どれかが優れていると断じるのではなく、それぞれがどんな場面に合うかを示します。"
    ]
  }
}
