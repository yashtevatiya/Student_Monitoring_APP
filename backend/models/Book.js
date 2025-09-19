const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
  barcode: String,
  title: String,
  author: String,
  status: String, // available, issued
});
module.exports = mongoose.model('Book', bookSchema);
