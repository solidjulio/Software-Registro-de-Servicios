import { Navigate, Outlet, useLocation } from 'react-router-dom';
import EmptyState from '../common/EmptyState';
import { useAuth } from '../../context/AuthContext';

function ProtectedRoute() {
  const location = useLocation();
  const { loading, isAuthenticated, isAdmin, isSupabaseConfigured } = useAuth();

  if (!isSupabaseConfigured) {
    return (
      <div className="page-shell py-10">
        <EmptyState
          title="Supabase Auth no esta configurado"
          description="Configura VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY y crea un usuario en Supabase Auth para acceder al panel administrativo."
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-shell py-10">
        <EmptyState
          title="Verificando sesion"
          description="Comprobando el acceso administrativo en Supabase Auth."
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  if (!isAdmin) {
    return (
      <div className="page-shell py-10">
        <EmptyState
          title="Acceso administrativo no autorizado"
          description="Tu cuenta esta autenticada, pero no aparece en la lista de administradores activos. Agrega tu usuario en la tabla admin_users de Supabase."
        />
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
