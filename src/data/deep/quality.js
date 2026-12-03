export default {
  'test-pyramid': {
    en: [
      "## Why the pyramid has that shape",
      "Lower-level tests are faster, cheaper to maintain and pinpoint failures, while higher-level tests exercise real wiring but are slow and flaky. So you want many unit tests, a moderate number of integration tests, and only a handful of end-to-end tests on critical journeys like sign-up and checkout. Some teams prefer a testing trophy that favors integration tests, but the cost-versus-confidence reasoning is the same.",
      "## Test behavior, not implementation",
      "A good test fails when behavior breaks and stays green when you refactor internals. Testing Library encourages querying by role and visible text, such as `getByRole('button', { name: 'Save' })`, which mirrors how users and assistive tech see the page. Tests that assert on private state, call counts or large snapshots break on harmless changes and teach the team to ignore failures.",
      "## Mocks, determinism and TDD",
      "Mock at the system boundary, such as the network with a tool like MSW, rather than your own modules, so the code between is still exercised. Flaky tests usually come from time, randomness, shared state or unawaited async work, so control the clock and isolate data per test. TDD's red, green, refactor loop forces you to define the expected behavior first, which tends to produce smaller, more testable units. Interviewers want to hear that coverage is a signal, not a goal."
    ],
    ja: [
      "## ピラミッドの形になる理由",
      "下位のテストは高速で保守が安く、失敗箇所も特定しやすい一方、上位のテストは実際の結合を検証できますが遅く不安定になりがちです。そのため、ユニットテストを多く、結合テストを中程度、E2Eテストはサインアップや決済のような重要な導線に絞ります。結合テストを重視する「テスティングトロフィー」を好むチームもありますが、コスト対信頼性という考え方は同じです。",
      "## 実装ではなく振る舞いをテストする",
      "良いテストは、振る舞いが壊れたときに失敗し、内部をリファクタリングしても緑のままです。Testing Libraryは、`getByRole('button', { name: 'Save' })` のようにロールと表示テキストで要素を取得することを推奨します。これはユーザーや支援技術がページを見る方法に近いからです。内部状態や呼び出し回数、巨大なスナップショットを検証するテストは、無害な変更で壊れ、チームが失敗を無視する癖につながります。",
      "## モック、決定性、TDD",
      "モックは自分のモジュールではなく、MSWなどでネットワークのようなシステム境界に対して行い、その間のコードが実際に動くようにします。不安定なテストの原因は、時間、乱数、共有状態、await漏れの非同期処理がほとんどです。時計を制御し、テストごとにデータを分離しましょう。TDDの赤・緑・リファクタリングのサイクルは、先に期待する振る舞いを定義させるため、小さくテストしやすい単位を生みやすくなります。面接では、カバレッジは目標ではなく指標だと述べると好印象です。"
    ],
  },

  'xss-csrf': {
    en: [
      "## How XSS works and where it hides",
      "XSS occurs when untrusted data reaches the page as executable code. Stored XSS persists in the database, reflected XSS comes from a URL parameter, and DOM-based XSS happens entirely in client code via sinks such as `innerHTML`. The root fix is context-aware output encoding: HTML text, attributes, URLs and JavaScript each need different escaping, which frameworks like React handle by default until you opt out with `dangerouslySetInnerHTML`.",
      "## Defense in depth for XSS",
      "A Content-Security-Policy tells the browser which script sources are allowed, so injected inline script is blocked; nonces or hashes allow your own inline scripts safely. Marking session cookies `HttpOnly` means that even a successful XSS cannot read them, though it can still act as the user. If you must render user HTML, sanitize it with a maintained library such as DOMPurify rather than regexes.",
      "## CSRF and its modern defenses"
      ,
      "CSRF works because browsers automatically attach cookies to requests to your site, even when the request was triggered from another site. Defenses include `SameSite=Lax` or `Strict` cookies, which are now the browser default in many cases, plus anti-CSRF tokens verified on the server and checks of the Origin header. Never perform state changes on GET. APIs that use an Authorization header instead of cookies are not vulnerable to CSRF in the same way, a useful point in interviews."
    ],
    ja: [
      "## XSSの仕組みと潜む場所",
      "XSSは、信頼できないデータが実行可能なコードとしてページに到達したときに起きます。格納型はDBに残り、反射型はURLパラメータから入り、DOM型は `innerHTML` などのシンクを通じてクライアントコード内だけで発生します。根本的な対策は文脈に応じた出力エンコードです。HTMLテキスト、属性、URL、JavaScriptでそれぞれ異なるエスケープが必要で、Reactなどは `dangerouslySetInnerHTML` を使わない限りこれを自動で行います。",
      "## XSSへの多層防御",
      "Content-Security-Policyは許可するスクリプトの取得元をブラウザに伝え、注入されたインラインスクリプトをブロックします。自前のインラインスクリプトはnonceやハッシュで安全に許可できます。セッションCookieに `HttpOnly` を付ければ、XSSが成功してもCookieは読み取れません（ただしユーザーとして操作はできます）。ユーザーのHTMLを表示する必要がある場合は、正規表現ではなくDOMPurifyのようなメンテされたライブラリでサニタイズします。",
      "## CSRFと現代的な対策",
      "CSRFが成立するのは、別サイトから発生したリクエストでも、ブラウザが自サイト宛てのCookieを自動で付与するからです。対策は、`SameSite=Lax` または `Strict` のCookie（現在は多くの場合ブラウザの既定値）、サーバーで検証するCSRFトークン、Originヘッダーの確認です。GETで状態を変更してはいけません。Cookieではなく Authorization ヘッダーを使うAPIは、同じ形ではCSRFの影響を受けません。これは面接で役立つ指摘です。"
    ],
  },

  'injection-owasp': {
    en: [
      "## Why parameterization works",
      "Injection happens when data is mixed into a command and the parser cannot tell data from code. With a parameterized query the SQL text and the values travel separately: the database parses and plans the statement first and then binds the values, so `' OR 1=1 --` is just a string. Escaping functions try to patch the mixing and are easy to get wrong, which is why parameterization is the primary fix.",
      "## Limits and variants",
      "Placeholders cannot bind identifiers such as table or column names or `ORDER BY` direction, so for those you must validate against an allowlist. Injection is wider than SQL: NoSQL operators in JSON bodies, OS command injection through `exec`, and LDAP or template injection follow the same pattern. ORMs help but raw query escape hatches reintroduce the risk when you interpolate strings.",
      "## Reading the OWASP Top 10"
      ,
      "The Top 10 is a ranked awareness list, not a checklist, and Broken Access Control sits at the top in recent editions. The classic example is an insecure direct object reference: `GET /orders/123` returns the order without checking that it belongs to the caller, so changing the number exposes others data. Fix it with a server-side ownership check on every request. Also know cryptographic failures, security misconfiguration, vulnerable components, and logging gaps, and tie each to a concrete prevention."
    ],
    ja: [
      "## パラメータ化が効く理由",
      "インジェクションは、データがコマンドに混ぜ込まれ、パーサーがデータとコードを区別できないときに起きます。パラメータ化クエリではSQL文と値が別々に送られます。DBが先に文を解析して計画を立て、その後で値をバインドするため、`' OR 1=1 --` もただの文字列になります。エスケープ関数は混在を後から取り繕うもので間違えやすく、そのためパラメータ化が第一の対策になります。",
      "## 限界とバリエーション",
      "プレースホルダーでは、テーブル名やカラム名、`ORDER BY` の方向などの識別子はバインドできません。これらは許可リストで検証する必要があります。インジェクションはSQLに限りません。JSONボディ内のNoSQL演算子、`exec` によるOSコマンドインジェクション、LDAPやテンプレートのインジェクションも同じ構造です。ORMは助けになりますが、生クエリで文字列を埋め込むとリスクが再び生まれます。",
      "## OWASP Top 10の読み方",
      "Top 10は順位付けされた啓発リストでありチェックリストではなく、近年の版では「アクセス制御の不備」が首位です。典型例は安全でない直接オブジェクト参照です。`GET /orders/123` が呼び出し者の所有かを確認せず注文を返すと、番号を変えるだけで他人のデータが見えてしまいます。対策は、リクエストごとにサーバー側で所有者チェックを行うことです。暗号化の失敗、セキュリティ設定ミス、脆弱なコンポーネント、ログの不足も押さえ、それぞれに具体的な対策を結び付けましょう。"
    ],
  },

  'cors-tls': {
    en: [
      "## What the same-origin policy and CORS do",
      "An origin is scheme plus host plus port, and by default a page can send requests to other origins but cannot read the responses. CORS lets a server opt in by sending `Access-Control-Allow-Origin` for specific origins. Because the browser does the enforcing, tools like curl and other servers are unaffected, so CORS protects users rather than your API.",
      "## Preflight and credentials",
      "Requests with custom headers, JSON content types or methods like PUT trigger a preflight OPTIONS request asking the server which methods and headers are allowed. The server answers with `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers`, and `Access-Control-Max-Age` caches the result. For requests with cookies you need `credentials: 'include'` on the client and an explicit origin plus `Access-Control-Allow-Credentials: true` on the server, since the wildcard is rejected.",
      "## What TLS gives you"
      ,
      "TLS provides confidentiality, integrity and server authentication. During the handshake the server presents a certificate chain that the client validates up to a trusted root CA, and then both sides derive shared session keys, in TLS 1.3 via ephemeral Diffie-Hellman, which gives forward secrecy. HSTS tells browsers to use HTTPS only for your domain, which prevents downgrade attacks on later visits. A common interview pitfall is saying CORS errors mean the server rejected the request; often it was processed and the browser blocked the reading."
    ],
    ja: [
      "## 同一オリジンポリシーとCORSの役割",
      "オリジンはスキーム、ホスト、ポートの組で、既定ではページは他オリジンへリクエストを送れても、レスポンスを読み取れません。CORSは、サーバーが特定のオリジンに対して `Access-Control-Allow-Origin` を返すことで、読み取りを許可する仕組みです。強制するのはブラウザなので、curlや他のサーバーからのアクセスには影響しません。つまりCORSが守るのはAPIではなくユーザーです。",
      "## プリフライトと認証情報",
      "カスタムヘッダー、JSONのContent-Type、PUTなどのメソッドを使うリクエストでは、許可されるメソッドとヘッダーを尋ねるプリフライトのOPTIONSリクエストが先に送られます。サーバーは `Access-Control-Allow-Methods` と `Access-Control-Allow-Headers` で応答し、`Access-Control-Max-Age` で結果をキャッシュできます。Cookie付きのリクエストでは、クライアントで `credentials: 'include'` を指定し、サーバーは具体的なオリジンと `Access-Control-Allow-Credentials: true` を返す必要があります。ワイルドカードは拒否されます。",
      "## TLSが提供するもの",
      "TLSは機密性、完全性、サーバー認証を提供します。ハンドシェイクでサーバーが証明書チェーンを提示し、クライアントは信頼されたルートCAまで検証します。その後、双方が共有セッション鍵を導出し、TLS 1.3ではエフェメラルなDiffie-Hellmanによって前方秘匿性が得られます。HSTSはそのドメインにHTTPSのみを使うようブラウザに伝え、次回以降のダウングレード攻撃を防ぎます。面接でよくある落とし穴は「CORSエラーはサーバーがリクエストを拒否した」と言うことです。実際には処理されていて、ブラウザが読み取りをブロックしている場合が多いです。"
    ],
  },

  'secure-defaults': {
    en: [
      "## Secrets: prevention and response",
      "Keep secrets out of source control by loading them from environment variables or a secret manager such as AWS Secrets Manager or Vault, and scope each key to the minimum permissions and a short lifetime. Git history is permanent, so deleting a file in a later commit does not remove the leaked key from clones. Tools like gitleaks or GitHub secret scanning in CI and pre-commit hooks catch mistakes early. The order of response is always revoke and rotate first, then clean up history.",
      "## The supply chain",
      "Modern apps are mostly third-party code, so a compromised or typosquatted package runs with your privileges, sometimes in install scripts. Commit lockfiles for reproducible installs, use `npm ci` in CI, and review new dependencies and their maintainers. Dependabot or Renovate keeps versions current, while `npm audit` flags known vulnerabilities, though many reports are not actually reachable in your code.",
      "## Least privilege and secure defaults"
      ,
      "Each service should have only the permissions it needs: a database user that cannot drop tables, an IAM role limited to one bucket, a container running as non-root. Secure defaults mean the safe option needs no extra work, such as private buckets, HTTPS only, and deny-by-default authorization. Add rate limiting and security event logging for logins and permission failures so attacks are visible. In interviews, describe layers, since no single control is sufficient."
    ],
    ja: [
      "## シークレット：予防と対応",
      "シークレットは環境変数やAWS Secrets Manager、Vaultなどのシークレットマネージャーから読み込み、ソース管理に含めないようにします。各キーは最小限の権限と短い有効期限に絞ります。Gitの履歴は永続的なので、後のコミットでファイルを削除しても、クローンに残った漏洩キーは消えません。gitleaksやGitHubのシークレットスキャンをCIやpre-commitフックに入れると、ミスを早期に検出できます。対応の順序は常に「まず無効化とローテーション、その後で履歴の掃除」です。",
      "## サプライチェーン",
      "現代のアプリは大半がサードパーティコードで、侵害されたパッケージやタイポスクワッティングされたパッケージは、インストールスクリプトなども含めて自分の権限で動きます。再現性のあるインストールのためにロックファイルをコミットし、CIでは `npm ci` を使い、新しい依存とそのメンテナーを確認します。DependabotやRenovateでバージョンを最新に保ち、`npm audit` で既知の脆弱性を検出します。ただし報告の多くは、自分のコードでは実際に到達不能な場合があります。",
      "## 最小権限と安全なデフォルト",
      "各サービスは必要な権限だけを持つべきです。テーブルを削除できないDBユーザー、1つのバケットに限定したIAMロール、非rootで動くコンテナなどです。安全なデフォルトとは、安全な選択肢に追加作業が要らないことです。たとえば非公開のバケット、HTTPSのみ、デフォルト拒否の認可が挙げられます。レート制限と、ログインや権限エラーのセキュリティイベントログを加えれば、攻撃を可視化できます。面接では、単一の対策では不十分なので、多層で説明しましょう。"
    ],
  },
}
