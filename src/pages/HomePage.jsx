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
            description="Este portal centraliza la recepción de casos académicos y administrativos. El estudiantado puede completar su solicitud desde el teléfono y el personal autorizado puede dar seguimiento desde el panel interno."
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/registro">
              <Button className="w-full sm:w-auto">Registrar una solicitud</Button>
            </Link>
            <Link to="/admin">
              <Button variant="secondary" className="w-full sm:w-auto">
                Entrar al panel admin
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
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-500">
              Ruta recomendada para el QR
            </p>
            <p className="mt-4 text-3xl font-semibold text-ink-900">/registro</p>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              El código QR publicado en afiches, oficinas o puntos de servicio debe dirigir
              directamente al formulario para reducir fricción y agilizar la captura del caso.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-black/10 bg-ink-900 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sun-300">
              Alcance del portal
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-white/80">
              <li>Orientación académica y consultas administrativas.</li>
              <li>Cambios relacionados con matrícula o procesos estudiantiles.</li>
              <li>Seguimiento institucional mediante estado y notas internas.</li>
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
          <h2 className="mt-3 text-xl font-semibold text-ink-900">Generación del expediente</h2>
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

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-panel sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">Información general</p>
            <h2 className="mt-3 text-2xl font-semibold text-ink-900">
              Recomendaciones para el uso del sistema
            </h2>
            <div className="mt-4 grid gap-3 text-sm leading-7 text-ink-600">
              <p>Verifica que el QR publicado resuelva a la ruta pública terminada en `/registro`.</p>
              <p>Solicita al estudiantado que complete correo, teléfono y descripción del asunto con datos vigentes.</p>
              <p>Utiliza el panel administrativo para documentar seguimiento, cambios de estado y cierre del expediente.</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-black/10 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
              Accesos del portal
            </p>
            <div className="mt-4 grid gap-3">
              <Link to="/registro">
                <Button className="w-full">Formulario público</Button>
              </Link>
              <Link to="/admin">
                <Button variant="secondary" className="w-full">
                  Panel administrativo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
