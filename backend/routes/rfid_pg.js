const pool = require('../db');
const express = require('express');
const router = express.Router();

router.post('/api/rfid/event', async (req, res) => {
  const { studentId, eventType, lat, lng, timestamp } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO rfid_events (student_id, event_type, lat, lng, timestamp) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [studentId, eventType, lat, lng, timestamp]
    );
    // TODO: Notify parent via SMS/Push
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
