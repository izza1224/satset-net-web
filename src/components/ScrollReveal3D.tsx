"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollReveal3DProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export default function ScrollReveal3D({
  children,
  delayMs = 0,
  className = "",
}: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transform: visible
          ? "perspective(1100px) rotateX(0deg) translateY(0px) scale(1)"
          : "perspective(1100px) rotateX(8deg) translateY(26px) scale(0.97)",
        opacity: visible ? 1 : 0,
      }}
      className={`transition-all duration-700 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
