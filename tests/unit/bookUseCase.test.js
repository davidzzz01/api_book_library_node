const BookUseCase = require('../../useCases/bookUseCase');

describe('BookUseCase', () => {
  let bookUseCase;
  let mockBookRepository;

  beforeEach(() => {
    mockBookRepository = {
      findAllWithCategory: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByCategoryName: jest.fn(),
    };
    bookUseCase = new BookUseCase(mockBookRepository);
  });

  it('should list books with pagination', async () => {
    const mockBooks = { rows: [{ title: 'Book 1' }], count: 1 };
    mockBookRepository.findAllWithCategory.mockResolvedValue(mockBooks);

    const result = await bookUseCase.listBooks({ limit: 10, offset: 0 });

    expect(mockBookRepository.findAllWithCategory).toHaveBeenCalledWith({ limit: 10, offset: 0 });
    expect(result).toEqual(mockBooks);
  });

  it('should create a book', async () => {
    const newBook = { title: 'New Book', author: 'Author' };
    mockBookRepository.create.mockResolvedValue({ id: 1, ...newBook });

    const result = await bookUseCase.createBook(newBook);

    expect(mockBookRepository.create).toHaveBeenCalledWith(newBook);
    expect(result).toHaveProperty('id', 1);
  });
});
