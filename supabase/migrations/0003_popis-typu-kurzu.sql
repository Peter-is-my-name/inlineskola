/*
  Popis typu kurzu.

  Klient si přál, aby se po výběru typu kurzu (např. „Jednodenní campy")
  hned pod záložkami ukázalo pár vět o tom, o co jde — dřív návštěvník
  skočil rovnou na výběr lokality a nevěděl, co si vybírá.

  Prázdný text znamená „nic nezobrazovat"; proto NOT NULL s prázdnou
  zálohou místo NULL — kód se pak nemusí ptát na dvě různé prázdnoty.
*/
alter table public.sport_services
  add column if not exists description text not null default '';

comment on column public.sport_services.description is
  'Základní popis typu kurzu, zobrazuje se mezi záložkami a výběrem lokality.';
