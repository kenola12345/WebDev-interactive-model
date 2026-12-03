import { useState } from 'react'
import { FRAMEWORKS, FW_CATS } from '../data/frameworks'

export default function Frameworks() {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const list = FRAMEWORKS.filter(
    (f) => (cat === 'all' || f.cat === cat) && (f.name + f.line + f.lang).toLowerCase().includes(q.toLowerCase()),
  )
  return (
    <div className="wrap pad">
      <h1>Popular stacks</h1>
      <p className="muted">Know what each tool is for and the trade-off you accepted by choosing it. That is the interview answer.</p>
      <input className="search" type="search" placeholder="Search frameworks" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search frameworks" />
      <div className="chips">
        <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
        {FW_CATS.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid">
        {list.map((f) => (
          <div className="card" key={f.name}>
            <h3>{f.name} <span className="badge muted">{f.lang}</span></h3>
            <p className="mini" style={{ color: 'var(--fg)' }}>{f.line}</p>
            <p className="mini"><b style={{ color: 'var(--good)' }}>Strengths:</b> {f.pros}</p>
            <p className="mini"><b style={{ color: 'var(--bad)' }}>Trade-offs:</b> {f.cons}</p>
            <p className="mini" style={{ margin: 0 }}><b>Pick when:</b> {f.use}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
