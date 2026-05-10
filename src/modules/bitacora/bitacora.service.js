import {
  findAllBitacora,
  findBitacoraByUsuario,
  findBitacoraByModulo
} from './bitacora.repository.js';

export const getBitacoraService = async () => {
  return await findAllBitacora();
};

export const getBitacoraByUsuarioService = async (codigoUsuario) => {
  if (!codigoUsuario) {
    const error = new Error('El código de usuario es obligatorio');
    error.status = 400;
    throw error;
  }

  return await findBitacoraByUsuario(codigoUsuario);
};

export const getBitacoraByModuloService = async (modulo) => {
  if (!modulo) {
    const error = new Error('El módulo es obligatorio');
    error.status = 400;
    throw error;
  }

  return await findBitacoraByModulo(modulo);
};