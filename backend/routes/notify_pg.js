const pool = require('../db');
const express = require('express');
const router = express.Router();

router.post('/api/notify/bus-arrival', async (req, res) => {
  const { userId, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO notifications (user_id, message, type, timestamp) VALUES ($1, $2, $3, NOW())',
      [userId, message, 'bus-arrival']
    );
    // TODO: Integrate SMS/Push notification
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/notify/sos', async (req, res) => {
  const { userId, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO notifications (user_id, message, type, timestamp) VALUES ($1, $2, $3, NOW())',
      [userId, message, 'sos']
    );
    // TODO: Integrate SMS/Push notification
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
