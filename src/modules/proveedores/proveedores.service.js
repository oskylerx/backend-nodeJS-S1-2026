import {
  findAllProveedores,
  findProveedorByCodigo,
  findProveedorByEmail,
  insertProveedor,
  updateProveedorData,
  deactivateProveedorByCodigo
} from './proveedores.repository.js';

import {
  validateCreateProveedor,
  validateUpdateProveedor
} from './proveedores.validator.js';

export const getProveedoresService = async () => {
  return await findAllProveedores();
};

export const getProveedorByCodigoService = async (codigo) => {
  const proveedor = await findProveedorByCodigo(codigo);

  if (!proveedor) {
    const error = new Error('Proveedor no encontrado');
    error.status = 404;
    throw error;
  }

  return proveedor;
};

export const createProveedorService = async (payload) => {
  const errors = validateCreateProveedor(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const { codigo, nombre, descripcion, direccion, telefono, email, estado } = payload;

  const existingCodigo = await findProveedorByCodigo(codigo);
  if (existingCodigo) {
    const error = new Error('Ya existe un proveedor con ese código');
    error.status = 409;
    throw error;
  }

  const existingEmail = await findProveedorByEmail(email);
  if (existingEmail) {
    const error = new Error('Ya existe un proveedor con ese email');
    error.status = 409;
    throw error;
  }

  return await insertProveedor({
    codigo,
    nombre,
    descripcion,
    direccion,
    telefono,
    email,
    estado: estado ?? true
  });
};

export const updateProveedorService = async (codigo, payload) => {
  const errors = validateUpdateProveedor(payload);

  if (errors.length > 0) {
    const error = new Error(errors[0]);
    error.status = 400;
    throw error;
  }

  const proveedorActual = await findProveedorByCodigo(codigo);

  if (!proveedorActual) {
    const error = new Error('Proveedor no encontrado');
    error.status = 404;
    throw error;
  }

  const { nombre, descripcion, direccion, telefono, email, estado } = payload;

  const proveedorConEseEmail = await findProveedorByEmail(email);
  if (proveedorConEseEmail && proveedorConEseEmail.codigo !== codigo) {
    const error = new Error('Ya existe otro proveedor con ese email');
    error.status = 409;
    throw error;
  }

  return await updateProveedorData({
    codigo,
    nombre,
    descripcion,
    direccion,
    telefono,
    email,
    estado: estado ?? proveedorActual.estado
  });
};

export const deleteProveedorService = async (codigo) => {
  const proveedorActual = await findProveedorByCodigo(codigo);

  if (!proveedorActual) {
    const error = new Error('Proveedor no encontrado');
    error.status = 404;
    throw error;
  }

  await deactivateProveedorByCodigo(codigo);
};