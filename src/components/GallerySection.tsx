"use client";

import React, { useEffect, useState } from "react";
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import { GalleryItem, SiteSettings } from "@/lib/default-data";
import Tilt3DCard from "@/components/Tilt3DCard";
import ScrollReveal3D from "@/components/ScrollReveal3D";

interface GallerySectionProps {
  items: GalleryItem[];
  settings: SiteSettings;
}

export default function GallerySection({
  items,
  settings,
}: GallerySectionProps) {
  const activeItems = [...items]
    .filter((item) => item.isActive)
    .sort((a, b) => a.order - b.order);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % activeItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + activeItems.length) % activeItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, activeItems.length]);

  const selectedItem =
    selectedIndex !== null ? activeItems[selectedIndex] : null;

  return (
    <section
      id="dokumentasi"
      className="relative py-20 sm:py-24 bg-[#0f172a] text-white overflow-hidden"
    >
      {/* Background Pola Tech Grid & Glow */}
      <div className="absolute inset-0 bg-tech-grid opacity-35 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 right-1/4 h-80 w-80 rounded-full bg-[#1d4ed8]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#dc2626]/15 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-400/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#22d3ee] mb-4">
            <Camera className="h-4 w-4 text-[#dc2626]" />
            <span>GALERI DOKUMENTASI &amp; INFRASTRUKTUR LAPANGAN</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Instalasi Rapi, Alat Modern &amp;{" "}
            <span className="bg-gradient-to-r from-[#22d3ee] to-blue-300 bg-clip-text text-transparent">
              Tim Teknisi Siaga di Lapangan
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Intip standar kerja nyata tim{" "}
            <strong className="text-white">
              {settings.brandName} ({settings.companyName})
            </strong>{" "}
            mulai dari pemasangan router di rumah pelanggan, distribusi jaringan
            ODP fiber optik, hingga pengecekan kualitas sinyal. Klik kartu untuk
            memperbesar foto.
          </p>
        </div>

        {/* Grid 4 Kartu Foto dengan Fitur 3D Tilt & Klik untuk Memperbesar (Lightbox) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeItems.map((item, index) => (
            <ScrollReveal3D key={item.id} delayMs={index * 90}>
              <Tilt3DCard
                maxTilt={8}
                glareColor="rgba(34, 211, 238, 0.2)"
                className="rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="group w-full h-full text-left flex flex-col rounded-3xl bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-[#22d3ee]/60 overflow-hidden shadow-xl transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
                >
              {/* Thumbnail Foto Lapangan */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

                {/* Badge Kategori */}
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0f172a]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-bold text-[#22d3ee]">
                  <Wrench className="h-3 w-3 text-[#dc2626]" />
                  {item.badge}
                </span>

                {/* Overlay Tombol Zoom saat Hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#0f172a] px-3.5 py-2 text-xs font-extrabold shadow-lg">
                    <ZoomIn className="h-4 w-4 text-[#1d4ed8]" />
                    Perbesar Foto
                  </span>
                </div>

                {/* Petunjuk Tap di HP */}
                <span className="sm:hidden absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#0f172a]/85 border border-white/20 px-2.5 py-1 text-[10px] font-semibold text-slate-200">
                  <ZoomIn className="h-3 w-3 text-[#22d3ee]" />
                  Zoom
                </span>
              </div>

              {/* Detail Kartu */}
              <div className="flex-1 flex flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-cyan-300/80">
                    {item.code}
                  </span>
                  <h3 className="mt-1.5 text-base sm:text-lg font-extrabold text-white group-hover:text-[#22d3ee] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-slate-300/90 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#22d3ee]">
                  <span>Lihat Foto &amp; Detail</span>
                  <ZoomIn className="h-4 w-4 group-hover:scale-110 transition-transform" />
                </div>
              </div>
                </button>
              </Tilt3DCard>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      {/* Modal Lightbox Interaktif */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0f172a] border border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.75)] text-white"
          >
            {/* Tombol Tutup */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup pratinjau"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 hover:bg-[#dc2626] border border-white/20 text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Foto Diperbesar */}
              <div className="lg:col-span-7 relative bg-slate-950 flex items-center justify-center min-h-[250px] sm:min-h-[380px]">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full h-full max-h-[460px] object-cover"
                />

                {/* Navigasi Kiri / Kanan */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + activeItems.length) %
                        activeItems.length
                    )
                  }
                  aria-label="Sebelumnya"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 hover:bg-[#1d4ed8] border border-white/20 text-white transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % activeItems.length)
                  }
                  aria-label="Berikutnya"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 hover:bg-[#1d4ed8] border border-white/20 text-white transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Keterangan Dokumentasi / Infrastruktur */}
              <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d4ed8]/30 border border-cyan-400/30 px-3 py-1 text-xs font-bold text-[#22d3ee]">
                    {selectedItem.badge}
                  </span>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {selectedItem.code}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#22d3ee]">
                    {selectedItem.categoryTag}
                  </p>

                  <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                    {selectedItem.highlights.map((hl, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Foto {selectedIndex + 1} dari {activeItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2 font-bold text-white transition-colors"
                  >
                    Tutup Foto
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
