import { useMemo, useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import Label from '../three/Label'
import * as THREE from 'three'
import Stage from '../three/Stage'

const NODES = [
  { name: 'Browser', color: '#7c9cff' },
  { name: 'DNS', color: '#fbbf24' },
  { name: 'CDN edge', color: '#34d399' },
  { name: 'Load balancer', color: '#f472b6' },
  { name: 'App server', color: '#a78bfa' },
  { name: 'Redis cache', color: '#fb923c' },
  { name: 'Database', color: '#22d3ee' },
]

const STEPS = [
  [0, 'You press Enter', 'The browser checks its HTTP cache, service workers and the HSTS list, then needs an IP address for the hostname.'],
  [1, 'DNS lookup', 'Resolver cache → recursive resolver → root → TLD → authoritative server. Answers are cached for the record TTL.'],
  [2, 'TCP + TLS to the CDN edge', 'Anycast routes you to a nearby edge. Handshake (TCP+TLS 1.3, or QUIC) happens here. Static assets can be served straight from the edge cache.'],
  [3, 'Load balancer', 'A Layer-7 balancer terminates TLS, runs health checks and picks an instance by round robin or least connections.'],
  [4, 'App server', 'Middleware runs: request ID, auth, validation, rate limit, then the controller → service → repository layers.'],
  [5, 'Cache lookup', 'Cache-aside: check Redis first. A hit returns in ~1 ms and the database never sees the request.'],
  [6, 'Database on a miss', 'Query PostgreSQL using an index, then write the result back to the cache with a TTL.'],
  [0, 'Response and render', 'The server compresses the body (br/gzip) and sets Cache-Control. The browser parses HTML, builds DOM/CSSOM, then lays out and paints.'],
]

const R = 2.7

function Scene({ step }) {
  const packet = useRef()
  const nodeRefs = useRef([])
  const pos = useMemo(
    () => NODES.map((_, i) => {
      const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2
      return new THREE.Vector3(Math.cos(a) * R, 0.3, Math.sin(a) * R)
    }),
    [],
  )
  const ring = useMemo(() => [...pos, pos[0]], [pos])
  const active = STEPS[step][0]

  useFrame((s, dt) => {
    const target = pos[active]
    packet.current.position.lerp(target, 1 - Math.exp(-dt * 4))
    packet.current.position.y = 0.9 + Math.sin(s.clock.elapsedTime * 4) * 0.08
    nodeRefs.current.forEach((m, i) => {
      if (!m) return
      const k = i === active ? 1.25 : 1
      m.scale.lerp({ x: k, y: k, z: k }, 0.15)
    })
  })

  return (
    <group>
      <Line points={ring} color="#3a4770" lineWidth={1.5} />
      {NODES.map((n, i) => (
        <group key={n.name} position={pos[i]}>
          <mesh ref={(m) => (nodeRefs.current[i] = m)}>
            <boxGeometry args={[0.7, 0.6, 0.7]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={i === active ? 0.8 : 0.15} />
          </mesh>
          <Label text={n.name} position={[0, 0.95, 0]} height={0.34} />
        </group>
      ))}
      <mesh ref={packet} position={pos[0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

export default function Journey() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(false)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600)
    return () => clearInterval(id)
  }, [auto])

  const [, title, text] = STEPS[step]
  return (
    <>
      <Stage halfW={3.9} halfH={3.4} elev={0.85}>
        <Scene step={step} />
      </Stage>
      <p className="hint">Drag the scene to orbit it. Step through to follow the packet.</p>
      <div className="card" aria-live="polite">
        <p className="mini">Step {step + 1} / {STEPS.length}</p>
        <h3>{title}</h3>
        <p style={{ margin: 0 }}>{text}</p>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn btn--ghost" onClick={() => setStep((s) => (s + STEPS.length - 1) % STEPS.length)}>← Back</button>
        <button className="btn" onClick={() => setStep((s) => (s + 1) % STEPS.length)}>Next →</button>
        <button className="btn btn--ghost" onClick={() => setAuto((a) => !a)}>{auto ? 'Pause' : 'Auto-play'}</button>
      </div>
      <p className="hint">Interview tip: tell this story out loud, and add caching, HSTS, redirects and failure handling at each hop.</p>
    </>
  )
}
