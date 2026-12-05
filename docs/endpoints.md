# Endpoints LOOK 360 (base: http://localhost:3000/api)

| Módulo | Método | Ruta | Acceso |
|---|---|---|---|
| Auth | POST | /auth/register | Público (limitado) |
| Auth | POST | /auth/login | Público (limitado) |
| Auth | GET | /auth/me | Usuario |
| Auth | POST | /auth/forgot-password | Público (limitado) |
| Auth | POST | /auth/reset-password | Público (token del correo) |
| Productos | GET | /productos?search=&categoria= | Usuario/Admin |
| Productos | GET | /productos/:id | Usuario/Admin |
| Productos | POST / PATCH / DELETE | /productos[/:id] | Admin |
| Pedidos | GET | /pedidos | Usuario (suyos) / Admin (todos) |
| Pagos | POST | /pagos/checkout | Usuario |
| Pagos | POST | /pagos/verificar | Usuario |
| Perfiles | GET | /perfiles, /perfiles/:id | Admin |
| Perfiles | PATCH | /perfiles/:id | Dueño o Admin (rol solo Admin) |
| Perfiles | DELETE | /perfiles/:id | Admin |
| Devoluciones | GET | /devoluciones | Usuario (suyas) / Admin |
| Devoluciones | POST | /devoluciones | Usuario |
| Devoluciones | PATCH | /devoluciones/:id/estado | Admin |

Ver también: arquitectura.md, seguridad.md, pruebas.md y evidencias/.

Documentación interactiva: http://localhost:3000/api-docs
