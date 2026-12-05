const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken } = require('../middleware/auth');
const pedidos = require('../controllers/order.controller');

/**
 * @swagger
 * /pedidos:
 *   get:
 *     tags: [Pedidos]
 *     summary: Admin ve todos los pedidos pagados; cliente solo los suyos (con items y estado de devolución)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de pedidos }
 */
router.get('/', verificarToken, asyncHandler(pedidos.list));

module.exports = router;
