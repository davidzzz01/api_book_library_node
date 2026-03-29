const Author = require('../models/author');

module.exports = {
  async findAll() {
    return await Author.findAll();
  },

  async findById(id) {
    return await Author.findByPk(id);
  },

  async create(data) {
    return await Author.create(data);
  },

  async update(id, data) {
    const author = await Author.findByPk(id);
    if (!author) return null;
    return await author.update(data);
  },

  async delete(id) {
    const author = await Author.findByPk(id);
    if (!author) return null;
    await author.destroy();
    return true;
  }
};
