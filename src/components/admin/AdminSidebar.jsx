import { NavLink } from 'react-router-dom';
import { dashboardLinks } from '../../utils/constants';

function AdminSidebar() {
  return (
    <aside className="panel h-fit p-4">
      <div className="rounded-3xl bg-ink-900 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.24em] text-sun-300">Panel interno</p>
        <h2 className="mt-3 text-xl font-semibold">Servicios estudiantiles</h2>
        <p className="mt-2 text-sm leading-6 text-white/75">
          Monitoreo de solicitudes, estatus y notas de seguimiento.
        </p>
      </div>

      <nav className="mt-4 grid gap-2">
        {dashboardLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-sun-100 text-ink-900 ring-1 ring-sun-300'
                  : 'text-ink-600 hover:bg-sun-50'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AdminSidebar;
