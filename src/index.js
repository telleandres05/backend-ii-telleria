import express from "express"
import mongoose from "mongoose"
import cookieParser from "cookie-parser"
import passport from "passport"


import usersRoutes from "./routes/user.router.js"
import productsRoutes from "./routes/product.router.js"
import sessionsRoutes from "./routes/session.router.js"
import { initializePassport } from "./config/passport.config.js"
import envs from "./config/env.js"

const app = express()

const PORT = process.env.PORT

const URL = process.env.URL

const connectDB = async (URL) => {
    try {
        await mongoose.connect(URL)
        console.log('Conexión exitosa a MongoDB')
    } catch (error) {
        console.error('Error de conexión:', error)
    }
}

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

initializePassport()
app.use(passport.initialize())

app.get('/', (req, res) => {
    res.send('HOME')
})

app.use('/api/sessions', sessionsRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/products', productsRoutes)

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' })
})

connectDB(URL)

app.listen(app.get('PORT'), () => {
    console.log(`Servidor escuchando en puerto ${PORT}`)
})