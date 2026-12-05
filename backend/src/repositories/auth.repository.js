const pool = require('../config/db');

const PERFIL = 'select id, nombre, email, rol, telefono, direccion, created_at from public.perfiles where id = $1';

exports.findProfileById = async (id) => {
  const { rows } = await pool.query(PERFIL, [id]);
  return rows[0] || null;
};

exports.updatePhone = (id, phone) =>
  pool.query('update public.perfiles set telefono = $1 where id = $2', [phone, id]);
