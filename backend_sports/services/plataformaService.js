const PlataformaModel = require('../models/PlataformaModel');

const PlataformaService = {
    getAllPlataforma: async () => {
        return await PlataformaModel.getAllPlataforma();
    },

    createPlataforma: async (PlataformaData) => {
        
        if (!PlataformaData.id || !PlataformaData.nombre || !PlataformaData.marca) {
            throw new Error('Todos los campos son obligatorios');
        }

        return await PlataformaModel.createPlataforma(PlataformaData);
    },

    updatePlataforma: async (id, PlataformaData) => {
        return await PlataformaModel.updatePlataforma(id, PlataformaData);
    },

    deletePlataforma: async (id) => {
        return await PlataformaModel.deletePlataforma(id);
    }
};

module.exports = PlataformaService;