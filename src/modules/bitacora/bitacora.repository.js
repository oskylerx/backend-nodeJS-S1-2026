import { pool } from '../../database/pool.js';

export const insertBitacora = async ({
  codigoUsuario,
  modulo,
  accion,
  descripcion,
  ip
}) => {
  const query = `
    INSERT INTO public.bitacora
    (codigo_usuario, modulo, accion, descripcion, ip, fecha)
    VALUES ($1, $2, $3, $4, $5, NOW())
    RETURNING id, codigo_usuario, modulo, accion, descripcion, ip, fecha
  `;

  const values = [codigoUsuario ?? null, modulo, accion, descripcion, ip ?? null];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const findAllBitacora = async () => {
  const query = `
    SELECT id, codigo_usuario, modulo, accion, descripcion, ip, fecha
    FROM public.bitacora
    ORDER BY fecha DESC
  `;

  const result = await pool.query(query);
  return result.rows;
};

export const findBitacoraByUsuario = async (codigoUsuario) => {
  const query = `
    SELECT id, codigo_usuario, modulo, accion, descripcion, ip, fecha
    FROM public.bitacora
    WHERE codigo_usuario = $1
    ORDER BY fecha DESC
  `;

  const result = await pool.query(query, [codigoUsuario]);
  return result.rows;
};

export const findBitacoraByModulo = async (modulo) => {
  const query = `
    SELECT id, codigo_usuario, modulo, accion, descripcion, ip, fecha
    FROM public.bitacora
    WHERE modulo = $1
    ORDER BY fecha DESC
  `;

  const result = await pool.query(query, [modulo]);
  return result.rows;
};

export const findBitacoraByFilters = async ({ codigoUsuario, startDate, endDate }) => {
  let query = `
    SELECT id, codigo_usuario, modulo, accion, descripcion, ip, fecha
    FROM public.bitacora
    WHERE 1=1
  `;
  const values = [];
  let paramCount = 1;

  if (codigoUsuario) {
    query += ` AND codigo_usuario = $${paramCount++}`;
    values.push(codigoUsuario);
  }

  if (startDate) {
    query += ` AND fecha >= $${paramCount++}`;
    values.push(startDate);
  }

  if (endDate) {
    query += ` AND fecha <= $${paramCount++}`;
    values.push(endDate);
  }

  query += ` ORDER BY fecha DESC`;

  const result = await pool.query(query, values);
  return result.rows;
};