require('./config/env');
const path = require('path');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const AppError = require('./utils/appError');

const app = express();

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'img-src': ["'self'", 'data:', 'https:', 'http:'],
      // Solo fuerza HTTPS si la app está detrás de HTTPS (paso 12)
      'upgrade-insecure-requests': process.env.USE_HTTPS === 'true' ? [] : null,
    },
  },
}));
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '100kb' }));

app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}));

// Swagger necesita permitir sus propios scripts inline
app.use('/api-docs', helmet.contentSecurityPolicy({
  directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", "'unsafe-inline'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", 'data:'] },
}), swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/productos', require('./routes/productos.routes'));
app.use('/api/pedidos', require('./routes/pedidos.routes'));
app.use('/api/perfiles', require('./routes/perfiles.routes'));
app.use('/api/devoluciones', require('./routes/devoluciones.routes'));
app.use('/api/pagos', require('./routes/pagos.routes'));

app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'LOOK 360 API funcionando' }));

// Frontend compilado (React)
const dist = path.join(__dirname, '..', '..', 'dist');
app.use(express.static(dist));
app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.use((req, res) => res.status(404).json({ message: 'Endpoint no encontrado' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err instanceof AppError ? err.status : 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    message: status >= 500 ? 'Error interno del servidor' : err.message,
  });
});

module.exports = app;