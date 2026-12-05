import { useEffect, useState } from 'react';
import Spinner from '../../components/Spinner';
import { obtenerPedidos } from '../../services/orderService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { formatCOP, formatFecha } from '../../utils/format';

export default function Orders() {
  const toast = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    obtenerPedidos().then(setOrders).catch((e) => toast(mensajeError(e), 'error')).finally(() => setLoading(false));
  }, [toast]);

  if (loading) return <Spinner />;
  if (!orders.length) return <p className="empty">Aún no hay pedidos registrados</p>;

  return (
    <div className="stack">
      {orders.map((o) => (
        <details className="card pad-card" key={o.id}>
          <summary className="row between">
            <div><strong>{o.usuarioNombre}</strong><div className="muted small">{formatFecha(o.fecha)}</div></div>
            <div className="right"><strong>{formatCOP(o.total)}</strong><div><span className="pill">{o.estado}</span></div></div>
          </summary>
          <ul className="items">
            {o.items.map((i, n) => (
              <li key={n}>
                <div className="grow">{i.nombreProducto}<div className="muted small">Talla {i.talla} · Cantidad {i.cantidad}</div></div>
                <span>{formatCOP(i.precioUnitario * i.cantidad)}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
