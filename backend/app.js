const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require('mongoose');
const FitlifeModel = require('./models/Usuarios');
require('dotenv').config();

const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/register', require('./rutas/Register'));
app.use('/api/login', require('./rutas/Login'));
app.use('/api/landing', require('./rutas/Landing'));


app.get("/", (req, res) => {
  res.send("Hello mundo");
});


app.post("/api/login", (req, res) => {
  const { correo, password } = req.body;
  FitlifeModel.findOne({ correo, password })
    .then(Usuarios => {
      if (Usuarios) {
        res.json({ message: "Inicio de sesión exitoso", Usuarios });
      } else {
        res.status(401).json({ message: "Credenciales inválidas" });
      }
    })
    .catch(err => res.status(500).json({ message: "Error en el servidor", error: err }));
});

app.post("/api/register", (req, res) => {
  const { nombre, correo, password } = req.body;
  FitlifeModel.create(req.body)
  .then(Usuarios => res.json(Usuarios))
  .catch(err => res.status(400).json('Error: ' + err));
  const nuevoUsuario = new FitlifeModel({
    nombre,
    correo,
    password
  });

  nuevoUsuario.save()
    .then(() => {
      res.status(201).json({ message: "Usuario registrado correctamente" });
    })
    .catch((error) => {
      console.error("Error al registrar usuario:", error);
      res.status(500).json({ message: "Error al registrar usuario" });
    });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

mongoose.connect("mongodb://127.0.0.1:27017/Fitlife")
  .then(() => {
    console.log("Conectado a la base de datos");
  })
  .catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
  });
