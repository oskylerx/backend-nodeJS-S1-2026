const express = require('express');
const pool = require('../db');

const router = express.Router();

//  OBTENER USUARIOS
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT codigo, nombre, rol FROM public.usuario'
    );

    console.log(' Enviando usuarios:', result.rows);

    res.json(result.rows);
  } catch (error) {
    console.error(' Error:', error.message);
    res.status(500).json({ mensaje: 'Error al obtener usuarios' });
  }
});

//  CREAR USUARIO
router.post('/', async (req, res) => {
  const { codigo, nombre, password, rol } = req.body;

  try {
    await pool.query(
      'INSERT INTO public.usuario (codigo, nombre, "contraseña", rol) VALUES ($1,$2,$3,$4)',
      [codigo, nombre, password, rol]
    );

    res.json({ mensaje: 'Usuario creado' });
  } catch (error) {
    console.error(' Error:', error.message);
    res.status(500).json({ mensaje: 'Error al crear usuario' });
  }
});

//  ELIMINAR
router.delete('/:codigo', async (req, res) => {
  const { codigo } = req.params;

  try {
    await pool.query(
      'DELETE FROM public.usuario WHERE codigo = $1',
      [codigo]
    );

    res.json({ mensaje: 'Usuario eliminado' });
  } catch (error) {
    console.error(' Error:', error.message);
    res.status(500).json({ mensaje: 'Error al eliminar usuario' });
  }
});

module.exports = router;