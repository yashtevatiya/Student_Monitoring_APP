const pool = require('../db');
const express = require('express');
const router = express.Router();

router.post('/api/bus/location', async (req, res) => {
  const { busId, lat, lng, timestamp } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO bus_locations (bus_id, lat, lng, timestamp) VALUES ($1, $2, $3, $4) RETURNING *',
      [busId, lat, lng, timestamp]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/api/bus/live', async (req, res) => {
  const { busId } = req.query;
  try {
    const result = await pool.query(
      'SELECT * FROM bus_locations WHERE bus_id = $1 ORDER BY timestamp DESC LIMIT 1',
      [busId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
