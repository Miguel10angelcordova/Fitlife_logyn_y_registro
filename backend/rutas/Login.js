// rutas/Login.js
const router = require('express').Router();
const FitlifeModel = require('../models/Usuarios'); // tu modelo de MongoDB
const { jsonResponse } = require('../lib/jsonResponse');

router.post("/", async (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json(jsonResponse(400, { error: "Faltan campos obligatorios" }));
  }

  try {
    // Buscar usuario por correo
    const user = await FitlifeModel.findOne({ correo });

    if (!user) {
      return res.status(401).json(jsonResponse(401, { error: "Usuario no encontrado" }));
    }

    // Verificar contraseña
    if (user.password !== password) {
      return res.status(401).json(jsonResponse(401, { error: "Contraseña incorrecta" }));
    }

    // Generar token (puedes usar JWT si quieres)
    const accessToken = "access_Token";

    res.status(200).json(
      jsonResponse(200, { user: { id: user._id, correo: user.correo, nombre: user.nombre }, accessToken })
    );
  } catch (err) {
    console.error(err);
    res.status(500).json(jsonResponse(500, { error: "Error del servidor" }));
  }
});

module.exports = router;
