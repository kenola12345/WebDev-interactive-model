export default {
  'queues-events': {
    en: [
      "## Why put a broker in the middle",
      "A broker decouples producer and consumer in time, rate and failure. The producer writes a message and moves on, even if the consumer is down or slow, and the queue absorbs spikes so downstream services process at their own pace. This is called load leveling, and it is the main reason to introduce a queue for emails, image processing or payment webhooks.",
      "## Queues versus logs",
      "In a classic queue (SQS, RabbitMQ) a message is removed once a consumer acknowledges it, so competing consumers share the work. In a log such as Kafka, messages stay on disk in ordered partitions and each consumer group tracks its own offset, so you can add a new consumer and replay history. Ordering is guaranteed only within a partition, so choose the partition key (for example the order ID) to keep related events together.",
      "## Duplicates and poison messages",
      "A consumer that crashes after doing the work but before acknowledging will see the message again, which is why at-least-once is the practical default; exactly-once usually means at-least-once plus idempotent processing. A simple pattern is `INSERT ... ON CONFLICT DO NOTHING` on a processed-event table inside the same transaction as the side effect. Messages that keep failing go to a dead-letter queue after N retries so they do not block the stream, and in interviews you should mention monitoring the DLQ size."
    ],
    ja: [
      "## なぜ間にブローカーを置くのか",
      "ブローカーは、プロデューサーとコンシューマーを時間・速度・障害の面で切り離します。プロデューサーはメッセージを書き込んだらすぐ次の処理に進め、コンシューマーが停止中や低速でも影響を受けません。キューがスパイクを吸収し、下流は自分のペースで処理できます。これを負荷平準化と呼び、メール送信、画像処理、決済Webhookなどでキューを導入する主な理由です。",
      "## キューとログの違い",
      "SQSやRabbitMQのような従来型キューでは、コンシューマーがackするとメッセージは削除され、複数のコンシューマーが仕事を分け合います。Kafkaのようなログ型では、メッセージは順序付きのパーティションに保持され、コンシューマーグループごとにオフセットを管理するため、新しいコンシューマーを追加して過去を再生できます。順序保証はパーティション内のみなので、注文IDなどをパーティションキーにして関連イベントをまとめます。",
      "## 重複とポイズンメッセージ",
      "処理を終えた後、ackの前にコンシューマーが落ちると同じメッセージが再配信されます。そのため実務ではat-least-onceが基本で、exactly-onceは「at-least-once＋冪等な処理」で実現されます。副作用と同じトランザクション内で、処理済みイベントテーブルに `INSERT ... ON CONFLICT DO NOTHING` する方法が定番です。何度も失敗するメッセージはN回のリトライ後にデッドレターキューへ送り、ストリームを止めないようにします。面接ではDLQのサイズ監視にも触れましょう。"
    ],
  },

  'microservices': {
    en: [
      "## What you actually gain",
      "The real benefit of microservices is organizational: separate teams can build, deploy and scale their service independently, with their own release cadence and technology choices. Scaling a hot service alone and isolating a failing component are secondary gains. If one team owns everything, you pay the costs without most of the benefit.",
      "## The costs that surprise teams",
      "An in-process function call becomes a network call that can time out, fail halfway or return stale data. Transactions that used to be a single `BEGIN ... COMMIT` now span services, so you need sagas, idempotent handlers and the outbox pattern to publish events reliably alongside a database write. Debugging also requires distributed tracing, and API versioning becomes a permanent obligation.",
      "## Drawing boundaries and migrating",
      "Good boundaries follow bounded contexts from domain-driven design, where each service owns its data and no other service reads its tables directly. A shared database is a distributed monolith: you have the network cost with none of the independence. A pragmatic path is a modular monolith with strict module interfaces, then extracting a module with the strangler fig pattern once a boundary has proven stable. Interviewers like hearing this nuance."
    ],
    ja: [
      "## 本当に得られるもの",
      "マイクロサービスの本質的な利点は組織面にあります。チームごとにサービスを独立して開発・デプロイ・スケールでき、リリース頻度や技術選定も自由です。負荷の高いサービスだけをスケールできる点や、障害を局所化できる点は二次的な利点です。1つのチームが全部を持つ場合、コストだけ払って利点の大半を得られません。",
      "## チームが驚くコスト",
      "プロセス内の関数呼び出しはネットワーク呼び出しになり、タイムアウトや途中失敗、古いデータの返却が起こり得ます。かつて1つの `BEGIN ... COMMIT` で済んだトランザクションがサービスをまたぐため、サガ、冪等なハンドラ、DB書き込みと確実にイベント発行を行うためのアウトボックスパターンが必要になります。さらに分散トレーシングが必須となり、APIのバージョン管理は終わりのない責務になります。",
      "## 境界の引き方と移行",
      "良い境界はドメイン駆動設計の境界付けられたコンテキストに沿い、各サービスが自分のデータを所有し、他サービスがそのテーブルを直接読まないようにします。共有データベースは「分散モノリス」で、ネットワークのコストだけ負い独立性は得られません。現実的には、厳密なモジュール境界を持つモジュラーモノリスから始め、境界が安定したらストラングラーパターンで切り出します。この視点は面接で評価されます。"
    ],
  },

  'consistency-cap': {
    en: [
      "## What CAP really says",
      "CAP is about what happens during a network partition, which is not optional in a distributed system. A CP system refuses or delays some requests to avoid returning inconsistent data, while an AP system keeps answering and reconciles later. When there is no partition, you can have both, which is why PACELC asks the follow-up question: otherwise, do you trade latency for consistency?",
      "## A spectrum of consistency models",
      "Linearizability makes the system behave as if there were one copy of the data and every operation took effect instantly. Weaker models are cheaper: causal consistency preserves cause-and-effect order, read-your-writes guarantees you see your own updates, and eventual consistency only promises that replicas converge if writes stop. For example, a user posting a comment and not seeing it after refresh is a read-your-writes violation, usually fixed by routing that user to the primary for a short time.",
      "## Consensus and sagas",
      "Consensus algorithms such as Raft and Paxos let a group of nodes agree on a leader and an ordered log even when some nodes fail, as long as a majority is alive. That is why etcd and Consul run with three or five nodes. Distributed transactions across services use two-phase commit rarely because the coordinator blocks on failure; sagas instead run local transactions and undo earlier steps with compensating actions, accepting temporary inconsistency."
    ],
    ja: [
      "## CAPが本当に言っていること",
      "CAPは、分散システムで避けられないネットワーク分断の最中に何が起きるかの話です。CPシステムは不整合なデータを返さないよう一部のリクエストを拒否または遅延させ、APシステムは応答を続けて後で調整します。分断がないときは両立できるため、PACELCは「分断がなければ、レイテンシと一貫性のどちらを取るか」という追加の問いを立てます。",
      "## 一貫性モデルのスペクトラム",
      "線形化可能性は、データのコピーが1つだけあり、すべての操作が瞬時に反映されるかのように振る舞うモデルです。弱いモデルほどコストが低くなります。因果一貫性は原因と結果の順序を保ち、read-your-writesは自分の更新が必ず見えることを保証し、結果整合性は書き込みが止まればレプリカが収束することだけを約束します。コメント投稿後にリロードしても表示されないのはread-your-writes違反で、短時間そのユーザーをプライマリに向けて対処するのが一般的です。",
      "## コンセンサスとサガ",
      "RaftやPaxosなどのコンセンサスアルゴリズムは、過半数のノードが生きている限り、一部が故障してもリーダーと順序付きログについて合意できます。etcdやConsulが3台や5台で動かされるのはこのためです。サービスをまたぐ分散トランザクションでは、コーディネーターが障害時にブロックするため2PCはあまり使われません。代わりにサガがローカルトランザクションを順に実行し、失敗時は補償アクションで取り消し、一時的な不整合を許容します。"
    ],
  },

  'concurrency': {
    en: [
      "## How races actually happen",
      "A race condition arises from a read-modify-write sequence that is not atomic: two workers read the same value, compute from it and overwrite each other. In Node this can occur even on a single thread, because every `await` yields control, so another request can run between your read and your write. The same problem appears between multiple processes or servers, where in-memory locks are useless.",
      "## Locks, atomics and optimistic control",
      "Pessimistic locking such as `SELECT ... FOR UPDATE` blocks others while you work and is safe but reduces throughput. Optimistic concurrency adds a version column and uses `UPDATE ... WHERE id = ? AND version = ?`; if zero rows are updated, someone else won and you retry. The simplest fix is often a single atomic statement like `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty > 0`, which makes the check and the change one operation.",
      "## Deadlocks and how to avoid them",
      "A deadlock needs all four Coffman conditions at once, so removing any one prevents it. In practice the most common fix is acquiring locks in a globally consistent order, for example always locking the lower account ID first in a transfer. Databases detect deadlocks and abort one transaction, so your code should be ready to retry. Adding timeouts to lock acquisition is another defense that interviewers like to hear."
    ],
    ja: [
      "## 競合状態はどう起きるか",
      "競合状態は、アトミックでない「読み取り→計算→書き込み」の連続から生まれます。2つのワーカーが同じ値を読み、それぞれ計算して互いを上書きします。Nodeはシングルスレッドでも、`await` のたびに制御が譲られるため、読み取りと書き込みの間に別のリクエストが割り込めます。複数のプロセスやサーバー間でも同じ問題が起き、その場合メモリ上のロックは役に立ちません。",
      "## ロック、アトミック操作、楽観的制御",
      "`SELECT ... FOR UPDATE` のような悲観的ロックは、作業中に他をブロックするため安全ですがスループットが下がります。楽観的並行制御はバージョン列を持たせ、`UPDATE ... WHERE id = ? AND version = ?` を実行し、更新件数が0なら他者が先に更新したと判断して再試行します。最も単純な解決策は `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty > 0` のように、チェックと更新を1文のアトミックな操作にすることが多いです。",
      "## デッドロックと回避策",
      "デッドロックはCoffman条件の4つが同時に成立したときに起きるので、1つでも崩せば防げます。実務で最も多い対策は、ロックをグローバルに一貫した順序で取ることです。たとえば送金では常にIDの小さい口座から先にロックします。DBはデッドロックを検出して片方のトランザクションを中断するので、コード側も再試行できるようにします。ロック取得にタイムアウトを設けるのも有効な対策で、面接でよく好まれる回答です。"
    ],
  },

  'observability': {
    en: [
      "## Three signals, three questions",
      "Metrics answer whether something is wrong, because they are cheap numeric time series you can alert on. Logs explain what happened in a specific event, and traces show where time was spent across services for one request. Structured JSON logs carrying a request or trace ID let you jump from a spike on a dashboard to the exact failing requests.",
      "## What to measure",
      "The RED method (Rate, Errors, Duration) suits request-driven services, while USE (Utilization, Saturation, Errors) suits resources like CPUs and queues. Track latency as percentiles such as p95 and p99, not averages, since a few slow requests hide inside a healthy mean. Beware high-cardinality labels like user IDs on metrics, which can blow up storage costs.",
      "## Alerting and SLOs",
      "Define a service level objective such as 99.9 percent of requests succeed within 300 ms, and alert when the error budget burns too fast. This focuses pages on what users feel rather than on a noisy CPU spike. OpenTelemetry provides vendor-neutral instrumentation so traces, metrics and logs can be sent to any backend. In interviews, walk through a debugging flow from symptom to dashboard to trace to root cause."
    ],
    ja: [
      "## 3つのシグナルと3つの問い",
      "メトリクスは「何かおかしいか」に答えます。軽量な数値の時系列なのでアラートに向いています。ログは特定のイベントで何が起きたかを説明し、トレースは1つのリクエストがサービス間でどこに時間を使ったかを示します。リクエストIDやトレースIDを含む構造化JSONログがあれば、ダッシュボード上のスパイクから実際に失敗したリクエストへ辿れます。",
      "## 何を測るか",
      "REDメソッド（Rate、Errors、Duration）はリクエスト駆動のサービスに、USE（Utilization、Saturation、Errors）はCPUやキューのようなリソースに向いています。レイテンシは平均ではなくp95やp99のパーセンタイルで見ます。少数の遅いリクエストは平均値に埋もれるためです。ユーザーIDのようなカーディナリティの高いラベルをメトリクスに付けると保存コストが膨れ上がるので注意が必要です。",
      "## アラートとSLO",
      "「リクエストの99.9%が300ms以内に成功する」といったSLOを定め、エラーバジェットの消費が速すぎる場合にアラートを出します。これにより、ノイズの多いCPUスパイクではなくユーザーが体感する問題に通知を絞れます。OpenTelemetryはベンダー中立の計装を提供し、トレース・メトリクス・ログを任意のバックエンドに送れます。面接では、症状からダッシュボード、トレース、根本原因へ至る調査の流れを説明しましょう。"
    ],
  },

  'resilience': {
    en: [
      "## Timeouts and retries done right",
      "Without a timeout, one hung dependency can hold threads or connections until your whole service is exhausted. Set timeouts on every network call, and make the timeout of an outer call larger than those inside it. Retries help with transient errors but multiply load, so retry only idempotent operations, cap the attempts, and use exponential backoff with jitter, for example a random delay between 0 and `base * 2^attempt`.",
      "## Circuit breakers and bulkheads",
      "A circuit breaker has three states: closed (normal), open (fail fast without calling), and half-open (let a few trial requests through to see if the dependency recovered). Failing fast frees resources and gives the struggling service room to recover. Bulkheads partition resources, such as separate connection pools per dependency, so a slow payment service cannot starve calls to the catalog.",
      "## Degrading gracefully",
      "When a dependency is down, return a cached value, a default, or a reduced feature set instead of an error page. Backpressure and load shedding let an overloaded service reject excess work early with 503 or 429, which keeps latency acceptable for the requests it does accept. Retry budgets prevent a retry storm across layers, since three layers each retrying three times creates 27 calls. Chaos testing verifies that these mechanisms really work."
    ],
    ja: [
      "## タイムアウトとリトライの正しい使い方",
      "タイムアウトがないと、1つの応答しない依存先がスレッドや接続を握り続け、サービス全体が枯渇しかねません。すべてのネットワーク呼び出しにタイムアウトを設定し、外側の呼び出しのタイムアウトは内側より長くします。リトライは一時的なエラーに有効ですが負荷を増幅するため、冪等な操作だけに限定し、回数に上限を設け、指数バックオフにジッターを加えます。たとえば0から `base * 2^attempt` の間のランダムな待ち時間です。",
      "## サーキットブレーカーとバルクヘッド",
      "サーキットブレーカーには3つの状態があります。closed（通常）、open（呼ばずに即失敗）、half-open（少数の試行リクエストで復旧を確認）です。即座に失敗させることでリソースが解放され、苦しんでいるサービスが回復する余地も生まれます。バルクヘッドは依存先ごとに接続プールを分けるなどリソースを区画化し、遅い決済サービスがカタログ呼び出しを巻き込まないようにします。",
      "## 優雅な縮退"
      ,
      "依存先が落ちたときは、エラーページではなくキャッシュ値、デフォルト値、機能を絞った表示を返します。バックプレッシャーとロードシェディングにより、過負荷のサービスは余分な仕事を早めに503や429で拒否でき、受け付けたリクエストのレイテンシを保てます。リトライバジェットは層をまたぐリトライストームを防ぎます。3層がそれぞれ3回リトライすれば27回の呼び出しになるためです。カオステストでこれらの仕組みが本当に機能するか検証します。"
    ],
  },
}
