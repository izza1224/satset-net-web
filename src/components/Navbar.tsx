"use client";

import React, { useEffect, useState } from "react";
import { Menu, MessageCircle, Wifi, X, Zap } from "lucide-react";
import { SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";

interface NavbarProps {
  settings: SiteSettings;
}

const NAV_ITEMS = [
  { label: "Beranda", href: "#beranda", id: "beranda" },
  { label: "Paket WiFi", href: "#paket", id: "paket" },
  { label: "Cara Pasang", href: "#cara-pasang", id: "cara-pasang" },
  { label: "Tentang Kami", href: "#tentang", id: "tentang" },
  { label: "Testimoni", href: "#testimoni", id: "testimoni" },
  { label: "Lokasi", href: "#lokasi", id: "lokasi" },
];

export default function Navbar({ settings }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.defaultWaInstallMessage
  );

  const handleWaClick = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "navbar_cta",
    });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(15,23,42,0.45)] py-2.5"
          : "bg-gradient-to-b from-[#0f172a]/85 via-[#0f172a]/45 to-transparent backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Kiri: Brand Logo SATSET.NET */}
          <a
            href="#beranda"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d4ed8] via-blue-600 to-[#0f172a] border border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.25)] group-hover:scale-105 transition-transform">
              <Wifi className="h-5 w-5 text-white" strokeWidth={2.5} />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#dc2626] ring-2 ring-[#0f172a]">
                <Zap className="h-2.5 w-2.5 text-white fill-white" />
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-none">
                  SATSET
                </span>
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#22d3ee] leading-none">
                  .NET
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-300/90 tracking-wide mt-0.5">
                {settings.subBrand}
              </span>
            </div>
          </a>

          {/* Tengah: Menu Navigasi Pill (Desktop) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 p-1.5 shadow-inner"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3.5 xl:px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#1d4ed8] to-blue-600 text-white shadow-[0_2px_12px_rgba(29,78,216,0.65)]"
                      : "text-slate-200 hover:text-[#22d3ee] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Kanan: Tombol CTA WhatsApp + Menu Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWaClick}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#dc2626] via-red-600 to-[#1d4ed8] hover:from-red-500 hover:to-blue-600 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_4px_18px_rgba(220,38,38,0.4)] hover:shadow-[0_6px_24px_rgba(34,211,238,0.35)] border border-white/20 transition-all duration-200 active:scale-95"
            >
              <MessageCircle className="h-4 w-4 shrink-0 fill-white/15" />
              <span className="sm:hidden">Chat WA</span>
              <span className="hidden sm:inline">Chat WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-[#22d3ee]" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Drawer Menu Mobile (Glassmorphism) */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-96 opacity-100 mt-3 pb-3" : "max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/15 p-2.5 shadow-2xl space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-[#1d4ed8] to-blue-700 text-white shadow-md"
                      : "text-slate-200 hover:bg-white/10 hover:text-[#22d3ee]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#22d3ee]" />
                  )}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-white/10 px-2 flex items-center justify-between text-xs text-slate-400">
              <span>CS Resmi: {settings.whatsappDisplay}</span>
              <span className="inline-flex items-center gap-1 text-[#22d3ee] font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Online 24/7
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
