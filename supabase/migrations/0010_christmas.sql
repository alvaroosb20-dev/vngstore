-- Decoración navideña activable desde Admin → Ajustes
alter table public.settings add column if not exists christmas_enabled boolean not null default false;
alter table public.settings add column if not exists christmas_message text;
