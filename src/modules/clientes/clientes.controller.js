import {
  getClientesService,
  getClienteByIdService,
  createClienteService,
  updateClienteService,
  deleteClienteService,
  searchClientesService
} from './clientes.service.js';

export const getClientes = async (req, res, next) => {
  try {
    const clientes = await getClientesService();
    res.json({
      success: true,
      clientes
    });
  } catch (error) {
    next(error);
  }
};

export const getClienteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const cliente = await getClienteByIdService(id);
    res.json({
      success: true,
      cliente
    });
  } catch (error) {
    next(error);
  }
};

export const searchClientes = async (req, res, next) => {
  try {
    const { term } = req.query;
    const clientes = await searchClientesService(term || '');
    res.json({
      success: true,
      clientes
    });
  } catch (error) {
    next(error);
  }
};

export const createCliente = async (req, res, next) => {
  try {
    const nuevoCliente = await createClienteService(req.body);
    res.status(201).json({
      success: true,
      mensaje: 'Cliente creado correctamente',
      cliente: nuevoCliente
    });
  } catch (error) {
    next(error);
  }
};

export const updateCliente = async (req, res, next) => {
  try {
    const { id } = req.params;
    const clienteActualizado = await updateClienteService(id, req.body);
    res.json({
      success: true,
      mensaje: 'Cliente actualizado correctamente',
      cliente: clienteActualizado
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCliente = async (req, res, next) => {
  try {
    const { id } = req.params;
    const resultado = await deleteClienteService(id);
    res.json({
      success: true,
      mensaje: resultado.mensaje
    });
  } catch (error) {
    next(error);
  }
};
