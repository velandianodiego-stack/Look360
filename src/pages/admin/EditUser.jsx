import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AppBar from '../../components/AppBar';
import Spinner from '../../components/Spinner';
import { obtenerUsuario, actualizarUsuario } from '../../services/profileService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [u, setU] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    obtenerUsuario(id).then(setU).catch((e) => toast(mensajeError(e), 'error'));
  }, [id, toast]);

  const guardar = async (e) => {
    e.preventDefault();
    if (!u.name.trim()) return toast('El nombre es requerido', 'error');
    setSaving(true);
    try { await actualizarUsuario(u.id, u); toast('Usuario actualizado', 'ok'); navigate('/admin/usuarios'); }
    catch (err) { toast(mensajeError(err), 'error'); }
    finally { setSaving(false); }
  };

  if (!u) return <Spinner />;
  const set = (k) => (e) => setU({ ...u, [k]: e.target.value });

  return (
    <>
      <AppBar title="Editar usuario" back />
      <form className="pad stack" onSubmit={guardar}>
        <label className="field"><span>Correo (no editable)</span><input value={u.email} disabled /></label>
        <label className="field"><span>Nombre</span><input value={u.name} onChange={set('name')} /></label>
        <label className="field"><span>Teléfono</span><input value={u.phone} onChange={set('phone')} /></label>
        <label className="field"><span>Dirección</span><input value={u.address} onChange={set('address')} /></label>
        <label className="field"><span>Rol</span>
          <select value={u.role} onChange={set('role')}>
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select></label>
        <button className="btn" disabled={saving}>{saving ? 'Guardando…' : 'Guardar cambios'}</button>
      </form>
    </>
  );
}
