const express = require('express');
const router = express.Router();
const service = require('../service/ServicioListaEnlazada');

router.post('/add', (req, res) => {
    const { value } = req.body;

    if (value === undefined || value === null) {
        return res.status(400).json({ error: 'El campo value es requerido' });
    }

    const newItem = service.add(value);

    res.status(201).json({
        message: "Elemento agregado a la lista",
        item: { id: newItem.id, value: newItem.value }
    });
});

router.get('/', (req, res) => {
    const list = service.getAll();

    res.json(list);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'ID invalido' });
    }

    const item = service.getById(id);

    if (!item) {
        return res.status(404).json({ error: 'Elemento no encontrado' });
    }

    res.json(item);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'ID invalido' });
    }

    const removed = service.removeById(id);

    if (!removed) {
        return res.status(404).json({ error: 'Elemento no encontrado' });
    }

    res.json({ message: 'Elemento eliminado', id });
});

module.exports = router;
