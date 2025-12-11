const Equipo_juegoModel = require('../models/equipo_juegoModel');

const Equipo_juegoService = {
    getAllEquipo_juego: async () => {
        return await Equipo_juegoModel.getAllEquipo_juego();
    },

    createEquipo_juego: async (equipo_juegoData) => {

        if (!equipo_juegoData.id || !equipo_juegoData.nombre || !equipo_juegoData.horas || !equipo_juegoData.nivel || !equipo_juegoData.juego || !equipo_juegoData.juego_id) {
            throw new Error('Todos los campos son obligatorios');
        }

        return await Equipo_juegoModel.createEquipo_juego(equipo_juegoData);
    },

    updateEquipo_juego: async (id, equipo_juegoData) => {
        return await Equipo_juegoModel.updateEquipo_juego(id, equipo_juegoData);
    },

    deleteEquipo_juego: async (id) => {
        return await Equipo_juegoModel.deleteEquipo_juego(id);
    }
};

module.exports = Equipo_juegoService;
