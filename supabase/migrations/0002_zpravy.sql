-- =============================================================================
-- Zprávy z kontaktního formuláře
-- =============================================================================
-- Zpráva se ukládá do databáze VŽDY, i když se e-mail nepodaří odeslat.
-- Bez toho by výpadek e-mailové služby znamenal ztracenou poptávku — a to je
-- pro školu přímá ztráta zákazníka.

create table public.messages (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  email         text not null,
  phone         text,
  body          text not null,
  -- Podařilo se odeslat notifikační e-mail?
  emailed_at    timestamptz,
  email_error   text,
  -- Odkud přišla — /kontakt nebo úvodní stránka
  source        text,
  handled_at    timestamptz,
  created_at    timestamptz not null default now()
);

create index messages_created_idx on public.messages (created_at desc);
create index messages_nevyrizene_idx on public.messages (created_at desc)
  where handled_at is null;

alter table public.messages enable row level security;

-- Veřejnost nesmí zprávy číst ani zapisovat přímo — zápis jde výhradně
-- přes server akci se servisním klíčem, čtení jen pro přihlášeného správce.
create policy "správce čte zprávy" on public.messages
  for select using (public.has_admin_access());

create policy "správce spravuje zprávy" on public.messages
  for update using (public.has_admin_access())
  with check (public.has_admin_access());
