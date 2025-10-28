import { Router } from "express"

const router = Router()

router.get('/', (req, res) => {
    res.status(200).json({ message: 'Todos los productos' })
})

router.get('/:id', (req, res) => {
    res.status(200).json({ message: 'Un producto' })
})

export default router