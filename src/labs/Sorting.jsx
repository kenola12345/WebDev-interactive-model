import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import Stage from '../three/Stage'

const N = 24
const swap = (a, i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t }

// Each algorithm is a generator that mutates the array in place and yields what it is doing.
function* bubble(a) {
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a.length - i - 1; j++) {
      yield { cmp: [j, j + 1] }
      if (a[j] > a[j + 1]) { swap(a, j, j + 1); yield { swap: [j, j + 1] } }
    }
}
function* insertion(a) {
  for (let i = 1; i < a.length; i++) {
    let j = i
    while (j > 0) {
      yield { cmp: [j - 1, j] }
      if (a[j - 1] > a[j]) { swap(a, j - 1, j); yield { swap: [j - 1, j] }; j-- } else break
    }
  }
}
function* selection(a) {
  for (let i = 0; i < a.length; i++) {
    let m = i
    for (let j = i + 1; j < a.length; j++) {
      yield { cmp: [m, j] }
      if (a[j] < a[m]) m = j
    }
    if (m !== i) { swap(a, i, m); yield { swap: [i, m] } }
  }
}
function* quick(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return
  const p = a[hi]
  let i = lo
  for (let j = lo; j < hi; j++) {
    yield { cmp: [j, hi] }
    if (a[j] < p) { swap(a, i, j); yield { swap: [i, j] }; i++ }
  }
  swap(a, i, hi)
  yield { swap: [i, hi] }
  yield* quick(a, lo, i - 1)
  yield* quick(a, i + 1, hi)
}

const ALGOS = {
  bubble: { fn: bubble, name: 'Bubble sort', big: 'O(n²)', note: 'Swaps neighbours repeatedly. Simple, slow.' },
  insertion: { fn: insertion, name: 'Insertion sort', big: 'O(n²), O(n) if nearly sorted', note: 'Great for small or nearly-sorted data.' },
  selection: { fn: selection, name: 'Selection sort', big: 'O(n²)', note: 'Few swaps, but always scans everything.' },
  quick: { fn: quick, name: 'Quick sort', big: 'O(n log n) avg, O(n²) worst', note: 'Partitions around a pivot, in place.' },
}

const shuffled = () => {
  const a = Array.from({ length: N }, (_, i) => i + 1)
  for (let i = N - 1; i > 0; i--) swap(a, i, Math.floor(Math.random() * (i + 1)))
  return a
}

function Bars({ sim, speed }) {
  const meshes = useRef([])
  const acc = useRef(0)
  const tick = useRef(0)

  useFrame((_, dt) => {
    acc.current += dt * speed
    while (acc.current >= 1 && sim.current.gen && !sim.current.done) {
      acc.current -= 1
      const r = sim.current.gen.next()
      if (r.done) { sim.current.done = true; sim.current.hl = {} ; break }
      sim.current.hl = r.value
      if (r.value.cmp) sim.current.cmps++
      if (r.value.swap) sim.current.swaps++
    }
    if (sim.current.done) acc.current = 0
    const { arr, hl } = sim.current
    arr.forEach((v, i) => {
      const m = meshes.current[i]
      if (!m) return
      const h = v * 0.13
      m.scale.y += (h - m.scale.y) * 0.35
      m.position.y = m.scale.y / 2
      const isSwap = hl?.swap?.includes(i)
      const isCmp = hl?.cmp?.includes(i)
      m.material.color.set(sim.current.done ? '#34d399' : isSwap ? '#f87171' : isCmp ? '#fbbf24' : '#7c9cff')
    })
    tick.current += dt
    if (tick.current > 0.15) { tick.current = 0; sim.current.sync?.() }
  })

  return (
    <group position={[0, -1.4, 0]}>
      {Array.from({ length: N }, (_, i) => (
        <mesh key={i} ref={(m) => (meshes.current[i] = m)} position={[(i - (N - 1) / 2) * 0.27, 0.1, 0]}>
          <boxGeometry args={[0.21, 1, 0.21]} />
          <meshStandardMaterial color="#7c9cff" />
        </mesh>
      ))}
    </group>
  )
}

export default function Sorting() {
  const [algo, setAlgo] = useState('quick')
  const [speed, setSpeed] = useState(25)
  const [counts, setCounts] = useState({ cmps: 0, swaps: 0, done: false })
  const sim = useRef({ arr: shuffled(), gen: null, done: false, hl: {}, cmps: 0, swaps: 0 })

  const start = (a = algo, fresh = true) => {
    const s = sim.current
    if (fresh) s.arr = shuffled()
    s.gen = ALGOS[a].fn(s.arr)
    s.done = false
    s.hl = {}
    s.cmps = 0
    s.swaps = 0
  }
  useEffect(() => {
    sim.current.sync = () => setCounts({ cmps: sim.current.cmps, swaps: sim.current.swaps, done: sim.current.done })
    start(algo, true)
  }, [algo]) // eslint-disable-line react-hooks/exhaustive-deps

  const a = ALGOS[algo]
  return (
    <>
      <Stage halfW={3.5} halfH={2.3} elev={0.35}>
        <Bars sim={sim} speed={speed} />
      </Stage>
      <div className="controls">
        <label>Algorithm
          <select value={algo} onChange={(e) => setAlgo(e.target.value)}>
            {Object.entries(ALGOS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
          </select>
        </label>
        <label>Speed: {speed} steps/s<input type="range" min="2" max="120" value={speed} onChange={(e) => setSpeed(+e.target.value)} /></label>
      </div>
      <div className="row">
        <button className="btn" onClick={() => start(algo, true)}>Shuffle and run</button>
      </div>
      <div className="card stat" style={{ marginTop: 12 }}>
        <div><b>{counts.cmps}</b>comparisons</div>
        <div><b>{counts.swaps}</b>swaps</div>
        <div><b>{counts.done ? 'Done' : 'Running'}</b>status</div>
      </div>
      <p className="hint"><b>{a.name}</b>: {a.big}. {a.note} Yellow = comparing, red = swapping.</p>
    </>
  )
}
