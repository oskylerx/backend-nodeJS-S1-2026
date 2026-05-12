import { pool } from '../database/pool.js';

export const permissionMiddleware = (permisoRequerido) => {
  return async (req, res, next) => {
    try {
      if (!req.user || !req.user.codigo) {
        return res.status(401).json({
          success: false,
          mensaje: 'Usuario no autenticado'
        });
      }

      // Bypass para administradores
      if (req.user.rol === 'admin' || req.user.codigo === 'ADM001') {
        return next();
      }

      // Búsqueda de permisos en la tabla usuario_permiso
      const query = `
        SELECT p.nombre as permiso_nombre
        FROM public.usuario_permiso up
        INNER JOIN public.permiso p ON p.id = up.id_permiso
        WHERE up.codigo_usuario = $1
      `;
      
      const result = await pool.query(query, [req.user.codigo]);
      const permisos = result.rows.map((row) => row.permiso_nombre.toLowerCase());

      if (permisos.includes(permisoRequerido.toLowerCase())) {
        return next();
      }

      return res.status(403).json({
        success: false,
        mensaje: `No tienes el permiso requerido: ${permisoRequerido}`
      });
    } catch (error) {
      next(error);
    }
  };
};