const authService = require('../services/auth.service');

exports.register = async (req, res) => {
  await authService.register(req.body);
  res.status(201).json({ message: 'Cuenta creada correctamente' });
};

exports.login = async (req, res) => {
  res.json(await authService.login(req.body));
};

exports.getProfile = async (req, res) => {
  res.json(await authService.getProfile(req.user.id));
};

exports.requestPasswordRecovery = async (req, res) => {
  await authService.requestPasswordRecovery(req.body.email);
  res.json({ message: 'Si el correo existe, recibirás un enlace para cambiar la contraseña.' });
};

exports.resetPassword = async (req, res) => {
  await authService.resetPassword(req.body);
  res.json({ message: 'Contraseña actualizada correctamente' });
};
