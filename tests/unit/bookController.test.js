const BookController = require('../../controllers/bookController');

describe('BookController Unit Tests', () => {
  let bookController;
  let mockBookUseCase;
  let mockReq;
  let mockRes;

  beforeEach(() => {
    mockBookUseCase = {
      listBooks: jest.fn(),
      listBooksByCategory: jest.fn(),
      getBook: jest.fn(),
      createBook: jest.fn(),
      updateBook: jest.fn(),
      deleteBook: jest.fn()
    };

    bookController = new BookController(mockBookUseCase);

    mockReq = {
      query: {},
      params: {},
      body: {}
    };

    mockRes = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis()
    };
  });

  it('should return paginated list of books', async () => {
    mockReq.query = { page: '1', limit: '10' };
    const mockBooks = { rows: [{ title: 'Book 1' }], count: 1 };
    mockBookUseCase.listBooks.mockResolvedValue(mockBooks);

    await bookController.index(mockReq, mockRes);

    expect(mockBookUseCase.listBooks).toHaveBeenCalledWith({ limit: 10, offset: 0 });
    expect(mockRes.json).toHaveBeenCalledWith({
      data: mockBooks.rows,
      total: 1,
      page: 1,
      totalPages: 1
    });
  });

  it('should get a single book', async () => {
    mockReq.params.id = '1';
    const mockBook = { id: 1, title: 'Book 1' };
    mockBookUseCase.getBook.mockResolvedValue(mockBook);

    await bookController.show(mockReq, mockRes);

    expect(mockBookUseCase.getBook).toHaveBeenCalledWith('1');
    expect(mockRes.json).toHaveBeenCalledWith(mockBook);
  });

  it('should return 404 if book not found', async () => {
    mockReq.params.id = '999';
    mockBookUseCase.getBook.mockResolvedValue(null);

    await bookController.show(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({ message: 'Book not found' });
  });

  it('should create a book', async () => {
    mockReq.body = { title: 'New Book', author: 'Author' };
    const createdBook = { id: 1, ...mockReq.body };
    mockBookUseCase.createBook.mockResolvedValue(createdBook);

    await bookController.store(mockReq, mockRes);

    expect(mockBookUseCase.createBook).toHaveBeenCalledWith(mockReq.body);
    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith(createdBook);
  });
});
