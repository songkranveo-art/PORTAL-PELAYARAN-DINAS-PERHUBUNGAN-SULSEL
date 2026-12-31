# Catatan Kerja — 31 Desember 2026

**Proyek:** Portal Pelayaran & Cuaca Maritim Dinas Perhubungan Sulawesi Selatan  
**Domain Live:** `https://dishubsulsel.web.id`  
**Branch / HEAD:** `main` → `c0c45a6` (`sw.js` versi `maritim-sulsel-v49`)  
**Total:** **23 commit** ter-push & live di Vercel

---

## 1. Audit Awal, Keamanan & Supabase
- Menghapus **10 file duplikat/tertukar** di root (termasuk `admin-schema.sql` versi lama yang tidak aman). (`be40633`)
- Perbaikan XSS, preservation state saat gagal simpan, dan auto-load `/api/config` di `admin.html`. (`be40633`)
- Menambah `AbortController` timeout & perlindungan prototype key (`hasOwnProperty`) di seluruh endpoint `api/`. (`be40633`)
- Menambah `to authenticated` pada policy RLS admin di `db-scripts/admin-schema.sql` dan `db-scripts/announcement-files-schema.sql`. (`be40633`)
- Memperbaiki bug kompas angin (`Barat Daya` / `Barat Laut` sebelumnya terbaca `Barat`) dan validasi cache `sw.js` (`res.ok` only). (`be40633`)
- Mengaktifkan kembali project Supabase **Portal cuaca sulsel** (`mecuxqrtsrtxwojqhfqt`), memastikan akun admin `songkranveo@gmail.com` aktif di `public.admin_users`, memasang `SUPABASE_URL` & legacy `SUPABASE_ANON_KEY` di Vercel Production, dan redeploy.
- Menambahkan GitHub Actions `.github/workflows/keep-supabase-alive.yml` (jalan tiap 3 hari + lolos uji manual hijau dalam `22s`) agar Supabase Free Tier tidak *auto-pause* 7 hari. (`4c3be63`)

## 2. Integrasi 5/5 Open Data Resmi `infoBMKG` (100% Lengkap)
- Migrasi `api/weather.js` dari scraping HTML (`403`) ke **JSON resmi BMKG** `www.bmkg.go.id/publik/maritim/{code}` (rujukan GitHub `infoBMKG/data-maritim`) dengan cadangan darurat Open-Meteo Marine & fallback RSS Google News pada `api/sar-news.js`. (`7f563e9`, `1d6a8d9`, `4d3e437`)
- Memperbaiki 4 unduhan PDF **Dokumen resmi** agar mengarah langsung ke URL PDF resmi BMKG + redirect `302` di `api/download.js`. (`f890be9`)
- Menambah endpoint kualitas udara `api/air.js` (`infoBMKG/data-pm25`, Stasiun **Maros** Sulsel). (`4f16678`)
- Menambah **5 zona perairan resmi Sulsel** (`P.AE.01` Pinrang, `P.AE.08` Kep. Takabonerate, `P.AE.09` Sinjai, `P.AE.11` Wajo, `P.AE.13` Luwu Utara) → **total 22 lokasi (100% cakupan resmi Sulawesi Selatan)**. (`9182f8e`)
- Audit live 22 lokasi menemukan **8 bug `502`** di `api/forecast.js` (karena `adm2` ditolak `403` oleh BMKG) → diperbaiki seluruhnya dengan kode `adm4` pesisir yang tervalidasi (**22/22 `200 OK`**). (`fbc48af`)

## 3. Fitur Baru & Konektivitas Supabase
- **Jadwal Kapal live** terhubung ke `public.ship_schedules`. (`74d9b91`)
- **Laporan SAR** tersimpan opsional ke `public.reports` tanpa mengganggu alur WhatsApp / `115`. (`50992a7`)
- **GPS terdekat:** otomatis memilih titik perairan/pelabuhan BMKG terdekat, mengingat lokasi terakhir (`localStorage`), dan memberi catatan bila posisi di luar Sulsel (`> 200 km`). (`da69faa`, `a3e10fb`)
- **SunCalc (`mourner/suncalc`):** chip jam matahari terbit/terbenam (WITA) & fase bulan (penanda *Pasang purnama*). (`9430014`)
- **Timeline gelombang & angin 3 jam BMKG** (`#waveTimeline`) + **ikon cuaca animasi Meteocons** dengan fallback emoji offline. (`4d3e437`, `836e8a3`)

## 4. Visual, Peta, SOP & Dokumentasi
- Upgrade hero kapal statis menjadi **animasi interaktif Kapal Phinisi SVG + HTML5 Canvas** (horizon penuh, sinar matahari, bendera berkibar, burung, percikan air, pointer parallax, klik untuk hembusan angin). (`2350679`, `7f26b34`)
- Upgrade panel peta: **toolbar dark-glass grid `2×2`** anti overflow, **legenda warna**, pilihan basemap **Peta Jalan / Satelit (Esri) / Tanda Laut (OpenSeaMap)**, serta titik + radius + garis GPS. (`a6ecb04`, `c0c45a6`)
- Polish responsif mobile `360px` (`scroll-snap` timeline 3 jam, tinggi sentuh tombol pelabuhan `36px`). (`cec6afb`)
- Menerapkan **`client-project-sop`**: membuat `PROJECT_CONTEXT.md`, `PANDUAN_ADMIN.md`, `sitemap.xml`, merapikan `vercel.json`, auto-hapus file lampiran lama saat edit pengumuman, menghapus `~782 KB` aset tak terpakai (`0` gambar `> 300 KB`), dan merapikan copywriting *Panduan penggunaan* serta label sumber di `share()`. (`4e7acd7`, `b1082b1`, `836e8a3`, `50992a7`)

---

## Status Akhir & Tindak Lanjut Singkat
- **Static & Live Audit:** `0` error sintaks, `0` duplikat `id`, **22/22** lokasi lulus `/api/weather` (`fallback=false`) & `/api/forecast` (`presisi=kelurahan`), `/api/air` aktif, `Keep Supabase Alive` hijau.
- **Tindak lanjut manual (bila belum):**
  1. Pastikan toggle **Allow new users to sign up** di Supabase Authentication sudah **OFF**.
  2. Cek tampilan akhir sekali di **HP asli** setelah deploy `c0c45a6` (`Ctrl+Shift+R`).
  3. Bila diperlukan ke depan: ajukan akses resmi ke BMKG/Stasiun Meteorologi Maritim Paotere untuk proxy PDF & pertimbangkan **Supabase Pro** jika portal digunakan resmi 24/7 tanpa bergantung *keep-alive*.
