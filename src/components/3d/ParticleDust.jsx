import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

export function ParticleDust() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((_, delta) => {
    if (ring1.current) {
      ring1.current.rotation.x += delta * 0.2;
      ring1.current.rotation.y += delta * 0.3;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.15;
      ring2.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group>
      {/* Emerald Aurora Particle Dust */}
      <Sparkles
        count={40}
        scale={[12, 7, 6]}
        size={2}
        speed={0.3}
        color="#34d399"
        opacity={0.45}
      />

      {/* Cybernetic Accent Rings */}
      <group ref={ring1} position={[-4.6, 2.2, -0.8]}>
        <mesh>
          <torusGeometry args={[0.9, 0.018, 8, 36]} />
          <meshBasicMaterial color="#06b6d4" />
        </mesh>
      </group>

      <group ref={ring2} position={[4.7, -1.8, -0.6]}>
        <mesh>
          <torusGeometry args={[1.1, 0.022, 8, 36]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      </group>
    </group>
  );
}
