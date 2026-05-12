import {
  getAlmacenesService,
  getAlmacenByCodigoService,
  createAlmacenService,
  updateAlmacenService,
  deleteAlmacenService,
  searchAlmacenesService,
  toggleAlmacenEstadoService
} from './almacenes.service.js';

export const getAlmacenes = async (req, res, next) => {
  try {
    const almacenes = await getAlmacenesService();
    res.json({ success: true, almacenes });
  } catch (error) {
    next(error);
  }
};

export const getAlmacenByCodigo = async (req, res, next) => {
  try {
    const { codigo } = req.params;
    const almacen = await getAlmacenByCodigoService(codigo);
    res.json({ success: true, almacen });
  } catch (error) {
    next(error);
  }
};

export const searchAlmacenes = async (req, res, next) => {
  try {
    const { term } = req.query;
    const almacenes = await searchAlmacenesService(term || '');
    res.json({ success: true, almacenes });
  } catch (error) {
    next(error);
  }
};

export const createAlmacen = async (req, res, next) => {
  try {
    const userContext = {
      codigo: req.user.codigo,
      ip: req.ip || req.connection.remoteAddress
    };
    const nuevoAlmacen = await createAlmacenService(req.body, userContext);
    res.status(201).json({
      success: true,
      mensaje: 'Almacén creado correctamente',
      almacen: nuevoAlmacen
    });
  } catch (error) {
    next(error);
  }
};

export const updateAlmacen = async (req, res, next) => {
  try {
    const { codigo } = req.params;
    const userContext = {
      codigo: req.user.codigo,
      ip: req.ip || req.connection.remoteAddress
    };
    const actualizado = await updateAlmacenService(codigo, req.body, userContext);
    res.json({
      success: true,
      mensaje: 'Almacén actualizado correctamente',
      almacen: actualizado
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAlmacen = async (req, res, next) => {
  try {
    const { codigo } = req.params;
    const userContext = {
      codigo: req.user.codigo,
      ip: req.ip || req.connection.remoteAddress
    };
    const resultado = await deleteAlmacenService(codigo, userContext);
    res.json({
      success: true,
      mensaje: resultado.mensaje
    });
  } catch (error) {
    next(error);
  }
};

export const toggleEstado = async (req, res, next) => {
  try {
    const { codigo } = req.params;
    const { estado } = req.body;
    const userContext = {
      codigo: req.user.codigo,
      ip: req.ip || req.connection.remoteAddress
    };
    const actualizado = await toggleAlmacenEstadoService(codigo, estado, userContext);
    res.json({
      success: true,
      mensaje: `Almacén ${estado ? 'activado' : 'desactivado'} correctamente`,
      almacen: actualizado
    });
  } catch (error) {
    next(error);
  }
};
