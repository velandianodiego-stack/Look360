const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.isUuid = (v) => typeof v === 'string' && UUID.test(v);
exports.isEmail = (v) => typeof v === 'string' && v.length <= 254 && EMAIL.test(v);
exports.text = (v, max = 255) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
exports.isPositiveInt = (v) => Number.isInteger(v) && v > 0;

// Middleware: valida que :id sea un UUID
exports.validarId = (req, res, next) => {
  if (!UUID.test(req.params.id)) return res.status(400).json({ message: 'ID inválido' });
  next();
};
