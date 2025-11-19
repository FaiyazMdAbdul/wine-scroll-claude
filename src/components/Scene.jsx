import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import WineBottle from './WineBottle';

export default function Scene({ scrollProgress }) {
  return (
    <div className="canvas-container">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />

        {/* Lighting setup */}
        <ambientLight intensity={0.3} />

        {/* Key light - main illumination */}
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />

        {/* Fill light - soften shadows */}
        <directionalLight
          position={[-3, 2, -3]}
          intensity={0.5}
          color="#fff5e1"
        />

        {/* Rim light - edge highlight */}
        <spotLight
          position={[0, 5, -5]}
          intensity={0.8}
          angle={0.6}
          penumbra={1}
          color="#d4af37"
        />

        {/* Accent light from below */}
        <pointLight position={[0, -2, 2]} intensity={0.3} color="#d4af37" />

        <Suspense fallback={null}>
          <WineBottle scrollProgress={scrollProgress} />
        </Suspense>

        {/* Optional: Enable for debugging */}
        {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
      </Canvas>
    </div>
  );
}
