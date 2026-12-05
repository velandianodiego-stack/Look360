const pool = require('../config/db');

exports.listForUser = async (user) => {
  const isAdmin = user.rol === 'admin';
  const { rows } = await pool.query(
    `select * from public.devoluciones
      where ($1::boolean or usuario_id = $2)
      order by fecha desc`,
    [isAdmin, user.id]
  );
  return rows;
};

exports.findPaidOrderForUser = async (orderId, userId) => {
  const result = await pool.query(
    `select id from public.pedidos where id = $1 and usuario_id = $2 and estado = 'pagado'`,
    [orderId, userId]
  );
  return result.rows[0] || null;
};

exports.hasExistingForOrder = async (orderId) => {
  const result = await pool.query('select 1 from public.devoluciones where pedido_id = $1', [orderId]);
  return Boolean(result.rows[0]);
};

exports.create = async (orderId, userId, reason) => {
  const { rows } = await pool.query(
    `insert into public.devoluciones (pedido_id, usuario_id, motivo, estado)
     values ($1, $2, $3, 'pendiente') returning *`,
    [orderId, userId, reason]
  );
  return rows[0];
};

exports.updateStatus = async (id, status) => {
  const { rows } = await pool.query(
    'update public.devoluciones set estado = $1 where id = $2 returning *',
    [status, id]
  );
  return rows[0] || null;
};
