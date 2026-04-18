const sequelize = require('../config/db');

const Category = require('./category');
const Book = require('./book');
const Author = require('./author');

Book.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
Category.hasMany(Book, { foreignKey: 'category_id', as: 'books' });

module.exports = {
  sequelize,
  Category,
  Book,
  Author
};
