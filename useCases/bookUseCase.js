class BookUseCase {
  constructor(bookRepository) {
    this.bookRepository = bookRepository;
  }

  async listBooks(pagination) {
    return await this.bookRepository.findAllWithCategory(pagination);
  }

  async getBook(id) {
    return await this.bookRepository.findById(id);
  }

  async createBook(data) {
    return await this.bookRepository.create(data);
  }

  async updateBook(id, data) {
    return await this.bookRepository.update(id, data);
  }

  async deleteBook(id) {
    return await this.bookRepository.delete(id);
  }

  async listBooksByCategory(categoryName, pagination) {
    return await this.bookRepository.findByCategoryName(categoryName, pagination);
  }
}

module.exports = BookUseCase;
