class AuthorController {
    constructor(authorUseCase) {
        this.authorUseCase = authorUseCase;
        this.index = this.index.bind(this);
        this.show = this.show.bind(this);
        this.store = this.store.bind(this);
        this.update = this.update.bind(this);
        this.destroy = this.destroy.bind(this);
    }

    async index(req, res) {
        const authors = await this.authorUseCase.listAuthors();
        return res.json(authors);
    }

    async show(req, res) {
        const author = await this.authorUseCase.getAuthor(req.params.id);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        return res.json(author);
    }

    async store(req, res) {
        const author = await this.authorUseCase.createAuthor(req.body);
        return res.status(201).json(author);
    }

    async update(req, res) {
        const author = await this.authorUseCase.updateAuthor(req.params.id, req.body);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        return res.json(author);
    }

    async destroy(req, res) {
        const deleted = await this.authorUseCase.deleteAuthor(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Author not found' });
        return res.status(204).send();
    }
}

module.exports = AuthorController;
