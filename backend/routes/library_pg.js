const pool = require('../db');
const express = require('express');
const router = express.Router();

router.post('/api/library/scan', async (req, res) => {
  const { barcode } = req.body;
  try {
    const result = await pool.query(
      'SELECT * FROM books WHERE barcode = $1',
      [barcode]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/api/library/books', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
