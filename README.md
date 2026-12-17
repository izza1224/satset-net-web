# 🌐 SATSET.NET — Website Profil Provider WiFi Fiber Optik Kudus

> **"Internet Cepat Pake WiFi Satset Solusinya"**  
> Layanan Internet WiFi Rumahan & UMKM 100% Full Fiber Optik (FTTH) **by PT Panglima Kamayo** — Melayani seluruh wilayah Kota & Kabupaten Kudus, Jawa Tengah.

---

## ✨ Fitur Utama Website (Web Pengunjung)

- **Sticky Navbar Glassmorphism**: Navigasi *pill* responsif dengan pendeteksi bagian aktif otomatis saat di-*scroll*, menu *drawer* di layar HP, serta tombol CTA WhatsApp cepat.
- **Hero Section Layar Penuh (`100svh`)**: Visual jaringan fiber optik modern dengan *badge* status jaringan aktif 24 jam, slogan utama, dan tombol pendaftaran instan.
- **Bar Statistik & Kepuasan Dinamis**: Menampilkan jumlah pelanggan aktif, persentase *uptime* jaringan (`99.9%`), serta **rata-rata rating kepuasan** yang dihitung otomatis dari daftar testimoni aktif.
- **Katalog Pilihan Paket WiFi**:
  - **Paket 10 Mbps** — Rp 110.000 / bulan *(1–3 perangkat)*
  - **Paket 30 Mbps** — Rp 150.000 / bulan *(Paling Laris! • 4–7 perangkat)*
  - **Paket 50 Mbps** — Rp 175.000 / bulan *(Pro Gaming & 4K • 8–12 perangkat)*
  - **Paket 100 Mbps** — Rp 200.000 / bulan *(Paket Sultan & Bisnis • 12–20+ perangkat)*
  - Setiap tombol paket otomatis menyusun format pesan pendaftaran ke WhatsApp resmi (`+62 821-3833-3707`).
- **Cara Pasang Satset (4 Langkah Mudah)**: Alur pendaftaran praktis mulai dari *Chat WA & Shareloc* → *Cek Titik ODP* → *Teknisi Pasang Rapi* → *WiFi Aktif & Tes Speed*.
- **Tentang Kami (PT Panglima Kamayo)**: Profil layanan, foto tim teknisi fiber optik dengan kartu *floating badge*, 4 keunggulan utama (FTTH, Tanpa FUP, Teknisi Lokal Kudus, Harga Flat), dan kutipan komitmen.
- **Galeri Dokumentasi & Infrastruktur Lapangan (Lightbox Modal)**: 4 kartu dokumentasi pemasangan & perangkat jaringan yang dapat diklik untuk diperbesar (*zoom preview* lengkap dengan navigasi keyboard).
- **Testimoni Pelanggan (2-Row Infinite Marquee)**: 10 ulasan pelanggan dari berbagai kecamatan di Kudus (*Kota, Jati, Bae, Kaliwungu, Gebog, Mejobo, Jekulo, Dawe, Undaan*) dalam animasi *marquee* 2 baris berlawanan arah.
- **Area Layanan Kudus & Google Maps Interaktif**: Informasi jam operasional CS, dukungan NOC 24 jam, dan *Mini Maps* wilayah Kabupaten/Kota Kudus.
- **Footer Modern & Floating WhatsApp**: Footer bertema *dark tech* dengan teks besar interaktif saat di-*hover* serta tombol WhatsApp mengambang di kanan bawah.

---

## 🛠️ Teknologi yang Digunakan

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Ikon**: [Lucide React](https://lucide.dev/)

---

## 📂 Struktur Folder & Kesiapan Web Admin CMS

Arsitektur data sudah dipisahkan secara modular agar siap dihubungkan ke **Firebase Firestore & Web Admin CMS** pada tahap pengembangan berikutnya:

```text
SATSET.NET/
├── public/
│   └── images/                 # Aset foto Hero, Router Paket, Teknisi & Dokumentasi FTTH
├── src/
│   ├── app/
│   │   ├── globals.css         # Konfigurasi Tailwind, pola grid teknologi & animasi marquee
│   │   ├── icon.svg            # Ikon brand SATSET.NET
│   │   ├── layout.tsx          # Root layout & metadata SEO lokal Kudus
│   │   └── page.tsx            # Halaman utama pengunjung
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky Glassmorphism Navbar
│   │   ├── HeroSection.tsx     # Hero layar penuh
│   │   ├── StatsBar.tsx        # Statistik 3 kolom & kalkulasi rating otomatis
│   │   ├── PackagesSection.tsx # Kartu 4 paket WiFi + integrasi WA otomatis
│   │   ├── HowToOrderSection.tsx # 4 Langkah Cara Pasang Satset
│   │   ├── AboutSection.tsx    # Profil PT Panglima Kamayo 2 kolom
│   │   ├── GallerySection.tsx  # Galeri dokumentasi lapangan + Lightbox Modal
│   │   ├── TestimonialsSection.tsx # Marquee testimoni 2 baris berlawanan arah
│   │   ├── LocationSection.tsx # Informasi kantor & Mini Maps area Kudus
│   │   ├── Footer.tsx          # Footer modern dengan teks besar interaktif
│   │   ├── FloatingWhatsApp.tsx # Tombol WA mengambang responsif
│   │   └── VisitorTracker.tsx  # Pencatat event kunjungan siap-analitik CMS
│   └── lib/
│       ├── default-data.ts     # Skema TypeScript & data utama siap-Firestore
│       ├── site-service.ts     # Service layer pengambilan data & event analitik
│       └── whatsapp.ts         # Generator URL pesan WhatsApp otomatis
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Cara Menjalankan di Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server *development*:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Build untuk produksi:**
   ```bash
   npm run build
   npm run start
   ```

---

## 📞 Kontak Resmi
- **Brand**: SATSET.NET *(by PT Panglima Kamayo)*
- **Area Layanan**: Seluruh Wilayah Kota & Kabupaten Kudus, Jawa Tengah
- **WhatsApp Resmi**: [+62 821-3833-3707](https://wa.me/6282138333707)
