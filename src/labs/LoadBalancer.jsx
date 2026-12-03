import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import Label from '../three/Label'
import * as THREE from 'three'
import Stage from '../three/Stage'
import { useT } from '../lib/i18n'

const MAXQ = 6 // queue capacity per server before requests are dropped
const POOL = 60
const CLIENT = new THREE.Vector3(0, 0.2, 4.4)
const LB = new THREE.Vector3(0, 0.2, 1.4)
// Server 1 is deliberately a weaker machine so algorithms behave differently.
const serviceTime = (i) => (i === 0 ? 1.4 : 0.7)

const makeSim = (n) => ({
  servers: Array.from({ length: n }, () => ({ q: 0, work: 0, inflight: 0 })),
  packets: [],
  acc: 0,
  rr: 0,
  served: 0,
  dropped: 0,
  statT: 0,
})

const serverPos = (i, n) => new THREE.Vector3((i - (n - 1) / 2) * 1.2, 0, -2.2)

function Scene({ cfg, simRef, onStats }) {
  const t = useT()
  const bars = useRef([])
  const dots = useRef([])
  const { n, rate, algo, dead } = cfg

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const sim = simRef.current
    const alive = (i) => !(dead && i === 0 && n > 1)

    // 1. spawn requests
    sim.acc += dt * rate
    while (sim.acc >= 1) {
      sim.acc -= 1
      const cands = sim.servers.map((_, i) => i).filter(alive)
      if (!cands.length) { sim.dropped++; continue }
      let target
      if (algo === 'random') target = cands[Math.floor(Math.random() * cands.length)]
      else if (algo === 'least') target = cands.reduce((a, b) => (sim.servers[b].q + sim.servers[b].inflight < sim.servers[a].q + sim.servers[a].inflight ? b : a))
      else {
        do { sim.rr = (sim.rr + 1) % n } while (!alive(sim.rr))
        target = sim.rr
      }
      if (sim.packets.length < POOL) {
        sim.packets.push({ t: 0, target })
        sim.servers[target].inflight++
      } else sim.dropped++
    }

    // 2. move packets, deliver on arrival
    sim.packets = sim.packets.filter((p) => {
      p.t += dt / 0.9
      if (p.t >= 1) {
        const s = sim.servers[p.target]
        s.inflight--
        if (s.q >= MAXQ) sim.dropped++
        else s.q++
        return false
      }
      return true
    })

    // 3. servers process their queues
    sim.servers.forEach((s, i) => {
      if (!alive(i)) { sim.dropped += s.q; s.q = 0; return }
      if (s.q === 0) { s.work = 0; return }
      s.work += dt
      if (s.work >= serviceTime(i)) { s.work = 0; s.q--; sim.served++ }
    })

    // 4. draw
    for (let i = 0; i < 6; i++) {
      const b = bars.current[i]
      if (!b) continue
      const s = sim.servers[i]
      b.visible = !!s
      if (!s) continue
      const f = s.q / MAXQ
      b.scale.y += ((f * 1.6 + 0.06) - b.scale.y) * 0.25
      b.position.y = (b.scale.y * 1) / 2 + 0.3
      b.material.color.setHSL(0.36 - f * 0.36, 0.8, alive(i) ? 0.5 : 0.15)
    }
    for (let k = 0; k < POOL; k++) {
      const d = dots.current[k]
      const p = sim.packets[k]
      if (!d) continue
      d.visible = !!p
      if (!p) continue
      if (p.t < 0.4) d.position.lerpVectors(CLIENT, LB, p.t / 0.4)
      else d.position.lerpVectors(LB, serverPos(p.target, n).setY(0.3), (p.t - 0.4) / 0.6)
    }

    sim.statT += dt
    if (sim.statT > 0.25) {
      sim.statT = 0
      onStats({ served: sim.served, dropped: sim.dropped })
    }
  })

  return (
    <group>
      <mesh position={CLIENT}>
        <sphereGeometry args={[0.35, 20, 20]} />
        <meshStandardMaterial color="#7c9cff" />
        <Label text={t('Clients', 'クライアント')} position={[0, 0.7, 0]} height={0.3} />
      </mesh>
      <mesh position={LB}>
        <boxGeometry args={[1.2, 0.4, 0.6]} />
        <meshStandardMaterial color="#f472b6" />
        <Label text={t('Load balancer', 'ロードバランサ')} position={[0, 0.6, 0]} height={0.3} />
      </mesh>
      {Array.from({ length: n }, (_, i) => {
        const p = serverPos(i, n)
        return (
          <group key={i} position={p}>
            <mesh position={[0, 0.15, 0]}>
              <boxGeometry args={[0.9, 0.3, 0.9]} />
              <meshStandardMaterial color={dead && i === 0 && n > 1 ? '#444' : '#2a3558'} />
            </mesh>
            <Label text={dead && i === 0 && n > 1 ? 'S1 ✖' : i === 0 ? t('S1 slow', 'S1 低速') : 'S' + (i + 1)} position={[0, 0.1, 0.8]} height={0.26} color="#cbd5f5" />
          </group>
        )
      })}
      {/* queue bars live outside the keyed groups so refs stay stable */}
      {Array.from({ length: 6 }, (_, i) => {
        const p = serverPos(i, n)
        return (
          <mesh key={i} ref={(m) => (bars.current[i] = m)} position={[p.x, 0.5, p.z]} visible={i < n}>
            <boxGeometry args={[0.55, 1, 0.55]} />
            <meshStandardMaterial color="#34d399" />
          </mesh>
        )
      })}
      {Array.from({ length: POOL }, (_, k) => (
        <mesh key={k} ref={(m) => (dots.current[k] = m)} visible={false}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}

export default function LoadBalancer() {
  const t = useT()
  const [n, setN] = useState(3)
  const [rate, setRate] = useState(4)
  const [algo, setAlgo] = useState('round')
  const [dead, setDead] = useState(false)
  const [stats, setStats] = useState({ served: 0, dropped: 0 })
  const simRef = useRef(makeSim(3))

  const reset = (count = n) => {
    simRef.current = makeSim(count)
    setStats({ served: 0, dropped: 0 })
  }
  useEffect(() => reset(n), [n]) // eslint-disable-line react-hooks/exhaustive-deps

  const cfg = useMemo(() => ({ n, rate, algo, dead }), [n, rate, algo, dead])
  const capacity = Array.from({ length: n }, (_, i) => (dead && i === 0 && n > 1 ? 0 : 1 / serviceTime(i))).reduce((a, b) => a + b, 0)
  const total = stats.served + stats.dropped
  const dropPct = total ? Math.round((stats.dropped / total) * 100) : 0

  return (
    <>
      <Stage halfW={3.9} halfH={4.4} elev={1.0}>
        <Scene cfg={cfg} simRef={simRef} onStats={setStats} />
      </Stage>
      <div className="controls">
        <label>{t('Servers', 'サーバ数')}: {n}<input type="range" min="1" max="6" value={n} onChange={(e) => setN(+e.target.value)} /></label>
        <label>{t('Traffic', 'トラフィック')}: {rate} req/s<input type="range" min="1" max="14" value={rate} onChange={(e) => setRate(+e.target.value)} /></label>
        <label>{t('Algorithm', 'アルゴリズム')}
          <select value={algo} onChange={(e) => setAlgo(e.target.value)}>
            <option value="round">{t('Round robin', 'ラウンドロビン')}</option>
            <option value="random">{t('Random', 'ランダム')}</option>
            <option value="least">{t('Least connections', '最小接続数')}</option>
          </select>
        </label>
        <label className="row" style={{ alignSelf: 'end' }}>
          <input type="checkbox" checked={dead} onChange={(e) => setDead(e.target.checked)} /> {t('Server 1 crashes (health check removes it)', 'サーバ 1 がダウン (ヘルスチェックで切り離し)')}
        </label>
      </div>
      <div className="card stat">
        <div><b>{stats.served}</b>{t('served', '処理済み')}</div>
        <div><b style={{ color: dropPct > 5 ? 'var(--bad)' : 'inherit' }}>{stats.dropped}</b>{t('dropped', '破棄')} ({dropPct}%)</div>
        <div><b>{capacity.toFixed(1)}</b>{t('capacity req/s', '処理能力 req/s')}</div>
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn btn--ghost" onClick={() => reset()}>{t('Reset counters', 'カウンタをリセット')}</button>
      </div>
      <p className="hint">{t('Bars show each server queue (green → red). Traffic above capacity gets dropped. Try least-connections: server 1 is slower, so round robin overloads it. This is the case for health checks, autoscaling and smarter algorithms.', 'バーは各サーバのキューを表します (緑 → 赤)。処理能力を超えたトラフィックは破棄されます。最小接続数を試してみましょう。サーバ 1 は低速なので、ラウンドロビンでは過負荷になります。ヘルスチェック、オートスケール、より賢いアルゴリズムが必要な理由です。')}</p>
    </>
  )
}
