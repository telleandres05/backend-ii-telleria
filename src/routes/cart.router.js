const express = require('express')
const router = express.Router()
const passport = require('passport')
const cartRepository = require('../repositories/cart.repository')
const productRepository = require('../repositories/product.repository')
const ticketRepository = require('../repositories/ticket.repository')
const { authorize } = require('../middlewares/authorization.middleware')

router.get('/:cid', async (req, res) => {
  try {
    const cart = await cartRepository.getCartById(req.params.cid)
    if (!cart) {
      return res.status(404).json({ error: 'Carrito no encontrado' })
    }
    res.json({ cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/:cid/products/:pid', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const { cid, pid } = req.params
    const { quantity = 1 } = req.body

    if (req.user.cart.toString() !== cid) {
      return res.status(403).json({ error: 'No puedes modificar este carrito' })
    }

    const product = await productRepository.getProductById(pid)
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' })
    }

    const cart = await cartRepository.addProductToCart(cid, pid, quantity)
    res.json({ message: 'Producto agregado al carrito', cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.delete('/:cid/products/:pid', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const { cid, pid } = req.params

    if (req.user.cart.toString() !== cid) {
      return res.status(403).json({ error: 'No puedes modificar este carrito' })
    }

    const cart = await cartRepository.removeProductFromCart(cid, pid)
    res.json({ message: 'Producto eliminado del carrito', cart })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/:cid/purchase', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const { cid } = req.params

    if (req.user.cart.toString() !== cid) {
      return res.status(403).json({ error: 'No puedes realizar esta compra' })
    }

    const cart = await cartRepository.getCartById(cid)
    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' })
    }

    const productsNotPurchased = []
    const productsToPurchase = []
    let totalAmount = 0

    for (const item of cart.products) {
      const product = await productRepository.getProductById(item.product._id)
      
      if (product.stock >= item.quantity) {
        productsToPurchase.push(item)
        totalAmount += product.price * item.quantity
      } else {
        productsNotPurchased.push(item.product._id)
      }
    }

    if (productsToPurchase.length === 0) {
      return res.status(400).json({ 
        error: 'No hay productos con stock suficiente',
        productsNotPurchased 
      })
    }

    for (const item of productsToPurchase) {
      await productRepository.updateProductStock(item.product._id, item.quantity)
    }

    const ticket = await ticketRepository.createTicket(totalAmount, req.user.email)

    const remainingProducts = cart.products.filter(item => 
      productsNotPurchased.includes(item.product._id.toString())
    )

    if (remainingProducts.length > 0) {
      cart.products = remainingProducts
      await cart.save()
    } else {
      await cartRepository.clearCart(cid)
    }

    res.json({
      message: 'Compra realizada',
      ticket,
      productsNotPurchased: productsNotPurchased.length > 0 ? productsNotPurchased : undefined
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router