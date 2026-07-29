-- =============================================================================
-- Inlineškola.cz — počiatočná schéma
-- =============================================================================
--
-- NÁVRHOVÉ ROZHODNUTIA (dohodnuté s Petrom):
--
-- 1. ŠTRUKTÚRA JE ZAMKNUTÁ. Klient mení obsah, nie štruktúru. Riadky označené
--    `is_system = true` (7 športov, hlavné sekcie, systémové stránky) sa nedajú
--    zmazať — chráni to navigáciu, sitemap a SEO pred nechceným rozbitím.
--
-- 2. DRAFT → NÁHĽAD → PUBLIKOVAŤ. Každá obsahová tabuľka má:
--      - typované stĺpce  = aktuálne PUBLIKOVANÉ hodnoty (číta ich verejný web)
--      - `draft jsonb`    = rozpracované zmeny (NULL = žiadne čakajúce zmeny)
--      - `is_published`   = bol riadok už niekedy publikovaný?
--    Verejný web číta stĺpce. Náhľad číta `draft` prekrytý cez stĺpce.
--    Publikovanie: draft sa zapíše do stĺpcov, uloží sa snapshot, draft = NULL.
--
-- 3. MÄKKÉ MAZANIE (`deleted_at`). Neodborný používateľ si musí vedieť zmazanie
--    vrátiť. Nič sa fyzicky nestráca.
--
-- 4. DIZAJNOVÉ SVG (doodly, logo, dekoratívne čiary) zostávajú v /public a NIE SÚ
--    v tabuľke `media` — nie sú to obsahové fotky a klient ich nemá meniť.
-- =============================================================================


-- =============================================================================
-- 1. TYPY
-- =============================================================================

create type public.user_role as enum ('admin', 'editor');
create type public.member_type as enum ('leadership', 'instructor');
create type public.price_item_kind as enum ('include', 'exclude', 'note');
create type public.media_folder as enum ('team', 'gallery', 'sports', 'camps', 'careers', 'pages');
create type public.topic_tone as enum ('yellow', 'green', 'blue', 'pink', 'lilac', 'orange', 'mint');


-- =============================================================================
-- 2. POMOCNÉ FUNKCIE
-- =============================================================================

-- Automatická aktualizácia updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- =============================================================================
-- 3. POUŽÍVATELIA
-- =============================================================================

create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text,
  role        public.user_role not null default 'editor',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Overenie prístupu do admina. Musí byť definované AŽ TERAZ — Postgres
-- validuje telo funkcie hneď pri vytvorení, takže `profiles` už musí existovať.
-- SECURITY DEFINER je nutné, inak by RLS na `profiles` spôsobila nekonečnú rekurziu.
create or replace function public.has_admin_access()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('admin', 'editor')
  );
$$;

-- Nový používateľ v auth.users → automaticky profil
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- =============================================================================
-- 4. MÉDIÁ (obsahové fotky — nahráva klient)
-- =============================================================================

create table public.media (
  id            uuid primary key default gen_random_uuid(),
  storage_path  text not null unique,
  public_url    text not null,
  alt           text not null default '',      -- povinné pri použití (SEO + prístupnosť)
  title         text,
  folder        public.media_folder not null,
  width         integer,
  height        integer,
  size_bytes    bigint,
  mime_type     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  created_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create index media_folder_idx on public.media (folder) where deleted_at is null;

create trigger media_updated_at
  before update on public.media
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 5. GLOBÁLNE NASTAVENIA
-- =============================================================================
-- key: 'contact' | 'socials' | 'legal_entities' | 'supporters' | 'seo_defaults' | 'footer'

create table public.settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  draft       jsonb,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references public.profiles(id) on delete set null
);

create trigger settings_updated_at
  before update on public.settings
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 6. ŠPORTY
-- =============================================================================

create table public.sports (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  label         text not null,
  strip_label   text,                          -- kratší popis na dlaždici (napr. "Koloběžky")
  icon_path     text not null,                 -- /illustrations/*.svg — dizajnový asset, zamknutý
  sort_order    integer not null default 0,
  is_active     boolean not null default true,
  is_system     boolean not null default true, -- 7 základných športov sa nedá zmazať
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger sports_updated_at
  before update on public.sports
  for each row execute function public.set_updated_at();

-- Detail športu (1:1)
create table public.sport_details (
  id                uuid primary key default gen_random_uuid(),
  sport_id          uuid not null unique references public.sports(id) on delete cascade,
  pill_label        text not null,
  title             text not null,
  description       text not null,
  poster_media_id   uuid references public.media(id) on delete set null,
  video_youtube_id  text,
  draft             jsonb,
  is_published      boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references public.profiles(id) on delete set null
);

create trigger sport_details_updated_at
  before update on public.sport_details
  for each row execute function public.set_updated_at();

-- Chipy "Co se děti na kurzu naučí?"
create table public.sport_topics (
  id            uuid primary key default gen_random_uuid(),
  sport_id      uuid not null references public.sports(id) on delete cascade,
  label         text not null,
  tone          public.topic_tone not null default 'yellow',
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create index sport_topics_sport_idx on public.sport_topics (sport_id, sort_order) where deleted_at is null;

create trigger sport_topics_updated_at
  before update on public.sport_topics
  for each row execute function public.set_updated_at();

-- Typy kurzov (Kroužky, Příměstské tábory, …)
create table public.sport_services (
  id            uuid primary key default gen_random_uuid(),
  sport_id      uuid not null references public.sports(id) on delete cascade,
  label         text not null,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create index sport_services_sport_idx on public.sport_services (sport_id, sort_order) where deleted_at is null;

create trigger sport_services_updated_at
  before update on public.sport_services
  for each row execute function public.set_updated_at();

-- Konkrétne lokality/termíny v rámci typu kurzu
create table public.service_entries (
  id                uuid primary key default gen_random_uuid(),
  service_id        uuid not null references public.sport_services(id) on delete cascade,
  location          text not null,
  schedule          text not null default '',
  description       text not null default '',
  registration_url  text,
  more_info_url     text,
  more_info_label   text,
  sort_order        integer not null default 0,
  draft             jsonb,
  is_published      boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references public.profiles(id) on delete set null,
  deleted_at        timestamptz
);

create index service_entries_service_idx on public.service_entries (service_id, sort_order) where deleted_at is null;

create trigger service_entries_updated_at
  before update on public.service_entries
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 7. PŘÍMĚSTSKÉ TÁBORY
-- =============================================================================

create table public.camp_categories (
  id            uuid primary key default gen_random_uuid(),
  key           text not null unique,
  label         text not null,
  emoji         text,
  icon_path     text,
  summary       text not null default '',
  price_from    text,
  age_range     text,
  sort_order    integer not null default 0,
  is_system     boolean not null default true,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger camp_categories_updated_at
  before update on public.camp_categories
  for each row execute function public.set_updated_at();

create table public.camp_locations (
  id                uuid primary key default gen_random_uuid(),
  category_id       uuid not null references public.camp_categories(id) on delete cascade,
  location          text not null,
  description       text,
  registration_url  text,
  sort_order        integer not null default 0,
  draft             jsonb,
  is_published      boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references public.profiles(id) on delete set null,
  deleted_at        timestamptz
);

create index camp_locations_category_idx on public.camp_locations (category_id, sort_order) where deleted_at is null;

create trigger camp_locations_updated_at
  before update on public.camp_locations
  for each row execute function public.set_updated_at();

-- Orientačný denný program
create table public.camp_schedule_items (
  id            uuid primary key default gen_random_uuid(),
  time_label    text not null,
  activity      text not null,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger camp_schedule_items_updated_at
  before update on public.camp_schedule_items
  for each row execute function public.set_updated_at();

-- Cena zahŕňa / nezahŕňa / poznámky
create table public.camp_price_items (
  id            uuid primary key default gen_random_uuid(),
  kind          public.price_item_kind not null,
  text          text not null,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger camp_price_items_updated_at
  before update on public.camp_price_items
  for each row execute function public.set_updated_at();

-- Karty "Proč naše tábory?"
create table public.camp_why_cards (
  id            uuid primary key default gen_random_uuid(),
  emoji         text,
  title         text not null,
  text          text not null,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger camp_why_cards_updated_at
  before update on public.camp_why_cards
  for each row execute function public.set_updated_at();

-- Referencie rodičov
create table public.testimonials (
  id            uuid primary key default gen_random_uuid(),
  quote         text not null,
  author        text not null,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 8. GALÉRIA
-- =============================================================================

create table public.gallery_categories (
  id            uuid primary key default gen_random_uuid(),
  key           text not null unique,
  label         text not null,
  icon_path     text,
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create trigger gallery_categories_updated_at
  before update on public.gallery_categories
  for each row execute function public.set_updated_at();

create table public.gallery_albums (
  id                  uuid primary key default gen_random_uuid(),
  category_id         uuid not null references public.gallery_categories(id) on delete cascade,
  title               text not null,
  date_range          text,
  photo_count         integer,
  url                 text not null,           -- odkaz na Rajče album
  thumbnail_media_id  uuid references public.media(id) on delete set null,
  sort_order          integer not null default 0,
  draft               jsonb,
  is_published        boolean not null default true,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  updated_by          uuid references public.profiles(id) on delete set null,
  deleted_at          timestamptz
);

create index gallery_albums_category_idx on public.gallery_albums (category_id, sort_order) where deleted_at is null;

create trigger gallery_albums_updated_at
  before update on public.gallery_albums
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 9. TÍM
-- =============================================================================

create table public.team_members (
  id              uuid primary key default gen_random_uuid(),
  member_type     public.member_type not null,
  name            text not null,
  photo_media_id  uuid references public.media(id) on delete set null,
  bio             text,
  sort_order      integer not null default 0,
  draft           jsonb,
  is_published    boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references public.profiles(id) on delete set null,
  deleted_at      timestamptz
);

create index team_members_type_idx on public.team_members (member_type, sort_order) where deleted_at is null;

create trigger team_members_updated_at
  before update on public.team_members
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 10. STRÁNKY (domov + jednoduché podstránky, blokový obsah)
-- =============================================================================

create table public.pages (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,        -- 'home', 'eshop', 'kontakt', …
  title           text not null,
  seo_title       text,
  seo_description text,
  og_media_id     uuid references public.media(id) on delete set null,
  blocks          jsonb not null default '[]'::jsonb,
  is_system       boolean not null default true,
  draft           jsonb,
  is_published    boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references public.profiles(id) on delete set null,
  deleted_at      timestamptz
);

create trigger pages_updated_at
  before update on public.pages
  for each row execute function public.set_updated_at();


-- =============================================================================
-- 11. VERZIE A AUDIT
-- =============================================================================

-- Snapshot pred každou publikáciou → možnosť vrátiť sa späť
create table public.content_versions (
  id          uuid primary key default gen_random_uuid(),
  entity      text not null,                   -- názov tabuľky
  entity_id   uuid not null,
  snapshot    jsonb not null,
  note        text,
  created_at  timestamptz not null default now(),
  created_by  uuid references public.profiles(id) on delete set null
);

create index content_versions_entity_idx on public.content_versions (entity, entity_id, created_at desc);

-- Kto, čo, kedy
create table public.audit_log (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.profiles(id) on delete set null,
  entity      text not null,
  entity_id   uuid,
  action      text not null,                   -- 'create' | 'update' | 'publish' | 'delete' | 'restore'
  changes     jsonb,
  created_at  timestamptz not null default now()
);

create index audit_log_created_idx on public.audit_log (created_at desc);


-- =============================================================================
-- 12. ROW LEVEL SECURITY
-- =============================================================================
-- Pravidlo: verejnosť vidí len publikovaný a nezmazaný obsah.
--           Prihlásený admin/editor vidí a mení všetko.

alter table public.profiles           enable row level security;
alter table public.media              enable row level security;
alter table public.settings           enable row level security;
alter table public.sports             enable row level security;
alter table public.sport_details      enable row level security;
alter table public.sport_topics       enable row level security;
alter table public.sport_services     enable row level security;
alter table public.service_entries    enable row level security;
alter table public.camp_categories    enable row level security;
alter table public.camp_locations     enable row level security;
alter table public.camp_schedule_items enable row level security;
alter table public.camp_price_items   enable row level security;
alter table public.camp_why_cards     enable row level security;
alter table public.testimonials       enable row level security;
alter table public.gallery_categories enable row level security;
alter table public.gallery_albums     enable row level security;
alter table public.team_members       enable row level security;
alter table public.pages              enable row level security;
alter table public.content_versions   enable row level security;
alter table public.audit_log          enable row level security;

-- Profily: každý vidí svoj, admin vidí všetky
create policy "profil: vlastný" on public.profiles
  for select using (id = auth.uid() or public.has_admin_access());

create policy "profil: admin spravuje" on public.profiles
  for all using (public.has_admin_access()) with check (public.has_admin_access());

-- Obsahové tabuľky: verejnosť vidí LEN publikované a nezmazané.
-- `is_published = false` = nový koncept, ktorý ešte nikdy nebol publikovaný —
-- ten sa nesmie dostať na verejný web. Admin ho vidí cez politiku nižšie,
-- takže náhľad konceptu funguje (prezerá ho prihlásený používateľ).
do $$
declare
  t text;
begin
  foreach t in array array[
    'sports', 'sport_topics', 'sport_services', 'service_entries',
    'camp_categories', 'camp_locations', 'camp_schedule_items',
    'camp_price_items', 'camp_why_cards', 'testimonials',
    'gallery_categories', 'gallery_albums', 'team_members', 'pages'
  ]
  loop
    execute format(
      'create policy "verejné čítanie" on public.%I for select
         using (deleted_at is null and is_published = true)', t
    );
    execute format(
      'create policy "admin spravuje" on public.%I for all
         using (public.has_admin_access()) with check (public.has_admin_access())', t
    );
  end loop;
end;
$$;

-- Médiá nemajú stav publikácie — obrázok je buď dostupný, alebo zmazaný.
create policy "verejné čítanie" on public.media for select using (deleted_at is null);
create policy "admin spravuje" on public.media for all
  using (public.has_admin_access()) with check (public.has_admin_access());

-- Detail športu (1:1, bez mäkkého mazania)
create policy "verejné čítanie" on public.sport_details for select
  using (is_published = true);
create policy "admin spravuje" on public.sport_details for all
  using (public.has_admin_access()) with check (public.has_admin_access());

create policy "verejné čítanie" on public.settings for select using (true);
create policy "admin spravuje" on public.settings for all
  using (public.has_admin_access()) with check (public.has_admin_access());

-- História a audit — len pre admina
create policy "admin číta verzie" on public.content_versions for select
  using (public.has_admin_access());
create policy "admin zapisuje verzie" on public.content_versions for insert
  with check (public.has_admin_access());

create policy "admin číta audit" on public.audit_log for select
  using (public.has_admin_access());
create policy "admin zapisuje audit" on public.audit_log for insert
  with check (public.has_admin_access());
