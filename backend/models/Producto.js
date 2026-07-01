const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre:        { type: String, required: true, trim: true },
  descripcion:   { type: String, trim: true, default: '' },
  precio:        { type: Number, required: true, min: 0 },
  cantidad:      { type: Number, required: true, min: 0, default: 0 },
  categoria:     { type: String, trim: true, default: 'general' },
  fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Producto', productoSchema);