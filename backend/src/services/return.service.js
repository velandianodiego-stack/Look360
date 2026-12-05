const returnRepository = require('../repositories/return.repository');
const { isUuid, text } = require('../validators');
const AppError = require('../utils/appError');

exports.listForUser = (user) => returnRepository.listForUser(user);

exports.request = async (userId, { pedido_id: orderId, motivo }) => {
  const reason = text(motivo, 500);
  if (!isUuid(orderId) || !reason) {
    throw new AppError(400, 'pedido_id y motivo son requeridos');
  }
  const order = await returnRepository.findPaidOrderForUser(orderId, userId);
  if (!order) throw new AppError(404, 'Pedido no encontrado');
  if (await returnRepository.hasExistingForOrder(orderId)) {
    throw new AppError(409, 'Ya solicitaste la devolución de este pedido');
  }
  return returnRepository.create(orderId, userId, reason);
};

exports.updateStatus = async (id, status) => {
  if (!['pendiente', 'aprobada', 'rechazada'].includes(status)) {
    throw new AppError(400, 'Estado inválido');
  }
  const result = await returnRepository.updateStatus(id, status);
  if (!result) throw new AppError(404, 'Devolución no encontrada');
  return result;
};
