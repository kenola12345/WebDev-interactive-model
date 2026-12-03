export default {
  'sd-framework': {
    en: [
      "## Why a framework matters",
      "A system design question is deliberately vague, and interviewers are grading how you handle ambiguity, not whether you recall a particular architecture. A repeatable structure keeps you from diving into Kafka before you know whether the system is read-heavy or write-heavy. Spend the first five or so minutes on requirements, because every later decision depends on them.",
      "## Requirements and estimation",
      "Separate functional requirements (what the system does) from non-functional ones such as latency targets, availability, durability and consistency. Then do rough numbers: 10 million daily users with 10 requests each is about 100 million requests per day, roughly 1,200 per second on average and a few times that at peak. Estimate storage as items per day times bytes per item times retention. Round aggressively; the goal is to see whether one database is enough or you need sharding.",
      "## Iterating with explicit trade-offs",
      "Draw the simplest working path first, then find the bottleneck and fix it, for example adding a cache for hot reads or a queue for slow writes. For every choice name the alternative and why you rejected it: SQL versus NoSQL, push versus pull, strong versus eventual consistency. Close by revisiting failure modes, monitoring and what you would do with more time. Treating the interviewer as a collaborator, asking for direction on deep dives, scores well."
    ],
    ja: [
      "## フレームワークが重要な理由",
      "システム設計の質問は意図的に曖昧で、面接官が見ているのは特定のアーキテクチャを覚えているかではなく、曖昧さへの対処です。決まった型があれば、読み取り中心か書き込み中心かも分からないうちにKafkaの話へ飛び込むことを避けられます。最初の5分ほどは要件に使いましょう。以降の判断すべてが要件に依存するからです。",
      "## 要件と見積もり",
      "機能要件（システムが何をするか）と、レイテンシ目標、可用性、耐久性、一貫性などの非機能要件を分けます。次に概算をします。日次ユーザー1000万人が1人10リクエストなら1日1億リクエスト、平均で毎秒約1200、ピークはその数倍です。ストレージは「1日のアイテム数×1件のバイト数×保持期間」で見積もります。大胆に丸めて構いません。目的は、DB1台で足りるかシャーディングが必要かを見極めることです。",
      "## トレードオフを明示しながら反復する",
      "まず最も単純に動く経路を描き、次にボトルネックを見つけて対処します。たとえばホットな読み取りにキャッシュを、遅い書き込みにキューを追加します。選択ごとに代替案と却下理由を述べましょう。SQLとNoSQL、プッシュとプル、強い一貫性と結果整合性などです。最後に障害モード、監視、時間があればやることを振り返ります。面接官を協力者として扱い、深掘りの方向を尋ねる姿勢も評価されます。"
    ],
  },

  'scaling': {
    en: [
      "## Vertical versus horizontal in practice",
      "Vertical scaling is simple, with no code changes, but it hits hardware limits, costs more per unit at the high end and leaves a single point of failure. Horizontal scaling adds machines and offers near-linear capacity and redundancy, but it requires the application to tolerate being spread across instances. Many teams scale up first for speed and design for scale out when growth demands it.",
      "## What stateless really means",
      "A stateless service keeps no request-specific data in its own memory or disk between requests, so any instance can handle any request. Session state moves to Redis or a signed token such as a JWT, uploads go to object storage like S3, and background jobs go through a queue. The payoff is easy autoscaling, rolling deploys and instance replacement without logging anyone out. Local in-memory caches are fine if they are only an optimization.",
      "## The database is the usual bottleneck"
      ,
      "Adding app servers is easy, but they all share one database, so it saturates first. The typical ladder is query and index tuning, a cache in front of hot reads, read replicas, then partitioning or sharding. Each step adds complexity, so measure before moving up. Autoscaling should use a metric tied to load, such as CPU or queue depth, with cooldowns to prevent flapping, and you should assume any single instance can disappear at any time."
    ],
    ja: [
      "## 垂直と水平の実際",
      "垂直スケーリングはコード変更が不要で単純ですが、ハードウェアの上限があり、高性能帯では単価が上がり、単一障害点も残ります。水平スケーリングはマシンを追加することで、ほぼ線形の処理能力と冗長性が得られますが、アプリがインスタンスに分散されても動くことが前提です。多くのチームは、まず速さのために垂直に拡張し、成長に応じて水平を前提とした設計に移ります。",
      "## ステートレスの本当の意味",
      "ステートレスなサービスは、リクエスト間で固有のデータを自身のメモリやディスクに保持しないため、どのインスタンスでもどのリクエストを処理できます。セッション状態はRedisやJWTのような署名付きトークンへ、アップロードはS3のようなオブジェクトストレージへ、バックグラウンド処理はキューへ移します。見返りは、オートスケール、ローリングデプロイ、誰もログアウトさせずにインスタンスを入れ替えられることです。ローカルのメモリキャッシュは、単なる最適化であれば問題ありません。",
      "## ボトルネックは通常データベース",
      "アプリサーバーの追加は簡単ですが、すべてが1つのDBを共有するため、最初に飽和するのはDBです。典型的な段階は、クエリとインデックスの調整、ホットな読み取りの前段キャッシュ、リードレプリカ、パーティショニングやシャーディングの順です。各段階で複雑さが増すので、上に進む前に計測します。オートスケールはCPUやキューの深さなど負荷に結び付いた指標を使い、クールダウンでフラッピングを防ぎます。どのインスタンスもいつでも消える前提で設計します。"
    ],
  },

  'load-balancing': {
    en: [
      "## Layer 4 versus layer 7",
      "A layer 4 balancer routes TCP or UDP connections using IP and port, which is fast and protocol-agnostic. A layer 7 balancer understands HTTP, so it can route by path or header, terminate TLS, add headers, retry and do canary releases. The cost is more CPU and complexity. In practice an API gateway or reverse proxy such as NGINX, Envoy or an AWS ALB provides L7 features.",
      "## Algorithms and health checks",
      "Round robin is simple and works when requests are similar. Least connections or least response time adapts to uneven or long-lived requests such as WebSockets. Consistent hashing keeps the same key, such as a user or cache key, on the same backend, which matters for caches. Active health checks probe an endpoint, passive checks watch real errors, and either removes an instance from rotation; a good check verifies dependencies but not so deeply that a database blip takes out all servers.",
      "## Sticky sessions and CDNs"
      ,
      "Sticky sessions pin a user to one server, but they undermine even load distribution and lose state when that server dies, so externalize session state instead. The balancer itself must not be a single point of failure, so it runs redundantly, often with DNS or anycast in front. A CDN caches static assets at edge locations near users, with `Cache-Control` headers and content-hashed filenames controlling freshness. It reduces latency, origin bandwidth and exposure to traffic spikes and some DDoS attacks."
    ],
    ja: [
      "## レイヤー4とレイヤー7",
      "レイヤー4のロードバランサーは、IPとポートを基にTCPやUDPの接続を振り分けるため高速で、プロトコルに依存しません。レイヤー7はHTTPを理解するため、パスやヘッダーによるルーティング、TLS終端、ヘッダー追加、リトライ、カナリアリリースが可能です。代わりにCPU負荷と複雑さが増します。実際にはNGINX、Envoy、AWSのALBなどのAPIゲートウェイやリバースプロキシがL7の機能を提供します。",
      "## アルゴリズムとヘルスチェック",
      "ラウンドロビンは単純で、リクエストが似通っている場合に有効です。最小接続数や最小応答時間は、WebSocketのように不均一で長時間のリクエストに適応します。コンシステントハッシングは、ユーザーやキャッシュキーなど同じキーを同じバックエンドに保つため、キャッシュで重要です。アクティブヘルスチェックはエンドポイントを定期的に確認し、パッシブチェックは実際のエラーを監視します。どちらでも不良インスタンスはローテーションから外されます。良いチェックは依存先を確認しますが、DBの一瞬の不調で全サーバーが外れるほど深くはしません。",
      "## スティッキーセッションとCDN",
      "スティッキーセッションはユーザーを1台に固定しますが、負荷の均等分散を損ない、そのサーバーが落ちると状態も失われるため、セッション状態は外部化します。ロードバランサー自体も単一障害点にならないよう冗長化し、前段にDNSやエニーキャストを置くことが多いです。CDNは静的アセットをユーザーに近いエッジにキャッシュし、`Cache-Control` ヘッダーとコンテンツハッシュ付きファイル名で鮮度を制御します。レイテンシ、オリジンの帯域、トラフィックスパイクや一部のDDoSへの露出を減らせます。"
    ],
  },

  'db-scaling': {
    en: [
      "## Replication and its pitfalls",
      "In primary-replica replication all writes go to the primary and are shipped to replicas, which serve reads and act as failover candidates. Asynchronous replication is fast but replicas lag, so a user may write and then read stale data; route reads after a write to the primary, or track a log position. Synchronous replication avoids loss on failover but adds write latency and can block when a replica is down. Replication scales reads and availability, not write throughput.",
      "## Sharding choices",
      "Sharding splits data across independent databases so writes scale too. Hash sharding spreads load evenly but makes range scans hard, while range sharding supports scans but can create hotspots, such as all new rows going to the latest range. A celebrity user or a popular tenant can still overload one shard, so some systems split hot keys further. The shard key is hard to change later, so choose one that matches the dominant access pattern.",
      "## Consistent hashing and the cost of sharding"
      ,
      "With simple `hash(key) % N`, changing N remaps nearly every key and forces a massive data move. Consistent hashing places nodes and keys on a ring and assigns each key to the next node clockwise, so adding a node moves only about 1/N of keys; virtual nodes smooth out the distribution. Sharding makes cross-shard joins, transactions and global unique constraints hard, so exhaust indexing, caching and replicas before sharding. Mentioning resharding and rebalancing tooling shows depth in interviews."
    ],
    ja: [
      "## レプリケーションの落とし穴",
      "プライマリ・レプリカ構成では、すべての書き込みはプライマリに行き、レプリカへ転送されます。レプリカは読み取りを担当し、フェイルオーバーの候補にもなります。非同期レプリケーションは高速ですがレプリカが遅延するため、書き込み直後の読み取りで古いデータが返ることがあります。書き込み後の読み取りをプライマリに向けるか、ログ位置を追跡して対処します。同期レプリケーションはフェイルオーバー時の損失を防げますが、書き込みレイテンシが増え、レプリカ停止時にブロックされ得ます。レプリケーションで拡張できるのは読み取りと可用性で、書き込みスループットではありません。",
      "## シャーディングの選択",
      "シャーディングはデータを独立したデータベースに分割するため、書き込みもスケールできます。ハッシュ分割は負荷を均等に散らしますが範囲スキャンが困難です。範囲分割はスキャンに向く反面、新規行がすべて最新の範囲に集中するなどホットスポットが生じます。有名人ユーザーや人気テナントが1つのシャードを過負荷にすることもあり、ホットなキーをさらに分割するシステムもあります。シャードキーは後から変えにくいので、主要なアクセスパターンに合うものを選びます。",
      "## コンシステントハッシングとシャーディングのコスト",
      "単純な `hash(key) % N` では、Nが変わるとほぼ全キーの配置が変わり、大量のデータ移動が必要になります。コンシステントハッシングはノードとキーをリング上に置き、時計回りで次のノードにキーを割り当てるため、ノード追加で動くのは約1/Nのキーだけです。仮想ノードで分布を均します。シャーディングはシャードをまたぐJOIN、トランザクション、グローバルな一意制約を難しくするため、インデックス、キャッシュ、レプリカを使い尽くしてから行います。リシャーディングやリバランスの仕組みに触れると、面接で理解の深さを示せます。"
    ],
  },

  'rate-limiting': {
    en: [
      "## Choosing an algorithm",
      "A fixed window counter is the simplest but allows a double burst at the window boundary. A sliding window log is exact but stores a timestamp per request, while a sliding window counter approximates it cheaply. Token bucket refills tokens at a steady rate up to a capacity, so short bursts are allowed while the average is enforced; leaky bucket instead smooths output to a constant rate. Token bucket is the common default for APIs.",
      "## Doing it across many servers",
      "Local counters on each server are wrong behind a load balancer, so the state lives in a shared store such as Redis. A naive read then write races, so use atomic `INCR` with `EXPIRE`, or a Lua script that reads, refills and decrements the bucket in one step. Redis adds a network hop, so some designs allow slightly loose local limits synced periodically. Decide whether to fail open or fail closed if the limiter store is down; protecting availability usually favors failing open.",
      "## Responses and what to limit"
      ,
      "Return `429 Too Many Requests` with a `Retry-After` header, and often headers showing the limit and remaining quota, so well-behaved clients back off. Apply limits per API key or user for fairness, per IP for anonymous traffic, and tighter limits on expensive or sensitive endpoints such as login to blunt credential stuffing. Put coarse limits at the gateway or CDN edge and finer business limits in the service. Rate limiting does not replace authentication or DDoS protection, which is worth saying in an interview."
    ],
    ja: [
      "## アルゴリズムの選び方",
      "固定ウィンドウカウンターは最も単純ですが、ウィンドウの境界で2倍のバーストを許してしまいます。スライディングウィンドウログは正確ですがリクエストごとにタイムスタンプを保持し、スライディングウィンドウカウンターは低コストで近似します。トークンバケットは一定速度で容量までトークンを補充するため、短いバーストを許しつつ平均を制限できます。リーキーバケットは出力を一定速度に平滑化します。APIではトークンバケットが一般的な既定です。",
      "## 複数サーバーでの実現",
      "ロードバランサーの背後では各サーバーのローカルカウンターは不正確なので、状態はRedisのような共有ストアに置きます。単純な「読んでから書く」は競合するため、アトミックな `INCR` と `EXPIRE` か、読み取り・補充・減算を1ステップで行うLuaスクリプトを使います。Redisへのネットワーク往復が増えるため、ローカルで少し緩い上限を持ち定期的に同期する設計もあります。リミッターのストアが落ちたときにfail openかfail closedかを決めておきます。可用性を守る観点ではfail openが選ばれることが多いです。",
      "## レスポンスと制限の対象",
      "`Retry-After` ヘッダー付きの `429 Too Many Requests` を返し、上限や残り枠を示すヘッダーも付けると、行儀の良いクライアントは待機してくれます。制限は、公平性のためAPIキーやユーザー単位、匿名トラフィックにはIP単位で適用します。ログインなど高コストや機密性の高いエンドポイントはより厳しくし、クレデンシャルスタッフィングを抑えます。粗い制限はゲートウェイやCDNのエッジに、細かい業務上の制限はサービス内に置きます。レート制限は認証やDDoS対策の代わりにならない、という点も面接で述べると良いでしょう。"
    ],
  },

  'design-url-shortener': {
    en: [
      "## Requirements and scale",
      "Clarify the functions first: create a short link, redirect, optional custom alias and expiry, and maybe click analytics. A typical estimate is 100 million new URLs per month and a read to write ratio of about 100 to 1, which gives around 40 writes and 4,000 redirects per second on average. With 7 Base62 characters you get 62^7, about 3.5 trillion codes, which is plenty. Storage is small, since a record is a few hundred bytes, so the challenge is read latency and availability.",
      "## Generating unique codes",
      "A counter or ID generator encoded in Base62 guarantees uniqueness but makes codes sequential and guessable, which you can mitigate by shuffling bits. To avoid a single counter bottleneck, give each app server a range of IDs from a coordinator such as ZooKeeper, or use a Snowflake-style ID. Random codes or hashes truncated from the URL are unpredictable but need a uniqueness check and retry on collision. Hash-based dedup can also return the same code for the same URL, if you want that behavior.",
      "## Redirects, caching and scale"
      ,
      "The hot path is `GET /abc123`: look up the code in Redis, fall back to the database on a miss, and respond with a redirect. A 301 is permanent and cached by browsers, which reduces load but hides later clicks from analytics and prevents changing the target; a 302 keeps every click visible. The store is a simple key-value access pattern, so a wide-column or sharded database keyed by code scales well. Record clicks asynchronously through a queue, expire old entries with a TTL, and add abuse protection such as URL scanning and rate limits."
    ],
    ja: [
      "## 要件とスケール",
      "まず機能を確認します。短縮リンクの作成、リダイレクト、任意のカスタムエイリアスと有効期限、場合によってはクリック分析です。典型的な見積もりは、月1億件の新規URLと読み書き比100対1で、平均で書き込み毎秒約40、リダイレクト毎秒約4,000です。Base62で7文字なら62の7乗で約3.5兆通りあり十分です。1レコードは数百バイトでストレージは小さいため、課題は読み取りレイテンシと可用性になります。",
      "## 一意なコードの生成",
      "カウンターやID生成器の値をBase62でエンコードすれば一意性は保証されますが、コードが連番になり推測できるため、ビットのシャッフルで緩和します。単一カウンターのボトルネックを避けるため、ZooKeeperなどのコーディネーターから各アプリサーバーにIDの範囲を割り当てるか、Snowflake型のIDを使います。ランダムなコードやURLのハッシュを切り詰めたコードは予測しにくい反面、一意性の確認と衝突時の再試行が必要です。同じURLに同じコードを返したい場合は、ハッシュによる重複排除も使えます。",
      "## リダイレクト、キャッシュ、スケール",
      "ホットパスは `GET /abc123` です。Redisでコードを検索し、ミス時はDBにフォールバックし、リダイレクトで応答します。301は恒久的でブラウザにキャッシュされるため負荷は減りますが、以降のクリックが分析に見えなくなり、遷移先も変更できません。302ならすべてのクリックが見えます。ストアは単純なキーバリューのアクセスなので、コードをキーにしたワイドカラム型やシャーディングされたDBが適しています。クリックはキュー経由で非同期に記録し、古いエントリはTTLで失効させ、URLスキャンやレート制限などの悪用対策も加えます。"
    ],
  },
}
