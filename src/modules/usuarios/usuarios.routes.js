import { Router } from 'express';
import {
  getUsuarios,
  getUsuarioByCodigo,
  createUsuario,
  updateUsuario,
  deleteUsuario
} from './usuarios.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authMiddleware,
  permissionMiddleware('usuario.ver'),
  getUsuarios
);

router.get(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('usuario.ver'),
  getUsuarioByCodigo
);

router.post(
  '/',
  authMiddleware,
  permissionMiddleware('usuario.crear'),
  createUsuario
);

router.put(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('usuario.editar'),
  updateUsuario
);

router.delete(
  '/:codigo',
  authMiddleware,
  permissionMiddleware('usuario.eliminar'),
  deleteUsuario
);

export default router;