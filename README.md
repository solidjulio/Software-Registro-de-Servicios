# Sistema de Registro de Servicios Estudiantiles mediante Codigo QR

Frontend-only web application built with React, Vite and Tailwind CSS for a university department service request workflow accessed through QR code.

## Stack

- React
- Vite
- Tailwind CSS
- React Router
- Mock local service layer prepared for Supabase integration later

## Local run

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the localhost URL shown by Vite.

## Supabase setup

1. Copy `.env.example` to `.env`.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from your Supabase project.
3. Run the SQL in `supabase/schema.sql` from the Supabase SQL editor.
4. Create at least one admin user in Supabase Authentication with email/password.
5. Insert that auth user into `public.admin_users` with `is_active = true`.
6. Restart `npm run dev`.

If the environment variables are not configured, the app keeps using the local mock/localStorage flow. The app also accepts the legacy `VITE_SUPABASE_ANON_KEY` name for backward compatibility.

## Routes

- `/`
- `/registro`
- `/admin`
- `/admin/casos`
- `/admin/casos/:id`

## Project structure

```text
src/
  components/
    admin/
    common/
    student/
  hooks/
  layouts/
  lib/
  mock/
  pages/
  services/
  utils/
```

## Notes

- The service layer in `src/services/requestService.js` now supports Supabase and falls back to local mock data when env vars are missing.
- `/admin` is now protected with Supabase Auth. Use `/admin/login` to access the internal panel.
- `supabase/schema.sql` allows public inserts for student requests and restricts admin reads, updates and internal notes to authenticated users listed in `admin_users`.
