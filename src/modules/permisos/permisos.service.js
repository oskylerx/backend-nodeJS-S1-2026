import {
  findAllPermisos,
  findUsuarioByCodigo,
  findPermisoById,
  findPermisosByUsuario,
  findUsuarioPermiso,
  insertUsuarioPermiso,
  deleteUsuarioPermiso
} from './permisos.repository.js';

import { validateAssignPermiso } from './permisos.validator.js';

export const getPermisosService = async () => {
  return await findAllPermisos();
};

export const getPermisosByUsuarioService = async (codigoUsuario) => {
  const usuario = await findUsuarioByCodigo(codigoUsuario);

  if (!usuario) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  return await findPermisosByUsuario(codigoUsuario);
};

export const assignPermisoToUsuarioService = async (codigoUsuario, payload) => {
  const errors = validateAssignPermiso(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const usuario = await findUsuarioByCodigo(codigoUsuario);

  if (!usuario) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  const idPermiso = Number(payload.id_permiso);

  const permiso = await findPermisoById(idPermiso);

  if (!permiso) {
    const error = new Error('Permiso no encontrado');
    error.status = 404;
    throw error;
  }

  const existing = await findUsuarioPermiso(codigoUsuario, idPermiso);

  if (existing) {
    const error = new Error('Ese permiso ya está asignado al usuario');
    error.status = 409;
    throw error;
  }

  return await insertUsuarioPermiso(codigoUsuario, idPermiso);
};

export const removePermisoFromUsuarioService = async (codigoUsuario, idPermiso) => {
  const usuario = await findUsuarioByCodigo(codigoUsuario);

  if (!usuario) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }

  const permiso = await findPermisoById(Number(idPermiso));

  if (!permiso) {
    const error = new Error('Permiso no encontrado');
    error.status = 404;
    throw error;
  }

  const existing = await findUsuarioPermiso(codigoUsuario, Number(idPermiso));

  if (!existing) {
    const error = new Error('Ese permiso no está asignado al usuario');
    error.status = 404;
    throw error;
  }

  await deleteUsuarioPermiso(codigoUsuario, Number(idPermiso));
};