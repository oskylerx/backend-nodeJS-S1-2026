import {
  getPermisosService,
  getPermisosByUsuarioService,
  assignPermisoToUsuarioService,
  removePermisoFromUsuarioService
} from './permisos.service.js';
import { registrarBitacora } from '../../shared/helpers/bitacora.helper.js';

export const getPermisos = async (req, res, next) => {
  try {
    const permisos = await getPermisosService();

    return res.json({
      success: true,
      permisos
    });
  } catch (error) {
    next(error);
  }
};

export const getPermisosByUsuario = async (req, res, next) => {
  try {
    const permisos = await getPermisosByUsuarioService(req.params.codigo);

    return res.json({
      success: true,
      codigo_usuario: req.params.codigo,
      permisos
    });
  } catch (error) {
    next(error);
  }
};

export const assignPermisoToUsuario = async (req, res, next) => {
  try {
    const result = await assignPermisoToUsuarioService(req.params.codigo, req.body);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'permisos',
      accion: 'ASIGNAR',
      descripcion: `Asignó el permiso ${req.body.id_permiso} al usuario ${req.params.codigo}`,
      ip: req.ip
    });

    return res.status(201).json({
      success: true,
      mensaje: 'Permiso asignado correctamente',
      asignacion: result
    });
  } catch (error) {
    next(error);
  }
};

export const removePermisoFromUsuario = async (req, res, next) => {
  try {
    await removePermisoFromUsuarioService(req.params.codigo, req.params.idPermiso);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'permisos',
      accion: 'QUITAR',
      descripcion: `Quitó el permiso ${req.params.idPermiso} al usuario ${req.params.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Permiso eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};