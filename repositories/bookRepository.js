const Book = require('../models/book');
const Category = require('../models/category');

module.exports = {
    async findAll() {
        return await Book.findAll();
    },

    async findById(id) {
        return await Book.findByPk(id);
    },

    async create(data) {
        return await Book.create(data);
    },

    async update(id, data) {
        const book = await Book.findByPk(id);
        if (!book) return null;
        return await book.update(data);
    },

    async delete(id) {
        const book = await Book.findByPk(id);
        if (!book) return null;
        await book.destroy();
        return true;
    },

    async findAllWithCategory() {
        return await Book.findAll({
            include: {
                model: Category,
                attributes: ['id', 'name']
            }
        });
    }
};
