-- Administradores por email: quien se registre (o ya esté registrado) con un email
-- de esta lista recibe automáticamente el rol de administrador.
create table if not exists public.admin_emails (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);
alter table public.admin_emails enable row level security;
-- Sin políticas: solo accesible desde el SQL Editor o con la service_role key.

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    case when exists (select 1 from public.admin_emails a where a.email = lower(new.email)) then 'admin' else 'customer' end
  )
  on conflict (id) do nothing;
  return new;
end $$;

-- Si el email se añade a la lista después de registrarse, se promociona al momento
create or replace function public.promote_admin_email()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.profiles set role = 'admin' where lower(email) = new.email;
  return new;
end $$;

drop trigger if exists on_admin_email_added on public.admin_emails;
create trigger on_admin_email_added
  after insert on public.admin_emails
  for each row execute function public.promote_admin_email();

revoke all on function public.promote_admin_email() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
