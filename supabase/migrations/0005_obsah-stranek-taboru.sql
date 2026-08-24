/*
  Zbývající části stránky tábora.

  Starý web měl u každého tábora stejnou osnovu: aktivity, kde to je,
  denní program, cena, popis lokality, termíny, proč se zúčastnit a
  případná zmínka o podpoře městské části. Držíme se jí, aby se dal obsah
  převzít beze ztrát a klient nemusel nic přepisovat ručně.

  Odrážkové části (aktivity, důvody, program) se ukládají jako text,
  jeden řádek = jedna odrážka. V administraci se to tak i píše.
*/
alter table public.camp_locations
  add column if not exists reasons      text not null default '',
  add column if not exists day_program  text not null default '',
  add column if not exists venue_short  text not null default '',
  add column if not exists support_note text not null default '';

comment on column public.camp_locations.reasons is
  'Proč se zúčastnit — jeden řádek = jedna odrážka.';
comment on column public.camp_locations.day_program is
  'Denní program tohoto tábora — jeden řádek = jedna položka. Prázdné = použije se společný program.';
comment on column public.camp_locations.venue_short is
  'Kde tábor je, jednou větou. Např. „Praha – Černý Most – Plechárna".';
comment on column public.camp_locations.support_note is
  'Poznámka o podpoře, např. „Tábor je podporován MČ Praha 14."';
