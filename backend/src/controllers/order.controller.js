const orderService = require('../services/order.service');

exports.list = async (req, res) => {
  res.json(await orderService.listForUser(req.user));
};
