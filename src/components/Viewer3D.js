import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function Building({ config, accentColor }) {
  const groupRef = useRef();
  const { floors, width, depth } = config;
  const floorHeight = 0.6;
  const slabThickness = 0.08;
  const totalHeight = floors * floorHeight;
  const pillarRadius = 0.06;

  const accentThree = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x88aaff),
    transparent: true,
    opacity: 0.25,
    transmission: 0.6,
    roughness: 0.05,
    metalness: 0.1,
    side: THREE.DoubleSide,
  }), []);

  const concreteMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x2a2a4a),
    roughness: 0.8,
    metalness: 0.2,
  }), []);

  const pillarMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x3a3a5a),
    roughness: 0.5,
    metalness: 0.4,
  }), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const slabs = [];
  const panels = [];
  const pillars = [];

  for (let f = 0; f <= floors; f++) {
    const y = f * floorHeight - totalHeight / 2;
    slabs.push(
      <mesh key={`slab-${f}`} position={[0, y, 0]} material={concreteMaterial}>
        <boxGeometry args={[width, slabThickness, depth]} />
      </mesh>
    );
  }

  for (let f = 0; f < floors; f++) {
    const y = f * floorHeight - totalHeight / 2 + floorHeight / 2 + slabThickness / 2;
    const panelHeight = floorHeight - slabThickness;

    // Front
    panels.push(
      <mesh key={`front-${f}`} position={[0, y, depth / 2]} material={glassMaterial}>
        <boxGeometry args={[width - 0.1, panelHeight, 0.02]} />
      </mesh>
    );
    // Back
    panels.push(
      <mesh key={`back-${f}`} position={[0, y, -depth / 2]} material={glassMaterial}>
        <boxGeometry args={[width - 0.1, panelHeight, 0.02]} />
      </mesh>
    );
    // Left
    panels.push(
      <mesh key={`left-${f}`} position={[-width / 2, y, 0]} material={glassMaterial}>
        <boxGeometry args={[0.02, panelHeight, depth - 0.1]} />
      </mesh>
    );
    // Right
    panels.push(
      <mesh key={`right-${f}`} position={[width / 2, y, 0]} material={glassMaterial}>
        <boxGeometry args={[0.02, panelHeight, depth - 0.1]} />
      </mesh>
    );
  }

  const corners = [
    [-width / 2, -depth / 2],
    [width / 2, -depth / 2],
    [-width / 2, depth / 2],
    [width / 2, depth / 2],
  ];

  corners.forEach(([x, z], i) => {
    pillars.push(
      <mesh key={`pillar-${i}`} position={[x, 0, z]} material={pillarMaterial}>
        <cylinderGeometry args={[pillarRadius, pillarRadius, totalHeight + slabThickness, 8]} />
      </mesh>
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {slabs}
        {panels}
        {pillars}

        <pointLight
          position={[width, totalHeight / 2, depth]}
          color={accentThree}
          intensity={2}
          distance={15}
        />
        <pointLight
          position={[-width, -totalHeight / 4, -depth]}
          color={accentThree}
          intensity={1}
          distance={12}
        />
      </group>
    </Float>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#0a0a1a" transparent opacity={0.6} />
    </mesh>
  );
}

export default function Viewer3D({ building, accentColor }) {
  const cameraDistance = Math.max(building.floors * 0.5, 6);

  return (
    <div style={{
      width: '100%',
      height: 500,
      borderRadius: 16,
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at center, #1a1a3e 0%, #0a0a1a 100%)',
      border: '1px solid rgba(255,255,255,0.06)',
    }}>
      <Canvas
        camera={{ position: [cameraDistance, cameraDistance * 0.6, cameraDistance], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 10, 5]} intensity={0.5} color="#ffffff" />

        <Building config={building} accentColor={accentColor} />
        <Ground />

        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={cameraDistance * 2.5}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate
          autoRotateSpeed={0.5}
        />

        <fog attach="fog" args={['#0a0a1a', 15, 35]} />
      </Canvas>
    </div>
  );
}
