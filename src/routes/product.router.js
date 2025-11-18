const express = require('express')
const router = express.Router()
const passport = require('passport')
const productRepository = require('../repositories/product.repository')
const { authorize } = require('../middlewares/authorization.middleware')

router.get('/', async (req, res) => {
  try {
    const products = await productRepository.getAllProducts()
    res.json({ products })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const product = await productRepository.getProductById(req.params.id)
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' })
    }
    res.json({ product })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.createProduct(req.body)
    res.status(201).json({ message: 'Producto creado', product })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.put('/:id', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.updateProduct(req.params.id, req.body)
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' })
    }
    res.json({ message: 'Producto actualizado', product })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.delete('/:id', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.deleteProduct(req.params.id)
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' })
    }
    res.json({ message: 'Producto eliminado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router