export default {
  'node-runtime': {
    en: [
      "## How Node executes your code",
      "Node embeds the V8 engine to run JavaScript and uses libuv for the event loop and asynchronous I/O. Your JS runs on one main thread. When you call something like `fs.readFile` or open a socket, the work is delegated to the OS (epoll, kqueue, IOCP) or to libuv's thread pool, and a callback is queued when it completes. The loop then runs those callbacks one at a time, which is why a single process can hold thousands of idle connections.",
      "The thread pool (default size 4, `UV_THREADPOOL_SIZE`) handles file system, DNS lookups via `getaddrinfo`, and some crypto and zlib work. Network sockets do not use it. Confusing these is a classic interview slip.",
      "## Blocking, scaling and streams",
      "Any synchronous work on the main thread delays every other request: `JSON.parse` of a huge payload, `bcrypt` loops written synchronously, regex with catastrophic backtracking, `readFileSync` in a handler. Symptoms are rising latency across all routes while CPU sits at 100% on one core. Fixes include `worker_threads`, a job queue, or moving the work to another service.",
      "To use all cores, run one process per core with the `cluster` module, PM2 or container replicas behind a load balancer. Streams (`pipeline(readable, transform, writable)`) process data in chunks with backpressure, so streaming a 2GB file costs a few kilobytes of memory instead of 2GB.",
    ],
    ja: [
      "## Nodeがコードを実行する仕組み",
      "NodeはJavaScriptの実行にV8エンジンを埋め込み、イベントループと非同期I/Oにlibuvを使います。JSは1本のメインスレッドで動きます。`fs.readFile`の呼び出しやソケットのオープンなどは、OS（epoll、kqueue、IOCP）またはlibuvのスレッドプールに委譲され、完了時にコールバックがキューに入ります。ループはそれらのコールバックを1つずつ実行するため、1プロセスで数千のアイドル接続を保持できます。",
      "スレッドプール（デフォルトサイズ4、`UV_THREADPOOL_SIZE`で変更）は、ファイルシステム、`getaddrinfo`によるDNS解決、一部のcryptoやzlibの処理を担当します。ネットワークソケットは使いません。この区別を混同するのは面接でよくある間違いです。",
      "## ブロッキング・スケーリング・ストリーム",
      "メインスレッドでの同期処理は、すべての他のリクエストを遅らせます。巨大なペイロードの`JSON.parse`、同期的に書いたbcryptのループ、壊滅的バックトラックを起こす正規表現、ハンドラ内の`readFileSync`などです。症状は、1コアのCPUが100%に張り付いたまま全ルートのレイテンシが上がることです。対策は`worker_threads`、ジョブキュー、別サービスへの切り出しです。",
      "全コアを使うには、`cluster`モジュール、PM2、またはコンテナのレプリカをロードバランサーの背後に置いて、コアごとに1プロセスを動かします。ストリーム（`pipeline(readable, transform, writable)`）はバックプレッシャー付きでデータをチャンク単位に処理するため、2GBのファイルでも消費メモリは2GBではなく数KBで済みます。",
    ],
  },

  'rest-design': {
    en: [
      "## Resources, verbs and status codes",
      "REST models the API around resources identified by URLs, with HTTP methods carrying the action. GET is safe and idempotent, PUT and DELETE are idempotent, POST is neither, and PATCH is a partial update. Use plural nouns (`/orders/17/items`) and avoid verbs in paths. Status codes tell clients what to do next: 201 with a `Location` header on create, 204 for an empty success, 400 for malformed input, 401 versus 403 for unauthenticated versus forbidden, 404, 409 for conflicts and 422 for validation failures.",
      "Choose one error envelope and stick to it, for example `{ error: { code, message, details } }`, or adopt RFC 9457 Problem Details. Consistency lets clients write one handler.",
      "## Pagination, idempotency and evolution",
      "Offset pagination runs `OFFSET 100000`, which makes the database scan and discard rows, and results shift if rows are inserted between requests. Cursor (keyset) pagination uses `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`, which can use an index and stays stable. The trade-off is that you cannot jump to page 50.",
      "Networks retry, so a client may POST twice. An `Idempotency-Key` header, stored with the response server-side, makes a payment creation safe to repeat. For versioning, prefer additive, backward-compatible changes, and introduce a new version (`/v2` or a header) only for breaking changes, with a documented deprecation window.",
    ],
    ja: [
      "## リソース・動詞・ステータスコード",
      "RESTはURLで識別されるリソースを中心にAPIを設計し、アクションはHTTPメソッドで表現します。GETは安全かつ冪等、PUTとDELETEは冪等、POSTはどちらでもなく、PATCHは部分更新です。パスには複数形の名詞（`/orders/17/items`）を使い、動詞は避けます。ステータスコードはクライアントの次の動作を示します。作成時は`Location`ヘッダー付きの201、中身なしの成功は204、不正な入力は400、未認証と権限なしは401と403、404、競合は409、バリデーション失敗は422です。",
      "エラーの形式は`{ error: { code, message, details } }`のように1つに決めて守るか、RFC 9457のProblem Detailsを採用します。一貫していればクライアントはハンドラを1つ書くだけで済みます。",
      "## ページネーション・冪等性・進化",
      "オフセット方式は`OFFSET 100000`のように行を読み飛ばすためデータベースが走査して捨てることになり、リクエスト間に行が挿入されると結果もずれます。カーソル（キーセット）方式は`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`のようにインデックスを使え、結果も安定します。代償として50ページ目へ直接ジャンプはできません。",
      "ネットワークは再試行されるので、クライアントがPOSTを2回送ることがあります。`Idempotency-Key`ヘッダーとレスポンスをサーバー側に保存しておけば、決済の作成を安全に繰り返せます。バージョニングは後方互換な追加的変更を基本とし、破壊的変更のときだけ新しいバージョン（`/v2`やヘッダー）を導入し、廃止期間を明記します。",
    ],
  },

  'rest-graphql-grpc': {
    en: [
      "## REST and GraphQL in practice",
      "REST maps well to HTTP: URLs are cache keys, so CDNs and browsers cache GET responses with no extra work, and tools like curl just work. The cost is over-fetching (fields you do not need) and under-fetching (several round trips to assemble a screen), which a backend-for-frontend or sparse fieldsets can soften.",
      "GraphQL exposes a typed schema and lets the client specify fields in one query to a single endpoint, usually POST `/graphql`. Each field has a resolver, and a naive resolver for `posts { author }` runs one author query per post, the N+1 problem, fixed by batching with DataLoader. Because queries are arbitrary, you need depth limits, cost analysis, persisted queries and per-field authorization, and HTTP caching is harder.",
      "## gRPC and how to choose",
      "gRPC defines services in Protobuf `.proto` files and generates client and server code in many languages. It uses HTTP/2 multiplexing and a compact binary format, and supports unary calls plus client, server and bidirectional streaming. The strong contract and speed suit service-to-service traffic, but browsers cannot call it directly without gRPC-Web or a proxy, and binary payloads are harder to debug.",
      "A reasonable default answer: public and third-party APIs as REST, a product with many varied clients and rich relational data as GraphQL, and internal low-latency or streaming calls as gRPC. These are not exclusive; many systems use GraphQL at the edge and gRPC behind it. Justify with team skills, caching needs and client diversity, not fashion.",
    ],
    ja: [
      "## RESTとGraphQLの実際",
      "RESTはHTTPとよく噛み合います。URLがキャッシュキーになるため、CDNやブラウザは追加作業なしでGETレスポンスをキャッシュでき、curlなどのツールもそのまま使えます。欠点は、不要なフィールドまで返すオーバーフェッチと、1画面の構築に複数回の往復が必要になるアンダーフェッチで、BFFやフィールドの絞り込みで緩和できます。",
      "GraphQLは型付きスキーマを公開し、クライアントが必要なフィールドを1つのクエリで単一エンドポイント（通常はPOST `/graphql`）に指定します。各フィールドにはリゾルバがあり、`posts { author }`を素朴に実装すると投稿ごとに著者を1回ずつ取得するN+1問題になります。これはDataLoaderによるバッチ化で解決します。クエリが任意の形になるため、深さ制限、コスト分析、永続化クエリ、フィールド単位の認可が必要で、HTTPキャッシュも難しくなります。",
      "## gRPCと選び方",
      "gRPCはProtobufの`.proto`ファイルでサービスを定義し、多言語のクライアント・サーバーコードを生成します。HTTP/2の多重化とコンパクトなバイナリ形式を使い、単項呼び出しに加えクライアント・サーバー・双方向ストリーミングに対応します。強い契約と速度はサービス間通信に向きますが、ブラウザからはgRPC-Webやプロキシなしでは直接呼べず、バイナリのためデバッグも難しくなります。",
      "妥当な基本回答は、公開・サードパーティ向けAPIはREST、多様なクライアントと関係の豊富なデータを持つプロダクトはGraphQL、内部の低レイテンシ通信やストリーミングはgRPCです。排他的ではなく、エッジにGraphQL、その裏でgRPCという構成も多くあります。流行ではなく、チームのスキル、キャッシュ要件、クライアントの多様性で根拠を説明しましょう。",
    ],
  },

  'layered-architecture': {
    en: [
      "## What each layer owns",
      "The controller (or route handler) is an adapter between HTTP and your application: it parses params and body, validates them, calls one service method and maps the result or error to a status code. It contains no business rules. The service holds use-case logic, such as checking a coupon, charging a card and creating an order inside a transaction. The repository hides persistence behind methods like `findById` and `save`, so SQL or ORM calls live in one place.",
      "The dependency direction is inward: controller depends on service, service depends on a repository interface. Business code never imports `express` or `req`, which keeps it testable with plain function calls.",
      "## Benefits, pitfalls and testing",
      "Testing becomes cheap: unit-test services with an in-memory or mocked repository, and test controllers and repositories with a few integration tests against a real database. Reusing a service from a cron job, queue worker or CLI requires no refactor because it never touched HTTP.",
      "The main pitfall is ceremony: a CRUD endpoint passing through three layers that only forward calls adds boilerplate without value. Also avoid leaking ORM entities into responses, which exposes columns like `passwordHash`; map to DTOs. Validate input at the boundary with zod or Joi so the service receives typed, trusted data. In interviews, say the layering is a tool for managing change, and scale it to the complexity of the domain.",
    ],
    ja: [
      "## 各レイヤーの責務",
      "コントローラー（ルートハンドラ）はHTTPとアプリケーションの間のアダプターです。パラメータとボディを解析・検証し、サービスのメソッドを1つ呼び、結果やエラーをステータスコードに変換します。ビジネスルールは持ちません。サービスはユースケースのロジックを持ち、クーポンの確認、カード決済、トランザクション内での注文作成などを担います。リポジトリは`findById`や`save`といったメソッドの裏に永続化を隠し、SQLやORM呼び出しを1か所に集めます。",
      "依存の向きは内側です。コントローラーがサービスに依存し、サービスはリポジトリのインターフェースに依存します。ビジネスコードは`express`や`req`をimportしないので、普通の関数呼び出しでテストできます。",
      "## メリット・落とし穴・テスト",
      "テストが安価になります。サービスはインメモリまたはモックのリポジトリでユニットテストし、コントローラーとリポジトリは実データベースに対する少数の結合テストで確認します。サービスはHTTPに触れないため、cronジョブ、キューのワーカー、CLIから再利用してもリファクタリングは不要です。",
      "主な落とし穴は儀式化です。呼び出しを転送するだけの3層をCRUDエンドポイントが通ると、価値のないボイラープレートが増えます。また、ORMのエンティティをそのままレスポンスに出すと`passwordHash`のような列が漏れるため、DTOに変換します。入力は境界でzodやJoiを使って検証し、サービスには型付きで信頼できるデータだけを渡します。面接では、レイヤー化は変更を管理するための道具であり、ドメインの複雑さに合わせて規模を決めると答えましょう。",
    ],
  },

  'middleware': {
    en: [
      "## The pipeline model",
      "In Express, Koa or Fastify, a request flows through an ordered chain of functions. Each receives `req`, `res` and `next`, and either ends the response or calls `next()` to pass control on. Calling `next(err)`, or throwing in an async handler in Express 5, skips to the error-handling middleware, which has four parameters `(err, req, res, next)`. Forgetting to call `next` or respond leaves the request hanging until timeout.",
      "Koa uses an onion model where `await next()` returns after downstream handlers finish, so a timing middleware can measure the whole request. Registration order is execution order, so a security header or CORS middleware registered after the routes never runs for them.",
      "## Typical stack and pitfalls",
      "A sensible order is: request ID and logging, security headers (helmet) and CORS, body parsing with a size limit, rate limiting, authentication, authorization and validation per route, handlers, a 404 fallback and finally the error handler. Rate limiting placed after expensive parsing wastes the work it should prevent.",
      "The error handler should map known errors to status codes, hide stack traces in production and log with the request ID so you can follow a request across services via a header such as `x-request-id`. A common bug is sending a response in a middleware and then also calling `next()`, causing the Cannot set headers after they are sent error. In interviews, describe auth as middleware that attaches `req.user`, and authorization as a separate check.",
    ],
    ja: [
      "## パイプラインモデル",
      "Express、Koa、Fastifyでは、リクエストは順序付けられた関数の連鎖を通ります。各関数は`req`、`res`、`next`を受け取り、レスポンスを返して終了するか、`next()`で制御を次に渡します。`next(err)`を呼ぶか（Express 5ではasyncハンドラ内でthrowしても）、4つの引数`(err, req, res, next)`を持つエラー処理ミドルウェアにスキップします。`next`を呼ばずレスポンスも返さないと、リクエストはタイムアウトまで宙に浮きます。",
      "Koaはオニオンモデルで、`await next()`は下流のハンドラが終わってから戻るため、計測用ミドルウェアでリクエスト全体の時間を測れます。登録順がそのまま実行順なので、ルートより後に登録したセキュリティヘッダーやCORSのミドルウェアは、そのルートには適用されません。",
      "## 典型的な構成と落とし穴",
      "妥当な順序は、リクエストIDとログ、セキュリティヘッダー（helmet）とCORS、サイズ制限付きのボディ解析、レート制限、認証、ルートごとの認可とバリデーション、ハンドラ、404のフォールバック、最後にエラーハンドラです。高コストな解析の後にレート制限を置くと、防ぐべき処理をすでに無駄に実行してしまいます。",
      "エラーハンドラは既知のエラーをステータスコードにマッピングし、本番ではスタックトレースを隠し、リクエストIDと共にログを出します。`x-request-id`のようなヘッダーでサービスをまたいで追跡できます。よくあるバグは、ミドルウェアでレスポンスを返した後に`next()`も呼び、「Cannot set headers after they are sent」エラーになることです。面接では、認証は`req.user`を付与するミドルウェア、認可は別のチェックとして説明しましょう。",
    ],
  },

  'authn-authz': {
    en: [
      "## Sessions, JWTs and token storage",
      "A session stores state on the server (memory, Redis, database) and gives the browser an opaque random ID in a cookie. Logout or a stolen-device revocation is a simple delete. A JWT is a signed, self-contained token (header, payload, signature) that any service holding the key can verify without a lookup, which suits distributed systems, but you cannot revoke it before it expires without a denylist or short lifetimes.",
      "The usual JWT pattern is a short-lived access token (5-15 minutes) plus a rotating refresh token stored server-side, so a leaked refresh token is detectable on reuse. In a browser, an `HttpOnly; Secure; SameSite=Lax` cookie keeps scripts from reading the token, which limits XSS theft, but cookies bring CSRF risk, so use SameSite and CSRF tokens for state-changing requests.",
      "## Passwords, OAuth and authorization",
      "Never store passwords in plain text or with fast hashes like SHA-256. Use a slow, salted, memory-hard algorithm: Argon2id is the OWASP first choice, with scrypt or bcrypt as alternatives. Return the same message for unknown user and wrong password, and rate-limit attempts, to avoid account enumeration and brute force.",
      "OAuth 2.0 delegates access (this app may read your calendar); OpenID Connect layers an ID token on top to prove who the user is. Public clients such as SPAs and mobile apps use the authorization code flow with PKCE; the implicit flow is deprecated. Authorization is separate: RBAC assigns permissions to roles, ABAC decides from attributes like owner or department. Always enforce it on the server for every request, including object-level checks, since broken access control, such as changing an ID in the URL, is the top item in the OWASP Top 10.",
    ],
    ja: [
      "## セッション・JWT・トークンの保存",
      "セッションは状態をサーバー（メモリ、Redis、データベース）に保存し、ブラウザには不透明なランダムIDをCookieで渡します。ログアウトや端末紛失時の無効化は単なる削除で済みます。JWTは署名付きの自己完結型トークン（ヘッダー、ペイロード、署名）で、鍵を持つサービスなら照会なしで検証できるため分散システムに向きますが、拒否リストか短い有効期限がなければ、期限前に無効化できません。",
      "典型的なJWTの運用は、短命のアクセストークン（5〜15分）と、サーバー側で保管するローテーション式のリフレッシュトークンの組み合わせです。リフレッシュトークンが漏れても再利用で検知できます。ブラウザでは`HttpOnly; Secure; SameSite=Lax`のCookieにすればスクリプトからトークンを読めず、XSSによる窃取を抑えられます。ただしCookieはCSRFのリスクを伴うため、SameSiteと、状態を変更するリクエストへのCSRFトークンを併用します。",
      "## パスワード・OAuth・認可",
      "パスワードを平文やSHA-256のような高速ハッシュで保存してはいけません。ソルト付きで低速かつメモリハードなアルゴリズムを使います。OWASPの第一推奨はArgon2idで、scryptやbcryptも代替になります。ユーザー不明とパスワード誤りには同じメッセージを返し、試行回数を制限して、アカウント列挙やブルートフォースを防ぎます。",
      "OAuth 2.0はアクセスの委譲（このアプリがカレンダーを読める）を扱い、OpenID Connectはその上にIDトークンを重ねて、ユーザーが誰かを証明します。SPAやモバイルアプリのようなパブリッククライアントはPKCE付きの認可コードフローを使い、インプリシットフローは非推奨です。認可は別の話で、RBACは役割に権限を割り当て、ABACは所有者や部署などの属性で判断します。サーバー側で、オブジェクト単位のチェックも含めてすべてのリクエストに強制してください。URLのIDを書き換えるような「アクセス制御の不備」はOWASP Top 10の最上位です。",
    ],
  },
}
