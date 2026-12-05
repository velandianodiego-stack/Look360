import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import AppBar from '../../components/AppBar';
import Spinner from '../../components/Spinner';
import ProductImage from '../../components/ProductImage';
import { obtenerProductos } from '../../services/productService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { formatCOP } from '../../utils/format';

export default function Catalog() {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['Todas']);
  const [category, setCategory] = useState('Todas');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Categorías disponibles (una sola vez)
  useEffect(() => {
    obtenerProductos().then((all) =>
      setCategories(['Todas', ...new Set(all.map((p) => p.category).filter(Boolean))])
    ).catch(() => {});
  }, []);

  // Productos filtrados (con pequeña espera mientras se escribe)
  useEffect(() => {
    let cancelado = false;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const data = await obtenerProductos({ search, categoria: category });
        if (!cancelado) setProducts(data);
      } catch (e) {
        if (!cancelado) toast(mensajeError(e), 'error');
      } finally { if (!cancelado) setLoading(false); }
    }, 250);
    return () => { cancelado = true; clearTimeout(t); };
  }, [search, category, toast]);

  return (
    <>
      <AppBar title="Catálogo" />
      <section className="panel">
        <strong>Explorar por sección</strong>
        <div className="chips">
          {categories.map((c) => (
            <button key={c} className={`chip${c === category ? ' selected' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </section>
      <div className="pad">
        <div className="input-icon"><Search size={18} />
          <input placeholder="Buscar productos..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      {loading ? <Spinner /> : products.length === 0 ? (
        <p className="empty">No se encontraron productos</p>
      ) : (
        <div className="grid pad">
          {products.map((p) => (
            <Link key={p.id} to={`/producto/${p.id}`} className="card product-card">
              <div className="product-img"><ProductImage src={p.imageUrl} alt={p.name} /></div>
              <div className="product-info">
                <div className="product-name">{p.name}</div>
                <div className="price">{formatCOP(p.price)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
