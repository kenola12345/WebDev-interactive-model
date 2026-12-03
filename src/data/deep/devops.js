export default {
  "docker": {
    "en": [
      "## How isolation really works",
      "A container is just a normal Linux process started with extra restrictions. Namespaces give it a private view of process IDs, network interfaces, mount points and hostname, while cgroups cap how much CPU, memory and I/O it may consume. There is no guest kernel, which is why containers start in milliseconds and why a kernel vulnerability can affect every container on the host.",
      "## Images, layers and caching",
      "An image is a stack of read-only layers, one per filesystem-changing instruction such as `RUN` or `COPY`. When you rebuild, Docker reuses every layer up to the first changed instruction. Copy `package*.json` and run `npm ci` before `COPY . .` so that a source edit does not reinstall dependencies.",
      "## Pitfalls interviewers probe",
      "Containers are ephemeral: anything written to the container filesystem disappears with it, so databases need volumes. Running as root, baking secrets into layers (they stay in image history) and using the `latest` tag are classic mistakes. Be ready to explain the difference between `CMD` and `ENTRYPOINT`, and why signals need an init process (PID 1) that forwards them for graceful shutdown."
    ],
    "ja": [
      "## 分離の仕組み",
      "コンテナは、追加の制限を付けて起動された通常のLinuxプロセスにすぎません。namespace によってプロセスID、ネットワークインターフェース、マウントポイント、ホスト名が独立して見え、cgroups が CPU・メモリ・I/O の上限を決めます。ゲストカーネルが無いのでミリ秒単位で起動できますが、その代わりカーネルの脆弱性はホスト上の全コンテナに影響し得ます。",
      "## イメージ、レイヤー、キャッシュ",
      "イメージは読み取り専用レイヤーの積み重ねで、`RUN` や `COPY` などファイルシステムを変更する命令ごとに1層できます。再ビルド時は、最初に変更された命令までのレイヤーが再利用されます。`COPY . .` の前に `package*.json` をコピーして `npm ci` を実行しておけば、ソースを編集しても依存関係の再インストールは走りません。",
      "## 面接で突かれる落とし穴",
      "コンテナは使い捨てで、コンテナ内のファイルシステムへの書き込みは消えるため、データベースにはボリュームが必要です。root での実行、シークレットのレイヤーへの埋め込み（イメージ履歴に残ります）、`latest` タグの利用は典型的な失敗です。`CMD` と `ENTRYPOINT` の違い、そしてグレースフルシャットダウンのためにシグナルを転送する init プロセス（PID 1）が必要な理由も説明できるようにしておきましょう。"
    ]
  },
  "cicd": {
    "en": [
      "## CI, continuous delivery and continuous deployment",
      "Continuous integration means every change is merged into the shared branch frequently and verified automatically by building and testing it. Continuous delivery keeps the main branch always releasable, with a human pressing the final button; continuous deployment removes that button and ships every passing commit. Interviewers like it when you distinguish the three terms instead of treating CI/CD as one word.",
      "## Anatomy of a good pipeline",
      "Order stages from cheapest to most expensive: lint and type-check first, then unit tests, then the build, then slower integration or end-to-end tests. Failing in 30 seconds beats failing after 20 minutes. Cache the package manager store (as `cache: npm` does above), run independent jobs in parallel and shard long test suites.",
      "## Security and reliability concerns",
      "Pipelines hold powerful credentials, so use short-lived OIDC tokens instead of long-lived keys, scope secrets per environment, and be careful with workflows triggered by forked pull requests. Flaky tests erode trust: quarantine and fix them rather than adding retries everywhere. Protect main with required status checks so a red build can never be merged."
    ],
    "ja": [
      "## CI、継続的デリバリー、継続的デプロイ",
      "継続的インテグレーション（CI）は、変更を頻繁に共有ブランチへ統合し、ビルドとテストで自動的に検証することです。継続的デリバリーは main を常にリリース可能な状態に保ち、最後の承認は人が行います。継続的デプロイはその承認も省き、テストを通過したコミットをすべて自動で本番へ出します。CI/CD を一語として扱わず、この3つを区別して話せると好印象です。",
      "## 良いパイプラインの構造",
      "ステージはコストの低い順に並べます。まず lint と型チェック、次にユニットテスト、ビルド、最後に時間のかかる結合テストや E2E テストです。20分後に失敗するより30秒で失敗する方が良いからです。上の例の `cache: npm` のように依存のキャッシュを使い、独立したジョブは並列化し、長いテストスイートは分割（シャーディング）します。",
      "## セキュリティと信頼性",
      "パイプラインは強力な認証情報を扱うため、長期キーではなく短命な OIDC トークンを使い、シークレットは環境ごとにスコープを絞り、フォークからの Pull Request で起動するワークフローには注意が必要です。不安定（flaky）なテストは信頼を損なうので、リトライで隠さず隔離して修正します。main は必須ステータスチェックで保護し、赤いビルドがマージされないようにします。"
    ]
  },
  "deploy-strategies": {
    "en": [
      "## The main strategies compared",
      "A rolling update replaces instances gradually, which needs no extra capacity but means old and new versions serve traffic at the same time. Blue/green runs two full environments and flips the router, giving instant rollback at the price of doubled infrastructure. A canary exposes the new version to a small slice of users and expands only if error rate and latency stay healthy.",
      "## Databases are the hard part",
      "Code can be rolled back in seconds, but a destructive schema change cannot. The expand, migrate, contract pattern solves this: first add the new column or table (expand), then deploy code that writes both and backfill old data (migrate), and only after nothing reads the old structure, drop it (contract). Renaming a column in one step breaks any instance still running the old code.",
      "## Feature flags and release control",
      "Flags decouple deployment (code reaches production) from release (users see it). They enable gradual percentage rollouts, internal dogfooding and an instant kill switch without redeploying. The cost is complexity: stale flags become dead branches, so give each an owner and an expiry date and test both states. In interviews, mention automated rollback tied to SLO metrics rather than a human watching a dashboard."
    ],
    "ja": [
      "## 主要な戦略の比較",
      "ローリングアップデートはインスタンスを少しずつ入れ替える方式で、追加のリソースは不要ですが、新旧バージョンが同時にトラフィックを処理する期間があります。ブルー/グリーンは本番相当の環境を2つ用意してルーティングを切り替える方式で、即座にロールバックできる代わりにインフラが倍になります。カナリアは新バージョンを一部のユーザーにだけ公開し、エラー率やレイテンシが健全な場合にのみ拡大します。",
      "## 難しいのはデータベース",
      "コードは数秒でロールバックできますが、破壊的なスキーマ変更は戻せません。そこで「拡張→移行→縮小」（expand, migrate, contract）パターンを使います。まず新しいカラムやテーブルを追加し（拡張）、次に両方へ書き込むコードをデプロイして既存データをバックフィルし（移行）、古い構造を誰も読まなくなってから削除します（縮小）。カラム名を一度に変更すると、旧コードで動いているインスタンスが壊れます。",
      "## フィーチャーフラグとリリース制御",
      "フラグは、デプロイ（コードが本番に届くこと）とリリース（ユーザーに見えること）を切り離します。割合を指定した段階的公開、社内先行利用、再デプロイ不要の緊急停止スイッチが可能になります。代償は複雑さで、使われなくなったフラグはデッドコードになるため、担当者と期限を決め、両方の状態をテストします。面接では、人がダッシュボードを見張るのではなく、SLO 指標と連動した自動ロールバックに触れると評価されます。"
    ]
  },
  "kubernetes": {
    "en": [
      "## The control loop idea",
      "Kubernetes is built on declarative desired state stored in etcd and reconciled by controllers. You submit a Deployment saying three replicas of image X; the Deployment controller creates a ReplicaSet, which creates Pods, and the scheduler assigns each Pod to a node. If a node dies, controllers see actual state differ from desired state and fix it, with no one issuing commands.",
      "## Objects you must be able to draw",
      "A Pod is one or more containers sharing a network namespace and volumes. Pods are mortal and get new IP addresses, so a Service gives them a stable virtual IP and DNS name, load-balancing across Pods selected by label. An Ingress, backed by an ingress controller, routes external HTTP by host and path to Services.",
      "## Probes, resources and pitfalls",
      "A readiness probe decides whether a Pod receives traffic, while a liveness probe decides whether it should be restarted; a too-aggressive liveness probe can cause restart loops. Set resource requests (used for scheduling) and limits (enforced), since exceeding a memory limit gets the container OOM-killed. Secrets are only base64-encoded by default, so restrict access and consider encryption at rest. In interviews, also be honest about operational cost and when a managed PaaS is the better answer."
    ],
    "ja": [
      "## コントロールループの考え方",
      "Kubernetes の土台は、etcd に保存された宣言的な「あるべき状態」と、それを現実に合わせ続けるコントローラです。イメージ X を3レプリカという Deployment を登録すると、Deployment コントローラが ReplicaSet を作り、ReplicaSet が Pod を作り、スケジューラが各 Pod をノードへ割り当てます。ノードが落ちても、コントローラが実際の状態と望ましい状態の差を検知して自動的に修復します。",
      "## 図で説明できるべきオブジェクト",
      "Pod は、ネットワーク名前空間とボリュームを共有する1つ以上のコンテナです。Pod は使い捨てで IP も変わるため、Service が安定した仮想 IP と DNS 名を与え、ラベルで選んだ Pod へ負荷分散します。Ingress は、Ingress コントローラによってホスト名やパスごとに外部の HTTP を Service へ振り分けます。",
      "## プローブ、リソース、落とし穴",
      "readiness プローブは Pod にトラフィックを流すかどうかを、liveness プローブは再起動すべきかどうかを決めます。liveness を厳しくしすぎると再起動ループの原因になります。リソースは、スケジューリングに使われる requests と、強制される limits を設定してください。メモリ上限を超えるとコンテナは OOM Kill されます。Secret は既定では base64 エンコードされているだけなので、アクセス制限や保存時暗号化を検討します。面接では運用コストにも正直に触れ、マネージドな PaaS の方が適切な場面があることも述べましょう。"
    ]
  },
  "iac-cloud": {
    "en": [
      "## Why infrastructure as code works",
      "Declaring infrastructure in files means it goes through pull requests, review and history like application code. Tools such as Terraform compare your configuration with a recorded state and the real world, show a plan of changes, and apply only the difference. That plan step is the safety net, so always read it before applying, especially for resources marked for replacement or destruction.",
      "## AWS pieces that fit together",
      "A typical web stack puts compute (ECS, Lambda or EC2) in private subnets of a VPC across multiple Availability Zones, behind a load balancer. Data lives in RDS or DynamoDB, static assets in S3 served through CloudFront, and asynchronous work flows through SQS or SNS. IAM roles, not long-lived access keys, give each service only the permissions it needs.",
      "## Costs and trade-offs",
      "Surprise bills usually come from data egress, NAT gateways, idle databases and unbounded logs rather than from compute. Serverless removes server management and scales to zero, but cold starts, execution time limits and per-request pricing at high steady traffic can make containers cheaper. Show you can reason about this, not just name services."
    ],
    "ja": [
      "## IaC が機能する理由",
      "インフラをファイルで宣言すると、アプリケーションコードと同じように Pull Request、レビュー、履歴の対象になります。Terraform などのツールは、設定と記録された state と実環境を比較して変更計画（plan）を示し、差分だけを適用します。この plan が安全装置なので、特に置換や削除が予定されているリソースは、適用前に必ず確認します。",
      "## AWS の主要部品のつながり",
      "典型的な Web 構成では、コンピュート（ECS、Lambda、EC2）を VPC のプライベートサブネットに複数 AZ にまたがって置き、ロードバランサの背後に配置します。データは RDS や DynamoDB、静的ファイルは S3 に置いて CloudFront で配信し、非同期処理は SQS や SNS で流します。各サービスには長期のアクセスキーではなく IAM ロールで必要最小限の権限だけを与えます。",
      "## コストとトレードオフ",
      "想定外の請求は、コンピュートよりもデータ転送（egress）、NAT ゲートウェイ、使われていないデータベース、増え続けるログが原因であることが多いです。サーバーレスは管理不要でゼロまでスケールできますが、コールドスタート、実行時間の上限、安定した高トラフィックでのリクエスト課金により、コンテナの方が安くなることもあります。サービス名を列挙するだけでなく、こうした判断を語れることが重要です。"
    ]
  },
  "sre-incidents": {
    "en": [
      "## SLIs, SLOs and error budgets",
      "An SLI is a measurement, such as the fraction of requests that succeed in under 300 ms. An SLO is the target for it, for example 99.9% over 30 days, and the error budget is the remainder: 0.1% is roughly 43 minutes of full outage per month. The budget turns reliability into a shared decision, because while it is healthy the team can ship faster, and when it is spent the priority shifts to stability.",
      "## Running an incident",
      "Good response has clear roles: an incident commander coordinating, someone doing technical investigation and someone handling communication. Mitigate first with whatever restores service fastest, such as rolling back, turning off a flag or failing over, and investigate the root cause afterwards. Keep a timestamped log, since it becomes the post-mortem timeline.",
      "## Blameless post-mortems",
      "People act on the information they had, so the useful question is why the system allowed the mistake to cause harm. A post-mortem lists contributing factors, what went well, detection and recovery times, and concrete action items with owners and dates. Avoid stopping at root cause: real incidents usually have several. Alerts should be actionable and tied to symptoms users feel, otherwise on-call engineers learn to ignore them."
    ],
    "ja": [
      "## SLI、SLO、エラーバジェット",
      "SLI は計測値で、たとえば300ms以内に成功したリクエストの割合です。SLO はその目標で、たとえば30日間で99.9%とします。エラーバジェットは残りの許容量で、0.1%は月あたり約43分の完全停止に相当します。バジェットが健全な間はチームはより速くリリースでき、使い切れば安定性が優先されるため、信頼性がチーム共通の意思決定になります。",
      "## インシデント対応",
      "良い対応には明確な役割があります。全体を調整するインシデントコマンダー、技術調査担当、コミュニケーション担当です。まずロールバック、フラグの無効化、フェイルオーバーなど最も速く復旧できる手段で影響を緩和し、根本原因の調査はその後に行います。タイムスタンプ付きの記録を残しておくと、ポストモーテムの時系列になります。",
      "## ブレームレスなポストモーテム",
      "人は手元の情報に基づいて行動しているので、有益な問いは「なぜシステムはそのミスを被害につなげたのか」です。ポストモーテムには、寄与要因、うまくいった点、検知と復旧までの時間、担当者と期限付きの具体的なアクション項目を書きます。根本原因を1つに絞って終わらせないことも大切で、実際のインシデントは複数の要因が重なっています。アラートはユーザーが感じる症状に基づく対応可能なものにしないと、オンコール担当者が無視するようになります。"
    ]
  }
}
