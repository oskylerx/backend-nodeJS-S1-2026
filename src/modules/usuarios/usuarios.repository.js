import { pool } from '../../database/pool.js';

export const findAllUsuarios = async () => {
  const query = `
    SELECT codigo, nombre, ci, rol, email, estado, fecha_creacion
    FROM public.usuario
    ORDER BY fecha_creacion DESC
  `;

  const result = await pool.query(query);
  return result.rows;
};

export const findUsuarioByCodigo = async (codigo) => {
  const query = `
    SELECT codigo, nombre, ci, rol, email, estado, fecha_creacion, contrasena
    FROM public.usuario
    WHERE codigo = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};

export const findUsuarioByEmail = async (email) => {
  const query = `
    SELECT codigo, nombre, ci, rol, email, estado, fecha_creacion
    FROM public.usuario
    WHERE email = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
};

export const insertUsuario = async ({
  codigo,
  contrasena,
  nombre,
  ci,
  rol,
  email,
  estado
}) => {
  const query = `
    INSERT INTO public.usuario
    (codigo, contrasena, nombre, ci, rol, email, estado, fecha_creacion)
    VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING codigo, nombre, ci, rol, email, estado, fecha_creacion
  `;

  const values = [codigo, contrasena, nombre, ci, rol, email, estado];
  const result = await pool.query(query, values);

  return result.rows[0];
};

export const updateUsuarioWithoutPassword = async ({
  codigo,
  nombre,
  ci,
  rol,
  email,
  estado
}) => {
  const query = `
    UPDATE public.usuario
    SET nombre = $2,
        ci = $3,
        rol = $4,
        email = $5,
        estado = $6
    WHERE codigo = $1
    RETURNING codigo, nombre, ci, rol, email, estado, fecha_creacion
  `;

  const values = [codigo, nombre, ci, rol, email, estado];
  const result = await pool.query(query, values);

  return result.rows[0] || null;
};

export const updateUsuarioWithPassword = async ({
  codigo,
  contrasena,
  nombre,
  ci,
  rol,
  email,
  estado
}) => {
  const query = `
    UPDATE public.usuario
    SET contrasena = $2,
        nombre = $3,
        ci = $4,
        rol = $5,
        email = $6,
        estado = $7
    WHERE codigo = $1
    RETURNING codigo, nombre, ci, rol, email, estado, fecha_creacion
  `;

  const values = [codigo, contrasena, nombre, ci, rol, email, estado];
  const result = await pool.query(query, values);

  return result.rows[0] || null;
};

export const deactivateUsuarioByCodigo = async (codigo) => {
  const query = `
    UPDATE public.usuario
    SET estado = false
    WHERE codigo = $1
    RETURNING codigo
  `;

  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};