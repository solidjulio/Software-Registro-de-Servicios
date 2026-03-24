function EmptyState({ title, description }) {
  return (
    <div className="panel flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-4 rounded-full bg-sun-100 p-4 text-brand-700">
        <div className="h-10 w-10 rounded-full border-2 border-current border-dashed" />
      </div>
      <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-600">{description}</p>
    </div>
  );
}

export default EmptyState;
