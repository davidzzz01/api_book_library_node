class BookRepository {
    constructor(BookModel, CategoryModel) {
        this.Book = BookModel;
        this.Category = CategoryModel;
    }

    async findAll({ limit = 10, offset = 0 } = {}) {
        return await this.Book.findAndCountAll({ limit, offset });
    }

    async findById(id) {
        return await this.Book.findByPk(id, {
            include: { model: this.Category, as: 'category', attributes: ['id', 'name'] }
        });
    }

    async create(data) {
        return await this.Book.create(data);
    }

    async update(id, data) {
        const book = await this.Book.findByPk(id);
        if (!book) return null;
        return await book.update(data);
    }

    async delete(id) {
        const book = await this.Book.findByPk(id);
        if (!book) return null;
        await book.destroy();
        return true;
    }

    async findAllWithCategory({ limit = 10, offset = 0 } = {}) {
        return await this.Book.findAndCountAll({
            include: {
                model: this.Category,
                as: 'category',
                attributes: ['id', 'name']
            },
            limit,
            offset
        });
    }

    async findByCategoryName(categoryName, { limit = 10, offset = 0 } = {}) {
        return await this.Book.findAndCountAll({
            include: {
                model: this.Category,
                as: 'category',
                attributes: ['id', 'name'],
                where: { name: categoryName }
            },
            limit,
            offset
        });
    }
}

module.exports = BookRepository;
