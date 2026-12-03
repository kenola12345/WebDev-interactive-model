import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Fit from './Fit'

// Shared 3D canvas for labs and concept visuals: responsive framing, lights and drag-to-orbit.
// `limit` ({ az, pol } in radians) keeps the camera near the front so flat text stays readable.
export default function Stage({ halfW = 4, halfH = 3, elev = 0.6, auto = false, height, limit, children }) {
  const lim = limit
    ? { minAzimuthAngle: -limit.az, maxAzimuthAngle: limit.az, minPolarAngle: Math.PI / 2 - limit.pol, maxPolarAngle: Math.PI / 2 + limit.pol }
    : { maxPolarAngle: Math.PI / 2.05 }
  return (
    <div className="stagebox" style={height ? { height, minHeight: 0 } : undefined}>
      <Canvas dpr={[1, 2]} camera={{ fov: 50 }}>
        <Fit halfW={halfW} halfH={halfH} elev={elev} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 8, 5]} intensity={1.6} />
        {children}
        <OrbitControls enablePan={false} enableZoom={false} autoRotate={auto} autoRotateSpeed={1.4} {...lim} />
      </Canvas>
    </div>
  )
}
