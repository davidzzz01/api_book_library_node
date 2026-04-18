const express = require('express');
const router = express.Router();

const { Book, Category } = require('../models');
const BookRepository = require('../repositories/bookRepository');
const BookUseCase = require('../useCases/bookUseCase');
const BookController = require('../controllers/bookController');
const validate = require('../middlewares/validate');
const { createBookSchema, updateBookSchema } = require('../schemas/bookSchema');

const bookRepository = new BookRepository(Book, Category);
const bookUseCase = new BookUseCase(bookRepository);
const bookController = new BookController(bookUseCase);

router.get('/books', bookController.index);
router.get('/books/:id', bookController.show);
router.post('/books', validate(createBookSchema), bookController.store);
router.put('/books/:id', validate(updateBookSchema), bookController.update);
router.delete('/books/:id', bookController.destroy);

module.exports = router;
