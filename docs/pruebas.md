# Plan de pruebas

Herramientas: Swagger (`http://localhost:3000/api-docs`), Postman y el navegador.
Marca cada prueba y guarda la captura en `docs/evidencias/` con el nombre indicado.

| # | Prueba | Cómo hacerla | Resultado esperado | Evidencia | OK |
|---|---|---|---|---|---|
| 1 | API activa | GET `/api/health` | `{"status":"OK"}` | `01-health.png` | [ ] |
| 2 | Conexión a Supabase | Arrancar `npm run dev` | "Conexión con Supabase establecida" | `02-conexion.png` | [ ] |
| 3 | Registro | POST `/auth/register` | 201 y perfil creado en `perfiles` | `03-registro.png` | [ ] |
| 4 | Login | POST `/auth/login` | 200 con `token` y `usuario` | `04-login.png` | [ ] |
| 5 | Ruta privada sin token | GET `/productos` sin cabecera | 401 "Token requerido" | `05-sin-token.png` | [ ] |
| 6 | Cliente no crea productos | POST `/productos` con token de cliente | 403 | `06-403-cliente.png` | [ ] |
| 7 | Admin crea y edita productos | POST y PATCH con token admin | 201 / 200 | `07-admin-productos.png` | [ ] |
| 8 | Validación | POST `/productos` con precio negativo | 400 | `08-validacion.png` | [ ] |
| 9 | React lista productos | Abrir `/catalogo` | Productos de Supabase | `09-catalogo.png` | [ ] |
| 10 | Carrito | Agregar, cambiar cantidad y eliminar | Total correcto | `10-carrito.png` | [ ] |
| 11 | Pago de prueba | Tarjeta `4242 4242 4242 4242` | Pedido "pagado" en Supabase | `11-stripe.png` | [ ] |
| 12 | Pedidos | Abrir `/pedidos` | Aparece la compra | `12-pedidos.png` | [ ] |
| 13 | Devolución | Botón "Devolver" | 201; estado "pendiente" | `13-devolucion.png` | [ ] |
| 14 | Rate limit | 11 logins fallidos seguidos | 429 | `14-rate-limit.png` | [ ] |
| 15 | Rutas por rol | Cliente abre `/admin/usuarios` | Redirige al catálogo | `15-rol.png` | [ ] |
| 16 | Recuperar contraseña | Pedir enlace y cambiarla | Login con la nueva | `16-recuperar.png` | [ ] |

## Datos de prueba
- Tarjeta Stripe de prueba: `4242 4242 4242 4242`, fecha futura, CVC cualquiera.
- Pago rechazado: `4000 0000 0000 0002`.
