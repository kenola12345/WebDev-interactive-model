import { LABS } from '../data'

export default function LabIndex() {
  return (
    <div className="wrap pad">
      <h1>Visual labs</h1>
      <p className="muted">Concepts stick when you can poke them. Drag to orbit the 3D scenes.</p>
      <div className="grid">
        {LABS.map((l) => (
          <a className="card" href={'#/lab/' + l.id} key={l.id}>
            <h3>{l.icon} {l.title} <span className="badge muted">{l.kind}</span></h3>
            <p className="mini" style={{ margin: 0 }}>{l.blurb}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
