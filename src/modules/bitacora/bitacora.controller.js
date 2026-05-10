import {
  getBitacoraService,
  getBitacoraByUsuarioService,
  getBitacoraByModuloService
} from './bitacora.service.js';

export const getBitacora = async (req, res, next) => {
  try {
    const registros = await getBitacoraService();

    return res.json({
      success: true,
      registros
    });
  } catch (error) {
    next(error);
  }
};

export const getBitacoraByUsuario = async (req, res, next) => {
  try {
    const registros = await getBitacoraByUsuarioService(req.params.codigo);

    return res.json({
      success: true,
      codigo_usuario: req.params.codigo,
      registros
    });
  } catch (error) {
    next(error);
  }
};

export const getBitacoraByModulo = async (req, res, next) => {
  try {
    const registros = await getBitacoraByModuloService(req.params.modulo);

    return res.json({
      success: true,
      modulo: req.params.modulo,
      registros
    });
  } catch (error) {
    next(error);
  }
};