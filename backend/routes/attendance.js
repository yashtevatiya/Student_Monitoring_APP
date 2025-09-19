const Attendance = require('../models/Attendance');

module.exports = (app) => {
  app.post('/api/attendance/record', async (req, res) => {
    const { studentId, status, timestamp } = req.body;
    try {
      const attendance = await Attendance.create({ studentId, status, timestamp });
      res.status(201).json(attendance);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/attendance/student/:id', async (req, res) => {
    const { id } = req.params;
    const records = await Attendance.find({ studentId: id });
    res.json(records);
  });
};
