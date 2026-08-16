import React from "react";
import { RoundedBox, Text } from "@react-three/drei";

export function BoardMesh() {
  return (
    <group position={[0, 0, -0.05]}>
      {/* Outer Forest Jade Slate Frame */}
      <RoundedBox args={[7.8, 4.8, 0.14]} radius={0.1} smoothness={2}>
        <meshStandardMaterial
          color="#0d2621"
          roughness={0.5}
          metalness={0.6}
        />
      </RoundedBox>

      {/* Inner Metallic Bezel Rim */}
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[7.5, 4.5, 0.03]} />
        <meshStandardMaterial
          color="#081715"
          roughness={0.4}
          metalness={0.7}
        />
      </mesh>

      {/* Main Deep Oceanic Obsidian Board Surface */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[7.35, 4.35]} />
        <meshStandardMaterial
          color="#040d0c"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Luminescent Emerald Cyber Edge */}
      <mesh position={[0, 0, 0.062]}>
        <boxGeometry args={[7.45, 4.45, 0.01]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe={true}
        />
      </mesh>

      {/* Header Plaque */}
      <group position={[0, 1.95, 0.08]}>
        <RoundedBox args={[3.2, 0.35, 0.03]} radius={0.05} smoothness={2}>
          <meshStandardMaterial
            color="#081715"
            metalness={0.8}
            roughness={0.3}
          />
        </RoundedBox>
        <Text
          position={[0, 0, 0.02]}
          fontSize={0.14}
          color="#f0fdf4"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
          fontWeight="bold"
        >
          APEX UNIVERSITY BULLETIN
        </Text>
      </group>

      {/* Emerald Aurora Corner Accents */}
      {[
        [-3.65, 2.15],
        [3.65, 2.15],
        [-3.65, -2.15],
        [3.65, -2.15],
      ].map(([x, y], idx) => (
        <mesh key={idx} position={[x, y, 0.07]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial
            color="#34d399"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
