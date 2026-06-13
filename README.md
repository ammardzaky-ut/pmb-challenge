# PMB Challenge

Proyek ini adalah implementasi awal Sistem Informasi Penerimaan Mahasiswa Baru (PMB).

## Struktur Proyek
- `backend/` — API server Express + SQLite
- `frontend/` — React + Vite + Tailwind UI

## Cara Menjalankan
1. Install dependensi semua paket:
   ```bash
   npm install --workspaces
   ```
2. Jalankan backend dan frontend secara terpisah:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

Atau jalankan keduanya sekaligus:
```bash
npm run dev
```

## Endpoint Backend
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/pendaftaran`
- `POST /api/pendaftaran`

## Catatan
Ini adalah scaffold awal aplikasi berdasarkan dokumen `devplan.md`.
