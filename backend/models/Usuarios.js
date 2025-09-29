const mongoose = require('mongoose');
const FitlifeSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    correo: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

const FitlifeModel = mongoose.model('Usuarios', FitlifeSchema);

module.exports = FitlifeModel;
