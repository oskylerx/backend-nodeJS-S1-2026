import { insertBitacora } from '../../modules/bitacora/bitacora.repository.js';

export const registrarBitacora = async ({
  codigoUsuario = null,
  modulo,
  accion,
  descripcion,
  ip = null
}) => {
  try {
    return await insertBitacora({
      codigoUsuario,
      modulo,
      accion,
      descripcion,
      ip
    });
  } catch (error) {
    console.error('Error registrando bitácora:', error);
    return null;
  }
};