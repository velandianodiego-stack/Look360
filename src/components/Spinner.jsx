export default function Spinner({ full = false }) {
  return (
    <div className={full ? 'center-full' : 'center-box'}>
      <div className="spinner" aria-label="Cargando" />
    </div>
  );
}
