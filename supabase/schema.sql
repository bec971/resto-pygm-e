-- Schéma Supabase pour La Petite Pygmée
-- À exécuter dans l'éditeur SQL du projet Supabase.

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name_fr text not null,
  name_en text not null,
  ordre int not null default 0
);

create table if not exists dishes (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name_fr text not null,
  name_en text not null,
  description_fr text,
  description_en text,
  prix numeric not null,
  image_url text,
  est_plat_du_jour boolean not null default false,
  disponible boolean not null default true,
  created_at timestamptz not null default now()
);

alter table categories enable row level security;
alter table dishes enable row level security;

-- Lecture publique (menu affiché sans authentification)
create policy "public_read_categories" on categories
  for select using (true);

create policy "public_read_dishes" on dishes
  for select using (true);

-- Écriture réservée aux utilisateurs authentifiés (espace admin)
create policy "admin_write_categories" on categories
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "admin_write_dishes" on dishes
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Données de départ
insert into categories (name_fr, name_en, ordre) values
  ('Sauces & Accompagnements', 'Sauces & Sides', 1),
  ('Viandes & Grillades', 'Meats & Grills', 2),
  ('Fufu & Féculents', 'Fufu & Starches', 3),
  ('Boissons', 'Drinks', 4)
on conflict do nothing;
