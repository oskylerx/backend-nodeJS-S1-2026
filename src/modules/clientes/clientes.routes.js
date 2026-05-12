import { Router } from 'express';
import {
  getClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente,
  searchClientes
} from './clientes.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

// Todas las rutas de clientes requieren autenticación
router.use(authMiddleware);

router.get(
  '/',
  permissionMiddleware('cliente.ver'),
  getClientes
);

router.get(
  '/buscar',
  permissionMiddleware('cliente.ver'),
  searchClientes
);

router.get(
  '/:id',
  permissionMiddleware('cliente.ver'),
  getClienteById
);

router.post(
  '/',
  permissionMiddleware('cliente.crear'),
  createCliente
);

router.put(
  '/:id',
  permissionMiddleware('cliente.editar'),
  updateCliente
);

router.delete(
  '/:id',
  permissionMiddleware('cliente.eliminar'),
  deleteCliente
);

export default router;
