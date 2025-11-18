const Product = require('../models/product.model')

class ProductDAO {
  async create(productData) {
    return await Product.create(productData)
  }

  async findById(id) {
    return await Product.findById(id)
  }

  async findAll() {
    return await Product.find()
  }

  async update(id, productData) {
    return await Product.findByIdAndUpdate(id, productData, { new: true })
  }

  async delete(id) {
    return await Product.findByIdAndDelete(id)
  }

  async updateStock(id, quantity) {
    return await Product.findByIdAndUpdate(
      id,
      { $inc: { stock: -quantity } },
      { new: true }
    )
  }
}

module.exports = new ProductDAO()