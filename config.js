const STORAGE_KEY_API_URL = 'sipenilaian_api_url';
const DEFAULT_API_URL = ''; // Opsional: isi URL Web App GAS jika ingin default

export const DEVELOPER_CONTACT = Object.freeze({
  brand: 'SiPenilai',
  author: 'Wilan1708',
  whatsapp: '082175496925',
  whatsappWaMe: '6282175496925', // Format internasional tanpa 0 di depan untuk wa.me
  email: 'williamsedison37@gmail.com',
  tiktok: '@williamsedison1',
  instagram: 'williamsedison62',
  threads: 'williamsedison62',
  defaultSalesMessage:
    'Halo, saya ingin menanyakan akses dan lisensi aplikasi SIPENILAI Sekolah Dasar.'
});

/**
 * Struktur konfigurasi lisensi (bisa ditimpa/diverifikasi dari respons backend GAS).
 * Catatan: Validasi utama tetap harus dilakukan di Google Apps Script agar tidak mudah diakali.
 */
export const LICENSE_CONFIG = Object.freeze({
  productCode: 'SIPENILAI-SD',
  productName: 'SIPENILAI Sekolah Dasar',
  plan: 'TRIAL', // 'TRIAL' | 'SCHOOL_ANNUAL' | 'SCHOOL_LIFETIME' | 'ENTERPRISE'
  status: 'ACTIVE', // 'ACTIVE' | 'EXPIRED' | 'SUSPENDED' | 'PENDING'
  licenseKey: '', // Opsional: kode lisensi yang diverifikasi server
  maxSchools: 1,
  maxTeachers: 10,
  issuedAt: '2026-01-01',
  expiresAt: null, // Format ISO 'YYYY-MM-DD' atau null jika lifetime/tanpa batas
  features: Object.freeze({
    autoSyncSheets: true,
    diagnosticExport: true,
    raportPrint: true,
    multiRombel: true
  })
});

export function getApiUrl() {
  try {
    return (localStorage.getItem(STORAGE_KEY_API_URL) || DEFAULT_API_URL || '').trim();
  } catch (_) {
    return DEFAULT_API_URL;
  }
}

export function setApiUrl(url) {
  const clean = String(url || '').trim();
  try {
    if (clean) localStorage.setItem(STORAGE_KEY_API_URL, clean);
    else localStorage.removeItem(STORAGE_KEY_API_URL);
  } catch (_) {}
}

export function buildWhatsAppUrl(customText = '') {
  const msg = encodeURIComponent(customText || DEVELOPER_CONTACT.defaultSalesMessage);
  return `https://wa.me/${DEVELOPER_CONTACT.whatsappWaMe}?text=${msg}`;
}

export function evaluateLicense(override = {}) {
  const lic = {
    ...LICENSE_CONFIG,
    ...override,
    features: { ...LICENSE_CONFIG.features, ...(override.features || {}) }
  };

  const statusUpper = String(lic.status || '').toUpperCase();
  let expiredByDate = false;
  if (lic.expiresAt) {
    const expMs = Date.parse(`${lic.expiresAt}T23:59:59`);
    if (!Number.isNaN(expMs) && Date.now() > expMs) {
      expiredByDate = true;
    }
  }

  const isValid = statusUpper === 'ACTIVE' && !expiredByDate;
  return {
    ...lic,
    expiredByDate,
    isValid,
    label: expiredByDate
      ? 'Kedaluwarsa'
      : statusUpper === 'ACTIVE'
        ? `Aktif (${lic.plan})`
        : statusUpper || 'Tidak Aktif'
  };
}
