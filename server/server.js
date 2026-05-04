const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Veritabanı
const db = new sqlite3.Database('./offers.db');
db.run(`CREATE TABLE IF NOT EXISTS offers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// GET /offers
app.get('/offers', (req, res) => {
  db.all('SELECT * FROM offers ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST /offers
app.post('/offers', (req, res) => {
  const { name, email, message } = req.body;
  db.run('INSERT INTO offers (name, email, message) VALUES (?, ?, ?)', [name, email, message], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// Ana sayfa
app.get('/', (req, res) => {
  res.send('VoidWalker API çalışıyor');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server ${PORT} portunda`));