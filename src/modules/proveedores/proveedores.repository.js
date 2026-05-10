import { pool } from '../../database/pool.js';

export const findAllProveedores = async () => {
  const query = `
    SELECT codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion
    FROM public.proveedor
    ORDER BY fecha_creacion DESC
  `;

  const result = await pool.query(query);
  return result.rows;
};

export const findProveedorByCodigo = async (codigo) => {
  const query = `
    SELECT codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion
    FROM public.proveedor
    WHERE codigo = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};

export const findProveedorByEmail = async (email) => {
  const query = `
    SELECT codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion
    FROM public.proveedor
    WHERE email = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
};

export const insertProveedor = async ({
  codigo,
  nombre,
  descripcion,
  direccion,
  telefono,
  email,
  estado
}) => {
  const query = `
    INSERT INTO public.proveedor
    (codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion)
    VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion
  `;

  const values = [codigo, nombre, descripcion, direccion, telefono, email, estado];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const updateProveedorData = async ({
  codigo,
  nombre,
  descripcion,
  direccion,
  telefono,
  email,
  estado
}) => {
  const query = `
    UPDATE public.proveedor
    SET nombre = $2,
        descripcion = $3,
        direccion = $4,
        telefono = $5,
        email = $6,
        estado = $7
    WHERE codigo = $1
    RETURNING codigo, nombre, descripcion, direccion, telefono, email, estado, fecha_creacion
  `;

  const values = [codigo, nombre, descripcion, direccion, telefono, email, estado];
  const result = await pool.query(query, values);
  return result.rows[0] || null;
};

export const deactivateProveedorByCodigo = async (codigo) => {
  const query = `
    UPDATE public.proveedor
    SET estado = false
    WHERE codigo = $1
    RETURNING codigo
  `;

  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};