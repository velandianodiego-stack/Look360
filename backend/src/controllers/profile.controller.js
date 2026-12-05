const profileService = require('../services/profile.service');

exports.list = async (req, res) => {
  res.json(await profileService.list());
};

exports.getById = async (req, res) => {
  res.json(await profileService.getById(req.params.id));
};

exports.update = async (req, res) => {
  res.json(await profileService.update(req.params.id, req.user, req.body));
};

exports.delete = async (req, res) => {
  await profileService.delete(req.params.id, req.user);
  res.status(204).send();
};
