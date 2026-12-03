export default {
  'sql-joins': {
    en: [
      "## How a query is really evaluated",
      "SQL is declarative: you describe the result, and the planner picks the algorithm (nested loop, hash join, merge join). Logically, though, a query is processed in a fixed order: FROM and JOIN, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT. That explains why you cannot use a SELECT alias in WHERE, and why HAVING filters groups after aggregation while WHERE filters rows before it.",
      "A join combines rows by a predicate, usually `ON a.id = b.a_id`. Without a predicate you get a cross join, a Cartesian product of every row pair, which is an easy way to produce millions of rows by accident.",
      "## Joins, NULLs and common pitfalls",
      "INNER JOIN keeps matching pairs only; LEFT JOIN keeps every left row and fills missing right columns with NULL. A frequent bug is putting a filter on the right table in WHERE (`WHERE o.status = 'paid'`), which discards the NULL rows and silently turns the LEFT JOIN into an INNER JOIN; put that condition in the ON clause instead. `COUNT(*)` counts rows including the NULL-extended one, whereas `COUNT(o.id)` skips NULLs.",
      "Joining a one-to-many relation multiplies rows, so summing a parent column after joining children double counts. Aggregate in a subquery first. Other tools worth naming in interviews are `EXISTS` for existence checks, `UNION ALL` versus `UNION` (dedup cost), and window functions like `ROW_NUMBER() OVER (PARTITION BY ...)` for top-N per group.",
    ],
    ja: [
      "## クエリが実際にどう評価されるか",
      "SQLは宣言的で、結果を記述するとプランナーがアルゴリズム（ネステッドループ、ハッシュ結合、マージ結合）を選びます。ただし論理的な処理順は固定で、FROMとJOIN、WHERE、GROUP BY、HAVING、SELECT、ORDER BY、LIMITの順です。このため、WHEREでSELECTのエイリアスを使えず、HAVINGは集計後にグループを絞り込み、WHEREは集計前に行を絞り込む理由がわかります。",
      "結合は、通常`ON a.id = b.a_id`のような条件で行を組み合わせます。条件がなければクロス結合となり、全行の組み合わせ（直積）が作られるため、うっかり数百万行を生成してしまうことがあります。",
      "## 結合・NULL・よくある落とし穴",
      "INNER JOINは一致する組だけを残し、LEFT JOINは左の全行を残して、右側の列がなければNULLで埋めます。よくあるバグは、右テーブルの条件をWHEREに書く（`WHERE o.status = 'paid'`）ことです。NULLの行が除外されてLEFT JOINが暗黙にINNER JOINになるため、その条件はON句に書きます。`COUNT(*)`はNULL補完された行も数え、`COUNT(o.id)`はNULLを数えません。",
      "1対多の関係を結合すると行が増えるため、子テーブルを結合した後に親の列をSUMすると二重計上になります。先にサブクエリで集計しましょう。面接で挙げたい他の道具は、存在確認の`EXISTS`、`UNION ALL`と`UNION`（重複排除のコスト）、グループごとの上位N件を取る`ROW_NUMBER() OVER (PARTITION BY ...)`などのウィンドウ関数です。",
    ],
  },

  'normalization': {
    en: [
      "## What the normal forms really say",
      "Normalisation removes redundancy so each fact is stored once, preventing update, insert and delete anomalies. 1NF: each column holds one atomic value, with no repeating groups such as a comma-separated list of tags. 2NF: every non-key column depends on the whole key, which matters for composite keys. 3NF: non-key columns depend only on the key, not on each other, so `zip` and `city` belong in a separate table if city is determined by zip.",
      "The memorable phrase is that every attribute depends on the key, the whole key and nothing but the key. BCNF is a slightly stricter variant that interviewers sometimes ask about.",
      "## Modelling relationships and deliberate denormalisation",
      "One-to-many is a foreign key on the many side. Many-to-many needs a join table, for example `enrollments(student_id, course_id)` with a composite primary key and often extra columns such as the enrolment date. Let the database enforce integrity with `NOT NULL`, `UNIQUE`, `CHECK` and `FOREIGN KEY ... ON DELETE`, because application-level checks can be bypassed by another service or a race condition.",
      "Denormalisation trades write complexity for read speed: storing `order_total`, a counter column, or a copy of the product name at purchase time. The last one is often correct, because the order should keep the price paid even if the product changes. Do it only for measured hot paths, and define how the copy stays consistent: triggers, a transaction, or an event handler. Materialised views are a cleaner option when slight staleness is acceptable.",
    ],
    ja: [
      "## 正規形が実際に述べていること",
      "正規化は冗長性を取り除いて各事実を1か所にだけ保存し、更新・挿入・削除の異常を防ぎます。第1正規形は、各列が原子的な値を持ち、タグのカンマ区切りのような繰り返しグループがないこと。第2正規形は、キーでない列がキー全体に依存することで、複合キーのときに重要です。第3正規形は、キーでない列がキーだけに依存し、互いには依存しないことです。市区町村が郵便番号で決まるなら、その2つは別テーブルにします。",
      "覚えやすい言い回しは、すべての属性はキーに、キー全体に、キーだけに依存する、です。ボイス・コッド正規形（BCNF）はやや厳しい変種で、面接官が質問することがあります。",
      "## リレーションの設計と意図的な非正規化",
      "1対多は多側に外部キーを置きます。多対多には結合テーブルが必要で、例えば`enrollments(student_id, course_id)`に複合主キーを付け、履修日などの追加列を持たせることもよくあります。整合性は`NOT NULL`、`UNIQUE`、`CHECK`、`FOREIGN KEY ... ON DELETE`でデータベースに強制させましょう。アプリ側のチェックは、別サービスや競合状態で回避されるからです。",
      "非正規化は、書き込みの複雑さと引き換えに読み取り速度を得るものです。`order_total`や集計用のカウンタ列、購入時の商品名のコピーなどが例です。最後の例は多くの場合正しい設計で、商品が変更されても注文には支払った価格が残るべきだからです。計測で確認したホットパスに限って行い、コピーの整合性をトリガー、トランザクション、イベントハンドラのどれで保つかを決めます。多少の古さが許容できるなら、マテリアライズドビューがより整理された選択肢です。",
    ],
  },

  'indexes': {
    en: [
      "## How a B-tree index helps",
      "A B-tree keeps keys sorted in a balanced tree, so an equality or range lookup touches a handful of pages (typically 3-4 levels, even for millions of rows) instead of scanning the table. Because the keys are sorted, the same index also serves `ORDER BY` without a separate sort, and a range such as `created_at > $1`. A covering index that includes every selected column (`INCLUDE` in Postgres) enables an index-only scan, avoiding table lookups.",
      "In a composite index `(a, b)`, entries are sorted by a and then b. That is why it helps `WHERE a = 1 AND b > 5` and `WHERE a = 1`, but a filter on `b` alone cannot seek into it.",
      "## Reading plans and avoiding traps",
      "`EXPLAIN` shows the planned strategy and `EXPLAIN ANALYZE` executes the query and reports real timings and row counts. Look for Seq Scan on a large table, big gaps between estimated and actual rows (stale statistics, so run `ANALYZE`), and expensive Sort nodes. For tiny tables or queries returning a large fraction of rows, a sequential scan is correctly chosen, so an unused index is not always a bug.",
      "Common traps: wrapping the column in a function (`WHERE lower(email) = ...`) defeats a plain index unless you create an expression index; a leading wildcard `LIKE '%abc'` cannot use a B-tree; implicit type casts can disable the index; and a low-selectivity column rarely helps unless used as a partial index (`WHERE status = 'pending'`). Each index costs disk and slows writes, so remove unused ones, found via `pg_stat_user_indexes`.",
    ],
    ja: [
      "## B-treeインデックスの効き方",
      "B-treeはキーをソートして平衡木に保持するため、等価検索や範囲検索はテーブル全体の走査ではなく、数ページ（数百万行でも通常3〜4階層）に触れるだけで済みます。キーがソートされているので、同じインデックスが別途のソートなしで`ORDER BY`にも使え、`created_at > $1`のような範囲条件にも使えます。選択する全列を含むカバリングインデックス（Postgresでは`INCLUDE`）なら、テーブル参照を省くインデックスオンリースキャンが可能です。",
      "複合インデックス`(a, b)`は、aで並べてからbで並べたものです。そのため`WHERE a = 1 AND b > 5`や`WHERE a = 1`には効きますが、`b`だけの条件では、そのインデックスで探索を始められません。",
      "## 実行計画の読み方と落とし穴",
      "`EXPLAIN`は計画された方式を示し、`EXPLAIN ANALYZE`はクエリを実行して実際の時間と行数を報告します。大きなテーブルへのSeq Scan、推定と実際の行数の大きな乖離（統計が古いので`ANALYZE`を実行）、コストの高いSortノードに注目します。小さなテーブルや大部分の行を返すクエリではシーケンシャルスキャンが正しく選ばれるため、インデックスが使われないことが常にバグとは限りません。",
      "よくある罠は次のとおりです。列を関数で包む（`WHERE lower(email) = ...`）と、式インデックスを作らない限り通常のインデックスが効きません。先頭がワイルドカードの`LIKE '%abc'`はB-treeを使えません。暗黙の型変換でインデックスが無効になることもあります。選択性の低い列は、部分インデックス（`WHERE status = 'pending'`）にしない限りほとんど役に立ちません。インデックスはそれぞれディスクを消費して書き込みを遅くするので、`pg_stat_user_indexes`で使われていないものを探して削除しましょう。",
    ],
  },

  'transactions-acid': {
    en: [
      "## ACID and how it is implemented",
      "Atomicity means a transaction either fully commits or leaves no trace, and Postgres achieves it with MVCC: updates create new row versions and a rollback simply leaves them invisible. Durability comes from the write-ahead log, which is flushed to disk before COMMIT returns, so a crash can be replayed. Consistency means constraints and invariants hold at commit; it is partly the database's job (constraints) and partly the application's.",
      "Isolation is the subtle one. Under MVCC, readers do not block writers because each statement or transaction sees a snapshot, which is why Postgres performs well under mixed load.",
      "## Isolation levels and lost updates",
      "SQL defines four levels by which anomalies they permit. Read Committed, the Postgres default, takes a new snapshot per statement, so the same row can differ between two reads (non-repeatable read). Repeatable Read in Postgres uses one snapshot for the transaction and prevents phantoms too, but can fail with serialization errors. Serializable detects dangerous dependency patterns and aborts one transaction, so your code must be ready to retry.",
      "The classic bug is read-modify-write: two requests both read balance 100, both write 100 minus 30. Remedies: an atomic statement (`UPDATE ... SET balance = balance - 30 WHERE balance >= 30`, then check the affected row count), `SELECT ... FOR UPDATE` to lock the row, or optimistic locking with a `version` column. Keep transactions short, because long ones hold locks and bloat the table, and acquire locks in a consistent order to avoid deadlocks.",
    ],
    ja: [
      "## ACIDとその実現方法",
      "原子性は、トランザクションが完全にコミットされるか、痕跡を残さないかのどちらかであることです。PostgresはMVCCで実現し、更新は新しい行バージョンを作り、ロールバックはそれを見えないままにするだけです。永続性はWAL（先行書き込みログ）によるもので、COMMITが返る前にディスクへフラッシュされるため、クラッシュしても再生できます。一貫性は、コミット時に制約や不変条件が保たれることで、一部はデータベース（制約）、一部はアプリケーションの責任です。",
      "分離性は最も微妙です。MVCCでは各文またはトランザクションがスナップショットを見るため、読み取りが書き込みをブロックしません。Postgresが混在した負荷でも高い性能を出せる理由です。",
      "## 分離レベルとロストアップデート",
      "SQLは許容する異常によって4つのレベルを定義しています。Postgresのデフォルトであるread committedは文ごとに新しいスナップショットを取るため、同じ行が2回の読み取りで異なる値になり得ます（ノンリピータブルリード）。PostgresのRepeatable Readはトランザクション全体で1つのスナップショットを使い、ファントムも防ぎますが、直列化エラーで失敗することがあります。Serializableは危険な依存パターンを検出して一方のトランザクションを中止するため、コード側でリトライできるようにしておく必要があります。",
      "典型的なバグは読み取り・変更・書き込みです。2つのリクエストが両方とも残高100を読み、どちらも100から30を引いた値を書きます。対策は、アトミックな文（`UPDATE ... SET balance = balance - 30 WHERE balance >= 30`を実行して、更新行数を確認する）、行をロックする`SELECT ... FOR UPDATE`、`version`列による楽観ロックです。長いトランザクションはロックを保持してテーブルを膨張させるため短く保ち、デッドロックを避けるために常に同じ順序でロックを取得しましょう。",
    ],
  },

  'orm-n-plus-1': {
    en: [
      "## Why N+1 happens",
      "ORMs expose relations as properties, and lazy loading fetches them on first access. Looping over 100 users and reading `user.posts` runs one query for the users and then 100 more, one per user. Each query is fast, so in development with 5 rows nothing seems wrong, but in production the round trips add up: 100 queries at 2ms of network latency each is 200ms before any work is done.",
      "It also appears in GraphQL resolvers and in serializers that touch relations. The signature is a log full of the same SELECT with a different id.",
      "## Detecting and fixing it",
      "Detect it by enabling query logging in development, using the ORM's debug mode, counting queries in tests (some frameworks provide assertions), or checking APM traces for repeated spans. The fixes depend on the situation: eager load with a JOIN, or with a second batched query `WHERE user_id IN (...)` (Prisma `include` and Rails `includes` use the latter style), or DataLoader to coalesce lookups within one tick.",
      "Eager loading has its own pitfalls. Joining several one-to-many relations multiplies rows (a Cartesian blow-up), so separate queries can be cheaper; loading whole entities when you need two columns wastes memory, so select only needed fields. For reports and complex aggregates, drop to raw SQL or a query builder rather than fighting the ORM. In interviews, say you keep the ORM for productivity but always check the generated SQL on hot paths.",
    ],
    ja: [
      "## N+1が起きる理由",
      "ORMはリレーションをプロパティとして公開し、遅延ロードは最初のアクセス時に取得します。100人のユーザーをループして`user.posts`を読むと、ユーザー取得で1回、さらにユーザーごとに1回で計100回のクエリが走ります。各クエリは高速なので、開発環境で5行しかなければ問題に見えませんが、本番では往復が積み重なります。ネットワークレイテンシ2msのクエリ100回なら、処理を始める前に200msかかります。",
      "GraphQLのリゾルバや、リレーションに触れるシリアライザでも発生します。見分け方は、IDだけ違う同じSELECTがログに大量に並ぶことです。",
      "## 検出と修正",
      "検出には、開発環境でのクエリログの有効化、ORMのデバッグモード、テストでのクエリ数のカウント（アサーションを提供するフレームワークもあります）、APMトレースで繰り返されるスパンの確認があります。修正は状況に応じて、JOINでのイーガーロード、`WHERE user_id IN (...)`というバッチ化した2回目のクエリ（Prismaの`include`やRailsの`includes`はこの方式）、同一ティック内のルックアップをまとめるDataLoaderです。",
      "イーガーロードにも落とし穴があります。複数の1対多を結合すると行が掛け算で増える（直積の爆発）ため、別々のクエリの方が安いことがあります。2列しか要らないのにエンティティ全体を読むとメモリが無駄になるため、必要なフィールドだけを選択します。レポートや複雑な集計では、ORMと格闘せず生のSQLやクエリビルダーに切り替えます。面接では、生産性のためにORMを使いつつ、ホットパスでは必ず生成されるSQLを確認すると答えましょう。",
    ],
  },

  'redis-caching': {
    en: [
      "## What Redis is and the main patterns",
      "Redis keeps data in memory with optional persistence (RDB snapshots, AOF log) and processes commands on a single thread, so each command is atomic and very fast, typically sub-millisecond. Beyond plain strings it offers hashes, lists, sets, sorted sets (leaderboards, rate limiters), streams and pub/sub, plus `INCR` and `SET key val NX EX 30`, which make counters and simple distributed locks possible.",
      "In cache-aside, the app reads the cache, loads from the database on a miss and writes the value back with a TTL. Write-through updates cache and database together; write-back (write-behind) updates the cache first and flushes later, which is fast but risks data loss on failure.",
      "## Invalidation, stampedes and eviction",
      "Stale data is the central risk. Options: a short TTL, deleting or updating the key after a write (delete is usually safer than update because it avoids races), or versioned keys such as `user:42:v7`. Even then, a race can re-populate the cache with an old value, so cache only data that tolerates brief inconsistency.",
      "A stampede (thundering herd) occurs when a hot key expires and hundreds of requests hit the database at once. Mitigate with a per-key lock so one request recomputes, serving stale data while refreshing, and jittering TTLs so keys do not expire together. Also cache negative results briefly to prevent repeated lookups of missing ids. Set `maxmemory` with an eviction policy such as `allkeys-lru`, and remember that Redis used as a cache should be treated as losable, not as the source of truth.",
    ],
    ja: [
      "## Redisとは何か、主なパターン",
      "Redisはデータをメモリに保持し、永続化（RDBスナップショット、AOFログ）はオプションです。コマンドは単一スレッドで処理されるため、各コマンドはアトミックで非常に高速で、通常1ミリ秒未満です。単純な文字列に加え、ハッシュ、リスト、セット、ソート済みセット（ランキング、レートリミッター）、ストリーム、pub/subを提供し、`INCR`や`SET key val NX EX 30`でカウンターや簡易的な分散ロックも実現できます。",
      "キャッシュアサイドでは、アプリがキャッシュを読み、ミス時にデータベースから読み込んで、TTL付きで書き戻します。ライトスルーはキャッシュとデータベースを同時に更新します。ライトバック（ライトビハインド）はキャッシュを先に更新して後で書き出すため高速ですが、障害時にデータを失うリスクがあります。",
      "## 無効化・スタンピード・エビクション",
      "最大のリスクは古いデータです。対策は、短いTTL、書き込み後のキーの削除または更新（競合を避けられるため、通常は更新より削除が安全）、`user:42:v7`のようなバージョン付きキーなどです。それでも競合で古い値がキャッシュに入り直す可能性があるため、一時的な不整合を許容できるデータだけをキャッシュします。",
      "スタンピード（雪崩）は、アクセスの多いキーが失効し、数百のリクエストが同時にデータベースへ到達する現象です。キーごとのロックで1つのリクエストだけが再計算する、更新中は古いデータを返す、TTLにジッターを加えてキーが同時に失効しないようにする、といった対策があります。存在しないIDの繰り返し検索を防ぐため、否定的な結果も短時間キャッシュします。`maxmemory`と`allkeys-lru`のようなエビクションポリシーを設定し、キャッシュとして使うRedisは失われても良いものであり、信頼できる唯一の情報源ではないと考えましょう。",
    ],
  },

  'nosql-choices': {
    en: [
      "## The families and what they are good at",
      "Document stores (MongoDB, Firestore) hold nested JSON-like aggregates that are read and written together, which suits catalogue items or content with varying fields. Key-value stores (Redis, DynamoDB) give very fast lookups by key and scale horizontally by partitioning on it. Wide-column stores (Cassandra, ScyllaDB) are built for huge write volumes and predictable queries by partition key. Graph databases (Neo4j) excel at deep relationship traversal such as recommendations, and search engines (Elasticsearch, OpenSearch) provide inverted indexes for relevance ranking and faceting.",
      "NoSQL systems often get speed by narrowing what you can ask: you design tables around known queries, and ad hoc joins and secondary access patterns are hard or expensive.",
      "## Choosing and the trade-offs",
      "PostgreSQL is a strong default: ACID transactions, rich SQL, `jsonb` with indexing, full-text search, and extensions such as PostGIS or pgvector. A single instance with replicas handles far more load than most products ever see. Moving to a specialised store should be driven by a measured need: write throughput beyond a single node, a multi-region active-active requirement, or relevance search.",
      "Theory worth knowing: the CAP theorem says that during a network partition, a system must choose consistency or availability, and many NoSQL stores choose availability with eventual consistency (the PACELC extension adds the latency versus consistency trade-off when there is no partition). In practice the common architecture is polyglot: PostgreSQL as the source of truth, Redis for caching, and a search index fed from it, with the secondary stores treated as rebuildable. Keeping several systems in sync adds operational cost, which is the real price of choosing more than one.",
    ],
    ja: [
      "## ファミリーごとの得意分野",
      "ドキュメントストア（MongoDB、Firestore）は、まとめて読み書きされる入れ子のJSON風の集約を保持し、商品カタログやフィールドが変化するコンテンツに向いています。キーバリューストア（Redis、DynamoDB）はキーによる非常に高速な検索を提供し、キーでパーティション化して水平にスケールします。ワイドカラムストア（Cassandra、ScyllaDB）は膨大な書き込み量とパーティションキーによる予測可能なクエリ向けです。グラフデータベース（Neo4j）はレコメンドのような深い関係の探索に優れ、検索エンジン（Elasticsearch、OpenSearch）は転置インデックスで関連度ランキングやファセットを提供します。",
      "NoSQLは、問い合わせできる範囲を絞ることで速度を得ることが多くあります。既知のクエリに合わせてテーブルを設計し、アドホックな結合や別のアクセスパターンは困難か高コストです。",
      "## 選び方とトレードオフ",
      "PostgreSQLは強力なデフォルトです。ACIDトランザクション、豊富なSQL、インデックス可能な`jsonb`、全文検索、PostGISやpgvectorなどの拡張を備えます。レプリカ付きの単一インスタンスで、ほとんどのプロダクトが経験する以上の負荷をさばけます。専用ストアへの移行は、単一ノードを超える書き込みスループット、マルチリージョンのアクティブ・アクティブ要件、関連度検索のような、計測された必要性に基づくべきです。",
      "知っておきたい理論として、CAP定理は、ネットワーク分断の間はシステムが一貫性か可用性のどちらかを選ばなければならないとし、多くのNoSQLは可用性と結果整合性を選びます（PACELC拡張は、分断がないときのレイテンシと一貫性のトレードオフを加えたものです）。実際によくある構成はポリグロットで、PostgreSQLを信頼できる情報源、Redisをキャッシュ、そこから更新される検索インデックスを置き、副次的なストアは再構築可能なものとして扱います。複数のシステムを同期し続ける運用コストが、2つ以上を選ぶことの本当の代償です。",
    ],
  },
}
