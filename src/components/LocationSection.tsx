"use client";

import React from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Radio,
} from "lucide-react";
import { ContactLocationData, SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";
import ScrollReveal3D from "@/components/ScrollReveal3D";
import Tilt3DCard from "@/components/Tilt3DCard";

interface LocationSectionProps {
  contact: ContactLocationData;
  settings: SiteSettings;
}

export default function LocationSection({
  contact,
  settings,
}: LocationSectionProps) {
  const waUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    settings.defaultWaCoverageMessage
  );

  const handleMapsClick = () => {
    trackVisitorEvent({
      type: "maps_click",
      targetLabel: "location_directions_btn",
    });
  };

  const handleWaClick = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "location_wa_btn",
    });
  };

  return (
    <section
      id="lokasi"
      className="relative py-16 sm:py-20 bg-white overflow-hidden border-t border-slate-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Judul & Deskripsi Tengah di Atas Kedua Kolom (Kartu Kiri & Mini Maps) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] mb-3">
            <MapPin className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>{contact.sectionLabel}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            {contact.title}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {contact.subtitle}
          </p>
        </div>

        {/* Grid 2 Kolom Proporsional: Kartu Dark Navy di Kiri & Mini Maps di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Kolom Kiri: Kartu Info Berlatar Dark Navy dengan Efek 3D Halus */}
          <ScrollReveal3D className="lg:col-span-5">
            <Tilt3DCard
              maxTilt={6}
              glareColor="rgba(34, 211, 238, 0.14)"
              className="relative flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#13203b] to-[#1e293b] text-white p-6 sm:p-7 shadow-[0_18px_45px_rgba(15,23,42,0.16)] border border-slate-800 overflow-hidden"
            >
            {/* Aksen Glow Halus di Dalam Kartu */}
            <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#1d4ed8]/25 blur-2xl" />

            <div className="relative z-10">
              {/* Pill Badge PT Panglima Kamayo */}
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-cyan-400/30 px-3 py-1 text-[11px] font-bold text-[#22d3ee]">
                <Radio className="h-3 w-3 animate-pulse text-emerald-400" />
                <span>{contact.companyLegalName}</span>
              </div>

              {/* Nama Kantor di Dalam Kartu */}
              <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-white leading-snug">
                {contact.officeName}
              </h3>

              {/* 3 Poin Informasi Rapi */}
              <div className="mt-5 space-y-4">
                {/* 1. Alamat Lengkap */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1d4ed8]/25 border border-blue-400/30 text-[#22d3ee] mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      Wilayah Layanan &amp; Kantor
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                      {contact.address}
                    </p>
                  </div>
                </div>

                {/* 2. Jam Pelayanan */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 mt-0.5">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      Jam Pelayanan
                    </h4>
                    <div className="mt-0.5 space-y-0.5 text-xs text-slate-300">
                      <p>{contact.operationalHours}</p>
                      <p>{contact.coverageNote}</p>
                      <p className="text-[#22d3ee] font-medium">
                        {contact.technicalSupportHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. WhatsApp & Konsultasi */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dc2626]/20 border border-red-400/30 text-red-300 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      WhatsApp &amp; Konsultasi
                    </h4>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleWaClick}
                      className="mt-0.5 inline-block text-xs sm:text-sm font-semibold text-slate-200 hover:text-[#22d3ee] transition-colors"
                    >
                      {contact.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Tombol Pill Bawah */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap sm:flex-nowrap gap-2.5">
              <a
                href={contact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMapsClick}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1d4ed8] to-blue-600 hover:from-blue-500 hover:to-[#dc2626] text-white font-bold text-xs px-4 py-2.5 shadow-[0_8px_20px_rgba(29,78,216,0.38)] border border-white/15 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                <span>Buka Petunjuk Arah</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWaClick}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 hover:bg-[#dc2626] border border-white/20 text-white font-bold text-xs px-4 py-2.5 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Cek ODP</span>
              </a>
            </div>
            </Tilt3DCard>
          </ScrollReveal3D>

          {/* Kolom Kanan: Mini Maps dengan Top Bar Gelap SATSET.NET */}
          <ScrollReveal3D delayMs={120} className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.1)] min-h-[300px] sm:min-h-[350px]">
            {/* Top Bar Gelap Peta */}
            <div className="bg-[#0f172a] text-white px-5 py-3 flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-xs sm:text-[13px] font-bold truncate">
                  Peta Area Jaringan {settings.brandName} — Seluruh Kota Kudus
                </span>
              </div>
              <a
                href={contact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMapsClick}
                className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#22d3ee] hover:underline"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Iframe Google Maps Interaktif */}
            <div className="relative flex-1 w-full">
              <iframe
                title={`Lokasi Kantor ${settings.brandName} - ${contact.companyLegalName}`}
                src={contact.mapsEmbedUrl}
                className="w-full h-full min-h-[260px] sm:min-h-[310px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal3D>
        </div>
      </div>
    </section>
  );
}
