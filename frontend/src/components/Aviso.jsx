export function Aviso({ aviso }) {
  return (
    <div role="status" aria-live="polite">
      {aviso && (
        <div className={`alert alert-${aviso.tipo}`} role="alert">
          {aviso.texto}
        </div>
      )}
    </div>
  );
}