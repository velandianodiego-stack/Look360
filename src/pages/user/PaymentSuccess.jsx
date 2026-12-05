import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle } from 'lucide-react';
import AppBar from '../../components/AppBar';
import Spinner from '../../components/Spinner';
import { verificarPago } from '../../services/paymentService';
import { mensajeError } from '../../services/api';
import { useCart } from '../../context/CartContext';

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const { clear } = useCart();
  const [estado, setEstado] = useState('verificando');
  const [mensaje, setMensaje] = useState('');
  const hecho = useRef(false); // evita doble verificación en StrictMode

  useEffect(() => {
    if (hecho.current) return;
    hecho.current = true;
    const sessionId = params.get('session_id');
    if (!sessionId) { setEstado('error'); setMensaje('Falta la sesión de pago.'); return; }
    verificarPago(sessionId)
      .then((r) => {
        if (r.paid) { clear(); setEstado('ok'); } else { setEstado('error'); setMensaje('Stripe aún no confirma el pago.'); }
      })
      .catch((e) => { setEstado('error'); setMensaje(mensajeError(e)); });
  }, [params, clear]);

  return (
    <>
      <AppBar title="Pago" />
      {estado === 'verificando' && <Spinner />}
      {estado === 'ok' && (
        <div className="empty-big ok"><CheckCircle size={72} /><h2>¡Pago exitoso!</h2>
          <p>Pago confirmado y pedido registrado.</p><Link className="btn" to="/pedidos">Ver mis compras</Link></div>
      )}
      {estado === 'error' && (
        <div className="empty-big"><XCircle size={72} /><h2>No pudimos confirmar el pago</h2>
          <p>{mensaje}</p><Link className="btn" to="/carrito">Volver al carrito</Link></div>
      )}
    </>
  );
}
