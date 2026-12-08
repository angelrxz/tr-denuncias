const mongoose = require('mongoose');

const denunciaSchema = new mongoose.Schema({
  rutDenunciante: { type: String, required: true },
  tipo: { type: String, enum: ['maltrato', 'abandono'], required: true },
  animalId: { type: String, default: null },
  descripcionAnimal: {
    especie: { type: String, enum: ['perro', 'gato', 'otro'] },
    color: { type: String, maxlength: 50 },
    tamano: { type: String, enum: ['pequeno', 'mediano', 'grande'] },
    senas: { type: String, maxlength: 200 }
  },
  microchip: { type: String, default: null },
  descripcion: { type: String, required: true, minlength: 10, maxlength: 500 },
  ubicacion: { type: String, required: true, maxlength: 200 },
  estado: {
    type: String,
    enum: ['ingresada', 'asignada', 'en_terreno', 'resuelta', 'cerrada'],
    default: 'ingresada'
  },
  equipo: { type: String, default: null, maxlength: 50 },
  asignadoPor: { type: String, default: null },
  fechaAsignacion: { type: Date, default: null },
  observaciones: { type: String, default: null, maxlength: 500 },
  fechaCreacion: { type: Date, default: Date.now },
  fechaCierre: { type: Date, default: null }
}, { versionKey: false });

module.exports = mongoose.model('Denuncia', denunciaSchema);

// agregue observaciones con limite de 500 caracteres segun lo indica la regla rn-08 (Si observaciones falta, 
// está vacío o pasa los 500 caracteres $\rightarrow$ responde 400 (Bad Request).)
