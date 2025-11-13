const express = require('express');
const app = express();
const avesRouter = require('./router/avesRoute');
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());
app.use('/api', avesRouter);

app .listen(3000, () => {
    console.log('Servidor corriendo en el puerto 3000');
});