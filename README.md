# Eco Water (ecowater.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "EcoWater: Sistem Berbasis ESP32 dan LoRa untuk Memantau Volume Reservoir dan Mengestimasi Konsumsi Air", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (17 halaman + PDF), Tim Peneliti, Institusi, Galeri, Dashboard dengan kalkulator volume, neraca air dan pasokan, serta Testimoni.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `ecowater.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/ecowater.sql`. Situs memanggil REST API Supabase langsung dari `js/backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `ecowater_testimoni` | Testimoni pengunjung | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. |

Kiriman dibatasi maksimal 20 per 10 menit.

### Moderasi

**Menyetujui testimoni:** Supabase -> Table Editor -> `ecowater_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Tim Peneliti

Foto/video anggota belum ada, jadi halaman Tim menampilkan siluet sementara. Bila video sudah siap, taruh di `assets/team/` lalu isi `M[i][3] = {video:'assets/team/x.mp4', poster:'assets/team/x.webp'}` di `js/team.js`.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
