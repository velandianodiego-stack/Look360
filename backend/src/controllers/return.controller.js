const returnService = require('../services/return.service');

exports.list = async (req, res) => {
  res.json(await returnService.listForUser(req.user));
};

exports.create = async (req, res) => {
  res.status(201).json(await returnService.request(req.user.id, req.body));
};

exports.updateStatus = async (req, res) => {
  res.json(await returnService.updateStatus(req.params.id, req.body.estado));
};
