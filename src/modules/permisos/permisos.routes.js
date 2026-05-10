import { Router } from 'express';
import {
  getPermisos,
  getPermisosByUsuario,
  assignPermisoToUsuario,
  removePermisoFromUsuario
} from './permisos.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authMiddleware,
  permissionMiddleware('permiso.ver'),
  getPermisos
);

router.get(
  '/usuario/:codigo',
  authMiddleware,
  permissionMiddleware('permiso.ver'),
  getPermisosByUsuario
);

router.post(
  '/usuario/:codigo',
  authMiddleware,
  permissionMiddleware('permiso.asignar'),
  assignPermisoToUsuario
);

router.delete(
  '/usuario/:codigo/:idPermiso',
  authMiddleware,
  permissionMiddleware('permiso.eliminar'),
  removePermisoFromUsuario
);

export default router;