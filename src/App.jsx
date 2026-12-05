import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Spinner from './components/Spinner';
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import Catalog from './pages/user/Catalog';
import ProductDetail from './pages/user/ProductDetail';
import Cart from './pages/user/Cart';
import Orders from './pages/user/Orders';
import Account from './pages/user/Account';
import PaymentSuccess from './pages/user/PaymentSuccess';

import AdminUsers from './pages/admin/Users';
import EditUser from './pages/admin/EditUser';
import AdminProducts from './pages/admin/Products';
import ProductForm from './pages/admin/ProductForm';
import AdminOrders from './pages/admin/Orders';

function Home() {
  const { user, loading } = useAuth();
  if (loading) return <Spinner full />;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.rol === 'admin' ? '/admin/usuarios' : '/catalogo'} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/recuperar-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Cliente */}
      <Route element={<ProtectedRoute roles={['user']}><UserLayout /></ProtectedRoute>}>
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/producto/:id" element={<ProductDetail />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/pedidos" element={<Orders />} />
        <Route path="/cuenta" element={<Account />} />
        <Route path="/pago-exitoso" element={<PaymentSuccess />} />
      </Route>

      {/* Administrador */}
      <Route element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin/usuarios" element={<AdminUsers />} />
        <Route path="/admin/usuarios/:id" element={<EditUser />} />
        <Route path="/admin/productos" element={<AdminProducts />} />
        <Route path="/admin/productos/nuevo" element={<ProductForm />} />
        <Route path="/admin/pedidos" element={<AdminOrders />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
