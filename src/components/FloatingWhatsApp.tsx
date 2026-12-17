"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SiteSettings } from "@/lib/default-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackVisitorEvent } from "@/lib/site-service";

interface FloatingWhatsAppProps {
  settings: SiteSettings;
}

export default function FloatingWhatsApp({ settings }: FloatingWhatsAppProps) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.defaultWaInstallMessage
  );

  const handleClick = () => {
    trackVisitorEvent({
      type: "wa_click",
      targetLabel: "floating_wa_button",
    });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat WhatsApp SATSET.NET"
        className="group relative flex items-center justify-center gap-2.5 h-14 w-14 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:to-green-500 text-white font-extrabold text-sm shadow-[0_10px_28px_rgba(16,185,129,0.48)] hover:shadow-[0_14px_34px_rgba(16,185,129,0.65)] border-2 border-white/30 transition-all duration-300 hover:-translate-y-1 active:scale-95"
      >
        {/* Indikator Online Berkedip */}
        <span className="absolute -top-0.5 -right-0.5 sm:top-0 sm:right-0 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-80" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white border-2 border-emerald-600" />
        </span>

        <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5 fill-white/20 shrink-0" />
        {/* Bulat rapi di HP, teks "Chat WA" di Desktop */}
        <span className="hidden sm:inline tracking-wide">Chat WA</span>
      </a>
    </div>
  );
}
