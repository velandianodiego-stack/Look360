# LOOK 360: instalación paso a paso


## PASO 2. Backend
```powershell
cd C:\Users\velan\Downloads\Look360\backend
npm install
```
Abre `backend/.env` y asegúrate de que tenga **estas 8 variables** (copia `.env.example` si hace falta):
```
PORT=3000
FRONTEND_URL=http://localhost:5173
DATABASE_URL=...            (con la contraseña NUEVA)
SUPABASE_URL=https://TU_PROYECTO.supabase.co
SUPABASE_ANON_KEY=...       (Supabase > Project Settings > API > anon/publishable)
JWT_SECRET=...              (mínimo 32 caracteres)
JWT_EXPIRES=8h
STRIPE_SECRET_KEY=sk_test_...
```
```powershell
npm run dev
```
Debe imprimir "Conexión con Supabase establecida". Si falta una variable, el mensaje te dice cuál.
Prueba `http://localhost:3000/api/health` y `http://localhost:3000/api-docs`.

## PASO 3. Supabase
Authentication > URL Configuration > Redirect URLs: agrega `http://localhost:5173/reset-password`.

## PASO 4. Stripe
1. Entra a https://dashboard.stripe.com con el interruptor en **modo de prueba**.
2. Developers > API keys > copia la **Secret key** (`sk_test_...`) a `STRIPE_SECRET_KEY` y reinicia el backend.
3. La clave secreta solo va en `backend/.env`; nunca en React.

## PASO 5. Frontend
```powershell
cd C:\Users\velan\Downloads\Look360
Copy-Item .env.example .env
Remove-Item src\App.css, src\index.css -ErrorAction SilentlyContinue
npm install react-router-dom axios lucide-react
npm run dev
```
Abre http://localhost:5173. Si VS Code marca errores en `App.jsx`, casi siempre falta algún archivo de `pages/`, `layouts/` o `components/`: compara con la lista de abajo.

## PASO 6. Crear un administrador
Regístrate en la app y luego, en Supabase > SQL Editor:
```sql
update public.perfiles set rol = 'admin' where email = 'TU_CORREO';
```

## PASO 7. Probar y recopilar evidencias
Sigue `docs/pruebas.md` y guarda las capturas en `docs/evidencias/`.

## Archivos (ruta exacta)
**Frontend `src/`:** main.jsx, App.jsx · styles/global.css ·
context/{AuthContext,CartContext,ToastContext}.jsx ·
components/{ProtectedRoute,AppBar,ProductImage,ConfirmDialog,Spinner}.jsx ·
layouts/{UserLayout,AdminLayout}.jsx ·
pages/auth/{Login,Register,ForgotPassword,ResetPassword}.jsx ·
pages/user/{Catalog,ProductDetail,Cart,Orders,Account,PaymentSuccess}.jsx ·
pages/admin/{Users,EditUser,Products,ProductForm,Orders}.jsx ·
services/{api,authService,productService,orderService,profileService,returnService,paymentService}.js ·
utils/{productModel,userModel,orderModel,cartItemModel,format}.js

**Backend `backend/src/`:** app.js, server.js, swagger.js · config/{db,env}.js · controllers/pagos.controller.js ·
middleware/{auth,asyncHandler}.js · routes/{auth,productos,pedidos,perfiles,devoluciones,pagos}.routes.js ·
services/{supabaseAuth,stripe}.service.js · validators/index.js

**Docs:** docs/{arquitectura,endpoints,seguridad,pruebas}.md, docs/evidencias/

## Supuestos de la base de datos (verifica)
- `pedidos.estado` acepta `'pendiente'`.
- `pedido_items` tiene pedido_id, producto_id, nombre_producto, talla, cantidad, precio_unitario.
- Existe el trigger que crea la fila de `perfiles` al registrarse.
- RLS activado en las tablas.

## Pendiente
Webhook de Stripe, pantalla para editar productos y para cambiar estado de devoluciones (los endpoints existen).
