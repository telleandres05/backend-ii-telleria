import passport from "passport"
import { Strategy as LocalStrategy } from "passport-local"
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt"
import userModel from "../models/user.model.js"
import envs from "./env.js"

const JWT_SECRET = process.env.JWT_SECRET

const cookieExtractor = (req) => {
    let token = null
    if (req && req.cookies) {
        token = req.cookies['token']
    }
    return token
}

export const initializePassport = () => {
    
    passport.use('register', new LocalStrategy({
        usernameField: 'email',
        passReqToCallback: true
    }, async (req, email, password, done) => {
        try {
            const { first_name, last_name, age, role } = req.body
            
            const existingUser = await userModel.findOne({ email })
            if (existingUser) {
                return done(null, false, { message: 'El usuario ya existe' })
            }

            const newUser = await userModel.create({
                first_name,
                last_name,
                email,
                age,
                password,
                role: role || 'user'
            })

            return done(null, newUser)
        } catch (error) {
            return done(error)
        }
    }))

    passport.use('login', new LocalStrategy({
        usernameField: 'email'
    }, async (email, password, done) => {
        try {
            const user = await userModel.findOne({ email })
            
            if (!user) {
                return done(null, false, { message: 'Usuario no encontrado' })
            }

            if (!user.comparePassword(password)) {
                return done(null, false, { message: 'Contraseña incorrecta' })
            }

            return done(null, user)
        } catch (error) {
            return done(error)
        }
    }))

    passport.use('jwt', new JwtStrategy({
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: JWT_SECRET
    }, async (jwt_payload, done) => {
        try {
            const user = await userModel.findById(jwt_payload.id)
            if (!user) {
                return done(null, false)
            }
            return done(null, user)
        } catch (error) {
            return done(error)
        }
    }))

    passport.use('current', new JwtStrategy({
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: JWT_SECRET
    }, async (jwt_payload, done) => {
        try {
            return done(null, jwt_payload)
        } catch (error) {
            return done(error)
        }
    }))
}