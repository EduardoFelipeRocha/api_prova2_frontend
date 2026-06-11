export default function Notice({ type = 'info', message, onClose }) {
  if (!message) {
    return null;
  }

  const styles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    error: 'border-rose-200 bg-rose-50 text-rose-900',
    info: 'border-sky-200 bg-sky-50 text-sky-900'
  };

  return (
    <div className={`flex items-start justify-between gap-4 rounded-md border px-4 py-3 text-sm ${styles[type]}`}>
      <span>{message}</span>
      {onClose ? (
        <button type="button" className="font-semibold" onClick={onClose} aria-label="Fechar mensagem">
          x
        </button>
      ) : null}
    </div>
  );
}
