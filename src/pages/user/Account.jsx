import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, KeyRound } from 'lucide-react';
import AppBar from '../../components/AppBar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { actualizarUsuario } from '../../services/profileService';
import { enviarRecuperacion } from '../../services/authService';
import { mensajeError } from '../../services/api';

export default function Account() {
  const { user, logout, actualizarUsuarioLocal } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [saving, setSaving] = useState(false);

  const guardar = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast('El nombre es requerido', 'error');
    setSaving(true);
    try {
      const u = await actualizarUsuario(user.id, { name: name.trim(), phone: phone.trim(), address: address.trim() });
      actualizarUsuarioLocal(u);
      toast('Datos actualizados', 'ok');
    } catch (err) { toast(mensajeError(err), 'error'); }
    finally { setSaving(false); }
  };

  // Mismo flujo que Flutter: enviar el enlace de cambio de contraseña al correo
  const cambiarPassword = async () => {
    try { await enviarRecuperacion(user.email); toast('Te enviamos un enlace a tu correo para cambiar la contraseña.', 'ok'); }
    catch (err) { toast(mensajeError(err), 'error'); }
  };

  return (
    <>
      <AppBar title="Mi cuenta">
        <button className="icon-btn light" title="Cerrar sesión" onClick={() => { logout(); navigate('/login'); }}><LogOut size={20} /></button>
      </AppBar>
      <form className="pad stack" onSubmit={guardar}>
        <label className="field"><span>Nombre</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field"><span>Correo (no editable)</span><input value={user.email} disabled /></label>
        <label className="field"><span>Teléfono</span><input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        <label className="field"><span>Dirección de envío</span><input value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <button className="btn" disabled={saving}>{saving ? 'Guardando…' : 'Guardar cambios'}</button>
        <button type="button" className="btn-outline" onClick={cambiarPassword}><KeyRound size={16} /> Cambiar contraseña</button>
      </form>
    </>
  );
}
