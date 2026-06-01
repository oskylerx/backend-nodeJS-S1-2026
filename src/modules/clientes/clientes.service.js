import {
  findAllClientes,
  findClienteById,
  insertCliente,
  updateCliente,
  deleteCliente,
  searchClientes,
  findDireccionesByCliente,
  insertDireccion,
  deleteDireccionesByCliente,
  findContactosByCliente,
  insertContacto,
  deleteContactosByCliente
} from './clientes.repository.js';

export const getClientesService = async () => {
  return await findAllClientes();
};

export const getClienteByIdService = async (id) => {
  const cliente = await findClienteById(id);
  if (!cliente) {
    const error = new Error('Cliente no encontrado');
    error.status = 404;
    throw error;
  }

  // Cargar direcciones y contactos (con try/catch por si no existen las tablas)
  let direcciones = [];
  let contactos = [];
  
  try {
    direcciones = await findDireccionesByCliente(id);
    contactos = await findContactosByCliente(id);
  } catch (err) {
    console.warn('Tablas de direcciones o contactos no encontradas, saltando...');
  }

  return {
    ...cliente,
    direcciones,
    contactos
  };
};

export const searchClientesService = async (term) => {
  return await searchClientes(term);
};

export const createClienteService = async (data) => {
  const { ci, nombre, correo_electronico, telefono,tipo, direcciones = [], contactos = [] } = data;

  // 1. Crear cliente (Datos obligatorios)
  const nuevoCliente = await insertCliente({ ci, nombre, correo_electronico, telefono, tipo });

  // 2. Crear direcciones (Solo si hay y si la tabla existe)
  try {
    if (direcciones.length > 0) {
      for (const dir of direcciones) {
        await insertDireccion({
          idCliente: nuevoCliente.id,
          direccion: dir.direccion,
          ciudad: dir.ciudad,
          esPrincipal: dir.es_principal
        });
      }
    }
  } catch (err) {
    console.warn('No se pudieron guardar las direcciones:', err.message);
  }

  // 3. Crear contactos
  try {
    if (contactos.length > 0) {
      for (const con of contactos) {
        await insertContacto({
          idCliente: nuevoCliente.id,
          nombre: con.nombre,
          telefono: con.telefono,
          cargo: con.cargo
        });
      }
    }
  } catch (err) {
    console.warn('No se pudieron guardar los contactos:', err.message);
  }

  return await getClienteByIdService(nuevoCliente.id);
};

export const updateClienteService = async (id, data) => {
  const { ci, nombre, correo_electronico, telefono, direcciones = [], contactos = [] } = data;

  // 1. Actualizar datos básicos
  const clienteActualizado = await updateCliente(id, { ci, nombre, correo_electronico, telefono });
  if (!clienteActualizado) {
    const error = new Error('Cliente no encontrado');
    error.status = 404;
    throw error;
  }

  // 2. Actualizar direcciones
  try {
    await deleteDireccionesByCliente(id);
    for (const dir of direcciones) {
      await insertDireccion({
        idCliente: id,
        direccion: dir.direccion,
        ciudad: dir.ciudad,
        esPrincipal: dir.es_principal
      });
    }
  } catch (err) {
    console.warn('Error al actualizar direcciones:', err.message);
  }

  // 3. Actualizar contactos
  try {
    await deleteContactosByCliente(id);
    for (const con of contactos) {
      await insertContacto({
        idCliente: id,
        nombre: con.nombre,
        telefono: con.telefono,
        cargo: con.cargo
      });
    }
  } catch (err) {
    console.warn('Error al actualizar contactos:', err.message);
  }

  return await getClienteByIdService(id);
};

export const deleteClienteService = async (id) => {
  const eliminado = await deleteCliente(id);
  if (!eliminado) {
    const error = new Error('Cliente no encontrado');
    error.status = 404;
    throw error;
  }
  return { mensaje: 'Cliente eliminado correctamente' };
};
