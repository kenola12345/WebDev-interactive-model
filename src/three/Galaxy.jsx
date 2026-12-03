import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import Label from './Label'
import { TRACKS } from '../data'
import Fit from './Fit'
import { useLang } from '../lib/i18n'

const SHORT = { web: 'Web', css: 'CSS', js: 'JavaScript', react: 'React', uiux: 'UI/UX', backend: 'Backend', data: 'Databases', distributed: 'Distributed', quality: 'Test & Security', sysdesign: 'System design', devops: 'Cloud & DevOps', eng: 'Eng. craft', cs: 'CS core' }

const SHORT_JA = { web: 'Web基礎', css: 'CSS', js: 'JavaScript', react: 'React', uiux: 'UI/UX', backend: 'バックエンド', data: 'DB', distributed: '分散システム', quality: 'テスト/セキュリティ', sysdesign: 'システム設計', devops: 'クラウド', eng: '設計力', cs: 'CS基礎' }

// Each curriculum stage is an orbit ring; each track is a planet on it. Tap one to open the track.
function Planet({ track, radius, angle, speed }) {
  const lang = useLang()
  const group = useRef()
  const mesh = useRef()
  const [hover, setHover] = useState(false)

  useFrame((s, dt) => {
    group.current.rotation.y += dt * speed
    const k = hover ? 1.35 : 1
    mesh.current.scale.lerp({ x: k, y: k, z: k }, 0.15)
  })

  return (
    <group ref={group} rotation={[0, angle, 0]}>
      <group position={[radius, 0, 0]}>
        <mesh
          ref={mesh}
          onClick={(e) => { e.stopPropagation(); location.hash = '#/track/' + track.id }}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHover(false); document.body.style.cursor = '' }}
        >
          <sphereGeometry args={[0.27, 24, 24]} />
          <meshStandardMaterial color={track.color} emissive={track.color} emissiveIntensity={hover ? 0.9 : 0.35} roughness={0.4} />
        </mesh>
        <Label text={`${track.icon} ${(lang === 'ja' ? SHORT_JA : SHORT)[track.id]}`} position={[0, -0.5, 0]} height={0.26} />
      </group>
    </group>
  )
}

function Stars() {
  const pos = useMemo(() => {
    const a = new Float32Array(600 * 3)
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 40
    return a
  }, [])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#8fa4ff" sizeAttenuation transparent opacity={0.7} />
    </points>
  )
}

function Scene() {
  const root = useRef()
  const core = useRef()
  const byStage = useMemo(() => {
    const m = {}
    TRACKS.forEach((t) => (m[t.stage] ??= []).push(t))
    return m
  }, [])

  useFrame((s, dt) => {
    core.current.rotation.x += dt * 0.3
    core.current.rotation.y += dt * 0.4
    // Gentle parallax that follows the pointer, so touch scrolling is never hijacked.
    root.current.rotation.x += (s.pointer.y * 0.15 - root.current.rotation.x) * 0.05
    root.current.rotation.z += (-s.pointer.x * 0.1 - root.current.rotation.z) * 0.05
  })

  return (
    <group ref={root} position={[0, 0.9, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#7c9cff" wireframe emissive="#7c9cff" emissiveIntensity={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
      {Object.entries(byStage).map(([stageKey, tracks]) => {
        const stage = Number(stageKey)
        const r = 1.5 + (stage - 1) * 0.55
        return (
          <group key={stage}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[r - 0.012, r + 0.012, 96]} />
              <meshBasicMaterial color="#2a3558" side={2} />
            </mesh>
            {tracks.map((t, i) => (
              <Planet key={t.id} track={t} radius={r} angle={(i / tracks.length) * Math.PI * 2 + stage} speed={0.16 / (1 + stage * 0.35)} />
            ))}
          </group>
        )
      })}
      <Stars />
    </group>
  )
}

export default function Galaxy() {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 50 }} style={{ position: 'absolute', inset: 0 }}>
      <Fit halfW={4.9} halfH={3.4} elev={0.7} />
      <ambientLight intensity={0.7} />
      <pointLight position={[0, 0, 0]} intensity={30} color="#9db4ff" />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <Scene />
    </Canvas>
  )
}
