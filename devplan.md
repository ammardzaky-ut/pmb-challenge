# Development Plan: Sistem Informasi Penerimaan Mahasiswa Baru (PMB)

**Versi:** 1.0.0
**Tanggal Diperbarui:** 13 Juni 2026
**Status Dokumen:** Draft

---

## 1. Ringkasan Proyek
Proyek ini bertujuan untuk membangun Sistem Informasi Penerimaan Mahasiswa Baru (PMB) yang terintegrasi, aman, dan ramah pengguna (user-friendly). Sistem ini akan memfasilitasi seluruh proses pendaftaran, mulai dari pembuatan akun, pengisian formulir, unggah dokumen persyaratan, pembayaran biaya pendaftaran, hingga pengumuman kelulusan.

## 2. Tujuan & Sasaran
* **Digitalisasi Pendaftaran:** Mengubah proses pendaftaran manual menjadi 100% online.
* **Efisiensi Administratif:** Mempermudah panitia dalam memverifikasi data dan dokumen calon mahasiswa.
* **Integrasi Pembayaran:** Menyediakan metode pembayaran yang terverifikasi otomatis (Payment Gateway).
* **Transparansi:** Memberikan informasi real-time mengenai status pendaftaran dan kelulusan kepada calon mahasiswa.

---

## 3. Tech Stack (Tumpukan Teknologi)

| Komponen | Teknologi Pilihan | Keterangan |
| :--- | :--- | :--- |
| **Frontend** | React.js / Next.js, Tailwind CSS | Responsif dan interaktif |
| **Backend** | Node.js (Express) / Laravel / Go | Tangguh dan scalable |
| **Database** | PostgreSQL / MySQL | Relasional database untuk integritas data |
| **Storage** | AWS S3 / MinIO | Penyimpanan aman untuk berkas unggahan |
| **Payment Gateway**| Midtrans / Xendit | Verifikasi pembayaran otomatis |
| **Infrastruktur** | Docker, AWS / DigitalOcean | Deployment containerized |

---

## 4. Modul & Fitur Utama

### 4.1. Modul Calon Mahasiswa (Frontend App)
* **Landing Page:** Informasi jalur masuk, jadwal, program studi, dan biaya.
* **Autentikasi:** Registrasi akun, Login, Reset Password, dan verifikasi OTP/Email.
* **Dashboard Pendaftar:** Tracking status pendaftaran.
* **Formulir Pendaftaran:** Data diri, data orang tua, riwayat pendidikan.
* **Manajemen Dokumen:** Unggah Ijazah/SKL, KTP, KK, Pas Foto (dengan validasi format dan ukuran).
* **Modul Pembayaran:** Generate Virtual Account (VA), konfirmasi pembayaran otomatis.
* **Cetak Kartu Ujian:** Download PDF kartu peserta setelah pembayaran dan verifikasi selesai.
* **Pengumuman Kelulusan:** Akses hasil seleksi.

### 4.2. Modul Admin / Panitia (Backoffice)
* **Dashboard Admin:** Statistik pendaftar harian, status pembayaran, dan rasio prodi.
* **Manajemen Pendaftar:** CRUD data pendaftar.
* **Verifikasi Dokumen:** Fitur untuk menyetujui (approve) atau menolak (reject) dokumen yang tidak valid dengan catatan.
* **Manajemen Jalur & Prodi:** Pengaturan kuota, penutupan/pembukaan jalur.
* **Modul Seleksi:** Import/Export nilai ujian, penentuan kelulusan massal.
* **Pelaporan (Reporting):** Export data ke Excel/PDF untuk pelaporan ke pimpinan.

---

## 5. Fase Pengembangan (Timeline)

**Estimasi Waktu Total:** 12 Minggu

### Fase 1: Perencanaan & Analisis Kebutuhan (Minggu 1-2)
* Pengumpulan data dari pihak akademik dan panitia PMB.
* Penyusunan System Requirement Specification (SRS).
* Pembuatan Entity Relationship Diagram (ERD) dan arsitektur sistem.

### Fase 2: UI/UX Design (Minggu 3-4)
* Pembuatan Wireframe dan Mockup (Figma/Adobe XD).
* Review desain dengan stakeholder.
* Finalisasi aset desain dan _design system_.

### Fase 3: Pengembangan Backend & Database (Minggu 4-7)
* Setup environment dan database.
* Pembuatan RESTful API (Autentikasi, CRUD data, Upload Dokumen).
* Integrasi Payment Gateway (Environment Sandbox).
* Unit testing pada endpoint API.

### Fase 4: Pengembangan Frontend (Minggu 6-9)
* Slicing UI/UX ke dalam kode Frontend.
* Integrasi Frontend dengan Backend API.
* Implementasi state management dan validasi form client-side.

### Fase 5: Testing & Quality Assurance (Minggu 10-11)
* System Integration Testing (SIT).
* User Acceptance Testing (UAT) bersama panitia PMB.
* Load testing (persiapan lonjakan traffic saat pengumuman).
* Bug fixing dan optimasi performa.

### Fase 6: Deployment & Maintenance (Minggu 12)
* Setup server production (CI/CD pipeline).
* Migrasi database dan launch sistem.
* Monitoring performa dan penanganan *hotfix* jika terjadi masalah.

---

## 6. Deliverables (Hasil Serah Terima)
1. Source Code Frontend & Backend (Repository GitHub/GitLab).
2. Skema Database & Data Dummy (sebelum production).
3. Dokumen API (Swagger/Postman Collection).
4. Buku Panduan Penggunaan Sistem (Manual Book) untuk Admin dan Calon Mahasiswa.
5. Akses kredensial server dan *third-party service*.

---

> **Catatan Tambahan:** Pastikan ada regulasi mengenai privasi data pendaftar yang mematuhi undang-undang Perlindungan Data Pribadi (PDP) yang berlaku.