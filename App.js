const express = require('express');
const app = express();
const sequelize = require('./config/db');
const bookRoutes = require('./routes/BookRoutes');

app.use(express.json());
app.use('/api', bookRoutes);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/api/books');
  });
});
