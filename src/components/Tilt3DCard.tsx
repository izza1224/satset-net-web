"use client";

import React, { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
}

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  glareColor = "rgba(34, 211, 238, 0.22)",
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [styleState, setStyleState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Aktifkan efek miring kursor pada perangkat non-sentuh agar scroll HP tetap ringan
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 .. 1
    const py = (e.clientY - rect.top) / rect.height; // 0 .. 1

    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = -(py - 0.5) * 2 * maxTilt;

    setStyleState({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setStyleState((prev) => ({
      ...prev,
      rx: 0,
      ry: 0,
      active: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1100px",
      }}
      className="h-full"
    >
      <div
        style={{
          transform: styleState.active
            ? `rotateX(${styleState.rx.toFixed(2)}deg) rotateY(${styleState.ry.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transformStyle: "preserve-3d",
          transition: styleState.active
            ? "transform 110ms ease-out"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`relative h-full ${className}`}
      >
        {children}

        {/* Kilau Cahaya Hologram 3D Mengikuti Sudut Kursor */}
        <div
          aria-hidden="true"
          style={{
            opacity: styleState.active ? 1 : 0,
            background: `radial-gradient(circle 240px at ${styleState.gx.toFixed(1)}% ${styleState.gy.toFixed(1)}%, ${glareColor}, transparent 80%)`,
          }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
