import {
  findAllAlmacenes,
  findAlmacenByCodigo,
  insertAlmacen,
  updateAlmacen,
  deleteAlmacen,
  searchAlmacenes
} from './almacenes.repository.js';
import { insertBitacora } from '../bitacora/bitacora.repository.js';

export const getAlmacenesService = async () => {
  return await findAllAlmacenes();
};

export const getAlmacenByCodigoService = async (codigo) => {
  const almacen = await findAlmacenByCodigo(codigo);
  if (!almacen) {
    const error = new Error('Almacén no encontrado');
    error.status = 404;
    throw error;
  }
  return almacen;
};

export const searchAlmacenesService = async (term) => {
  return await searchAlmacenes(term);
};

export const createAlmacenService = async (data, userContext) => {
  const nuevoAlmacen = await insertAlmacen(data);
  
  // Registro en Bitácora
  await insertBitacora({
    codigoUsuario: userContext.codigo,
    modulo: 'Almacenes',
    accion: 'Crear almacén',
    descripcion: `Se creó el almacén ${nuevoAlmacen.nombre} con código ${nuevoAlmacen.codigo}`,
    ip: userContext.ip
  });

  return nuevoAlmacen;
};

export const updateAlmacenService = async (codigo, data, userContext) => {
  const almacenActualizado = await updateAlmacen(codigo, data);
  if (!almacenActualizado) {
    const error = new Error('Almacén no encontrado');
    error.status = 404;
    throw error;
  }

  // Registro en Bitácora
  await insertBitacora({
    codigoUsuario: userContext.codigo,
    modulo: 'Almacenes',
    accion: 'Editar almacén',
    descripcion: `Se actualizó la información del almacén ${codigo}`,
    ip: userContext.ip
  });

  return almacenActualizado;
};

export const deleteAlmacenService = async (codigo, userContext) => {
  const eliminado = await deleteAlmacen(codigo);
  if (!eliminado) {
    const error = new Error('Almacén no encontrado');
    error.status = 404;
    throw error;
  }

  // Registro en Bitácora
  await insertBitacora({
    codigoUsuario: userContext.codigo,
    modulo: 'Almacenes',
    accion: 'Eliminar almacén',
    descripcion: `Se eliminó físicamente el almacén con código ${codigo}`,
    ip: userContext.ip
  });

  return { mensaje: 'Almacén eliminado correctamente' };
};

export const toggleAlmacenEstadoService = async (codigo, estado, userContext) => {
  const almacen = await findAlmacenByCodigo(codigo);
  if (!almacen) {
    const error = new Error('Almacén no encontrado');
    error.status = 404;
    throw error;
  }

  const actualizado = await updateAlmacen(codigo, { ...almacen, estado });

  // Registro en Bitácora
  await insertBitacora({
    codigoUsuario: userContext.codigo,
    modulo: 'Almacenes',
    accion: estado ? 'Activar almacén' : 'Desactivar almacén',
    descripcion: `Se cambió el estado del almacén ${codigo} a ${estado ? 'Activo' : 'Inactivo'}`,
    ip: userContext.ip
  });

  return actualizado;
};
