import api from './api';

export const login = async (email, password) => (await api.post('/auth/login', { email, password })).data;
export const register = async (datos) => (await api.post('/auth/register', datos)).data;
export const obtenerMiPerfil = async () => (await api.get('/auth/me')).data;
export const enviarRecuperacion = async (email) => (await api.post('/auth/forgot-password', { email })).data;
export const restablecerPassword = async (access_token, password) =>
  (await api.post('/auth/reset-password', { access_token, password })).data;
