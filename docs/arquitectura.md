# Arquitectura LOOK 360

## Visión general
Aplicación web de tienda de ropa con tres capas independientes:

```
React + Vite (puerto 5173)  ──HTTP/JSON, Axios, JWT──▶  Node.js + Express (puerto 3000)  ──pg / Auth REST──▶  Supabase (PostgreSQL + Auth)
                                                                  │
                                                                  └──────────▶ Stripe (pagos, modo prueba)
```

| Capa | Tecnología | Responsabilidad |
|---|---|---|
| Frontend | React 19, Vite, React Router, Axios | Interfaz, estado de sesión/carrito y navegación. Consume la API; nunca habla con la base de datos. |
| API REST | Node.js, Express | Reglas de negocio, autenticación, autorización, validación, pagos. |
| Datos | Supabase (PostgreSQL + Auth) | Usuarios, perfiles, productos, pedidos, devoluciones. |
| Pagos | Stripe Checkout | Cobro con tarjeta; el total lo calcula el servidor. |

## Estructura de carpetas
```
Look360/
├── src/                    Frontend React
│   ├── components/         ProtectedRoute, AppBar, ProductImage, ConfirmDialog, Spinner
│   ├── context/            AuthContext, CartContext, ToastContext
│   ├── layouts/            UserLayout (menú inferior), AdminLayout (pestañas)
│   ├── pages/auth|user|admin
│   ├── services/           api.js + un servicio HTTP por módulo
│   ├── styles/ utils/
│   ├── App.jsx  main.jsx
├── backend/src/
│   ├── config/             db.js (pool PostgreSQL), env.js (valida variables)
│   ├── controllers/        Adaptan HTTP a los casos de uso y construyen respuestas
│   ├── middleware/         auth.js (JWT y roles), asyncHandler.js
│   ├── repositories/       Consultas PostgreSQL y transacciones por agregado
│   ├── routes/             Rutas HTTP, middleware y documentación OpenAPI
│   ├── services/           Casos de uso y adaptadores Supabase/Stripe
│   ├── utils/              AppError para errores de aplicación con estado HTTP
│   ├── validators/         Validaciones compartidas, por ejemplo UUID y correo
│   ├── app.js  server.js  swagger.js
└── docs/                   Entregables SENA
```

## Dependencias entre capas
Las rutas no ejecutan SQL ni contienen reglas de negocio. La dirección de dependencias del backend es:

```
routes → controllers → services (casos de uso) → repositories → config/db
                                      └────────→ adaptadores externos (Supabase / Stripe)
```

Los controladores reciben datos HTTP y delegan; los servicios validan reglas y coordinan operaciones; los repositorios encapsulan consultas y transacciones. El middleware conserva autenticación/autorización transversal, y los errores de aplicación se traducen a respuestas HTTP en un único manejador.

## Origen: migración desde Flutter
| Flutter | React / Node |
|---|---|
| `supabase_service.dart` (acceso directo a Supabase) | `services/*.js` → API Express |
| `auth_provider.dart` / `cart_provider.dart` | `context/AuthContext.jsx` / `CartContext.jsx` |
| `*_model.dart` | `utils/productModel.js, userModel.js, orderModel.js, cartItemModel.js` |
| `stripe_service.dart` + Edge Function | `pagos.routes.js`, `pagos.controller.js`, `stripe.service.js` |
| `screens/*` | `pages/*` |

## Flujo de pago
1. React envía al backend solo `producto_id`, `talla` y `cantidad`.
2. El backend lee precios y stock reales de la base de datos y calcula el total.
3. Crea el pedido en estado `pendiente` y una sesión de Stripe Checkout.
4. El usuario paga en Stripe y vuelve a `/pago-exitoso`.
5. El backend consulta a Stripe, comprueba que la sesión pertenece al usuario y que está pagada; entonces marca el pedido `pagado` y descuenta el stock (una sola vez).

## Autenticación
Supabase Auth gestiona contraseñas. El backend valida las credenciales contra Supabase y emite un JWT propio (`id`, `rol`) que React envía en `Authorization: Bearer`.
