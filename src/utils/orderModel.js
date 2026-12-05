// Equivale a order_model.dart (OrderItemModel + OrderModel)
export const mapOrderItem = (i) => ({
  nombreProducto: i.nombre_producto ?? '',
  talla: i.talla ?? '',
  cantidad: i.cantidad ?? 1,
  precioUnitario: Number(i.precio_unitario),
  imagenUrl: i.imagen_url ?? '',
});

export const mapOrder = (j) => ({
  id: j.id,
  total: Number(j.total),
  estado: j.estado ?? 'pendiente',
  fecha: j.fecha,
  usuarioNombre: j.usuario_nombre || j.usuario_email || 'Usuario',
  devolucionEstado: j.devolucion_estado ?? null, // null = sin devolución
  items: (j.items ?? []).map(mapOrderItem),
});
