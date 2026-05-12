import { Router } from 'express';
import {
  getAlmacenes,
  getAlmacenByCodigo,
  createAlmacen,
  updateAlmacen,
  deleteAlmacen,
  searchAlmacenes,
  toggleEstado
} from './almacenes.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

router.use(authMiddleware);

router.get(
  '/',
  permissionMiddleware('almacen.ver'),
  getAlmacenes
);

router.get(
  '/buscar',
  permissionMiddleware('almacen.ver'),
  searchAlmacenes
);

router.get(
  '/:codigo',
  permissionMiddleware('almacen.ver'),
  getAlmacenByCodigo
);

router.post(
  '/',
  permissionMiddleware('almacen.crear'),
  createAlmacen
);

router.put(
  '/:codigo',
  permissionMiddleware('almacen.editar'),
  updateAlmacen
);

router.patch(
  '/:codigo/estado',
  permissionMiddleware('almacen.editar'),
  toggleEstado
);

router.delete(
  '/:codigo',
  permissionMiddleware('almacen.eliminar'),
  deleteAlmacen
);

export default router;
