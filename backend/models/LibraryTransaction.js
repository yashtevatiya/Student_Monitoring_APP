const mongoose = require('mongoose');
const libraryTransactionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
  issuedDate: Date,
  returnedDate: Date,
});
module.exports = mongoose.model('LibraryTransaction', libraryTransactionSchema);
