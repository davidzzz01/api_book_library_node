const express = require('express');
const app = express();
const sequelize = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');

app.use(express.json());
app.use('/api', bookRoutes);
app.use('/api', authorRoutes);

sequelize.sync().then(() => {
    app.listen(process.env.PORT || 3000, () => {
        console.log(`Servidor rodando em http://localhost:${process.env.PORT || 3000}/api`);
    });
});

module.exports = app;
