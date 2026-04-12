import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import PageIntro from '../components/common/PageIntro';

function HomePage() {
  return (
    <div className="page-shell grid gap-8 pb-12 pt-4 lg:pb-16">
      <section className="grid gap-6 rounded-[2rem] border border-black/10 bg-white p-6 shadow-panel sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="grid gap-6">
          <PageIntro
            eyebrow="Portal institucional"
            title="Canal digital para registrar solicitudes estudiantiles"
            description="Este portal ofrece un punto de entrada claro para registrar solicitudes académicas y administrativas. El formulario está pensado para uso móvil y el seguimiento interno se gestiona desde el panel administrativo."
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/registro">
              <Button className="w-full sm:w-auto">Registrar una solicitud</Button>
            </Link>
            <Link to="/consulta">
              <Button variant="secondary" className="w-full sm:w-auto">
                Consultar una solicitud
              </Button>
            </Link>
            <Link to="/qr">
              <Button
                className="w-full bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-100 sm:w-auto"
              >
                Código QR
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 text-sm leading-6 text-ink-600 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-black/10 bg-slate-50 px-4 py-4">
              <p className="font-semibold text-ink-900">Ingreso directo</p>
              <p className="mt-2">El QR institucional conduce al formulario sin pasos intermedios.</p>
            </div>
            <div className="rounded-[1.5rem] border border-black/10 bg-slate-50 px-4 py-4">
              <p className="font-semibold text-ink-900">Confirmación inmediata</p>
              <p className="mt-2">Cada solicitud genera un número de caso para referencia y seguimiento.</p>
            </div>
            <div className="rounded-[1.5rem] border border-black/10 bg-slate-50 px-4 py-4">
              <p className="font-semibold text-ink-900">Gestión interna</p>
              <p className="mt-2">El equipo administrativo puede revisar, actualizar y documentar cada caso.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[1.75rem] border border-sun-200 bg-sun-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-500">Para estudiantes</p>
            <h2 className="mt-4 text-2xl font-semibold text-ink-900">Cuándo usar este sistema</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Utiliza este portal cuando necesites orientar una gestión académica, reportar una
              situación relacionada con matrícula, solicitar seguimiento administrativo o dejar
              constancia de una consulta formal para atención del departamento.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-black/10 bg-ink-900 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sun-300">
              Antes de enviar
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-white/80">
              <li>Ten a la mano tu número de estudiante y tu correo institucional o personal activo.</li>
              <li>Describe el asunto con suficiente detalle para facilitar la evaluación inicial.</li>
              <li>Si el caso se relaciona con un curso, incluye el código correcto en el formulario.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">Paso 1</p>
          <h2 className="mt-3 text-xl font-semibold text-ink-900">Completar el formulario</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">
            La persona estudiante registra sus datos, describe el asunto y envía la solicitud desde
            el formulario público.
          </p>
        </article>

        <article className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">Paso 2</p>
          <h2 className="mt-3 text-xl font-semibold text-ink-900">Confirmación del caso</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">
            El sistema registra el caso, conserva la información esencial y devuelve un identificador
            para referencia.
          </p>
        </article>

        <article className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">Paso 3</p>
          <h2 className="mt-3 text-xl font-semibold text-ink-900">Atención administrativa</h2>
          <p className="mt-3 text-sm leading-6 text-ink-600">
            El personal autorizado consulta el expediente, actualiza estatus y registra notas internas
            hasta el cierre del caso.
          </p>
        </article>
      </section>

    </div>
  );
}

export default HomePage;
