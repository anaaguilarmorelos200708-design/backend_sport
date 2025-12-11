const express = require('express');
const router = express.Router();
const JuegoService = require('../services/juegoService');

router.get('/', async (req, res) => {
    try {
        const Juego = await PlataformaService.getAllJuegos();
        res.json(Juego);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const nuevoJuego = await JuegoService.createJuego(req.body);
        res.status(201).json(nuevoJuego);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const actualizado = await JuegoService.updateUJuego(req.params.id, req.body);
        if (actualizado) {
            res.json({ message: 'Juego actualizado correctamente' });
        } else {
            res.status(404).json({ message: 'Juego no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const eliminado = await JuegoService.deleteJuego(req.params.id);
        if (eliminado) {
            res.json({ message: 'Juego eliminado correctamente' });
        } else {
            res.status(404).json({ message: 'Juego no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;