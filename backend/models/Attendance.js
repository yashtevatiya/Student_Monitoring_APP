const mongoose = require('mongoose');
const attendanceSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: String, // present, absent
  timestamp: Date,
});
module.exports = mongoose.model('Attendance', attendanceSchema);
