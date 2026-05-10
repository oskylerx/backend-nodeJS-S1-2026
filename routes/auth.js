const express = require('express');
const pool = require('../db');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  console.log('Intento de login:', { email, password });

  if (!email || !password) {
    return res.json({
      success: false,
      mensaje: 'Faltan datos'
    });
  }

  try {
    const result = await pool.query(
      'SELECT codigo, nombre, rol FROM public.usuario WHERE codigo = $1 AND "contraseña" = $2',
      [email, password]
    );

    console.log('Resultado BD:', result.rows);

    if (result.rows.length > 0) {
      return res.json({
        success: true,
        mensaje: 'Login exitoso',
        usuario: result.rows[0]
      });
    } else {
      return res.json({
        success: false,
        mensaje: 'Código de usuario o contraseña incorrectos'
      });
    }

  } catch (error) {
    console.error(' Error:', error);

    return res.status(500).json({
      success: false,
      mensaje: 'Error interno del servidor'
    });
  }
});

router.post('/logout', (req, res) => {
  return res.json({
    success: true,
    mensaje: 'Sesión cerrada correctamente'
  });
});

module.exports = router;