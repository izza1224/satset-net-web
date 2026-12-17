import { WifiPackage } from "./default-data";

/**
 * Pembuat URL WhatsApp otomatis dengan format pesan rapi & terstruktur
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Pembuat pesan WhatsApp otomatis ketika pengunjung memilih paket WiFi tertentu
 */
export function buildPackageWhatsAppUrl(
  phoneNumber: string,
  pkg: WifiPackage
): string {
  if (pkg.waCustomMessage) {
    return buildWhatsAppUrl(phoneNumber, pkg.waCustomMessage);
  }

  const message = [
    `Halo Admin *SATSET.NET* (PT Panglima Kamayo) 👋`,
    ``,
    `Saya tertarik untuk berlangganan dan pasang WiFi rumahan:`,
    `• *Paket Pilihan:* ${pkg.name} (${pkg.speedLabel})`,
    `• *Harga:* ${pkg.priceFormatted} ${pkg.period}`,
    `• *Kapasitas:* Ideal ${pkg.idealDevices} (Unlimited Tanpa FUP)`,
    ``,
    `Mohon info pengecekan ketersediaan jaringan di alamat saya dan jadwal pemasangannya. Terima kasih!`,
  ].join("\n");

  return buildWhatsAppUrl(phoneNumber, message);
}
