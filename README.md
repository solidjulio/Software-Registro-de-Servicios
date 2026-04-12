# Sistema de Registro de Servicios Estudiantiles mediante Código QR

Aplicación web construida con React, Vite y Tailwind CSS para capturar solicitudes estudiantiles desde un código QR, gestionarlas en un panel administrativo protegido y ofrecer una consulta pública de estado para el estudiante.

## Estado del proyecto

La aplicación ya está lista para operar con backend real en Supabase:

- el formulario público registra casos en `public.cases`
- el panel administrativo exige autenticación con Supabase Auth
- el acceso administrativo depende de `public.admin_users`
- las notas internas viven en `public.internal_notes`
- cada caso puede incluir un `public_message` visible para el estudiante
- existe una consulta pública para revisar solicitudes usando identidad académica
- el proyecto puede desplegarse como SPA en Netlify

## Stack técnico

- React 18
- Vite 5
- Tailwind CSS 3
- React Router 6
- Supabase
  - Auth para el panel administrativo
  - Postgres para persistencia
  - RLS para control de acceso
  - RPC para consulta pública controlada del estado de casos

## Flujos funcionales

### 1. Registro público

1. El estudiante escanea un QR o entra al portal.
2. Accede a `/registro`.
3. Completa el formulario con sus datos académicos y de contacto.
4. El sistema registra el caso y devuelve un número de expediente.

### 2. Consulta estudiantil

1. El estudiante entra a `/consulta`.
2. Se identifica con:
   - nombre
   - apellido
   - número de estudiante
   - correo electrónico
   - programa de estudio
3. El número de caso es opcional y solo refina la búsqueda.
4. Si existen varias solicitudes, el portal:
   - lista todas las coincidencias
   - muestra `Activos` por defecto
   - permite alternar a `Cerrados`
   - deja seleccionar el expediente que se quiere revisar
5. El estudiante puede ver:
   - estado del caso
   - fecha de registro
   - última actualización
   - servicio solicitado
   - curso relacionado
   - mensaje publicado por el departamento

### 3. Gestión administrativa

1. El personal entra por `/admin/login`.
2. Supabase Auth valida correo y contraseña.
3. La app verifica que el usuario exista en `public.admin_users`.
4. Si está activo, puede:
   - consultar expedientes
   - actualizar estados
   - añadir notas internas
   - publicar un mensaje visible para el estudiante
   - exportar un resumen del caso

## Estructura del proyecto

```text
src/
  components/
    admin/        Componentes del panel interno
    auth/         Protección de rutas y control de acceso
    common/       Controles reutilizables
    student/      Componentes del formulario y consulta pública
  context/        Estado global de autenticación
  hooks/          Carga de casos y filtros
  layouts/        Estructura pública y administrativa
  lib/            Inicialización del cliente de Supabase
  mock/           Datos de respaldo para desarrollo local
  pages/          Pantallas principales
  services/       Capa de acceso a datos
  utils/          Formateadores, validaciones y utilidades
supabase/
  schema.sql      Esquema inicial, función RPC y políticas RLS
```

## Rutas principales

- `/`
- `/registro`
- `/consulta`
- `/qr`
- `/admin/login`
- `/admin`
- `/admin/casos`
- `/admin/casos/:id`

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
- `VITE_PUBLIC_APP_URL` fija la URL pública que usará el QR del formulario
- `.env` y variantes sensibles están excluidos del repositorio mediante `.gitignore`

## Configuración de Supabase

1. Crea el proyecto en Supabase.
2. Copia `Project URL` y `Publishable Key`.
3. Ejecuta [supabase/schema.sql](supabase/schema.sql).
4. Crea el usuario administrativo en `Authentication > Users`.
5. Inserta ese usuario en `public.admin_users` con `is_active = true`.

Ejemplo:

```sql
insert into public.admin_users (user_id, email, full_name, is_active)
values ('UUID_DEL_USUARIO_AUTH', 'admin@dominio.com', 'Administrador Principal', true);
```

## Contrato de datos relevante

### Tabla `public.cases`

Campos clave que usa la app:

- `case_number`
- `status`
- `student_first_name`
- `student_last_name`
- `student_number`
- `academic_program`
- `email`
- `phone`
- `service_type`
- `related_course`
- `issue_description`
- `public_message`

### Tabla `public.internal_notes`

Se usa solo para seguimiento interno. No se expone al estudiante.

### Tabla `public.admin_users`

Define qué usuarios autenticados tienen acceso real al panel.

## Función RPC para consulta estudiantil

La consulta pública no lee directamente la tabla `cases`. En su lugar usa la función:

```sql
public.lookup_student_case(...)
```

Esta función:

- valida la identidad del estudiante con sus datos académicos
- permite usar el número de caso como filtro opcional
- devuelve múltiples coincidencias ordenadas por fecha de registro
- no expone notas internas ni campos administrativos sensibles

Si ya tenías la base creada antes de este flujo, asegúrate de haber actualizado la función `lookup_student_case(...)` con la versión más reciente del archivo [supabase/schema.sql](supabase/schema.sql).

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
2. Verifica:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Añade:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_PUBLIC_APP_URL`
4. Publica el sitio.

## QR del formulario

El QR oficial debe apuntar a:

```text
https://tu-dominio-publico/registro
```

No conviene imprimir el QR final antes de tener el dominio definitivo.

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
```

## Verificación mínima antes de publicar

- `npm run build` compila sin errores
- `/registro` crea casos en Supabase
- `/consulta` devuelve coincidencias válidas
- `/admin/login` autentica correctamente
- `/admin/casos` lista expedientes reales
- el detalle del caso puede guardar `public_message`
- `admin_users` contiene al menos un administrador activo
- las variables sensibles no están versionadas

## Consideraciones de seguridad

- la app cliente solo usa la clave pública de Supabase
- la lectura y actualización de casos está protegida por RLS
- las notas internas solo son visibles para administradores autenticados
- la consulta estudiantil usa una RPC controlada, no lectura directa de la tabla
- `public_message` es el único texto administrativo expuesto al estudiante

## Trabajo pendiente razonable

- normalizar catálogos como estados y tipos de servicio
- añadir pruebas automatizadas para la consulta estudiantil y rutas protegidas
- incorporar historial formal de cambios de estado
- mejorar la auditoría de acciones administrativas
