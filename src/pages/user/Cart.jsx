import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShoppingCart, MinusCircle, PlusCircle } from 'lucide-react';
import AppBar from '../../components/AppBar';
import ProductImage from '../../components/ProductImage';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { iniciarCheckout } from '../../services/paymentService';
import { mensajeError } from '../../services/api';
import { formatCOP } from '../../utils/format';

export default function Cart() {
  const { items, total, updateQuantity, removeItem } = useCart();
  const toast = useToast();
  const [params] = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (params.get('pago') === 'cancelado') toast('El pago fue cancelado', 'info');
  }, [params, toast]);

  const pagar = async () => {
    setLoading(true);
    try {
      const url = await iniciarCheckout(items);
      window.location.href = url; // redirige a Stripe Checkout
    } catch (e) {
      toast(mensajeError(e, 'Error al procesar la compra'), 'error');
      setLoading(false);
    }
  };

  return (
    <>
      <AppBar title="Carrito de compras" />
      {items.length === 0 ? (
        <div className="empty-big"><ShoppingCart size={72} /><p>Tu carrito está vacío</p></div>
      ) : (
        <>
          <div className="pad stack">
            {items.map((item) => (
              <div className="card cart-item" key={`${item.product.id}-${item.size}`}>
                <div className="cart-thumb"><ProductImage src={item.product.imageUrl} alt={item.product.name} size={70} contain={false} /></div>
                <div className="grow">
                  <div className="product-name">{item.product.name}</div>
                  <div className="muted small">Talla: {item.size}</div>
                  <div className="price">{formatCOP(item.product.price)}</div>
                </div>
                <div className="qty">
                  <div className="qty-row">
                    <button className="icon-btn" aria-label="Quitar uno" onClick={() => updateQuantity(item, item.quantity - 1)}><MinusCircle size={20} /></button>
                    <span>{item.quantity}</span>
                    <button className="icon-btn" aria-label="Añadir uno" onClick={() => updateQuantity(item, item.quantity + 1)}><PlusCircle size={20} /></button>
                  </div>
                  <button className="btn-text danger small" onClick={() => removeItem(item)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
          <div className="checkout-bar">
            <div className="total-row"><span>Total</span><strong>{formatCOP(total)}</strong></div>
            <button className="btn" onClick={pagar} disabled={loading}>{loading ? 'Redirigiendo a Stripe…' : 'Pagar y realizar pedido'}</button>
            <p className="muted small center">El total final se calcula de forma segura en el servidor.</p>
          </div>
        </>
      )}
    </>
  );
}
