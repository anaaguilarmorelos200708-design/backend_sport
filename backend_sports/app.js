const express = require('express');
const cors = require('cors');
require('dotenv').config();

const plataformaRoutes = require('./src/routes/plataformaRoutes');
const juegoRoutes = require('./src/routes/juegoRoutes');
const equipo_juegoRoutes = require('./src/routes/equipo_juegoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

app.use('/api/plataforma', plataformaRoutes);
app.use('/api/juego', juegoRoutes);
app.use('/api/equipo_juego', equipo_juegoRoutes);

app.get('/', (req, res) => {
    res.send('API funcionando correctamente con plataforma, juego y equipo_juego');
});

app.use((req, res, next) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
