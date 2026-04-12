# Sistema de Registro de Servicios Estudiantiles mediante Código QR

Aplicación web construida con React, Vite y Tailwind CSS para capturar solicitudes estudiantiles desde un código QR y darles seguimiento desde un panel administrativo protegido con Supabase Auth.

## Estado del proyecto

La solución ya está preparada para operar con backend real en Supabase:

- el formulario público registra casos en la tabla `public.cases`
- el panel administrativo exige autenticación
- el acceso al panel se concede únicamente a usuarios activos en `public.admin_users`
- las notas internas se almacenan en `public.internal_notes`
- el proyecto puede desplegarse como SPA en Netlify sin ajustes manuales adicionales

## Stack técnico

- React 18
- Vite 5
- Tailwind CSS 3
- React Router 6
- Supabase
  - Auth para acceso administrativo
  - Postgres para persistencia
  - RLS para segmentación de acceso

## Flujo funcional

### Flujo público

1. La persona escanea un QR.
2. El QR debe apuntar directamente a `/registro`.
3. El formulario valida los datos mínimos del caso.
4. La solicitud se inserta en Supabase y devuelve un número de caso.

### Flujo administrativo

1. El personal entra por `/admin/login`.
2. Supabase Auth valida correo y contraseña.
3. La app verifica si el usuario existe en `public.admin_users`.
4. Si está activo, puede consultar casos, cambiar estado y registrar notas internas.

## Estructura del proyecto

```text
src/
  components/
    admin/        Componentes del panel interno
    auth/         Protección de rutas y control de acceso
    common/       Controles reutilizables
    student/      Componentes del formulario público
  context/        Estado global de autenticación
  hooks/          Carga de casos y filtros
  layouts/        Estructura pública y administrativa
  lib/            Inicialización del cliente de Supabase
  mock/           Datos de respaldo para desarrollo local
  pages/          Pantallas principales
  services/       Capa de acceso a datos
  utils/          Formateadores, validaciones y utilidades
supabase/
  schema.sql      Esquema inicial y políticas RLS
```

## Variables de entorno

Copia `.env.example` a `.env` y completa:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=tu-clave-publica
VITE_PUBLIC_APP_URL=https://tu-sitio.netlify.app
```

Notas:

- la clave correcta para frontend es la `publishable key`
- no se debe usar `service_role` en el cliente
- `VITE_PUBLIC_APP_URL` permite fijar la URL pública que usará el QR del formulario
- `.env` y variantes sensibles están excluidos del repositorio mediante `.gitignore`

## Configuración de Supabase

1. Crea el proyecto en Supabase.
2. Copia `Project URL` y `Publishable Key`.
3. Ejecuta el script [supabase/schema.sql](supabase/schema.sql).
4. Crea el usuario administrativo en `Authentication > Users`.
5. Inserta ese usuario en `public.admin_users` con `is_active = true`.

Ejemplo de alta administrativa:

```sql
insert into public.admin_users (user_id, email, full_name, is_active)
values ('UUID_DEL_USUARIO_AUTH', 'admin@dominio.com', 'Administrador Principal', true);
```

## Desarrollo local

1. Instala dependencias:

```bash
npm install
```

2. Inicia el entorno local:

```bash
npm run dev
```

3. Abre la URL que devuelve Vite.

## Preparación para deploy

El repositorio ya incluye [netlify.toml](netlify.toml) con:

- `build command`: `npm run build`
- `publish directory`: `dist`
- `rewrite SPA`: todas las rutas resuelven a `index.html`

## Deploy en Netlify

1. Conecta el repositorio en Netlify.
2. Verifica estos parámetros:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Añade las variables de entorno:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Publica el sitio.
5. Cuando Netlify te entregue la URL final, úsala para el QR:

```text
https://tu-sitio.netlify.app/registro
```

## QR del formulario

El QR definitivo debe contener la ruta pública exacta del formulario:

```text
https://tu-dominio-publico/registro
```

No conviene imprimir un QR antes del deploy final porque cualquier cambio de dominio obliga a regenerarlo.

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
```

## Verificación mínima antes de publicar

- `npm run build` compila sin errores
- `/registro` crea casos en Supabase
- `/admin/login` autentica correctamente
- `/admin/casos` lista expedientes reales
- `admin_users` contiene al menos un administrador activo
- las variables sensibles no están versionadas

## Consideraciones de seguridad

- la app cliente solo usa la clave pública de Supabase
- la lectura y actualización de casos está protegida por RLS
- las notas internas solo son visibles para administradores autenticados
- la tabla `admin_users` actúa como capa de autorización por rol

## Trabajo pendiente razonable

- normalizar catálogos como estados y tipos de servicio en tablas separadas
- añadir auditoría más detallada de cambios administrativos
- incorporar pruebas automáticas para rutas protegidas y capa de servicios
- generar y descargar el QR final desde una vista administrativa
