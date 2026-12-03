import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

// Positions the camera so a scene of the given half-extents always fits the canvas,
// including tall, narrow phone screens.
export default function Fit({ halfW = 4, halfH = 3, elev = 0.5, fov = 50 }) {
  const { camera, size } = useThree()
  useEffect(() => {
    const aspect = size.width / size.height
    const t = Math.tan((fov * Math.PI) / 360)
    const d = Math.max(halfW / (t * aspect), halfH / t) * 1.05
    camera.position.set(0, Math.sin(elev) * d, Math.cos(elev) * d)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [size.width, size.height, halfW, halfH, elev, fov, camera])
  return null
}
