const express = require('express');
const router = express.Router();

const { Author } = require('../models');
const AuthorRepository = require('../repositories/authorRepository');
const AuthorUseCase = require('../useCases/authorUseCase');
const AuthorController = require('../controllers/authorController');
const validate = require('../middlewares/validate');
const { createAuthorSchema, updateAuthorSchema } = require('../schemas/authorSchema');

const authorRepository = new AuthorRepository(Author);
const authorUseCase = new AuthorUseCase(authorRepository);
const authorController = new AuthorController(authorUseCase);

router.get('/authors', authorController.index);
router.get('/authors/:id', authorController.show);
router.post('/authors', validate(createAuthorSchema), authorController.store);
router.put('/authors/:id', validate(updateAuthorSchema), authorController.update);
router.delete('/authors/:id', authorController.destroy);

module.exports = router;
