import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { user, login, working, error, setError } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errs, setErrs] = useState({});

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const v = {};
    if (!email.includes('@')) v.email = 'Correo inválido';
    if (password.length < 6) v.password = 'Mínimo 6 caracteres';
    setErrs(v);
    if (Object.keys(v).length) return;
    if (await login(email.trim(), password)) navigate('/', { replace: true });
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit} noValidate>
        <h1 className="brand">LOOK 360</h1>
        <p className="muted center">Tu tienda de ropa online</p>

        <label className="field">
          <span>Correo electrónico</span>
          <div className="input-icon"><Mail size={18} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
          {errs.email && <small className="err">{errs.email}</small>}
        </label>
        <label className="field">
          <span>Contraseña</span>
          <div className="input-icon"><Lock size={18} /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
          {errs.password && <small className="err">{errs.password}</small>}
        </label>

        {error && <p className="err center">{error}</p>}
        <button className="btn" disabled={working}>{working ? 'Ingresando…' : 'Ingresar'}</button>
        <Link className="link center" to="/recuperar-password" onClick={() => setError(null)}>¿Olvidaste tu contraseña?</Link>
        <Link className="link center" to="/registro" onClick={() => setError(null)}>¿No tienes cuenta? Regístrate</Link>
      </form>
    </div>
  );
}
