# PROJECT_CONTEXT.md — Portal Pelayaran & Cuaca Maritim Sulsel

Dokumen konteks proyek (SOP Jalur Penuh / Dynamic Starter) agar setiap sesi pengembangan tetap konsisten dan aman.

## 1. Stack & Struktur Folder
- **Frontend:** HTML/CSS/JS statis + PWA (`index.html`, `admin.html`, `manifest.webmanifest`, `sw.js`)
- **Hosting & Serverless API:** Vercel (`vercel.json`, folder `api/`)
- **Database, Auth & Storage:** Supabase (`db-scripts/`)
- **Domain Produksi:** `https://dishubsulsel.web.id`

```text
/
├── index.html                    # Portal publik (cuaca, peta, gempa, CAP, SAR, pengumuman, kontak)
├── admin.html                    # Panel admin Supabase (noindex, no-store)
├── sw.js                         # Service Worker PWA (cache: maritim-sulsel-v34)
├── manifest.webmanifest          # Konfigurasi PWA
├── vercel.json                   # Konfigurasi timeout fungsi & header keamanan (CSP, HSTS)
├── robots.txt                    # Disallow /admin.html & /api/
├── sitemap.xml                   # Peta situs publik
├── api/
│   ├── config.js                 # Ekspos SUPABASE_URL & SUPABASE_ANON_KEY (publik)
│   ├── weather.js                # Utama: BMKG publik/maritim JSON | Fallback: Open-Meteo Marine
│   ├── forecast.js               # Prakiraan 3 hari BMKG (api.bmkg.go.id)
│   ├── quake.js                  # Gempa bumi BMKG (data.bmkg.go.id)
│   ├── warning.js                # Peringatan dini cuaca CAP BMKG (www.bmkg.go.id)
│   ├── air.js                    # Kualitas udara PM2.5 BMKG (infoBMKG/data-pm25, Stasiun Maros)
│   ├── sar-news.js               # Utama: Basarnas Makassar RSS | Fallback: Google News RSS
│   ├── ports.js                  # Titik pelabuhan Kemenhub/BIG
│   └── download.js               # Proxy unduhan PDF resmi BMKG
├── data/pelabuhan-sulsel.json    # Katalog titik referensi pelabuhan Sulsel
├── db-scripts/
│   ├── admin-schema.sql          # Skema tabel, admin_users, is_admin(), rate limit, RLS
│   └── announcement-files-schema.sql # Bucket Storage announcement-files + policy admin
├── assets/                       # Logo & ilustrasi terkompresi (.webp < 35 KB)
└── icons/                        # Ikon PWA (192, 512, maskable, apple-touch-icon)
```

## 2. Skema Supabase & Keamanan
- **`public.ship_schedules`:** `id`, `origin`, `destination`, `ship_name`, `departure_date`, `departure_time`, `status`, `notes`, `created_at` (Publik: `SELECT` | Admin: `ALL`)
- **`public.reports`:** `id`, `reporter_name`, `phone`, `type`, `location`, `detail`, `status`, `created_at` (Publik: `INSERT` dengan trigger `reports_rate_limit` | Admin: `ALL`; tidak ada policy `SELECT` publik)
- **`public.announcements`:** `id`, `title`, `body`, `status`, `priority`, `file_url`, `file_name`, `created_at` (Publik: `SELECT status='aktif'` | Admin: `ALL`)
- **`public.port_contacts`:** `id`, `port_name`, `contact_name`, `phone`, `address`, `notes`, `created_at` (Publik: `SELECT` | Admin: `ALL`)
- **`public.admin_users`:** `id`, `user_id`, `email`, `role`, `active`, `created_at` (hanya admin via `public.is_admin()`)
- **Storage Bucket:** `announcement-files` (publik baca, hanya admin unggah/ubah/hapus)

## 3. Environment Variables (Vercel)
*(Hanya nama variabel — jangan pernah menulis nilainya di repositori)*
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` *(gunakan legacy `anon` JWT key agar kompatibel dengan header `Authorization: Bearer` di `index.html`)*

## 4. Fitur Stabil (Jangan Diubah Sembarangan)
- `db-scripts/admin-schema.sql` & `db-scripts/announcement-files-schema.sql` (RLS & `is_admin()`)
- `vercel.json` (header keamanan CSP/HSTS/`X-Robots-Tag`)
- `api/forecast.js`, `api/quake.js`, `api/warning.js`, `api/ports.js` (seluruhnya terhubung langsung ke API resmi pemerintah)
- `api/weather.js` & `api/sar-news.js` (mode hybrid: coba sumber resmi dulu, lalu fallback dengan label transparan)

## 5. Catatan Operasional Penting
- **Supabase Free Tier:** proyek otomatis *pause* jika tidak ada aktivitas database selama ~7 hari.
- **Pendaftaran Admin:** pastikan opsi **Allow new users to sign up** tetap nonaktif di Supabase Authentication.
- **BMKG Maritim Open Data (`api/weather.js`):** sekarang memakai endpoint **resmi JSON BMKG** `https://www.bmkg.go.id/publik/maritim/{code}` (rujukan GitHub `infoBMKG/data-maritim`) untuk seluruh **22 lokasi Sulsel** (15 perairan: `P.AE.01–13`, `M.24`, `M.28` + 7 pelabuhan — **100% coverage resmi Sulawesi Selatan**) lengkap dengan timeline 3 jam. Open-Meteo Marine hanya dipakai sebagai cadangan darurat bila endpoint resmi BMKG sedang tidak dapat diakses.
- **Ikon Cuaca Animasi:** menggunakan Meteocons SVG (`@bybas/weather-icons` / GitHub `basmilius/meteocons`) lewat `cdn.jsdelivr.net`.
- **PDF Dokumen Resmi:** mengarah langsung ke URL PDF resmi `maritim.bmkg.go.id` (dengan fallback `302` di `/api/download`).
- **Basarnas Makassar RSS (`makassar.basarnas.go.id/feed`):** saat ini menutup koneksi dari luar; fallback otomatis ke Google News RSS aktif.
