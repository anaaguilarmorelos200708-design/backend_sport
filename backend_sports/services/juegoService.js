const JuegoModel = require('../models/juegoModel');

const JuegoService = {
    getAllJuego: async () => {
        return await JuegoModel.getAllJuego();
    },

    createJuego: async (juegoData) => {  
        
        if (!juegoData.nombre || !juegoData.clasificacion_ESRB || !juegoData.estudio_dev || !juegoData.plataformas_disponibles || !juegoData.numero_jugadores || !juegoData.tipo || !juegoData.existencias_inventario || !juegoData.plataforma_id) { 
            throw new Error('Todos los campos son obligatorios'); 
        }

        return await JuegoModel.createJuego(juegoData);
    },

    updateJuego: async (id, juegoData) => {
        return await JuegoModel.updateJuego(id, juegoData);
    },

    deleteJuego: async (id) => {
        return await JuegoModel.deleteJuego(id);
    }
};

module.exports = JuegoService;