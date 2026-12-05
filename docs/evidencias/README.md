# Evidencias para el SENA

Guarda aquí las capturas (nombres según `docs/pruebas.md`) y, además:

1. `swagger.png`: la página `/api-docs` con todos los endpoints.
2. `estructura-backend.png` y `estructura-frontend.png`: explorador de VS Code.
3. `supabase-tablas.png`: tablas `pedidos` y `pedido_items` con un pedido pagado.
4. `stripe-dashboard.png`: el pago de prueba en el panel de Stripe (modo test).
5. `react-consume-api.png`: pestaña Network del navegador mostrando una llamada a `/api/productos` con el encabezado Authorization.
6. `codigo-seguridad.png`: `middleware/auth.js` y `app.js` con Helmet, CORS y rate limit.

Criterio del SENA que demuestran:
- API REST con seguridad → 1, 5, 6 y las pruebas 5, 6, 14, 15.
- Frontend web consumiendo la API (≥ 80 % de la codificación) → 2, 5 y las pruebas 9 a 13.
