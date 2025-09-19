const Attendance = require('../models/Attendance');
const LibraryTransaction = require('../models/LibraryTransaction');

module.exports = (app) => {
  app.get('/api/dashboard/metrics', async (req, res) => {
    const attendanceCount = await Attendance.countDocuments();
    const libraryCount = await LibraryTransaction.countDocuments();
    res.json({ attendanceCount, libraryCount });
  });
};
