import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AppBar({ title, back = false, children }) {
  const navigate = useNavigate();
  return (
    <header className="appbar">
      {back && <button className="icon-btn light" onClick={() => navigate(-1)} aria-label="Volver"><ArrowLeft size={20} /></button>}
      <h1>{title}</h1>
      <div className="spacer" />
      {children}
    </header>
  );
}
