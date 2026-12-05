const productService = require('../services/product.service');

exports.list = async (req, res) => {
  res.json(await productService.list({ search: req.query.search, category: req.query.categoria }));
};

exports.getById = async (req, res) => {
  res.json(await productService.getById(req.params.id));
};

exports.create = async (req, res) => {
  res.status(201).json(await productService.create(req.body));
};

exports.update = async (req, res) => {
  res.json(await productService.update(req.params.id, req.body));
};

exports.delete = async (req, res) => {
  await productService.delete(req.params.id);
  res.status(204).send();
};
