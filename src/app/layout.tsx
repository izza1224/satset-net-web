import type { Metadata } from "next";
import "./globals.css";
import { DEFAULT_SITE_DATA } from "@/lib/default-data";

export const metadata: Metadata = {
  title: `${DEFAULT_SITE_DATA.settings.brandName} Kudus (${DEFAULT_SITE_DATA.settings.companyName}) — ${DEFAULT_SITE_DATA.settings.tagline}`,
  description:
    "SATSET.NET by PT Panglima Kamayo melayani pasang WiFi rumahan & UMKM seluruh wilayah Kota & Kabupaten Kudus. 100% Full Fiber Optik (FTTH), Unlimited Tanpa FUP mulai Rp 110.000/bulan.",
  keywords: [
    "SATSET.NET",
    "WiFi Satset Kudus",
    "WiFi Rumahan Kudus",
    "Pasang WiFi Kudus",
    "PT Panglima Kamayo",
    "Internet Fiber Optik Kudus",
    "WiFi Tanpa FUP Kudus",
  ],
  openGraph: {
    title: `${DEFAULT_SITE_DATA.settings.brandName} — ${DEFAULT_SITE_DATA.settings.tagline}`,
    description:
      "Pasang WiFi Rumahan Full Fiber Optik Tanpa FUP dari PT Panglima Kamayo. Paket mulai 10 Mbps hingga 100 Mbps harga flat tiap bulan!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
