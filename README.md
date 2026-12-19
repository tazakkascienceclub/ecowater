# Eco Water (ecowater.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "EcoWater: Sistem Berbasis ESP32 dan LoRa untuk Memantau Volume Reservoir dan Mengestimasi Konsumsi Air", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (17 halaman + PDF), Tim Peneliti, Institusi, Galeri, Dashboard reservoir langsung (volume, konsumsi, kesehatan sistem, status sensor), serta Testimoni.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `ecowater.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/ecowater.sql`. Situs memanggil REST API Supabase langsung dari `js/backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `ecowater_testimoni` | Testimoni pengunjung | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. |

Kiriman dibatasi maksimal 20 per 10 menit.

### Moderasi

**Menyetujui testimoni:** Supabase -> Table Editor -> `ecowater_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Dashboard (Firebase Realtime Database)

Menu **Dashboard** menampilkan data reservoir. Ada dua mode, dipilih lewat tombol **Dummy / Asli** di bagian atas dashboard:

- **Dummy**: data contoh dari artikel (bacaan langsung hanya simulasi). Tidak butuh Firebase.
- **Asli**: data sensor dari Firebase Realtime Database, diperbarui otomatis tanpa memuat ulang. Jika tidak ada data baru lebih dari 15 menit, tampil **Sensor offline** beserta waktu data terakhir.

Teks dashboard mengikuti pilihan bahasa situs (ID/EN/AR) dan tema gelap/terang. Terjemahan ada di `js/dashboard-i18n.js`; teks yang belum terdaftar tampil dalam bahasa Indonesia.

| File | Fungsi |
|---|---|
| `js/ecowater-config.js` | **Satu-satunya file yang diisi:** konfigurasi Firebase, mode bawaan, batas offline. Cara mengisi ada di komentar atas file. |
| `js/dashboard.js` | Dashboard (grafik, mode, Firebase). Tidak perlu diedit. |
| `js/dashboard-i18n.js` | Kamus terjemahan EN dan AR. |
| `js/vendor/d3.min.js` | d3 v7 (lisensi ISC), disajikan dari situs sendiri dan baru dimuat saat menu Dashboard dibuka. |
| `css/dashboard.css` | Gaya dashboard, memakai variabel tema situs. |
| `firebase/` | Aturan database, contoh data JSON siap impor, dan kode ESP32 gateway. |

**Mengaktifkan data asli:** isi `firebase` di `js/ecowater-config.js` (nilai `firebaseConfig` web), ubah `defaultMode` menjadi `'asli'`, lalu commit. Dashboard hanya membaca dan tanpa login, jadi kunci web Firebase memang publik; keamanan dijaga oleh aturan di `firebase/database.rules.json` (publik hanya baca, tulis hanya untuk akun perangkat yang UID-nya terdaftar di `/deviceAccounts`).

**Jangan** menaruh email/sandi akun perangkat atau kunci rahasia di repo ini. Kredensial itu hanya diisi di sketsa ESP32 pada komputer Anda.

Urutan penyiapan Firebase:

1. Buat proyek Firebase, aktifkan Realtime Database, dan aktifkan Authentication metode Email/Password (matikan pendaftaran sendiri).
2. Buat satu akun perangkat di Authentication, salin UID-nya.
3. Impor `firebase/ecowater-sample-data.json` (Realtime Database, Import JSON di akar).
4. Tambahkan `deviceAccounts/<UID> = true` secara manual di Console, lalu publikasikan `firebase/database.rules.json` di tab Rules.
5. Isi konstanta di `firebase/ecowater_gateway/ecowater_gateway.ino` (WiFi, API key, URL database, akun perangkat) lalu unggah ke ESP32 gateway.

Gateway mengisi `live` (bacaan terbaru) dan statistik tautan LoRa. Angka agregat (per blok waktu, Jumat vs hari biasa, MNF, hasil uji) belum diisi otomatis: ubah langsung di Firebase Console atau lewat skrip pengolah data Anda.

## Tim Peneliti

Foto/video anggota belum ada, jadi halaman Tim menampilkan siluet sementara. Bila video sudah siap, taruh di `assets/team/` lalu isi `M[i][3] = {video:'assets/team/x.mp4', poster:'assets/team/x.webp'}` di `js/team.js`.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
