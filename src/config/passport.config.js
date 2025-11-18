const passport = require('passport')
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt')
const config = require('./env')
const userRepository = require('../repositories/user.repository')

const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwtSecret
}

passport.use('current', new JwtStrategy(jwtOptions, async (payload, done) => {
  try {
    const user = await userRepository.getUserById(payload.id)
    if (!user) {
      return done(null, false)
    }
    return done(null, user)
  } catch (error) {
    return done(error, false)
  }
}))

module.exports = passport