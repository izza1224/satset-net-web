"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";
import { SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";
import Hero3DScene from "@/components/Hero3DScene";

interface HeroSectionProps {
  settings: SiteSettings;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const waInstallUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.defaultWaInstallMessage
  );

  const handlePrimaryCta = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "hero_install_cta",
    });
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0f172a] text-white pt-24 sm:pt-28 pb-10 sm:pb-12"
    >
      {/* Background Foto Fiber Optik & Router dengan Overlay Biru-Navy Gelap */}
      <div className="absolute inset-0 z-0">
        <img
          src={settings.heroImageUrl}
          alt="Jaringan Fiber Optik Berkecepatan Tinggi SATSET.NET"
          className="h-full w-full object-cover object-center scale-105 opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/95 via-[#0f172a]/85 to-[#1d4ed8]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-[#0f172a]/75" />
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
      </div>

      {/* Efek Cahaya Dekoratif Biru, Cyan & Merah */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#1d4ed8]/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 left-1/3 h-64 w-64 rounded-full bg-[#dc2626]/15 blur-3xl" />

      {/* Konten Utama Hero: 2 Kolom (Kiri Teks & CTA, Kanan Visual 3D Jaringan Interaktif) */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Kolom Kiri: Headline & CTA */}
            <div className="lg:col-span-7">
              {/* Badge Status Berkedip */}
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-cyan-400/35 px-3.5 sm:px-4 py-1.5 sm:py-2 mb-5 shadow-[0_0_24px_rgba(34,211,238,0.18)]">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22d3ee] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-cyan-100 tracking-wide">
                  {settings.heroBadge}
                </span>
              </div>

              {/* Sub-brand Tag */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#22d3ee] mb-3">
                <Sparkles className="h-4 w-4 text-[#dc2626]" />
                <span>
                  {settings.brandName} {settings.subBrand}
                </span>
              </div>

              {/* Judul Besar */}
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] xl:text-6xl font-extrabold tracking-tight leading-[1.12] text-white">
                {settings.heroTitlePrimary}{" "}
                <span className="block bg-gradient-to-r from-[#22d3ee] via-white to-blue-200 bg-clip-text text-transparent">
                  {settings.heroTitleAccent}
                </span>
              </h1>

              {/* Banner Slogan Khas Satset */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#dc2626]/90 to-[#1d4ed8]/90 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-lg border border-white/15">
                <Wifi className="h-4 w-4 text-[#22d3ee]" />
                <span>&ldquo;{settings.tagline}&rdquo;</span>
              </div>

              {/* Deskripsi */}
              <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-200/95 leading-relaxed max-w-2xl">
                {settings.heroDescription}
              </p>

              {/* Poin Keunggulan Cepat */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#22d3ee] shrink-0" />
                  100% Full Fiber Optik
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#22d3ee] shrink-0" />
                  Murni Unlimited Tanpa FUP
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#22d3ee] shrink-0" />
                  Mulai Rp 110.000 / bulan
                </span>
              </div>

              {/* 2 Tombol Utama */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <a
                  href={waInstallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handlePrimaryCta}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#dc2626] via-red-600 to-[#1d4ed8] hover:from-red-500 hover:to-blue-600 px-6 sm:px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-[0_10px_30px_rgba(220,38,38,0.45)] hover:shadow-[0_12px_35px_rgba(34,211,238,0.4)] border border-white/20 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 fill-white/20 shrink-0" />
                  <span>Pasang WiFi Sekarang (WA)</span>
                </a>

                <a
                  href="#paket"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 hover:border-[#22d3ee]/60 px-6 sm:px-7 py-4 text-sm sm:text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Lihat Paket</span>
                  <ArrowRight className="h-4 w-4 text-[#22d3ee] group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Kolom Kanan: Visual 3D Hologram Jaringan Fiber Optik Interaktif */}
            <div className="lg:col-span-5 mt-2 lg:mt-0">
              <Hero3DScene />
            </div>
          </div>
        </div>
      </div>

      {/* Indikator Scroll ke Bawah */}
      <div className="relative z-10 flex justify-center pt-3">
        <a
          href="#statistik"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-semibold text-slate-300/85 hover:text-[#22d3ee] transition-colors"
        >
          <span className="tracking-wider uppercase text-[11px]">
            Scroll ke bawah
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/20 group-hover:border-[#22d3ee]/60 animate-bounce">
            <ChevronDown className="h-4 w-4 text-[#22d3ee]" />
          </span>
        </a>
      </div>
    </section>
  );
}
