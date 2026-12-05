import { useEffect, useState } from 'react';
import AppBar from '../../components/AppBar';
import Spinner from '../../components/Spinner';
import ProductImage from '../../components/ProductImage';
import ConfirmDialog from '../../components/ConfirmDialog';
import { obtenerPedidos } from '../../services/orderService';
import { solicitarDevolucion } from '../../services/returnService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { formatCOP, formatFecha } from '../../utils/format';

export default function Orders() {
  const toast = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('compras'); // compras | devoluciones
  const [abierto, setAbierto] = useState(null);
  const [devolver, setDevolver] = useState(null);
  const [motivo, setMotivo] = useState('');
  const [sending, setSending] = useState(false);

  const cargar = async () => {
    setLoading(true);
    try { setOrders(await obtenerPedidos()); }
    catch (e) { toast(mensajeError(e), 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { cargar(); /* eslint-disable-next-line */ }, []);

  const enviarDevolucion = async () => {
    if (!motivo.trim()) return toast('Escribe el motivo de la devolución', 'error');
    setSending(true);
    try {
      await solicitarDevolucion(devolver.id, motivo.trim());
      toast('Devolución solicitada correctamente', 'ok');
      setDevolver(null); setMotivo('');
      cargar();
    } catch (e) { toast(mensajeError(e), 'error'); }
    finally { setSending(false); }
  };

  const lista = tab === 'devoluciones' ? orders.filter((o) => o.devolucionEstado) : orders;

  return (
    <>
      <AppBar title="Mis compras" />
      <div className="tabs">
        <button className={`tab${tab === 'compras' ? ' active' : ''}`} onClick={() => setTab('compras')}>Compras</button>
        <button className={`tab${tab === 'devoluciones' ? ' active' : ''}`} onClick={() => setTab('devoluciones')}>Devoluciones</button>
      </div>

      {loading ? <Spinner /> : lista.length === 0 ? (
        <p className="empty">{tab === 'compras' ? 'Aún no tienes compras' : 'No tienes devoluciones'}</p>
      ) : (
        <div className="pad stack">
          {lista.map((o) => (
            <div className="card pad-card" key={o.id}>
              <div className="row between">
                <div>
                  <strong>{formatFecha(o.fecha)}</strong>
                  <div className="muted small">Pedido #{o.id.slice(0, 8)}</div>
                </div>
                <div className="right">
                  <strong>{formatCOP(o.total)}</strong>
                  <div><span className="pill">{tab === 'devoluciones' ? o.devolucionEstado : o.estado}</span></div>
                </div>
              </div>

              {(abierto === o.id || tab === 'devoluciones') && (
                <ul className="items">
                  {o.items.map((i, n) => (
                    <li key={n}>
                      <ProductImage src={i.imagenUrl} alt={i.nombreProducto} size={44} contain={false} />
                      <div className="grow">{i.nombreProducto}<div className="muted small">Talla {i.talla} · Cantidad {i.cantidad}</div></div>
                      <span>{formatCOP(i.precioUnitario * i.cantidad)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="row gap">
                {tab === 'compras' && (
                  <button className="btn-outline" onClick={() => setAbierto(abierto === o.id ? null : o.id)}>
                    {abierto === o.id ? 'Ver menos' : 'Ver más'}
                  </button>
                )}
                {o.devolucionEstado
                  ? <span className="pill">Devolución: {o.devolucionEstado}</span>
                  : tab === 'compras' && <button className="btn-outline" onClick={() => setDevolver(o)}>Devolver</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      {devolver && (
        <ConfirmDialog title="Solicitar devolución" confirmText={sending ? 'Enviando…' : 'Enviar'} disabled={sending}
          onCancel={() => { setDevolver(null); setMotivo(''); }} onConfirm={enviarDevolucion}>
          <label className="field"><span>Motivo de la devolución</span>
            <textarea rows={3} maxLength={500} value={motivo} onChange={(e) => setMotivo(e.target.value)} /></label>
        </ConfirmDialog>
      )}
    </>
  );
}
