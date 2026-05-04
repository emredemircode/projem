const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
app.use(cors());
app.use(express.json());

// Veritabanı
const db = new Database('./offers.db');
db.exec(`CREATE TABLE IF NOT EXISTS offers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// GET /offers
app.get('/offers', (req, res) => {
  const rows = db.prepare('SELECT * FROM offers ORDER BY created_at DESC').all();
  res.json(rows);
});

// POST /offers
app.post('/offers', (req, res) => {
  const { name, email, message } = req.body;
  const stmt = db.prepare('INSERT INTO offers (name, email, message) VALUES (?, ?, ?)');
  const info = stmt.run(name, email, message);
  res.json({ id: info.lastInsertRowid });
});

app.get('/', (req, res) => {
  res.send('VoidWalker API çalışıyor');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server ${PORT} portunda`));