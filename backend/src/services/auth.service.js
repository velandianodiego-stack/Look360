const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/auth.repository');
const { isEmail, text } = require('../validators');
const AppError = require('../utils/appError');
const supabaseAuth = require('./supabaseAuth.service');

const validateCredentials = (email, password) => {
  const normalizedEmail = text(email, 254).toLowerCase();
  if (!isEmail(normalizedEmail) || typeof password !== 'string' || !password) {
    throw new AppError(400, 'Email y contraseña requeridos');
  }
  return normalizedEmail;
};

exports.register = async ({ nombre, email, password, telefono }) => {
  const name = text(nombre, 100);
  const normalizedEmail = text(email, 254).toLowerCase();
  const phone = text(telefono, 30);
  if (!name) throw new AppError(400, 'El nombre es requerido');
  if (!isEmail(normalizedEmail)) throw new AppError(400, 'Correo inválido');
  if (typeof password !== 'string' || password.length < 6 || password.length > 72) {
    throw new AppError(400, 'La contraseña debe tener entre 6 y 72 caracteres');
  }

  try {
    const data = await supabaseAuth.signUp(normalizedEmail, password, { nombre: name, telefono: phone });
    const userId = data.user?.id || data.id;
    if (userId && phone) await authRepository.updatePhone(userId, phone);
  } catch (error) {
    throw new AppError(error.status && error.status < 500 ? 400 : 502, error.message);
  }
};

exports.login = async ({ email, password }) => {
  const normalizedEmail = validateCredentials(email, password);
  let session;
  try {
    session = await supabaseAuth.signIn(normalizedEmail, password);
  } catch (error) {
    const message = /confirm/i.test(error.message)
      ? 'Debes confirmar tu correo antes de ingresar'
      : 'Credenciales inválidas';
    throw new AppError(401, message);
  }

  const profile = await authRepository.findProfileById(session.user.id);
  if (!profile) throw new AppError(403, 'Tu cuenta no tiene perfil. Contacta al administrador.');

  const token = jwt.sign({ id: profile.id, rol: profile.rol }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES || '8h',
  });
  return { token, usuario: profile };
};

exports.getProfile = async (userId) => {
  const profile = await authRepository.findProfileById(userId);
  if (!profile) throw new AppError(404, 'Perfil no encontrado');
  return profile;
};

exports.requestPasswordRecovery = async (email) => {
  const normalizedEmail = text(email, 254).toLowerCase();
  if (!isEmail(normalizedEmail)) throw new AppError(400, 'Correo inválido');
  try {
    await supabaseAuth.recover(normalizedEmail, `${process.env.FRONTEND_URL}/reset-password`);
  } catch (error) {
    console.error('recover:', error.message);
  }
};

exports.resetPassword = async ({ access_token: accessToken, password }) => {
  if (typeof accessToken !== 'string' || !accessToken) throw new AppError(400, 'Token requerido');
  if (typeof password !== 'string' || password.length < 6 || password.length > 72) {
    throw new AppError(400, 'La contraseña debe tener entre 6 y 72 caracteres');
  }
  try {
    await supabaseAuth.updatePassword(accessToken, password);
  } catch {
    throw new AppError(400, 'El enlace es inválido o expiró. Solicita uno nuevo.');
  }
};
