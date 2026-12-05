# Seguridad implementada

| Elemento | Dónde | Qué hace |
|---|---|---|
| JWT | `backend/src/routes/auth.routes.js`, `middleware/auth.js` | Token firmado (HS256) con expiración; se verifica en cada ruta privada. |
| Contraseñas | Supabase Auth | Hash gestionado por Supabase; el backend nunca guarda ni compara contraseñas. |
| Autorización por rol | `permitirRoles('admin'/'user')` | Solo el administrador crea/edita/elimina productos y gestiona usuarios; solo clientes pagan y devuelven. |
| Propiedad de los datos | `pedidos`, `devoluciones`, `perfiles` | Un cliente solo ve y edita lo suyo; solo admin cambia roles. |
| Helmet | `app.js` | Cabeceras HTTP seguras. |
| CORS | `app.js` | Solo acepta el origen `FRONTEND_URL`. |
| Rate limiting | `app.js`, `auth.routes.js` | 300 solicitudes/15 min en la API; 10 intentos/15 min en login, registro y recuperación. |
| Validación de entradas | `validators/index.js` y cada ruta | UUID, correo, longitudes, rangos numéricos; límite de 100 KB en el cuerpo JSON. |
| SQL parametrizado | Todas las consultas `pg` | Sin concatenar datos del usuario; las columnas dinámicas salen de listas fijas. |
| Precio de pagos | `pagos.controller.js` | El total se calcula en el servidor con precios de la BD; el cliente no puede alterarlo. |
| Verificación de pago | `/pagos/verificar` | Se consulta a Stripe y se valida que la sesión sea del usuario; actualización idempotente. |
| Credenciales | `.env` + `.gitignore` | Claves fuera del código y del repositorio. `service_role` no se usa. |
| Variables obligatorias | `config/env.js` | El servidor no arranca si falta alguna o el `JWT_SECRET` es corto. |
| Respuestas de error | `app.js` | Mensaje genérico al cliente; el detalle solo en el log del servidor. |
| Recuperación de contraseña | `/auth/forgot-password` | Respuesta idéntica exista o no el correo (evita enumerar usuarios). |

## Riesgos conocidos y pendientes
- El token JWT se guarda en `sessionStorage` (se pierde al cerrar la pestaña). Es vulnerable a XSS si hubiera una inyección de scripts; React escapa el contenido por defecto y no se usa `dangerouslySetInnerHTML`.
- Falta el webhook de Stripe para confirmar pagos aunque el usuario cierre el navegador antes de volver.
- Revisar políticas RLS en Supabase: la base también es accesible con la clave `anon`.
- Rotar contraseñas y secretos que se compartieron fuera del equipo.
