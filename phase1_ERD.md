# Fase 1: Entity Relationship Diagram (ERD)

## 1. Tujuan
Dokumen ini mendeskripsikan entitas utama dan hubungan antar entitas dalam sistem PMB.

## 2. Entitas Utama
- `User`
- `CalonMahasiswa`
- `ProgramStudi`
- `JalurMasuk`
- `Pendaftaran`
- `Dokumen`
- `Pembayaran`
- `Seleksi`
- `Admin`

## 3. Definisi Entitas
### User
- id
- nama
- email
- password_hash
- role (`calon_mahasiswa`, `admin`)
- status_verifikasi
- created_at
- updated_at

### CalonMahasiswa
- id
- user_id
- nisn
- tempat_lahir
- tanggal_lahir
- alamat
- nomor_hp
- data_orang_tua
- sekolah_asal
- created_at
- updated_at

### ProgramStudi
- id
- nama_prodi
- kode_prodi
- kuota
- keterangan
- created_at
- updated_at

### JalurMasuk
- id
- nama_jalur
- deskripsi
- status (`buka`, `tutup`)
- created_at
- updated_at

### Pendaftaran
- id
- calon_mahasiswa_id
- jalur_masuk_id
- program_studi_id
- status_pendaftaran (`draft`, `submitted`, `complete`, `rejected`, `accepted`)
- tanggal_daftar
- nilai_ujian
- catatan_admin
- created_at
- updated_at

### Dokumen
- id
- pendaftaran_id
- jenis_dokumen (`KTP`, `KK`, `IJAZAH`, `SKL`, `PAS_FOTO`)
- nama_file
- url_file
- status_verifikasi (`pending`, `approved`, `rejected`)
- catatan_penolakan
- uploaded_at
- verified_at

### Pembayaran
- id
- pendaftaran_id
- metode_pembayaran
- virtual_account
- jumlah
- status_pembayaran (`pending`, `paid`, `failed`)
- tanggal_pembayaran
- bukti_pembayaran_url
- created_at
- updated_at

### Seleksi
- id
- pendaftaran_id
- status_seleksi (`lulus`, `tidak_lulus`, `pending`)
- tanggal_pengumuman
- nilai_total
- catatan
- created_at
- updated_at

### Admin
- id
- user_id
- nama
- email
- role_admin
- created_at
- updated_at

## 4. Hubungan Antar Entitas
- `User` 1 - 1 `CalonMahasiswa`
- `User` 1 - N `Admin`
- `CalonMahasiswa` 1 - N `Pendaftaran`
- `ProgramStudi` 1 - N `Pendaftaran`
- `JalurMasuk` 1 - N `Pendaftaran`
- `Pendaftaran` 1 - N `Dokumen`
- `Pendaftaran` 1 - 1 `Pembayaran`
- `Pendaftaran` 1 - 1 `Seleksi`

## 5. Diagram ERD (Mermaid)
```mermaid
erDiagram
    USER ||--|| CALON_MAHASISWA : has
    USER ||--o{ ADMIN : manages
    CALON_MAHASISWA ||--o{ PENDAFTARAN : submits
    PROGRAM_STUDI ||--o{ PENDAFTARAN : offers
    JALUR_MASUK ||--o{ PENDAFTARAN : supports
    PENDAFTARAN ||--o{ DOKUMEN : contains
    PENDAFTARAN ||--|| PEMBAYARAN : requires
    PENDAFTARAN ||--|| SELEKSI : receives

    USER {
      int id
      string nama
      string email
      string password_hash
      string role
      boolean status_verifikasi
      datetime created_at
      datetime updated_at
    }
    CALON_MAHASISWA {
      int id
      int user_id
      string nisn
      string tempat_lahir
      date tanggal_lahir
      string alamat
      string nomor_hp
      string sekolah_asal
      text data_orang_tua
      datetime created_at
      datetime updated_at
    }
    PROGRAM_STUDI {
      int id
      string nama_prodi
      string kode_prodi
      int kuota
      text keterangan
      datetime created_at
      datetime updated_at
    }
    JALUR_MASUK {
      int id
      string nama_jalur
      text deskripsi
      string status
      datetime created_at
      datetime updated_at
    }
    PENDAFTARAN {
      int id
      int calon_mahasiswa_id
      int program_studi_id
      int jalur_masuk_id
      string status_pendaftaran
      date tanggal_daftar
      decimal nilai_ujian
      text catatan_admin
      datetime created_at
      datetime updated_at
    }
    DOKUMEN {
      int id
      int pendaftaran_id
      string jenis_dokumen
      string nama_file
      string url_file
      string status_verifikasi
      text catatan_penolakan
      datetime uploaded_at
      datetime verified_at
    }
    PEMBAYARAN {
      int id
      int pendaftaran_id
      string metode_pembayaran
      string virtual_account
      decimal jumlah
      string status_pembayaran
      date tanggal_pembayaran
      string bukti_pembayaran_url
      datetime created_at
      datetime updated_at
    }
    SELEKSI {
      int id
      int pendaftaran_id
      string status_seleksi
      date tanggal_pengumuman
      decimal nilai_total
      text catatan
      datetime created_at
      datetime updated_at
    }
```

## 6. Catatan
ERD di atas adalah kerangka awal. Perlu penyempurnaan setelah diskusi lebih lanjut dengan stakeholder untuk menyesuaikan aturan bisnis resmi.
