const profileRepository = require('../repositories/profile.repository');
const { text } = require('../validators');
const AppError = require('../utils/appError');

exports.list = () => profileRepository.list();

exports.getById = async (id) => {
  const profile = await profileRepository.findById(id);
  if (!profile) throw new AppError(404, 'Perfil no encontrado');
  return profile;
};

exports.update = async (id, actor, body) => {
  const isAdmin = actor.rol === 'admin';
  if (!isAdmin && actor.id !== id) {
    throw new AppError(403, 'No tienes permiso para editar este perfil');
  }

  const data = {};
  if (body.nombre !== undefined) {
    data.nombre = text(body.nombre, 100);
    if (!data.nombre) throw new AppError(400, 'El nombre no puede estar vacío');
  }
  if (body.telefono !== undefined) data.telefono = text(body.telefono, 30);
  if (body.direccion !== undefined) data.direccion = text(body.direccion, 300);
  if (body.rol !== undefined) {
    if (!isAdmin) throw new AppError(403, 'Solo un administrador puede cambiar roles');
    if (!['user', 'admin'].includes(body.rol)) throw new AppError(400, 'Rol inválido');
    if (id === actor.id && body.rol !== 'admin') {
      throw new AppError(400, 'No puedes quitarte el rol de administrador a ti mismo');
    }
    data.rol = body.rol;
  }
  if (!Object.keys(data).length) throw new AppError(400, 'Nada que actualizar');

  const profile = await profileRepository.update(id, data);
  if (!profile) throw new AppError(404, 'Perfil no encontrado');
  return profile;
};

exports.delete = async (id, actor) => {
  if (id === actor.id) throw new AppError(400, 'No puedes eliminar tu propia cuenta');
  try {
    await profileRepository.deleteUser(id);
  } catch (error) {
    if (error.code === '23503') {
      throw new AppError(409, 'No se puede eliminar: el usuario tiene pedidos o devoluciones');
    }
    throw error;
  }
};
