const statusStyles = {
  Recibido: 'bg-sun-100 text-ink-900 ring-1 ring-sun-200',
  'En proceso': 'bg-brand-100 text-brand-800 ring-1 ring-brand-200',
  Atendido: 'bg-brand-600 text-white ring-1 ring-brand-700',
  Referido: 'bg-ink-100 text-ink-800 ring-1 ring-ink-200',
  Cerrado: 'bg-ink-900 text-white ring-1 ring-ink-900',
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[status] || 'bg-ink-100 text-ink-800'
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
