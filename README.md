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

- This version uses mock data and local state only.
- `src/lib/supabase.js` is a placeholder for future backend integration.
- The service layer in `src/services/requestService.js` is intentionally isolated so it can later be replaced by Supabase calls.
