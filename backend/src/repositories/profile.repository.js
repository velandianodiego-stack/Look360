const pool = require('../config/db');
const { withTransaction } = require('./transaction.repository');

const COLS = 'id, nombre, email, rol, telefono, direccion, created_at';

exports.list = async () => {
  const { rows } = await pool.query(`select ${COLS} from public.perfiles order by created_at desc`);
  return rows;
};

exports.findById = async (id) => {
  const { rows } = await pool.query(`select ${COLS} from public.perfiles where id = $1`, [id]);
  return rows[0] || null;
};

exports.update = async (id, data) => {
  const fields = Object.keys(data);
  const sets = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  const { rows } = await pool.query(
    `update public.perfiles set ${sets} where id = $${fields.length + 1} returning ${COLS}`,
    [...fields.map((field) => data[field]), id]
  );
  return rows[0] || null;
};

exports.deleteUser = (id) => withTransaction(async (client) => {
  await client.query('delete from auth.users where id = $1', [id]);
  await client.query('delete from public.perfiles where id = $1', [id]);
});
