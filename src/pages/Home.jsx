import { lazy, Suspense, useMemo } from 'react'
import { STAGES, TRACKS, CONCEPTS, conceptById, conceptL, LABS, trackL, stageL, labL, cardsFor } from '../data'
import { useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'

const Galaxy = lazy(() => import('../three/Galaxy'))

export default function Home() {
  const t = useT()
  const lang = useLang()
  const p = useProgress()
  const doneCount = CONCEPTS.filter((c) => p.done[c.id]).length
  const pct = Math.round((doneCount / CONCEPTS.length) * 100)
  const last = p.last && conceptById(p.last)
  const cards = useMemo(() => cardsFor(lang), [lang])
  const idx = useMemo(() => Math.floor(Math.random() * cards.length), [])
  const daily = cards[idx]

  const DIMS = [
    [t('Understand', '理解する'), t('Concepts, terminology and how things work inside.', '概念・用語・内部の仕組み。')],
    [t('Implement', '実装する'), t('Real code and the trade-offs behind it.', '実際のコードとトレードオフ。')],
    [t('Visualize', '可視化する'), t('Interactive 3D and 2D labs.', 'インタラクティブな3D/2Dラボ。')],
    [t('Practice', '練習する'), t('Knowledge checks and design challenges.', '理解度チェックと設計課題。')],
    [t('Explain', '説明する'), t('Interview answers in your own words.', '面接の回答を自分の言葉で。')],
  ]
  const lastL = last && conceptL(last, lang)

  return (
    <>
      <section className="hero" aria-label={t('Interactive map of the curriculum', 'カリキュラムのインタラクティブマップ')}>
        <Suspense fallback={null}>
          <Galaxy />
        </Suspense>
      </section>

      <div className="wrap pad">
        <h1>{t('Web Engineering Academy', 'Web エンジニアリング・アカデミー')}</h1>
        <p className="muted" style={{ maxWidth: '52ch' }}>
          {t(
            'From HTML to system design. Learn it, build it, see it in 3D, then explain it in an interview. Tap a planet above to open a track.',
            'HTMLからシステム設計まで。学び、作り、3Dで見て、面接で説明できるようになります。上の惑星をタップしてトラックを開きましょう。',
          )}
        </p>
        <div className="row" style={{ marginBottom: 20 }}>
          <a className="btn" href="#/learn">{t('Start learning', '学習を始める')}</a>
          <a className="btn btn--ghost" href="#/practice">{t('Interview practice', '面接練習')}</a>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b>{t(`${doneCount} / ${CONCEPTS.length} concepts complete`, `${doneCount} / ${CONCEPTS.length} コンセプト完了`)}</b>
            <span className="muted">{pct}%</span>
          </div>
          <div className="bar" style={{ margin: '10px 0' }}><i style={{ width: pct + '%' }} /></div>
          <p className="mini" style={{ margin: 0 }}>
            {t('Progress is saved only in this browser (no account, no backend).', '進捗はこのブラウザにのみ保存されます（アカウント・バックエンド不要）。')}
            {lastL && <> · <a href={'#/concept/' + last.id}>{t('Continue: ', '続きから: ')}{lastL.title}</a></>}
          </p>
        </div>

        <h2>{t('Five ways to learn every topic', 'すべてのトピックを5つの方法で学ぶ')}</h2>
        <div className="dims">
          {DIMS.map(([title, d]) => (
            <div className="card" key={title}><b>{title}</b><span className="mini">{d}</span></div>
          ))}
        </div>

        <h2>{t('Curriculum', 'カリキュラム')}</h2>
        {STAGES.map((st) => {
          const s = stageL(st, lang)
          return (
            <section className="stage" key={s.n}>
              <div className="stage__head">
                <span className="stage__n">0{s.n}</span>
                <div>
                  <h3 style={{ margin: 0 }}>{s.title} <span className="muted" style={{ fontWeight: 400 }}>· {s.level}</span></h3>
                  <p className="mini" style={{ margin: 0 }}>{s.blurb}</p>
                </div>
              </div>
              <div className="grid">
                {TRACKS.filter((tr) => tr.stage === s.n).map((tr0) => {
                  const tr = trackL(tr0, lang)
                  const done = tr.concepts.filter((c) => p.done[c.id]).length
                  return (
                    <a key={tr.id} className="card track" style={{ '--c': tr.color }} href={'#/track/' + tr.id}>
                      <h3><span aria-hidden="true">{tr.icon}</span> {tr.title}</h3>
                      <p>{tr.blurb}</p>
                      <div className="bar"><i style={{ width: (done / tr.concepts.length) * 100 + '%' }} /></div>
                      <span className="mini">{t(`${done}/${tr.concepts.length} done`, `${done}/${tr.concepts.length} 完了`)}</span>
                    </a>
                  )
                })}
              </div>
            </section>
          )
        })}

        {daily && (
          <>
            <h2>{t('Question of the moment', '今日の質問')}</h2>
            <details className="qa">
              <summary>{daily.q}</summary>
              <div>{daily.a} <a href={'#/concept/' + daily.concept}>{t('Open concept →', 'コンセプトを開く →')}</a></div>
            </details>
          </>
        )}

        <h2 style={{ marginTop: 28 }}>{t('Interactive labs', 'インタラクティブラボ')}</h2>
        <div className="grid">
          {LABS.map((l0) => {
            const l = labL(l0, lang)
            return (
              <a className="card" href={'#/lab/' + l.id} key={l.id}>
                <h3>{l.icon} {l.title} <span className="badge muted">{l.kind}</span></h3>
                <p className="mini" style={{ margin: 0 }}>{l.blurb}</p>
              </a>
            )
          })}
        </div>
        <p className="mini" style={{ marginTop: 28 }}>
          {t(
            'Content is curated from MDN, web.dev, react.dev, Node.js docs, OWASP, W3C, the AWS and Google SRE guides and well-known engineering books. Each track links its sources. Verify version-specific details in the official docs.',
            'コンテンツは MDN、web.dev、react.dev、Node.js ドキュメント、OWASP、W3C、AWS・Google SRE のガイド、定評のある技術書をもとに構成しています。各トラックに出典リンクがあります。バージョン依存の詳細は公式ドキュメントで確認してください。',
          )}
        </p>
      </div>
    </>
  )
}

