import { lazy, Suspense, useEffect, useState } from 'react'
import { conceptById, CONCEPTS, trackById, trackL, conceptL, levelOf, levelLabel, LABS, labL } from '../data'
import { actions, useProgress } from '../lib/store'
import { useLang, useT } from '../lib/i18n'
import ExplainBox from '../components/ExplainBox'

// three.js loads only when a concept page is opened.
import { VIZ_IDS } from '../viz/ids'
const ConceptViz = lazy(() => import('../viz/ConceptViz'))

// One concept, laid out along the five learning dimensions.
export default function Concept({ id }) {
  const t = useT()
  const lang = useLang()
  const p = useProgress()
  const c0 = conceptById(id)
  const [picked, setPicked] = useState(null)
  const [active, setActive] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setPicked(null)
    setActive(null)
    if (c0) actions.setLast(c0.id)
  }, [id])

  if (!c0) return <div className="wrap pad"><p>{t('Concept not found. ', 'コンセプトが見つかりません。')}<a href="#/learn">{t('Back to Learn', '学ぶに戻る')}</a></p></div>
  const c = conceptL(c0, lang)
  const tr = trackL(trackById(c.track), lang)
  const l = levelOf(c.level)
  const siblings = CONCEPTS.filter((x) => x.track === c.track).map((x) => conceptL(x, lang))
  const i = siblings.findIndex((x) => x.id === c.id)
  const prev = siblings[i - 1]
  const next = siblings[i + 1]
  const lab0 = c.lab && LABS.find((x) => x.id === c.lab)
  const lab = lab0 && labL(lab0, lang)
  const [mq, opts, ans] = c.mcq || []

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch { /* clipboard unavailable */ }
  }

  const answer = (n) => {
    if (picked !== null) return
    setPicked(n)
    actions.setQuiz(c.id, n === ans)
  }

  return (
    <article className="wrap pad concept">
      <p className="crumbs"><a href="#/learn">{t('Learn', '学ぶ')}</a> / <a href={'#/track/' + tr.id}>{tr.title}</a></p>
      <h1>{c.title}</h1>
      <div className="row" style={{ marginBottom: 12 }}>
        <span className="badge" style={{ color: l.color }}>{levelLabel(l, lang)}</span>
        <span className="badge muted">{c.tool ? t('Tool: changes over time', 'ツール: 時とともに変わる') : t('Foundation: lasting', '基礎: 長く通用する')}</span>
      </div>

      <section className="sec">
        <h2>① {t('Understand', '理解する')}</h2>
        <p style={{ fontSize: '1.05rem' }}>{c.summary}</p>
        <ul className="points">
          {c.points.map((x, n) => (
            <li key={x} className="pt"><span className="pt__n">{n + 1}</span>{x}</li>
          ))}
        </ul>
        {c.deep && (
          <div className="deep">
            <h3 className="deep__title">{t('Deep dive', '詳しく解説')}</h3>
            {c.deep.map((x, i) => (x.startsWith('## ') ? <h4 key={i}>{x.slice(3)}</h4> : <p key={i}>{x}</p>))}
          </div>
        )}
      </section>

      {(VIZ_IDS.has(c.id) || lab) && <section className="sec">
        <h2>② {t('Visualize', '可視化する')}</h2>
        {VIZ_IDS.has(c.id) && <Suspense fallback={<div className="stagebox" style={{ height: 300 }} />}>
          <ConceptViz c={c} />
        </Suspense>}
        {lab && (
          <a className="card" href={'#/lab/' + lab.id} style={{ display: 'block', marginTop: 12 }}>
            <h3>{lab.icon} {lab.title}</h3>
            <p className="mini" style={{ margin: 0 }}>{lab.blurb} {t('Open the full lab →', 'ラボを開く →')}</p>
          </a>
        )}
      </section>}

      {c.code && (
        <section className="sec">
          <h2>③ {t('Implement', '実装する')}</h2>
          <pre className="code"><code>{c.code}</code></pre>
          <button className="btn btn--ghost" style={{ marginTop: 8 }} onClick={copy}>{copied ? t('Copied ✓', 'コピーしました ✓') : t('Copy code', 'コードをコピー')}</button>
        </section>
      )}

      {c.mcq && (
        <section className="sec">
          <h2>④ {t('Practice', '練習する')}</h2>
          <p><b>{mq}</b></p>
          {opts.map((o, n) => (
            <button key={o} className={'opt' + (picked !== null ? (n === ans ? ' ok' : n === picked ? ' no' : '') : '')} onClick={() => answer(n)} aria-disabled={picked !== null}>
              {o}
            </button>
          ))}
          {picked !== null && <p className="mini">{picked === ans ? t('✅ Correct.', '✅ 正解です。') : t('❌ Not quite. Re-read the Understand section.', '❌ 惜しい！「理解する」を読み直してみましょう。')}</p>}
        </section>
      )}

      <section className="sec">
        <h2>⑤ {t('Explain (interview)', '説明する（面接）')}</h2>
        <p className="mini">{t('Answer in your own words, typed or spoken. You get a rating, then the model answer.', '自分の言葉で、入力または音声で答えましょう。評価のあとに解答例が表示されます。')}</p>
        {c.qa.map(([q, a], n) => (
          <ExplainBox key={c.id + n + lang} id={`${c.id}:${n}`} q={q} model={a} />
        ))}
      </section>

      <button className={'btn ' + (p.done[c.id] ? 'btn--ghost' : 'btn--good')} onClick={() => actions.toggleDone(c.id)}>
        {p.done[c.id] ? t('✅ Completed (tap to undo)', '✅ 完了（タップで取り消し）') : t('Mark as complete', '完了にする')}
      </button>

      <div className="pager">
        {prev ? <a className="btn btn--ghost" href={'#/concept/' + prev.id}>{t('← Previous', '← 前へ')}</a> : <span style={{ flex: 1 }} />}
        {next ? <a className="btn btn--ghost" href={'#/concept/' + next.id}>{t('Next →', '次へ →')}</a> : <a className="btn btn--ghost" href={'#/track/' + tr.id}>{t('Track overview', 'トラック一覧')}</a>}
      </div>
    </article>
  )
}
