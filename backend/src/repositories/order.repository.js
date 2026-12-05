const pool = require('../config/db');

exports.listForUser = async (user) => {
  const isAdmin = user.rol === 'admin';
  const { rows } = await pool.query(
    `select p.*,
            pe.nombre as usuario_nombre,
            pe.email  as usuario_email,
            coalesce(json_agg(json_build_object(
              'producto_id', i.producto_id,
              'nombre_producto', i.nombre_producto,
              'talla', i.talla,
              'cantidad', i.cantidad,
              'precio_unitario', i.precio_unitario,
              'imagen_url', pr.imagen_url
            )) filter (where i.pedido_id is not null), '[]') as items,
            (select d.estado from public.devoluciones d
              where d.pedido_id = p.id order by d.fecha desc limit 1) as devolucion_estado
       from public.pedidos p
       left join public.perfiles pe on pe.id = p.usuario_id
       left join public.pedido_items i on i.pedido_id = p.id
       left join public.productos pr on pr.id = i.producto_id
      where p.estado = 'pagado'
        and p.stripe_payment_id is not null
        and ($1::boolean or p.usuario_id = $2)
      group by p.id, pe.nombre, pe.email
      order by p.fecha desc`,
    [isAdmin, user.id]
  );
  return rows;
};

exports.createPending = async (client, userId, total) => {
  const { rows: [order] } = await client.query(
    `insert into public.pedidos (usuario_id, total, estado) values ($1, $2, 'pendiente') returning id`,
    [userId, total]
  );
  return order;
};

exports.addItems = async (client, orderId, lines) => {
  for (const line of lines) {
    await client.query(
      `insert into public.pedido_items (pedido_id, producto_id, nombre_producto, talla, cantidad, precio_unitario)
       values ($1,$2,$3,$4,$5,$6)`,
      [orderId, line.producto_id, line.nombre, line.talla, line.cantidad, line.precio]
    );
  }
};

exports.markPaidAndDecrementStock = async (client, { paymentIntent, orderId, userId }) => {
  const { rows } = await client.query(
    `update public.pedidos set estado = 'pagado', stripe_payment_id = $1
      where id = $2 and usuario_id = $3 and estado = 'pendiente' returning id`,
    [paymentIntent, orderId, userId]
  );
  if (!rows[0]) return false;

  await client.query(
    `update public.productos p set stock = greatest(p.stock - i.cantidad, 0)
       from (select producto_id, sum(cantidad)::int as cantidad
               from public.pedido_items where pedido_id = $1 group by producto_id) i
      where p.id = i.producto_id`,
    [orderId]
  );
  return true;
};
