const express = require('express');
const { getDb } = require('../db');

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const db = getDb();
    const pendaftaran = db.prepare(`
      SELECT p.id, u.name AS calon_nama, u.email, ps.nama_prodi, jm.nama_jalur,
             p.status_pendaftaran, p.nilai_ujian, p.catatan_admin, p.created_at
      FROM pendaftaran p
      JOIN users u ON p.user_id = u.id
      JOIN program_studi ps ON p.program_studi_id = ps.id
      JOIN jalur_masuk jm ON p.jalur_masuk_id = jm.id
      ORDER BY p.created_at DESC
    `).all();
    db.close();
    res.json({ data: pendaftaran });
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data pendaftaran.' });
  }
});

router.post('/', (req, res) => {
  const { user_id, program_studi_id, jalur_masuk_id, status_pendaftaran, nilai_ujian } = req.body;
  if (!user_id || !program_studi_id || !jalur_masuk_id) {
    return res.status(400).json({ error: 'user_id, program_studi_id, dan jalur_masuk_id wajib diisi.' });
  }

  try {
    const db = getDb();
    const result = db.prepare(`
      INSERT INTO pendaftaran (user_id, program_studi_id, jalur_masuk_id, status_pendaftaran, nilai_ujian)
      VALUES (?, ?, ?, ?, ?)
    `).run(user_id, program_studi_id, jalur_masuk_id, status_pendaftaran || 'submitted', nilai_ujian || 0);
    db.close();
    res.status(201).json({ id: result.lastInsertRowid, message: 'Pendaftaran berhasil dibuat.' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menyimpan pendaftaran.' });
  }
});

module.exports = router;
