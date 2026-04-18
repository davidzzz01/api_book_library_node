class BookController {
    constructor(bookUseCase) {
        this.bookUseCase = bookUseCase;
        this.index = this.index.bind(this);
        this.show = this.show.bind(this);
        this.store = this.store.bind(this);
        this.update = this.update.bind(this);
        this.destroy = this.destroy.bind(this);
    }

    async index(req, res) {
        const category = req.query.category;
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const offset = (page - 1) * limit;
        
        const pagination = { limit, offset };
        let books;

        if (category) {
            books = await this.bookUseCase.listBooksByCategory(category, pagination);
        } else {
            books = await this.bookUseCase.listBooks(pagination);
        }

        return res.json({
            data: books.rows,
            total: books.count,
            page,
            totalPages: Math.ceil(books.count / limit)
        });
    }

    async show(req, res) {
        const book = await this.bookUseCase.getBook(req.params.id);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        return res.json(book);
    }

    async store(req, res) {
        const book = await this.bookUseCase.createBook(req.body);
        return res.status(201).json(book);
    }

    async update(req, res) {
        const book = await this.bookUseCase.updateBook(req.params.id, req.body);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        return res.json(book);
    }

    async destroy(req, res) {
        const deleted = await this.bookUseCase.deleteBook(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Book not found' });
        return res.status(204).send();
    }
}

module.exports = BookController;
