const BookRepository = require('../repositories/BookRepository');

module.exports = {
  async listBooks() {
    return await BookRepository.findAll();
  },

  async getBook(id) {
    return await BookRepository.findById(id);
  },

  async createBook(data) {
    return await BookRepository.create(data);
  },

  async updateBook(id, data) {
    return await BookRepository.update(id, data);
  },

  async deleteBook(id) {
    return await BookRepository.delete(id);
  },

  async listBooksByCategory(categoryName) {
    return await BookRepository.findByCategoryName(categoryName);
  }
};
