import React from "react";
import { Activity, Star, Users } from "lucide-react";
import {
  StatsConfig,
  TestimonialItem,
  calculateTestimonialSummary,
} from "@/lib/default-data";
import ScrollReveal3D from "@/components/ScrollReveal3D";

interface StatsBarProps {
  stats: StatsConfig;
  testimonials: TestimonialItem[];
}

export default function StatsBar({ stats, testimonials }: StatsBarProps) {
  const { averageFormatted, totalCount } =
    calculateTestimonialSummary(testimonials);

  return (
    <section
      id="statistik"
      aria-label="Statistik & Kepuasan Pelanggan"
      className="relative z-20 -mt-6 sm:-mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <ScrollReveal3D>
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.1)] p-5 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-slate-200">
          {/* Kolom 1: 500+ Pelanggan Aktif */}
          <div className="flex items-center gap-4 md:px-6 first:md:pl-2">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#0f172a] text-white shadow-lg shadow-blue-600/25">
              <Users className="h-7 w-7 text-[#22d3ee]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                  {stats.activeCustomersValue}
                </span>
                <span className="text-sm sm:text-base font-bold text-[#1d4ed8]">
                  {stats.activeCustomersLabel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                {stats.activeCustomersSub}
              </p>
            </div>
          </div>

          {/* Kolom 2: 5.0 / 5.0 Rating Kepuasan (Otomatis dari Testimoni) */}
          <div className="flex items-center gap-4 pt-5 md:pt-0 border-t md:border-t-0 border-slate-100 md:px-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#dc2626] to-rose-700 text-white shadow-lg shadow-red-600/25">
              <Star className="h-7 w-7 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                  {averageFormatted} / 5.0
                </span>
                <span className="text-sm sm:text-base font-bold text-[#dc2626]">
                  {stats.ratingLabel}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-slate-600 font-medium">
                  ({totalCount} Ulasan Pelanggan)
                </span>
              </div>
            </div>
          </div>

          {/* Kolom 3: 99.9% Uptime Jaringan */}
          <div className="flex items-center gap-4 pt-5 md:pt-0 border-t md:border-t-0 border-slate-100 md:px-6 last:md:pr-2">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#1d4ed8] to-cyan-600 text-white shadow-lg shadow-cyan-500/25">
              <Activity className="h-7 w-7 text-[#22d3ee]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                  {stats.uptimeValue}
                </span>
                <span className="text-sm sm:text-base font-bold text-[#1d4ed8]">
                  {stats.uptimeLabel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                {stats.uptimeSub}
              </p>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal3D>
    </section>
  );
}
