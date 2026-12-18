"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  MapPin,
  MessageCircle,
  Wrench,
  Zap,
} from "lucide-react";
import { InstallStepItem, SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";
import Tilt3DCard from "@/components/Tilt3DCard";
import ScrollReveal3D from "@/components/ScrollReveal3D";

interface HowToOrderSectionProps {
  steps: InstallStepItem[];
  settings: SiteSettings;
}

function renderStepIcon(iconName: InstallStepItem["iconName"]) {
  switch (iconName) {
    case "MessageCircle":
      return <MessageCircle className="h-6 w-6" />;
    case "MapPin":
      return <MapPin className="h-6 w-6" />;
    case "Wrench":
      return <Wrench className="h-6 w-6" />;
    case "Gauge":
      return <Gauge className="h-6 w-6" />;
    default:
      return <Zap className="h-6 w-6" />;
  }
}

export default function HowToOrderSection({
  steps,
  settings,
}: HowToOrderSectionProps) {
  const activeSteps = [...steps]
    .filter((s) => s.isActive)
    .sort((a, b) => a.order - b.order);

  const sharelocWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Halo Admin SATSET.NET, saya mau daftar pasang WiFi rumahan. Berikut saya kirimkan paket pilihan & titik Shareloc alamat saya untuk dicek jaringan ODP terdekat:"
  );

  const handleCtaClick = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "how_to_order_cta",
    });
  };

  return (
    <section
      id="cara-pasang"
      className="relative py-20 sm:py-24 bg-[#0f172a] text-white overflow-hidden"
    >
      {/* Background Dekoratif Grid & Cahaya */}
      <div className="absolute inset-0 bg-tech-grid opacity-35 pointer-events-none" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#1d4ed8]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#dc2626]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <ScrollReveal3D className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-cyan-400/35 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#22d3ee] mb-4">
            <Zap className="h-4 w-4 text-[#dc2626] fill-[#dc2626]" />
            <span>CARA PASANG SATSET • 4 LANGKAH MUDAH</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Daftar Hari Ini,{" "}
            <span className="bg-gradient-to-r from-[#22d3ee] via-white to-blue-300 bg-clip-text text-transparent">
              Proses Satset Tanpa Ribet!
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Tidak perlu antre ke kantor atau isi formulir berlembar-lembar.
            Cukup dari HP Anda, tim{" "}
            <strong className="text-white">{settings.brandName}</strong> siap
            mengurus pemasangan sampai WiFi menyala di seluruh perangkat rumah.
          </p>
        </ScrollReveal3D>

        {/* Grid 4 Langkah Pemasangan dengan Efek 3D Tilt */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Garis Penghubung Horizontal di Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#1d4ed8] via-[#22d3ee] to-[#dc2626] opacity-35 pointer-events-none"
          />

          {activeSteps.map((step, index) => {
            const isLast = index === activeSteps.length - 1;
            const isAccentRed = index === 0 || index === 3;

            return (
              <ScrollReveal3D key={step.id} delayMs={index * 90}>
                <Tilt3DCard
                  maxTilt={9}
                  glareColor="rgba(34, 211, 238, 0.18)"
                  className="group preserve-3d flex flex-col justify-between rounded-3xl bg-slate-900/85 hover:bg-slate-900 border border-white/10 hover:border-[#22d3ee]/60 p-6 shadow-xl"
                >
                  <div className="preserve-3d">
                    {/* Baris Atas: Icon Pop-Out 3D + Nomor Langkah */}
                    <div className="pop-3d-md flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-105 ${
                          isAccentRed
                            ? "bg-gradient-to-br from-[#dc2626] to-red-700 shadow-red-600/25"
                            : "bg-gradient-to-br from-[#1d4ed8] to-blue-700 shadow-blue-600/25"
                        }`}
                      >
                        {renderStepIcon(step.iconName)}
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-2xl sm:text-3xl font-black tracking-tight text-white/20 group-hover:text-[#22d3ee]/50 transition-colors leading-none">
                          {step.stepNumber}
                        </span>
                        <span className="mt-1 inline-flex items-center rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#22d3ee]">
                          {step.badge}
                        </span>
                      </div>
                    </div>

                    {/* Judul & Deskripsi Langkah */}
                    <h3 className="pop-3d-sm text-base sm:text-lg font-extrabold text-white group-hover:text-[#22d3ee] transition-colors leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-300/95 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Indikator Panah Lanjut */}
                  <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">
                      Langkah {index + 1} dari {activeSteps.length}
                    </span>
                    {!isLast ? (
                      <span className="inline-flex items-center gap-1 text-[#22d3ee]">
                        <span>Lanjut</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Selesai!</span>
                      </span>
                    )}
                  </div>
                </Tilt3DCard>
              </ScrollReveal3D>
            );
          })}
        </div>

        {/* Bar CTA Langsung Mulai Langkah 1 */}
        <ScrollReveal3D delayMs={180} className="mt-10 sm:mt-12">
          <div className="rounded-3xl bg-gradient-to-r from-[#1d4ed8]/35 via-slate-900/90 to-[#dc2626]/35 border border-white/15 p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-cyan-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Tanpa Syarat Ribet
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Gratis Cek Titik ODP
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Dibantu Sampai Semua HP &amp; TV Konek
                </span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Siap pasang WiFi di rumah? Yuk mulai dari{" "}
                <strong className="text-white">Langkah 01</strong> sekarang!
              </p>
            </div>

            <a
              href={sharelocWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCtaClick}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#dc2626] via-red-600 to-[#1d4ed8] hover:from-red-500 hover:to-blue-600 text-white font-extrabold text-xs sm:text-sm px-6 py-4 shadow-[0_10px_28px_rgba(220,38,38,0.4)] border border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Chat WA &amp; Kirim Shareloc Sekarang</span>
            </a>
          </div>
        </ScrollReveal3D>
      </div>
    </section>
  );
}
