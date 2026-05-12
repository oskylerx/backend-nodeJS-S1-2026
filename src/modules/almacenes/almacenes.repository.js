import { pool } from '../../database/pool.js';

/**
 * ALMACENES
 */
export const findAllAlmacenes = async () => {
  const query = `
    SELECT codigo, nombre, direccion, capacidad_actual, capacidad_total, estado
    FROM public.almacen
    ORDER BY codigo ASC
  `;
  const result = await pool.query(query);
  return result.rows;
};

export const findAlmacenByCodigo = async (codigo) => {
  const query = `
    SELECT codigo, nombre, direccion, capacidad_actual, capacidad_total, estado
    FROM public.almacen
    WHERE codigo = $1
    LIMIT 1
  `;
  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};

export const searchAlmacenes = async (term) => {
  const query = `
    SELECT codigo, nombre, direccion, capacidad_actual, capacidad_total, estado
    FROM public.almacen
    WHERE (lower(nombre) LIKE $1 OR codigo LIKE $1)
    ORDER BY nombre ASC
  `;
  const result = await pool.query(query, [`%${term.toLowerCase()}%`]);
  return result.rows;
};

export const insertAlmacen = async ({ codigo, nombre, direccion, capacidad_total, capacidad_actual, estado }) => {
  const query = `
    INSERT INTO public.almacen (codigo, nombre, direccion, capacidad_total, capacidad_actual, estado)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;
  const values = [codigo, nombre, direccion, capacidad_total, capacidad_actual || 0, estado ?? true];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const updateAlmacen = async (codigo, { nombre, direccion, capacidad_total, capacidad_actual, estado }) => {
  const query = `
    UPDATE public.almacen
    SET nombre = $2, direccion = $3, capacidad_total = $4, capacidad_actual = $5, estado = $6
    WHERE codigo = $1
    RETURNING *
  `;
  const values = [codigo, nombre, direccion, capacidad_total, capacidad_actual, estado];
  const result = await pool.query(query, values);
  return result.rows[0] || null;
};

export const deleteAlmacen = async (codigo) => {
  const query = `
    DELETE FROM public.almacen
    WHERE codigo = $1
    RETURNING codigo
  `;
  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};

/**
 * RELACIONES (Ubicación, Zona, Responsable)
 * Implementando según el diagrama de comunicación
 */

// Ubicaciones
export const findUbicacionesByAlmacen = async (codigoAlmacen) => {
  const query = `SELECT * FROM public.almacen_ubicacion WHERE codigo_almacen = $1`;
  const result = await pool.query(query, [codigoAlmacen]);
  return result.rows;
};

export const insertUbicacion = async ({ codigoAlmacen, nombre, descripcion }) => {
  const query = `INSERT INTO public.almacen_ubicacion (codigo_almacen, nombre, descripcion) VALUES ($1, $2, $3) RETURNING *`;
  const result = await pool.query(query, [codigoAlmacen, nombre, descripcion]);
  return result.rows[0];
};

// Zonas
export const findZonasByAlmacen = async (codigoAlmacen) => {
  const query = `SELECT * FROM public.almacen_zona WHERE codigo_almacen = $1`;
  const result = await pool.query(query, [codigoAlmacen]);
  return result.rows;
};

export const insertZona = async ({ codigoAlmacen, nombre, capacidad }) => {
  const query = `INSERT INTO public.almacen_zona (codigo_almacen, nombre, capacidad) VALUES ($1, $2, $3) RETURNING *`;
  const result = await pool.query(query, [codigoAlmacen, nombre, capacidad]);
  return result.rows[0];
};
