const BusLocation = require('../models/BusLocation');

module.exports = (app, io) => {
  app.post('/api/bus/location', async (req, res) => {
    const { busId, lat, lng, timestamp } = req.body;
    try {
      const location = await BusLocation.create({ busId, lat, lng, timestamp });
      io.emit('bus-location', { busId, lat, lng, timestamp });
      res.status(201).json(location);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/bus/live', async (req, res) => {
    const { busId } = req.query;
    const location = await BusLocation.findOne({ busId }).sort({ timestamp: -1 });
    res.json(location);
  });
};
