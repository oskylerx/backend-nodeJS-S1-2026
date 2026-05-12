import {
  findAllBitacora,
  findBitacoraByUsuario,
  findBitacoraByModulo,
  findBitacoraByFilters
} from './bitacora.repository.js';
import { sendBitacoraReportEmail } from '../../shared/helpers/mail.helper.js';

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

export const exportBitacoraService = async (filters, toEmail) => {
  const registros = await findBitacoraByFilters(filters);
  
  if (registros.length === 0) {
    const error = new Error('No hay registros para exportar con los filtros seleccionados');
    error.status = 404;
    throw error;
  }

  // Generar contenido CSV
  // BOM para que Excel detecte UTF-8
  let csvContent = '\uFEFF'; 
  csvContent += 'ID,Fecha,Usuario,Módulo,Acción,Descripción,IP\n';

  registros.forEach(r => {
    const fecha = new Date(r.fecha).toLocaleString();
    // Escapar comas y comillas
    const desc = `"${r.descripcion.replace(/"/g, '""')}"`;
    const row = `${r.id},${fecha},${r.codigo_usuario},${r.modulo},${r.accion},${desc},${r.ip || ''}`;
    csvContent += row + '\n';
  });

  const fileName = `bitacora_${new Date().getTime()}.csv`;

  await sendBitacoraReportEmail({
    to: toEmail,
    csvContent,
    fileName
  });

  return { mensaje: 'Reporte enviado correctamente a su correo' };
};