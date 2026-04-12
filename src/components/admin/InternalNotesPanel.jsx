import { useState } from 'react';
import Button from '../common/Button';
import { formatDate } from '../../utils/formatters';

function InternalNotesPanel({ notes, onAddNote }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!value.trim()) {
      return;
    }

    try {
      await onAddNote(value.trim());
      setValue('');
      setError('');
    } catch (saveError) {
      setError(saveError.message || 'No se pudo guardar la nota.');
    }
  };

  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-ink-900">Notas internas</h3>
          <p className="mt-1 text-sm text-ink-500">Seguimiento visible solo para el personal.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5">
        <textarea
          className="field-base min-h-28 resize-y"
          placeholder="Agregar observacion, proximo paso o evidencia del seguimiento."
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <div className="mt-4 flex justify-end">
          <Button type="submit">Guardar nota</Button>
        </div>
        {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
      </form>

      <div className="mt-6 grid gap-4">
        {notes.length === 0 ? (
          <p className="rounded-2xl border border-black/5 bg-sun-50 px-4 py-5 text-sm text-ink-500">
            No hay notas internas para este caso.
          </p>
        ) : (
          notes.map((note) => (
            <article key={note.id} className="rounded-3xl border border-black/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-ink-800">{note.author}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-ink-400">
                  {formatDate(note.createdAt)}
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-ink-600">{note.content}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default InternalNotesPanel;
