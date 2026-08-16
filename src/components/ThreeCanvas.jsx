import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  Text,
  MeshReflectorMaterial,
  RoundedBox,
  Sphere,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

// 3D Notice Board Pin
function BoardPin({ position, color = "#ff4757" }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.02, 0.08, 16]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.12]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

// 3D Floating Notice Card on the board
function NoteCard3D({ notice, position, rotation, onSelect }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.08 : 1.0;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 10
      );
      if (hovered) {
        meshRef.current.rotation.z = THREE.MathUtils.lerp(
          meshRef.current.rotation.z,
          0,
          delta * 8
        );
      } else {
        meshRef.current.rotation.z = THREE.MathUtils.lerp(
          meshRef.current.rotation.z,
          rotation[2],
          delta * 4
        );
      }
    }
  });

  const getCardColor = () => {
    if (notice.priority === "urgent") return "#ef4444";
    if (notice.priority === "high") return "#f59e0b";
    return "#3b82f6";
  };

  return (
    <group
      ref={meshRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(notice);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Card Base */}
      <RoundedBox args={[1.5, 1.8, 0.04]} radius={0.06} smoothness={4}>
        <meshPhysicalMaterial
          color={hovered ? "#222a45" : "#131b2e"}
          metalness={0.2}
          roughness={0.2}
          transmission={0.4}
          thickness={0.5}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive={getCardColor()}
          emissiveIntensity={hovered ? 0.25 : 0.05}
        />
      </RoundedBox>

      {/* Top Header Strip */}
      <mesh position={[0, 0.82, 0.025]}>
        <planeGeometry args={[1.4, 0.1]} />
        <meshBasicMaterial color={getCardColor()} />
      </mesh>

      {/* Pin at the top */}
      <BoardPin position={[0, 0.82, 0.02]} color={getCardColor()} />

      {/* Card Category Text */}
      <Text
        position={[-0.62, 0.65, 0.03]}
        fontSize={0.07}
        color={getCardColor()}
        anchorX="left"
        anchorY="top"
        font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff"
      >
        {notice.category.toUpperCase()}
      </Text>

      {/* Priority Badge */}
      <Text
        position={[0.62, 0.65, 0.03]}
        fontSize={0.06}
        color={hovered ? "#ffffff" : "#94a3b8"}
        anchorX="right"
        anchorY="top"
      >
        ● {notice.priority.toUpperCase()}
      </Text>

      {/* Notice Title */}
      <Text
        position={[-0.62, 0.45, 0.03]}
        fontSize={0.095}
        color="#ffffff"
        maxWidth={1.25}
        lineHeight={1.2}
        anchorX="left"
        anchorY="top"
        font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff"
      >
        {notice.title.length > 34
          ? notice.title.substring(0, 32) + "..."
          : notice.title}
      </Text>

      {/* Notice Snippet */}
      <Text
        position={[-0.62, 0.05, 0.03]}
        fontSize={0.065}
        color="#94a3b8"
        maxWidth={1.25}
        lineHeight={1.3}
        anchorX="left"
        anchorY="top"
      >
        {notice.body.substring(0, 75) + "..."}
      </Text>

      {/* Author & Date Footer */}
      <Text
        position={[-0.62, -0.68, 0.03]}
        fontSize={0.055}
        color="#64748b"
        anchorX="left"
        anchorY="bottom"
      >
        {notice.author}
      </Text>

      <Text
        position={[0.62, -0.68, 0.03]}
        fontSize={0.055}
        color="#64748b"
        anchorX="right"
        anchorY="bottom"
      >
        {notice.date}
      </Text>
    </group>
  );
}

// The 3D Futuristic Board Backing / Frame
function BoardFrame() {
  const frameRef = useRef();

  useFrame((state) => {
    if (frameRef.current) {
      frameRef.current.material.emissiveIntensity =
        0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group position={[0, 0, -0.1]}>
      {/* Main Glass/Dark Metallic Board */}
      <RoundedBox args={[7.2, 4.4, 0.12]} radius={0.15} smoothness={4}>
        <meshPhysicalMaterial
          color="#0b0f19"
          roughness={0.2}
          metalness={0.6}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          reflectivity={0.8}
        />
      </RoundedBox>

      {/* Glowing Outer Neon Frame Border */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[7.35, 4.55, 0.08]} />
        <meshStandardMaterial
          ref={frameRef}
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.35}
          wireframe={true}
        />
      </mesh>

      {/* University Brand Header on Board */}
      <group position={[0, 1.85, 0.08]}>
        <Text
          fontSize={0.22}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
          font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff"
        >
          ACADEMIC NOTICE BOARD
        </Text>
      </group>
    </group>
  );
}

// Cybernetic Floating Rings / Aesthetic Accents
function FloatingDecorations() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state, delta) => {
    if (ring1.current) {
      ring1.current.rotation.x += delta * 0.3;
      ring1.current.rotation.y += delta * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.x -= delta * 0.2;
      ring2.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group>
      <group ref={ring1} position={[-4.5, 2, -1]}>
        <mesh>
          <torusGeometry args={[0.8, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      <group ref={ring2} position={[4.6, -1.5, -0.5]}>
        <mesh>
          <torusGeometry args={[1.1, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>
    </group>
  );
}

// Scene Root
export default function ThreeCanvas({ notices, onSelectNotice, autoRotate = true }) {
  // Take the first 6 active notices to place in 3D grid on the board
  const featured = notices.slice(0, 6);

  // 2 rows x 3 columns layout positions & subtle initial rotations
  const positions = [
    [-2.2, 0.6, 0.06],
    [0, 0.6, 0.06],
    [2.2, 0.6, 0.06],
    [-2.2, -1.25, 0.06],
    [0, -1.25, 0.06],
    [2.2, -1.25, 0.06],
  ];

  const rotations = [
    [0, 0, 0.03],
    [0, 0, -0.02],
    [0, 0, 0.025],
    [0, 0, -0.03],
    [0, 0, 0.015],
    [0, 0, -0.02],
  ];

  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Lighting Setup */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, 4, 3]} intensity={2} color="#06b6d4" distance={10} />
      <pointLight position={[4, -4, 3]} intensity={2.5} color="#7c3aed" distance={10} />
      <spotLight
        position={[0, 6, 4]}
        angle={0.6}
        penumbra={0.8}
        intensity={2}
        color="#a78bfa"
      />

      {/* Orbit Controls with gentle clamping */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2 + 0.15}
        minPolarAngle={Math.PI / 2 - 0.25}
        maxAzimuthAngle={0.4}
        minAzimuthAngle={-0.4}
        autoRotate={autoRotate}
        autoRotateSpeed={0.6}
        dampingFactor={0.05}
      />

      {/* Sparkles Particle Dust Effect */}
      <Sparkles
        count={80}
        scale={[12, 8, 8]}
        size={2.5}
        speed={0.4}
        color="#38bdf8"
        opacity={0.6}
      />
      <Sparkles
        count={50}
        scale={[10, 6, 6]}
        size={3}
        speed={0.3}
        color="#c084fc"
        opacity={0.5}
      />

      {/* Floating 3D Board and Cards */}
      <Float
        speed={1.5}
        rotationIntensity={0.12}
        floatIntensity={0.25}
        floatingRange={[-0.08, 0.08]}
      >
        <BoardFrame />

        {featured.map((notice, idx) => (
          <NoteCard3D
            key={notice.id}
            notice={notice}
            position={positions[idx] || [0, 0, 0.06]}
            rotation={rotations[idx] || [0, 0, 0]}
            onSelect={onSelectNotice}
          />
        ))}

        <FloatingDecorations />
      </Float>
    </Canvas>
  );
}
