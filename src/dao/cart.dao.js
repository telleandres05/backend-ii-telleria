const Cart = require('../models/cart.model')

class CartDAO {
  async create() {
    return await Cart.create({ products: [] })
  }

  async findById(id) {
    return await Cart.findById(id).populate('products.product')
  }

  async addProduct(cartId, productId, quantity) {
    const cart = await Cart.findById(cartId)
    const productIndex = cart.products.findIndex(
      p => p.product.toString() === productId
    )

    if (productIndex > -1) {
      cart.products[productIndex].quantity += quantity
    } else {
      cart.products.push({ product: productId, quantity })
    }

    return await cart.save()
  }

  async removeProduct(cartId, productId) {
    return await Cart.findByIdAndUpdate(
      cartId,
      { $pull: { products: { product: productId } } },
      { new: true }
    )
  }

  async clear(cartId) {
    return await Cart.findByIdAndUpdate(
      cartId,
      { products: [] },
      { new: true }
    )
  }

  async delete(id) {
    return await Cart.findByIdAndDelete(id)
  }
}

module.exports = new CartDAO()