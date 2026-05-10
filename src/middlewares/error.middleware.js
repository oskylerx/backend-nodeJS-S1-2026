export const errorMiddleware = (error, req, res, next) => {
  console.error('Error capturado:', error);

  const status = error.status || 500;

  return res.status(status).json({
    success: false,
    mensaje: error.message || 'Error interno del servidor'
  });
};