# Fase 1: Perencanaan & Analisis Kebutuhan

## 1. Tujuan Dokumen
Dokumen ini mendefinisikan kebutuhan fungsional dan non-fungsional untuk Sistem Informasi Penerimaan Mahasiswa Baru (PMB). Tujuan utamanya:
- Menyusun System Requirement Specification (SRS) yang jelas untuk pengembang.
- Menetapkan batasan, asumsi, dan pemangku kepentingan.
- Menyederhanakan komunikasi dengan tim akademik dan panitia PMB.

## 2. Ruang Lingkup Sistem
Sistem PMB akan mencakup:
- Registrasi akun dan autentikasi calon mahasiswa.
- Pengisian formulir pendaftaran.
- Unggah dan verifikasi dokumen persyaratan.
- Pembayaran biaya pendaftaran melalui gateway.
- Pemrosesan dan pengumuman kelulusan.
- Portal admin untuk manajemen pendaftar, prodi, dokumen, dan seleksi.

## 3. Pemangku Kepentingan
- Calon Mahasiswa
- Panitia PMB
- Administrator Akademik
- Tim IT / Pengembang
- Penyedia Payment Gateway

## 4. Kebutuhan Fungsional
### 4.1 Autentikasi dan Akun
- Sistem harus mengizinkan calon mahasiswa membuat akun baru.
- Sistem harus menyediakan fitur login dan logout.
- Sistem harus mendukung reset password melalui email.
- Sistem harus menyediakan verifikasi akun via email atau OTP.

### 4.2 Pendaftaran dan Formulir
- Calon mahasiswa harus dapat mengisi data diri lengkap.
- Sistem harus menyimpan data orang tua/wali.
- Sistem harus mendukung pilihan program studi dan jalur masuk.
- Sistem harus memungkinkan validasi data sebelum submit.

### 4.3 Unggah Dokumen
- Calon mahasiswa harus dapat mengunggah KTP, KK, Ijazah/SKL, dan Pas Foto.
- Sistem harus memvalidasi tipe file, ukuran maksimum, dan ekstensi.
- Admin harus dapat menandai dokumen sebagai "Disetujui" atau "Ditolak".
- Admin harus memberikan alasan penolakan jika dokumen tidak valid.

### 4.4 Pembayaran
- Sistem harus menghasilkan informasi pembayaran virtual account (VA).
- Sistem harus menandai status pembayaran otomatis setelah verifikasi dari gateway.
- Sistem harus menampilkan riwayat pembayaran di dashboard pendaftar.

### 4.5 Pengumuman dan Seleksi
- Sistem harus menampilkan status kelulusan calon mahasiswa.
- Sistem harus memungkinkan admin mengunggah hasil seleksi secara massal.
- Sistem harus menyediakan fitur cetak kartu ujian dan pengumuman.

### 4.6 Modul Admin
- Admin dapat melihat statistik pendaftaran dan pembayaran.
- Admin dapat melakukan CRUD data pendaftar.
- Admin dapat mengatur jalur, prodi, dan kuota.
- Admin dapat mengelola pengguna admin dan hak akses.

## 5. Kebutuhan Non-Fungsional
- Sistem harus responsive di desktop dan mobile.
- Sistem harus menggunakan otentikasi yang aman.
- Data pribadi harus disimpan dengan enkripsi dan sesuai regulasi PDP.
- Sistem harus mampu menangani beban akses puncak saat pengumuman.
- Sistem harus memiliki dokumentasi API dan manual pengguna.

## 6. Asumsi dan Batasan
- Platform akan disediakan dalam bahasa Indonesia.
- Integrasi payment gateway akan menggunakan sandbox pada fase awal.
- Dokumen pengguna akan diunggah ke storage terpusat seperti AWS S3 atau MinIO.
- Sistem awal belum harus terintegrasi dengan sistem akademik kampus lain.

## 7. Istilah & Definisi
- Calon Mahasiswa: Pengguna yang mendaftar ke jalur PMB.
- Admin: Pengguna internal panitia PMB yang memverifikasi dan mengelola pendaftaran.
- Jalur Masuk: Route pendaftaran seperti reguler, beasiswa, undangan, atau mandiri.
- Virtual Account: Nomor rekening virtual untuk pembayaran pendaftaran.

## 8. Alur Utama Pengguna
1. Calon mahasiswa mendaftar dan membuat akun.
2. Calon mahasiswa login.
3. Calon mahasiswa mengisi formulir pendaftaran.
4. Calon mahasiswa mengunggah dokumen persyaratan.
5. Calon mahasiswa menyelesaikan pembayaran.
6. Admin memverifikasi dokumen dan pembayaran.
7. Admin mengumumkan hasil seleksi.
8. Calon mahasiswa melihat status kelulusan.

## 9. Dokumen Terkait
- `devplan.md`
- `phase1_ERD.md`
- `phase1_architecture.md`
