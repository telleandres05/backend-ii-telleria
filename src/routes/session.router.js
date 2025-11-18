const express = require('express')
const router = express.Router()
const passport = require('passport')
const bcrypt = require('bcrypt')
const userRepository = require('../repositories/user.repository')
const cartRepository = require('../repositories/cart.repository')
const passwordService = require('../services/password.service')
const { generateToken } = require('../utils/jwt.util')
const UserDTO = require('../dto/user.dto')

router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body

    const existingUser = await userRepository.getUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({ error: 'El usuario ya existe' })
    }

    const hashedPassword = bcrypt.hashSync(password, 10)
    const newCart = await cartRepository.createCart()

    const newUser = await userRepository.createUser({
      first_name,
      last_name,
      email,
      age,
      password: hashedPassword,
      cart: newCart._id,
      role: 'user'
    })

    res.status(201).json({ message: 'Usuario registrado exitosamente', user: new UserDTO(newUser) })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await userRepository.getUserByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }

    const isValidPassword = bcrypt.compareSync(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }

    const token = generateToken({
      id: user._id,
      email: user.email,
      role: user.role
    })

    res.json({ message: 'Login exitoso', token })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/current', passport.authenticate('current', { session: false }), (req, res) => {
  const userDTO = new UserDTO(req.user)
  res.json({ user: userDTO })
})

router.post('/request-password-reset', async (req, res) => {
  try {
    const { email } = req.body
    const result = await passwordService.requestPasswordReset(email)
    res.json(result)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body
    const result = await passwordService.resetPassword(token, newPassword)
    res.json(result)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

module.exports = router