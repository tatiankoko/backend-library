const express = require('express');
require('dotenv').config();
const userRouter = require('./routes/users');
const bookRouter = require('./routes/books');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

const {
    PORT = 3005,
    MONGODB_URI= "mongodb://localhost:27017/library_mongodb"
} = process.env;

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Успешное подключение к MongoDB'))
    .catch((error) => {
        console.error('Ошибка подключения: ', error);
        process.exit(1);
    });

app.use((request, response, next) => {
    console.log(`${request.method} ${request.originalUrl}`);
    next();
});

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Library API is running',
        docs: 'https://github.com/tatiankoko/backend-library#readme'
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.use(userRouter);
app.use(bookRouter);

app.use((request, response) => {
    response.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, ()=> console.log(`Server started on port ${PORT}`));