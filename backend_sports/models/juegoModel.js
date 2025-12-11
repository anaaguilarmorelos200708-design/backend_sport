const pool = require('../config/db');
const juegoModel = {
        getAlljuego: async () => {
        try {
            const [rows] = await pool.query('SELECT * FROM juego');
            return rows;
        } catch (error) {
            throw error;
        }
    },
    
    createJuego: async (juegoData) => {
    try {
        const { nombre, clasificacion_ESRB, estudio_dev, plataformas_disponibles, numero_jugadores, tipo, existencias_inventario, plataforma_id} = juegoData;
        const [result] = await pool.query(
            `INSERT INTO juego ( nombre, clasificacion_ESRB, estudio_dev, plataformas_disponibles, numero_jugadores, tipo, existencias_inventario, plataforma_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [ nombre, clasificacion_ESRB, estudio_dev, plataformas_disponibles, numero_jugadores, tipo, existencias_inventario, plataforma_id]
        );
        return { id: result.insertId, ...juegoData };
    } catch (error) {
        throw error;
    }
},

updateJuego: async (id, juegoData) => {
    try {
        const { nombre, clasificacion_ESRB, estudio_dev, plataformas_disponibles, numero_jugadores, tipo, existencias_inventario, plataforma_id } = juegoData;

        const [result] = await pool.query(
            'UPDATE juego SET nombre = ?, clasificacion_ESRB = ?, estudio_dev = ?, plataformas_disponibles = ?, numero_jugadores = ?, tipo = ?, existencias_inventario = ?, plataforma_id = ? WHERE id = ?',
            [nombre, clasificacion_ESRB, estudio_dev, plataformas_disponibles, numero_jugadores, tipo, existencias_inventario, plataforma_id, id]
        );

        return result.affectedRows > 0;
    } catch (error) {
        throw error;
    }
},

    deleteJuego: async (id) => {
        try {
            const [result] = await pool.query('DELETE FROM juego WHERE id = ?', [id]);
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = juegoModel;
