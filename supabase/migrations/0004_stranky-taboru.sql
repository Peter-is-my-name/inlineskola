/*
  Samostatná stránka pro každý tábor.

  Klient si přál, aby každý tábor měl vlastní adresu ve tvaru, jaký měl
  starý web — např. /inline-primestsky-tabor-cerny-most/. Adresy proto
  nepočítáme z názvu, ale ukládáme; 48 z 51 táborů má adresu převzatou ze
  starého webu, aby odkazy z Googlu a z letáků dál fungovaly.

  Texty jsou volitelné. Tábor bez vlastního textu stránku pořád má —
  ukáže na ní popis, termín a přihlášku, které už v databázi jsou.
*/
alter table public.camp_locations
  add column if not exists slug              text,
  add column if not exists intro             text not null default '',
  add column if not exists venue_description text not null default '',
  add column if not exists activities        text not null default '',
  add column if not exists terms             text not null default '',
  add column if not exists price_note        text not null default '',
  add column if not exists schedule          text not null default '';

comment on column public.camp_locations.slug is
  'Adresa stránky tábora bez lomítek, např. inline-primestsky-tabor-cerny-most.';
comment on column public.camp_locations.activities is
  'Co se na táboře dělá — jeden řádek = jedna odrážka.';

-- Dvě stránky nesmí mít stejnou adresu, jinak by si přepisovaly obsah.
create unique index if not exists camp_locations_slug_key
  on public.camp_locations (slug)
  where slug is not null and deleted_at is null;
