const pool = require('../db');
const express = require('express');
const router = express.Router();

router.post('/api/attendance/record', async (req, res) => {
  const { studentId, status, timestamp } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO attendance (student_id, status, timestamp) VALUES ($1, $2, $3) RETURNING *',
      [studentId, status, timestamp]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/api/attendance/student/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM attendance WHERE student_id = $1',
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
