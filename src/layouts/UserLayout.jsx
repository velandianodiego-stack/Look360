import { NavLink, Outlet } from 'react-router-dom';
import { Store, ClipboardList, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function UserLayout() {
  const { itemCount } = useCart();
  const tab = ({ isActive }) => `nav-item${isActive ? ' active' : ''}`;
  return (
    <div className="app-shell">
      <main className="content"><Outlet /></main>
      <nav className="bottom-nav">
        <NavLink to="/catalogo" className={tab}><Store size={22} />Catálogo</NavLink>
        <NavLink to="/pedidos" className={tab}><ClipboardList size={22} />Pedidos</NavLink>
        <NavLink to="/carrito" className={tab}>
          <span className="badge-wrap"><ShoppingCart size={22} />{itemCount > 0 && <span className="badge">{itemCount}</span>}</span>
          Carrito
        </NavLink>
        <NavLink to="/cuenta" className={tab}><User size={22} />Mi cuenta</NavLink>
      </nav>
    </div>
  );
}
