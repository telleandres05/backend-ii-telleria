const nodemailer = require('nodemailer')
const config = require('./env')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: config.email.user,
    pass: config.email.password
  }
})

module.exports = transporter