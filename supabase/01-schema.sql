-- =============================================================
-- Wohlfühlatmosphäre: Datenbank-Grundgerüst
-- Einmal im Supabase SQL Editor ausführen.
-- =============================================================

-- Hilfsfunktion: Ist der angemeldete Nutzer Admin?
-- Die Rolle steht in app_metadata, das nur der Server setzen kann.
create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create sequence if not exists public.products_position_seq start 1000;

-- -------------------------------------------------------------
-- Tabelle: products
-- -------------------------------------------------------------
create table if not exists public.products (
  id          text primary key,
  name        text not null,
  price       numeric(10, 2),
  image_url   text not null,
  images      text[],
  category    text not null check (category in ('kerzen', 'raysin', 'plotter')),
  dimensions  jsonb,
  variants    jsonb,
  position    integer not null default nextval('public.products_position_seq'),
  created_at  timestamptz not null default now()
);

alter table public.products enable row level security;

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant usage on sequence public.products_position_seq to authenticated;

create policy "Jeder darf Produkte lesen"
  on public.products for select
  to anon, authenticated
  using (true);

create policy "Nur Admin darf Produkte anlegen"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

create policy "Nur Admin darf Produkte aendern"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Nur Admin darf Produkte loeschen"
  on public.products for delete
  to authenticated
  using (public.is_admin());

-- -------------------------------------------------------------
-- Bild-Speicher: product-images (öffentlich lesbar)
-- -------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Nur Admin darf Bilder hochladen"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

create policy "Nur Admin darf Bilder aendern"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

create policy "Nur Admin darf Bilder loeschen"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
