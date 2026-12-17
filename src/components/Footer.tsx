import React from "react";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Wifi,
  Zap,
} from "lucide-react";
import { ContactLocationData, SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  settings: SiteSettings;
  contact: ContactLocationData;
}

export default function Footer({ settings, contact }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.defaultWaInstallMessage
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070c18] text-slate-300 pt-16 sm:pt-20 pb-8 overflow-hidden border-t border-white/10">
      {/* Glow Dekoratif Atas */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-[#22d3ee]/60 to-transparent" />
      <div className="pointer-events-none absolute -top-28 left-1/3 h-64 w-64 rounded-full bg-[#1d4ed8]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Grid Utama Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Kolom 1: Brand Info & Sosmed */}
          <div className="lg:col-span-4">
            <a href="#beranda" className="inline-flex items-center gap-3 group">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] via-blue-600 to-[#0f172a] border border-cyan-400/40 shadow-lg">
                <Wifi className="h-5 w-5 text-white" strokeWidth={2.5} />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#dc2626] ring-2 ring-[#070c18]">
                  <Zap className="h-2.5 w-2.5 text-white fill-white" />
                </span>
              </div>
              <div>
                <div className="text-xl font-extrabold tracking-tight text-white leading-none">
                  SATSET<span className="text-[#22d3ee]">.NET</span>
                </div>
                <div className="text-xs font-medium text-slate-400 mt-1">
                  {settings.subBrand}
                </div>
              </div>
            </a>

            <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
              &ldquo;{settings.tagline}&rdquo; — Penyedia layanan internet WiFi
              rumahan &amp; UMKM berbasis 100% jaringan Full Fiber Optik (FTTH)
              yang cepat, stabil, dan murni Unlimited Tanpa FUP.
            </p>

            {/* Ikon Sosmed */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram SATSET.NET"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 hover:bg-gradient-to-br hover:from-[#dc2626] hover:to-[#1d4ed8] border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={settings.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook SATSET.NET"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 hover:bg-[#1d4ed8] border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={settings.socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok SATSET.NET"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-[#22d3ee] transition-all"
              >
                <Music2 className="h-4 w-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp SATSET.NET"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 hover:bg-emerald-600 border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="#beranda"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#paket"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Paket WiFi
                </a>
              </li>
              <li>
                <a
                  href="#cara-pasang"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Cara Pasang Satset
                </a>
              </li>
              <li>
                <a
                  href="#tentang"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#dokumentasi"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Galeri &amp; Infrastruktur
                </a>
              </li>
              <li>
                <a
                  href="#testimoni"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Testimoni Pelanggan
                </a>
              </li>
              <li>
                <a
                  href="#lokasi"
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  Lokasi &amp; Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Jam Operasional & Paket Populer */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Jam Operasional
            </h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#22d3ee] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Layanan CS &amp; Pasang Baru</p>
                  <p className="text-slate-400 mt-0.5">
                    Senin – Minggu: 08.00 – 21.00 WIB
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Monitoring NOC Jaringan</p>
                  <p className="text-[#22d3ee] mt-0.5">
                    Aktif 24 Jam Nonstop Setiap Hari
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom 4: Kontak Resmi */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Hubungi Kami
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#22d3ee] shrink-0 mt-0.5" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#22d3ee] transition-colors"
                >
                  {settings.whatsappDisplay} (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#22d3ee] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#22d3ee] transition-colors"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  {contact.officeName} — {settings.companyName}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Teks Besar Animasi Hover di Bagian Bawah Footer */}
        <div className="py-6 sm:py-10 select-none overflow-hidden text-center">
          <a
            href="#beranda"
            aria-label={settings.footerBigText}
            className="group inline-block"
          >
            <span className="block text-[13vw] sm:text-[10.5vw] lg:text-[118px] font-black tracking-tighter leading-none bg-gradient-to-b from-white/20 via-slate-400/15 to-transparent group-hover:from-[#22d3ee] group-hover:via-[#1d4ed8] group-hover:to-[#dc2626] bg-clip-text text-transparent transition-all duration-500 ease-out group-hover:tracking-tight group-hover:drop-shadow-[0_0_35px_rgba(34,211,238,0.35)]">
              {settings.footerBigText}
            </span>
          </a>
        </div>

        {/* Bar Hak Cipta */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {currentYear}{" "}
            <strong className="text-slate-300">{settings.brandName}</strong>{" "}
            {settings.subBrand}. Hak cipta dilindungi undang-undang.
          </p>
          <p className="text-slate-400">
            Full Fiber Optik (FTTH) • Unlimited Tanpa FUP
          </p>
        </div>
      </div>
    </footer>
  );
}
