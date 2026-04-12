import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import PageIntro from '../components/common/PageIntro';
import RequestsTable from '../components/admin/RequestsTable';
import StatCard from '../components/admin/StatCard';
import QRCodeCard from '../components/admin/QRCodeCard';
import { useCases } from '../hooks/useCases';
import Button from '../components/common/Button';
import { buildDashboardStats } from '../utils/dashboardStats';

function AdminDashboardPage() {
  const { cases, loading, error } = useCases();
  const stats = buildDashboardStats(cases);

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <PageIntro
          eyebrow="Dashboard"
          title="Panel administrativo"
          description="Vista general de solicitudes, rendimiento operacional y acceso directo al detalle de cada caso."
        />
        <Link to="/admin/casos">
          <Button className="w-full lg:w-auto">Ver todos los casos</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <QRCodeCard />

      <section className="grid gap-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Solicitudes recientes</h2>
            <p className="mt-1 text-sm text-slate-500">Resumen de actividad reciente en el sistema.</p>
          </div>
        </div>

        {loading ? (
          <EmptyState
            title="Cargando solicitudes"
            description="Preparando datos simulados para el panel administrativo."
          />
        ) : error ? (
          <EmptyState title="No se pudo cargar el dashboard" description={error} />
        ) : (
          <RequestsTable cases={cases.slice(0, 4)} />
        )}
      </section>
    </>
  );
}

export default AdminDashboardPage;
