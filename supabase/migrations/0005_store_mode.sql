-- Modo de la tienda: abierta, inauguración (cuenta atrás) o mantenimiento
alter table public.settings
  add column if not exists store_mode text not null default 'open'
    check (store_mode in ('open', 'launch', 'maintenance')),
  add column if not exists launch_at timestamptz,
  add column if not exists launch_auto_open boolean not null default true,
  add column if not exists launch_title text not null default 'Muy pronto',
  add column if not exists launch_message text not null default 'Estamos preparando algo con mucho cariño. Déjanos tu email y serás de los primeros en saberlo.',
  add column if not exists maintenance_title text not null default 'Volvemos enseguida',
  add column if not exists maintenance_message text not null default 'Estamos haciendo unas mejoras en la tienda. Vuelve en un rato.';
