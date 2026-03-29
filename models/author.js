const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Author = sequelize.define('Author', {
    name: { type: DataTypes.STRING, allowNull: false },
    bio: DataTypes.TEXT
});

module.exports = Author;
