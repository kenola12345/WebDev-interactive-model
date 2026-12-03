import Journey from '../labs/Journey'
import LoadBalancer from '../labs/LoadBalancer'
import BoxModel from '../labs/BoxModel'
import Sorting from '../labs/Sorting'
import EventLoop from '../labs/EventLoop'
import Flexbox from '../labs/Flexbox'
import BigO from '../labs/BigO'
import { useT } from '../lib/i18n'
import { Bubbling, Layers, IndexScan, TokenBucketViz, StackQueue, DbScaling } from './specials'

const L = (name, desc, extra = {}) => ({ name, desc, ...extra })

// Concepts with a purpose-built scene. Everything else gets the generic tappable concept map.
const SPECIAL = {
  'dom-events': () => <Bubbling />,
  indexes: () => <IndexScan />,
  'rate-limiting': () => <TokenBucketViz />,
  'data-structures': () => <StackQueue />,
  'db-scaling': () => <DbScaling />,
  'layered-architecture': (t) => (
    <Layers layers={[
      L(t('Controller', 'コントローラ'), t('Parses and validates the HTTP request, calls a service, shapes the response. No business rules here.', 'HTTP リクエストを解析・検証し、サービスを呼び出してレスポンスを整形します。ビジネスルールはここに置きません。'), { color: '#7c9cff' }),
      L(t('Service', 'サービス'), t('Business rules, orchestration and transactions. Knows nothing about HTTP.', 'ビジネスルール、オーケストレーション、トランザクションを担います。HTTP のことは知りません。'), { color: '#a78bfa' }),
      L(t('Repository', 'リポジトリ'), t('Persistence only: SQL or ORM calls. Swappable and easy to mock in tests.', '永続化だけを担当します (SQL や ORM の呼び出し)。差し替えやすく、テストでモックしやすい層です。'), { color: '#f472b6' }),
      L(t('Database', 'データベース'), t('Stores the data durably.', 'データを永続的に保存します。'), { color: '#22d3ee' }),
    ]} />
  ),
  'clean-architecture': (t) => (
    <Layers button={t('Show dependency direction', '依存の向きを表示')} oneWay layers={[
      L(t('UI / Frameworks / DB', 'UI / フレームワーク / DB'), t('Details at the edge: web framework, ORM, UI. Easy to replace.', '外側の詳細部分: Web フレームワーク、ORM、UI。置き換えやすい層です。'), { w: 3.6, color: '#f472b6' }),
      L(t('Application use cases', 'アプリケーション ユースケース'), t('Orchestrates the domain for one use case. Depends only on the domain.', '1 つのユースケースのためにドメインを組み合わせます。依存するのはドメインだけです。'), { w: 2.6, color: '#a78bfa' }),
      L(t('Domain entities', 'ドメインエンティティ'), t('Core business rules. Depends on nothing: dependencies point inward.', '中核となるビジネスルール。何にも依存せず、依存は内側に向かいます。'), { w: 1.6, color: '#34d399' }),
    ]} />
  ),
  networking: (t) => (
    <Layers layers={[
      L(t('Application', 'アプリケーション'), t('HTTP, DNS, TLS: what your code talks.', 'HTTP、DNS、TLS など、コードが直接扱うプロトコルです。'), { color: '#7c9cff' }),
      L(t('Transport', 'トランスポート'), t('TCP (reliable, ordered) or UDP (fast, loose). Ports identify the app.', 'TCP (信頼性・順序保証) か UDP (高速・ゆるい) を使います。ポートでアプリを識別します。'), { color: '#a78bfa' }),
      L(t('Internet', 'インターネット'), t('IP addresses and routing between networks.', 'IP アドレスとネットワーク間のルーティングです。'), { color: '#f472b6' }),
      L(t('Link', 'リンク'), t('Ethernet / Wi-Fi frames on the local network.', 'ローカルネットワーク上の Ethernet / Wi-Fi フレームです。'), { color: '#22d3ee' }),
    ]} button={t('Send a packet', 'パケットを送る')} />
  ),
  'test-pyramid': (t) => (
    <Layers button={t('Run the suite', 'テストを実行')} oneWay layers={[
      L(t('End-to-end', 'E2E'), t('Few tests: real browser, critical journeys. Slowest, highest confidence, most flaky.', 'テスト数は少なめ: 実ブラウザで重要な操作を確認します。最も遅く、信頼性は最高ですが不安定になりがちです。'), { w: 1.4, color: '#f87171' }),
      L(t('Integration', '結合'), t('Some tests: modules with a real DB or HTTP. Medium speed and cost.', 'テスト数は中程度: 実 DB や HTTP を使ってモジュール同士を確認します。速度とコストは中間です。'), { w: 2.4, color: '#fbbf24' }),
      L(t('Unit', '単体'), t('Many tests: pure logic. Milliseconds each, cheap to write and run.', 'テスト数は多め: 純粋なロジックを検証します。1 件あたり数ミリ秒で、書くのも実行するのも安価です。'), { w: 3.6, color: '#34d399' }),
    ]} />
  ),
  cicd: (t) => (
    <Layers oneWay button={t('Push a commit', 'コミットをプッシュ')} layers={[
      L(t('Commit', 'コミット'), t('A change is pushed and a pull request opens.', '変更をプッシュし、プルリクエストが作成されます。'), { color: '#7c9cff' }),
      L(t('Build', 'ビルド'), t('Install dependencies, compile, bundle.', '依存関係のインストール、コンパイル、バンドルを行います。'), { color: '#a78bfa' }),
      L(t('Test', 'テスト'), t('Lint, type-check, unit, integration. Fail fast.', 'Lint、型チェック、単体・結合テストを実行します。早く失敗させます。'), { color: '#fbbf24' }),
      L(t('Deploy', 'デプロイ'), t('Ship the same artifact: canary or blue/green.', '同じ成果物をリリースします (カナリアや Blue/Green)。'), { color: '#34d399' }),
      L(t('Monitor', '監視'), t('Watch SLOs; roll back automatically on breach.', 'SLO を監視し、違反したら自動でロールバックします。'), { color: '#22d3ee' }),
    ]} />
  ),
  'rendering-path': (t) => (
    <Layers oneWay button={t('Render a page', 'ページを描画')} layers={[
      L(t('HTML → DOM', 'HTML → DOM'), t('The parser builds the DOM tree. Sync scripts block it.', 'パーサが DOM ツリーを構築します。同期スクリプトはこれをブロックします。'), { color: '#7c9cff' }),
      L(t('CSS → CSSOM', 'CSS → CSSOM'), t('Styles become a tree. CSS blocks rendering.', 'スタイルがツリーになります。CSS はレンダリングをブロックします。'), { color: '#a78bfa' }),
      L(t('Render tree', 'レンダーツリー'), t('DOM + CSSOM, visible nodes only.', 'DOM と CSSOM を合成したもので、表示されるノードのみを含みます。'), { color: '#f472b6' }),
      L(t('Layout', 'レイアウト'), t('Compute size and position of every box (reflow).', 'すべてのボックスの大きさと位置を計算します (リフロー)。'), { color: '#fbbf24' }),
      L(t('Paint', 'ペイント'), t('Fill in pixels: text, colours, images.', 'ピクセルを塗ります: テキスト、色、画像。'), { color: '#fb923c' }),
      L(t('Composite', '合成'), t('Layers are combined on the GPU. transform/opacity stop here.', 'レイヤーを GPU で合成します。transform/opacity はここだけで済みます。'), { color: '#34d399' }),
    ]} />
  ),
}

// Concepts where a full interactive lab is the best visual: embed it right in the page.
const INLINE_LAB = {
  'how-the-web-works': Journey,
  'box-model': BoxModel,
  flexbox: Flexbox,
  'event-loop': EventLoop,
  'big-o': BigO,
  'sorting-search': Sorting,
  scaling: LoadBalancer,
  'load-balancing': LoadBalancer,
}

export default function ConceptViz({ c }) {
  const t = useT()
  const special = SPECIAL[c.id]
  const Lab = INLINE_LAB[c.id]
  return (
    <>
      {special && special(t)}
      {!special && Lab && <Lab />}
    </>
  )
}
