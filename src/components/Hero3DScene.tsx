"use client";

import React, { useEffect, useRef, useState } from "react";
import { Activity, Gauge, Sparkles, Wifi } from "lucide-react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  isHub: boolean;
  pulseOffset: number;
}

interface Packet3D {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

export default function Hero3DScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Refs untuk interaksi rotasi 3D halus tanpa re-render React setiap frame
  const pointerRef = useRef({
    targetRotX: 0.22,
    targetRotY: 0,
    rotX: 0.22,
    rotY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    autoSpinSpeed: 0.0045,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    // Bangun titik-titik bola jaringan 3D (Fibonacci Sphere)
    const NODE_COUNT = 46;
    const nodes: Node3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      nodes.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        isHub: i % 6 === 0,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    // Bangun jalur koneksi serat optik antar titik terdekat di ruang 3D
    const edges: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.56) {
          edges.push([i, j]);
        }
      }
    }

    // Paket cahaya data (photon) yang melesat di jalur fiber 3D
    const packetColors = ["#22d3ee", "#38bdf8", "#dc2626", "#ffffff"];
    const packets: Packet3D[] = Array.from({ length: 22 }, (_, idx) => {
      const edge = edges[idx % Math.max(1, edges.length)] || [0, 1];
      return {
        fromIdx: edge[0],
        toIdx: edge[1],
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.012,
        color: packetColors[idx % packetColors.length],
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Fungsi rotasi titik 3D + proyeksi perspektif kamera
    const projectPoint = (
      x: number,
      y: number,
      z: number,
      rotX: number,
      rotY: number,
      radius: number
    ) => {
      // Rotasi sumbu Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      // Rotasi sumbu X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const fov = 3.2;
      const scale = fov / (fov - z2 * 0.85);
      return {
        sx: width / 2 + x1 * radius * scale,
        sy: height / 2 + y2 * radius * scale,
        z: z2,
        scale,
      };
    };

    let time = 0;

    const render = () => {
      time += 0.025;
      const p = pointerRef.current;

      if (!p.isDragging) {
        p.targetRotY += p.autoSpinSpeed;
      }

      // Lerp halus menuju rotasi target
      p.rotX += (p.targetRotX - p.rotX) * 0.08;
      p.rotY += (p.targetRotY - p.rotY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const sphereRadius = Math.min(width, height) * 0.34;
      const cx = width / 2;
      const cy = height / 2;

      // 1. Inti Cahaya Hologram (Core Glow) di pusat bola 3D
      const coreGlow = ctx.createRadialGradient(
        cx,
        cy,
        4,
        cx,
        cy,
        sphereRadius * 1.25
      );
      coreGlow.addColorStop(0, "rgba(34, 211, 238, 0.32)");
      coreGlow.addColorStop(0.45, "rgba(29, 78, 216, 0.16)");
      coreGlow.addColorStop(0.78, "rgba(220, 38, 38, 0.07)");
      coreGlow.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // 2. Cincin Orbit Gelombang Sinyal WiFi 3D
      const ringConfigs = [
        { r: sphereRadius * 1.18, tiltX: 1.12, tiltZ: 0.3, color: "34, 211, 238" },
        { r: sphereRadius * 1.3, tiltX: -0.95, tiltZ: -0.45, color: "29, 78, 216" },
        { r: sphereRadius * 0.92, tiltX: 0.5, tiltZ: 0.9, color: "220, 38, 38" },
      ];

      ringConfigs.forEach((ring, rIdx) => {
        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const angle = (s / steps) * Math.PI * 2 + time * (rIdx % 2 === 0 ? 0.35 : -0.28);
          const rx = Math.cos(angle);
          const ry = Math.sin(angle) * Math.cos(ring.tiltX);
          const rz = Math.sin(angle) * Math.sin(ring.tiltX);

          // Rotasi ring tambahan pada Z
          const cosZ = Math.cos(ring.tiltZ);
          const sinZ = Math.sin(ring.tiltZ);
          const fx = rx * cosZ - ry * sinZ;
          const fy = rx * sinZ + ry * cosZ;

          const pt = projectPoint(fx, fy, rz, p.rotX * 0.5, p.rotY * 0.4, ring.r);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = `rgba(${ring.color}, 0.26)`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      });

      // Proyeksi seluruh node jaringan 3D
      const projected = nodes.map((n) =>
        projectPoint(n.x, n.y, n.z, p.rotX, p.rotY, sphereRadius)
      );

      // 3. Gambar Kabel Serat Optik 3D (berdasarkan kedalaman Z)
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.06, Math.min(0.55, (avgZ + 1.15) * 0.28));

        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
        ctx.lineWidth = avgZ > 0.2 ? 1.35 : 0.8;
        ctx.stroke();
      }

      // 4. Gambar Paket Data Cahaya (Photons) Melesat di Jalur Fiber
      packets.forEach((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          pkt.progress = 0;
          if (edges.length > 0) {
            const nextEdge = edges[Math.floor(Math.random() * edges.length)];
            const reverse = Math.random() > 0.5;
            pkt.fromIdx = reverse ? nextEdge[1] : nextEdge[0];
            pkt.toIdx = reverse ? nextEdge[0] : nextEdge[1];
          }
        }

        const a = projected[pkt.fromIdx];
        const b = projected[pkt.toIdx];
        if (!a || !b) return;

        const px = a.sx + (b.sx - a.sx) * pkt.progress;
        const py = a.sy + (b.sy - a.sy) * pkt.progress;
        const pz = a.z + (b.z - a.z) * pkt.progress;

        if (pz > -0.65) {
          const size = Math.max(1.8, (pz + 1.4) * 1.9);
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.shadowColor = pkt.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // 5. Urutkan & Gambar Node 3D (Back-to-Front Z-Sorting)
      const sortedIndices = projected
        .map((pt, idx) => ({ idx, z: pt.z }))
        .sort((a, b) => a.z - b.z);

      sortedIndices.forEach(({ idx }) => {
        const pt = projected[idx];
        const node = nodes[idx];
        const depthAlpha = Math.max(0.2, Math.min(1, (pt.z + 1.2) * 0.55));
        const pulse = 1 + Math.sin(time * 2 + node.pulseOffset) * 0.22;
        const baseRadius = node.isHub ? 4.2 : 2.3;
        const r = baseRadius * pt.scale * pulse;

        if (node.isHub && pt.z > -0.2) {
          // Lingkaran halo untuk titik ODP / Hub Utama
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle =
            idx % 12 === 0
              ? `rgba(220, 38, 38, ${(depthAlpha * 0.28).toFixed(3)})`
              : `rgba(34, 211, 238, ${(depthAlpha * 0.28).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = node.isHub
          ? idx % 12 === 0
            ? `rgba(248, 113, 113, ${depthAlpha.toFixed(3)})`
            : `rgba(34, 211, 238, ${depthAlpha.toFixed(3)})`
          : `rgba(226, 232, 240, ${(depthAlpha * 0.85).toFixed(3)})`;
        ctx.fill();
      });

      // 6. Inti Pemancar Sinyal 3D di Tengah Bola
      const corePulse = 1 + Math.sin(time * 2.4) * 0.12;
      ctx.beginPath();
      ctx.arc(cx, cy, 15 * corePulse, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34, 211, 238, 0.22)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#22d3ee";
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Interaksi Mouse / Touch untuk memutar Bola 3D & memiringkan HUD Cards
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 .. 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 .. 1

    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
    });

    const p = pointerRef.current;
    if (p.isDragging) {
      const dx = e.clientX - p.lastX;
      const dy = e.clientY - p.lastY;
      p.targetRotY += dx * 0.01;
      p.targetRotX = Math.max(-1.1, Math.min(1.1, p.targetRotX + dy * 0.01));
      p.lastX = e.clientX;
      p.lastY = e.clientY;
    } else {
      p.targetRotX = 0.22 + ny * 0.38;
      p.autoSpinSpeed = 0.0045 + nx * 0.006;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerRef.current.isDragging = true;
    pointerRef.current.lastX = e.clientX;
    pointerRef.current.lastY = e.clientY;
  };

  const handlePointerUpOrLeave = () => {
    pointerRef.current.isDragging = false;
    pointerRef.current.autoSpinSpeed = 0.0045;
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrLeave}
      onPointerLeave={handlePointerUpOrLeave}
      style={{ perspective: "1100px" }}
      className="relative w-full max-w-[460px] mx-auto select-none cursor-grab active:cursor-grabbing"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-square w-full max-h-[340px] sm:max-h-[430px] flex items-center justify-center transition-transform duration-200 ease-out"
      >
        {/* Lingkaran Aura Belakang */}
        <div
          style={{ transform: "translateZ(-30px)" }}
          className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#1d4ed8]/25 via-[#22d3ee]/15 to-[#dc2626]/20 blur-2xl"
        />

        {/* Bingkai Cincin HUD Hologram */}
        <div
          style={{ transform: "translateZ(-10px)" }}
          className="pointer-events-none absolute inset-4 sm:inset-6 rounded-full border border-cyan-400/15 shadow-[inset_0_0_50px_rgba(34,211,238,0.08)]"
        />

        {/* Kanvas Utama 3D Fiber Optic Sphere */}
        <canvas
          ref={canvasRef}
          aria-label="Visualisasi 3D Jaringan Fiber Optik SATSET.NET"
          className="w-full h-full block"
        />

        {/* Kartu HUD Melayang 3D #1: Kecepatan Fiber (Kanan Atas) */}
        <div
          style={{ transform: "translateZ(48px)" }}
          className="pointer-events-none absolute top-2 right-0 sm:top-5 sm:-right-3 rounded-2xl bg-[#0f172a]/85 backdrop-blur-xl border border-cyan-400/35 px-3.5 py-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.45)] animate-float"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] to-cyan-500 text-white shadow-md">
              <Gauge className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                Speed Fiber 3D
              </div>
              <div className="text-sm sm:text-base font-extrabold text-white leading-tight">
                Up to 100 Mbps
              </div>
            </div>
          </div>
          {/* Bar Indikator Speed Aktif */}
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#22d3ee] via-blue-400 to-[#dc2626]" />
          </div>
        </div>

        {/* Kartu HUD Melayang 3D #2: Low Ping & Tanpa FUP (Kiri Bawah) */}
        <div
          style={{ transform: "translateZ(56px)" }}
          className="pointer-events-none absolute bottom-3 left-0 sm:bottom-6 sm:-left-3 rounded-2xl bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 px-3.5 py-2.5 shadow-[0_18px_38px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#dc2626] to-rose-600 text-white shadow-md">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Low Latency
                </span>
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-white leading-tight mt-0.5">
                Ping Stabil • Tanpa FUP
              </div>
            </div>
          </div>
        </div>

        {/* Pill Badge Melayang 3D #3: Petunjuk Interaktif (Kiri Atas) */}
        <div
          style={{ transform: "translateZ(34px)" }}
          className="pointer-events-none absolute top-3 left-1 sm:top-6 sm:left-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] sm:text-[11px] font-bold text-cyan-100 shadow-lg"
        >
          <Wifi className="h-3 w-3 text-[#22d3ee]" />
          <span>FTTH Kudus Core</span>
          <Sparkles className="h-3 w-3 text-[#dc2626]" />
        </div>
      </div>

      {/* Keterangan Kecil Interaktif di Bawah Bola 3D */}
      <p className="text-center text-[11px] text-cyan-200/70 font-medium -mt-1">
        Geser atau arahkan kursor untuk memutar jaringan 3D
      </p>
    </div>
  );
}
