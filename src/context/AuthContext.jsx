import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';
import { mensajeError } from '../services/api';
import { mapUser } from '../utils/userModel';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // carga inicial (cargarSesion en Flutter)
  const [working, setWorking] = useState(false);
  const [error, setError] = useState(null);

  // Restaurar sesión al abrir la app
  useEffect(() => {
    (async () => {
      if (sessionStorage.getItem('token')) {
        try {
          setUser(mapUserApi(await authService.obtenerMiPerfil()));
        } catch {
          sessionStorage.removeItem('token');
        }
      }
      setLoading(false);
    })();
  }, []);

  const login = useCallback(async (email, password) => {
    setWorking(true); setError(null);
    try {
      const { token, usuario } = await authService.login(email, password);
      sessionStorage.setItem('token', token);
      setUser(mapUserApi(usuario));
      return true;
    } catch (e) {
      setError(mensajeError(e));
      return false;
    } finally { setWorking(false); }
  }, []);

  const register = useCallback(async (nombre, email, password, telefono) => {
    setWorking(true); setError(null);
    try {
      await authService.register({ nombre, email, password, telefono });
      // Flutter iniciaba sesión al registrarse; hacemos lo mismo
      const { token, usuario } = await authService.login(email, password);
      sessionStorage.setItem('token', token);
      setUser(mapUserApi(usuario));
      return true;
    } catch (e) {
      setError(mensajeError(e));
      return false;
    } finally { setWorking(false); }
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('token');
    setUser(null);
  }, []);

  // Devuelve el usuario en el formato interno, con 'rol' para el router
  const value = { user: user && { ...user, rol: user.role }, loading, working, error, setError,
    isAdmin: user?.role === 'admin', login, register, logout,
    actualizarUsuarioLocal: (u) => setUser(u) };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

const mapUserApi = (j) => mapUser(j);
