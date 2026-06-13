# Fase 1: Arsitektur Sistem

## 1. Tujuan
Menetapkan arsitektur teknis awal sistem PMB, termasuk komponen utama dan aliran data.

## 2. Arsitektur Tingkat Tinggi
Sistem PMB akan dibangun dengan arsitektur tiga lapis:
- **Frontend**: Aplikasi web responsif menggunakan React/Next.js dan Tailwind CSS.
- **Backend**: API server berbasis Node.js/Express (atau Laravel/Go) yang melayani autentikasi, pendaftaran, dokumen, dan pembayaran.
- **Database**: PostgreSQL/MySQL untuk menyimpan data relasional.

## 3. Komponen Utama
### Frontend
- Halaman landing dan informasi jalur masuk.
- Form registrasi, login, dan dashboard pengguna.
- Form pendaftaran dan unggah dokumen.
- Tabel status pendaftaran dan pembayaran.
- Halaman admin untuk manajemen data.

### Backend
- Endpoint RESTful untuk autentikasi dan manajemen pengguna.
- Endpoint CRUD untuk pendaftaran dan data pendaftar.
- Endpoint unggah dan verifikasi dokumen.
- Endpoint integrasi payment gateway.
- Endpoint pengumuman dan seleksi.

### Database
- Tabel `users`, `calon_mahasiswa`, `program_studi`, `jalur_masuk`.
- Tabel `pendaftaran`, `dokumen`, `pembayaran`, `seleksi`.
- Indeks pada kolom yang sering dicari seperti `email`, `status_pendaftaran`, dan `status_pembayaran`.

### Storage
- Penyimpanan file dokumen menggunakan AWS S3 atau MinIO.
- Metadata file disimpan di database.

## 4. Pipeline dan Infrastruktur Awal
- Pengembangan dapat dimulai dalam container Docker lokal.
- CI/CD sederhana untuk build frontend/backend dan migrasi database.
- Lingkungan terpisah: `development`, `staging`, `production`.

## 5. Keamanan dan Privasi
- Gunakan HTTPS untuk semua koneksi.
- Simpan password dengan hash aman (bcrypt/scrypt/argon2).
- Batasi akses file dokumen hanya untuk pengguna yang berwenang.
- Pastikan kepatuhan regulasi Perlindungan Data Pribadi (PDP).

## 6. Rencana Fase 1 Selanjutnya
Langkah yang perlu dilakukan setelah dokumen awal ini:
1. Review SRS dan ERD dengan stakeholder akademik dan panitia PMB.
2. Melengkapi spesifikasi API dan use case.
3. Membuat wireframe awal untuk dashboard pendaftar dan admin.
4. Menetapkan keputusan final stack teknologi dan lingkungan deployment.
