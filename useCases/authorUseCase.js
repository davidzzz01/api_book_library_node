const AuthorRepository = require('../repositories/authorRepository');

module.exports = {
  async listAuthors() {
    return await AuthorRepository.findAll();
  },

  async getAuthor(id) {
    return await AuthorRepository.findById(id);
  },

  async createAuthor(data) {
    return await AuthorRepository.create(data);
  },

  async updateAuthor(id, data) {
    return await AuthorRepository.update(id, data);
  },

  async deleteAuthor(id) {
    return await AuthorRepository.delete(id);
  }
};
