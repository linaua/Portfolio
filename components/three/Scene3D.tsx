'use client';
import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere() {
const meshRef = useRef<THREE.Mesh>(null);
useFrame((state) => {
if (!meshRef.current) return;
meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.20;
});
return (
<Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
<Sphere ref={meshRef} args={[1.4, 100, 100]}>
<MeshDistortMaterial
color='#6366f1'
attach='material'
distort={0.45}
speed={2.5}
roughness={0.1}
metalness={0.9}
/>
</Sphere>
</Float>
);
}

function ParticleField() {
const points = useRef<THREE.Points>(null);
useFrame((state) => {
if (points.current) {
points.current.rotation.y = state.clock.getElapsedTime() * 0.04;
}
});
const positions = new Float32Array(
Array.from({ length: 600 }, () => (Math.random() - 0.5) * 12)
);
return (
<points ref={points}>
<bufferGeometry>
<bufferAttribute attach='attributes-position'
args={[positions, 3]} />
</bufferGeometry>
<pointsMaterial size={0.03} color='#a78bfa' transparent opacity={0.7} />
</points>
);
}

export function Scene3D() {
return (
<Canvas
camera={{ position: [0, 0, 4], fov: 55 }}
className='absolute! inset-0'
gl={{ antialias: true, alpha: true }}
dpr={[1, 1.5]}
>
<ambientLight intensity={0.2} />
<pointLight position={[4, 4, 4]} intensity={1.5} color='#6366f1' />
<pointLight position={[-4, -2, -4]} intensity={1} color='#ec4899' />
<spotLight position={[0, 6, 0]} intensity={1} color='#a78bfa' />
<Stars radius={80} depth={50} count={4000} factor={4} fade speed={1.5} />
<Suspense fallback={null}>
<AnimatedSphere />
<ParticleField />
</Suspense>
</Canvas>
);
}
