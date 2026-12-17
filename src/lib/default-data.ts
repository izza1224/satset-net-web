/**
 * Struktur Data Utama SATSET.NET (by PT Panglima Kamayo)
 * --------------------------------------------------------
 * File ini dirancang modular & kompatibel langsung dengan dokumen/koleksi
 * Firebase Firestore agar siap dihubungkan ke Web Admin CMS di tahap berikutnya:
 * - site_config/settings     -> SiteSettings
 * - site_config/stats        -> StatsConfig
 * - site_config/about        -> AboutSectionData
 * - site_config/contact      -> ContactLocationData
 * - packages/{id}            -> WifiPackage
 * - install_steps/{id}       -> InstallStepItem
 * - gallery/{id}             -> GalleryItem
 * - testimonials/{id}        -> TestimonialItem
 * - analytics_events/{id}    -> AnalyticsEventPayload (skema siap pakai)
 */

export interface SiteSettings {
  brandName: string;
  subBrand: string;
  companyName: string;
  tagline: string;
  whatsappNumber: string; // Format internasional tanpa '+' (misal: 6282138333707)
  whatsappDisplay: string;
  email: string;
  heroBadge: string;
  heroTitlePrimary: string;
  heroTitleAccent: string;
  heroDescription: string;
  heroImageUrl: string;
  defaultWaInstallMessage: string;
  defaultWaCoverageMessage: string;
  footerBigText: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  updatedAt?: string;
}

export interface StatsConfig {
  activeCustomersValue: string;
  activeCustomersLabel: string;
  activeCustomersSub: string;
  ratingLabel: string;
  ratingSubPrefix: string;
  uptimeValue: string;
  uptimeLabel: string;
  uptimeSub: string;
}

export interface WifiPackage {
  id: string;
  name: string;
  speedMbps: number;
  speedLabel: string;
  price: number;
  priceFormatted: string;
  period: string;
  categoryBadge: string;
  popularBadge?: string;
  isPopular: boolean;
  accentTheme: "blue" | "red" | "cyan" | "navy";
  idealDevices: string;
  shortDesc: string;
  imageUrl: string;
  features: string[];
  waCustomMessage?: string;
  order: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface AboutHighlight {
  id: string;
  iconName: "Cable" | "Infinity" | "Headset" | "Receipt";
  title: string;
  description: string;
}

export interface AboutSectionData {
  sectionLabel: string;
  title: string;
  highlightTitle: string;
  leadParagraph: string;
  secondaryParagraph: string;
  imageUrl: string;
  floatingBadgeTitle: string;
  floatingBadgeSub: string;
  floatingBadgeMetric: string;
  highlights: AboutHighlight[];
  commitmentQuote: string;
  commitmentAuthor: string;
  ctaButtonText: string;
  updatedAt?: string;
}

export interface InstallStepItem {
  id: string;
  stepNumber: string;
  badge: string;
  iconName: "MessageCircle" | "MapPin" | "Wrench" | "Gauge";
  title: string;
  description: string;
  order: number;
  isActive: boolean;
}

export interface GalleryItem {
  id: string;
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  categoryTag: string;
  description: string;
  imageUrl: string;
  highlights: string[];
  order: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  packageName: string;
  rating: number; // 1 - 5
  comment: string;
  avatarGradient: string;
  isActive: boolean;
  order: number;
  createdAt?: string;
}

export interface ContactLocationData {
  sectionLabel: string;
  title: string;
  subtitle: string;
  officeName: string;
  companyLegalName: string;
  address: string;
  coverageNote: string;
  operationalHours: string;
  technicalSupportHours: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  updatedAt?: string;
}

export interface AnalyticsEventPayload {
  id?: string;
  type: "page_view" | "wa_click" | "package_click" | "maps_click";
  targetLabel?: string;
  packageId?: string;
  deviceType?: "mobile" | "desktop";
  timestamp: string;
  path: string;
}

export interface SatsetSiteData {
  settings: SiteSettings;
  stats: StatsConfig;
  packages: WifiPackage[];
  installSteps: InstallStepItem[];
  about: AboutSectionData;
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  contact: ContactLocationData;
}

export const DEFAULT_SITE_DATA: SatsetSiteData = {
  settings: {
    brandName: "SATSET.NET",
    subBrand: "by PT Panglima Kamayo",
    companyName: "PT Panglima Kamayo",
    tagline: "Internet Cepat Pake WiFi Satset Solusinya",
    whatsappNumber: "6282138333707",
    whatsappDisplay: "+62 821-3833-3707",
    email: "cs@satset.net",
    heroBadge: "Jaringan Aktif 24 Jam • Fiber Optik Stabil & Tanpa FUP",
    heroTitlePrimary: "Internet Cepat & Stabil",
    heroTitleAccent: "Untuk Rumah Anda",
    heroDescription:
      "Internet Cepat Pake WiFi Satset Solusinya! Melayani pemasangan seluruh area Kota & Kabupaten Kudus dengan koneksi 100% Full Fiber Optik dari PT Panglima Kamayo. Streaming lancar, WFH, belajar online, hingga gaming anti-lag—murni Unlimited Tanpa FUP.",
    heroImageUrl: "/images/hero-fiber.jpg",
    defaultWaInstallMessage:
      "Halo Admin SATSET.NET Kudus (PT Panglima Kamayo), saya tertarik ingin pasang WiFi rumahan di area Kudus. Mohon info pengecekan jaringan di lokasi saya dan promo pemasangan terbaru. Terima kasih!",
    defaultWaCoverageMessage:
      "Halo Tim SATSET.NET Kudus, saya ingin cek apakah alamat saya di Kudus sudah terjangkau titik ODP Fiber Optik SATSET.NET? Berikut lokasi/kecamatan saya:",
    footerBigText: "SATSET.NET",
    socialLinks: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      tiktok: "https://tiktok.com",
    },
    updatedAt: "2026-12-17T00:00:00.000Z",
  },

  stats: {
    activeCustomersValue: "500+",
    activeCustomersLabel: "Pelanggan Aktif",
    activeCustomersSub: "Rumah Tangga, Kos & UMKM",
    ratingLabel: "Rating Kepuasan",
    ratingSubPrefix: "Berdasarkan",
    uptimeValue: "99.9%",
    uptimeLabel: "Uptime Jaringan",
    uptimeSub: "Full Fiber Optik & Support Teknisi Lokal",
  },

  packages: [
    {
      id: "pkg-10-mbps",
      name: "Paket 10 Mbps",
      speedMbps: 10,
      speedLabel: "10 Mbps",
      price: 110000,
      priceFormatted: "Rp 110.000",
      period: "/ bulan",
      categoryBadge: "Paket Hemat Rumahan",
      isPopular: false,
      accentTheme: "blue",
      idealDevices: "1–3 Perangkat",
      shortDesc:
        "Pilihan hemat dan stabil untuk kebutuhan harian keluarga kecil, browsing lancar, sosial media, serta belajar online tanpa kuota habis.",
      imageUrl: "/images/pkg-10mbps.jpg",
      features: [
        "Unlimited Tanpa FUP (Kuota Murni Tanpa Batas)",
        "Kecepatan Stabil up to 10 Mbps Fiber Optik",
        "Ideal untuk 1–3 Perangkat (HP & Laptop)",
        "Lancar Browsing, Sosmed, YouTube & Belajar Online",
        "Gratis Pinjam Modem / Router WiFi Standar",
        "Harga Flat Tiap Bulan & Support Teknisi Lokal",
      ],
      order: 1,
      isActive: true,
    },
    {
      id: "pkg-30-mbps",
      name: "Paket 30 Mbps",
      speedMbps: 30,
      speedLabel: "30 Mbps",
      price: 150000,
      priceFormatted: "Rp 150.000",
      period: "/ bulan",
      categoryBadge: "Keluarga Modern",
      popularBadge: "Paling Laris!",
      isPopular: true,
      accentTheme: "red",
      idealDevices: "4–7 Perangkat",
      shortDesc:
        "Paket favorit keluarga! Streaming Smart TV Full HD, Zoom/Meet WFH, dan scroll sosmed serentak sekeluarga tetap kencang tanpa buffering.",
      imageUrl: "/images/pkg-30mbps.jpg",
      features: [
        "Unlimited Tanpa FUP (Bebas Pakai 24 Jam Penuh)",
        "Kecepatan Kencang 30 Mbps Full Fiber Optik",
        "Ideal untuk 4–7 Perangkat Aktif Bersamaan",
        "Streaming Smart TV Full HD & WFH Anti Putus",
        "Gratis Pinjam Router WiFi Dual-Antenna Jangkauan Luas",
        "Promo Bebas / Diskon Biaya Instalasi Baru",
      ],
      order: 2,
      isActive: true,
    },
    {
      id: "pkg-50-mbps",
      name: "Paket 50 Mbps",
      speedMbps: 50,
      speedLabel: "50 Mbps",
      price: 175000,
      priceFormatted: "Rp 175.000",
      period: "/ bulan",
      categoryBadge: "Pro Gaming & 4K",
      isPopular: false,
      accentTheme: "cyan",
      idealDevices: "8–12 Perangkat",
      shortDesc:
        "Performa ekstra responsif dengan ping rendah untuk pecinta game online kompetitif, streaming film 4K UHD, dan rumah dengan banyak gadget.",
      imageUrl: "/images/pkg-50mbps.jpg",
      features: [
        "Unlimited Tanpa FUP & Jalur Prioritas Stabil",
        "Kecepatan Tinggi 50 Mbps Low-Latency (Anti Lag)",
        "Ideal untuk 8–12 Perangkat + Smart Home / CCTV",
        "Gaming Kompetitif Lancar & Streaming 4K Tanpa Jeda",
        "Gratis Pinjam High-Performance WiFi Router",
        "Prioritas Penanganan Cepat Tim Teknisi Lapangan",
      ],
      order: 3,
      isActive: true,
    },
    {
      id: "pkg-100-mbps",
      name: "Paket 100 Mbps",
      speedMbps: 100,
      speedLabel: "100 Mbps",
      price: 200000,
      priceFormatted: "Rp 200.000",
      period: "/ bulan",
      categoryBadge: "Paket Sultan & Bisnis",
      isPopular: false,
      accentTheme: "navy",
      idealDevices: "12–20+ Perangkat",
      shortDesc:
        "Kecepatan maksimal untuk keluarga besar, kreator konten, live streaming jualan online, warung kopi/kafe, kos-kosan, maupun kantor UMKM.",
      imageUrl: "/images/pkg-100mbps.jpg",
      features: [
        "Unlimited Tanpa FUP • Kecepatan Monster 100 Mbps",
        "Upload & Download Super Cepat untuk Live & Cloud",
        "Ideal untuk 12–20+ Perangkat Berat / Bisnis UMKM",
        "Multi-TV 4K, CCTV Online 24 Jam & Server Lokal",
        "Gratis Pinjam Flagship High-Power WiFi Router",
        "Layanan VIP Prioritas Utama NOC & Teknisi Siaga",
      ],
      order: 4,
      isActive: true,
    },
  ],

  installSteps: [
    {
      id: "step-1",
      stepNumber: "01",
      badge: "Respon Cepat",
      iconName: "MessageCircle",
      title: "Chat WA & Kirim Shareloc",
      description:
        "Hubungi Admin SATSET.NET lewat WhatsApp, pilih paket WiFi pilihan Anda, lalu kirimkan titik lokasi (Shareloc) rumah atau tempat usaha.",
      order: 1,
      isActive: true,
    },
    {
      id: "step-2",
      stepNumber: "02",
      badge: "Gratis Survei",
      iconName: "MapPin",
      title: "Cek Jaringan & Titik ODP",
      description:
        "Tim kami mengecek jarak titik Box ODP Fiber Optik terdekat dari alamat Anda sekaligus menyepakati jadwal kedatangan teknisi.",
      order: 2,
      isActive: true,
    },
    {
      id: "step-3",
      stepNumber: "03",
      badge: "Instalasi Estetik",
      iconName: "Wrench",
      title: "Teknisi Datang Pasang Rapi",
      description:
        "Teknisi kami menarik kabel fiber optik dengan rapi ke dalam rumah, memasang router WiFi, serta menyetel nama & password sesuai keinginan Anda.",
      order: 3,
      isActive: true,
    },
    {
      id: "step-4",
      stepNumber: "04",
      badge: "Siap Ngebut!",
      iconName: "Gauge",
      title: "WiFi Aktif & Tes Speed",
      description:
        "Internet langsung aktif! Kami lakukan uji redaman sinyal dan Speedtest bersama Anda di tempat untuk memastikan kecepatan stabil maksimal.",
      order: 4,
      isActive: true,
    },
  ],

  about: {
    sectionLabel: "TENTANG KAMI",
    title: "Koneksi Rumahan Berkelas dari",
    highlightTitle: "SATSET.NET by PT Panglima Kamayo",
    leadParagraph:
      "SATSET.NET adalah layanan penyedia internet WiFi rumahan dan UMKM di wilayah Kudus berbasis 100% jaringan Fiber Optik (FTTH) dari PT Panglima Kamayo. Kami hadir menjawab kebutuhan warga Kudus akan internet cepat yang jujur, stabil di jam sibuk, pemasangannya rapi, dan terjangkau untuk seluruh keluarga.",
    secondaryParagraph:
      "Didukung infrastruktur distribusi optik modern yang menjangkau seluruh area Kota Kudus serta tim teknisi lokal Kudus yang selalu siaga di lapangan, kami memastikan pemasangan rapi dan respon keluhan hitungan menit tanpa penurunan kecepatan di tengah bulan.",
    imageUrl: "/images/about-technician.jpg",
    floatingBadgeTitle: "PT Panglima Kamayo",
    floatingBadgeSub: "Teknisi Berpengalaman & Siaga",
    floatingBadgeMetric: "FTTH 100%",
    highlights: [
      {
        id: "hl-ftth",
        iconName: "Cable",
        title: "Full Fiber Optik FTTH",
        description:
          "Kabel optik murni langsung sampai ke modem rumah Anda, tahan cuaca buruk dan minim interferensi.",
      },
      {
        id: "hl-nofup",
        iconName: "Infinity",
        title: "Unlimited Tanpa FUP",
        description:
          "Bebas internetan sepuasnya dari awal hingga akhir bulan tanpa batas pemakaian wajar (speed tidak turun).",
      },
      {
        id: "hl-support",
        iconName: "Headset",
        title: "CS & Teknisi Lokal Cepat Tanggap",
        description:
          "Bukan robot penjawab otomatis—tim CS ramah & teknisi lokal kami siap turun langsung jika ada kendala.",
      },
      {
        id: "hl-flatprice",
        iconName: "Receipt",
        title: "Harga Transparan Flat Tiap Bulan",
        description:
          "Tagihan bulanan tetap sesuai paket pilihan Anda, mulai Rp 110.000/bulan tanpa biaya siluman tersembunyi.",
      },
    ],
    commitmentQuote:
      "“Komitmen kami sederhana: menghadirkan internet yang benar-benar sat-set—cepat terpasang, cepat koneksinya, dan cepat tanggap pelayanannya untuk setiap rumah pelanggan.”",
    commitmentAuthor: "Tim Manajemen SATSET.NET • PT Panglima Kamayo",
    ctaButtonText: "Konsultasi Area Jangkauan (WA)",
  },

  gallery: [
    {
      id: "gal-1",
      code: "DOKUMENTASI • 01",
      badge: "Pemasangan Rapi",
      title: "Instalasi Rapi di Rumah Pelanggan",
      subtitle: "Penarikan Kabel & Penempatan Router Estetik",
      categoryTag: "Standar Instalasi Rumahan SATSET.NET",
      description:
        "Proses penarikan kabel fiber optik ke dalam rumah dikerjakan dengan rapi mengikuti jalur dinding atau plafon, disertai penempatan posisi router WiFi di titik paling ideal agar pancaran sinyal merata ke seluruh ruangan.",
      imageUrl: "/images/gallery-install.jpg",
      highlights: [
        "Jalur kabel tertata rapi, aman, dan menjaga estetika rumah",
        "Penempatan titik router optimal agar sinyal WiFi menjangkau luas",
        "Dibantu setting nama WiFi & password langsung sesuai keinginan",
      ],
      order: 1,
      isActive: true,
    },
    {
      id: "gal-2",
      code: "INFRASTRUKTUR • 02",
      badge: "100% Jalur FTTH",
      title: "Box ODP & Jaringan Fiber Optik",
      subtitle: "Distribusi Serat Optik Murni ke Area Warga",
      categoryTag: "Infrastruktur Jaringan Lingkungan",
      description:
        "Jaringan SATSET.NET menggunakan distribusi Optical Distribution Point (ODP) tertutup rapat yang tahan panas maupun hujan deras, memastikan aliran cahaya serat optik ke modem rumah Anda selalu stabil sepanjang hari.",
      imageUrl: "/images/gallery-odp.jpg",
      highlights: [
        "100% Serat Optik Murni (Bukan Kabel Tembaga / Wireless Tembak)",
        "Box distribusi ODP rapi serta tahan cuaca hujan lebat",
        "Kapasitas port terukur sehingga kecepatan tetap stabil di jam malam",
      ],
      order: 2,
      isActive: true,
    },
    {
      id: "gal-3",
      code: "MONITORING & SINYAL • 03",
      badge: "Kontrol Kualitas 24/7",
      title: "Server Monitoring & Kalibrasi Sinyal Optik",
      subtitle: "Pemantauan Trafik Aktif & Redaman Optik Terukur",
      categoryTag: "Pusat Kontrol Jaringan SATSET.NET",
      description:
        "Didukung perangkat server manajemen bandwidth dan panel distribusi fiber optik yang terpantau 24 jam, serta pengecekan kualitas redaman sinyal optik secara ketat agar koneksi ke setiap rumah tetap stabil tanpa drop.",
      imageUrl: "/images/gallery-signal.jpg",
      highlights: [
        "Manajemen trafik pintar agar koneksi tetap lancar di jam sibuk",
        "Kalibrasi sinyal & sambungan serat optik presisi standar FTTH",
        "Uji kecepatan (Speedtest) langsung bersama pelanggan saat aktif",
      ],
      order: 3,
      isActive: true,
    },
    {
      id: "gal-4",
      code: "TIM LAPANGAN • 04",
      badge: "Support Lokal Siaga",
      title: "Tim Teknisi Siaga & Cepat Tanggap",
      subtitle: "Teknisi Ramah yang Selalu Siap Membantu",
      categoryTag: "Tim Teknis Lapangan PT Panglima Kamayo",
      description:
        "Didukung tim teknisi lokal yang mengenal area layanan dengan baik serta peralatan kerja lengkap. Bila sewaktu-waktu ada kendala kabel terganggu atau butuh bantuan setting perangkat, tim kami siap meluncur cepat.",
      imageUrl: "/images/gallery-team.jpg",
      highlights: [
        "Teknisi lokal ramah, sopan, dan mudah dihubungi lewat WA",
        "Penanganan kendala lapangan cepat tanpa prosedur berbelit",
        "Pemantauan koneksi jaringan aktif 24 jam setiap hari",
      ],
      order: 4,
      isActive: true,
    },
  ],

  testimonials: [
    {
      id: "testi-1",
      name: "Bapak Hendra Wijaya",
      initials: "HW",
      role: "Karyawan Swasta • Kec. Kota, Kudus",
      location: "Kota Kudus",
      packageName: "Paket 30 Mbps",
      rating: 5,
      comment:
        "Sejak pindah ke SATSET.NET, TV di ruang keluarga buat YouTube anak-anak sama HP istri lancar terus nggak pernah muter-muter lagi. Harganya Rp 150 ribu beneran flat tiap bulan!",
      avatarGradient: "from-blue-600 to-cyan-400",
      isActive: true,
      order: 1,
    },
    {
      id: "testi-2",
      name: "Ibu Rina Kusumawati",
      initials: "RK",
      role: "Ibu Rumah Tangga & Olshop • Jati, Kudus",
      location: "Jati, Kudus",
      packageName: "Paket 30 Mbps",
      rating: 5,
      comment:
        "Suka banget karena beneran tanpa FUP! Biasanya WiFi lama kalau udah tanggal 20 ke atas langsung lemot, pakai Satset dari awal sampai akhir bulan buat live jualan tetap ngebut.",
      avatarGradient: "from-red-600 to-rose-400",
      isActive: true,
      order: 2,
    },
    {
      id: "testi-3",
      name: "Dimas Pratama",
      initials: "DP",
      role: "Software Engineer (WFH) • Bae, Kudus",
      location: "Bae, Kudus",
      packageName: "Paket 50 Mbps",
      rating: 5,
      comment:
        "Kerja WFH tiap hari meeting Google Meet sambil push code ke cloud aman jaya. Ping stabil banget, hujan deras pun sinyal fiber optiknya tetap anteng nggak putus-putus.",
      avatarGradient: "from-indigo-600 to-blue-400",
      isActive: true,
      order: 3,
    },
    {
      id: "testi-4",
      name: "Aulia Rahmadhani",
      initials: "AR",
      role: "Mahasiswi • Gebog, Kudus",
      location: "Gebog, Kudus",
      packageName: "Paket 10 Mbps",
      rating: 5,
      comment:
        "Ambil paket 10 Mbps Rp 110.000 buat di rumah bareng adik sekolah udah sangat cukup! Zoom kuliah, download jurnal PDF besar, sama nonton drakor lancar ramah di kantong.",
      avatarGradient: "from-purple-600 to-pink-500",
      isActive: true,
      order: 4,
    },
    {
      id: "testi-5",
      name: "Bang Fauzan Hakim",
      initials: "FH",
      role: "Pemilik Warkop & Kuliner • Kaliwungu, Kudus",
      location: "Kaliwungu, Kudus",
      packageName: "Paket 100 Mbps",
      rating: 5,
      comment:
        "Pasang Paket Sultan 100 Mbps buat fasilitas WiFi pelanggan di warung kopi saya. Dipakai puluhan HP nongkrong mabar tiap malam tetap kencang, omzet warung ikut naik!",
      avatarGradient: "from-emerald-600 to-teal-400",
      isActive: true,
      order: 5,
    },
    {
      id: "testi-6",
      name: "Rizky Maulana",
      initials: "RM",
      role: "Gamer & Streamer • Mejobo, Kudus",
      location: "Mejobo, Kudus",
      packageName: "Paket 50 Mbps",
      rating: 5,
      comment:
        "Main Mobile Legends & Valorant malam minggu ping hijau stabil di belasan ms! Nggak ada spike merah tiba-tiba walaupun orang rumah lagi pada streaming TV 4K.",
      avatarGradient: "from-amber-500 to-red-500",
      isActive: true,
      order: 6,
    },
    {
      id: "testi-7",
      name: "Ibu Siti Nurhaliza",
      initials: "SN",
      role: "Ibu Rumah Tangga • Jekulo, Kudus",
      location: "Jekulo, Kudus",
      packageName: "Paket 10 Mbps",
      rating: 5,
      comment:
        "Pelayanan daftarnya gampang banget lewat WA, besoknya teknisi PT Panglima Kamayo langsung datang pasang dengan rapi. Orangnya sopan dan sabar ngajarin ganti password WiFi.",
      avatarGradient: "from-cyan-600 to-blue-600",
      isActive: true,
      order: 7,
    },
    {
      id: "testi-8",
      name: "Pak Wahyu Saputra",
      initials: "WS",
      role: "Pengelola Kos 14 Kamar • Bae, Kudus",
      location: "Bae, Kudus",
      packageName: "Paket 100 Mbps",
      rating: 5,
      comment:
        "Anak-anak kos puas semua sejak ganti ke SATSET.NET 100 Mbps. Pernah kabel ketarik truk, lapor ke CS WA nggak pakai lama teknisi langsung meluncur perbaiki hari itu juga. Mantap!",
      avatarGradient: "from-slate-800 to-blue-600",
      isActive: true,
      order: 8,
    },
    {
      id: "testi-9",
      name: "Nabila Putri",
      initials: "NP",
      role: "Pelajar SMA & Creator • Dawe, Kudus",
      location: "Dawe, Kudus",
      packageName: "Paket 30 Mbps",
      rating: 5,
      comment:
        "Upload video tugas sekolah dan konten TikTok HD cuma hitungan detik! Dulu harus beli kuota seluler terus tiap minggu, sekarang sekeluarga hemat banyak berkat WiFi Satset.",
      avatarGradient: "from-rose-600 to-orange-400",
      isActive: true,
      order: 9,
    },
    {
      id: "testi-10",
      name: "Bapak Arif Budiman",
      initials: "AB",
      role: "Pemilik Toko & Agen Brilink • Undaan, Kudus",
      location: "Undaan, Kudus",
      packageName: "Paket 50 Mbps",
      rating: 5,
      comment:
        "Transaksi mesin EDC, kasir digital, sama 4 kamera CCTV online di toko berjalan 24 jam nonstop tanpa kendala. Sesuai namanya, SATSET.NET beneran sat-set pelayanannya!",
      avatarGradient: "from-teal-600 to-emerald-400",
      isActive: true,
      order: 10,
    },
  ],

  contact: {
    sectionLabel: "AREA LAYANAN KUDUS & LOKASI KANTOR",
    title: "Jangkauan WiFi Seluruh Area Kota Kudus",
    subtitle:
      "SATSET.NET (PT Panglima Kamayo) melayani pemasangan WiFi Fiber Optik untuk seluruh wilayah Kota & Kabupaten Kudus—mulai dari Kec. Kota, Jati, Bae, Kaliwungu, Gebog, Mejobo, Jekulo, Dawe, hingga Undaan.",
    officeName: "Kantor Layanan & NOC SATSET.NET Kudus",
    companyLegalName: "PT Panglima Kamayo • Area Kudus",
    address:
      "Kabupaten Kudus, Jawa Tengah — Melayani Pemasangan Rumah, Kos & UMKM di Seluruh Kecamatan se-Kota Kudus",
    coverageNote:
      "Instalasi Seluruh Kudus: Senin – Minggu (Sesuai Jadwal)",
    operationalHours: "Kantor & CS Kudus: 08.00 – 21.00 WIB",
    technicalSupportHours: "Monitoring & Teknisi Kudus: Siaga 24 Jam (WA)",
    whatsappNumber: "6282138333707",
    whatsappDisplay: "+62 821-3833-3707",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kabupaten+Kudus,+Jawa+Tengah",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63374.28173931107!2d110.8054615!3d-6.8058477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70bfa931d8717d%3A0x3027a76e352be40!2sKabupaten%20Kudus%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  },
};

/**
 * Helper: Hitung rata-rata rating kepuasan pelanggan secara otomatis
 * dari daftar testimoni aktif.
 */
export function calculateTestimonialSummary(testimonials: TestimonialItem[]) {
  const activeList = testimonials.filter((item) => item.isActive);
  if (activeList.length === 0) {
    return {
      averageFormatted: "5.0",
      totalCount: 0,
    };
  }
  const sum = activeList.reduce((acc, item) => acc + item.rating, 0);
  const avg = sum / activeList.length;
  return {
    averageFormatted: avg.toFixed(1),
    totalCount: activeList.length,
  };
}
