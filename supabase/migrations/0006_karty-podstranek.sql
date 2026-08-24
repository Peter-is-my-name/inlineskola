/*
  Karty na podstránkách „Dále nabízíme".

  Šest stránek (bruslírna, dárkové poukázky, firemní akce, narozeninové
  oslavy, noční jízdy, pro školky a školy) mělo karty napevno v kódu —
  klient si přál je měnit sám.

  Všechny karty mají stejný tvar, jen jinou roli:
    karta — značka je emoji („🎟️ Poukázka na lekci")
    krok  — značka je pořadové číslo („01 Kontaktujte nás")
  Proto jedna tabulka a ne šest; jinak by se stejná logika psala pořád
  dokola a admin by pro každou stránku vypadal jinak.
*/
create table if not exists public.page_cards (
  id            uuid primary key default gen_random_uuid(),
  page_slug     text not null,
  kind          text not null default 'karta' check (kind in ('karta', 'krok')),
  badge         text not null default '',
  title         text not null,
  text          text not null default '',
  detail        text not null default '',
  sort_order    integer not null default 0,
  draft         jsonb,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.profiles(id) on delete set null,
  deleted_at    timestamptz
);

create index if not exists page_cards_stranka_idx
  on public.page_cards (page_slug, kind, sort_order)
  where deleted_at is null;

create trigger page_cards_updated_at
  before update on public.page_cards
  for each row execute function public.set_updated_at();

comment on column public.page_cards.badge is
  'Emoji u karty, nebo pořadové číslo u kroku („01").';
comment on column public.page_cards.detail is
  'Drobná poznámka pod textem, například „od 8 dětí".';

-- Karty čte veřejný web, takže musí být vidět i bez přihlášení.
alter table public.page_cards enable row level security;

create policy "page_cards jsou veřejně čitelné"
  on public.page_cards for select
  to anon, authenticated
  using (deleted_at is null and is_published = true);

create policy "page_cards spravují přihlášení"
  on public.page_cards for all
  to authenticated
  using (true)
  with check (true);
