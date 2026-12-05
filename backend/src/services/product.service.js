const productRepository = require('../repositories/product.repository');
const { text } = require('../validators');
const AppError = require('../utils/appError');

function validateProduct(body, partial = false) {
  const data = {};
  const invalid = (message) => { throw new AppError(400, message); };

  if (!partial || body.nombre !== undefined) {
    data.nombre = text(body.nombre, 150);
    if (!data.nombre) invalid('El nombre es requerido');
  }
  if (!partial || body.descripcion !== undefined) data.descripcion = text(body.descripcion, 2000);
  if (!partial || body.precio !== undefined) {
    data.precio = Number(body.precio);
    if (!Number.isFinite(data.precio) || data.precio < 0) invalid('Precio inválido');
  }
  if (!partial || body.stock !== undefined) {
    data.stock = Number(body.stock ?? 0);
    if (!Number.isInteger(data.stock) || data.stock < 0) invalid('Stock inválido');
  }
  if (!partial || body.imagen_url !== undefined) {
    data.imagen_url = text(body.imagen_url, 1000);
    if (data.imagen_url && !/^https?:\/\//i.test(data.imagen_url)) invalid('URL de imagen inválida');
  }
  if (!partial || body.categoria !== undefined) data.categoria = text(body.categoria, 80);
  if (!partial || body.tallas !== undefined) {
    if (!Array.isArray(body.tallas)) invalid('Las tallas deben ser una lista');
    data.tallas = body.tallas.map((size) => text(String(size), 10)).filter(Boolean);
  }
  return data;
}

exports.list = ({ search, category }) =>
  productRepository.list(text(search || '', 100), text(category || '', 80));

exports.getById = async (id) => {
  const product = await productRepository.findById(id);
  if (!product) throw new AppError(404, 'Producto no encontrado');
  return product;
};

exports.create = (body) => productRepository.create(validateProduct(body));

exports.update = async (id, body) => {
  const data = validateProduct(body, true);
  const fields = Object.keys(data);
  if (!fields.length) throw new AppError(400, 'Nada que actualizar');
  const product = await productRepository.update(id, data);
  if (!product) throw new AppError(404, 'Producto no encontrado');
  return product;
};

exports.delete = async (id) => {
  try {
    await productRepository.delete(id);
  } catch (error) {
    if (error.code === '23503') {
      throw new AppError(409, 'No se puede eliminar: el producto tiene pedidos asociados');
    }
    throw error;
  }
};

exports.validateProduct = validateProduct;
