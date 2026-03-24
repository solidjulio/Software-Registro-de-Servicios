function StatCard({ label, value, caption }) {
  return (
    <div className="panel p-6">
      <p className="text-sm font-medium text-ink-500">{label}</p>
      <p className="mt-4 text-4xl font-semibold tracking-tight text-ink-900">{value}</p>
      <p className="mt-3 text-sm leading-6 text-ink-600">{caption}</p>
    </div>
  );
}

export default StatCard;
