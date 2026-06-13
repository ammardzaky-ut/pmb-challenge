const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'pmb.db');

function initDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');

  db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'calon_mahasiswa',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS program_studi (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kode_prodi TEXT NOT NULL UNIQUE,
      nama_prodi TEXT NOT NULL,
      kuota INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS jalur_masuk (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama_jalur TEXT NOT NULL,
      deskripsi TEXT,
      status TEXT NOT NULL DEFAULT 'buka',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS pendaftaran (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      jalur_masuk_id INTEGER NOT NULL,
      program_studi_id INTEGER NOT NULL,
      status_pendaftaran TEXT NOT NULL DEFAULT 'draft',
      nilai_ujian REAL DEFAULT 0,
      catatan_admin TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id),
      FOREIGN KEY(jalur_masuk_id) REFERENCES jalur_masuk(id),
      FOREIGN KEY(program_studi_id) REFERENCES program_studi(id)
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS dokumen (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pendaftaran_id INTEGER NOT NULL,
      jenis_dokumen TEXT NOT NULL,
      nama_file TEXT NOT NULL,
      url_file TEXT NOT NULL,
      status_verifikasi TEXT NOT NULL DEFAULT 'pending',
      catatan_penolakan TEXT,
      uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(pendaftaran_id) REFERENCES pendaftaran(id)
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS pembayaran (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pendaftaran_id INTEGER NOT NULL,
      metode_pembayaran TEXT NOT NULL,
      virtual_account TEXT,
      jumlah REAL NOT NULL,
      status_pembayaran TEXT NOT NULL DEFAULT 'pending',
      tanggal_pembayaran TEXT,
      bukti_pembayaran_url TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(pendaftaran_id) REFERENCES pendaftaran(id)
    );
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS seleksi (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pendaftaran_id INTEGER NOT NULL,
      status_seleksi TEXT NOT NULL DEFAULT 'pending',
      tanggal_pengumuman TEXT,
      nilai_total REAL DEFAULT 0,
      catatan TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(pendaftaran_id) REFERENCES pendaftaran(id)
    );
  `).run();

  const countProgramStudi = db.prepare('SELECT COUNT(*) AS total FROM program_studi').get().total;
  if (countProgramStudi === 0) {
    const insertProdi = db.prepare('INSERT INTO program_studi (kode_prodi, nama_prodi, kuota) VALUES (?, ?, ?)');
    insertProdi.run('TI', 'Teknologi Informasi', 120);
    insertProdi.run('SI', 'Sistem Informasi', 100);
    insertProdi.run('TE', 'Teknik Elektro', 80);
  }

  const countJalur = db.prepare('SELECT COUNT(*) AS total FROM jalur_masuk').get().total;
  if (countJalur === 0) {
    const insertJalur = db.prepare('INSERT INTO jalur_masuk (nama_jalur, deskripsi, status) VALUES (?, ?, ?)');
    insertJalur.run('Reguler', 'Jalur reguler untuk calon mahasiswa umum.', 'buka');
    insertJalur.run('Beasiswa', 'Jalur beasiswa sesuai kriteria prestasi.', 'buka');
    insertJalur.run('Mandiri', 'Jalur mandiri dengan biaya khusus.', 'tutup');
  }

  db.close();
}

function getDb() {
  if (!fs.existsSync(dbPath)) {
    initDb();
  }
  return new Database(dbPath);
}

module.exports = { initDb, getDb };
