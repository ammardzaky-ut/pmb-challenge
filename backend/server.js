const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');
const pendaftaranRoutes = require('./routes/pendaftaran');
const { initDb } = require('./db');

const app = express();
const port = process.env.PORT || 4000;

initDb();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', environment: 'development' });
});

app.use('/api/auth', authRoutes);
app.use('/api/pendaftaran', pendaftaranRoutes);

app.listen(port, () => {
  console.log(`Backend server berjalan di http://localhost:${port}`);
});
