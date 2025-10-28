import { Router } from "express"
import userModel from "../models/user.model.js"
import { passportCall, authorization } from "../middlewares/auth.middleware.js"

const router = Router()

router.get('/', passportCall('jwt'), authorization(['admin']), async (req, res) => {
    try {
        const users = await userModel.find().select('-password')
        res.status(200).json({ message: 'Todos los usuarios', payload: users })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.get('/:id', passportCall('jwt'), async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id).select('-password')
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' })
        }
        res.status(200).json({ message: 'Un usuario', payload: user })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

export default router