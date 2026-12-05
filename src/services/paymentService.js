import api from './api';

// El servidor calcula el total: solo enviamos producto, talla y cantidad.
export const iniciarCheckout = async (items) => {
  const payload = items.map((i) => ({ producto_id: i.product.id, talla: i.size, cantidad: i.quantity }));
  const { data } = await api.post('/pagos/checkout', { items: payload });
  return data.checkoutUrl;
};

export const verificarPago = async (sessionId) => (await api.post('/pagos/verificar', { sessionId })).data;
