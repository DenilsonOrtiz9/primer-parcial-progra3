const express = require('express');
const app = express();

app.use(express.json());

const controllerListaEnlazada = require('./src/controller/ControllerListaEnlazada');

app.get('/', (req, res) => {
    res.send('API de lista enlazada activa');
});

app.use('/list', controllerListaEnlazada);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
