import { Router } from 'express';
import {
  getBitacora,
  getBitacoraByUsuario,
  getBitacoraByModulo,
  exportBitacora
} from './bitacora.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { permissionMiddleware } from '../../middlewares/permission.middleware.js';

const router = Router();

router.get(
  '/',
  authMiddleware,
  permissionMiddleware('bitacora.ver'),
  getBitacora
);

router.post(
  '/export',
  authMiddleware,
  permissionMiddleware('bitacora.ver'),
  exportBitacora
);

router.get(
  '/usuario/:codigo',
  authMiddleware,
  permissionMiddleware('bitacora.ver'),
  getBitacoraByUsuario
);

router.get(
  '/modulo/:modulo',
  authMiddleware,
  permissionMiddleware('bitacora.ver'),
  getBitacoraByModulo
);

export default router;