import { createContext, useContext, useEffect, useState } from 'react';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  // El acceso al panel depende de que el usuario autenticado exista
  // en public.admin_users y tenga la bandera is_active en true.
  async function resolveAdminStatus(nextSession) {
    if (!nextSession) {
      setIsAdmin(false);
      return;
    }

    const client = getSupabaseClient();
    const { data, error } = await client
      .from('admin_users')
      .select('id')
      .eq('user_id', nextSession.user.id)
      .eq('is_active', true)
      .maybeSingle();

    if (error) {
      setIsAdmin(false);
      throw error;
    }

    setIsAdmin(Boolean(data));
  }

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return undefined;
    }

    const client = getSupabaseClient();

    client.auth.getSession().then(async ({ data, error }) => {
      if (error) {
        setLoading(false);
        return;
      }

      try {
        setSession(data.session);
        setUser(data.session?.user ?? null);
        await resolveAdminStatus(data.session);
      } catch (_authError) {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      try {
        await resolveAdminStatus(nextSession);
      } catch (_error) {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async ({ email, password }) => {
    const client = getSupabaseClient();
    setLoading(true);
    const { data, error } = await client.auth.signInWithPassword({ email, password });

    if (error) {
      setLoading(false);
      throw error;
    }

    setSession(data.session);
    setUser(data.user);
    await resolveAdminStatus(data.session);
    setLoading(false);
    return data;
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      return;
    }

    const client = getSupabaseClient();
    const { error } = await client.auth.signOut();

    if (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        signIn,
        signOut,
        isAuthenticated: Boolean(session),
        isAdmin,
        isSupabaseConfigured,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }

  return context;
}
