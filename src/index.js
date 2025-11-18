const express = require('express')
const mongoose = require('mongoose')
const passport = require('./config/passport.config')
const config = require('./config/env')

const sessionRouter = require('./routes/session.router')
const productRouter = require('./routes/product.router')
const cartRouter = require('./routes/cart.router')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(passport.initialize())

mongoose.connect(config.mongoUri)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error al conectar a MongoDB:', err))

app.use('/api/sessions', sessionRouter)
app.use('/api/products', productRouter)
app.use('/api/carts', cartRouter)

app.get('/reset-password', (req, res) => {
  res.send(`
    <html>
      <head><title>Restablecer Contraseña</title></head>
      <body>
        <h1>Restablecer Contraseña</h1>
        <form id="resetForm">
          <input type="password" id="password" placeholder="Nueva contraseña" required>
          <button type="submit">Restablecer</button>
        </form>
        <div id="message"></div>
        <script>
          const token = new URLSearchParams(window.location.search).get('token')
          document.getElementById('resetForm').addEventListener('submit', async (e) => {
            e.preventDefault()
            const password = document.getElementById('password').value
            try {
              const response = await fetch('/api/sessions/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, newPassword: password })
              })
              const data = await response.json()
              document.getElementById('message').innerText = data.message || data.error
            } catch (error) {
              document.getElementById('message').innerText = 'Error al restablecer contraseña'
            }
          })
        </script>
      </body>
    </html>
  `)
})

app.listen(config.port, () => {
  console.log(`Servidor corriendo en puerto ${config.port}`)
})

module.exports = app