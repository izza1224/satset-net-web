import {
  AnalyticsEventPayload,
  DEFAULT_SITE_DATA,
  SatsetSiteData,
} from "./default-data";

/**
 * Layer Data & Analitik SATSET.NET
 * --------------------------------
 * Saat ini menyajikan data dari `DEFAULT_SITE_DATA` untuk Web Pengunjung.
 * Ketika Web Admin CMS & Firebase Firestore diaktifkan nanti:
 * 1. `getSiteData()` tinggal membaca snapshot Firestore dengan fallback ke `DEFAULT_SITE_DATA`.
 * 2. `trackVisitorEvent()` tinggal menulis dokumen ke koleksi `analytics_events` di Firestore.
 */

export async function getSiteData(): Promise<SatsetSiteData> {
  return DEFAULT_SITE_DATA;
}

export function trackVisitorEvent(
  event: Omit<AnalyticsEventPayload, "timestamp" | "path" | "deviceType">
): void {
  if (typeof window === "undefined") return;

  const payload: AnalyticsEventPayload = {
    ...event,
    deviceType: window.innerWidth < 768 ? "mobile" : "desktop",
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // Simpan ringkas di sessionStorage untuk kesiapan integrasi Analitik CMS nanti
  try {
    const key = "satset_visitor_events";
    const raw = window.sessionStorage.getItem(key);
    const existing: AnalyticsEventPayload[] = raw ? JSON.parse(raw) : [];
    existing.push(payload);
    window.sessionStorage.setItem(key, JSON.stringify(existing.slice(-50)));
  } catch {
    // Abaikan jika mode privat browser membatasi storage
  }
}
