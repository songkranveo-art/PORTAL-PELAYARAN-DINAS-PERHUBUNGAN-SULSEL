# Panduan Singkat Admin — Portal Pelayaran & Cuaca Maritim Sulsel

Panduan 1 halaman untuk operator Dinas Perhubungan Provinsi Sulawesi Selatan.

- **Portal Publik:** `https://dishubsulsel.web.id/`
- **Panel Admin:** `https://dishubsulsel.web.id/admin.html`

---

## 1. Cara Login Admin
1. Buka `https://dishubsulsel.web.id/admin.html`.
2. Konfigurasi Supabase otomatis terhubung dari server — langsung masukkan **Email** dan **Password** admin yang terdaftar di `public.admin_users`.
3. Tekan **Masuk**. Setelah selesai bertugas, tekan **Keluar**.

> **Catatan keamanan:** Jangan bagikan password admin. Pendaftaran mandiri (`Allow new users to sign up`) di Supabase harus tetap **nonaktif**.

---

## 2. Menu Pengelolaan Data
| Menu | Fungsi | Tampil di Portal Publik? |
|---|---|---|
| **Jadwal kapal** | Tambah/edit nama kapal, asal, tujuan, tanggal, jam (WITA), status (`tersedia` / `ditunda` / `batal`), dan catatan. | Ya — otomatis muncul di tombol **Jadwal Kapal**. |
| **Laporan masuk** | Lihat laporan SAR/kejadian yang dikirim pengunjung, lalu ubah status (`baru` → `diproses` → `selesai`). | Tidak (khusus admin). |
| **Pengumuman** | Publikasikan info/surat edaran (`aktif` / `arsip`, prioritas `normal` / `penting` / `darurat`) dan unggah lampiran PDF/gambar/DOCX/XLSX. | Ya — 3 pengumuman `aktif` terbaru. |
| **Kontak pelabuhan** | Tambah/perbarui nama kontak, nomor telepon/WhatsApp, dan alamat pelabuhan. | Ya — otomatis muncul di bagian **Kontak Pelabuhan** & katalog pelabuhan pengumpan. |

### Tips Lampiran Pengumuman
- Saat mengedit pengumuman dan mengunggah file **baru**, file lama di Supabase Storage otomatis terhapus.
- Saat menghapus pengumuman, file lampirannya ikut terhapus otomatis.

---

## 3. Sumber Data & Operasional
- **Cuaca Maritim & Timeline 3 Jam:** otomatis dari **JSON resmi BMKG** (`www.bmkg.go.id/publik/maritim/{code}`).
- **Prakiraan 3 Hari, Gempa, & Peringatan Dini (CAP):** otomatis dari **Data Terbuka BMKG**.
- **Supabase Free Tier:** sudah dijaga otomatis oleh GitHub Actions **Keep Supabase Alive** setiap 3 hari agar tidak *auto-pause*.
- **Bila ada kendala teknis:** tekan `Ctrl+Shift+R` di browser, lalu cek status deployment di Vercel atau status project di Supabase Dashboard.
