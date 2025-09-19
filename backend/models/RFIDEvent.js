const mongoose = require('mongoose');
const rfidEventSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  eventType: String, // bus-entry, bus-exit, class-entry
  timestamp: Date,
});
module.exports = mongoose.model('RFIDEvent', rfidEventSchema);
