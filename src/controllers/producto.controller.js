const Producto = require('../models/Producto')

exports.obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find()

    res.json({
      ok: true,
      total: productos.length,
      productos
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ ok: false, error: 'Error al obtener productos' })
  }
}

exports.crearProducto = async (req, res) => {
  try {
    const nuevo = new Producto(req.body)
    await nuevo.save()

    res.json({
      ok: true,
      mensaje: 'Producto creado correctamente',
      producto: nuevo
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ ok: false, error: 'Error al crear producto' })
  }
}
