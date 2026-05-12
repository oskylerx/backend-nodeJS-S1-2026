import {
  getBitacoraService,
  getBitacoraByUsuarioService,
  getBitacoraByModuloService,
  exportBitacoraService
} from './bitacora.service.js';
import { findUserByCodigo } from '../auth/auth.repository.js';

export const getBitacora = async (req, res, next) => {
  try {
    const bitacora = await getBitacoraService();
    res.json({
      success: true,
      registros: bitacora
    });
  } catch (error) {
    next(error);
  }
};

export const getBitacoraByUsuario = async (req, res, next) => {
  try {
    const { codigo } = req.params;
    const bitacora = await getBitacoraByUsuarioService(codigo);
    res.json({
      success: true,
      registros: bitacora
    });
  } catch (error) {
    next(error);
  }
};

export const getBitacoraByModulo = async (req, res, next) => {
  try {
    const { modulo } = req.params;
    const bitacora = await getBitacoraByModuloService(modulo);
    res.json({
      success: true,
      registros: bitacora
    });
  } catch (error) {
    next(error);
  }
};

export const exportBitacora = async (req, res, next) => {
  try {
    const filters = req.body.filters || {};
    let toEmail = req.user.email; // Intento obtener del token

    // Fallback: Si no está en el token, lo buscamos en la base de datos
    if (!toEmail) {
      const user = await findUserByCodigo(req.user.codigo);
      toEmail = user?.email;
    }

    if (!toEmail) {
      const error = new Error('Tu usuario no tiene un correo electrónico configurado');
      error.status = 400;
      throw error;
    }

    const result = await exportBitacoraService(filters, toEmail);
    
    res.json({
      success: true,
      mensaje: result.mensaje
    });
  } catch (error) {
    next(error);
  }
};