const userDAO = require('../dao/user.dao')

class UserRepository {
  async createUser(userData) {
    return await userDAO.create(userData)
  }

  async getUserById(id) {
    return await userDAO.findById(id)
  }

  async getUserByEmail(email) {
    return await userDAO.findByEmail(email)
  }

  async getAllUsers() {
    return await userDAO.findAll()
  }

  async updateUser(id, userData) {
    return await userDAO.update(id, userData)
  }

  async deleteUser(id) {
    return await userDAO.delete(id)
  }
}

module.exports = new UserRepository()