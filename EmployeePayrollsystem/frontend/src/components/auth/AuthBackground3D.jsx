import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Sparkles } from '@react-three/drei';

const DataParticles = () => {
  return (
    <>
      <Sparkles count={400} scale={20} size={3} speed={0.4} opacity={0.7} color="#38bdf8" />
      <Sparkles count={200} scale={15} size={5} speed={0.8} opacity={0.5} color="#818cf8" />
      <Sparkles count={100} scale={10} size={2} speed={1.2} opacity={0.8} color="#e0e7ff" />
    </>
  );
};

const VertexFusionScene = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      
      {/* Only keeping the small 3D lights/particles */}
      <DataParticles />
      
      <Environment preset="city" />
    </>
  );
};

const AuthBackground3D = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: 'radial-gradient(circle at center, #1e1b4b 0%, #020617 100%)' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <VertexFusionScene />
      </Canvas>
    </div>
  );
};

export default AuthBackground3D;
