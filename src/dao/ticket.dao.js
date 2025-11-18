const Ticket = require('../models/ticket.model')

class TicketDAO {
  async create(ticketData) {
    return await Ticket.create(ticketData)
  }

  async findById(id) {
    return await Ticket.findById(id)
  }

  async findByPurchaser(email) {
    return await Ticket.find({ purchaser: email })
  }

  async findAll() {
    return await Ticket.find()
  }
}

module.exports = new TicketDAO()