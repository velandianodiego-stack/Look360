import api from './api';
import { mapOrder } from '../utils/orderModel';

export const obtenerPedidos = async () => (await api.get('/pedidos')).data.map(mapOrder);
