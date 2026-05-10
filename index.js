const express = require('express');
const cors = require('cors');
const pool = require('./db');

// Rutas
const authRoutes = require('./routes/auth');
const usuariosRoutes = require('./routes/usuarios');

const app = express();

//  PRIMERO middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  DESPUÉS rutas
app.use('/auth', authRoutes);
app.use('/usuarios', usuariosRoutes);

// Ruta base
app.get('/', (req, res) => {
    res.send(' Servidor QuickStore funcionando');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});