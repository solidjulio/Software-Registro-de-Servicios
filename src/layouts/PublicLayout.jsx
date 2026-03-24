import { Link, Outlet } from 'react-router-dom';

function PublicLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(240,194,29,0.12),_transparent_28%),linear-gradient(180deg,#ffffff_0%,#f7f7f7_100%)]">
      <header className="page-shell py-6">
        <div className="flex items-center justify-between gap-4 rounded-full border border-black/10 bg-white px-5 py-4 shadow-panel backdrop-blur">
          <Link to="/" className="font-display text-lg text-ink-900">
            Sistema QR
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/registro" className="rounded-full px-4 py-2 text-sm font-medium text-ink-700 hover:bg-sun-50">
              Registro
            </Link>
            <Link to="/admin" className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white">
              Admin
            </Link>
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
