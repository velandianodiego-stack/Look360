const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { verificarToken, permitirRoles } = require('../middleware/auth');
const { validarId } = require('../validators');
const perfiles = require('../controllers/profile.controller');

/**
 * @swagger
 * /perfiles:
 *   get:
 *     tags: [Perfiles]
 *     summary: Listar todos los perfiles (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de perfiles }
 *       403: { description: Solo admin }
 */
router.get('/', verificarToken, permitirRoles('admin'), asyncHandler(perfiles.list));

/**
 * @swagger
 * /perfiles/{id}:
 *   get:
 *     tags: [Perfiles]
 *     summary: Ver un perfil (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: Perfil }
 *       404: { description: No existe }
 */
router.get('/:id', verificarToken, permitirRoles('admin'), validarId, asyncHandler(perfiles.getById));

/**
 * @swagger
 * /perfiles/{id}:
 *   patch:
 *     tags: [Perfiles]
 *     summary: Editar perfil (el propio usuario o admin). Solo admin puede cambiar el rol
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
 *               telefono: { type: string }
 *               direccion: { type: string }
 *               rol: { type: string, enum: [user, admin] }
 *     responses:
 *       200: { description: Perfil actualizado }
 *       403: { description: Sin permiso }
 */
router.patch('/:id', verificarToken, validarId, asyncHandler(perfiles.update));

/**
 * @swagger
 * /perfiles/{id}:
 *   delete:
 *     tags: [Perfiles]
 *     summary: Eliminar usuario (solo admin)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       204: { description: Eliminado }
 */
router.delete('/:id', verificarToken, permitirRoles('admin'), validarId, asyncHandler(perfiles.delete));

module.exports = router;
