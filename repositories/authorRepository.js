class AuthorRepository {
  constructor(AuthorModel) {
    this.Author = AuthorModel;
  }

  async findAll() {
    return await this.Author.findAll();
  }

  async findById(id) {
    return await this.Author.findByPk(id);
  }

  async create(data) {
    return await this.Author.create(data);
  }

  async update(id, data) {
    const author = await this.Author.findByPk(id);
    if (!author) return null;
    return await author.update(data);
  }

  async delete(id) {
    const author = await this.Author.findByPk(id);
    if (!author) return null;
    await author.destroy();
    return true;
  }
}

module.exports = AuthorRepository;
