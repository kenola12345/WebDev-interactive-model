import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import Stage from '../three/Stage'
import Label from '../three/Label'
import { Block, Caption, useSteps, useTx } from './parts'
import { useT } from '../lib/i18n'

const BASE = '#2a3558'

/* ---------- 1. DOM event bubbling ---------- */
const DOM = [
  { name: 'document', p: [0, 2.4, 0], par: -1 },
  { name: 'html', p: [0, 1.6, 0], par: 0 },
  { name: 'body', p: [0, 0.8, 0], par: 1 },
  { name: 'ul (listener)', ja: 'ul (リスナー)', p: [0, 0, 0], par: 2 },
  { name: 'li 1', p: [-1.6, -1, 0], par: 3 },
  { name: 'li 2', p: [0, -1, 0], par: 3 },
  { name: 'li 3', p: [1.6, -1, 0], par: 3 },
]
const PH = { capture: '#60a5fa', target: '#34d399', bubble: '#fb923c' }

export function Bubbling() {
  const t = useT()
  const [cur, play] = useSteps(520)
  const [leaf, setLeaf] = useState(null)
  const click = (i) => {
    setLeaf(i)
    play([
      ...[0, 1, 2, 3].map((n) => ({ n, ph: 'capture' })),
      { n: i, ph: 'target' },
      ...[3, 2, 1, 0].map((n) => ({ n, ph: 'bubble' })),
    ])
  }
  const nm = (d) => t(d.name, d.ja ?? d.name)
  const text = !cur
    ? t('Tap an li to click it and watch the event travel.', 'li をタップしてクリックし、イベントの伝わり方を見てみましょう。')
    : cur.ph === 'capture'
      ? t(`Capture phase: the event travels DOWN through ${nm(DOM[cur.n])}.`, `キャプチャフェーズ: イベントが ${nm(DOM[cur.n])} を通って下へ伝わります。`)
      : cur.ph === 'target'
        ? t(`Target phase: the click lands on ${nm(DOM[cur.n])}.`, `ターゲットフェーズ: クリックが ${nm(DOM[cur.n])} に到達します。`)
        : t(
          `Bubble phase: the event travels UP through ${nm(DOM[cur.n])}. ${cur.n === 3 ? 'The ul listener runs here: event delegation, using event.target to see which li was clicked.' : ''}`,
          `バブリングフェーズ: イベントが ${nm(DOM[cur.n])} を通って上へ伝わります。${cur.n === 3 ? 'ここで ul のリスナーが実行されます。これがイベント委譲で、event.target でどの li がクリックされたかを判別します。' : ''}`,
        )
  return (
    <>
      <Stage halfW={3} halfH={3.1} elev={0.5} height={320}>
        <group position={[0, 0.2, 0]}>
          {DOM.map((d, i) => d.par >= 0 && <Line key={'l' + i} points={[DOM[d.par].p, d.p]} color="#3a4770" lineWidth={1.5} />)}
          {DOM.map((d, i) => (
            <Block key={d.name} position={d.p} size={[i === 3 ? 1.5 : 1.1, 0.4, 0.5]} label={nm(d)}
              color={cur?.n === i ? PH[cur.ph] : BASE} active={cur?.n === i} onClick={i >= 4 ? () => click(i) : undefined} />
          ))}
        </group>
      </Stage>
      <Caption>{text}</Caption>
      {leaf !== null && <p className="hint">{t('Interview line: "I attach one listener to the parent and use event.target.closest(\'li\')."', '面接での一言: 「親要素に 1 つだけリスナーを付け、event.target.closest(\'li\') で対象を判定します。」')}</p>}
    </>
  )
}

/* ---------- 2. Layered stack with a request travelling through ---------- */
export function Layers({ layers, oneWay = false, button = 'Send request', scenarios }) {
  const tx = useTx()
  const [cur, play] = useSteps(600)
  const [sel, setSel] = useState(0)
  const packet = useRef()
  const n = layers.length
  const y = (i) => ((n - 1) / 2 - i) * 0.75
  const run = () => {
    const down = layers.map((_, i) => i)
    play(oneWay ? down : [...down, ...down.slice(0, -1).reverse()])
  }
  const idx = cur ?? sel
  useFrame((_, dt) => {
    const target = cur !== null ? y(cur) : y(sel)
    packet.current.position.y += (target - packet.current.position.y) * Math.min(1, dt * 7)
  })
  return (
    <>
      <Stage halfW={3.2} halfH={Math.max(2.2, n * 0.5)} elev={0.45} height={320}>
        {layers.map((l, i) => (
          <Block key={i} position={[0, y(i), 0]} size={[l.w || 3, 0.5, 1.6]} label={tx(l.name)} labelH={0.26}
            color={l.color || BASE} active={idx === i} onClick={() => setSel(i)} />
        ))}
        <mesh ref={packet} position={[((layers[0].w || 3) / 2) + 0.5, y(0), 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </Stage>
      <div className="row" style={{ marginTop: 10 }}>
        {scenarios
          ? scenarios.map((sc, i) => <button key={i} className={i === 0 ? 'btn' : 'btn btn--ghost'} onClick={() => play(sc.steps)}>{tx(sc.label)}</button>)
          : <button className="btn" onClick={run}>{tx(button)}</button>}
      </div>
      <Caption><b>{tx(layers[idx].name)}:</b> {tx(layers[idx].desc)}</Caption>
    </>
  )
}

/* ---------- 3. Index vs full scan ---------- */
export function IndexScan() {
  const t = useT()
  const [target, setTarget] = useState(null)
  const [visited, setVisited] = useState([])
  const [res, setRes] = useState({ scan: null, index: null })
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const run = (mode) => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    const t = 1 + Math.floor(Math.random() * 32)
    const seq = []
    if (mode === 'scan') for (let i = 1; i <= t; i++) seq.push(i)
    else {
      let lo = 1, hi = 32
      while (lo <= hi) {
        const m = (lo + hi) >> 1
        seq.push(m)
        if (m === t) break
        m < t ? (lo = m + 1) : (hi = m - 1)
      }
    }
    setTarget(t)
    setVisited([])
    seq.forEach((_, i) => timers.current.push(setTimeout(() => {
      setVisited(seq.slice(0, i + 1))
      if (i === seq.length - 1) setRes((r) => ({ ...r, [mode]: seq.length }))
    }, i * (mode === 'scan' ? 70 : 520))))
  }

  const found = target !== null && visited.includes(target)
  return (
    <>
      <Stage halfW={3.4} halfH={1.8} elev={0.8} height={280}>
        {Array.from({ length: 32 }, (_, i) => {
          const v = i + 1
          const col = visited.includes(v) ? (v === target ? '#34d399' : '#fbbf24') : BASE
          return (
            <Block key={v} position={[((i % 8) - 3.5) * 0.65, 0, (Math.floor(i / 8) - 1.5) * 0.65]} size={[0.5, 0.3, 0.5]} color={col} active={v === target && found} />
          )
        })}
        {target !== null && <Label text={t(`looking for id = ${target}`, `id = ${target} を検索中`)} position={[0, 1, 0]} height={0.3} />}
      </Stage>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn btn--ghost" onClick={() => run('scan')}>{t('Full table scan', 'フルテーブルスキャン')}</button>
        <button className="btn" onClick={() => run('index')}>{t('Index lookup', 'インデックス検索')}</button>
      </div>
      <Caption>
        {t('Rows checked: full scan', '確認した行数: フルスキャン')} <b>{res.scan ?? '–'}</b> vs {t('index', 'インデックス')} <b>{res.index ?? '–'}</b>. {t('A sorted index halves the search space each step (O(log n)); a scan walks rows one by one (O(n)). With a million rows that is ~20 steps vs up to a million.', 'ソート済みのインデックスは 1 ステップごとに探索範囲が半分になります (O(log n))。スキャンは行を 1 つずつ辿ります (O(n))。100 万行なら約 20 ステップ対最大 100 万ステップです。')}
      </Caption>
    </>
  )
}

/* ---------- 4. Token bucket rate limiter ---------- */
const CAP = 5
export function TokenBucketViz() {
  const t = useT()
  const [shown, setShown] = useState(CAP)
  const [stats, setStats] = useState({ ok: 0, blocked: 0 })
  const [flash, setFlash] = useState(null)
  const tokens = useRef(CAP)

  const send = () => {
    if (tokens.current >= 1) { tokens.current -= 1; setStats((s) => ({ ...s, ok: s.ok + 1 })); setFlash('#34d399') }
    else { setStats((s) => ({ ...s, blocked: s.blocked + 1 })); setFlash('#f87171') }
    setShown(Math.floor(tokens.current))
    setTimeout(() => setFlash(null), 250)
  }
  return (
    <>
      <Stage halfW={3} halfH={1.6} elev={0.25} height={260}>
        <Bucket tokens={tokens} setShown={setShown} flash={flash} />
      </Stage>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn" onClick={send}>{t('Send request', 'リクエストを送る')}</button>
        <button className="btn btn--ghost" onClick={() => { for (let i = 0; i < 5; i++) setTimeout(send, i * 90) }}>{t('Burst ×5', 'バースト ×5')}</button>
      </div>
      <div className="card stat" style={{ marginTop: 10 }}>
        <div><b>{shown}</b>{t('tokens left', '残りトークン')}</div>
        <div><b style={{ color: 'var(--good)' }}>{stats.ok}</b>{t('allowed', '許可')}</div>
        <div><b style={{ color: 'var(--bad)' }}>{stats.blocked}</b>{t('429 blocked', '429 で拒否')}</div>
      </div>
      <Caption>{t(`The bucket holds up to ${CAP} tokens and refills 1 per second. Each request spends one. Bursts are allowed until the bucket is empty, then requests get HTTP 429 until it refills: that is the token bucket algorithm.`, `バケットには最大 ${CAP} 個のトークンが入り、1 秒に 1 個ずつ補充されます。リクエストごとに 1 個消費します。バーストはバケットが空になるまで許可され、その後は補充されるまで HTTP 429 が返ります。これがトークンバケットアルゴリズムです。`)}</Caption>
    </>
  )
}

function Bucket({ tokens, setShown, flash }) {
  const t = useT()
  const orbs = useRef([])
  const gate = useRef()
  useFrame((_, dt) => {
    tokens.current = Math.min(CAP, tokens.current + dt)
    setShown((s) => (s === Math.floor(tokens.current) ? s : Math.floor(tokens.current)))
    orbs.current.forEach((m, i) => {
      if (!m) return
      const k = 0.25 + Math.max(0, Math.min(1, tokens.current - i)) * 0.75
      m.scale.lerp({ x: k, y: k, z: k }, 0.3)
    })
    gate.current.material.color.lerp(new THREE.Color(flash || BASE), 0.35)
  })
  return (
    <group>
      {Array.from({ length: CAP }, (_, i) => (
        <mesh key={i} ref={(m) => (orbs.current[i] = m)} position={[(i - (CAP - 1) / 2) * 0.85, 0, 0]}>
          <sphereGeometry args={[0.36, 20, 20]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
        </mesh>
      ))}
      <mesh ref={gate} position={[0, -0.95, 0]}>
        <boxGeometry args={[4.8, 0.3, 0.6]} />
        <meshStandardMaterial color={BASE} />
      </mesh>
      <Label text={t('rate limiter gate', 'レート制限ゲート')} position={[0, -1.35, 0]} height={0.26} />
      <Label text={t('tokens', 'トークン')} position={[0, 0.8, 0]} height={0.26} />
    </group>
  )
}

/* ---------- 5. Stack vs queue ---------- */
function Item({ n, i, mode }) {
  const ref = useRef()
  const target = mode === 'stack' ? [0, i * 0.6 - 1.2, 0] : [i * 0.8 - 2.8, -0.2, 0]
  useFrame(() => {
    ref.current.position.x += (target[0] - ref.current.position.x) * 0.2
    ref.current.position.y += (target[1] - ref.current.position.y) * 0.2
  })
  return (
    <group ref={ref} position={[0, 3, 0]}>
      <mesh>
        <boxGeometry args={[0.7, 0.5, 0.7]} />
        <meshStandardMaterial color="#7c9cff" emissive="#7c9cff" emissiveIntensity={0.3} />
      </mesh>
      <Label text={String(n)} position={[0, 0, 0.4]} height={0.34} />
    </group>
  )
}

export function StackQueue() {
  const t = useT()
  const [mode, setMode] = useState('stack')
  const [items, setItems] = useState([1, 2, 3])
  const counter = useRef(4)
  const push = () => items.length < 8 && setItems((a) => [...a, counter.current++])
  const pop = () => setItems((a) => (mode === 'stack' ? a.slice(0, -1) : a.slice(1)))
  return (
    <>
      <Stage halfW={3.6} halfH={2.2} elev={0.15} height={280}>
        {items.map((n, i) => <Item key={n} n={n} i={i} mode={mode} />)}
        <Label text={mode === 'stack' ? t('top ↑ (push / pop here)', '先頭 ↑ (push / pop)') : t('front (dequeue) ← … → back (enqueue)', '先頭 (dequeue) ← … → 末尾 (enqueue)')} position={[0, mode === 'stack' ? 2.2 : 0.9, 0]} height={0.26} color="#aab4d0" />
      </Stage>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="chip" aria-pressed={mode === 'stack'} onClick={() => setMode('stack')}>{t('Stack (LIFO)', 'スタック (LIFO)')}</button>
        <button className="chip" aria-pressed={mode === 'queue'} onClick={() => setMode('queue')}>{t('Queue (FIFO)', 'キュー (FIFO)')}</button>
        <button className="btn" onClick={push}>{mode === 'stack' ? 'Push' : 'Enqueue'}</button>
        <button className="btn btn--ghost" onClick={pop} disabled={!items.length}>{mode === 'stack' ? 'Pop' : 'Dequeue'}</button>
      </div>
      <Caption>{mode === 'stack' ? t('Last in, first out: pop removes the newest item. Used for undo, DFS, parsing and the call stack.', '後入れ先出し: pop は最も新しい要素を取り出します。元に戻す操作、DFS、構文解析、コールスタックなどで使われます。') : t('First in, first out: dequeue removes the oldest item. Used for BFS, job queues and buffering.', '先入れ先出し: dequeue は最も古い要素を取り出します。BFS、ジョブキュー、バッファリングなどで使われます。')}</Caption>
    </>
  )
}

/* ---------- 6. Replication vs sharding ---------- */
export function DbScaling() {
  const t = useT()
  const [mode, setMode] = useState('replication')
  const [cur, play] = useSteps(600)
  const [note, setNote] = useState(null)
  const nodes = useMemo(
    () => mode === 'replication'
      ? [[t('Client', 'クライアント'), [0, 2.2, 0]], [t('Primary', 'プライマリ'), [0, 0.7, 0]], [t('Replica A', 'レプリカ A'), [-2.2, -1, 0]], [t('Replica B', 'レプリカ B'), [2.2, -1, 0]]]
      : [[t('Client', 'クライアント'), [0, 2.2, 0]], [t('Router', 'ルータ'), [0, 0.7, 0]], [t('Shard 0', 'シャード 0'), [-2.4, -1, 0]], [t('Shard 1', 'シャード 1'), [0, -1, 0]], [t('Shard 2', 'シャード 2'), [2.4, -1, 0]]],
    [mode, t], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const edges = mode === 'replication' ? [[0, 1], [1, 2], [1, 3]] : [[0, 1], [1, 2], [1, 3], [1, 4]]

  const write = () => {
    if (mode === 'replication') { play([[0], [1], [2, 3]]); setNote({ en: 'Write goes to the PRIMARY, then is copied to the replicas. Replicas can lag a little (replication lag).', ja: '書き込みはプライマリに送られ、その後レプリカにコピーされます。レプリカには少し遅れが出ることがあります (レプリケーションラグ)。' }) }
    else { const k = 1 + Math.floor(Math.random() * 99); play([[0], [1], [2 + (k % 3)]]); setNote({ en: `user_id ${k} % 3 = ${k % 3}, so the router sends it to Shard ${k % 3}. Each shard holds a slice of the data.`, ja: `user_id ${k} % 3 = ${k % 3} なので、ルータはシャード ${k % 3} に振り分けます。各シャードがデータの一部を保持します。` }) }
  }
  const read = () => {
    if (mode === 'replication') { const r = 2 + Math.floor(Math.random() * 2); play([[0], [r]]); setNote({ en: `Reads are spread across replicas (here Replica ${r === 2 ? 'A' : 'B'}), so the primary stays free. The result might be slightly stale.`, ja: `読み取りはレプリカに分散されます (ここではレプリカ ${r === 2 ? 'A' : 'B'})。そのためプライマリは空いたままです。結果が少し古い場合があります。` }) }
    else write()
  }
  return (
    <>
      <Stage halfW={3.6} halfH={2.5} elev={0.15} height={300}>
        {edges.map(([a, b], i) => <Line key={mode + i} points={[nodes[a][1], nodes[b][1]]} color="#3a4770" lineWidth={1.5} />)}
        {nodes.map(([name, p], i) => (
          <Block key={mode + name} position={p} size={[1.4, 0.5, 0.6]} label={name} color={cur?.includes(i) ? '#34d399' : BASE} active={cur?.includes(i)} />
        ))}
      </Stage>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="chip" aria-pressed={mode === 'replication'} onClick={() => setMode('replication')}>{t('Replication', 'レプリケーション')}</button>
        <button className="chip" aria-pressed={mode === 'sharding'} onClick={() => setMode('sharding')}>{t('Sharding', 'シャーディング')}</button>
        <button className="btn" onClick={write}>{t('Write', '書き込み')}</button>
        <button className="btn btn--ghost" onClick={read}>{t('Read', '読み取り')}</button>
      </div>
      <Caption>{note ? t(note.en, note.ja) : t('Send a request and watch where it goes.', 'リクエストを送って、どこに届くか見てみましょう。')}</Caption>
    </>
  )
}
