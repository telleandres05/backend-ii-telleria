import { Router } from "express"
import passport from "passport"
import { generateToken } from "../utils/jwt.util.js"
import { passportCall } from "../middlewares/auth.middleware.js"

const router = Router()

router.post('/register', passport.authenticate('register', { session: false }), (req, res) => {
    res.status(201).json({ 
        message: 'Usuario registrado exitosamente', 
        user: {
            id: req.user._id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            role: req.user.role
        }
    })
})

router.post('/login', passport.authenticate('login', { session: false }), (req, res) => {
    const token = generateToken(req.user)
    
    res.cookie('token', token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000
    })
    
    res.status(200).json({ 
        message: 'Login exitoso',
        token,
        user: {
            id: req.user._id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            role: req.user.role
        }
    })
})

router.get('/current', passportCall('current'), (req, res) => {
    res.status(200).json({
        message: 'Usuario actual',
        user: req.user
    })
})

router.post('/logout', (req, res) => {
    res.clearCookie('token')
    res.status(200).json({ message: 'Logout exitoso' })
})

export default router