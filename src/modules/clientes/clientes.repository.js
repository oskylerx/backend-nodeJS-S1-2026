import { pool } from '../../database/pool.js';

/**
 * CLIENTES
 */
export const findAllClientes = async () => {
  const query = `
    SELECT id, ci, nombre, correo_electronico, telefono
    FROM public.cliente
    ORDER BY id DESC
  `;
  const result = await pool.query(query);
  return result.rows;
};

export const findClienteById = async (id) => {
  const query = `
    SELECT id, ci, nombre, correo_electronico, telefono
    FROM public.cliente
    WHERE id = $1
    LIMIT 1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

export const searchClientes = async (term) => {
  const query = `
    SELECT id, ci, nombre, correo_electronico, telefono
    FROM public.cliente
    WHERE (lower(nombre) LIKE $1 OR ci LIKE $1)
    ORDER BY nombre ASC
  `;
  const result = await pool.query(query, [`%${term.toLowerCase()}%`]);
  return result.rows;
};

export const insertCliente = async ({ ci, nombre, correo_electronico, telefono }) => {
  const query = `
    INSERT INTO public.cliente (ci, nombre, correo_electronico, telefono)
    VALUES ($1, $2, $3, $4)
    RETURNING id, ci, nombre, correo_electronico, telefono
  `;
  const values = [ci, nombre, correo_electronico, telefono];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const updateCliente = async (id, { ci, nombre, correo_electronico, telefono }) => {
  const query = `
    UPDATE public.cliente
    SET ci = $2, nombre = $3, correo_electronico = $4, telefono = $5
    WHERE id = $1
    RETURNING id, ci, nombre, correo_electronico, telefono
  `;
  const values = [id, ci, nombre, correo_electronico, telefono];
  const result = await pool.query(query, values);
  return result.rows[0] || null;
};

export const deleteCliente = async (id) => {
  // Como no hay columna 'estado', haremos una eliminación física o asumiremos que se maneja de otra forma.
  // Por ahora, siguiendo el diagrama que pide "Eliminar", usaremos DELETE si no hay columna estado.
  const query = `
    DELETE FROM public.cliente
    WHERE id = $1
    RETURNING id
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

/**
 * DIRECCIONES (Asumiendo que existen las tablas de relación del diagrama)
 */
export const findDireccionesByCliente = async (idCliente) => {
  const query = `
    SELECT id, id_cliente, direccion, ciudad, es_principal
    FROM public.cliente_direccion
    WHERE id_cliente = $1
  `;
  const result = await pool.query(query, [idCliente]);
  return result.rows;
};

export const insertDireccion = async ({ idCliente, direccion, ciudad, esPrincipal }) => {
  const query = `
    INSERT INTO public.cliente_direccion (id_cliente, direccion, ciudad, es_principal)
    VALUES ($1, $2, $3, $4)
    RETURNING id, id_cliente, direccion, ciudad, es_principal
  `;
  const result = await pool.query(query, [idCliente, direccion, ciudad, esPrincipal ?? false]);
  return result.rows[0];
};

export const deleteDireccionesByCliente = async (idCliente) => {
  await pool.query('DELETE FROM public.cliente_direccion WHERE id_cliente = $1', [idCliente]);
};

/**
 * CONTACTOS
 */
export const findContactosByCliente = async (idCliente) => {
  const query = `
    SELECT id, id_cliente, nombre, telefono, cargo
    FROM public.cliente_contacto
    WHERE id_cliente = $1
  `;
  const result = await pool.query(query, [idCliente]);
  return result.rows;
};

export const insertContacto = async ({ idCliente, nombre, telefono, cargo }) => {
  const query = `
    INSERT INTO public.cliente_contacto (id_cliente, nombre, telefono, cargo)
    VALUES ($1, $2, $3, $4)
    RETURNING id, id_cliente, nombre, telefono, cargo
  `;
  const result = await pool.query(query, [idCliente, nombre, telefono, cargo]);
  return result.rows[0];
};

export const deleteContactosByCliente = async (idCliente) => {
  await pool.query('DELETE FROM public.cliente_contacto WHERE id_cliente = $1', [idCliente]);
};
