const highlights = [
  'Acceso rapido desde QR sin instalar aplicaciones.',
  'Formulario optimizado para uso en telefono.',
  'Generacion inmediata de numero de caso y fecha de registro.',
];

function RequestHighlights() {
  return (
    <div className="grid gap-4">
      {highlights.map((item) => (
        <div key={item} className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-panel">
          <p className="text-sm leading-6 text-slate-700">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default RequestHighlights;
