const AuthorUseCase = require('../useCases/authorUseCase');

module.exports = {
    async index(req, res) {
        const authors = await AuthorUseCase.listAuthors();
        return res.json(authors);
    },

    async show(req, res) {
        const author = await AuthorUseCase.getAuthor(req.params.id);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        return res.json(author);
    },

    async store(req, res) {
        const author = await AuthorUseCase.createAuthor(req.body);
        return res.status(201).json(author);
    },

    async update(req, res) {
        const author = await AuthorUseCase.updateAuthor(req.params.id, req.body);
        if (!author) return res.status(404).json({ message: 'Author not found' });
        return res.json(author);
    },

    async destroy(req, res) {
        const deleted = await AuthorUseCase.deleteAuthor(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Author not found' });
        return res.status(204).send();
    }
};
