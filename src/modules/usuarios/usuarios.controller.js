import {
  getUsuariosService,
  getUsuarioByCodigoService,
  createUsuarioService,
  updateUsuarioService,
  deleteUsuarioService
} from './usuarios.service.js';
import { registrarBitacora } from '../../shared/helpers/bitacora.helper.js';

export const getUsuarios = async (req, res, next) => {
  try {
    const usuarios = await getUsuariosService();

    return res.json({
      success: true,
      usuarios
    });
  } catch (error) {
    next(error);
  }
};

export const getUsuarioByCodigo = async (req, res, next) => {
  try {
    const usuario = await getUsuarioByCodigoService(req.params.codigo);

    return res.json({
      success: true,
      usuario
    });
  } catch (error) {
    next(error);
  }
};

export const createUsuario = async (req, res, next) => {
  try {
    const usuario = await createUsuarioService(req.body);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'usuarios',
      accion: 'CREAR',
      descripcion: `Creó el usuario ${usuario.codigo}`,
      ip: req.ip
    });

    return res.status(201).json({
      success: true,
      mensaje: 'Usuario creado correctamente',
      usuario
    });
  } catch (error) {
    next(error);
  }
};

export const updateUsuario = async (req, res, next) => {
  try {
    const usuario = await updateUsuarioService(req.params.codigo, req.body);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'usuarios',
      accion: 'EDITAR',
      descripcion: `Editó el usuario ${req.params.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Usuario actualizado correctamente',
      usuario
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUsuario = async (req, res, next) => {
  try {
    await deleteUsuarioService(req.params.codigo);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'usuarios',
      accion: 'ELIMINAR',
      descripcion: `Desactivó el usuario ${req.params.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Usuario eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};