import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { RefreshCw, Compass, Sparkles as SparkleIcon } from "lucide-react";
import { BoardMesh } from "./BoardMesh";
import { NoticeMesh3D } from "./NoticeMesh3D";
import { ParticleDust } from "./ParticleDust";
import { useNotices } from "../../context/useNotices";

export default function NoticeBoard3D() {
  const { filteredNotices, notices, openNotice } = useNotices();
  const [autoRotate, setAutoRotate] = useState(true);

  // Take filtered notices, or fall back to full notices array so 3D board is never empty
  const sourceList = filteredNotices.length > 0 ? filteredNotices : notices;
  const displayedNotices = sourceList.slice(0, 6);

  // 2 rows × 3 columns positions on the 3D board
  const positions = [
    [-2.35, 0.72, 0.08],
    [0, 0.72, 0.08],
    [2.35, 0.72, 0.08],
    [-2.35, -1.22, 0.08],
    [0, -1.22, 0.08],
    [2.35, -1.22, 0.08],
  ];

  const rotations = [
    [0, 0, 0.025],
    [0, 0, -0.015],
    [0, 0, 0.02],
    [0, 0, -0.02],
    [0, 0, 0.015],
    [0, 0, -0.015],
  ];

  return (
    <div className="three-viewport-wrapper">
      {/* 3D Scene Controls & Guidance UI */}
      <div className="three-overlay-top">
        <div className="three-badge">
          <SparkleIcon size={14} color="#818cf8" />
          <span>Interactive 3D Spatial Canvas</span>
        </div>
      </div>

      <div className="three-overlay-hint">
        <Compass size={15} color="#38bdf8" />
        <span>Click note to inspect • Drag mouse to rotate • Hover to elevate</span>
      </div>

      <div className="three-overlay-controls">
        <button
          className={`three-ctrl-btn ${autoRotate ? "active" : ""}`}
          onClick={() => setAutoRotate(!autoRotate)}
          title="Toggle 3D Orbit"
        >
          <RefreshCw size={14} />
          <span>{autoRotate ? "Orbit: ON" : "Orbit: PAUSED"}</span>
        </button>
      </div>

      {/* High Performance Clamped Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5.9], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          depth: true,
          stencil: false,
        }}
      >
        <Suspense fallback={null}>
          {/* Streamlined Performance Lights */}
          <ambientLight intensity={1.0} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-4, 3, 3]} intensity={1.5} color="#38bdf8" distance={10} />
          <pointLight position={[4, -3, 3]} intensity={1.5} color="#a855f7" distance={10} />

          {/* Orbit Controls with smooth damping */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2 + 0.18}
            minPolarAngle={Math.PI / 2 - 0.28}
            maxAzimuthAngle={0.45}
            minAzimuthAngle={-0.45}
            autoRotate={autoRotate}
            autoRotateSpeed={0.5}
            dampingFactor={0.08}
          />

          {/* Optimized Particle System */}
          <ParticleDust />

          {/* Floating Board & Note Cards */}
          <Float
            speed={1.5}
            rotationIntensity={0.08}
            floatIntensity={0.18}
            floatingRange={[-0.05, 0.05]}
          >
            <BoardMesh />

            {displayedNotices.map((notice, idx) => (
              <NoticeMesh3D
                key={notice.id}
                notice={notice}
                position={positions[idx] || [0, 0, 0.08]}
                rotation={rotations[idx] || [0, 0, 0]}
                onSelect={openNotice}
              />
            ))}
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
