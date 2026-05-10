import { pool } from '../../database/pool.js';

export const findAllPermisos = async () => {
  const query = `
    SELECT
      p.id,
      p.id_modulo,
      m.nombre AS modulo,
      p.nombre,
      p.descripcion
    FROM public.permiso p
    INNER JOIN public.modulo m ON m.id = p.id_modulo
    ORDER BY m.nombre, p.nombre
  `;

  const result = await pool.query(query);
  return result.rows;
};

export const findUsuarioByCodigo = async (codigo) => {
  const query = `
    SELECT codigo, nombre, rol, email, estado
    FROM public.usuario
    WHERE codigo = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [codigo]);
  return result.rows[0] || null;
};

export const findPermisoById = async (idPermiso) => {
  const query = `
    SELECT id, id_modulo, nombre, descripcion
    FROM public.permiso
    WHERE id = $1
    LIMIT 1
  `;

  const result = await pool.query(query, [idPermiso]);
  return result.rows[0] || null;
};

export const findPermisosByUsuario = async (codigoUsuario) => {
  const query = `
    SELECT
      p.id,
      p.nombre,
      p.descripcion,
      m.nombre AS modulo
    FROM public.usuario_permiso up
    INNER JOIN public.permiso p ON p.id = up.id_permiso
    INNER JOIN public.modulo m ON m.id = p.id_modulo
    WHERE up.codigo_usuario = $1
    ORDER BY m.nombre, p.nombre
  `;

  const result = await pool.query(query, [codigoUsuario]);
  return result.rows;
};

export const findUsuarioPermiso = async (codigoUsuario, idPermiso) => {
  const query = `
    SELECT codigo_usuario, id_permiso
    FROM public.usuario_permiso
    WHERE codigo_usuario = $1
      AND id_permiso = $2
    LIMIT 1
  `;

  const result = await pool.query(query, [codigoUsuario, idPermiso]);
  return result.rows[0] || null;
};

export const insertUsuarioPermiso = async (codigoUsuario, idPermiso) => {
  const query = `
    INSERT INTO public.usuario_permiso (codigo_usuario, id_permiso)
    VALUES ($1, $2)
    RETURNING codigo_usuario, id_permiso
  `;

  const result = await pool.query(query, [codigoUsuario, idPermiso]);
  return result.rows[0];
};

export const deleteUsuarioPermiso = async (codigoUsuario, idPermiso) => {
  const query = `
    DELETE FROM public.usuario_permiso
    WHERE codigo_usuario = $1
      AND id_permiso = $2
    RETURNING codigo_usuario, id_permiso
  `;

  const result = await pool.query(query, [codigoUsuario, idPermiso]);
  return result.rows[0] || null;
};