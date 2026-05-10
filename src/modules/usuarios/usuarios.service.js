import {
  findAllUsuarios,
  findUsuarioByCodigo,
  findUsuarioByEmail,
  insertUsuario,
  updateUsuarioWithoutPassword,
  updateUsuarioWithPassword,
  deactivateUsuarioByCodigo
} from './usuarios.repository.js';

import {
  validateCreateUsuario,
  validateUpdateUsuario
} from './usuarios.validator.js';

import { hashPassword } from '../../shared/helpers/bcrypt.helper.js';

export const getUsuariosService = async () => {
  return await findAllUsuarios();
};

export const getUsuarioByCodigoService = async (codigo) => {
  const usuario = await findUsuarioByCodigo(codigo);

  if (!usuario) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  delete usuario.contrasena;
  return usuario;
};

export const createUsuarioService = async (payload) => {
  const errors = validateCreateUsuario(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const { codigo, contrasena, nombre, ci, rol, email, estado } = payload;

  const existingCodigo = await findUsuarioByCodigo(codigo);
  if (existingCodigo) {
    const error = new Error('Ya existe un usuario con ese código');
    error.status = 409;
    throw error;
  }

  const existingEmail = await findUsuarioByEmail(email);
  if (existingEmail) {
    const error = new Error('Ya existe un usuario con ese email');
    error.status = 409;
    throw error;
  }

  const hashedPassword = await hashPassword(contrasena);

  return await insertUsuario({
    codigo,
    contrasena: hashedPassword,
    nombre,
    ci,
    rol,
    email,
    estado: estado ?? true
  });
};

export const updateUsuarioService = async (codigo, payload) => {
  const errors = validateUpdateUsuario(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const usuarioActual = await findUsuarioByCodigo(codigo);

  if (!usuarioActual) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  const { nombre, ci, rol, email, estado, contrasena } = payload;

  const usuarioConEseEmail = await findUsuarioByEmail(email);
  if (usuarioConEseEmail && usuarioConEseEmail.codigo !== codigo) {
    const error = new Error('Ya existe otro usuario con ese email');
    error.status = 409;
    throw error;
  }

  if (contrasena && String(contrasena).trim() !== '') {
    const hashedPassword = await hashPassword(contrasena);

    return await updateUsuarioWithPassword({
      codigo,
      contrasena: hashedPassword,
      nombre,
      ci,
      rol,
      email,
      estado: estado ?? usuarioActual.estado
    });
  }

  return await updateUsuarioWithoutPassword({
    codigo,
    nombre,
    ci,
    rol,
    email,
    estado: estado ?? usuarioActual.estado
  });
};

export const deleteUsuarioService = async (codigo) => {
  const usuarioActual = await findUsuarioByCodigo(codigo);

  if (!usuarioActual) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  await deactivateUsuarioByCodigo(codigo);
};