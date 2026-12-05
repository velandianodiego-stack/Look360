const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await pool.query('select 1');
    console.log('Conexión con Supabase establecida');
    app.listen(PORT, () => {
      console.log(`API:     http://localhost:${PORT}/api`);
      console.log(`Swagger: http://localhost:${PORT}/api-docs`);
    });
  } catch (e) {
    console.error('No se pudo conectar con Supabase:', e.message);
    process.exit(1);
  }
})();
