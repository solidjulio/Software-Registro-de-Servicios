import Button from '../common/Button';
import { formatDate } from '../../utils/formatters';

function ConfirmationCard({ submission, onReset }) {
  return (
    <div className="panel overflow-hidden">
      <div className="bg-ink-900 px-6 py-8 text-white sm:px-8">
        <span className="inline-flex rounded-full bg-sun-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink-900">
          Solicitud recibida
        </span>
        <h2 className="mt-4 font-display text-3xl">Tu caso fue registrado correctamente.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80">
          Guarda el numero de caso para futuras referencias. El personal administrativo podra darle
          seguimiento en el panel interno.
        </p>
      </div>

      <div className="grid gap-6 px-6 py-8 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4 rounded-3xl border border-sun-200 bg-sun-50 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-ink-500">Numero de caso</p>
            <p className="mt-2 text-3xl font-semibold text-ink-900">{submission.caseNumber}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-ink-500">Fecha de registro</p>
            <p className="mt-2 text-sm font-medium text-ink-700">{formatDate(submission.createdAt)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-ink-500">Servicio solicitado</p>
            <p className="mt-2 text-sm font-medium text-ink-700">{submission.tipo_servicio}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-ink-100 p-5">
          <div>
            <h3 className="text-lg font-semibold text-ink-900">Proximo paso</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Recibiras seguimiento mediante el correo registrado o por telefono si el caso requiere
              informacion adicional.
            </p>
          </div>
          <Button onClick={onReset}>Registrar otro caso</Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationCard;
