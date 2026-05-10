import { loginService, forgotPasswordService, resetPasswordService, logoutService } from './auth.service.js';
import { registrarBitacora } from '../../shared/helpers/bitacora.helper.js';

export const login = async (req, res, next) => {
  try {
    const result = await loginService(req.body);

    await registrarBitacora({
      codigoUsuario: result.usuario.codigo,
      modulo: 'auth',
      accion: 'LOGIN',
      descripcion: `Inicio de sesión del usuario ${result.usuario.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Login exitoso',
      usuario: result.usuario,
      token: result.token,
      permisos: result.permisos
    });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const result = await forgotPasswordService(req.body);

    if (result.codigoUsuario) {
      await registrarBitacora({
        codigoUsuario: result.codigoUsuario,
        modulo: 'auth',
        accion: 'RECUPERAR_SOLICITUD',
        descripcion: `Solicitud de recuperación de contraseña para ${result.codigoUsuario}`,
        ip: req.ip
      });
    }

    return res.json({
      success: true,
      mensaje: result.mensaje
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const result = await resetPasswordService(req.body);

    await registrarBitacora({
      codigoUsuario: result.codigoUsuario,
      modulo: 'auth',
      accion: 'RECUPERAR_CAMBIO',
      descripcion: `Cambio de contraseña por recuperación para ${result.codigoUsuario}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: result.mensaje
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const result = await logoutService();

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'auth',
      accion: 'LOGOUT',
      descripcion: `Cierre de sesión del usuario ${req.user.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: result.mensaje
    });
  } catch (error) {
    next(error);
  }
};