const transporter = require('../config/mailer.config')
const config = require('../config/env')

class EmailService {
  async sendPasswordResetEmail(email, token) {
    const resetLink = `${config.frontendUrl}/reset-password?token=${token}`
    
    const mailOptions = {
      from: config.email.from,
      to: email,
      subject: 'Recuperación de Contraseña',
      html: `
        <h1>Recuperación de Contraseña</h1>
        <p>Has solicitado restablecer tu contraseña.</p>
        <p>Haz clic en el siguiente botón para continuar:</p>
        <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Restablecer Contraseña</a>
        <p>Este enlace expirará en 1 hora.</p>
        <p>Si no solicitaste este cambio, ignora este correo.</p>
      `
    }

    return await transporter.sendMail(mailOptions)
  }
}

module.exports = new EmailService()