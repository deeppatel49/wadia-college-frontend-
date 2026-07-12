'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Torus, Icosahedron, Html } from '@react-three/drei';
import * as THREE from 'three';

// Central VM Crystal Shield
function CentralCrystal() {
  const crystalRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      crystalRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
      <Icosahedron ref={crystalRef} args={[1.4, 1]} scale={1.1}>
        <MeshDistortMaterial
          color="#D4AF37"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          emissive="#504010"
          emissiveIntensity={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </Icosahedron>
    </Float>
  );
}

// Orbiting Rings
function OrbitingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = elapsed * 0.25;
      ring1Ref.current.rotation.y = elapsed * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -elapsed * 0.3;
      ring2Ref.current.rotation.z = elapsed * 0.2;
    }
  });

  return (
    <>
      {/* Gold Ring */}
      <Torus ref={ring1Ref} args={[2.8, 0.05, 8, 100]} rotation={[Math.PI / 4, 0, 0]}>
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
      </Torus>
      
      {/* Maroon Ring */}
      <Torus ref={ring2Ref} args={[3.4, 0.04, 8, 100]} rotation={[-Math.PI / 6, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#800020" emissive="#800020" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
      </Torus>
    </>
  );
}

interface ProgramNodeProps {
  label: string;
  color: string;
  emissive: string;
  badgeBg: string;
  badgeBorder: string;
  speed: number;
  radius: number;
  yScale: number;
  phase: number;
}

// Orbiting Program Node (Satellite) with projected 3D HTML Label tag
function ProgramNode({ 
  label, 
  color, 
  emissive, 
  badgeBg, 
  badgeBorder, 
  speed, 
  radius, 
  yScale, 
  phase 
}: ProgramNodeProps) {
  const nodeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + phase;
    if (nodeRef.current) {
      nodeRef.current.position.x = Math.sin(t) * radius;
      nodeRef.current.position.y = Math.cos(t) * radius * yScale;
      nodeRef.current.position.z = Math.cos(t) * radius * 0.6;
    }
  });

  return (
    <mesh ref={nodeRef}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial 
        color={color} 
        emissive={emissive} 
        emissiveIntensity={1.2} 
        roughness={0.1} 
        metalness={0.9} 
      />
      {/* Dynamic 3D Tag Projected inside the Canvas - Enlarged and high-contrast */}
      <Html distanceFactor={6.5} position={[0, 0.6, 0]} center>
        <div 
          className={`px-4 py-2 rounded-full border shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 transform hover:scale-110 select-none cursor-default font-black uppercase text-[10px] tracking-widest whitespace-nowrap ${badgeBg} ${badgeBorder}`}
        >
          {label}
        </div>
      </Html>
    </mesh>
  );
}

// Interactive Swirling Particle Field
function SwirlingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 450;
  
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const colorGold = new THREE.Color('#D4AF37');
    const colorMaroon = new THREE.Color('#800020');
    const colorNavy = new THREE.Color('#1B365D');
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Spherical distribution around the center
      const r = 3.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);
      
      const rand = Math.random();
      const chosen = rand < 0.4 ? colorGold : rand < 0.7 ? colorMaroon : colorNavy;
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }
    
    return { positions, colors };
  }, []);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      particlesRef.current.rotation.z = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Scene controller that tilts based on pointer position
function SceneController({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Lerp rotation for smooth mouse tracking parallax
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y, 
          state.pointer.x * 0.6, 
          0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x, 
          -state.pointer.y * 0.6, 
          0.05
      );
    }
  });

  return <group ref={groupRef}>{children}</group>;
}
interface Hero3DProps {
  node1?: string;
  node2?: string;
  node3?: string;
  node4?: string;
}

export default function Hero3D({ 
  node1 = 'B.Com Admissions', 
  node2 = 'B.A. Arts & Literature', 
  node3 = 'Fashion Designing', 
  node4 = 'Vocational Courses' 
}: Hero3DProps) {
  return (
    <div className="w-full h-full relative z-10 select-none">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-8, -8, -5]} color="#D4AF37" intensity={1.2} />
        <pointLight position={[6, 6, 6]} color="#800020" intensity={1} />
        
        <SceneController>
          <CentralCrystal />
          <OrbitingRings />
          
          {/* B.Com Admissions node - Vibrant Sky Blue Glow */}
          <ProgramNode
            label={node1}
            color="#38bdf8"
            emissive="#38bdf8"
            badgeBg="bg-sky-950/85 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.5)] text-sky-200"
            badgeBorder="border-sky-400"
            speed={0.7}
            radius={2.8}
            yScale={0.8}
            phase={0}
          />
          
          {/* B.A. Studies node - Vibrant Mint/Teal Glow */}
          <ProgramNode
            label={node2}
            color="#2dd4bf"
            emissive="#2dd4bf"
            badgeBg="bg-teal-950/85 backdrop-blur-md shadow-[0_0_15px_rgba(45,212,191,0.5)] text-teal-200"
            badgeBorder="border-teal-400"
            speed={0.65}
            radius={3.1}
            yScale={-0.6}
            phase={Math.PI / 2}
          />
          
          {/* Fashion Designing node - Vibrant Pink Glow */}
          <ProgramNode
            label={node3}
            color="#fb7185"
            emissive="#fb7185"
            badgeBg="bg-rose-950/85 backdrop-blur-md shadow-[0_0_15px_rgba(251,113,133,0.5)] text-rose-200"
            badgeBorder="border-rose-400"
            speed={0.8}
            radius={3.4}
            yScale={0.4}
            phase={Math.PI}
          />
          
          {/* Vocational Studies node - Vibrant Gold/Amber Glow */}
          <ProgramNode
            label={node4}
            color="#fbbf24"
            emissive="#fbbf24"
            badgeBg="bg-amber-950/85 backdrop-blur-md shadow-[0_0_15px_rgba(251,191,36,0.5)] text-amber-200"
            badgeBorder="border-amber-400"
            speed={0.75}
            radius={2.6}
            yScale={0.9}
            phase={Math.PI * 1.5}
          />

          <SwirlingParticles />
        </SceneController>
      </Canvas>
    </div>
  );
}
