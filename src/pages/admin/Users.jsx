import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2, Search } from 'lucide-react';
import Spinner from '../../components/Spinner';
import ConfirmDialog from '../../components/ConfirmDialog';
import { obtenerUsuarios, eliminarUsuario } from '../../services/profileService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function Users() {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [borrar, setBorrar] = useState(null);

  const cargar = async () => {
    setLoading(true);
    try { setUsers(await obtenerUsuarios()); }
    catch (e) { toast(mensajeError(e), 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { cargar(); /* eslint-disable-next-line */ }, []);

  const filtrados = useMemo(() => {
    const s = q.trim().toLowerCase();
    return users.filter((u) => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
  }, [users, q]);

  const confirmar = async () => {
    try { await eliminarUsuario(borrar.id); toast('Usuario eliminado', 'ok'); setBorrar(null); cargar(); }
    catch (e) { toast(mensajeError(e), 'error'); setBorrar(null); }
  };

  return (
    <>
      <div className="input-icon"><Search size={18} />
        <input placeholder="Buscar por nombre o correo" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {loading ? <Spinner /> : (
        <div className="stack top">
          {filtrados.map((u) => (
            <div className="card pad-card row between" key={u.id}>
              <div className="grow">
                <strong>{u.name || '(sin nombre)'}</strong>
                <div className="muted small">{u.email}</div>
                <span className="pill">{u.role === 'admin' ? 'Administrador' : 'Usuario'}</span>
              </div>
              <Link className="icon-btn" to={`/admin/usuarios/${u.id}`} aria-label="Editar"><Pencil size={18} /></Link>
              <button className="icon-btn danger" onClick={() => setBorrar(u)} aria-label="Eliminar"><Trash2 size={18} /></button>
            </div>
          ))}
          {filtrados.length === 0 && <p className="empty">No hay usuarios</p>}
        </div>
      )}
      {borrar && (
        <ConfirmDialog title="Eliminar usuario" confirmText="Eliminar" danger onCancel={() => setBorrar(null)} onConfirm={confirmar}>
          ¿Seguro que deseas eliminar a {borrar.name}?
        </ConfirmDialog>
      )}
    </>
  );
}
