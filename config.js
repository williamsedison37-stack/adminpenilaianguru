export const APP_CONFIG = {
  // Ganti dengan URL Web App Google Apps Script (akhiran /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbyq8L27QaAf8-DmMasCOlklpiI3ufKgSUZlTqWFGBUCVcC0ZKVJM1cOn1weRYmO-U9L/exec',
  SESSION_STORAGE_KEY: 'sipenilaian_session_v1',
  API_URL_STORAGE_KEY: 'sipenilaian_api_url_v1'
};

export function getApiUrl() {
  try {
    const saved = localStorage.getItem(APP_CONFIG.API_URL_STORAGE_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch (_) {}
  return APP_CONFIG.API_URL;
}

export function setApiUrl(url) {
  localStorage.setItem(APP_CONFIG.API_URL_STORAGE_KEY, String(url || '').trim());
}
