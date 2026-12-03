import { useEffect, useState } from 'react'
import { conceptById, CONCEPTS, trackById, levelOf, LABS } from '../data'
import { actions, useProgress } from '../lib/store'
import ExplainBox from '../components/ExplainBox'

// One concept, laid out along the five learning dimensions.
export default function Concept({ id }) {
  const p = useProgress()
  const c = conceptById(id)
  const [picked, setPicked] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setPicked(null)
    if (c) actions.setLast(c.id)
  }, [id])

  if (!c) return <div className="wrap pad"><p>Concept not found. <a href="#/learn">Back to Learn</a></p></div>
  const t = trackById(c.track)
  const l = levelOf(c.level)
  const siblings = CONCEPTS.filter((x) => x.track === c.track)
  const i = siblings.findIndex((x) => x.id === c.id)
  const prev = siblings[i - 1]
  const next = siblings[i + 1]
  const lab = c.lab && LABS.find((x) => x.id === c.lab)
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
      <p className="crumbs"><a href="#/learn">Learn</a> / <a href={'#/track/' + t.id}>{t.title}</a></p>
      <h1>{c.title}</h1>
      <div className="row" style={{ marginBottom: 12 }}>
        <span className="badge" style={{ color: l.color }}>{l.label}</span>
        <span className="badge muted">{c.tool ? 'Tool: changes over time' : 'Foundation: lasting'}</span>
      </div>

      <section className="sec">
        <h2>① Understand</h2>
        <p style={{ fontSize: '1.05rem' }}>{c.summary}</p>
        <ul>{c.points.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      {c.code && (
        <section className="sec">
          <h2>② Implement</h2>
          <pre className="code"><code>{c.code}</code></pre>
          <button className="btn btn--ghost" style={{ marginTop: 8 }} onClick={copy}>{copied ? 'Copied ✓' : 'Copy code'}</button>
        </section>
      )}

      {lab && (
        <section className="sec">
          <h2>③ Visualize</h2>
          <a className="card" href={'#/lab/' + lab.id} style={{ display: 'block' }}>
            <h3>{lab.icon} {lab.title}</h3>
            <p className="mini" style={{ margin: 0 }}>{lab.blurb} Open the lab →</p>
          </a>
        </section>
      )}

      {c.mcq && (
        <section className="sec">
          <h2>④ Practice</h2>
          <p><b>{mq}</b></p>
          {opts.map((o, n) => (
            <button key={o} className={'opt' + (picked !== null ? (n === ans ? ' ok' : n === picked ? ' no' : '') : '')} onClick={() => answer(n)} aria-disabled={picked !== null}>
              {o}
            </button>
          ))}
          {picked !== null && <p className="mini">{picked === ans ? '✅ Correct.' : '❌ Not quite. Re-read the Understand section.'}</p>}
        </section>
      )}

      <section className="sec">
        <h2>⑤ Explain (interview)</h2>
        <p className="mini">Answer in your own words, typed or spoken. You get a rating, then the model answer.</p>
        {c.qa.map(([q, a], n) => (
          <ExplainBox key={c.id + n} id={`${c.id}:${n}`} q={q} model={a} />
        ))}
      </section>

      <button className={'btn ' + (p.done[c.id] ? 'btn--ghost' : 'btn--good')} onClick={() => actions.toggleDone(c.id)}>
        {p.done[c.id] ? '✅ Completed (tap to undo)' : 'Mark as complete'}
      </button>

      <div className="pager">
        {prev ? <a className="btn btn--ghost" href={'#/concept/' + prev.id}>← Previous</a> : <span style={{ flex: 1 }} />}
        {next ? <a className="btn btn--ghost" href={'#/concept/' + next.id}>Next →</a> : <a className="btn btn--ghost" href={'#/track/' + t.id}>Track overview</a>}
      </div>
    </article>
  )
}
