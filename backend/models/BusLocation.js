const mongoose = require('mongoose');
const busLocationSchema = new mongoose.Schema({
  busId: String,
  lat: Number,
  lng: Number,
  timestamp: Date,
});
module.exports = mongoose.model('BusLocation', busLocationSchema);
