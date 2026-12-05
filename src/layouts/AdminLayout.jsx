import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const tab = ({ isActive }) => `admin-tab${isActive ? ' active' : ''}`;
  return (
    <div className="app-shell">
      <header className="appbar">
        <h1>Panel Admin</h1>
        <button className="icon-btn light" title="Cerrar sesión" onClick={() => { logout(); navigate('/login'); }}><LogOut size={20} /></button>
      </header>
      <nav className="admin-tabs">
        <NavLink to="/admin/usuarios" className={tab}>Usuarios</NavLink>
        <NavLink to="/admin/productos" className={tab}>Productos</NavLink>
        <NavLink to="/admin/pedidos" className={tab}>Pedidos</NavLink>
      </nav>
      <main className="content wide"><Outlet /></main>
    </div>
  );
}
