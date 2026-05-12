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

      // Búsqueda de permisos en base de datos con formato modulo.nombre
      const query = `
        SELECT 
          CASE 
            WHEN p.nombre LIKE '%.%' THEN lower(p.nombre)
            ELSE lower(m.nombre) || '.' || lower(p.nombre)
          END as permiso_slug
        FROM public.usuario_permiso up
        INNER JOIN public.permiso p ON p.id = up.id_permiso
        INNER JOIN public.modulo m ON m.id = p.id_modulo
        WHERE up.codigo_usuario = $1
      `;
      const result = await pool.query(query, [req.user.codigo]);
      const permisos = result.rows.map((row) => row.permiso_slug);

      // Bypass si es admin o si tiene el permiso específico
      if (req.user.rol === 'admin' || permisos.includes(permisoRequerido)) {
        return next();
      }

      return res.status(403).json({
        success: false,
        mensaje: 'No tienes permiso para realizar esta acción'
      });
    } catch (error) {
      next(error);
    }
  };
};