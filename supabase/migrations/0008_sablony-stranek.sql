/*
  Stránky podle šablony.

  Klient si přál vytvářet nové stránky sám. Dosud měla každá stránka
  vlastní soubor v kódu a přidat další znamenalo volat programátora.
  Teď má stránka `template` — název šablony, podle které se vykreslí —
  a šest původních stránek sekce „Dále nabízíme" jsou první instance
  šablony `nabidka`. Vzniká tak jediná cesta kódem místo sedmi.

  `sort_order` určuje pořadí v nabídce v hlavičce a na rozcestníku.
  Původní stránky zůstávají systémové (nejdou smazat), nové vytvořené
  klientem systémové nejsou.
*/
alter table public.pages
  add column if not exists template   text,
  add column if not exists sort_order integer not null default 0;

comment on column public.pages.template is
  'Šablona, podle které se stránka vykreslí (např. nabidka). NULL = stránka s vlastním kódem.';

create index if not exists pages_template_idx
  on public.pages (template, sort_order)
  where deleted_at is null;

update public.pages set template = 'nabidka', sort_order = 1 where slug = 'dale-nabizime/bruslirna';
update public.pages set template = 'nabidka', sort_order = 2 where slug = 'dale-nabizime/darkove-poukazky';
update public.pages set template = 'nabidka', sort_order = 3 where slug = 'dale-nabizime/firemni-akce';
update public.pages set template = 'nabidka', sort_order = 4 where slug = 'dale-nabizime/pro-skolky-a-skoly';
update public.pages set template = 'nabidka', sort_order = 5 where slug = 'dale-nabizime/nocni-jizdy';
update public.pages set template = 'nabidka', sort_order = 6 where slug = 'dale-nabizime/narozeninove-oslavy';
