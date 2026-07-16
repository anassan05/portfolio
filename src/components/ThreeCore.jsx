import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Float helper for points
function FloatingParticles({ count = 200 }) {
  const pointsRef = useRef();
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = time * 0.03;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#3B82F6"
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Central Core Sphere Node Cluster
function CentralCore() {
  const meshRef = useRef();
  const outerRef = useRef();
  const { mouse } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.15;
      meshRef.current.rotation.y = time * 0.2;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.x * 0.5, 0.1);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.y * 0.5, 0.1);
    }
    
    if (outerRef.current) {
      outerRef.current.rotation.x = -time * 0.08;
      outerRef.current.rotation.y = -time * 0.12;
      outerRef.current.position.x = THREE.MathUtils.lerp(outerRef.current.position.x, mouse.x * 0.7, 0.1);
      outerRef.current.position.y = THREE.MathUtils.lerp(outerRef.current.position.y, mouse.y * 0.7, 0.1);
    }
  });

  return (
    <group>
      {/* Inner Glowing Node Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#3B82F6"
          wireframe
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Outer Orbiting Core Shell */}
      <mesh ref={outerRef}>
        <dodecahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Center glowing focal point */}
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

export default function ThreeCore() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-full h-full relative flex items-center justify-center min-h-[350px] md:min-h-[500px]">
      {hasError ? (
        // WebGL Fallback Card
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 border border-border bg-card-bg/40 backdrop-blur rounded-2xl">
          <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center text-primary animate-pulse mb-4">
            <span className="text-xl font-mono">AI</span>
          </div>
          <h3 className="text-lg font-display text-white mb-2">Neural Network Visualization</h3>
          <p className="text-sm text-secondary-text max-w-xs">
            Interactive 3D visualization is loading in the background.
          </p>
        </div>
      ) : (
        <div className="w-full h-full">
          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 60 }}
            onError={() => setHasError(true)}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#3B82F6" />
            <FloatingParticles count={250} />
            <CentralCore />
          </Canvas>
        </div>
      )}
    </div>
  );
}
