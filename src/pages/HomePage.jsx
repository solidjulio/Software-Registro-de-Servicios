import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import PageIntro from '../components/common/PageIntro';
import RequestHighlights from '../components/student/RequestHighlights';

function HomePage() {
  return (
    <div className="page-shell grid gap-10 pb-10 pt-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-16">
      <section className="grid gap-7">
        <PageIntro
          eyebrow="Universidad"
          title="Sistema de Registro de Servicios Estudiantiles mediante Codigo QR"
          description="Una experiencia unificada para que el estudiantado registre solicitudes desde su telefono y el personal administrativo pueda dar seguimiento con un panel claro y profesional."
        />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/registro">
            <Button className="w-full sm:w-auto">Abrir formulario estudiantil</Button>
          </Link>
          <Link to="/admin">
            <Button variant="secondary" className="w-full sm:w-auto">
              Ir al dashboard admin
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 text-sm leading-7 text-ink-600 sm:grid-cols-3">
          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-panel">
            <p className="text-3xl font-semibold text-ink-900">QR</p>
            <p className="mt-2">Entrada directa al formulario desde material impreso o puntos de servicio.</p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-panel">
            <p className="text-3xl font-semibold text-ink-900">Casos</p>
            <p className="mt-2">Seguimiento por numero de caso, fecha de registro y estado administrativo.</p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-panel">
            <p className="text-3xl font-semibold text-ink-900">Supabase-ready</p>
            <p className="mt-2">La estructura ya separa vistas, servicios y placeholder de integracion futura.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-[2rem] border border-black/10 bg-ink-900 bg-grid bg-[size:42px_42px] p-6 text-white shadow-panel sm:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-sun-300">Experiencia principal</p>
          <h2 className="mt-4 font-display text-3xl">Registro agil, claro y listo para operacion diaria.</h2>
          <p className="mt-4 text-sm leading-7 text-white/75">
            El formulario movil prioriza velocidad y validacion amable. El panel admin organiza casos,
            estados, notas y filtros sin depender aun de backend real.
          </p>
        </div>
        <RequestHighlights />
      </section>
    </div>
  );
}

export default HomePage;
