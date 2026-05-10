import { Router } from 'express';
import {
  getProveedores,
  getProveedorByCodigo,
  createProveedor,
  updateProveedor,
  deleteProveedor
} from './proveedores.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authMiddleware,
  permissionMiddleware('proveedor.ver'),
  getProveedores
);

router.get(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('proveedor.ver'),
  getProveedorByCodigo
);

router.post(
  '/',
  authMiddleware,
  permissionMiddleware('proveedor.crear'),
  createProveedor
);

router.put(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('proveedor.editar'),
  updateProveedor
);

router.delete(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('proveedor.eliminar'),
  deleteProveedor
);

export default router;