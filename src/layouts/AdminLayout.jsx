import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#f2f2f2_100%)]">
      <div className="page-shell py-6 lg:py-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <AdminSidebar />
          <div className="grid gap-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
