const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const config = require('../config/env')
const userRepository = require('../repositories/user.repository')
const emailService = require('./email.service')

class PasswordService {
  async requestPasswordReset(email) {
    const user = await userRepository.getUserByEmail(email)
    if (!user) {
      throw new Error('Usuario no encontrado')
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      config.jwtSecret,
      { expiresIn: '1h' }
    )

    await emailService.sendPasswordResetEmail(email, token)
    return { message: 'Correo de recuperación enviado' }
  }

  async resetPassword(token, newPassword) {
    try {
      const decoded = jwt.verify(token, config.jwtSecret)
      const user = await userRepository.getUserById(decoded.userId)

      if (!user) {
        throw new Error('Usuario no encontrado')
      }

      const isSamePassword = bcrypt.compareSync(newPassword, user.password)
      if (isSamePassword) {
        throw new Error('No puedes usar la misma contraseña anterior')
      }

      const hashedPassword = bcrypt.hashSync(newPassword, 10)
      await userRepository.updateUser(user._id, { password: hashedPassword })

      return { message: 'Contraseña actualizada exitosamente' }
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('El enlace ha expirado')
      }
      throw error
    }
  }
}

module.exports = new PasswordService()