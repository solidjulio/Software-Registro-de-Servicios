import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import InputField from '../components/common/InputField';
import { useAuth } from '../context/AuthContext';

const initialValues = {
  email: '',
  password: '',
};

function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, isAuthenticated, isAdmin, isSupabaseConfigured } = useAuth();
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || '/admin';

  if (isAuthenticated && isAdmin) {
    return <Navigate to={destination} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await signIn(values);
      navigate(destination, { replace: true });
    } catch (signInError) {
      setError(signInError.message || 'No se pudo iniciar sesion.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell py-6">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-black/10 bg-ink-900 p-8 text-white shadow-panel">
          <p className="text-xs uppercase tracking-[0.24em] text-sun-300">Acceso administrativo</p>
          <h1 className="mt-4 font-display text-4xl leading-tight">Inicia sesion para entrar al panel.</h1>
          <p className="mt-4 text-sm leading-7 text-white/75">
            Este acceso usa Supabase Auth. Crea primero el usuario administrador en el dashboard de
            Supabase y luego utiliza ese correo y contrasena aqui.
          </p>
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-white/80">
            {isSupabaseConfigured
              ? 'La app ya detecta la configuracion de Supabase. Si el acceso falla, revisa el usuario creado en Authentication > Users y la tabla admin_users.'
              : 'Todavia faltan las variables VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en .env.'}
          </div>
        </section>

        <section className="panel p-6 sm:p-8">
          <div className="mb-8">
            <span className="inline-flex rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink-900">
              Login
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-ink-900">Panel interno</h2>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Ingresa con tu cuenta administrativa para consultar casos, actualizar estatus y guardar
              notas internas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <InputField
              label="Correo electronico"
              name="email"
              type="email"
              placeholder="admin@universidad.edu"
              value={values.email}
              onChange={handleChange}
            />
            <InputField
              label="Contrasena"
              name="password"
              type="password"
              placeholder="Tu contrasena"
              value={values.password}
              onChange={handleChange}
            />

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}

            <Button type="submit" className="w-full" disabled={!isSupabaseConfigured || isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar al panel'}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AdminLoginPage;
