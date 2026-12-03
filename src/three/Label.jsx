import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

// Text drawn to a canvas texture and shown as a sprite. Dependency-free, always faces the camera,
// and avoids the DOM overlay approach (which fights React 19 roots on mobile).
export default function Label({ text, position = [0, 0, 0], height = 0.3, color = '#ffffff' }) {
  const { tex, aspect } = useMemo(() => {
    const fs = 44
    const c = document.createElement('canvas')
    const ctx = c.getContext('2d')
    ctx.font = `600 ${fs}px system-ui, sans-serif`
    const w = Math.ceil(ctx.measureText(text).width) + 24
    c.width = w
    c.height = Math.round(fs * 1.5)
    ctx.font = `600 ${fs}px system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.shadowColor = 'rgba(0,0,0,0.9)'
    ctx.shadowBlur = 8
    ctx.fillStyle = color
    ctx.fillText(text, w / 2, c.height / 2)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return { tex: t, aspect: w / c.height }
  }, [text, color])

  useEffect(() => () => tex.dispose(), [tex])

  return (
    <sprite position={position} scale={[height * aspect, height, 1]} renderOrder={10}>
      <spriteMaterial map={tex} transparent depthTest={false} />
    </sprite>
  )
}
