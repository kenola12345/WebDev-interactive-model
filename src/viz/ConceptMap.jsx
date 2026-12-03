import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import Stage from '../three/Stage'
import { Caption } from './parts'
import { useT } from '../lib/i18n'

// Fallback visual for concepts without a purpose-built scene: the key points become step cards on a
// rail. A glowing marker walks down the rail; tap a card (or a bullet above) to pin it.

const CARD_W = 4
const CARD_H = 1.1
const GAP = 1.4
const RAIL_X = -2.15

// "Do X (details...)" -> "Do X": the first clause reads better on a small card than a hard cut.
const clause = (text) => {
  const first = text.split(/[:;：；]| \(|（| — /)[0].replace(/[.。]$/, '').trim()
  return first.length >= 14 ? first : text
}

// Wrap text to a pixel width. Breaks on spaces for English and between characters for Japanese.
function wrap(ctx, text, maxW, maxLines) {
  const parts = text.includes(' ') ? text.split(/(?<= )/) : [...text]
  const lines = []
  let line = ''
  for (const part of parts) {
    if (ctx.measureText(line + part).width > maxW && line) { lines.push(line.trimEnd()); line = part } else line += part
  }
  if (line) lines.push(line.trimEnd())
  if (lines.length > maxLines) {
    const cut = lines.slice(0, maxLines)
    let last = cut[maxLines - 1]
    while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1)
    cut[maxLines - 1] = last.trimEnd() + '…'
    return cut
  }
  return lines
}

function useCardTexture(n, text, color) {
  return useMemo(() => {
    const W = 1024, H = Math.round((1024 * CARD_H) / CARD_W)
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')
    const r = 38, m = 6
    ctx.beginPath()
    ctx.moveTo(m + r, m)
    ctx.arcTo(W - m, m, W - m, H - m, r)
    ctx.arcTo(W - m, H - m, m, H - m, r)
    ctx.arcTo(m, H - m, m, m, r)
    ctx.arcTo(m, m, W - m, m, r)
    ctx.closePath()
    ctx.fillStyle = '#161e3a'
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = color
    ctx.stroke()

    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(96, H / 2, 46, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0b0f1a'
    ctx.font = '700 54px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(n + 1), 96, H / 2 + 3)

    ctx.font = '600 50px system-ui, "Hiragino Sans", "Noto Sans JP", sans-serif'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#f2f5ff'
    const lines = wrap(ctx, clause(text), W - 210, 2)
    const lh = 62
    const top = H / 2 - ((lines.length - 1) * lh) / 2
    lines.forEach((l, i) => ctx.fillText(l, 170, top + i * lh + 3))

    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [n, text, color])
}

function Card({ n, y, text, color, active, onSelect }) {
  const body = useRef()
  const halo = useRef()
  const tex = useCardTexture(n, text, color)
  useFrame(() => {
    body.current.position.z += ((active ? 0.45 : 0) - body.current.position.z) * 0.2
    const s = active ? 1.04 : 1
    body.current.scale.lerp({ x: s, y: s, z: 1 }, 0.2)
    halo.current.material.opacity += ((active ? 0.85 : 0) - halo.current.material.opacity) * 0.2
  })
  return (
    <group position={[0.25, y, 0]}>
      <group ref={body}>
        <mesh ref={halo} position={[0, 0, -0.02]}>
          <planeGeometry args={[CARD_W + 0.35, CARD_H + 0.35]} />
          <meshBasicMaterial color={color} transparent opacity={0} />
        </mesh>
        <mesh
          onClick={(e) => { e.stopPropagation(); onSelect(n) }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <planeGeometry args={[CARD_W, CARD_H]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function Scene({ c, color, active, onSelect }) {
  const n = c.points.length
  const ys = useMemo(() => c.points.map((_, i) => ((n - 1) / 2 - i) * GAP), [n, c.points])
  const marker = useRef()
  const phase = useRef(0)

  useFrame((_, dt) => {
    let target
    if (active !== null) target = ys[active]
    else {
      phase.current = (phase.current + dt * 0.55) % n
      target = ys[0] - phase.current * GAP
    }
    const m = marker.current
    m.position.y += (target - m.position.y) * (active !== null ? 0.2 : 1)
    m.scale.setScalar(1 + Math.sin(performance.now() / 220) * 0.12)
  })

  return (
    <group>
      <Line points={[[RAIL_X, ys[0] + 0.4, 0], [RAIL_X, ys[n - 1] - 0.4, 0]]} color="#34406a" lineWidth={2} />
      {ys.map((y, i) => (
        <mesh key={i} position={[RAIL_X, y, 0]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color={active === i ? '#ffffff' : '#4a5a92'} />
        </mesh>
      ))}
      <mesh ref={marker} position={[RAIL_X, ys[0], 0.05]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {c.points.map((text, i) => (
        <Card key={i} n={i} y={ys[i]} text={text} color={color} active={active === i} onSelect={onSelect} />
      ))}
    </group>
  )
}

export default function ConceptMap({ c, color, active, onSelect }) {
  const t = useT()
  const n = c.points.length
  const halfH = ((n - 1) * GAP + CARD_H) / 2 + 0.2
  return (
    <>
      <Stage halfW={2.6} halfH={halfH} elev={0.08} height={Math.min(470, 90 + n * 72)} limit={{ az: 0.55, pol: 0.28 }}>
        <Scene c={c} color={color} active={active} onSelect={onSelect} />
      </Stage>
      <Caption>
        {active === null
          ? <span className="muted">{t('Tap a card (or a bullet above) to pin it. Drag to tilt.', 'カード（または上の箇条書き）をタップして固定します。ドラッグで傾けられます。')}</span>
          : <><b>{active + 1}.</b> {c.points[active]}</>}
      </Caption>
    </>
  )
}
