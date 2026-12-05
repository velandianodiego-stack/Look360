import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import Spinner from '../../components/Spinner';
import ProductImage from '../../components/ProductImage';
import ConfirmDialog from '../../components/ConfirmDialog';
import { obtenerProductos, eliminarProducto } from '../../services/productService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { formatCOP } from '../../utils/format';

export default function Products() {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [borrar, setBorrar] = useState(null);

  const cargar = async () => {
    setLoading(true);
    try { setProducts(await obtenerProductos()); }
    catch (e) { toast(`No se pudieron cargar los productos: ${mensajeError(e)}`, 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { cargar(); /* eslint-disable-next-line */ }, []);

  const confirmar = async () => {
    try { await eliminarProducto(borrar.id); toast('Producto eliminado', 'ok'); cargar(); }
    catch (e) { toast(`No se pudo eliminar el producto: ${mensajeError(e)}`, 'error'); }
    setBorrar(null);
  };

  return (
    <>
      <Link className="btn" to="/admin/productos/nuevo"><Plus size={18} /> Añadir producto</Link>
      {loading ? <Spinner /> : products.length === 0 ? <p className="empty">No hay productos</p> : (
        <div className="stack top">
          {products.map((p) => (
            <div className="card pad-card row" key={p.id}>
              <ProductImage src={p.imageUrl} alt={p.name} size={56} contain={false} />
              <div className="grow">
                <strong>{p.name}</strong>
                <div className="muted small">{p.category} · {formatCOP(p.price)} · Stock {p.stock}</div>
                <div className="muted small">Tallas: {p.sizes.join(', ') || '—'}</div>
              </div>
              <button className="icon-btn danger" onClick={() => setBorrar(p)} aria-label="Eliminar"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      )}
      {borrar && (
        <ConfirmDialog title="Eliminar producto" confirmText="Eliminar" danger onCancel={() => setBorrar(null)} onConfirm={confirmar}>
          ¿Seguro que deseas eliminar {borrar.name}?
        </ConfirmDialog>
      )}
    </>
  );
}
