const pool = require('../config/db');

exports.list = async (search, category) => {
  const { rows } = await pool.query(
    `select * from public.productos
      where ($1 = '' or nombre ilike '%' || $1 || '%')
        and ($2 = '' or $2 = 'Todas' or categoria = $2)
      order by nombre`,
    [search, category]
  );
  return rows;
};

exports.findById = async (id) => {
  const { rows } = await pool.query('select * from public.productos where id = $1', [id]);
  return rows[0] || null;
};

exports.create = async (data) => {
  const { rows } = await pool.query(
    `insert into public.productos (nombre, descripcion, precio, imagen_url, categoria, tallas, stock)
     values ($1,$2,$3,$4,$5,$6,$7) returning *`,
    [data.nombre, data.descripcion, data.precio, data.imagen_url, data.categoria, data.tallas, data.stock]
  );
  return rows[0];
};

exports.update = async (id, data) => {
  const fields = Object.keys(data);
  const sets = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  const { rows } = await pool.query(
    `update public.productos set ${sets} where id = $${fields.length + 1} returning *`,
    [...fields.map((field) => data[field]), id]
  );
  return rows[0] || null;
};

exports.delete = (id) => pool.query('delete from public.productos where id = $1', [id]);

exports.findCheckoutProducts = async (ids) => {
  const { rows } = await pool.query(
    'select id, nombre, precio, stock, tallas from public.productos where id = any($1::uuid[])',
    [ids]
  );
  return rows;
};
