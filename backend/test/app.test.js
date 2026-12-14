const request = require('supertest');
const app = require('../src/app');

describe('API general', () => {
  test('GET /api/health devuelve el estado OK', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'OK',
      message: 'LOOK 360 API funcionando',
    });
  });

  test('rechaza una ruta inexistente con 404', async () => {
    const response = await request(app).get('/api/ruta-inexistente');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: 'Endpoint no encontrado' });
  });

  test('rechaza una ruta protegida sin token', async () => {
    const response = await request(app).get('/api/productos');

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message');
  });

  test('acepta solicitudes POST JSON', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'prueba@example.com', password: 'incorrecta' });

    expect([400, 401, 429]).toContain(response.status);
  });
});
