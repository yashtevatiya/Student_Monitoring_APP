const Book = require('../models/Book');
const LibraryTransaction = require('../models/LibraryTransaction');

module.exports = (app) => {
  app.post('/api/library/scan', async (req, res) => {
    const { barcode } = req.body;
    const book = await Book.findOne({ barcode });
    res.json(book);
  });

  app.get('/api/library/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
  });
};
