const productDAO = require('../dao/product.dao')

class ProductRepository {
  async createProduct(productData) {
    return await productDAO.create(productData)
  }

  async getProductById(id) {
    return await productDAO.findById(id)
  }

  async getAllProducts() {
    return await productDAO.findAll()
  }

  async updateProduct(id, productData) {
    return await productDAO.update(id, productData)
  }

  async deleteProduct(id) {
    return await productDAO.delete(id)
  }

  async updateProductStock(id, quantity) {
    return await productDAO.updateStock(id, quantity)
  }
}

module.exports = new ProductRepository()