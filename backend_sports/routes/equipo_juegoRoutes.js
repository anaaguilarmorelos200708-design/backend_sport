const express = require('express');
const router = express.Router();
const Equipo_juegoService = require('../services/equipo_juegoService');

router.get('/', async (req, res) => {
    try {
        constEquipo_juego = await PlataformaService.getAllEquipo_juego();
        res.json(Equipo_juego);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const nuevoEquipo_juego = await Equipo_juegoService.createEquipo(req.body);
        res.status(201).json(nuevoEquipo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const actualizado = awaitEquipo_juegoService.updateUEquipo(req.params.id, req.body);
        if (actualizado) {
            res.json({ message: 'Equipo_juego actualizado correctamente' });
        } else {
            res.status(404).json({ message: 'Equipo_juego  no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const eliminado = await Equipo_juegoService.deleteEquipo_juego(req.params.id);
        if (eliminado) {
            res.json({ message: 'Equipo_juego eliminado correctamente' });
        } else {
            res.status(404).json({ message: 'Equipo_juego no encontrado' });
        }
    } catch (error) {nm 
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;