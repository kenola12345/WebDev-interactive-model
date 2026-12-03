import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Fit from './Fit'

// Shared 3D canvas for labs: responsive framing, lights and drag-to-orbit.
export default function Stage({ halfW = 4, halfH = 3, elev = 0.6, children }) {
  return (
    <div className="stagebox">
      <Canvas dpr={[1, 2]} camera={{ fov: 50 }}>
        <Fit halfW={halfW} halfH={halfH} elev={elev} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 8, 5]} intensity={1.6} />
        {children}
        <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2.05} />
      </Canvas>
    </div>
  )
}
