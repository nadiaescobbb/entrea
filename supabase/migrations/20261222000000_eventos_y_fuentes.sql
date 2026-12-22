-- Eventos de la cartelera y fuentes de donde salió la información.
-- Desde la web solo se leen los eventos publicados o finalizados. No hay
-- permisos de escritura: por ahora se cargan desde el panel de Supabase.

begin;

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (btrim(title) <> ''),
  category text not null check (category in (
    'Música', 'Cine y teatro', 'Talleres', 'Ferias y diseño', 'Aire libre',
    'Ciencia y charlas', 'Fiestas populares', 'Muestras'
  )),
  summary text,

  city text not null check (btrim(city) <> ''),
  province text not null check (province in (
    'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba',
    'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja',
    'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan',
    'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero',
    'Tierra del Fuego', 'Tucumán'
  )),
  venue text,
  address text,

  -- Un evento de un día solo lleva starts_on. Si dura varios días corridos,
  -- lleva ends_on. Si son fechas sueltas, van todas en dates.
  starts_on date not null,
  ends_on date,
  dates date[],
  weekdays smallint[],
  skipped_dates date[],
  starts_at time,
  hours text,

  note text,
  free_confirmed boolean not null default false,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'cancelled', 'completed')),
  origin text not null check (origin in ('organizer', 'entrea')),

  -- Última vez que se revisaron los datos. Es la fecha que ve el público.
  reviewed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),

  constraint events_ends_after_start check (ends_on > starts_on),
  constraint events_dates_valid check (
    dates is null
    or (
      cardinality(dates) >= 2
      and array_position(dates, null) is null
      and dates[1] = starts_on
      and starts_on <= all (dates)
      and ends_on is null
    )
  ),
  constraint events_weekdays_valid check (
    weekdays is null
    or (
      cardinality(weekdays) >= 1
      and weekdays <@ array[0, 1, 2, 3, 4, 5, 6]::smallint[]
      and ends_on is not null
    )
  ),
  constraint events_published_are_free check (
    status <> 'published' or free_confirmed
  )
);

comment on column public.events.weekdays is '0 = domingo, 6 = sábado';

create table public.event_sources (
  id uuid primary key default gen_random_uuid(),
  -- La procedencia no se borra: un evento con fuentes no se puede eliminar.
  event_id uuid not null references public.events (id) on delete restrict,
  name text not null check (btrim(name) <> ''),
  url text check (url ~ '^https?://'),
  checked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (event_id, url)
);

comment on table public.event_sources is
  'Uso interno. No se muestra al público: no tiene políticas de lectura.';

alter table public.events enable row level security;
alter table public.event_sources enable row level security;

revoke all on public.events, public.event_sources from anon, authenticated;
grant select on public.events to anon, authenticated;

create policy "Cualquiera lee los eventos publicados o finalizados"
  on public.events for select
  to anon, authenticated
  using (status in ('published', 'completed'));

commit;
