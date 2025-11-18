const cartDAO = require('../dao/cart.dao')

class CartRepository {
  async createCart() {
    return await cartDAO.create()
  }

  async getCartById(id) {
    return await cartDAO.findById(id)
  }

  async addProductToCart(cartId, productId, quantity) {
    return await cartDAO.addProduct(cartId, productId, quantity)
  }

  async removeProductFromCart(cartId, productId) {
    return await cartDAO.removeProduct(cartId, productId)
  }

  async clearCart(cartId) {
    return await cartDAO.clear(cartId)
  }

  async deleteCart(id) {
    return await cartDAO.delete(id)
  }
}

module.exports = new CartRepository()