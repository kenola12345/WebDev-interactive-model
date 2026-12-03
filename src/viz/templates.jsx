// Config-driven 3D templates for concept visuals.
//
// Every user-visible string in a config is either a plain string or a bilingual pair ['English', '日本語'].
// Keep 3D labels short: <= 22 characters in English, <= 12 in Japanese.
//
//  <Sequence actors variants />   message sequence between actors (handshakes, auth flows, races, ...)
//  <Flow nodes edges scenarios /> boxes and arrows, a packet walks a chosen path
//  <Compare modes />              A/B morph: blocks move/appear/disappear when you switch mode
//  <Gantt modes />                bars on a time axis (parallel vs sequential, request timelines)
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import Stage from '../three/Stage'
import Label from '../three/Label'
import { Block, Caption, useTx } from './parts'

const TONES = { ok: '#34d399', bad: '#f87171', warn: '#fbbf24', info: '#7c9cff' }
const PALETTE = ['#7c9cff', '#a78bfa', '#f472b6', '#22d3ee', '#fb923c', '#34d399']

const Chips = ({ items, value, onChange }) => (
  <div className="chips" role="group">
    {items.map((l, i) => (
      <button key={i} type="button" className="chip" aria-pressed={value === i} onClick={() => onChange(i)}>{l}</button>
    ))}
  </div>
)

/* ------------------------------------------------------------------ Sequence */
/**
 * actors:   [[en, ja], ...]
 * variants: [{ label: [en, ja], steps: [{ from, to, msg: [en, ja], note: [en, ja], tone?: 'ok'|'bad'|'warn'|'info' }] }]
 *           from === to draws a self-message (e.g. "server validates").
 */
export function Sequence({ actors, variants }) {
  const tx = useTx()
  const [vi, setVi] = useState(0)
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const v = variants[vi]
  const rows = v.steps.length
  const n = actors.length
  const gapX = n > 1 ? Math.min(2.4, 6.2 / (n - 1)) : 2
  const X = (i) => (i - (n - 1) / 2) * gapX
  const rowGap = 0.85
  const top = ((rows - 1) * rowGap) / 2
  const Y = (k) => top - k * rowGap
  const headY = top + 0.95
  const bottom = Y(rows - 1) - 0.5

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => {
      if (step + 1 < rows) setStep(step + 1)
      else setPlaying(false)
    }, 1300)
    return () => clearTimeout(id)
  }, [playing, step, rows])

  const pick = (i) => { setVi(i); setStep(-1); setPlaying(false) }
  const play = () => { setStep(0); setPlaying(true) }
  const cur = step >= 0 ? v.steps[step] : null

  return (
    <>
      <Stage halfW={Math.max(3.2, ((n - 1) * gapX) / 2 + 1.5)} halfH={(headY - bottom) / 2 + 0.3} elev={0.06} height={Math.min(480, 130 + rows * 58)} limit={{ az: 0.5, pol: 0.25 }}>
        <group position={[0, -(headY + bottom) / 2, 0]}>
          {actors.map((a, i) => (
            <group key={i}>
              <Block position={[X(i), headY, 0]} size={[1.5, 0.5, 0.3]} color={PALETTE[i % PALETTE.length]} label={tx(a)} labelH={0.3} active={cur && (cur.from === i || cur.to === i)} />
              <Line points={[[X(i), headY - 0.3, 0], [X(i), bottom, 0]]} color="#34406a" lineWidth={1.2} dashed dashSize={0.12} gapSize={0.1} />
            </group>
          ))}
          {v.steps.map((s, k) => (
            <Arrow key={vi + '-' + k} x1={X(s.from)} x2={X(s.to)} y={Y(k)} msg={tx(s.msg)} tone={s.tone} state={k < step ? 'done' : k === step ? 'now' : step < 0 ? 'idle' : 'later'} />
          ))}
          {cur && <Packet key={vi + '-' + step} x1={X(cur.from)} x2={X(cur.to)} y={Y(step)} />}
        </group>
      </Stage>
      <div className="row" style={{ margin: '10px 0' }}>
        <button className="btn" onClick={play}>{tx(['▶ Play', '▶ 再生'])}</button>
        <button className="btn btn--ghost" onClick={() => { setPlaying(false); setStep((s) => Math.max(-1, s - 1)) }} disabled={step < 0}>{tx(['← Back', '← 戻る'])}</button>
        <button className="btn btn--ghost" onClick={() => { setPlaying(false); setStep((s) => Math.min(rows - 1, s + 1)) }} disabled={step >= rows - 1}>{tx(['Next →', '次へ →'])}</button>
      </div>
      {variants.length > 1 && <Chips items={variants.map((x) => tx(x.label))} value={vi} onChange={pick} />}
      <Caption>{cur ? <><b>{step + 1}/{rows}.</b> {tx(cur.note)}</> : <span className="muted">{tx(['Press Play or Next to walk through it step by step.', '「再生」または「次へ」で1ステップずつ確認できます。'])}</span>}</Caption>
    </>
  )
}

function Arrow({ x1, x2, y, msg, tone, state }) {
  const self = x1 === x2
  const color = TONES[tone] || '#7c9cff'
  const op = state === 'now' ? 1 : state === 'done' ? 0.75 : state === 'idle' ? 0.6 : 0.22
  const dir = self ? -1 : Math.sign(x2 - x1)
  const endX = self ? x1 : x2 - dir * 0.08
  const pts = self ? [[x1, y, 0], [x1 + 0.7, y, 0], [x1 + 0.7, y - 0.35, 0], [x1, y - 0.35, 0]] : [[x1, y, 0], [endX, y, 0]]
  const tipY = self ? y - 0.35 : y
  return (
    <group>
      <Line points={pts} color={color} lineWidth={state === 'now' ? 3.2 : 1.8} transparent opacity={op} />
      <mesh position={[endX, tipY, 0]} rotation={[0, 0, dir > 0 ? -Math.PI / 2 : Math.PI / 2]}>
        <coneGeometry args={[0.09, 0.22, 10]} />
        <meshBasicMaterial color={color} transparent opacity={op} />
      </mesh>
      <group visible={state !== 'later' || true}>
        <Label text={msg} position={[self ? x1 + 1.35 : (x1 + x2) / 2, y + (self ? -0.1 : 0.22), 0.05]} height={0.27} color={state === 'later' ? '#6c7799' : '#ffffff'} />
      </group>
    </group>
  )
}

function Packet({ x1, x2, y }) {
  const ref = useRef()
  const t0 = useRef(performance.now())
  useFrame(() => {
    const p = Math.min(1, (performance.now() - t0.current) / 800)
    const e = 1 - (1 - p) ** 3
    ref.current.position.set(x1 + (x2 - x1) * e, y, 0.1)
  })
  return (
    <mesh ref={ref} position={[x1, y, 0.1]}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  )
}

/* ---------------------------------------------------------------------- Flow */
/**
 * nodes:     [{ id, label: [en, ja], pos: [x, y], color?, size?: [w, h] }]   x in [-3.2, 3.2], y in [-2.2, 2.2]
 * edges:     [[fromId, toId], ...]   (drawn as arrows; also used for walking)
 * scenarios: [{ label: [en, ja], path: [id, id, ...], notes: [[en, ja], ...] }]  one note per node on the path
 */
export function Flow({ nodes, edges, scenarios, height = 320 }) {
  const tx = useTx()
  const [si, setSi] = useState(0)
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const sc = scenarios[si]
  const byId = useMemo(() => Object.fromEntries(nodes.map((nd) => [nd.id, nd])), [nodes])

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => {
      if (step + 1 < sc.path.length) setStep(step + 1)
      else setPlaying(false)
    }, 1300)
    return () => clearTimeout(id)
  }, [playing, step, sc])

  const pick = (i) => { setSi(i); setStep(-1); setPlaying(false) }
  const activeId = step >= 0 ? sc.path[step] : null
  const visited = new Set(step >= 0 ? sc.path.slice(0, step + 1) : [])
  const xs = nodes.map((nd) => Math.abs(nd.pos[0]))
  const ys = nodes.map((nd) => Math.abs(nd.pos[1]))

  return (
    <>
      <Stage halfW={Math.max(...xs) + 1.4} halfH={Math.max(...ys) + 1} elev={0.12} height={height} limit={{ az: 0.5, pol: 0.3 }}>
        {edges.map(([a, b], i) => {
          const A = byId[a].pos, B = byId[b].pos
          const used = step >= 0 && sc.path.slice(0, step + 1).some((id, k, arr) => k > 0 && ((arr[k - 1] === a && id === b) || (arr[k - 1] === b && id === a)))
          return <Line key={i} points={[[A[0], A[1], 0], [B[0], B[1], 0]]} color={used ? '#ffffff' : '#3a4770'} lineWidth={used ? 3 : 1.6} />
        })}
        {nodes.map((nd, i) => (
          <Block key={nd.id} position={[nd.pos[0], nd.pos[1], 0]} size={[...(nd.size || [1.5, 0.6]), 0.4]} color={nd.color || PALETTE[i % PALETTE.length]} label={tx(nd.label)} labelH={0.28}
            active={activeId === nd.id} opacity={step < 0 || visited.has(nd.id) ? 1 : 0.45} />
        ))}
        {activeId && <FlowPacket key={si + '-' + step} from={step > 0 ? byId[sc.path[step - 1]].pos : byId[activeId].pos} to={byId[activeId].pos} />}
      </Stage>
      <div className="row" style={{ margin: '10px 0' }}>
        <button className="btn" onClick={() => { setStep(0); setPlaying(true) }}>{tx(['▶ Play', '▶ 再生'])}</button>
        <button className="btn btn--ghost" onClick={() => { setPlaying(false); setStep((s) => Math.max(-1, s - 1)) }} disabled={step < 0}>{tx(['← Back', '← 戻る'])}</button>
        <button className="btn btn--ghost" onClick={() => { setPlaying(false); setStep((s) => Math.min(sc.path.length - 1, s + 1)) }} disabled={step >= sc.path.length - 1}>{tx(['Next →', '次へ →'])}</button>
      </div>
      {scenarios.length > 1 && <Chips items={scenarios.map((x) => tx(x.label))} value={si} onChange={pick} />}
      <Caption>{step >= 0 ? <><b>{step + 1}/{sc.path.length}.</b> {tx(sc.notes[step])}</> : <span className="muted">{tx(['Pick a scenario, then press Play to follow the packet.', 'シナリオを選んで「再生」を押すとパケットの動きを追えます。'])}</span>}</Caption>
    </>
  )
}

function FlowPacket({ from, to }) {
  const ref = useRef()
  const t0 = useRef(performance.now())
  useFrame(() => {
    const p = Math.min(1, (performance.now() - t0.current) / 800)
    const e = 1 - (1 - p) ** 3
    ref.current.position.set(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e, 0.35)
  })
  return (
    <mesh ref={ref} position={[from[0], from[1], 0.35]}>
      <sphereGeometry args={[0.16, 16, 16]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  )
}

/* ------------------------------------------------------------------- Compare */
/**
 * modes: [{ label: [en, ja], note: [en, ja], metrics?: [[label, value], ...],
 *           blocks: [{ id, pos: [x, y], size: [w, h], color, label?: [en, ja] }] }]
 * Blocks with the same id in different modes morph (move / resize / recolour). Blocks missing from a mode shrink away.
 * x in [-3.2, 3.2], y in [-2, 2].
 */
export function Compare({ modes, height = 320 }) {
  const tx = useTx()
  const [mi, setMi] = useState(0)
  const ids = useMemo(() => {
    const seen = new Map()
    modes.forEach((m) => m.blocks.forEach((b) => !seen.has(b.id) && seen.set(b.id, b)))
    return [...seen.keys()]
  }, [modes])
  const mode = modes[mi]
  return (
    <>
      <Stage halfW={3.8} halfH={2.5} elev={0.12} height={height} limit={{ az: 0.5, pol: 0.3 }}>
        {ids.map((id) => <Morph key={id} id={id} modes={modes} mi={mi} />)}
      </Stage>
      <div style={{ marginTop: 10 }}><Chips items={modes.map((m) => tx(m.label))} value={mi} onChange={setMi} /></div>
      {mode.metrics && (
        <div className="card stat" style={{ marginBottom: 10 }}>
          {mode.metrics.map(([l, val], i) => <div key={i}><b>{tx(val)}</b>{tx(l)}</div>)}
        </div>
      )}
      <Caption>{tx(mode.note)}</Caption>
    </>
  )
}

function Morph({ id, modes, mi }) {
  const tx = useTx()
  const ref = useRef()
  const cur = modes[mi].blocks.find((b) => b.id === id)
  const last = useRef(null)
  if (cur) last.current = cur
  if (!last.current) last.current = modes.flatMap((m) => m.blocks).find((b) => b.id === id)
  const tgt = cur || last.current
  const color = useMemo(() => new THREE.Color(), [])
  useFrame(() => {
    const m = ref.current
    const k = cur ? 1 : 0.0001
    m.scale.lerp({ x: tgt.size[0] * k, y: tgt.size[1] * k, z: 0.5 * k }, 0.14)
    m.position.lerp({ x: tgt.pos[0], y: tgt.pos[1], z: 0 }, 0.14)
    m.material.color.lerp(color.set(tgt.color), 0.14)
  })
  return (
    <group>
      <mesh ref={ref} position={[tgt.pos[0], tgt.pos[1], 0]} scale={[0.0001, 0.0001, 0.0001]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={tgt.color} emissive={tgt.color} emissiveIntensity={0.18} />
      </mesh>
      {tgt.label && cur && <Label text={tx(tgt.label)} position={[tgt.pos[0], tgt.pos[1], 0.45]} height={Math.min(0.3, tgt.size[1] * 0.45)} />}
    </group>
  )
}

/* --------------------------------------------------------------------- Gantt */
/**
 * modes: [{ label: [en, ja], note: [en, ja], unit?: 'ms',
 *           rows: [[en, ja], ...],
 *           tasks: [{ row, start, dur, label?: [en, ja], tone?: 'ok'|'bad'|'warn'|'info' }] }]
 * The total length (end of the last task) is shown as a stat and the bars play in over ~3 seconds.
 */
export function Gantt({ modes, height = 300 }) {
  const tx = useTx()
  const [mi, setMi] = useState(0)
  const [run, setRun] = useState(0)
  const mode = modes[mi]
  const total = Math.max(...mode.tasks.map((k) => k.start + k.dur))
  return (
    <>
      <Stage halfW={4.4} halfH={Math.max(2, mode.rows.length * 0.45 + 0.8)} elev={0.1} height={Math.min(420, height + Math.max(0, mode.rows.length - 3) * 30)} limit={{ az: 0.45, pol: 0.25 }}>
        <Bars key={mi + '-' + run} mode={mode} total={total} />
      </Stage>
      <div className="row" style={{ margin: '10px 0' }}>
        <button className="btn" onClick={() => setRun((r) => r + 1)}>{tx(['↻ Replay', '↻ もう一度'])}</button>
      </div>
      {modes.length > 1 && <Chips items={modes.map((m) => tx(m.label))} value={mi} onChange={(i) => { setMi(i); setRun(0) }} />}
      <div className="card stat" style={{ marginBottom: 10 }}>
        <div><b>{total}{mode.unit || 'ms'}</b>{tx(['total time', '合計時間'])}</div>
      </div>
      <Caption>{tx(mode.note)}</Caption>
    </>
  )
}

function Bars({ mode, total }) {
  const tx = useTx()
  const refs = useRef([])
  const head = useRef()
  const T = useRef(0)
  const rows = mode.rows.length
  const W = 5.4
  const x0 = -2.2
  const unit = W / total
  const rowY = (r) => ((rows - 1) / 2 - r) * 0.7
  useFrame((_, dt) => {
    T.current = Math.min(total, T.current + (dt * total) / 3)
    mode.tasks.forEach((k, i) => {
      const m = refs.current[i]
      if (!m) return
      const len = Math.max(0.0001, Math.min(Math.max(T.current - k.start, 0), k.dur) * unit)
      m.scale.x = len
      m.position.x = x0 + k.start * unit + len / 2
    })
    head.current.position.x = x0 + T.current * unit
  })
  return (
    <group>
      {mode.rows.map((r, i) => <Label key={i} text={tx(r)} position={[-3.45, rowY(i), 0]} height={0.26} color="#aab4d0" />)}
      <mesh position={[x0 + W / 2, -((rows - 1) / 2) * 0.7 - 0.55, 0]}>
        <boxGeometry args={[W, 0.03, 0.05]} />
        <meshBasicMaterial color="#34406a" />
      </mesh>
      {mode.tasks.map((k, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m)} position={[x0, rowY(k.row), 0]} scale={[0.0001, 0.42, 0.3]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={TONES[k.tone] || PALETTE[k.row % PALETTE.length]} emissive={TONES[k.tone] || PALETTE[k.row % PALETTE.length]} emissiveIntensity={0.25} />
        </mesh>
      ))}
      <mesh ref={head} position={[x0, 0, 0.2]}>
        <boxGeometry args={[0.03, rows * 0.7 + 0.5, 0.05]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}
