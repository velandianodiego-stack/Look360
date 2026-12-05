const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken, permitirRoles } = require('../middleware/auth');
const { validarId } = require('../validators');
const devoluciones = require('../controllers/return.controller');

/**
 * @swagger
 * /devoluciones:
 *   get:
 *     tags: [Devoluciones]
 *     summary: Admin ve todas; cliente solo las suyas
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de devoluciones }
 */
router.get('/', verificarToken, asyncHandler(devoluciones.list));

/**
 * @swagger
 * /devoluciones:
 *   post:
 *     tags: [Devoluciones]
 *     summary: Solicitar devolución de un pedido propio (cliente)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [pedido_id, motivo]
 *             properties:
 *               pedido_id: { type: string }
 *               motivo: { type: string, example: Talla incorrecta }
 *     responses:
 *       201: { description: Devolución creada }
 *       404: { description: El pedido no existe o no es tuyo }
 *       409: { description: Ya existe una devolución para ese pedido }
 */
router.post('/', verificarToken, permitirRoles('user'), asyncHandler(devoluciones.create));

/**
 * @swagger
 * /devoluciones/{id}/estado:
 *   patch:
 *     tags: [Devoluciones]
 *     summary: Cambiar estado de una devolución (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [estado]
 *             properties:
 *               estado: { type: string, enum: [pendiente, aprobada, rechazada] }
 *     responses:
 *       200: { description: Devolución actualizada }
 *       403: { description: Solo admin }
 */
router.patch('/:id/estado', verificarToken, permitirRoles('admin'), validarId, asyncHandler(devoluciones.updateStatus));

module.exports = router;
