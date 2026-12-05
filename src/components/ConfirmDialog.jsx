export default function ConfirmDialog({ title, children, confirmText = 'Aceptar', danger = false, onCancel, onConfirm, disabled }) {
  return (
    <div className="modal-bg" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">
          <button className="btn-text" onClick={onCancel}>Cancelar</button>
          <button className={danger ? 'btn-text danger' : 'btn-text'} onClick={onConfirm} disabled={disabled}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
}
