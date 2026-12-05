import api from './api';

export const obtenerDevoluciones = async () => (await api.get('/devoluciones')).data;
export const solicitarDevolucion = async (pedido_id, motivo) =>
  (await api.post('/devoluciones', { pedido_id, motivo })).data;
export const cambiarEstadoDevolucion = async (id, estado) =>
  (await api.patch(`/devoluciones/${id}/estado`, { estado })).data;
