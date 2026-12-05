const productRepository = require('../repositories/product.repository');
const orderRepository = require('../repositories/order.repository');
const { withTransaction } = require('../repositories/transaction.repository');
const { isUuid, text } = require('../validators');
const { createCheckoutSession, retrieveCheckoutSession, MINIMO_COP } = require('./stripe.service');
const AppError = require('../utils/appError');

exports.createCheckout = async (userId, items) => {
  if (!Array.isArray(items) || !items.length || items.length > 50) {
    throw new AppError(400, 'Carrito vacío o demasiado grande');
  }

  const requestedLines = items.map((item) => ({
    producto_id: item?.producto_id,
    talla: text(String(item?.talla ?? ''), 10),
    cantidad: Number(item?.cantidad),
  }));
  for (const line of requestedLines) {
    if (!isUuid(line.producto_id) || !Number.isInteger(line.cantidad) || line.cantidad < 1 || line.cantidad > 99) {
      throw new AppError(400, 'Items del carrito inválidos');
    }
  }

  const ids = [...new Set(requestedLines.map((line) => line.producto_id))];
  const products = await productRepository.findCheckoutProducts(ids);
  const productsById = new Map(products.map((product) => [product.id, product]));
  const quantitiesByProduct = new Map();
  for (const line of requestedLines) {
    quantitiesByProduct.set(line.producto_id, (quantitiesByProduct.get(line.producto_id) || 0) + line.cantidad);
  }

  const lines = [];
  let total = 0;
  for (const line of requestedLines) {
    const product = productsById.get(line.producto_id);
    if (!product) throw new AppError(400, 'Un producto del carrito ya no existe');
    if (product.tallas?.length && !product.tallas.includes(line.talla)) {
      throw new AppError(400, `Talla inválida para ${product.nombre}`);
    }
    if (quantitiesByProduct.get(product.id) > product.stock) {
      throw new AppError(400, `Stock insuficiente para ${product.nombre}`);
    }
    const price = Number(product.precio);
    total += price * line.cantidad;
    lines.push({ ...line, nombre: product.nombre, precio: price });
  }

  if (Math.round(total) < MINIMO_COP) {
    throw new AppError(400, 'El total es demasiado bajo para pagar con Stripe. Usa al menos $2.000 COP.');
  }

  return withTransaction(async (client) => {
    const order = await orderRepository.createPending(client, userId, total);
    await orderRepository.addItems(client, order.id, lines);
    const session = await createCheckoutSession({ orderId: order.id, userId, lines });
    return { checkoutUrl: session.url };
  });
};

exports.verifyCheckout = async (userId, sessionId) => {
  if (typeof sessionId !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    throw new AppError(400, 'sessionId inválido');
  }

  const session = await retrieveCheckoutSession(sessionId);
  if (session.metadata?.usuario_id !== userId) {
    throw new AppError(403, 'Esta sesión de pago no te pertenece');
  }
  if (session.payment_status !== 'paid') return { paid: false };

  const orderId = session.metadata.pedido_id;
  await withTransaction((client) => orderRepository.markPaidAndDecrementStock(client, {
    paymentIntent: session.payment_intent,
    orderId,
    userId,
  }));
  return { paid: true, pedido_id: orderId };
};
