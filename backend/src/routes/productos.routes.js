const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken, permitirRoles } = require('../middleware/auth');
const { validarId } = require('../validators');
const productos = require('../controllers/product.controller');

/**
 * @swagger
 * /productos:
 *   get:
 *     tags: [Productos]
 *     summary: Listar productos (admin y cliente). Filtros opcionales search y categoria
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: query, name: search, schema: { type: string } }
 *       - { in: query, name: categoria, schema: { type: string } }
 *     responses:
 *       200: { description: Lista de productos }
 */
router.get('/', verificarToken, asyncHandler(productos.list));

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     tags: [Productos]
 *     summary: Detalle de un producto
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: Producto }
 *       404: { description: No existe }
 */
router.get('/:id', verificarToken, validarId, asyncHandler(productos.getById));

/**
 * @swagger
 * /productos:
 *   post:
 *     tags: [Productos]
 *     summary: Crear producto (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, precio]
 *             properties:
 *               nombre: { type: string }
 *               descripcion: { type: string }
 *               precio: { type: number }
 *               imagen_url: { type: string }
 *               categoria: { type: string }
 *               tallas: { type: array, items: { type: string } }
 *               stock: { type: integer }
 *     responses:
 *       201: { description: Producto creado }
 *       403: { description: Solo admin }
 */
router.post('/', verificarToken, permitirRoles('admin'), asyncHandler(productos.create));

/**
 * @swagger
 * /productos/{id}:
 *   patch:
 *     tags: [Productos]
 *     summary: Editar producto (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre: { type: string }
 *               descripcion: { type: string }
 *               precio: { type: number }
 *               stock: { type: integer }
 *               imagen_url: { type: string }
 *               categoria: { type: string }
 *               tallas: { type: array, items: { type: string } }
 *     responses:
 *       200: { description: Producto actualizado }
 */
router.patch('/:id', verificarToken, permitirRoles('admin'), validarId, asyncHandler(productos.update));

/**
 * @swagger
 * /productos/{id}:
 *   delete:
 *     tags: [Productos]
 *     summary: Eliminar producto (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       204: { description: Eliminado }
 *       403: { description: Solo admin }
 */
router.delete('/:id', verificarToken, permitirRoles('admin'), validarId, asyncHandler(productos.delete));

module.exports = router;
