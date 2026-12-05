const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken } = require('../middleware/auth');
const auth = require('../controllers/auth.controller');

// Límite estricto contra fuerza bruta: 10 intentos / 15 min por IP
const limiterAuth = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Demasiados intentos. Intenta de nuevo en unos minutos.' },
});

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un cliente nuevo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, email, password]
 *             properties:
 *               nombre: { type: string }
 *               email: { type: string }
 *               password: { type: string, minLength: 6 }
 *               telefono: { type: string }
 *     responses:
 *       201: { description: Cuenta creada }
 *       400: { description: Datos inválidos }
 */
router.post('/register', limiterAuth, asyncHandler(auth.register));

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión (admin o cliente)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200: { description: Token JWT y datos del usuario }
 *       401: { description: Credenciales inválidas }
 */
router.post('/login', limiterAuth, asyncHandler(auth.login));

/**
 * @swagger
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Datos del usuario autenticado
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Perfil del usuario }
 *       401: { description: Sin token }
 */
router.get('/me', verificarToken, asyncHandler(auth.getProfile));

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     tags: [Auth]
 *     summary: Enviar correo de recuperación de contraseña
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string }
 *     responses:
 *       200: { description: Respuesta genérica (no revela si el correo existe) }
 */
router.post('/forgot-password', limiterAuth, asyncHandler(auth.requestPasswordRecovery));

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     tags: [Auth]
 *     summary: Guardar nueva contraseña con el token del correo de recuperación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [access_token, password]
 *             properties:
 *               access_token: { type: string }
 *               password: { type: string, minLength: 6 }
 *     responses:
 *       200: { description: Contraseña actualizada }
 *       400: { description: Token inválido o contraseña débil }
 */
router.post('/reset-password', limiterAuth, asyncHandler(auth.resetPassword));

module.exports = router;
