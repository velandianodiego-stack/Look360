// Equivale a user_model.dart
export const mapUser = (j) => ({
  id: j.id,
  name: j.nombre ?? '',
  email: j.email ?? '',
  role: j.rol ?? 'user', // 'user' o 'admin'
  phone: j.telefono ?? '',
  address: j.direccion ?? '',
});
export const isAdmin = (user) => user?.role === 'admin';
