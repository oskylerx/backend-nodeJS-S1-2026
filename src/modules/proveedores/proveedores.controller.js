import {
  getProveedoresService,
  getProveedorByCodigoService,
  createProveedorService,
  updateProveedorService,
  deleteProveedorService
} from './proveedores.service.js';
import { registrarBitacora } from '../../shared/helpers/bitacora.helper.js';

export const getProveedores = async (req, res, next) => {
  try {
    const proveedores = await getProveedoresService();

    return res.json({
      success: true,
      proveedores
    });
  } catch (error) {
    next(error);
  }
};

export const getProveedorByCodigo = async (req, res, next) => {
  try {
    const proveedor = await getProveedorByCodigoService(req.params.codigo);

    return res.json({
      success: true,
      proveedor
    });
  } catch (error) {
    next(error);
  }
};

export const createProveedor = async (req, res, next) => {
  try {
    const proveedor = await createProveedorService(req.body);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'proveedores',
      accion: 'CREAR',
      descripcion: `Creó el proveedor ${proveedor.codigo}`,
      ip: req.ip
    });

    return res.status(201).json({
      success: true,
      mensaje: 'Proveedor creado correctamente',
      proveedor
    });
  } catch (error) {
    next(error);
  }
};

export const updateProveedor = async (req, res, next) => {
  try {
    const proveedor = await updateProveedorService(req.params.codigo, req.body);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'proveedores',
      accion: 'EDITAR',
      descripcion: `Editó el proveedor ${req.params.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Proveedor actualizado correctamente',
      proveedor
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProveedor = async (req, res, next) => {
  try {
    await deleteProveedorService(req.params.codigo);

    await registrarBitacora({
      codigoUsuario: req.user.codigo,
      modulo: 'proveedores',
      accion: 'ELIMINAR',
      descripcion: `Desactivó el proveedor ${req.params.codigo}`,
      ip: req.ip
    });

    return res.json({
      success: true,
      mensaje: 'Proveedor eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
};