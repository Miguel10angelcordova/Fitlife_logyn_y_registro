const { jsonResponse } = require('../lib/jsonResponse');
const router = require('express').Router();
const Usuario = require('../models/Usuarios'); // importa tu modelo

// POST real para registro
router.post("/", async (req, res) => {
  const { nombre, correo, password } = req.body || {};

  if (!nombre || !correo || !password) {
    return res.status(400).json(jsonResponse(400, { error: 'Faltan campos obligatorios' }));
  }

  try {
    // Crear un nuevo usuario
    const nuevoUsuario = new Usuario({ nombre, correo, password });

    // Guardar en la base de datos
    await nuevoUsuario.save();

    res.status(201).json(jsonResponse(201, { message: 'Usuario registrado con éxito', usuario: nuevoUsuario }));
  } catch (error) {
    console.error(error);
    res.status(500).json(jsonResponse(500, { error: 'Error al registrar usuario' }));
  }
});

module.exports = router;
