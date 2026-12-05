import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const { user, register, working, error, setError } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [f, setF] = useState({ nombre: '', telefono: '', email: '', password: '' });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const v = {};
    if (!f.nombre.trim()) v.nombre = 'Requerido';
    if (!/^[0-9+\s]{7,15}$/.test(f.telefono.trim())) v.telefono = 'Número de celular inválido';
    if (!f.email.includes('@')) v.email = 'Correo inválido';
    if (f.password.length < 6) v.password = 'Mínimo 6 caracteres';
    setErrs(v);
    if (Object.keys(v).length) return;
    if (await register(f.nombre.trim(), f.email.trim(), f.password, f.telefono.trim())) {
      toast('Cuenta creada. ¡Bienvenido!', 'ok');
      navigate('/', { replace: true });
    }
  };

  const campo = (k, label, type = 'text', extra = {}) => (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={f[k]} onChange={set(k)} {...extra} />
      {errs[k] && <small className="err">{errs[k]}</small>}
    </label>
  );

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit} noValidate>
        <h2>Crear cuenta</h2>
        {campo('nombre', 'Nombre completo', 'text', { autoComplete: 'name' })}
        {campo('telefono', 'Número de celular', 'tel', { autoComplete: 'tel' })}
        {campo('email', 'Correo electrónico', 'email', { autoComplete: 'email' })}
        {campo('password', 'Contraseña', 'password', { autoComplete: 'new-password' })}
        {error && <p className="err center">{error}</p>}
        <button className="btn" disabled={working}>{working ? 'Creando…' : 'Registrarme'}</button>
        <Link className="link center" to="/login" onClick={() => setError(null)}>Ya tengo cuenta</Link>
      </form>
    </div>
  );
}
