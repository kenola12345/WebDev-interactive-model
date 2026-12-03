import { useState } from 'react'
import { CONCEPTS, LEVELS, levelOf, trackById } from '../data'
import { useProgress } from '../lib/store'

// Searchable list of every concept, filterable by level and by foundation vs tool.
export default function Learn() {
  const p = useProgress()
  const [q, setQ] = useState('')
  const [lvl, setLvl] = useState('all')
  const [kind, setKind] = useState('all')

  const list = CONCEPTS.filter((c) => {
    if (lvl !== 'all' && c.level !== lvl) return false
    if (kind === 'foundation' && c.tool) return false
    if (kind === 'tool' && !c.tool) return false
    const hay = (c.title + ' ' + c.summary + ' ' + c.points.join(' ')).toLowerCase()
    return hay.includes(q.toLowerCase())
  })

  return (
    <div className="wrap pad">
      <h1>Learn</h1>
      <p className="muted">{CONCEPTS.length} concepts. Foundations last decades; tools change, so learn the idea before the framework.</p>
      <input className="search" type="search" placeholder="Search concepts (e.g. closure, index, CORS)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search concepts" />
      <div className="chips" role="group" aria-label="Level">
        <button className="chip" aria-pressed={lvl === 'all'} onClick={() => setLvl('all')}>All levels</button>
        {LEVELS.map((l) => (
          <button key={l.id} className="chip" aria-pressed={lvl === l.id} onClick={() => setLvl(l.id)}>{l.label}</button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Kind">
        {['all', 'foundation', 'tool'].map((k) => (
          <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k === 'all' ? 'Foundations + tools' : k === 'foundation' ? 'Foundations' : 'Tools'}
          </button>
        ))}
      </div>
      <p className="mini">{list.length} results · <a href="#/">Browse by stage</a></p>
      <div className="grid">
        {list.map((c) => {
          const t = trackById(c.track)
          const l = levelOf(c.level)
          return (
            <a key={c.id} href={'#/concept/' + c.id} className="card track" style={{ '--c': t.color }}>
              <h3>{p.done[c.id] ? '✅ ' : ''}{c.title}</h3>
              <p>{c.summary}</p>
              <span className="badge" style={{ color: l.color }}>{l.label}</span>{' '}
              <span className="mini">{t.icon} {t.title}{c.tool ? ' · tool' : ''}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
