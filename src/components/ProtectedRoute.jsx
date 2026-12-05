import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

// Protege rutas privadas y separa cliente / administrador (RootDecider de Flutter)
export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner full />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.rol)) {
    return <Navigate to={user.rol === 'admin' ? '/admin/usuarios' : '/catalogo'} replace />;
  }
  return children;
}
