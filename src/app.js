require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const productoRoutes = require('./routes/producto.routes')

const app = express()
const port = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Conexión a MongoDB
connectDB()

// Rutas
app.use('/api/productos', productoRoutes)

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`)
})
