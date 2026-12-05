const paymentService = require('../services/payment.service');

exports.crearCheckout = async (req, res) => {
  res.json(await paymentService.createCheckout(req.user.id, req.body.items));
};

exports.verificarPago = async (req, res) => {
  res.json(await paymentService.verifyCheckout(req.user.id, req.body.sessionId));
};
