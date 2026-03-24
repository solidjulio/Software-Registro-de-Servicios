function CaseInfoCard({ title, children }) {
  return (
    <div className="panel p-6">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4 grid gap-4 text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}

export default CaseInfoCard;
