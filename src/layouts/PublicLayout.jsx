import { Link, NavLink, Outlet } from 'react-router-dom';

const navigationItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Registro', to: '/registro' },
  { label: 'Admin', to: '/admin' },
];

function PublicLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(240,194,29,0.12),_transparent_28%),linear-gradient(180deg,#ffffff_0%,#f7f7f7_100%)]">
      <header className="page-shell py-6">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-black/10 bg-white px-5 py-4 shadow-panel backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="font-display text-lg text-ink-900">
            Servicios estudiantiles
          </Link>

          <nav className="flex flex-wrap items-center gap-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-ink-900 text-white'
                      : 'text-ink-700 hover:bg-sun-50 hover:text-ink-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="pb-14">
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;
