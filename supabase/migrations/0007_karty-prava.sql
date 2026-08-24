/*
  Oprava práv u page_cards.

  Předchozí migrace dala právo zapisovat každému přihlášenému uživateli.
  Všechny ostatní obsahové tabulky přitom vyžadují `has_admin_access()` —
  a být přihlášený neznamená mít přístup do správy. Srovnáváme to
  s ostatními tabulkami, ať tu není jedna slabší branka.
*/
drop policy if exists "page_cards jsou veřejně čitelné" on public.page_cards;
drop policy if exists "page_cards spravují přihlášení" on public.page_cards;

create policy "verejné čítanie" on public.page_cards for select
  using (deleted_at is null and is_published = true);

create policy "admin spravuje" on public.page_cards for all
  using (public.has_admin_access())
  with check (public.has_admin_access());
