import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function SynthGrid() {
  const meshRef = useRef();
  const count = 50;
  
  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      pos.push([
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20 - 5,
      ]);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {positions.map((pos, i) => (
        <Float
          key={i}
          speed={2 + Math.random() * 2}
          rotationIntensity={0.5}
          floatIntensity={1}
        >
          <mesh position={pos}>
            <boxGeometry args={[0.05, 0.05, Math.random() * 3 + 1]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? '#ff006e' : i % 3 === 1 ? '#00f5d4' : '#8338ec'}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function FloatingOrb() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.z += 0.001;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -8]}>
      <sphereGeometry args={[2, 64, 64]} />
      <MeshDistortMaterial
        color="#ff006e"
        transparent
        opacity={0.15}
        distort={0.3}
        speed={2}
        roughness={0.1}
      />
    </mesh>
  );
}

function GridFloor() {
  const gridRef = useRef();
  
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 2) % 2;
    }
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[60, 60, '#ff006e', '#1a1a2e']}
      position={[0, -5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    />
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} color="#ff006e" intensity={0.5} />
        <pointLight position={[-10, -10, -5]} color="#00f5d4" intensity={0.5} />
        
        <Stars
          radius={50}
          depth={50}
          count={2000}
          factor={3}
          saturation={0.8}
          fade
          speed={0.5}
        />
        
        <SynthGrid />
        <FloatingOrb />
        <GridFloor />
        
        <fog attach="fog" args={['#050508', 10, 40]} />
      </Canvas>
    </div>
  );
}