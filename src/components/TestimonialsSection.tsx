import React from "react";
import { MessageSquareHeart, Star, Wifi } from "lucide-react";
import {
  TestimonialItem,
  calculateTestimonialSummary,
} from "@/lib/default-data";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="w-[280px] sm:w-[360px] shrink-0 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 p-4 sm:p-6 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(29,78,216,0.12)] transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Baris Atas: Rating Bintang + Badge Paket */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: item.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-400 text-amber-400"
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-[#1d4ed8]">
            <Wifi className="h-3 w-3 text-[#dc2626]" />
            {item.packageName}
          </span>
        </div>

        {/* Isi Ulasan */}
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          &ldquo;{item.comment}&rdquo;
        </p>
      </div>

      {/* Profil Pelanggan dengan Avatar Inisial Gradasi Warna-Warni */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center gap-3">
        <div
          className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarGradient} text-white font-extrabold text-xs sm:text-sm shadow-md`}
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <h3 className="text-xs sm:text-sm font-extrabold text-[#0f172a] truncate">
            {item.name}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-500 truncate">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const activeTestimonials = [...testimonials]
    .filter((t) => t.isActive)
    .sort((a, b) => a.order - b.order);

  const midpoint = Math.ceil(activeTestimonials.length / 2);
  const firstRow = activeTestimonials.slice(0, midpoint);
  const secondRow = activeTestimonials.slice(midpoint);

  const { averageFormatted, totalCount } =
    calculateTestimonialSummary(activeTestimonials);

  return (
    <section
      id="testimoni"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Testimoni */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#dc2626] mb-4">
            <MessageSquareHeart className="h-4 w-4 text-[#1d4ed8]" />
            <span>TESTIMONI PELANGGAN</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            Kata Mereka yang Sudah Pakai{" "}
            <span className="bg-gradient-to-r from-[#1d4ed8] to-[#dc2626] bg-clip-text text-transparent">
              WiFi SATSET.NET
            </span>
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Rata-rata kepuasan{" "}
            <strong className="text-[#0f172a]">{averageFormatted}/5.0</strong>{" "}
            dari <strong className="text-[#1d4ed8]">{totalCount} ulasan</strong>{" "}
            pelanggan rumahan, pekerja WFH, pelajar, hingga mitra UMKM.
          </p>
        </div>
      </div>

      {/* Marquee 2 Baris Bergerak Berlawanan Arah */}
      <div className="relative space-y-4 sm:space-y-6">
        {/* Gradasi Fade Kiri & Kanan */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent" />

        {/* Baris 1: Bergerak ke Kiri */}
        <div className="flex overflow-hidden">
          <div className="marquee-track flex w-max gap-4 sm:gap-6 animate-marquee-left py-1">
            {[...firstRow, ...firstRow].map((item, idx) => (
              <TestimonialCard key={`row1-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Baris 2: Bergerak ke Kanan (Berlawanan Arah) */}
        {secondRow.length > 0 && (
          <div className="flex overflow-hidden">
            <div className="marquee-track flex w-max gap-4 sm:gap-6 animate-marquee-right py-1">
              {[...secondRow, ...secondRow].map((item, idx) => (
                <TestimonialCard key={`row2-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
