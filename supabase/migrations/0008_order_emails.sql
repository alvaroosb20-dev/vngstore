-- Emails enviados al cliente por pedido (evita duplicados si Stripe reintenta o se guarda dos veces).
alter table public.orders add column if not exists emails_sent text[] not null default '{}';

-- Marca un email como enviado de forma atómica: devuelve true solo la primera vez.
create or replace function public.claim_order_email(p_order_id uuid, p_key text)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  update public.orders set emails_sent = array_append(emails_sent, p_key)
   where id = p_order_id and not (p_key = any(emails_sent));
  get diagnostics n = row_count;
  return n > 0;
end;
$$;
revoke all on function public.claim_order_email(uuid, text) from public, anon, authenticated;
