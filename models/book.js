const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Book = sequelize.define('Book', {
  title: DataTypes.STRING,
  author: DataTypes.STRING,
  description: DataTypes.TEXT,
  year: DataTypes.INTEGER
});


const Category = require('./category');
Book.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = Book;
