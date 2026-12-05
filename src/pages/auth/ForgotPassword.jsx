import { useState } from 'react';
import { Link } from 'react-router-dom';
import { enviarRecuperacion } from '../../services/authService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function ForgotPassword() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) return toast('Ingresa un correo válido', 'error');
    setSending(true);
    try {
      await enviarRecuperacion(email.trim());
      setSent(true);
      toast('Revisa tu correo: te enviamos el enlace para cambiar la contraseña.', 'ok');
    } catch (err) {
      toast(mensajeError(err), 'error');
    } finally { setSending(false); }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit} noValidate>
        <h2>Recuperar contraseña</h2>
        <p className="muted">Escribe tu correo y te enviaremos un enlace para crear una nueva contraseña.</p>
        <label className="field">
          <span>Correo electrónico</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button className="btn" disabled={sending || sent}>{sending ? 'Enviando…' : sent ? 'Correo enviado' : 'Enviar correo'}</button>
        <Link className="link center" to="/login">Volver a iniciar sesión</Link>
      </form>
    </div>
  );
}
