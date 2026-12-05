const Stripe = require('stripe');

let client;
exports.getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    const err = new Error('Falta STRIPE_SECRET_KEY en backend/.env');
    err.status = 500;
    throw err;
  }
  client = client || new Stripe(process.env.STRIPE_SECRET_KEY);
  return client;
};

exports.createCheckoutSession = ({ orderId, userId, lines }) => exports.getStripe().checkout.sessions.create({
  mode: 'payment',
  line_items: lines.map((line) => ({
    quantity: line.cantidad,
    price_data: {
      currency: 'cop',
      unit_amount: Math.round(line.precio * 100),
      product_data: { name: `${line.nombre} (Talla ${line.talla})` },
    },
  })),
  client_reference_id: orderId,
  metadata: { pedido_id: orderId, usuario_id: userId },
  success_url: `${process.env.FRONTEND_URL}/pago-exitoso?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${process.env.FRONTEND_URL}/carrito?pago=cancelado`,
});

exports.retrieveCheckoutSession = (sessionId) =>
  exports.getStripe().checkout.sessions.retrieve(sessionId);

// COP: Stripe exige un mínimo equivalente a 0,50 USD (el Flutter usaba 2.000 COP)
exports.MINIMO_COP = 2000;
