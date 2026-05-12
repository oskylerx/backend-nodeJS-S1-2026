import express from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes.js';
import usuariosRoutes from './modules/usuarios/usuarios.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { pool } from './database/pool.js';
import permisosRoutes from './modules/permisos/permisos.routes.js';
import bitacoraRoutes from './modules/bitacora/bitacora.routes.js';
import proveedoresRoutes from './modules/proveedores/proveedores.routes.js';
import clientesRoutes from './modules/clientes/clientes.routes.js';
import almacenesRoutes from './modules/almacenes/almacenes.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'Backend funcionando correctamente'
  });
});

app.get('/api/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: '¡Conexión exitosa entre Frontend y Backend en Render!',
    timestamp: new Date()
  });
});

app.get('/api/test-db', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT NOW() AS fecha');
    res.status(200).json({
      ok: true,
      data: rows[0]
    });
  } catch (error) {
    next(error);
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/permisos', permisosRoutes);
app.use('/api/bitacora', bitacoraRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/almacenes', almacenesRoutes);

app.use(errorMiddleware);

export default app;