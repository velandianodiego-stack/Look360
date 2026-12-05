import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Truck } from 'lucide-react';
import AppBar from '../../components/AppBar';
import Spinner from '../../components/Spinner';
import ProductImage from '../../components/ProductImage';
import { obtenerProducto } from '../../services/productService';
import { mensajeError } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatCOP } from '../../utils/format';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const toast = useToast();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerProducto(id)
      .then((p) => { setProduct(p); setSize(p.sizes[0] ?? ''); })
      .catch((e) => setError(mensajeError(e)));
  }, [id]);

  if (error) return <><AppBar title="Detalle del producto" back /><p className="empty">{error}</p></>;
  if (!product) return <><AppBar title="Detalle del producto" back /><Spinner /></>;

  return (
    <>
      <AppBar title="Detalle del producto" back />
      <div className="detail-img"><ProductImage src={product.imageUrl} alt={product.name} /></div>
      <div className="detail">
        <div className="eyebrow">{product.category.toUpperCase()}</div>
        <h2 className="detail-name">{product.name}</h2>
        <div className="price big">{formatCOP(product.price)}</div>

        <h3>Descripción</h3>
        <p className="muted">{product.description || 'Prenda seleccionada de nuestra colección LOOK 360.'}</p>

        {product.sizes.length > 0 && (
          <>
            <h3>Talla</h3>
            <div className="chips">
              {product.sizes.map((s) => (
                <button key={s} className={`chip${s === size ? ' selected' : ''}`} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </>
        )}

        <div className="info-box"><Truck size={20} /> Tiempo de entrega: 3 a 5 días hábiles</div>

        <button className="btn" disabled={product.stock <= 0}
          onClick={() => { addItem(product, size); toast(`${product.name} añadido al carrito`, 'ok'); }}>
          <ShoppingCart size={18} /> {product.stock <= 0 ? 'Sin stock' : 'Añadir al carrito'}
        </button>
      </div>
    </>
  );
}
