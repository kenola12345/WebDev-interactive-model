import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import Label from '../three/Label'
import { useT } from '../lib/i18n'

// A clickable glowing block with an optional floating label.
export function Block({ position, size = [1, 0.5, 1], color, active, onClick, label, labelH = 0.28, opacity = 1 }) {
  const ref = useRef()
  useFrame(() => {
    const k = active ? 1.12 : 1
    ref.current.scale.lerp({ x: k, y: k, z: k }, 0.2)
  })
  return (
    <group position={position}>
      <mesh
        ref={ref}
        onClick={onClick}
        onPointerOver={() => onClick && (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = '')}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.9 : 0.12} transparent={opacity < 1} opacity={opacity} />
      </mesh>
      {label && <Label text={label} position={[0, size[1] / 2 + labelH * 0.9, 0]} height={labelH} />}
    </group>
  )
}

// Plays a list of steps one after another. `cur` is the current step (null when idle).
export function useSteps(ms = 480) {
  const [cur, setCur] = useState(null)
  const timers = useRef([])
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const play = (seq) => {
    clear()
    seq.forEach((v, i) => timers.current.push(setTimeout(() => setCur(v), i * ms)))
    timers.current.push(setTimeout(() => setCur(null), seq.length * ms + 400))
  }
  useEffect(() => clear, [])
  return [cur, play]
}

export const Caption = ({ children }) => (
  <div className="card caption" aria-live="polite">{children}</div>
)

// Resolves a string or a bilingual pair ['English', '日本語'] for the current language.
export function useTx() {
  const t = useT()
  return (v) => (Array.isArray(v) ? t(v[0], v[1]) : v)
}
