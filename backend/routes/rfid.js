const RFIDEvent = require('../models/RFIDEvent');
const User = require('../models/User');

module.exports = (app, io) => {
  app.post('/api/rfid/event', async (req, res) => {
    const { studentId, eventType, timestamp } = req.body;
    try {
      const event = await RFIDEvent.create({ studentId, eventType, timestamp });
      // Notify parent (simulate)
      const student = await User.findById(studentId);
      if (student && student.parentContact) {
        // Here, integrate SMS/push/email
        io.emit('rfid-event', { studentId, eventType, timestamp });
      }
      res.status(201).json(event);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};
