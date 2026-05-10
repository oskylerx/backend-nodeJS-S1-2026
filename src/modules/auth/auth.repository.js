import { pool } from '../../database/pool.js';

export const findUserByCodigo = async (codigo) => {
  try {
    const query = `
      SELECT codigo, nombre, rol, estado, contrasena, email
      FROM public.usuario
      WHERE codigo = $1
      LIMIT 1
    `;

    const result = await pool.query(query, [codigo]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error en auth.repository:', error);
    throw error;
  }
};

export const findUserByEmail = async (email) => {
  try {
    const query = `
      SELECT codigo, nombre, rol, estado, contrasena, email
      FROM public.usuario
      WHERE email = $1
      LIMIT 1
    `;

    const result = await pool.query(query, [email]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error en auth.repository:', error);
    throw error;
  }
};

export const invalidateRecoveryCodesByUsuario = async (codigoUsuario) => {
  const query = `
    UPDATE public.recuperacion_password
    SET usado = true
    WHERE codigo_usuario = $1
      AND usado = false
  `;

  await pool.query(query, [codigoUsuario]);
};

export const insertRecoveryCode = async ({
  codigoUsuario,
  codigoVerificacion,
  expiracion
}) => {
  const query = `
    INSERT INTO public.recuperacion_password
    (codigo_usuario, codigo_verificacion, expiracion, usado, fecha_creacion)
    VALUES ($1, $2, $3, false, NOW())
    RETURNING id, codigo_usuario, codigo_verificacion, expiracion, usado, fecha_creacion
  `;

  const values = [codigoUsuario, codigoVerificacion, expiracion];
  const result = await pool.query(query, values);
  return result.rows[0];
};

export const findLatestValidRecoveryCode = async (codigoUsuario) => {
  const query = `
    SELECT id, codigo_usuario, codigo_verificacion, expiracion, usado, fecha_creacion
    FROM public.recuperacion_password
    WHERE codigo_usuario = $1
      AND usado = false
    ORDER BY fecha_creacion DESC
    LIMIT 1
  `;

  const result = await pool.query(query, [codigoUsuario]);
  return result.rows[0] || null;
};

export const markRecoveryCodeAsUsed = async (id) => {
  const query = `
    UPDATE public.recuperacion_password
    SET usado = true
    WHERE id = $1
  `;

  await pool.query(query, [id]);
};

export const updateUserPasswordByCodigo = async (codigo, hashedPassword) => {
  const query = `
    UPDATE public.usuario
    SET contrasena = $2
    WHERE codigo = $1
    RETURNING codigo, nombre, email
  `;

  const result = await pool.query(query, [codigo, hashedPassword]);
  return result.rows[0] || null;
};