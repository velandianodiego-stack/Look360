const orderRepository = require('../repositories/order.repository');

exports.listForUser = (user) => orderRepository.listForUser(user);
