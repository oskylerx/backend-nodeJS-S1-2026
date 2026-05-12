import crypto from 'crypto';
import { findUserByCodigo, findUserByEmail, invalidateRecoveryCodesByUsuario, insertRecoveryCode, findLatestValidRecoveryCode, markRecoveryCodeAsUsed, updateUserPasswordByCodigo } from './auth.repository.js';
import { findPermisosByUsuario } from '../permisos/permisos.repository.js';
import { validateLogin, validateForgotPassword, validateResetPassword } from './auth.validator.js';
import { comparePassword, hashPassword } from '../../shared/helpers/bcrypt.helper.js';
import { generateToken } from '../../shared/helpers/jwt.helper.js';
import { sendRecoveryCodeEmail } from '../../shared/helpers/mail.helper.js';
import { env } from '../../config/env.js';

export const loginService = async (payload) => {
  const errors = validateLogin(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const { codigo, contrasena } = payload;

  const user = await findUserByCodigo(codigo);

  if (!user) {
    const error = new Error('Código de usuario o contraseña incorrectos');
    error.status = 401;
    throw error;
  }

  if (!user.estado) {
    const error = new Error('El usuario está inactivo');
    error.status = 403;
    throw error;
  }

  const passwordOk = await comparePassword(contrasena, user.contrasena);

  if (!passwordOk) {
    const error = new Error('Código de usuario o contraseña incorrectos');
    error.status = 401;
    throw error;
  }

  const token = generateToken({
    codigo: user.codigo,
    rol: user.rol,
    email: user.email
  });

  const permisosRaw = await findPermisosByUsuario(user.codigo);
  const permisos = permisosRaw.map(p => {
    const modulo = p.modulo.toLowerCase();
    const nombre = p.nombre.toLowerCase();
    // Si el nombre ya contiene un punto, lo usamos tal cual, si no, lo concatenamos
    // Si el nombre ya empieza por el nombre del módulo, lo usamos tal cual para evitar duplicados
    return nombre.includes('.') || nombre.startsWith(`${modulo}.`) ? nombre : `${modulo}.${nombre}`;
  });

  return {
    usuario: {
      codigo: user.codigo,
      nombre: user.nombre,
      rol: user.rol,
      estado: user.estado,
      email: user.email
    },
    token,
    permisos
  };
};

export const forgotPasswordService = async (payload) => {
  const errors = validateForgotPassword(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const { email } = payload;

  const user = await findUserByEmail(email);

  if (!user || !user.estado) {
    return {
      codigoUsuario: null,
      mensaje: 'Si el correo está registrado, se envió un código de recuperación'
    };
  }

  const codigoPlano = String(crypto.randomInt(100000, 1000000));
  const codigoHash = crypto.createHash('sha256').update(codigoPlano).digest('hex');

  const expiracion = new Date(Date.now() + env.recoveryCodeMinutes * 60 * 1000);

  await invalidateRecoveryCodesByUsuario(user.codigo);

  await insertRecoveryCode({
    codigoUsuario: user.codigo,
    codigoVerificacion: codigoHash,
    expiracion
  });

  await sendRecoveryCodeEmail({
    to: user.email,
    nombre: user.nombre,
    codigo: codigoPlano
  });

  return {
    codigoUsuario: user.codigo,
    mensaje: 'Si el correo está registrado, se envió un código de recuperación'
  };
};

export const resetPasswordService = async (payload) => {
  const errors = validateResetPassword(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const { email, codigo, nuevaContrasena } = payload;

  const user = await findUserByEmail(email);

  if (!user || !user.estado) {
    const error = new Error('Código o correo inválido');
    error.status = 400;
    throw error;
  }

  const recovery = await findLatestValidRecoveryCode(user.codigo);

  if (!recovery) {
    const error = new Error('No existe un código de recuperación válido');
    error.status = 400;
    throw error;
  }

  const ahora = new Date();
  const expira = new Date(recovery.expiracion);

  if (recovery.usado || expira < ahora) {
    const error = new Error('El código expiró o ya fue usado');
    error.status = 400;
    throw error;
  }

  const codigoHash = crypto.createHash('sha256').update(String(codigo)).digest('hex');

  if (codigoHash !== recovery.codigo_verificacion) {
    const error = new Error('Código o correo inválido');
    error.status = 400;
    throw error;
  }

  const nuevaHash = await hashPassword(nuevaContrasena);

  await updateUserPasswordByCodigo(user.codigo, nuevaHash);
  await markRecoveryCodeAsUsed(recovery.id);

  return {
    codigoUsuario: user.codigo,
    mensaje: 'Contraseña actualizada correctamente'
  };
};

export const logoutService = async () => {
  return {
    mensaje: 'Sesión cerrada correctamente'
  };
};