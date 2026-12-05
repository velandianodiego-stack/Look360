import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { restablecerPassword } from '../../services/authService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';

// Supabase redirige aquí con #access_token=...&type=recovery en la URL
function tokenDeRecuperacion() {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  return hash.get('access_token');
}

export default function ResetPassword() {
  const navigate = useNavigate();
  const toast = useToast();
  const token = useMemo(tokenDeRecuperacion, []);
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 6) return toast('Mínimo 6 caracteres', 'error');
    if (password !== repeat) return toast('Las contraseñas no coinciden', 'error');
    setSaving(true);
    try {
      await restablecerPassword(token, password);
      window.history.replaceState(null, '', '/reset-password'); // quita el token de la URL
      toast('Contraseña actualizada correctamente.', 'ok');
      navigate('/login', { replace: true });
    } catch (err) {
      toast(mensajeError(err), 'error');
    } finally { setSaving(false); }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit} noValidate>
        <h2>Crea una nueva contraseña</h2>
        {!token ? (
          <>
            <p className="err center">El enlace es inválido o expiró. Solicita uno nuevo.</p>
            <Link className="link center" to="/recuperar-password">Solicitar otro enlace</Link>
          </>
        ) : (
          <>
            <label className="field"><span>Nueva contraseña</span>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></label>
            <label className="field"><span>Repite la contraseña</span>
              <input type="password" value={repeat} onChange={(e) => setRepeat(e.target.value)} autoComplete="new-password" /></label>
            <button className="btn" disabled={saving}>{saving ? 'Guardando…' : 'Guardar contraseña'}</button>
          </>
        )}
      </form>
    </div>
  );
}
