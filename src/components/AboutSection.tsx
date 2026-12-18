"use client";

import React from "react";
import {
  BadgeCheck,
  Cable,
  Headset,
  Infinity as InfinityIcon,
  MessageCircle,
  Quote,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { AboutHighlight, AboutSectionData, SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";
import Tilt3DCard from "@/components/Tilt3DCard";
import ScrollReveal3D from "@/components/ScrollReveal3D";

interface AboutSectionProps {
  about: AboutSectionData;
  settings: SiteSettings;
}

function renderHighlightIcon(iconName: AboutHighlight["iconName"]) {
  switch (iconName) {
    case "Cable":
      return <Cable className="h-5 w-5" />;
    case "Infinity":
      return <InfinityIcon className="h-5 w-5" />;
    case "Headset":
      return <Headset className="h-5 w-5" />;
    case "Receipt":
      return <Receipt className="h-5 w-5" />;
    default:
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export default function AboutSection({ about, settings }: AboutSectionProps) {
  const coverageWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.defaultWaCoverageMessage
  );

  const handleCoverageClick = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "about_coverage_cta",
    });
  };

  return (
    <section
      id="tentang"
      className="relative py-20 sm:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Kolom Kiri: Foto Profesional Teknisi Fiber Optik + Kartu Badge Melayang 3D */}
          <ScrollReveal3D className="lg:col-span-5 relative">
            {/* Aksen Bingkai Dekoratif Belakang */}
            <div className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 w-36 h-36 rounded-3xl bg-gradient-to-br from-[#1d4ed8] to-[#22d3ee] opacity-20 blur-sm" />
            <div className="absolute -bottom-4 -right-3 sm:-bottom-6 sm:-right-5 w-40 h-40 rounded-3xl bg-gradient-to-br from-[#dc2626] to-[#1d4ed8] opacity-20 blur-sm" />

            <Tilt3DCard maxTilt={7} glareColor="rgba(34, 211, 238, 0.16)" className="preserve-3d">
              <div className="relative rounded-3xl overflow-hidden border-4 border-slate-100 shadow-[0_24px_60px_rgba(15,23,42,0.16)] bg-[#0f172a]">
                <img
                  src={about.imageUrl}
                  alt={`Tim Teknisi Fiber Optik ${settings.brandName} - ${settings.companyName}`}
                  className="w-full h-[380px] sm:h-[470px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-transparent to-transparent" />

                {/* Tag Pojok Kanan Atas */}
                <div className="absolute top-4 right-4 rounded-full bg-[#0f172a]/85 backdrop-blur-md border border-cyan-400/40 px-3.5 py-1.5 text-xs font-extrabold text-[#22d3ee] shadow-lg">
                  {about.floatingBadgeMetric}
                </div>
              </div>

              {/* Kartu Badge Melayang Pop-Out 3D di Bawah Foto */}
              <div className="pop-3d-lg relative z-10 -mt-12 mx-3 sm:mx-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 p-4 sm:p-5 shadow-[0_18px_40px_rgba(15,23,42,0.16)]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] via-blue-700 to-[#0f172a] text-white shadow-md">
                    <BadgeCheck className="h-6 w-6 text-[#22d3ee]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm sm:text-base font-extrabold text-[#0f172a]">
                        {about.floatingBadgeTitle}
                      </span>
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                      <span className="text-xs font-bold text-[#1d4ed8]">
                        100% Fiber Optik
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
                      {about.floatingBadgeSub}
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </ScrollReveal3D>

          {/* Kolom Kanan: Profil SATSET.NET, 4 Keunggulan Utama, Kutipan, CTA */}
          <ScrollReveal3D delayMs={120} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1d4ed8] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
              <span>{about.sectionLabel}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
              {about.title}{" "}
              <span className="block sm:inline bg-gradient-to-r from-[#1d4ed8] to-[#dc2626] bg-clip-text text-transparent">
                {about.highlightTitle}
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {about.leadParagraph}
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {about.secondaryParagraph}
            </p>

            {/* 4 Poin Keunggulan Utama */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.highlights.map((item, idx) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-blue-300 p-4 transition-all duration-200 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
                        idx % 2 === 1
                          ? "bg-gradient-to-br from-[#dc2626] to-red-700"
                          : "bg-gradient-to-br from-[#1d4ed8] to-[#0f172a]"
                      }`}
                    >
                      {renderHighlightIcon(item.iconName)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Kutipan Komitmen Pelayanan */}
            <blockquote className="mt-7 rounded-2xl bg-gradient-to-r from-slate-900 via-[#0f172a] to-[#1e293b] text-white p-5 sm:p-6 border-l-4 border-[#dc2626] shadow-lg relative overflow-hidden">
              <Quote className="absolute right-4 bottom-3 h-14 w-14 text-white/5 pointer-events-none" />
              <p className="text-xs sm:text-sm italic text-slate-100 leading-relaxed relative z-10">
                {about.commitmentQuote}
              </p>
              <footer className="mt-2.5 text-xs font-bold text-[#22d3ee] relative z-10">
                — {about.commitmentAuthor}
              </footer>
            </blockquote>

            {/* Tombol Konsultasi Area Jangkauan (WA) */}
            <div className="mt-7">
              <a
                href={coverageWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCoverageClick}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#1d4ed8] via-blue-700 to-[#dc2626] hover:from-blue-600 hover:to-red-600 text-white font-extrabold text-sm sm:text-base px-6 sm:px-7 py-4 shadow-[0_10px_28px_rgba(29,78,216,0.3)] hover:shadow-[0_12px_32px_rgba(220,38,38,0.3)] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>{about.ctaButtonText}</span>
              </a>
            </div>
          </ScrollReveal3D>
        </div>
      </div>
    </section>
  );
}
