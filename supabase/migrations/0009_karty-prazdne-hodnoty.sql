/*
  Nepovinná pole karet smějí být prázdná.

  Ukládání seznamů převádí prázdné nepovinné pole na NULL — tak to má
  celý zbytek administrace (třeba popis lokality tábora). U karet byly
  ale tyhle sloupce NOT NULL, takže zveřejnění karty bez poznámky nebo
  bez emoji skončilo chybou a karta zůstala neviditelná.

  Čtení si prázdnou hodnotu doplní samo (`r.badge ?? ""`), takže se na
  webu nic nemění.
*/
alter table public.page_cards
  alter column badge  drop not null,
  alter column text   drop not null,
  alter column detail drop not null;
