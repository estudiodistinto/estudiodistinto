-- Corré este archivo una vez en Supabase: SQL Editor > New query > pegar > Run.

-- 1) Trabajos del portfolio
create table if not exists public.trabajos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  cliente text,
  servicio text,
  descripcion_es text,
  descripcion_en text,
  imagen_url text,
  imagenes jsonb,           -- lista de imágenes del proyecto (la primera es la portada)
  servicio_en text,
  titulo_en text,
  agrupado boolean not null default false,
  posiciones jsonb,          -- opcional: posición fija de una pieza en la grilla, p. ej. {"/proyectos/esquina-04-h.jpg": 11}
 -- true: una sola pieza en la grilla; con el hover pasan las demás imágenes
  orden int not null default 0,
  publicado boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.trabajos enable row level security;

-- Cualquiera puede LEER los trabajos publicados. Escribir solo desde el panel de Supabase.
drop policy if exists "trabajos publicados son publicos" on public.trabajos;
create policy "trabajos publicados son publicos"
  on public.trabajos for select
  using (publicado = true);

-- 2) Mensajes del formulario de contacto
create table if not exists public.contactos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  email text not null,
  mensaje text not null,
  created_at timestamptz not null default now()
);

-- RLS activado y SIN policies: nadie desde el navegador puede leer ni escribir.
-- El sitio guarda los mensajes desde el servidor con la service role key.
alter table public.contactos enable row level security;

-- 3) Bucket público para las imágenes de los trabajos
insert into storage.buckets (id, name, public)
values ('trabajos', 'trabajos', true)
on conflict (id) do nothing;

drop policy if exists "imagenes de trabajos son publicas" on storage.objects;
create policy "imagenes de trabajos son publicas"
  on storage.objects for select
  using (bucket_id = 'trabajos');
