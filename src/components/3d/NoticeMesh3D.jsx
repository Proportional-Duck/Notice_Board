import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import { PRIORITIES } from "../../constants/categories";

function PushPin({ position, color }) {
  return (
    <group position={position}>
      {/* Pin Needle Base */}
      <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.015, 0.05, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Pin Head */}
      <mesh position={[0, 0, 0.09]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export function NoticeMesh3D({ notice, position, rotation, onSelect }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const priorityColor = PRIORITIES[notice.priority]?.color || "#10b981";

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = hovered ? 1.06 : 1.0;
    const targetZ = hovered ? position[2] + 0.1 : position[2];

    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 12
    );
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      targetZ,
      delta * 10
    );
  });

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
      {/* Frosted Jade Slate Card Base */}
      <RoundedBox args={[1.52, 1.76, 0.03]} radius={0.05} smoothness={2}>
        <meshStandardMaterial
          color={hovered ? "#173c36" : "#0d1e1b"}
          metalness={0.2}
          roughness={0.4}
          emissive={priorityColor}
          emissiveIntensity={hovered ? 0.2 : 0.04}
        />
      </RoundedBox>

      {/* Top Header Category Strip */}
      <mesh position={[0, 0.8, 0.018]}>
        <planeGeometry args={[1.42, 0.09]} />
        <meshBasicMaterial color={priorityColor} />
      </mesh>

      {/* Push Pin */}
      <PushPin position={[0, 0.8, 0.02]} color={priorityColor} />

      {/* Category Tag */}
      <Text
        position={[-0.64, 0.64, 0.022]}
        fontSize={0.065}
        color={priorityColor}
        anchorX="left"
        anchorY="top"
        fontWeight="bold"
      >
        {(notice.category || "NOTICE").toUpperCase()}
      </Text>

      {/* Priority Pill Indicator */}
      <Text
        position={[0.64, 0.64, 0.022]}
        fontSize={0.058}
        color={hovered ? "#f0fdf4" : "#94a3b8"}
        anchorX="right"
        anchorY="top"
      >
        ● {(notice.priority || "NORMAL").toUpperCase()}
      </Text>

      {/* Notice Title */}
      <Text
        position={[-0.64, 0.44, 0.022]}
        fontSize={0.092}
        color="#f0fdf4"
        maxWidth={1.28}
        lineHeight={1.22}
        anchorX="left"
        anchorY="top"
        fontWeight="bold"
      >
        {notice.title && notice.title.length > 36
          ? notice.title.substring(0, 34) + "..."
          : notice.title || "Announcement"}
      </Text>

      {/* Notice Snippet Body */}
      <Text
        position={[-0.64, 0.02, 0.022]}
        fontSize={0.062}
        color="#94a3b8"
        maxWidth={1.28}
        lineHeight={1.35}
        anchorX="left"
        anchorY="top"
      >
        {notice.body ? notice.body.substring(0, 78) + "..." : ""}
      </Text>

      {/* Author/Issuer */}
      <Text
        position={[-0.64, -0.66, 0.022]}
        fontSize={0.052}
        color="#5e726f"
        anchorX="left"
        anchorY="bottom"
      >
        {notice.author && notice.author.length > 24
          ? notice.author.substring(0, 22) + "..."
          : notice.author || "Apex University"}
      </Text>

      {/* Date */}
      <Text
        position={[0.64, -0.66, 0.022]}
        fontSize={0.052}
        color="#5e726f"
        anchorX="right"
        anchorY="bottom"
      >
        {notice.date || ""}
      </Text>
    </group>
  );
}
