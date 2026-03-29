const BookUseCase = require('../useCases/bookUseCase');

module.exports = {
    async index(req, res) {
        const category = req.query.category;
        let books;

        if (category) {
            books = await BookUseCase.listBooksByCategory(category);
        } else {
            books = await BookUseCase.listBooks();
        }

        return res.json(books);
    },

    async show(req, res) {
        const book = await BookUseCase.getBook(req.params.id);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        return res.json(book);
    },

    async store(req, res) {
        const book = await BookUseCase.createBook(req.body);
        return res.status(201).json(book);
    },

    async update(req, res) {
        const book = await BookUseCase.updateBook(req.params.id, req.body);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        return res.json(book);
    },

    async destroy(req, res) {
        const deleted = await BookUseCase.deleteBook(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Book not found' });
        return res.status(204).send();
    }
};
