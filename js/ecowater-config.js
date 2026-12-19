/* =====================================================================
   KONFIGURASI ECOWATER  (satu-satunya bagian yang perlu Anda edit)
   =====================================================================
   Cara mengisi:
   1. Buka https://console.firebase.google.com  ->  pilih/buat proyek.
   2. Build > Realtime Database > Create Database (pilih lokasi, mulai
      dalam mode terkunci; aturan diisi dari file database.rules.json).
   3. Project settings (ikon roda gigi) > General > "Your apps" > tambahkan
      aplikasi Web (</>). Salin nilai firebaseConfig ke bagian `firebase`
      di bawah. Dashboard hanya MEMBACA, jadi tidak perlu login dan kunci
      ini memang boleh terlihat publik (keamanan dijaga oleh aturan database).
   4. `databaseURL` ada di tab Realtime Database > Data, di atas pohon data
      (contoh: https://nama-proyek-default-rtdb.asia-southeast1.firebasedatabase.app).
      Tulis tanpa garis miring di akhir.
   5. `basePath` adalah node induk data. Samakan dengan struktur JSON
      (file ecowater-sample-data.json memakai "ecowater").
   6. Selesai: ubah `defaultMode` menjadi 'asli', commit, lalu buka menu Dashboard.
      Mode juga bisa diganti lewat tombol Dummy/Asli di bagian atas dashboard,
      atau lewat alamat, mis. https://ecowater.scientaz.id/?mode=asli#dashboard
   ===================================================================== */
window.ECOWATER_CONFIG = {

  // --- 1. Firebase (salin dari Project settings > Your apps > Web) ---
  firebase: {
    apiKey:      'ISI_API_KEY',
    authDomain:  'ISI_NAMA_PROYEK.firebaseapp.com',
    databaseURL: 'https://ISI_NAMA_PROYEK-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId:   'ISI_NAMA_PROYEK',
    appId:       'ISI_APP_ID'
  },

  // --- 2. Lokasi data di Realtime Database ---
  basePath: 'ecowater',          // data ada di /ecowater/live dan /ecowater/data/*

  // --- 3. Mode data ---
  defaultMode: 'dummy',          // 'dummy' = data contoh dari makalah, 'asli' = data sensor dari Firebase
  allowModeSwitch: true,         // false = sembunyikan tombol dan kunci ke defaultMode

  // --- 4. Deteksi sensor offline ---
  offlineAfterMinutes: 15,       // tanpa data baru selama ini -> "Sensor offline" (makalah: NODE FAULT > 15 menit)

  // --- 5. Tampilan waktu ---
  timeZone: 'Asia/Jakarta',      // zona waktu IANA untuk "Data terakhir"
  timeZoneLabel: 'WIB',

  // --- 6. Simulasi mode Dummy ---
  dummyTickSeconds: 5            // seberapa sering data contoh "bergerak" (0 = diam)
};

/* Catatan keamanan: file ini publik (repo GitHub Pages). Isi HANYA nilai firebaseConfig web.
   Jangan pernah menaruh email/sandi akun perangkat ESP32 atau kunci rahasia di repo ini. */
