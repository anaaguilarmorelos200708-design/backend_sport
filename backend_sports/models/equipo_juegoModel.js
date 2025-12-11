const pool = require('../config/db');

const equipo_juegoModel = {

    getAllEquipo_juego: async () => {
        try {
            const [rows] = await pool.query('SELECT * FROM equipo_juego');
            return rows;
        } catch (error) {
            throw error;
        }
    },

    createEquipo_juego: async (data) => {
        try {
            const { nombre, horas, nivel, juego, juego_id } = data;

            const [result] = await pool.query(
                'INSERT INTO equipo_juego (nombre, horas, nivel, juego, juego_id) VALUES (?, ?, ?, ?, ?)',
                [nombre, horas, nivel, juego, juego_id]
            );

            return { id: result.insertId, ...data };

        } catch (error) {
            throw error;
        }
    },

    updateEquipo_juego: async (id, data) => {
        try {
            const { nombre, horas, nivel, juego, juego_id } = data;

            const [result] = await pool.query(
                'UPDATE equipo_juego SET nombre = ?, horas = ?, nivel = ?, juego = ?, juego_id = ? WHERE id = ?',
                [nombre, horas, nivel, juego, juego_id, id]
            );

            return result.affectedRows > 0;

        } catch (error) {
            throw error;
        }
    },

    deleteEquipo_juego: async (id) => {
        try {
            const [result] = await pool.query(
                'DELETE FROM equipo_juego WHERE id = ?',
                [id]
            );
            return result.affectedRows > 0;

        } catch (error) {
            throw error;
        }
    }
};

module.exports = equipo_juegoModel;
