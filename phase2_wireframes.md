# Fase 2: Wireframes & User Flow

## 1. Tujuan
Dokumen ini mendefinisikan wireframe dan alur pengguna utama untuk halaman calon mahasiswa dan admin PMB.

## 2. Alur Pengguna Calon Mahasiswa
1. Landing Page → Informasi jalur, biaya, dan tombol "Daftar Sekarang".
2. Halaman Registrasi → Form input nama, email, password, dan konfirmasi.
3. Halaman Login → Email, password, dan link "Lupa Password".
4. Dashboard Pendaftar → Status pendaftaran, notifikasi, dan langkah selanjutnya.
5. Formulir Pendaftaran → Input data pribadi, data orang tua, dan pilihan program studi.
6. Unggah Dokumen → Upload dokumen dengan preview dan status verifikasi.
7. Pembayaran → Ringkasan biaya, informasi VA, dan status pembayaran.
8. Pengumuman → Hasil seleksi dan link unduh kartu ujian.

## 3. Alur Pengguna Admin
1. Halaman Login Admin → Autentikasi khusus admin.
2. Dashboard Admin → Statistik pendaftaran, pembayaran, dan dokumen.
3. Tabel Pendaftar → Filter berdasarkan program studi, jalur, dan status.
4. Detail Pendaftar → Ringkasan data, dokumen, dan status pembayaran.
5. Verifikasi Dokumen → Tombol approve/reject dan catatan penolakan.
6. Manajemen Jalur & Prodi → CRUD jalur masuk dan program studi.
7. Modul Seleksi → Upload massal hasil seleksi dan update status kelulusan.
8. Pelaporan → Export data ke Excel/PDF.

## 4. Wireframe Utama
### 4.1 Landing Page
- Header dengan logo, menu, dan CTA.
- Banner utama dengan informasi jalur masuk dan deadline.
- Seksi langkah pendaftaran.
- Daftar program studi dan jadwal.
- Footer dengan kontak dan bantuan.

### 4.2 Dashboard Pendaftar
- Ringkasan status pendaftaran dan pembayaran.
- Langkah-langkah progress pendaftaran.
- Notifikasi pengumuman dan dokumen.
- Tombol navigasi cepat ke form, dokumen, dan pembayaran.

### 4.3 Formulir Pendaftaran
- Form input data diri.
- Form input data orang tua/wali.
- Pilihan program studi dan jalur.
- Validasi langsung saat input.
- Tombol simpan draft dan submit.

### 4.4 Halaman Upload Dokumen
- Daftar jenis dokumen yang diperlukan.
- Area drag-and-drop / pilih file.
- Preview file dan status verifikasi.
- Catatan error jika file tidak valid.

### 4.5 Halaman Pembayaran
- Ringkasan biaya pendaftaran.
- Nomor Virtual Account.
- Instruksi pembayaran dan cek status otomatis.
- Tombol kirim bukti jika diperlukan.

### 4.6 Dashboard Admin
- Kartu metrik: total pendaftar, pembayaran, dokumen yang perlu verifikasi.
- Grafik ringkas untuk jalur dan prodi.
- Tabel pendaftar terbaru.

### 4.7 Detail Pendaftar Admin
- Informasi calon mahasiswa lengkap.
- Status pendaftaran, pembayaran, dokumen.
- Aksi approve/reject.
- Log aktivitas / catatan admin.

## 5. Catatan Desain
- Gunakan warna status jelas: hijau untuk sukses, kuning untuk menunggu, merah untuk error.
- Pastikan ada breadcrumb atau navigasi sekunder di admin.
- Sertakan progress stepper di dashboard pendaftar.
- Minimalisir halaman dengan menampilkan ringkasan penting pada satu tampilan.
