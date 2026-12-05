const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken, permitirRoles } = require('../middleware/auth');
const pagos = require('../controllers/pagos.controller');

/**
 * @swagger
 * /pagos/checkout:
 *   post:
 *     tags: [Pagos]
 *     summary: Crear pedido pendiente y sesión de Stripe Checkout. El total se calcula en el servidor
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items]
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     producto_id: { type: string }
 *                     talla: { type: string }
 *                     cantidad: { type: integer }
 *     responses:
 *       200: { description: URL de Stripe Checkout }
 *       400: { description: Carrito inválido o sin stock }
 */
router.post('/checkout', verificarToken, permitirRoles('user'), asyncHandler(pagos.crearCheckout));

/**
 * @swagger
 * /pagos/verificar:
 *   post:
 *     tags: [Pagos]
 *     summary: Verificar con Stripe que la sesión fue pagada y marcar el pedido como pagado
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [sessionId]
 *             properties:
 *               sessionId: { type: string }
 *     responses:
 *       200: { description: Resultado de la verificación }
 */
router.post('/verificar', verificarToken, permitirRoles('user'), asyncHandler(pagos.verificarPago));

module.exports = router;
