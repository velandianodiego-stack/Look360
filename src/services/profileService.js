import api from './api';
import { mapUser } from '../utils/userModel';

export const obtenerUsuarios = async () => (await api.get('/perfiles')).data.map(mapUser);
export const obtenerUsuario = async (id) => mapUser((await api.get(`/perfiles/${id}`)).data);
export const actualizarUsuario = async (id, u) =>
  mapUser((await api.patch(`/perfiles/${id}`, {
    nombre: u.name, telefono: u.phone, direccion: u.address, ...(u.role ? { rol: u.role } : {}),
  })).data);
export const eliminarUsuario = async (id) => (await api.delete(`/perfiles/${id}`)).data;
