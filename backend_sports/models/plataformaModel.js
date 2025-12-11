const pool = require('../config/db');
const plataformaModel = {
        getAllPlataforma: async () => {
        try {
            const [rows] = await pool.query('SELECT * FROM plataforma');
            return rows;
        } catch (error) {
            throw error;
        }
    },
    
    createplataforma: async (plataformaData) => {
        try {
            const {nombre, marca} = plataformaData;
            const [result] = await pool.query(
                'INSERT INTO plataforma ( nombre, marca) VALUES (?, ?)',
                [nombre, marca]
            );
            return { id: result.insertId, ...plataformaData };
        } catch (error) {
            throw error;
        }
    },

    updatePlataforma: async (id, plataformaData) => {
        try {
            const { nombre, marca } = plataformaData;
            const [result] = await pool.query(
                'UPDATE plataforma SET nombre = ?, marca = ? WHERE id = ?',
                [nombre, marca, id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    },

    deletePlataforma: async (id) => {
        try {
            const [result] = await pool.query('DELETE FROM plataforma WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = plataformaModel;