import { LEVELS, trackById } from '../data'
import { useProgress } from '../lib/store'

export default function Track({ id }) {
  const p = useProgress()
  const t = trackById(id)
  if (!t) return <div className="wrap pad"><p>Track not found. <a href="#/learn">Back to Learn</a></p></div>
  const done = t.concepts.filter((c) => p.done[c.id]).length

  return (
    <div className="wrap pad">
      <p className="crumbs"><a href="#/">Home</a> / Stage 0{t.stage}</p>
      <h1>{t.icon} {t.title}</h1>
      <p className="muted">{t.blurb}</p>
      <div className="bar" style={{ margin: '12px 0 4px' }}><i style={{ width: (done / t.concepts.length) * 100 + '%' }} /></div>
      <p className="mini">{done}/{t.concepts.length} complete</p>

      {LEVELS.map((l) => {
        const items = t.concepts.filter((c) => c.level === l.id)
        if (!items.length) return null
        return (
          <section key={l.id} style={{ margin: '22px 0' }}>
            <h2 style={{ color: l.color, fontSize: '1.1rem' }}>{l.label}</h2>
            <div className="grid">
              {items.map((c) => (
                <a key={c.id} href={'#/concept/' + c.id} className="card track" style={{ '--c': l.color }}>
                  <h3>{p.done[c.id] ? '✅ ' : ''}{c.title}</h3>
                  <p style={{ marginBottom: 0 }}>{c.summary}</p>
                </a>
              ))}
            </div>
          </section>
        )
      })}

      <h2 style={{ fontSize: '1.1rem' }}>Authoritative sources</h2>
      <ul>
        {t.sources.map(([label, url]) => (
          <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>
        ))}
      </ul>
    </div>
  )
}
