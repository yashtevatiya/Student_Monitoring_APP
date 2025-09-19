const pool = require('../db');
const express = require('express');
const router = express.Router();

router.get('/api/dashboard/metrics', async (req, res) => {
  try {
    const attendanceCount = await pool.query('SELECT COUNT(*) FROM attendance');
    const libraryCount = await pool.query('SELECT COUNT(*) FROM library_transactions');
    res.json({
      attendanceCount: parseInt(attendanceCount.rows[0].count),
      libraryCount: parseInt(libraryCount.rows[0].count)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
