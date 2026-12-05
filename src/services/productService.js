import api from './api';
import { mapProduct } from '../utils/productModel';

export const obtenerProductos = async ({ search = '', categoria = '' } = {}) => {
  const { data } = await api.get('/productos', { params: { search, categoria } });
  return data.map(mapProduct);
};
export const obtenerProducto = async (id) => mapProduct((await api.get(`/productos/${id}`)).data);
export const crearProducto = async (p) =>
  (await api.post('/productos', {
    nombre: p.name, descripcion: p.description, precio: p.price,
    imagen_url: p.imageUrl, categoria: p.category, tallas: p.sizes, stock: p.stock,
  })).data;
export const editarProducto = async (id, cambios) => (await api.patch(`/productos/${id}`, cambios)).data;
export const eliminarProducto = async (id) => (await api.delete(`/productos/${id}`)).data;
