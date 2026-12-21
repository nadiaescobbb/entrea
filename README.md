# Entrea

Entrea es una plataforma para descubrir eventos gratuitos e inscribirse en ellos. También permite que organizadores independientes creen sus propios perfiles, publiquen actividades y gestionen las inscripciones.

El proyecto nació de una idea sencilla: hacer más fácil encontrar actividades y darles a sus organizadores una herramienta para administrarlas sin depender de terceros.

Actualmente está en desarrollo.

## Qué se puede hacer

La plataforma contempla tres tipos de uso:

**Participantes**
- Explorar eventos sin tener una cuenta.
- Consultar fechas, horarios, ubicaciones y demás información.
- Registrarse para participar.
- Cancelar una inscripción y volver a inscribirse si todavía hay cupos.

**Organizadores**
- Crear y administrar varios perfiles de organizador.
- Publicar eventos desde cada perfil.
- Definir la capacidad de cada evento.
- Consultar las inscripciones recibidas.
- Modificar eventos publicados sin perder las inscripciones existentes.

**Administración**
- Moderar eventos y perfiles.
- Gestionar el funcionamiento general de la plataforma.

## Algunas decisiones del proyecto

Hay reglas que estamos definiendo desde el principio porque afectan directamente el funcionamiento de Entrea:

- Todos los eventos del MVP son gratuitos.
- Cada evento tiene su propia capacidad.
- No se puede superar la cantidad de cupos disponibles, incluso cuando varias personas intentan inscribirse al mismo tiempo.
- Cancelar una inscripción no elimina su historial.
- Los cambios importantes en un evento publicado deben conservar las inscripciones y contemplar la notificación a los participantes.
- Los permisos no dependen únicamente de lo que muestra la interfaz: también se controlan desde PostgreSQL mediante Row Level Security (RLS).

## Tecnologías

- React 19
- TypeScript 5.9
- Vite 7
- React Router 7
- Tailwind CSS 4
- Supabase y PostgreSQL
- Supabase Auth
- TanStack Query 5
- Zod
- Vitest
- Playwright

## Estructura del proyecto

El código está organizado por funcionalidades para mantener juntas las páginas, componentes y lógica de cada parte de la aplicación.

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   └── router/
├── components/
│   ├── ui/
│   └── shared/
├── features/
│   ├── auth/
│   ├── users/
│   ├── organizers/
│   ├── events/
│   ├── registrations/
│   └── admin/
├── services/
│   └── supabase/
├── hooks/
├── lib/
├── types/
├── styles/
└── main.tsx

docs/
├── product/
├── architecture/
└── security/

supabase/
├── migrations/
└── functions/

tests/
├── e2e/
└── fixtures/
```

## Cómo ejecutar el proyecto

Necesitás tener instalado Node.js y npm, además de un proyecto de Supabase.

Cloná el repositorio e instalá las dependencias:

```bash
git clone https://github.com/nadiaescobbb/entrea.git
cd entrea
npm install
```

Creá un archivo `.env.local` en la raíz:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=tu-publishable-key
```

Iniciá el servidor de desarrollo:

```bash
npm run dev
```

Otros comandos disponibles:

```bash
npm run build
npm run test:run
npm run test:e2e
```

## Sobre el proyecto

Entrea es un proyecto de portfolio en el que estoy trabajando para desarrollar y poner en práctica decisiones reales de producto y desarrollo: desde el modelo de datos y los permisos hasta la experiencia de uso, la concurrencia y las pruebas.