import React from "react";

export default function UniversityLogo({ size = 44, animated = true, showText = true }) {
  return (
    <div className="university-brand-badge" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
      {/* 3D Emerald Aurora Shield Emblem */}
      <div
        className={`logo-emblem-container ${animated ? "animated-glow" : ""}`}
        style={{
          width: size,
          height: size,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width={size}
          height={size}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 4px 14px rgba(16, 185, 129, 0.45))" }}
        >
          <defs>
            <linearGradient id="shieldGrad" x1="10" y1="10" x2="90" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#059669" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>

            <linearGradient id="innerShieldGrad" x1="20" y1="20" x2="80" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0e2923" />
              <stop offset="100%" stopColor="#051210" />
            </linearGradient>

            <linearGradient id="emeraldAccentGrad" x1="30" y1="25" x2="70" y2="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>

            <linearGradient id="neonLineGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>

            <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Emerald Crest */}
          <path
            d="M50 8 L88 22 C88 58 72 82 50 94 C28 82 12 58 12 22 L50 8 Z"
            fill="url(#shieldGrad)"
            stroke="url(#neonLineGrad)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Inner Jade Plate */}
          <path
            d="M50 15 L81 27 C81 56 68 76 50 86 C32 76 19 56 19 27 L50 15 Z"
            fill="url(#innerShieldGrad)"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1.5"
          />

          {/* Academic Diamond Core */}
          <polygon
            points="50,28 72,39 50,49 28,39"
            fill="url(#emeraldAccentGrad)"
            stroke="#ffffff"
            strokeWidth="1.2"
            filter="url(#subtleGlow)"
          />

          {/* Academic Cap Base Arc */}
          <path
            d="M36 44 C36 53 64 53 64 44"
            fill="none"
            stroke="url(#emeraldAccentGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Tassel Cord & Bead */}
          <path
            d="M50 39 L74 46 L76 58"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="76" cy="59" r="2.8" fill="#34d399" />

          {/* Open Book Wings */}
          <path
            d="M32 64 C42 62 48 68 50 71 C52 68 58 62 68 64 L66 73 C56 71 52 75 50 78 C48 75 44 71 34 73 Z"
            fill="url(#neonLineGrad)"
            opacity="0.95"
          />

          {/* Central Star */}
          <circle cx="50" cy="57" r="2.2" fill="#ffffff" filter="url(#subtleGlow)" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="brand-text-block">
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span className="brand-title">UniBoard</span>
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 800,
                letterSpacing: "1px",
                background: "linear-gradient(135deg, #10b981, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                padding: "1px 6px",
                borderRadius: "6px",
                lineHeight: "1.2",
                boxShadow: "0 0 10px rgba(16, 185, 129, 0.25)",
              }}
            >
              3D
            </span>
          </div>
          <span className="brand-subtitle">Apex University Official Portal</span>
        </div>
      )}
    </div>
  );
}
