/* ============================================================
   KONFIGURASI APLIKASI — hanya file ini yang perlu Anda ubah.
   Jangan taruh sandi / kunci rahasia di sini (file ini publik).
   ============================================================ */
window.APP_CONFIG = {
  IS_PREVIEW: false,          // true = mode uji lokal (data demo, tanpa server)
  GAS_API_URL: "https://script.google.com/macros/s/AKfycbz4RgrtJZCElMTe7MqQ4Qg_FfHxgeKjALhS-yqE4ZB79UeSo62LwRSIrQW7Mq82d2I/exec",             // URL Web App Google Apps Script (berakhiran /exec)
  OWNER_WHATSAPP: "6281234567890",                                  // nomor WhatsApp Owner, format 62xxxxxxxxxx
  GOOGLE_OAUTH_CLIENT_ID: "",                              // opsional: OAuth Client ID Google Cloud
  DISABLE_SW: false,                                       // true = matikan cache offline (service worker)
  DISABLE_VANTA: false,                                    // true = matikan efek jaring (Vanta.js NET) pada hero
  VANTA_COLOR: "",                                         // opsional, mis. "#22d3ee" (warna jaring)
  VANTA_BG: ""                                             // opsional, mis. "#0a1230" (warna latar)
};
