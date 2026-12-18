"use client";

import React from "react";
import {
  Check,
  Flame,
  Gauge,
  MessageCircle,
  Smartphone,
  Sparkles,
  Wifi,
} from "lucide-react";
import { SiteSettings, WifiPackage } from "@/lib/default-data";
import { buildPackageWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";
import Tilt3DCard from "@/components/Tilt3DCard";
import ScrollReveal3D from "@/components/ScrollReveal3D";

interface PackagesSectionProps {
  packages: WifiPackage[];
  settings: SiteSettings;
}

export default function PackagesSection({
  packages,
  settings,
}: PackagesSectionProps) {
  const activePackages = [...packages]
    .filter((pkg) => pkg.isActive)
    .sort((a, b) => a.order - b.order);

  const handlePackageClick = (pkg: WifiPackage) => {
    trackVisitorEvent({
      type: "package_click",
      packageId: pkg.id,
      targetLabel: pkg.name,
    });
  };

  const consultWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Halo Admin SATSET.NET, saya ingin dibantu rekomendasi paket WiFi yang paling pas untuk kebutuhan perangkat di rumah saya."
  );

  return (
    <section
      id="paket"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/40 overflow-hidden"
    >
      {/* Dekorasi Latar Halus */}
      <div className="pointer-events-none absolute top-24 -left-32 h-80 w-80 rounded-full bg-blue-600/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 -right-32 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <ScrollReveal3D className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#1d4ed8] mb-4">
            <Wifi className="h-4 w-4 text-[#dc2626]" />
            <span>PILIH PAKET WIFI FIBER OPTIK</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-tight">
            Paket Internet Rumahan{" "}
            <span className="bg-gradient-to-r from-[#1d4ed8] via-blue-600 to-[#dc2626] bg-clip-text text-transparent">
              Unlimited Tanpa FUP
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Harga jujur dan flat setiap bulan dari{" "}
            <strong className="text-[#0f172a]">{settings.companyName}</strong>.
            Pilih kecepatan sesuai jumlah perangkat di rumah atau tempat usaha
            Anda—semua paket sudah termasuk pinjam pakai modem/router WiFi!
          </p>
        </ScrollReveal3D>

        {/* Grid 4 Kartu Paket WiFi dengan Efek 3D Tilt & Pop-Out */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 items-stretch">
          {activePackages.map((pkg, index) => {
            const waPackageUrl = buildPackageWhatsAppUrl(
              settings.whatsappNumber,
              pkg
            );

            return (
              <ScrollReveal3D
                key={pkg.id}
                delayMs={index * 90}
                className={pkg.isPopular ? "xl:-mt-2 xl:mb-2" : ""}
              >
                <Tilt3DCard
                  maxTilt={8}
                  glareColor={
                    pkg.isPopular
                      ? "rgba(220, 38, 38, 0.16)"
                      : "rgba(34, 211, 238, 0.2)"
                  }
                  className={`group flex flex-col rounded-3xl bg-white transition-shadow duration-300 ${
                    pkg.isPopular
                      ? "ring-2 ring-[#dc2626] shadow-[0_20px_50px_rgba(220,38,38,0.18)]"
                      : "border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_48px_rgba(29,78,216,0.16)] hover:border-blue-300"
                  }`}
                >
                  {/* Pita Highlight Atas untuk Paket Paling Laris */}
                  {pkg.isPopular && pkg.popularBadge && (
                    <div className="rounded-t-3xl bg-gradient-to-r from-[#dc2626] via-red-600 to-[#1d4ed8] text-white text-xs font-extrabold uppercase tracking-wider py-2 px-4 flex items-center justify-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 fill-amber-300 text-amber-300 animate-pulse" />
                      <span>{pkg.popularBadge}</span>
                    </div>
                  )}

                  {/* Gambar / Ilustrasi Router & Fiber */}
                  <div
                    className={`relative h-44 sm:h-48 w-full overflow-hidden bg-[#0f172a] ${
                      pkg.isPopular ? "" : "rounded-t-3xl"
                    }`}
                  >
                    <img
                      src={pkg.imageUrl}
                      alt={`${pkg.name} - ${settings.brandName}`}
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/30 to-transparent" />

                    {/* Badge Kategori Kiri Atas */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0f172a]/85 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-bold text-[#22d3ee]">
                        <Sparkles className="h-3 w-3" />
                        {pkg.categoryBadge}
                      </span>
                    </div>

                    {/* Badge Kecepatan Besar di Atas Gambar */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <span className="text-xs font-semibold text-cyan-200 block">
                          Kecepatan Up To
                        </span>
                        <div className="inline-flex items-center gap-1.5">
                          <Gauge className="h-5 w-5 text-[#22d3ee]" />
                          <span className="text-2xl font-extrabold text-white tracking-tight">
                            {pkg.speedLabel}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <Smartphone className="h-3 w-3 text-[#22d3ee]" />
                        {pkg.idealDevices}
                      </span>
                    </div>
                  </div>

                  {/* Isi Kartu dengan Layer 3D Pop-Out */}
                  <div className="preserve-3d flex-1 flex flex-col justify-between p-5 sm:p-6">
                    <div className="preserve-3d">
                      {/* Nama Paket & Harga (Pop-Out 3D Halus) */}
                      <div className="pop-3d-sm pb-4 border-b border-slate-100">
                        <h3 className="text-lg font-extrabold text-[#0f172a]">
                          {pkg.name}
                        </h3>
                        <div className="mt-2 flex items-baseline gap-1">
                          <span
                            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                              pkg.isPopular
                                ? "text-[#dc2626]"
                                : "text-[#1d4ed8]"
                            }`}
                          >
                            {pkg.priceFormatted}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-slate-500">
                            {pkg.period}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {pkg.shortDesc}
                        </p>
                      </div>

                      {/* Daftar Spesifikasi Teknis */}
                      <ul className="mt-4 space-y-2.5">
                        {pkg.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700"
                          >
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                pkg.isPopular
                                  ? "bg-red-100 text-[#dc2626]"
                                  : "bg-blue-100 text-[#1d4ed8]"
                              }`}
                            >
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            <span className="font-medium leading-snug">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tombol Pilih & Pasang via WA (Pop-Out 3D) */}
                    <div className="pop-3d-md mt-6 pt-4 border-t border-slate-100">
                      <a
                        href={waPackageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handlePackageClick(pkg)}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-extrabold transition-all duration-200 active:scale-[0.98] ${
                          pkg.isPopular
                            ? "bg-gradient-to-r from-[#dc2626] via-red-600 to-[#1d4ed8] hover:from-red-500 hover:to-blue-600 text-white shadow-[0_8px_22px_rgba(220,38,38,0.35)]"
                            : "bg-[#0f172a] hover:bg-[#1d4ed8] text-white shadow-md hover:shadow-blue-600/30"
                        }`}
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>Pilih &amp; Pasang via WA</span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </ScrollReveal3D>
            );
          })}
        </div>

        {/* Banner Bantuan Rekomendasi Paket */}
        <ScrollReveal3D delayMs={180} className="mt-12">
          <div className="rounded-2xl bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] p-5 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 border border-cyan-400/30 text-[#22d3ee]">
                <Wifi className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold">
                  Bingung memilih paket yang pas untuk kebutuhan di rumah?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Konsultasikan jumlah HP, Smart TV, atau CCTV Anda—tim kami
                  bantu pilihkan paket paling hemat &amp; optimal!
                </p>
              </div>
            </div>
            <a
              href={consultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0f172a] hover:bg-[#22d3ee] font-extrabold text-xs sm:text-sm px-5 py-3 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#1d4ed8]" />
              <span>Tanya Admin Gratis</span>
            </a>
          </div>
        </ScrollReveal3D>
      </div>
    </section>
  );
}
