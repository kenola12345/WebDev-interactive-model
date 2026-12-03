import web from './tracks/web'
import css from './tracks/css'
import js from './tracks/js'
import react from './tracks/react'
import uiux from './tracks/uiux'
import backend from './tracks/backend'
import data from './tracks/data'
import distributed from './tracks/distributed'
import quality from './tracks/quality'
import sysdesign from './tracks/sysdesign'
import devops from './tracks/devops'
import eng from './tracks/eng'
import cs from './tracks/cs'

export { LEVELS, levelOf } from './helpers'

export const STAGES = [
  { n: 1, title: 'Web foundations', level: 'Beginner', blurb: 'HTML, CSS, JavaScript, the DOM, rendering, HTTP, DNS, Git, accessibility.', ja: { title: 'Web基礎', level: '初級', blurb: 'HTML、CSS、JavaScript、DOM、レンダリング、HTTP、DNS、Git、アクセシビリティ。' } },
  { n: 2, title: 'Modern frontend', level: 'Intermediate', blurb: 'TypeScript, React, state, Next.js, responsive design, UI/UX.', ja: { title: 'モダンフロントエンド', level: '中級', blurb: 'TypeScript、React、状態管理、Next.js、レスポンシブデザイン、UI/UX。' } },
  { n: 3, title: 'Backend engineering', level: 'Intermediate', blurb: 'Node.js, REST/GraphQL, layers, auth, SQL, PostgreSQL, Redis, caching.', ja: { title: 'バックエンド開発', level: '中級', blurb: 'Node.js、REST/GraphQL、レイヤー設計、認証、SQL、PostgreSQL、Redis、キャッシュ。' } },
  { n: 4, title: 'Advanced engineering', level: 'Advanced', blurb: 'Event-driven design, queues, microservices, concurrency, observability, testing, security.', ja: { title: 'アドバンスド・エンジニアリング', level: '上級', blurb: 'イベント駆動設計、キュー、マイクロサービス、並行処理、可観測性、テスト、セキュリティ。' } },
  { n: 5, title: 'Professional engineering', level: 'Professional', blurb: 'System design, cloud, Docker, Kubernetes, CI/CD, incidents, leadership.', ja: { title: 'プロフェッショナル・エンジニアリング', level: 'プロ', blurb: 'システム設計、クラウド、Docker、Kubernetes、CI/CD、インシデント対応、リーダーシップ。' } },
  { n: 6, title: 'Computer science', level: 'All levels', blurb: 'Data structures, algorithms, Big O, OS, networking, compilers.', ja: { title: 'コンピュータサイエンス', level: '全レベル', blurb: 'データ構造、アルゴリズム、計算量、OS、ネットワーク、コンパイラ。' } },
]

export const TRACKS = [web, css, js, react, uiux, backend, data, distributed, quality, sysdesign, devops, eng, cs]

export const CONCEPTS = TRACKS.flatMap((t) =>
  t.concepts.map((c, i) => ({ ...c, track: t.id, stage: t.stage, order: i })),
)

export const trackById = (id) => TRACKS.find((t) => t.id === id)
export const conceptById = (id) => CONCEPTS.find((c) => c.id === id)

// Every explain-it question as a flashcard
export const CARDS = CONCEPTS.flatMap((c) =>
  c.qa.map(([q, a], i) => ({ id: `${c.id}:${i}`, q, a, concept: c.id, track: c.track, level: c.level })),
)

export const MCQS = CONCEPTS.filter((c) => c.mcq).map((c) => ({
  id: c.id,
  concept: c.title,
  track: c.track,
  q: c.mcq[0],
  options: c.mcq[1],
  answer: c.mcq[2],
}))

export const LABS = [
  { id: 'journey', title: 'Request Journey', icon: '🚀', kind: '3D', blurb: 'Follow one HTTP request through DNS, CDN, load balancer, app, cache and database.', ja: { title: 'リクエストの旅', blurb: '1つのHTTPリクエストが DNS、CDN、ロードバランサー、アプリ、キャッシュ、DBを通る様子を追います。' } },
  { id: 'loadbalancer', title: 'Load Balancer Sim', icon: '⚖️', kind: '3D', blurb: 'Tune servers, traffic and algorithms. Kill a node and watch health checks reroute.', ja: { title: 'ロードバランサー・シミュレーター', blurb: 'サーバー数、トラフィック、アルゴリズムを調整。ノードを落としてヘルスチェックの動きを確認します。' } },
  { id: 'boxmodel', title: 'Box Model Explorer', icon: '📦', kind: '3D', blurb: 'Explode content, padding, border and margin layers in 3D.', ja: { title: 'ボックスモデル・エクスプローラー', blurb: 'content・padding・border・margin の各層を3Dで分解して見ます。' } },
  { id: 'sorting', title: 'Sorting in 3D', icon: '📊', kind: '3D', blurb: 'Watch bubble, insertion, selection and quick sort race through data.', ja: { title: '3Dソート', blurb: 'バブル、挿入、選択、クイックソートの動きを見比べます。' } },
  { id: 'eventloop', title: 'Event Loop Stepper', icon: '🔁', kind: '2D', blurb: 'Step through the call stack, microtasks and macrotasks.', ja: { title: 'イベントループ・ステッパー', blurb: 'コールスタック、マイクロタスク、マクロタスクを1ステップずつ確認します。' } },
  { id: 'flexbox', title: 'Flexbox Playground', icon: '🧩', kind: '2D', blurb: 'Change flex properties live and copy the CSS.', ja: { title: 'Flexbox プレイグラウンド', blurb: 'flex のプロパティを変更して、生成されるCSSをコピーできます。' } },
  { id: 'bigo', title: 'Big-O Visualizer', icon: '📈', kind: '2D', blurb: 'Compare growth curves and operation counts as n grows.', ja: { title: 'Big-O ビジュアライザー', blurb: 'n が増えるときの増加曲線と操作回数を比較します。' } },
]


// ---------------------------------------------------------------------------
// Japanese layer. Files in ./ja are optional: anything missing falls back to English.
// ---------------------------------------------------------------------------
const globbed = import.meta.glob('./ja/tracks/*.js', { eager: true })
const JA = Object.fromEntries(Object.entries(globbed).map(([p, m]) => [p.split('/').pop().replace('.js', ''), m.default]))
const deepG = import.meta.glob('./deep/*.js', { eager: true })
const DEEP = Object.assign({}, ...Object.values(deepG).map((m) => m.default))
const jaFw = Object.values(import.meta.glob('./ja/frameworks.js', { eager: true }))[0]?.default
const jaCh = Object.values(import.meta.glob('./ja/challenges.js', { eager: true }))[0]?.default

const isJa = (lang) => lang === 'ja'

export const trackL = (t, lang) => (isJa(lang) && JA[t.id] ? { ...t, title: JA[t.id].title ?? t.title, blurb: JA[t.id].blurb ?? t.blurb } : t)

export function conceptL(c, lang) {
  const j = isJa(lang) && JA[c.track]?.concepts?.[c.id]
  if (!j) return { ...c, deep: DEEP[c.id]?.en }
  return {
    ...c,
    title: j.title ?? c.title,
    summary: j.summary ?? c.summary,
    points: j.points ?? c.points,
    qa: j.qa ?? c.qa,
    deep: DEEP[c.id]?.ja ?? DEEP[c.id]?.en,
    mcq: c.mcq && j.mcq ? [j.mcq[0], j.mcq[1], c.mcq[2]] : c.mcq,
  }
}

export const stageL = (s, lang) => (isJa(lang) && s.ja ? { ...s, ...s.ja } : s)
export const labL = (l, lang) => (isJa(lang) && l.ja ? { ...l, ...l.ja } : l)
export const levelLabel = (l, lang) => (isJa(lang) && l.ja ? l.ja : l.label)

export const fwCat = (c, lang) => (isJa(lang) && jaFw?.cats?.[c]) || c
export const fwL = (f, lang) => (isJa(lang) && jaFw?.items?.[f.name] ? { ...f, ...jaFw.items[f.name] } : f)
export const challengeL = (c, lang) => (isJa(lang) && jaCh?.[c.id] ? { ...c, ...jaCh[c.id] } : c)

export const cardsFor = (lang) =>
  CONCEPTS.flatMap((c) => {
    const lc = conceptL(c, lang)
    return lc.qa.map(([q, a], i) => ({ id: `${c.id}:${i}`, q, a, concept: c.id, track: c.track, level: c.level }))
  })

export const mcqsFor = (lang) =>
  CONCEPTS.filter((c) => c.mcq).map((c) => {
    const lc = conceptL(c, lang)
    return { id: c.id, concept: lc.title, track: c.track, q: lc.mcq[0], options: lc.mcq[1], answer: c.mcq[2] }
  })
