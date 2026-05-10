// db.js - Conexión a PostgreSQL (100% JavaScript)
const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'miniM',
    password: '1234',   //contraseña
    port: 5432,
});

// Prueba de conexión
pool.connect()
    .then(() => console.log(' Conectado a PostgreSQL - mini_market'))
    .catch(err => console.error(' Error de conexión:', err.message));

module.exports = pool;