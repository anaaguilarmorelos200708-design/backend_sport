const express = require('express');
const router = express.Router();
const PlatafomaService = require('../services/plataformaService');

router.get('/', async (req, res) => {
    try {
        const Plataforma = await PlataformaService.getAllPlataforma();
        res.json(Plataforma);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const nuevoPlataforma = await PlataformaService.createPlataforma(req.body);
        res.status(201).json(nuevoPlataforma);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const actualizado = await PlataformaService.updateUPlataforma(req.params.id, req.body);
        if (actualizado) {
            res.json({ message: 'Plataforma actualizado correctamente' });
        } else {
            res.status(404).json({ message: 'Plataforma no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const eliminado = await PlataformaService.deletePlataforma(req.params.id);
        if (eliminado) {
            res.json({ message: 'Plataforma eliminado correctamente' });
        } else {
            res.status(404).json({ message: 'Plataforma no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;