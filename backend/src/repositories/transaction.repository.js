const pool = require('../config/db');

exports.withTransaction = async (work) => {
  const client = await pool.connect();
  try {
    await client.query('begin');
    const result = await work(client);
    await client.query('commit');
    return result;
  } catch (error) {
    try {
      await client.query('rollback');
    } catch (rollbackError) {
      console.error('No se pudo revertir la transacción:', rollbackError.message);
    }
    throw error;
  } finally {
    client.release();
  }
};
