const mongoose = require('mongoose')

const ProductoSchema = new mongoose.Schema(
  {
    idProducto: {
      type: Number,
      required: true,
      unique: true
    },

    nombre: {
      type: String,
      required: true,
      maxlength: 50
    },

    descripcion: {
      type: String,
      maxlength: 100,
      default: null
    },

    ingredientes: {
      type: String,
      maxlength: 200,
      default: null
    },

    precio: {
      type: Number,
      required: true
    },

    imagen: {
      type: String,
      maxlength: 50,
      default: null
    },

    categoria: {
      type: Number,
      required: true
    },

    disponibilidad: {
      type: Boolean,
      default: true,
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Producto', ProductoSchema)
