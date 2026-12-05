// Equivale a product_model.dart
export const mapProduct = (j) => ({
  id: j.id,
  name: j.nombre ?? '',
  description: j.descripcion ?? '',
  price: Number(j.precio),
  imageUrl: j.imagen_url ?? '',
  category: j.categoria ?? '',
  sizes: j.tallas ?? [],
  stock: j.stock ?? 0,
});
