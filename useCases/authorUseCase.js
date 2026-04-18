class AuthorUseCase {
  constructor(authorRepository) {
    this.authorRepository = authorRepository;
  }

  async listAuthors() {
    return await this.authorRepository.findAll();
  }

  async getAuthor(id) {
    return await this.authorRepository.findById(id);
  }

  async createAuthor(data) {
    return await this.authorRepository.create(data);
  }

  async updateAuthor(id, data) {
    return await this.authorRepository.update(id, data);
  }

  async deleteAuthor(id) {
    return await this.authorRepository.delete(id);
  }
}

module.exports = AuthorUseCase;
