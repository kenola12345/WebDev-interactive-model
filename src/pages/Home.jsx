import { lazy, Suspense, useMemo } from 'react'
import { STAGES, TRACKS, CONCEPTS, CARDS, conceptById, LABS } from '../data'
import { useProgress } from '../lib/store'

const Galaxy = lazy(() => import('../three/Galaxy'))

const DIMS = [
  ['Understand', 'Concepts, terminology and how things work inside.'],
  ['Implement', 'Real code and the trade-offs behind it.'],
  ['Visualize', 'Interactive 3D and 2D labs.'],
  ['Practice', 'Knowledge checks and design challenges.'],
  ['Explain', 'Interview answers in your own words.'],
]

export default function Home() {
  const p = useProgress()
  const doneCount = CONCEPTS.filter((c) => p.done[c.id]).length
  const pct = Math.round((doneCount / CONCEPTS.length) * 100)
  const last = p.last && conceptById(p.last)
  const daily = useMemo(() => CARDS[Math.floor(Math.random() * CARDS.length)], [])

  return (
    <>
      <section className="hero" aria-label="Interactive map of the curriculum">
        <Suspense fallback={null}>
          <Galaxy />
        </Suspense>
      </section>

      <div className="wrap pad">
        <h1>Web Engineering Academy</h1>
        <p className="muted" style={{ maxWidth: '52ch' }}>From HTML to system design. Learn it, build it, see it in 3D, then explain it in an interview. Tap a planet above to open a track.</p>
        <div className="row" style={{ marginBottom: 20 }}>
          <a className="btn" href="#/learn">Start learning</a>
          <a className="btn btn--ghost" href="#/practice">Interview practice</a>
        </div>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b>{doneCount} / {CONCEPTS.length} concepts complete</b>
            <span className="muted">{pct}%</span>
          </div>
          <div className="bar" style={{ margin: '10px 0' }}><i style={{ width: pct + '%' }} /></div>
          <p className="mini" style={{ margin: 0 }}>
            Progress is saved only in this browser (no account, no backend).
            {last && <> · <a href={'#/concept/' + last.id}>Continue: {last.title}</a></>}
          </p>
        </div>

        <h2>Five ways to learn every topic</h2>
        <div className="dims">
          {DIMS.map(([t, d]) => (
            <div className="card" key={t}><b>{t}</b><span className="mini">{d}</span></div>
          ))}
        </div>

        <h2>Curriculum</h2>
        {STAGES.map((s) => (
          <section className="stage" key={s.n}>
            <div className="stage__head">
              <span className="stage__n">0{s.n}</span>
              <div>
                <h3 style={{ margin: 0 }}>{s.title} <span className="muted" style={{ fontWeight: 400 }}>· {s.level}</span></h3>
                <p className="mini" style={{ margin: 0 }}>{s.blurb}</p>
              </div>
            </div>
            <div className="grid">
              {TRACKS.filter((t) => t.stage === s.n).map((t) => {
                const done = t.concepts.filter((c) => p.done[c.id]).length
                return (
                  <a key={t.id} className="card track" style={{ '--c': t.color }} href={'#/track/' + t.id}>
                    <h3><span aria-hidden="true">{t.icon}</span> {t.title}</h3>
                    <p>{t.blurb}</p>
                    <div className="bar"><i style={{ width: (done / t.concepts.length) * 100 + '%' }} /></div>
                    <span className="mini">{done}/{t.concepts.length} done</span>
                  </a>
                )
              })}
            </div>
          </section>
        ))}

        <h2>Question of the moment</h2>
        <details className="qa">
          <summary>{daily.q}</summary>
          <div>{daily.a} <a href={'#/concept/' + daily.concept}>Open concept →</a></div>
        </details>

        <h2 style={{ marginTop: 28 }}>Interactive labs</h2>
        <div className="grid">
          {LABS.map((l) => (
            <a className="card" href={'#/lab/' + l.id} key={l.id}>
              <h3>{l.icon} {l.title} <span className="badge muted">{l.kind}</span></h3>
              <p className="mini" style={{ margin: 0 }}>{l.blurb}</p>
            </a>
          ))}
        </div>
        <p className="mini" style={{ marginTop: 28 }}>
          Content is curated from MDN, web.dev, react.dev, Node.js docs, OWASP, W3C, the AWS and Google SRE guides and well-known engineering books. Each track links its sources. Verify version-specific details in the official docs.
        </p>
      </div>
    </>
  )
}
